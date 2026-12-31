"""Change the wood, leather, fabric colour or metal on a furniture photo (Ready Catalogue).
marks.py OUT  marks the parts on the photos; then: python3 build.py OUT   -> photos/furn.txt (parts + pictures of the materials) and furn-data.js"""
import sys, os, re, json, base64, cv2, numpy as np
R = '/home/user/productory-web/'; OUT = sys.argv[1]; PH = '/tmp/ph/'; B = '/mnt/project-files/photos/prompts/studio/'
BAD = {'rf/V2', 'rf/V27', 'rf/S78', 'rf/fr71', 'rf/fr84', 'rf/c10-25', 'rf/c10-04'}          # the parts could not be told apart cleanly
UP = {}                            # no wood above this height
W = [json.load(open(B + 'woods-which-photo.json')), json.load(open(B + 'furniture-materials-which-photo.json'))]; F = {p['file'][:6]: p['file'] for w in W for p in w['photos']}
# name of the material, its photo; woods with a strong picture of their own (burl, zebra, olive ...) are left out: a photo cannot show them honestly by tone only
WOOD = 'Natural oak S36_01|White oak S36_03|Smoked oak S36_05|Red oak S36_06|American walnut S36_07|European walnut S36_08|Natural beech S36_10|Steamed beech S36_11|Ash S36_12|Maple S36_14|Birch S36_16|Pine S36_18|Red pine S36_20|Spruce S36_21|Cedar S36_22|Larch S36_24|Teak S36_25|Weathered teak S36_26|Iroko S36_27|Mahogany S36_28|Sapele S36_29|Cherry S36_30|Acacia S36_31|Sheesham S36_32|Mango wood S36_33|Rubberwood S36_35|Sycamore S36_37|Wenge S36_39|Ebony S36_40|Rosewood S36_41|Light grey stain S37_01|Dark grey stain S37_02|Black stain S37_03|White wash S37_04|Honey stain S37_05|Walnut stain S37_06|Mahogany stain S37_07|Wenge stain S37_08|Navy stain S37_09|Forest green stain S37_10|Terracotta stain S37_11|Oiled oak S37_13|White paint, open grain S37_19'
LEA = 'Black S39_01|White S39_02|Cognac S39_03|Dark brown S39_04|Cream S39_05|Forest green S39_06|Navy S39_07|Burgundy S39_08'
MET = 'Brushed brass S40_27|Aged brass S40_29|Satin gold S40_30|Brushed steel S40_32|Brushed copper S40_34|Dark bronze S40_35|Black S40_36|White S40_37'
FAB = 'White #F3F1EC|Cream #E9DFCB|Sand #CDB99A|Camel #B08355|Terracotta #B5583A|Rust #8E3F22|Burgundy #6B1F2E|Blush #DDB4A6|Mustard #C9952F|Olive #6C6B3C|Sage #9DAA8E|Forest green #24473A|Teal #1F5C66|Sky blue #9DBBD0|Royal blue #2C4F9E|Navy #1F2D4A|Light grey #C9CACB|Charcoal #45484C|Chocolate #4F3527|Black #1E1E20'
lab = lambda im: cv2.cvtColor(im.astype(np.float32) / 255, cv2.COLOR_BGR2LAB)
b64 = lambda im, q: 'data:image/webp;base64,' + base64.b64encode(cv2.imencode('.webp', im, [cv2.IMWRITE_WEBP_QUALITY, q])[1].tobytes()).decode()
T = ''; M = {}
def tone(im): l = lab(cv2.resize(im, (200, 200), interpolation=cv2.INTER_AREA)); return [round(float(np.median(l[..., i])), 1) for i in range(3)]
for k, s, c, v in (('wood', WOOD, 1., .8), ('leather', LEA, 1., .6), ('metal', MET, .9, .5)):
    M[k] = []
    for x in s.split('|'):
        n, f = x.rsplit(' ', 1); im = cv2.imread(PH + F[f]); h, w = im.shape[:2]; z = min(h, w); im = im[(h - z) // 2:(h + z) // 2, (w - z) // 2:(w + z) // 2]; t = tone(im)
        if k == 'wood': t[0] = round(t[0] * .95, 1)
        if n.startswith('White paint'): cc = .45
        elif 'stain' in n: cc = .85
        else: cc = c
        M[k].append([f, n, *t, cc, v]); T += f'sw-{f}\t{b64(cv2.resize(im[:int(z * .7), :int(z * .7)], (150, 150), interpolation=cv2.INTER_AREA), 72)}\n'
M['fabric'] = []
for x in FAB.split('|'):
    n, h = x.rsplit(' ', 1); r = [int(h[i:i + 2], 16) for i in (1, 3, 5)]; l = lab(np.uint8([[r[::-1]]]))[0, 0]; M['fabric'].append([h, n, *[round(float(q), 1) for q in l], 1., .5])
P = json.load(open(OUT + '/parts.json')); I = {}
for c, k in P.items():
    if c in BAD: continue
    if c in ('rf/S54', 'rf/fr54'): k = [q for q in k if q != 'metal']      # a chrome foot mirrors the room: its tone cannot be changed cleanly
    m = cv2.imread(f"{OUT}/{c.replace('/', '_')}.png")
    if c in UP: m[:int(m.shape[0] * UP[c]), :, 2] = 0
    if c == 'rf/V2': y = int(m.shape[0] * .55); m[:y, :, 1] = cv2.morphologyEx(m[:y, :, 1], cv2.MORPH_CLOSE, np.ones((25, 25)))
    im = cv2.imread(f"/tmp/t2/fu/{c.replace('/', '_')}.png"); l = lab(cv2.GaussianBlur(im, (0, 0), 1)); un = m.max(2); bg = cv2.erode((un < 20).astype(np.uint8), np.ones((3, 3))); near = cv2.inpaint(cv2.resize(im, (140, 175)), cv2.dilate(cv2.resize((un > 20).astype(np.uint8), (140, 175)), np.ones((5, 5))), 5, cv2.INPAINT_TELEA); near = lab(cv2.GaussianBlur(cv2.resize(near, (560, 700)), (0, 0), 8))
    hole = (c != 'rp/62') & (cv2.morphologyEx((un > 100).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((11, 11))) > 0) & (un < 128) & (np.abs(l - near) * [.6, 1, 1]).max(2).__gt__(6); chs = [q for q in range(3) if m[..., q].max() > 100]; d = np.stack([cv2.distanceTransform((m[..., q] < 128).astype(np.uint8), cv2.DIST_L2, 5) for q in chs], -1); w = np.argmin(d, -1)
    for j, q in enumerate(chs): z = (hole & (w == j)).astype(np.float32); m[..., q] = np.maximum(m[..., q], cv2.GaussianBlur(z, (0, 0), .8) * 255 * (cv2.dilate(z, np.ones((3, 3))) > 0))
    I[c.split('/')[1].upper()] = k; T += f"fm-{c.split('/')[1].upper()}\t{b64(m, 60)}\n"
open(R + 'photos/furn.txt', 'w').write(T); open(R + 'furn-data.js', 'w').write('/* made by tools/furn/build.py */\nwindow.FURN=' + json.dumps({'i': I, 'm': M}, separators=(',', ':'), ensure_ascii=False) + ';\n'); print(len(I), 'pieces', len(T) >> 10, 'KB', {k: len(v) for k, v in M.items()})
from collections import Counter; print(Counter(q for v in I.values() for q in v))
