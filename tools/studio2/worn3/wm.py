import sys,glob,os,cv2,numpy as np
from multiprocessing import Pool
sys.path[:0]=['/tmp/t2','/home/user/productory-web/tools/studio2']
from use import E,S
from tab import *
FILES={}
for f in sorted(glob.glob('/tmp/new5/1[3-9]/*')):
    b=os.path.basename(f).replace('.jpg','')
    if b[0]!='s':continue
    k=b[1:6];s='b' if b[6]=='b' else 'f'
    FILES[k+s]=(f if os.path.isfile(f) else glob.glob(f+'/*')[0],b)
def base(n):
    f,b=FILES[n];im=cv2.imread(f);p=cv2.imread(f'/tmp/w2/p/{b}.png',0)
    if n[:5]in FLIP: im,p=im[:,::-1].copy(),p[:,::-1].copy()
    return im,p/255.
def comps(m,small):
    c,l,st,_=cv2.connectedComponentsWithStats(m.astype(np.uint8));o=np.zeros(m.shape,np.uint8)
    for i in range(1,c):
        if st[i,4]>small:o[l==i]=1
    return o
def poly(sh,P):
    s=np.zeros(sh,np.uint8)
    for q in P:cv2.fillPoly(s,[np.int32(np.array(q))],1)
    return s>0
def mask(n):
    cv2.setNumThreads(1);im,p=base(n);H,W=p.shape;k=n[:5];lab=cv2.cvtColor(cv2.medianBlur(im,5),cv2.COLOR_BGR2LAB).astype(int);L,a,b=lab[...,0],lab[...,1]-128,lab[...,2]-128
    yy=np.arange(H)[:,None]*np.ones(W,int);per=p>.5;C=COLR.get(k)
    skin=(a>5)&(b>9)&(L<243)|((a+b>21)&(L<150))
    if C=='denim':m=per&~skin&(b<-6)&(L>25)
    elif C=='black':m=per&(L<62)&~skin
    elif C=='grey':m=per&~skin&(L>105)&(L<205)
    elif C=='hi':m=per&(((b>32)&(a<4))|((L>125)&(abs(a)<9)&(b<12)))
    elif C=='or':m=per&((a>22)|((L>105)&(abs(a)<10)&(b<12)))
    elif C=='tan':m=per&(b>9)&(L>70)&(a<9)
    elif C=='lea':m=per&(a+b>8)&~((L>150)&(b<30))
    elif C=='hat':m=per&(L>95)
    else:
        d=DARK.get(k,120);m=per&~skin&(L>d)
    if k in CREAM:m=per&(L>95)&(a<9)&(b>1)
    if C in('denim','black','grey'):m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((21,21)))>0;m&=per&~skin
    if k in HIJ:   # pale grey scarf worn with the garment
        xx=np.arange(W)[None]*np.ones((H,1),int);h=cv2.medianBlur(im,7).max(2);s=((h<213)&(yy<350)&(yy>90)&(xx>350)&(xx<525)&(abs(a)<9)&(abs(b)<12)).astype(np.uint8);s=cv2.morphologyEx(cv2.morphologyEx(s,cv2.MORPH_CLOSE,np.ones((7,7))),cv2.MORPH_OPEN,np.ones((9,9)))
        c,l,_,_=cv2.connectedComponentsWithStats(s);g=np.bincount(l[255:310,395:465].ravel(),minlength=c);g[0]=0;s=(l==g.argmax()).astype(np.uint8);q=cv2.GaussianBlur(im,(0,0),1.2).max(2);core=(cv2.erode(s,np.ones((11,11)))>0)&(cv2.blur(q,(9,9))<199);mk=np.zeros((H,W),np.int32);mk[per]=0;mk[(~per)&(p<.2)]=3;mk[core]=1;mk[per&(cv2.erode(q,np.ones((3,3)))>219)&(s==0)&(yy>262)]=2;mk[per&(yy>355)]=2
        z=slice(240,365);r=cv2.watershed(cv2.GaussianBlur(im,(0,0),.8)[z].copy(),mk[z].copy());sc=np.zeros((H,W),bool);sc[z]=(r==1);sc[:262]=True;m&=~sc;m|=(yy>=262)&(yy<350)&per&(L>150)&(abs(a)<9)&np.pad(r==2,((240,H-365),(0,0)))
    y0,y1=BAND.get(k,BAND.get(k+n[5],(0,H)))if not(k+n[5]in BAND)else BAND[k+n[5]]
    m&=(yy>=y0)&(yy<y1)
    if n in CUT:m&=~poly(m.shape,CUT[n])
    if n in ADD:m|=poly(m.shape,ADD[n])
    if n in ONLY:m&=poly(m.shape,ONLY[n])
    m=cv2.morphologyEx(cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5))),cv2.MORPH_CLOSE,np.ones((5,5)));m=comps(m,SM.get(k,1500))
    c,l,st,_=cv2.connectedComponentsWithStats(1-m)
    for i in range(1,c):
        if st[i,4]<HOLE.get(k,450):m[l==i]=1
    if k in END:
        from worn import seam
        r=END[k][n[5]=='b'and len(END[k])>1];q=seam(im,m,r,13);m[yy>q]=0;m=comps(m,2500)
    c,l,st,_=cv2.connectedComponentsWithStats(m)
    if n[:2]=='19'and k>'19_45':m=m
    elif n[:2]!='17':
        for i in range(1,c):
            if st[i,1]>1050:m[l==i]=0
    elif n<'17_39':
        for i in range(1,c):
            if st[i,1]>1130:m[l==i]=0
    bot=None
    if k in SPL:
        s=SPL[k];s=s if isinstance(s,int) else s[n[5]=='b']
        from worn import seam
        x=np.arange(W);q=np.interp(x,*zip(*HEMS[n])) if n in HEMS else seam(im,m,s,16);xs=np.where(m[s+60:s+140].any(0))[0];tr=(x>xs.min()-12)&(x<xs.max()+12);bot=comps((m>0)&(yy>q)&tr,2500);m=comps((m>0)&(bot==0),1500)
        if k in DROP:bot=None
    return n,m,bot
def names():return sorted(n for n in FILES if n[:5]in E)
if __name__=='__main__':
    ns=[n for n in names() if len(sys.argv)<2 or any(n.startswith(a) for a in sys.argv[1:])];os.makedirs('/tmp/w2/m',exist_ok=True)
    with Pool(4) as P:R=P.map(mask,ns,2)
    T={}
    for n,m,b in R:
        cv2.imwrite(f'/tmp/w2/m/{n}.png',np.dstack([m*255,(b if b is not None else m*0)*255,m*0]))
        o=base(n)[0].astype(np.float32);e=lambda q:cv2.dilate(q,np.ones((3,3)))-cv2.erode(q,np.ones((3,3)))
        o[m>0]=o[m>0]*.6+np.array([60,60,255])*.4
        if b is not None:o[b>0]=o[b>0]*.6+np.array([255,140,0])*.4
        o=o.astype(np.uint8)
        for y in range(100,1264,100):o[y,:12]=0;cv2.putText(o,str(y),(0,y-3),0,.6,(0,0,0),2)
        o=cv2.resize(o.astype(np.uint8),(326,486),interpolation=3);cv2.putText(o,n,(60,18),0,.6,(0,0,0),2);T.setdefault(n[:2],[]).append(o)
    for s,C in T.items():
        for j in range(0,len(C),18):
            q=C[j:j+18]
            while len(q)%6:q.append(q[0]*0)
            cv2.imwrite(f'/tmp/w2/k{s}_{j//18}.jpg',np.vstack([np.hstack(q[i:i+6])for i in range(0,len(q),6)]));print(f'/tmp/w2/k{s}_{j//18}.jpg')
