# Writes img/rp/<code>.webp and rp-data.js from data.py. Then run tools/photos/build.py ready-* (photos load through photos.js).
# usage: python3 tools/ready/build.py /mnt/project-files/photos/ready-products
import sys,os,json,glob
sys.path.insert(0,os.path.dirname(__file__))
from data import CATS,D,BIZ,KITS
from PIL import Image
src=sys.argv[1];img=0;os.makedirs('img/rp',exist_ok=True)
for f in sorted(glob.glob(os.path.join(src,'RP_*.jpg'))):
    n=int(os.path.basename(f).split('_')[1])
    im=Image.open(f).convert('RGB');w,h=im.size;th=int(w*5/4)
    if th<h: t=(h-th)//2; im=im.crop((0,t,w,t+th))
    im=im.resize((560,700),Image.LANCZOS);im.save(f'img/rp/{n}.webp',quality=74,method=6)
    img+=1
data={'cats':[dict(id=a,n=b,d=c,bg=d) for a,b,c,d in CATS],
 'doors':[dict(c=c,s=s,n=n,i=i,cat=k,sub=u) for c,s,n,i,k,u in D],
 'biz':[dict(id=a,n=b,codes=c) for a,b,c in BIZ],'kits':[dict(n=a,d=b,codes=c) for a,b,c in KITS]}
open('rp-data.js','w').write('window.RP_DATA='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';')
print(img,'photos in img/rp')
