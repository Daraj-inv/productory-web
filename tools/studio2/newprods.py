"""24 Dec 2026: products made from photos that had no product of their own yet.
Cut-outs -> /tmp/sv/<id>-<view>.webp; `add` also writes them into sv2-data.js, cat3-data.js and ci-*.js (thumbnails).
python3 newprods.py cut [code ...]   python3 newprods.py add        then: geo.py, worn.py, inuse.py, build.py"""
import sys, os, re, glob, json, base64, cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
R = '/home/user/productory-web/'; G = '/tmp/ax/stitch_modest_fashion_catalog_guidelines/%s/screen.jpeg'; X = '/tmp/ax9/stitch_modern_abaya_catalogue_photoshoot/ax_%s/screen.jpeg'   # X = STUDIO 9
AB, KA, GU = ('Modest & Gulf wear', 'Abayas', 'Abayas', 'top'), ('Modest & Gulf wear', 'Kaftans & modest wear', 'Modest wear', 'top'), ('Modest & Gulf wear', 'Gulf & traditional wear', 'Gulf & traditional wear', 'top')
DR, HE, WO, SPO, CO = ('Clothing', 'Dresses', 'Dresses', 'top'), ('Uniforms & workwear', 'Healthcare', 'Healthcare uniforms', 'top'), ('Uniforms & workwear', 'Workwear & safety', 'Workwear & safety wear', 'top'), ('Sport & fitness', 'Sportswear', 'Sportswear & activewear', 'top'), None
TO, DK, PH = ('Home textiles', 'Towels & bathrobes', 'Home textiles', 'towel'), ('Corporate gifts & giveaways', 'Drinkware', 'Drinkware', 'bottle'), ('Phone & tech accessories', 'Phone cases & tech accessories', 'Phone & tech accessories', 'case')
# code: name, Arabic, place, front, back, gender.   a photo of a ghost garment, <photo>f / <photo>b = the garment cut from the photo on a person, * = an object
N = {
 'belted-abaya': ('Belted abaya', 'عباية بحزام', AB, G % 'w5_belted_abaya_hero', 'wg_05b', ''),
 'kaftan-abaya': ('Kaftan abaya', 'عباية قفطان', AB, G % 'w12_kaftan_abaya_hybrid_hero', 'wg_06b', ''),
 'oversized-abaya': ('Oversized abaya', 'عباية واسعة', AB, G % 'w7_oversized_minimal_abaya_hero', X % '04b_oversized_abaya', ''),
 'closed-butterfly': ('Closed butterfly abaya', 'عباية فراشة مغلقة', AB, 'neck', X % '05b_closed_butterfly_abaya', ''),
 'straight-open-abaya': ('Straight open abaya', 'عباية مفتوحة بقصة مستقيمة', AB, X % '03f_straight_open_abaya', X % '03b_straight_open_abaya', ''),
 'abaya-shayla': ('Gulf abaya with shayla', 'عباية خليجية مع شيلة', GU, G % 'g11_gulf_abaya_with_shayla_hero', X % '06b_abaya_with_shayla', ''),
 'embroidered-abaya': ('Embroidered abaya', 'عباية مطرزة', AB, X % '01f_embroidered_abaya', X % '01b_embroidered_abaya', ''),
 'cape-abaya': ('Cape abaya', 'عباية كاب', AB, '/tmp/ax9/cape_front.png', X % '02b_bisht_abaya', ''),   # front: capefront.py
 'womens-leggings': ("Women's sports leggings", 'ليغنز رياضي نسائي', ('Sport & fitness', 'Sportswear', 'Sportswear & activewear', 'bottom'), X % '07f_womens_leggings', X % '07b_womens_leggings', 'Women'),
 'prayer-hood': ('One-piece prayer dress with hood', 'إسدال صلاة قطعة واحدة بغطاء رأس', KA, 'wg_14f', 'wg_14b', ''),
 'skater-tee-dress': ('Skater T-shirt dress', 'فستان تيشيرت بتنورة واسعة', DR, 'ww_22f', 'ww_22b', ''),
 'maxi-tee-dress': ('Maxi T-shirt dress', 'فستان تيشيرت طويل', DR, 'ww_24f', 'ww_24b', ''),
 'long-scrub-top': ('Long modest scrub top', 'سكراب علوي طويل محتشم', HE, 'wg_16f', 'wg_16b', 'Women'),
 'long-sport-top': ('Long modest sports top', 'توب رياضي طويل محتشم', SPO, 'wg_17f', 'wg_17b', 'Women'),
 'coverall-buttoned': ('Coverall with hidden buttons', 'أفرول بأزرار مخفية', WO, 'wu_08f', 'wu_08b', 'Men'),
 'zip-work-jacket': ('Zip work jacket', 'جاكيت عمل بسحاب', WO, 'wu_10f', 'wu_10b', 'Men'),
 'crew-football': ('Crew neck football shirt', 'قميص كرة قدم برقبة دائرية', SPO, 'wu_12f', 'wu_12b', 'Men'),
 'mesh-basketball': ('Mesh basketball jersey', 'قميص كرة سلة شبكي', SPO, 'wu_13f', 'wu_13b', 'Men'),
 'women-34-shirt': ("Women's 3/4 sleeve work shirt", 'قميص عمل نسائي بأكمام ثلاثة أرباع', ('Uniforms & workwear', 'Corporate & airline', 'Corporate & office uniforms', 'top'), 'wu_20f', 'wu_20b', 'Women'),
 'plain-bath-towel': ('Plain bath towel', 'منشفة حمام سادة', TO, '*hm_07', None, ''),
 'plain-beach-towel': ('Plain beach towel', 'منشفة شاطئ سادة', TO, '*hm_08', None, ''),
 'plain-kitchen-towel': ('Plain kitchen towel', 'منشفة مطبخ سادة', TO, '*hm_09', None, ''),
 'slim-steel-bottle': ('Slim steel bottle', 'زجاجة ستيل رفيعة', DK, '*ob_03', '=', ''),
 'clear-lid-tumbler': ('Tumbler with clear lid', 'كوب حراري بغطاء شفاف', DK, '*ob_04', '=', ''),
 'slim-matte-case': ('Slim matte phone case', 'جراب هاتف نحيف مطفي', PH, '*ob_07', None, '')}
# outline of the body where a hand or an arm hid it: (y, left x, right x)
BODY = {'wu_20f': [(772, 299, 598), (842, 289, 610)], 'wu_20b': [(772, 300, 600), (842, 290, 611)],
 'ww_22f': [(420, 365, 538), (487, 369, 533), (540, 352, 548), (600, 336, 562), (660, 325, 574), (740, 313, 587), (835, 300, 601)], 'ww_22b': [(398, 368, 540), (430, 371, 537), (487, 371, 535), (540, 352, 549), (600, 335, 565), (730, 316, 584)],
 'ww_24f': [(500, 356, 545), (540, 350, 551), (600, 343, 558), (660, 338, 563), (745, 335, 566), (850, 333, 566)], 'ww_24b': [(400, 367, 540), (470, 371, 534), (530, 356, 544), (600, 344, 559), (740, 341, 563)],
 'wg_02f': [(646, 333, 564), (740, 327, 573), (850, 320, 578)], 'wg_14f': [(654, 332, 566), (740, 327, 571), (850, 321, 577)], 'wg_16f': [(560, 350, 551), (600, 345, 557), (680, 337, 567), (740, 332, 571), (785, 331, 572)],
 'wg_16b': [(456, 364, 542), (500, 364, 544), (560, 352, 553), (620, 341, 564), (740, 332, 571)], 'wg_17f': [(649, 339, 556), (740, 331, 568)], 'wg_17b': [(655, 338, 563), (742, 337, 565)], 'wu_08f': [(642, 334, 562), (750, 334, 563), (775, 334, 563)], 'wu_08b': [(560, 346, 556), (620, 336, 564), (745, 334, 565)],
 'wu_12f': [(430, 350, 556), (520, 349, 557), (600, 340, 565), (655, 335, 570)], 'wu_12b': [(430, 350, 557), (520, 351, 554), (600, 343, 563), (655, 338, 569)], 'wu_13f': [(380, 350, 552), (450, 349, 555), (560, 341, 562), (655, 334, 569)], 'wu_13b': [(380, 344, 558), (450, 347, 551), (560, 341, 560), (655, 334, 568)]}
# backdrop still showing between sleeve and body: x0, x1, y0, y1
GAP = {'wu_10f': [(255, 297, 560, 985), (608, 648, 560, 985)], 'wu_10b': [(262, 294, 600, 985), (614, 648, 600, 985)], 'wu_20f': [(295, 332, 540, 775), (572, 608, 560, 775)], 'wu_20b': [(286, 328, 580, 775), (572, 612, 580, 775)],
 'wu_08f': [(318, 350, 440, 645), (544, 577, 440, 645)], 'wu_08b': [(318, 350, 440, 645), (544, 577, 440, 645)], 'wg_02b': [(360, 540, 1138, 1190)], 'wg_14b': [(360, 540, 1138, 1190)], 'ww_24b': [(380, 520, 1068, 1100)]}
smooth = lambda m, s=2.: np.clip((cv2.GaussianBlur(m.astype(np.float32), (0, 0), s) - .3) / .4, 0, 1)
def person(n):
    f = glob.glob(f'/tmp/st/[1-5]/{n}_*.jpg')[0]; im = cv2.imread(f); m = (cv2.imread(f'/tmp/wm/{n}.png')[..., 0] > 127).astype(np.uint8)
    lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(int); near = cv2.erode(m, np.ones((21, 21))) == 0; m[near & (lab[..., 1] - 128 > 5) & (lab[..., 2] - 128 > 4)] = 0   # skin at the edge
    for x0, x1, y0, y1 in GAP.get(n, []): q = m[y0:y1, x0:x1]; c = im[y0:y1, x0:x1].astype(int); q[(c.max(2) < 215) & (c[..., 0] - c[..., 2] > (-99 if y0 > 1000 else 8))] = 0
    if n in BODY:
        B = np.array(BODY[n], float); y0, y1 = int(B[0, 0]), int(B[-1, 0]); Y = np.arange(y0, y1 + 1); E = [np.interp(Y, B[:, 0], B[:, k]) for k in (1, 2)]; cx = int((B[0, 1] + B[0, 2]) / 2)
        for s, e in ((-1, E[0]), (1, E[1])):
            inn = []
            for y, x in zip(Y, e):   # where clean cloth starts, seen from the outline
                r = np.where(m[y, cx - 40:] if s > 0 else m[y, :cx + 40])[0]; r = r + cx - 40 if s > 0 else r; r = r[abs(r - x) < 60]; g = (min(r.max(), x) if s > 0 else max(r.min(), x)) if len(r) else x; inn.append(abs(g - x))
            w = cv2.GaussianBlur(cv2.dilate(np.float32(inn)[:, None], np.ones((111 if n[-1] == 'f' and y1 > 760 > y0 else 25, 1))), (1, 151) if n[-1] == 'f' and y1 > 760 > y0 else (1, 31), 32 if n[-1] == 'f' and y1 > 760 > y0 else 6)[:, 0] + 13
            for y, x, k in zip(Y, e, w):
                k = int(np.ceil(k)); xi = int(round(x)) - s * k; d = np.arange(0, k + 2); a = im[y, xi - s * d].astype(np.float32); t = np.clip(d / 8., 0, 1)[:, None] * (min(1, (y1 - y) / (y1 - 762.)) if y1 > 760 > y0 else 1)
                im[y, xi + s * d] = (im[y, xi + s * d] * (1 - t) + a * (1 - .05 * (d / k) ** 2)[:, None] * t).clip(0, 255); m[y, np.sort(xi + s * d[:-1])] = 1; o = int(round(x)) + s * np.arange(1, 1 if n[:2] == 'wg' and n != 'wg_16f' and n != 'wg_16b' and y < y0 + 14 else 13); m[y, o[(o >= 0) & (o < m.shape[1])]] = 0
    c, l, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5))))
    m = np.isin(l, [i for i in range(1, c) if st[i, 4] > 4000]).astype(np.uint8); return im, smooth(m)
def thing(n):
    from backs2 import prob
    im = cv2.imread(glob.glob(f'/tmp/st/7/{n}_*.jpg')[0]); H, W = im.shape[:2]; k = W / 400
    if n == 'ob_07':   # the fingers in front of the case: its plain edge is drawn again
        x0, y0, x1, y1, r = [round(v * k) for v in (122, 100, 275, 416, 20)]; m = np.zeros((H, W), np.uint8); cv2.rectangle(m, (x0 + r, y0), (x1 - r, y1), 255, -1); cv2.rectangle(m, (x0, y0 + r), (x1, y1 - r), 255, -1); [cv2.circle(m, c, r, 255, -1) for c in ((x0 + r, y0 + r), (x1 - r, y0 + r), (x0 + r, y1 - r), (x1 - r, y1 - r))]
        a, b = round(200 * k), round(388 * k); w = round(56 * k); t = np.linspace(0, 1, b - a)[:, None, None]; fade = np.clip((w - np.arange(w)) / (w * .4), 0, 1)[None, :, None]
        for sl, fd in ((slice(x0, x0 + w), fade), (slice(x1 - w + 1, x1 + 1), fade[:, ::-1])):
            u, v = im[a - 9:a, sl].mean(0)[None], im[b:b + 9, sl].mean(0)[None]; im[a:b, sl] = (u * (1 - t) + v * t) * fd + im[a:b, sl] * (1 - fd)
        return im, m / 255.
    if n in ('hm_07', 'hm_09'):   # without the rail
        g = cv2.GaussianBlur(im, (0, 0), 1.5).astype(int); ok = (g.min(2) > 118) & (g.max(2) - g.min(2) < 30); m = ((prob(im) > .5) & ok).astype(np.uint8); m = cv2.morphologyEx(cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((25, 25))), cv2.MORPH_OPEN, np.ones((61, 61)))
        if n == 'hm_09': m[:, np.where(m[round(310 * k)])[0].max():] = 0   # the layer behind
        return im, smooth(m, 2)
    if n == 'ob_04': g = im[:round(142 * k)]; g[:] = cv2.cvtColor(cv2.cvtColor(g, cv2.COLOR_BGR2GRAY), cv2.COLOR_GRAY2BGR)   # leaves seen through the clear lid
    p = prob(im); return im, smooth(p > .5, 1.5)
def save(im, m, name, flag=None):
    from backs2 import white
    im, w = white(im, m); w = flag if flag is not None else w; ys, xs = np.where(m > .5); y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max(); k = 900 / max(y1 - y0, x1 - x0); M = np.float32([[k, 0, 500 - k * (x0 + x1) / 2], [0, k, 500 - k * (y0 + y1) / 2]])
    rim = cv2.inpaint(im, ((cv2.dilate((m > .02).astype(np.uint8), np.ones((3, 3))) > 0) & (m < .93)).astype(np.uint8), 3, cv2.INPAINT_TELEA)
    o = cv2.warpAffine(np.dstack([rim, (m * 255).astype(np.uint8)]), M, (1000, 1000), flags=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC); cv2.imwrite(f'/tmp/sv/{name}.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 90])
    q = o[..., 3] > 128; yy, xx = np.where(q); c = np.median(o[q][:, :3], 0).astype(int); return [round(float(t), 3) for t in (xx.min() / 1000, yy.min() / 1000, xx.max() / 1000, yy.max() / 1000)] + [w, '#%02x%02x%02x' % tuple(c[::-1])]
def do(code):
    n, ar, pl, f, b, g = N[code]; v = {}
    for view, s in ((('back', b), ('front', f)) if f == 'neck' else (('front', f), ('back', b))):
        if not s: continue
        nm = f'new-{code}-{view}'
        if s == 'neck':   # the same wide abaya from the front: the back turned round, with the round neck of the oversized abaya
            o = cv2.imread(f'/tmp/sv/new-{code}-back.webp', -1)[:, ::-1].astype(np.float32); q = cv2.imread('/tmp/sv/new-oversized-abaya-front.webp', -1); k = .8; q = cv2.warpAffine(q, np.float32([[k, 0, 497 - k * 500], [0, k, 52 - k * 50]]), (1000, 1000), flags=cv2.INTER_AREA).astype(np.float32)
            y, x = np.mgrid[:1000, :1000]; r = np.hypot((x - 497) / 45., (y - 51) / 17.5); w = np.clip((1.32 - r) / .22, 0, 1)[..., None]; w[:52][abs(x[:52] - 497) < 47] = 1; w[abs(x - 497) > 45] = 0
            t = o[80:100, 470:524, :3].mean((0, 1)) - q[80:100, 470:524, :3].mean((0, 1)); q[..., :3] = (q[..., :3] + t).clip(0, 255); o = (o * (1 - w) + q * w).astype(np.uint8); cv2.imwrite(f'/tmp/sv/{nm}.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 90]); a = v['back']; v = {'front': [round(1 - a[2], 3), a[1], round(1 - a[0], 3)] + a[3:], 'back': a}; continue
        if s == '=': o = cv2.imread(f'/tmp/sv/new-{code}-front.webp', -1)[:, ::-1]; cv2.imwrite(f'/tmp/sv/{nm}.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 90]); a = v['front']; v[view] = [round(1 - a[2], 3), a[1], round(1 - a[0], 3), a[3]] + a[4:]; continue
        if s[0] == '/':
            from backs2 import prob
            im = cv2.imread(s); p = prob(im); m = (p > .5).astype(np.uint8); c, l, st, _ = cv2.connectedComponentsWithStats(m); m = (l == 1 + st[1:, 4].argmax()).astype(np.uint8)
            if code == 'abaya-shayla': m[:330][cv2.GaussianBlur(im, (0, 0), 1.5)[:330].max(2) < 105] = 0   # the empty face opening
            if 'abaya' in code and code != 'abaya-shayla':   # deep folds inside the cloth are cloth
                c, l, st, _ = cv2.connectedComponentsWithStats(1 - m); m[np.isin(l, [i for i in range(1, c) if st[i, 0] > 0 and st[i, 1] > 0])] = 1
            m = smooth(m, 1.2)
            lab = cv2.cvtColor(im, cv2.COLOR_BGR2LAB).astype(np.float32); t = np.median(lab[m > .97], 0); lab[..., 1:] = 128 + (lab[..., 1:] - t[1:]) * .6; im = cv2.cvtColor(lab.clip(0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR)   # cream cloth to white
            v[view] = save(im, m, nm)
            if v[view][4] == 0: print('NOT WHITE', code)
        elif s[0] == '*': v[view] = save(*thing(s[1:]), nm)
        else: v[view] = save(*person(s), nm)
    return v
if __name__ == '__main__' and sys.argv[1] == 'cut':
    V = json.load(open('/tmp/st/newprods.json')) if os.path.exists('/tmp/st/newprods.json') else {}
    for c in sys.argv[2:] or N: V[c] = do(c); print(c, V[c], flush=True)
    json.dump(V, open('/tmp/st/newprods.json', 'w'))

def thumb(f):
    """catalogue thumbnail: the product on the light tile of the others"""
    i = cv2.imread(f, -1); a = i[..., 3:] / 255.; o = (i[..., :3] * a + np.array([242, 242, 242]) * (1 - a)).astype(np.uint8); return 'data:image/webp;base64,' + base64.b64encode(cv2.imencode('.webp', cv2.resize(o, (360, 360), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 80])[1].tobytes()).decode()
def rw(f, g):
    s = open(R + f).read(); i = s.index('=', s.index('window.')) + 1; i += len(s[i:]) - len(s[i:].lstrip()); D, n = json.JSONDecoder().raw_decode(s[i:]); g(D); open(R + f, 'w').write(s[:i] + json.dumps(D, separators=(',', ':'), ensure_ascii=False) + s[i + n:]); return D
if __name__ == '__main__' and sys.argv[1] == 'add':   # can run again: earlier entries are replaced
    V = json.load(open('/tmp/st/newprods.json')); TH = {}
    def studio(D):
        for c in D['cats']:
            for q in c['subs']: q['items'] = [i for i in q['items'] if not i['id'].startswith('new-')]
        for code, (n, ar, pl, f, b, g) in N.items():
            q = next(q for c in D['cats'] for q in c['subs'] if q['n'] == pl[1]); t = {'id': 'new-' + code, 'n': n, 'g': g, 't': pl[3], 'v': V[code], 'k': pl[2] + '|' + n}
            if code in ('straight-open-abaya', 'cape-abaya', 'embroidered-abaya'): t['ar'] = {'ff': None, 'cc': None}   # nothing to print on in the open or embroidered middle
            if code == 'closed-butterfly': t['ar'] = {'ls': None, 'rs': None}   # the wings have no sleeve to print on
            if code == 'abaya-shayla': t['ar'] = {'bn': None}   # covered by the scarf
            if code == 'womens-leggings': t['ar'] = {'ll': [.6, .27, .84, .5], 'rl': [.16, .27, .4, .5], 'bp': None}   # no pocket
            assert not any(i['n'] == n for i in q['items']), n; q['items'].insert(1 + sum(i['id'].startswith('new-') for i in q['items']) * 2, t)   # spread among the first products of the shelf
        json.dump(D, open('/tmp/svd.json', 'w'))
    S = rw('sv2-data.js', studio)
    def cat(D):
        for c in D['cats']:
            for q in c['subs']:
                for k in [k for k, v in q['ph'].items() if v[0].startswith('new-')]: del q['ph'][k]
        for code, (n, ar, pl, f, b, g) in N.items():
            c, q = next((c, q) for c in D['cats'] for q in c['subs'] if q['n'] == pl[1]); assert q['ph'].get(n, ['modest-fashion-g11'])[0] == 'modest-fashion-g11', n   # that one was catalogue only
            q['ph'][n] = ['new-' + code, g, 1, int(bool(b)), pl[2]]; TH.setdefault(D['ci'][c['n']], {})[pl[2] + '|' + n] = thumb(f'/tmp/sv/new-{code}-front.webp')
    rw('cat3-data.js', cat)
    for f, d in TH.items():
        s = open(R + f).read()
        for k in d: s = re.sub(',' + re.escape(json.dumps(k, ensure_ascii=False)) + ':"data:[^"]*"', '', s)
        i = s.index('"});window.dispatchEvent') + 1; open(R + f, 'w').write(s[:i] + ''.join(',' + json.dumps(k, ensure_ascii=False) + ':' + json.dumps(v) for k, v in d.items()) + s[i:]); print(f, len(d))
    A = json.load(open(R + 'tools/studio2/ar.json')); old = open(R + 'ar.js').read(); s = old
    new = ''.join(f'{json.dumps(n)}: {json.dumps(ar, ensure_ascii=False)},\n' for n, ar, *_ in N.values() if f'{json.dumps(n)}:' not in s); s = s.replace('"Classic closed abaya":', new + '"Classic closed abaya":', 1); open(R + 'ar.js', 'w').write(s)
