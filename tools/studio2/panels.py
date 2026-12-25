"""25 Dec 2026, photo set STUDIO 20: 26 white products, most of them sewn from panels that can each have their own colour.
python3 panels.py cut [code ...]   python3 panels.py add   python3 panels.py geo [sheet] (writes photos/p-20.txt)   then: legs.py, build.py
Photos: /mnt/project-files/photos/studio-sets/18-20/STUDIO20.zip, unpacked to /tmp/new5/20 as s20_NNf_*.jpg and s20_NNb_*.jpg"""
import sys, os, re, glob, json, base64, cv2, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
R = '/home/user/productory-web/'
C, SP, HO = 'Clothing', 'Sleepwear & loungewear', 'Wall art & decor'
TS, SH, SW, JK, TR = 'T-shirts & polos', 'Shirts & blouses', 'Sweatshirts & hoodies', 'Jackets & coats', 'Trousers & shorts'
# code: number of the photo, name, Arabic, category, shelf, type, gender
N = {
 'overshirt': (1, 'Half and half overshirt', 'قميص خارجي من نصفين', C, SH, 'top', 'Men'),
 'side-shirt': (2, 'Short sleeve shirt with side panel', 'قميص بأكمام قصيرة وقطعة جانبية', C, SH, 'top', 'Men'),
 'yoke-jacket': (3, 'Hooded zip jacket with shoulder panel', 'جاكيت بسحاب وغطاء رأس وقطعة على الكتفين', C, JK, 'top', 'Men'),
 'patchwork-jacket': (4, 'Patchwork jacket', 'جاكيت بقطع متجاورة', C, JK, 'top', 'Men'),
 'biker-jacket': (5, 'Asymmetric zip jacket', 'جاكيت بسحاب مائل', C, JK, 'top', 'Women'),
 'jean-jacket': (6, 'Cropped jean jacket with panels', 'جاكيت جينز قصير بقطع', C, JK, 'top', 'Women'),
 'curved-tee': (7, 'Oversized T-shirt with curved panels', 'تيشيرت واسع بقطع منحنية', C, TS, 'top', 'Unisex'),
 'rugby-sweatshirt': (8, 'Rugby collar sweatshirt', 'سويت شيرت بياقة رجبي', C, SW, 'top', 'Unisex'),
 'knit-polo': (9, 'Knitted half zip polo', 'بولو تريكو بنصف سحاب', C, TS, 'top', 'Men'),
 'collar-polo': (10, 'Polo with contrast collar', 'بولو بياقة بلون مختلف', C, TS, 'top', 'Men'),
 'knit-jumper': (11, 'Patchwork knit jumper', 'بلوفر تريكو بقطع متجاورة', C, SW, 'top', 'Unisex'),
 'side-trousers': (12, 'Wide leg trousers with side panel', 'بنطلون واسع بقطعة جانبية', C, TR, 'bottom', 'Women'),
 'side-joggers': (13, 'Joggers with side panel', 'بنطلون جوغر بقطعة جانبية', C, TR, 'bottom', 'Men'),
 'long-jacket': (14, 'Collarless long open jacket', 'جاكيت طويل مفتوح بدون ياقة', C, JK, 'top', 'Women'),
 'crop-top': (15, 'Cropped sleeveless top', 'توب قصير بدون أكمام', C, TS, 'top', 'Women'),
 'straight-trousers': (16, 'High waist straight trousers', 'بنطلون مستقيم بخصر عالٍ', C, TR, 'bottom', 'Women'),
 'linen-robe': (17, 'Linen kimono robe with border', 'روب كيمونو كتان بحافة', C, SP, 'top', 'Women'),
 'linen-trousers': (18, 'Wide linen trousers', 'بنطلون كتان واسع', C, TR, 'bottom', 'Women'),
 'ruffle-camisole': (19, 'Ruffle camisole top', 'توب بحمالات رفيعة وكشكش', C, SP, 'top', 'Women'),
 'ruffle-shorts': (20, 'Ruffle pyjama shorts', 'شورت بيجاما بكشكش', C, SP, 'bottom', 'Women'),
 'shoulder-blouse': (21, 'Off shoulder linen blouse', 'بلوزة كتان مكشوفة الكتفين', C, SH, 'top', 'Women'),
 'linen-shorts': (22, 'Linen drawstring shorts', 'شورت كتان برباط', C, TR, 'bottom', 'Women'),
 'lace-tank': (23, 'Ribbed tank top with lace trim', 'توب مضلع بدون أكمام بحافة دانتيل', C, TS, 'top', 'Women'),
 'satin-trousers': (24, 'Satin pyjama trousers', 'بنطلون بيجاما ساتان', C, SP, 'bottom', 'Women'),
 'eye-mask': (25, 'Satin eye mask', 'قناع نوم ساتان', C, SP, 'flat', ''),
 'large-canvas': (26, 'Large framed canvas 60 x 90 cm', 'لوحة قماش كبيرة بإطار 60 × 90 سم', HO, 'Wall art & prints', 'print', '')}
views = lambda c: ('front',) if N[c][0] > 24 else ('front', 'back')
def do(code):
    from backs2 import cut, white
    from newprods import save
    v = {}
    for view in views(code):
        im = cv2.imread(glob.glob(f'/tmp/new5/20/s20_{N[code][0]:02d}{view[0]}_*.jpg')[0]); m = cut(im); w, ok = white(im, m) if code != 'large-canvas' else (im, 1)
        if code != 'large-canvas':   # the blue backdrop still showing between the legs or under an arm
            q = cv2.GaussianBlur(w, (0, 0), 1.5).astype(int); b = ((q[..., 0] - q[..., 2] > 13) & (m > .02)).astype(np.uint8); n, l, s, _ = cv2.connectedComponentsWithStats(b)
            for i in range(1, n):
                if s[i, 4] > 60: m[cv2.dilate((l == i).astype(np.uint8), np.ones((5, 5))) > 0] = 0
            n, l, s, _ = cv2.connectedComponentsWithStats((m > .5).astype(np.uint8))
            for i in range(1, n):
                if s[i, 4] < 4000: m[l == i] = 0
        v[view] = save(w, m, f'pan-{code}-{view}', 1)
    return v
if __name__ == '__main__' and sys.argv[1] == 'cut':
    F = '/tmp/st/panels.json'; V = json.load(open(F)) if os.path.exists(F) else {}
    for c in sys.argv[2:] or N: V[c] = do(c); print(c, V[c], flush=True); json.dump(V, open(F, 'w'))
