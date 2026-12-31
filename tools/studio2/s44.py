"""STUDIO 44 (31 Dec 2026): 41 front photos.  s44.py cut <folder> -> /tmp/w2/s44/NN.png (1000 x 1000, cut out);  s44.py put -> photos/p-39.txt.., sv2-geo.js, sv2-data.js"""
import sys, os, json, glob, base64, cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); O = '/tmp/w2/s44/'
def soft(im, p, thin=0):
    f = cv2.GaussianBlur(im, (0, 0), .8).astype(np.float32); far = cv2.dilate((p > .2).astype(np.uint8), np.ones((31, 31))) == 0
    if far.sum() < 20000: far = cv2.dilate((p > .2).astype(np.uint8), np.ones((7, 7))) == 0
    y, x = np.mgrid[:im.shape[0], :im.shape[1]] / 1000.; Q = np.stack([np.ones_like(x), x, y, x*x, y*y, x*y], -1); k, *_ = np.linalg.lstsq(Q[far][::37], f[far][::37], rcond=None)
    d = np.linalg.norm(f - Q @ k, axis=2); col = np.clip((d - 12) / 16, 0, 1); near = cv2.dilate((p > .5).astype(np.uint8), np.ones((7, 7))) > 0; core = cv2.erode((p > .8).astype(np.uint8), np.ones((7, 7))) > 0
    m = np.where(core, 1, np.where(near, np.maximum(col, p), 0)).astype(np.float32); n, l, st, _ = cv2.connectedComponentsWithStats((m > .5).astype(np.uint8)); ok = np.zeros(m.shape, np.uint8)
    for i in range(1, n):
        if st[i, 4] > 1500: ok[l == i] = 1
    m[cv2.dilate(ok, np.ones((5, 5))) == 0] = 0; return m
def frame(im, m, size=1000, part=None):
    if part is not None: m = m * part
    q = im[m > .97].astype(np.float32); med = np.median(q, 0); w = 0
    if med.min() > 165 and med.max() - med.min() < 26:
        hi = np.percentile(q, 80, 0); g = hi.mean() / hi; im = np.clip(im * g * min(1.16, 246 / hi.mean()), 0, 255).astype(np.uint8); w = 1
    ys, xs = np.where(m > .5); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max(); k = .9 * size / max(y1 - y0, x1 - x0); M = np.float32([[k, 0, size / 2 - k * (x0 + x1) / 2], [0, k, size / 2 - k * (y0 + y1) / 2]])
    rim = cv2.inpaint(im, ((cv2.dilate((m > .02).astype(np.uint8), np.ones((3, 3))) > 0) & (m < .93)).astype(np.uint8), 3, cv2.INPAINT_TELEA)
    return cv2.warpAffine(np.dstack([rim, (m * 255).astype(np.uint8)]), M, (size, size), flags=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC), w, med
def cut(D):
    from library import isnet
    for f in sorted(glob.glob(D + '/s44_*')):
        n = os.path.basename(f)[4:6]; im = cv2.imread(f); p = isnet(im); p = cv2.resize(p, im.shape[1::-1]) if p.shape != im.shape[:2] else p; m = soft(im, p); o, w, med = frame(im, m); cv2.imwrite(O + n + '.png', o); np.save(O + n + '.npy', m.astype(np.float16)); print(n, w, med.astype(int), flush=True)
if __name__ == '__main__' and sys.argv[1] == 'cut': cut(sys.argv[2])
def noshadow(o, n=1):
    """a dark line of shadow along the edge of a white thing takes the colour of the cloth beside it: the outline stays smooth"""
    a = o[..., 3].astype(np.float32) / 255; L = cv2.cvtColor(o[..., :3], cv2.COLOR_BGR2GRAY).astype(np.float32); core = cv2.erode((a > .9).astype(np.uint8), np.ones((19, 19))).astype(np.float32); W = np.maximum(cv2.GaussianBlur(core, (0, 0), 9), 1e-4)
    f = o[..., :3].astype(np.float32); near = cv2.GaussianBlur(f * core[..., None], (0, 0), 9) / W[..., None]; d = cv2.distanceTransform((a > .5).astype(np.uint8), cv2.DIST_L2, 5); w = np.clip((9 - d) / 4, 0, 1) * np.clip((near.mean(2) - L - 10) / 14, 0, 1); w = cv2.GaussianBlur(w, (0, 0), 1) * (cv2.GaussianBlur(core, (0, 0), 9) > 1e-3)
    r = o.copy(); r[..., :3] = np.clip(f * (1 - w[..., None]) + near * .975 * w[..., None], 0, 255); e = cv2.erode(o[..., 3], np.ones((3, 3))); r[..., 3] = np.minimum(o[..., 3], cv2.GaussianBlur(e, (0, 0), .7)); return r
def split(n):
    """left and right thing of one photo, each on its own canvas"""
    o = cv2.imread(O + n + '.png', -1); c, l, st, _ = cv2.connectedComponentsWithStats((o[..., 3] > 100).astype(np.uint8)); q = sorted(sorted(range(1, c), key=lambda i: -st[i, 4])[:2], key=lambda i: st[i, 0]); r = []
    for i in q: p = cv2.dilate((l == i).astype(np.uint8), np.ones((5, 5))); e = o.copy(); e[..., 3] = e[..., 3] * p; r.append(fitc(e))
    return r
def fitc(e, s=.9):
    ys, xs = np.where(e[..., 3] > 128); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max(); k = s * 1000 / max(x1 - x0, y1 - y0); return cv2.warpAffine(e, np.float32([[k, 0, 500 - k * (x0 + x1) / 2], [0, k, 500 - k * (y0 + y1) / 2]]), (1000, 1000), flags=cv2.INTER_CUBIC)
def white(o, lift=.7):
    """a coloured cloth photo to white, folds kept"""
    a = o[..., 3] > 200; L = cv2.bilateralFilter(cv2.cvtColor(o[..., :3], cv2.COLOR_BGR2GRAY).astype(np.float32) / 255, 9, .09, 3); lo, hi = np.percentile(L[a], [2, 92]); q = np.clip((L - lo) / (hi - lo), 0, 1.1); v = np.clip(255 * (lift + (.955 - lift) * q ** .8), 0, 250); r = o.copy(); r[..., :3] = v[..., None]; return r
def get(V, G, R, k):
    e = V[k]; s = open(R + G['f'].replace('#', str(e['p'])), 'rb'); s.seek(e['o']); return cv2.imdecode(np.frombuffer(base64.b64decode(s.read(e['n']).split(b'base64,')[1]), np.uint8), -1)
def put():
    from legs import R, load, dump
    from geom import shape
    a_, G, z_ = load('sv2-geo.js'); b_, S, y_ = load('sv2-data.js'); V = G['v']; P = {i['id']: (i, q) for c in S['cats'] for q in c['subs'] for i in q['items']}; J = {}
    rd = lambda n: cv2.imread(O + n + '.png', -1); ns = lambda n: noshadow(rd(n))
    def view(i, v, o, rec=1, name=None, garment=0, ge=None): J.setdefault(name or f's44-{i}-{v}', [o, []])[1].append((i, v, rec, garment, ge))
    U = 'uniform-catalog-'; W = 'productory-wall-'; H = 'luxury-home-tex-h7-'; FB = 'packaging-mocku-fb-'; BD = 'bedding-product-'
    view(U + 'rt2', 'front', rd('01')); view('productory-blan-29', 'front', ns('02')); view('tee-k2', 'front', rd('03'), garment=1); view(W + '02', 'front', rd('04'))
    w = rd('05'); M = cv2.getPerspectiveTransform(np.float32([[196, 54], [795, 54], [796, 940], [201, 910]]), np.float32([[182, 50], [818, 50], [818, 950], [182, 950]])); w = cv2.warpPerspective(w, M, (1000, 1000), flags=cv2.INTER_CUBIC); q = np.zeros((1000, 1000), np.uint8); q[50:950, 182:818] = 255; w[..., 3] = q; view(W + '07', 'front', w, 0)
    view(W + '18', 'front', rd('06'), 0); view('productory-pack-beauty-41', 'front', rd('07'), 0); view(H + '25', 'front', ns('08')); view('modest-swimwear-bk-02', 'front', rd('09'), garment=1)
    view('modest-swimwear-bk-02', 'back', white(get(V, G, R, 'modest-swimwear-bk-02-back')), garment=2)
    for n, i in (('11', '02'), ('12', '35'), ('13', '20')): view(BD + i, 'look', ns(n))
    view(U + 'r3', 'front', rd('14'), ge={'r': [.14, .74, .86, .97]}); view(H + '29', 'front', rd('15'), ge={'r': [.36, .15, .65, .43]}); view('blank-product-c-pr-17', 'front', ns('16')); view('fitness-accesso-fa-03', 'front', ns('17')); view('fitness-accesso-fa-07', 'front', ns('18')); view(FB + '05', 'front', rd('19')); view(FB + '05', 'q2', rd('19'), name=f's44-{FB}05-front'); view(FB + '04', 'front', rd('20')); view(FB + '04', 'q2', rd('20'), name=f's44-{FB}04-front')
    view(FB + '14', 'front', ns('21')); view(FB + '14', 'look', ns('21'), name=f's44-{FB}14-front'); view(FB + '11', 'front', ns('22')); view(FB + '11', 'look', ns('22'), name=f's44-{FB}11-front'); view('hotel-amenities-18', 'front', ns('23')); view('abaya-product-c-ab-14', 'front', rd('24'), garment=1)
    h = get(V, G, R, 'modest-swimwear-bk-08-front'); s = h.shape[0]; al = (cv2.erode((h[..., 3] > 250).astype(np.uint8), np.ones((5, 5)))).astype(np.float32); sm = cv2.GaussianBlur(h[..., :3].astype(np.float32) * al[..., None], (0, 0), 4) / np.maximum(cv2.GaussianBlur(al, (0, 0), 4), 1e-3)[..., None]; h[..., :3] = np.where(al[..., None] > 0, h[..., :3], np.clip(sm, 0, 255)).astype(np.uint8); m = np.zeros(h.shape[:2], np.uint8); cv2.ellipse(m, (int(.622 * s), int(.25 * s)), (int(.055 * s), int(.066 * s)), 0, 0, 360, 255, -1); h[..., :3] = cv2.inpaint(h[..., :3], m, 7, cv2.INPAINT_TELEA); hw = white(h); lum = h[..., :3].min(2); band = cv2.GaussianBlur((lum > 175).astype(np.float32), (0, 0), 1.5)[..., None]; hw[..., :3] = (hw[..., :3] * (1 - band) + np.minimum(h[..., :3].mean(2, keepdims=True) * 1.05, 246) * band).astype(np.uint8); view('modest-swimwear-bk-08', 'front', hw, garment=2)
    view('modest-swimwear-bk-08', 'back', rd('25'), ge={}); view('sportswear-prod-b19', 'back', rd('26'), ge={}); view('sportswear-prod-k1', 'q2', ns('27')); view('moroccan-modest-b6', 'q2', ns('28')); view('moroccan-modest-b8', 'front', ns('29')); a, b = split('30'); view('moroccan-modest-b8', 'q2', noshadow(a)); view('moroccan-modest-b8', 'q3', noshadow(b)); a, b = split('31'); view('sportswear-prod-t8', 'q2', noshadow(a)); view('sportswear-prod-t8', 'q3', noshadow(b)); view(U + 'r9', 'q2', ns('32'), 1); view(U + 'r9', 'front', white(get(V, G, R, U + 'r9-front'), .5), 1); P[U + 'r9'][0]['dc'] = 'Black'
    c = ns('33'); [view(W + '08', v, c, name=f's44-{W}08-front') for v in ('front', 'q2', 'q3')]; view(BD + '04', 'q2', ns('35')); p = ns('36'); [view(BD + '04', v, p, name=f's44-{BD}04-q4') for v in ('q4', 'q5')]; view(H + '19', 'q2', ns('37')); view(H + '40', 'q2', ns('38')); view(H + '40', 'front', ns('38'), name=f's44-{H}40-q2'); view(H + '40', 'q3', ns('39')); view(H + '36', 'look', ns('40')); view(H + '39', 'look', ns('41'))
    T = ''; off = 0; pn = 39; sh = []
    for nm, (o, us) in J.items():
        m = o[..., 3]; hh, ww = m.shape; yy, xx = np.where(m > 128); c = np.median(o[m > 200][:, :3], 0).astype(int); line = nm + '\tdata:image/webp;base64,' + base64.b64encode(cv2.imencode('.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 90])[1].tobytes()).decode() + '\n'
        if off and off + len(line) > 1000000: open(R + f'photos/p-{pn}.txt', 'w').write(T); T = ''; off = 0; pn += 1
        for i, v, rec, gm, ge in us:
            it, sub = P[i]; it['v'][v] = [round(float(t), 3) for t in (xx.min() / ww, yy.min() / hh, xx.max() / ww, yy.max() / hh)] + [rec, '#%02x%02x%02x' % tuple(c[::-1])]; old = V.get(i + '-' + v, {}).get('ge') or {}; e = {'p': pn, 'o': off, 'n': len(line) - 1, 'as': nm}
            if gm == 1:
                g = shape(m, it['n'], sub['n'], it.get('g')); ge = {k: ([round(q, 3) for q in x] if k in 'LR' else x) for k, x in g.items()}
                for k in ('U',): 
                    if k in old: ge[k] = old[k]
                print(i, v, {k: ge.get(k) for k in ('la', 'lw', 'll', 'ra', 'rw', 'rl', 's', 'cx', 'k', 'y', 'b', 'd')})
            elif gm == 2: ge = old
            if ge: e['ge'] = ge
            V[i + '-' + v] = e
        T += line; off += len(line); sh.append((nm[4:], o))
    open(R + f'photos/p-{pn}.txt', 'w').write(T)
    I = lambda i: P[i][0]; pc = lambda i, *q: [next(x for x in I(i)['pcs'] if x[0] == q[0])[k:].__len__() or None for k in (0,)]
    for i in ('productory-blan-29', 'blank-product-c-pr-17', 'fitness-accesso-fa-03', 'fitness-accesso-fa-07'):
        I(i).pop('pcs', None)
        for v in ('q2', 'look'): I(i)['v'].pop(v, None); V.pop(f'{i}-{v}', None)
    def dim(i, v, w, h, l=None):
        for x in I(i)['pcs']:
            if x[0] == v: x[2], x[3] = w, h; x[1] = l or x[1]
    dim(FB + '05', 'front', 2.5, 12); dim(FB + '05', 'q2', 2.5, 12); dim(FB + '04', 'front', 3, 12); dim(FB + '04', 'q2', 3, 12); dim(FB + '14', 'front', 26, 26.4); dim(FB + '11', 'front', 30, 11, 'Lid'); dim(FB + '11', 'q2', 30, 4); dim('hotel-amenities-18', 'front', 35, 24)
    [x.__setitem__(4, 'cupb') for x in I('hotel-amenities-18')['pcs'] if x[0] == 'q2']
    for v in ('front', 'q2', 'q3'): dim(W + '08', v, 40, 56.6)
    for v in ('q4', 'q5'): dim(BD + '04', v, 75, 52)
    dim(H + '40', 'front', 45, 43); dim(H + '40', 'q2', 45, 43); dim(H + '40', 'q3', 50, 30); dim('sportswear-prod-k1', 'q2', 32, 35); dim('moroccan-modest-b6', 'q2', 24, 39); dim('moroccan-modest-b8', 'front', 20, 17); dim(U + 'r9', 'q2', 9.5, 53)
    for i in (W + '02', W + '07', 'productory-pack-beauty-41'): I(i)['v'].pop('back', None); V.pop(i + '-back', None)
    I(H + '25')['n'] = 'Plain duvet cover'; I(H + '29')['n'] = 'Terry bathrobe'; I('fitness-accesso-fa-03')['n'] = 'Resistance band'
    for i in ('modest-swimwear-bk-02',): I(i).pop('ar', None) if 0 else None
    dump('sv2-geo.js', a_, G, z_); dump('sv2-data.js', b_, S, y_); sys.path.insert(0, '/tmp/w2'); import pic; pic.sheet(sh, '/tmp/w2/v.png', 9, 210); print('packs to', pn, len(sh))
if __name__ == '__main__' and sys.argv[1] == 'put': put()
