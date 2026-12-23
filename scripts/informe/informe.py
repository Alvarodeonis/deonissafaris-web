#!/usr/bin/env python3
"""Informe semanal de la web (correo de los miércoles).

Uso: python3 scripts/informe/informe.py datos.json salida.html
`datos.json` lleva las cifras leídas de Google Analytics y Search Console (ver ejemplo-datos.json).
El HTML usa solo tablas y estilos en línea para que se vea bien en Gmail, Outlook y el móvil.
El logo va como imagen adjunta en línea (src="cid:att0"): adjúntalo el primero, con inline=true.
"""
import html, json, sys

RED, BROWN, CREAM, INK, MUTED, LINE = '#bf121d', '#3b2a20', '#f6f1ea', '#2a2420', '#6f655d', '#e4dbd0'
FONT = "font-family:Helvetica,Arial,sans-serif;"
SERIF = "font-family:Georgia,'Times New Roman',serif;"


CSS = (f"<style>body,td,div,p{{font-family:Helvetica,Arial,sans-serif}}"
       f".n{{font-size:12px;line-height:17px;color:{MUTED};margin:10px 0 0}}"
       f".h{{font-family:Georgia,serif;font-size:21px;line-height:26px;color:{BROWN};margin:0 0 12px;font-weight:normal;border-bottom:2px solid {RED};padding-bottom:6px}}"
       f".k{{padding:12px 8px;background:{CREAM};border:4px solid #fff;text-align:center}}"
       f".kl{{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:{MUTED}}}"
       f".kv{{font-family:Georgia,serif;font-size:30px;line-height:36px;color:{INK}}}"
       f".kd,.m{{font-size:12px;color:{MUTED}}}"
       f".bn{{font-size:14px;color:{INK};padding:7px 0 2px}}"
       f".bv{{font-size:14px;color:{INK};font-weight:bold;padding:7px 0 2px 10px;white-space:nowrap}}"
       f".bw{{padding:0 0 4px}}.b{{background:{RED};height:6px;font-size:0;line-height:0}}.z{{font-size:0;line-height:0}}"
       f".th{{font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:{MUTED};padding:6px;border-bottom:1px solid {LINE}}}"
       f".td{{font-size:14px;color:{INK};padding:8px 6px;border-bottom:1px solid {LINE}}}"
       f".p{{font-size:14px;line-height:20px;color:{MUTED};background:{CREAM};padding:12px 14px;margin:0;border-left:3px solid {LINE}}}</style>")


def e(s):
    return html.escape(str(s))


def fmt(n):
    if isinstance(n, (int, float)):
        s = f"{n:,.0f}".replace(',', '.')
        return s
    return e(n)


def change(pct):
    """Flecha y color según la variación (en %). None = sin comparación."""
    if pct is None:
        return ''
    up = pct >= 0
    col = '#2e7d32' if up else RED
    return f'<span style="color:{col};font-weight:bold;">{"▲" if up else "▼"} {abs(pct):.0f} %</span>'


def section(title, body, note=''):
    n = f'<p class="n">{note}</p>' if note else ''
    return f'''<tr><td style="padding:26px 28px 0;">
<h2 class="h">{e(title)}</h2>
{body}{n}</td></tr>'''


def kpis(items):
    """Fila de cifras grandes: [(etiqueta, valor, variación %, detalle)]."""
    w = int(100 / len(items))
    cells = ''.join(f'''<td width="{w}%" valign="top" class="k">
<div class="kl">{e(lab)}</div>
<div class="kv">{fmt(val)}</div>
<div class="kd">{change(pct)} {e(det or '')}</div></td>''' for lab, val, pct, det in items)
    return f'<table width="100%" cellpadding="0" cellspacing="0"><tr>{cells}</tr></table>'


def bars(rows, unit=''):
    """Lista con barras: [(nombre, valor, detalle opcional)]."""
    if not rows:
        return ''
    mx = max(r[1] for r in rows) or 1
    out = ''
    for r in rows:
        name, val = r[0], r[1]
        det = r[2] if len(r) > 2 and r[2] else ''
        pct = max(2, round(val / mx * 100))
        out += f'''<tr><td class="bn">{e(name)}{f' <span class="m">· {e(det)}</span>' if det else ''}</td>
<td align="right" class="bv">{fmt(val)}{e(unit)}</td></tr>
<tr><td colspan="2" class="bw"><table width="100%" cellpadding="0" cellspacing="0"><tr>
<td width="{pct}%" class="b">&nbsp;</td><td class="z">&nbsp;</td></tr></table></td></tr>'''
    return f'<table width="100%" cellpadding="0" cellspacing="0">{out}</table>'


def table(head, rows):
    th = ''.join(f'<td class="th" {"align=right" if i else ""}>{e(h)}</td>' for i, h in enumerate(head))
    tr = ''.join('<tr>' + ''.join(f'<td class="td" {"align=right" if i else ""}>{c if str(c).startswith("<") else fmt(c)}</td>' for i, c in enumerate(r)) + '</tr>' for r in rows)
    return f'<table width="100%" cellpadding="0" cellspacing="0"><tr>{th}</tr>{tr}</table>'


def pending(text):
    return f'<p class="p">{text}</p>'


def build(d):
    s = []
    # Resumen
    s.append(f'''<tr><td style="padding:24px 28px 0;"><p style="{SERIF}font-size:19px;line-height:27px;color:{INK};margin:0;">{d["resumen"]}</p></td></tr>''')
    m = d['mes']
    s.append(section('Últimos 30 días', kpis([
        ('Visitas', m['visitas'], m.get('visitas_var'), m.get('visitas_det')),
        ('Visitas al día', m['al_dia'], None, m.get('al_dia_det')),
        ('Clics desde Google', m['google_clics'], m.get('google_var'), m.get('google_det')),
    ]), m.get('nota', '')))
    w = d['semana']
    s.append(section(f'Esta semana · {d["semana_fechas"]}', kpis([
        ('Personas', w['personas'], w.get('personas_var'), ''),
        ('Visitas', w['visitas'], w.get('visitas_var'), ''),
        ('Páginas vistas', w['paginas'], w.get('paginas_var'), ''),
        ('Tiempo medio', w['tiempo'], None, 'min por persona'),
    ]), w.get('nota', '')))
    c = d['contactos']
    body = kpis([(k, v, p, '') for k, v, p in c['cifras']]) if c.get('cifras') else pending(c['pendiente'])
    s.append(section('Contactos', body, c.get('nota', '')))
    s.append(section('De dónde son', bars(d['paises']), d.get('paises_nota', '')))
    s.append(section('Cómo llegan a la web', bars(d['canales']), d.get('canales_nota', '')))
    p = d['programas']
    s.append(section('Programas que más interesan', table(['Programa', 'Vistas', 'Contactos'], p['filas']), p.get('nota', '')))
    s.append(section('Noticias y guías más leídas', table(['Página', 'Vistas', 'Tiempo'], d['lecturas']['filas']), d['lecturas'].get('nota', '')))
    v = d['videos']
    s.append(section('Vídeos más vistos', bars(v['filas']) if v.get('filas') else pending(v['pendiente']), v.get('nota', '')))
    g = d['google']
    s.append(section('Qué buscan en Google', table(['Búsqueda', 'Veces que salimos', 'Posición'], g['filas']), g.get('nota', '')))
    tips = ''.join(f'''<tr><td valign="top" style="{SERIF}font-size:26px;color:{RED};padding:4px 12px 10px 0;">{i}</td>
<td style="{FONT}font-size:14px;line-height:21px;color:{INK};padding:8px 0 10px;"><b>{e(t)}</b><br>{x}</td></tr>''' for i, (t, x) in enumerate(d['mejoras'], 1))
    s.append(section('Tres cosas para mejorar', f'<table width="100%" cellpadding="0" cellspacing="0">{tips}</table>'))

    test = f'<tr><td style="background:#fbe3e4;{FONT}font-size:13px;color:{RED};font-weight:bold;text-align:center;padding:8px;">{d["aviso"]}</td></tr>' if d.get('aviso') else ''
    return f'''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><title>{e(d["asunto"])}</title>{CSS}</head>
<body style="margin:0;padding:0;background:#ece6de;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#ece6de;"><tr><td align="center" style="padding:20px 10px;">
<table role="presentation" width="640" cellpadding="0" cellspacing="0" style="width:100%;max-width:640px;background:#fff;">
{test}
<tr><td style="background:{CREAM};padding:22px 28px;border-top:4px solid {RED};border-bottom:1px solid {LINE};">
<table width="100%" cellpadding="0" cellspacing="0"><tr>
<td width="64" valign="middle"><img src="cid:att0" width="54" alt="de Onís Safaris" style="display:block;border:0;"></td>
<td valign="middle" style="padding-left:14px;"><div style="{FONT}font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:{RED};font-weight:bold;">Informe semanal de la web</div>
<div style="{SERIF}font-size:26px;line-height:31px;color:{BROWN};">{e(d["titulo"])}</div></td></tr></table></td></tr>
{''.join(s)}
<tr><td style="padding:30px 28px 26px;{FONT}font-size:12px;line-height:18px;color:{MUTED};">{d["pie"]}</td></tr>
</table></td></tr></table></body></html>'''


if __name__ == '__main__':
    data = json.load(open(sys.argv[1], encoding='utf-8'))
    open(sys.argv[2], 'w', encoding='utf-8').write(build(data))
