"""Real back photos for Studio products, plus corrected front photos. Run after data.py (which rebuilds the bundles from scratch).
OWN    product -> its own back photo from the zips (data.py had rejected it because the outline differs from the front)
SHARE  product -> another product of the same cut whose back looks the same (plain formal shirts, plain sports T-shirts...)
FRONT  products that showed another product's photo, because two lists used the same photo code
Needs the photo zips, /tmp/models/isnet.onnx. Products left without a back photo do not show the Back side button."""
import os, re, sys, json, glob, io, base64, zipfile
from PIL import Image
R = '/home/user/productory-web/'
D = '/tmp/reg/svhq/'; os.makedirs(D, exist_ok=True)
for f in ('sv-meta.json', 'sv-meta-tees.json'):
    if not os.path.exists('/tmp/reg/' + f): json.dump({}, open('/tmp/reg/' + f, 'w'))
sys.path[:0] = [R + 'tools/registry', R + 'tools/studio2']
import hq, images
from fit import fit
SH, SP = 'e-commerce-appa-shirts-', 'sportswear-prod-'
TEE, SW = 'stitch_apparel_catalogue_back_views.zip', 'stitch_sportswear_product_photography_guidelines.zip'
OWN = {'tee-k2': (TEE, 'k2_kids_long_sleeve_t_shirt_back'), 'tee-k3': (TEE, 'k3_kids_pique_polo_back'), 'tee-u5': (TEE, 'u5_raglan_baseball_t_shirt_back')}
for k in ['white-dress-cat-40', 'bags-catalogue-bags-11', 'bags-catalogue-bags-13', 'bags-catalogue-bags-23'] + ['headwear-catalo-' + x for x in ('01', '07', '30', '11', '13', '14')]: OWN[k] = None
SHARE = {**{SH + a: SH + b for a, b in dict(m1='u1', m3='u1', m4='u1', m7='u1', m10='u1', m11='u1', m12='u2', m8='m16', m2='m14', w8='w1', w14='w1', w19='w1', w16='w17', k5='k1', k4='k1').items()},
         **{SP + a: 'tee-' + b for a, b in dict(u3='m1', j6='m1', m4='m2', j8='m2', t1='m8', j1='m3', j2='m9', w1='w1', j3='w2', k2='k1', j9='u1', u1='m7').items()},
         'tee-m4': 'tee-u7', 'tee-w5': 'tee-u7'}
FRONT = {SP + 'm1': {'front': 'm1_men_s_swim_shorts_a'}, SP + 'm2': {'front': 'm2_men_s_swim_trunks_a'}, SP + 'w3': {'front': 'w3_classic_triangle_bikini_a'}, SP + 'w4': {'front': 'w4_bandeau_bikini_a'},
         SP + 'w5': {'front': 'w5_sporty_bikini_a'}, SP + 'w6': {'front': 'w6_high_waist_bikini_a'}, SP + 'w7': {'front': 'w7_tankini_a'}, SP + 'w10': {'top': 'w10_girls_2_piece_swimsuit_top_c'},
         SP + 'k1': {'front': 'k1_kids_swim_set_a', 'top': None, 'bottom': None}}

def photo(z, name):
    zf = zipfile.ZipFile(images.Z + z)
    return Image.open(io.BytesIO(zf.read(next(n for n in zf.namelist() if n.split('/')[-2:-1] == [name] and n.lower().endswith(('jpg', 'jpeg', 'png')))))).convert('RGB')
# cut-outs where the AI dropped a white panel: refill pixels that lie between product pixels both across and down (below y0 of the photo)
REPAIR = {'tee-u5-back': 0, 'bags-catalogue-bags-11-back': .42, SP + 'w5-front': .5}
import numpy as np
prob0 = hq.prob
def make(im, key):
    if key not in REPAIR: return hq.make(im, key)
    def prob(q):
        p = prob0(q); m = p > .5; y0 = int(REPAIR[key] * m.shape[0])
        acc = np.maximum.accumulate
        inside = acc(m, 1) & acc(m[:, ::-1], 1)[:, ::-1] & acc(m, 0) & acc(m[::-1], 0)[::-1]
        inside[:y0] = False
        return np.where(inside, 1, p).astype(np.float32)
    hq.prob = prob; r = hq.make(im, key); hq.prob = prob0; return r
def uri(p): return 'data:image/webp;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
def view(m): return [round(x, 3) for x in m['bb']] + [1 if m['w'] else 0, m['c']]

reg = {p['id']: p for p in images.reg}
s = open(R + 'sv2-data.js').read(); a = s.index('{'); tail = s[s.rindex('}') + 1:]; data = json.loads(s[a:s.rindex('}') + 1])
items = {it['id']: (it, sub['b']) for c in data['cats'] for sub in c['subs'] for it in sub['items']}
bundles = {}
def bundle(n):
    if n not in bundles:
        t = open(f'{R}svb-{n}.js').read(); i = t.index('{', t.index('||{}') + 4)
        bundles[n], e = json.JSONDecoder().raw_decode(t[i:])
        for a, b in re.findall(r'SVB\["([^"]+)"\]=SVB\["([^"]+)"\];', t[i + e:]): bundles[n][a] = bundles[n][b]
    return bundles[n]
def dump(k, u): open(D + k + '.webp', 'wb').write(base64.b64decode(u.split(',', 1)[1]))
def refit(it, n):
    for v in it['v']: dump(f"{it['id']}-{v}", bundle(n)[f"{it['id']}-{v}"])
    ar, _ = fit(it['id'], it['t'], {v: {'bb': q[:4]} for v, q in it['v'].items()}, D, it['n'])
    ar = {k: ([float(x) for x in q] if q else None) for k, q in ar.items()}
    it.pop('ar', None)
    if ar: it['ar'] = ar

for k, src in OWN.items():
    it, n = items[k]; im = photo(*src) if src else images.load(*reg[k]['imgs']['back'])
    m = make(im, k + '-back'); it['v']['back'] = view(m); bundle(n)[k + '-back'] = uri(D + k + '-back.webp'); refit(it, n); print('own', k)
for k, dn in SHARE.items():
    (it, n), (dt, dnn) = items[k], items[dn]
    it['v']['back'] = dt['v']['back']; bundle(n)[k + '-back'] = bundle(dnn)[dn + '-back']; refit(it, n)
CI = {}
for k, vs in FRONT.items():
    it, n = items[k]
    for v, name in vs.items():
        if not name: it['v'].pop(v, None); bundle(n).pop(f'{k}-{v}', None); continue
        im = photo(SW, name); m = make(im, f'{k}-{v}'); it['v'][v] = view(m); bundle(n)[f'{k}-{v}'] = uri(f'{D}{k}-{v}.webp')
        if v == 'front':                                           # same photo in the catalogue
            th = im.copy(); bg = th.getpixel((4, 4)); th.thumbnail((360, 360), Image.LANCZOS)
            q = Image.new('RGB', (360, 360), bg); q.paste(th, ((360 - th.width) // 2, (360 - th.height) // 2)); b = io.BytesIO(); q.save(b, 'WEBP', quality=72, method=6)
            CI[it['k']] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
    refit(it, n); print('front', k)

# identical photos inside one bundle are written once and pointed to
for n, d in bundles.items():
    seen, own, alias = {}, {}, []
    for k, u in d.items():
        if u in seen: alias.append((k, seen[u]))
        else: seen[u] = k; own[k] = u
    js = 'Object.assign(window.SVB=window.SVB||{},' + json.dumps(own, separators=(',', ':')) + ');' + ''.join(f'SVB["{a}"]=SVB["{b}"];' for a, b in alias)
    open(f'{R}svb-{n}.js', 'w').write(js + f'window.dispatchEvent(new CustomEvent("sv:img",{{detail:{n}}}));')
    print('svb', n, len(js), 'shared', len(alias))
open(R + 'sv2-data.js', 'w').write(s[:a] + json.dumps(data, separators=(',', ':'), ensure_ascii='\\u' in s) + tail)
for f in glob.glob(R + 'ci-*.js'):
    t = open(f).read(); t0 = t
    for k, u in CI.items():
        key = json.dumps(k) + ':"'; i = t.find(key)
        if i >= 0: j = i + len(key); t = t[:j] + u + t[t.index('"', j):]
    if t != t0: open(f, 'w').write(t); print('catalogue photos', f)
