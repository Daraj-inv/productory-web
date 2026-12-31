"""python3 tools/dyo/placed/cards.py <folder of white products from tools/dyo/next/draw.js> <out folder>
Lays the designs of list.txt on the white products (their own folds and shadows stay) and saves <id>.jpg, 720 x 900, on the light grey of all cards.
python3 tools/dyo/placed/cards.py jobs <file.json> [ids] writes the job list for draw.js first.
First colour 'none' = the product keeps its own cloth (denim, wood, glass) and only the design is laid on it.
front('id') jobs: the Studio opens these on a flat print panel, so the card takes the product photo of photos/p-*.txt (list FRONT in list.txt: a line "FRONT id id ...").
drawn(cloth, {part: colour}) in list.txt = a product with its own panels: the Studio colours the parts, no design is laid on top."""
import sys,os,re,io,base64,json,subprocess
from PIL import Image,ImageDraw,ImageFilter,ImageChops
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import art
W,H=720,900
# products with a frame: the design stays inside this part of the product
INNER={'pan-large-canvas':(.035,.028,.965,.97),'productory-wall-02':(.155,.12,.845,.88),'productory-wall-07':(.055,.04,.945,.96)}
# a loop photographed on white: its inside is cut out
HOLE={'productory-mobi-mobile-31'}
def bg():
    S=Image.new('RGB',(W,H),(236,236,235));g=Image.linear_gradient('L').rotate(90,expand=True).resize((W,H));return Image.composite(S,Image.new('RGB',(W,H),(246,246,245)),g.point(lambda v:int(v*.9)))
def jobs():
    for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'list.txt'),encoding='utf-8'):
        l=l.split('//')[0].strip()
        if l and l.split()[0] not in('FRONT','KEEP'): i,e=l.split(' = ',1);yield i.strip(),e.strip()
def front(ids,out):
    import glob
    B={}
    for f in glob.glob('photos/p-*.txt'):
        for l in open(f):
            k,_,u=l.partition('\t')
            if u and k.endswith('-front') and k[:-6] in ids: B[k[:-6]]=u.strip()
    for i,u in B.items():
        im=Image.open(io.BytesIO(base64.b64decode(u.split(',',1)[1]))).convert('RGBA');im=im.crop(im.getchannel('A').point(lambda v:255*(v>40)).getbbox());k=min(1120/1.22/im.width,1400/1.22/im.height)
        if i in HOLE: x=Image.new('L',(im.width+2,im.height+2),0);x.paste(im.convert('L'),(1,1));q=(im.width//2,im.height//2);y=x.copy();ImageDraw.floodfill(y,q,0,thresh=9);im.putalpha(ImageChops.subtract(im.getchannel('A'),ImageChops.difference(x,y).point(lambda v:255*(v>100)).crop((1,1,im.width+1,im.height+1)).filter(ImageFilter.MedianFilter(11))))
        im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS);S=Image.new('RGBA',(1120,1400),(255,255,255,0));S.paste(im,((1120-im.width)//2,(1400-im.height)//2));S.save(f'{out}/{i}.png')
    return set(ids)-set(B)
def fronts(w='FRONT'): return [i for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'list.txt'),encoding='utf-8') if l.startswith(w+' ') for i in l.split('//')[0].split()[1:]]
if __name__=='__main__' and sys.argv[1]=='jobs':
    o=[];drawn=lambda c,parts:dict(c=c,parts=parts)
    for i,e in jobs():
        if len(sys.argv)<4 or i in sys.argv[3].split(','): o.append(dict(o=i,id=i,**(eval(e) if e.startswith('drawn(') else dict(c='#FFFFFF'))))
    json.dump(o,open(sys.argv[2],'w'))
elif __name__=='__main__':
    src,out=sys.argv[1:3];only=set(sys.argv[3].split(',')) if len(sys.argv)>3 else None;os.makedirs(out,exist_ok=True);KEEP=fronts('KEEP');print('no photo:',front([i for i in fronts() if not only or i in only],src));J=[];K={}
    for i,e in jobs():
        if only and i not in only: continue
        im=Image.open(f'{src}/{i}.png').convert('RGBA').resize((W,H),Image.LANCZOS);a=im.getchannel('A');b=a.point(lambda v:255*(v>40)).getbbox();k=1000/(b[3]-b[1]);w=(b[2]-b[0])*k
        if e.startswith('drawn('): K[i]=(im,a,None);continue
        name,arg=re.match(r'(\w+)\((.*)\)$',e).groups();svg=eval(f'art.{name}({w},{arg})');K[i]=(im,a,b)
        J.append(dict(i=i,s=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><g transform="translate({b[0]},{b[1]}) scale({1/k})">{svg}</g></svg>'))
    json.dump(J,open('/tmp/placed.json','w'))
    subprocess.run(['node','-e','''const fs=require("fs"),{chromium}=require("playwright");(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:%d,height:%d}});for(const j of JSON.parse(fs.readFileSync("/tmp/placed.json"))){await p.setContent("<style>*{margin:0;background:none}svg{display:block}</style>"+j.s);await p.screenshot({path:"/tmp/placed-"+j.i+".png",omitBackground:true})}await b.close()})()'''%(W,H)],check=True)
    for i,(im,a,b) in K.items():
        if not b: d=im.convert('RGB')
        else:
            q=Image.open(f'/tmp/placed-{i}.png').convert('RGBA');A=q.getchannel('A');d=q.convert('RGB');os.remove(f'/tmp/placed-{i}.png');L=im.convert('RGB').convert('L');h=L.histogram(a.point(lambda v:255*(v>200)));n=sum(h);t=0
            for top in range(255,0,-1):
                t+=h[top]
                if t>n*.12: break
            # folds: darker than the cloth = shadow; the little that is lighter = a soft shine
            sh=L.point(lambda v:int(255*min(1,(v/top))**1.5));d=ImageChops.multiply(d,Image.merge('RGB',(sh,)*3))
            if A.getextrema()[0]<255: d=Image.composite(Image.blend(d,q.convert('RGB'),.45),im.convert('RGB'),A)
            if i in KEEP: d=Image.composite(im.convert('RGB'),d,L.point(lambda v:max(0,min(255,int((150-v)*5)))).filter(ImageFilter.GaussianBlur(.6)))
            if i in INNER: q=INNER[i];r=[b[0]+(b[2]-b[0])*q[0],b[1]+(b[3]-b[1])*q[1],b[0]+(b[2]-b[0])*q[2],b[1]+(b[3]-b[1])*q[3]];M=Image.new('L',d.size,0);M.paste(255,tuple(map(round,r)));d=Image.composite(d,im.convert('RGB'),M)
        S=bg()
        for off,bl,op in[((22,25),32,.20),((6,9),9,.20)]:
            m=ImageChops.offset(a,*off).filter(ImageFilter.GaussianBlur(bl)).point(lambda v:int(v*op));S.paste((60,60,66),(0,0),m)
        S.paste(d,(0,0),a);S.save(f'{out}/{i}.jpg',quality=93)
    print(len(K),'cards')
