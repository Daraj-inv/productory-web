"""Cut-outs with half-transparent patches inside the product (colour looks washed there): make them solid. python3 alphafix.py scan | key ..."""
import sys, os, json, base64, io, cv2, numpy as np
from multiprocessing import Pool
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from seam import load_js, R
from PIL import Image
a, G, z = load_js('sv2-geo.js'); V = G['v']
def rd(k):
    e = V[k]; s = open(R + 'photos/p-%d.txt' % e['p'], 'rb').read()[e['o']:e['o'] + e['n']].decode(); h, d = s.split('base64,'); return h, cv2.imdecode(np.frombuffer(base64.b64decode(d.strip()), np.uint8), -1)
def soft(A): # half-transparent, away from every edge between product and outside
    out = cv2.dilate((A < 8).astype(np.uint8), np.ones((25, 25))); return (A > 8) & (A < 235) & (out == 0)
def sc(k):
    try: i = rd(k)[1]
    except Exception: return k, 0
    return (k, 0) if i is None or i.ndim < 3 or i.shape[2] < 4 else (k, float(soft(i[..., 3]).mean()))
HOLES = ['luxury-home-tex-h7-11-front', 'bags-catalogue-bags-25-back', 'luxury-home-tex-h7-16-front', 'hijab-e-commerc-02-look', 'hijab-e-commerc-03-look', 'hijab-e-commerc-26-look']   # they have real openings
if __name__ == '__main__':
    if sys.argv[1] == 'scan':
        with Pool(4) as p: L = sorted(p.map(sc, list(V), 40), key=lambda x: -x[1])
        print([(k, round(v * 100, 2)) for k, v in L if v > .0015])
    else:
        for k in sys.argv[2:] if sys.argv[1] == 'fix' else []:
            e = V[k]; h, i = rd(k); A = i[..., 3]; c, _ = cv2.findContours((A > 60).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); m = np.zeros_like(A); cv2.drawContours(m, c, -1, 255, -1); m = cv2.erode(m, np.ones((5, 5)))
            if k in HOLES: m[cv2.dilate((A < 8).astype(np.uint8), np.ones((3, 3))) > 0] = 0
            i[..., 3] = np.maximum(A, m)
            b = io.BytesIO(); Image.fromarray(cv2.cvtColor(i, cv2.COLOR_BGRA2RGBA)).save(b, 'WEBP', quality=85, method=6, exact=True); t = (h + 'base64,').split('\t')[-1] + base64.b64encode(b.getvalue()).decode()
            pf = R + 'photos/p-%d.txt' % e['p']; s = open(pf, 'rb').read(); name = (e.get('as') or k).encode()
            was = e['o']; o = s.rfind(b'\n', 0, was) + 1; s = s[:o] + b'~' + s[o + 1:]; s = s.rstrip(b'\n') + b'\n' + name + b'\t'; q = [x for x in V.values() if x['p'] == e['p'] and x['o'] == was]; [x.update(o=len(s), n=len(t)) for x in q]; open(pf, 'wb').write(s + t.encode() + b'\n'); print(k, 'fixed')
        open(R + 'sv2-geo.js', 'w').write(a + json.dumps(G, separators=(',', ':')) + z)
