"""Compone el SVG del cocker por piezas y una página de prueba con varias poses de las piezas."""
import sys, json
D = sys.argv[1]
P = json.load(open(D + '/piezas.json'))
ORDEN = ['claro', 'medio', 'fucsia', 'tinta']
def g(nombre, extra=''):
    capas = ''.join(f'<path class="c-{c}" d="{P[nombre][c]}"/>' for c in ORDEN if P[nombre].get(c))
    return f'<g class="p-{nombre}"{extra}>{capas}</g>'
svg = ('<svg class="cocker" viewBox="0 0 1217 1415" xmlns="http://www.w3.org/2000/svg">'
  + g('cola') + g('oreja-lejana') + g('cuerpo')
  + '<g class="p-cabeza-g">' + g('cabeza') + g('ojo-lejano') + g('ojo-cercano') + g('ceja-lejana') + g('ceja-cercana') + g('oreja-cercana') + '</g>' + g('pecho')
  + '</svg>')
open(D + '/cocker-sentado.svg', 'w').write(svg.replace('<svg class="cocker"', '<svg class="cocker" width="1217" height="1415"'))
css = """
body{margin:0;background:#fff;display:flex;flex-wrap:wrap}
.caja{width:600px;height:700px}
.cocker{width:100%;height:100%;overflow:visible}
.cocker path{fill-rule:evenodd}
.c-claro{fill:#F7B2D8}.c-medio{fill:#E28BC0}.c-fucsia{fill:#EA4A9B}.c-tinta{fill:#211912}
.cocker g{transform-box:view-box}
.p-cabeza-g,.p-oreja-lejana{transform-origin:490px 590px}
.p-oreja-cercana{transform-origin:640px 120px}
.p-cola{transform-origin:1085px 1320px}
.t1 .p-cabeza-g,.t1 .p-oreja-lejana{transform:rotate(-9deg)}
.t1 .p-oreja-cercana{transform:rotate(9deg)}
.t1 .p-cola{transform:rotate(-16deg)}
.t2 .p-cabeza-g,.t2 .p-oreja-lejana{transform:rotate(7deg)}
.t2 .p-oreja-cercana{transform:rotate(-8deg)}
.t2 .p-cola{transform:rotate(14deg)}
.t3 .p-cuerpo,.t3 .p-cola{opacity:.25}
"""
html = f'<!doctype html><meta charset="utf-8"><style>{css}</style>' + ''.join(f'<div class="caja {c}">{svg}</div>' for c in ['', 't1', 't2', 't3'])
open(D + '/piezas.html', 'w', encoding='utf-8').write(html)
