import cv2,glob,numpy as np
for f in sorted(glob.glob('full/*')):
    d=np.abs(cv2.imread(f).astype(int)-cv2.imread(f.replace('full/','js/')).astype(int)).max(2)
    if d.max()>6: print(f[5:-4],np.percentile(d,99.9),d.max(),(d>6).sum())
def c(p,a,b): 
    x=cv2.imread(p); return cv2.resize(x[b:b+200,a:a+300],None,fx=3,fy=3,interpolation=2)
cv2.imwrite('z1.png',np.vstack([np.hstack([c(p,*q) for p in ps]) for ps,q in ((('tv_unit.jpg','js/tv-oak.png'),(600,300)),(('js/tv-walnut.png','js/drawers-white.png'),(600,300)),(('nightstand.jpg','js/nightstand-white.png'),(600,300)),(('armchair.jpg','js/armchair-cream-oak.png'),(680,420)))]))
from names import *;import exp47
def g(L,out,t,sfx): 
    r=[]
    for n in L:
        k=exp47.KEY[n]; r.append(np.hstack([cv2.resize(cv2.imread(p),(600,448),interpolation=cv2.INTER_AREA) for p in [n+'.jpg']+[f'js/{k}-{a}.png' for a in sfx]]))
    cv2.imwrite(out,np.vstack(r),[cv2.IMWRITE_JPEG_QUALITY,92])
A=['cream-oak','terracotta-walnut','navy-black'];B=['oak','walnut','black']
g(FAB[:4],'5-sofas-and-chairs.jpg',0,A);g(FAB[4:],'6-pouf-bench-stool-headboard.jpg',0,A);g(WOOD[:4],'7-tables-nightstand-sideboard.jpg',0,B);g(WOOD[4:],'8-tv-drawers-desk-console.jpg',0,B)
