# Cocker por piezas (C-08)

Genera `public/img/personaje/cocker-piezas.svg`, el cocker oficial separado en piezas que usa
«Lo que aprende tu perro» (`src/app/sections/curso-grupal/lo-que-aprende/`).

- Reposo = el dibujo oficial sentado (`marca/paginas/Iconos + Personaje Integradogs/pag_034.png`),
  vectorizado por color. Coincide con el original salvo el antialias de los bordes.
- Echado y de pie se arman con piezas del dibujo oficial (cabeza, orejas, patas delanteras, muslo,
  pies) y formas nuevas con los mismos colores y el mismo tipo de trazo (`poses_def.py`).

## Requisitos

Python con `vtracer numpy pillow scipy` (por ejemplo, en un venv fuera del repo).

## Pasos (desde la raíz del repo; TRABAJO = una carpeta temporal)

```sh
python -I herramientas/cocker/etiquetas.py "marca/paginas/Iconos + Personaje Integradogs/pag_034.png" integrados-page/public/img/personaje/sentado-magenta-solo.webp TRABAJO/etiquetas.npy
cp "marca/paginas/Iconos + Personaje Integradogs/pag_034.png" TRABAJO/fuente.png
python -I herramientas/cocker/armar.py TRABAJO          # piezas del sentado → piezas.json
python -I herramientas/cocker/poses.py TRABAJO echado depie
python -I herramientas/cocker/sprite.py TRABAJO integrados-page/public/img/personaje/cocker-piezas.svg
```

(Las rutas de `herramientas/` son relativas a `integrados-page/`.)

Revisión: `componer.py` y `comparar.py` comparan el reposo con el original; `presentar.py` arma
una lámina con original, vector, echado y de pie (se corre dentro de TRABAJO).

Si cambia alguna pieza, revisar los puntos de giro en `lo-que-aprende.css`.
