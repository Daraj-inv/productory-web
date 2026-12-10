import json,sys,re,os
sys.path.insert(0,'.')
from images import load
from PIL import Image
r=json.load(open('registry.json'))
NEED=sys.argv[1].split(';')
def slug(s):return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
out={}
def cover(im,W,H):
    s=max(W/im.width,H/im.height);im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS)
    x=(im.width-W)//2;y=(im.height-H)//2;return im.crop((x,y,x+W,y+H))
for sub in NEED:
    ps=[p for p in r if p['sub']==sub]
    if not ps: print('none',sub);continue
    h=[p for p in ps if 'hero' in p['imgs']]
    W,H=900,640
    if h:
        im=cover(load(*h[0]['imgs']['hero']).convert('RGB'),W,H)
    else:
        im=Image.new('RGB',(W,H),(242,242,240))
        pick=ps[:3] if len(ps)>=3 else ps
        cw=W//len(pick)
        for i,p in enumerate(pick):
            a=load(*p['imgs']['front']).convert('RGB');a=cover(a,cw,H);im.paste(a,(i*cw,0))
    f='../../img/cat/s-'+slug(sub)+'.jpg'
    im.save(f,quality=78,optimize=True,progressive=True);out[sub]='img/cat/s-'+slug(sub)+'.jpg';print(sub,f,os.path.getsize(f))
# category image for medical
ps=[p for p in r if p['cat']=='Medical & Lab' and 'hero' in p['imgs']] or [p for p in r if p['cat']=='Medical & Lab']
im=cover(load(*ps[0]['imgs'].get('hero',ps[0]['imgs']['front'])).convert('RGB'),900,640);im.save('../../img/cat/c-medical-lab.jpg',quality=78,optimize=True)
json.dump(out,open('/tmp/reg/subimg.json','w'))
