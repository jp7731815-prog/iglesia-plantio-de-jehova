#!/usr/bin/env python3
"""Hace la versión web (para iPhone) con la pantalla de la app de Android.
Uso: python3 app/armar.py index-de-la-app.html biblia.json"""
import hashlib, pathlib, shutil, sys
aqui = pathlib.Path(__file__).parent
t = pathlib.Path(sys.argv[1]).read_text(encoding='utf-8')
if 'dataset.listo' not in t or not t.strip().endswith('</html>'): sys.exit('La pantalla no llegó completa.')
CABEZA = '''<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icono-180.png"><link rel="icon" href="icono-192.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Plantío"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="theme-color" content="#12382a">
<style>header{padding-top:calc(9px + env(safe-area-inset-top))}.cap{top:calc(64px + env(safe-area-inset-top))}</style>
<script>if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>
</head>'''
assert t.count('</head>') == 1
(aqui / 'index.html').write_text(t.replace('</head>', CABEZA), encoding='utf-8')
shutil.copyfile(sys.argv[2], aqui / 'biblia.json')
v = hashlib.sha256((aqui / 'biblia.json').read_bytes()).hexdigest()[:10]
(aqui / 'sw.js').write_text((aqui / 'sw-base.js').read_text(encoding='utf-8').replace('VERSION', v), encoding='utf-8')
print('Versión web lista')
