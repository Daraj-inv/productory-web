"""Photos of the outside sets RC1-RC15 (codes c1-01 ...) and DY1-DY3 (y1-01 ...): what they are and where they go.
rc_types.txt = types, who and price group; rc_map.json = types of RC7-RC14; rc_files.json = file name of each photo (its words choose the short name).
New photos: python3 tools/ready/rc.py <folder with rc1/ ... dy3/>   makes img/rf/<code>.webp (560x700) and rc_files.json."""
import os,re,json,sys
HERE=os.path.dirname(os.path.abspath(__file__))
# grey bars or a sketch line at the edge of some photos: cut this share of the width off each side
CROP={'c4-26':.05,'c4-27':.05,'c13-17':.08};CROPSET={'c15':.04}
WHO={**{f'c9-{n:02}':'W' for n in (1,2,3,4,5,6,7,8,9,21,22,25,32,33,35,38,39)},**{f'c9-{n:02}':'M' for n in (12,28,29,31,36,37,40,41)},'c9-42':'K','c9-43':'B','c9-34':'W','c9-49':'W','c9-50':'U'}
# subcategories where a type without a price yet takes the price group of its neighbours; elsewhere the price is on request
NEAR={'Furniture','Clothing','Kids and Baby','Modest and Gulf Wear','Uniforms and Workwear','Bags','Shoes','Home Textiles','Beauty and Personal Care','Food and Drinks','Kitchen and Dining','Cleaning and Household','Packaging'}
def load():
    """code -> dict(n=long name, who, types, price)"""
    files=json.load(open(os.path.join(HERE,'rc_files.json')));out={}
    for k,t in json.load(open(os.path.join(HERE,'rc_map.json'))).items():
        a,b=re.match(r'RC(\d+)_(\d+)',k).groups();c=f'c{a}-{b}';out[c]=dict(n=k.split('_',2)[2].replace('_',' '),who=WHO.get(c,''),types=[t],price=None)
    for l in open(os.path.join(HERE,'rc_types.txt'),encoding='utf8'):
        if l[0]=='#' or ' = ' not in l: continue
        a,b=l.strip().split(' = ');s,*n=a.split();t,w,p=([x.strip() for x in b.split('|')]+['',''])[:3]
        for i in n:
            c=f'{s}-{i}'
            if t=='-': out.pop(c,None);continue
            out[c]=dict(n=files[c],who=w,types=[x.strip() for x in t.split(';')],price='' if p in('-','ACCESSORY') else 'from.'+p if p else None)
    return out
def job(a):
    from PIL import Image
    f,o,x=a;im=Image.open(f).convert('RGB');w,h=im.size;d=int(w*x);im=im.crop((d,int(d*1.1),w-d,h-int(d*1.1)));w,h=im.size
    if w/h>.8: c=int(h*.8);im=im.crop(((w-c)//2,0,(w-c)//2+c,h))
    else: c=int(w/.8);y=int((h-c)*.45);im=im.crop((0,y,w,y+c))
    im.resize((560,700),Image.LANCZOS).save(o,quality=68,method=5)
def main():
    import glob;from multiprocessing import Pool
    files={};todo=[]
    for d in glob.glob(sys.argv[1]+'/*/'):
        m=re.fullmatch(r'(rc|dy)(\d+)',os.path.basename(d[:-1]))
        if not m: continue
        for f in glob.glob(d+'*.jpg'):
            n=re.sub(r'^(rc|dy)\d+_','',os.path.basename(f)[:-4],flags=re.I);s=('c' if m[1]=='rc' else 'y')+m[2];c=s+'-'+n[:2]
            files[c]=n[3:].replace('_',' ');todo.append((f,f'img/rf/{c}.webp',CROP.get(c,CROPSET.get(s,.012))))
    json.dump(dict(sorted(files.items())),open(os.path.join(HERE,'rc_files.json'),'w'),indent=0)
    with Pool() as P: list(P.imap_unordered(job,todo,8))
    print(len(todo))
if __name__=='__main__': main()
