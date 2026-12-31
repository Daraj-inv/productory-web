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
    def av(m):     # local mean colour of the clean side
        w=m.astype(np.float32); d=G(w,3); v=np.dstack([G(f[...,k]*w,3) for k in range(3)])/np.maximum(d,1e-5)[...,None]; return near(v,d>.03)
    F=av(Ai); H=av(Bi); d=F-H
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
        z=joints(z,area=cv2.contourArea(p.astype(np.float32),True))
        P.append(np.round(z*16).astype(np.int32))
    o=np.zeros((h*U,w*U),np.uint8); cv2.fillPoly(o,P,255,cv2.LINE_AA,4)
    return cv2.resize(o,(w,h),interpolation=cv2.INTER_AREA).astype(np.float32)/255
def joints(z,area):
    """where two straight parts meet inwards (leg and rail) the joint is sharp, never webbed"""
    N=len(z); r=int(5*U); a0,a1=int(5*U),int(12*U)
    if N<4*a1: return z
    f=lambda k:np.roll(z,-k,0); t1=f(-a0)-f(-a1); t2=f(a1)-f(a0)
    cr=(t1[:,0]*t2[:,1]-t1[:,1]*t2[:,0])/np.maximum(np.hypot(*t1.T)*np.hypot(*t2.T),1e-6); cr=cr*np.sign(area)   # + outward corner, - inward
    c=-cr; pk=(c>.55)&(c==nd.maximum_filter1d(c,2*a1,mode='wrap')); o=z.copy()
    for i in np.flatnonzero(pk):
        L=[]
        for sg in(-1,1):
            q=z[(i+sg*np.arange(a0,a1))%N]; m=q.mean(0); v=np.linalg.svd(q-m)[2][0]; e=q-m; L.append((m,v,np.abs(e[:,0]*v[1]-e[:,1]*v[0]).max()))
        if max(L[0][2],L[1][2])>.75*U: continue
        M=np.stack([L[0][1],-L[1][1]],1)
        if abs(np.linalg.det(M))<.45: continue
        X=L[0][0]+L[0][1]*np.linalg.solve(M,L[1][0]-L[0][0])[0]
        if np.hypot(*(z-X).T).min()>5.5*U: continue
        l=L[0][0]+L[0][1]*((z[(i-r)%N]-L[0][0])@L[0][1]); h=L[1][0]+L[1][1]*((z[(i+r)%N]-L[1][0])@L[1][1])
        for j in range(-r,r+1):
            t=abs(j)/r; o[(i+j)%N]=X*(1-t)+(l if j<0 else h)*t
    return o
CORN=dict(office_desk=[(999,308),(771,330),(347,808),(369,805),(175,707),(801,604),(1013,679),(1030,677)],tv_unit=[(117,327)],corner_sofa=[(1118,696),(1104,696)],chest_of_drawers=[(342,794),(363,794),(236,746),(257,746),(958,701),(981,701)],console_table=[(436,783),(777,640)],table=[(600,381),(652,377),(619,419),(552,494),(697,478),(612,556),(343,719),(467,699),(528,636),(552,645),(575,643),(672,697),(745,717),(772,643),(871,627),(706,593),(385,392),(826,356)])
FLOOR=dict(two_seat_sofa=480,corner_sofa=530,armchair=500,lounge_chair=530,round_pouf=400,upholstered_bench=500,counter_stool=540,headboard_panel=640,round_coffee_table=475,round_side_table=490,nightstand=500,sideboard=540,tv_unit=490,chest_of_drawers=565,office_desk=510,console_table=520)
class Piece:
    GATE=(.03,.16)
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
        s.raw=edge(s.im,fg,bg,6,1,(.45,1.3)) if not fab.any() else edge(s.im,fg,bg,6 if n=='corner_sofa' else 3,1,(.6,1.3)); s.raw[z['und']]=0
        if n=='headboard_panel': s.raw[750:764,130:1060]=np.maximum(s.raw[750:764,130:1060],fg[750:764,130:1060]); s.raw[764:]=0
        s.a=glide(draw(s.raw,np.where(nw,SW,SF).astype(np.float32)),corners=CORN.get(n,()))
        d=nd.distance_transform_edt(~wood)<nd.distance_transform_edt(~fab) if fab.any() else np.ones_like(fg)
        s.aw=draw(edge(s.im,d&fg,fab,3,1)*d.astype(np.float32)**0 if fab.any() else np.ones(fg.shape,np.float32),1.0)   # wood share inside the piece
        bgm=~nd.binary_dilation(fg,iterations=4)
        s.B=near(L,bgm); s.B=np.where((nd.binary_dilation(fg,iterations=4))[...,None],near(L,bgm),L)
        if fab.any(): df=nd.distance_transform_edt(~fab); s.aw=np.where((df>2.5)&(nd.distance_transform_edt(~wood)<df),1,s.aw)
        if n=='corner_sofa':     # the base seen edge-on is only a few pixels wide
            thin=wood&~nd.binary_opening(wood,iterations=3); s.aw=np.maximum(s.aw,np.clip(G(nd.binary_dilation(thin).astype(np.float32),.7)*1.3,0,1)*(nd.distance_transform_edt(~thin)<2.5))
        # neutral backdrop, only the soft floor shadow of the photo is kept: clean floor light fitted below the wall line, fading out away from the piece
        s.B=np.where(nd.binary_dilation(bgm,iterations=1)[...,None]&bgm[...,None],L,clean(L,bgm,1)); Y=(s.B@W).astype(np.float32); Y=np.where(~fg,np.minimum(Y,L@W),Y); sh=np.zeros_like(fg)
        if n=='headboard_panel': Y[762:768,128:1090]=G(np.repeat(Y[762:770,128:1090].min(0,keepdims=True),6,0),2)
        for k in (1,2,3): sh[k:]|=fg[:-k]
        sh&=~fg; mn=nd.minimum_filter(Y+9.*fg,(5,11)); Y=np.where(sh,np.minimum(Y,G(np.minimum(mn,1),1.5)),Y); Y=np.where(fg,near(G(Y,.6),~fg).reshape(Y.shape),Y); Y=G(Y,1.0); H,Wd=Y.shape; y0=FLOOR[n]
        yy,xx=np.mgrid[0:H,0:Wd]; fl=bgm&(yy>y0+15); yy=yy/H-.5; xx=xx/Wd-.5
        A=np.stack([np.ones_like(xx),xx,yy,xx*yy,xx*xx,yy*yy],-1); w=fl.copy()
        for _ in range(14):
            c=np.linalg.lstsq(A[w][::5],Y[w][::5],rcond=None)[0]; f=A@c; w=fl&(Y>f*.985)
        d=np.clip(1-Y/np.maximum(f,.02),0,1); lo,hi=s.GATE; t=np.clip((d-lo)/(hi-lo),0,1); d=d*t*t*(3-2*t)
        up=np.clip((np.mgrid[0:H,0:Wd][0]-y0)/70.,0,1); up=up*up*(3-2*up)
        if n=='corner_sofa': up[540:,690:722]=1      # the dark gap between the two halves
        far=np.clip(1-(nd.distance_transform_edt(~fg)-60)/200,0,1); far=far*far*(3-2*far)
        d=G(d*up*far,1.0); s.shadow=1-d; s.bd=hexl('#EFEEEC')*(s.shadow**.95)[...,None]
        if fab.any():
            y=clean(L@W,fab,3)[...,0]; s.yf=y/np.percentile(y[fab],96)
        y=clean(L@W,wood,2)[...,0]
        if fab.any():
            k=wood&~nd.binary_dilation(fab,iterations=3); y2=clean(L@W,k,1)[...,0]; t=np.clip((4.5-nd.distance_transform_edt(~fab))/3,0,1); y=y*(1-t)+np.minimum(y2*.95,np.maximum(y,y2*.35))*t
        if n=='corner_sofa': y=np.where(thin,np.median(y[wood])*.8,y)
        s.yw=y; s.oak=np.clip(clean(L/np.maximum(L@W,1e-3)[...,None],wood,4),0,3); s.ywr=max(np.median(y[wood]),G(y,4)[wood].max()/2.95)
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
