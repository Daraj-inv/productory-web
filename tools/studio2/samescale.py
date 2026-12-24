"""One garment has one size: where the front and the back photo give a very different scale (cm), the wrong one takes the other's.
Run after seam.py (python3 tools/studio2/samescale.py), then build.py."""
import json
R = '/home/user/productory-web/'
rd = lambda f: (lambda s: (s[:s.index('{')], json.loads(s[s.index('{'):s.rindex('}') + 1]), s[s.rindex('}') + 1:]))(open(R + f, encoding='utf8').read())
_, D, _ = rd('sv2-data.js'); head, G, tail = rd('sv2-geo.js'); n = 0
def scale(g, q):
    for k in ('lw', 'll', 'rw', 'rl', 'd', 'p'):
        if g.get(k): g[k] = round(g[k] / q, 1)
    g['k'] = round(g['k'] * q, 5)
for c in D['cats']:
    for s in c['subs']:
        for i in s['items']:
            f, b = ((G['v'].get(i['id'] + '-' + v) or {}).get('ge') or {} for v in ('front', 'back'))
            if not (f.get('b') and b.get('b') and f.get('k') and b.get('k')): continue
            hf, hb = (i['v'][v][3] - i['v'][v][1] for v in ('front', 'back')); r = (f['k'] / hf) / (b['k'] / hb)
            if .75 < r < 1.3: continue
            if 'Winter abaya' in i['n']: scale(f, r ** -.5); scale(b, r ** .5)
            else: scale(f, 1 / r)
            n += 1; print(i['id'], i['n'], round(r, 2))
# a boyfriend hoodie is a women's hoodie, not a boy's
src = open(R + 'sv2-worn.js', encoding='utf8').read(); a = src.index('window.SVW=') + 11; W, m = json.JSONDecoder().raw_decode(src[a:])
for g in [G['v'][f'apparel-photogr-w3-{v}']['ge'] for v in ('front', 'back')] + [w['ge'] for w in W if w['id'] in ('ww_12f', 'ww_12b')]:
    if g['b'] == 38: scale(g, 38 / 52); g['b'] = 52
open(R + 'sv2-worn.js', 'w', encoding='utf8').write(src[:a] + json.dumps(W, ensure_ascii=False, separators=(',', ':')) + src[a + m:])
# necklines and middles that the photo measuring got wrong, looked at one by one
for k, w in {'uniform-catalog-wt6-front': {'cx': .492}, 'white-dress-cat-25-front': {'d': 14}, 'blank-dress-pro-dr-28-front': {'d': 7}, 'sportswear-prod-pajamas-k3-front': {'s': .33, 'd': 5},
         'blank-dress-pro-dr-05-front': {'cx': .5}, 'moroccan-modest-mr1-front': {'cx': .5}, 't-shirt-dress-c-dr-42-back': {'cx': .5, 's': .12}, 't-shirt-dress-c-dr-42-front': {'s': .115},
         'apparel-photogr-w3-front': {'s': .15, 'k': .0098}, 'modest-fashion-w13-front': {'s': .085, 'd': 8}, 'sportswear-prod-pajamas-u2-front': {'cx': .277}, 'apparel-photogr-w3-back': {'s': .16, 'k': .0108}}.items(): G['v'][k]['ge'].update(w)
if 1: open(R + 'sv2-geo.js', 'w', encoding='utf8').write(head + json.dumps(G, ensure_ascii=False, separators=(',', ':')) + tail)
for c in D['cats']:
    for s in c['subs']:
        for i in s['items']:
            for v in ('front', 'back', 'top'):
                g = (G['v'].get(i['id'] + '-' + v) or {}).get('ge') or {}; b = i['v'].get(v)
                if b and g.get('b') and abs(g['cx'] - (b[0] + b[2]) / 2) > .025: print('middle?', i['id'], v, i['n'], g['cx'], round((b[0] + b[2]) / 2, 3))
