"""Builds the photos of the Size Advisor. STUDIO 8 photos are used as soon as they are in the folder given as argument 1."""
import sys,zipfile,glob,io,re,os,json
import numpy as np
from PIL import Image,ImageFilter
OUT='/home/user/sa/p/';Z='/mnt/project-files/photos/studio-sets/'
idx={}
for z in glob.glob(Z+'*.zip'):
    for n in zipfile.ZipFile(z).namelist():
        m=re.search(r'/([a-z]{2}_\d\d[fb])[^/]*/screen',n)
        if m: idx[m[1]]=(z,n)
def old(k): z,n=idx[k];return Image.open(io.BytesIO(zipfile.ZipFile(z).read(n))).convert('RGB')
def wide(i,W=1560,H=1200):
    """same photo with the plain studio wall continued left and right, so it fills any screen shape"""
    i=i.resize((round(i.width*H/i.height),H),Image.LANCZOS);s=(W-i.width)//2
    def side(b): return i.crop(b).resize((1,H),Image.BOX).resize((60,H)).filter(ImageFilter.GaussianBlur(22)).crop((29,0,31,H))
    L=side((0,0,24,H)).resize((s,H));R=side((i.width-24,0,i.width,H)).resize((W-s-i.width,H))
    o=Image.new('RGB',(W,H));o.paste(L,(0,0));o.paste(R,(s+i.width,0));o.paste(i,(s,0))
    a=np.asarray(o).astype(np.float32);x=np.arange(60)/60
    for e,d in((s,1),(s+i.width-1,-1)):                       # soften the join
        for t in range(60):
            c=e+d*t;a[:,c]=a[:,c]*x[t]+a[:,e-d]*(1-x[t])
    a+=np.random.default_rng(1).normal(0,1.1,a.shape[:2])[...,None]
    return Image.fromarray(a.clip(0,255).astype('uint8'))
have=[]
def put(k,i,card=None):
    wide(i).save(OUT+k+'.webp',quality=82);w,h=i.size
    c=card or (.08,.0,.92,.84);x0,y0,x1,y1=c;ww=(x1-x0)*w;i.crop((int(x0*w),int(y0*h),int(x1*w),int(y1*h))).resize((420,round(420*(y1-y0)*h/ww)),Image.LANCZOS).save(OUT+k+'_c.webp',quality=82);have.append(k)
TOP=(.06,.02,.94,.72);FULL=(.24,.05,.76,.44)
for k,c,f in(('m','wm_01f',TOP),('w','ww_01f',TOP),('a','wg_01f',FULL),('b','wk_01f',TOP),('g','wk_13f',TOP),('m_long','wm_03f',TOP),('m_polo','wm_07f',TOP),('m_relaxed','wm_04f',TOP),('w_relaxed','ww_05f',TOP)): put(k,old(c),f)
new=sys.argv[1] if len(sys.argv)>1 else ''
def warp(im,f,cx=.5):
    """widen or narrow the photo row by row around the middle of the body: f = [(height 0..1, width factor), ...]"""
    a=np.asarray(im).astype(np.float32);H,W=a.shape[:2];ys=np.arange(H)/H;f=sorted(f);k=np.interp(ys,[p[0] for p in f],[p[1] for p in f])
    k=np.convolve(np.pad(k,40,'edge'),np.hanning(81)/np.hanning(81).sum(),'same')[40:-40];o=np.empty_like(a);x=np.arange(W);c=cx*W
    fall=1-np.clip((np.abs(x-c)/W-.27)/.2,0,1)            # the wall far from the body stays where it is
    for y in range(H):
        q=c+(x-c)/(1+(k[y]-1)*fall)
        for z in range(3): o[y,:,z]=np.interp(q,x,a[y,:,z])
    return Image.fromarray(o.clip(0,255).astype('uint8'))
if new:
    P={}
    for p in glob.glob(new+'/**/*',recursive=True):
        m=re.search(r'sa_((?:m|w|a|tb|tg|b|g)_(?:build|age|chest|stomach|hips|wear)_\d+|baby)',p,re.I)
        if m and p.lower().endswith(('.jpg','.jpeg','.png')): P[m[1].lower()]=Image.open(p).convert('RGB')
    body=lambda k,h=1.0:[(0,h),(.19,h),(.26,k),(.9,k),(.96,1),(1,1)]
    # the app made several builds almost the same, so the steps are evened out here: photo to use, width below the neck, head
    STEP={'m':[(3,.90,.98),(3,.95,1),(3,1,1),(4,1,1),(5,1,1),(6,1.05,1.01),(7,1.14,1.03)],'w':[(1,.92,.98),(1,.98,1),(3,1.01,1),(4,1.05,1),(5,1.03,1),(6,1.06,1.01),(6,1.15,1.03)]}
    HEAD=(.2,.04,.8,.49);S={'chest':(.26,.185,.74,.43),'stomach':(.26,.31,.74,.555),'hips':(.26,.42,.74,.665)}   # no faces here, so no head is ever cut
    Q={}
    for g,L in STEP.items():
        for i,(n,k,h) in enumerate(L,1): Q[f'{g}_build_{i}']=(warp(P[f'{g}_build_{n}'],body(k,h)),HEAD)
        b=P[f'{g}_build_3'];d=.13 if g=='m' else .115
        for i,e in((1,-d),(2,0),(3,d)):
            Q[f'{g}_chest_{i}']=(warp(b,[(0,1),(.18,1),(.25,1+e),(.36,1+e),(.46,1),(1,1)]),S['chest'])
            Q[f'{g}_hips_{i}']=(warp(b,[(0,1),(.4,1),(.5,1+e*1.5),(.64,1+e*1.5),(.8,1),(1,1)]),S['hips'])
            Q[f'{g}_stomach_{i}']=(P[f'{g}_stomach_{i}'],S['stomach'])
        Q[f'{g}_stomach_3']=(warp(P[f'{g}_stomach_3'],[(0,1),(.24,1),(.42,1.12 if g=='w' else 1),(.54,1),(1,1)],.40),S['stomach'])
        z=lambda im:im.crop((int(.2*896),36,int(.8*896),36+720)).resize((896,1200),Image.LANCZOS)      # full photo to the closer crop
        Q[f'{g}_wear_2']=(z(b),TOP);Q[f'{g}_wear_1']=(z(P['m_wear_1']) if g=='m' else z(warp(P['w_build_1'],body(.95))),TOP)
        r=P[f'{g}_wear_3'];x,y,w=(.05,20,.9) if g=='m' else (.115,64,.77);Q[f'{g}_wear_3']=(r.crop((int(x*896),y,int((x+w)*896),y+int(w*1200))).resize((896,1200),Image.LANCZOS),TOP)
    for k,im in P.items():
        if k[0]=='a' or k[1:3]=='_a' or k[2:4]=='_a': Q[k]=(im,(.2,.06,.8,.5) if k[0]=='a' else HEAD)
    Q['baby']=(P['baby'],(.12,.17,.88,.88))
    for k,(im,c) in Q.items(): put(k,im,c)
# STUDIO 10: the same person in a tight, a normal and a loose T-shirt (first zip; in the second one the woman's tight T-shirt is too short)
z=Z+'stitch_t_shirt_fit_guide_photography.zip'
for n in sorted(zipfile.ZipFile(z).namelist()):
    m=re.search(r'/sa_([mw]_fit_\d)[^/]*/screen',n)
    if m: put(m[1],Image.open(io.BytesIO(zipfile.ZipFile(z).read(n))).convert('RGB'),(.05,.02,.95,.93))
open('/home/user/sa/people.js','w').write('/* made by imgs.py: the photos we have */\nconst HAVE=new Set('+json.dumps(have)+');\n')
print(have)
