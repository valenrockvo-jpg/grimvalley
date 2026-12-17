#!/usr/bin/env python3
"""Convierte los recortes de arte/recortes/ en sprites del juego y escribe arte/arte.json.

- Asigna cada recorte a una clave del juego (enemigo/…, jefe/…, animal/…, edif/…, arbol/…).
- Reduce cada dibujo con buen filtrado a SC píxeles por píxel del mundo (el juego lo dibuja
  con nearest-neighbor y la cámara lo amplía ~3×, así que conserva el detalle sin desenfocar).
- Separa partes móviles reales: banderas y aspas del molino, con el hueco rellenado.
- Detecta las ventanas iluminadas (para las luces de noche) y la paleta (para las partículas).
Los recortes originales no se tocan. Uso: python3 tools/recortar_referencias.py && python3 tools/construir_arte.py
"""
import os, json, re
import numpy as np
from PIL import Image
from scipy import ndimage

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REC = os.path.join(RAIZ, 'arte', 'recortes')
OUT = os.path.join(RAIZ, 'arte', 'sprites')
MAN = os.path.join(RAIZ, 'ASSET_MANIFEST.md')
SC_CRI, SC_EDI = 4, 3

# tamaños actuales del juego (de ASSET_MANIFEST.md): clave -> (ancho, alto) del dibujo de hoy
HOY, CAJA = {}, {}
for l in open(MAN, encoding='utf-8'):
    m = re.match(r'\| `([a-z]+/[a-z0-9_]+)` \| [^|]+ \| (\d+)×(\d+) \|', l)
    if m:
        k = m.group(1); w, h = int(m.group(2)), int(m.group(3))
        (CAJA if k.startswith('edif/') or k.startswith('arbol/') else HOY)[k] = (w, h)

# clave, hoja, celda, familia de animación, mira (1 derecha, -1 izquierda, 0 de frente), alto extra
CRIATURAS = [
 ('enemigo/bat', 2, '4_1', 'vuela', 0), ('enemigo/crow', 2, '4_0', 'ave', -1), ('enemigo/toad', 2, '4_2', 'salta', 0),
 ('enemigo/slime', 2, '4_3', 'limo', 0), ('enemigo/fungus', 2, '4_4', 'limo', 0), ('enemigo/shroomman', 2, '4_5', 'bipedo', 0),
 ('enemigo/vv_hongcol', 2, '4_6', 'mago', 0), ('enemigo/goblin', 2, '5_0', 'agil', -1), ('enemigo/kobold', 2, '5_1', 'agil', 0),
 ('enemigo/vv_gobsham', 2, '5_2', 'mago', 0), ('enemigo/golem', 2, '5_3', 'pesado', 0), ('enemigo/vv_trolmus', 2, '5_4', 'pesado', 0),
 ('enemigo/cultist', 2, '5_5', 'mago', 0), ('enemigo/wraith', 2, '5_6', 'espectro', 0), ('enemigo/knightd', 2, '6_0', 'bipedo', 0),
 ('enemigo/specknight', 2, '6_1', 'bipedo', 0), ('enemigo/ghostpirate', 2, '6_2', 'espectro', 0), ('enemigo/ghost', 2, '6_6', 'espectro', 0),
 ('enemigo/treant', 2, '6_5', 'bipedo', 0),
 ('animal/fox', 2, '2_0', 'cuadrupedo', -1), ('animal/wolf', 2, '2_1', 'cuadrupedo', -1), ('animal/stag', 2, '2_2', 'cuadrupedo', -1),
 ('animal/deer', 2, '2_3', 'cuadrupedo', -1), ('animal/rabbit', 2, '2_4', 'salta', -1), ('animal/chicken', 2, '2_6', 'ave', -1),
 ('animal/boar', 2, '3_1', 'cuadrupedo', -1), ('animal/horse', 2, '3_2', 'cuadrupedo', -1), ('animal/sheep', 2, '3_3', 'cuadrupedo', -1),
 ('animal/dog', 2, '3_4', 'cuadrupedo', 0), ('animal/cat', 2, '3_5', 'cuadrupedo', 0), ('animal/owl', 2, '3_6', 'ave', 0),
 ('animal/butterfly', 2, '6_3', 'vuela', 0),
 ('jefe/rey', 1, '0_0', 'bipedo', 0), ('jefe/murcielago', 1, '0_1', 'vuela', 0), ('jefe/golem', 1, '0_2', 'pesado', 0),
 ('jefe/arana', 1, '0_3', 'arana', 0), ('jefe/wyrm', 1, '1_1', 'gusano', -1), ('jefe/hielo', 1, '1_2', 'espectro', 0),
 ('jefe/ojo', 1, '1_3', 'ojo', 0), ('jefe/zb_raiz', 1, '2_0', 'pesado', 0), ('jefe/necro', 1, '2_1', 'espectro', 0),
 ('jefe/zb_arena', 1, '2_2', 'pesado', 0), ('jefe/zb_vigia', 1, '2_3', 'ojo', 0), ('jefe/zb_ciclo', 1, '3_0', 'cuadrupedo', -1),
 ('jefe/zb_rey', 1, '3_1', 'bipedo', 0),
]
# diseños que todavía no tienen un personaje en el juego: quedan listos y se ven en el visor
EXTRA = [('extra/espiritu_ciervo', 1, '1_0', 'espectro', 0, 46), ('extra/cuervo_jefe', 1, '3_2', 'vuela', 0, 40),
         ('extra/golem_campana', 1, '3_3', 'pesado', 0, 44), ('extra/conejo_blanco', 2, '2_5', 'salta', 0, 14),
         ('extra/gallo', 2, '3_0', 'ave', -1, 14), ('extra/goblin_lancero', 2, '5_1', 'agil', 0, 13),
         ('extra/hada', 2, '6_4', 'vuela', 0, 14)]
# edificios: clave, celda de la hoja 6 (o 5 para objetos del mundo), alias, efectos
P = lambda *a: list(a)
EDIF = [
 ('edif/fortress', 6, '0_0', [], {'bandera': [P(.50, .0, .30, .11, .49)]}),
 ('edif/castle', 6, '0_1', [], {'bandera': [P(.31, .015, .11, .075, .30), P(.745, .025, .11, .075, .735)]}),
 ('edif/hall', 6, '0_2', [], {}),
 ('edif/guildhall', 6, '0_3', ['edif/inn'], {'bandera': [P(.275, .07, .10, .07, .265), P(.775, .08, .10, .07, .765)]}),
 ('edif/watchtower', 6, '0_4', ['edif/archertower'], {'bandera': [P(.575, .0, .29, .075, .56)]}),
 ('edif/forge', 6, '1_0', ['edif/smithy', 'edif/weaponshop'], {'humo': [P(.50, .02)], 'fuego': [P(.50, .76, .09)], 'chispas': [P(.50, .70), P(.22, .80)]}),
 ('edif/smelter', 6, '1_1', [], {'humo': [P(.42, .01), P(.70, .07)], 'fuego': [P(.17, .80, .07)], 'chispas': [P(.17, .74)]}),
 ('edif/herbalist', 6, '1_2', [], {'humo': [P(.68, .05)]}),
 ('edif/alchlab', 6, '1_3', ['edif/alchemy'], {'vapor': [P(.67, .03)], 'burbujas': [P(.40, .14), P(.58, .16)], 'pulso': [P(.88, .27, .05)]}),
 ('edif/magetowerh', 6, '1_4', ['edif/magetower'], {'runas': [P(.52, .2, .32)], 'pulso': [P(.12, .37, .06), P(.60, .26, .05), P(.87, .23, .05)]}),
 ('edif/farm', 6, '2_0', [], {'humo': [P(.74, .02)]}),
 ('edif/mill', 6, '2_1', [], {'aspas': P(.53, .29, .53)}),
 ('edif/sawmill', 6, '2_2', [], {'humo': [P(.13, .01)], 'aserrin': [P(.50, .62)]}),
 ('edif/lumberyard', 6, '2_3', [], {}),
 ('extra/molino_agua', 6, '2_4', [], {}),
 ('edif/market', 6, '3_0', [], {'bandera': [P(.20, .08, .11, .08, .19), P(.55, .01, .18, .09, .54), P(.81, .18, .10, .08, .80)]}),
 ('edif/tavern', 6, '3_1', ['edif/bar'], {'humo': [P(.22, .06)]}),
 ('edif/chapel', 6, '3_2', ['edif/temple'], {'pulso': [P(.47, .06, .05)]}),
 ('edif/ranch', 6, '3_3', [], {'humo': [P(.21, .06)]}),
 ('edif/portal', 6, '3_4', ['edif/mzportal'], {'portal': P(.47, .38, .26, .30)}),
 ('edif/ruin', 5, '4_0', [], {}), ('edif/arch', 5, '4_3', [], {}), ('edif/brazier', 5, '4_2', [], {'fuego': [P(.50, .18, .25)], 'chispas': [P(.5, .1)]}),
 ('edif/obelisk', 5, '4_4', [], {'pulso': [P(.47, .55, .12)]}), ('edif/well', 5, '4_5', ['edif/wishwell'], {}),
 ('edif/tent', 5, '5_0', [], {}), ('edif/ironlamp', 5, '5_1', [], {'fuego': [P(.62, .43, .12)]}), ('edif/wagon', 5, '5_2', [], {}),
 ('edif/irongate', 5, '5_3', [], {}), ('edif/altar', 5, '5_4', [], {'fuego': [P(.20, .86, .06), P(.80, .86, .06)]}),
 ('edif/bush', 5, '1_1', [], {}), ('edif/flowerbed', 5, '1_2', [], {}), ('edif/shrooms', 5, '1_3', [], {'pulso': [P(.35, .3, .2)]}),
 ('edif/bonfire', 4, '6_4', [], {'fuego': [P(.5, .45, .3)], 'chispas': [P(.5, .3)], 'humo': [P(.5, .1)]}),
 ('edif/fence', 4, '7_0', [], {}), ('edif/barrel', 4, '6_7', [], {}),
]
ARBOLES = [('arbol/0', 5, '0_0'), ('arbol/1', 5, '0_4'), ('arbol/2', 5, '0_1')]

def cargar(h, c):
    return Image.open(os.path.join(REC, str(h), c + '.png')).convert('RGBA')

def nitido(im):
    a = np.array(im); al = a[..., 3]
    a[..., 3] = np.where(al > 110, 255, 0)
    return Image.fromarray(a)

def reducir(im, w, h):
    # premultiplica para que el borde no tome color del fondo transparente
    a = np.array(im).astype(np.float32) / 255
    a[..., :3] *= a[..., 3:4]
    r = np.array(Image.fromarray((a * 255).astype(np.uint8)).resize((w, h), Image.LANCZOS)).astype(np.float32) / 255
    al = np.clip(r[..., 3:4], 1e-4, 1)
    r[..., :3] = np.clip(r[..., :3] / al, 0, 1)
    return nitido(Image.fromarray((np.clip(r, 0, 1) * 255).astype(np.uint8)))

def paleta(im, n=6):
    a = np.array(im).reshape(-1, 4); a = a[a[:, 3] > 0][:, :3]
    if not len(a): return ['#888888']
    q = (a // 32) * 32 + 16
    v, c = np.unique(q, axis=0, return_counts=True)
    o = np.argsort(-c)[:n]
    return ['#%02x%02x%02x' % tuple(int(x) for x in v[i]) for i in o]

def luces(im):
    a = np.array(im).astype(int)
    m = (a[..., 3] > 0) & (a[..., 0] > 215) & (a[..., 1] > 140) & (a[..., 2] < 140) & (a[..., 0] - a[..., 2] > 110)
    lab, n = ndimage.label(m)
    out = []
    for i, sl in enumerate(ndimage.find_objects(lab)):
        area = (lab[sl] == i + 1).sum()
        if area < 6: continue
        cy, cx = ndimage.center_of_mass(lab == i + 1)
        out.append([round(cx, 1), round(cy, 1), round(max(3, np.sqrt(area) * 1.6), 1)])
    return out[:24]

def guardar(im, clave):
    ruta = os.path.join(OUT, clave + '.png'); os.makedirs(os.path.dirname(ruta), exist_ok=True)
    # paleta de 256 colores con transparencia: mismo aspecto a la escala del juego y ~3 veces menos peso
    q = im.quantize(colors=256, method=Image.FASTOCTREE, dither=Image.Dither.NONE)
    q.save(ruta, optimize=True); return os.path.relpath(ruta, os.path.join(RAIZ, 'arte'))

def entrada(im, clave, sc, extra):
    e = {'file': guardar(im, clave), 'fw': im.width, 'fh': im.height, 'ox': im.width // 2, 'oy': im.height - 1,
         'sc': sc, 'anims': {'idle': {'row': 0, 'frames': 1, 'fps': 1}}, 'flip': True, 'pal': paleta(im)}
    e.update(extra); return e

def separar_banderas(im, rects):
    """Busca las banderas solas: manchas de color saturado (rojo o verde azulado, no dorado) en la franja de arriba
    donde se dijo que hay banderas. Cada mancha pasa a ser una pieza que ondea; el mástil queda en la base."""
    a = np.array(im); H, W = a.shape[:2]; rgb = a[..., :3].astype(int)
    sat = rgb.max(-1) - rgb.min(-1)
    oro = (rgb[..., 0] > 140) & (rgb[..., 1] > 100) & (rgb[..., 2] < 90) & (rgb[..., 1] > rgb[..., 0] * .6)
    rojo = (rgb[..., 0] > 110) & (rgb[..., 0] > rgb[..., 1] * 1.8) & (rgb[..., 0] > rgb[..., 2] * 1.5)
    teal = (rgb[..., 1] > rgb[..., 0] + 25) & (rgb[..., 2] > rgb[..., 0] + 18)
    ylim = int(round(max(r[1] + r[3] for r in rects) * H)) + 2
    zona = np.zeros((H, W), bool); zona[:ylim] = True
    m = (a[..., 3] > 0) & zona & (sat > 35) & ~oro & (rojo | teal)
    m = ndimage.binary_closing(m, iterations=1) & (a[..., 3] > 0) & zona
    lab, n = ndimage.label(m, structure=np.ones((3, 3)))
    partes = []
    for i, sl in enumerate(ndimage.find_objects(lab)):
        comp = lab == i + 1; area = comp.sum()
        if area < 10: continue
        ys, xs = np.where(comp)
        # una bandera cuelga de un mástil: tiene que tener cielo (transparente) arriba o a un costado
        y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        borde = a[max(0, y0 - 2):y1 + 2, max(0, x0 - 2):x1 + 2, 3] == 0
        if borde.mean() < .18: continue
        sub = a[y0:y1, x0:x1].copy(); sub[..., 3] = np.where(comp[y0:y1, x0:x1], sub[..., 3], 0)
        a[..., 3][comp] = 0
        partes.append((Image.fromarray(sub), int(x0), int(y0)))
    return Image.fromarray(a), partes

def separar_aspas(im, hx, hy, r):
    """Las aspas son 4 brazos en X: se toman los píxeles dentro de 4 sectores angulares alrededor del eje."""
    a = np.array(im); H, W = a.shape[:2]; cx, cy, R = hx * W, hy * H, r * W
    yy, xx = np.mgrid[0:H, 0:W]; d = np.hypot(xx - cx, yy - cy)
    ang = np.degrees(np.arctan2(yy - cy, xx - cx))
    op = a[..., 3] > 0
    # dirección de cada brazo: la más poblada de píxeles claros lejos del eje
    claro = op & (a[..., :3].astype(int).sum(-1) > 480) & (d > .22 * W) & (d < R)
    hist, bordes = np.histogram(ang[claro], bins=72, range=(-180, 180))
    picos = []
    for i in np.argsort(-hist):
        c = (bordes[i] + bordes[i + 1]) / 2
        if all(abs((c - p + 180) % 360 - 180) > 50 for p in picos): picos.append(c)
        if len(picos) == 4: break
    sector = np.zeros_like(op)
    for p in picos:  # cada brazo es una franja recta de ancho fijo a lo largo de su eje
        ux, uy = np.cos(np.radians(p)), np.sin(np.radians(p))
        lon = (xx - cx) * ux + (yy - cy) * uy; per = np.abs(-(xx - cx) * uy + (yy - cy) * ux)
        sector |= (lon > 0) & (lon < .62 * W) & (per < .118 * W)
    sector &= yy < .57 * H
    torre = (xx > .34 * W) & (xx < .70 * W) & (yy > (hy + .06) * H)
    rgb = a[..., :3].astype(int)
    azul = (rgb[..., 2] > rgb[..., 0] + 12)  # techo cónico de pizarra: queda fijo
    piedra = (rgb.max(-1) - rgb.min(-1) < 40)
    oro = (rgb[..., 0] > 150) & (rgb[..., 1] > 110) & (rgb[..., 2] < 90)
    corona = oro & (yy > (hy + .09) * H)
    aspa = op & ((sector & ~azul & ~(piedra & torre) & ~corona) | (d <= .045 * W))
    lab, n = ndimage.label(aspa, structure=np.ones((3, 3)))  # solo la pieza grande (las 4 aspas y el eje)
    if n > 1:
        tam = ndimage.sum(aspa, lab, range(1, n + 1)); aspa = lab == (1 + int(np.argmax(tam)))
    part = a.copy(); part[..., 3] = np.where(aspa, part[..., 3], 0)
    base = a.copy()
    cono = (xx > .41 * W) & (xx < .65 * W) & (yy > .10 * H) & (yy <= (hy + .06) * H)
    hueco = aspa & (torre | cono) & (d > .045 * W)
    base[..., 3] = np.where(aspa & ~hueco, 0, base[..., 3])
    if hueco.any():
        fuente = ((torre & piedra) | (cono & azul)) & ~aspa & op
        _, (iy, ix) = ndimage.distance_transform_edt(~fuente, return_indices=True)
        base[hueco] = base[iy[hueco], ix[hueco]]
    lab, n = ndimage.label(base[..., 3] > 0, structure=np.ones((3, 3)))  # borra restos sueltos de la base
    if n > 1:
        tam = ndimage.sum(base[..., 3] > 0, lab, range(1, n + 1))
        for i, t in enumerate(tam):
            if t < 25: base[..., 3][lab == i + 1] = 0
    print('  aspas: ejes', [round(p) for p in picos])
    return Image.fromarray(base), Image.fromarray(part), (cx, cy)

def main():
    arte = {'_LEEME': 'Generado por tools/construir_arte.py desde arte/recortes/. Ver ANIMATIONS.md y ASSET_MANIFEST.md.'}
    for row in CRIATURAS + EXTRA:
        clave, h, c, fam, mira = row[:5]
        alto = row[5] if len(row) > 5 else HOY[clave][1] + (4 if clave.startswith('jefe/') else 2)
        src = cargar(h, c); sc = SC_CRI
        H = alto * sc; W = max(4, round(src.width * H / src.height))
        im = reducir(src, W, H)
        arte[clave] = entrada(im, clave, sc, {'fam': fam, 'mira': mira})
    for clave, h, c, alias, fx in EDIF:
        src = cargar(h, c); sc = SC_EDI
        bw, bh = CAJA.get(clave, (32, 48))
        s = min(bw * sc / src.width, (bh) * sc / src.height)
        im = reducir(src, max(4, round(src.width * s)), max(4, round(src.height * s)))
        e = {'fam': 'edif', 'fx': {k: v for k, v in fx.items() if k not in ('bandera', 'aspas')}}
        partes = []
        if 'bandera' in fx:
            im, ps = separar_banderas(im, fx['bandera'])
            for i, (p, x0, y0) in enumerate(ps):
                partes.append({'k': 'bandera', 'file': guardar(p, clave + '_bandera%d' % i), 'x': x0, 'y': y0, 'w': p.width, 'h': p.height})
        if 'aspas' in fx:
            im, p, (cx, cy) = separar_aspas(im, *fx['aspas'])
            partes.append({'k': 'aspas', 'file': guardar(p, clave + '_aspas'), 'x': 0, 'y': 0, 'w': p.width, 'h': p.height, 'cx': round(cx, 1), 'cy': round(cy, 1)})
        if partes: e['parts'] = partes
        e['luces'] = luces(im)
        arte[clave] = entrada(im, clave, sc, e)
        for al in alias:
            if CAJA.get(al) and CAJA[al] != (bw, bh):
                s2 = min(CAJA[al][0] / bw, CAJA[al][1] / bh)
                arte[al] = {'alias': clave, 'esc': round(min(1, s2), 3)}
            else:
                arte[al] = {'alias': clave}
    for clave, h, c in ARBOLES:
        src = cargar(h, c); sc = SC_CRI; H = 30 * sc; W = round(src.width * H / src.height)
        im = reducir(src, W, H)
        arte[clave] = entrada(im, clave, sc, {'fam': 'arbol', 'flip': False})
    json.dump(arte, open(os.path.join(RAIZ, 'arte', 'arte.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    n = sum(1 for k in arte if not k.startswith('_'))
    print(n, 'entradas;', sum(1 for k, v in arte.items() if isinstance(v, dict) and 'alias' in v), 'alias')

if __name__ == '__main__':
    main()
