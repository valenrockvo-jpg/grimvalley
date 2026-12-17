#!/usr/bin/env python3
"""Hace el catálogo visual del arte del juego (docs/catalogo/*.png) a partir de arte/arte.json.
Uso: python3 tools/catalogo_arte.py"""
import json, os
from PIL import Image, ImageDraw
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = json.load(open(os.path.join(R, 'arte', 'arte.json'), encoding='utf-8'))
GRUPOS = [('criaturas', ('jefe/', 'enemigo/', 'animal/', 'extra/')), ('personajes', ('pj/', 'aldeano/')),
          ('edificios', ('edif/',)), ('iconos', ('icono/',)), ('mundo', ('arbol/', 'flora/', 'suelo/'))]
for nombre, pref in GRUPOS:
    ks = [k for k, v in A.items() if isinstance(v, dict) and 'file' in v and k.startswith(pref)]
    cw = 96 if nombre == 'iconos' else 150; ch = cw; cols = 12 if nombre == 'iconos' else 10; rows = (len(ks) + cols - 1) // cols
    S = Image.new('RGB', (cols * cw, rows * ch + 30), (30, 28, 38)); d = ImageDraw.Draw(S)
    d.text((8, 8), 'Grimvalley · %s · %d dibujos (arte nuevo)' % (nombre, len(ks)), fill=(232, 200, 120))
    for i, k in enumerate(ks):
        im = Image.open(os.path.join(R, 'arte', A[k]['file'])).convert('RGBA')
        s = min((cw - 10) / im.width, (ch - 24) / im.height, 3)
        im = im.resize((max(1, int(im.width * s)), max(1, int(im.height * s))), Image.NEAREST)
        x, y = (i % cols) * cw, (i // cols) * ch + 30
        S.paste(im, (x + (cw - im.width) // 2, y + ch - 18 - im.height), im)
        d.text((x + 3, y + ch - 14), k.split('/', 1)[1][:20], fill=(220, 214, 200))
    S.save(os.path.join(R, 'docs', 'catalogo', nombre + '.png'), optimize=True); print(nombre, len(ks))
