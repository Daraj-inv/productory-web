"""Garment geometry for the mockup renderer: shoulder, underarm, sleeve outlines and direction, real size in cm.
geom(mask, kind) -> dict in fractions of the picture: w = body width in cm, k = picture widths per cm,
s = [shoulder y], cx, L/R = sleeve outline, la/ra = sleeve direction (degrees), lc/rc = sleeve print centre."""
import re, numpy as np, cv2
def body_cm(name, g):
    n = (name + ' ' + (g or '')).lower().replace('kids & baby wear', 'kid')   # that shelf also holds clothes for bigger children
    if re.search(r'baby|toddler|sleepsuit|bodysuit|romper|newborn', n): return 27
    if re.search(r'kid|girl|boy(?!friend)|child|school', n): return 38
    w = 47 if re.search(r'women|woman|ladies|blouse|dress|abaya|kaftan|jalabiya', n) else 54
    if re.search(r'oversize|boxy|relaxed|boyfriend', n): w += 8
    if re.search(r'hoodie|sweatshirt|jacket|coat|puffer|bomber|abaya|kaftan|thobe|kandura|robe|djellaba', n): w += 5
    return w
def run(row, cx):
    x = cx
    if not row[x]:
        c = np.where(row)[0]
        if not len(c): return None
        x = c[np.argmin(abs(c - cx))]
        if abs(x - cx) > len(row) * .06: return None
    a = b = x
    z = np.where(~row[:x])[0]; a = z[-1] + 1 if len(z) else 0
    z = np.where(~row[x:])[0]; b = x + z[0] - 1 if len(z) else len(row) - 1
    return a, b
def geom(mask, cm, sleeveless=False, low=.78, arm=None):
    """arm = known underarms (left x, right x, y in fractions), for a photo where the arms touch the body"""
    H0, W0 = mask.shape; k = 600 / W0; m = cv2.resize(mask, (600, round(H0 * k)), interpolation=cv2.INTER_AREA) > 127
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5))) > 0
    H, W = m.shape; ys, xs = np.where(m)
    if len(ys) < 500: return None
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max(); hh = y1 - y0
    band = m[y0 + int(hh * .1):y0 + int(hh * .5)]
    cx = int(round((x0 + x1) / 2)); R = []
    for y in range(y0, y1 + 1):
        r = run(m[y], cx); R.append(r)
    def under(side):
        best = None; J = 6
        for i in range(int(hh * .12), int(hh * low)):
            if i + J >= len(R) or R[i] is None or R[i + J] is None: continue
            d = (R[i][1] - R[i + J][1]) if side else (R[i + J][0] - R[i][0])
            if best is None or d > best[0]: best = (d, i)
        if best is None or best[0] < W * .02: return None
        i = best[1] + J; return (R[i][1] if side else R[i][0]), y0 + i - J // 2
    out = {}; ul, ur = under(0), under(1)
    if sleeveless: ul = ur = None
    elif arm:
        uy = arm[2] * H; q = [x for x in R[max(0, int(uy - y0 + H * .03)):int(uy - y0 + H * .16)] if x]; e = [np.min([x[0] for x in q]), np.max([x[1] for x in q])] if q else [0, 0]
        ul, ur = ((e[i] + (-2, 2)[i] if abs(e[i] - arm[i] * W) < W * .035 else arm[i] * W, uy) for i in (0, 1))   # clear of the body when the arm hangs free
    if ul and ur and abs(ul[1] - ur[1]) > hh * .2:   # one side misread: mirror the more likely one
        t = min(ul, ur, key=lambda p: p[1]); ul, ur = ((t, (2 * cx - t[0], t[1])) if t is ul else ((2 * cx - t[0], t[1]), t))
    if ul is None and ur: ul = (2 * cx - ur[0], ur[1])
    if ur is None and ul: ur = (2 * cx - ul[0], ul[1])
    if ul and ur and ur[0] - ul[0] > W * .12:
        bw = ur[0] - ul[0]; cx = (ul[0] + ur[0]) / 2; pc = bw / cm
        S = []
        for side, u in ((0, ul), (1, ur)):
            sg = 1 if side else -1; sx = int(np.clip(u[0] - sg * bw * .035, 0, W - 1)); col = np.where(m[:, sx])[0]
            sy = col[0] if len(col) else y0; S.append(sy)
            # armhole: slight inward curve from shoulder to underarm
            t = np.linspace(0, 1, 7); px = sx + (u[0] - sx) * t - sg * np.sin(t * np.pi) * bw * .035; py = sy + (u[1] - sy) * t
            arm = np.stack([px, py], 1); far = W + 20 if side else -20
            poly = np.vstack([[sx, sy - 40], arm, [[u[0] + sg * 1, u[1] + 1], [u[0] + sg * 2, H + 20], [far, H + 20], [far, sy - 40]]])
            pm = np.zeros((H, W), np.uint8); cv2.fillPoly(pm, [np.int32(poly)], 1); pm = (pm > 0) & m
            n, l, st, ce = cv2.connectedComponentsWithStats(pm.astype(np.uint8))
            if n < 2: continue
            big = [i for i in range(1, n) if st[i, 4] >= max(200, st[1:, 4].max() * .08)]
            q = min(big, key=lambda i: st[i, 1]) if big else 1 + np.argmax(st[1:, 4]); yy, xx = np.where(l == q)   # the sleeve starts highest; a wide skirt can be the bigger piece
            if len(big) > 1: poly[-2:, 1] = np.minimum(poly[-2:, 1], yy.max() + 4); poly[-3, 1] = min(poly[-3, 1], yy.max() + 4)
            if len(yy) < 200: continue
            root = np.array([(sx + u[0]) / 2, (sy + u[1]) / 2]); P = np.stack([xx, yy], 1).astype(float)
            d = np.hypot(*(P - root).T); tip = P[d > np.percentile(d, 90)].mean(0); v = tip - root; L = np.hypot(*v); v /= L
            c = root + v * min(L * .52, 13 * pc); near = P[abs((P - c) @ v) < 3]
            if len(near): c = (near.min(0) + near.max(0)) / 2
            ang = float(np.degrees(np.arctan2(-v[0], v[1]))); K = 'R' if side else 'L'
            sw = np.ptp((near - c) @ np.array([v[1], -v[0]])) if len(near) else 10 * pc
            out[K] = [round(float(a) / b, 4) for p in poly for a, b in ((p[0], W), (p[1], H))]
            out[K.lower() + 'a'] = round(ang, 1); out[K.lower() + 'c'] = [round(float(c[0] / W), 4), round(float(c[1] / H), 4)]
            out[K.lower() + 'w'] = round(float(sw / pc), 1); out[K.lower() + 'l'] = round(float(L / pc), 1)
        out['s'] = round(float(np.mean(S)) / H, 4)
    else:   # no sleeves: shoulders are the outer corners of the top edge
        mid = R[int(hh * .5)] or (x0, x1); bw = mid[1] - mid[0]; pc = bw / cm; cx = (mid[0] + mid[1]) / 2
        t = [np.where(m[:, int(np.clip(cx + sg * bw * .36, 0, W - 1))])[0] for sg in (-1, 1)]; out['s'] = round(float(np.mean([c[0] if len(c) else y0 for c in t])) / H, 4)
    # how far the open neck comes down in the photo (cm below the shoulder)
    nc = np.where(m[:, int(np.clip(cx, 0, W - 1))])[0]
    if len(nc): out['nk'] = round(float((nc[0] / H - out.get('s', y0 / H)) * H / pc), 1)
    out.update(cx=round(float(cx) / W, 4), k=round(float(pc) / W, 5), y=[round(y0 / H, 4), round(y1 / H, 4)]); return out
SLEEVELESS = r'sleeveless|tank|camisole|singlet|vest\b|gilet|strapless|tube top|bandeau'
def deep(n, sub):
    n = n.lower()
    if 'wide strap' in n: return 13
    if 'sports bra' in n: return 9
    if re.search('racerback|tennis dress', n): return 8
    if n.startswith('swim dress burkini'): return 24
    if re.search(r'scoop|v-neck', n) and not re.search(r'hood', n): return 8
    if re.search(r'hood|zip', n): return 5
    if re.search(r'polo|henley|v-neck|collar|shirt dress', n) and not re.search(r't-shirt dress', n): return 5
    if re.search(r'scrub|kaftan|jalabiya|abaya|thobe|kandura|dishdasha', n): return 9
    return 0
def shape(mask, n, sub, gender, back=False, arm=None):
    """everything the Studio needs to place prints on one garment: geom() + body cm, neck depth, pocket limit"""
    b = body_cm(n + ' ' + sub, gender); long = re.search(r'dress|gown|abaya|kaftan|jalabiya|thobe|kandura|dishdasha|bisht', n + ' ' + sub, re.I) and not re.search('t-shirt', sub, re.I)
    g = geom(mask, b, bool(re.search(SLEEVELESS, n, re.I)), .42 if long else .78, arm)
    if not g: return None
    g['b'] = b; nk = g.pop('nk', 0); dd = max(deep(n, sub), min(20, round(nk - (5.5 if b >= 44 else 3.5), 1)))
    if dd > 0 and not back: g['d'] = dd
    if back and nk > (7 if b >= 44 else 5): g['d'] = min(20, round(nk - 5, 1))   # low cut back: the print starts under it
    if back and re.search('racerback|tennis tank', n, re.I): g['d'] = 14
    if re.search(r'hood', n, re.I) and not back: g['p'] = 26 if b > 44 else 18
    return g
