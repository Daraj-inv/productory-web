import sys; from multiprocessing import Pool
from seg import *; from names import *; from rec import FLOOR
def go(n):
    im=cv2.imread(n+'.jpg')[:,:,::-1].astype(np.float32); sm=cv2.bilateralFilter(im,5,18,2); s=sm.sum(2)+15; c=(sm[...,2]-sm[...,0])/s
    b=np.median(c[:60]); fg=keep(c<b*(.32 if n=='corner_sofa' else .5),300); fg=~keep(~fg,60)
    l,k=nd.label(fg); fg=l==1+np.argmax(nd.sum(fg,l,range(1,k+1)))
    Y=sm@np.array([.3,.59,.11]); l,k=nd.label(~fg); by=np.median(Y[~fg])
    for i in range(1,k+1):            # small dark slits between cushions and frame belong to the piece
        m=l==i
        if m.sum()<900 and Y[m].mean()<by*.72: fg|=m
    for x,y in dict(armchair=[(886,535),(827,547),(793,552)]).get(n,()):   # blue light on the underside of the cushion
        q=nd.label(~fg)[0]; r=q[y-4:y+5,x-6:x+7]; v=r[r>0]
        if len(v): fg|=q==np.bincount(v).argmax()
    fg0=fg.copy(); H=len(Y); dark=((Y<92)&(c>-.07))|(Y<28); und=np.zeros_like(fg); prev=~fg[-1]; run=np.zeros(fg.shape[1],int)
    for y in range(H-2,dict(armchair=640,headboard_panel=755,sideboard=742).get(n,FLOOR[n]+20),-1):    # black contact shadow under feet is floor, not furniture
        k=fg[y]&dark[y]&prev; und[y]=k; run=np.where(k,run+1,0); prev=k|~fg[y]; und[y:y+13][:,run==(99 if n=='corner_sofa' else 11)]=False; prev&=run<(99 if n=='corner_sofa' else 11)
    if n=='headboard_panel': und[764:]=fg[764:]
    und=nd.binary_closing(und,np.ones((3,13)))&fg
    if n=='headboard_panel': und[:764]=False; fg[740:764,170:1020]=True
    fg&=~und; fg=keep(fg,300)
    if n in WOOD: wood=fg.copy()
    else: wood=keep(fg&(c<-.05),25 if n=='corner_sofa' else 200); wood=~keep(~wood,150)&fg
    if n=='headboard_panel': wood[735:,150:1040]=False
    fab=fg&~wood; vis=im*.45; vis[wood]+=np.array([140,70,0]); vis[fab]+=np.array([0,130,40])
    cv2.imwrite(n+'_seg.png',np.clip(vis,0,255)[:,:,::-1].astype(np.uint8)); np.savez(n+'_seg.npz',fg=fg,wood=wood,fab=fab,c=c,und=fg0&~fg)
    return n,round(float(b),3),round(float(np.median(c[-60:])),3),nd.label(fg)[1]
if __name__=='__main__':
    for r in Pool(4).imap(go,FAB+WOOD): print(*r)
    for k,L in (('f',FAB),('w',WOOD)):
        c=[cv2.imread(n+'_seg.png') for n in L]; cv2.imwrite('seg_'+k+'.png',np.vstack([np.hstack(c[i:i+2]) for i in(0,2,4,6)]))
