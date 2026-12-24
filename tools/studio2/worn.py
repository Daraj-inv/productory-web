"""Worn photos (zips STUDIO 1-5, unpacked to /tmp/st/1..5; wf = STUDIO 11, whole people from head to shoes, made 900 x 1200 in /tmp/st/8) -> photos/w-<set>.txt + part of sv2-worn.js.
masks: who is in the photo (isnet) minus skin, hair, dark or grey clothes and shoes = the white garment the design goes on.
python3 worn.py            masks, shapes, packs
python3 worn.py sheet      only a contact sheet of the masks in /tmp/w/worn-*.jpg"""
import sys, os, re, glob, json, base64, cv2, numpy as np
from multiprocessing import Pool
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geom import shape, SLEEVELESS
R = '/home/user/productory-web/'; DIR = {'wm': 1, 'ww': 2, 'wk': 3, 'wg': 4, 'wu': 5, 'wf': 8}
A, J, SH, SP, U, PJ, MF, MM, AB, WD, BD, DP, HJ = 'apparel-photogr-', 'apparel-photogr-jackets-', 'e-commerce-appa-shirts-', 'sportswear-prod-', 'uniform-catalog-', 'sportswear-prod-pajamas-', 'modest-fashion-', 'moroccan-modest-', 'abaya-product-c-ab-', 'white-dress-cat-', 'blank-dress-pro-dr-', 'dress-product-c-dr-', 'hijab-e-commerc-'
# photo: products of the same cut
USE = {'wm_01': ['tee-m1', 'tee-u1'], 'wm_02': ['tee-m2'], 'wm_03': ['tee-m3'], 'wm_04': ['tee-m4'], 'wm_05': ['tee-m5'], 'wm_06': ['tee-m7'], 'wm_07': ['tee-m8', 'tee-u3'], 'wm_08': ['tee-m9'], 'wm_09': ['tee-u2', 'tee-u7'], 'wm_10': ['tee-u5'],
 'wm_11': [A+'m1', A+'m6', A+'u1'], 'wm_12': [A+'m3'], 'wm_13': [A+'m2'], 'wm_14': [A+'m4', A+'u2'], 'wm_15': [A+'m5'], 'wm_16': [J+'m1'], 'wm_17': [J+'m2'], 'wm_18': [J+'m5'], 'wm_19': [J+'m3'], 'wm_20': [J+'m6'], 'wm_21': [SH+'m1', SH+'m3', SH+'m7', SH+'m11', SH+'u1'], 'wm_22': [SH+'m4'], 'wm_23': [SH+'m9'], 'wm_24': [SP+'m7'], 'wm_25': [PJ+'m1'],
 'ww_01': ['tee-w1'], 'ww_02': ['tee-w2'], 'ww_03': ['tee-w3'], 'ww_04': ['tee-w4'], 'ww_05': ['tee-w5'], 'ww_06': ['tee-w6'], 'ww_07': ['tee-w7'], 'ww_08': ['tee-w8'], 'ww_09': ['tee-w11'], 'ww_10': [A+'w1', A+'u1'], 'ww_11': [A+'w2'], 'ww_12': [A+'w3'], 'ww_13': [A+'w4', A+'u2'], 'ww_14': [A+'w6'], 'ww_15': [J+'w1'], 'ww_16': [J+'w2'], 'ww_17': [J+'w3'], 'ww_18': [SH+'w1'], 'ww_19': [SH+'w14'], 'ww_20': [SH+'w2'], 'ww_21': [DP+'01'], 'ww_22': [BD+'11'], 'ww_23': [BD+'09', DP+'13'], 'ww_24': [BD+'35'], 'ww_25': [PJ+'w1'],
 'wk_01': ['tee-k1'], 'wk_02': ['tee-k2'], 'wk_03': ['tee-k3'], 'wk_04': [A+'k1'], 'wk_05': [A+'k2'], 'wk_06': [A+'k3'], 'wk_07': [J+'k1'], 'wk_08': [MM+'k5'], 'wk_09': [PJ+'k1'], 'wk_10': [SH+'k3', SH+'k2'], 'wk_11': [MM+'k6'], 'wk_12': [MF+'k1'], 'wk_13': ['tee-k1'], 'wk_14': ['tee-k2'], 'wk_15': ['tee-k3'], 'wk_16': [A+'k1'], 'wk_17': [A+'k3'], 'wk_18': [J+'k2'], 'wk_19': [MM+'k5'], 'wk_20': [PJ+'k1'], 'wk_21': [MM+'k1', BD+'40'], 'wk_22': [MM+'k3'], 'wk_23': [MM+'k4'], 'wk_24': [U+'s3'], 'wk_25': [MF+'k2'],
 'wg_01': [AB+'01', WD+'28'], 'wg_02': [AB+'02', WD+'27'], 'wg_03': [AB+'03', WD+'30'], 'wg_04': [AB+'04', WD+'29'], 'wg_05': [AB+'05'], 'wg_06': [AB+'12'], 'wg_07': ['tee-w9'], 'wg_08': [SH+'w17'], 'wg_09': [A+'w8'], 'wg_10': [BD+'31', MF+'w15'], 'wg_11': [BD+'32'], 'wg_12': [MF+'w14', WD+'31'], 'wg_13': [MF+'w16'], 'wg_14': [MF+'w17'], 'wg_15': [PJ+'w8'], 'wg_16': [U+'hc5'], 'wg_17': [SP+'t6'], 'wg_18': [SP+'b1', SP+'b2-2'], 'wg_19': [HJ+'04', HJ+'01'], 'wg_20': [HJ+'02'], 'wg_21': [HJ+'05'], 'wg_22': [MF+'m1b'], 'wg_23': [MF+'m1a'], 'wg_24': [MF+'m2', WD+'37'], 'wg_25': [MF+'m3', MM+'mr8'],
 'wu_01': [U+'r1'], 'wu_02': [U+'r6', U+'hk7'], 'wu_03': [U+'r5'], 'wu_04': [U+'hc1', U+'ww10'], 'wu_05': [U+'hc3'], 'wu_06': [SH+'u3', SH+'m2'], 'wu_07': [U+'cn4', U+'ww6'], 'wu_08': [U+'ww3'], 'wu_09': [U+'x1'], 'wu_10': [U+'ww4'], 'wu_11': [SP+'u3'], 'wu_12': [SP+'m4'], 'wu_13': [SP+'m5'], 'wu_14': [SP+'j2'], 'wu_15': [SP+'u2'], 'wu_16': [U+'h5'], 'wu_17': [U+'hc4'], 'wu_18': [U+'r8'], 'wu_19': [U+'wt6'], 'wu_20': [SH+'w19'], 'wu_21': [U+'hc2'], 'wu_22': [SP+'w1'], 'wu_23': [SP+'w8', SP+'t5'], 'wu_25': [SP+'u2']}
# looked at side by side with every product photo: only a product of the same cut may show a worn photo
USE.update({'wm_09': ['tee-u2'], 'wk_01': ['tee-k1', SP+'k2'], 'wk_13': ['tee-k1', SP+'k2'], 'ww_18': [SH+'w1', SH+'w19'], 'ww_20': [SH+'w13'], 'ww_23': [DP+'13'],
 'wg_01': [WD+'28'], 'wg_03': [WD+'30'], 'wg_04': [AB+'01', WD+'27'], 'wg_10': [BD+'31', BD+'35', MF+'w15'], 'wg_12': [MF+'w14', WD+'31', MM+'mr6'], 'wg_15': [PJ+'w8', U+'hc5', U+'hk3'], 'wg_18': [SP+'b7', SP+'b18'],
 'wu_02': [U+'r6'], 'wu_06': [SH+'u3', SH+'m2', SH+'m14'], 'wu_07': [U+'cn4'], 'wu_11': [SP+'u3', SP+'j9'], 'wu_14': [SP+'j1'], 'wu_17': [U+'ww11'], 'wu_18': [U+'r5'], 'wu_21': [U+'hc1', U+'ww10']})
NEW = {'ww_22': 'skater-tee-dress', 'ww_24': 'maxi-tee-dress', 'wg_02': 'straight-open-abaya', 'wg_05': 'belted-abaya', 'wg_06': 'kaftan-abaya', 'wg_14': 'prayer-hood', 'wg_16': 'long-scrub-top', 'wg_17': 'long-sport-top',
 'wg_26': 'embroidered-abaya', 'wg_27': 'cape-abaya', 'wg_28': 'oversized-abaya', 'wg_29': 'closed-butterfly', 'wg_30': 'abaya-shayla',   # STUDIO 9
 'wu_08': 'coverall-buttoned', 'wu_10': 'zip-work-jacket', 'wu_12': 'crew-football', 'wu_13': 'mesh-basketball', 'wu_20': 'women-34-shirt'}   # products of newprods.py
USE.update({k: ['new-' + v] for k, v in NEW.items()})
# STUDIO 11: 10 men, 10 women, 2 boys, 3 girls, first in the list of every product of the same cut
USE = {'wf_01': ['tee-m1', 'tee-u1', 'tee-u2'], 'wf_02': ['tee-m4'], 'wf_03': ['tee-m3'], 'wf_04': ['tee-m8', 'tee-u3'], 'wf_05': [A+'m1', A+'m6', A+'u1'], 'wf_06': [A+'m3'], 'wf_07': [A+'m2'], 'wf_08': [A+'m4', A+'u2'], 'wf_09': [J+'m1'], 'wf_10': USE['wm_21'],
 'wf_11': ['tee-w1'], 'wf_12': ['tee-w5'], 'wf_13': ['tee-w4'], 'wf_14': ['tee-w8'], 'wf_15': [A+'w1', A+'u1'], 'wf_16': [A+'w3'], 'wf_17': [A+'w4', A+'u2'], 'wf_18': [A+'w6'], 'wf_19': [J+'w2'], 'wf_20': [SH+'w1'],
 'wf_21': ['tee-k1', SP+'k2'], 'wf_22': [A+'k1'], 'wf_23': ['tee-k1', SP+'k2'], 'wf_24': ['tee-k3'], 'wf_25': [A+'k1']} | USE
fam = lambda k: k[:2] if k[:2] != 'wf' else 'wm' if int(k[3:5]) < 11 else 'ww' if int(k[3:5]) < 21 else 'wk'
# line between top and bottom, and end of the garment above the shoes: (front, back) in px of the 1200 px photo
SPLIT = {'wm_25': (655, 655), 'ww_25': (645, 655), 'wk_08': (680, 690), 'wk_09': (678, 690), 'wk_11': (655, 665), 'wk_19': (658, 655), 'wk_20': (668, 678), 'wg_15': (760, 762), 'wg_16': (792, 803), 'wg_17': (740, 745), 'wg_18': (805, 805), 'wu_04': (648, 655), 'wu_12': (650, 660), 'wu_13': (660, 668), 'wu_15': (620, 622), 'wu_16': (660, 660), 'wu_17': (660, 660), 'wu_19': (638, 645), 'wu_21': (640, 645), 'wu_25': (605, 610)}
END = {'wf_22': (690, 684), 'wm_24': (1072, 1085), 'wm_25': (1097, 1122), 'ww_25': (1100, 1120), 'wk_08': (1075, 1085), 'wk_09': (1090, 1120), 'wk_11': (850, 850), 'wk_12': (1088, 1100), 'wk_19': (1055, 1070), 'wk_20': (1080, 1122), 'wk_22': (1104, 1100), 'wk_23': (1078, 1105), 'wk_25': (1118, 1113), 'wg_01': (1130, 1135), 'wg_02': (1130, 1140), 'wg_03': (1140, 1145), 'wg_04': (1130, 1138), 'wg_05': (1125, 1132), 'wg_06': (1140, 1143), 'wg_10': (1125, 1128), 'wg_11': (1140, 1145), 'wg_12': (1138, 1145), 'wg_14': (1130, 1138), 'wg_15': (1120, 1135), 'wg_16': (1120, 1120), 'wg_17': (1105, 1118), 'wg_18': (1112, 1122), 'wg_22': (1125, 1132), 'wg_23': (1122, 1135), 'wg_24': (1125, 1148), 'wg_25': (1118, 1130), 'wg_26': (1080, 1083), 'wg_27': (1082, 1085), 'wg_28': (1081, 1085), 'wg_29': (1081, 1085), 'wg_30': (1079, 1090), 'wu_04': (1115, 1130), 'wu_12': (850, 850), 'wu_13': (900, 900), 'wu_15': (1100, 1113), 'wu_16': (1108, 1125), 'wu_17': (1110, 1125), 'wu_19': (1112, 1125), 'wu_21': (1110, 1122), 'wu_25': (1095, 1130)}
# grey clothes worn with the white product: strokes on them
SCARF = [[(395, 95), (500, 95), (500, 240), (395, 240)], [(408, 255), (470, 250), (512, 266), (530, 279), (518, 284), (485, 293), (450, 298), (420, 293), (399, 284), (394, 274)]]; SCARF_B = [[(395, 95), (495, 95), (495, 240), (395, 240)], [(418, 240), (480, 240), (472, 260), (425, 260)]]
SMALL = [SCARF[0], [(418, 242), (478, 242), (450, 270)]]; bar = lambda x0, y0, x1, y1, w=9: [(x0 - w, y0), (x0 + w, y0), (x1 + w, y1), (x1 - w, y1)]
GREY = {f'wg_{i:02d}': (SCARF, SCARF_B) for i in (1, 2, 3, 4, 5, 6, 7, 10, 11, 12, 15, 16, 17, 26, 27, 28, 29)} | {'wg_08': (SMALL, SCARF_B[:1]), 'wg_09': (SMALL, SCARF_B[:1]), 'wg_13': (SMALL, SCARF_B[:1])}
GREY['wg_16'] = (SCARF + [[(440, 300), (462, 300), (452, 325)], bar(335, 465, 332, 640), bar(570, 465, 578, 630)], SCARF_B + [bar(325, 465, 330, 640), bar(597, 465, 604, 640)])
GREY['wk_24'] = ([bar(333, 390, 322, 650), bar(568, 400, 580, 650), [(420, 300), (475, 300), (470, 330), (425, 330)]], [bar(324, 380, 318, 650), bar(577, 380, 584, 650), [(415, 285), (480, 285), (480, 298), (415, 298)]])
# parts cut out or kept by hand
CUT = {'wg_02f': [(420, 300), (430, 340), (438, 400), (440, 450), (442, 600), (443, 700), (443, 800), (441, 900), (441, 1000), (439, 1110), (439, 1180), (474, 1180), (473, 1110), (471, 1000), (470, 900), (468, 800), (468, 600), (469, 450), (471, 400), (474, 370), (481, 330), (486, 300), (486, 270), (420, 270)],
 'wg_04f': [(419, 300), (427, 350), (433, 400), (441, 500), (444, 600), (445, 700), (444, 800), (442, 900), (441, 1000), (438, 1110), (438, 1180), (467, 1180), (466, 1110), (463, 1000), (461, 900), (460, 800), (460, 700), (461, 600), (463, 500), (466, 450), (470, 400), (475, 350), (485, 300), (485, 270), (419, 270)],
 'wu_19f': [(418, 230), (420, 267), (425, 300), (430, 330), (437, 370), (444, 400), (449, 420), (454, 438), (459, 420), (464, 400), (472, 370), (479, 330), (486, 300), (489, 280), (492, 260), (493, 230)],
 'wg_22f': [(380, 60), (560, 60), (532, 268), (498, 252), (494, 245), (413, 250), (412, 266), (408, 300), (386, 390), (364, 458), (350, 440), (328, 385), (292, 325), (300, 298), (355, 250)], 'wg_22b': [(370, 60), (560, 60), (556, 288), (500, 284), (450, 268), (400, 262), (380, 200)]}
CUT['wg_27f'] = [(408, 296), (414, 335), (420, 390), (425, 450), (429, 520), (431, 600), (432, 700), (432, 850), (430, 930), (428, 1010), (426, 1110), (470, 1110), (470, 1040), (472, 990), (471, 930), (469, 850), (469, 740), (469, 600), (470, 520), (472, 450), (476, 390), (481, 345), (488, 300), (488, 270), (408, 270)]
CUT['wg_26b'] = [(366, 275), (372, 271), (394, 252), (395, 185), (505, 185), (500, 250), (518, 268), (490, 276), (450, 288), (430, 286), (400, 280)]; CUT['wg_27b'] = [(388, 268), (395, 240), (395, 185), (505, 185), (500, 250), (503, 266), (482, 268), (460, 276), (425, 273)]; CUT['wg_28b'] = [(390, 266), (395, 185), (505, 185), (500, 250), (502, 267), (460, 272), (412, 269)]
CUT['wu_05f'] = [(409, 215), (406, 247), (419, 283), (435, 327), (449, 369), (453, 361), (468, 322), (485, 283), (497, 249), (499, 215)]
CUT['wg_03b'] = [(395, 185), (430, 185), (430, 275), (412, 272), (388, 268), (400, 255), (407, 245)]
CUT['wg_16f'] = [(541, 453), (565, 444), (582, 437), (640, 420), (640, 565), (551, 565), (545, 500)]; CUT['wg_16b'] = [(544, 452), (590, 438), (640, 420), (640, 565), (550, 565), (546, 500)]
CUT['wf_07f'] = [(270 + x / 2, 192 + y / 2) for x, y in [(290, 140), (300, 158), (325, 166), (360, 169), (412, 154), (408, 182), (374, 225), (363, 236), (347, 208), (318, 182)]]   # the T-shirt under the open zip
CUT['wf_20b'] = [(497, 511), (536, 511), (536, 531), (497, 531)]
SHOES = {'wm_25b': [[(320, 1095), (341, 1095), (345, 1115), (355, 1136), (355, 1160), (320, 1160)], [(566, 1095), (600, 1095), (600, 1160), (548, 1160), (548, 1138), (560, 1118)]],
 'wk_09b': [[(320, 1080), (341, 1080), (344, 1105), (352, 1128), (352, 1160), (320, 1160)], [(564, 1088), (620, 1088), (620, 1160), (553, 1160), (553, 1130), (562, 1110)]],
 'wk_20b': [[(340, 1082), (364, 1082), (369, 1100), (384, 1131), (384, 1160), (340, 1160)], [(542, 1082), (575, 1082), (575, 1160), (526, 1160), (526, 1133), (538, 1105)]],
 'wg_22b': [[(546, 1145), (562, 1134), (580, 1121), (620, 1100), (620, 1170), (546, 1170)]],
 'wg_24b': [[(320, 1112), (331, 1120), (367, 1140), (404, 1144), (404, 1175), (320, 1175)], [(504, 1150), (550, 1141), (578, 1133), (600, 1125), (600, 1175), (504, 1175)]]}
ADD = {'wm_10f': [(255, 495), (268, 495), (300, 565), (298, 600), (288, 632), (281, 665), (272, 665), (262, 560)], 'wg_07f': [(328, 712), (340, 712), (340, 728), (328, 728)]}
HEM = {'wu_19f': [(370, 638), (406, 638), (433, 629), (443, 613), (449, 584), (454, 550), (459, 584), (465, 613), (477, 631), (490, 639), (520, 640)]}   # hem drawn by hand
KEEP = {'wu_02f': [(344, 519), (555, 519), (566, 600), (582, 700), (596, 800), (612, 960), (298, 960), (312, 800), (322, 700), (333, 600)]}
def load(n):
    f = glob.glob(f"/tmp/st/{DIR[n[:2]]}/{n}_*.jpg")[0]; im = cv2.imread(f); q = '/tmp/stp/' + os.path.basename(f)[:-4] + '.png'
    if not os.path.exists(q):
        from backs2 import prob
        cv2.imwrite(q, (prob(im).clip(0, 1) * 255).astype(np.uint8))
    return im, cv2.imread(q, 0) / 255.
def seam(im, m, y, r=16):
    """the dark line of a hem near y, for every column of the picture"""
    L = cv2.GaussianBlur(im, (0, 0), 1).max(2).astype(np.float32); y0 = y - r; B = L[y0:y + r + 1]; q = m[y0:y + r + 1] > 0
    g = cv2.Sobel(L, cv2.CV_32F, 0, 1, ksize=3)[y0:y + r + 1]; C = B * 1.0 + np.minimum(g, 0) * .25; C[~q] = np.median(B[q]) if q.any() else 200
    C += abs(np.arange(-r, r + 1))[:, None] * .4; D = C.copy(); P = np.zeros(D.shape, int)
    for x in range(1, D.shape[1]):
        a = np.stack([np.r_[1e9, D[:-1, x - 1]] + 4, D[:, x - 1], np.r_[D[1:, x - 1], 1e9] + 4]); P[:, x] = a.argmin(0) - 1; D[:, x] += a.min(0)
    s = np.zeros(D.shape[1], int); s[-1] = D[:, -1].argmin()
    for x in range(D.shape[1] - 1, 0, -1): s[x - 1] = np.clip(s[x] + P[s[x], x], 0, 2 * r)
    return s + y0
def clean(m, small=1500, p=None):
    m = cv2.morphologyEx(cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, np.ones((7, 7))), cv2.MORPH_CLOSE, np.ones((7, 7))); c, l, st, _ = cv2.connectedComponentsWithStats(m)
    o = np.zeros_like(m)
    for i in range(1, c):
        if st[i, 4] > small and st[i, 1] < 1050: o[l == i] = 1
    c, l, st, _ = cv2.connectedComponentsWithStats(1 - o)
    for i in range(1, c):
        if st[i, 4] < 500 or (p is not None and st[i, 4] < 1500 and p[l == i].mean() > .9): o[l == i] = 1
    return o
def masks(n):
    """-> photo, mask of the product, mask of the bottom piece (sets) or None"""
    cv2.setNumThreads(1); im, p = load(n); k, b_ = n[:5], n[5] == 'b'; lab = cv2.cvtColor(cv2.medianBlur(im, 5), cv2.COLOR_BGR2LAB).astype(int); L, a, b = lab[..., 0], lab[..., 1] - 128, lab[..., 2] - 128
    near = cv2.dilate((p > .5).astype(np.uint8), np.ones((17, 17))) > 0; far = (cv2.dilate((p > .2).astype(np.uint8), np.ones((41, 41))) == 0).astype(np.float32); q = lambda z: cv2.resize(cv2.GaussianBlur(cv2.resize(z.astype(np.float32), (112, 150), interpolation=cv2.INTER_AREA), (0, 0), 6), im.shape[1::-1])
    back = q(L * far) / (q(far) + 1e-3); per = p > .5
    if k[:2] == 'wg': per |= near & (abs(a) < 8) & (L > back + 15) & (np.arange(im.shape[0])[:, None] < 620)   # light fabric at the edge that the outline missed
    dark = 86 if (fam(k) in ('wm', 'ww', 'wk') and k not in ('wm_24', 'wk_23', 'wk_24')) or k in ('wu_01', 'wu_06', 'wu_10', 'wu_11', 'wu_14', 'wu_20', 'wu_22', 'wu_23') else 118   # fabric in deep shade is still lighter than the trousers
    skin = ((a > (7 if fam(k) == 'wm' else 4)) & (b > (12 if fam(k) == 'wm' else 10)) & (L < (225 if fam(k) == 'wm' else 243))) | ((a + b > 21) & (L < 150)); yy = np.arange(im.shape[0])[:, None] * np.ones(im.shape[1], int)
    if k in ('wm_17', 'ww_16', 'wf_19'): m = per & ~skin & ((b < -7) | (L > 118)); m = (cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((25, 25))) > 0) & per & ~skin
    elif k == 'wu_09': m = per & ~skin & (b < -5); m = (cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((31, 31))) > 0) & per & ~skin & ((yy < 790) | (b < -5)) & (yy > 230)
    elif k == 'wu_07': m = per & ((b > 45) | ((L > 138) & (yy > 480))) & (a < 3)
    else: m = per & ~skin & ((L > 118) | ((L > dark) & (a + b > 4)))
    g = GREY.get(k)
    if g and g[b_]:
        h = cv2.resize(im, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA); s = np.zeros(im.shape[:2], np.uint8)
        for q in g[b_]: cv2.fillPoly(s, [np.int32(q)], 1)
        s = cv2.resize(s, h.shape[1::-1], interpolation=cv2.INTER_NEAREST) > 0; w = cv2.resize(m.astype(np.uint8), h.shape[1::-1], interpolation=cv2.INTER_NEAREST) > 0
        h[~w] = np.median(h[s & w], 0); G = np.full(w.shape, cv2.GC_BGD, np.uint8); G[w] = cv2.GC_PR_FGD; y = np.arange(w.shape[0])[:, None] * 2
        G[w & (cv2.GaussianBlur(h, (0, 0), 2).min(2) > 222) & (y > 300)] = cv2.GC_FGD; G[s] = cv2.GC_BGD
        if k[:2] == 'wg': G[w & (y < 235)] = cv2.GC_BGD
        far = k not in ('wg_16', 'wk_24'); G[w & far & (y > 330)] = cv2.GC_FGD; x = np.arange(w.shape[1])[None] * 2
        if k == 'wg_16': G[w & (y > 355) & (x > 358) & (x < 552)] = cv2.GC_FGD; G[w & (y > 700)] = cv2.GC_FGD
        if k[:2] == 'wg': G[w & (y > 285) & ((y < 425) | (k != 'wg_16')) & ((x < 370) | (x > 545)) & (G != 0)] = cv2.GC_FGD
        cv2.grabCut(h, G, None, np.zeros((1, 65)), np.zeros((1, 65)), 5, cv2.GC_INIT_WITH_MASK); q = ((G == 1) | (G == 3)).astype(np.float32)
        m &= cv2.resize(q, im.shape[1::-1], interpolation=cv2.INTER_LINEAR) > .5
    if n in CUT: s = np.zeros(m.shape, np.uint8); cv2.fillPoly(s, [np.int32(CUT[n])], 1); m &= s == 0
    if n in SHOES: s = np.zeros(m.shape, np.uint8); cv2.fillPoly(s, [np.int32(q) for q in SHOES[n]], 1); m &= s == 0
    if n in ADD: s = m.astype(np.uint8); cv2.fillPoly(s, [np.int32(ADD[n])], 1); m = s > 0
    if n in KEEP: s = np.zeros(m.shape, np.uint8); cv2.fillPoly(s, [np.int32(KEEP[n])], 1); m &= s > 0
    m = clean(m, 9000 if g else 1500, p); bot = None
    if k in END:
        s = seam(im, m, END[k][b_], 14) if END[k][b_] > 1000 else np.full(m.shape[1], END[k][b_]); m[yy > s] = 0; m = clean(m, 3000)
    if k in SPLIT:
        s = np.interp(np.arange(m.shape[1]), *zip(*HEM[n])) if n in HEM else seam(im, m, SPLIT[k][b_], 8 if n == 'wu_21f' else 20); xs = np.where(m[SPLIT[k][b_] + 45:SPLIT[k][b_] + 150].any(0))[0]; x = np.arange(m.shape[1]); trunk = (x > xs.min() - 14) & (x < xs.max() + 14)
        bot = clean((m > 0) & (yy > s) & trunk, 3000); m = clean((m > 0) & (bot == 0), 3000)
    return im, m, bot
def one(n):
    im, m, b = masks(n); return n, m, b
RECT = {'wg_19f': [.49, .42, .67, .85], 'wg_19b': [.28, .42, .45, .85], 'wg_20f': [.33, .42, .45, .75], 'wg_20b': [.36, .28, .64, .6], 'wg_21f': [.38, .39, .62, .56], 'wg_21b': [.35, .2, .66, .55]}   # the plain part of a hijab
WHO = {'wm': 'On a man', 'ww': 'On a woman', 'wg': 'On a woman', 'wu': 'On a man', 'wk': 'On a boy'}
def who(n): i = int(n[3:5]); return f'On a {"man" if i < 11 else "woman" if i < 21 else "boy" if i < 23 else "girl"}, full body' if n[:2] == 'wf' else 'On a man' if n[:2] == 'wg' and 21 < i < 26 else 'On a woman' if n[:2] == 'wu' and i > 15 else 'On a girl' if n[:2] == 'wk' and i > 12 else WHO[n[:2]]
# the same people in the same place: underarms (left x, right x, y) and picture widths per cm, for close and full-length photos
ARM = {'wwN': (.395, .610, .332, .0046), 'boyN': (.376, .620, .36, .0061), 'girlN': (.392, .608, .37, .0055), 'wmH': (.326, .674, .512, .0063), 'wmF': (.382, .616, .348, .0043), 'wwH': (.338, .668, .468, .0070), 'wwF': (.393, .612, .309, .0048), 'boyH': (.318, .684, .53, .0094), 'boyF': (.376, .611, .356, .0061), 'girlH': (.328, .682, .522, .0091), 'girlF': (.4, .606, .366, .0053),
 'wgwF': (.39, .611, .325, .0047), 'wgmF': (.38, .624, .33, .0044), 'wumH': (.325, .682, .528, .0065), 'wumF': (.38, .618, .35, .0044), 'wuwF': (.394, .622, .331, .0043), 'wuwH': (.336, .674, .463, .0070)}
FULL = {'wm': (24, 25), 'ww': (21, 23, 25), 'wk': (8, 9, 11, 12, 19, 20, 21, 22, 23, 24, 25), 'wg': range(31), 'wu': (2, 3, 4, 5, 12, 13, 15, 16, 17, 18, 19, 21, 25)}
def place(m, n, it, sub, back):
    """garment shape on a person: own outline when it reads well, else the known underarms; one scale for all photos of a person"""
    s, i = fam(n), int(n[3:5]); c = ('wmF' if i < 11 else 'wwN' if i < 21 else 'boyN' if i < 23 else 'girlN') if n[:2] == 'wf' else {'wk': 'girl' if i > 12 else 'boy', 'wg': 'wgm' if 21 < i < 26 else 'wgw', 'wu': 'wuw' if i > 15 else 'wum'}.get(s, s) + ('F' if i in FULL[s] else 'H'); xl, xr, y, k = ARM[c]
    if re.search('hood|sweat|jacket|fleece|coat|oversize|puffer|bomber|boyfriend|zip', it['n'] + ' ' + sub, re.I) and c[-1] == 'H': d = .03 if re.search('oversize|boyfriend', it['n'], re.I) else .014; xl, xr, y = xl - d, xr + d, y + .035
    g = shape(m, it['n'], sub, it.get('g'), back)
    if g is None: return None
    good = 'L' in g and 'R' in g and max(g['lw'], g['rw']) < 30 and abs(g['la'] + g['ra']) < 7 and abs(g["k"] / k - 1) < .25 and abs(g['L'][15] - y) < .1
    if 'L' in g and not good or 'L' not in g and not re.search(SLEEVELESS + '|racerback|dungaree|pinafore|apron|vest|basketball', it['n'], re.I): g = shape(m, it['n'], sub, it.get('g'), back, (xl, xr, y))
    if abs(g['cx'] - (xl + xr) / 2) > .012: g['cx'] = round((xl + xr) / 2, 4)
    g['k'] = round(k * min(1, 54 / g['b']) if g['b'] > 59 else k, 5); return g
def box(m): y, x = np.where(m > 0); H, W = m.shape; return [round(float(v), 3) for v in (x.min() / W, y.min() / H, (x.max() + 1) / W, (y.max() + 1) / H)]
def webp(im, q): return 'data:image/webp;base64,' + base64.b64encode(cv2.imencode('.webp', im, [cv2.IMWRITE_WEBP_QUALITY, q])[1].tobytes()).decode()
def soft(m, im):
    """true edge: in a thin band, how much of each pixel is garment and how much is what is behind it"""
    m = (cv2.GaussianBlur((m > 0).astype(np.float32), (0, 0), 2.2) > .47).astype(np.uint8); I = im.astype(np.float32); E = lambda q, r: cv2.erode(q, np.ones((r, r), np.uint8)); f, b = E(m, 7).astype(np.float32), E(1 - m, 7).astype(np.float32); K = (17, 17)
    mean = lambda w: (cv2.blur(I * w[..., None], K) / (cv2.blur(w, K)[..., None] + 1e-4), cv2.blur(w, K) > .02)
    F, okf = mean(f); B, okb = mean(b); d = F - B; n2 = (d * d).sum(2); al = np.clip(((I - B) * d).sum(2) / (n2 + 1e-3), 0, 1); al = np.clip((al - .08) / .72, 0, 1)
    ring = cv2.dilate(m, np.ones((5, 5), np.uint8)) - m; g = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.); use = (ring > 0) & okf & okb & (n2 > 1200)
    o = np.maximum(np.clip((g - .15) / .5, 0, 1), np.where(use, al, 0)); return (cv2.GaussianBlur(o.astype(np.float32), (0, 0), .5) * 255).astype(np.uint8)
def pack(res, P, sub):
    out = []; files = {}
    for n, m, b in res:
        back = n[5] == 'b'; ids = [i for i in USE[n[:5]] if not back or 'back' in P[i]['v']]
        if not ids: continue
        it = P[ids[0]]; f = files.setdefault(n[:2], []); w = {'id': n, 'f': f'photos/w-{n[1]}.txt', 'p': ids, 'l': who(n) + (', back' if back else '')}; set_ = b is not None and 'bottom' in it['v']; assert not set_ or all('bottom' in P[i]['v'] for i in ids), ids
        t = m.copy(); hood = n[:5] in ('wg_14', 'wg_18'); t[:262 if hood else 0] = 0
        if it['t'] in ('top', 'long') and n not in RECT:
            g = place(t * 255, n, it, sub[ids[0]], back)
            if g: w['ge'] = {k: ([round(q, 3) for q in x] if k in 'LR' else x) for k, x in g.items()}
        w.setdefault('ge', {'r': RECT[n]} if n in RECT else {}); w['box'] = box(m); w['side'] = 'back' if back else 'top' if set_ else 'front'; L = [('', webp(load(n)[0], 90)), (':m', webp(soft(m, load(n)[0]), 70))]
        if set_: L.append((':b', webp(soft(b, load(n)[0]), 70))); w['bx'] = box(b)
        if not set_ and b is not None and it['id'] == U + 'wt6': m |= b; w['box'] = box(m); L[1] = (':m', webp(soft(m, load(n)[0]), 70))   # a suit in one colour
        for s_, d in L:
            o = sum(len(x) for x in f); line = f'{n}{s_}\t{d}\n'; f.append(line); a = {'': '', ':m': 'm', ':b': 'b'}[s_]; w[a + 'o'] = o; w[a + 'n'] = len(line) - 1
        out.append(w)
    for k, f in files.items(): open(R + f'photos/w-{k[1]}.txt', 'w').write(''.join(f)); print(k, len(f), sum(map(len, f)) // 1024, 'KB')
    return out
if __name__ == '__main__':
    ns = [k + s for k in USE for s in 'fb' if not (s == 'b' and k in ('wu_02', 'wu_03', 'wu_18'))]; only = [a for a in sys.argv[2:]]
    if only: ns = [n for n in ns if n[:2] in only or n[:5] in only]
    os.makedirs('/tmp/wm', exist_ok=True)
    with Pool(4) as P: res = P.map(one, ns, 4)
    for n, m, b in res: cv2.imwrite(f'/tmp/wm/{n}.png', np.dstack([m * 255, (b if b is not None else m * 0) * 255, m * 0]))
    if sys.argv[1:2] == ['sheet']:
        for s in dict.fromkeys(n[:2] for n in ns):
            C = []
            for n, m, b in res:
                if n[:2] != s: continue
                o = load(n)[0].astype(float); o[m > 0] = o[m > 0] * .55 + np.array([60, 60, 255]) * .45
                if b is not None: o[b > 0] = o[b > 0] * .55 + np.array([255, 140, 0]) * .45
                o = cv2.resize(o.astype(np.uint8), (270, 361), interpolation=cv2.INTER_AREA); cv2.putText(o, n[3:], (4, 24), 0, .8, (0, 0, 0), 2); C.append(o)
            while len(C) % 10: C.append(np.zeros((361, 270, 3), np.uint8))
            cv2.imwrite(f'/tmp/w/worn-{s}.jpg', np.vstack([np.hstack(C[i:i + 10]) for i in range(0, len(C), 10)]))
    if sys.argv[1:2] != ['sheet']:
        D = json.load(open('/tmp/svd.json')); P = {i['id']: i for c in D['cats'] for q in c['subs'] for i in q['items']}; sub = {i['id']: q['n'] for c in D['cats'] for q in c['subs'] for i in q['items']}
        bad = [i for v in USE.values() for i in v if i not in P]; assert not bad, bad
        if sys.argv[1:2] == ['pack']:   # python3 worn.py pack wf : only these photos, the others stay as they are
            t = open(R + 'sv2-worn.js').read(); i = t.index('window.SVW=') + 11; w = pack(res, P, sub); ids = {x['id'] for x in w}; w += [x for x in json.loads(t[i:].rstrip().rstrip(';')) if x['id'] not in ids]; open(R + 'sv2-worn.js', 'w').write(t[:i] + json.dumps(w, separators=(',', ':')) + ';\n'); sys.exit(print(len(w)))
        w = pack(res, P, sub); f = '/tmp/st/inuse.json'; w += json.load(open(f)) if os.path.exists(f) else []   # inuse.py: products in use
        open(R + 'sv2-worn.js', 'w').write('/* photos on people and in use (tools/studio2/worn.py, inuse.py) */\nwindow.SVW=' + json.dumps(w, separators=(',', ':')) + ';\n'); print(len(w), len({i for x in w for i in x['p']}), 'products')
