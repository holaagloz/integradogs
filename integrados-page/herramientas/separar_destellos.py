"""Separa los destellos amarillos del cocker oficial para animarlos por separado.

Uso (desde integrados-page/):
    python -I herramientas/separar_destellos.py public/img/personaje/sentado-magenta.webp public/img/personaje

Escribe:
    <nombre>-solo.webp        el cocker sin destellos, en el mismo lienzo (859 x 1000)
    <nombre>-destello-N.webp  cada destello recortado
e imprime la posición de cada destello en % del lienzo, para el CSS de la portada.

Dónde un destello tapaba la oreja, el hueco se rellena con el color plano más cercano
(la ilustración es plana, sin degradados). Requiere Pillow y numpy.
"""

import sys
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

MIN_PIXELES = 400  # descarta motas sueltas


def es_amarillo(px: np.ndarray) -> np.ndarray:
    r, g, b, a = (px[..., i] for i in range(4))
    return (a > 20) & (r > 200) & (g > 160) & (b < 150) & (r - b > 90)


def componentes(mascara: np.ndarray) -> list[np.ndarray]:
    alto, ancho = mascara.shape
    visto = np.zeros_like(mascara)
    grupos = []
    for y0, x0 in zip(*np.nonzero(mascara)):
        if visto[y0, x0]:
            continue
        cola, puntos = deque([(y0, x0)]), []
        visto[y0, x0] = True
        while cola:
            y, x = cola.popleft()
            puntos.append((y, x))
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    ny, nx = y + dy, x + dx
                    if 0 <= ny < alto and 0 <= nx < ancho and mascara[ny, nx] and not visto[ny, nx]:
                        visto[ny, nx] = True
                        cola.append((ny, nx))
        if len(puntos) >= MIN_PIXELES:
            grupos.append(np.array(puntos))
    return grupos


def dilatar(mascara: np.ndarray, pasos: int) -> np.ndarray:
    m = mascara.copy()
    for _ in range(pasos):
        n = m.copy()
        n[1:] |= m[:-1]
        n[:-1] |= m[1:]
        n[:, 1:] |= m[:, :-1]
        n[:, :-1] |= m[:, 1:]
        m = n
    return m


def rellenar_vecino(img: np.ndarray, hueco: np.ndarray) -> np.ndarray:
    """Cada píxel del hueco toma el valor de su vecino válido más cercano (crecimiento por capas)."""
    img = img.copy()
    hueco = hueco.copy()
    desplazamientos = [(0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, -1), (1, -1), (-1, 1)]
    while hueco.any():
        valido = ~hueco
        nuevo = img.copy()
        lleno = np.zeros_like(hueco)
        for dy, dx in desplazamientos:
            v = np.roll(valido, (dy, dx), axis=(0, 1))
            c = np.roll(img, (dy, dx), axis=(0, 1))
            toma = hueco & v & ~lleno
            nuevo[toma] = c[toma]
            lleno |= toma
        if not lleno.any():
            break
        img, hueco = nuevo, hueco & ~lleno
    return img


def main() -> None:
    origen, destino = Path(sys.argv[1]), Path(sys.argv[2])
    img = np.array(Image.open(origen).convert('RGBA')).astype(np.int32)
    alto, ancho = img.shape[:2]
    amarillo = es_amarillo(img)

    # Color del destello: mediana de sus píxeles plenos
    plenos = amarillo & (img[..., 3] > 250)
    y_color = np.median(img[plenos][:, :3], axis=0)

    # Borde suavizado: 3 px alrededor del amarillo pertenecen al destello
    zona = dilatar(amarillo, 3)

    # Lo que queda detrás. El hueco incluye además los píxeles semitransparentes cercanos (bordes
    # mezclados), para copiar solo colores limpios: plenos o del todo transparentes.
    semitransparente = (img[..., 3] > 0) & (img[..., 3] < 255)
    hueco = zona | (semitransparente & dilatar(amarillo, 8))
    solo = rellenar_vecino(img, hueco)
    solo[hueco & (solo[..., 3] == 0)] = 0
    # Lo rellenado se ajusta al color plano más cercano de la ilustración (quita rayas de bordes mezclados)
    opacos = img[(img[..., 3] == 255) & ~hueco][:, :3]
    colores, cuentas = np.unique(opacos, axis=0, return_counts=True)
    paleta = colores[np.argsort(cuentas)[::-1][:8]]
    rellenos = hueco & (solo[..., 3] > 0)
    rgb = solo[rellenos][:, :3]
    distancia = np.linalg.norm(rgb[:, None, :] - paleta[None, :, :], axis=-1)
    cercano = distancia.argmin(axis=1)
    ajustar = distancia.min(axis=1) < 70
    rgb[ajustar] = paleta[cercano[ajustar]]
    solo[rellenos, :3] = rgb
    # Antialias del borde nuevo: alfa promediado 3 x 3 solo dentro del hueco
    a = solo[..., 3].astype(float)
    p = np.pad(a, 1, mode='edge')
    suave = sum(p[1 + dy : 1 + dy + alto, 1 + dx : 1 + dx + ancho] for dy in (-1, 0, 1) for dx in (-1, 0, 1)) / 9
    solo[..., 3] = np.where(hueco, suave.round(), a).astype(np.int32)
    Image.fromarray(solo.astype(np.uint8)).save(destino / f'{origen.stem}-solo.webp', quality=92, method=6)

    # Cada destello: su alfa es «cuánto amarillo» tiene cada píxel frente al fondo que tapa
    for n, puntos in enumerate(componentes(amarillo), start=1):
        y0, x0 = puntos.min(axis=0) - 3
        y1, x1 = puntos.max(axis=0) + 4
        y0, x0 = max(y0, 0), max(x0, 0)
        recorte = img[y0:y1, x0:x1].copy()
        fondo = solo[y0:y1, x0:x1]
        en_zona = zona[y0:y1, x0:x1]

        c = recorte[..., :3].astype(float)
        f = fondo[..., :3].astype(float)
        eje = y_color - f
        t = np.where(
            fondo[..., 3] > 200,
            np.clip(((c - f) * eje).sum(-1) / np.maximum((eje * eje).sum(-1), 1), 0, 1),
            1.0,
        )
        alfa = np.where(en_zona, recorte[..., 3] * t, 0)
        salida = recorte.copy()
        salida[..., 3] = alfa.round().astype(np.int32)
        # En los bordes sobre la oreja, el color se lleva al amarillo para que no quede un halo magenta
        mezcla = (t < 0.999) & (fondo[..., 3] > 200)
        salida[mezcla, :3] = y_color.round().astype(np.int32)
        Image.fromarray(salida.astype(np.uint8)).save(destino / f'{origen.stem}-destello-{n}.webp', lossless=True)

        w, h = x1 - x0, y1 - y0
        print(
            f'destello-{n}: left {x0 / ancho * 100:.2f}%  top {y0 / alto * 100:.2f}%  '
            f'width {w / ancho * 100:.2f}%  ({w} x {h} px)'
        )


if __name__ == '__main__':
    main()
