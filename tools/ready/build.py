"""Ready Products data. Run after a change in data.py or finished.py (new photos first: photos.py):
     python3 tools/ready/build.py && python3 tools/photos/build.py 'ready-*' 'rf-*'
Writes rp-data.js (doors), rp-items.js (finished products of every door), ar-items.js (their Arabic) and the
photo lists of both pages in tools/photos/packs.json."""
import sys,os,json
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from data import CATS,D,BIZ,KITS
from finished import *
from photos import path
import match
os.chdir(os.path.dirname(os.path.dirname(HERE)))
dump=lambda v:json.dumps(v,ensure_ascii=False,separators=(',',':'))
IT=items();slug={d[1] for d in D}|{n[1] for n in NEW}
assert set(IT)==slug-set(FOLD) and all(v in IT for v in FOLD.values())
code={d[1]:d[0] for d in D};to={code[a]:code.get(b) or next(n[0] for n in NEW if n[1]==b) for a,b in FOLD.items()}
order={};doors=[]
for c in [x[0] for x in CATS]:
    subs=[]
    for d in [x for x in D if x[4]==c]+[x for x in NEW if x[4]==c]:
        if d[5] not in subs: subs.append(d[5])
    for u in subs:
        for d in D+NEW:
            if d[4]!=c or d[5]!=u or d[1] in FOLD: continue
            n,i=RENAME.get(d[1],(d[2],d[3]));x=dict(c=d[0],s=d[1],n=n,i=i,cat=c,sub=u,q=len(IT[d[1]]))
            if len(d)>6: x['p']=path(d[6])
            doors.append(x)
codes=lambda cs:list(dict.fromkeys(to.get(c,c) for c in cs))
# photos of the products: one file for a group of neighbouring doors, at most 60 photos unless one door has more
packs=[];cat=None
for d in doors:
    ph=[path(p) for p,*_ in IT[d['s']]]
    if not packs or d['cat']!=cat and len(packs[-1])>30 or len(set(packs[-1])|set(ph))>60: packs.append([])
    cat=d['cat'];packs[-1]+=[p for p in ph if p not in packs[-1]];d['k']=len(packs)
json_doors=doors
data={'cats':[dict(id=a,n=b,d=c,bg=e) for a,b,c,e in CATS],'doors':json_doors,'fold':FOLD,
 'biz':[dict(id=a,n=b,codes=codes(c)) for a,b,c in BIZ],'kits':[dict(n=a,d=b,codes=codes(c)) for a,b,c in KITS]}
open('rp-data.js','w').write('window.RP_DATA='+dump(data)+';')
S=match.build();catof={d['s']:d['cat'] for d in doors};out={};ar={};clash=[]
G={'M':'Men','W':'Women','K':'Kids','B':'Baby','U':'Unisex','':''}
for s,v in IT.items():
    pk=PRICE.get(s) or CATPRICE[catof[s]];L=[]
    for p,n,a,g in v:
        r=[path(p)[4:-5],n,G[g],S.get(s+'/'+p) or 0];q=PRICE_ITEM.get(s+'/'+p)
        if q: r.append(q)
        L.append(r)
        if ar.get(n,a)!=a: clash.append((n,ar[n],a))
        ar.setdefault(n,a)
    out[s]={'p':pk,'i':L}
print('same English name, two Arabic names (first one is used):',clash)
open('rp-items.js','w').write('/* made by tools/ready/build.py: door -> price group and products [photo, name, who, Studio product, own price group] */\nwindow.RP_ITEMS='+dump(out)+';')
open('ar-items.js','w').write('/* made by tools/ready/build.py: Arabic of the finished products and of new doors */\nwindow.PT_AR='+dump(ar)+';\nwindow.RP_AR_DOORS='+dump(AR)+';\nwindow.RP_AR_SUBS='+dump(AR_SUB)+';')
P=json.load(open('tools/photos/packs.json'));img=lambda d:d.get('p') or f"img/rp/{d['c']}.webp"
for k in [k for k in P if k.startswith('rf-')]: del P[k]
for c in CATS: P['ready-'+c[0]]=[img(d) for d in doors if d['cat']==c[0]]
for i,l in enumerate(packs): P[f'rf-{i+1}']=l
json.dump(P,open('tools/photos/packs.json','w'),indent=1,ensure_ascii=False)
print(len(doors),'doors,',sum(len(v) for v in IT.values()),'products,',len(packs),'photo files')
