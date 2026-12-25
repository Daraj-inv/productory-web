"""Makes the product photo packs photos/p-NN.txt lighter (WebP quality 80) and writes the new places in sv2-geo.js.
A photo that would hardly shrink stays as it is, so a second run changes almost nothing.  python3 lighter.py [quality]"""
import sys, os, io, base64; from multiprocessing import Pool; from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from legs import load, dump, R
Q = int(sys.argv[1]) if len(sys.argv) > 1 else 80
def one(l):
    if 'base64,' not in l: return l
    h, b = l.split('base64,', 1); raw = base64.b64decode(b.strip()); o = io.BytesIO(); Image.open(io.BytesIO(raw)).convert('RGBA').save(o, 'WEBP', quality=Q, method=6, alpha_quality=90)
    return h + 'base64,' + base64.b64encode(o.getvalue()).decode() if len(o.getvalue()) < len(raw) * .93 else l
if __name__ == '__main__':
    a, G, z = load('sv2-geo.js'); V = G['v']; P = {}; was = now = 0
    for k, e in V.items():
        if 'o' in e: P.setdefault(e['p'], []).append(e)
    with Pool(4) as pool:
        for p in sorted(P):
            f = R + G['f'].replace('#', str(p)); s = open(f).read(); assert s.isascii(); at = sorted({(e['o'], e['n']) for e in P[p]}); T = pool.map(one, [s[o:o + n] for o, n in at], 8); out = []; pos = 0; new = {}
            for q, t in zip(at, T): new[q] = (pos, len(t)); out.append(t + '\n'); pos += len(t) + 1
            for e in P[p]: e['o'], e['n'] = new[(e['o'], e['n'])]
            open(f, 'w').write(''.join(out)); was += len(s); now += pos; print(p, len(at), len(s) // 1024, '->', pos // 1024, 'KB', flush=True)
    dump('sv2-geo.js', a, G, z); print(round(was / 2**20, 1), '->', round(now / 2**20, 1), 'MB')
