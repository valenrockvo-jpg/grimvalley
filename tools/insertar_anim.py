#!/usr/bin/env python3
"""Vuelve a meter arte/gvanim.js, arte/gvvisor.js y arte/gvnuevo.js dentro de grimvalley-pc.html (reemplaza la versión anterior).
Uso: python3 tools/insertar_anim.py"""
import os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = os.path.join(R, 'grimvalley-pc.html')
h = open(J, encoding='utf-8').read()
A, V, F = '/* ============ ANIMACIONES (GVANIM) ============', '/* ---------- Visor de animaciones (depuración)', '(function(){var oDD=dunDraw;'
FIN = '/* ============ FIN DEL BLOQUE INSERTADO (tools/insertar_anim.py): no escribir código entre ANIMACIONES y esta línea ============ */\n'
i, j = h.index(A), h.index(V)
# el bloque termina en la marca FIN; si no existe (versiones viejas), en la línea de dunDraw
k = h.index(FIN) + len(FIN) if FIN in h else h.index(F)
assert i < j < k and h.count(A) == 1 and h.count(V) == 1
viejo = h[i:k]
# protección: el bloque viejo solo puede tener lo que se insertó (si hay código ajeno, se perdería)
for marca in ('/* ===== Arreglos del build', 'function startGame', 'GVMZ.muro('):
    if marca in viejo and marca not in open(os.path.join(R, 'arte', 'gvnuevo.js'), encoding='utf-8').read():
        raise SystemExit('ALTO: el bloque a reemplazar contiene código que no es de arte/*.js (' + marca + '). Muévelo fuera antes.')
g = open(os.path.join(R, 'arte', 'gvanim.js'), encoding='utf-8').read().rstrip() + '\n'
v = open(os.path.join(R, 'arte', 'gvvisor.js'), encoding='utf-8').read().rstrip() + '\n'
n = open(os.path.join(R, 'arte', 'gvnuevo.js'), encoding='utf-8').read().rstrip() + '\n'
open(J, 'w', encoding='utf-8').write(h[:i] + g + v + n + FIN + h[k:])
print('ok')
