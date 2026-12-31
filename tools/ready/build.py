"""Ready Catalogue data. Run after a change in tree.txt, tree.py, finished.py or more.py (new photos first: photos.py):
     python3 tools/ready/build.py && python3 tools/photos/build.py 'ready-*' 'rc-*' 'rf-*'
Writes rp-data.js (groups, categories, subcategories, types), rp-items.js (products), ar-items.js (their Arabic), the covers
img/rc/*.webp and the photo lists of both pages in tools/photos/packs.json. A type without a product stays hidden."""
import sys,os,json,re
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from finished import *
from photos import path
from PIL import Image
import match,more,tree,materials,drawn,rc,names
os.chdir(os.path.dirname(os.path.dirname(HERE)))
dump=lambda v:json.dumps(v,ensure_ascii=False,separators=(',',':'))
IT=items();DR=drawn.load();RC=rc.load();CATS,err,left=tree.read(IT,DR,RC)
assert not err and not left,(err,left)
S=match.build();G={'M':'Men','W':'Women','K':'Kids','B':'Baby','U':'Unisex','':''}
key=lambda p:path(p)[4:-5]                      # rf/N4, rp/12: photo key in the data
def price(door,p):
    if door=='rc': return RC[p]['price'] or ''
    if p[:2]=='d:': return PRICE[drawn.PRICED[door]]
    if door+'/'+p in PRICE_ITEM: return PRICE_ITEM[door+'/'+p]
    for t in (PRICE,more.PRICE):
        if door in t: return t[door]
    return CATPRICE['food'] if door in FOODS else CATPRICE['furniture']
FOODS={'dates','dried_fruits_nuts','coffee','tea_herbs','honey','spices','chocolate_sweets','drinks'}
old=json.load(open(os.path.join(HERE,'ar_words.json')));meta={x[1]:x+(g[0],) for g in tree.GROUPS for x in g[3]}
ar={};clash=[]
def say(en,a):
    if ar.setdefault(en,a)!=a: clash.append((en,ar[en],a))
# a new photo without a price group takes the one most products of its type have, or of its subcategory (rc.NEAR)
from collections import Counter
for c in CATS:
    for s in c['subs']:
        most=lambda T:([k for k,_ in Counter(price(x[0],x[1]) for t in T for x in t['p'] if price(x[0],x[1])).most_common(1)]+[''])[0]
        near=most(s['types']) if c['n'] in rc.NEAR else ''
        got=[(t,most([t]) or near) for t in s['types']]
        for t,k in got:
            for x in t['p']:
                if x[0]=='rc' and RC[x[1]]['price'] is None: RC[x[1]]['price']=k
# types: slugs, products, covers
P=[];at={};words={};cats=[];place={};slugs=set();bykind={}
for c in sorted(CATS,key=lambda c:[x[1] for g in tree.GROUPS for x in g[3]].index(c['n'])):
    if not any(t['p'] for x in c['subs'] for t in x['types']): continue      # a category without photos stays hidden
    cid,_,d,da,cover,gid=meta[c['n']];say(c['n'].replace(' and ',' & '),c['ar']);say(d,da);C=dict(id=cid,n=c['n'].replace(' and ',' & '),d=d,g=gid,subs=[]);cats.append(C);taken=set()
    for s in c['subs']:
        T=[]
        for t in s['types']:
            if not t['p']: continue
            u=tree.slug(t['n'])
            if u in slugs: u=cid+'-'+u
            slugs.add(u);ids=[]
            for door,p,n,a,who in t['p']:
                if (door,p) not in at:
                    at[door,p]=len(P);sh=names.short(c['n'],t['n'],n,a);P.append([key(p),sh[0],G[who],(p[2:] if p[:2]=='d:' else S.get(door+'/'+p) or 0),price(door,p) or '',materials.of(p,n,t['n'])]);say(*sh)
                ids.append(at[door,p]);place.setdefault(door,[]).append(('t',u,cid+'-'+tree.slug(s['n'])))
            cv=next((p[1] for p in t['p'] if p[1] not in taken),t['p'][0][1]);taken.add(cv)
            T.append(dict(s=u,n=t['n'],p=cv,i=ids));say(t['n'],t['ar']);bykind.setdefault(t['n'],u)
            w={old['types'].get(t['n'],'')}|{old['doors'].get(x[0],'') for x in t['p'] if sum(y[0]==x[0] for y in t['p'])*2>=len(t['p'])}
            words[u]=' '.join(sorted(w-{''}))
        if not T: continue
        say(s['n'],s['ar']);ids=list(dict.fromkeys(i for t in T for i in t['i']))
        X=dict(id=cid+'-'+tree.slug(s['n']),n=s['n'],q=len(ids),t=T);m=materials.shown(cid,s['n'],[P[i][5] for i in ids])
        if m: X['m']=m
        if s['up']: X['up']=cid+'-'+tree.slug(s['up'])      # shown inside that subcategory
        C['subs'].append(X)
    C['q']=len({i for s in C['subs'] for t in s['t'] for i in t['i']});C['p']=cover
for m in {p[5] for p in P if p[5]}: say(m,materials.AR[m])
# a product shows its material only where the filter shows it
use={m for c in cats for s in c['subs'] if 'm' in s for t in s['t'] for m in t['i']}
for i,p in enumerate(P):
    if i not in use: p[5]=''
# photos: one file per group of neighbouring subcategories (about 80 photos); a photo lives in one file
packs=[];home={}
for c in cats:
    for s in c['subs']:
        ph=[p for p in dict.fromkeys('img/'+P[i][0]+'.webp' for t in s['t'] for i in t['i']) if p not in home]
        if not packs or len(packs[-1])+len(ph)>90 and len(packs[-1])>30: packs.append([])
        packs[-1]+=ph
        for p in ph: home[p]=len(packs)
        s['k']=sorted({home['img/'+P[i][0]+'.webp'] for t in s['t'] for i in t['i']})
# covers: small photos of the type cards, one file per few categories
os.makedirs('img/rc',exist_ok=True)
made=set()
def cover(p):
    o='img/rc/'+key(p).replace('/','-')+'.webp'
    if o not in made:
        made.add(o);im=Image.open(path(p)).convert('RGB');w,h=im.size;cw=min(w,int(h*.8));ch=min(h,int(w*1.25));x=(w-cw)//2;y=int((h-ch)*.32)
        im.crop((x,y,x+cw,y+ch)).resize((400,500),Image.LANCZOS).save(o,quality=62,method=6)
    return o
top=[];rc=[]
for c in cats:
    c['p']=cover(c['p'])[7:-5];top.append('img/rc/'+c['p']+'.webp')
    l=[]
    for s in c['subs']:
        if s['id'] in tree.SUBCOVER: s['p']=cover(tree.SUBCOVER[s['id']])[7:-5];l.append('img/rc/'+s['p']+'.webp')
        for t in s['t']: o=cover(t['p']);t['p']=o[7:-5];l.append(o)
    l=list(dict.fromkeys(l))
    if not rc or len(rc[-1])+len(l)>110: rc.append([])
    rc[-1]+=[p for p in l if p not in rc[-1]];c['k']=len(rc)
kind=lambda L:[bykind[n] for n in L]
tcover={t['s']:'img/rc/'+t['p']+'.webp' for c in cats for s in c['subs'] for t in s['t']};tcat={t['s']:c['k'] for c in cats for s in c['subs'] for t in s['t']}
biz=[dict(id=a,n=b,t=kind(l)) for a,b,_,l in tree.BIZ];kits=[dict(n=a,d=c,t=kind(l)) for a,_,c,_,l in tree.KITS]
for _,b,a,_ in tree.BIZ: say(b,a)
for a,b,c,d,_ in tree.KITS: say(a,b);say(c,d)
for g in tree.GROUPS: say(g[1],g[2])
top+=[tcover[t] for b in biz for t in b['t'][:2]]+[tcover[t] for k in kits for t in k['t'][:3]]
# links to the doors of before 2025-12-25: the type that holds most of the door, or its subcategory when it was split
fold={}
for d,v in place.items():
    if d in DR or d=='rc': continue
    n=len(IT[d]);t=[x[1] for x in v];b=max(set(t),key=t.count);s=[x[2] for x in v if x[1]==b][0]
    fold[d]=b if t.count(b)>=.6*n else 's:'+max({x[2] for x in v},key=[x[2] for x in v].count)
for a,b in FOLD.items(): fold[a]=fold[b]
fold.update(underwear='mens-underwear',rug='woven-rugs',olive_oil='olive-oil',first_aid_kit='first-aid-kits',skirt='skirts',kids_pyjama='kids-pyjamas',wardrobe_nightstand='wardrobes')
# types that moved on 2026-12-31
fold.update({'tank-tops':'sleeveless-t-shirts','t-shirt-and-polo-dresses':'long-t-shirts','sweatshirt-and-hoodie-dresses':'s:clothing-sweatshirts','denim-jackets-and-shirts':'denim-jackets','denim-skirts-shorts-and-dungarees':'denim-shorts'})
fold={a:b for a,b in fold.items() if a not in slugs and a not in more.PRICE}
groups=[dict(id=g[0],n=g[1]) for g in tree.GROUPS]
open('rp-data.js','w').write('/* made by tools/ready/build.py */\nwindow.RP_DATA='+dump(dict(q=len({p[0] for p in P}),groups=groups,cats=cats,oldcat=tree.OLDCAT,oldsub={'clothing-jeans-and-denim':'clothing-jeans','clothing-knitwear':'clothing-pullovers-and-knitwear'},fold=fold,biz=biz,kits=kits))+';')
open('rp-items.js','w').write('/* made by tools/ready/build.py: [photo, name, who, Studio product, price group ("" = on request), material]; types in rp-data.js list them by number */\nwindow.RP_ITEMS='+dump(P)+';')
open('ar-items.js','w').write('/* made by tools/ready/build.py: Arabic of the Ready Catalogue names, and extra Arabic search words of the types */\nwindow.PT_AR='+dump(ar)+';\nwindow.RP_AR_WORDS='+dump(words)+';')
J=json.load(open('tools/photos/packs.json'))
for k in [k for k in J if re.match(r'(rf|rc)-|ready-(?!top)',k)]: del J[k]
J['ready-top']=list(dict.fromkeys(['img/rp/%s.webp'%n for n in (11,55,4,46,39)]+top))
for i,l in enumerate(rc): J[f'rc-{i+1}']=l
for i,l in enumerate(packs): J[f'rf-{i+1}']=l
json.dump(J,open('tools/photos/packs.json','w'),indent=1,ensure_ascii=False)
print('two Arabic names for one English name (first one is used):',clash)
print(len(cats),'categories,',sum(len(c['subs']) for c in cats),'subcategories,',len(slugs),'types,',len({p[0] for p in P}),'products,',len(rc),'cover files,',len(packs),'photo files')
