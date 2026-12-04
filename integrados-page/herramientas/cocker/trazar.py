"""Trazar una máscara booleana a un path SVG con vtracer (binario, curvas). Usar fill-rule evenodd."""
import io, re
import numpy as np
import vtracer
from PIL import Image

CFG = vtracer.Config(clustering='binary', mode='spline', filter_speckle=8, corner_threshold=60,
                     length_threshold=4.0, splice_threshold=45, path_precision=1)

def trazar(mask):
    if not mask.any():
        return ''
    im = Image.fromarray(np.where(mask, 0, 255).astype(np.uint8)).convert('RGB')
    b = io.BytesIO(); im.save(b, 'PNG')
    svg = CFG.convert_bytes(b.getvalue(), format='png')
    ds = [m.group(1) for m in re.finditer(r'<path d="([^"]+)"[^>]*fill="#000000"', svg)]
    if re.search(r'transform=', svg):
        raise RuntimeError('vtracer devolvió transform: revisar')
    return ''.join(ds)
