import json,os
from rec import *
O='/tmp/w/pack'; os.makedirs(O,exist_ok=True)
F=dict(cream='#E6DAC3',sage='#96A387',terracotta='#B4603F',blue='#7690A8',navy='#1F2D4A',forest='#24402F',charcoal='#3B3B3E',mustard='#C9973F')
q8=lambda x:np.clip(np.round(x*255),0,255).astype(np.uint8)
D=dict(pieces={},woods={})
for n in('sofa','chair','table'):
    P=Piece(n); h,w=P.a.shape; one=np.ones((h,w),np.float32)
    # mask: R = the piece, G = wood share, B = floor shadow (display-encoded)
    sh=(P.shadow**.95)**(1/2.4)
    m=np.dstack([q8(P.a),q8(P.aw),q8(sh)])
    def enc(y):  # light (R, square-root) and fine detail (G, 0.4..1.8)
        return y
    fl=G(P.yf,3) if P.fab.any() else one; fd=np.clip(P.yf/np.maximum(fl,1e-3),.6,1.4) if P.fab.any() else one
    y=P.yw/P.ywr; wl=G(y,4); wd=np.clip(y/np.maximum(wl,1e-3),.2,2.2)
    # fabric and wood maps side by side only matter on their own side; two files keep both exact
    fm=np.dstack([q8(np.sqrt(np.clip(fl,0,1.08)/1.08)),q8((fd-.6)/.8),q8(one*0)]); wm=np.dstack([q8(np.sqrt(np.clip(wl,.02,3)/3)),q8((wd-.2)/2),q8(one*0)])
    files={'mask':m,'wood':wm}; 
    if P.fab.any(): files['fabric']=fm
    for k,v in files.items(): cv2.imwrite(f'{O}/{n}-{k}.webp',v[:,:,::-1],[cv2.IMWRITE_WEBP_QUALITY,101])
    oak=P.oak*P.ywr; cv2.imwrite(f'{O}/{n}-oak.webp',np.clip(unlin(np.clip(oak*.9/ max(oak.max(),1e-6),0,1)),0,255).astype(np.uint8)[:,:,::-1],[cv2.IMWRITE_WEBP_QUALITY,101])
    D['pieces'][n]=dict(w=w,h=h,parts=(['fabric','wood'] if P.fab.any() else ['wood']),oakScale=float(oak.max()/.9))
for k,v in TEX.items(): D['woods'][k]=dict(mid=[round(float(x),5) for x in v[0]],grain=[round(float(x),3) for x in v[1]])
D['fabrics']=F
open(O+'/furniture.json','w').write(json.dumps(D,indent=1))
