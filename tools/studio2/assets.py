"""The studio's photos (photos/p-*, w-*, bg-*, ex-*, fb-*) are stored as uploads of the preview: one version of it holds 256 MB at most.
All photos of one product come one after the other, in packs of about 1 MB, so a product opens after one small file.
  python3 assets.py make   writes the JSON packs to /home/user/blobs2 and the key list to assets-keys.json
  python3 assets.py        writes sv-packs.js from assets-keys.json and assets-ids.txt (one line per pack: file id)
A photo that changed: run make, upload the packs named "changed", put their ids in assets-ids.txt.
On a normal web server delete sv-packs.js from studio.html: the studio then reads photos/*.txt."""
import json, os, sys, glob, hashlib
R = os.path.dirname(os.path.abspath(__file__)) + '/../../'; H = os.path.dirname(os.path.abspath(__file__)) + '/'; O = '/home/user/blobs2/'
MAX = 1.05e6
def js(f, name): return json.JSONDecoder().raw_decode(open(R + f).read().split('window.%s=' % name, 1)[1])[0]
def make():
    P = {}
    for f in glob.glob(R + 'photos/*.txt'):
        b = os.path.basename(f)
        if b.startswith(('p-', 'w-', 'bg-', 'ex-', 'fb-')):
            for l in open(f):
                k, _, v = l.rstrip('\n').partition('\t')
                if v: P.setdefault(b, {})[k] = v
    G, W = js('sv2-geo.js', 'SVG2')['v'], js('sv2-worn.js', 'SVW')
    for i, g in G.items():   # the photo the Studio points to
        q, k = P['p-%d.txt' % g['p']], g.get('as') or i; v = open(R + 'photos/p-%d.txt' % g['p'], 'rb').read()[g['o']:g['o'] + g['n']].decode().split('\t')[-1].strip()
        if q.get(k, '').strip() != v: q[k] = v
    seq, seen = [], {}
    def add(b, k, g):
        if k in seen:
            if P[seen[k]][k] != P[b][k]: print('two photos with one name', k, b, seen[k])
            return
        seen[k] = b; seq.append((g, k, P[b][k]))
    order = {}
    for i in G: order.setdefault(i.rsplit('-', 1)[0], len(order))
    for i in sorted(G, key=lambda i: order[i.rsplit('-', 1)[0]]): g = G[i]; k = g.get('as') or i; add('p-%d.txt' % (G[k]['p'] if k in G and not G[k].get('as') else g['p']), k, 'p')
    for w in sorted(W, key=lambda w: min([order.get(p, 9999) for p in w['p']] or [9999])):
        b = os.path.basename(w['f'])
        for s in ('', ':m', ':b'):
            if w['id'] + s in P[b]: add(b, w['id'] + s, 'w')
    for t in ('bg-', 'ex-', 'fb-'):
        for b in sorted(P):
            if b.startswith(t):
                for k in P[b]: add(b, k, b if b == 'fb-sw.txt' else t)
    packs, size, last = [], 0, None
    base = lambda k: k.split(':')[0]
    for g, k, v in seq:
        new = g != last or size + len(v) > MAX and not (packs and base(packs[-1][-1][0]) == base(k))
        if new: packs.append([]); size = 0
        packs[-1].append((k, v)); size += len(v); last = g
    os.makedirs(O, exist_ok=True); [os.remove(f) for f in glob.glob(O + 's-*.json')]
    old = json.load(open(H + 'assets-keys.json')) if os.path.exists(H + 'assets-keys.json') else []
    keys = []
    for n, p in enumerate(packs):
        t = '{\n' + ',\n'.join(json.dumps(k) + ':"' + v + '"' for k, v in p) + '\n}\n'
        json.loads(t); open(O + 's-%03d.json' % n, 'w').write(t); keys.append([hashlib.md5(t.encode()).hexdigest()] + [k for k, _ in p])
    json.dump(keys, open(H + 'assets-keys.json', 'w'), indent=0)
    was = {k[0] for k in old}; print(len(packs), 'packs', len(seq), 'photos', sum(os.path.getsize(f) for f in glob.glob(O + 's-*.json')) // 10**6, 'MB; changed:', [n for n, k in enumerate(keys) if k[0] not in was][:200] if old else 'all')
def write():
    keys = json.load(open(H + 'assets-keys.json')); ids = open(H + 'assets-ids.txt').read().split(); assert len(ids) == len(keys), (len(ids), len(keys))
    open(R + 'sv-packs.js', 'w').write('/* where each photo is, in the uploaded files (tools/studio2/assets.py) */\nwindow.SVPACKS=' + json.dumps([[i] + [' '.join(k[1:])] for i, k in zip(ids, keys)], separators=(',', ':'), ensure_ascii=False) + ';\n')
    print('sv-packs.js', os.path.getsize(R + 'sv-packs.js'))
make() if 'make' in sys.argv else write()
