"""Bring white-studio hero photos from the laptop zips into the site: neutral background, 1100x880, product centred.
Edit L (zip, name part, output) and run from the repository root."""
import zipfile,io,sys,os
import numpy as np
from PIL import Image,ImageFilter
D='/mnt/user-data/uploads/Claude/Productory Photos/stitch_'
A='architectural_products_hero_photography';W='workwear_hero_lookbook_generator';M='medical_supply_hero_catalog';H='productory_hero_photography_campaign'
L=[(W,'h13_22_scrub','img/hm/x_scrubs'),(W,'h13_24_doctor','img/hm/x_labcoat'),(W,'h13_11_hi_vis_vest','img/tx/x_hivis'),(M,'hmd_55_needles','img/hm/x_needles'),(M,'hmd_56_iv','img/hm/x_cannulas'),
(H,'09._warehouse','img/mp/x_racking'),('furniture_hero_product_photography','h18_41_steel','img/mp/x_bed'),('furniture_hero_catalogue_part_2','h18_95','img/mp/x_shelving'),('furniture_hero_catalogue_part_2','h18_85','img/fu/x_school'),
(A,'45._bronze','img/mp/x_curtainwall'),(A,'23._white','img/bm/x_bathtub'),(A,'24._charcoal','img/bm/x_showertray'),(A,'57._white','img/bm/x_firedoor'),(A,'61._glass','img/bm/x_partition'),(A,'37._frameless','img/bm/x_railing'),(A,'27._pebble','img/bm/x_mirror'),(A,'88._white','img/bm/x_waterpipes'),(H,'47._upvc','img/bm/x_drainpipes')]
OW,OH=1100,880
for z,k,out in L:
    Z=zipfile.ZipFile(D+z+'.zip');n=[x for x in Z.namelist() if k in x and x.lower().endswith(('jpg','jpeg','png'))];assert len(n)==1,(k,n)
    im=Image.open(io.BytesIO(Z.read(n[0]))).convert('RGB');a=np.asarray(im).astype(np.float32);h,w,_=a.shape
    # neutral white balance from the four corners
    c=np.concatenate([a[:60,:60].reshape(-1,3),a[:60,-60:].reshape(-1,3),a[h//2-30:h//2+30,:30].reshape(-1,3)]);m=np.median(c,0);g=m.mean()
    a=np.clip(a*(g/m)*min(1.0+ (236-g)/g if g<236 else 1,1.12),0,255)
    # product box: distance from horizontal background estimate
    bg=(np.median(a[:,:12],1,keepdims=True)+np.median(a[:,-12:],1,keepdims=True))/2
    lum=np.asarray(Image.fromarray(np.abs(a-bg).max(2).clip(0,255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)))
    ys,xs=np.where(lum>38);x0,x1=np.percentile(xs,[.3,99.7]);y0,y1=np.percentile(ys,[.3,99.7])
    B={'img/bm/x_mirror':(250,235,675,950),'img/hm/x_cannulas':(130,205,810,930)}.get(out)
    if B: x0,y0,x1,y1=B
    bw,bh=x1-x0,y1-y0;ch=max(bh*1.16,bw*1.16*OH/OW);ch=min(ch,h);cw=ch*OW/OH;cx=(x0+x1)/2;cy=(y0+y1)/2
    t=int(round(min(max(cy-ch/2,0),h-ch)));l=int(round(cx-cw/2));ch=int(ch);cw=int(cw)
    pl=max(0,-l);pr=max(0,l+cw-w)
    def side(col): # smooth vertical gradient taken from the edge
        k=np.ones(61)/61;p=np.pad(col,((30,30),(0,0)),'edge');return np.stack([np.convolve(p[:,i],k,'valid') for i in range(3)],1)
    L_=side(np.median(a[:,:10],1));R_=side(np.median(a[:,-10:],1))
    big=np.concatenate([np.repeat(L_[:,None],pl,1),a,np.repeat(R_[:,None],pr,1)],1)
    # feather the seam
    f=40
    for i in range(f):
        q=i/f
        if pl: big[:,pl+i]=big[:,pl+i]*q+L_*(1-q)
        if pr: big[:,pl+w-1-i]=big[:,pl+w-1-i]*q+R_*(1-q)
    rng=np.random.default_rng(1);big[:, :pl]+=rng.normal(0,.8,big[:, :pl].shape);big[:, pl+w:]+=rng.normal(0,.8,big[:, pl+w:].shape)
    l+=pl
    r=Image.fromarray(big.clip(0,255).astype(np.uint8)).crop((l,t,l+cw,t+ch)).resize((OW,OH),Image.LANCZOS)
    r.save(out+'.webp',quality=84,method=6);print(out,(int(x0),int(y0),int(x1),int(y1)),pl,pr,os.path.getsize(out+'.webp')//1024)
