import cv2,numpy as np,glob,sys
from scipy import ndimage as nd
from seg import lin,near,keep
def unlin(x): x=np.clip(x,0,1); return 255*np.where(x<=.0031308,x*12.92,1.055*x**(1/2.4)-.055)
def hexl(h): return lin(np.array([int(h[i:i+2],16) for i in (1,3,5)],float))
W=np.array([.2126,.7152,.0722])
G=lambda x,s: cv2.GaussianBlur(x.astype(np.float32),(0,0),s)
def cover(m,s=1.1,k=1.9):      # smooth, anti-aliased outline from the clean mask
    a=G(m.astype(np.float32),s); return np.clip((a-.5)*k+.5,0,1)
def clean(L,m,e):              # pixel values untouched by the neighbour's colour
    i=nd.binary_erosion(m,iterations=e); L=np.atleast_3d(L); w=i.astype(np.float32); acc=np.zeros(L.shape,np.float32); have=np.zeros(i.shape,bool)
    for q in (1.2,2.5,5,12):       # fill the rim softly from the closest clean pixels: no streaks
        d=G(w,q); v=np.dstack([G(L[...,k]*w,q) for k in range(L.shape[2])])/np.maximum(d,1e-5)[...,None]
        n=~have&(d>.06); acc[n]=v[n]; have|=n
    acc=near(acc,have); b=np.clip(G(w,.7)*2-1,0,1)[...,None]*i[...,None]
    return L*b+acc*(1-b)
U=4; SW,SF=1.0,.8
def edge(im,A,Bm,band,sg,weight=(1,1)):
    """true outline between A and Bm: how far each pixel is from B's colour to A's colour, drawn at 4x and smoothed along the line"""
    x=im.copy(); Y=x@np.array([.299,.587,.114]); f=np.dstack([Y*weight[0],(x[...,0]-Y)*weight[1],(x[...,2]-Y)*weight[1]]).astype(np.float32)
    f=G(f,.6); Ai=nd.binary_erosion(A,iterations=band); Bi=nd.binary_erosion(Bm,iterations=band)
    # thin parts vanish when eroded: take what is left nearest
    F=near(G(f,1),Ai); H=near(G(f,1),Bi); d=F-H
    a=np.clip(((f-H)*d).sum(2)/np.maximum((d*d).sum(2),1e-3),0,1).astype(np.float32); a[Ai]=1; a[Bi]=0
    return a
def draw(a,sg):
    h,w=a.shape; b=cv2.resize(a,(w*U,h*U),interpolation=cv2.INTER_CUBIC)
    sgm=sg if np.ndim(sg) else np.full(a.shape,sg,np.float32)
    lo,hi=sgm.min(),sgm.max(); m1=G(b,lo*U)
    if hi>lo:
        t=cv2.resize(((sgm-lo)/(hi-lo)).astype(np.float32),(w*U,h*U)); m1=m1*(1-t)+G(b,hi*U)*t
    m=np.clip((m1-.5)*6+.5,0,1)      # crisp line
    return cv2.resize(m,(w,h),interpolation=cv2.INTER_AREA)
def glide(m,s1=8,s2=1.0,lim=1.1,corners=()):
    """redraw the outline as a flowing line; corners stay corners"""
    h,w=m.shape; big=(cv2.resize(m,(w*U,h*U),interpolation=cv2.INTER_CUBIC)>.5).astype(np.uint8)
    cs,hi=cv2.findContours(big,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE); P=[]
    for c in cs:
        p=c[:,0].astype(np.float64); 
        if len(p)<120: continue
        st=np.r_[0,np.cumsum(np.hypot(*np.diff(np.r_[p,p[:1]],axis=0).T))]; q=np.arange(0,st[-1],1.)
        p=np.stack([np.interp(q,st,np.r_[p[:,k],p[0,k]]) for k in (0,1)],1)
        f=lambda s:nd.gaussian_filter1d(p,s*U,axis=0,mode='wrap'); a,b=f(s1),f(s2)
        d=np.hypot(*(a-b).T)/U; d=nd.gaussian_filter1d(nd.maximum_filter1d(d,int(5*U),mode='wrap'),2*U,mode='wrap')
        k=np.clip((lim-d)/(lim*.5),0,1)[:,None]; z=a*k+b*(1-k)
        for cx,cy in corners:            # true sharp corner = where the two straight sides meet
            e=np.hypot(z[:,0]-cx*U,z[:,1]-cy*U); i=int(e.argmin())
            if e[i]>10*U: continue
            N=len(z); L=[]
            for sg in(-1,1):
                q=z[(i+sg*np.arange(int(4.5*U),int(11*U)))%N]; m=q.mean(0); L.append((m,np.linalg.svd(q-m)[2][0]))
            (p1,d1),(p2,d2)=L; M=np.stack([d1,-d2],1)
            if abs(np.linalg.det(M))<.2: continue
            X=p1+d1*np.linalg.solve(M,p2-p1)[0]
            if np.hypot(*(X-z[i]))>11*U: continue
            r=int(4.5*U); l,h2=z[(i-r)%N].copy(),z[(i+r)%N].copy()
            l=p1+d1*((l-p1)@d1); h2=p2+d2*((h2-p2)@d2)
            for j in range(-r,r+1):
                t=abs(j)/r; z[(i+j)%N]=X*(1-t)+(l if j<0 else h2)*t
        P.append(np.round(z*16).astype(np.int32))
    o=np.zeros((h*U,w*U),np.uint8); cv2.fillPoly(o,P,255,cv2.LINE_AA,4)
    return cv2.resize(o,(w,h),interpolation=cv2.INTER_AREA).astype(np.float32)/255
CORN=dict(table=[(600,381),(652,377),(619,419),(552,494),(697,478),(612,556),(343,719),(467,699),(528,636),(552,645),(575,643),(672,697),(745,717),(772,643),(871,627),(706,593),(385,392),(826,356)])
class Piece:
    def __init__(s,n):
        s.n=n; s.im=cv2.imread(n+'.jpg')[:,:,::-1].astype(np.float32); L=s.L=lin(s.im)
        z=np.load(n+'_seg.npz'); fg,fab=z['fg'],z['fab']
        core=keep(nd.binary_opening(fab,iterations=3),400)
        fab=core if core.any() else core
        if core.any(): fab=nd.binary_dilation(core,iterations=3)&z['fab']
        wood=fg&~fab
        s.fab,s.wood,s.fg=fab,wood,fg
        bg=~fg
        nw=np.zeros(fg.shape,bool) if not fab.any() else nd.distance_transform_edt(~wood)<nd.distance_transform_edt(~fab)
        if not fab.any(): nw[:]=True
        s.raw=edge(s.im,fg,bg,6,1,(.45,1.3)) if not fab.any() else edge(s.im,fg,bg,3,1); s.a=glide(draw(s.raw,np.where(nw,SW,SF).astype(np.float32)),corners=CORN.get(n,()))
        d=nd.distance_transform_edt(~wood)<nd.distance_transform_edt(~fab) if fab.any() else np.ones_like(fg)
        s.aw=draw(edge(s.im,d&fg,fab,3,1)*d.astype(np.float32)**0 if fab.any() else np.ones(fg.shape,np.float32),1.0)   # wood share inside the piece
        bgm=~nd.binary_dilation(fg,iterations=4)
        s.B=near(L,bgm); s.B=np.where((nd.binary_dilation(fg,iterations=4))[...,None],near(L,bgm),L)
        if fab.any(): s.aw=np.where(nd.distance_transform_edt(~fab)>2.5,1,s.aw)
        # neutral backdrop with the photo's own shadow
        Y=(s.B@W); yy,xx=np.mgrid[0:Y.shape[0],0:Y.shape[1]]; yy=yy/896-.5; xx=xx/1200-.5
        A=np.stack([np.ones_like(xx),xx,yy,xx*yy,xx*xx,yy*yy],-1); w=bgm.copy()
        for _ in range(12):
            c=np.linalg.lstsq(A[w][::7],Y[w][::7],rcond=None)[0]; f=A@c; w=bgm&(Y>f*.985)
        r=np.clip(G(Y,.8)/f,0,1.0); s.bd=hexl('#EFEEEC')*(r**.95)[...,None]
        s.shadow=r
        if fab.any():
            y=clean(L@W,fab,3)[...,0]; s.yf=y/np.percentile(y[fab],96)
        y=clean(L@W,wood,2)[...,0]
        if fab.any():
            k=wood&~nd.binary_dilation(fab,iterations=5); y2=clean(L@W,k,1)[...,0]; t=np.clip((6-nd.distance_transform_edt(~fab))/3,0,1); y=y*(1-t)+y2*t*.9
        s.yw=y; s.oak=clean(np.dstack([G(L[...,k],1.2) for k in range(3)])/np.maximum(G(L@W,1.2),1e-3)[...,None],wood,4); s.ywr=np.median(y[wood])
    def fabric(s,h,tex=1.6):
        c=hexl(h); lum=c@W; dark=1-lum**.45
        y=s.yf; lo=G(y,3); det=y/np.maximum(lo,1e-3)
        sh=np.clip(lo,0,1.08)**(1+.75*dark)*np.clip(det,.6,1.4)**(1+(tex-1)*dark)
        return c*sh[...,None]+.006*dark*sh[...,None]
    def woodc(s,name,grain=1.25,h=None):
        if name=='oak': return s.oak*s.yw[...,None]
        T=TEX[name]; y=s.yw/s.ywr; lo=G(y,4); det=np.clip(y/np.maximum(lo,1e-3),.4,1.8)
        li=np.clip((T[0]@W-.12)/.3,0,1)      # pale woods: gentler light so nothing burns out; dark woods: a little more grain
        t=(1-.35*li)*np.log(np.clip(lo,.02,1.8))+(grain+.5*(1-li)-.35*li)*np.log(det); t=np.where(t>.12,.12+(t-.12)*(1-.5*li),t)
        return T[0]*np.exp(t[...,None]*T[1])
    def out(s,fab=None,wood='oak',grain=1.25,bg=None):
        wd=s.woodc(wood,grain); aw=s.aw[...,None]
        if s.fab.any():
            fb=s.fabric(fab) if fab else clean(s.L,s.fab,3)
            P=wd*aw+fb*(1-aw)
        else: P=wd
        a=s.a[...,None]; return unlin(P*a+(s.bd if bg is None else bg)*(1-a)).astype(np.uint8)
def tex(p):
    x=lin(cv2.imread(glob.glob('/tmp/up/*/*/'+p+'/screen.jpeg')[0])[:,:,::-1].astype(np.float32)); x=cv2.resize(x,(300,300),interpolation=cv2.INTER_AREA).reshape(-1,3)
    m=np.median(x,0); l=np.log(np.maximum(x,1e-3)); ly=np.log(np.maximum(x@W,1e-3)); ly=ly-ly.mean()
    g=np.array([(ly*(l[:,i]-l[:,i].mean())).sum()/(ly*ly).sum() for i in range(3)]); return m,np.clip(g,.75,1.3)
TEX={k:tex(v) for k,v in dict(white='03_oak_white',honey='25_teak',walnut='07_walnut_american',wenge='39_wenge',grey='01_stain_light_grey',black='03_stain_black').items()}
save=lambda f,x: cv2.imwrite(f,x[:,:,::-1])
