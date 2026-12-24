"""Prepare every library design: cut-outs, seamless repeats, light web copies, thumbnails, index.
   python3 lib.py            (reads the staged design zips, writes /tmp/lib)"""
import zipfile,json,re,io,os,sys,glob,collections
import numpy as np,cv2
from multiprocessing import Pool
D='/mnt/user-data/uploads/Claude/Productory Photos/';O='/tmp/lib/';os.makedirs(O+'f',exist_ok=True);os.makedirs(O+'t',exist_ok=True)
SKIP=('d1_slubjpg','d1_kids_k1_crew_neck_t_shirt_ajpg')
rows=json.load(open('/tmp/w/rows.json'))
B=[('all_over_seamless','p','d9'),('gulf_modern','p','r2'),('heritage_all_over','p','h1'),('heritage_textile','p','d10'),('luxury_seamless','p','d11'),('maximalist','p','r3'),('minimalist_textile','p','r4'),('seamless_pattern_design','p','d9'),('seamless_textile','p','r1'),
('contemporary_fine','a','w2'),('curated_gallery','a','w3'),('fine_art_print','a','w4'),('luxury_wall','a','w1'),('modern_wall_art_collection2','a','d7'),('modern_wall_art_collection.','a','d7'),
('cartouche','n','nf'),('automotive','g','y4'),('cairo_','g','eg2'),('cartoon_streetwear','g','c2'),('commercial_graphics','g','d'),('egyptian_streetwear','g','eg2'),('emirati','g','uae1'),('kawaii','g','c1'),('neo_','g','eg1'),('north_africa','g','d6'),('streetwear_apparel','g','y1'),('cartoon_character','g','c1x'),('graphic_drop','g','y2'),('streetwear_graphics_library','g','y3'),('studio_apparel_graphics_library.','g','d1'),('studio_apparel_graphics_library5','g','d1')]
def plan():
    out={};
    for z,n,k,w,h in rows:
        if 'graphic_design_collection' in z: continue
        b=next((x for x in B if x[0] in z),None)
        if not b: print('??',z);continue
        nm=n.split('/')[-2].lower().replace('._','_').replace('.','')
        if b[2] in('h1','d1') or z.endswith('collection2.zip'): code=b[2]+'_'+nm
        else: code=nm
        kind=b[1]
        if kind=='g' and k=='full' and re.search(r'^(d2|d3|d6|d1_pat|d1_icon)',code): kind='p'
        if re.search(r'^d1_pat',code): kind='p'
        if z.endswith('collection2.zip') and '_seamless_' in nm: kind='p'
        key=re.sub(r'[^a-z0-9_]','',code)
        if key in out or key in SKIP: continue
        out[key]=dict(z=z,n=n,bg=k,kind=kind,b=b[2])
    return out
_z={}
def load(it):
    if it['z'] not in _z:_z[it['z']]=zipfile.ZipFile(D+it['z'])
    im=cv2.imdecode(np.frombuffer(_z[it['z']].read(it['n']),np.uint8),cv2.IMREAD_UNCHANGED)
    if im.ndim==2: im=cv2.cvtColor(im,cv2.COLOR_GRAY2BGR)
    return im
def sc(a):
    f=a.astype(np.float32);r=[]
    for ax in(0,1):
        g=f if ax==0 else f.transpose(1,0,2)
        seam=np.abs(g[0]-g[-1]).mean();inn=np.abs(np.diff(g,axis=0)).mean((1,2));r.append(seam/(np.percentile(inn,75)+.8))
    return max(r)
def fixax(a):
    """make rows wrap: find the best repeat length, then hide the join along the least visible path"""
    H=a.shape[0];b=max(24,H//14);s=cv2.GaussianBlur(cv2.resize(a,(256,H),interpolation=cv2.INTER_AREA),(1,0) if 0 else (3,3),0).astype(np.float32)
    top=s[:b];best=None
    for p in range(int(H*.6),H-b+1):
        e=((s[p:p+b]-top)**2).mean()*(1+.25*(1-p/H))
        if best is None or e<best[0]:best=(e,p)
    p=best[1];A=a[p:p+b].astype(np.float32);C=a[:b].astype(np.float32);e=((A-C)**2).sum(2)
    W=a.shape[1];M=np.zeros_like(e);bt=np.zeros(e.shape,int);M[:,0]=e[:,0]
    for x in range(1,W):
        pr=M[:,x-1];c=np.stack([np.r_[np.inf,pr[:-1]],pr,np.r_[pr[1:],np.inf]]);k=c.argmin(0);M[:,x]=e[:,x]+c.min(0);bt[:,x]=k-1
    y=int(M[:,-1].argmin());path=np.zeros(W,int)
    for x in range(W-1,-1,-1):
        path[x]=y;y=min(b-1,max(0,y+bt[y,x]))
    yy=np.arange(b)[:,None];al=np.clip((yy-path[None])/5+.5,0,1)[...,None]
    out=a[:p].copy();out[:b]=(A*(1-al)+C*al).round().astype(np.uint8);return out
def mean_l(im,a): return float((cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)*(a/255.)).sum()/max(1,(a/255.).sum()))
S=None
def isnet(im):
    global S
    if S is None:
        import onnxruntime as o;so=o.SessionOptions();so.intra_op_num_threads=1;S=o.InferenceSession('/tmp/models/isnet.onnx',so,providers=['CPUExecutionProvider'])
    x=cv2.cvtColor(cv2.resize(im,(1024,1024)),cv2.COLOR_BGR2RGB).astype(np.float32)/255-.5
    y=S.run(None,{S.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0][0][0];y=(y-y.min())/(y.max()-y.min()+1e-8);return cv2.resize(y,(im.shape[1],im.shape[0]))
def cut(im,bg):
    f=im.astype(np.float32);h,w=im.shape[:2]
    e=np.concatenate([f[:6].reshape(-1,3),f[-6:].reshape(-1,3),f[:,:6].reshape(-1,3),f[:,-6:].reshape(-1,3)]);c=np.median(e,0)
    d=np.abs(f-c).max(2);key=np.clip((d-14)/46,0,1)
    m=isnet(im);sol=np.clip((m-.55)/.3,0,1)
    # solid = AI body, plus anything enclosed by the drawing (not reachable from the border)
    fl=(d<20).astype(np.uint8);fl=cv2.erode(fl,np.ones((3,3)));n,l=cv2.connectedComponents(fl);b=np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]);out=np.isin(l,b[b>0]);
    out=cv2.dilate(out.astype(np.uint8),np.ones((3,3)))>0;enc=(~out)
    a=np.where(enc,np.maximum(key,np.maximum(sol,(m>.25))),key)
    # white areas inside a drawing (bowls, eyes, cups): keep them when the AI sees them as part of the subject
    lb=np.zeros((h,w),np.uint8);lb[(d<20)&enc]=1;q,ll,st,_=cv2.connectedComponentsWithStats(lb)
    for i in range(1,q):
        if st[i,4]>60:
            z=ll==i
            if m[z].mean()>.06: a[cv2.dilate(z.astype(np.uint8),np.ones((5,5)))>0]=1
    a=np.clip(a,0,1);a=np.where(cv2.GaussianBlur(enc.astype(np.float32),(0,0),1)>.95,np.maximum(a,cv2.GaussianBlur(a.astype(np.float32),(0,0),.8)),a)
    # un-mix background colour from soft edge pixels
    al=np.maximum(a,.02)[...,None];col=np.clip((f-c*(1-al))/al,0,255);col=np.where(a[...,None]>.98,f,col)
    return col.astype(np.uint8),(a*255).astype(np.uint8)
def fit(im,m,up=False):
    k=m/max(im.shape[:2]);
    if k>=1: return im
    return cv2.resize(im,(max(1,round(im.shape[1]*k)),max(1,round(im.shape[0]*k))),interpolation=cv2.INTER_AREA)
def wr(p,im,q):cv2.imwrite(p,im,[cv2.IMWRITE_WEBP_QUALITY,q])
def one(a):
    key,it=a;r=dict(key=key,kind=it['kind'],b=it['b'])
    if os.path.exists(O+key+'.json'): return json.load(open(O+key+'.json'))
    try:
        im=load(it);k=it['kind'];r['px']=max(im.shape[:2])
        if k=='p':
            im=im[...,:3] if im.shape[2]==3 or im[...,3].min()>250 else (im[...,:3]*(im[...,3:]/255.)+255*(1-im[...,3:]/255.)).astype(np.uint8)
            s0=sc(im);r['s0']=round(s0,2)
            if key in('r2_38_ombr_abaya_field','d10_32_moroccan_beni_ourain_diamonds'):
                im=np.vstack([im,im[::-1]]);im=np.hstack([im,im[:,::-1]]);r['s1']=1.0;r['mir']=1
            elif s0>1.25:
                j=fixax(im);j=fixax(j.transpose(1,0,2)).transpose(1,0,2);s1=sc(j);r['s1']=round(s1,2)
                if s1<s0*.95: im=np.ascontiguousarray(j)
            h,w=im.shape[:2];r['ar']=round(h/w,3);wr(O+f'f/{key}.webp',fit(im,768),76);q=min(h,w);t=im[:q,:q];r['l']=round(float(im.mean()))
        elif k=='a':
            im=im[...,:3];h,w=im.shape[:2];r['ar']=round(h/w,3);wr(O+f'f/{key}.webp',fit(im,860),78);q=min(h,w);t=im[(h-q)//2:(h-q)//2+q,(w-q)//2:(w-q)//2+q]
        else:
            if im.shape[2]==4 and im[...,3].min()<20: c,al=im[...,:3],im[...,3]
            elif it['bg']=='full':
                c=im[...,:3];al=np.full(c.shape[:2],255,np.uint8);
                e=np.concatenate([c[:4].reshape(-1,3),c[-4:].reshape(-1,3),c[:,:4].reshape(-1,3),c[:,-4:].reshape(-1,3)]);
                if e.std(0).max()<9: c,al=cut(c,'x');r['cutfull']=1
                else: r['framed']=1
            else: c,al=cut(im[...,:3],it['bg'])
            ys,xs=np.where(al>40)
            if len(ys)<50: r['err']='empty';json.dump(r,open(O+key+'.json','w'),default=float);return r
            y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;im=np.dstack([c,al])[y0:y1,x0:x1];h,w=im.shape[:2];r['ar']=round(h/w,3);r['l']=round(mean_l(im[...,:3],im[...,3]));r['fill']=round(float((im[...,3]>40).mean()),2)
            wr(O+f'f/{key}.webp',fit(im,860),82)
            q=max(h,w);t=np.zeros((q,q,4),np.uint8);t[(q-h)//2:(q-h)//2+h,(q-w)//2:(q-w)//2+w]=im
        wr(O+f't/{key}.webp',cv2.resize(t,(168,168),interpolation=cv2.INTER_AREA),68)
    except Exception as e: r['err']=repr(e)
    json.dump(r,open(O+key+'.json','w'),default=float);return r
if __name__=='__main__':
    P=plan();json.dump(P,open('/tmp/lib_plan.json','w'));print(len(P),collections.Counter(v['kind'] for v in P.values()),flush=True)
    keys=sorted(P.items(),key=lambda a:a[1]['kind']!='p')
    if len(sys.argv)>1: keys=[a for a in keys if re.search(sys.argv[1],a[0])]
    with Pool(4) as p:
        R=[]
        for i,r in enumerate(p.imap_unordered(one,keys)):
            R.append(r)
            if i%100==0: print(i,flush=True)
    print('err',[r for r in R if 'err' in r]);p=[r for r in R if 's0' in r];print('repaired',sum('s1' in r and r['s1']<r['s0']*.95 for r in p),'left bad',[(r['key'],r['s0'],r['s1']) for r in p if r.get('s1',0)>1.4])
