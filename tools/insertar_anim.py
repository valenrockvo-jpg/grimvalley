#!/usr/bin/env python3
"""Vuelve a meter arte/gvanim.js, arte/gvvisor.js y arte/gvnuevo.js dentro de grimvalley-pc.html (reemplaza la versión anterior).
Uso: python3 tools/insertar_anim.py"""
import os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = os.path.join(R, 'grimvalley-pc.html')
h = open(J, encoding='utf-8').read()
A, V, F = '/* ============ ANIMACIONES (GVANIM) ============', '/* ---------- Visor de animaciones (depuración)', '(function(){var oDD=dunDraw;'
i, j, k = h.index(A), h.index(V), h.index(F)
assert i < j < k and h.count(A) == 1 and h.count(V) == 1
g = open(os.path.join(R, 'arte', 'gvanim.js'), encoding='utf-8').read().rstrip() + '\n'
v = open(os.path.join(R, 'arte', 'gvvisor.js'), encoding='utf-8').read().rstrip() + '\n'
n = open(os.path.join(R, 'arte', 'gvnuevo.js'), encoding='utf-8').read().rstrip() + '\n'
open(J, 'w', encoding='utf-8').write(h[:i] + g + v + n + h[k:])
print('ok')
