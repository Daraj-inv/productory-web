import sys,glob,cv2,numpy as np
from multiprocessing import Pool
sys.path[:0]=['/home/user/productory-web/tools/studio2']
import os
def f(p):
    from backs2 import cut,white
    im=cv2.imread(p);m=cut(im);w,ok=white(im,m);n=os.path.basename(p)[:-4]
    cv2.imwrite(f'/tmp/w2/c20_{n}.png',np.dstack([w,(m*255).astype(np.uint8)]));return n,ok
if __name__=='__main__':
    os.makedirs('/tmp/w2',exist_ok=True)
    L=sorted(glob.glob('/tmp/new5/20/*.jpg'))
    with Pool(2)as Z:
        for r in Z.imap(f,L):print(r,flush=True)
    T=[]
    for p in L:
        o=cv2.imread(f"/tmp/w2/c20_{os.path.basename(p)[:-4]}.png",-1);a=o[...,3:]/255.;q=(o[...,:3]*a+np.array([90,110,60])*(1-a)).astype(np.uint8);q=cv2.resize(q,(380,380),interpolation=3);cv2.putText(q,os.path.basename(p)[1:22],(5,14),0,.45,(255,255,255),1);T.append(q)
    for j in range(0,len(T),20):
        q=T[j:j+20]
        while len(q)%5:q.append(q[0]*0)
        cv2.imwrite(f'/tmp/w2/k20_{j//20}.jpg',np.vstack([np.hstack(q[i:i+5])for i in range(0,len(q),5)]))
