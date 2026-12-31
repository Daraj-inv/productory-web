"""STUDIO 47: writes the browser layers of the 16 pieces plus one furniture.json with the first three (their files are copied unchanged)"""
import json,os,sys,shutil,glob
from multiprocessing import Pool
from rec import *; from names import *
KEY=dict(two_seat_sofa='sofa2',corner_sofa='corner',armchair='armchair',lounge_chair='lounge',round_pouf='pouf',upholstered_bench='bench',counter_stool='stool',headboard_panel='headboard',round_coffee_table='coffee',round_side_table='side',nightstand='nightstand',sideboard='sideboard',tv_unit='tv',chest_of_drawers='drawers',office_desk='desk',console_table='console')
FIRST,O,FULL='/tmp/w/pack','/tmp/w47/pack','/tmp/w47/full'
q8=lambda x:np.clip(np.round(x*255),0,255).astype(np.uint8)
CF=[('cream','oak'),('terracotta','walnut'),('navy','black')]; CW=['oak','white','walnut','black']
def go(n):
    F=json.load(open(FIRST+'/furniture.json'))['fabrics']; k=KEY[n]; P=Piece(n); h,w=P.a.shape; one=np.ones((h,w),np.float32); f=P.fab.any()
    put=lambda t,v: cv2.imwrite(f'{O}/{k}-{t}.webp',v[:,:,::-1],[cv2.IMWRITE_WEBP_QUALITY,101])
    put('mask',np.dstack([q8(P.a),q8(P.aw),q8((P.shadow**.95)**(1/2.4))]))
    if f:
        fl=G(P.yf,3); fd=np.clip(P.yf/np.maximum(fl,1e-3),.6,1.4); put('fabric',np.dstack([q8(np.sqrt(np.clip(fl,0,1.08)/1.08)),q8((fd-.6)/.8),q8(one*0)]))
    y=P.yw/P.ywr; wl=np.clip(G(y,4),y/2.2,y/.2); wd=np.clip(y/np.maximum(wl,1e-3),.2,2.2); put('wood',np.dstack([q8(np.sqrt(np.clip(wl,.004,3)/3)),q8((wd-.2)/2),q8(one*0)]))
    oak=P.oak*P.ywr*P.a[...,None]**0; m=oak[P.a>0].max(); put('oak',np.clip(unlin(np.clip(oak*.9/m,0,1)),0,255).astype(np.uint8))
    if f: [save(f'{FULL}/{k}-{a}-{b}.png',P.out(F[a],b)) for a,b in CF]
    else: [save(f'{FULL}/{k}-{b}.png',P.out(None,b)) for b in CW]
    return k,dict(w=w,h=h,parts=['fabric','wood'] if f else ['wood'],oakScale=float(m/.9))
if __name__=='__main__':
    for d in (O,FULL): shutil.rmtree(d,ignore_errors=True); os.makedirs(d)
    for f in glob.glob(FIRST+'/*'): shutil.copy2(f,O)
    D=json.load(open(FIRST+'/furniture.json'))
    for k,v in Pool(4).imap(go,FAB+WOOD): D['pieces'][k]=v
    json.dump(D,open(O+'/furniture.json','w'),indent=1); print(len(D['pieces']),{k:round(v['oakScale'],2) for k,v in D['pieces'].items()})
