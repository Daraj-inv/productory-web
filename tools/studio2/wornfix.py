"""New shape for a few worn photos without the source zips: python3 wornfix.py wu_12f wu_12b ... then seam.py"""
import sys, json, os, cv2, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from seam import load_js, pic, R
from worn import place
a, W, z = load_js('sv2-worn.js'); D = json.loads(open(R + 'sv2-data.js').read().split('window.SV2=', 1)[1].rstrip().rstrip(';').split(';\nwindow')[0])
P = {i['id']: (i, q['n']) for c in D['cats'] for q in c['subs'] for i in q['items']}
for w in W:
    if w['id'] not in sys.argv[1:]: continue
    m = pic(w['f'], w['mo'], w['mn']); m = m[..., 0] if m.ndim == 3 else m; im = pic(w['f'], w['o'], w['n']); m = cv2.resize(m, (im.shape[1], im.shape[0])); it, sub = P[w['p'][0]]
    g = place(((m > 127) * 255).astype(np.uint8), w['id'], it, sub, w['side'] == 'back')
    w['ge'] = {k: ([round(q, 3) for q in x] if k in 'LR' else x) for k, x in g.items()}; print(w['id'], {k: v for k, v in w['ge'].items() if k not in 'LR'}, 'L' in w['ge'])
open(R + 'sv2-worn.js', 'w').write(a + json.dumps(W, separators=(',', ':')) + z)
