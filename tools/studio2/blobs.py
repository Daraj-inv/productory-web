"""The big design files (photos/d-01..35.txt) are stored as uploads of the preview, because one version of it holds 256 MB at most.
This list says which upload holds which file. When designs.py changes a file: upload it again and put its new id and size here.
On a normal web server delete sv-blobs.js from studio.html: the studio then reads photos/d-NN.txt."""
import os
IDS = """e0d1ee2d7d8dab8f528d3979ef622c92 5553561
40a6c7bf1cf8e3c0cf0401e0530ba099 5562778
277ff27429655e78cc0e592cd60cbf72 5594667
4ac32c67c4b6d184297fbb3df8bf413c 5380038
7d8325e78284413bed9fe51c334d286b 5562466
58153e87b5cd5065a84eff081f7c232b 5513560
1c61ac8ad4db9bcc16b55a7843eb0585 5578510
f5415d08737ed65f66ddd4693cb10429 5561494
9be4fa704fe725d0ce6eb658647699e2 5586612
88f20c4925d74e706acdb72e570e26f8 5523607
89917b64a7aafdd64a9ed8f9aaa6ce6d 5540780
4456e67a70d5392c33f615bbd92f4b15 5541698
57d781b514b2a29e21156a2237118bea 5547638
d8b7b0b71a756dfc693c3b475f559c89 5558961
cf2e373d8604b6f5d66132e72662db34 5564455
95b0f2fd0635d9a04bc17a48d9332674 5542210
f37ad14b94d55f0002ee1e53416e2a51 5521909
e77392032bc93af0da4015dc180485eb 5318568
70c77fa0f876ba47542bac2022b693f1 5480908
f46087a880374c8827dda49e9d469f4c 5558726
c38af63e6fa7bdb741fb6290c7477ebf 3533198
176b919b46d5e3ba12229fed1065bd0e 5596609
7e60956e12f3a6421a9c0d9adc5e2931 5592311
9d6667341d451fab2d944e2c9b6700fa 5583476
e30945ae7af6d7905258f91d6f6e59c4 5595535
18aa9a78d1f54049292cc429fd228064 5537138
0e0cfdf0a73aef99013937275d23790e 5446218
567ed2f02e414a367a9ea41227964600 5500069
5b10c162ccff218355d4de8e52aafa24 4519339
4a5ef4487b7e4a69294191c8b230af72 5435378
372ad31fd6108a2e033c477e198c2219 5586336
81ac295cfcf27b397eb141de32a97141 5492927
4414d46e1c9a5818ce7cdae1c2aa0fc0 5540899
a802b8e9ab7a45c96aee7da196d18228 3906524
51893cdb334ee2cde8ec8556cafab909 1879922""".split('\n')
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
for i, l in enumerate(IDS, 1): assert os.path.getsize(f'photos/d-{i:02d}.txt') == int(l.split()[1]), i
open('sv-blobs.js', 'w').write('/* made by tools/studio2/blobs.py: design file number -> upload id */\nwindow.SVB=' + str([l.split()[0] for l in IDS]).replace("'", '"').replace(' ', '') + ';\n')
