"""One file for each piece of furniture (the preview takes a limited number of files): tools/furn-white/data/<piece>-<layer>.webp -> img/furn-white/<piece>.json
Small pictures: tools/furn-white/data/<piece>-thumb.webp (made by thumbs.js) -> img/furn-white/thumbs.json.   python3 tools/furn-white/pack.py"""
import json, os, glob, base64
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')) + '/'; S = R + 'tools/furn-white/data/'; O = R + 'img/furn-white/'
D = json.load(open(O + 'furniture.json')); uri = lambda f: 'data:image/webp;base64,' + base64.b64encode(open(f, 'rb').read()).decode(); T = {}
for n, p in D['pieces'].items():
    L = ['mask'] + (['wood', 'oak'] if os.path.exists(S + n + '-wood.webp') else []) + (['fabric'] if 'fabric' in p['parts'] else [])
    json.dump({k: uri(S + f'{n}-{k}.webp') for k in L}, open(O + n + '.json', 'w'), separators=(',', ':'))
    if os.path.exists(S + n + '-thumb.webp'): T[n] = uri(S + n + '-thumb.webp')
json.dump(T, open(O + 'thumbs.json', 'w'), separators=(',', ':')); print(len(D['pieces']), 'pieces', len(T), 'small pictures', sum(os.path.getsize(f) for f in glob.glob(O + '*')) // 1000, 'KB')
