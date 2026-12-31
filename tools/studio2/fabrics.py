"""Fabric photos (STUDIO 32 to 35) -> photos/fb-01..N.txt: the threads of each cloth in grey, repeating without a seam (one text pack for about 9 fabrics),
and fabrics-data.js: the table fabrics.txt for the page. Text only: python3 fabrics.py text"""
import cv2, numpy as np, glob, base64, json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(os.path.dirname(H)); T = '/tmp/ph/'
rows = [[c.strip() for c in l.rstrip('\n').split('|')] for l in open(H + '/fabrics.txt', encoding='utf8') if l.strip() and l[0] != '#']
CROP = {'34_06': (0, .62), '34_07': (0, .6), '34_09': (.4, 1), '35_20': (0, 1)}; WIDE = {'35_26': 90, '34_23': 30, '34_24': 14, '34_18': 60, '34_19': 90, '34_15': 60, **{k: 7 for k in '32_26 32_27 32_29 32_34 35_14 33_04 34_03 34_04 35_32 33_15 33_16 33_21 32_37 32_38 32_14 35_11 35_16 32_36'.split()}, '33_29': 9, '35_22': 14}
def cut(g, ax, m=40):
    if ax: g = g.T
    n = g.shape[0]; lo, hi = int(n * .58), n - m - 4; a = g[:m]
    return min(range(lo, hi), key=lambda s: float(((g[s:s + m] - a) ** 2).mean()))
def seam(g, w, h, m=40):
    t = g[:h, :w].copy(); k = np.linspace(0, 1, m)
    t[:m] = t[:m] * k[:, None] + g[h:h + m, :w] * (1 - k[:, None])
    e = g[:h, w:w + m].copy(); e[:m] = e[:m] * k[:, None] + g[h:h + m, w:w + m] * (1 - k[:, None])
    t[:, :m] = t[:, :m] * k[None] + e * (1 - k[None]); return t
def tile(c):
    x = cv2.imread(glob.glob(T + 'S' + c + '_*.jpg')[0]); x = cv2.resize(x, (1024, 1024), interpolation=cv2.INTER_AREA)
    if c in CROP: a, b = CROP[c]; x = x[int(a * 1024):int(b * 1024)]
    g = cv2.cvtColor(x, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255 + .02
    g = g / cv2.GaussianBlur(g, (0, 0), WIDE.get(c, 34)); g = g[24:-24, 24:-24]
    g = np.clip(g, *np.percentile(g, [.3, 99.7]))
    s = seam(g, cut(g, 1), cut(g, 0)); k = 448 / max(s.shape); s = cv2.resize(s, (448, 448), interpolation=cv2.INTER_AREA)
    m, d = s.mean(), max(s.std(), 1e-3); s = 128 + (s - m) / d * 38                     # the same strength for every photo; the table says how strong it is worn
    return np.clip(s, 0, 255).astype(np.uint8)
def swatch(c):
    x = cv2.imread(glob.glob(T + 'S' + c + '_*.jpg')[0]); n = x.shape[0]; a, b = CROP.get(c, (.15, .75)); h = int((b - a) * n); x = x[int(a * n):int(a * n) + h, n // 6:n // 6 + int(h * 1.3)]
    g = cv2.cvtColor(cv2.resize(x, (300, 230), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY).astype(np.float32)
    dark = c in ('33_13', '33_15', '33_18', '33_21', '33_22', '33_23', '33_24', '32_12', '32_14', '35_27', '33_32'); net = c in ('34_05', '34_06', '34_07', '34_10', '34_11', '34_33', '35_20', '35_33', '34_02')
    m, d = np.median(g), max(g.std(), 4)
    if not net: g = 205 + (g - m) * (min(3, 15 / d) if d < 40 else .8)
    else: g = 125 + g * .48
    return np.clip(g, 0, 255).astype(np.uint8)
def main():
    use = []; [use.append(r[13 - 1] if len(r) > 12 and r[12] else r[1]) for r in rows]; pic = [r[1] for r in rows]
    codes = list(dict.fromkeys(use + pic)); out = {}
    for c in codes:
        t = tile(c); cv2.imwrite(f'/tmp/w2/tl/{c}.png', t); q = 44
        out[c] = 'data:image/webp;base64,' + base64.b64encode(cv2.imencode('.webp', t, [cv2.IMWRITE_WEBP_QUALITY, q])[1]).decode()
    for f in glob.glob(R + '/photos/fb-*.txt'): os.remove(f)
    sw = {c: 'data:image/webp;base64,' + base64.b64encode(cv2.imencode('.webp', swatch(c), [cv2.IMWRITE_WEBP_QUALITY, 55])[1]).decode() for c in dict.fromkeys(pic)}
    for c in sw: cv2.imwrite(f'/tmp/w2/tl/s{c}.png', swatch(c))
    open(R + '/photos/fb-sw.txt', 'w').write(''.join(f's{c}\t{v}\n' for c, v in sw.items())); print('swatches', sum(map(len, sw.values())) // 1024, 'KB')
    n = 0; at = {}; codes.sort()
    for i in range(0, len(codes), 9):
        n += 1; f = f'photos/fb-{n:02}.txt'; open(R + '/' + f, 'w').write(''.join(f'{c}\t{out[c]}\n' for c in codes[i:i + 9]))
        for c in codes[i:i + 9]: at[c] = n
    json.dump(at, open(H + '/fabrics-at.json', 'w')); print(len(codes), 'photos', n, 'packs', sum(map(len, out.values())) // 1024, 'KB')
if __name__ == '__main__': main()
