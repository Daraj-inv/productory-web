import cv2,numpy as np
from scipy import ndimage as nd
def lin(x): x=x/255.; return np.where(x<=.04045,x/12.92,((x+.055)/1.055)**2.4)
def near(vals,mask):
    i=nd.distance_transform_edt(~mask,return_distances=False,return_indices=True); return vals[i[0],i[1]]
def smooth(vals,mask,s):
    m=mask.astype(np.float32); d=cv2.GaussianBlur(m,(0,0),s)[...,None]
    v=cv2.GaussianBlur((vals*m[...,None]).astype(np.float32),(0,0),s)/np.maximum(d,1e-4)
    return near(v,d[...,0]>.02)
def soft(I,A,Bm,band=2):   # share of A at the A|B border, from the photo's own colours
    Ai=nd.binary_erosion(A,iterations=band); Bi=nd.binary_erosion(Bm,iterations=band)
    F=near(cv2.GaussianBlur(I,(0,0),.7),Ai); G=near(cv2.GaussianBlur(I,(0,0),.7),Bi); d=F-G
    a=np.clip((( I-G)*d).sum(2)/np.maximum((d*d).sum(2),1e-6),0,1)
    a[Ai]=1; a[nd.distance_transform_edt(~A)>band]=0
    return a.astype(np.float32),F
def keep(m,n): 
    l,k=nd.label(m); 
    if not k: return m
    s=nd.sum(m,l,range(1,k+1)); return np.isin(l,[i+1 for i in range(k) if s[i]>=n])
if __name__=="__main__":
  for n in ['sofa','chair','table']:
      im=cv2.imread(n+'.jpg')[:,:,::-1].astype(np.float32)
      sm=cv2.bilateralFilter(im,5,18,2); s=sm.sum(2)+15
      c=(sm[...,2]-sm[...,0])/s        # blue-ness: background +, white 0, wood -
      print(n,'bg',c[20:60].mean().round(3),'floor',c[820:880].mean().round(3))
      fg=c<.043
      fg=keep(fg,300); fg=~keep(~fg,60)
      wood=fg&(c<-.045) if n!='table' else fg.copy()
      wood=keep(wood,200)
      if n!='table': wood=~keep(~wood,150)&fg
      fab=fg&~wood
      vis=im*.45; vis[wood]+=np.array([140,70,0]); vis[fab]+=np.array([0,130,40])
      cv2.imwrite(n+'_seg.png',np.clip(vis,0,255)[:,:,::-1]); np.savez(n+'_seg.npz',fg=fg,wood=wood,fab=fab,c=c)
  