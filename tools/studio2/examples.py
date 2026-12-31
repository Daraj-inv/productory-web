"""STUDIO 24: 35 finished packaging examples (invented brands) -> photos/ex-N.txt and examples-pk.js"""
import cv2, glob, os, base64, json
R = '/home/user/productory-web/'; X = {}; n, off, T = 1, 0, ''
for f in sorted(glob.glob('/tmp/ph/S24_*.jpg')):
    k = os.path.basename(f)[4:6]; im = cv2.imread(f); s = 900 / max(im.shape[:2]); im = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    l = f"xs-{k}\tdata:image/webp;base64,{base64.b64encode(cv2.imencode('.webp', im, [cv2.IMWRITE_WEBP_QUALITY, 80])[1].tobytes()).decode()}\n"
    if off + len(l) > 480000: open(R + f'photos/ex-{n}.txt', 'w').write(T); n += 1; off = 0; T = ''
    X[k] = [n, off, len(l) - 1]; T += l; off += len(l)
open(R + f'photos/ex-{n}.txt', 'w').write(T); open(R + 'tools/studio2/examples-pk.js', 'w').write('const XS=' + json.dumps(X, separators=(',', ':')) + ';\n'); print(len(X), n, sum(v[2] for v in X.values()) >> 10, 'KB')
