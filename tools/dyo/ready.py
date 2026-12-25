"""Ready designs of Design Your Own (section "Signature designs, ready to order").
python3 tools/dyo/ready.py <folder with ins1..ins7>   makes img/in/<code>[b].webp (front, back), the packs and dyo-ready-data.js from ready.txt
then python3 tools/photos/build.py 'in-*'
home = in the first rows, pub = with "See all", team = only with ?all=1 (the full collection is for the client portal: pack in-3 stays out of the public site)."""
import sys,glob,json,os,re
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
SRC=sys.argv[1];W,H=660,880
def rows():
    for l in open('tools/dyo/ready.txt',encoding='utf-8'):
        if l.strip() and l[0]!='#': yield [x.strip() for x in l.split('|')]
def even(im,to=0):
    """a bluish backdrop becomes the neutral grey of the others; only its tint moves, so no edge can break. to = lightness for a backdrop that is also darker than the others"""
    L=cv2.cvtColor(np.asarray(im).astype(np.float32)/255,cv2.COLOR_RGB2LAB);h,w=L.shape[:2]
    e=np.concatenate([L[:h*3//4,:w//6].reshape(-1,3),L[:h*3//4,-w//6:].reshape(-1,3)]);t=np.median(e,0)[1:]
    if np.hypot(*t)<1.5: return im
    k=np.exp(-((L[...,1]-t[0])**2+(L[...,2]-t[1])**2)/(2*3.2**2))*np.clip((L[...,0]-48)/12,0,1);k=cv2.GaussianBlur(k,(0,0),1)
    L[...,1]-=k*t[0];L[...,2]-=k*t[1]
    if to: L[...,0]*=1+k*(to/np.median(e[:,0])-1)
    return Image.fromarray((np.clip(cv2.cvtColor(L,cv2.COLOR_LAB2RGB),0,1)*255).astype(np.uint8))
def mark(im):
    f=ImageFont.truetype('/tmp/w/jk.ttf',19) if os.path.exists('/tmp/w/jk.ttf') else ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',18)
    L=Image.new('L',(W,H));d=ImageDraw.Draw(L);t='P r o d u c t o r y';w=d.textlength(t,font=f);d.text(((W-w)/2,H*.5),t,font=f,fill=26)
    im.paste(Image.new('RGB',(W,H),(255,255,255)),(0,0),L);S=Image.new('L',(W,H));ImageDraw.Draw(S).text(((W-w)/2+1,H*.5+1),t,font=f,fill=22);im.paste((30,30,40),(0,0),S);return im
os.makedirs('img/in',exist_ok=True)
for f in glob.glob('img/in/*'): os.remove(f)
out=[];P={'in-1':[],'in-2':[],'in-3':[]}
for code,grp,name,vis,kind in rows():
    f=sorted(glob.glob(f'{SRC}/ins*/ins_{code}_*.jpg'));assert f,code
    f=sorted(f,key=lambda p:'_back' in p);n=0
    for k,p in enumerate(f[:2]):
        im=Image.open(p).convert('RGB');w,h=im.size;c=w-round(h*.75)
        if c>1: im=im.crop((c//2,0,w-c+c//2,h))
        elif c<-1: e=h-round(w/.75);im=im.crop((0,e//2,w,h-e+e//2))
        if code=='09' and k==0:   # small round app button in the corner of this one photo
            A=np.asarray(im).copy();h,w=A.shape[:2];x,y=int(w*.85),int(h*.895);S=A[y:,x:].astype(np.float32);g=np.linspace(0,1,w-x)[None,:,None]
            l=cv2.GaussianBlur(A[y:,x-8:x].astype(np.float32).mean(1,keepdims=True),(1,31),0);t=A[y-6:y,x:].astype(np.float32).mean(0,keepdims=True)
            A[y:,x:]=np.clip(l+(t-t[:,:1])*1.0+np.random.default_rng(1).normal(0,.8,S.shape),0,255);im=Image.fromarray(A).crop((round(w*.02),round(h*.02),round(w*.98),round(h*.98)))
        if code=='17' and k:   # small marks on the radio that look like a maker's name
            A=np.asarray(im).copy();x0=535-(w-round(h*.75))//2 if c>1 else 535;R=A[712:732,x0-14:x0+34];l=R[:,:3].mean(1,keepdims=True);r=R[:,-3:].mean(1,keepdims=True);g=np.linspace(0,1,R.shape[1])[None,:,None];A[712:732,x0-14:x0+34]=l+(r-l)*g;im=Image.fromarray(A)
        if int(re.match(r'\d+',code)[0])<48: im=even(im,89 if code=='17' and not k else 0)
        im=mark(im.resize((W,H),Image.LANCZOS));o=f'img/in/{code}{"b" if k else ""}.webp';im.save(o,quality=70,method=6);n+=1
        P['in-1' if vis=='home' and not k else 'in-3' if vis=='team' else 'in-2'].append(o)
    out.append([code,grp,name,vis,kind,n])
F='tools/photos/packs.json';J=json.load(open(F));J={k:v for k,v in J.items() if not k.startswith('in-')};J.update(P);json.dump(J,open(F,'w'),indent=1,ensure_ascii=False)
open('dyo-ready-data.js','w',encoding='utf-8').write('/* made by tools/dyo/ready.py from tools/dyo/ready.txt: [number, group, name, place, choices, photos] */\nwindow.DYO_READY='+json.dumps(out,ensure_ascii=False,separators=(',',':')).replace('],[','],\n[')+';\n')
print(len(out),{k:(len(v),sum(map(os.path.getsize,v))//1024) for k,v in P.items()})
