#!/usr/bin/env python3
"""Informe semanal de la web (correo de los miércoles).

Uso: python3 scripts/informe/informe.py datos.json salida.html
`datos.json` lleva las cifras leídas de Google Analytics y Search Console (ver ejemplo-datos.json).

Álvaro lo lee en el iPhone y lo quiere SIMPLE (23-12-2026): se lee en un minuto.
- Resumen de dos frases.
- 4 cifras grandes (dos en dos): visitas 30 días, visitas semana, clics en WhatsApp, vídeos abiertos.
- «Lo más visto»: 5 programas y 3 noticias/guías, una línea cada uno.
- «De dónde vienen»: dos líneas de texto (países y cómo llegan, con lo que se busca en Google).
- «Publicado esta semana»: noticias, guías y programas nuevos, agrupados por idioma, con el título en español.
- 3 mejoras de una línea.
- Todas las aclaraciones, juntas y en pequeño al final («Notas»).
Siempre fondo claro y texto oscuro: Gmail en modo oscuro invierte los colores.
El logo va como imagen adjunta en línea (src="cid:att0"): adjúntalo el primero, con inline=true.
"""
import html, json, sys

RED, BROWN, CREAM, INK, MUTED, LINE, GREEN = '#bf121d', '#3b2a20', '#f6f1ea', '#2a2420', '#6f655d', '#e4dbd0', '#2e7d32'
F = 'font-family:Helvetica,Arial,sans-serif;'
S = "font-family:Georgia,'Times New Roman',serif;"
T = 'width="100%" cellpadding="0" cellspacing="0" role="presentation"'


def e(s):
    return html.escape(str(s))


def num(n):
    return f"{n:,.0f}".replace(',', '.') if isinstance(n, (int, float)) else e(n)


def var(p):
    if p is None:
        return ''
    c = GREEN if p >= 0 else RED
    return f'<span style="color:{c};font-weight:bold;">{"▲" if p >= 0 else "▼"} {abs(p):.0f} %</span>'


def head(title):
    return f'<tr><td style="padding:24px 20px 6px;{F}font-size:12px;font-weight:bold;letter-spacing:.1em;text-transform:uppercase;color:{RED};">{e(title)}</td></tr>'


def tiles(items):
    """Cifras grandes de dos en dos: dict con etiqueta, valor, var (%), detalle."""
    out = ''
    for i in range(0, len(items), 2):
        cells = ''
        for t in items[i:i + 2]:
            sub = ' '.join(x for x in (var(t.get('var')), e(t.get('detalle') or '')) if x)
            cells += f'''<td width="50%" valign="top" style="padding:4px;"><table {T}><tr><td style="background:{CREAM};padding:12px 14px;">
<div style="{F}font-size:12px;color:{MUTED};">{e(t['etiqueta'])}</div>
<div style="{S}font-size:30px;line-height:34px;color:{INK};">{num(t['valor'])}</div>
<div style="{F}font-size:12px;color:{MUTED};">{sub or '&nbsp;'}</div></td></tr></table></td>'''
        out += f'<tr>{cells}</tr>'
    return f'<tr><td style="padding:0 16px;"><table {T}>{out}</table></td></tr>'


def lines(items):
    """Lista de una línea por fila: [(nombre, valor)]."""
    out = ''.join(f'''<tr><td style="{F}font-size:15px;line-height:20px;color:{INK};padding:9px 10px 9px 0;border-bottom:1px solid {LINE};">{e(n)}</td>
<td align="right" style="{F}font-size:15px;font-weight:bold;color:{INK};padding:9px 0;border-bottom:1px solid {LINE};white-space:nowrap;">{num(v)}</td></tr>''' for n, v in items)
    return f'<tr><td style="padding:0 20px;"><table {T}>{out}</table></td></tr>'


def text(html_text):
    return f'<tr><td style="padding:2px 20px;{F}font-size:15px;line-height:22px;color:{INK};">{html_text}</td></tr>'


def build(d):
    s = [f'<tr><td style="padding:20px 20px 6px;{F}font-size:16px;line-height:23px;color:{INK};">{d["resumen"]}</td></tr>']
    s.append(tiles(d['cifras']))

    s.append(head('Lo más visto'))
    s.append(lines(d['programas'][:5]))
    if d.get('lecturas'):
        s.append(f'<tr><td style="padding:12px 20px 0;{F}font-size:12px;color:{MUTED};">Noticias y guías</td></tr>')
        s.append(lines(d['lecturas'][:3]))

    if d.get('publicado'):
        # Lo publicado en la semana, agrupado por idioma; títulos siempre en español (Álvaro, 31-12-2026).
        s.append(head('Publicado esta semana'))
        pub = ''
        for g in d['publicado']:
            items = ''.join(f'<div style="padding:2px 0 2px 10px;">· {e(t)}</div>' for t in g['titulos'])
            pub += (f'<tr><td style="{F}font-size:15px;line-height:21px;color:{INK};padding:8px 0;border-bottom:1px solid {LINE};">'
                    f'<b>{e(g["idioma"])}</b>{items}</td></tr>')
        s.append(f'<tr><td style="padding:0 20px;"><table {T}>{pub}</table></td></tr>')

    s.append(head('De dónde vienen'))
    for x in d['origen'][:3]:
        s.append(text(x))

    s.append(head('Para mejorar'))
    tips = ''.join(f'<tr><td valign="top" style="{S}font-size:20px;color:{RED};padding:5px 10px 5px 0;width:18px;">{i}</td><td style="{F}font-size:15px;line-height:21px;color:{INK};padding:7px 0;">{x}</td></tr>'
                   for i, x in enumerate(d['mejoras'][:3], 1))
    s.append(f'<tr><td style="padding:0 20px;"><table {T}>{tips}</table></td></tr>')

    nl = ''.join(f'<li style="margin:0 0 5px;">{n}</li>' for n in d.get('notas', []))
    s.append(f'<tr><td style="padding:28px 20px 22px;"><ul style="{F}font-size:11px;line-height:16px;color:{MUTED};margin:0;padding-left:14px;">{nl}</ul></td></tr>')

    test = f'<tr><td style="background:#fbe3e4;{F}font-size:13px;color:{RED};font-weight:bold;text-align:center;padding:8px;">{d["aviso"]}</td></tr>' if d.get('aviso') else ''
    return f'''<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark"><title>{e(d["asunto"])}</title></head>
<body style="margin:0;padding:0;background:#ffffff;">
<table {T}><tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" role="presentation" style="width:100%;max-width:600px;background:#ffffff;">
{test}
<tr><td style="background:{CREAM};padding:14px 20px;border-top:4px solid {RED};">
<table {T}><tr><td width="50" valign="middle"><img src="cid:att0" width="42" alt="de Onís Safaris" style="display:block;border:0;"></td>
<td valign="middle" style="padding-left:12px;"><div style="{F}font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:{RED};font-weight:bold;">Informe semanal de la web</div>
<div style="{S}font-size:21px;line-height:26px;color:{BROWN};">{e(d["titulo"])}</div></td></tr></table></td></tr>
{''.join(s)}
</table></td></tr></table></body></html>'''


if __name__ == '__main__':
    data = json.load(open(sys.argv[1], encoding='utf-8'))
    open(sys.argv[2], 'w', encoding='utf-8').write(build(data))
