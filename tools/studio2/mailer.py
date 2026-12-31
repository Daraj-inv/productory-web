"""STUDIO 24 photo 01 (open mailer box with a T-shirt) without its printed art -> img/studio/ps-box-tee.webp and its outlines.
The green card becomes white card, so the page can give it the colour and the logo of the client. The T-shirt takes the colour of the product."""
import cv2, numpy as np, json
S = '/tmp/w2/z/stitch_productory_studio_24_packaging_showcase/01_velmora_mailer_box_clothing__screen.jpeg'; D = '/home/user/productory-web/img/studio/'
x = cv2.imread(S); H, W = x.shape[:2]; P = lambda *v: np.array(v, np.int32).reshape(-1, 1, 2)
hsv = cv2.cvtColor(x, cv2.COLOR_BGR2HSV); b = x.astype(int)
def fill(*ps):
    m = np.zeros((H, W), np.uint8)
    for p in ps: cv2.fillPoly(m, [P(*p)], 255)
    return m
BACK = fill([110,127,800,83,876,115,876,235,935,190,905,250,708,470,708,510,745,622,690,625,390,770,170,786,125,735])
LID = fill([1600,280,1420,600,1412,762,1428,760,1600,430]); LOW = fill([330,806,1088,985,1438,765,1436,948,1098,1196,332,998]); TAB=fill([335,800,385,795,385,830,335,815])
TEE = fill([752,678,870,684,880,705,930,735,1130,770,1190,755,1290,780,1230,820,1120,860,1060,915,1040,940,1015,970,455,842,600,770])
INN = fill([1028,87,1600,145,1600,290,1440,570,1412,620,1412,765,1290,765,1120,770,880,700,748,630,742,600,708,500,712,470,930,190,960,130])
TIS = fill([735,620,752,650,745,690,600,770,455,842,385,828,384,795,330,810,300,920,245,945,320,800,480,710,690,622],[1310,740,1390,752,1390,790,1250,880,1100,968,1092,988,1015,970,1040,925,1120,872,1190,828,1290,780])
green = ((b[...,1] - b[...,2] > 8) & (hsv[...,2] < 175)).astype(np.uint8) * 255
green = cv2.morphologyEx(green, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
out = cv2.bitwise_and(cv2.bitwise_or(cv2.bitwise_or(BACK, LID), cv2.bitwise_or(LOW,TAB)), 255 - cv2.bitwise_or(TEE, TIS))
coral = cv2.morphologyEx(((b[...,2] - b[...,0] > 38) & (hsv[...,2] > 70)).astype(np.uint8) * 255, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
inn = cv2.bitwise_and(INN, 255 - cv2.bitwise_or(TEE, TIS)); near_in = cv2.dilate(INN, np.ones((11, 11), np.uint8))
logo = fill([430,372,640,372,640,488,430,488]); x = cv2.inpaint(x, logo, 7, cv2.INPAINT_TELEA)
g = cv2.cvtColor(x, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255; z = x.astype(np.float32); ell = lambda n: cv2.getStructuringElement(2, (n, n))
soft = lambda m, s=1.1: cv2.GaussianBlur(m, (0, 0), s)[..., None] / 255.
def face(z, m, light, n, k, level, lo=.35):
    """one side of the card: thin printed lines go (light lines: opening, dark lines: closing), the light of the photo stays"""
    e = cv2.erode(m, np.ones((3, 3), np.uint8)); f = np.where(e > 0, g, np.nan); near = cv2.GaussianBlur(np.nan_to_num(f), (0, 0), 14) / np.maximum(cv2.GaussianBlur((e > 0).astype(np.float32), (0, 0), 14), 1e-3)
    q = np.where(e > 0, g, near).astype(np.float32); q = cv2.morphologyEx(q, cv2.MORPH_OPEN if light else cv2.MORPH_CLOSE, ell(n)); q = cv2.GaussianBlur(q, (0, 0), 5)
    v = np.clip((q / np.percentile(q[e > 0], 75)) ** k, lo, 1.07) * level * 255; v = np.clip(v, 0, 250); w = soft(m); return z * (1 - w) + np.dstack([v, v * .995, v * .985]) * w
hide = cv2.bitwise_or(cv2.bitwise_or(TEE, TIS), inn); free = lambda p: cv2.bitwise_and(fill(p), 255 - hide)
gr = lambda p: cv2.bitwise_and(free(p), cv2.dilate(green, np.ones((3, 3), np.uint8)))
# what is left of the coral card and its brown edges turns grey first
co = ((b[..., 2] - b[..., 0] > 46) & (b[..., 2] > 60)).astype(np.uint8) * 255; co = cv2.bitwise_and(co, near_in); co = cv2.bitwise_or(co, cv2.bitwise_and(((b[..., 2] - b[..., 0]) > 18).astype(np.uint8) * 255, fill([738,612,790,628,890,690,1300,755,1300,790,1100,790,860,715,752,690]))); w = soft(cv2.dilate(co, np.ones((5, 5), np.uint8))); gg = np.clip(g ** .75 * 1.25, 0, 1) * 235; z = z * (1 - w) + np.dstack([gg] * 3) * w
ed = ((b[..., 1] - b[..., 2] > 4)).astype(np.uint8) * 255; ed[1200:] = 0; ed = cv2.bitwise_and(ed, cv2.dilate(cv2.bitwise_or(out, inn), np.ones((13, 13), np.uint8))); ed[:, :230] = 0; ed = cv2.bitwise_and(ed, (g < .42).astype(np.uint8) * 255); w = soft(ed); z = z * (1 - w) + np.dstack([g * 255 * 1.1] * 3) * w
z = face(z, TIS, False, 17, .8, .93)
z = face(z, inn, False, 19, .62, .93)
for p, k, l in (([110,127,800,83,868,113,862,119,176,159], .4, .97), ([112,133,170,163,182,783,170,786,125,735], .4, .85), ([181,162,854,120,856,262,708,470,708,510,745,622,690,625,390,770,190,782], .38, .93),
             ([860,118,876,113,876,236,860,256], .3, .8), ([346,824,1083,992,1080,1192,342,1002], .4, .95), ([1099,987,1438,766,1436,948,1099,1195], .4, .82), ([1600,284,1424,600,1416,755,1428,758,1600,430], .4, .7), ([345,800,385,795,385,828,345,815], .3, .6)):
    z = face(z, free(p), True, 23, k, l)
out = cv2.bitwise_and(cv2.bitwise_or(cv2.bitwise_or(BACK, LID), cv2.bitwise_or(LOW, TAB)), 255 - hide)
def sq(a):
    q = cv2.copyMakeBorder(a, 160, 160, 0, 0, cv2.BORDER_REFLECT_101)
    if a.ndim == 2: q[:160] = 0; q[-160:] = 0
    return q
Z = cv2.resize(sq(np.clip(z, 0, 255).astype(np.uint8)), (1200, 1200), interpolation=cv2.INTER_AREA); cv2.imwrite(D + 'ps-box-tee.webp', Z, [cv2.IMWRITE_WEBP_QUALITY, 82])
def cont(m, big):
    m = cv2.resize(sq(m), (1000, 1000), interpolation=cv2.INTER_AREA); m = (m > 127).astype(np.uint8) * 255; m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    return [cv2.approxPolyDP(q, .9, True).reshape(-1).tolist() for q in cv2.findContours(m, cv2.RETR_CCOMP, 1)[0] if cv2.contourArea(q) > big]
json.dump({'only': cont(out, 120), 'cloth': cont(TEE, 400), 'inner': cont(inn, 200)}, open('/tmp/w2/box.json', 'w')); print({k: len(v) for k, v in json.load(open('/tmp/w2/box.json')).items()})
