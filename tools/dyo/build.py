"""Card photos of Design Your Own. Every product shows a design; the blank one appears only in the Studio.
1 python3 tools/dyo/build.py jobs      finished photo per product (from the Ready Catalogue) and the list still to draw -> jobs.json
2 node tools/dyo/render.js /tmp/dyo    draws the rest with the Studio (recipes.js says which designs)
3 python3 tools/dyo/build.py /tmp/dyo  img/dc/<id>.webp, the packs and the list in dyo.js (PACK, COVER)
4 python3 tools/photos/build.py 'dc-*' dyo"""
import json,os,re,subprocess,sys
from PIL import Image
sys.path.insert(0,'tools/dyo')
# cover of a category = one of its cards: Category=Studio id. Without a line: its first finished photo.
COVERS='''
Corporate gifts=productory-blan-26
Food & drinks=packaging-mocku-fb-16
Perfume & oud=productory-pack-beauty-42
Shirts=e-commerce-appa-shirts-m16
Dresses=blank-dress-pro-dr-28
Abayas=abaya-product-c-ab-06
Swimwear=sportswear-prod-w9
Fitness accessories=fitness-accesso-fa-05
Corporate wear=uniform-catalog-wt2
Bedding=bedding-product-08
Skincare, haircare & grooming=productory-pack-beauty-48
Hotel supplies=hotel-amenities-20
Boxes=blank-packaging-pk-02
Luxury boxes=luxury-packagin-pl-35
T-shirts=tee-u2
Shorts=pan-linen-shorts
Hoodies=apparel-photogr-w3
Bottles, jars & tubes=productory-pack-beauty-07
'''
TREE=open('tools/dyo/tree.js',encoding='utf-8').read()
def shelves():
    js='global.window={};require("./sv2-data.js");require("./rp-items.js");'+TREE+'''
const out=[];const all=[];window.SV2.cats.forEach(c=>c.subs.forEach(s=>s.items.forEach(p=>all.push([p,s.n]))));
const put=(n,sn)=>{for(const w of [1,0])for(const c of TREE)for(const t of c[3])if(!!t[2]===!!w&&t[1].split("|").includes(sn)&&(!w||t[2].test(n)))return [c[0],t[0]];return null};
const o={};all.forEach(([p,sn])=>{const r=put(p.n,sn);(o[r.join(" > ")]=o[r.join(" > ")]||[]).push(p)});
TREE.forEach(c=>c[3].forEach(t=>(o[c[0]+" > "+t[0]]||[]).forEach(p=>out.push({id:p.id,n:p.n,cat:c[0],type:t[0]}))));
const ph={};window.RP_ITEMS.forEach(x=>{if(x[3]&&!x[0].startsWith("rd/"))(ph[x[3]]=ph[x[3]]||[]).push([x[0],x[1]])});console.log(JSON.stringify([out,ph]))'''
    return json.loads(subprocess.check_output(['node','-e',js],text=True))
if __name__=='__main__':
    from choose import PHOTO,DRAW
    # cards.txt: new photos chosen by eye, they win; placed/list.txt: a design placed on the white product (tools/dyo/placed/cards.py <white> /tmp/placed)
    CARDS=dict(l.split('//')[0].strip().split('=') for l in open('tools/dyo/cards.txt') if '=' in l)
    PHOTO.update({k:'rf/'+v for k,v in CARDS.items()});PLACED=[l.split(' = ')[0] for l in open('tools/dyo/placed/list.txt') if ' = ' in l]
    for k in CARDS: DRAW.pop(k,None)
    P,ph=shelves();fin={}
    for x in P:
        if x['id'] in PHOTO: fin[x['id']]=PHOTO[x['id']]
        elif x['id'] in ph and x['id'] not in DRAW: fin[x['id']]=ph[x['id']][0][0]
    if sys.argv[1]=='jobs':
        jobs=[dict(x,**(DRAW.get(x['id']) or {})) for x in P if x['id'] not in fin]
        json.dump(jobs,open('tools/dyo/jobs.json','w'),ensure_ascii=False,indent=0);print(len(P),'products,',len(fin),'finished photos,',len(jobs),'to draw');sys.exit()
    src=sys.argv[1];os.makedirs('img/dc',exist_ok=True);miss=[];order=[]
    for x in P:
        o=f'img/dc/{x["id"]}.webp';f=f'/tmp/placed/{x["id"]}.jpg' if x['id'] in PLACED else f'img/{fin[x["id"]]}.webp' if x['id'] in fin else f'{src}/{x["id"]}.jpg'
        if not os.path.exists(f):   # not drawn again: the card made earlier stays
            if os.path.exists(o): order.append(x)
            else: miss.append(x['n'])
            continue
        im=Image.open(f).convert('RGB');w,h=im.size;W=min(w,round(h*.8));H=min(h,round(w/.8))
        im.crop(((w-W)//2,(h-H)//2 if h>H else 0,(w+W)//2,((h-H)//2 if h>H else 0)+H)).resize((360,450),Image.LANCZOS).save(f'img/dc/{x["id"]}.webp',quality=64,method=6);order.append(x)
    # packs: whole categories together, about 1.6 MB each
    packs=[];size=0;cats=[]
    for c in dict.fromkeys(x['cat'] for x in order):
        ids=[f'img/dc/{x["id"]}.webp' for x in order if x['cat']==c];s=sum(map(os.path.getsize,ids))
        if not packs or size+s>1_450_000: packs.append([]);size=0
        packs[-1]+=ids;size+=s;cats.append((c,len(packs)))
    COVER=dict(re.findall(r'^([^=\n]+)=(\S+)$',COVERS,re.M));names=dict.fromkeys(x['cat'] for x in order)
    cov={c:COVER.get(c) or next((x['id'] for x in order if x['cat']==c and x['id'] in fin),next(x['id'] for x in order if x['cat']==c)) for c in names}
    assert set(COVER)<=set(names),set(COVER)-set(names)
    F='tools/photos/packs.json';J=json.load(open(F));J={k:v for k,v in J.items() if not k.startswith('dc-')}
    J['dyo']=[f'img/dc/{i}.webp' for i in cov.values()]
    for i,p in enumerate(packs,1): J[f'dc-{i}']=p
    json.dump(J,open(F,'w'),indent=1,ensure_ascii=False)
    js=open('dyo.js',encoding='utf-8').read()
    a,b=js.index('/* shelves: tools/dyo/tree.js */'),js.index('/* end of shelves */')
    js=js[:a]+'/* shelves: tools/dyo/tree.js */\n'+TREE.strip()+'\nvar PACK='+json.dumps(dict(cats),ensure_ascii=False,separators=(',',':'))+';\nvar COVER='+json.dumps(cov,ensure_ascii=False,separators=(',',':'))+';\n'+js[b:]
    open('dyo.js','w',encoding='utf-8').write(js);print(len(order),'cards,',len(packs),'packs; missing:',miss)
