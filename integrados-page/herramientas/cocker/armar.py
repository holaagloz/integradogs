"""Arma el cocker oficial (sentado) en piezas SVG a partir del mapa de etiquetas.
Etiquetas: 0 fondo, 1 rosa claro, 2 rosa medio, 3 fucsia, 4 tinta.
Uso: python armar.py <carpeta> [pose-prueba]"""
import sys, json, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import label as cc, gaussian_filter, distance_transform_edt, binary_dilation
sys.path.insert(0, __import__('os').path.dirname(__file__))
from trazar import trazar
D = sys.argv[1]
lab = np.load(D + '/etiquetas.npy')
H, W = lab.shape

def poli(pts):
    im = Image.new('L', (W, H), 0); ImageDraw.Draw(im).polygon(pts, fill=1)
    return np.asarray(im).astype(bool)

# --- Limpieza: motas de tinta y borde derecho de la oreja (reconstruido bajo los destellos)
L, n = cc(lab == 4)
for i in range(1, n + 1):
    m = L == i
    if m.sum() < 20:
        lab[m] = 3
zona = poli([(760, 150), (W, 150), (W, 640), (760, 640)])
fu = gaussian_filter((lab == 3).astype(float), 2.5) > 0.5
lab[zona & (lab == 3) & ~fu] = 0
lab[zona & fu & (lab == 0)] = 3
# Halo de antialias (rosa) en el borde derecho de la oreja: pasa a fucsia
halo = np.isin(lab, (1, 2)) & poli([(700, 0), (W, 0), (W, 630), (700, 630)]) & ~poli([(560, 60), (655, 80), (700, 128), (735, 220), (752, 330), (760, 450), (766, 560), (772, 640), (700, 640)])
lab[halo & binary_dilation(lab == 3, iterations=3)] = 3
lab[halo & (lab != 3)] = 0
L, n = cc(lab == 4)
tintas = {}
for i in range(1, n + 1):
    ys, xs = np.where(L == i); tintas[i] = (xs.mean(), ys.mean(), L == i)

def tinta_en(x0, y0, x1, y1):
    m = np.zeros_like(lab, bool)
    for cx, cy, mm in tintas.values():
        if x0 <= cx <= x1 and y0 <= cy <= y1: m |= mm
    return m

# --- Piezas
oreja_c = ((lab == 3) & poli([(520, 0), (W, 0), (W, 720), (520, 720)])) | tinta_en(540, 80, 740, 700)
oreja_c_tinta = tinta_en(540, 80, 740, 700)
oreja_l = (lab == 3) & poli([(0, 0), (420, 0), (420, 720), (0, 720)])
ojo_l = tinta_en(295, 125, 335, 215); ojo_c = tinta_en(420, 160, 470, 245)
ceja_l = tinta_en(300, 85, 340, 115); ceja_c = tinta_en(425, 115, 485, 145)

# Lo que tapa la oreja cercana: la nuca sigue la curva hasta el lomo
base = lab.copy()
nuca = poli([(480, 60), (560, 60), (655, 80), (700, 128), (735, 220), (752, 330), (760, 450), (766, 560), (772, 660), (780, 800), (480, 800)])
base[oreja_c] = np.where(nuca[oreja_c], 2, 0)
# Lo que tapa la oreja lejana: fondo (la oreja queda detrás de todo)
base[oreja_l] = 0

corte = poli([(100, -10), (820, -10), (820, 560), (700, 700), (560, 660), (480, 580), (400, 470), (340, 430), (100, 430)])
pecho = tinta_en(250, 400, 380, 840)  # la línea del pecho va con el cuerpo aunque nazca en el mentón
cab = corte & (base > 0)
cab_base = base.copy(); cab_base[pecho] = 1
cab_t = cab & (cab_base == 4) & ~(ojo_l | ojo_c | ceja_l | ceja_c)
# Cuerpo: todo lo demás + una franja de 70 px por debajo de la cabeza (sin tinta) para que no se abra al girar
debajo = ~corte & poli([(380, 420), (W, 420), (W, H), (380, H)])
franja = corte & (distance_transform_edt(~debajo) < 70) & poli([(380, 0), (W, 0), (W, H), (380, H)])
cpo_base = base.copy(); cpo_base[franja & (cpo_base == 4)] = 1
cola_zona = poli([(1074, 1150), (W, 1150), (W, H), (1088, H), (1100, 1370), (1108, 1320), (1108, 1270), (1098, 1215)])
cpo = ((~corte) | franja) & (cpo_base > 0) & ~cola_zona & ~pecho
cola = cola_zona & (base > 0)
# La cola sigue 60 px por debajo del cuerpo (oculta) para que el giro no muestre el corte
from scipy.ndimage import binary_erosion
cola_extra = poli([(1000, 1180), (1100, 1180), (1100, 1395), (1000, 1395)]) & binary_erosion(base > 0, iterations=14)
cola = cola | cola_extra
# Oreja lejana: se estira 30 px hacia adentro (queda oculta bajo cabeza y cuello)
oreja_l_ext = binary_dilation(oreja_l, iterations=30) & (lab > 0) & poli([(0, 0), (420, 0), (420, 720), (0, 720)])

def capas(mask, lb, colores=(1, 2, 4)):
    out = {}
    out['claro'] = trazar(mask)
    if 2 in colores: out['medio'] = trazar(mask & (lb == 2))
    if 3 in colores: out['fucsia'] = trazar(mask & (lb == 3))
    if 4 in colores: out['tinta'] = trazar(mask & (lb == 4))
    return out

piezas = {
    'cola': {'medio': trazar(cola)},
    'cuerpo': capas(cpo, cpo_base),
    'oreja-lejana': {'fucsia': trazar(oreja_l_ext)},
    'cabeza': capas(cab, cab_base, (2,)) | {'tinta': trazar(cab_t)},
    'pecho': {'tinta': trazar(pecho)},
    'ojo-lejano': {'tinta': trazar(ojo_l)}, 'ojo-cercano': {'tinta': trazar(ojo_c)},
    'ceja-lejana': {'tinta': trazar(ceja_l)}, 'ceja-cercana': {'tinta': trazar(ceja_c)},
    'oreja-cercana': {'fucsia': trazar(oreja_c & ~oreja_c_tinta & (lab != 0) | (oreja_c & (lab == 3))), 'tinta': trazar(oreja_c_tinta)},
}
json.dump(piezas, open(D + '/piezas.json', 'w'))
print({k: sum(len(v) for v in p.values()) for k, p in piezas.items()})

# Para las poses nuevas: etiquetas del cuerpo (sin cola) y de la cola, en coordenadas originales
np.save(D + '/cuerpo_lab.npy', np.where(cpo, cpo_base, 0).astype(np.uint8))
np.save(D + '/cola_mask.npy', cola)
np.save(D + '/cab_mask.npy', cab | oreja_c | oreja_l)
