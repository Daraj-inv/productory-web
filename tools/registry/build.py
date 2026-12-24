# Builds the product registry from Mohamed's photo zips.
# Output: registry.json  [{id,n,cat,sub,g,type,des,imgs:{front:[zip,path],back:..,detail:..,top:..,bottom:..}}]
import json, re, collections, sys
sys.path.insert(0, '.')
from parse import parse, clean

Z = '/mnt/user-data/uploads/Claude/Productory Photos/'
idx = json.load(open('/tmp/zipidx.json'))

TA, FU, HC, BE, FB, HK, BM, PK, EL, MD = ('Textiles & Apparel', 'Furniture & Interiors', 'Hotel & Corporate Supplies',
    'Beauty & Personal Care', 'Food & Beverage', 'Home & Kitchen', 'Building Materials & Finishes',
    'Packaging & Printing', 'Electrical & Industrial', 'Medical & Lab')

def kw(name, table, default):
    for rx, v in table:
        if re.search(rx, name): return v
    return default

FURN = [(r'sofa|sectional|loveseat|ottoman|daybed', 'Sofas'),
        (r'outdoor|garden|sun|parasol|pergola|lounger|rattan|teak|umbrella', 'Outdoor furniture'),
        (r'kid|crib|nursery|child|school|bunk|student', 'Kids & school furniture'),
        (r'office|desk|filing|locker|conference|workstation|ergonomic|executive|meeting|reception desk', 'Office furniture'),
        (r'hotel|lobby|minibar|restaurant|luggage|banquet table|spa|bar stool|booth', 'Hotel & contract furniture'),
        (r'bed|wardrobe|drawer|mattress|nightstand|bedside|dresser|headboard|vanity', 'Bedroom'),
        (r'shelf|shelving|cabinet|bookcase|storage|sideboard|tv unit|console', 'Storage & shelving'),
        (r'table', 'Tables'),
        (r'chair|stool|bench|armchair|seat', 'Chairs & seating')]
SPORT_SWIM = r'swim|bikini|tankini|one piece|halter|burkini|rash|turban'
UNI = [(r'^hc', 'Healthcare uniforms'), (r'^(r)\d', 'Restaurant & kitchen uniforms'),
       (r'^(h|hk)\d', 'Hotel uniforms'), (r'^s\d', 'School uniforms'), (r'^(sc|x)\d', 'Security & service uniforms'),
       (r'^(cn|cl)\d', 'Workwear & safety wear'), (r'^(c|av|rt)\d', 'Corporate & office uniforms')]
UNI_WT = [(r'security|driver', 'Security & service uniforms'), (r'bellboy|doorman', 'Hotel uniforms'),
          (r'scrub', 'Healthcare uniforms'), (r'coverall|work|safety|bib overall|cleaning', 'Workwear & safety wear'),
          (r'.', 'Corporate & office uniforms')]
ELEC = [(r'oven|cooker|refrigerator|fridge|freezer|washing|air condition|dispenser|safe|steamer', 'Small appliances'), (r'breaker|socket|switch|plug|extension|meter|distribution|board', 'Electrical accessories'),
        (r'cable|wire', 'Cables & wiring'),
        (r'toaster|kettle|coffee|blender|iron|fan|heater|hair|dryer|microwave|mixer|fryer|vacuum|juicer|appliance', 'Small appliances'),
        (r'.', 'Electrical accessories')]
BUILD = [(r'wall hung|bidet|mirror|basin|toilet|tap|faucet', 'Sanitary ware & fittings'), (r'carrara|calacatta|marble|granite|onyx|travertine', 'Natural stone'), (r'concrete look|porcelain|tile', 'Tiles'), (r'floor|wall panel|ceiling|slat|column|vinyl|lvt|spc|wpc|panel', 'Flooring, walls & ceilings'), (r'cabin|modular|prefab|villa', 'Prefab & modular buildings'), (r'alumin|glass|glazing|curtain wall|window|facade|cladding panel|louvre|shower', 'Aluminium & glass'),
         (r'door|wood|parquet|laminate|deck', 'Doors & wood'),
         (r'tile|porcelain|mosaic|ceramic', 'Tiles'),
         (r'marble|granite|stone|travertine|onyx|slate|quartz|terrazzo', 'Natural stone'),
         (r'sink|basin|toilet|tap|faucet|mixer|shower|bath|sanitary|wc', 'Sanitary ware & fittings'),
         (r'paint|sealant|silicone|adhesive|chemical|coating|grout|waterproof', 'Paints & chemicals'),
         (r'steel|rebar|beam|metal|profile|mesh', 'Metal & structural'),
         (r'.', 'Construction basics')]
HOMEK = [(r'trigger spray|detergent|softener|floor cleaner|dishwasher|pods|wipes|air freshener|refill pouch|cleaner', 'Cleaning products'), (r'vase|photo frame|clock|cushion|basket|decor', 'Home decor'), (r'candle|diffuser|incense|fragrance|room spray|wax', 'Home fragrance'),
         (r'soap|dispenser|toothbrush|bath|towel', 'Bathroom accessories'),
         (r'glass|carafe|tumbler|jug', 'Glassware'),
         (r'plate|bowl|cup|saucer|mug|platter|tray|serving', 'Tableware'),
         (r'pan|pot|cookware|bak|wok|casserole', 'Cookware & bakeware'),
         (r'.', 'Kitchen tools & storage')]
PROMO = [(r'mug|bottle|tumbler|cup|flask|glass', 'Drinkware'),
         (r'notebook|planner|pen|desk|card holder|passport|diary|calendar|mouse', 'Stationery & print'),
         (r'tote|bag|umbrella|lanyard|badge|pin|keychain|cap|towel|coaster|power bank|speaker', 'Promotional items'),
         (r'.', 'Corporate gifts')]
MED = [(r'dental', 'Dental supplies'), (r'lab|tube|pipette|petri|container|slide|beaker|flask|swab test|urine|specimen|sample', 'Laboratory consumables'),
       (r'bed|wheelchair|chair|trolley|stretcher|cabinet|equipment|monitor|stand|walker|crutch', 'Medical furniture & equipment'),
       (r'orthop|brace|splint|support|cervical|knee|ankle|wrist|lumbar', 'Orthopaedic supports'),
       (r'.', 'Medical disposables')]

# (zip regex, code regex, name regex or None, category, sub or keyword table, gender-from-code, designable, studio type)
RULES = [
 ('e_commerce_apparel|shirt_back_catalog', r'^shirts', None, TA, 'Shirts', 1, 1, 'shirt'),
 ('apparel_photography_catalog_standards', r'^jackets', None, TA, 'Jackets & outerwear', 1, 1, 'jacket'),
 ('apparel_photography_catalog_standards', r'.', None, TA, 'Sweatshirts & hoodies', 1, 1, 'hoodie'),
 ('blank_dress|dress_product_catalogue_studio', r'.', r'abaya', TA, 'Abayas', 0, 1, 'abaya'),
 ('blank_dress|dress_product_catalogue_studio', r'.', r'jalabiya|daraa|kaftan|takchita|galabeya|thobe', TA, 'Modest wear', 0, 1, 'dress'),
 ('blank_dress|dress_product_catalogue_studio|t_shirt_dress|white_dress', r'.', None, TA, 'Dresses', 0, 1, 'dress'),
 ('abaya_product', r'.', None, TA, 'Abayas', 0, 1, 'abaya'),
 ('modest_fashion', r'^w', r'abaya', TA, 'Abayas', 0, 1, 'abaya'),
 ('modest_fashion', r'^w', None, TA, 'Modest wear', 0, 1, 'dress'),
 ('modest_fashion', r'^k', None, TA, 'Gulf & traditional wear', 0, 1, 'dress'),
 ('modest_fashion', r'^m', None, TA, 'Gulf & traditional wear', 0, 1, 'thobe'),
 ('modest_fashion', r'^g', None, TA, 'Gulf & traditional wear', 0, 0, 'acc'),
 ('moroccan', r'^mr', None, TA, 'Modest wear', 0, 1, 'dress'),
 ('moroccan', r'^(b|k)\d', None, TA, 'Kids & baby wear', 0, 1, 'kids'),
 ('hijab', r'.', None, TA, 'Hijabs & scarves', 0, 1, 'scarf'),
 (r'modest_swimwear_product_catalog\.zip', r'.', None, TA, 'Swimwear & burkinis', 0, 1, 'swim'),
 ('sportswear_product', r'^pajamas', None, TA, 'Sleepwear & loungewear', 1, 1, 'pjs'),
 ('sportswear_product', r'.', SPORT_SWIM, TA, 'Swimwear & burkinis', 0, 1, 'swim'),
 ('sportswear_product', r'.', None, TA, 'Sportswear & activewear', 1, 1, 'sport'),
 ('fitness_accessories_catalogue', r'.', None, TA, 'Fitness accessories', 0, 1, 'mat'),
 ('footwear', r'.', None, TA, 'Footwear', 0, 0, 'shoe'),
 ('work_footwear_hero', r'.', None, TA, 'Footwear', 0, 0, 'shoe'),
 ('uniform_catalogue', r'^(wt|ww)', UNI_WT, TA, None, 0, 1, 'uniform'),
 ('uniform_catalogue', r'.', UNI, TA, None, 0, 1, 'uniform'),
 ('bedding_product', r'.', None, TA, 'Home textiles', 0, 1, 'bedding'),
 ('textile_catalogue_photography_spec', r'.', None, TA, 'Fabrics & trims', 0, 0, 'fabric'),
 ('bags_catalogue', r'.', None, TA, 'Bags', 0, 1, 'bag'),
 ('luxury_home_textiles_catalog', r'.', [(r'bag|tote|pouch|sling|sleeve|duffel', 'Bags'), (r'.', 'Home textiles')], TA, None, 0, 1, 'bag'),
 ('headwear_catalogue', r'.', None, TA, 'Headwear', 0, 1, 'cap'),
 ('socks_collection', r'.', None, TA, 'Socks', 0, 1, 'socks'),
 ('commercial_furniture|furniture_catalogue_photography_batch', r'.', FURN, FU, None, 0, 0, 'furn'),
 ('wall_art_catalogue', r'.', None, FU, 'Wall art & prints', 0, 1, 'print'),
 ('hotel_amenities_catalogue', r'.', None, HC, 'Guest amenities', 0, 1, 'amenity'),
 ('ready_packs', r'.', None, HC, 'Ready packs', 0, 0, 'pack'),
 ('blank_product_catalogue_photography', r'.', PROMO, HC, None, 0, 1, 'promo'),
 ('productory_blank_catalogue', r'^\d', PROMO, HC, None, 0, 1, 'promo'),
 ('drinkware', r'.', PROMO, HC, None, 0, 1, 'mug'),
 ('dried_fruit', r'^df_\d', None, FB, 'Dried fruits', 0, 0, 'food'),
 ('packaging_mockup_catalogue', r'.', None, FB, 'Hotel & gift food packs', 0, 1, 'box'),
 ('home_goods_mockup|studio_product_photography', r'.', HOMEK, HK, None, 0, 0, 'home'),
 ('metal_plastic_catalogue', r'.', [(r'shelving|pallet|rack|cabinet|display|ladder|profile', 'Metal parts & fabrication'), (r'handle|hinge|lock|drawer|fitting', 'Hardware & fittings'), (r'.', 'Cookware & bakeware')], HK, None, 0, 0, 'home'),
 ('materials_catalogue_photography', r'.', [(r'crate|pallet|drum|tank|pipe|duct|junction|rubber|hose|gasket|seal|fiberglass|caps|jars|pet bottles|cosmetic|buckets|plastic food|^mp_\\d+ plastic$', 'Plastic & rubber parts'), (r'.', 'Household plastics')], HK, None, 0, 0, 'home'),
 ('building_material_catalogue', r'.', BUILD, BM, None, 0, 0, 'build'),
 ('materials_catalogue_generator', r'.', BUILD, BM, None, 0, 0, 'build'),
 ('blank_packaging_catalogue', r'.', None, PK, 'Boxes', 0, 1, 'box'),
 ('packaging_product_catalogue_generation', r'.', None, PK, 'Food service packaging', 0, 1, 'box'),
 ('packaging_commercial_print', r'.', [(r'flyer|booklet|card|poster|brochure|leaflet|catalogue|menu|sticker|label', 'Commercial printing'), (r'.', 'Protective & industrial packaging')], PK, None, 0, 1, 'print'),
 ('luxury_packaging_catalogue', r'^pl', None, PK, 'Luxury rigid boxes', 0, 1, 'box'),
 ('luxury_packaging_catalogue', r'^pf', None, PK, 'Print finishes', 0, 0, 'finish'),
 ('productory_packaging_catalogue_generation', r'.', None, PK, 'Bottles, jars & containers', 0, 1, 'bottle'),
 ('electrical_catalogue', r'.', ELEC, EL, None, 0, 0, 'elec'),
 ('lighting_catalogue', r'.', None, EL, 'Lighting', 0, 0, 'elec'),
 ('industrial_product_catalogue', r'^\d', None, EL, 'Metal parts & fabrication', 0, 0, 'part'),
 ('mobile_photography', r'.', None, EL, 'Phone cases & accessories', 0, 1, 'case'),
 ('medical_consumables|medical_supplies_catalogue', r'.', MED, MD, None, 0, 0, 'med'),
]

def gender(code):
    m = re.search(r'(?:^|_)([mwku])\d', code)
    return {'m': 'Men', 'w': 'Women', 'k': 'Kids', 'u': 'Unisex'}.get(m.group(1)) if m else ''

# vocabulary of full words (from non-truncated names) to repair truncated folder names
vocab = {'pro', 'max', 'plus', 'mini', 'set', 'kit', 'cap', 'top'}
for z, v in idx.items():
    for n in v:
        b = clean(n)
        if len(b) < 26: vocab.update(b.split('_'))

FIX = {'womensclutch': "women's clutch", 'slouchyhobobag': 'slouchy hobo bag', 'womenscrossbodybag': "women's crossbody bag",
       'minitophandlebag': 'mini top handle bag', 'womensshoulderbag': "women's shoulder bag", 'womenstotebag': "women's tote bag",
       'messengerbag': 'messenger bag', 'men s': "men's", 'women s': "women's", 'children s': "children's", 'doctor s': "doctor's",
       'tshirt': 'T-shirt', 't shirt': 'T-shirt', 'caf ': 'cafe ', 'dri fit': 'quick-dry', 'iphone': 'iPhone', 'magsafe': 'MagSafe', 'led ': 'LED ',
       'cnc ': 'CNC ', 'eva ': 'EVA ', 'pvc': 'PVC', 'a5 ': 'A5 ', 'a4': 'A4', 'a3': 'A3', 'a2 ': 'A2 ', 'fibc': 'FIBC', 'uv ': 'UV ', 'pet ': 'PET '}
def nice(name):
    s = ' ' + name + ' '
    for a, b in FIX.items(): s = s.replace(' ' + a, ' ' + b) if not a[0].isupper() else s
    s = re.sub(r'^(iphone|galaxy|google|oppo|huawei)', r'case for \1', s.strip(), flags=re.I)
    s = ' ' + s + ' '
    for a, b in FIX.items(): s = s.replace(' ' + a, ' ' + b)
    s = re.sub(r'\b(\d+) ml\b', r'\1 ml', s).strip()
    s = re.sub(r'\b(\d+)ml\b', r'\1 ml', s); s = re.sub(r'\b(\d+)oz\b', r'\1 oz', s)
    s = re.sub(r'\b(\d+)x(\d+)cm\b', r'\1 x \2 cm', s)
    s = re.sub(r'\s+wall display$', '', s)
    return s if s.startswith('iP') else s[:1].upper() + s[1:]

def pick_rule(z, code, name):
    for zr, cr, nr, cat, sub, g, des, typ in RULES:
        if not re.search(zr, z) or not re.search(cr, code): continue
        if isinstance(nr, str):
            if not re.search(nr, name): continue
            return cat, sub, g, des, typ
        if isinstance(nr, list):
            return cat, kw(code + ' ' + name, nr, None), g, des, typ
        return cat, sub, g, des, typ
    return None

VIEWPRI = {'front': 0, 'hero': 1, 's': 2, 'flat': 3, 'w': 4, 'open': 5}
prods = collections.OrderedDict()
for z, v in idx.items():
    for p in v:
        r = parse(p)
        if not r: continue
        code, nm, view, col = r
        grp = 'shirts' if re.search('e_commerce_apparel|shirt_back_catalog', z) else z
        key = grp + '|' + code
        # abayas: keep white (recolour template) as main, colour as extra
        pr = prods.setdefault(key, {'z': z, 'code': code, 'names': [], 'views': {}, 'cols': set()})
        if nm: pr['names'].append((len(clean(p)), nm, view))
        if col: pr['cols'].add(col)
        vk = view
        if col and col != 'white': vk = view + '_' + col
        if vk not in pr['views'] or (col == 'white'):
            pr['views'][vk] = [z, p + '/' + ('screen.jpeg')]
        pr.setdefault('raw', []).append((nm, view, col, z, p))

# real file names inside zip (screen.jpeg / screen.png)
import zipfile
real = {}
for z in idx:
    try:
        for n in zipfile.ZipFile(Z + z).namelist():
            if re.search(r'screen\.(jpe?g|png)$', n, re.I): real[(z, n.rsplit('/', 1)[0])] = n
    except Exception: pass

NAMEFIX = {'abaya pockets': 'abaya with pockets and cuffs', 'women s leather': "women's leather mule", 'men s leather penny': "men's leather penny loafer", 'canvas low top': 'canvas low top sneaker',
  'knit running': 'knit running sneaker', 'leather court': 'leather court sneaker', 'chunky retro': 'chunky retro trainer', 'kids hook and loop': 'kids hook and loop sneaker',
  'formal service': 'formal service shoes', 'canvas high top': 'canvas high top sneaker', 'classic bandana b': 'classic bandana', 'sports headband b': 'sports headband',
  'kids baseball cap 6 8': 'kids baseball cap (6 to 8 years)', 'toddler baseball cap 2 4': 'toddler baseball cap (2 to 4 years)', 'unisex grip socks yoga pilates b top': 'unisex grip socks for yoga and pilates',
  'golden dark': 'golden and dark raisins', 'piece burkini hijab': '2 piece burkini with swim hijab', 'girls 2 piece': 'girls 2 piece swimsuit', 'short': 'short nightgown', 'long': 'long nightgown',
  'satin look': 'satin look robe', 'women s one piece': "women's one piece swimsuit", 'serological': 'serological pipettes', 'sterilisation': 'sterilisation pouches',
  'hardcover': 'hardcover notebook', 'leather': 'leather diary', 'burger': 'burger box', 'industrial': 'industrial fabric', 'dental impression': 'dental impression trays',
  'beer glass': 'tall drinking glass', 'stainless steel frying panel': 'stainless steel frying pan', 'slim aluminium': 'slim aluminium window', 'grid aluminium': 'grid aluminium ceiling', 'aluminium': 'aluminium railing',
  'frameless glass': 'frameless glass railing', 'women s': "women's ballet flat", 'iphone 16 pro maxi': 'iphone 16 pro max', 'iphone 17 pro maxi': 'iphone 17 pro max', 'unisex toe socks five': 'unisex five toe socks',
  'baby socks anti slip dots': 'baby socks with anti-slip dots', 'rubber mats ribbed coins': 'ribbed rubber mats', 'drink 05 tall latte mug': 'tall latte mug',
  'slimbriefcase': 'slim briefcase', 'menscrossbodyslingbag': "men's crossbody sling bag", 'waistbeltbag': 'waist belt bag', 'paddedlaptopbag': 'padded laptop bag', 'laptopsleeve': 'laptop sleeve',
  'documentfolderbag': 'document folder bag', 'conferencebag': 'conference bag', 'canvastote': 'canvas tote', 'ziptotewithinnerpocket': 'zip tote with inner pocket',
  'heavycanvastotewithgusset': 'heavy canvas tote with gusset', 'jutetote': 'jute tote', 'nonwovenshoppingbag': 'non-woven shopping bag', 'foldableshoppingbagwithpouch': 'foldable shopping bag with pouch',
  'duffelgymbag': 'duffel gym bag', 'weekenderbag': 'weekender bag', 'shoebag': 'shoe bag', 'garmentbag': 'garment bag', 'drawstringgymsack': 'drawstring gym sack', 'zipcosmeticpouch': 'zip cosmetic pouch',
  'pencilcase': 'pencil case', 'insulatedlunchbag': 'insulated lunch bag', 'fabricdrawstringgiftbag': 'fabric drawstring gift bag', 'winebottlebag': 'bottle bag', 'hotellaundrybag': 'hotel laundry bag',
'spiral': 'spiral notebook', 'usb flash': 'USB flash drive', 'wireless': 'wireless charger', 'bluetooth': 'bluetooth speaker',
  'plastic': 'plastic packaging parts', 'laboratory': 'laboratory consumables set', 'a3 a2': 'A3 and A2 posters', 'slim panel': 'slim wall panel',
  'three unit modular': 'three unit modular building', 'stainless steel frying': 'stainless steel frying pan', 'stainless steel serving': 'stainless steel serving tray',
  'tool cabinet': 'tool cabinet on wheels', 'cabinet handles': 'cabinet handles and knobs', 'plastic buckets': 'plastic buckets with lids', 'plastic food': 'plastic food containers',
  'plastic caps': 'plastic caps and closures', 'champagne aluminium': 'champagne aluminium composite panel', 'matte bronze aluminium': 'matte bronze aluminium cassette',
  'two panel aluminium sliding': 'two panel aluminium sliding door', 'glass oak office': 'glass and oak office partition', 'aluminium display': 'aluminium display frame',
  'storage boxes': 'storage boxes with clip lids', 'kitchen organiser': 'kitchen organiser', 'hpl fibre cement boards': 'HPL fibre cement boards'}
AB = {1: 'Wide sleeve open abaya', 2: 'Open front abaya', 3: 'Blazer style abaya', 4: 'Belted trench abaya', 5: 'Open butterfly abaya', 6: 'Wrap abaya',
      7: 'Oversized minimal abaya', 8: 'Pleated abaya', 9: 'Abaya with pockets and cuffs', 10: 'Linen summer abaya', 11: 'Two-layer chiffon abaya',
      12: 'Sleeveless inner dress', 13: 'Embroidered abaya', 14: 'Bisht-style abaya'}
out = []
skipped = collections.Counter()
for key, pr in prods.items():
    pri = {'front': 0, 'hero': 1, 's': 2, 'back': 3, 'flat': 2}
    hn = [r[0] for r in pr.get('raw', []) if r[1] == 'hero']
    if hn and not any(r[1] == 'front' and r[0] == hn[0] for r in pr.get('raw', [])):
        for rn, rv, rc, rz, rp in pr.get('raw', []):
            if rv == 'front' and rn.startswith(hn[0] + ' ') and 'front' in pr['views'] and pr['views']['front'][1].startswith(rp + '/'):
                pr['views']['detail'] = pr['views'].pop('front')
                pr['names'] = [x for x in pr['names'] if x[1] != rn]
    names = sorted(pr['names'], key=lambda x: (pri.get(x[2], 5), len(x[1])))
    nm = ''
    for ln, n, _v in names:
        n2 = n
        if ln >= 26 and n2 not in NAMEFIX:
            t = n.split(' ')
            if len(t) > 1 and t[-1] not in vocab:
                cand = sorted(w for w in vocab if w.startswith(t[-1]) and len(w) > len(t[-1]))
                if len(t[-1]) >= 4 and cand: t[-1] = min(cand, key=len)
                else: t = t[:-1]
            while len(t) > 1 and t[-1] in ('on', 'and', 'with', 'of', 'for', 'the', 'in', 'a'): t = t[:-1]
            n2 = ' '.join(t)
            n2 = NAMEFIX.get(n2, n2)
        n2 = NAMEFIX.get(n2, n2)
        if n2 in ('top', 'bottom', 'catalogue', 'hero'): continue
        nm = n2; break
    code = pr['code']
    if 'abaya_product' in pr['z']:
        nm = AB.get(int(code.split('_')[1]), 'Abaya')
    if not nm: skipped['noname:' + pr['z'][:30]] += 1; continue
    r = pick_rule(pr['z'], code, nm)
    if not r: skipped['norule:' + pr['z'][:30]] += 1; continue
    cat, sub, g, des, typ = r
    if not sub: skipped['nosub'] += 1; continue
    base = names[0][1] if names else ''
    for rn, rv, rc, rz, rp in pr.get('raw', []):
        if rv == 'front' and base and rn != base and rn.startswith(base + ' '):
            suf = rn[len(base) + 1:]
            v2 = 'bottom' if re.search(r'trousers|pants|skirt|bottom', suf) else 'top' if re.search(r'^(jacket|blazer|top|polo|shirt|tunic)$', suf) else 'detail'
            if v2 not in pr['views'] or v2 == 'detail' and 'detail' in pr['views'] and False: pr['views'][v2] = [rz, rp + '/screen.jpeg']
            if 'front' in pr['views'] and pr['views']['front'][1].startswith(rp + '/'):
                for rn2, rv2, rc2, rz2, rp2 in pr['raw']:
                    if rn2 == base and rv2 == 'front': pr['views']['front'] = [rz2, rp2 + '/screen.jpeg']; break
    imgs = {}
    for vk, (z, p) in pr['views'].items():
        d = p.rsplit('/', 1)[0]
        if (z, d) in real: imgs[vk] = [z, real[(z, d)]]
    if 'front' not in imgs:
        for alt in ('hero', 's', 'flat', 'w', 'open', 'top', 'c', 'side', 'detail', 'back'):
            if alt in imgs: imgs['front'] = imgs[alt]; break
    if 'front' not in imgs: skipped['nofront'] += 1; continue
    out.append({'id': re.sub(r'[^a-z0-9]+', '-', (pr['z'][7:22] + '-' + code).lower()).strip('-'),
                'n': nice(nm), 'cat': cat, 'sub': sub, 'g': gender(code) if g else '', 'type': typ, 'des': des,
                'cols': sorted(pr['cols']), 'imgs': imgs})
SUBCAT = {'Metal parts & fabrication': EL, 'Plastic & rubber parts': EL, 'Hardware & fittings': BM}
for p in out: p['cat'] = SUBCAT.get(p['sub'], p['cat'])
# de-duplicate identical names within the same sub (keep first, they are the same product shot twice)
def dkey(p):
    w = [x for x in re.sub(r'[^a-z0-9]+', ' ', p['n'].lower()).split() if x not in ('with', 'and', 'the', 'a')]
    return (p['sub'], ' '.join(w))
seen = {}; final = []
for p in sorted(out, key=lambda p: -len(p['imgs'])):
    k = dkey(p)
    if k in seen and (not p['g'] or not seen[k] or p['g'] == seen[k]): skipped['dup'] += 1; continue
    seen[k] = p['g']; final.append(p)
order = {id(p): i for i, p in enumerate(out)}
final.sort(key=lambda p: order[id(p)])
json.dump(final, open('registry.json', 'w'), indent=0)
c = collections.Counter((p['cat'], p['sub']) for p in final)
for k, v in sorted(c.items()): print(v, k)
print('total', len(final), 'designable', sum(p['des'] for p in final), 'with back', sum('back' in p['imgs'] for p in final))
print(skipped)
