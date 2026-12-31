"""Sleeve outlines given by hand, for photos where the search found none: the seam from the shoulder down to the cuff, left and right side of the picture. Run after geo/worn3."""
import json,math
R='/home/user/productory-web/'
# id: (left seam points, right seam points, y of the shoulder, y of the cuff, outer left x at the cuff, outer right x at the cuff, width/height of the photo)
H={'blank-dress-pro-dr-29-front':([.405,.05,.405,.1,.42,.2,.425,.26,.41,.33,.395,.405],None,.06,.405,.353,.647),
'blank-dress-pro-dr-29-back':([.41,.05,.41,.1,.42,.2,.428,.25,.41,.33,.392,.4],None,.06,.4,.35,.65),
'modest-fashion-k3-front':([.413,.21,.414,.3,.416,.38,.4,.5,.392,.56],None,.24,.55,.337,.66),
'modest-fashion-k3-back':([.41,.21,.41,.3,.414,.38,.4,.5,.386,.58],[.578,.21,.578,.3,.584,.42,.606,.5,.624,.58],.24,.565,.328,.668),
'dress-product-c-dr-04-front':([.375,.085,.36,.2,.342,.34,.318,.5,.305,.64],None,.075,.69,.225,.772),'dress-product-c-dr-04-back':([.375,.085,.36,.2,.342,.34,.318,.5,.305,.64],None,.075,.69,.225,.772),'dress-product-c-dr-13-front':([.385,.09,.38,.2,.368,.35,.355,.53],None,.08,.545,.29,.705),'dress-product-c-dr-13-back':([.385,.09,.38,.2,.368,.35,.355,.53],None,.08,.545,.29,.705),
'x14_07f':([.409,.2,.402,.3,.391,.385],[.6,.2,.604,.3,.613,.385],.2,.385,.326,.68),
'ww_21b':([.385,.205,.397,.26,.404,.315],[.622,.205,.612,.26,.605,.315],.205,.318,.33,.678),
'new-prayer-hood-front':([.41,.215,.43,.3,.425,.42,.417,.53],[.6,.215,.58,.3,.586,.42,.592,.53],.215,.532,.375,.628),
'new-prayer-hood-back':([.411,.215,.429,.3,.423,.42,.414,.535],[.6,.215,.58,.3,.586,.42,.592,.535],.215,.54,.369,.626),
'moroccan-modest-mr3-back':([.423,.08,.429,.2,.409,.35,.394,.475],None,.08,.48,.324,.673),
'new-belted-abaya-back':([.391,.07,.406,.2,.394,.35,.377,.45],None,.07,.455,.344,.658),
'ww_22f':([.398,.21,.41,.26,.414,.312],[.62,.21,.609,.26,.605,.312],.21,.312,0.339,0.676),'ww_22b':([.398,.21,.41,.26,.414,.312],[.62,.21,.609,.26,.605,.312],.21,.312,0.343,0.672),'ww_24f':([.398,.21,.41,.26,.414,.312],[.62,.21,.609,.26,.605,.312],.21,.312,0.335,0.676),'ww_24b':([.398,.21,.41,.26,.414,.312],[.62,.21,.609,.26,.605,.312],.21,.312,0.335,0.67),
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
rw('sv2-worn.js','window.SVW=',lambda W:[(w['ge'].update(s=.455,y=[.455,.69],cx=.51,k=.0104,b=26) or w.pop('r',0) if w['id'] in BABY else 0,put(w['ge'],H[w['id']],.7443 if w['id'] not in BABY and w['id'][:3]!='x14' else .668)) for w in W if w['id'] in H])
# swim trunks: shown on the men in training shorts, not on the rash guard photo
def trunks(W):
    W[:]=[w for w in W if w['id']!='x27_24s']
    for w in W:
        if w['id']=='x27_24f' and 'sportswear-prod-m2' in w['p']:w['p'].remove('sportswear-prod-m2')
        if w['id'] in('x13_13f','x19_11f') and 'sportswear-prod-m2' not in w['p']:w['p'].append('sportswear-prod-m2')
rw('sv2-worn.js','window.SVW=',trunks)
def bare(W):
    for w in W:
        if w['id'] in('x14_20f','x14_10f'):
            for k in 'L R la lc lw ll ra rc rw rl'.split():w['ge'].pop(k,0)
            w['ge']['s']=.2183
rw('sv2-worn.js','window.SVW=',bare)
# the swim trunks were filed as a top: they are shorts
def trunk2(D):
    for c in D['cats']:
        for u in c['subs']:
            for x in u['items']:
                if x['id']=='sportswear-prod-m2':x['t']='bottom'
                if x['id']=='headwear-catalo-31':x['n']='Bandana'
                if x['id']=='headwear-catalo-32':x['n']='Sports headband'
rw('sv2-data.js','window.SV2=',trunk2)
rw('sv2-geo.js','window.SVG2=',lambda G:[G['v'][k].update(ge={'lg':1}) for k in('sportswear-prod-m2-front','sportswear-prod-m2-back')])
rw('sv2-geo.js','window.SVG2=',lambda G:[G['v'][k+'-front'].get('ge',{}).pop('r',0) for k in('uniform-catalog-hk7','uniform-catalog-hk8','uniform-catalog-r5','uniform-catalog-r6','uniform-catalog-r8','uniform-catalog-rt2')])
