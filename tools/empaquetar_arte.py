#!/usr/bin/env python3
"""Mete los PNG de arte/ dentro de grimvalley-pc.html para que el juego los use en lugar de los dibujos por código.

Uso:  python3 tools/empaquetar_arte.py            (lee arte/arte.json y los PNG de arte/)
      python3 tools/empaquetar_arte.py --quitar   (vuelve a los dibujos originales)
      python3 tools/empaquetar_arte.py --original (empaqueta sin el estilo sobrio de "_estilo" en arte.json)

arte/arte.json tiene una entrada por recurso, con la clave que usa el juego (ver ASSET_MANIFEST.md):
  "enemigo/bat": {"file": "enemigos/bat.png", "fw": 16, "fh": 16, "ox": 8, "oy": 15,
                  "anims": {"idle": {"row": 0, "frames": 4, "fps": 6}, "walk": {"row": 1, "frames": 6, "fps": 10},
                            "hit": {"row": 2, "frames": 2, "fps": 12}}, "flip": true}
Las claves que no tengan PNG siguen usando el dibujo original.
"""
import base64, io, json, os, re, struct, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JUEGO = os.path.join(RAIZ, 'grimvalley-pc.html')
ARTE = os.path.join(RAIZ, 'arte')
INI, FIN = '<!--gvassets--><script id="gvassets" type="application/json">', '</script><!--/gvassets-->'


def tam_png(b):
    if b[:8] != b'\x89PNG\r\n\x1a\n':
        raise ValueError('no es PNG')
    return struct.unpack('>II', b[16:24])


def sobrio(b):
    """Estilo sobrio (pedido del usuario, build 40): gemas turquesa apagadas, dorados hacia bronce,
    rosas y violetas muy fuertes más suaves y un poco menos de saturación en general. Los PNG de arte/ no se tocan."""
    import numpy as np
    from PIL import Image
    im = Image.open(io.BytesIO(b)).convert('RGBA')
    a = np.asarray(im).astype(np.float32) / 255
    rgb, al = a[..., :3], a[..., 3:]
    mx, mn = rgb.max(-1), rgb.min(-1)
    v = mx
    s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    r, g, bl = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    d = np.maximum(mx - mn, 1e-6)
    h = np.where(mx == r, ((g - bl) / d) % 6, np.where(mx == g, (bl - r) / d + 2, (r - g) / d + 4)) * 60
    h = np.where(mx == mn, 0, h)
    gema = (h >= 150) & (h <= 205) & (s > .3) & (v > .35)
    oro = (h >= 30) & (h <= 62) & (s > .45) & (v > .62)
    fuerte = (h >= 270) & (h <= 340) & (s > .45) & (v > .4)
    fs = np.where(gema, .42, np.where(oro, .72, np.where(fuerte, .7, .86)))
    fv = np.where(gema, .82, np.where(oro, .9, np.where(fuerte, .9, 1.0)))
    s2, v2 = s * fs, v * fv
    # HSV -> RGB
    c = v2 * s2
    x = c * (1 - np.abs((h / 60) % 2 - 1))
    m = v2 - c
    z = np.zeros_like(c)
    k = (h // 60).astype(int) % 6
    out = np.select([k[..., None] == i for i in range(6)],
                    [np.stack(t, -1) for t in ((c, x, z), (x, c, z), (z, c, x), (z, x, c), (x, z, c), (c, z, x))])
    out = out + m[..., None]
    res = np.concatenate([out, al], -1)
    res = np.where(al > 0, res, a)
    o = Image.fromarray(np.clip(res * 255 + .5, 0, 255).astype(np.uint8), 'RGBA')
    buf = io.BytesIO()
    o.save(buf, 'PNG', optimize=True)
    return buf.getvalue()


def main():
    html = open(JUEGO, encoding='utf-8').read()
    html = re.sub(re.escape(INI) + r'.*?' + re.escape(FIN) + '\n?', '', html, flags=re.S)
    datos, errores = {}, []
    if '--quitar' not in sys.argv:
        man = json.load(open(os.path.join(ARTE, 'arte.json'), encoding='utf-8'))
        fams_sobrio = set() if '--original' in sys.argv else set((man.get('_estilo') or {}).get('sobrio') or [])
        for clave, e in man.items():
            if clave.startswith('_'):
                continue
            if 'alias' in e:  # usa la imagen de otra clave (por ejemplo, la herrería para la armería)
                if e['alias'] not in man:
                    errores.append(f'{clave}: el alias {e["alias"]} no existe')
                else:
                    datos[clave] = {k: v for k, v in e.items()}
                continue
            ruta = os.path.join(ARTE, e['file'])
            if not os.path.exists(ruta):
                errores.append(f'{clave}: falta {e["file"]}')
                continue
            b = open(ruta, 'rb').read()
            try:
                w, h = tam_png(b)
            except ValueError as x:
                errores.append(f'{clave}: {x}')
                continue
            an = e.get('anims') or {'idle': {'row': 0, 'frames': 1, 'fps': 1}}
            filas = max(a.get('row', 0) for a in an.values()) + 1
            cuadros = max(a.get('frames', 1) for a in an.values())
            if w < e['fw'] * cuadros or h < e['fh'] * filas:
                errores.append(f'{clave}: la imagen mide {w}x{h} y necesita al menos {e["fw"]*cuadros}x{e["fh"]*filas}')
                continue
            d = {k: v for k, v in e.items() if k not in ('file', 'parts')}  # incluye sc, fam, mira, fx, luces, pal
            d['anims'] = an
            if e.get('parts'):
                d['parts'] = []
                for pz in e['parts']:
                    rp = os.path.join(ARTE, pz['file'])
                    if not os.path.exists(rp):
                        errores.append(f'{clave}: falta la pieza {pz["file"]}')
                        continue
                    q = {k: v for k, v in pz.items() if k != 'file'}
                    q['src'] = 'data:image/png;base64,' + base64.b64encode(open(rp, 'rb').read()).decode()
                    d['parts'].append(q)
            d['flip'] = e.get('flip', True)
            if fams_sobrio and clave.split('/')[0] in fams_sobrio:
                b = sobrio(b)
            d['src'] = 'data:image/png;base64,' + base64.b64encode(b).decode()
            datos[clave] = d
        bloque = INI + json.dumps(datos, separators=(',', ':')).replace('</', '<\\/') + FIN + '\n'
        i = html.rfind('</body>')
        if i < 0:
            i = html.rfind('</html>')
        html = html[:i] + bloque + html[i:] if i >= 0 else html + bloque
    # seguridad: el juego tiene que quedar entero (solo cambia el bloque de arte)
    orig = open(JUEGO, encoding='utf-8').read()
    sin_bloque = re.sub(re.escape(INI) + r'.*?' + re.escape(FIN) + r'\n?', '', orig, flags=re.S)
    if re.sub(re.escape(INI) + r'.*?' + re.escape(FIN) + r'\n?', '', html, flags=re.S) != sin_bloque:
        sys.exit('ERROR: se iba a cambiar algo fuera del bloque de arte; no se tocó el juego')
    open(JUEGO, 'w', encoding='utf-8').write(html)
    print(f'{len(datos)} recursos empaquetados')
    for e in errores:
        print('  ERROR', e)
    sys.exit(1 if errores else 0)


if __name__ == '__main__':
    main()
