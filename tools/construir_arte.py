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
# VARIANTES: personajes sin diseño propio en las hojas. Se hacen a partir del diseño nuevo más parecido,
# cambiando el color (se conservan el dorado y la gema del emblema) y el tamaño. Son variantes, no dibujos únicos:
# cuando llegue una hoja con el diseño propio, se pasa la clave a CRIATURAS y listo.
# clave, hoja, celda, familia, mira, color objetivo (None = sin cambio), saturación (0-1)
VARIANTES = [
 ('enemigo/rat', 2, '3_1', 'cuadrupedo', -1, '#7a6a5a', .25), ('enemigo/spider', 1, '0_3', 'arana', 0, None, 0),
 ('enemigo/skel', 2, '6_0', 'bipedo', 0, '#e8e0cc', .12), ('enemigo/skelwar', 2, '6_1', 'bipedo', 0, '#ece4d2', .1),
 ('enemigo/skelarch', 7, '2_5', 'agil', 0, '#d8d0bc', .1), ('enemigo/zombie', 2, '6_0', 'bipedo', 0, '#9ab08a', .3),
 ('enemigo/ghoul', 2, '6_6', 'espectro', 0, '#6a8a6a', .35), ('enemigo/imp', 2, '5_0', 'agil', -1, '#c83a2a', .7),
 ('enemigo/icewolf', 2, '2_1', 'cuadrupedo', -1, '#bcd8f0', .4), ('enemigo/mimic', 3, '7_0', 'salta', 0, None, 0),
 ('enemigo/orc', 2, '5_1', 'agil', 0, '#5a7a3a', .45), ('enemigo/bandit', 7, '1_3', 'agil', 0, '#8a1a2a', .55),
 ('enemigo/cultmage', 2, '5_5', 'mago', 0, '#6a1a5a', .6), ('enemigo/troll', 2, '5_4', 'pesado', 0, '#6a5a3a', .35),
 ('enemigo/mummy', 2, '6_6', 'espectro', 0, '#d8c8a0', .3), ('enemigo/werewolf', 2, '2_1', 'cuadrupedo', -1, '#5a4a3a', .35),
 ('enemigo/minotaur', 2, '3_1', 'cuadrupedo', -1, '#5a3a1e', .5), ('enemigo/lich', 1, '2_1', 'espectro', 0, '#5a3a8a', .55),
 ('enemigo/bloodmage', 7, '4_2', 'mago', 0, None, 0), ('enemigo/darkelf', 7, '2_5', 'agil', 0, '#3a3a5e', .4),
 ('enemigo/barbarian', 7, '4_4', 'bipedo', 0, None, 0), ('enemigo/swampwitch', 7, '3_2', 'mago', 0, '#4a6a2a', .45),
 ('enemigo/scorpion', 1, '0_3', 'arana', 0, '#b8782a', .65), ('enemigo/snake', 1, '1_1', 'gusano', -1, '#4a8a3a', .6),
 ('enemigo/rockworm', 1, '1_1', 'gusano', -1, '#7a7488', .15), ('enemigo/fireel', 2, '6_5', 'espectro', 0, '#ff7a2a', .9),
 ('enemigo/iceel', 2, '5_6', 'espectro', 0, '#8ac8f0', .6), ('enemigo/gargoyle', 1, '0_1', 'vuela', 0, '#7a7a80', .08),
 ('enemigo/harpy', 2, '6_4', 'vuela', 0, '#8a5a7a', .45), ('enemigo/crab', 1, '0_3', 'arana', 0, '#c84a2a', .75),
 ('enemigo/vv_aratej', 1, '0_3', 'arana', 0, '#6a4a9a', .5), ('enemigo/vv_bandarq', 7, '0_0', 'agil', 0, None, 0),
 ('enemigo/vv_cuertor', 2, '4_0', 'ave', 0, '#3a5ac8', .6), ('enemigo/vv_escoro', 1, '0_3', 'arana', 0, '#e8b83a', .8),
 ('enemigo/vv_faraon', 1, '2_1', 'espectro', 0, '#d8b860', .55), ('enemigo/vv_gustit', 1, '1_1', 'gusano', -1, '#c8a060', .45),
 ('enemigo/vv_bandoas', 7, '5_1', 'agil', 0, None, 0), ('enemigo/vv_barbdun', 7, '4_4', 'bipedo', 0, '#c89a5a', .45),
 ('enemigo/vv_saptox', 2, '4_2', 'salta', 0, '#8a3ac8', .6), ('enemigo/vv_brujanc', 7, '5_0', 'mago', 0, '#4a5a3a', .35),
 ('enemigo/vv_zombhin', 2, '5_3', 'pesado', 0, '#8aa07a', .35), ('enemigo/vv_serpcie', 1, '1_1', 'gusano', -1, '#3a5a3a', .45),
 ('enemigo/vv_loboalf', 2, '2_1', 'cuadrupedo', -1, '#e0f0ff', .3), ('enemigo/vv_yeti', 2, '5_4', 'pesado', 0, '#e8eef4', .12),
 ('enemigo/vv_cabhel', 2, '6_0', 'bipedo', 0, '#8ab8e0', .55), ('enemigo/vv_espvent', 2, '5_6', 'espectro', 0, '#d0e4f4', .3),
 ('enemigo/vv_lobblan', 2, '2_1', 'cuadrupedo', -1, '#f0f0f0', .05), ('enemigo/vv_diabinf', 2, '5_0', 'agil', -1, '#e8541a', .85),
 ('enemigo/vv_orcmag', 2, '5_1', 'agil', 0, '#c84a1a', .8), ('enemigo/vv_minign', 2, '3_1', 'cuadrupedo', -1, '#d8541a', .85),
 ('enemigo/vv_elelav', 2, '6_5', 'espectro', 0, '#e8381a', .95), ('enemigo/vv_magsan', 7, '4_2', 'mago', 0, '#6a0a1a', .7),
 ('enemigo/z_bark', 2, '5_3', 'pesado', 0, '#6a5a3a', .45), ('enemigo/z_res', 2, '5_6', 'espectro', 0, '#7a6aa0', .4),
 ('jefe/zb_hielo', 1, '3_3', 'pesado', 0, '#9ac8f0', .55),
 ('animal/bear', 2, '3_1', 'cuadrupedo', -1, '#5a3a22', .5), ('animal/goat', 2, '2_3', 'cuadrupedo', -1, '#c8c0b0', .12),
 ('animal/squirrel', 2, '2_0', 'cuadrupedo', -1, '#a8582a', .7), ('animal/hedgehog', 2, '3_1', 'cuadrupedo', -1, '#7a5a3a', .45),
 ('animal/badger', 2, '3_1', 'cuadrupedo', -1, '#5a5a5a', .08), ('animal/duck', 2, '2_6', 'ave', -1, '#c8a050', .5),
 ('animal/frog', 2, '4_2', 'salta', 0, '#5aa03a', .7), ('animal/turtle', 1, '2_2', 'cuadrupedo', -1, '#5a7a4a', .4),
 ('animal/lynx', 2, '3_5', 'cuadrupedo', 0, '#c89a5a', .5), ('animal/moose', 2, '2_2', 'cuadrupedo', -1, '#4a3020', .5),
 ('animal/bison', 2, '3_1', 'cuadrupedo', -1, '#3a2a1a', .45), ('animal/pig', 2, '3_1', 'cuadrupedo', -1, '#e0a0a0', .45),
]

def recolor(im, objetivo, sat):
    """Lleva el tono del dibujo al color objetivo y conserva el dorado y el verde azulado del emblema y los ojos."""
    if not objetivo: return im
    import colorsys
    a = np.array(im).astype(np.float32) / 255
    rgb = a[..., :3]; mx = rgb.max(-1); mn = rgb.min(-1)
    v = mx; s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    oro = (r > .55) & (g > .40) & (b < .35) & (g > r * .6)
    teal = (g > r + .10) & (b > r + .07) & (s > .35)
    th, ts_, tv = colorsys.rgb_to_hsv(*[int(objetivo[i:i + 2], 16) / 255 for i in (1, 3, 5)])
    cuerpo = (a[..., 3] > 0) & ~oro & ~teal
    if not cuerpo.any(): return im
    k = np.clip(tv / max(np.median(v[cuerpo]), .05), .55, 1.9)
    nv = np.clip(v * k, 0, 1); ns = np.clip(s * .35 * min(1, ts_ / .25) + sat * .65 * np.minimum(1, s * 3 + .3), 0, 1)
    # hsv -> rgb vectorizado
    h6 = th * 6; i = int(h6) % 6; f = h6 - int(h6)
    p_ = nv * (1 - ns); q_ = nv * (1 - ns * f); t_ = nv * (1 - ns * (1 - f))
    sel = [(nv, t_, p_), (q_, nv, p_), (p_, nv, t_), (p_, q_, nv), (t_, p_, nv), (nv, p_, q_)][i]
    out = a.copy()
    for c in range(3): out[..., c] = np.where(cuerpo, sel[c], rgb[..., c])
    return Image.fromarray((out * 255).astype(np.uint8))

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
 ('edif/market', 6, '3_0', [], {'bandera': [P(.20, .08, .11, .08, .19), P(.55, .01, .18, .09, .54), P(.81, .18, .10, .14, .80)]}),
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
# EDIF_VAR: edificio, base (hoja/celda), modo ('techo' = solo el techo de pizarra, 'todo' = todo el dibujo), color, saturación, ícono del cartel (hoja/celda) o None
B = {'F': '6/0_0', 'C': '6/0_1', 'H': '6/0_2', 'G': '6/0_3', 'W': '6/0_4', 'FO': '6/1_0', 'SM': '6/1_1', 'HE': '6/1_2', 'AL': '6/1_3',
     'MT': '6/1_4', 'FA': '6/2_0', 'MI': '6/2_1', 'SA': '6/2_2', 'LU': '6/2_3', 'WM': '6/2_4', 'MK': '6/3_0', 'TA': '6/3_1', 'CH': '6/3_2', 'RA': '6/3_3', 'PO': '6/3_4'}
T, O = 'techo', 'todo'
EDIF_VAR = [
 ('potion', 'AL', T, '#3a8a5a', .5, '3/6_4'), ('armory', 'FO', T, '#3a3a48', .2, '3/4_1'), ('arena', 'F', T, '#8a1a1a', .6, '3/0_1'),
 ('crypt', 'CH', T, '#2a2a3a', .2, '3/7_0'), ('mine', '5/4_1', O, None, 0, '3/7_4'), ('port', 'LU', T, '#2a5a8a', .5, '4/1_7'),
 ('navalport', 'LU', T, '#1a3a6a', .55, '4/3_2'), ('library', 'MT', T, '#4a2a6a', .5, '3/2_6'), ('carriage', 'RA', T, '#6a3a1a', .5, '5/5_2'),
 ('bank', 'G', T, '#1a1a2a', .2, '3/7_1'), ('casino', 'TA', T, '#8a1a1a', .6, '4/0_1'), ('observatory', 'MT', T, '#1a2a5a', .5, '3/6_3'),
 ('hunt', 'FA', T, '#5a3a1a', .5, '3/2_0'), ('stall', '5/5_0', T, '#8a3a1a', .5, '4/3_6'), ('smokehouse', 'FA', T, '#3a3028', .2, '4/4_0'),
 ('fish', 'TA', T, '#2a6a8a', .55, '4/3_2'), ('butcher', 'TA', T, '#8a2a2a', .55, '4/4_0'), ('music', 'TA', T, '#6a2a6a', .5, '7/2_3'),
 ('restaurant', 'TA', T, '#3a1a3a', .4, '4/4_2'), ('fastfood', 'FA', T, '#8a5a1a', .55, '4/4_1'), ('carpenter', 'SA', T, '#5a4a2a', .4, '4/6_1'),
 ('seeds', 'HE', T, '#4a7a2a', .5, '4/2_6'), ('toolfarm', 'FO', T, '#5a7a2a', .45, '3/7_6'), ('toolhunt', 'FO', T, '#6a4a2a', .45, '3/2_3'),
 ('toolfish', 'FO', T, '#2a5a7a', .5, '3/7_5'), ('granary', 'FA', T, '#a07a2a', .55, '4/2_0'), ('house', 'FA', T, '#7a5a3a', .4, None),
 ('villa', 'H', T, '#5a5a6a', .12, None), ('mansion', 'G', T, '#2a1a2a', .3, None), ('lab', 'AL', T, '#3a3a6a', .4, '3/2_7'),
 ('guardpost', 'W', T, '#5a2a2a', .5, '3/3_1'), ('arcanum', 'MT', T, '#6a2a8a', .55, '3/2_5'), ('cemetery', '5/5_3', O, '#6a6a78', .08, None),
 ('school', 'H', T, '#2a4a7a', .5, '3/2_6'), ('hospital', 'CH', T, '#8a8a9a', .1, '3/6_4'), ('barracks', 'F', T, '#3a2a2a', .3, '3/0_0'),
 ('pool', 'WM', T, '#2a7aa0', .55, '4/6_6'), ('airbase', 'W', T, '#4a5a6a', .2, '3/3_5'), ('lamp', '5/5_1', O, None, 0, None),
 ('grave', '5/4_4', O, '#6a6a70', .05, None), ('tree', '5/0_5', O, '#5a6a8a', .35, None), ('garden', '5/1_2', O, '#5a1a3a', .5, None),
 ('fountain', '5/4_5', O, '#3a8aa0', .45, None), ('rod', '4/7_3', O, '#7a8aa0', .2, None), ('mason', 'SM', T, '#7a6a5a', .2, '4/5_2'),
 ('woodcut', 'LU', T, '#5a3a1a', .45, '4/5_0'), ('greenhouse', 'AL', T, '#3a8a3a', .55, '4/2_3'), ('augur', 'MT', T, '#2a6a6a', .5, '3/6_2'),
 ('toolwood', 'FO', T, '#6a5a2a', .45, '3/1_0'), ('bench', '4/7_6', O, '#8a8a8a', .03, None), ('pumpkin', '5/1_3', O, '#e8781a', .85, None),
 ('banner', '5/5_1', O, '#8a1a1a', .5, None), ('scare', '4/7_7:izq', O, '#a08050', .4, None), ('skull', '4/7_3', O, '#e8e0cc', .1, None),
 ('cage', '2/4_0', O, None, 0, None), ('cauldron', '4/6_6', O, '#3a3440', .15, None), ('gargoyle', '1/0_1', O, '#7a7a80', .05, None),
 ('crystal', '5/1_4', O, None, 0, None), ('bellt', 'W', T, '#4a4a5a', .15, None), ('statue', '7/0_1', O, '#9a9a9a', .04, None),
 ('quarry', '5/1_4', O, '#8a8070', .1, None), ('ironmine', '5/4_1', O, None, 0, '4/1_3'), ('pawnshop', 'TA', T, '#5a4a2a', .4, '3/6_7'),
 ('jeweler', 'G', T, '#1a3a3a', .4, '4/0_6'), ('mint', 'SM', T, '#8a7a2a', .55, '3/7_1'), ('dragonlair', 'C', T, '#a07a1a', .65, '1/3_0'),
 ('astralbank', 'G', T, '#2a2a6a', .55, '4/0_2'), ('obsidian', 'F', T, '#1a1020', .3, '4/1_4'), ('orchard', 'FA', T, '#3a5a2a', .5, '4/3_6'),
 ('apiary', 'HE', T, '#c8a02a', .6, '4/2_4'), ('mushroom', '5/4_1', O, '#6a5a7a', .2, '4/3_7'), ('bakery', 'FO', T, '#8a5a2a', .5, '4/3_1'),
 ('vineyard', 'FA', T, '#5a1a3a', .5, '4/3_0'), ('tailor', 'TA', T, '#2a2a3a', .25, '4/5_5'), ('perfumery', 'AL', T, '#6a3a6a', .45, '4/4_7'),
 ('auction', 'MK', T, '#6a1a1a', .55, '4/5_6'), ('cottage', 'FA', T, '#4a6a3a', .45, None), ('manor', 'G', T, '#4a2a1a', .45, None),
 ('firebrigade', 'W', T, '#a02a1a', .7, '4/6_6'), ('bathhouse', 'WM', T, '#4a8aa0', .45, '4/5_4'), ('orphanage', 'H', T, '#7a5a6a', .3, '4/6_3'),
 ('theater', 'MK', T, '#3a1a4a', .45, '7/2_3'), ('courthouse', 'CH', T, '#3a3a5a', .3, '4/5_6'), ('monument', '5/4_4', O, '#8a8a90', .05, None),
 ('cathedral', 'CH', T, '#2a2a3a', .25, None), ('archive', 'MT', T, '#5a4a2a', .4, '4/5_6'), ('stargazer', 'MT', T, '#1a1a4a', .5, '3/6_3'),
 ('archery', '5/5_0', T, '#5a2a2a', .5, '3/2_0'), ('ballista', '5/5_2', O, '#6a4a2a', .45, None), ('warehouse', 'LU', T, '#4a3a2a', .3, '4/6_7'),
 ('deepquarry', '5/1_4', O, '#4a4a5a', .15, None), ('goldmine', '5/4_1', O, None, 0, '4/1_2'), ('crystalmine', '5/4_1', O, None, 0, '4/1_7'),
 ('skulls', '5/4_0', O, '#e0d8c0', .1, None), ('hedge', '5/1_1', O, '#2a6a2a', .55, None), ('mausoleum', '5/5_4', O, '#7a7a80', .05, None),
 ('dragonst', '1/3_0', O, '#8a8a8a', .04, None), ('eternalflame', '5/4_2', O, None, 0, None), ('candlemaker', 'TA', T, '#a08a3a', .5, '4/7_3'),
 ('brewery', 'TA', T, '#6a3a1a', .5, '4/6_7'), ('glassworks', 'SM', T, '#2a8a8a', .5, '3/6_5'), ('printshop', 'H', T, '#3a3a3a', .1, '3/2_7'),
 ('silkhouse', 'G', T, '#6a2a5a', .5, '4/5_5'), ('gemcutter', 'FO', T, '#3a2a6a', .5, '4/0_5'), ('distillery', 'SM', T, '#2a1a3a', .4, '4/4_5'),
 ('hen', 'RA', T, '#8a6a2a', .5, '2/2_6'), ('fishpond', 'WM', T, '#2a4a6a', .5, '4/3_2'), ('pigsty', 'RA', T, '#7a4a3a', .45, '2/3_1'),
 ('cheese', 'FA', T, '#c8a02a', .6, '4/3_5'), ('barber', 'TA', T, '#8a2a2a', .5, '3/0_7'), ('bookstore', 'TA', T, '#2a3a5a', .45, '3/2_6'),
 ('toyshop', 'MK', T, '#a04a6a', .5, '2/2_4'), ('spice', 'MK', T, '#a05a1a', .6, '4/2_2'), ('magicshop', 'AL', T, '#5a2a8a', .55, '4/0_5'),
 ('rowhouse', 'H', T, '#5a3a2a', .35, None), ('library0', 'H', T, '#3a5a3a', .4, '3/2_6'), ('clinic', 'HE', T, '#8a3a3a', .5, '3/6_6'),
 ('park', '5/0_1', O, None, 0, None), ('clocktower', 'W', T, '#3a3a5a', .3, '3/6_3'), ('lighthouse', 'W', T, '#8a1a1a', .6, None),
 ('herbgarden', 'HE', T, '#3a6a3a', .45, '4/2_5'), ('scriptorium', 'CH', T, '#5a4a3a', .3, '4/5_6'), ('mageacademy', 'C', T, '#4a2a7a', .55, '3/2_5'),
 ('catapult', '5/5_2', O, '#4a3a2a', .4, None), ('wardtotem', '5/4_4', O, '#2a8a7a', .45, None), ('claypit', '5/1_4', O, '#a05a3a', .5, None),
 ('bigstore', 'LU', T, '#3a3a2a', .2, '3/7_0'), ('saltmine', '5/4_1', O, None, 0, '4/1_6'), ('barrels', '4/6_7', O, None, 0, None),
 ('haystack', '4/2_0', O, None, 0, None), ('birdbath', '4/6_6', O, '#8a8a90', .05, None), ('sundial', '5/4_0', O, None, 0, None),
 ('stonecircle', '5/4_3', O, '#8a8a8a', .05, None), ('gazebo', '5/4_5', O, '#6a5a7a', .25, None), ('ravenstatue', '1/3_2', O, '#8a8a90', .04, None),
 ('moonfountain', '5/4_5', O, '#8ab0e0', .45, None), ('runepillars', '5/4_3', O, '#4a8a8a', .3, None), ('dragonskull', '2/6_6', O, '#e0d8c0', .1, None),
 ('angel', '7/5_2', O, '#a0a0a8', .04, None), ('candles', '5/5_4', O, '#5a4a3a', .2, None), ('wallwood', '4/7_0:izq', O, None, 0, None),
 ('wallstone', '5/5_3', O, '#7a7a80', .04, None), ('cartographer', 'H', T, '#2a5a5a', .45, '4/7_7:izq'), ('anatomy', 'AL', T, '#5a1a1a', .5, '4/5_7'),
 ('curiosities', 'MT', T, '#5a3a5a', .4, '3/7_3'), ('runeforge', 'FO', T, '#2a3a7a', .55, '3/0_3'), ('engineers', 'SM', T, '#5a5a3a', .3, '3/7_7'),
 ('university', 'C', T, '#2a2a4a', .35, '3/2_7'), ('dragonlab', 'CH', T, '#6a1a1a', .55, '1/3_0'), ('taskhouse', 'H', T, '#6a5a3a', .35, '4/5_6'),
 ('trono_puerta', '5/4_1', O, None, 0, None), ('powershop', 'MT', T, '#7a2a2a', .55, '4/0_0'), ('toolshop', 'FO', T, '#4a4a4a', .1, '3/7_7'),
]

# ÍCONOS de objetos (inventario, tienda, equipo, objeto en la mano): de las hojas 3 y 4, según tipo y material.
MAT = [('madera|roble|aprendiz', '#9a6a3a'), ('piedra|roca', '#8a8499'), ('cobre', '#c87a4a'), ('plata', '#d8dce8'), ('platino', '#eef2f8'),
       ('oro|dorad|rey|trueno', '#e8c45a'), ('esmeralda', '#3aa86a'), ('amatista', '#9a5ad0'), ('topacio', '#e8a83a'), ('zafiro', '#3a6ae8'),
       ('rubí', '#d83a4a'), ('diamante', '#a8e8ff'), ('mithril', '#bfe6ff'), ('obsidiana|sombr|abismo|noctur', '#4a3a6a'),
       ('cristal|escarcha|hielo', '#7fd0ff'), ('volcán|ceniza|fuego', '#e86a2a'), ('venen|pútrid', '#6aa03a')]
def material(n):
    n = n.lower()
    for pat, col in MAT:
        if re.search(pat, n): return col
    return None
def icono_de(k, sh, n, forma):
    """Devuelve (hoja/celda, color de metal o None, color de todo o None)."""
    nl = n.lower(); m = material(n)
    if sh == 'w':
        if forma == 'sword':
            if re.search('escarcha|cristal|hielo', nl): return '3/0_2', None, None
            if re.search('sombr|abismo|obsidiana', nl): return '3/0_3', None, None
            if re.search('volcán|fuego', nl): return '3/0_4', None, None
            if re.search('rubí|sangre', nl): return '3/0_1', None, None
            if re.search('esmeralda|venen', nl): return '3/0_5', None, None
            return '3/0_0', m, None
        if forma == 'dagger': return ('3/0_7' if re.search('dagas', nl) else '3/0_6'), m, None
        if forma == 'axe':
            if re.search('rubí|sangre', nl): return '3/1_1', None, None
            if re.search('escarcha|cristal|zafiro|diamante', nl): return '3/1_2', m if 'zafiro' in nl else None, None
            if re.search('esmeralda', nl): return '3/1_3', None, None
            return '3/1_0', m, None
        if forma == 'hammer':
            if re.search('martillo', nl): return '3/1_6', m, None
            if re.search('amatista|obsidiana', nl): return '3/1_5', None, None
            return '3/1_4', m, None
        if forma == 'spear': return '3/2_4', m, None
        if forma == 'bow':
            if re.search('venen', nl): return '3/2_2', None, None
            return '3/2_0', None, None
        if forma in ('staff',): return '3/2_4', None, m if m and m != '#9a6a3a' else None
        if forma == 'wand': return '3/2_5', None, m if m and m not in ('#9a6a3a', '#9a5ad0') else None
        if forma == 'book': return ('3/2_6' if 'abismo' in nl else '3/2_7'), None, None
        if forma == 'scythe': return '3/0_6', m, None
        if forma == 'pick': return '3/7_4', m, None
        return '3/0_0', m, None
    if sh in 'ahbg':
        fila = {'a': '4', 'h': '3', 'b': '5', 'g': '5'}[sh]
        if sh == 'g': return ('3/5_6' if 'cuero' in nl else '3/5_7'), None, None
        if 'cuero' in nl: return '3/%s_0' % fila, None, None
        if re.search('oro', nl): return '3/%s_2' % fila, None, None
        if re.search('esmeralda', nl): return '3/%s_3' % fila, None, None
        if re.search('amatista|obsidiana', nl): return '3/%s_4' % fila, None, None
        if re.search('zafiro|cristal|mithril', nl): return '3/%s_5' % fila, None, None
        return '3/%s_1' % fila, m, None
    if sh == 'r': return ('3/6_1', None, '#d83a4a') if 'rubí' in nl else ('3/6_2', None, None)
    FIJO = {'heal': '3/6_4', 'str': ('4/4_6', None, '#e8882a'), 'spd': '3/6_6', 'manapot': '3/6_5', 'bread': '4/3_1', 'bread_c': '4/3_1',
            'meat': '4/4_0', 'meat_c': '4/4_0', 'meat_r': ('4/4_0', None, '#c85a5a'), 'fishd': '4/4_1', 'fish_c': '4/4_1', 'salmon_c': '4/4_1',
            'fish_r': '4/3_2', 'salmon': ('4/3_2', None, '#e88a7a'), 'gfish': ('4/3_2', None, '#e8c45a'), 'apple': '4/3_6', 'stew': '4/3_4',
            'fsoup': '4/4_3', 'carrot_s': '4/3_4', 'bandage': '4/5_4', 'torch': '4/7_3', 'bomb': ('4/4_7', None, '#3a3440'), 'wisscroll': '4/5_6',
            'berry': '4/2_7', 'water': '3/6_5', 'tea': ('4/4_3', None, '#8a5a2a'), 'juice': '4/4_6', 'milk': ('4/6_6', None, '#e8e4dc'),
            'milkb': ('4/6_6', None, '#e8e4dc'), 'egg': ('4/5_3', None, '#f0e8d8'), 'egg_c': ('4/4_2', None, '#e8c45a'), 'omelet': ('4/4_2', None, '#e8c45a'),
            'carrot': '4/3_3', 'pie': '4/4_4', 'wheat': '4/2_0', 'seed_wheat': '4/2_6', 'seed_carrot': '4/2_6', 'seed_berry': '4/2_7',
            'nails': '4/1_3', 'wool': '4/5_3', 'hide': '4/5_7', 'shovel': '3/7_6', 'hammer': '3/7_7', 'rod': '3/7_5',
            'boot': ('3/5_0', None, '#6a6458'), 'trophy': '4/0_0', 'sx_alea': '4/1_7', 'sx_herb': ('4/2_2', None, '#7a9ae8'),
            'sx_scale': ('4/0_3', None, '#2a7a8a'), 'sx_relic': '3/6_2', 'sx_fo': ('4/4_5', None, '#4ac86a'), 'sx_fh': '4/1_6',
            'sx_fp': ('4/5_1', None, '#d8b878'), 'sx_fs': '4/0_6', 'sx_fc': '3/6_3', 'sx_corona': '4/0_0'}
    if k in FIJO:
        v = FIJO[k]; return (v, None, None) if isinstance(v, str) else v
    if k.startswith('pick_'): return '3/7_4', m, None
    if k.startswith('axe_'): return '3/1_0', m, None
    return None
MINS_IC = {'m_cristal': '4/1_7', 'm_gema': '4/0_1', 'm_obsid': '4/1_4', 'm_mith': ('4/1_3', '#bfe6ff'), 'm_cobre': '4/1_1', 'm_plata': '4/1_3',
           'm_oro': '4/1_2', 'm_esme': '4/0_3', 'm_amat': '4/0_5', 'm_topa': '4/0_4', 'm_zafi': '4/0_2', 'm_plat': ('4/1_3', '#eef2f8'), 'm_diam': '4/0_6'}
TIER = [None, '#8a8499', '#b8c0cc', '#d8dee8', '#bfe6ff']

def tinte_metal(im, col):
    """Tiñe solo el metal (píxeles claros y poco saturados), sin tocar madera, dorado ni gemas."""
    a = np.array(im).astype(np.float32) / 255; rgb = a[..., :3]
    mx = rgb.max(-1); mn = rgb.min(-1); s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    metal = (a[..., 3] > 0) & (s < .22) & (mx > .28)
    t = np.array([int(col[i:i + 2], 16) / 255 for i in (1, 3, 5)])
    lum = rgb.mean(-1, keepdims=True); ref = max(t.mean(), .05)
    nuevo = np.clip(t * lum / ref * .85 + lum * .15, 0, 1)
    out = a.copy(); out[..., :3] = np.where(metal[..., None], nuevo, rgb)
    return Image.fromarray((out * 255).astype(np.uint8))

def icono_img(ref, metal=None, todo=None, lado=32):
    h, c = ref.split('/', 1); im = cargar(int(h), c); im = im.crop(im.getbbox())
    if metal: im = tinte_metal(im, metal)
    if todo: im = recolor(im, todo, .6)
    s = min(lado / im.width, lado / im.height)
    im = reducir(im, max(1, round(im.width * s)), max(1, round(im.height * s)))
    lienzo = Image.new('RGBA', (lado, lado)); lienzo.alpha_composite(im, ((lado - im.width) // 2, (lado - im.height) // 2))
    return lienzo

# SUELOS: texturas que se repiten (64×64 = 4×4 casillas) sacadas de la hoja 5 (pasto, agua, camino, piedra) y la 4 (tablas, losas)
def sin_costura(a):
    """Mezcla la textura con ella misma corrida media vuelta: los bordes quedan continuos al repetirla."""
    n = a.shape[0]; b = np.roll(np.roll(a, n // 2, 0), n // 2, 1)
    yy, xx = np.mgrid[0:n, 0:n] / (n - 1)
    w = (np.minimum(np.minimum(xx, 1 - xx), np.minimum(yy, 1 - yy)) * 2)[..., None]
    w = np.clip(w * 1.6, 0, 1)
    return a * w + b * (1 - w)
def textura(ref, caja=None, lado=64, agua=False):
    """lado=None: deja el recorte a su tamaño (sin estirar)."""
    h, c = ref.split('/', 1); im = cargar(int(h), c).convert('RGBA'); a = np.array(im).astype(np.float32)
    if agua:  # el cuadrado más grande que sea todo agua
        rgb = a[..., :3]; m = ((rgb[..., 2] > rgb[..., 0] + 25) & (a[..., 3] > 0)).astype(np.float32)
        H, W = m.shape; mejor = None
        for L in range(min(H, W), 12, -2):
            ii = np.pad(m.cumsum(0).cumsum(1), ((1, 0), (1, 0)))
            S = ii[L:, L:] - ii[:-L, L:] - ii[L:, :-L] + ii[:-L, :-L]
            if S.max() >= L * L * .97:
                y0, x0 = np.unravel_index(np.argmax(S), S.shape); mejor = (x0, y0, L); break
        x0, y0, L = mejor; a = a[y0:y0 + L, x0:x0 + L]
    elif caja:
        H, W = a.shape[:2]; x0, y0, x1, y1 = caja; a = a[int(y0 * H):int(y1 * H), int(x0 * W):int(x1 * W)]
    L = min(a.shape[:2]); a = a[:L, :L]
    if lado is None: lado = L - L % 2
    im = reducir(Image.fromarray(a.astype(np.uint8)), lado, lado) if lado < L else Image.fromarray(a.astype(np.uint8)).resize((lado, lado), Image.NEAREST)
    t = sin_costura(np.array(im).astype(np.float32)); t[..., 3] = 255
    return Image.fromarray(np.clip(t, 0, 255).astype(np.uint8))
SUELOS = [('suelo/pasto', '5/2_0', (.10, .30, .46, .66), False, None), ('suelo/agua', '5/2_1', None, True, 48),
          ('suelo/piedra', '5/3_4', (.08, .08, .92, .92), False, 48),
          ('suelo/tablas', '4/7_2', (.06, .06, .94, .94), False, 32), ('suelo/roca', '4/7_0:der', (.06, .06, .94, .94), False, 48),
          ('suelo/muro', '4/7_1', (.08, .08, .92, .92), False, 32)]

# FLORA del mapa (se pinta en el suelo a 1 píxel por píxel del mundo): clave, recorte, color (None = igual), alto
FLORA = [('d', '5/0_5', '#6a5a4a', 26), ('g', '5/4_4', '#6a6a70', 14), ('r', '4/5_1', None, 10), ('p', '5/0_3', '#4a8a3a', 24),
         ('c', '5/1_5', '#3a7a3a', 16), ('b', '4/5_1', '#e0d8c0', 8), ('sr', '4/5_1', '#a05a3a', 10), ('ir', '4/5_1', '#9ac0e0', 10),
         ('w', '5/0_5', None, 26), ('rd', '5/1_5', None, 16), ('mu', '5/1_3', None, 12), ('fl', '5/1_2', None, 12), ('bu', '5/1_1', None, 12),
         ('ss', '5/4_4', None, 18), ('at', '5/0_2', None, 26), ('at2', '5/0_3', None, 26), ('cr', '5/1_4', None, 14), ('ob', '4/1_4', None, 10)]

# MAZMORRA (cuevas y mazmorras de 20 pisos): escalera, cofres, antorcha de pared y vetas de mineral. Clave, recorte, alto en el mundo
MZ = [('mz/escalera', '5/5_5', 20), ('mz/cofre', '3/7_0', 11), ('mz/cofre_ab', '3/7_1', 11), ('mz/cofre_g', '3/7_2', 15), ('mz/cofre_g_ab', '3/7_3', 15),
      ('mz/antorcha', '4/7_3', 13), ('mz/barril', '4/6_7', 10), ('mz/lapida', '5/4_4', 13), ('mz/brasero', '5/4_2', 12), ('mz/carreta', '5/5_2', 14)] + [('mz/veta_' + k, ref, 7) for k, ref in (
      ('stone', '4/1_0'), ('iron', '4/1_1'), ('m_cobre', '4/1_1'), ('gold', '4/1_2'), ('m_oro', '4/1_2'), ('m_cristal', '4/1_7'),
      ('m_gema', '4/0_1'), ('m_obsid', '4/1_4'), ('m_mith', '4/1_6'), ('m_plata', '4/1_3'), ('m_plat', '4/1_3'), ('m_esme', '4/0_3'),
      ('m_amat', '4/0_5'), ('m_topa', '4/0_4'), ('m_zafi', '4/0_2'), ('m_diam', '4/0_6'))]

ARBOLES = [('arbol/0', 5, '0_0'), ('arbol/1', 5, '0_4'), ('arbol/2', 5, '0_1')]

def cargar(h, c):
    """c puede terminar en ':izq' o ':der' para quedarse con una mitad (recortes que juntaron dos dibujos)."""
    lado = None
    if ':' in c: c, lado = c.split(':')
    im = Image.open(os.path.join(REC, str(h), c + '.png')).convert('RGBA')
    if lado:
        a = np.array(im); al = a[..., 3] > 0; W = a.shape[1]
        cols = al.any(0); hueco = [x for x in range(W // 4, 3 * W // 4) if not cols[x]]
        corte = hueco[len(hueco) // 2] if hueco else W // 2
        im = im.crop((0, 0, corte, im.height) if lado == 'izq' else (corte, 0, W, im.height)); im = im.crop(im.getbbox())
    return im

def recolor_techo(im, objetivo, sat):
    """Cambia solo el techo de pizarra azul (y las lonas azules) al color objetivo; madera, piedra y dorado quedan igual."""
    a = np.array(im).astype(np.float32) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    techo = (a[..., 3] > 0) & (b > r + .05) & (b >= g) & ~((g > r + .10) & (b > r + .07) & (g > .45))
    m = np.zeros_like(a); m[..., 3] = 1
    m[..., :3] = a[..., :3]
    sub = recolor(Image.fromarray((m * 255).astype(np.uint8)), objetivo, sat)
    out = a.copy(); s2 = np.array(sub).astype(np.float32) / 255
    for c in range(3): out[..., c] = np.where(techo, s2[..., c], a[..., c])
    return Image.fromarray((out * 255).astype(np.uint8))

def cartel(im, icono):
    """Cuelga un cartel de madera con borde dorado y el ícono del oficio, a la derecha de la puerta."""
    from PIL import ImageDraw
    W, H = im.size; L = int(round(min(W, H) * .30)); g = max(2, L // 16)
    x0, y0 = int(W * .70) - L // 2, int(H * .44)
    x0 = min(x0, W - L - 1)
    out = im.copy(); d = ImageDraw.Draw(out)
    d.line([(x0 + L * .25, y0 - L * .22), (x0 + L * .25, y0)], fill=(40, 30, 22, 255), width=g)
    d.line([(x0 + L * .75, y0 - L * .22), (x0 + L * .75, y0)], fill=(40, 30, 22, 255), width=g)
    d.rounded_rectangle([x0, y0, x0 + L, y0 + L], radius=g * 2, fill=(26, 18, 12, 255))
    d.rounded_rectangle([x0 + g, y0 + g, x0 + L - g, y0 + L - g], radius=g * 2, fill=(200, 154, 58, 255))
    d.rounded_rectangle([x0 + 2 * g, y0 + 2 * g, x0 + L - 2 * g, y0 + L - 2 * g], radius=g, fill=(58, 38, 22, 255))
    h, c = icono.split('/', 1); ic = cargar(int(h), c); ic = ic.crop(ic.getbbox())
    i = L - 6 * g; s = min(i / ic.width, i / ic.height); ic = ic.resize((max(1, round(ic.width * s)), max(1, round(ic.height * s))), Image.LANCZOS)
    out.alpha_composite(ic, (x0 + (L - ic.width) // 2, y0 + (L - ic.height) // 2))
    return out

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
    # B-16: puntitos dorados sueltos de las aspas que quedaron en la base (fuera del emblema dorado de la torre):
    # se pintan con el color del vecino no dorado más cercano
    ob = base[..., 3] > 0; rgbb = base[..., :3].astype(int)
    orob = ob & (rgbb[..., 0] > 150) & (rgbb[..., 1] > 110) & (rgbb[..., 2] < 120)
    emblema = np.hypot(xx - .547 * W, yy - .52 * H) < .11 * W
    suelto = orob & ~emblema & (yy > (hy + .03) * H) & (yy < (hy + .20) * H)
    if suelto.any():
        fuente = ob & ~orob
        _, (iy, ix) = ndimage.distance_transform_edt(~fuente, return_indices=True)
        base[suelto] = base[iy[suelto], ix[suelto]]
        print('  aspas: %d puntos dorados sueltos tapados' % int(suelto.sum()))
    print('  aspas: ejes', [round(p) for p in picos])
    return Image.fromarray(base), Image.fromarray(part), (cx, cy)

def main():
    arte = {'_LEEME': 'Generado por tools/construir_arte.py desde arte/recortes/. Ver ANIMATIONS.md y ASSET_MANIFEST.md.'}
    try:  # conserva el estilo elegido (por ejemplo, el sobrio del build 40)
        prev = json.load(open(os.path.join(RAIZ, 'arte', 'arte.json'), encoding='utf-8'))
        if '_estilo' in prev:
            arte['_estilo'] = prev['_estilo']
    except Exception:
        pass
    for row in CRIATURAS + EXTRA:
        clave, h, c, fam, mira = row[:5]
        alto = row[5] if len(row) > 5 else HOY[clave][1] + (4 if clave.startswith('jefe/') else 2)
        src = cargar(h, c); sc = SC_CRI
        H = alto * sc; W = max(4, round(src.width * H / src.height))
        im = reducir(src, W, H)
        arte[clave] = entrada(im, clave, sc, {'fam': fam, 'mira': mira})
    for clave, h, c, fam, mira, col, sat in VARIANTES:
        alto = HOY[clave][1] + (4 if clave.startswith('jefe/') else 2)
        src = recolor(cargar(h, c), col, sat); sc = SC_CRI
        H = alto * sc; W = max(4, round(src.width * H / src.height))
        arte[clave] = entrada(reducir(src, W, H), clave, sc, {'fam': fam, 'mira': mira, 'variante': '%d/%s' % (h, c)})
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
    fxbase = {'%d/%s' % (h, c): fx for _, h, c, _, fx in EDIF}
    for k, base, modo, col, sat, icono in EDIF_VAR:
        clave = 'edif/' + k; ref = B.get(base, base); h, c = ref.split('/', 1)
        src = cargar(int(h), c)
        if col: src = recolor_techo(src, col, sat) if modo == 'techo' else recolor(src, col, sat)
        if icono: src = cartel(src, icono)
        sc = SC_EDI; bw, bh = CAJA.get(clave, (32, 48))
        s = min(bw * sc / src.width, bh * sc / src.height)
        im = reducir(src, max(4, round(src.width * s)), max(4, round(src.height * s)))
        fx = {a: b for a, b in fxbase.get(ref, {}).items() if a not in ('bandera', 'aspas')}
        arte[clave] = entrada(im, clave, sc, {'fam': 'edif', 'fx': fx, 'luces': luces(im), 'variante': ref + (' +' + icono if icono else '')})
    OBJ = json.load(open(os.path.join(RAIZ, 'tools', 'objetos.json'), encoding='utf-8')); cache = {}; sin = []
    def poner(clave, ref, metal=None, todo=None):
        idk = (ref, metal, todo)
        if idk in cache: arte[clave] = {'alias': cache[idk]}; return
        im = icono_img(ref, metal, todo); cache[idk] = clave
        arte[clave] = {'file': guardar(im, clave), 'fw': 32, 'fh': 32, 'ox': 16, 'oy': 16, 'sc': 1, 'fam': 'icono', 'variante': ref}
    for o in OBJ['eq']:
        r = icono_de(o['k'], o['s'], o['n'], o['forma'])
        if r: poner('icono/' + o['k'], *r)
        else: sin.append(o['k'])
    for o in OBJ['mins']:
        v = MINS_IC[o['k']]; poner('icono/' + o['k'], *((v,) if isinstance(v, str) else v))
    for t, ref in (('axe', '3/1_0'), ('pick', '3/7_4')):
        for i in range(1, 5): poner('icono/tool_%s_%d' % (t, i), ref, TIER[i])
    if sin: print('  objetos sin ícono:', sin)
    # personajes jugables (hoja 7) y aldeanos (hoja 2, filas 0 y 1)
    for h, filas, cols, pref, alto in ((7, 6, 6, 'pj', 26), (2, 2, 7, 'aldeano', 18)):
        for r in range(filas):
            for c in range(cols):
                cel = '%d_%d' % (r, c)
                if not os.path.exists(os.path.join(REC, str(h), cel + '.png')): continue
                src = cargar(h, cel); H = alto * SC_CRI; W = max(4, round(src.width * H / src.height))
                arte['%s/%s' % (pref, cel)] = entrada(reducir(src, W, H), '%s/%s' % (pref, cel), SC_CRI, {'fam': 'bipedo', 'mira': 0})
    for clave, ref, caja, agua, lado in SUELOS:
        im = textura(ref, caja, lado=lado, agua=agua)
        arte[clave] = {'file': guardar(im, clave), 'fw': im.width, 'fh': im.height, 'ox': 0, 'oy': 0, 'sc': 1, 'fam': 'suelo', 'variante': ref}
    for k, ref, col, alto in FLORA:
        h, c = ref.split('/', 1); src = cargar(int(h), c); src = src.crop(src.getbbox())
        if col: src = recolor(src, col, .35)
        W = max(2, round(src.width * alto / src.height)); im = reducir(src, W, alto)
        arte['flora/' + k] = {'file': guardar(im, 'flora/' + k), 'fw': im.width, 'fh': im.height, 'ox': im.width // 2, 'oy': im.height - 1, 'sc': 1, 'fam': 'flora', 'variante': ref}
    for k, ref, alto in MZ:  # a 2 píxeles por píxel del mundo: se ven nítidos con el zoom de la mazmorra
        h, c = ref.split('/', 1); src = cargar(int(h), c); src = src.crop(src.getbbox())
        H = alto * 2; W = max(2, round(src.width * H / src.height)); im = reducir(src, W, H)
        arte[k] = {'file': guardar(im, k), 'fw': im.width, 'fh': im.height, 'ox': im.width // 2, 'oy': im.height - 1, 'sc': 2, 'fam': 'mazmorra', 'variante': ref}
    for clave, h, c in ARBOLES:
        src = cargar(h, c); sc = SC_CRI; H = 30 * sc; W = round(src.width * H / src.height)
        im = reducir(src, W, H)
        arte[clave] = entrada(im, clave, sc, {'fam': 'arbol', 'flip': False})
    json.dump(arte, open(os.path.join(RAIZ, 'arte', 'arte.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    n = sum(1 for k in arte if not k.startswith('_'))
    print(n, 'entradas;', sum(1 for k, v in arte.items() if isinstance(v, dict) and 'alias' in v), 'alias')

if __name__ == '__main__':
    main()
