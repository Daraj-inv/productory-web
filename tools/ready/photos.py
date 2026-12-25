"""Finished-product photos for Ready Products: cuts them from the zips into img/rf/<set><no>.webp (560x700).
usage: python3 tools/ready/photos.py "<folder with the stitch_*.zip files>"   (only makes what is missing)"""
import sys,os,io,re,glob,zipfile
from multiprocessing import Pool
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from finished import SETS,items,NEW
import more
import numpy as np
from PIL import Image
W,H=560,700
def path(p):
    if p[:3]=='rp:': return f'img/rp/{p[3:]}.webp'
    if p[:2]=='d:': return f'img/rd/{p[2:]}.webp'      # drawn.py
    if p[:3]=='cg:': return f'img/cg/{p[3:]}.webp'
    return f"img/rf/{p.replace('j','burk').replace('g','gym') if p[0] in 'jg' else p}.webp"
def job(a):
    p,z,n=a
    im=Image.open(io.BytesIO(zipfile.ZipFile(z).read(n))).convert('RGB');w,h=im.size
    s=np.asarray(im.resize((90,120))).astype(float);c=np.concatenate([s[:8,:8].reshape(-1,3),s[:8,-8:].reshape(-1,3)]);m=np.median(c,0);g=m.mean()
    # pale lilac studio grey -> neutral grey (rich coloured backgrounds stay as they are)
    if g>140 and 1.5<np.ptp(m)<40 and m[2]>=m[1] and m[0]>=m[1]-3:
        k=g/m*max(1,min(236/g,241/np.percentile(s.mean(2),97)));im=im.point([min(255,int(i*k[j])) for j in range(3) for i in range(256)])
    if w/h>W/H: cw=int(h*W/H);x=(w-cw)//2;im=im.crop((x,0,x+cw,h))
    else: ch=int(w*H/W);y=int((h-ch)*.32);im=im.crop((0,y,w,y+ch))   # keep heads: take more off the bottom
    im.resize((W,H),Image.LANCZOS).save(path(p),quality=74,method=5)
def main():
    os.makedirs('img/rf',exist_ok=True);src=sys.argv[1];names={}
    sets={**SETS,**more.SETS}
    for l,(z,f) in sets.items():
        names[l]=[(q,n) for q in sorted({q for x in z.split('|') for q in glob.glob(f'{src}/stitch_{x}.zip')}) for n in zipfile.ZipFile(q).namelist() if n.lower().endswith(('jpg','jpeg','png'))]
    todo=[];bad=[]
    for p in sorted({q for v in items().values() for q,*_ in v}|{n[6] for n in NEW}):
        if ':' in p:
            if not os.path.exists(path(p)): bad.append(p)
            continue
        l=p[:2] if p[:2] in more.SETS and p[2:].isdigit() else p[0];no=p[len(l):];pre=tuple(f.format(no) for f in sets[l][1].split('|'))
        hit=[(q,n) for q,n in names[l] if any(d.startswith(pre) for d in n.split('/')[:-1])]
        if len(hit)!=1: bad.append((p,pre,[n for _,n in hit][:3]));continue
        if not os.path.exists(path(p)): todo.append((p,)+hit[0])
    print(len(todo),'to make; not found:',bad)
    with Pool() as P: list(P.imap_unordered(job,todo,8))
if __name__=='__main__': main()
