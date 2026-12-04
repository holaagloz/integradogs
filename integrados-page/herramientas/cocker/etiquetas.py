"""Mapa de etiquetas del cocker oficial: 0 fondo, 1 rosa claro, 2 rosa medio, 3 fucsia, 4 tinta.
Los destellos (amarillo) se reemplazan con la versión «solo» ya reconstruida."""
import sys
import numpy as np
from PIL import Image
src, solo, out = sys.argv[1:4]
PAL = np.array([[250,250,250],[247,178,216],[226,139,192],[234,74,155],[33,25,18],[249,210,90]], float)
def etiquetar(rgb):
    d = ((rgb[...,None,:]-PAL[None,None])**2).sum(-1)
    return d.argmin(-1)
a = np.asarray(Image.open(src).convert('RGB')).astype(float)
lab = etiquetar(a)
# Versión solo (sin destellos), en RGBA con fondo transparente, escalada al tamaño fuente
s = Image.open(solo).convert('RGBA').resize((a.shape[1], a.shape[0]), Image.LANCZOS)
s = np.asarray(s).astype(float)
ls = etiquetar(s[...,:3]); ls[s[...,3] < 128] = 0
ls[ls == 5] = 0
ama = lab == 5
# Crecer un poco la zona amarilla para cubrir el antialias
from scipy.ndimage import binary_dilation
ama = binary_dilation(ama, iterations=3)
lab[ama] = ls[ama]
print('etiquetas', np.unique(lab, return_counts=True))
np.save(out, lab.astype(np.uint8))
pal = np.array([[255,255,255],[247,178,216],[226,139,192],[234,74,155],[33,25,18],[0,255,0]], np.uint8)
Image.fromarray(pal[lab]).save(out.replace('.npy','.png'))
