"""Poses nuevas del cocker: se componen en un mapa de etiquetas (pegando piezas del dibujo
oficial y agregando formas nuevas con curvas suaves) y se trazan igual que el original.
Coordenadas = las del dibujo original (1217 x 1415); el lienzo deja margen a los lados."""
import sys, json, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import label as cc
sys.path.insert(0, __import__('os').path.dirname(__file__))
from trazar import trazar
D = sys.argv[1]
OX, W, H = 400, 2000, 1415          # x lienzo = x original + OX
lab0 = np.load(D + '/etiquetas.npy')
cuerpo = np.load(D + '/cuerpo_lab.npy')
cola = np.load(D + '/cola_mask.npy')

def crom(pts, cerrada, n=24):
    """Curva Catmull-Rom por los puntos (lista de (x, y)) → polilínea densa."""
    P = [np.array(p, float) for p in pts]
    if cerrada: P = [P[-1]] + P + [P[0], P[1]]
    else: P = [P[0]] + P + [P[-1]]
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for t in np.linspace(0, 1, n, endpoint=False):
            t2, t3 = t * t, t * t * t
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3))
    if not cerrada: out.append(P[-2])
    return np.array(out)

class Lienzo:
    def __init__(s): s.lab = np.zeros((H, W), np.uint8)
    def _img(s, poly):
        im = Image.new('L', (W, H), 0)
        ImageDraw.Draw(im).polygon([(x + OX, y) for x, y in poly], fill=1)
        return np.asarray(im).astype(bool)
    def forma(s, pts, etiqueta, solo_sobre=None):
        m = s._img(crom(pts, True))
        if solo_sobre is not None: m &= np.isin(s.lab, solo_sobre)
        s.lab[m] = etiqueta
    def trazo(s, pts, ancho, etiqueta=4, punta=0.55):
        """Pincelada que se afina en las puntas, como las líneas del dibujo."""
        c = crom(pts, False)
        d = np.gradient(c, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9
        nrm = np.stack([-d[:, 1], d[:, 0]], 1)
        t = np.linspace(0, 1, len(c))
        w = ancho / 2 * np.clip(np.sin(np.pi * t), 0, 1) ** punta + 1.2
        poly = np.vstack([c + nrm * w[:, None], (c - nrm * w[:, None])[::-1]])
        s.lab[s._img(poly)] = etiqueta
    def pegar(s, fuente, mascara, dx=0, dy=0, rot=0, pivote=(0, 0)):
        src = np.where(mascara, fuente, 0).astype(np.uint8)
        im = Image.fromarray(src)
        if rot:
            im = im.rotate(-rot, resample=Image.NEAREST, center=pivote)  # rot en grados, horario
        a = np.asarray(im)
        ys, xs = np.nonzero(a)
        X, Y = xs + dx + OX, ys + dy
        ok = (X >= 0) & (X < W) & (Y >= 0) & (Y < H)
        s.lab[Y[ok], X[ok]] = a[ys[ok], xs[ok]]

def rect(x0, y0, x1, y1):
    m = np.zeros(lab0.shape, bool); m[max(y0, 0):y1, max(x0, 0):x1] = True; return m

def comp_tinta(x0, y0, x1, y1):
    L, n = cc(lab0 == 4); m = np.zeros(lab0.shape, bool)
    for i in range(1, n + 1):
        ys, xs = np.nonzero(L == i)
        if x0 <= xs.mean() <= x1 and y0 <= ys.mean() <= y1: m |= L == i
    return m

def comp_medio(x, y):
    L, _ = cc(cuerpo == 2); return L == L[y, x]

def exportar(lz, nombre):
    lb = lz.lab
    capas = {'claro': trazar(lb > 0), 'medio': trazar(lb == 2), 'tinta': trazar(lb == 4)}
    # Volver a coordenadas originales: el lienzo empieza en x = -OX
    json.dump({'capas': capas, 'ox': OX, 'w': W, 'h': H}, open(f'{D}/pose-{nombre}.json', 'w'))
    pal = np.array([[255, 255, 255], [247, 178, 216], [226, 139, 192], [234, 74, 155], [33, 25, 18]], np.uint8)
    Image.fromarray(pal[lb]).save(f'{D}/pose-{nombre}.png')

poses = sys.argv[2:] or ['echado']
exec(open(__import__('os').path.join(__import__('os').path.dirname(__file__), 'poses_def.py'), encoding='utf-8').read())
