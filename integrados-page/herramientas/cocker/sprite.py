"""Escribe el sprite del cocker por piezas para la web.
Uso: python sprite.py <carpeta de trabajo> <salida .svg>
Cada pieza es un <g id="ck-..."> en coordenadas del dibujo original (1217 x 1415):
la página las usa con <use href="...#ck-...">. Colores medidos del dibujo oficial."""
import sys, json, numpy as np
from PIL import Image
D, OUT = sys.argv[1], sys.argv[2]
lab = np.load(D + '/etiquetas.npy')
src = np.asarray(Image.open(D + '/fuente.png').convert('RGB'))
COL = {}
for k, n in (('claro', 1), ('medio', 2), ('fucsia', 3), ('tinta', 4)):
    c = np.median(src[lab == n], axis=0).astype(int); COL[k] = '#%02X%02X%02X' % tuple(c)
P = json.load(open(D + '/piezas.json'))
def capas(c):
    return ''.join(f'<path fill="{COL[k]}" d="{c[k]}"/>' for k in ('claro', 'medio', 'fucsia', 'tinta') if c.get(k))
def grupo(id_, c, ox=0):
    t = f' transform="translate({-ox} 0)"' if ox else ''
    return f'<g id="ck-{id_}"{t}>{capas(c)}</g>'
gs = [grupo(n, P[n]) for n in P]
for nombre in ['echado']:
    J = json.load(open(f'{D}/pose-{nombre}.json')); gs.append(grupo('cuerpo-' + nombre, J['capas'], J['ox']))
for parte in ['torso', 'pata-dl', 'pata-dc', 'pata-tc', 'pata-tl', 'cola']:
    J = json.load(open(f'{D}/pose-depie-{parte}.json')); gs.append(grupo('depie-' + parte, J['capas'], J['ox']))
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1217 1415" fill-rule="evenodd">'
       '<!-- Cocker oficial de IntegraDogs por piezas. Generado con herramientas/cocker (no editar a mano). -->'
       + ''.join(gs) + '</svg>')
open(OUT, 'w', encoding='utf-8').write(svg)
print(COL, f'{len(svg) / 1024:.1f} KB')
