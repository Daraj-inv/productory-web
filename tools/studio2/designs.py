"""Design library -> sv-designs.js (names, categories, places) + photos/d-NN.txt (designs) + photos/dt-NN.txt (thumbnails).
Input: /tmp/lib made by library.py.  python3 tools/studio2/designs.py"""
import json, glob, re, os, base64, collections, sys
import cv2, numpy as np
from multiprocessing import Pool
R = '/home/user/productory-web/'; L = '/tmp/lib/'
CATS = [('st', 'Streetwear'), ('car', 'Cars & bikes'), ('sp', 'Sports'), ('an', 'Anime'), ('gm', 'Gaming & music'), ('cu', 'Cute'), ('fu', 'Funny'), ('ani', 'Animals'), ('fd', 'Food & coffee'), ('wo', 'Words'), ('bd', 'Badges & logos'), ('oc', 'Occasions'), ('fam', 'Family & kids'), ('zo', 'Zodiac'), ('mi', 'Minimal & art'), ('rt', 'Retro'),
 ('fl', 'Floral'), ('geo', 'Geometric'), ('her', 'Heritage'), ('gf', 'Gulf & modest'), ('lux', 'Luxury'), ('pan', 'Animal print'), ('bold', 'Bold & youth'), ('kid', 'Kids'), ('str', 'Stripes & checks'), ('tx', 'Texture & stone'), ('tro', 'Tropical'), ('pfd', 'Food'),
 ('abs', 'Abstract'), ('bot', 'Botanical'), ('land', 'Landscape'), ('awl', 'Wildlife'), ('line', 'Line art'), ('isl', 'Islamic art'), ('phot', 'Photo & still life'), ('kr', 'Kids room'), ('arch', 'Places'), ('dream', 'Dreamlike'),
 ('@eg', 'Egypt'), ('@ae', 'UAE'), ('@gc', 'Gulf'), ('@sa', 'Saudi Arabia'), ('@ma', 'Morocco'), ('@dz', 'Algeria'), ('@tn', 'Tunisia'), ('@ly', 'Libya'), ('@lv', 'Levant'), ('@tr', 'Türkiye'), ('@ir', 'Persian'), ('@in', 'India'), ('@jp', 'Japan & Korea'), ('@af', 'Africa'), ('@eu', 'Europe'), ('@am', 'Americas'), ('@as', 'China & Asia'), ('fr', 'Frames')]
NM = dict(CATS)
def num(k):
    m = re.match(r'^[a-z]+\d*x?_(\d+)', k); return int(m[1]) if m else 0
def rng(n, t):
    for a, b, c in t:
        if a <= n <= b: return c
KW_P = [('kid', r'dino|rainbow_animals|rocket|safari|sleepy|teddy|nursery|kids|tiny_|snoring|clouds_rainbow|ice_cream|toys'), ('pan', r'leopard|zebra|tiger|snake|cheetah|cowhide|dalmatian|scales'), ('pfd', r'lemon|strawberr|fruit|pizza|sushi|coffee|watermelon|banana|cherries|gourmet|croissant|sardine'), ('tro', r'tropic|palm|monstera|hibiscus|jungle|riviera'),
 ('fl', r'flor|flower|rose|peon|tulip|daisy|daisies|blossom|botanic|jasmine|magnolia|orchid|lily|fern|leaves|leaf|garden|branch|herb|meadow|eucalyptus|poppies|vine|carnation|hyacinth|ditsy|cottagecore|olive|willow|bough|sprig|breath|ginkgo'),
 ('gf', r'gulf|mashrabiya|sadu|arabesque|islamic|crescent|ramadan|lantern|talli|zellige|khayamiya|bedouin|dallah|abaya|oud|dates|pearl_div|kufic|calligraphy|andalus|iznik|girih|star_cross|strapwork|riad|marrakech'),
 ('str', r'strip|plaid|tartan|check|gingham|houndstooth|herringbone|tweed|foulard|windowpane|grid_lines|bands'), ('tx', r'marble|terrazzo|stone|texture|linen|quilt|boucl|weave|travertine|onyx|moir|woven|knit|relief|sandstone|quartz|malachite|lapis'),
 ('lux', r'baroque|damask|brocade|gold|pearl|jewel|filigree|velvet|lace|toile|chinoiserie|silk|deco|opera|crystal|jacquard|chain|ogee'), ('bold', r'graffiti|chrome|camo|skull|flame|lightning|pop|acid|glitch|race|racing|motor|skate|gam|pixel|cyber|synth|sticker|splatter|barbed|tattoo|neon|court|football|boxing|smiley|memphis|80s|y2k|manga|90s|tie_dye|vapor|track|athletic|astronaut|wolves|eagle|bold|trippy|groovy|psych'),
 ('geo', r'geomet|bauhaus|triangle|hex|dots|dot_|arches|op_art|grid|circles|squiggle|wav|shapes|diamond|star|meander|contour|checker|zigzag|houndstooth|abstract|lines|arcs|tile|lattice|rothko|topograph')]
CN = [('@eg', r'egypt|cairo|nile|pyramid|hieroglyph|mamluk|lotus_|_lotus|khayamiya|nubian|coptic|pharaon|koshar|felucca|alexandria|aswan|luxor|abu_simbel|siwa'), ('@ma', r'morocc|maroc|marrakech|berber|zellige|chefchaouen|amazigh|tifinagh|fes_|beni_ourain|riad|babouche|tagine'), ('@gc', r'gulf|sadu|bedouin|dallah|abaya|najdi|doha|kuwait|muscat|majlis|mabkhara|talli|falcon|dhow|oud|pearl_div'), ('@sa', r'riyadh|jeddah|najdi'), ('@ae', r'dubai|wind_tower|gulf_wind'), ('@lv', r'levant|palestin|tatreez|damasc|aleppo|beirut'), ('@tr', r'iznik|ottoman|suzani|istanbul|turk'), ('@ir', r'persian|paisley|boteh'), ('@in', r'jaipur|mughal|kalamkari|bandhani|kashmir|ikat'), ('@jp', r'japan|sashiko|shibori|asanoha|seigaiha|korean|bojagi|chiyogami|koi|sakura|sumi|enso|ukiyo|ronin|kintsugi|cherry_blossom_clouds'), ('@af', r'kente|mudcloth|bogolan|ndebele|ethiop|ankara|shweshwe|adire|savanna'), ('@eu', r'azulejo|scandi|hungar|greek|venet|scottish|fair_isle|delft|toile|celtic|unikko|riviera|paris|london|amalfi|italian|belgian|portug'), ('@am', r'mexic|otomi|talavera|andean|navajo|guatemal|brazil|peruv|new_york'), ('@as', r'chinese|chinoiserie|batik|polynes|tapa|auspicious')]
def cats(k, kind, b):
    n = num(k); c = []
    if kind == 'n': return ['fr']
    if kind == 'g':
        p = k.split('_')[0]
        if p == 'y4': c = ['car']
        elif p == 'y1': c = [rng(n, [(1, 8, 'car'), (9, 23, 'st'), (24, 33, 'sp'), (34, 38, 'st'), (39, 44, 'cu' if n > 40 else 'rt'), (45, 50, 'st')]), 'st']
        elif p == 'y2': c = ['st']
        elif p == 'y3': c = {'anime': ['an'], 'kawaii': ['cu', 'an'], 'gaming': ['gm'], 'esports': ['gm', 'sp'], 'fantasy': ['an'], 'sports': ['sp'], 'manga': ['an']}[k.split('_')[-1]]
        elif p == 'c1': c = ['cu', 'fd'] if n not in (1, 2, 3, 35, 39, 40) else ['cu', 'ani']
        elif p == 'c1x': c = ['cu', 'fu']
        elif p == 'c2': c = ['fu']
        elif p == 'eg1': c = ['@eg', 'mi']
        elif p == 'eg2': c = ['@eg', 'fd' if k.endswith(('_food', '_ahwa')) else 'fu' if k.endswith('_humour') else 'st']
        elif p == 'uae1': c = ['@ae', '@gc'] + (['ani'] if n in (1, 2, 10, 11, 13) else ['fd'] if n in (3, 4, 29, 30, 31, 38, 39) else ['car'] if n in (24, 27, 23) else ['mi'])
        elif p == 'd6': c = [rng(n, [(1, 35, '@eg'), (36, 55, '@ma'), (56, 70, '@dz'), (71, 85, '@tn'), (86, 95, '@ly'), (96, 100, '@ma')]), 'st' if n < 96 else 'mi']
        elif p == 'd2': c = rng(n, [(1, 10, ['@gc', 'mi']), (11, 15, ['@ma', 'mi']), (16, 30, ['wo']), (31, 40, ['an']), (41, 54, ['gm']), (55, 60, ['car']), (61, 72, ['zo']), (73, 80, ['fd']), (81, 88, ['ani']), (89, 100, ['mi'])])
        elif p == 'd3': c = rng(n, [(1, 4, ['@eg', 'mi']), (5, 5, ['@ae', 'mi']), (6, 7, ['@sa', '@gc', 'mi']), (8, 10, ['@gc', 'mi']), (11, 11, ['@ma', 'mi']), (12, 15, ['mi']), (16, 25, ['fam']), (26, 42, ['oc']), (43, 50, ['bd']), (51, 60, ['sp']), (61, 72, ['fam']), (73, 90, ['st'])])
        elif p == 'd1':
            t = k.split('_')[1]; c = {'anime': ['an'], 'ar': ['wo'], 'arabic': ['wo'], 'en': ['wo'], 'badge': ['bd'], 'egypt': ['@eg', 'st'], 'graffiti': ['st'], 'icon': ['bd'], 'minimal': ['mi'], 'retro': ['rt'], 'varsity': ['bd', 'sp'], 'y2k': ['rt', 'st']}.get(t, ['st'])
        if re.search(r'falcon|horse|camel|wolf|cat_|tiger|bear|lion|octopus|sloth|fennec|penguin|owl|panther', k) and 'ani' not in c: c.append('ani')
        if re.search(r'coffee|matcha|_tea(_|$)|koshar|shawarma|pizza', k) and 'fd' not in c: c.append('fd')
        if re.search(r'football|basketball|boxing|padel|dunk|skate|gym', k) and 'sp' not in c: c.append('sp')
        c += [x for x, r in CN if re.search(r, k) and x not in c]
    elif kind == 'p':
        c = [x for x, r in KW_P if re.search(r, k)][:3]
        if b in ('h1', 'd10') and 'her' not in c: c.insert(0, 'her')
        if b == 'd11' and 'lux' not in c: c.append('lux')
        if b == 'r3' and 'bold' not in c: c.append('bold')
        if b == 'r2' and 'gf' not in c and n > 30: c.append('gf')
        if b == 'd6':
            c = ['her', rng(n, [(1, 35, '@eg'), (36, 55, '@ma'), (56, 70, '@dz'), (71, 85, '@tn'), (86, 95, '@ly'), (96, 100, '@ma')])]
        else: c += [x for x, r in CN if re.search(r, k)]
        if not [x for x in c if x[0] != '@']: c.insert(0, 'geo')
    else:
        if b == 'd7': c = rng(n, [(1, 20, ['abs']), (21, 32, ['line']), (33, 48, ['bot']), (49, 64, ['land']), (65, 72, ['isl']), (73, 84, ['kr']), (85, 94, ['dream'])])
        elif b == 'w3': c = rng(n, [(1, 13, ['abs']), (14, 21, ['bot']), (22, 29, ['abs' if n in (22, 23, 26, 29) else 'bot']), (30, 33, ['land']), (34, 34, ['awl']), (35, 38, ['land']), (39, 42, ['awl']), (43, 45, ['land']), (46, 50, ['abs'])])
        else:
            for x, r in [('isl', r'mashrabiya|zellige|12_point|8_point|rosette|star_plaster|majlis'), ('awl', r'horse|falcon|cow|crane|leopard|stag|songbird|cat_|whale|birds'), ('line', r'monoline|line_line'), ('arch', r'courtyard|balcony|staircase|tower|door|arch|cityscape|skyline|architecture|village|wardrobe'), ('phot', r'still_life|silver_gelatin|photo|croissant|tomato|sardine|espresso|curtain'), ('dream', r'surreal|minimalism|celestial'), ('bot', r'branch|fern|palm|pampas|botanic|flor|leaf|lemon|tapestry|coral|seashell'), ('land', r'dune|horizon|mountain|desert|oasis|tree|cliff|beach|surf|pier|valley|meadow|landscape|seascape|sun|cloud|canyon|terrain|strata')]:
                if re.search(r, k): c.append(x)
            c = c[:2] or ['abs']
    c = [x for x in dict.fromkeys(c) if x]; assert c, k; return c
FIX = {'inshaallah': 'Inshallah', 'eimubarak': 'Eid Mubarak', 'eidkum': 'Eidkum', 'wingegame': 'Winged game', 'islancastle': 'Island castle', 'reoni': 'Red oni', 'ouline art': 'Oud line art', 'roboth': 'Robot', 'iced': 'Iced', 'piston crossewrenches': 'Piston and crossed wrenches', 'circuit boarbrain': 'Circuit board brain', 'offroa4x4': 'Off-road 4x4', 'headphones sounwaves': 'Headphones sound waves', 'caf racer': 'Café racer', 'alg rie': 'Algérie', 'moir$': 'Moiré', 'boucl ': 'Bouclé ', 'trompe l oeil': "trompe l'oeil", ' s mahshi': "'s mahshi", 'free ': ''}
def name(k, c, seq):
    s = re.sub(r'^(d1_(icon|en|ar|badge|pat)_|[a-z]+\d*x?_)', '', k); s = re.sub(r'^(back|h|v)_', '', s)
    s = re.sub(r'^\d+[a-f]?(_|$)', '', s); s = re.sub(r'(_[sml]|_\d+|_(anime|kawaii|gaming|esports|fantasy|sports|manga|humour|irony|satire|wholesome|relatable|clever|cool|food|ahwa|cities|characters|frames|full|back|chest|sleeve|m|l|s|ajpg))$', '', s)
    s = s.replace('pattern_', '').replace('seamless_', '').replace('ip_safe_', '').replace('_', ' ').strip()
    if len(s) < 3 or re.fullmatch(r'(anime|arabic|graffiti|minimal|retro|varsity|y2k|pattern|egypt pop|[a-f0-9 ]+)', s):
        t = NM[c[0]]; seq[t] += 1; return f'{t} {seq[t]}'
    for a, b in FIX.items(): s = re.sub(a, b, s, flags=re.I)
    return re.sub(r'\bjdm\b', 'JDM', s, flags=re.I)[0].upper() + re.sub(r'\bjdm\b', 'JDM', s, flags=re.I)[1:]
def enc(a):
    k, kind = a; im = cv2.imread(L + f'f/{k}.webp', -1); h, w = im.shape[:2]
    M, q = {'g': (820, 76), 'n': (820, 80), 'p': (768, 76), 'a': (860, 76)}[kind]
    if kind in 'pa': data = open(L + f'f/{k}.webp', 'rb').read()
    else:
        f = min(1, M / max(h, w))
        if f < 1: im = cv2.resize(im, (round(w * f), round(h * f)), interpolation=cv2.INTER_AREA)
        data = cv2.imencode('.webp', im, [cv2.IMWRITE_WEBP_QUALITY, q])[1].tobytes()
    return k, base64.b64encode(data).decode()
if __name__ == '__main__':
    M = {}
    for f in glob.glob(L + '*.json'):
        if re.search(r'd9_100_|d7_29_', f): continue   # unclothed figures: against our own no-nudity rule
        x = json.load(open(f)); assert 'err' not in x, x; M[x['key']] = x
    seq = collections.Counter(); C = {}
    for k in sorted(M, key=lambda k: (k.split('_')[0], num(k), k)): C[k] = cats(k, M[k]['kind'], M[k]['b'])
    N = {k: name(k, C[k], seq) for k in C}
    # order inside a kind: a mixed first page taken from every group, then group by group
    first = {'g': [], 'p': [], 'a': [], 'n': []}; rest = {q: [] for q in first}; order = [c for c, _ in CATS]
    for q in first:
        ks = [k for k in C if M[k]['kind'] == q]; g = collections.OrderedDict()
        for k in sorted(ks, key=lambda k: (order.index(C[k][0]), M[k]['b'], num(k))): g.setdefault(C[k][0], []).append(k)
        take = set()
        for i in range(8):
            for c, l in g.items():
                if len(first[q]) < 90 and len(l) > i * 3 + 1:
                    k = l[(i * 3 + 1)]
                    if k not in take and not re.match(r'd7_6[5-9]', k): take.add(k); first[q].append(k)
        rest[q] = [k for l in g.values() for k in l if k not in take]
    seqs = {q: first[q] + rest[q] for q in first}
    with Pool(4) as p: B = dict(p.imap_unordered(enc, [(k, M[k]['kind']) for k in C], 8))
    for f in glob.glob(R + 'photos/d-*.txt') + glob.glob(R + 'photos/dt-*.txt'): os.remove(f)
    place = {}; tp = {}
    def write(prefix, keys, get, lim, where):
        n = 0; fh = None; off = 0
        for k in keys:
            line = get(k)
            if fh is None or off + len(line) > lim:
                if fh: fh.close()
                n += 1; fh = open(R + f'photos/{prefix}-{n + base[prefix]:02d}.txt', 'w'); off = 0
            fh.write(line); where[k] = (n + base[prefix], off, len(line) - 1); off += len(line)
        if fh: fh.close()
        base[prefix] += n
    base = {'d': 0, 'dt': 0}
    for q in 'gpan':
        write('d', seqs[q], lambda k: f'{k}\tdata:image/webp;base64,{B[k]}\n', 5.6e6, place)
        write('dt', seqs[q], lambda k: f't:{k}\tdata:image/webp;base64,{base64.b64encode(open(L + f"t/{k}.webp", "rb").read()).decode()}\n', 2.6e6, tp)
    DARK = r'^c2_(2[1-5]|31|33)_|^c1x_31$'
    kinds = {q: '\n'.join('|'.join(map(str, [k, N[k], ','.join(C[k]), 'd' if M[k]['kind'] == 'g' and not M[k].get('framed') and (M[k].get('l', 128) < 62 or re.match(DARK, k)) else '', M[k]['ar'], *place[k], *tp[k]])) for k in seqs[q]) for q in 'gpan'}
    js = '/* Productory design library: made by tools/studio2/designs.py. key|name|groups|flag|height:width|file,start,length|thumbnail file,start,length */\nwindow.SVD=' + json.dumps({'cats': dict(CATS), 'kinds': kinds}, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(R + 'sv-designs.js', 'w', encoding='utf8').write(js)
    print('designs', {q: len(seqs[q]) for q in seqs}, sum(map(len, seqs.values())), base, 'index KB', len(js) // 1024)
    cc = collections.Counter((M[k]['kind'], c) for k in C for c in C[k]); print({f'{a}:{NM[c]}': n for (a, c), n in sorted(cc.items())})
