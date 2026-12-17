#!/usr/bin/env python3
"""Recorta las hojas de referencia de arte/referencias/*.webp en recursos sueltos.

No supone una cuadrícula pareja: detecta cada mancha de píxeles opacos, agrupa las
manchas por filas y columnas según sus centros (k-medias en 1D) y une los pedazos
sueltos (anillos, chispas) al dibujo más cercano. Guarda cada recurso recortado,
con fondo transparente y sin reescalar, en arte/recortes/<hoja>/<fila>_<col>.png,
y una hoja de control con los números en arte/recortes/<hoja>_control.png.
Uso: python3 tools/recortar_referencias.py
"""
import os, sys, json
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REF = os.path.join(RAIZ, 'arte', 'referencias')
OUT = os.path.join(RAIZ, 'arte', 'recortes')
# hoja -> (filas, columnas) que se ven a ojo; el corte real sale de los datos
HOJAS = {'1': (4, 4), '2': (7, 7), '3': (8, 8), '4': (8, 8), '5': (6, 6), '6': (4, 5), '7': (6, 6)}

def kmeans1d(v, k, it=50):
    v = np.asarray(v, float)
    c = np.quantile(v, (np.arange(k) + .5) / k)
    for _ in range(it):
        lab = np.argmin(np.abs(v[:, None] - c[None, :]), 1)
        nc = np.array([v[lab == i].mean() if (lab == i).any() else c[i] for i in range(k)])
        if np.allclose(nc, c): break
        c = nc
    o = np.argsort(c)
    return c[o]

def recortar(h, filas, cols):
    im = Image.open(os.path.join(REF, h + '.webp')).convert('RGBA')
    a = np.array(im)
    # el borde blanco que deja el recorte del fondo se limpia: alfa bajo = transparente
    alfa = a[..., 3].astype(int)
    masc = alfa > 60
    lab, n = ndimage.label(masc, structure=np.ones((3, 3)))
    objs = ndimage.find_objects(lab)
    areas = ndimage.sum(masc, lab, range(1, n + 1))
    cen = ndimage.center_of_mass(masc, lab, range(1, n + 1))
    grandes = [i for i in range(n) if areas[i] >= 0.15 * np.median(sorted(areas)[-filas * cols:])]
    ys = [cen[i][0] for i in grandes]; xs = [cen[i][1] for i in grandes]
    cy = kmeans1d(ys, filas)
    celdas = {}
    for i in range(n):
        if areas[i] < 6: continue
        y, x = cen[i]
        r = int(np.argmin(np.abs(cy - y)))
        celdas.setdefault(r, []).append(i)
    res = {}
    for r in range(filas):
        ids = celdas.get(r, [])
        gx = [cen[i][1] for i in ids if i in grandes]
        cx = kmeans1d(gx, cols) if len(gx) >= cols else np.linspace(0, a.shape[1], cols + 2)[1:-1]
        for i in ids:
            c = int(np.argmin(np.abs(cx - cen[i][1])))
            res.setdefault((r, c), []).append(i)
    os.makedirs(os.path.join(OUT, h), exist_ok=True)
    ctrl = im.copy(); d = ImageDraw.Draw(ctrl)
    info = {}
    for (r, c), ids in sorted(res.items()):
        m = np.isin(lab, [i + 1 for i in ids])
        yy, xx = np.where(m)
        y0, y1, x0, x1 = yy.min(), yy.max() + 1, xx.min(), xx.max() + 1
        pieza = a[y0:y1, x0:x1].copy()
        pieza[..., 3] = np.where(m[y0:y1, x0:x1], pieza[..., 3], 0)
        # quita el halo blanco: píxeles casi blancos con alfa parcial
        rgb = pieza[..., :3].astype(int)
        halo = (rgb.min(-1) > 200) & (pieza[..., 3] < 250)
        pieza[..., 3][halo] = 0
        Image.fromarray(pieza).save(os.path.join(OUT, h, '%d_%d.png' % (r, c)))
        info['%d_%d' % (r, c)] = [int(x0), int(y0), int(x1 - x0), int(y1 - y0)]
        d.rectangle([x0, y0, x1, y1], outline=(255, 0, 0, 255))
        d.text((x0 + 2, y0 + 2), '%d_%d' % (r, c), fill=(255, 0, 0, 255))
    bg = Image.new('RGBA', ctrl.size, (40, 40, 48, 255)); bg.alpha_composite(ctrl)
    bg.convert('RGB').save(os.path.join(OUT, h + '_control.png'))
    falt = [(r, c) for r in range(filas) for c in range(cols) if (r, c) not in res]
    print('hoja', h, 'piezas', len(res), 'faltan', falt)
    return info

if __name__ == '__main__':
    todo = {h: recortar(h, *rc) for h, rc in HOJAS.items()}
    json.dump(todo, open(os.path.join(OUT, 'cajas.json'), 'w'), indent=1)
