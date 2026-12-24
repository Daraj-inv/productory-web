"""Products in use (photo set 7): mask + print place for each photo -> photos/w-i.txt and /tmp/st/inuse.json, merged by worn.py.
python3 tools/studio2/inuse.py [sheet]   All coordinates are on a 400 x 536 picture of the photo."""
import cv2, glob, json, os, sys, base64, numpy as np
from multiprocessing import Pool
from worn import soft
S = '/tmp/st/7/'; R = os.path.abspath(os.path.dirname(__file__) + '/../..') + '/'
BP, BC, DD, BG, HC = 'blank-product-c-', 'blank-packaging-', 'productory-drin-', 'bags-catalogue-', 'headwear-catalo-'
MAN, WOM, USE_, HAND = 'On a man', 'On a woman', 'In use', 'In the hand'
# photo: products, label, loose outline(s) round the product, print rectangles as top left, top right, bottom left
T = {
 'hm_07': (['new-plain-bath-towel'], 'In a bathroom', [[(106, 74), (344, 74), (344, 488), (106, 488)]], [(130, 110, 320, 110, 130, 385)]), 'hm_08': (['new-plain-beach-towel'], 'On the sand', [[(76, 36), (332, 36), (332, 506), (76, 506)]], [(100, 70, 304, 70, 100, 470)]),
 'hm_09': (['new-plain-kitchen-towel'], 'In a kitchen', [[(84, 66), (318, 66), (318, 426), (84, 426)]], [(110, 100, 290, 100, 108, 390)]), 'ob_03': (['new-slim-steel-bottle'], USE_, [[(140, 80), (262, 80), (262, 480), (140, 480)]], [(156, 250, 242, 250, 156, 415)]),
 'ob_04': (['new-clear-lid-tumbler'], USE_, [[(112, 128), (124, 146), (160, 154), (210, 156), (260, 152), (288, 144), (296, 130), (296, 480), (108, 480)]], [(136, 190, 262, 190, 146, 430)]), 'ob_07': (['new-slim-matte-case'], HAND, [[(112, 90), (286, 90), (286, 426), (112, 426)]], [(140, 205, 258, 205, 140, 390)]),
 'bg_01': (['productory-blan-38'], WOM, [[(105, 288), (138, 288), (133, 176), (160, 176), (186, 285), (222, 284), (232, 472), (108, 480)]], [(142, 315, 210, 306, 129, 455)]),
 'bg_02': ([BG + 'bags-17'], MAN, [[(64, 350), (104, 350), (108, 290), (150, 270), (182, 300), (182, 352), (212, 360), (206, 500), (190, 514), (62, 500)]], [(82, 380, 196, 384, 80, 485)]),
 'bg_03': ([BG + 'bags-25'], MAN, [[(132, 180), (152, 180), (180, 224), (222, 224), (250, 182), (268, 182), (252, 240), (280, 330), (280, 408), (126, 406), (126, 320), (146, 260)]], [(152, 268, 250, 268, 152, 385)]),
 'bg_04': ([BG + 'bags-21'], MAN, [[(36, 400), (56, 360), (90, 350), (98, 330), (150, 345), (190, 350), (186, 310), (130, 176), (134, 160), (162, 160), (206, 330), (222, 380), (218, 470), (120, 470), (36, 446)]], [(58, 378, 142, 376, 58, 440)]),
 'bg_05': ([BG + 'bags-07'], WOM, [[(96, 460), (112, 364), (120, 336), (128, 356), (196, 355), (240, 178), (270, 180), (210, 370), (210, 480), (100, 478)]], [(113, 375, 194, 375, 110, 445)]),
 'bg_06': ([BG + 'bags-12'], WOM, [[(62, 262), (344, 262), (344, 472), (62, 472)]], [(108, 290, 296, 290, 108, 445)]),
 'bg_07': (['socks-collectio-01'], 'On the feet', [[(170, 256), (312, 256), (306, 460), (170, 488), (88, 470), (92, 444), (54, 442), (54, 410), (170, 370)]], [(236, 278, 290, 278, 236, 385)]),
 'bg_08': (['socks-collectio-20', 'socks-collectio-01'], 'On the feet', [[(108, 262), (182, 262), (182, 484), (96, 484), (98, 440), (128, 380)], [(216, 262), (294, 262), (278, 400), (304, 440), (304, 484), (216, 484)]], [(121, 275, 170, 275, 124, 380), (229, 275, 280, 275, 226, 380)]),
 'hd_01': ([HC + '01'], MAN, None, [(152, 68, 248, 68, 152, 116)]), 'hd_03': ([HC + '04'], MAN, None, [(152, 68, 248, 68, 152, 120)]),
 'hd_04': ([HC + '03'], MAN, None, [(152, 68, 248, 68, 152, 122)]), 'hd_05': ([HC + '02'], WOM, None, [(152, 72, 250, 72, 152, 132)]),
 'hd_06': ([HC + '18'], WOM, [[(54, 30), (346, 30), (346, 262), (290, 262), (282, 184), (118, 184), (106, 262), (54, 262)]], [(148, 62, 252, 62, 148, 120)]),
 'hd_07': ([HC + '27'], MAN, None, [(158, 90, 242, 90, 158, 134)]), 'hd_08': ([HC + '27'], WOM, None, [(155, 94, 245, 94, 155, 144)]), 'hd_09': ([HC + '16'], 'On a boy', None, [(155, 92, 245, 92, 155, 144)]),
 'hm_01': (['bedding-product-13', 'productory-drin-drink-15'], 'On a sofa', [[(80, 148), (322, 148), (322, 382), (80, 382)]], [(100, 175, 302, 175, 98, 362)]),
 'hm_02': (['bedding-product-13', 'productory-drin-drink-15'], 'On a chair', [[(40, 184), (198, 178), (216, 334), (66, 352)], [(222, 200), (364, 206), (344, 352), (200, 334)]], [(60, 212, 187, 202, 76, 330), (233, 217, 346, 222, 219, 320)]),
 'hm_03': (['bedding-product-03'], 'On a bed', [[(0, 290), (100, 270), (160, 258), (270, 272), (345, 284), (364, 290), (384, 352), (366, 372), (326, 408), (302, 514), (240, 470), (0, 400)]], [(106, 278, 312, 300, 34, 376)]),
 'hm_04': (['bedding-product-12'], 'On a bed', [[(52, 154), (350, 154), (350, 376), (52, 376)]], [(82, 186, 320, 186, 82, 350)]),
 'hm_05': (['bedding-product-18'], 'On a sofa', [[(98, 196), (372, 200), (378, 446), (66, 446), (66, 330), (98, 280)]], [(104, 214, 354, 214, 92, 424)]),
 'hm_06': (['bedding-product-19'], USE_, [[(26, 44), (372, 44), (372, 490), (26, 490)]], [(46, 66, 354, 66, 46, 470)]),
 'ob_01': (['productory-drin-drink-01', BP + 'pr-01'], USE_, [[(122, 234), (280, 234), (340, 270), (340, 390), (275, 392), (275, 432), (122, 432)]], [(135, 275, 262, 275, 135, 405)]),
 'ob_02': (['productory-drin-drink-01', BP + 'pr-01'], HAND, [[(160, 280), (176, 272), (242, 272), (242, 362), (172, 362), (164, 340)]], [(179, 290, 234, 290, 179, 347)]),
 'ob_05': ([BP + 'pr-09'], USE_, [[(100, 124), (300, 124), (300, 410), (100, 410)]], [(116, 142, 256, 142, 116, 395)]),
 'ob_06': ([BP + 'pr-15'], USE_, [[(38, 240), (370, 240), (370, 286), (38, 286)]], [(72, 259, 236, 259, 72, 277)]),
 'ob_08': (['productory-wall-02'], 'On the wall', [[(163, 76), (332, 76), (332, 314), (163, 314)]], [(165, 79, 330, 79, 165, 311)]),
 'ob_09': (['productory-wall-03'], 'On the wall', [[(126, 86), (278, 86), (278, 310), (126, 310)]], [(131, 91, 272, 91, 131, 303)]),
 'ob_10': (['packaging-comme-pk-45'], USE_, [[(124, 108), (276, 108), (276, 455), (124, 455)]], [(129, 112, 271, 112, 129, 452)]),
 'ob_11': ([BC + 'pk-02'], USE_, [[(30, 250), (152, 186), (372, 238), (372, 322), (266, 416), (30, 346)]], [(152, 200, 350, 248, 58, 254)]),
 'ob_12': ([BC + 'pk-12'], USE_, [[(66, 108), (322, 122), (340, 462), (130, 488), (62, 466)]], [(140, 302, 316, 298, 146, 455)]),
 'ob_13': ([BC + 'pk-20', 'packaging-mocku-fb-16'], USE_, [[(96, 82), (302, 82), (306, 488), (94, 488)]], [(118, 170, 284, 170, 118, 440)]),
 'ob_14': (['packaging-produ-pk-01'], HAND, [[(118, 208), (284, 208), (262, 438), (136, 438)]], [(146, 232, 258, 232, 146, 392)])}
HAT = [[(100, 26), (300, 26), (310, 236), (270, 236), (262, 186), (130, 186), (120, 236), (96, 236)]]
LINE = {'hm_03': [(0, 309), (20, 300), (46, 292), (80, 281), (101, 276), (120, 269), (128, 264), (180, 262), (260, 271), (280, 275), (318, 284), (340, 290), (352, 300), (378, 348), (374, 354), (369, 366), (360, 360), (348, 371), (339, 385), (326, 402), (314, 425), (320, 450), (307, 476), (296, 508), (292, 510), (250, 474), (236, 460), (150, 432), (0, 396)],
        'ob_09': [(131, 91), (273, 90), (274, 302), (131, 303)]}
# corners where white meets white: cut away outside the edge, or add the shaded part
NOT = {'hm_01': [(70, 140), (100, 140), (98, 157), (95, 155.5), (84.5, 155), (87, 166), (93, 180), (94, 192), (70, 200)],
       'hm_02': [(30, 170), (95, 170), (95, 192), (84, 199), (72, 198.5), (49, 193), (45, 194.5), (51, 210), (56.4, 222), (60.4, 240), (63, 250), (30, 260)],
       'hm_04': [(40, 140), (240, 140), (240, 176), (155, 176.5), (133, 175), (111, 172.5), (91, 168.5), (78, 165.7), (62, 163.5), (60, 165), (68, 208), (71, 240), (70, 270), (68, 325), (62.6, 356), (61, 367), (66, 368), (72, 366), (72, 385), (40, 385)],
       'hm_05': [(90, 190), (130, 190), (130, 200), (114.8, 207.5), (108, 209.5), (106, 213), (90, 222)],
       'ob_01': [(110, 370), (128.3, 370), (129, 408), (133, 415), (142, 418.8), (160, 422.4), (185, 424.5), (205, 425), (240, 422.5), (258, 418.8), (266, 415), (270, 409), (271, 395), (300, 395), (300, 440), (110, 440)]}
ADD = {'hd_06': [[(61, 215), (92, 185), (86, 200), (87, 215), (92, 230), (98, 240), (106, 250), (113, 257), (101, 252.5), (85, 245.5), (70, 232)], [(312, 183), (322, 195), (338, 213), (334, 232), (322, 243), (305, 254), (288, 262), (284, 263), (291, 254), (304, 240), (312, 225), (318, 215), (320, 200)]],
       'ob_11': [[(264, 324), (366, 244), (365, 323), (264, 409)]], 'ob_12': [[(81, 133), (115, 133), (118, 240), (128, 478), (71, 458), (74, 370), (76, 240)]], 'hd_08': [[(101, 228), (103, 237), (107, 244.5), (112, 248.5), (114, 240), (112, 228)]],
       'ob_01': [[(128.6, 380), (129, 408), (133, 415), (142, 418.8), (160, 422.4), (185, 424.5), (205, 425), (240, 422.5), (258, 418.8), (266, 415), (270, 409), (271, 380)]]}
def load(n):
    f = glob.glob(S + n + '*'); assert f, n; im = cv2.imread(f[0]); return im
def one(n):
    im = load(n); h, w = im.shape[:2]; k = w / 400.; poly = T[n][2] or HAT
    zone = np.zeros((h, w), np.uint8)
    for p in poly: cv2.fillPoly(zone, [np.int32(np.array(p) * k)], 1)
    f = cv2.GaussianBlur(im, (0, 0), 1.2).astype(np.int16); v = f.max(2); s = v - f.min(2)
    if n in LINE:   # the outline drawn by hand, exact to a few pixels
        e = np.zeros((h, w), np.uint8); cv2.fillPoly(e, [np.int32(np.array(LINE[n]) * k)], 1); z = np.ones((9, 9), np.uint8); zone = cv2.dilate(e, z); core = cv2.erode(e, z)
    elif n[:4] != 'ob_0' or n in ('ob_01', 'ob_03', 'ob_04', 'ob_07'):   # the whole person or thing against the backdrop, then only its white parts
        q = f'/tmp/stp/{n}.png'
        if not os.path.exists(q):
            from backs2 import prob
            cv2.imwrite(q, (prob(im).clip(0, 1) * 255).astype(np.uint8))
        core = ((cv2.imread(q, 0) > 225) & (s < 34) & (v > 118)).astype(np.uint8) & zone; core = cv2.erode(cv2.morphologyEx(core, cv2.MORPH_OPEN, np.ones((5, 5))), np.ones((3, 3)))
    else: core = zone * 0
    lo = {'ob_08': 170, 'ob_09': 200}.get(n, 0); sure = (v > 212) & (s < 26) & (zone > 0); no = ((v < 95) | (s > 70)) & (zone > 0)
    g = np.where(zone > 0, cv2.GC_PR_BGD, cv2.GC_BGD).astype(np.uint8); g[(v > 185) & (s < 34) & (zone > 0)] = cv2.GC_PR_FGD; g[sure] = cv2.GC_FGD; g[no] = cv2.GC_BGD; g[core > 0] = cv2.GC_FGD
    b = np.zeros((1, 65)); c = b.copy(); cv2.grabCut(im, g, None, b, c, 3, cv2.GC_INIT_WITH_MASK); m = ((g == 1) | (g == 3)).astype(np.uint8)
    if n in ('hm_08', 'ob_03', 'ob_04'): m = ((cv2.imread(f'/tmp/stp/{n}.png', 0) > 127) & (zone > 0)).astype(np.uint8)   # white on pale ground: the network's outline is the better one
    if lo: m &= (v > lo).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3))); q, l, st, _ = cv2.connectedComponentsWithStats(m); keep = [i for i in range(1, q) if st[i, 4] > max(300, .02 * st[1:, 4].max())]; m = np.isin(l, keep).astype(np.uint8)
    q, l, st, _ = cv2.connectedComponentsWithStats(1 - m); m[np.isin(l, [i for i in range(1, q) if st[i, 4] < 900])] = 1   # small holes
    P = lambda ps: cv2.fillPoly(np.zeros((h, w), np.uint8), [np.int32(np.array(p) * k) for p in ps], 1)
    if n in ADD: m |= P(ADD[n]) 
    if n == 'hm_04': m &= 1 - P([[(262, 150), (262, 175), (280, 173), (300, 169), (320, 165), (336, 162), (341, 163), (340, 180), (335, 205), (360, 205), (360, 150)]])
    if n in NOT: m &= 1 - cv2.erode(P([NOT[n]]), np.ones((5, 5), np.uint8))
    return n, cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.1)
def webp(a, q): return 'data:image/webp;base64,' + base64.b64encode(cv2.imencode('.webp', a, [cv2.IMWRITE_WEBP_QUALITY, q])[1]).decode()
if __name__ == '__main__':
    with Pool(4) as P: res = P.map(one, T, 2)
    if sys.argv[1:] == ['sheet']:
        C = []
        for n, m in res:
            o = load(n).astype(np.float32); a = m[..., None] * .5; o = (o * (1 - a) + np.array([60, 60, 255]) * a).astype(np.uint8); k = o.shape[1] / 400
            for r in T[n][3]: x = np.array(r).reshape(3, 2); cv2.polylines(o, [np.int32(np.array([x[0], x[1], x[1] + x[2] - x[0], x[2]]) * k)], True, (255, 120, 0), 4)
            o = cv2.resize(o, (400, 536), interpolation=cv2.INTER_AREA); cv2.putText(o, n, (4, 20), 0, .6, (0, 0, 0), 2); C.append(o)
        while len(C) % 5: C.append(C[0] * 0)
        for j in range(0, len(C), 15): cv2.imwrite(f'/tmp/w/i{j // 15}.jpg', np.vstack([np.hstack(C[i:i + 5]) for i in range(j, min(j + 15, len(C)), 5)]))
        sys.exit()
    out = []; f = ''
    for n, m in res:
        ids, lab, _, rs = T[n]; im = load(n); h, w = im.shape[:2]; k = w / 400.; y, x = np.where(m > .5)
        e = {'id': n, 'f': 'photos/w-i.txt', 'p': ids, 'l': lab, 'ge': {}, 'side': 'front', 'r': [[round(c * k / (h if i % 2 else w), 4) for i, c in enumerate(r)] for r in rs], 'box': [round(float(c), 3) for c in (x.min() / w, y.min() / h, x.max() / w, y.max() / h)]}
        if n[:3] == 'hd_' or n in ('bg_01', 'bg_02', 'bg_03', 'bg_04', 'bg_05', 'bg_06', 'ob_02'): e['hd'] = .05   # a person: the whole head stays in view
        if n in ('bg_01', 'bg_02'): e['tint'] = '#E9DDC9'   # these totes come in natural cotton
        for s, d, a in (('', webp(im, 88), ''), (':m', webp(soft(cv2.dilate((m > .5).astype(np.uint8), np.ones((3, 3), np.uint8)), im), 72), 'm')): e[a + 'o'] = len(f); f += f'{n}{s}\t{d}\n'; e[a + 'n'] = len(f) - e[a + 'o'] - 1
        out.append(e)
    open(R + 'photos/w-i.txt', 'w').write(f); json.dump(out, open('/tmp/st/inuse.json', 'w')); print(len(out), len(f) // 1024, 'KB')
