"""Garment masks for the on-model tee photos: person (isnet) AND bright neutral pixels in the tee rows."""
import json, base64, io, numpy as np, onnxruntime as ort
from PIL import Image, ImageFilter
s = open('ts-views.js').read(); d = json.loads(s[s.index('{'):s.rindex('}') + 1])
so = ort.SessionOptions(); so.intra_op_num_threads = 2
sess = ort.InferenceSession('/tmp/models/isnet.onnx', so, providers=['CPUExecutionProvider']); inp = sess.get_inputs()[0].name
out = {}
for c, v in d.items():
    if 'm' not in v: continue
    im = Image.open(io.BytesIO(base64.b64decode(v['m'].split(',')[1]))).convert('RGB')
    x = np.asarray(im.resize((1024, 1024))).astype(np.float32) / 255 - .5
    y = sess.run(None, {inp: x.transpose(2, 0, 1)[None]})[0][0][0]; y = (y - y.min()) / (y.max() - y.min() + 1e-8)
    person = np.asarray(Image.fromarray((y * 255).astype(np.uint8)).resize(im.size)) > 128
    a = np.asarray(im).astype(int); mx, mn = a.max(2), a.min(2)
    neutral = (mx - mn < 16) & (mn > 120)
    bright = (mn > 222) & (mx - mn < 14)
    rows = bright.sum(1) > im.width * .12
    ys = np.where(rows)[0]
    if len(ys) < 20: print(c, 'no white tee rows'); continue
    cnt = bright.sum(1); pk = int(np.argmax(cnt * rows)); y0 = y1 = pk
    while y0 > 0 and cnt[y0 - 1] > im.width * .06: y0 -= 1
    while y1 < len(cnt) - 1 and cnt[y1 + 1] > im.width * .06: y1 += 1
    m = person & neutral; m[:y0] = False; m[y1 + 1:] = False
    mi = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(1))
    ma = np.asarray(mi) > 100; xs = np.where(ma.any(0))[0]
    if len(xs) < 20: print(c, 'empty'); continue
    rgba = Image.new('RGBA', im.size, (0, 0, 0, 0)); rgba.putalpha(mi)
    b = io.BytesIO(); rgba.save(b, 'WEBP', quality=60); 
    out[c] = {'k': 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode(), 'bb': [round(xs.min() / im.width, 3), round(y0 / im.height, 3), round(xs.max() / im.width, 3), round(y1 / im.height, 3)]}
    print(c, out[c]['bb'], len(b.getvalue()))
open('sv-model.js', 'w').write('window.SV_MD=' + json.dumps(out, separators=(',', ':')) + ';')
