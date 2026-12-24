"""The BV_01-50 back photos (zip STUDIO 6, unpacked to /tmp/st/6) -> /tmp/sv/<product>-back.webp, sv2-data.js and shared-backs.json.
One photo serves every product of the same cut (list USE). Run before geo.py."""
import json, os, glob, sys, cv2, numpy as np, onnxruntime as ort
R = '/home/user/productory-web/'; A, J, SH, SP, U = 'apparel-photogr-', 'apparel-photogr-jackets-', 'e-commerce-appa-shirts-', 'sportswear-prod-', 'uniform-catalog-'
USE = {1: [A+'m1', A+'m2', A+'m6', A+'u1'], 2: [A+'w1', A+'w6'], 3: [A+'m3', A+'w3'], 4: [A+'w2'], 5: [A+'m7'], 6: [A+'w7', A+'w8'], 7: [A+'k1', A+'k2'], 8: [A+'m4', A+'w4', A+'k3', A+'u2'], 9: [A+'w5'], 10: [A+'u3'], 11: [A+'m5', A+'u4'],
 12: [J+'m1', J+'w1', J+'k3'], 13: [J+'m5'], 14: [J+'m2'], 15: [J+'w2'], 16: [J+'m3'], 17: [J+'w3'], 18: [J+'k1'], 19: [J+'m10'], 20: [J+'m4'], 21: [J+'u3', J+'k2'], 22: [J+'m6'], 23: [J+'m7', J+'m8', J+'u1', J+'u2', SP+'m8'],
 24: [SH+'m5'], 25: [SH+'u4'], 26: [SH+'m6'], 27: [SH+'m15'], 28: [SH+'m9'], 29: ['tee-m12'], 30: ['tee-u4'], 31: [SP+'m5'], 32: [SP+'j4'], 33: [SP+'j5'], 34: [SP+'j7'], 35: [SP+'w8', SP+'t5'], 36: [SP+'w2'], 37: [SP+'m3'],
 38: [U+'r1'], 39: [U+'r2'], 40: [U+'av2'], 41: [U+'x1'], 42: [U+'cn4'], 43: [U+'cn5'], 44: [U+'cn6'], 45: [U+'cl2'], 46: [U+'rt1'], 47: [U+'hc3'], 48: [SP+'pajamas-m6', SP+'pajamas-u1'], 49: [SP+'pajamas-w9'], 50: [SP+'pajamas-k3']}
S = ort.InferenceSession('/tmp/models/isnet.onnx', providers=['CPUExecutionProvider']); IN = S.get_inputs()[0].name
def prob(im):
    x = cv2.resize(cv2.cvtColor(im, cv2.COLOR_BGR2RGB), (1024, 1024), interpolation=cv2.INTER_AREA).astype(np.float32) / 255 - .5
    y = S.run(None, {IN: x.transpose(2, 0, 1)[None]})[0][0][0]; y = (y - y.min()) / (y.max() - y.min() + 1e-8)
    return cv2.resize(y, im.shape[1::-1], interpolation=cv2.INTER_CUBIC)
def cut(im):
    """soft mask: the network's outline, corrected by the difference to the plain backdrop"""
    p = prob(im); f = cv2.GaussianBlur(im, (0, 0), 1).astype(np.float32); far = cv2.dilate((p > .3).astype(np.uint8), np.ones((41, 41))) == 0
    y, x = np.mgrid[:im.shape[0], :im.shape[1]] / 1000.; Q = np.stack([np.ones_like(x), x, y, x*x, y*y, x*y], -1); k, *_ = np.linalg.lstsq(Q[far][::53], f[far][::53], rcond=None)
    d = np.linalg.norm(f - Q @ k, axis=2); col = np.clip((d - 14) / 16, 0, 1)
    near = cv2.dilate((p > .5).astype(np.uint8), np.ones((9, 9))) > 0; core = cv2.erode((p > .9).astype(np.uint8), np.ones((9, 9))) > 0
    m = np.where(core, 1, np.where(near, col, 0)).astype(np.float32); b = (m > .5).astype(np.uint8); n, l, st, _ = cv2.connectedComponentsWithStats(b)
    big = l == 1 + st[1:, 4].argmax(); m[~(cv2.dilate(big.astype(np.uint8), np.ones((5, 5))) > 0)] = 0; return m
def white(im, m):
    """a white product becomes a neutral white: the blue of the backdrop is taken out"""
    q = im[m > .97].astype(np.float32); sat = np.median(q.max(1) - q.min(1))
    if sat > 24 or np.median(q) < 150: return im, 0
    hi = np.percentile(q, 80, axis=0); g = hi.mean() / hi; g = g * min(1.12, 246 / hi.mean()); return np.clip(im * g, 0, 255).astype(np.uint8), 1
if __name__ == '__main__':
    s = open(R + 'sv2-data.js').read(); a = s.index('{'); e = s.rindex('}') + 1; D = json.loads(s[a:e]); P = {i['id']: i for c in D['cats'] for q in c['subs'] for i in q['items']}
    sb = json.load(open(R + 'tools/studio2/shared-backs.json'))
    only = [int(q) for q in sys.argv[1:]]   # all, or just these numbers
    for n, ids in USE.items():
        if only and n not in only: continue
        im = cv2.imread(glob.glob(f'/tmp/st/6/bv_{n:02d}_*.jpg')[0]); m = cut(im); im, w = white(im, m); ys, xs = np.where(m > .5); y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
        if n in (14, 15, 24, 25):   # the denim of the front photo is lighter: same shade on both sides
            fr = cv2.imread(f'/tmp/sv/{ids[0]}-front.webp', -1); L = lambda b: cv2.cvtColor(b, cv2.COLOR_BGR2LAB).astype(np.float32); lf = L(fr[..., :3])[fr[..., 3] > 250]; li = L(im); lb = li[m > .97]
            sd = np.clip(lf[:, 0].std() / lb[:, 0].std(), .9, 1.25); li[..., 0] = (li[..., 0] - np.median(lb[:, 0])) * sd + np.median(lf[:, 0]); li[..., 1:] += np.median(lf[:, 1:], 0) - np.median(lb[:, 1:], 0); im = cv2.cvtColor(np.clip(li, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR)
        k = 900 / max(y1 - y0, x1 - x0); M = np.float32([[k, 0, 500 - k * (x0 + x1) / 2], [0, k, 500 - k * (y0 + y1) / 2]])
        rim = cv2.inpaint(im, ((cv2.dilate((m > .02).astype(np.uint8), np.ones((3, 3))) > 0) & (m < .93)).astype(np.uint8), 3, cv2.INPAINT_TELEA)   # no backdrop colour in the soft edge
        o = cv2.warpAffine(np.dstack([rim, (m * 255).astype(np.uint8)]), M, (1000, 1000), flags=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC)
        cv2.imwrite(f'/tmp/sv/{ids[0]}-back.webp', o, [cv2.IMWRITE_WEBP_QUALITY, 90]); q = o[..., 3] > 128; yy, xx = np.where(q); c = np.median(o[q][:, :3], 0).astype(int)
        v = [round(float(t), 3) for t in (xx.min() / 1000, yy.min() / 1000, xx.max() / 1000, yy.max() / 1000)] + [w, '#%02x%02x%02x' % tuple(c[::-1])]
        for i in ids: P[i]['v']['back'] = v; (sb.update({i + '-back': ids[0] + '-back'}) if i != ids[0] else sb.pop(i + '-back', None))
        print(n, ids, v, flush=True)
    t = s[:a] + json.dumps(D, separators=(',', ':'), ensure_ascii=False) + s[e:]; open(R + 'sv2-data.js', 'w').write(t); json.dump(D, open('/tmp/svd.json', 'w')); json.dump(sb, open(R + 'tools/studio2/shared-backs.json', 'w'), indent=0)
