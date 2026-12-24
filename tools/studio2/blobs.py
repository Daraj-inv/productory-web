"""The big design files (photos/d-01..35.txt) are stored as uploads of the preview, because one version of it holds 256 MB at most.
Uploads must be JSON, so each file is rewritten as /home/user/blobs/d-NN.json: one line "key":"data URI", per design.
  python3 tools/studio2/blobs.py make    writes the JSON files to upload
  python3 tools/studio2/blobs.py         writes sv-blobs.js from the ids below (after an upload put the new id and size here)
On a normal web server delete sv-blobs.js from studio.html: the studio then reads photos/d-NN.txt."""
import json, os, sys
IDS = """f9d4a8854d30c0af4ca93f0d61f3d08a 5553794
b4d78222eff6cb3bcd4fb15307fccd81 5563021
d75c4ba87d20233fa56c05bf043daab8 5594875
a91a6c2aeddb70986c7b62b7f3219787 5380166
c8dbf892a5ba436177e786b47eb67bf2 5562604
b6308773f9389b6ed2087c7763a63870 5513698
ce615b44b93cec41f094d8c373433405 5578658
eda006879509ee1a78967f48f172550b 5561667
db49ad51608499c86bfaf69a9045f2ea 5586845
5e6807929e09f7d040bc8069a6010316 5523870
5809740bbf92300457db28cd992f993d 5540988
f716cfa4c2465d26103d09ac09c4d03e 5541911
05ecd7b850a6ebc78692af5cf9e2091b 5548111
2ac27a62cbab3fdd235c49d59d2ac06d 5559229
6ffc62c4b89186b6c7965351508f402b 5564638
354c164a29e6b5106789d21fe6c7c41b 5542433
a1d4430bf4a42666b386e1574d14fe1c 5522072
8f0dab900355df1407bbb3fa302ce119 5318756
80994970aa89875b7ca0473d8c52cf40 5481061
10ef3b59dabe0d92ce1459d36d74573c 5558904
a11b5166d22d2ed727798c74136d262f 3533306
fdaa05373b8db25f3d29d8769d8707a4 5597002
804cc27a30b8055d894f84f14dc5326f 5592639
7da06ae7086f439c2041e02e0a36d3ab 5583779
e3ece83140b03c52a2d7b381c88f15f8 5595903
b2ea20cbbfcaa7e928b823e1f4a595f3 5537526
621fa2e71b76e22fbc09bfc9766a855a 5446466
16e534c1f4a3932fdf08db297ce4a36a 5500362
a0d96f2e4694222dce6670a382e5f443 4519607
9c4685f4058233857fa049636a70b2fa 5435736
0618e86241850eab5a3560948eea926a 5586654
950507b72442277247a749c7b97e800e 5493245
bab9bc597b0e56ec4e5db450268253ab 5541287
aff1f79591c3c206399f8ae21ba8ae4f 3906747
84f313466d256d6c62ff7c4e92d46f64 1880145""".split('\n')
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
OUT = '/home/user/blobs/'
if sys.argv[1:] == ['make']:
    os.makedirs(OUT, exist_ok=True)
    for i in range(1, 36):
        rows = [l.split('\t') for l in open(f'photos/d-{i:02d}.txt').read().splitlines()]
        t = '{\n' + ',\n'.join(f'"{k}":"{u}"' for k, u in rows) + '\n}\n'
        assert len(json.loads(t)) == len(rows); open(f'{OUT}d-{i:02d}.json', 'w').write(t)
else:
    for i, l in enumerate(IDS, 1): assert os.path.getsize(f'{OUT}d-{i:02d}.json') == int(l.split()[1]), i
    open('sv-blobs.js', 'w').write('/* made by tools/studio2/blobs.py: design file number -> upload id */\nwindow.SVB=' + json.dumps([l.split()[0] for l in IDS], separators=(',', ':')) + ';\n')
