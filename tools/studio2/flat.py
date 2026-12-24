"""24 Dec 2026 (Mohamed): nothing is folded in the Studio. Sheets, blankets, towels, scarves, mats and wallpaper are designed on a flat photo,
and every piece of a set has its own flat photo and its own design. The folded photo stays as the product picture (thumbnail).
Photos: his bedding set (stitch_bedding_product_catalogue_photography.zip, unpacked to /tmp/bz/bedding_product_catalogue) and cut-outs in /tmp/sv.
python3 flat.py cut (cut-outs)    python3 flat.py add (sv2-data.js, sv2-geo.js, photos/p-9.txt)    then build.py. Can run again."""
import sys, os, glob, json, base64, cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from legs import R, load, dump
B, H, J, K, F, PR, D, PK, PC = 'bedding-product-', 'luxury-home-tex-h7-', 'hijab-e-commerc-', 'productory-blan-', 'fitness-accesso-fa-', 'blank-product-c-pr-', 'productory-drin-drink-', 'blank-packaging-pk-', 'packaging-comme-pk-'
SP, MM, W = 'sportswear-prod-', 'moroccan-modest-', 'productory-wall-'
# pictures: 'z:<name>[:piece]' = photo <name>_b of the bedding set; 's:<product>[:piece]' = the cut-out of a product; piece = 1.. from left to right, or a crop x0,y0,x1,y1 of the outline
# then options: r = turn a quarter, a<ratio> = height / width of the real thing, q = straighten
DV, FS, FT, P1, P2 = 'z:03_duvet_cover', 'z:01_flat_sheet', 'z:17_bedspread', 'z:12_pillowcase_pair:1', 'z:12_pillowcase_pair:2'
BT, KT, CU, NA = 's:new-plain-bath-towel', 's:new-plain-kitchen-towel', 's:bedding-product-13', 'z:37_muslin_swaddle_blanket'
CF = 's:bedding-product-15 q'
SC, SQ = 's:hijab-e-commerc-24 a2.5', 's:hijab-e-commerc-24'
one = lambda src, w, l='Flat', kind='cloth': [(l, src, w, kind)]
wrap = lambda src, w: [('Scarf, open flat', src, w, 'cloth'), ('Worn', None, 0, 'look')]
T = {
 B+'01': one(FS, 240), B+'02': one(FT, 180), B+'03': one(DV, 200),
 B+'04': [('Duvet cover', DV, 200, 'cloth'), ('Flat sheet', FS, 240, 'cloth'), ('Fitted sheet', FT, 180, 'cloth'), ('Pillowcase 1', P1, 50, 'cloth'), ('Pillowcase 2', P2, 50, 'cloth')],
 B+'12': [('Pillowcase 1', P1, 50, 'cloth'), ('Pillowcase 2', P2, 50, 'cloth')],
 H+'23': [('Flat sheet', FS, 240, 'cloth'), ('Fitted sheet', FT, 180, 'cloth'), ('Pillowcase 1', P1, 50, 'cloth'), ('Pillowcase 2', P2, 50, 'cloth')],
 H+'26': [('Pillowcase 1', P1, 50, 'cloth'), ('Pillowcase 2', P2, 50, 'cloth')],
 B+'15': one(CF, 200), H+'28': one(CF, 200), B+'21': one(CF, 180), B+'20': one(FT, 180), B+'22': one('z:22_pleated_bed_skirt', 180), B+'35': one(FT, 70),
 B+'14': one('z:14_quilted_pillow_protector', 75), B+'16': one('z:16_quilt_coverlet', 220), B+'17': one(FT, 240), B+'18': one('z:18_throw_blanket', 130), B+'19': one('z:19_fleece_blanket', 130),
 B+'23': one('z:23_sherpa_blanket', 150), B+'24': one('z:24_mink_raschel_blanket', 160), B+'25': one('z:25_wool_blanket', 150), B+'26': one('z:26_cotton_waffle_blanket', 150), B+'27': one('z:27_chunky_knit_blanket', 130),
 B+'28': one('z:28_muslin_blanket', 130), B+'29': one('z:29_weighted_blanket', 150), B+'30': one('z:30_electric_heated_blanket', 130), B+'32': one('z:32_picnic_outdoor_blanket', 170),
 B+'33': [('Blanket', 'z:33_travel_blanket:1', 100, 'cloth'), ('Pouch', 'z:33_travel_blanket:2', 25, 'cloth')], B+'34': one('z:34_summer_light_blanket', 150),
 B+'36': one('z:36_baby_knit_blanket', 80), B+'37': one(NA, 120), B+'38': one('z:38_flannel_receiving_blanket', 76), B+'39': one('z:39_hooded_baby_towel_blanket', 75), MM+'b7': one(NA, 120),
 H+'17': one(BT, 70, 'Flat', 'towel'), H+'18': one(BT, 70, 'Flat', 'towel'), H+'19': [('Hand towel', BT, 50, 'towel'), ('Face towel', BT + ':0,.42,1,1', 30, 'towel')],
 H+'39': [('Towel 1', KT, 50, 'towel'), ('Towel 2', KT, 50, 'towel'), ('Towel 3', KT, 50, 'towel')], H+'40': [('Cushion 1', CU, 45, 'cloth'), ('Cushion 2', CU, 45, 'cloth'), ('Cushion 3', CU, 45, 'cloth')],
 H+'36': [(f'Napkin {i}', NA, 45, 'cloth') for i in (1, 2, 3, 4)], H+'31': one('z:27_chunky_knit_blanket', 130), H+'34': one('z:23_sherpa_blanket', 150),
 J+'25': one('t:rib a5', 30), W+'14': one('s:productory-wall-01 a2.7', 100, 'Flat', 'face'), F+'01': one('s:productory-drin-drink-16 r a2.95', 61), F+'02': one('s:productory-drin-drink-16 r a2.95', 60),
 K+'37': one('s:productory-drin-drink-16', 24, 'Flat', 'face'), 'packaging-produ-pk-18': one(NA, 25, 'Flat', 'face'),
 **{J+n: wrap(SC, 70) for n in ('01', '03', '04', '06', '08', '09', '10')}, J+'02': wrap(SQ, 110), J+'07': wrap('z:28_muslin_blanket a2.5', 70), J+'26': wrap('z:18_throw_blanket a2.8', 70),
 SP+'pajamas-u2': [('For him', 's::1', 62, 'wear'), ('For her', 's::2', 56, 'wear')], MM+'b6': [('Bodysuit', 's:moroccan-modest-b1', 34, 'body'), ('Trousers', 's:moroccan-modest-b10', 24, 'legs'), ('Bib', 's:moroccan-modest-b9', 22, 'bib')],
 MM+'b8': [('Hat', 's::1', 20, 'face'), ('Left mitten', 's::3', 8, 'face'), ('Right mitten', 's::2', 8, 'face')], SP+'k1': [('Swimsuit', 's::1', 30, 'body'), ('Shorts', 's::2', 32, 'legs')],
 SP+'t8': [('Headband', 's::1', 24, 'face'), ('Wristband 1', 's::2', 8, 'face'), ('Wristband 2', 's::3', 8, 'face')], 'uniform-catalog-r9': [('Bow tie', 's::1', 12, 'small'), ('Long tie', 's::2', 10, 'small')],
 'hotel-amenities-21': [('Small box', 's::1', 8, 'face'), ('Medium box', 's::2', 12, 'face'), ('Large box', 's::3', 16, 'face')], 'hotel-amenities-19': [('Notepad', 's::1', 10.5, 'face'), ('Pen', 's::2', 1.4, 'face')],
 PR+'08': [(f'Coaster {i}', f's::{i}', 10, 'face') for i in (1, 2, 3, 4)], D+'17': [(f'Coaster {i}', f's::{i}', 10, 'face') for i in (1, 2, 3, 4)], PR+'19': [('Desk calendar', 's::1', 15, 'face'), ('Wall calendar', 's::2', 21, 'face')],
 K+'28': [('Metal keychain', 's::1', 4, 'low'), ('Leather keychain', 's::2', 3, 'low'), ('Acrylic keychain', 's::3', 3.5, 'low')], K+'36': [('Round magnet', 's::1', 6, 'face'), ('Rectangle magnet', 's::2', 7, 'face')],
 D+'20': [('Puzzle', 's::1', 21, 'face'), ('Puzzle box', 's::2', 16, 'face')], PK+'25': [('Small label', 's::1', 2.5, 'face'), ('Medium label', 's::2', 3, 'face'), ('Large label', 's::3', 4, 'face')],
 PK+'24': [(f'Hang tag {i + 1}', f's::{k}', 5, 'tag') for i, k in enumerate((1, 2, 3, 5, 6))], PC+'40': [('Card front', 's::1', 10.5, 'face'), ('Card, open', 's::2', 15, 'face')],
 W+'08': [('Left canvas', 's::0,0,.318,1', 40, 'face'), ('Middle canvas', 's::.341,0,.659,1', 40, 'face'), ('Right canvas', 's::.682,0,1,1', 40, 'face')]}
# start colour of products that are named after a colour
DC = {H+'18': 'Sage', H+'19': 'Blush', H+'31': 'Sand', H+'34': 'Off white', B+'27': 'Off white', B+'23': 'Off white'}
GREY = {B+'30'}; NAME = {H+'26': 'Sateen pillowcase pair'}
HOLE = [J+'07', J+'12', J+'16']   # the dark inside of the hood becomes see-through
OUT = '/tmp/st/flat'; PACKNO = 9
def comps(o):
    if len(n_ := comps_(o)) > 1: return n_
    a = (o[..., 3] > 90).sum(0); x = np.where(a)[0]; w = x[-1] - x[0]; m = x[0] + int(w * .45); c = m + a[m:x[0] + int(w * .55) + 1].argmin(); o = o.copy(); o[:, c - 3:c + 4, 3] = 0; return comps_(o)   # two that touch: cut at the gap
def comps_(o):
    c, l, st, _ = cv2.connectedComponentsWithStats((o[..., 3] > 90).astype(np.uint8)); k = [i for i in range(1, c) if st[i, 4] > l.size * .003]
    rows = max(st[i, 3] for i in k) * .6; return [(cv2.dilate((l == i).astype(np.uint8), np.ones((5, 5))), st[i]) for i in sorted(k, key=lambda i: (round(st[i, 1] / rows) if len(k) > 2 else 0, st[i, 0]))]
def straight(o):   # the four corners of a cloth photographed a little from the side
    m = (o[..., 3] > 128).astype(np.uint8); c = max(cv2.findContours(m, 0, 2)[0], key=cv2.contourArea)[:, 0].astype(np.float32); s, d = c.sum(1), c[:, 0] - c[:, 1]
    q = np.float32([c[s.argmin()], c[d.argmax()], c[s.argmax()], c[d.argmin()]]); w = np.linalg.norm(q[1] - q[0]) / 2 + np.linalg.norm(q[2] - q[3]) / 2; h = np.linalg.norm(q[3] - q[0]) / 2 + np.linalg.norm(q[2] - q[1]) / 2; e = 40
    return cv2.warpPerspective(o, cv2.getPerspectiveTransform(q, np.float32([[e, e], [e + w, e], [e + w, e + h], [e, e + h]])), (int(w + 2 * e), int(h + 2 * e)), flags=cv2.INTER_CUBIC)
def source(spec, pid):
    s, *opt = spec.split(' '); kind, name, *part = s.split(':'); name = name or pid
    if kind == 'z':
        from backs2 import prob, white
        im = cv2.imread(glob.glob(f'/tmp/bz/bedding_product_catalogue/**/{name}_b/*', recursive=True)[0]); m = cv2.erode((prob(im) > .5).astype(np.uint8), np.ones((3, 3))); c, l, st, _ = cv2.connectedComponentsWithStats(m)
        m = np.isin(l, [i for i in range(1, c) if st[i, 4] > m.size * .02]).astype(np.float32); m = np.clip((cv2.GaussianBlur(m, (0, 0), 1.6) - .5) * 2.2 + .35, 0, 1)
        if pid not in GREY: im, _ = white(im, m)
        o = np.dstack([im, (m * 255).astype(np.uint8)])
    elif kind == 't':   # a close-up of ribbed knit, mirrored into one long scarf
        im = cv2.imread(glob.glob('/tmp/bz/textile_catalogue_photogr/**/*12_e_rib_knit*/*', recursive=True)[0]); im = cv2.resize(im[:, 100:796], None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA); t = np.vstack([im, im[::-1], im]).astype(np.float32); t = np.clip((t - t.mean((0, 1))) * 1.1 + 238, 0, 255).astype(np.uint8); o = cv2.copyMakeBorder(np.dstack([t, np.full(t.shape[:2], 255, np.uint8)]), 20, 20, 20, 20, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0))
    else: o = cv2.imread(f'/tmp/sv/{name}-front.webp', -1)
    if part:
        if ',' in part[0]:
            y, x = np.where(o[..., 3] > 128); x0, y0, w, h = x.min(), y.min(), np.ptp(x), np.ptp(y); a, b, c, d = map(float, part[0].split(',')); o = o[int(y0 + b * h):int(y0 + d * h), int(x0 + a * w):int(x0 + c * w)]; o = cv2.copyMakeBorder(o, 9, 9, 9, 9, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0))
        else:
            k, st = comps(o)[int(part[0]) - 1]; o = o.copy(); o[..., 3] *= k; x, y, w, h = st[:4]; o = o[max(0, y - 4):y + h + 4, max(0, x - 4):x + w + 4]
    if 'q' in opt: o = straight(o)
    if 'r' in opt: o = cv2.rotate(o, cv2.ROTATE_90_CLOCKWISE)
    y, x = np.where(o[..., 3] > 128); x0, y0, w, h = x.min(), y.min(), np.ptp(x) + 1, np.ptp(y) + 1; ra = next((float(q[1:]) for q in opt if q[0] == 'a'), h / w); H_ = w * ra; k = 900 / max(w, H_)
    M = np.float32([[k, 0, 500 - k * (x0 + w / 2)], [0, k * H_ / h, 500 - k * H_ / h * (y0 + h / 2)]]); a = o[..., 3:]
    rim = cv2.inpaint(o[..., :3], ((o[..., 3] > 2) & (o[..., 3] < 235)).astype(np.uint8), 3, cv2.INPAINT_TELEA) if kind == 'z' else o[..., :3]
    return cv2.warpAffine(np.dstack([rim, a]), M, (1000, 1000), flags=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC)
def key(spec, pid): return spec if not spec.startswith('s::') else 's:' + pid + spec[2:]
def view(i): return 'front' if i == 0 else f'q{i + 1}'
if __name__ == '__main__' and sys.argv[1] == 'cut':
    os.makedirs(OUT, exist_ok=True); done = {}
    for pid, L in T.items():
        for i, (l, src, w, kind) in enumerate(L):
            if not src: continue
            k = key(src, pid) + ('|grey' if pid in GREY else '')
            if k not in done: done[k] = f'{pid}-{view(i)}'; cv2.imwrite(f'{OUT}/{done[k]}.webp', source(src, pid), [cv2.IMWRITE_WEBP_QUALITY, 90])
    for pid in HOLE:
        o = cv2.imread(f'/tmp/sv/{pid}-front.webp', -1); d = ((o[..., :3].max(2) < 125) & (o[..., 3] > 90)).astype(np.uint8); c, l, st, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(d, cv2.MORPH_OPEN, np.ones((5, 5)))); m = (l == 1 + st[1:, 4].argmax()).astype(np.uint8)
        m = cv2.GaussianBlur(cv2.dilate(cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((15, 15))), np.ones((7, 7))) * 255, (0, 0), 1); o[..., 3] = np.minimum(o[..., 3], 255 - m); done['open:' + pid] = pid + '-open'; cv2.imwrite(f'{OUT}/{pid}-open.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 90])
    json.dump(done, open(OUT + '.json', 'w')); print(len(done), 'pictures')
if __name__ == '__main__' and sys.argv[1] == 'add':
    done = json.load(open(OUT + '.json')); a, G, z = load('sv2-geo.js'); pf = R + f'photos/p-{PACKNO}.txt'; pack = open(pf).read(); cutat = pack.find('#flat#'); pack = pack if cutat < 0 else pack[:cutat]; off = len(pack.encode()) ; out = [pack, '#flat#\t\n']; off += 8; at = {}
    for k, n in done.items():
        line = f"fl-{n}\tdata:image/webp;base64,{base64.b64encode(open(f'{OUT}/{n}.webp', 'rb').read()).decode()}\n"; at[n] = (off, len(line) - 1); out.append(line); off += len(line)
    open(pf, 'w').write(''.join(out)); b, S, y = load('sv2-data.js'); P = {i['id']: i for c in S['cats'] for q in c['subs'] for i in q['items']}
    for pid in HOLE: n = pid + '-open'; g = G['v'].get(pid + '-look') or G['v'][pid + '-front']; g.update({'p': PACKNO, 'o': at[n][0], 'n': at[n][1], 'as': 'fl-' + n}); (P[pid]['v'].get('look') or P[pid]['v']['front'])[4] = 1
    for pid, L in T.items():
        it = P[pid]; old = it['v'].get('look') or it['v']['front']; V, pcs = {}, []
        lg = G['v'].get(pid + '-look') or G['v'][pid + '-front']; lg.setdefault('as', pid + '-front')
        for i, (l, src, w, kind) in enumerate(L):
            v = view(i)
            if not src: V[v] = old; G['v'][f'{pid}-{v}'] = {**{q: lg[q] for q in ('p', 'o', 'n')}, 'as': lg['as']}; pcs.append([v, l, 0, 0, kind]); continue
            n = done[key(src, pid) + ('|grey' if pid in GREY else '')]; o = cv2.imread(f'{OUT}/{n}.webp', -1); q = o[..., 3] > 128; yy, xx = np.where(q); c = np.median(o[q][:, :3], 0).astype(int); box = [round(float(t), 3) for t in (xx.min() / 1000, yy.min() / 1000, xx.max() / 1000, yy.max() / 1000)]
            rec = 0 if pid in GREY else old[4] if src.startswith('s::') else 1
            V[v] = box + [rec, '#%02x%02x%02x' % tuple(c[::-1])]; G['v'][f'{pid}-{v}'] = {'p': PACKNO, 'o': at[n][0], 'n': at[n][1], 'as': 'fl-' + n}; pcs.append([v, l, w, round(w * (box[3] - box[1]) / (box[2] - box[0]), 1), kind])
            if kind == 'tag':   # the card without its string: the rows where the card has its full width
                y0, y1, x0, x1 = yy.min(), yy.max(), xx.min(), xx.max(); ex = np.where(q[int(y0 + (y1 - y0) * .72)])[0]; a0, a1 = ex.min(), ex.max(); cw = a1 - a0; e = (.2 if i in (2, 4) else .1) * cw; top = max(y1 - cw * (.98 if i in (2, 4) else 1.45), y0 + (y1 - y0) * .38); k = w * (x1 - x0) / cw
                pcs[-1][2:4] = [round(k, 2), round(k * (y1 - y0) / (x1 - x0), 1)]; pcs[-1].append([round(float(t), 3) for t in ((a0 + e - x0) / (x1 - x0), (top + e - y0) / (y1 - y0), (a1 - e - x0) / (x1 - x0), (y1 - e - y0) / (y1 - y0))])
        G['v'][pid + '-look'] = lg; G['v'].pop(pid + '-back', None); V['look'] = old; it['v'] = V; it['pcs'] = pcs; it.pop('ar', None)
        if pid in DC: it['dc'] = DC[pid]
        if pid in NAME: it['n'] = NAME[pid]
    # photos on a person show the scarf worn: colour and all-over only. The bed photo shows one pillow of the pair: the first
    wa, wl, wz = load('sv2-worn.js')
    for w in wl:
        q = P.get(w['p'][0]) or {}; look = next((p[0] for p in q.get('pcs', []) if p[4] == 'look'), None)
        if look: w['side'] = look; w.pop('r', None)
        if w['id'] == 'hm_04': w['r'] = [w['r'][0][:6]]
    dump('sv2-worn.js', wa, wl, wz)
    dump('sv2-geo.js', a, G, z); dump('sv2-data.js', b, S, y); print(len(T), 'products', off // 1024, 'KB')
