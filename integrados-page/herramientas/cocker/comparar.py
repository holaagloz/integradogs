"""Compara un render contra el mapa de etiquetas: % de píxeles con distinta etiqueta y una imagen de diferencias."""
import sys, numpy as np
from PIL import Image
from scipy.ndimage import binary_erosion
d = sys.argv[1]
lab = np.load(d + '/etiquetas.npy')
PAL = np.array([[255,255,255],[247,178,216],[226,139,192],[234,74,155],[33,25,18]], float)
r = np.asarray(Image.open(sys.argv[2]).convert('RGB'))[:lab.shape[0], :lab.shape[1]].astype(float)
rl = ((r[...,None,:]-PAL[None,None])**2).sum(-1).argmin(-1)
dif = rl != lab
fig = lab > 0
print(f'píxeles distintos: {dif.sum()} = {100*dif.sum()/fig.sum():.2f}% del perro')
# Diferencias que no son solo de borde (1 px): erosionar
nucleo = binary_erosion(dif, iterations=1)
print(f'tras quitar bordes de 1 px: {nucleo.sum()} = {100*nucleo.sum()/fig.sum():.3f}%')
vis = np.asarray(Image.open(sys.argv[2]).convert('RGB')).copy()[:lab.shape[0], :lab.shape[1]]
vis = (vis * 0.35 + 165).astype(np.uint8)
vis[dif] = [255, 0, 0]
Image.fromarray(vis).save(sys.argv[3])
