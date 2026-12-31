"""Sleeve outlines given by hand, for photos where the search found none: the seam from the shoulder down to the cuff, left and right side of the picture. Run after geo/worn3."""
import json,math
R='/home/user/productory-web/'
# id: (left seam points, right seam points, y of the shoulder, y of the cuff, outer left x at the cuff, outer right x at the cuff, width/height of the photo)
H={'blank-dress-pro-dr-29-front':([.405,.05,.405,.1,.42,.2,.425,.26,.41,.33,.395,.405],None,.06,.405,.353,.647),
'blank-dress-pro-dr-29-back':([.41,.05,.41,.1,.42,.2,.428,.25,.41,.33,.392,.4],None,.06,.4,.35,.65),
'modest-fashion-k3-front':([.413,.21,.414,.3,.416,.38,.4,.5,.392,.56],None,.24,.55,.337,.66),
'modest-fashion-k3-back':([.41,.21,.41,.3,.414,.38,.4,.5,.386,.58],[.578,.21,.578,.3,.584,.42,.606,.5,.624,.58],.24,.565,.328,.668),
'uniform-catalog-hc1-back':([.424,.06,.412,.13,.406,.2,.402,.256],None,.05,.256,.312,.688),
'x27_43f':([.347,.44,.374,.55,.38,.6,.34,.69],[.674,.44,.65,.55,.647,.6,.683,.69],.46,.67,.26,.77),
'x27_42f':([.347,.44,.374,.55,.38,.6,.34,.69],[.674,.44,.65,.55,.647,.6,.683,.69],.46,.67,.26,.77),
'x27_44f':([.36,.44,.377,.52,.356,.575],[.668,.44,.65,.52,.67,.575],.46,.57,.27,.75),
'wu_08b':([.385,.2,.382,.3,.372,.42,.366,.54],[.625,.2,.63,.3,.64,.42,.637,.54],.215,.535,.3,.704),
'wu_08f':([.37,.2,.378,.3,.372,.42,.363,.54],[.62,.2,.62,.3,.617,.42,.631,.54],.215,.535,.293,.704),
'x15_27f':([.324,.2,.338,.3,.335,.42,.324,.54],[.6,.2,.589,.3,.589,.42,.598,.54],.215,.535,.258,.652)}
BABY={'x27_43f','x27_42f','x27_44f'}
def put(ge,h,A):
    L,Rr,y0,y1,xl,xr=h
    if Rr is None:Rr=[1-v if i%2==0 else v for i,v in enumerate(L)]
    for K,p,o,x in(('L',L,-.033,xl),('R',Rr,1.033,xr)):
        ge[K]=[round(v,4) for v in p+[o,p[-1],o,p[1]]]
        top=p[0]+(-.02 if K=='L' else .02);bot=(p[-2]+x)/2;dx=(bot-top)*A;dy=y1-y0;q=K.lower() if K=='R' else 'l'
        a=math.degrees(math.atan2(abs(dx),dy));ge[q+'a']=round(a if K=='L' else -a,1);ge[q+'c']=[round((top+bot)/2,4),round((y0+y1)/2,4)]
        ge[q+'l']=round(math.hypot(dx,dy)/A/ge['k'],1);ge[q+'w']=round(abs(p[-2]-x)*1.25/ge['k'],1)
    print({k:v for k,v in ge.items() if k not in 'LR'})
def rw(f,n,fn):
    t=open(R+f).read();i=t.index(n)+len(n);o,e=json.JSONDecoder().raw_decode(t[i:]);fn(o);open(R+f,'w').write(t[:i]+json.dumps(o,separators=(',',':'),ensure_ascii=False)+t[i+e:])
rw('sv2-geo.js','window.SVG2=',lambda G:[put(G['v'][k]['ge'],h,1) for k,h in H.items() if k in G['v']])
rw('sv2-worn.js','window.SVW=',lambda W:[(w['ge'].update(s=.455,y=[.455,.69],cx=.51,k=.0104,b=26) or w.pop('r',0) if w['id'] in BABY else 0,put(w['ge'],H[w['id']],.7443 if w['id'] not in BABY else .668)) for w in W if w['id'] in H])
# the swim trunks of the man in x27_24f: own entry, the design goes on the shorts, not on the shirt
def trunks(W):
    if any(w['id']=='x27_24s' for w in W):return
    b=next(w for w in W if w['id']=='x27_24f');b['p'].remove('sportswear-prod-m2')
    n=dict(b,id='x27_24s',p=['sportswear-prod-m2'],ge={},hd=.05,r=[[.405,.515,.655,.515,.405,.655]]);W.append(n)
rw('sv2-worn.js','window.SVW=',trunks)
