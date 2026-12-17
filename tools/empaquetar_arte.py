#!/usr/bin/env python3
"""Mete los PNG de arte/ dentro de grimvalley-pc.html para que el juego los use en lugar de los dibujos por código.

Uso:  python3 tools/empaquetar_arte.py            (lee arte/arte.json y los PNG de arte/)
      python3 tools/empaquetar_arte.py --quitar   (vuelve a los dibujos originales)

arte/arte.json tiene una entrada por recurso, con la clave que usa el juego (ver ASSET_MANIFEST.md):
  "enemigo/bat": {"file": "enemigos/bat.png", "fw": 16, "fh": 16, "ox": 8, "oy": 15,
                  "anims": {"idle": {"row": 0, "frames": 4, "fps": 6}, "walk": {"row": 1, "frames": 6, "fps": 10},
                            "hit": {"row": 2, "frames": 2, "fps": 12}}, "flip": true}
Las claves que no tengan PNG siguen usando el dibujo original.
"""
import base64, json, os, re, struct, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JUEGO = os.path.join(RAIZ, 'grimvalley-pc.html')
ARTE = os.path.join(RAIZ, 'arte')
INI, FIN = '<!--gvassets--><script id="gvassets" type="application/json">', '</script><!--/gvassets-->'


def tam_png(b):
    if b[:8] != b'\x89PNG\r\n\x1a\n':
        raise ValueError('no es PNG')
    return struct.unpack('>II', b[16:24])


def main():
    html = open(JUEGO, encoding='utf-8').read()
    html = re.sub(re.escape(INI) + r'.*?' + re.escape(FIN) + '\n?', '', html, flags=re.S)
    datos, errores = {}, []
    if '--quitar' not in sys.argv:
        man = json.load(open(os.path.join(ARTE, 'arte.json'), encoding='utf-8'))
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
