"""STUDIO 22-23 (31 Dec 2026): clothes folded in the clear bag. python3 bags2.py look|write  -> photos/bg-NN.txt, bags2.json (read by build: K entries and product -> photo)"""
import cv2, numpy as np, json, glob, os, sys, base64
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
N = 1000; R = '/home/user/productory-web/'; M = json.load(open('/mnt/project-files/photos/prompts/studio/clear-bags-which-photo-for-which-product.json'))
OWN = 'flannel_check denim_jacket denim_skirt denim_shorts tie tie_bow_set hivis_vest_yellow hivis_shirt_orange hivis_jacket_yellow burkini_gradient burkini_mosaic'.split()
OUT = 'burkini_marble burkini_colour_block burkini_botanical'.split()   # another print than our product
THIN = 'bikini_triangle bikini_sporty one_shoulder swimsuit ruffle_camisole sleepsuit baby_romper dungarees square_neck_puff'.split()
EVEN = 'roll_neck_knit patch_knit knit_scarf pleated_abaya puffer puffer_vest headband_set'.split()
CUT = {}; HAND = {'turban': [[485,228,540,234,600,246,650,275,700,325,735,375,762,440,780,510,789,585,788,640,775,740,738,850,250,850,215,740,200,650,197,570,207,480,232,405,268,345,320,290,390,250]], 'reflective_vest_white': [[342,254,392,238,400,242,420,254,500,262,565,256,592,240,606,234,660,252,660,614,342,614],[264,272,287,268,287,611,264,611],[712,266,735,272,736,611,712,611],[266,666,736,664,736,780,266,780]]}; TH = {}
if os.path.exists(R + 'tools/studio2/bags2-fix.json'): F = json.load(open(R + 'tools/studio2/bags2-fix.json')); CUT, HAND, _ = F['cut'], F['hand'], 0
pts = lambda p: np.array(p, np.int32).reshape(-1, 1, 2)
def contours(m, eps=1.1, big=350): return [cv2.approxPolyDP(q, eps, True).reshape(-1).tolist() for q in cv2.findContours(m, cv2.RETR_CCOMP, 1)[0] if cv2.contourArea(q) > big]
def one(f):
    cv2.setNumThreads(1); k = os.path.basename(f)[1:-4].split('BAG_')[1]; x = cv2.resize(cv2.imread(f), (N, N), interpolation=cv2.INTER_AREA); e = {}; m = None
    if k not in OWN:
        b = cv2.medianBlur(x, 5).astype(int); L = cv2.cvtColor(x, cv2.COLOR_BGR2LAB)[..., 0].astype(int); c, l = TH.get(k, (13, 170)); m = ((b[..., 0] - b[..., 2] < c) & (L > l)).astype(np.uint8) * 255
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((13, 13), np.uint8)); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, cv2.getStructuringElement(2, (15, 15)))
        cs = [q for q in cv2.findContours(m, 0, 1)[0] if cv2.contourArea(q) > 15000]; m[:] = 0; cv2.fillPoly(m, cs, 255)
        # the light on the plastic is a little bluer and less even than the cloth: only what is close to sure cloth stays
        f = cv2.GaussianBlur(x, (0, 0), 4).astype(int); br = f[..., 0] - f[..., 2]; core = cv2.erode(m, np.ones((61, 61), np.uint8)) > 0; c0 = np.median(br[core]); l0 = np.median(L[core]); sd = cv2.blur((L.astype(np.float32) - cv2.blur(L.astype(np.float32), (21, 21))) ** 2, (21, 21)) ** .5
        st = ((np.abs(br - c0) < 5) & (L > l0 - 38) & (m > 0)).astype(np.uint8); st = cv2.morphologyEx(st, cv2.MORPH_OPEN, cv2.getStructuringElement(2, (13, 13) if k in THIN else (31, 31))); st = cv2.morphologyEx(cv2.copyMakeBorder(st, 60, 60, 60, 60, cv2.BORDER_CONSTANT), cv2.MORPH_CLOSE, cv2.getStructuringElement(2, (15, 15) if k in THIN else (51, 51)))[60:-60, 60:-60]
        n_, lb_, ss, _ = cv2.connectedComponentsWithStats(st)
        for i in range(1, n_):
            if ss[i, 4] < 15000: st[lb_ == i] = 0
        new = m.copy(); new[cv2.dilate(st, cv2.getStructuringElement(2, (15, 15))) == 0] = 0
        if k.startswith('reflective') or k in THIN and k != 'baby_romper': m = new
        elif k not in EVEN:   # the light sits at the upper left corner (and, on one photo, the right one): there the careful mask, elsewhere the full one
            ys, xs = np.where(new > 0); y0, y1 = np.percentile(ys, .2), ys.max(); low = [np.where(new[y])[0] for y in range(int(y0 + .6 * (y1 - y0)), int(y1 - 40), 8)]; x0 = np.median([q[0] for q in low]); x1 = np.median([q[-1] for q in low])
            yy, xx = np.mgrid[:N, :N]; z = (xx < x0 + 100) & (yy < y0 + .52 * (y1 - y0)) | (xx < x0 - 4) | (yy < y0 - 3)
            if k == 'band_collar_shirt': z |= (xx > x1 - 60) & (yy < y0 + .3 * (y1 - y0))
            m = np.where(z, new, m)
        if k in HAND: m[:] = 0; cv2.fillPoly(m, [pts(q) for q in HAND[k]], 255)
        for q in CUT.get(k, []): cv2.fillPoly(m, [pts(q)], 0)
        m = cv2.dilate(m, np.ones((5, 5), np.uint8)); e['cloth'] = contours(m)
    lo = cv2.GaussianBlur(x, (0, 0), 3).astype(np.float32); cor = np.array([x[:60, :60].mean((0, 1)), x[:60, -60:].mean((0, 1)), x[-60:, :60].mean((0, 1)), x[-60:, -60:].mean((0, 1))]); u = np.linspace(0, 1, N)[None, :, None]; v = np.linspace(0, 1, N)[:, None, None]
    pl = (cor[0] * (1 - u) + cor[1] * u) * (1 - v) + (cor[2] * (1 - u) + cor[3] * u) * v; far = (np.abs(lo - pl).max(2) < 9).astype(np.uint8) * 255; far = cv2.morphologyEx(far, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)); nl, lb = cv2.connectedComponents(far); far = ((lb == lb[4, 4]) * 255).astype(np.uint8); far = cv2.erode(far, np.ones((45, 45), np.uint8)); w = cv2.GaussianBlur(far, (0, 0), 16)[..., None] / 255.; x = (x * (1 - w) + pl * w + .5).astype(np.uint8)
    d = np.abs(lo - pl).max(2) > 12; ys, xs = np.where(cv2.morphologyEx(d.astype(np.uint8), cv2.MORPH_OPEN, np.ones((9, 9)))); a = [np.percentile(xs, 1), np.percentile(ys, 1), np.percentile(xs, 99), np.percentile(ys, 99)]; e['view'] = [int(max(0, a[0] - 70)), int(max(0, a[1] - 60)), int(min(N, a[2] + 70) - max(0, a[0] - 70)), int(min(N, a[3] + 60) - max(0, a[1] - 60))]
    ed = np.concatenate([x[:8].reshape(-1, 3), x[-8:].reshape(-1, 3)]).mean(0); e['bd'] = '#%02X%02X%02X' % tuple(int(v) for v in ed[::-1])
    o = x.copy()
    if m is not None: cv2.fillPoly(o, [pts(q) for q in e['cloth']], (60, 60, 210)); o = cv2.addWeighted(x, .5, o, .5, 0)
    vx, vy, vw, vh = e['view']; cv2.putText(o, k, (vx + 10, vy + 40), 0, 1.1, (0, 0, 0), 3)
    t = o[vy:vy + vh, vx:vx + vw]; s = min(200 / vw, 250 / vh); t = cv2.resize(t, None, fx=s, fy=s, interpolation=3); P = np.full((250, 200, 3), 255, np.uint8); P[:t.shape[0], :t.shape[1]] = t
    return k, e, 'data:image/webp;base64,' + base64.b64encode(cv2.imencode('.webp', x, [cv2.IMWRITE_WEBP_QUALITY, 80])[1].tobytes()).decode(), P
if __name__ == '__main__':
    from multiprocessing import Pool
    J = [f for f in sorted(glob.glob('/tmp/ph/S22_*.jpg') + glob.glob('/tmp/ph/S23_*.jpg')) if f.split('BAG_')[1][:-4] not in OUT]
    with Pool(4) as Z: res = Z.map(one, J, 4)
    if sys.argv[1] == 'look':
        T = [r[3] for r in res]
        while len(T) % 48: T.append(T[0] * 0 + 255)
        for j in range(0, len(T), 48): cv2.imwrite(f'/tmp/w3/pp/bg_{j // 48}.jpg', np.vstack([np.hstack(T[i:i + 12]) for i in range(j, j + 48, 12)]))
        print(len(res)); sys.exit()
    for f in glob.glob(R + 'photos/bg-*.txt'): os.remove(f)
    K, off, n, T, tot = {}, 0, 1, '', 0
    for k, e, d, _ in res:
        line = f'bg-{k}\t{d}\n'
        if off + len(line) > 420000: open(R + f'photos/bg-{n:02d}.txt', 'w').write(T); n += 1; off = 0; T = ''
        e['pk'] = [f'photos/bg-{n:02d}.txt', 'bg-' + k, off, len(line) - 1]; e['src'] = 'pk'; K['bag-' + ('n-' if k in ('hoodie', 'polo') else '') + k] = e; T += line; off += len(line); tot += len(line)
    open(R + f'photos/bg-{n:02d}.txt', 'w').write(T); ids = M['ids']; use = {}
    for k, l in M['S22'] + M['S23']:
        if k not in OUT: use.setdefault('bag-' + k, []).extend(ids[int(i)] for i in l.split())
    for k, l in M['reuse'].items(): use.setdefault('bag-' + k, []).extend(ids[int(i)] for i in l.split())
    json.dump({'K': K, 'use': use}, open(R + 'tools/studio2/bags2.json', 'w'), separators=(',', ':')); print(len(K), 'photos', n, 'packs', tot >> 10, 'KB', sum(map(len, use.values())), 'products')
