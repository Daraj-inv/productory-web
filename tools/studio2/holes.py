import json,glob,os,numpy as np
from PIL import Image, ImageDraw
def holes(path):
    a=np.array(Image.open(path))[:,:,3]
    m=Image.fromarray(np.where(a>=128,255,0).astype('uint8'))
    m=m.copy();ImageDraw.floodfill(m,(0,0),128)
    h=np.array(m)==0
    return h.sum()/max(1,(a>=128).sum())
out={}
for f in sorted(glob.glob('/tmp/reg/sv/*.webp')):
    k=os.path.basename(f)[:-5];out[k]=round(float(holes(f)),4)
json.dump(out,open('/tmp/qa/holes.json','w'))
v=sorted(out.items(),key=lambda x:-x[1])
print(sum(1 for k,x in v if x>.01),'over 1%',sum(1 for k,x in v if x>.05),'over 5%')
print(v[:40])
