"""Cropped hoodies and jackets: the sleeves end lower than the body, so the length of the photo is not the length of the body.
Saves ge.ln = cm from the collar line to the hem at the middle, where it is shorter. Run after hoodparts.py (it needs the final cm)."""
import json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from seam import load_js, pic, R
a, G, z = load_js('sv2-geo.js'); n = []
for k, e in G['v'].items():
    g = e.get('ge') or {}
    if not (g.get('k') and g.get('b') and k.endswith(('front', 'back', 'top'))): continue
    g.pop('ln', None); al = pic(G['f'].replace('#', str(e['p'])), e['o'], e['n'])[..., 3]; H, W = al.shape; c = int(g['cx'] * W); col = al[:, c - 6:c + 7].max(1) > 128; y = int((g['s'] + .1) * H)
    while y < H and col[y:y + 6].any(): y += 1
    ln = (y / H - g['s']) * H / W / g['k']; full = (g['y'][1] - g['s']) * H / W / g['k']
    if k.startswith('apparel-photogr') and .55 < ln / full < .94: g['ln'] = round(ln, 1); n.append((k, g['ln'], round(full)))
open(R + 'sv2-geo.js', 'w').write(a + json.dumps(G, separators=(',', ':')) + z); print(len(n), n)
