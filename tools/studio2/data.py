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
    if re.search(r'pants|trousers|leggings|shorts|joggers|skirt$|sirwal|sarouel|wizar', n) and not re.search(r'set|suit|kit', n): return 'bottom'
    if 'apron' in n: return 'apron'
    if re.search(r'\bcap\b|hat|beanie|toque|visor', n): return 'cap'
    if re.search(r'\btie\b|scarf|bandana|shayla|gaiter', n): return 'scarf'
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

def has(k): return k in meta and meta[k] and os.path.exists(f'/tmp/reg/sv/{k}.webp')
def valid_back(f, b):
    fb, bb = meta[f]['bb'], meta[b]['bb']
    fa, ba = (fb[2] - fb[0]) / (fb[3] - fb[1]), (bb[2] - bb[0]) / (bb[3] - bb[1])
    return abs(fa - ba) / fa < 0.3

# ---------- studio tree ----------
studio = collections.OrderedDict()
def add(cat, sub, item): studio.setdefault(cat, collections.OrderedDict()).setdefault(sub, []).append(item)
TEETYPE = {}
for r in tees:
    k = 'tee-' + r['c']
    if not has(k + '-front'): continue
    v = {'front': meta[k + '-front']}
    if has(k + '-back') and valid_back(k + '-front', k + '-back'): v['back'] = meta[k + '-back']
    add('Textiles & Apparel', 'T-shirts & polos', {'id': k, 'n': r['n'], 'g': r['g'], 't': 'top', 'tee': r['c'], 'v': v, 'fb': r.get('fb', ''), 'pq': r.get('pq', False)})
ORDER = ['T-shirts & polos', 'Shirts', 'Sweatshirts & hoodies', 'Jackets & outerwear', 'Dresses', 'Abayas', 'Modest wear', 'Gulf & traditional wear', 'Hijabs & scarves',
         'Sportswear & activewear', 'Swimwear & burkinis', 'Sleepwear & loungewear', 'Kids & baby wear', 'Hotel uniforms', 'Restaurant & kitchen uniforms', 'Corporate & office uniforms',
         'Healthcare uniforms', 'School uniforms', 'Security & service uniforms', 'Workwear & safety wear', 'Headwear', 'Socks', 'Bags', 'Home textiles', 'Fitness accessories']
for p in reg:
    if not p['des']: continue
    k = p['id']
    if not has(k + '-front'): continue
    v = {'front': meta[k + '-front']}
    if has(k + '-back') and valid_back(k + '-front', k + '-back'): v['back'] = meta[k + '-back']
    rt = refine(p)
    if rt in ('top', 'bottom') and has(k + '-top') and has(k + '-bottom'):
        for pc in ('top', 'bottom'): v[pc] = meta[k + '-' + pc]
    add(p['cat'], p['sub'], {'id': k, 'n': p['n'], 'g': p['g'], 't': rt, 'v': v})
# order subs
for cat, subs in studio.items():
    if cat == 'Textiles & Apparel':
        studio[cat] = collections.OrderedDict(sorted(subs.items(), key=lambda kv: ORDER.index(kv[0]) if kv[0] in ORDER else 99))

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
                bundle[f"{it['id']}-{vk}"] = b64(f"/tmp/reg/sv/{it['id']}-{vk}.webp")
            ar, au = fit(it['id'], it['t'], it['v']); FITAUDIT.extend(au)
            if ar: it['ar'] = {k: ([float(x) for x in q] if q else None) for k, q in ar.items()}
            for vk, m in it['v'].items():
                it['v'][vk] = [round(x, 3) for x in m['bb']] + [1 if m['w'] else 0, m['c']]
        sz = sum(len(v) for v in bundle.values())
        if acc and accn + sz > 2600000: flush()
        acc.update(bundle); accn += sz
        co['subs'].append({'n': sub, 'b': bi, 'items': items})
    flush()
    out['cats'].append(co)
json.dump(FITAUDIT, open('/tmp/qa/fit-audit.json', 'w'), default=float)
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
            sb['ih'] = '_h|' + p['sub']; bycat[cat][sb['ih']] = subhead(SUBIMG[p['sub']])
    ph = sb.setdefault('ph', {})
    if p['n'] in ph: continue
    ph[p['n']] = [p['id'], p['g'], 1 if p['id'] in desig else 0, 1 if (p['id'] in desig and 'back' in desig[p['id']]['v']) else 0]
    bycat[cat][p['sub'] + '|' + p['n']] = b64(f"/tmp/reg/th/{p['id']}.webp")
# product order: photo products first, then listed names without a photo that are not already covered
for c in CAT['cats']:
    for sb in c['subs']:
        ph = sb.get('ph')
        if not ph: continue
        low = {k.lower() for k in ph}
        rest = [x for x in sb['p'] if x.lower() not in low]
        sb['p'] = list(ph.keys()) + rest
ci_files = {}
for i, (cat, d) in enumerate(bycat.items()):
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
