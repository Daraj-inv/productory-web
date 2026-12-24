"""Cover photos of Design Your Own: blank products worn or in use (out of the Studio's photos/w-*.txt) -> img/dy/<id>.webp, and the list in packs.json.
Run from the repository root, then: python3 tools/photos/build.py dyo"""
import json,re,os,io,base64
from PIL import Image
js=open('dyo.js',encoding='utf-8').read()
use=list(dict.fromkeys(re.findall(r'"((?:w[mwkgu]|hd|bg|hm|ob)_\d\d)"|"(img/r[pf]/[\w]+\.webp)"',js[js.index('var COVER'):js.index('/* end of covers */')])))
s=open('sv2-worn.js').read();W={w['id'].rstrip('f'):w for w in json.loads(s[s.index('['):s.rindex(']')+1]) if w['side']!='back'}
os.makedirs('img/dy',exist_ok=True);out=[]
for a,b in use:
    if b: out.append(b);continue
    w=W[a];t=open(w['f']).read()[w['o']:w['o']+w['n']]
    im=Image.open(io.BytesIO(base64.b64decode(t.split(',')[-1]))).convert('RGB');x,y=im.size;h=int(x*1.25)
    im.crop((0,0,x,h)).resize((560,700),Image.LANCZOS).save(f'img/dy/{a}.webp',quality=76,method=6);out.append(f'img/dy/{a}.webp')
P=json.load(open('tools/photos/packs.json'));P['dyo']=out;json.dump(P,open('tools/photos/packs.json','w'),indent=1,ensure_ascii=False);print(len(out),'covers')
