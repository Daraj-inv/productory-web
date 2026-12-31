"""31 Dec 2026: corrected flat panels (real sizes, windows cut out). Writes photos/p-21.txt and the entries of sv2-geo.js / sv2-data.js. Can run again."""
import sys, os, io, json, base64, cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import flat
from legs import R, load, dump
PK, PP, PL, F, FB = 'blank-packaging-pk-', 'packaging-produ-pk-', 'luxury-packagin-pl-', 'fitness-accesso-fa-', 'packaging-mocku-fb-'
# name, w, h, material, shape, window (shares of the panel)
N = {PK+'04': [('Front, around the window', 26, 29, 'white', 'rect', (.1, .13, .9, .85)), ('Side', 9, 29, 'white', 'rect')],
 PP+'10': [('Front, around the window', 7.5, 17, 'kraft', 'rect', (.11, .17, .89, .79)), ('Back panel', 7.5, 12, 'kraft', 'rect')],
 PK+'02': [('Lid', 24, 29, 'white', 'rect'), ('Front', 24, 9, 'white', 'rect')], PK+'06': [('Front', 16, 20, 'white', 'rect'), ('Side', 10, 20, 'white', 'rect')], PK+'08': [('Front', 25, 9, 'white', 'rect'), ('Side', 25, 9, 'white', 'rect')],
 PL+'39': [('Lid', 22, 37, 'wood', 'rect')], PL+'37': [('Front', 8, 18, 'white', 'rect'), ('Side', 7, 18, 'white', 'rect'), ('Top', 8, 7, 'white', 'rect')], F+'04': [('Block, front', 23, 17, 'white', 'round'), ('Strap', 30, 4, 'white', 'rect')], PP+'08': [('Lid', 12, 12, 'white', 'rect'), ('Front', 12, 4, 'white', 'rect')],
 'blank-product-c-pr-18': [('Front, the tall side', 13.5, 8, 'white', 'round')], PP+'16': [('Wrapper, front', 8, 15.5, 'white', 'rect')], PP+'24': [('Label', 5, 7, 'white', 'round')], FB+'11': [('Label on the lid', 9, 5.5, 'white', 'round'), ('Front', 22, 3, 'white', 'rect')]}
a, G, z = load('sv2-geo.js'); b, S, y = load('sv2-data.js'); P = {i['id']: i for c in S['cats'] for q in c['subs'] for i in q['items']}; out, off = [], 0
for pid, L in N.items():
    it = P[pid]; look = it['v']['look']; V, pcs = {}, []
    for k in [k for k in G['v'] if k.startswith(pid + '-') and not k.endswith('-look')]: del G['v'][k]
    for i, (l, w, h, m, s, *win) in enumerate(L):
        o = cv2.copyMakeBorder(flat.panel(m, s, h / w), 9, 9, 9, 9, cv2.BORDER_CONSTANT); H, W = o.shape[:2]
        if win:
            x0, y0, x1, y1 = [int(round(t * (W - 18 if j % 2 == 0 else H - 18))) + 9 for j, t in enumerate(win[0])]; hole = np.zeros((H, W), np.uint8); r = 26; cv2.rectangle(hole, (x0 + r, y0), (x1 - r, y1), 255, -1); cv2.rectangle(hole, (x0, y0 + r), (x1, y1 - r), 255, -1); [cv2.circle(hole, c, r, 255, -1, 16) for c in ((x0 + r, y0 + r), (x1 - r, y0 + r), (x0 + r, y1 - r), (x1 - r, y1 - r))]
            o[..., 3] = np.minimum(o[..., 3], 255 - hole)
        ph, pw = H - 18, W - 18; k = 900 / max(ph, pw); M = np.float32([[k, 0, 500 - k * W / 2], [0, k, 500 - k * H / 2]]); o = cv2.warpAffine(o, M, (1000, 1000), flags=cv2.INTER_AREA)
        q = o[..., 3] > 128; yy, xx = np.where(q); c = np.median(o[q][:, :3], 0).astype(int); box = [round(float(t), 3) for t in (xx.min() / 1000, yy.min() / 1000, xx.max() / 1000, yy.max() / 1000)]; v = flat.view(i); n = f'fl-{pid}-{v}'
        V[v] = box + [0 if m in ('kraft', 'wood') else 1, '#%02x%02x%02x' % tuple(c[::-1])]; pcs.append([v, l, w, h, 'win', list(win[0])] if win else [v, l, w, h, 'face'])
        d = f"{n}\tdata:image/webp;base64,{base64.b64encode(cv2.imencode('.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 90])[1].tobytes()).decode()}\n"; out.append(d); G['v'][f'{pid}-{v}'] = {'p': 21, 'o': off, 'n': len(d) - 1, 'as': n}; off += len(d)
    V['look'] = look; it['v'] = V; it['pcs'] = pcs
open(R + 'photos/p-21.txt', 'w').write(''.join(out)); dump('sv2-geo.js', a, G, z); dump('sv2-data.js', b, S, y); print(len(N), off)
