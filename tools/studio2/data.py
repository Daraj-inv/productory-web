import re
"""Build studio + catalogue data from tools/registry/registry.json and /tmp/reg images.
Writes: sv2-data.js, svb-<n>.js (studio cut-outs per subcategory), ci-<n>.js (catalogue thumbs per category),
and updates catalogue-data.js (adds every photo product, new subcategories, Medical & Lab)."""
import json, re, base64, os, collections
R = '/home/user/productory-web/'
reg = json.load(open(R + 'tools/registry/registry.json'))
meta = {}
for f in ('/tmp/reg/sv-meta.json', '/tmp/reg/sv-meta-tees.json'):
    if os.path.exists(f): meta.update(json.load(open(f)))
# high-quality cut-outs (tools/registry/hq.py): 1000px, clean edges, no floor shadow; used wherever they exist
import glob as _g
HQ = {}
for f in _g.glob('/tmp/reg/svhq-meta*.json'):
    for k, m in json.load(open(f)).items():
        if m and os.path.exists(f'/tmp/reg/svhq/{k}.webp'): HQ[k] = m
for _k in ('tee-u5-front',): HQ.pop(_k, None)   # raglan: AI lost the white body; older cut-out kept
meta.update(HQ)
def svf(k): return f'/tmp/reg/svhq/{k}.webp' if k in HQ else f'/tmp/reg/sv/{k}.webp'
def subhead(rel):
    from PIL import Image; import io
    im = Image.open(R + rel).convert('RGB'); im.thumbnail((480, 340)); b = io.BytesIO(); im.save(b, 'WEBP', quality=74, method=6)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
def b64(f): return 'data:image/webp;base64,' + base64.b64encode(open(f, 'rb').read()).decode()

import subprocess
s = subprocess.run(['git','-C',R,'show','HEAD:catalogue-data.js'],capture_output=True,text=True).stdout; CAT = json.loads(s[s.index('{'):s.rindex('}') + 1])
tees = [r for c in CAT['cats'] for sb in c['subs'] for r in sb.get('rich', [])]

def refine(p):
    n, t = p['n'].lower(), p['type']
    if 'burkini' in n: return 'top'
    if re.search(r'cap bottle|shower cap|closure', n): return 'bottle' if 'bottle' in n or 'closure' in n else 'amenity'
    if 'bed skirt' in n: return 'bedding'
    if 'babouche' in n or 'slipper' in n: return 'small'
    if re.search(r'pants|trousers|leggings|shorts|joggers|skirt$|sirwal|sarouel|wizar', n) and not re.search(r'set|suit|kit', n): return 'bottom'
    if 'apron' in n: return 'apron'
    if re.search(r'\bcap\b|hat|beanie|toque|\bvisor', n): return 'cap'
    if 'blouse' not in n and re.search(r'\btie\b|scarf|bandana|shayla|gaiter', n): return 'scarf'
    if t == 'promo' or t == 'mug':
        if re.search(r'mug|cup', n): return 'mug'
        if re.search(r'bottle|tumbler|glass', n): return 'bottle'
        if re.search(r'notebook|diary|planner|calendar|hard cover|card holder|passport|folder', n): return 'notebook'
        if re.search(r'tote|bag', n): return 'bag'
        if re.search(r'mouse pad|coaster|puzzle|frame|cushion|magnet|sticker|keychain|badge|pin', n): return 'flat'
        return 'small'
    if t == 'bedding' or (t == 'bag' and p['sub'] == 'Home textiles'):
        if re.search(r'pillow|cushion', n): return 'pillow'
        if re.search(r'towel|bathrobe|bath mat|robe', n): return 'towel'
        return 'bedding'
    if t == 'box':
        if re.search(r'cup(?! carrier)|sleeve', n): return 'cup'
        if re.search(r'pouch|bag|sachet|mailer|wrap|tissue|tape|label|tag|sticker|band', n): return 'flat'
        if re.search(r'bottle|jar|can\b', n): return 'bottle'
        return 'box'
    if t in ('mat', 'print', 'case', 'socks', 'scarf', 'amenity', 'bottle'): return t
    if t == 'kids' and re.search(r'blanket|bib', n): return 'flat'
    return 'top' if t not in ('bag', 'cap') else t

def has(k): return k in meta and meta[k] and os.path.exists(svf(k))
def _sil(k):
    from PIL import Image; import numpy as np
    im = Image.open(svf(k)).convert('RGBA'); a = im.getchannel('A'); bx = a.getbbox()
    return np.array(a.crop(bx).resize((48, 64))) > 128 if bx else None
BACKLOG = []
BADBACK = ('apparel-photogr-', 'bags-catalogue-bags-11-back', 'packaging-comme-pk-35-back', 'tee-u5-back')   # last two: cut-out holes
SKIPSTUDIO = {'luxury-home-tex-h7-33'}   # printed hero blanket, cut-out lost the blanket   # hoodies, sweatshirts, jackets: their _B photos are detail close-ups (zip, cuff, pocket), not backs
def valid_back(f, b):
    """a real back view has the same outline as the front (mirrored); detail close-ups saved as _B do not"""
    if b.startswith(BADBACK): BACKLOG.append((b, 'detail photo')); return False
    fb, bb = meta[f]['bb'], meta[b]['bb']
    fa, ba = (fb[2] - fb[0]) / (fb[3] - fb[1]), (bb[2] - bb[0]) / (bb[3] - bb[1])
    if abs(fa - ba) / fa >= 0.3: BACKLOG.append((b, 'aspect')); return False
    F, B = _sil(f), _sil(b)
    if F is None or B is None: return False
    iou = max((F & X).sum() / max(1, (F | X).sum()) for X in (B, B[:, ::-1]))
    if iou < 0.72: BACKLOG.append((b, round(float(iou), 2))); return False
    return True

# ---------- studio tree ----------
sys_path_cat = R + 'tools/catalogue'
import sys as _s; _s.path.insert(0, sys_path_cat); import tree
studio = collections.OrderedDict((i, collections.OrderedDict()) for i in tree.INDUSTRIES)
SUBORDER = []
for v in [tree.MERGE.get(x, x) for x in list(tree.SUB.values()) + list(tree.M.values())] + [('Home textiles', x) for x in ('Bedding & pillows', 'Blankets & throws', 'Towels & bathrobes', 'Table & kitchen linen', 'Cushions & curtains', 'Baby bedding')]:
    if v not in SUBORDER: SUBORDER.append(v)
def add(cat, sub, item): studio.setdefault(cat, collections.OrderedDict()).setdefault(sub, []).append(item)
TEETYPE = {}
for r in tees:
    k = 'tee-' + r['c']
    if not has(k + '-front'): continue
    v = {'front': meta[k + '-front']}
    if has(k + '-back') and valid_back(k + '-front', k + '-back'): v['back'] = meta[k + '-back']
    add('Clothing', 'T-shirts & polos', {'id': k, 'k': '', 'n': r['n'], 'g': r['g'], 't': 'top', 'tee': r['c'], 'v': v, 'fb': r.get('fb', ''), 'pq': r.get('pq', False)})
ORDER = ['T-shirts & polos', 'Shirts', 'Sweatshirts & hoodies', 'Jackets & outerwear', 'Dresses', 'Abayas', 'Modest wear', 'Gulf & traditional wear', 'Hijabs & scarves',
         'Sportswear & activewear', 'Swimwear & burkinis', 'Sleepwear & loungewear', 'Kids & baby wear', 'Hotel uniforms', 'Restaurant & kitchen uniforms', 'Corporate & office uniforms',
         'Healthcare uniforms', 'School uniforms', 'Security & service uniforms', 'Workwear & safety wear', 'Headwear', 'Socks', 'Bags', 'Home textiles', 'Fitness accessories']
for p in reg:
    if not p['des'] or p['id'] in SKIPSTUDIO: continue
    k = p['id']
    if not has(k + '-front'): continue
    v = {'front': meta[k + '-front']}
    if has(k + '-back') and valid_back(k + '-front', k + '-back'): v['back'] = meta[k + '-back']
    rt = refine(p)
    if rt in ('top', 'bottom') and has(k + '-top') and has(k + '-bottom'):
        for pc in ('top', 'bottom'): v[pc] = meta[k + '-' + pc]
    ind, nsub = tree.place(p['sub'], p['n'])
    add(ind, nsub, {'id': k, 'n': p['n'], 'g': p['g'], 't': rt, 'v': v, 'k': p['sub'] + '|' + p['n']})
# order subs, drop empty industries
for cat in list(studio):
    subs = studio[cat]
    if not subs: del studio[cat]; continue
    studio[cat] = collections.OrderedDict(sorted(subs.items(), key=lambda kv: (0, -1) if kv[0] == 'T-shirts & polos' else (0, SUBORDER.index((cat, kv[0]))) if (cat, kv[0]) in SUBORDER else (1, 0)))

out = {'cats': []}
bi = 0; acc = {}; accn = 0
def flush():
    global bi, acc, accn
    if not acc: return
    open(R + f'svb-{bi}.js', 'w').write('Object.assign(window.SVB=window.SVB||{},' + json.dumps(acc, separators=(',', ':')) + ');window.dispatchEvent(new CustomEvent("sv:img",{detail:' + str(bi) + '}));')
    bi += 1; acc = {}; accn = 0
import glob, sys
sys.path.insert(0, R + 'tools/studio2'); from fit import fit
FITAUDIT = []
for f in glob.glob(R + 'svb-*.js'): os.remove(f)
for cat, subs in studio.items():
    co = {'n': cat, 'subs': []}
    for sub, items in subs.items():
        bundle = {}
        for it in items:
            for vk in it['v']:
                bundle[f"{it['id']}-{vk}"] = b64(svf(f"{it['id']}-{vk}"))
            ar, au = fit(it['id'], it['t'], it['v'], '/tmp/reg/svhq' if it['id'] + '-front' in HQ else '/tmp/reg/sv', it['n']); FITAUDIT.extend(au)
            if ar: it['ar'] = {k: ([float(x) for x in q] if q else None) for k, q in ar.items()}
            for vk, m in it['v'].items():
                it['v'][vk] = [round(x, 3) for x in m['bb']] + [1 if m['w'] else 0, m['c']]
        sz = sum(len(v) for v in bundle.values())
        if acc and accn + sz > 6500000: flush()
        acc.update(bundle); accn += sz
        co['subs'].append({'n': sub, 'b': bi, 'items': items})
    flush()
    out['cats'].append(co)
json.dump(FITAUDIT, open('/tmp/qa/fit-audit.json', 'w'), default=float); json.dump(BACKLOG, open('/tmp/qa/back-rejected.json', 'w'))
print('studio bundles', bi, 'items', sum(len(s['items']) for c in out['cats'] for s in c['subs']))

# ---------- catalogue ----------
NEWSUB = {  # new subcategories: (category, price group t, after which sub)
 'Sweatshirts & hoodies': None, 'Dresses': ('Textiles & Apparel', 'APP_TOP'), 'Abayas': ('Textiles & Apparel', 'APP_TOP'), 'Gulf & traditional wear': ('Textiles & Apparel', 'APP_TOP'),
 'Hijabs & scarves': ('Textiles & Apparel', 'ACCESS'), 'Swimwear & burkinis': ('Textiles & Apparel', 'APP_TOP'), 'Fitness accessories': ('Textiles & Apparel', 'ACCESS'),
 'Healthcare uniforms': ('Textiles & Apparel', 'UNIFORM'), 'Headwear': ('Textiles & Apparel', 'ACCESS'), 'Socks': ('Textiles & Apparel', 'ACCESS'), 'Fabrics & trims': ('Textiles & Apparel', 'FABRIC'),
 'Wall art & prints': ('Furniture & Interiors', 'DECOR'), 'Ready packs': ('Hotel & Corporate Supplies', 'GIFT'), 'Drinkware': ('Hotel & Corporate Supplies', 'PROMO'),
 'Dried fruits': ('Food & Beverage', 'FOOD'), 'Hotel & gift food packs': ('Food & Beverage', 'FOOD'), 'Home decor': ('Home & Kitchen', 'DECOR'),
 'Hardware & fittings': ('Building Materials & Finishes', 'METAL_PART'), 'Flooring, walls & ceilings': ('Building Materials & Finishes', 'TILE'),
 'Prefab & modular buildings': ('Building Materials & Finishes', 'BUILD_BASIC'), 'Luxury rigid boxes': ('Packaging & Printing', 'PKG_BOX'), 'Print finishes': ('Packaging & Printing', 'PRINT_ITEM'),
 'Phone cases & accessories': ('Electrical & Industrial', 'PROMO'),
 'Medical disposables': ('Medical & Lab', 'MED'), 'Laboratory consumables': ('Medical & Lab', 'MED'), 'Dental supplies': ('Medical & Lab', 'MED'),
 'Medical furniture & equipment': ('Medical & Lab', 'MEDEQ'), 'Orthopaedic supports': ('Medical & Lab', 'MED')}
RENAME = {'Sweatshirts & knitwear': 'Sweatshirts & hoodies'}
SUBIMG = json.load(open('/tmp/reg/subimg.json'))
cats = {c['n']: c for c in CAT['cats']}
for c in CAT['cats']:
    for sb in c['subs']:
        sb['n'] = RENAME.get(sb['n'], sb['n'])
desig = {it['id']: it for c in out['cats'] for s in c['subs'] for it in s['items']}
bycat = collections.defaultdict(dict)
for p in reg:
    cat = p['cat']
    if cat not in cats:
        cats[cat] = {'n': cat, 'img': 'img/cat/c-'+re.sub(r'[^a-z0-9]+','-',cat.lower()).strip('-')+'.jpg', 'subs': []}; CAT['cats'].append(cats[cat])
    c = cats[cat]
    sb = next((x for x in c['subs'] if x['n'] == p['sub']), None)
    if not sb:
        t = (NEWSUB.get(p['sub']) or (cat, 'APP_TOP'))[1]
        sb = {'n': p['sub'], 't': t, 'f': 'Yes', 'p': [], 'img': ''}; c['subs'].append(sb)
        if p['sub'] in SUBIMG:
            sb['ih'] = '_h|' + p['sub']; bycat[tree.place(p['sub'], p['n'])[0]][sb['ih']] = subhead(SUBIMG[p['sub']])
    ph = sb.setdefault('ph', {})
    bk = p['sub'] + '|' + p['n']; ind0 = tree.place(p['sub'], p['n'])[0]
    if bk not in bycat[ind0] and os.path.exists(f"/tmp/reg/th/{p['id']}.webp"): bycat[ind0][bk] = b64(f"/tmp/reg/th/{p['id']}.webp")
    if p['n'] in ph and ph[p['n']][0] != p['id']: continue
    ph[p['n']] = [p['id'], p['g'], 1 if p['id'] in desig else 0, 1 if (p['id'] in desig and 'back' in desig[p['id']]['v']) else 0]
# product order: photo products first, then listed names without a photo that are not already covered
for c in CAT['cats']:
    for sb in c['subs']:
        ph = sb.get('ph')
        if not ph: continue
        low = {k.lower() for k in ph}
        rest = [x for x in sb['p'] if x.lower() not in low]
        sb['p'] = list(ph.keys()) + rest
ci_files = {}
for f in glob.glob(R + 'ci-*.js'): os.remove(f)
for i, (cat, d) in enumerate(sorted(bycat.items(), key=lambda kv: tree.INDUSTRIES.index(kv[0]))):
    open(R + f'ci-{i}.js', 'w').write('Object.assign(window.PT_CIMG=window.PT_CIMG||{},' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ');window.dispatchEvent(new Event("pt:cimg"));')
    ci_files[cat] = f'ci-{i}.js'
CAT['ci'] = ci_files
out['ci'] = ci_files
open(R + 'sv2-data.js', 'w').write('window.SV2=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';')
CAT['tpl'].update({
 'FABRIC': {'n': 'Fabrics & trims', 'f': [['Fabric or trim', 'Knit / Woven / Denim / Fleece / Lining / Interlining / Lace / Zips / Buttons / Labels / Elastic / Other'], ['Fibre', '100% cotton / Egyptian cotton / Cotton-polyester / Polyester / Viscose / Linen / Wool blend'], ['Weight or width', 'gsm and roll width, or trim size'], ['Colour', 'Greige (undyed), stock colour or your Pantone code'], ['Finish', 'Plain / Brushed / Peached / Printed / Anti-pill / Water repellent'], ['Quantity unit', 'Metres, kilograms or pieces']]},
 'MED': {'n': 'Medical and lab consumables', 'f': [['Product', 'Exact item, size and pack count'], ['Material', 'As required, e.g. nitrile, latex-free, polypropylene, cotton, glass, PP plastic'], ['Sterile', 'Sterile / Non-sterile'], ['Standard', 'CE / ISO 13485 / FDA / Egyptian Drug Authority registration, as required'], ['Packing', 'Unit, box and carton count; private label print'], ['Monthly volume', 'Expected repeat quantity per month']]},
 'MEDEQ': {'n': 'Medical furniture and equipment', 'f': [['Product', 'Exact item and model'], ['Material', 'Powder-coated steel / Stainless steel / ABS / Aluminium'], ['Functions', 'Manual / Electric, adjustments, castors, accessories'], ['Size', 'Standard or your drawing'], ['Standard', 'CE / ISO 13485 or the buyer country rules'], ['Colour and branding', 'Stock colour or RAL code; logo plate']]},
})
open(R + 'catalogue-data.js', 'w').write('window.PT_CAT=' + json.dumps(CAT, ensure_ascii=False, separators=(',', ':')) + ';')
print('catalogue cats', len(CAT['cats']), 'subs', sum(len(c['subs']) for c in CAT['cats']), 'photo products', sum(len(sb.get('ph', {})) for c in CAT['cats'] for sb in c['subs']), 'ci files', len(ci_files))

# ---------- new catalogue (cat3-data.js): one tree, photo products only ----------
OLDSUB = {sb['n']: sb for c in CAT['cats'] for sb in c['subs']}
IND_IMG = {'Clothing': 'img/ind-textile.jpg', 'Modest & Gulf wear': 'img/cat/s-abayas.jpg', 'Sport & fitness': 'img/cat/s-sportswear-activewear.jpg',
  'Uniforms & workwear': 'img/cat/s-hotel-uniforms.jpg', 'Bags, caps & accessories': 'img/cat/s-bags.jpg', 'Home textiles': 'img/cat/s-home-textiles.jpg',
  'Furniture': 'img/ind-furniture.jpg', 'Wall art & decor': 'img/cat/s-wall-art-prints.jpg', 'Home & kitchen': 'img/ind-home.jpg',
  'Beauty & personal care': 'img/ind-beauty.jpg', 'Food & beverage': 'img/ind-food.jpg', 'Hotel supplies': 'img/ind-hotel.jpg',
  'Corporate gifts & giveaways': 'img/cat/s-corporate-gifts.jpg', 'Phone & tech accessories': 'img/cat/s-phone-cases-accessories.jpg',
  'Packaging & printing': 'img/ind-pack.jpg', 'Building materials': 'img/ind-build.jpg', 'Electrical & industrial parts': 'img/ind-elec.jpg', 'Medical & lab': 'img/cat/c-medical-lab.jpg'}
IND_TPL = {'Clothing': 'APP_TOP', 'Modest & Gulf wear': 'APP_TOP', 'Sport & fitness': 'APP_TOP', 'Uniforms & workwear': 'UNIFORM', 'Bags, caps & accessories': 'ACCESS',
  'Home textiles': 'HOME_TEX', 'Furniture': 'FURN', 'Wall art & decor': 'DECOR', 'Home & kitchen': 'KITCH', 'Beauty & personal care': 'COSM', 'Food & beverage': 'FOOD',
  'Hotel supplies': 'AMENITY', 'Corporate gifts & giveaways': 'PROMO', 'Phone & tech accessories': 'PROMO', 'Packaging & printing': 'PKG_BOX',
  'Building materials': 'BUILD_BASIC', 'Electrical & industrial parts': 'METAL_PART', 'Medical & lab': 'MED'}
SUBTPL = {('Clothing', 'Pants & skirts'): 'APP_BOTTOM', ('Clothing', 'Footwear'): 'FOOTWEAR', ('Clothing', 'Fabrics & trims'): 'FABRIC', ('Uniforms & workwear', 'Workwear & safety'): 'WORKWEAR',
  ('Uniforms & workwear', 'Safety gear'): 'WORKWEAR', ('Bags, caps & accessories', 'Bags'): 'BAGS', ('Home & kitchen', 'Cleaning products'): 'CLEAN', ('Home & kitchen', 'Cleaning tools'): 'CLEAN',
  ('Home & kitchen', 'Candles & home fragrance'): 'CANDLE', ('Beauty & personal care', 'Fragrance'): 'FRAG', ('Hotel supplies', 'Room items'): 'PROMO', ('Hotel supplies', 'Welcome & gift food packs'): 'FOOD',
  ('Corporate gifts & giveaways', 'Ready packs'): 'GIFT', ('Corporate gifts & giveaways', 'Notebooks & stationery'): 'PRINT_ITEM', ('Corporate gifts & giveaways', 'Signs & displays'): 'SIGN',
  ('Packaging & printing', 'Pouches & mailers'): 'PKG_FLEX', ('Packaging & printing', 'Paper bags'): 'PAPERBAG', ('Packaging & printing', 'Labels & stickers'): 'PKG_LABEL',
  ('Packaging & printing', 'Bottles, jars & tubes'): 'PKG_CONT', ('Packaging & printing', 'Printing'): 'PRINT_ITEM', ('Packaging & printing', 'Print finishes'): 'PRINT_ITEM',
  ('Packaging & printing', 'Food service'): 'PKG_FLEX', ('Building materials', 'Tiles'): 'TILE', ('Building materials', 'Marble & stone'): 'STONE', ('Building materials', 'Aluminium, glass & doors'): 'ALU',
  ('Building materials', 'Bathroom & sanitary'): 'SANIT', ('Building materials', 'Paints & chemicals'): 'PAINT', ('Building materials', 'Flooring, walls & ceilings'): 'TILE',
  ('Building materials', 'Hardware & fittings'): 'METAL_PART', ('Building materials', 'Metal & structures'): 'METAL_PART', ('Electrical & industrial parts', 'Lighting'): 'ELEC',
  ('Electrical & industrial parts', 'Switches, sockets & cables'): 'CABLE', ('Electrical & industrial parts', 'Appliances'): 'APPLIANCE', ('Electrical & industrial parts', 'Plastic & rubber parts'): 'PLASTIC_PART',
  ('Medical & lab', 'Medical furniture & equipment'): 'MEDEQ', ('Wall art & decor', 'Mirrors, rugs & lamps'): 'DECOR', ('Home textiles', 'Towels & bathrobes'): 'HOME_TEX'}
C3 = collections.OrderedDict((i, collections.OrderedDict()) for i in tree.INDUSTRIES)
tee_sub = next(sb for c in CAT['cats'] for sb in c['subs'] if sb.get('rich'))
C3['Clothing']['T-shirts & polos'] = {'n': 'T-shirts & polos', 't': 'APP_TOP', 'rich': tee_sub['rich'], 'ph': {}}
seen = set()
for p in reg:
    ind, sub = tree.place(p['sub'], p['n'])
    if (ind, sub, p['n'].lower()) in seen: continue
    seen.add((ind, sub, p['n'].lower()))
    if not os.path.exists(f"/tmp/reg/th/{p['id']}.webp"): continue
    sb = C3[ind].get(sub)
    if not sb:
        t = SUBTPL.get((ind, sub))
        if not t and (p['sub'], p['n']) not in tree.M: t = (OLDSUB.get(p['sub']) or {}).get('t') or (NEWSUB.get(p['sub']) or (0, 0))[1]
        if not t: t = IND_TPL[ind]
        if t not in CAT['tpl']: t = IND_TPL[ind]
        sb = C3[ind][sub] = {'n': sub, 't': t, 'ph': {}}
    d = desig.get(p['id'])
    sb['ph'][p['n']] = [p['id'], p['g'], 1 if d else 0, 1 if (d and 'back' in d['v']) else 0, p['sub']]
cats3 = []
for ind, subs in C3.items():
    order = sorted(subs.values(), key=lambda s: (0, -1) if s['n'] == 'T-shirts & polos' else (0, SUBORDER.index((ind, s['n']))) if (ind, s['n']) in SUBORDER else (1, 0))
    order = [s for s in order if s['ph'] or s.get('rich')]
    if order: cats3.append({'n': ind, 'img': IND_IMG[ind], 'subs': order})
GR = [[g, [i for i, c in enumerate(cats3) if c['n'] in names]] for g, names in tree.GROUPS]
OLDIDX = {0: 'Clothing', 1: 'Furniture', 2: 'Hotel supplies', 3: 'Beauty & personal care', 4: 'Food & beverage', 5: 'Home & kitchen', 6: 'Building materials', 7: 'Packaging & printing', 8: 'Electrical & industrial parts', 9: 'Medical & lab'}
open(R + 'cat3-data.js', 'w').write('window.PT_C3=' + json.dumps({'groups': GR, 'cats': cats3, 'tpl': CAT['tpl'], 'ci': ci_files, 'old': OLDIDX}, ensure_ascii=False, separators=(',', ':')) + ';')
print('cat3 industries', len(cats3), 'subs', sum(len(c['subs']) for c in cats3), 'products', sum(len(s['ph']) + len(s.get('rich', [])) for c in cats3 for s in c['subs']))

# industry cards: 2x2 collage of real product photos (accurate, same clean look), embedded in cat3-data.js
from PIL import Image
import io
def collage(c):
    ps = []
    for s in c['subs']:
        if s.get('rich'): ps.append(R + 'img/ts/' + s['rich'][0]['c'] + '.webp')
        else: ps.append(f"/tmp/reg/th/{next(iter(s['ph'].values()))[0]}.webp")
    extra = [f"/tmp/reg/th/{v[0]}.webp" for s in c['subs'] for v in list(s['ph'].values())[1:3]]
    for f in extra:
        if len(ps) >= 4: break
        if f not in ps: ps.append(f)
    while len(ps) < 4: ps += ps
    W = Image.new('RGB', (480, 480), (242, 242, 240))
    for j, f in enumerate(ps[:4]):
        im = Image.open(f).convert('RGB'); im.thumbnail((236, 236))
        x, y = (j % 2) * 240 + (240 - im.width) // 2, (j // 2) * 240 + (240 - im.height) // 2
        W.paste(im, (x, y))
    b = io.BytesIO(); W.save(b, 'WEBP', quality=72, method=6)
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
for c in cats3: c['img'] = collage(c)
open(R + 'cat3-data.js', 'w').write('window.PT_C3=' + json.dumps({'groups': GR, 'cats': cats3, 'tpl': CAT['tpl'], 'ci': ci_files, 'old': OLDIDX}, ensure_ascii=False, separators=(',', ':')) + ';')
print('cat3 with collages', os.path.getsize(R + 'cat3-data.js'))
