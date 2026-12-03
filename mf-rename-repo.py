#!/usr/bin/env python3
"""One-time file naming migration for Manager Fotbal 2.9.17 Preview 1."""
from pathlib import Path
import subprocess
import sys


def git(*args):
    return subprocess.check_output(['git', *args], text=True).strip()


def stop(message):
    sys.exit('STOP: ' + message)


root = Path(git('rev-parse', '--show-toplevel'))
if Path.cwd().resolve() != root.resolve():
    stop('Ruleaza din radacina repository-ului.')
if git('status', '--porcelain', '--untracked-files=no'):
    stop('Exista modificari Git nesalvate. Verifica git status inainte.')

moves = {
    'engine2917p1.js': 'js/engine.js',
    'interface2917p1.js': 'js/ui.js',
    'worldeditor2917p1.js': 'js/world-editor.js',
    'drive-config2914g1.js': 'js/drive-config.js',
    'drive2917p1.js': 'js/cloud-save.js',
    'stability2917p1.js': 'js/stability.js',
    'style2917p1.css': 'css/game.css',
    'TESTE_2913.md': 'docs/tests.md',
    'start2917p1.html': 'start.html',
}
old_release = '2.9.17-preview1'
new_release = '2.9.17-preview1-repo1'
tracked = set(git('ls-files').splitlines())
required = set(moves) | {'index.html', 'sw.js', 'README.md', 'index1.0.html',
                         'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
                         'icon-maskable-512.png', 'apple-touch-icon.png'}
if required - tracked:
    stop('Lipsesc fisiere din Preview 1: ' + ', '.join(sorted(required - tracked)))
if any(Path(p).exists() for p in moves.values()):
    stop('Exista deja una dintre destinatiile noi; nu suprascriu.')


def read(name):
    return Path(name).read_text(encoding='utf-8')


def updated(text):
    for old, new in moves.items():
        text = text.replace(old, new)
    return text.replace(old_release, new_release)


def exactly(text, old, new):
    if text.count(old) != 1:
        stop('Structura neasteptata: ' + old)
    return text.replace(old, new, 1)


# Prepare all edited content before performing any rename.
changes = {}
for old in ('index.html', 'start2917p1.html'):
    html = read(old)
    if f'name="mf-release" content="{old_release}"' not in html:
        stop('Nu este Preview 1 original: ' + old)
    html = updated(html)
    for asset in moves.values():
        if asset.endswith(('.js', '.css')):
            html = exactly(html, f'"./{asset}"', f'"./{asset}?v={new_release}"')
    changes[moves.get(old, old)] = html

sw = read('sw.js')
stability = read('stability2917p1.js')
for name, text in [('sw.js', sw), ('stability2917p1.js', stability)]:
    if old_release not in text or any(p not in text for p in moves if p.endswith(('.js', '.css', '.html'))):
        stop('Structura offline nu corespunde Preview 1: ' + name)
sw = updated(sw)
sw = exactly(sw, "path===url('./')||path===entry||path===start",
             "path===url('./')||path===entry||path===start||path===url('./start2917p1.html')")
changes['sw.js'] = sw
changes['js/stability.js'] = updated(stability)
readme = read('README.md').replace('TESTE_2913.md', 'docs/tests.md')
changes['README.md'] = (
    '<!-- File naming migration: Preview 1; gameplay unchanged. -->\n' + readme +
    '\n\n## Conventie de denumire (repo1)\n\n'
    '- `js/`: module JavaScript cu nume permanente, in engleza.\n'
    '- `css/game.css`: stiluri; `docs/tests.md`: istoric de testare.\n'
    '- `index.html`: intrarea principala; `start.html`: intrare alternativa.\n'
    '- `start2917p1.html`: redirect pentru linkurile vechi; `index1.0.html`: versiunea originala.\n'
    '- Manifestul, iconitele si `sw.js` raman la radacina.\n'
    '- Fisierele folosesc lowercase/kebab-case, fara versiune in nume.\n'
    '- La fiecare release, actualizeaza `mf-release` si `?v=` din ambele pagini, '
    '`RELEASE` / `CACHE_SUFFIX` din `js/stability.js` si identificatorul/verificarea din `sw.js`. '
    'Daca apar resurse noi, actualizeaza ambele liste offline.\n'
    '- Nu modifica ID-urile de salvare, cheile IndexedDB/localStorage sau configuratia OAuth pentru o simpla redenumire.\n'
    '- Instructiunile istorice de mai sus pot contine cai vechi; nu sunt instructiuni pentru repo1.\n'
)
changes['start2917p1.html'] = '''<!doctype html>
<html lang="ro"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0; url=./index.html">
<title>Manager Fotbal</title></head>
<body><p><a href="./index.html">Deschide Manager Fotbal</a></p></body></html>
'''

# Validate local dependencies before making any change.
import re
import json
from urllib.parse import urlsplit
future = (tracked - set(moves)) | set(moves.values()) | set(changes)
for name in ('index.html', 'start.html'):
    for ref in re.findall(r'(?:src|href)="(\./[^\"]+)"', changes[name]):
        if urlsplit(ref).path[2:] not in future:
            stop('Dependinta lipsa: ' + ref)
assets = re.search(r'const ASSETS=(\[[^\]]+\]);', changes['sw.js'])
files = re.search(r'const FILES=(\[[^\]]+\]);', changes['js/stability.js'])
if not assets or not files:
    stop('Nu pot verifica listele offline.')
a = [x[2:] for x in json.loads(assets[1].replace("'", '"'))]
f = json.loads(files[1].replace("'", '"'))
if a != f or set(a) - future:
    stop('Listele offline nu sunt coerente.')

for old, new in moves.items():
    Path(new).parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(['git', 'mv', '--', old, new], check=True)
for name, content in changes.items():
    Path(name).write_text(content, encoding='utf-8')
subprocess.run(['git', 'add', '--', *changes], check=True)
print('Redenumire pregatita. Niciun commit/push nu a fost executat.')
print('Fisiere urmarite:', len(git('ls-files').splitlines()))
extra = tracked - required
if extra:
    print('Fisiere suplimentare pastrate (verifica manual):', ', '.join(sorted(extra)))
print(git('status', '--short'))
