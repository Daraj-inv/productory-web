"""24 Dec 2026: sport, yoga and gym clothes and the 8 designer burkinis, from photo sets that were never in the studio.
python3 sport.py cut [code ...]    python3 sport.py add [sheet]      then: geo.py for the new ids, seam.py, hem.py, legs.py, build.py
Zips: A stitch_sportswear_product_photography_guidelines (white blanks), H stitch_sportswear_ghost_mannequin_photography (coloured), B stitch_luxury_burkini_design_studio"""
import sys, os, re, glob, json, base64, cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
R = '/home/user/productory-web/'; A, H, B = ['/tmp/%s/%%s/screen.jpeg' % d for d in ('sp/b/' + os.listdir('/tmp/sp/b')[0], 'sp/a/' + os.listdir('/tmp/sp/a')[0], 'bk/z25/stitch_luxury_burkini_design_studio')]
YO, SW = ('Yoga, gym & fitness', 'Sportswear & activewear'), ('Swimwear & burkinis', 'Swimwear & burkinis')
# code: name, Arabic, shelf, type, gender, photos by view, recolour (1 = made white, 0 = keeps its own colours)
N = {
 'yoga-leggings': ('High waist yoga leggings', 'ليغنز يوغا بخصر عالٍ', YO, 'bottom', 'Women', {'front': A % 'w3_high_waist_yoga_leggings_a'}, 1),
 'flared-yoga-pants': ('Flared yoga pants', 'بنطلون يوغا واسع من الأسفل', YO, 'bottom', 'Women', {'front': A % 'w4_flared_yoga_pants_a'}, 1),
 'wide-yoga-pants': ('Wide leg yoga pants', 'بنطلون يوغا بساق واسعة', YO, 'bottom', 'Women', {'front': A % 'w5_wide_leg_yoga_pants_a'}, 1),
 'capri-leggings': ('Capri yoga leggings', 'ليغنز يوغا كابري', YO, 'bottom', 'Women', {'front': A % 'w6_capri_yoga_leggings_a'}, 1),
 'yoga-joggers': ('Yoga joggers', 'بنطلون يوغا جوغر', YO, 'bottom', 'Women', {'front': A % 'w7_yoga_joggers_a'}, 1),
 'v-waist-leggings': ('V waist gym leggings', 'ليغنز جيم بخصر على شكل V', YO, 'bottom', 'Women', {'front': H % 'h9_13_high_waist_leggings'}, 1),
 'biker-shorts': ('Biker shorts', 'شورت بايكر', YO, 'bottom', 'Women', {'front': H % 'h9_15_biker_shorts'}, 1),
 'cropped-gym-top': ('Cropped gym top', 'توب جيم قصير', YO, 'top', 'Women', {'front': A % 'w9_cropped_training_top_a'}, 1),
 'modest-gym-top': ('Modest gym top with thumb holes', 'توب جيم محتشم بفتحة للإبهام', YO, 'top', 'Women', {'front': A % 'w10_modest_sports_top_a'}, 1),
 'split-hem-gym-top': ('Long modest gym top with side slits', 'توب جيم طويل محتشم بفتحات جانبية', YO, 'top', 'Women', {'front': H % 'h9_20_modest_training_top'}, 1),
 'fitted-gym-jacket': ('Fitted zip gym jacket', 'جاكيت جيم ضيق بسحاب', YO, 'top', 'Women', {'front': H % 'h9_17_fitted_zip_jacket'}, 1),
 'gym-tshirt': ('Gym T-shirt', 'تيشيرت جيم', YO, 'top', 'Men', {'front': A % 'm1_dri_fit_training_t_shirt_a'}, 1),
 'gym-tank': ('Sleeveless gym tank', 'فانلة جيم بدون أكمام', YO, 'top', 'Men', {'front': A % 'm2_sleeveless_training_tank_a'}, 1),
 'compression-tights': ('Compression tights', 'بنطلون ضاغط', YO, 'bottom', 'Men', {'front': H % 'h9_07_compression_tights'}, 1),
 'quarter-zip-run': ('Quarter zip running top', 'توب جري بربع سحاب', YO, 'top', 'Men', {'front': H % 'h9_10_quarter_zip_running_top'}, 1),
 'running-jacket': ('Light running jacket', 'جاكيت جري خفيف', YO, 'top', 'Unisex', {'front': H % 'h9_26_lightweight_running_jacket'}, 1),
 'gym-hoodie': ('Performance gym hoodie', 'هودي جيم رياضي', YO, 'top', 'Unisex', {'front': H % 'h9_27_performance_fleece_hoodie'}, 1),
 'rash-guard': ('Long sleeve rash guard', 'راش جارد بأكمام طويلة', SW, 'top', 'Unisex', {'front': A % 'u1_long_sleeve_rash_guard_a'}, 1),
 'swimsuit': ("Women's one piece swimsuit", 'مايوه نسائي قطعة واحدة', SW, 'top', 'Women', {'front': A % 'w1_women_s_one_piece_swimsuit_a'}, 1),
 'swim-dress': ("Women's swim dress", 'فستان سباحة نسائي', SW, 'top', 'Women', {'front': A % 'w2_women_s_modest_one_piece_a'}, 1),
 'kids-football-kit': ('Kids football kit', 'طقم كرة قدم للأطفال', ('Sportswear', 'Sportswear & activewear'), 'top', 'Kids', {'front': A % 'k1_kids_football_kit_a', 'top': A % 'k1_kids_football_kit_top_c', 'bottom': A % 'k1_kids_football_kit_bottom_d'}, 1),
 'burkini-wrap': ('Wrap burkini with piping', 'بوركيني ملفوف بحواف بارزة', SW, 'top', 'Women', {'front': B % 'b01_hero_photograph', 'back': B % 'b01_mockup_back'}, 1),
 'burkini-pleated': ('Long pleated burkini with belt', 'بوركيني طويل بكسرات وحزام', SW, 'top', 'Women', {'front': B % 'b04_mockup_front', 'back': B % 'b04_catalogue_back'}, 1),
 'burkini-corset': ('Belted burkini with wrap skirt', 'بوركيني بحزام وتنورة ملفوفة', SW, 'top', 'Women', {'front': B % 'b06_mockup_front', 'back': B % 'b06_mockup_back'}, 1),
 'burkini-marble': ('Marble print burkini', 'بوركيني بنقشة رخام', SW, 'top', 'Women', {'front': B % 'b02_mockup_front', 'back': B % 'b02_catalogue_back'}, 0),
 'burkini-blocks': ('Colour block burkini', 'بوركيني بقطع ألوان', SW, 'top', 'Women', {'front': B % 'b03_mockup_front', 'back': B % 'b03_mockup_back'}, 0),
 'burkini-botanical': ('Botanical print burkini', 'بوركيني بنقشة أوراق', SW, 'top', 'Women', {'front': B % 'b05_mockup_front', 'back': B % 'b05_catalogue_back'}, 0),
 'burkini-gradient': ('Gradient burkini', 'بوركيني بألوان متدرجة', SW, 'top', 'Women', {'front': B % 'b07_mockup_front', 'back': B % 'b07_catalogue_back'}, 0),
 'burkini-mosaic': ('Mosaic border burkini', 'بوركيني بحواف موزاييك', SW, 'top', 'Women', {'front': B % 'b08_mockup_front', 'back': B % 'b08_catalogue_back'}, 0)}
ORDER = ['burkini-wrap', 'burkini-marble', 'burkini-blocks', 'burkini-pleated', 'burkini-botanical', 'burkini-corset', 'burkini-gradient', 'burkini-mosaic']   # first on their shelf
# existing products that belong on the new shelf too
MOVE = ['sportswear-prod-w2', 'new-womens-leggings', 'sportswear-prod-w8', 'sportswear-prod-w1', 'sportswear-prod-w11', 'sportswear-prod-m3', 'sportswear-prod-m6', 'new-long-sport-top']
# hem of the tunic over the leggings, and the edge of the draped hood, drawn on the photos (x, y in thousandths)
HEM = {'wrap-front': [(380, 608), (415, 607), (450, 599), (485, 588), (510, 571), (535, 583), (560, 593), (586, 601), (587, 660)], 'wrap-back': [(385, 632), (430, 637), (500, 642), (570, 637), (615, 632)],
 'corset-front': [(380, 618), (430, 615), (470, 607), (515, 590), (545, 602), (580, 612), (620, 618)], 'corset-back': [(380, 651), (430, 641), (470, 631), (510, 619), (540, 630), (580, 642), (625, 651)],
 'pleated-front': [(360, 879), (430, 880), (500, 884), (570, 884), (640, 878)], 'pleated-back': [(380, 874), (430, 876), (500, 881), (560, 878), (620, 873)]}
HOOD = {'corset-front': [(420, 203), (435, 225), (465, 245), (500, 254), (540, 245), (570, 225), (585, 203)], 'pleated-front': [(418, 206), (440, 235), (470, 250), (500, 256), (535, 250), (565, 232), (586, 206)]}
MARK = {'gym-hoodie': (595, 350, 30), 'fitted-gym-jacket': (548, 312, 24)}
def towhite(im, m):
    """a plain coloured garment as a white one: its folds stay, its colour goes"""
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32); med = float(np.median(g[m > .97])); r = (g + 6) / (med + 6); r = np.where(r < 1, r ** (.55 if med < 90 else .8), 1 + (r - 1) * (.10 if med < 90 else .3))
    o = np.clip(r * 226, 0, 252); return np.repeat(o[..., None], 3, 2).astype(np.uint8)
def clean(f, n):
    """white cloth on a pale backdrop leaves a ragged outline: smooth it, and give the rim the colour of the cloth next to it"""
    o = cv2.imread(f, -1); E = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (r, r)); q = ((o[..., 3] > 128) * 255).astype(np.uint8)
    q = cv2.morphologyEx(cv2.morphologyEx(q, cv2.MORPH_CLOSE, E(9)), cv2.MORPH_OPEN, E(11)); q = cv2.erode(cv2.medianBlur(q, n), E(3))
    cn, lb, st, _ = cv2.connectedComponentsWithStats(q); q[np.isin(lb, [i for i in range(1, cn) if st[i, 4] < 4000])] = 0
    core = cv2.erode(((o[..., 3] > 240) * 255).astype(np.uint8) & q, E(7)); core[cv2.erode(q, E(17)) > 0] = 255; _, lab = cv2.distanceTransformWithLabels(255 - core, cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL)
    y, x = np.where(core > 0); at = np.zeros(lab.max() + 1, int); at[lab[y, x]] = np.arange(len(y)); g = core == 0; k = at[lab[g]]; c = o[..., :3].copy(); c[g] = c[y[k], x[k]]; rim = cv2.GaussianBlur(c, (0, 0), 2); c[g] = rim[g]
    o[..., :3] = c; o[..., 3] = cv2.GaussianBlur(q, (0, 0), .9); cv2.imwrite(f, o, [cv2.IMWRITE_WEBP_QUALITY, 90])
def do(code):
    from backs2 import cut, white
    from newprods import save
    n, ar, sh, t, g, ph, rec = N[code]; v = {}
    for view, f in ph.items():
        im = cv2.imread(f); m = cut(im); h, w_ = m.shape
        if code == 'modest-gym-top':   # backdrop still showing between arm and body
            q = cv2.GaussianBlur(im, (0, 0), 2).astype(int); y, x = np.mgrid[:h, :w_]; m[(q[..., 2] - q[..., 0] > 6) & (abs(x / w_ - .5) > .1) & (y > h * .3)] = 0
        if rec:
            w, ok = white(im, m)
            if not ok: m = cv2.erode(m, np.ones((5, 5)))   # the light rim of the coloured cloth
            im = w if ok else towhite(im, m)
        v[view] = save(im, m, f'gym-{code}-{view}', rec)
        if code in MARK:   # a small tone-on-tone mark on the chest
            f = f'/tmp/sv/gym-{code}-{view}.webp'; o = cv2.imread(f, -1); x, y, r = MARK[code]; q = np.zeros((1000, 1000), np.uint8); cv2.circle(q, (x, y), r, 255, -1); o[..., :3] = cv2.inpaint(o[..., :3].copy(), q, 6, cv2.INPAINT_TELEA); cv2.imwrite(f, o, [cv2.IMWRITE_WEBP_QUALITY, 90])
        if rec and 'burkini' not in code: clean(f'/tmp/sv/gym-{code}-{view}.webp', 41 if f'{code}-{view}' == 'kids-football-kit-bottom' else 15)
    return v
if __name__ == '__main__' and sys.argv[1] == 'cut':
    F = '/tmp/st/sport.json'; V = json.load(open(F)) if os.path.exists(F) else {}
    for c in sys.argv[2:] or N: V[c] = do(c); print(c, V[c], flush=True)
    json.dump(V, open(F, 'w'))
if __name__ == '__main__' and sys.argv[1] == 'add':   # can run again: earlier entries are replaced
    from newprods import rw, thumb
    V = json.load(open('/tmp/st/sport.json'))
    def studio(D):
        c = next(c for c in D['cats'] if c['n'] == 'Sport & fitness'); S = {q['n']: q for q in c['subs']}
        if YO[0] not in S: S[YO[0]] = {'n': YO[0], 'b': 5, 'items': []}; c['subs'].insert(0, S[YO[0]])
        for q in c['subs']: q['items'] = [i for i in q['items'] if not i['id'].startswith('gym-')]
        mv = {i['id']: i for q in c['subs'] for i in q['items'] if i['id'] in MOVE}
        for q in c['subs']: q['items'] = [i for i in q['items'] if i['id'] not in MOVE]
        for code in ORDER + [k for k in N if k not in ORDER]:
            n, ar, sh, t, g, ph, rec = N[code]; i = {'id': 'gym-' + code, 'n': n, 'g': g, 't': t, 'v': V[code], 'k': sh[1] + '|' + n}; q = S[sh[0]]['items']
            assert not any(o['n'] == n for s in c['subs'] for o in s['items']), n
            q.insert(sum(o['id'][4:] in ORDER for o in q), i) if code in ORDER else q.append(i)
        Y = S[YO[0]]['items']; Y[2:2] = [mv[MOVE[0]], mv[MOVE[1]]]; Y += [mv[k] for k in MOVE[2:]]
        json.dump(D, open('/tmp/svd.json', 'w'))
    D = rw('sv2-data.js', studio); f = D['ci']['Sport & fitness']; s = open(R + f).read(); d = {sh[1] + '|' + n: thumb(f'/tmp/sv/gym-{code}-front.webp') for code, (n, ar, sh, *_) in N.items()}
    for k in d: s = re.sub(',' + re.escape(json.dumps(k, ensure_ascii=False)) + ':"data:[^"]*"', '', s)
    i = s.index('"});window.dispatchEvent') + 1; open(R + f, 'w').write(s[:i] + ''.join(',' + json.dumps(k, ensure_ascii=False) + ':' + json.dumps(v) for k, v in d.items()) + s[i:])
    s = open(R + 'ar.js').read(); T = {n: ar for n, ar, *_ in N.values()}; T[YO[0]] = 'اليوغا والجيم واللياقة'
    new = ''.join(f'{json.dumps(n)}: {json.dumps(ar, ensure_ascii=False)},\n' for n, ar in T.items() if f'{json.dumps(n)}:' not in s); open(R + 'ar.js', 'w').write(s.replace('"Classic closed abaya":', new + '"Classic closed abaya":', 1)); print(len(d), 'products')

if __name__ == '__main__' and sys.argv[1] == 'geo':   # their own photo file, so the others stay as they are
    from geom import body_cm, shape; from legs import load, dump, hood
    V = json.load(open('/tmp/st/sport.json')); a, G, z = load('sv2-geo.js'); G['v'] = {k: v for k, v in G['v'].items() if not k.startswith('gym-')}; off = 0
    with open(R + 'photos/p-18.txt', 'w') as o:
        for code, (n, ar, sh, t, g, ph, rec) in N.items():
            for v in ph:
                f = f'/tmp/sv/gym-{code}-{v}.webp'; e = {'p': 18}
                if t == 'top' and v in ('front', 'back', 'top') and not ('top' in ph and v == 'front'):
                    s = shape(cv2.imread(f, -1)[..., 3], n, 'Swimwear & burkinis' if sh is SW else 'Sportswear', g, v == 'back', (.42, .58, .3) if code.startswith('burkini') else None)
                    if s and code.startswith('burkini'):   # a whole figure with leggings: the real scale comes from its height, not from the chest
                        r = .9 / 158 / s['k']; s.update(k=.0057, b=38, d=6); s.update({q: round(s[q] / r, 1) for q in ('lw', 'll', 'rw', 'rl') if q in s}); c = f'{code[8:]}-{v}'
                        if c in HEM:
                            flat = lambda P: [round(q / 1000, 3) for p in P for q in p]
                            s['Q'] = {'h': [flat([(HOOD[c][0][0], 0)] + HOOD[c] + [(HOOD[c][-1][0], 0)])] if c in HOOD else hood(cv2.imread(f, -1)[..., 3] > 128, s), 'p': [flat(HEM[c] + [(HEM[c][-1][0], 1000), (HEM[c][0][0], 1000)])]}; s['lp'] = 1
                    if s: e['ge'] = {k: ([round(q, 3) for q in x] if k in 'LR' else x) for k, x in s.items()}
                line = f"gym-{code}-{v}\tdata:image/webp;base64,{base64.b64encode(open(f, 'rb').read()).decode()}\n"; o.write(line); e['o'] = off; e['n'] = len(line) - 1; off += len(line); G['v'][f'gym-{code}-{v}'] = e
    dump('sv2-geo.js', a, G, z); print(off // 1024, 'KB')
