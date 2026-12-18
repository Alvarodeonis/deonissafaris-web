#!/usr/bin/env python3
"""Difumina las caras de una foto salvo las de Arturo y Álvaro de Onís.

Uso:
  python3 scripts/caras/borrar_caras.py FOTO.jpg SALIDA.jpg [--keep 1,3] [--blur 2] [--box x,y,w,h ...] [--no-blur]

- Detecta caras con YuNet y las compara (SFace) con las fotos de referencia de
  public/assets/images/arturo.jpg, alvaro.jpg y las de scripts/caras/referencias/.
- Todas las caras que no sean Arturo o Álvaro se difuminan.
- Deja junto a SALIDA una hoja de control SALIDA.caras.jpg con cada cara numerada y
  su etiqueta (ARTURO / ALVARO / borrar), para revisarla a ojo.
- --keep N: no difuminar la cara N (si se ha confundido).  --blur N: difuminar la N aunque
  parezca Arturo o Álvaro.  --box: difuminar además una zona (cara no detectada), en píxeles
  de la foto original.  --no-blur: no difuminar nada (solo si el correo lo dice).
Los modelos se descargan solos la primera vez en ~/.cache/deonis-caras/.
"""
import argparse, glob, json, os, sys, urllib.request
import cv2
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CACHE = os.path.expanduser('~/.cache/deonis-caras')
ZOO = 'https://media.githubusercontent.com/media/opencv/opencv_zoo/main/models/'
MODELS = {
    'det': ('face_detection_yunet/face_detection_yunet_2023mar.onnx', 'yunet.onnx'),
    'rec': ('face_recognition_sface/face_recognition_sface_2021dec.onnx', 'sface.onnx'),
}
MATCH = 0.40  # coseno SFace; 0.363 es el umbral oficial, algo más estricto para no dejar a nadie sin borrar


def model(key):
    url, name = MODELS[key]
    path = os.path.join(CACHE, name)
    if not os.path.exists(path) or os.path.getsize(path) < 100000:
        os.makedirs(CACHE, exist_ok=True)
        urllib.request.urlretrieve(ZOO + url, path)
    return path


def detect(det, img, thr=0.55):
    """Caras en coordenadas de la foto original, probando a dos tamaños."""
    h, w = img.shape[:2]
    found = []
    for side in (1280, 2400):
        s = min(1.0, side / max(h, w))
        small = cv2.resize(img, (int(w * s), int(h * s))) if s < 1 else img
        det.setInputSize((small.shape[1], small.shape[0]))
        det.setScoreThreshold(thr)
        _, faces = det.detect(small)
        for f in (faces if faces is not None else []):
            f = f.copy(); f[:14] /= s
            if all(iou(f[:4], g[:4]) < 0.3 for g in found):
                found.append(f)
    return found


def iou(a, b):
    ax2, ay2, bx2, by2 = a[0] + a[2], a[1] + a[3], b[0] + b[2], b[1] + b[3]
    iw = max(0, min(ax2, bx2) - max(a[0], b[0])); ih = max(0, min(ay2, by2) - max(a[1], b[1]))
    inter = iw * ih
    return inter / (a[2] * a[3] + b[2] * b[3] - inter + 1e-6)


def embed(rec, img, face):
    return rec.feature(rec.alignCrop(img, face))


def references(det, rec):
    refs = {}
    files = [('ARTURO', os.path.join(ROOT, 'public/assets/images/arturo.jpg')),
             ('ALVARO', os.path.join(ROOT, 'public/assets/images/alvaro.jpg'))]
    for p in sorted(glob.glob(os.path.join(os.path.dirname(__file__), 'referencias', '*'))):
        name = os.path.basename(p).split('-')[0].split('.')[0].upper()
        files.append((name, p))
    for name, p in files:
        im = cv2.imread(p)
        if im is None:
            continue
        faces = detect(det, im)
        if faces:
            f = max(faces, key=lambda f: f[2] * f[3])
            refs.setdefault(name, []).append(embed(rec, im, f))
    return refs


def blur_box(img, x, y, w, h):
    H, W = img.shape[:2]
    # zona algo mayor que la cara (pelo, orejas, barba)
    cx, cy = x + w / 2, y + h / 2
    w2, h2 = w * 1.5, h * 1.7
    x0, y0 = int(max(0, cx - w2 / 2)), int(max(0, cy - h2 / 2 - h * 0.05))
    x1, y1 = int(min(W, cx + w2 / 2)), int(min(H, cy + h2 / 2))
    roi = img[y0:y1, x0:x1]
    if roi.size == 0:
        return
    k = max(31, (max(x1 - x0, y1 - y0) // 3) | 1)
    small = cv2.resize(roi, (max(1, roi.shape[1] // 12), max(1, roi.shape[0] // 12)))
    blurred = cv2.GaussianBlur(cv2.resize(small, (roi.shape[1], roi.shape[0])), (k, k), 0)
    mask = np.zeros(roi.shape[:2], np.uint8)
    cv2.ellipse(mask, ((roi.shape[1] // 2, roi.shape[0] // 2), (roi.shape[1], roi.shape[0]), 0), 255, -1)
    mask = cv2.GaussianBlur(mask, (21, 21), 0)[..., None] / 255.0
    roi[:] = (blurred * mask + roi * (1 - mask)).astype(np.uint8)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('dst')
    ap.add_argument('--keep', default=''); ap.add_argument('--blur', default='')
    ap.add_argument('--box', action='append', default=[])
    ap.add_argument('--no-blur', action='store_true')
    a = ap.parse_args()
    img = cv2.imread(a.src)
    if img is None:
        sys.exit(f'No se puede abrir {a.src}')
    det = cv2.FaceDetectorYN.create(model('det'), '', (320, 320))
    rec = cv2.FaceRecognizerSF.create(model('rec'), '')
    refs = references(det, rec)
    keep = {int(n) for n in a.keep.split(',') if n}
    force = {int(n) for n in a.blur.split(',') if n}
    faces = detect(det, img)
    report, sheet = [], []
    for i, f in enumerate(faces, 1):
        e = embed(rec, img, f)
        best, who = -1, ''
        for name, embs in refs.items():
            for r in embs:
                s = rec.match(e, r, cv2.FaceRecognizerSF_FR_COSINE)
                if s > best:
                    best, who = s, name
        known = best >= MATCH
        action = 'mantener' if (i in keep or (known and i not in force) or a.no_blur) else 'borrar'
        x, y, w, h = [int(v) for v in f[:4]]
        report.append({'n': i, 'box': [x, y, w, h], 'parecido': who, 'similitud': round(float(best), 3),
                       'reconocido': bool(known), 'accion': action})
        crop = img[max(0, y - h // 3):y + h + h // 3, max(0, x - w // 3):x + w + w // 3]
        if crop.size:
            crop = cv2.resize(crop, (160, int(160 * crop.shape[0] / crop.shape[1])))[:200]
            pad = np.full((240, 160, 3), 255, np.uint8); pad[:crop.shape[0]] = crop
            label = f'{i} {who if known else "?"} {best:.2f}'
            cv2.putText(pad, label, (4, 218), cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 0), 1)
            cv2.putText(pad, action.upper(), (4, 236), cv2.FONT_HERSHEY_SIMPLEX, 0.5,
                        (0, 0, 200) if action == 'borrar' else (0, 140, 0), 2)
            sheet.append(pad)
    out = img.copy()
    for r in report:
        if r['accion'] == 'borrar':
            blur_box(out, *r['box'])
    for b in a.box:
        x, y, w, h = [int(v) for v in b.split(',')]
        blur_box(out, x, y, w, h)
        report.append({'n': 'zona', 'box': [x, y, w, h], 'accion': 'borrar'})
    cv2.imwrite(a.dst, out, [cv2.IMWRITE_JPEG_QUALITY, 92])
    if sheet:
        cv2.imwrite(os.path.splitext(a.dst)[0] + '.caras.jpg', np.hstack(sheet))
    print(json.dumps({'foto': a.src, 'caras': report}, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
