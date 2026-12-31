/* Productory Design Studio v3: four steps (Product, Design, Preview, Order).
   Editing with Fabric.js 5; the picture is drawn by SVK (mock.js) from the product photo, the shape data
   in sv2-geo.js and the client's design, so the same print in the same cm shows on every photo. */
(function(){
"use strict";
const T=s=>{s=(window.PT_AS||{})[s]||s;return window.PT?PT(s):s};
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const C=window.SVC, D=window.SV2, PR=window.PT_PRICES||{}, G=window.SVG2||{}, WORN=window.SVW||[];
const LS="pt_sv3_cur", LIB="pt_sv3_lib";
const STEPS=["Product","Design","Preview","Order"];
const LW=600; /* a photo is 600 units wide in the editor */
const WH=()=>ar()?"اكتب هنا":"Your text";
const ar=()=>!!(window.PT_lang&&PT_lang()==="ar"), join=a=>a.join(ar()?"، ":", ");
const phone=()=>innerWidth<980;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- product index ---------- */
/* the cut-out of this photo lost half of the garment: it comes back when a new photo arrives */
/* not designed here: no photo yet; the rope strap for a phone is sold ready made */
const NOPHOTO=["abaya-product-c-ab-14","productory-mobi-mobile-31"];D.cats.forEach(c=>c.subs.forEach(s=>s.items=s.items.filter(i=>!NOPHOTO.includes(i.id))));
const P={}; D.cats.forEach((c,ci)=>c.subs.forEach((s,si)=>s.items.forEach(it=>{P[it.id]={it,cat:c.n,sub:s.n,b:s.b,ci,si}})));
const CIF=D.ci||{};
function loadScript(src){return new Promise(res=>{if(document.querySelector('script[data-src="'+src+'"]'))return res();const s=document.createElement("script");s.src=src;s.dataset.src=src;s.onload=res;s.onerror=res;document.body.appendChild(s)})}
const loadThumbs=cat=>CIF[cat]?loadScript(CIF[cat]):Promise.resolve();
function thumb(id){const p=P[id];if(p.it.tee)return "img/ts/"+p.it.tee+".webp";return (window.PT_CIMG||{})[p.it.k||(p.sub+"|"+p.it.n)]||""}

/* ---------- files that hold many pictures: one line per picture, name<TAB>data URI.
   Asks only for the bytes of one picture when the server allows it; otherwise reads the file as it
   arrives and hands over each picture the moment its line is complete. */
const PACK=(function(){
  const have={},files={},UP={};
  /* the preview keeps the photos as uploads (sv-packs.js, sv-blobs.js); my own server on 8123 reads the files */
  if(location.port==="8123"){window.SVPACKS=window.SVB=null}(window.SVPACKS||[]).forEach(p=>p[1].split(" ").forEach(k=>UP[k]=p[0]));let part=null,probe=null;
  const blob=uri=>{const c=uri.indexOf(","),b=atob(uri.slice(c+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:uri.slice(5,uri.indexOf(";"))}))};
  /* a line is key<TAB>photo, or "key":"photo", in an uploaded file (JSON) */
  function put(f,l){if(l[0]==='"')l=l.replace('":"',"\t").slice(1).replace(/",?\s*$/,"");const t=l.indexOf("\t");if(t<1)return;const k=l.slice(0,t);if(!have[k])try{have[k]=blob(l.slice(t+1).trim())}catch(e){return}(f.wait[k]||[]).forEach(w=>w[0](have[k]));delete f.wait[k]}
  async function eat(f,r){if(!r.body||!r.body.getReader){(await r.text()).split("\n").forEach(l=>put(f,l))}
    else{const rd=r.body.getReader(),dec=new TextDecoder();let buf=[];for(;;){const x=await rd.read();if(x.done){put(f,buf.join(""));break}const p=dec.decode(x.value,{stream:true}).split("\n");buf.push(p[0]);for(let i=1;i<p.length;i++){put(f,buf.join(""));buf=[p[i]]}}}
    f.done=true;Object.keys(f.wait).forEach(k=>{f.wait[k].forEach(w=>w[1](new Error("not in file "+k)))});f.wait={}}
  async function stream(url,first){const f=files[url];if(f.run)return;f.run=true;
    for(let n=0;n<4;n++){try{f.ctl=window.AbortController?new AbortController():null;const r=first||await fetch(url,f.ctl?{signal:f.ctl.signal}:{});first=null;if(!r.ok)throw new Error(r.status);await eat(f,r);f.run=false;return}
      catch(e){if(f.stop){f.stop=false;f.run=false;if(Object.keys(f.wait).length)stream(url);return}await new Promise(r=>setTimeout(r,600*(n+1)))}}
    f.run=false;Object.keys(f.wait).forEach(k=>f.wait[k].forEach(w=>w[1](new Error("no connection"))));f.wait={}}
  function get(url,key,off,len,grp){if(have[key])return Promise.resolve(have[key]);if(UP[key]){url="/_blob/"+UP[key];off=null}
    const f=files[url]=files[url]||{wait:{},grp};
    if(f.run||f.done||part===false||off==null)return new Promise((a,b)=>{(f.wait[key]=f.wait[key]||[]).push([a,b]);if(!f.run){
      /* another big file nobody waits for any more: stop it, so this one gets the whole line */
      if(grp)Object.values(files).forEach(o=>{if(o!==f&&o.grp===grp&&o.run&&o.ctl&&!Object.keys(o.wait).length){o.stop=true;o.ctl.abort()}});
      stream(url)}});
    /* the first call finds out if the server can send a piece of a file; the others wait for its answer */
    if(part===null&&probe)return probe.then(()=>get(url,key,off,len,grp));
    let told;if(part===null)probe=new Promise(r=>told=()=>{probe=null;r()});
    return (async()=>{let r;try{r=await fetch(url,{headers:{Range:"bytes="+off+"-"+(off+len-1)}})}catch(e){part=false;told&&told();return get(url,key,off,len,grp)}
      if(r.status===206){const t=await r.text();if(t.startsWith(key+"\t")||t.startsWith('"'+key+'"')){part=true;put(f,t.replace(/\n$/,""));told&&told();if(have[key])return have[key]}part=false;told&&told();return get(url,key,off,len,grp)}
      part=false;told&&told();const q=new Promise((a,b)=>{(f.wait[key]=f.wait[key]||[]).push([a,b])});if(!f.run)stream(url,r.ok?r:null);return q})()}
  return {get,has:k=>have[k]||""}})();
window.SV_PACK=PACK; /* the size advisor reads its photos with it */
/* product photos */
const photoOf=(pid,view)=>{const g=G.v&&G.v[pid+"-"+view];return g?PACK.get(G.f.replace("#",g.p),g.as||pid+"-"+view,g.o,g.n):Promise.resolve("")};
const paintSide=()=>$$("img[data-sv]").forEach(im=>{const [,pid,v]=im.dataset.sv.match(/^(.*)-(\w+)$/);photoOf(pid,v).then(s=>{if(s)im.src=s}).catch(()=>{})});
/* material and method photos (key "ph:..."): one file, loaded after the studio opens */
addEventListener("load",()=>PTP.load("photos/studio.txt").catch(()=>{}));
function photoKey(k){if(!k)return "";if(k.startsWith("img:"))return k.slice(4);if(k.startsWith("ph:"))return PTP.src(k.slice(3));return (window.PT_CIMG||{})[k]||""}

/* ---------- design library (sv-designs.js): every design has a key, a kind and its place in the files ---------- */
const DES=(function(){const X=window.SVD||{kinds:{},cats:{}},by={},list=[];
  Object.keys(X.kinds).forEach(kind=>X.kinds[kind].split("\n").forEach(l=>{if(!l)return;const a=l.split("|");
    const d={key:a[0],n:a[1],cats:a[2].split(","),fl:a[3],ar:+a[4]||1,f:[+a[5],+a[6],+a[7]],t:[+a[8],+a[9],+a[10]],kind};by[d.key]=d;list.push(d)}));
  /* uploaded files are JSON, 5 letters longer per line: move the start of each design */
  if(window.SVB){const g={};list.forEach(d=>(g[d.f[0]]=g[d.f[0]]||[]).push(d.f));Object.values(g).forEach(a=>a.sort((x,y)=>x[1]-y[1]).forEach((f,i)=>{f[1]+=2+5*i;f[2]+=4}))}
  const url=(p,t)=>!t&&window.SVB&&SVB[p-1]?"/_blob/"+SVB[p-1]:"photos/"+(t?"dt-":"d-")+String(p).padStart(2,"0")+".txt";
  return {by,list,cats:X.cats,full:k=>{const d=by[k];return d?PACK.get(url(d.f[0]),k,d.f[1],d.f[2],"d"):Promise.resolve("")},thumb:k=>{const d=by[k];return d?PACK.get(url(d.t[0],1),"t:"+k,d.t[1],d.t[2]):Promise.resolve("")}}})();

/* ---------- product rules ---------- */
const isLong=it=>{const b=it.v.front;return it.t==="top"&&((b[3]-b[1])/(b[2]-b[0])>1.55||/abaya/i.test(it.n))};
function rules(it){const t=isLong(it)?"long":it.t==="bottom"&&/^denim-/.test(it.id)?"denim":it.t;const b=C.T[t]||C.T.flat;if(RU[it.id])return RU[it.id];const hard=it.pcs&&(/^(box|small|flat|amenity|cup|bottle)$/.test(it.t)||/^(blank-pack|packaging-|luxury-|fitness-|blank-product)/.test(it.id)),q=SVP.of(it)||(hard&&SVP.pcm(it)?{me:SVP.pcm(it),aop:SVP.pcAop(it)}:null),m=SVP.mat(it),K=q&&SVP.KIND[q.k];if(!K&&m==null&&!(q&&q.me))return b;return RU[it.id]=Object.assign({},b,K?{meth:q.me||K.me,aop:q.aop!=null?q.aop:K.aop}:q&&q.me?{meth:q.me,aop:q.aop}:{},m!=null?{mat:m}:{})}
const RU={};
/* clothes: the size advisor knows who can wear a product and which sizes it has (tools/studio2/size) */
const FIT={};
function fitOf(it){if(rules(it).size!=="adult")return null;if(!(it.id in FIT)){const p=P[it.id];FIT[it.id]=SVF.profile({id:it.id,n:it.n,g:it.g||"",t:it.t,cat:p.cat,sub:p.sub})}return FIT[it.id]}
function sizeLists(it){const r=rules(it),p=fitOf(it);return p?SVF.lists(p):[["",r.size==="adult"?C.SZ.one:C.SZ[r.size]||C.SZ.one]]}
const sizeSet=it=>sizeLists(it).reduce((a,l)=>a.concat(l[1]),[]);
/* sizes a product no longer has are dropped, so the total is always what the client can see */
function cleanSizes(){if(!S.pid)return;const ok=sizeSet(it());Object.keys(S.sizes).forEach(k=>{if(!ok.includes(k))delete S.sizes[k]});if(S.order.size&&!ok.includes(S.order.size))S.order.size=""}
const canRecolour=it=>!!it.v.front[4];
/* colour by part: hoodies whose photos carry the part lines (tools/studio2/hoodparts.py) */
const PARTS=[["b","Hoodie body"],["s","Both sleeves"],["h","Hood"],["p","Front pocket"],["r","Cuffs and bottom band"],["d","Drawstrings"]];
const partsOf=x=>{if(x&&x.pcs)return manyPcs(x)&&canRecolour(x)?pcsOf(x).map(([v,l])=>[v==="front"?"b":v,l]):[];const lp=(((gv(x.id,"front")||{}).ge)||{}).lp;return parts0(x).map(p=>p[0]==="p"&&lp?["p","Leggings"].concat(p.slice(2)):C.PARTN[x.id]?[p[0],partName(x,p[0],p[1])]:p)};
/* the h part is usually a hood or a collar at the top; on some clothes it is a panel lower down */
const patchP=()=>!!(C.PARTN[S.pid]||{}).p;
const patchH=()=>{const h=(C.PARTN[S.pid]||{}).h;return !!h&&h!=="Collar"};
const partName=(x,k,l)=>(C.PARTN[x.id]||{})[k]||(k==="b"?"Body":l);
const parts0=x=>{const g=x&&canRecolour(x)&&gv(x.id,"front"),e=g&&g.ge,Q=e&&e.Q;return Q?PARTS.filter(([k])=>k==="b"||(k==="s"?e.L||e.R:Q[k==="d"?"s":k])):[]};
const partCol=k=>k==="b"?[S.col,S.colN]:(S.parts&&S.parts[k])||[S.col,S.colN];
const partHex=P=>P?Object.fromEntries(Object.entries(P).map(([k,v])=>[k,v[0]])):null;
let partOn="b";
/* ready combinations, by colour name: b body, then the other parts; a part that is left out keeps the body colour */
const COMBOS=[["Black, cream sleeves",{b:"Black",s:"Off white",d:"Off white"}],["Cream, black sleeves and hood",{b:"Off white",s:"Black",h:"Black",r:"Black",d:"Black"}],["Navy, grey sleeves",{b:"Navy",s:"Heather grey",d:"White"}],["Green, sand hood and pocket",{b:"Bottle green",h:"Sand",p:"Sand",d:"Bottle green"}],["White, burgundy sleeves",{b:"White",s:"Burgundy",h:"Burgundy",r:"Burgundy",d:"White"}],["Sage, off white details",{b:"Sage",p:"Off white",r:"Off white",d:"Off white"}],["Sky blue and navy",{b:"Sky blue",h:"Navy",r:"Navy",d:"White"}],["Grey, black pocket",{b:"Heather grey",p:"Black",r:"Black",d:"Black"}],["Colour blocks",{b:"Royal blue",s:"Mustard",h:"Coral",p:"Mustard",r:"Coral",d:"White"}]];
const colOf=n=>C.COL.find(c=>c[0]===n);
/* for clothes sewn from panels: names without a hood or a pocket */
const COMBOP=[["Black and cream",{b:"Black",p:"Off white",h:"Off white"}],["Cream and black",{b:"Off white",s:"Off white",p:"Black",h:"Black",r:"Black"}],["Navy and grey",{b:"Navy",s:"Navy",p:"Heather grey",h:"Heather grey",r:"Navy"}],["Green and sand",{b:"Bottle green",s:"Bottle green",p:"Sand",h:"Sand",r:"Bottle green"}],["White and burgundy",{b:"White",s:"White",p:"Burgundy",h:"Burgundy",r:"Burgundy"}],["Sage and off white",{b:"Sage",s:"Sage",p:"Off white",h:"Off white",r:"Off white"}],["Sky blue and navy",{b:"Sky blue",s:"Sky blue",p:"Navy",h:"Navy",r:"Navy"}],["Three colours",{b:"Off white",s:"Navy",p:"Mustard",h:"Navy",r:"Navy"}],["Colour blocks",{b:"Royal blue",s:"Mustard",h:"Coral",p:"Mustard",r:"Coral",d:"White"}]],combos=()=>C.PARTN[S.pid]?COMBOP:COMBOS;
const comboOf=c=>{const P={};Object.keys(c).forEach(k=>{if(k!=="b"&&partsOf(it()).some(p=>p[0]===k)){const q=colOf(c[k]);P[k]=[q[1],q[0]]}});const q=colOf(c.b);return {col:q[1],colN:q[0],parts:P}};
const isSet=it=>!!(it.v.top||it.v.bottom);
const isCloth=x=>/^(tee|dress|bottom|twill|cap|socks|scarf|towel|bedding|canvas|bag|mat)$/.test(rules(x).mat||"");
const canAop=it=>!!(rules(it).aop&&(canRecolour(it)||(it.pcs&&SVL[it.id]&&!/wood|crate|acrylic|tray/i.test(it.n))));
const LONGWEAR=/abaya|kaftan|caftan|jalabiya|galabeya|galabia|thobe|kandura|dishdasha|djellaba|takchita|bisht|prayer dress|isdal/i,CLOSED=/closed|butterfly|kaftan|pullover|slip|one-piece/i;
const legsIn=it=>{const g=gv(it.id,it.v.bottom?"bottom":"front");return !!(g&&g.ge&&g.ge.lg)};
/* products opened flat, piece by piece (tools/studio2/flat.py): pcs = [view, name, width cm, height cm, kind] */
const pcsOf=it=>(it.pcs||[]).filter(p=>p[4]!=="look"),manyPcs=it=>pcsOf(it).length>1;
const pcsAreas=it=>pcsOf(it).reduce((o,[v,l,w,h,k,own])=>o.concat(C.PCS[k](w,h,own).map(a=>Object.assign(a,{id:(v==="front"?"":v)+a.id,v,cm:[(a.r[2]-a.r[0])*w,(a.r[3]-a.r[1])*h],max:[w,h],piece:manyPcs(it)?l:""})).map(a=>{const q=C.SPOT[it.id];return q&&(v==="front"||it.id==="blank-product-c-pr-08")&&/ff$/.test(a.id)?Object.assign(a,{r:q[2],l:q[0],h:q[1],cm:[(q[2][2]-q[2][0])*w,(q[2][3]-q[2][1])*h],fx:1}):a})),[]);
const areaName=a=>a?T(a.l)+(a.piece?" · "+T(a.piece):""):"";
function areasOf(it){if(it.pcs)return pcsAreas(it);const r=rules(it);let out=[];
  if(isSet(it)){
    if(it.v.top)C.T.top.areas.filter(a=>a.v==="front").forEach(a=>out.push(Object.assign({},a,{id:"t"+a.id,v:"top",piece:"Top"})));
    if(it.v.bottom)C.T.bottom.areas.filter(a=>a.v==="front").forEach(a=>out.push(Object.assign({},a,{id:"b"+a.id,v:"bottom",piece:"Bottom"})));
    if(it.v.back)C.T.top.areas.filter(a=>a.v==="back").forEach(a=>out.push(Object.assign({},a)))}
  else r.areas.concat(it.t==="top"&&LONGWEAR.test(it.n||"")?C.TRIM.filter(a=>/^o[lr]$/.test(a.id)?opens(it)||C.OPENT[it.id]||/abaya/i.test(it.n)&&!CLOSED.test(it.n):a.id==="nk"?!(opens(it)||C.OPENT[it.id]||/abaya/i.test(it.n)&&!CLOSED.test(it.n)):true):[]).forEach(a=>{if(a.v==="back"&&!it.v.back)return;out.push(Object.assign({},a))});
  /* a garment worn open has a place on each front panel; under lapels and wraps there is no place across the front */
  if(C.OPENT[it.id])out=C.PANEL.concat(out).filter(a=>a.id!=="cc").map(a=>a.id==="ff"?Object.assign(a,{l:"Both sides of the opening",h:"The design is split in two halves, one on each side"}):Object.assign({},a));
  if(C.LAPEL.test(it.id))out=out.filter(a=>!/^t?(ff|cc)$/.test(a.id)||it.id===S.pid&&Object.values(S.design||{}).some(l=>(l||[]).some(o=>o.area===a.id)));
  else if(!C.OPENT[it.id]&&splitB(it))out.forEach(a=>{if(/^t?(ff|cc)$/.test(a.id))a.h="Split at the zip or the buttons, half on each side"});
  /* a skirt has no legs: one print on each side of the front, nothing down the side */
  if(/short/i.test(it.n||""))out=out.filter(a=>!/^b?[lr]f$/.test(a.id));
  if(!legsIn(it))out=out.filter(a=>!/^b?[lr][of]$|^k[lr]$|^b?wl$/.test(a.id)).map(a=>/skirt/i.test(it.n||"")&&/^[lr]l$/.test(a.id)?Object.assign(a,a.id==="ll"?{l:"Left side",h:"On the front, left side"}:{l:"Right side",h:"On the front, right side"}):a);
  if(/sleeveless|tank|camisole|singlet|vest\b|gilet|strapless|tube top|bandeau/i.test(it.n||""))out=out.filter(a=>!/^[tb]?[lr]s$/.test(a.id));
  /* wall art: the print has the size in its name */
  if(it.t==="print"){const n=it.n,q=/ (\d+) x (\d+) cm/.exec(n),m=q?[+q[1],+q[2]]:/A4/.test(n)?[21,29.7]:/A2/.test(n)?[42,59.4]:/50\s?cm/.test(n)?[50,50]:/panoramic/i.test(n)?[90,30]:/roll up/i.test(n)?[85,200]:/growth/i.test(n)?[20,120]:/name sign/i.test(n)?[40,15]:null;out.forEach(a=>{if(C.WALL[it.id])a.r=C.WALL[it.id]});if(m)out.forEach(a=>{a.cm=[m[0]*(a.r[2]-a.r[0]),m[1]*(a.r[3]-a.r[1])];a.max=m})}
  /* aprons: the bib first, and the whole apron; a waist apron has no bib */
  if(it.t==="apron"){const bib=/bib|barista/i.test(it.n);return (bib?out:[Object.assign({},out[0],{l:"Front",h:"In the middle of the apron",r:[.2,.22,.8,.62],cm:[36,24]})]).concat({id:"wa",l:"Whole apron",h:"One design from top to hem",v:"front",r:bib?[.14,.15,.86,.96]:[.08,.12,.92,.96],cm:[60,bib?75:55]})}
  /* what is not a garment: the printed part, its name and its real size come from one table (print-parts.js) */
  const qp=SVP.of(it),bx=it.v.front;if(qp&&qp.m&&!qp.keep){const K=SVP.KIND[qp.k]||{},W=qp.h*(bx[2]-bx[0])/(bx[3]-bx[1]),m=qp.m;return [{id:"ff",l:qp.l||K.l,h:qp.t||K.t,v:"front",r:m.slice(0,4).map(n=>n/100),cm:[(m[2]-m[0])/100*W,(m[3]-m[1])/100*qp.h],ang:m[4]||0,fx:1}].concat(r.areas.filter(a=>a.v==="back"&&it.v.back))}
  const ce=C.CELLS[it.id];if(ce){const [m,l]=ce,b=it.v.front,c=l[m],w=(b[2]-b[0])*1000,h=(b[3]-b[1])*1000,x=(c[0]-b[0]*1000)/w,y=(c[1]-b[1]*1000)/h,q=[c[2]/w/2,c[3]/h/2];
    return [{id:"ff",l:"On every sticker",h:"The design repeats on all the stickers",v:"front",r:[x-q[0],y-q[1],x+q[0],y+q[1]],cm:[c[2]/w*20,c[3]/w*20],fx:1},{id:"lg",l:"One picture on the whole sheet",h:"The cut lines of the stickers run through it",v:"front",r:[.01,.01,.99,.99],cm:[19.6,h/w*19.6],fx:1}]}
  const sp=C.SPOT[it.id];if(sp)return [{id:"ff",l:sp[0],h:sp[1],v:"front",r:sp[2],cm:sp[3],ang:sp[4]||0,fx:1}].concat(r.areas.filter(a=>a.v==="back"&&it.v.back&&!(it.ar&&it.ar[a.id]===null)));
  if(it.ar&&it.id!=="tee-w7")out=out.filter(a=>it.ar[a.id]!==null||C.ARMS.has(it.id)&&/^[lr]s$/.test(a.id)||C.OPENT[it.id]&&a.id==="ff"||C.LAPEL.test(it.id)&&/^[lr]c$/.test(a.id)).map(a=>it.ar[a.id]?Object.assign(a,{r:it.ar[a.id]}):a);
  if(/coverall|boiler|jumpsuit|overall/i.test(it.n||"")||/^gym-burkini/.test(it.id))out=out.filter(a=>!/^(hm|bh)$/.test(a.id));
  out=out.filter(a=>!/^t?x[fb]$/.test(a.id)||((gv(it.id,a.v)||{}).ge||{}).b&&((gv(it.id,a.v)||{}).ge||{}).k&&!(/f$/.test(a.id)&&(C.OPENT[it.id]||C.LAPEL.test(it.id)))&&!(it.ar&&!/^(tee-w7|sportswear-prod-u2)$/.test(it.id)&&it.ar[/f$/.test(a.id)?"ff":"bf"]===null));
  /* a sleeve print needs a sleeve in the photo */
  const once={};out=out.filter(a=>once[a.id]?false:once[a.id]=true);
  return out.filter(a=>{const m=a.id.match(/^t?([lr])[sk]$/);if(!m)return true;if(it.id==="white-dress-cat-32")return false;const g=gv(it.id,a.v);return !(g&&g.ge&&g.ge.k&&!(g.ge[m[1]==="l"?"R":"L"]||[]).length)})}
/* the outline of a sleeve on a product photo: a strip of the body beside a hanging sleeve is not sleeve. Row by row the sleeve is the
   outer piece of cloth; where a gap opens the outline goes through the gap, and it stops where the sleeve ends */
/* a short sleeve ends where its length says, not at the hem of the dress */
function capArms(sp,pg){const ge=sp.ge;if(!ge||!ge.k||!ge.s)return ge;const o={},A=sp.w/sp.h;for(const [K,l] of [["L","l"],["R","r"]]){const P=ge[K],q=pg&&pg[l+"l"];if(!Array.isArray(P)||q>=34)continue;const far=g=>{const t=(g[l+"a"]||0)*Math.PI/180;return (g[l+"l"]*Math.abs(Math.cos(t))+(g[l+"w"]||18)*Math.abs(Math.sin(t)))*.5*1.3};let m;
    if(ge[l+"l"]>100&&q<34&&pg[l+"c"])m=ge.s+((pg[l+"c"][1]-pg.s)/(pg.k*(sp.pa||A))+far(pg))*1.15*ge.k*A;else if(ge[l+"l"]>0&&ge[l+"l"]<34&&ge[l+"c"])m=ge[l+"c"][1]+far(ge)*ge.k*A;else continue;m+=.008;
    if(P.some((v,i)=>i%2&&v>m))o[K]=P.map((v,i)=>i%2?Math.min(v,m):v)}return o.L||o.R?Object.assign({},ge,o):ge}
function gapArms(sp){const ge=sp.ge;if(!ge||!ge.k||sp.worn)return ge;const Z=clothOf(sp),w=Z.w,h=Z.h,out={};
  const on=(x,y)=>Z.d[(y*w+x)*4+Z.ch]>127;
  for(const K of ["L","R"]){const P=ge[K];if(!Array.isArray(P)||P.length<8)continue;const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d",{willReadFrequently:true});g.beginPath();for(let i=0;i<P.length;i+=2)g[i?"lineTo":"moveTo"](P[i]*w,P[i+1]*h);g.closePath();g.fill();const m=g.getImageData(0,0,w,h).data,X=K==="L"?x=>x:x=>w-1-x;
    const E=[];let gap=0,pw=0,po=0,end=0,seen=0;
    for(let y=0;y<h;y++){let e=-1;for(let x=0;x<w;x++)if(m[(y*w+X(x))*4+3]>127)e=x;if(e<0){if(seen)break;continue}
      let a=-1;for(let x=0;x<=e;x++)if(on(X(x),y)&&on(X(x+3),y)&&on(X(x+6),y)){a=x;break}
      if(a<0){E.push([e,y]);continue}let b=a,n=0;for(let x=a;x<w&&n<3;x++){if(on(X(x),y)){b=x;n=0}else n++}
      if(seen&&gap&&a>po+pw*.55){end=y;break}
      let i=e;if(b<e-1){let q=-1;for(let x=b+3;x<w*.75;x++)if(on(X(x),y)){q=x;break}i=q<0?e:Math.min(e,(b+q)/2);if(q>=0&&q<=e)gap++;pw=b-a}else if(gap&&b>=e&&e-a>pw+w*.02)i=a+pw+1;else pw=Math.min(e,b)-a;
      po=a;seen=1;E.push([i,y])}
    if(gap<4&&!end)continue;const p=[];E.forEach((q,i)=>{if(i%3===0||i===E.length-1)p.push((K==="L"?q[0]+.5:w-.5-q[0])/w,q[1]/h)});const y0=E[0][1]/h-.02,y1=(E[E.length-1][1]+1)/h,o=K==="L"?-.033:1.033;p.push(p[p.length-2],y1,o,y1,o,y0,p[0],y0);out[K]=p.map(v=>+v.toFixed(4))}
  return out.L||out.R?Object.assign({},ge,out):ge}
const isSleeve=id=>/^t?[lr]s$/.test(id);
const gv=(pid,view)=>G.v&&G.v[pid+"-"+view];

/* where a print area sits on one photo: centre and size in editor units, direction, and units per cm.
   Garments use the shape found in the photo and real cm; other products use the fixed frames of sv2-config.js */
/* the two legs of one pair of trousers, row by row: outer edge, inner edge (in photo pixels of clothOf) */
function legsOf(sp){if("legs" in sp)return sp.legs;const C=clothOf(sp),w=C.w,h=C.h,on=(x,y)=>C.d[(y*w+x)*4+C.ch]>127,R=[];let y0=-1,y1=0;
  for(let y=0;y<h;y++){let a=-1,b=-1;for(let x=0;x<w;x++)if(on(x,y)){if(a<0)a=x;b=x}R.push([a,b]);if(b-a>w*.02){if(y0<0)y0=y;y1=y}}
  if(y0<0)return sp.legs=null;const mid=[];for(let y=y0;y<=y1;y++){const [a,b]=R[y],m=(a+b)/2;let g=0,ga=0,s=-1,best=0;for(let x=Math.round(a+(b-a)*.2);x<=a+(b-a)*.8;x++){if(!on(x,y)){if(s<0)s=x;if(x-s+1>best){best=x-s+1;ga=s;g=(s+x)/2}}else s=-1}mid.push(best>1?[y,g,ga,ga+best-1]:null)}
  const gaps=mid.filter(Boolean),few=gaps.length<(y1-y0)*.12;if(few&&!legsIn(it()))return sp.legs=null;/* wide legs that touch are split in the middle */const xs=gaps.map(g=>g[1]).sort((a,b)=>a-b),cx=few?(R[y0][0]+R[y0][1])/2:xs[xs.length>>1],crotch=few?y1+1:gaps[0][0];
  const row=y=>{y=clamp(Math.round(y),y0,y1);const [a,b]=R[y],m=mid[y-y0];return {l:a,r:b,il:m&&y>=crotch?m[2]-1:cx,ir:m&&y>=crotch?m[3]+1:cx}};
  return sp.legs={y0,y1,cx,crotch,row,w,h,wide:Math.max(...R.map(q=>q[1]-q[0]))}}
/* real length of trousers from the waist to the hem, in cm */
function legLen(x,L){const n=x.n+" "+(x.g||""),k=/baby/i.test(n)?.42:/kids|girls|boys/i.test(n)?.7:1,r=(L.y1-L.y0)/L.wide;return k*(/biker/i.test(n)?45:r>1.75?/capri|cropped/i.test(n)?78:100:r>1.2?70:/bikini|swimsuit|tankini/i.test(n)?22:42)}
/* a legging lying flat is narrower than on the leg: the cloth stretches, and the print with it */
const NARROW=11.2,STRETCH=1.35;
function legFrame(id,sp){const L=legsOf(sp);if(!L)return null;const x=it(),home=specs[S.pid+"-"+(x.v.bottom?"bottom":"front")]||sp,HL=home===sp?L:legsOf(home)||L,len=legLen(x,HL),own=!sp.worn||!sp.worn.ge.k,u=own?(L.y1-L.y0)*LW/L.w/len:sp.ge.k*LW,s=LW/L.w,q=u/s,right=id[0]==="l"; /* the left leg is on the right of the picture */
  if(id==="wl"){const y0=len*.1,y1=len*.03,h=len-y0-y1,yc=L.y0+(y0+h/2)*q;let l=1e9,r=0;for(let y=L.y0;y<=L.y1;y+=4){const a=L.row(y);l=Math.min(l,a.l);r=Math.max(r,a.r)}return {x:(l+r)/2*s,y:yc*s,w:(r-l)/q*.98,h,ang:0,u}}
  if(id[1]==="f"){const top=len*.14,bot=len*.05,h=len-top-bot,m=r=>right?(r.ir+r.r)/2:(r.l+r.il)/2,a=L.row(L.y1-(bot+h*.92)*q),b=L.row(L.y1-(bot+h*.08)*q),ax=m(a),bx=m(b);let w=0;for(let i=0;i<=12;i++){const r=L.row(L.y1-(bot+h*i/12)*q);w=Math.max(w,(right?r.r-r.ir:r.il-r.l)/q)}
    return {x:(ax+bx)/2*s,y:(L.y1-(bot+h/2)*q)*s,w:Math.min(w,34),h,ang:-Math.atan2(bx-ax,h*.84*q)*180/Math.PI,u}}
  if(id[1]==="l"){const long=len>60,h=len>60?len*.34:len*.42,yc=L.y1-(long?len*.6:len*.3)*q,a=L.row(yc-h*.4*q),b=L.row(yc+h*.4*q),m=r=>right?(r.ir+r.r)/2:(r.l+r.il)/2,wd=r=>(right?r.r-r.ir:r.il-r.l)/q,ax=m(a),bx=m(b);
    return {x:(ax+bx)/2*s,y:yc*s,w:clamp(Math.min(wd(a),wd(L.row(yc)))*.96,4,26),h,ang:-Math.atan2(bx-ax,h*.8*q)*180/Math.PI,u}}
  const top=len*(len>60?.2:.16),bot=len*.07,ys=[],xe=[],ws=[];for(let i=0;i<=16;i++){const y=L.y1-(bot+(len-top-bot)*i/16)*q,r=L.row(y);ys.push(y);xe.push(right?r.r:r.l);ws.push((right?r.r-r.ir:r.il-r.l)/q)}
  /* wide enough to read from the side: three quarters of a wide leg, nearly all of a narrow one. No longer than the side photo can show */
  const lw=ws.sort((a,b)=>a-b)[5],w=clamp(lw*.92,Math.min(10.4,lw*1.15),13),sd=(window.SVW||[]).find(e=>e.sa&&e.sa.lo&&e.p.concat(e.q||[]).includes(x.id)),h=Math.min(len-top-bot,sd?sd.sa.lo[3]/(w<NARROW?STRETCH:1):1e3);
  const n=ys.length,my=ys.reduce((a,b)=>a+b)/n,mx=xe.reduce((a,b)=>a+b)/n;let sxy=0,syy=0;ys.forEach((y,i)=>{sxy+=(y-my)*(xe[i]-mx);syy+=(y-my)**2});const k=sxy/syy,sg=right?1:-1,off=ys.map((y,i)=>(xe[i]-(mx+k*(y-my)))*sg).sort((a,b)=>a-b)[4];
  return {x:(mx+sg*off-sg*(w/2+Math.min(.6,(lw-w)/2))*q)*s,y:my*s,w,h,ang:-Math.atan(k)*180/Math.PI,u}}
/* the opening of a front photo: l(y) and r(y) are the edges of the two halves, y1 the row where it ends (fractions of the photo).
   Garments worn open have measured edges (sv2-config.js); a zip or a row of buttons keeps a strip of 2 cm free */
const ipol=(q,y)=>{if(y<=q[0][0])return q[0][1];for(let i=1;i<q.length;i++)if(y<=q[i][0]){const a=q[i-1],b=q[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])}return q[q.length-1][1]};
const splitB=x=>!!x&&!x.pcs&&x.t==="top"&&!C.LAPEL.test(x.id)&&(opens(x)||C.BTN.test(x.id));
function openOf(sp){const x=it(),ge=sp.ge;if(!x||x.pcs||sp.at||sp.sa||!ge||!ge.k||!/^(front|top)$/.test(sp.side))return null;const m=ge.cx||.5,q=C.OPENT[sp.worn?sp.worn.id:x.id];
  if(q&&C.OPENT[x.id])return {m,l:y=>ipol(q[0],y),r:y=>ipol(q[1],y),y1:1,wide:1};
  if(!splitB(x))return null;const c=sp.worn?m:m+(C.ZIPX[x.id]||0);return {m,l:()=>c-ge.k,r:()=>c+ge.k,y1:1}}
/* cm from the shoulder to the end of a V neck, a short zip or a placket */
function plk(){const z=C.TOPZ[S.pid];if(!z)return 0;const h=specs[S.pid+"-top"]||specs[S.pid+"-front"];if(!h||!h.ge.k)return 0;const b=h.box||[0,0,1,1];return (b[1]+(b[3]-b[1])*z-h.ge.s)*h.h/h.w/h.ge.k+1.5}
/* what is drawn across the opening is parted: each half moves to its own edge, row by row, and nothing stays between them */
let osp=null;
function part(c,a,F,sp,view,W,H,keep){if(sp.sa){const P=sideKey(a.id)==="ls"&&(sp.ge.R||sp.ge.L);if(!P)return;const t=c.getContext("2d");t.save();t.setTransform(1,0,0,1,0,0);t.globalAlpha=1;t.shadowColor="transparent";t.globalCompositeOperation="destination-in";t.beginPath();for(let i=0;i<P.length;i+=2)t[i?"lineTo":"moveTo"]((P[i]-view[0])/view[2]*W,(P[i+1]-view[1])/view[3]*H);t.fill();t.restore();return}
  const O=!/^(ls|rs|tls|trs|lk|rk)$/.test(a.id)&&a.v!=="back"&&openOf(sp);if(!O)return;const id=a.id,fx=F.x/LW,edge=/^o[lr]$/.test(id),mid=!edge&&!/^([lr][cp]|t[lr]c)$/.test(id)&&Math.abs(fx-O.m)<F.w*F.u/2/LW,PX=f=>(f-view[0])/view[2]*W,g0=edge?gapOf(sp)*sp.ge.k:0;
  osp=osp||document.createElement("canvas");if(osp.width!==W||osp.height!==H){osp.width=W;osp.height=H}const o=osp.getContext("2d");o.clearRect(0,0,W,H);o.drawImage(c,0,0);const t=c.getContext("2d");t.save();t.setTransform(1,0,0,1,0,0);t.globalAlpha=1;t.globalCompositeOperation="source-over";t.shadowColor="transparent";t.clearRect(0,0,W,H);
  const n=Math.max(1,Math.round(H/600)),cm=PX(O.m);for(let y=0;y<H;y+=n){const f=view[1]+(y+n/2)/H*view[3],l=O.l(f),r=O.r(f),L=PX(l),R=PX(r);
    if(edge){const d=id==="ol"?R-PX(O.m+g0):L-PX(O.m-g0);t.drawImage(osp,0,y,W,n,d,y,W,n);continue}
    const dl=mid?L-cm:0,dr=mid?R-cm:0,sl=mid?cm:L,sr=mid?cm:R;
    if(sl>0)t.drawImage(osp,0,y,sl,n,dl,y,sl,n);if(sr<W)t.drawImage(osp,sr,y,W-sr,n,sr+dr,y,W-sr,n)}
  t.restore()}
/* a pin or a button on the opening goes to the nearest edge: how far to move it, in editor units of this photo */
function offGap(o,a,F,Q,sp){const O=a.v!=="back"&&!isSleeve(a.id)&&openOf(sp);if(!O||/^o[lr]$/.test(a.id)||(o.acc&&o.getScaledWidth()/Q.u>F.w*.7))return 0;const p=o.getCenterPoint(),t=((F.ang||0)-(Q.ang||0))*Math.PI/180,k=F.u/Q.u,dx=(p.x-Q.x)*k,dy=(p.y-Q.y)*k,x=F.x+dx*Math.cos(t)-dy*Math.sin(t),y=(F.y+dx*Math.sin(t)+dy*Math.cos(t))/(LW*sp.h/sp.w),w=o.getScaledWidth()*k/2+.3*F.u,l=O.l(y)*LW,r=O.r(y)*LW;if(x+w<l||x-w>r)return 0;return x>=(l+r)/2?r+w-x:l-w-x}
/* half the width, in cm, of an abaya that hangs open: the shadow in the middle of the photo */
function gapOf(sp){const h=specs[S.pid+"-front"]||sp;if("gap" in h)return h.gap;if(C.OPENT[S.pid])return h.gap=2;const Z=clothOf(h),ge=h.ge,cx=Math.round(ge.cx*Z.w),lum=(x,y)=>{const i=(y*Z.w+x)*4;return Z.d[i+3]<128?0:(Z.d[i]+Z.d[i+1]+Z.d[i+2])/3},y0=ge.s*Z.h,y1=ge.y[1]*Z.h,out=[];if(h.mask)return 0;
  for(let q=.25;q<.9;q+=.04){const y=Math.round(y0+(y1-y0)*q),v=[];for(let x=0;x<Z.w;x++){const l=lum(x,y);if(l)v.push(l)}v.sort((a,b)=>a-b);const m=v[v.length>>1]*.8;let a=0,b=0;while(a<40&&lum(cx-a,y)<m)a++;while(b<40&&lum(cx+b,y)<m)b++;out.push((a+b)/2)}
  out.sort((a,b)=>a-b);return h.gap=Math.min(12,out[out.length>>1]/Z.w/ge.k)}
/* the end of a sleeve: found along the arm, so it also fits an arm that is bent */
function cuffOf(sp,K){const c=sp.cuffs=sp.cuffs||{};if(K in c)return c[K];const ge=sp.ge,P=ge[K],C=clothOf(sp),t=(ge[K.toLowerCase()+"a"]||0)*Math.PI/180,pts=[];if(!P||P.length<6)return c[K]=null;
  for(let y=0;y<C.h;y+=2)for(let x=0;x<C.w;x+=2)if(C.d[(y*C.w+x)*4+C.ch]>127&&inPoly(P,x/C.w,y/C.h)){const X=x/C.w*LW,Y=y/C.w*LW;pts.push([-X*Math.sin(t)+Y*Math.cos(t),X*Math.cos(t)+Y*Math.sin(t)])}
  if(pts.length<30)return c[K]=null;const u=ge.k*LW,e=pts.map(p=>p[0]).sort((a,b)=>a-b)[Math.floor(pts.length*.985)],b=pts.filter(p=>p[0]>e-8*u&&p[0]<=e).map(p=>p[1]).sort((a,b)=>a-b),l=b[Math.floor(b.length*.03)],r=b[Math.floor(b.length*.97)],w=clamp((r-l)/u*.94,6,34),h=Math.min(7,w*.8),d=e-(h/2+.8)*u,m=(l+r)/2;
  return c[K]={x:m*Math.cos(t)-d*Math.sin(t),y:m*Math.sin(t)+d*Math.cos(t),w,h,ang:t*180/Math.PI,u}}
/* one cm on the photo of a pair of trousers, shorts or a skirt */
function lowUnit(sp){const x=it(),b=sp.box||[0,0,1,1],H=LW*sp.h/sp.w,L=legsOf(sp),r=(b[3]-b[1])*H/((b[2]-b[0])*LW);return (b[3]-b[1])*H/(L?legLen(x,L):(/kids|girls|boys/i.test(x.n+" "+(x.g||""))?.7:1)*(r>1.4?88:42))}
/* a cropped or scooped back: the neck print goes down and the hem print goes up until they lie on the cloth */
/* photos of the left or right side of a person: the sleeve, the outer leg and the side of a cap have a fixed place there (sp.sa), and keep the size in cm they have on the product */
const handOf=id=>/^t?ls$|^b?lo$|^sd$/.test(id)?"L":/^t?rs$|^b?ro$/.test(id)?"R":"",sideKey=id=>/s$/.test(id)?"ls":/d$/.test(id)?"sd":"lo";
const onSide=(a,sp)=>handOf(a.id)===(sp.rt?"R":"L")&&!!sp.sa[sideKey(a.id)]&&(!sp.lower||sideKey(a.id)==="lo");
function sideFrame(a,sp){const q=sp.sa[sideKey(a.id)],home=specs[S.pid+"-"+a.v]||sp0,H=stdFrame(a,home),u=sp.ge.k*LW,f=q[3]?Math.min(/^b?[lr]o$/.test(a.id)&&H.w<NARROW?STRETCH:1,q[3]/H.h,q[4]?q[4]/H.w:9):1;return {x:q[0]*LW,y:q[1]*LW*sp.h/sp.w,w:H.w,h:H.h,ang:q[2],u:u*f}}
function stdFrame(a,sp){if(sp.sa&&onSide(a,sp))return sideFrame(a,sp);const F=rawFrame(a,sp),d=/^t?bn$/.test(a.id)?1:/^t?bl$/.test(a.id)?-1:0;if(!sp.img)return F;if(/^t?(cc|lc|rc|bu|bf|lg|bd)$/.test(a.id))return onCloth(F,sp,S.pid+a.id);if(!d)return F;const m=sp.seat=sp.seat||{},k=S.pid+a.id;if(!(k in m)){const C=clothOf(sp),q=C.w/LW,on=dy=>{let n=0;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const x=Math.round((F.x+i/8*F.w*F.u)*q),y=Math.round((F.y+dy+j/8*F.h*F.u)*q);if(x>=0&&y>=0&&x<C.w&&y<C.h&&C.d[(y*C.w+x)*4+C.ch]>127)n++}return n/81};
    let best=0,v=on(0);for(let c=.5;v<.97&&c<=44;c+=.5){const t=on(d*c*F.u);if(t>v+.001){v=t;best=c}}m[k]=best?d*(best+.8)*F.u:0}
  F.y+=m[k];return F}
/* a print that would hang over an edge or an opening moves, and then shrinks, until it lies on the cloth */
function onCloth(F,sp,key){const m=sp.seat=sp.seat||{};if(!(key in m)){const C=clothOf(sp),q=C.w/LW,t=(F.ang||0)*Math.PI/180,mid=/lg$/.test(key),bx=sp.box||[0,0,1,1],cx=(bx[0]+bx[2])/2*LW-F.x,cy=(bx[1]+bx[3])/2*LW*sp.h/sp.w-F.y,only=/bd$/.test(key),on=(dy,k,dx)=>{let n=0;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const a=i/8*F.w*F.u*k,b=j/8*F.h*F.u*k,x=Math.round((F.x+(dx||0)+a*Math.cos(t)-b*Math.sin(t))*q),y=Math.round((F.y+dy+a*Math.sin(t)+b*Math.cos(t))*q);if(x>=0&&y>=0&&x<C.w&&y<C.h&&C.d[(y*C.w+x)*4+C.ch]>127)n++}return n/81};
    m[key]=null;/* a corner logo moves towards the middle, a band only gets narrower, the rest go up or down */if(mid){if(on(0,1)<.95)for(let i=1;i<=30;i++)if(on(cy*i/33,1.3,cx*i/33)>.985){m[key]=[cy*i/33,1,cx*i/33];break}}else if(on(0,1)<(/bu$/.test(key)?.86:.72)){const st=F.h*F.u*.06;out:for(let k=1;k>.35;k-=.08)for(let i=0;i<=(only?0:22);i++)for(const d of [-1,1])if(on(d*i*st,k*1.04)>.985){m[key]=[d*i*st,k];break out}}}
  const c=m[key];return c?Object.assign(F,{x:F.x+(c[2]||0),y:F.y+c[0],w:F.w*c[1],h:F.h*c[1]}):F}
/* a set or an overall photographed with its trousers: the row where the legs part, or 0 */
/* where the upper piece of a set ends, measured by hand where the gap between the legs does not show it */
const PARTY={"uniform-catalog-hk3-back":.582,"sportswear-prod-b4-back":.632,"sportswear-prod-t7-back":.69,"sportswear-prod-j10-back":.465,"gym-kids-football-kit-back":.512,"sportswear-prod-pajamas-w3-back":.725,"sportswear-prod-pajamas-w4-back":.698,"sportswear-prod-pajamas-k2-back":.66,"moroccan-modest-k6-back":.66,"moroccan-modest-mr10-back":.6,"uniform-catalog-hk2-back":.445,"uniform-catalog-hk4-back":.475,"uniform-catalog-hk11-back":.36,"uniform-catalog-hc1-back":.462,"uniform-catalog-hc2-back":.435,"uniform-catalog-ww10-back":.36,"uniform-catalog-wt6-back":.412,"uniform-catalog-wt7-back":.565,"uniform-catalog-av1-back":.577,"uniform-catalog-ww1-front":.365,"uniform-catalog-ww1-back":.365,"sportswear-prod-w7-back":.688,"sportswear-prod-b14-back":.665,wu_19b:.525,"sportswear-prod-pajamas-w1-back":0.497,"sportswear-prod-pajamas-w2-back":0.497,"sportswear-prod-pajamas-w5-back":0.467,"sportswear-prod-pajamas-w8-back":0.588,"sportswear-prod-pajamas-k1-back":0.467,"moroccan-modest-k5-back":0.467,"moroccan-modest-k8-back":0.498,"moroccan-modest-k9-back":0.462,"moroccan-modest-mr7-back":0.468,"sportswear-prod-pajamas-m1-back":.497,"sportswear-prod-pajamas-m2-back":.725,"sportswear-prod-pajamas-m4-back":.497};
function partRow(sp){if("part" in sp)return sp.part;if(PARTY[sp.key])return sp.part=PARTY[sp.key];const C=clothOf(sp),b=sp.box||[0,0,1,1],cx=Math.round((sp.ge&&sp.ge.cx||.5)*C.w),y1=Math.floor(b[3]*C.h),y0=Math.floor((b[1]+(b[3]-b[1])*.35)*C.h),on=(x,y)=>C.d[(y*C.w+x)*4+C.ch]>127;let n=0,f=0;for(let y=y0;y<y1;y++){let o=0;for(let d=-6;d<=6;d++)if(!on(cx+d,y))o++;if(o>1){n++;if(!f)f=y}}return sp.part=n>(y1-y0)*.25?f/C.h:0}
function rawFrame(a,sp){
  /* the whole front or back: exactly the panel, also on a person */
  if(/^t?x[fb]$/.test(a.id)&&!sp.at){const h=specs[S.pid+"-"+a.v]||sp,P=panelOf(a,h),M=h===sp?P:panelOf(a,sp);if(P&&M){const Y=LW*sp.h/sp.w,hu=h.ge.k*LW,u=sp.ge.k*LW,cw=(P[2]-P[0])*LW/hu,ch=(P[3]-P[1])*LW*h.h/h.w/hu,z=(M[3]-M[1])*Y/ch,k=h===sp?hu:sp.ge.b?clamp(z,u*.85,u*1.15):Math.min(z,(M[2]-M[0])*LW/cw*1.1);return {x:(M[0]+M[2])/2*LW,y:M[1]*Y+ch*k/2,w:cw,h:ch,ang:0,u:k}}}
  /* the back of a leg: seen from behind the left leg is on the left of the picture; the print starts below the pocket */
  if(!it().pcs){if(/^k[lr]$/.test(a.id)){const F=legFrame(a.id==="kl"?"rl":"ll",sp);if(F){const d=6*F.u,t=(F.ang||0)*Math.PI/180;return Object.assign(F,{x:F.x-Math.sin(t)*d,y:F.y+Math.cos(t)*d})}}if(/^b?([lr][lof]|wl)$/.test(a.id)){const F=legFrame(a.id.slice(-2),sp);if(F)return F}}const ge=sp.ge||{},H=LW*sp.h/sp.w,id=a.id.replace(/^t(?=[a-z]{2}$)/,"");
  if(ge.k&&ge.b&&!a.fx){const u=ge.k*LW,b=ge.b,s=ge.s*H,cx=ge.cx*LW,end=ge.y[1]*H,deep=ge.d||0;
    const box=(x,y,w,h,ang)=>({x,y,w,h,ang:ang||0,u});
    const avail=t=>Math.max(8,Math.min((end-s)/u,ge.ln||999)-t-(ge.ln?9:6));
    const col=(t,w,h,dx)=>box(cx+(dx||0)*u,s+(t+h/2)*u,w,h);
    /* international print placement for a chest of b cm: the middle of a chest logo is level with the lower armhole, a full front starts below the collar */
    const nar=!ge.L&&/dress|tank|cami|slip|sleeveless/i.test((it()||{}).n||""),wd=nar?.66:S.pid==="tee-m1"?.88:.76, /* no sleeves: the armholes leave less room */lv=(nar?3:0)+Math.min(b*.48+deep*.6,Math.max(b*.56,deep+b*.2)),hood=!ge.up&&/hood/i.test((it()||{}).n||""),tip=a.v==="back"&&ge.Q&&ge.Q.h&&!patchH()?(Math.max(...ge.Q.h[0].filter((_,i)=>i%2))*H-s)/u+1.5:0; /* tip: where the hanging hood ends */
    switch(id){
      case"lk":case"rk":{const F=cuffOf(sp,id==="lk"?"R":"L");if(F)return F;break}
      case"hm":case"bh":{const up=sp.worn||id==="bh"?0:(C.HEMUP[S.pid]||0)*H,Z=clothOf(sp),q=Z.w/LW,y0=Math.min(Z.h-1,Math.round((end-up-7*u)*q));let l=-1,r=-1;for(let x=0;x<Z.w;x++)if(Z.d[(y0*Z.w+x)*4+Z.ch]>127){if(l<0)l=x;r=x}if(l<0)break;return box((l+r)/2/q,end-up-7.5*u,clamp((r-l)/q/u*.9,20,110),10)}
      case"ol":case"or":{const gp=gapOf(sp),t=deep+(gp?3:7),h=Math.max(40,(end-s)/u-t-4);return box(cx+(id==="ol"?1:-1)*(gp+4.5)*u,s+(t+h/2)*u,7,h)}
      case"lp":case"rp":{const q=C.OPENT[S.pid],h=specs[S.pid+"-front"]||sp,g=h.ge,m=g.cx||.5,yy=[.28,.42,.56].map(c=>g.s+(g.y[1]-g.s)*c),gp=q?Math.max(...yy.map(y=>Math.max(m-ipol(q[0],y),ipol(q[1],y)-m)))/g.k:3,i=Math.max(6.5,gp+2),o=Math.max(i+9,Math.min(b*.47,24)),w=o-i;return col(b*.3+deep*.3,w,Math.min(w*2.1,avail(b*.3+deep*.3)*.6),(id==="lp"?1:-1)*(i+o)/2)}
      case"nk":return col(deep+1,22,24);
      case"ff":{const pk=ge.Q&&ge.Q.p&&!(C.PARTN[S.pid]||{}).p?(Math.min(...ge.Q.p[0].filter((_,i)=>i%2))*H-s)/u-2.5:99, /* the print stops above the front pocket */hb=ge.Q&&ge.Q.h&&ge.Q.h[0]&&!patchH()?(Math.max(...ge.Q.h[0].filter((_,i)=>i%2))*H-s)/u+1:0,t=Math.max(plk(),hb,hood?b*.13+deep:(nar?4:0)+Math.min(b*.2+deep,Math.max(b*.36,deep+b*.06))),w=Math.min(40,b*wd),h=Math.min(w*1.32,avail(t),pk-t);return col(t,w,h)}
      case"cc":{const h=Math.min(14,b*.27);return col(Math.max(plk(),Math.max(lv,Math.min(b*.33+deep,Math.max(b*.5,deep+b*.18)))-h/2),Math.min(40,b*wd),h)}
      case"lc":case"rc":{const fy=a.v==="front"&&C.FLAP[sp.worn?sp.worn.id.slice(0,5):(it()||{}).id];if(fy){const w=b<45?6.5:8.5;return box(cx+(id==="lc"?1:-1)*b*.265*u,fy*H-(w/2+1.2)*u,w,w)}
        const w=hood?Math.min(14,b*.25):Math.min(13,b*.24);
        if(b>=44&&C.OPENT[S.pid])return col(lv-4.25,8.5,8.5,(id==="lc"?1:-1)*14); /* open front: the logo stays on the cloth beside the opening */
        return col(lv-w/2,w,w,(id==="lc"?1:-1)*b*(nar&&!C.LAPEL.test(S.pid)?.21:C.WIDEC.test(S.pid)?.325:.265))}
      case"bf":{const t=Math.max(tip,b*(hood?.28:.17)+deep), /* below the hanging hood */w=Math.min(40,b*wd);return col(t,w,Math.min(w*1.32,avail(t)))}
      case"bu":return col(Math.max(tip+1,b*(hood?.33:.15)+deep),Math.min(40,b*wd),Math.min(14,b*.27)); /* same size as the centre chest */
      case"bn":return col(deep?deep+3.5:-.5,b>=44?8:5,b>=44?4:2.5);
      case"bl":{const h=8,w=Math.min(20,b*.42),pr=/^b/.test(id)&&partRow(sp);return box(cx,(pr?Math.min(end,pr*H-(6+(C.LOWB[S.pid]||0))*u):end)-(5+h/2)*u,w,h)}
      case"ls":case"rs":{const K=armK(id,sp),k=K.toLowerCase(),c=ge[k+"c"];if(!c)break;const long=ge[k+"l"]>34,sw=ge[k+"w"],w=long?clamp(sw*.84,4,14):clamp(sw*.78,5,15),h=long?Math.min(w*2.6,ge[k+"l"]*.62):clamp(ge[k+"l"]*.56,4,10),ang=ge[k+"a"]||0,t=ang*Math.PI/180;
        if(!long)return box(c[0]*LW+(K==="R"?1:-1)*sw*.11*u,c[1]*H+sw*.05*u,w,h,ang*.5); /* short sleeve: middle of the outer side, level with the hem */
        return box(c[0]*LW-Math.sin(t)*(h/2-4)*u,c[1]*H+Math.cos(t)*(h/2-4)*u,w,h,ang)}}}
  const b=sp.box||[0,0,1,1],bw=(b[2]-b[0])*LW,bh=(b[3]-b[1])*H,w=(a.r[2]-a.r[0])*bw,h=(a.r[3]-a.r[1])*bh,u=/^(bp|kq|kw)$/.test(a.id)&&rules(it())===C.T.denim?lowUnit(sp):Math.max(w/a.cm[0],h/a.cm[1]);
  /* bags with handles, pairs, scarves: the print sits on the plain part found in the photo */
  if(ge.r&&!a.fx&&/^(ff|lg)$/.test(a.id)){const R=ge.r,rw=(R[2]-R[0])*LW,rh=(R[3]-R[1])*H,m=a.id==="lg"?.45:.94,k=Math.min(1,rw*m/w,rh*m/h);return {x:(R[0]+R[2])/2*LW,y:(R[1]+R[3])/2*H,w:w*k/u,h:h*k/u,ang:0,u}}
  return {x:b[0]*LW+(a.r[0]+a.r[2])/2*bw,y:b[1]*H+(a.r[1]+a.r[3])/2*bh,w:w/u,h:h/u,ang:a.ang||0,u}}

/* ---------- as large as the client likes: the whole panel, from the neck to the hem and from seam to seam ----------
   A design is never cut at its frame. Only the garment itself ends it: the seams of the sleeves, the hood, the ribs, the edge of the cloth. */
/* which side of the photo a sleeve is on: seen from behind, the left sleeve is on the left */
const armK=(id,sp)=>/ls$/.test(id)!==(sp&&sp.side==="back")?"R":"L";
/* the whole sleeve, from the shoulder seam to the cuff: its middle in the photo, its width and length in cm, along the arm */
function sleeveOf(a,sp){const K="slv"+a.id;if(K in sp)return sp[K];const f=freeCut(a,sp);if(!f||!f.keep)return sp[K]=null;const F=stdFrame(a,sp),Z=clothOf(sp),c=document.createElement("canvas");c.width=Z.w;c.height=Z.h;const g=c.getContext("2d",{willReadFrequently:true});g.fillRect(0,0,Z.w,Z.h);trim(c,f,[0,0,1,1],Z.w,Z.h);const d=g.getImageData(0,0,Z.w,Z.h).data,q=LW/Z.w,t=(F.ang||0)*Math.PI/180,A=Math.cos(t),B=Math.sin(t),X=[],Y=[];
  for(let y=0;y<Z.h;y+=2)for(let x=0;x<Z.w;x+=2){const i=(y*Z.w+x)*4;if(d[i+3]<128||Z.d[i+Z.ch]<128)continue;const u=x*q-F.x,v=y*q-F.y;X.push((u*A+v*B)/F.u);Y.push((-u*B+v*A)/F.u)}
  if(X.length<60)return sp[K]=null;X.sort((m,n)=>m-n);Y.sort((m,n)=>m-n);const e=X.length-1,p=.004,x0=X[Math.round(e*p)],x1=X[Math.round(e*(1-p))],y0=Y[Math.round(e*p)],y1=Y[Math.round(e*(1-p))],mx=(x0+x1)/2,my=(y0+y1)/2;
  return sp[K]={x:F.x+(mx*A-my*B)*F.u,y:F.y+(mx*B+my*A)*F.u,w:x1-x0,h:y1-y0,ang:F.ang||0,u:F.u,dx:mx,dy:my}}
/* a whole sleeve on another photo (from behind, on a person): the same part of the design on the same part of that sleeve */
function sleeveFit(a,F,Q,hm,sp){const m=sleeveOf(a,hm),n=sleeveOf(a,sp);if(!m||!n)return F;const t=-(Q.ang||0)*Math.PI/180,X=(m.x-Q.x)/Q.u,Y=(m.y-Q.y)/Q.u,x=X*Math.cos(t)-Y*Math.sin(t),y=X*Math.sin(t)+Y*Math.cos(t),u=F.u*clamp(Math.max(n.h/m.h,n.w/m.w)*1.02,.7,1.6),r=(F.ang||0)*Math.PI/180;return Object.assign({},F,{u,x:n.x-(x*Math.cos(r)-y*Math.sin(r))*u,y:n.y-(x*Math.sin(r)+y*Math.cos(r))*u})}
/* a design on the whole front or back: on a person it covers the same part of the panel as on the product */
function panelFit(a,F,Q,hm,sp){if(a.v==="back"&&isSet(it()))return F;const m=panelOf(a,hm),n=panelOf(a,sp);if(!m||!n)return F;let r=(n[2]-n[0])/F.u/((m[2]-m[0])/Q.u);/* a wide abaya hangs narrow on a person: there the length decides */if(n[3]<.97&&isLong(it()))r=Math.max(r,Math.min(r*1.4,(n[3]-n[1])*sp.h/sp.w/F.u/((m[3]-m[1])*hm.h/hm.w/Q.u)));r=clamp(r,.6,2.6);if(Math.abs(r-1)<.1)return F;const s=(sp.ge.s||0)*LW*sp.h/sp.w;return Object.assign({},F,{u:F.u*r,y:s+(F.y-s)*r})}
/* does this design cover its sleeve from edge to edge? */
function sleeveFull(o){const a=areaById(o.area);if(!a||!isSleeve(a.id)||o.acc)return false;const h=specs[S.pid+"-"+a.v],s=h&&sleeveOf(a,h);if(!s)return false;const F=frame(a,h),r=((o.angle||0)-s.ang)*Math.PI/180,c=Math.abs(Math.cos(r)),n=Math.abs(Math.sin(r)),W=o.getScaledWidth()/F.u,H=o.getScaledHeight()/F.u;return W*c+H*n>s.w*.93&&W*n+H*c>s.h*.93}
const NOSL=/sleeveless|tank|camisole|singlet|vest\b|gilet|strapless|tube top|bandeau|cami|slip/i;
function freeCut(a,sp){const ge=sp&&sp.ge||{},x=it();if(!a||!x||x.pcs||a.fx||sp.at||!ge.k||/^t?(lk|rk|hm|bh|ol|or|bp|kq|kw|wb)$/.test(a.id))return null;
  if(isSleeve(a.id)){if(sp.sa)return {};const p=ge[armK(a.id,sp)];return p&&p.length>5?{keep:p,cut:sp.worn||(C.PARTN[x.id]||{}).r?[]:((ge.Q||{}).r||[]).filter(q=>Array.isArray(q)&&q.length>5)}:null}
  if(sp.sa)return null;const lg=/^b?(ll|rl|lf|rf|kl|kr|wl)$/.exec(a.id);
  if(lg){const L=legsOf(sp);if(!L)return null;if(lg[1]==="wl")return {};const c=ge.cx||.5,r=/^(l[lf]|kr)$/.test(lg[1]);return {keep:r?[c,0,1,0,1,1,c,1]:[0,0,c,0,c,1,0,1]}}
  if(!ge.b&&!sp.worn||x.t==="bottom"||a.v==="bottom")return null;
  const Q=ge.Q||{},ok=p=>Array.isArray(p)&&p.length>5,cut=[ge.L,ge.R].filter(ok);if(!patchH()&&Q.h)cut.push(...Q.h.filter(ok));if(Q.r)cut.push(...Q.r.filter(ok));if(ge.lp&&Q.p)cut.push(...Q.p.filter(ok));
  const A=sp.w/sp.h,cx=ge.cx||.5;/* the inside of the neck, seen from the front */
  if(a.v!=="back"&&!Q.h){if(TSH()&&!sp.worn)cut.push(NECKIN.flat());else if(ge.d>2&&!sp.worn){const p=[],rx=Math.max(7,Math.min(10,ge.b*.17))*ge.k,ry=(ge.d-.5)*ge.k*A;for(let i=0;i<24;i++)p.push(cx+rx*Math.cos(i*Math.PI/12),ge.s+ry*Math.sin(i*Math.PI/12));cut.push(p)}}
  /* sleeves without an outline: the panel is as wide as the chest */
  /* nothing above the shoulder: no collar, no hood, no scarf */
  if(ge.s>0&&!TSH()&&!/tank|camisole|cami |singlet|racer/i.test(x.n||""))cut.push([0,-1,1,-1,1,ge.s,0,ge.s]);
  /* a set or an overall: the design stays on the upper piece, above the legs */
  const pr=(!sp.worn||PARTY[sp.key])&&!/^t/.test(a.id)&&(PARTY[sp.key]||!/dress|abaya|kaftan|skirt/i.test(x.n||""))?partRow(sp):0;if(pr)cut.push([0,pr,1,pr,1,1,0,1]);
  let keep=null;if(ge.b&&!ok(ge.L)&&!ok(ge.R)&&!NOSL.test(x.n||"")){const w=ge.b*.52*ge.k;keep=[cx-w,0,cx+w,0,cx+w,1,cx-w,1]}
  return {cut,keep}}
function trim(c,f,view,W,H){if(!f)return;const t=c.getContext("2d"),P=p=>{t.beginPath();for(let i=0;i<p.length;i+=2)t[i?"lineTo":"moveTo"]((p[i]-view[0])/view[2]*W,(p[i+1]-view[1])/view[3]*H);t.closePath();t.fill()};t.save();t.setTransform(1,0,0,1,0,0);t.globalAlpha=1;t.shadowColor="transparent";t.fillStyle="#000";
  if(f.run){t.globalCompositeOperation="destination-in";P(f.run)}if(f.keep){t.globalCompositeOperation="destination-in";P(f.keep)}t.globalCompositeOperation="destination-out";(f.cut||[]).forEach(P);t.restore()}
/* the panel itself: left, top, right, bottom as parts of the photo */
function panelOf(a,sp){const K="pan"+a.id;if(K in sp)return sp[K];const f=freeCut(a,sp);if(!f)return sp[K]=null;const Z=clothOf(sp),c=document.createElement("canvas");c.width=Z.w;c.height=Z.h;const g=c.getContext("2d",{willReadFrequently:true});g.fillRect(0,0,Z.w,Z.h);trim(c,f,[0,0,1,1],Z.w,Z.h);const d=g.getImageData(0,0,Z.w,Z.h).data,ge=sp.ge,cx=Math.round((ge.cx||.5)*Z.w),on=(x,y)=>x>=0&&x<Z.w&&Z.d[(y*Z.w+x)*4+Z.ch]>127&&d[(y*Z.w+x)*4+3]>127,R=[];
  const y1=Math.min(Z.h-1,Math.round(sp.worn&&ge.y?Math.min(1,ge.y[1]+.02)*Z.h:Z.h-1));for(let y=0;y<=y1;y++){let m=cx,ok=on(cx,y);for(let i=1;!ok&&i<8;i++){if(on(cx+i,y)){m=cx+i;ok=1}else if(on(cx-i,y)){m=cx-i;ok=1}}if(!ok)continue;let l=m,r=m;while(on(l-1,y))l--;while(on(r+1,y))r++;R.push([y,l,r])}
  /* pieces of a sleeve or of a scarf that are not joined to the panel get no print */
  {const L=[],r=[],hit={};R.forEach(v=>{if(on(cx,v[0]))hit[v[0]]=v});for(let y=0;y<Z.h;y+=2){const v=hit[y]||hit[y+1];L.push([v?(v[1]-2.5)/Z.w:0,y/Z.h]);r.push([v?(v[2]+3.5)/Z.w:1,y/Z.h])}sp[K+"r"]=L.concat([[0,1],[1,1]],r.reverse()).flat()}
  if(R.length<20)return sp[K]=null;const q=R.map(v=>v[2]-v[1]).sort((a,b)=>a-b),w=q[Math.floor(q.length*.6)],mid=R.filter(v=>v[2]-v[1]>=w*.9),m=mid.reduce((s,v)=>s+(v[1]+v[2])/2,0)/mid.length;return sp[K]=[(m-w/2)/Z.w,R[0][0]/Z.h,(m+w/2)/Z.w,(R[R.length-1][0]+1)/Z.h]}
/* some photos show a garment longer than it is: never say more cm than the real one has */
const realH=h=>Math.min(h,isLong(it())?140:garLen(it())*1.06);
/* the size of the panel in cm */
function panelCm(a){const h=specs[S.pid+"-"+a.v]||sp0,F=stdFrame(a,h),f=freeCut(a,h);if(!f)return null;if(isSleeve(a.id)){const s=sleeveOf(a,h);if(s)return [Math.max(F.w,s.w),Math.max(F.h,s.h)];const k=/ls$/.test(a.id)?"r":"l",g=h.ge;return g[k+"w"]?[Math.max(F.w,g[k+"w"]*1.1),Math.max(F.h,g[k+"l"]||0)]:[F.w*1.4,F.h*1.6]}const b=panelOf(a,h);if(!b)return null;return [Math.max(F.w,(b[2]-b[0])*LW/F.u),Math.max(F.h,(b[3]-b[1])*LW*h.h/h.w/F.u)]}
/* the box, around the middle of the frame, that holds everything drawn in it */
function roomy(a,os,Q,sp){if(!freeCut(a,sp))return null;let w=Q.w/2,h=Q.h/2;const t=(Q.ang||0)*Math.PI/180;os.forEach(o=>o.getCoords(true,true).forEach(p=>{const x=p.x-Q.x,y=p.y-Q.y;w=Math.max(w,Math.abs(x*Math.cos(t)+y*Math.sin(t))/Q.u);h=Math.max(h,Math.abs(-x*Math.sin(t)+y*Math.cos(t))/Q.u)}));return {w:Math.min(500,w*2),h:Math.min(500,h*2)}}
/* the largest width a design can get: it may cover the whole panel and more */
function mostW(o,F){const P=panelCm(areaById(o.area));if(!P)return 0;const ar=o.getScaledWidth()/o.getScaledHeight();return turned(o,F)?Math.max(P[1],P[0]*ar)*1.25:Math.max(P[0],P[1]*ar)*1.25}

/* the frame as the designer left it: S.fr[area]={dx,dy,w,h} in cm, measured from the standard place, so the product, the model and the order all agree */
function frame(a,sp){const F=stdFrame(a,sp),c=S.fr&&S.fr[a.id];if(!c)return F;const t=(F.ang||0)*Math.PI/180;
  return Object.assign({},F,{x:F.x+(c.dx*Math.cos(t)-c.dy*Math.sin(t))*F.u,y:F.y+(c.dx*Math.sin(t)+c.dy*Math.cos(t))*F.u,w:c.w,h:c.h})}

/* ---------- state ---------- */
const blank=()=>({step:0,sub:0,pid:"",mat:"",col:"#FFFFFF",colN:"White",parts:null,aop:null,belt:null,design:{},fr:{},emb:{},meth:{},area:"",view:"front",shot:"",tool:"des",tab:"g",cat:"",lab:{type:"printed",brand:"",line:"Made in Egypt",bg:"#1C1B1A",fg:"#FFFFFF",tag:false,tagBg:"#FFFFFF",tagFg:"#1C1B1A",tagText:"",qr:true,care:true},pack:"",box:{col:"#FFFFFF",pat:"",size:50,art:"",up:"",mode:"",own:"",fit:"cover",all:false,text:null,line:"",fg:"#1C1B1A",font:"Instrument Sans"},sizes:{},slist:"",reg:"eu",alen:"",mine:null,refs:[],names:"",order:{kind:"sample",where:"egypt",notes:""},nav:{c:-1,s:-1,q:"",g:""},name:"My design"});
let S=blank();
/* a product named after a colour opens in that colour */
function startCol(){const c=C.COL.find(q=>q[0]===P[S.pid].it.dc);if(c){S.colN=c[0];S.col=c[1]}}
try{const j=JSON.parse(localStorage.getItem(LS)||"null");if(j&&j.pid&&P[j.pid])S=Object.assign(blank(),j)}catch(e){}
/* opening the Studio always starts a NEW design. What was there before goes to My Designs, with its picture. Only a reload or Back keeps the place */
const THK="pt_sv3_pic",OLD=[];
const hasWork=s=>!!(s&&s.pid&&(Object.values(s.design||{}).some(l=>l&&l.length)||s.aop||s.parts||(s.refs||[]).length||s.lab&&s.lab.brand||s.box&&(s.box.text||s.box.own||s.box.up||s.box.art||s.box.pat)||String(s.col||"").toUpperCase()!=="#FFFFFF"||Object.values(s.sizes||{}).some(Number)));
function toLib(s,pic){if(!hasWork(s)||!P[s.pid])return false;let l=[];try{l=JSON.parse(localStorage.getItem(LIB)||"[]")}catch(e){}const e=JSON.parse(JSON.stringify(s));e.pic=pic||s.pic||((s.pics||[])[0]||[])[1]||"";delete e.pics;e.id=e.id||e.cid||"d"+Date.now()+Math.random().toString(36).slice(2,5);e.saved=(d=>new Date(d-d.getTimezoneOffset()*6e4))(new Date()).toISOString().slice(0,16);const i=l.findIndex(d=>d.id===e.id||e.cid&&d.cid===e.cid);if(i>=0){e.pic=e.pic||l[i].pic;l.splice(i,1)}l.unshift(e);
  for(l=l.slice(0,30);l.length;l.pop())try{localStorage.setItem(LIB,JSON.stringify(l));return true}catch(x){if(l.length<2)return false}return false}
const ADK="pt_sv3_add",addOf=()=>{try{const m=JSON.parse(localStorage.getItem(ADK)||"null");return m&&Date.now()-m.t<6*36e5&&JSON.parse(localStorage.getItem("pt_sv3_cart")||"[]").length?m:null}catch(e){return null}};
const picNow=()=>{try{const q=JSON.parse(localStorage.getItem(THK)||"null");return q&&q.p===S.pid?q.s:""}catch(e){return ""}};
(function(){const u=new URLSearchParams(location.search),n=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];if(u.get("back")||window.PT_RET||n&&n.type==="reload"||S.pid&&!u.get("p"))return;
  /* one more product for the same order: the products before it stay in the order, with the same delivery and label */
  const m=u.get("p")&&addOf();if(m){S=blank();Object.assign(S.order,m.order);Object.assign(S.lab,m.lab);return}
  try{JSON.parse(localStorage.getItem("pt_sv3_cart")||"[]").forEach(c=>{if(c.cid!==S.cid&&toLib(c))OLD.push(1)});localStorage.removeItem("pt_sv3_cart")}catch(e){}
  if(toLib(S,picNow()))OLD.push(1);try{localStorage.removeItem(THK)}catch(e){}S=blank()})();
/* a sign that the client is still here, for the case that the page is loaded again under them */
const stillHere=on=>{try{on?localStorage.setItem("pt-st-on",Date.now()):localStorage.removeItem("pt-st-on")}catch(e){}};
setInterval(()=>{if(S.pid&&S.step>0&&!stillHere.off)stillHere(1)},4000);
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[href]");if(a&&!/^#/.test(a.getAttribute("href"))&&a.target!=="_blank"){stillHere.off=1;stillHere()}},true);
window.addEventListener("pageshow",()=>{stillHere.off=0});
setTimeout(cleanSizes)
const url=new URLSearchParams(location.search);
if(url.get("p")){const q=url.get("p");const id=P[q]?q:P["tee-"+q]?"tee-"+q:"";if(id&&id!==S.pid){const o=S;S=blank();S.order=o.order;S.lab=o.pid?S.lab:o.lab;S.pid=id;startCol();S.step=1;const p=P[id];S.nav={c:p.ci,s:p.si,q:"",g:""}}else if(id&&!S.step)S.step=1}
if(url.get("order"))try{const l=JSON.parse(localStorage.getItem("pt_sv3_cart")||"[]").filter(d=>P[d.pid]),c=l[l.length-1];if(c)S=Object.assign(blank(),c,{step:3,sub:9});localStorage.removeItem(ADK)}catch(e){}
if(url.get("back")&&!S.pid)try{const l=JSON.parse(localStorage.getItem(LIB)||"[]").find(d=>P[d.pid]);if(l)S=Object.assign(blank(),l,{step:1})}catch(e){}
if(url.get("c")){/* a category is chosen on the page Design Your Own */S.step=0}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
const it=()=>S.pid?P[S.pid].it:null;
let toastT;function toast(m){const t=$("#sv-toast");t.textContent=m;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),2600)}
/* uploads stay in this browser (IndexedDB): the design keeps only their key */
const UP=(function(){const mem={};let db;const open=()=>db||(db=new Promise((a,b)=>{const r=indexedDB.open("pt_studio",1);r.onupgradeneeded=()=>r.result.createObjectStore("up");r.onsuccess=()=>a(r.result);r.onerror=()=>b(r.error)}));
  return {put:async(k,v)=>{mem[k]=v;try{const d=await open();d.transaction("up","readwrite").objectStore("up").put(v,k)}catch(e){}},get:async k=>{if(mem[k])return mem[k];try{const d=await open();return mem[k]=await new Promise((a,b)=>{const r=d.transaction("up").objectStore("up").get(k);r.onsuccess=()=>a(r.result||"");r.onerror=()=>b(r.error)})}catch(e){return ""}}}})();

/* ---------- prices (sample numbers from prices.js; the admin portal replaces them) ---------- */
const BR=PR.breaks||[1,12,50,100,250,500,1000];
const bi=q=>{let i=0;BR.forEach((b,k)=>{if(q>=b)i=k});return i};
const money=v=>window.PTC?PTC.money(v):("EGP "+Math.round(v).toLocaleString());
function baseFor(x){const t=rules(x),b=PR.sv2||{};const k=x.tee?(x.pq?"polo":/long/i.test(x.n)?"long":"tee"):(isLong(x)?"long-garment":x.t);return b[k]||b.top||[400,300,220,190,170,155,145]}
function unit(q){const x=it();if(!x)return 0;const i=bi(q);let p=baseFor(x)[i];const fd=(PR.fabric||{})[S.mat];if(fd)p+=fd;
  const small=q<50?(PR.methodSmall||1.6):1;usedAreas().forEach(a=>{const m=S.meth[a]||defMeth(a);p+=((PR.method||{})[m]||(PR.method2||{})[m]||35)*small*(/(ff|bf)$/.test(a)?1:.6)});
  Object.values(S.design).forEach(a=>(a||[]).forEach(o=>{if(o.acc)p+=((PR.acc||{})[(ACC.by[o.acc[0]]||[])[5]]||40)*(q<50?1.3:1)}));
  if(S.aop)p+=((PR.method||{})["all-over"]||130)*small;
  if(rules(x).lab&&S.lab.type!=="none")p+=(PR.label||{})["label-"+S.lab.type]||6;if(S.lab.tag)p+=(PR.hangtag||5)+(S.lab.qr?(PR.qr||1):0);
  if(S.pack)p+=(PR.pack2||{})[S.pack]||0;return p}
const totalQty=()=>Object.values(S.sizes).reduce((a,b)=>a+(+b||0),0);
const priceChip=()=>price();

/* ---------- header, price, moving between steps ---------- */
function steps(){$("#sv-steps").innerHTML=STEPS.map((s,i)=>`<button type="button" class="${i===S.step?"on":i<S.step?"done":i===S.step+1&&S.pid?"nx":""}" data-go="${i}" ${i>0&&!S.pid?"disabled":""} ${i===S.step?'aria-current="step"':""}><i data-noi18n>${i<S.step?"✓":i+1}</i>${esc(T(s))}</button>`).join("");
  $("#sv-hd").textContent=S.step===0?"":S.step===1?T(it().n):T(STEPS[S.step]);
  const u=$("#sv-undo"),r=$("#sv-redo"),s=$("#sv-save"),h=$("#sv-share"),b=$("#sv-back"),n=$("#sv-next");u.hidden=r.hidden=S.step!==1;s.hidden=!S.pid||S.step===0;h.hidden=S.step!==2;b.hidden=depth()<1;$("#sv-new").hidden=S.step===0||!TEE();
  n.hidden=S.step===0||S.step===3;n.innerHTML=nextTo(S.step===1?"Preview":"Order");undoState()}
/* every main button says where it goes */
const nextTo=k=>`<span>${esc(T("Next"))}: ${esc(T(k))}</span><svg class="go" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function foot(){const f=$("#sv-foot"),x=it();f.hidden=!(S.step===0&&x)&&S.step!==3;if(f.hidden){f.innerHTML="";return}
  const l=S.step===3?subs():[],last=S.step===3&&S.sub>=l.length-1,to=S.step===3&&!last?SUBN[l[S.sub+1]]:"";
  f.innerHTML=`<div class="sv-fsum"${last?" hidden":""}><b data-noi18n>${esc(T(x.n))}</b><small>${S.step===3?`${esc(T("From"))} <span data-noi18n>${esc(money(unit(totalQty()||1)))}</span> ${esc(T("per piece"))}`:esc(T(P[S.pid].sub))}</small></div><button type="button" class="sv-btn" data-act="${S.step===0?"next":last?"send":"nextsub"}">${to?nextTo(to):esc(T(S.step===0?"Design this product":"Send my order"))}</button>`;
  if(S.step===3)f.insertAdjacentHTML("afterbegin",`<button type="button" class="sv-btn ghost" data-act="back">${esc(T("Back"))}</button>`)}
function depth(){return S.step>0?2+S.step+(S.step===3?S.sub:0):(S.nav.q?1:0)+(S.nav.c>=0?1:0)+(S.nav.s>=0?1:0)}
/* where the Studio opened (one product from another page, or a saved design): one Back from there returns to that page */
const direct=!!(url.get("p")&&S.pid),hb=depth(),hd=()=>Math.max(0,depth()-hb);
let popping=false,at=(history.state&&history.state.i)||0;/* at: place in the browser's history, to tell Back from Forward */
function syncHist(){if(popping)return;const cur=(history.state&&history.state.sv)||0,t=hd();
  if(t>cur){for(let i=cur+1;i<=t;i++)history.pushState({sv:i,i:++at},"")}else if(t<cur)history.replaceState({sv:t,i:at},"")}
const top0=()=>window.scrollTo({top:0,behavior:"instant"});
function backOne(){if(S.step===3&&S.sub>0){S.sub--;save();render();top0();return true}if(S.step>0){go(S.step-1);return true}
  const n=S.nav;if(n.q)n.q="";else if(n.s>=0){n.s=-1;n.g=""}else if(n.c>=0){n.c=-1}else return false;
  save();rProduct();steps();top0();return true}
const leave=()=>{stillHere.off=1;stillHere();return window.PT_leave?window.PT_leave():history.back()};
function uiBack(){if(history.state&&history.state.sv>0)history.back();else if(!depth()||direct&&depth()===hb)leave();else backOne()}
window.PT_BACK=uiBack;
window.addEventListener("popstate",()=>{const st=history.state||{},to=st.sv||0,fwd=(st.i||0)>at;at=st.i||0;
  if(!fwd){if(!hd()){stillHere.off=1;stillHere();history.back();return}popping=true;if(to<hd()){while(hd()>to&&backOne());}else backOne();popping=false}
  history.replaceState({sv:hd(),i:at},"")});
function go(n){if(n>0&&!S.pid)return;if(S.step===1)keepView();S.step=clamp(n,0,3);if(S.step===3)S.sub=0;save();render();top0()}

/* ---------- step 1: product (category > subcategory > product) ---------- */
function rProduct(){
  const v=$("#sv-v0"),n=S.nav;
  const crumbs=[`<button type="button" data-nav="home">${esc(T("All categories"))}</button>`];
  if(n.c>=0)crumbs.push(`<button type="button" data-nav="cat">${esc(T(D.cats[n.c].n))}</button>`);
  if(n.c>=0&&n.s>=0)crumbs.push(`<span>${esc(T(D.cats[n.c].subs[n.s].n))}</span>`);
  let body="";
  if(n.q){const q=n.q.toLowerCase();const hits=Object.keys(P).filter(id=>{const p=P[id];return (p.it.n+" "+T(p.it.n)+" "+p.sub+" "+T(p.sub)).toLowerCase().includes(q)});
    const cats=[...new Set(hits.map(id=>P[id].cat))];Promise.all(cats.map(loadThumbs)).then(()=>{if(S.nav.q===n.q)paintThumbs()});
    body=`<p class="sv-count">${esc(T("{0} products found").replace("{0}",hits.length))}</p>`+grid(hits.slice(0,120))}
  else if(n.c<0){body=`<div class="sv-cats">${D.cats.map((c,i)=>{const cnt=c.subs.reduce((a,s)=>a+s.items.length,0);const ids=c.subs.map(s=>s.items[0].id).concat(c.subs.flatMap(s=>s.items.slice(2,4).map(i=>i.id))).slice(0,4);
      return `<button type="button" class="sv-cat" data-c="${i}"><span class="sv-mos">${ids.map(id=>`<img alt="" data-th="${id}" width="140" height="140">`).join("")}</span><b>${esc(T(c.n))}</b><small>${esc(T("{0} subcategories · {1} products").replace("{0}",c.subs.length).replace("{1}",cnt))}</small></button>`}).join("")}</div>`;
    D.cats.forEach(c=>loadThumbs(c.n).then(paintThumbs))}
  else if(n.s<0){const c=D.cats[n.c];body=`<div class="sv-subs">${c.subs.map((s,i)=>`<button type="button" class="sv-sub" data-s="${i}"><img alt="" data-th="${s.items[0].id}" width="200" height="200"><b>${esc(T(s.n))}</b><small>${esc(T("{0} products").replace("{0}",s.items.length))}</small></button>`).join("")}</div>`;loadThumbs(c.n).then(paintThumbs)}
  else{const s=D.cats[n.c].subs[n.s];const gs=[...new Set(s.items.map(x=>x.g).filter(Boolean))];
    const ids=s.items.filter(x=>!n.g||x.g===n.g).map(x=>x.id);
    body=(gs.length>1?`<div class="sv-gf" role="group" aria-label="${esc(T("Filter"))}">${["",...gs].map(g=>`<button type="button" data-g="${g}" class="${n.g===g?"on":""}">${esc(T(g||"All"))}</button>`).join("")}</div>`:"")+grid(ids);loadThumbs(D.cats[n.c].n).then(paintThumbs)}
  const sel=it();
  v.innerHTML=`<div class="sv-pick"><div class="sv-pmain"><h1>${esc(T("What do you want to make?"))}</h1><p class="sv-lead">${esc(T("Pick a category, then a product. Then you design it."))}</p>
    ${cart().length&&!(S.cid&&S.pid)?`<div class="oc"><span>${esc(T("Products in your order"))}: <b data-noi18n>${cart().length}</b></span><button type="button" class="sv-btn ghost" data-act="seecart">${esc(T("See my order"))}</button></div>`:""}<div class="sv-search"><input type="search" id="sv-q" value="${esc(n.q)}" placeholder="${esc(T("Search all products, e.g. hoodie, abaya, mug"))}" aria-label="${esc(T("Search all products"))}"></div>
    <nav class="sv-crumbs" aria-label="${esc(T("Where you are"))}">${crumbs.join('<span aria-hidden="true">/</span>')}</nav>${body}</div>
    <aside class="sv-pside" aria-live="polite">${sel?pcard(sel):`<div class="sv-pempty"><b>${esc(T("How it works"))}</b><ol><li>${esc(T("Choose the product"))}</li><li>${esc(T("Add your design, pattern or name"))}</li><li>${esc(T("See it on the product and zoom in"))}</li><li>${esc(T("Choose labels, packaging and sizes, then order"))}</li></ol><p>${esc(T("Order from 1 piece. Samples in 5 to 14 days."))}</p></div>`}</aside></div>`;
  paintThumbs();if(sel)paintSide();foot();syncHist();
}
function grid(ids){return `<div class="sv-grid">${ids.map(id=>{const p=P[id],x=p.it,ar=areasOf(x).length;return `<button type="button" class="sv-it${id===S.pid?" on":""}" data-id="${id}" aria-pressed="${id===S.pid}"><img alt="" data-th="${id}" width="220" height="220" loading="lazy"><b>${esc(T(x.n))}</b><small>${x.g?esc(T(x.g))+" · ":""}${esc(x.pcs?manyPcs(x)?T("{0} pieces in the set").replace("{0}",pcsOf(x).length):T("Open flat"):T(x.v.back?"Front and back":"Front"))} · ${esc(T("{0} print areas").replace("{0}",ar))}</small></button>`}).join("")}</div>`}
function paintThumbs(){$$("img[data-th]").forEach(im=>{const s=thumb(im.dataset.th);if(s&&im.getAttribute("src")!==s)im.src=s})}
function pcard(x){const p=P[S.pid],ar=areasOf(x),r=rules(x);
  return `<div class="sv-pcard"><div class="sv-pviews">${viewsOf(x).filter(q=>!isSleeve(q[0])).map(([k,l])=>`<figure><img alt="${esc(T(x.n))}" data-sv="${S.pid}-${k}" width="300" height="300"><figcaption>${esc(T(l))}</figcaption></figure>`).join("")}</div>
   <h2 data-noi18n>${esc(T(x.n))}</h2><p class="sv-meta">${esc(T(p.cat))} · ${esc(T(p.sub))}${x.g?" · "+esc(T(x.g)):""}</p>
   <dl>${beltOn()?`<dt>${esc(T("Belt"))}</dt><dd>${beltTxt()}</dd>`:""}<dt>${esc(T("Print areas"))}</dt><dd>${[...new Set(ar.map(a=>esc(T(a.l))))].join(window.PT_lang&&PT_lang()==="ar"?"، ":", ")}</dd><dt>${esc(T("Decoration"))}</dt><dd>${r.meth.slice(0,5).map(m=>esc(T(C.M[m][0]))).join(window.PT_lang&&PT_lang()==="ar"?"، ":", ")}</dd><dt>${esc(T("Colours"))}</dt><dd>${esc(T(canRecolour(x)?"Any colour (white template)":"As shown in the photo"))}</dd>${fitOf(x)?`<dt>${esc(FT("Sizes"))}</dt><dd>${esc(FT(rangeOf(x)))} <button type="button" class="sv-link" data-fit="find">${esc(FT(S.mine?"Find another size":"Find my size"))}</button>${S.mine?`<b class="sv-mys">${FF("Your choice: {0}",esc(mineTxt()))}</b>`:""}</dd>`:""}</dl>
   <button type="button" class="sv-btn wide" data-act="next">${esc(T("Design this product"))}</button></div>`}

/* ---------- the picture: photo + colour + pattern + print ---------- */
const imgCache=new Map();
function img(src){if(!src)return Promise.resolve(null);if(imgCache.has(src))return imgCache.get(src);const p=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});imgCache.set(src,p);if(imgCache.size>60)imgCache.delete(imgCache.keys().next().value);return p}
/* one photo with everything the renderer needs. side = whose print goes on it */
const specs={},TK=1.18;
/* a long garment is about 145 cm from the shoulder to the hem; sizes measured from its chest alone come out too long */
function longFix(x,ge,wn){if(x.id==="tee-m1"&&ge.k){const o=Object.assign({},ge),f=wn?TK*1.14:TK;["b","d","lw","ll","rw","rl"].forEach(k=>{if(o[k])o[k]=o[k]/f});o.k=ge.k*f;return o}/* the photo of the T-shirt is longer than a real one: this factor gives a print its real look on the body */const r=G.v[x.id+"-front"],g=r&&r.ge;if(!g||!g.b||!g.k||!g.y||!ge.b)return ge;const len=(g.y[1]-g.s)/g.k;if(len<150)return ge;const f=len/145,o=Object.assign({},ge);["b","d","lw","ll","rw","rl"].forEach(k=>{if(o[k])o[k]=o[k]/f});o.k=ge.k*f;return o}
/* half-long sleeves measured differently left and right: both get the same length, so both prints look alike */
function evenArms(e){if(!e||!e.ll||!e.rl||(e.ll>34)===(e.rl>34))return e;const l=(e.ll+e.rl)/2,w=((e.lw||0)+(e.rw||0))/2;return Object.assign({},e,{ll:l,rl:l},e.lw&&e.rw?{lw:w,rw:w}:{})}
async function spec(view){const id=S.pid+"-"+view;if(specs[id])return specs[id];const x=it(),src=await photoOf(x.id,view);const im=await img(src);if(!im)return null;
  const g=gv(x.id,view)||{};specs[id]={key:id,img:cleanEdge(im,C.FILL[x.id]),w:im.naturalWidth,h:im.naturalHeight,flat:true,ge:g.ge&&g.ge.k?g.ge:Object.assign(flatGe(x,view,im),g.ge||{}),box:x.v[view],side:view};const q=specs[id];q.ge=gapArms(q);q.ge=evenArms(longFix(x,q.ge));q.ge=capArms(q);if(view==="bottom"||x.t==="bottom"&&view==="front"){const L=legsOf(q);if(L)q.ge=Object.assign({},q.ge,{k:(L.y1-L.y0)/L.w/legLen(x,L)})}
  /* the full set: its two pieces, at the place they have in this photo (legs.py) */
  if(view==="front"&&isSet(x)&&q.ge.pl){const [a,b]=await Promise.all([spec("top"),spec("bottom")]);if(a&&b)q.set=[[b,q.ge.pl.slice(3)],[a,q.ge.pl.slice(0,3)]]}return q}
function flatGe(x,view,im,b){b=b||x.v[view];const as=areasOf(x),a=as.find(q=>q.v===view)||as[0];const u=a?((a.r[2]-a.r[0])*(b[2]-b[0]))/a.cm[0]:1/60;return {k:u,cx:(b[0]+b[2])/2,s:b[1]}}
/* a photo on a person or in use. A set has a second mask for its lower piece (low) */
/* the right side is the photo of the left side, mirrored */
const flip=im=>{if(!im)return im;const c=document.createElement("canvas"),w=c.width=c.naturalWidth=im.naturalWidth,h=c.height=c.naturalHeight=im.naturalHeight,g=c.getContext("2d");g.translate(w,0);g.scale(-1,1);g.drawImage(im,0,0);return c};
const flipBox=b=>[1-b[2],b[1],1-b[0],b[3]],flipPts=p=>p&&p.map((v,i)=>i%2?v:+(1-v).toFixed(4));
function mirrored(w){const g=w.ge,o=Object.assign({},w,{id:w.id+"r",rt:1,l:"Right side",box:flipBox(w.box),sa:{},ge:Object.assign({},g,{cx:1-g.cx})});if(w.bx)o.bx=flipBox(w.bx);if(g.R){o.ge.L=flipPts(g.R);o.ge.la=-g.ra;delete o.ge.R;delete o.ge.ra}if(g.Q)o.ge.Q={};if(g.Q)Object.keys(g.Q).forEach(k=>{o.ge.Q[k]=g.Q[k].map(flipPts)});
  Object.keys(w.sa).forEach(k=>{const q=w.sa[k].slice();q[0]=1-q[0];q[2]=-q[2];o.sa[k]=q});return o}
async function wornSpec(w){const x=it();/* a set worn by the model, on a product that has one picture only */if(w.side==="top"&&!x.v.top&&!x.pcs)w=Object.assign({},w,{side:"front"});const id="w:"+w.id+x.id;if(specs[id])return specs[id];const src=w.ph||(w.rt?w.id.slice(0,-1):w.id),at=(k,o,n)=>PACK.get(w.f,src+k,o,n).then(img).then(q=>w.rt?flip(q):q);const [im,mk,mb]=await Promise.all([at("",w.o,w.n),at(":m",w.mo,w.mn),w.bn?at(":b",w.bo,w.bn):null]);if(!im||!mk)return null;
  const g=w.ge.k?Object.assign({},w.ge):Object.assign(flatGe(x,w.side,im,w.box),w.ge),pg=(gv(x.id,w.side)||{}).ge||{};if(w.ge.k&&pg.b)["b","p","ln","lw","ll","rw","rl"].forEach(k=>{if(pg[k]&&(g[k]||k==="p"||k==="ln"))g[k]=pg[k]}); /* print areas keep the size, in cm, that they have on the product */
  const q={key:id,img:im,mask:mk,w:im.naturalWidth,h:im.naturalHeight,flat:false,ge:w.ge.k?evenArms(longFix(x,g,1)):g,box:w.box,side:w.side,worn:w};{const h=specs[x.id+"-"+w.side];if(h)q.pa=h.w/h.h}q.ge=capArms(q,pg);if(w.sa){q.sa=w.sa;q.rt=w.rt;await Promise.all([...new Set(areaList().filter(a=>onSide(a,q)).map(a=>a.v))].map(v=>spec(v)))}if(w.r){q.at=w.r;await spec(w.side);if(x.pcs)await Promise.all(pcsOf(x).map(p=>spec(p[0])));const a=areaById("ff");if(a)q.ge.k=usedAt(a,q,specs[x.id+"-"+w.side]||q)[0].u/LW}
  if(mb)q.low=Object.assign({},q,{key:id+":b",mask:mb,ge:{k:g.k,cx:g.cx,s:w.bx[1]},box:w.bx,side:w.side==="top"?"bottom":"-",low:null,lower:1});return specs[id]=q}
/* trim the soft halo of a cut-out by one pixel, so colour never shows outside the product */
function cleanEdge(im,fill){const w=im.naturalWidth,h=im.naturalHeight,c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");g.drawImage(im,0,0);if(fill){g.globalCompositeOperation="destination-over";g.fillStyle="#F5F7F9";g.beginPath();fill.forEach((q,i)=>g[i?"lineTo":"moveTo"](q[0]*w,q[1]*h));g.fill();g.globalCompositeOperation="source-over"}const d=g.getImageData(0,0,w,h),p=d.data,n=w*h,a=new Uint8Array(n);for(let i=0;i<n;i++)a[i]=p[i*4+3];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!a[i])continue;const m=Math.min(a[i],x?a[i-1]:0,x<w-1?a[i+1]:0,y?a[i-w]:0,y<h-1?a[i+w]:0);p[i*4+3]=m<128?Math.max(0,(m-70)*2.2):Math.min(255,m<235?128+(m-128)*1.18:255)}
  g.putImageData(d,0,0);return c}
/* all-over print: S.aop={key,cm,sleeves,body,cuts:{cut:pattern key, or "" for plain}}; pictures of the patterns in use: AI[key]={img,key} */
const AI={};let aopImg=null;
/* the front is one piece of cloth, unless the garment opens all the way down (zip, buttons, open abaya): then it is sewn from two halves */
const opens=x=>{const n=x.n;if(/quarter|half zip|sweatshirt|sweater|t-shirt|polo|pullover|tunic|dress|smock/i.test(n)&&!/shirt.*dress|smock coat|button front/i.test(n))return false;if(/t-shirt|sweatshirt/i.test(n))return false;if(/shirts-/.test(x.id))return !/wrap|peplum|peasant|off shoulder|blouse|tunic/i.test(n);
  return /zip|jacket|coat|blazer|waistcoat|vest|gilet|windbreaker|open|cycling|robe|kimono|burnous|coverall|boiler|button|formal shirt|work shirt|safety shirt|service shirt|uniform shirt|staff shirt|pilot shirt|security shirt|shirt.*dress|corporate|hi vis long|basic zip/i.test(n)};
const CUTS=[["f","Front"],["fr","Front right"],["fl","Front left"],["bk","Back side"],["rs","Right sleeve"],["ls","Left sleeve"],["h","Hood"],["p","Front pocket"],["r","Cuffs and bottom band"],["rg","Right leg"],["lg","Left leg"],["bt","Lower piece"]];
const cutsOf=x=>{if(!x||!canAop(x))return [];if(x.pcs)return manyPcs(x)?pcsOf(x).map(([v,l])=>[v,l]):[];const set=isSet(x),pants=x.t==="bottom",g=gv(x.id,set&&x.v.top?"top":"front"),e=(g&&g.ge)||{},legs=legsIn(x);
  if(pants)return CUTS.filter(([k])=>legs?k==="rg"||k==="lg":x.v.back&&(k==="f"||k==="bk"));
  if(!e.k||!e.b)return set?CUTS.filter(([k])=>k==="f"||(legs?k==="rg"||k==="lg":k==="bt"&&x.v.bottom)):x.v.back?CUTS.filter(([k])=>k==="f"||k==="bk"):[];
  const Q=e.Q||{},two=opens(x),arm=K=>e[K]&&e[K].length>5;return CUTS.filter(([k])=>k==="f"?!two:k==="fr"||k==="fl"?two:k==="bk"?x.v.back:k==="rs"?arm("L"):k==="ls"?arm("R"):/^[hpr]$/.test(k)?Q[k]&&!(k==="p"&&e.lp):k==="bt"?set&&x.v.bottom&&!legs||e.lp:set&&legs).map(c=>c[0]==="bt"&&e.lp?["bt","Leggings"]:/^[hpr]$/.test(c[0])&&C.PARTN[x.id]?[c[0],partName(x,c[0],c[1])]:c)};
/* the photo on which a cut is seen best */
const cutView=(x,k)=>x.pcs?k:k==="bk"?"back":isSet(x)?/^(rg|lg|bt)$/.test(k)&&x.v.bottom?"bottom":x.v.top?"top":"front":"front";
const cutKey=k=>{const a=S.aop;if(!a)return "";if(a.cuts){const c=a.cuts;if(k in c)return c[k];if(k==="f")return c.fl||c.fr||"";if((k==="fr"||k==="fl")&&"f" in c)return c.f}return (k==="ls"||k==="rs"?a.sleeves!==false:a.body!==false)?a.key:""};
const aopKeys=()=>{if(!S.aop)return [];const l=cutsOf(it());return [...new Set((l.length?l.map(c=>cutKey(c[0])):[]).concat(S.aop.key).filter(Boolean))]};
async function readyAop(){await readyBelt().catch(()=>{});if(!S.aop){aopImg=null;return}await Promise.all(aopKeys().map(async k=>{if(AI[k])return;const t=await img(await DES.thumb(k).catch(()=>""));if(t&&!AI[k])AI[k]={img:t,key:"t:"+k};const full=DES.full(k).then(img).then(f=>{if(f){AI[k]={img:f,key:k};redraw()}}).catch(()=>{});if(!AI[k])await full}));if(S.aop)aopImg=(AI[S.aop.key]||{}).img||null}
/* the panels of one photo: on a front photo the right sleeve is on the left of the picture, on a back photo it is the other way round */
/* a burkini shown whole in one photo: the leggings are the part that is the front pocket on a hoodie */
const onePiece=x=>{const g=gv(x.id,"front");return !!(g&&g.ge&&g.ge.lp)};
/* the lower piece of a set: a motif is as big on it as on the top, judged by how the two pieces sit in the photo of the full set */
function lowScale(x){const f=gv(x.id,"front"),t=specs[x.id+"-top"]||gv(x.id,"top"),b=specs[x.id+"-bottom"],p=f&&f.ge&&f.ge.pl,k=t&&t.ge&&t.ge.k;return p&&k&&b&&b.ge.k&&p[3]?k*p[0]/p[3]/b.ge.k:1}
function aopLook(sd,low,sp){const x=it(),sa=sp&&sp.sa?sp.rt?"R":"L":"",pc=x.pcs&&(pcsOf(x).some(p=>p[0]===sd)?sd:"front"),back=sd==="back",pants=low||sd==="bottom"||x.t==="bottom",P=pc?{L:pc,R:pc,a:pc,b:pc}:sa?pants?legsIn(x)?{a:sa==="L"?"lg":"rg",b:sa==="L"?"lg":"rg"}:isSet(x)?{a:"bt",b:"bt"}:{a:"f",b:"f"}:sa==="L"?{R:"ls",a:"fl",b:"bk",h:"h",r:"r"}:{L:"rs",a:"bk",b:"fr",h:"h",r:"r"}:pants?legsIn(x)?{a:back?"lg":"rg",b:back?"rg":"lg"}:isSet(x)?{a:"bt",b:"bt"}:{a:back?"bk":"f",b:back?"bk":"f"}:{L:back?"ls":"rs",R:back?"rs":"ls",a:back?"bk":"fr",b:back?"bk":"fl",h:"h",p:onePiece(x)?"bt":"p",r:"r"},by={};Object.keys(P).forEach(k=>{const q=cutKey(P[k]);if(q&&AI[q])(by[q]=by[q]||{})[k]=1});const l=Object.keys(by);return l.length?{cm:S.aop.cm*(sd==="bottom"?lowScale(x):1),list:l.map(k=>({key:AI[k].key,img:AI[k].img,ar:(DES.by[k]||{ar:1}).ar,on:by[k]}))}:null}
function look(sd,sp){const x=it(),o={col:!canRecolour(x)?"#FFFFFF":x.pcs?partCol(sd==="front"?"b":sd)[0]:S.col};if(S.aop){const a=aopLook(sd,0,sp);if(a)o.aop=a}if(S.parts&&!x.pcs&&partsOf(x).length)o.parts=partHex(S.parts);
  const f=fabTile(curMat());if(f&&rules(x).mat!=="none")o.fab=f;return o}
/* a photo narrower than the picture: its left and right edge colours carry on to the sides */
function sides(g,im,v,W,H){const w=im.naturalWidth,h=im.naturalHeight,y=clamp(v[1],0,1)*h,n=clamp(v[3],0,1)*h,L=Math.ceil(-v[0]/v[2]*W)+1,R=Math.floor((1-v[0])/v[2]*W)-1;
  [[0,0,L],[w*.98,R,W-R]].forEach(([sx,dx,dw])=>{if(dw<=1)return;const c=document.createElement("canvas");c.width=1;c.height=200;c.getContext("2d").drawImage(im,sx,y,w*.02,n,0,0,1,200);g.imageSmoothingEnabled=true;g.drawImage(c,0,.5,1,199,dx,0,dw,H)})}
/* ---------- the finished product: every flat panel on the real photo of the product (finished.js) ---------- */
const finOf=x=>x&&x.pcs&&SVL[x.id]||null;
async function finSpec(i){const x=it(),l=(finOf(x)||[])[i];if(!l)return null;const pid=l.p||x.id,v=G.v[pid+"-look"]?"look":"front",id=S.pid+"-fin"+i;await Promise.all([...new Set(l.f.map(f=>f[0]))].map(spec));if(specs[id])return specs[id];
  const im=await img(await photoOf(pid,v));if(!im)return null;const y=l.p?P[l.p].it:x;return specs[id]={key:id,img:im,w:im.naturalWidth,h:im.naturalHeight,fin:l,side:"fin",ge:{},box:(y.v.look||y.v.front).slice(0,4),flat:true,col:canRecolour(x)}}
/* one panel with its colour, its pattern and what was put on it, without light and shade */
function finPanel(sp,s,px,cm){const b=sp.box,x=it(),p=x.pcs.find(q=>q[0]===sp.side),r=s||[0,0,1,1],w=cm?cm[0]:p[2]*(r[2]-r[0]),h=cm?cm[1]:p[3]*(r[3]-r[1]),k=Math.min(px/w,1500/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.max(2,Math.round(w*k));c.height=Math.max(2,Math.round(h*k));
  const g=c.getContext("2d"),view=[b[0]+r[0]*(b[2]-b[0]),b[1]+r[1]*(b[3]-b[1]),(r[2]-r[0])*(b[2]-b[0]),(r[3]-r[1])*(b[3]-b[1])],o=look(sp.side,sp);if(canRecolour(x)){g.fillStyle=o.col;g.fillRect(0,0,c.width,c.height)}
  if(o.aop)o.aop.list.forEach(a=>{if(!a.img)return;const z=o.aop.cm*k/a.img.width,t=g.createPattern(a.img,"repeat");t.setTransform(new DOMMatrix().translate(c.width/2,c.height/2).scale(z));g.fillStyle=t;g.fillRect(0,0,c.width,c.height)});
  if(cm)return c;if(hasPrint(sp.side))g.drawImage(layer(sp,view,c.width,c.height),0,0);g.globalCompositeOperation="destination-in";g.drawImage(sp.img,view[0]*sp.w,view[1]*sp.h,view[2]*sp.w,view[3]*sp.h,0,0,c.width,c.height);return c}
const eLen=(q,a,b)=>Math.hypot(q[a*2]-q[b*2],q[a*2+1]-q[b*2+1]);
const sumViews=x=>(finOf(x)||[]).map((l,i)=>["fin"+i,l.l||"Finished product"]).concat(viewsOf(x).filter(q=>!isSleeve(q[0])));
let fnc=null;
function finDraw(cv,sp,W,H,view,opt){if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const g=cv.getContext("2d"),l=sp.fin,N=W/view[2],s=N/1000,X=-view[0]*N,Y=-view[1]*H/view[3],rec=sp.col;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation="source-over";g.clearRect(0,0,W,H);if(opt&&opt.bg){g.fillStyle=opt.bg;g.fillRect(0,0,W,H)}
  g.save();g.shadowColor="rgba(28,40,48,.2)";g.shadowBlur=20*s;g.shadowOffsetY=9*s;g.imageSmoothingQuality="high";if(l.base){g.save();g.translate(X,Y);g.fillStyle="#f1f1ef";SVX.poly(g,l.base,s);g.fill();g.restore()}g.drawImage(sp.img,X,Y,N,N);g.restore();
  fnc=fnc||document.createElement("canvas");if(fnc.width!==W||fnc.height!==H){fnc.width=W;fnc.height=H}const t=fnc.getContext("2d");t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation="source-over";t.clearRect(0,0,W,H);
  if(rec&&!l.own){t.fillStyle=partCol("b")[0];t.fillRect(0,0,W,H)}t.save();t.translate(X,Y);
  const f0=l.f[0],p0=it().pcs.find(q=>q[0]===f0[0]),cmu=p0[3]/((eLen(f0[1],0,3)+eLen(f0[1],1,2))/2);
  l.f.forEach(([v,q,o])=>{const p=specs[S.pid+"-"+v];if(!p)return;const cm=o&&o.a?[(eLen(q,0,1)+eLen(q,3,2))/2*cmu*1.25,(eLen(q,0,3)+eLen(q,1,2))/2*cmu*1.25]:null;if(cm&&!(S.aop&&aopLook(v,0,p)))return;const w=Math.max(Math.hypot(q[2]-q[0],q[3]-q[1]),Math.hypot(q[4]-q[6],q[5]-q[7]))*s;const c=finPanel(p,o&&o.s,Math.min(1500,w*1.15),cm);SVX.warp(t,c,Object.assign({q},o),s)});
  t.globalCompositeOperation="destination-in";if(l.only){t.fillStyle="#000";SVX.poly(t,l.only,s);t.fill("evenodd")}if(!l.free)t.drawImage(sp.img,0,0,N,N);if(l.cut){t.globalCompositeOperation="destination-out";SVX.poly(t,l.cut,s);t.fill()}t.restore();
  g.globalCompositeOperation="multiply";g.drawImage(fnc,0,0);if(!rec){g.globalCompositeOperation="source-over";g.globalAlpha=.82;g.drawImage(fnc,0,0);g.globalAlpha=1}g.globalCompositeOperation="source-over"}
/* the plain product first, then the pattern and the print, only on the part that is really printed */
let pdc=null;
function partDraw(g,sp,o,r,q,view,W,H,bg){const b=sp.box||[0,0,1,1],px=x=>(b[0]+x/100*(b[2]-b[0])-view[0])/view[2]*W,py=y=>(b[1]+y/100*(b[3]-b[1])-view[1])/view[3]*H;
  pdc=pdc||document.createElement("canvas");if(pdc.width!==W||pdc.height!==H){pdc.width=W;pdc.height=H}const t=pdc.getContext("2d");t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation="source-over";t.clearRect(0,0,W,H);t.drawImage(r,0,0);
  t.globalCompositeOperation="destination-in";t.fillStyle=t.strokeStyle="#000";SVP.band(t,q,px,py);t.fill();t.globalCompositeOperation="destination-out";SVP.holes(t,q,px,py);t.globalCompositeOperation="source-over";
  const plain=(k,c)=>{k.drawImage(SVK.draw(sp,Object.assign({},o,{aop:null,layer:null},c?{col:"#FFFFFF"}:{})),0,0)};plain(g,q.c);g.drawImage(pdc,0,0);
  if(SVP.flag(q,1)&&canRecolour(it())){t.clearRect(0,0,W,H);t.fillStyle="#000";SVP.holes(t,q,px,py,1);t.globalCompositeOperation="source-in";plain(t,1);t.globalCompositeOperation="source-over";g.drawImage(pdc,0,0)}
  if(SVP.flag(q,2)){g.save();if(bg)g.fillStyle=bg;else{g.globalCompositeOperation="destination-out";g.fillStyle="#000"}SVP.holes(g,q,px,py,2);g.restore()}}
/* one repeat of a pattern: 34 cm on clothes; on smaller things about half of their width */
function aopCm0(){const x=it();if(/^(top|bottom|apron)$/.test(x.t))return 34;const p=x.pcs&&x.pcs[0],q=SVP.of(x),v=x.v.front,w=p?Math.min(p[2],p[3]*1.4):q&&q.h?q.h*(v[2]-v[0])/(v[3]-v[1]):{socks:16,scarf:60,towel:50,pillow:34,cap:18}[x.t]||34;return Math.max(1.5,Math.min(34,Math.round(w*8)/10))}
/* view = [x,y,w,h] of the photo (fractions) to show on a W x H picture */
function paintOn(cv,sp,W,H,view,opt){if(sp.pic)return xsDraw(cv,sp,W,H,view);if(sp.fin)return finDraw(cv,sp,W,H,view,opt);
  if(sp.set&&(S.aop||beltOn()||hasPrint("top")||hasPrint("bottom"))){if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const g=cv.getContext("2d");g.clearRect(0,0,W,H);if(opt&&opt.bg){g.fillStyle=opt.bg;g.fillRect(0,0,W,H)}
    sp.set.forEach(([q,[k,x,y]],i)=>{const v=[(view[0]-x)/k,(view[1]-y)/k,view[2]/k,view[3]/k],o=Object.assign(look(q.side),{w:W,h:H,view:v});o.layer=hasPrint(q.side)?layer(q,v,W,H):null;const r=SVK.draw(q,o);g.save();if(i){g.shadowColor="rgba(0,0,0,.28)";g.shadowBlur=W*.012;g.shadowOffsetY=W*.004}g.drawImage(r,0,0);g.restore();belt(g,q,v,W,H)});return}
  const o=Object.assign(look(sp.side,sp),opt||{},{w:W,h:H,view});if(sp.worn&&sp.worn.tint&&!canRecolour(it()))o.col=sp.worn.tint;else if(sp.worn&&!canRecolour(it())&&!C.OWNCOL.test(sp.worn.id)){const v=it().v,dk=q=>q&&Math.min(...q.match(/\w\w/g).map(c=>parseInt(c,16)))<200,h=[(v[sp.side]||v.front)[5],v.front&&v.front[5]].find(dk);if(h)o.col=h}const QP=!sp.worn&&sp.side==="front"&&SVP.of(it());o.layer=(sp.sa?allObjs().some(q=>onSide(areaById(q.area)||{id:""},sp)):hasPrint(sp.side))?layer(sp,view,W,H):null;const r=SVK.draw(sp,o);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const g=cv.getContext("2d");g.clearRect(0,0,W,H);if(opt&&opt.bg){g.fillStyle=opt.bg;g.fillRect(0,0,W,H)}
  if(QP&&(o.aop||o.layer||QP.c||SVP.flag(QP,1)||SVP.flag(QP,2))&&SVP.cuts(QP)){partDraw(g,sp,o,r,QP,view,W,H,opt&&opt.bg);return}
  if(sp.worn&&(view[0]<-.001||view[0]+view[2]>1.001))sides(g,sp.img,view,W,H);g.drawImage(r,0,0);
  /* the pattern is on the garment, not on what is seen inside the opening */
  const O=S.aop&&openOf(sp);if(O&&O.wide){const PX=f=>(f-view[0])/view[2]*W,PY=f=>(f-view[1])/view[3]*H,q=SVK.draw(sp,Object.assign({},o,{aop:null,layer:null}));g.save();g.beginPath();for(let i=0;i<=60;i++)g[i?"lineTo":"moveTo"](PX(O.l(i/60)),PY(i/60));for(let i=60;i>=0;i--)g.lineTo(PX(O.r(i/60)),PY(i/60));g.clip();g.drawImage(q,0,0);g.restore()}
  if(S.aop&&TSH()&&sp.side==="front"&&!sp.worn&&!sp.sa){const q=SVK.draw(sp,Object.assign({},o,{aop:null,layer:null}));g.save();g.beginPath();NECKIN.forEach(([x,y],i)=>g[i?"lineTo":"moveTo"]((x-view[0])/view[2]*W,(y-view[1])/view[3]*H));g.clip();g.drawImage(q,0,0);g.restore()}
  if(sp.low&&SVK.ok()){const l=sp.low;o.layer=sp.sa||hasPrint(l.side)?layer(l,view,W,H):null;o.only=1;if(S.aop){const q=aopLook(sp.side,1,sp);if(q)o.aop=q;else delete o.aop}g.drawImage(SVK.draw(l,o),0,0)}belt(g,sp,view,W,H)}
/* ---------- a wide belt, added on top of the product: plain, with a pattern, or with an embroidered border ---------- */
const BELT=/burkini|dress|abaya|kaftan|caftan|jalabiya|takchita|daraa|djellaba|gandoura|tunic|modest (maxi|long|two|tiered|shirt|tennis)|two piece modest|maxi|midi|gown|swim skirt set|inner dress/i,NOBELT=/belt|wrap|corset|trench|shayla$|hijab$|turban|trunks|kurta|egyptian|cut out|baby|tennis|socks|with hood|prayer|mosaic|long pleated burkini|scrub|lab coat|tie waist|hoodie|long T-shirt|housekeeping|spa |nurse|men's|patient|school|sweater|closed butterfly|cape|^shirt dress|modest shirt maxi|shirt midi|kimono/i;
/* burkinis: height of the waist in the photo of the top, and the shoulder where the size data has none */
const WAIST={"gym-burkini-marble":.42,"gym-burkini-blocks":.415,"gym-burkini-botanical":.42,"gym-burkini-gradient":.42,"modest-swimwear-bk-04":.42,"modest-swimwear-bk-16":.43,"sportswear-prod-b18":.6,"sportswear-prod-b17":.61,"sportswear-prod-b15":.57,"sportswear-prod-b14":.52,"sportswear-prod-b20":.52,"sportswear-prod-b1":.56,"sportswear-prod-b3":.415,"sportswear-prod-b4":.55,"sportswear-prod-b5":.54,"sportswear-prod-b6":.65,"sportswear-prod-b7":.56,"sportswear-prod-b9":.66,"sportswear-prod-b12":.54,"sportswear-prod-b13":.56},UP_={"moroccan-modest-mr3":-6,"white-dress-cat-36":-5,"white-dress-cat-39":-8},
/* half of the waist, in photo widths, where the arms touch the body */
HALF={"gym-burkini-marble":.084,"gym-burkini-blocks":.074,"gym-burkini-botanical":.08,"gym-burkini-gradient":.08,"modest-swimwear-bk-04":.074,"modest-swimwear-bk-16":.07,"sportswear-prod-b14":.235,"blank-dress-pro-dr-29":.085,"moroccan-modest-mr3":.112};
const canBelt=x=>!!x&&x.t==="top"&&BELT.test(x.n)&&!NOBELT.test(x.n)&&x.g!=="Men"&&!/-m\d+$/.test(x.id)&&!/^modest-swimwear-bk-(02|08)$/.test(x.id);
const beltOn=()=>S.belt&&canBelt(it())?S.belt:null;
const BST=[["band","Plain band"],["bow","Tied bow"],["sash","Side knot"],["buckle","Buckle"]];
const BIM={};let beltPick=0;
const bdKey=b=>b.bd+"|"+b.th;
async function readyBelt(){const b=S.belt;if(!b)return;if(b.mode==="pat"&&b.key&&!AI[b.key]){const t=await img(await DES.thumb(b.key).catch(()=>""));if(t&&!AI[b.key])AI[b.key]={img:t,key:"t:"+b.key};DES.full(b.key).then(img).then(f=>{if(f){AI[b.key]={img:f,key:b.key};redraw()}}).catch(()=>{})}
  if(b.mode==="bd"&&b.bd&&!BIM[bdKey(b)]){const n=3,im=await img(borderSvg(b.bd,n*4,4)),c=document.createElement("canvas"),H=220;c.height=H;c.width=H*n;const t=c.getContext("2d");t.drawImage(im,0,0,c.width,H);t.globalCompositeOperation="source-in";t.fillStyle=b.th;t.fillRect(0,0,c.width,H);t.globalCompositeOperation="source-atop";t.fillStyle=t.createPattern(fxTile("st-satin"),"repeat");t.fillRect(0,0,c.width,H);t.globalCompositeOperation="source-over";relief(t,3);BIM[bdKey(b)]=c}}
/* where the body starts and ends on one row (0 to 1 from the top), without the sleeves; in fractions of the width */
function bodyRow(sp,y){const C=clothOf(sp),ge=sp.ge,r=clamp(Math.round(y*C.h),0,C.h-1),cx=ge.cx||.5,lim=Math.min((ge.b||50)*.8,27)*(sp.bk||ge.k),hf=!sp.worn&&HALF[S.pid]||9,ok=i=>{const x=(i+.5)/C.w;if(Math.abs(x-cx)>Math.min(lim,hf)||C.d[(r*C.w+i)*4+C.ch]<128)return false;return ![ge.L,ge.R].some(p=>p&&p.length>5&&inPoly(p,x,y))};let a=-1,b=-1;for(let i=0;i<C.w;i++)if(ok(i)){if(a<0)a=i;b=i}return a<0?null:[a/C.w,(b+1)/C.w]}
/* the waist: about 43 cm under the shoulder; where the garment is clearly narrower a little higher or lower, there */
function waistOf(sp){if(sp.waist)return sp.waist;const ge=sp.ge,q=ge.k*sp.w/sp.h,wy=!sp.worn&&WAIST[S.pid];if(wy){sp.bk=Math.max(ge.k,(wy-Math.max(ge.s,S.pid.endsWith("-b5")?.29:0))/43*sp.h/sp.w);return sp.waist=(wy-ge.s)/q}const at=c=>ge.s+c*q,R=[];for(let c=40;c<=52;c++){const r=bodyRow(sp,at(c));if(r)R.push([c,r[1]-r[0]])}let c=43;if(R.length){const m=R.slice().sort((a,b)=>a[1]-b[1])[0],h=R.find(r=>r[0]===43);if(h&&m[1]<h[1]*.94&&m[0]<52)c=m[0]}return sp.waist=c+(UP_[S.pid]||0)}
let bcv=null;
function belt(g,sp,view,W,H){const b=beltOn();if(!b||!sp||!sp.ge||!sp.ge.k||!/^(front|back|top)$/.test(sp.side)||sp.at||sp.sa)return;const ge=sp.ge,LH=LW*sp.h/sp.w,k0=ge.k*sp.w/sp.h,wc=waistOf(sp),u=(sp.bk||ge.k)*LW,q=u/LH,y0=ge.s+wc*k0+b.y*q,h=b.w,R=[],n=8;
  if(y0+h*q/2>(ge.y?ge.y[1]:1))return;
  for(let i=0;i<=n;i++){const y=y0+(i/n-.5)*h*q,r=bodyRow(sp,y);if(r)R.push([y*LH,r[0]*LW,r[1]*LW])}if(R.length<4)return;
  /* wide sleeves can hang in front of the body: the belt is never wider than the garment is just below the sleeves */
  if(LONGWEAR.test(it().n)){let a=1e9,z=-1e9;for(let c=30;c<=56;c+=4){const y=y0+c*q;if(y>ge.y[1]-3*q)break;const w=bodyRow(sp,y);if(w){a=Math.min(a,w[0]*LW);z=Math.max(z,w[1]*LW)}}if(z>a)R.forEach(w=>{w[1]=Math.max(w[1],a);w[2]=Math.min(w[2],z)})}
  /* straight sides through the measured rows */
  const fit=j=>{const m=R.length,my=R.reduce((a,r)=>a+r[0],0)/m,mx=R.reduce((a,r)=>a+r[j],0)/m;let a=0,c=0;R.forEach(r=>{a+=(r[0]-my)*(r[j]-mx);c+=(r[0]-my)**2});const k=c?clamp(a/c,-.3,.3):0;return y=>mx+k*(y-my)},l=fit(1),r=fit(2),yt=(y0-h/2*q)*LH,yb=(y0+h/2*q)*LH,cx=(l(y0*LH)+r(y0*LH))/2,wd=r(y0*LH)-l(y0*LH),sag=Math.min(wd*.045,1.6*u),ex=.35*u,back=sp.side==="back";
  const sx=W/(view[2]*LW),sy=H/(view[3]*LH),px=sx*u;bcv=bcv||document.createElement("canvas");if(bcv.width!==W||bcv.height!==H){bcv.width=W;bcv.height=H}const t=bcv.getContext("2d");
  const base=k=>k.setTransform(sx,0,0,sy,-view[0]*LW*sx,-view[1]*LH*sy);
  /* the cloth is gathered by the belt: soft shade and short folds above and below it */
  g.save();base(g);[[-1,yt],[1,yb]].forEach(([d,y])=>{const len=(d>0?9:6)*u,e=1.5*u;g.save();g.beginPath();g.moveTo(l(y),y);g.quadraticCurveTo(cx,y+2*sag,r(y),y);const y2=y+d*len;g.lineTo(r(y2)-e*.4,y2);g.lineTo(l(y2)+e*.4,y2);g.closePath();g.clip();
    const s=g.createLinearGradient(0,y+sag*.6,0,y+sag*.6+d*(d>0?3.2:1.8)*u);s.addColorStop(0,"rgba(0,0,0,"+(d>0?.34:.2)+")");s.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=s;g.fillRect(l(y)-e,Math.min(y,y2)-e,wd+2*e,len+2*e+sag*2);
    const N=Math.max(6,Math.round(wd/u/3.4)),rn=rnd(11+d);for(let i=1;i<N;i++){const f=(i+(rn()-.5)*.6)/N,x=l(y)+f*wd,cy=y+sag*4*f*(1-f)*.5,L=len*(.45+rn()*.5),o=(f-.5)*L*.35,w=(.7+rn()*.7)*u;[[0,"0,0,0",.2],[w*1.3,"255,255,255",.05]].forEach(([k,c,al])=>{const G=g.createLinearGradient(0,cy,0,cy+d*L);G.addColorStop(0,`rgba(${c},${al})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.beginPath();g.moveTo(x+k-w/2,cy);g.quadraticCurveTo(x+k+o*.4,cy+d*L*.5,x+k+o,cy+d*L);g.quadraticCurveTo(x+k+w*.6+o*.4,cy+d*L*.5,x+k+w/2,cy);g.fill()})}g.restore()});g.restore();
  const cloth=(k,x,y,ang)=>{k.fillStyle=b.col;k.fill();if(b.mode==="pat"&&AI[b.key]){const im=AI[b.key].img,s=(b.cm||16)*u/im.width,p=k.createPattern(im,"repeat");p.setTransform(new DOMMatrix().translate(x,y).rotate(ang||0).scale(s));k.fillStyle=p;k.fill()}};
  const dk=lumOf(b.col)<.25&&b.mode!=="pat",rim=dk?"rgba(255,255,255,.16)":"rgba(0,0,0,.24)";
  t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,W,H);base(t);
  const P=()=>{t.beginPath();t.moveTo(l(yt)-ex,yt);t.quadraticCurveTo(cx,yt+2*sag,r(yt)+ex,yt);t.lineTo(r(yb)+ex,yb);t.quadraticCurveTo(cx,yb+2*sag,l(yb)-ex,yb);t.closePath()};
  P();cloth(t,cx,(yt+yb)/2+sag);t.save();P();t.clip();
  if(b.mode==="bd"&&BIM[bdKey(b)]){const im=BIM[bdKey(b)],bh=h*u*.74,bw=bh*im.width/im.height,N=Math.ceil(wd/bw/2)+1,M=48;for(let i=-N;i<=N;i++)for(let j=0;j<M;j++){const x=cx+i*bw-bw/2+j*bw/M,f=clamp((x-l(y0*LH))/wd,0,1);t.drawImage(im,j*im.width/M,0,im.width/M,im.height,x,(yt+yb)/2-bh/2+4*sag*f*(1-f)*.98,bw/M+.4,bh)}}
  const curve=(f,c,w)=>{const y=yt+(yb-yt)*f;t.strokeStyle=c;t.lineWidth=w*u;t.beginPath();t.moveTo(l(y)-ex,y);t.quadraticCurveTo(cx,y+2*sag,r(y)+ex,y);t.stroke()};
  if(b.st==="buckle"){[.09,.91].forEach(f=>{t.setLineDash([.5*u,.28*u]);curve(f,dk?"rgba(255,255,255,.4)":"rgba(0,0,0,.38)",.1);t.setLineDash([])})}
  else if(b.mode!=="bd")[[.24,.1,.5],[.5,.09,.6],[.76,.12,.5]].forEach(([f,al,w])=>{curve(f,`rgba(0,0,0,${al})`,w);curve(f+.035,`rgba(255,255,255,${al*1.1})`,w*.7)});
  curve(.012,"rgba(255,255,255,.3)",.22);curve(.985,"rgba(0,0,0,.3)",.3);
  const S0=t.createLinearGradient(l(y0*LH),0,r(y0*LH),0);[[0,.42,0],[.12,.2,0],[.3,0,0],[.42,.13,1],[.56,.04,1],[.72,.04,0],[.88,.2,0],[1,.44,0]].forEach(([f,al,w])=>S0.addColorStop(f,w?`rgba(255,255,255,${al})`:`rgba(0,0,0,${al})`));t.fillStyle=S0;t.fillRect(l(y0*LH)-u*9,yt-u*3,wd+u*18,yb-yt+u*8);t.restore();
  /* bow, knot or buckle */
  if(!back&&b.st!=="band"){const kx=b.st==="sash"?cx+wd*.27:cx,f=(kx-l(y0*LH))/wd,ky=(yt+yb)/2+4*sag*f*(1-f)*.95,H0=h*u,end=(ge.y?ge.y[1]:1)*LH,sh=(c,o)=>{t.shadowColor=c;t.shadowBlur=.9*px;t.shadowOffsetY=o*px;t.shadowOffsetX=0};
    const part=(path,ang,g0,g1,st)=>{t.save();sh("rgba(0,0,0,.45)",.45);path();cloth(t,kx,ky,ang);t.shadowColor="transparent";path();t.clip();const G=t.createLinearGradient(...g0,...g1);st.forEach(([k,al,w])=>G.addColorStop(k,w?`rgba(255,255,255,${al})`:`rgba(0,0,0,${al})`));t.fillStyle=G;t.fillRect(kx-80*u,ky-80*u,160*u,200*u);t.restore();t.strokeStyle=rim;t.lineWidth=.12*u;path();t.stroke()};
    if(b.st==="buckle"){const bw=h*u*.92,bh=H0*1.2,m=b.th&&METAL.includes(b.met)?b.met:"#C9A24A",rr=(x,y,w,hh,q)=>{t.moveTo(x+q,y);t.arcTo(x+w,y,x+w,y+hh,q);t.arcTo(x+w,y+hh,x,y+hh,q);t.arcTo(x,y+hh,x,y,q);t.arcTo(x,y,x+w,y,q);t.closePath()},ring=()=>{t.beginPath();rr(kx-bw/2,ky-bh/2,bw,bh,.9*u);rr(kx-bw/2+1.1*u,ky-bh/2+1.1*u,bw-2.2*u,bh-2.2*u,.45*u)};
      t.save();sh("rgba(0,0,0,.5)",.4);ring();t.fillStyle=m;t.fill("evenodd");t.shadowColor="transparent";ring();t.clip("evenodd");const G=t.createLinearGradient(kx-bw/2,ky-bh/2,kx+bw/2,ky+bh/2);[[0,.65,1],[.22,.05,1],[.42,.32,0],[.55,.5,1],[.75,.1,0],[1,.42,0]].forEach(([k,al,w])=>G.addColorStop(k,w?`rgba(255,255,255,${al})`:`rgba(40,20,0,${al})`));t.fillStyle=G;t.fillRect(kx-bw,ky-bh,bw*2,bh*2);t.restore();
      t.save();sh("rgba(0,0,0,.45)",.25);t.fillStyle=m;t.beginPath();rr(kx-bw/2+.5*u,ky-.4*u,bw-.9*u,.8*u,.3*u);t.fill();t.shadowColor="transparent";t.fillStyle="rgba(255,255,255,.35)";t.fillRect(kx-bw/2+.8*u,ky-.3*u,bw-1.6*u,.2*u);t.restore()}
    else{const tw=clamp(h*.62,3,7)*u,L0=Math.max(8*u,Math.min((b.st==="sash"?46:38)*u,(end-ky)*.86));
      [[-1,.9],[1,1]].forEach(([d,k])=>{const L=L0*k,dx=d*(b.st==="sash"?2.4:5)*u+(b.st==="sash"?1.5*u:0),x1=kx+dx,y1=ky+L,w=tw*.42;const path=()=>{t.beginPath();t.moveTo(kx-w*.6,ky);t.bezierCurveTo(kx+dx*.2-w,ky+L*.35,x1-tw*.8,ky+L*.6,x1-tw*.55,y1-(d>0?0:tw*.5));t.lineTo(x1+tw*.55,y1-(d>0?tw*.5:0));t.bezierCurveTo(x1+tw*.55,ky+L*.6,kx+dx*.5+w*1.2,ky+L*.35,kx+w*.6,ky);t.closePath()};
        part(path,d*-6,[x1-tw*.7,0],[x1+tw*.6,0],[[0,.28,0],[.25,.12,1],[.45,.16,0],[.62,.16,1],[1,.26,0]])});
      if(b.st==="bow")[-1,1].forEach(d=>{const Lx=clamp(h*1.35,8,14)*u*d,Hy=clamp(h*.5,3.4,6)*u,dr=1.6*u,path=()=>{t.beginPath();t.moveTo(kx,ky-Hy*.28);t.bezierCurveTo(kx+Lx*.4,ky-Hy*1.25,kx+Lx*.95,ky-Hy*.95,kx+Lx,ky+dr*.3);t.bezierCurveTo(kx+Lx*1.03,ky+Hy*1.05+dr,kx+Lx*.5,ky+Hy*.95+dr*.6,kx,ky+Hy*.28);t.closePath()};
        part(path,d*12,[kx,0],[kx+Lx,0],[[0,.42,0],[.22,.16,0],[.5,.16,1],[.8,.02,1],[1,.26,0]]);t.save();t.strokeStyle="rgba(0,0,0,.24)";t.lineWidth=.22*u;[-.35,.1,.5].forEach(k=>{t.beginPath();t.moveTo(kx+Lx*.08,ky+Hy*k*.2);t.quadraticCurveTo(kx+Lx*.35,ky+Hy*k*.8,kx+Lx*.58,ky+Hy*k+dr*.2);t.stroke()});t.restore()});
      const kw=clamp(h*.42,2.8,4.6)*u,kh=clamp(h*.62,3.8,7)*u,path=()=>{t.beginPath();t.moveTo(kx-kw*.42,ky-kh/2);t.quadraticCurveTo(kx,ky-kh*.62,kx+kw*.42,ky-kh/2);t.quadraticCurveTo(kx+kw*.72,ky,kx+kw*.42,ky+kh/2);t.quadraticCurveTo(kx,ky+kh*.62,kx-kw*.42,ky+kh/2);t.quadraticCurveTo(kx-kw*.72,ky,kx-kw*.42,ky-kh/2);t.closePath()};
      part(path,0,[kx-kw*.6,0],[kx+kw*.6,0],[[0,.32,0],[.35,.2,1],[.6,.05,0],[1,.34,0]])}}
  g.save();g.shadowColor="rgba(0,0,0,.35)";g.shadowBlur=.7*px;g.shadowOffsetY=.35*px;g.drawImage(bcv,0,0);g.restore()}
const lumOf=h=>{const n=parseInt(String(h).slice(1),16);return ((n>>16&255)*.3+(n>>8&255)*.59+(n&255)*.11)/255};
/* the belt block on the right */
function beltBox(){const x=it();if(!canBelt(x))return "";const b=S.belt;if(!b)return `<div class="blt"><h3>${esc(T("Belt"))}</h3><button type="button" class="sv-btn ghost wide" data-bt="add">${esc(T("Add a wide belt"))}</button></div>`;
  const seg=(l,cur,n)=>`<div class="seg blt-s">${l.map(([k,t])=>`<button type="button" data-${n}="${k}" class="${cur===k?"on":""}" aria-pressed="${cur===k}">${esc(T(t))}</button>`).join("")}</div>`,d=DES.by[b.key];
  return `<div class="blt"><h3>${esc(T("Belt"))}</h3>${seg(BST,b.st,"bst")}
   <label class="sv-lab" for="bt-w">${esc(T("Belt width"))} <span id="bt-wn" data-noi18n>${ltr(b.w+" cm")}</span><input type="range" id="bt-w" min="3" max="14" step="0.5" value="${b.w}"></label>
   <label class="sv-lab" for="bt-y">${esc(T("Higher or lower"))}<input type="range" id="bt-y" min="-14" max="16" step="0.5" value="${b.y}"></label>
   <h3>${esc(T("Belt design"))}</h3>${seg([["col","One colour"],["pat","Pattern"],["bd","Embroidered"]],b.mode,"bmo")}
   ${b.mode==="pat"?`<button type="button" class="sv-btn ghost wide blt-p" data-bt="pick">${d?`<img alt="" data-dt="${b.key}" width="40" height="40">`:""}<span>${esc(T(d?"Change the belt pattern":"Choose the belt pattern"))}</span></button><label class="sv-lab" for="bt-c">${esc(T("Pattern size"))}<input type="range" id="bt-c" min="5" max="45" step="1" value="${b.cm}"></label>`:""}
   ${b.mode==="bd"?`<div class="bd">${BORDERS.map(([k,l])=>`<button type="button" data-bbd="${k}" class="${b.bd===k?"on":""}" title="${esc(T(l))}" aria-label="${esc(T(l))}"><img alt="" src="${esc(borderSvg(k,9,3))}"></button>`).join("")}</div><h3>${esc(T("Thread colour"))}</h3>${threads("bth",b.th,false)}`:""}
   ${b.mode!=="pat"?`<h3>${esc(T("Belt colour"))}</h3>${swatches("bcol",b.col)}`:""}
   ${b.st==="buckle"?`<h3>${esc(T("Buckle colour"))}</h3>${seg([[METAL[0],"Gold"],[METAL[1],"Silver"],[METAL[2],"Rose gold"]],b.met||METAL[0],"bmet")}`:""}
   <p class="sm">${esc(T("The belt is an extra piece. It is added to the final price."))}</p><button type="button" class="sv-link" data-bt="off">${esc(T("Remove the belt"))}</button></div>`}
async function beltSet(o){S.belt=Object.assign({st:"band",w:10,y:0,mode:"col",col:lumOf(S.col)<.3?"#D7A532":"#1C1B1A",key:"",cm:16,bd:"vine",th:THREAD[0][0],met:METAL[0]},S.belt||{},o);try{await readyBelt()}catch(e){}commit();side();redraw()}
/* the pattern library, choosing for the belt */
function beltLib(on){beltPick=on?1:0;S.tool="des";S.tab="p";S.cat="";if(fc)fc.discardActiveObject();save();document.body.dataset.toolFirst=1;panel();side();const p=$("#sv-panel");p.scrollTop=0;if(on&&phone()){const st=$(".ds-st");scrollTo(0,Math.max(0,p.getBoundingClientRect().top+scrollY-56-(st?st.offsetHeight:0)))}}
const beltTxt=()=>{const b=beltOn();if(!b)return "";const n=THREAD.find(t=>t[0]===b.th);return [T((BST.find(q=>q[0]===b.st)||BST[0])[1]),ltr(b.w+" cm"),b.mode==="pat"&&DES.by[b.key]?T("Pattern")+": "+nameOf(DES.by[b.key]):b.mode==="bd"?T("Embroidered")+": "+T((BORDERS.find(q=>q[0]===b.bd)||BORDERS[0])[1])+(n?", "+T(n[1]):""):T((C.COL.find(q=>q[1]===b.col.toUpperCase())||[0])[0]||"Custom colour")].join(document.documentElement.dir==="rtl"?"، ":", ")};
/* whole photo (or one part) centred in a W x H frame */
function fitView(sp,W,H,part,pad){const p=part||[0,0,1,1],A=sp.w/sp.h,pw=p[2]-p[0],ph=(p[3]-p[1])/A,k=(pad||1)*Math.max(pw/W,ph/H),w=k*W,h=k*H*A;return [(p[0]+p[2])/2-w/2,(p[1]+p[3])/2-h/2,w,h]}
const hasPrint=side=>(live[side]||[]).length>0;
let lay=null,ltmp=null;
/* a photo of the product in use: the main print fills the place marked in the photo (tilted with it), the corner logo keeps its distance to it */
function usedAt(a,sp,home){const AT=sp.at.some(r=>r[7]===a.id);if(!AT&&!/(ff|lg|cn|bd|cc|lc|rc|x[fb])$/.test(a.id))return [];home=specs[S.pid+"-"+a.v]||home;const Q=frame(a,home),M=AT?stdFrame(a,home):stdFrame(areaById(a.id.replace(/..$/,"ff"))||areaById("ff")||a,home),H=LW*sp.h/sp.w;
  return sp.at.filter(r=>AT?r[7]===a.id:!r[7]&&(r[6]||sp.side)===a.v).map(r=>{const p=r.slice(0,6).map((v,i)=>v*(i%2?H:LW)),w=Math.hypot(p[2]-p[0],p[3]-p[1]),h=Math.hypot(p[4]-p[0],p[5]-p[1]),u=Math.min(w/M.w,h/M.h);
    return {x:w/2+(Q.x-M.x)/M.u*u,y:h/2+(Q.y-M.y)/M.u*u,w:Q.w,h:Q.h,ang:0,u,m:[(p[2]-p[0])/w,(p[3]-p[1])/w,(p[4]-p[0])/h,(p[5]-p[1])/h,p[0],p[1]]}})}
/* a sheet of stickers: what is on the first sticker comes on every other one, whole and cut to its shape */
let lall=null;function onAll(cv,[m,l],view,W,H){lall=lall||document.createElement("canvas");lall.width=W;lall.height=H;lall.getContext("2d").drawImage(cv,0,0);const g=cv.getContext("2d"),X=v=>(v/1000-view[0])/view[2]*W,Y=v=>(v/1000-view[1])/view[3]*H,kx=W/view[2]/1000,ky=H/view[3]/1000,M=l[m];
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);l.forEach(([x,y,w,h,k])=>{const a=w/2*kx,b=h/2*ky,cx=X(x),cy=Y(y),z=Math.min(w/M[2],h/M[3]),p={p:[0,-1,1,-.5,1,.5,0,1,-1,.5,-1,-.5],x:[-1,0,-.5,-1,.5,-1,1,0,.5,1,-.5,1],o:[-1,-.45,-.5,-1,.5,-1,1,-.45,1,.45,.5,1,-.5,1,-1,.45]}[k];
    g.save();g.beginPath();if(k==="e")g.ellipse(cx,cy,a,b,0,0,7);else if(p)for(let i=0;i<p.length;i+=2)g[i?"lineTo":"moveTo"](cx+p[i]*a,cy+p[i+1]*b);else g.roundRect(cx-a,cy-b,a*2,b*2,k==="l"?b:b*.2);g.clip();const mw=M[2]*kx,mh=M[3]*ky;g.imageSmoothingQuality="high";g.drawImage(lall,X(M[0])-mw/2,Y(M[1])-mh/2,mw,mh,cx-mw*z/2,cy-mh*z/2,mw*z,mh*z);g.restore()})}
function layer(sp,view,W,H){lay=lay||document.createElement("canvas");ltmp=ltmp||document.createElement("canvas");if(lay.width!==W||lay.height!==H){lay.width=W;lay.height=H}if(ltmp.width!==W||ltmp.height!==H){ltmp.width=W;ltmp.height=H}
  const g=lay.getContext("2d"),t=ltmp.getContext("2d");g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);
  const LH=LW*sp.h/sp.w,sx=W/(view[2]*LW),sy=H/(view[3]*LH),tx=-view[0]*LW*sx,ty=-view[1]*LH*sy,x=it();
  const home=specs[S.pid+"-"+sp.side]||sp,by={};(sp.at&&x.pcs||sp.sa?allObjs():live[sp.side]||[]).forEach(o=>{if(sp.sa&&!onSide(areaById(o.area),sp))return;(by[o.area]=by[o.area]||[]).push(o)});
  /* a design over a whole sleeve goes round the arm: it is there from behind too */
  if(sp.side==="back"&&!sp.at&&!sp.sa)allObjs().forEach(o=>{if((areaById(o.area)||{}).v!=="back"&&sleeveFull(o)&&freeCut(areaById(o.area),sp))(by[o.area]=by[o.area]||[]).push(o)});
  const extra=[];areaList().forEach(a=>{if(!by[a.id])return;const os=by[a.id].filter(o=>!o.acc),ac=by[a.id].filter(o=>o.acc);let Q=frame(a,specs[S.pid+"-"+a.v]||home);const hm=specs[S.pid+"-"+a.v]||home,fc_=sp.at?null:freeCut(a,sp),big=fc_&&os.length?roomy(a,os,Q,hm):null;if(big&&!isSleeve(a.id)&&!fc_.keep&&(sp.ge.b||sp.worn)){panelOf(a,sp);fc_.run=sp["pan"+a.id+"r"]}if(big)Q=Object.assign({},Q,big);(sp.at?usedAt(a,sp,home):[frame(a,sp)]).forEach(F=>{if(isSleeve(a.id)&&sp!==hm&&!sp.at&&os.some(sleeveFull))F=sleeveFit(a,F,Q,hm,sp);if(big)F=Object.assign({},F,big);if(big&&sp.worn&&/^t?x[fb]$/.test(a.id))F=panelFit(a,F,Q,hm,sp);const rad=F.ang*Math.PI/180;
    t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,W,H);const base=()=>{t.setTransform(sx,0,0,sy,tx,ty);if(F.m)t.transform(...F.m);t.translate(F.x,F.y);t.rotate(rad)};
    if(ac.length)extra.push([ac,base,F,Q,a]);if(!os.length)return;
    if(isEmb(S.meth[a.id]||defMeth(a.id,os))&&!moving()){const E=embArt(a,os,Q,sx*F.u);if(E){t.save();base();t.scale(F.u,F.u);t.imageSmoothingQuality="high";t.drawImage(E.cv,-F.w/2,-F.h/2,F.w,F.h);t.restore();methodFx(t,a,os,F,base,sx*F.u,Q,1);part(ltmp,a,F,sp,view,W,H);trim(ltmp,big&&fc_,view,W,H);g.drawImage(ltmp,0,0);return}}
    t.save();base();t.scale(F.u,F.u);t.beginPath();t.rect(-F.w/2,-F.h/2,F.w,F.h);t.clip();
    base();t.scale(F.u/Q.u,F.u/Q.u);t.rotate(-Q.ang*Math.PI/180);t.translate(-Q.x,-Q.y);
    os.forEach(o=>{const c=o.clipPath;o.clipPath=null;o.render(t);o.clipPath=c});t.restore();
    methodFx(t,a,os,F,base,sx*F.u,Q);part(ltmp,a,F,sp,view,W,H);trim(ltmp,big&&fc_,view,W,H);if(a.id==="ff"&&!sp.at&&C.CELLS[x.id])onAll(ltmp,C.CELLS[x.id],view,W,H);g.drawImage(ltmp,0,0)})});
  /* accessories are sewn on last, above every print */
  extra.forEach(([ac,base,F,Q,a])=>{t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,W,H);const rows=ac.filter(o=>o.acc&&o.getScaledWidth()/Q.u>F.w*.7||/^o[lr]$/.test(a.id)),draw=(o,d)=>{t.save();base();if(d){t.setTransform(sx,0,0,sy,tx+d*sx,ty);if(F.m)t.transform(...F.m);t.translate(F.x,F.y);t.rotate(F.ang*Math.PI/180)}t.scale(F.u/Q.u,F.u/Q.u);t.rotate(-Q.ang*Math.PI/180);t.translate(-Q.x,-Q.y);t.imageSmoothingQuality="high";o.render(t);t.restore()};
    if(rows.length){rows.forEach(o=>draw(o,0));part(ltmp,a,F,sp,view,W,H)}ac.forEach(o=>{if(!rows.includes(o))draw(o,offGap(o,a,F,Q,sp))});
    const p=sx*F.u;g.save();g.shadowColor="rgba(0,0,0,.42)";g.shadowBlur=.22*p;g.shadowOffsetX=.05*p;g.shadowOffsetY=.12*p;g.drawImage(ltmp,0,0);g.restore()});
  return lay}

/* ---------- each print method shows its own surface ---------- */
const fxCache={};
function rnd(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function fxTile(k){if(fxCache[k])return fxCache[k];const c=document.createElement("canvas"),N=k==="noise"?64:16;c.width=c.height=N;const g=c.getContext("2d");
  if(k==="stitch"){g.fillStyle="rgba(0,0,0,.34)";g.fillRect(0,0,N,N);g.strokeStyle="rgba(255,255,255,.6)";g.lineWidth=4;g.beginPath();for(let i=-N;i<=N*2;i+=8){g.moveTo(i,0);g.lineTo(i+N,N)}g.stroke()}
  else if(/^st-/.test(k)){const dark="rgba(0,0,0,",li="rgba(255,255,255,",M=32;c.width=c.height=M;g.lineCap="round";
    if(k==="st-satin"){for(let i=-M;i<M*2;i+=4){g.strokeStyle=dark+".3)";g.lineWidth=1.3;g.beginPath();g.moveTo(i,M);g.lineTo(i+M,0);g.stroke();g.strokeStyle=li+".34)";g.lineWidth=1.2;g.beginPath();g.moveTo(i+2,M);g.lineTo(i+2+M,0);g.stroke()}}
    else if(k==="st-fill")for(let y=0,n=0;y<M;y+=4,n++)for(let x=-16+(n%4)*4;x<M+16;x+=16){g.strokeStyle=dark+".3)";g.lineWidth=1.2;g.beginPath();g.moveTo(x,y+3.4);g.lineTo(x+13,y+3.4);g.stroke();g.strokeStyle=li+".3)";g.beginPath();g.moveTo(x,y+1.4);g.lineTo(x+13,y+1.4);g.stroke();g.fillStyle=dark+".34)";g.fillRect(x+14,y,1.6,4)}
    else if(k==="st-chain")for(let y=0;y<M;y+=8)for(let x=0;x<=M;x+=16)[[x,y+4]].forEach(([X,Y])=>{g.strokeStyle=dark+".5)";g.lineWidth=2;g.beginPath();g.ellipse(X+8,Y,7.5,3.1,0,0,7);g.stroke();g.strokeStyle=li+".42)";g.lineWidth=1;g.beginPath();g.ellipse(X+8,Y-.8,7,2.5,0,3.3,6.1);g.stroke()});
    else for(let y=0;y<M;y+=8)for(let x=0;x<M;x+=8){g.fillStyle=dark+".42)";g.fillRect(x,y,8,1);g.fillRect(x,y,1,8);g.lineWidth=1.8;g.strokeStyle=dark+".3)";g.beginPath();g.moveTo(x+1.5,y+1.5);g.lineTo(x+7,y+7);g.stroke();g.strokeStyle=li+".45)";g.beginPath();g.moveTo(x+7,y+1.5);g.lineTo(x+1.5,y+7);g.stroke()}}
  else if(k==="weave"){g.fillStyle="rgba(255,255,255,.18)";for(let y=0;y<N;y+=4)g.fillRect(0,y,N,2)}
  else if(k==="rib"){g.fillStyle="rgba(0,0,0,.25)";for(let x=0;x<N;x+=4)g.fillRect(x,0,1.5,N)}
  else{const d=g.createImageData(N,N),r=rnd(3);for(let i=0;i<N*N;i++){const v=r()*255;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=60}g.putImageData(d,0,0)}
  return fxCache[k]=c}
const RAISED={"embroidery":[.4,.1,.05],"puff-embroidery":[.5,.25,.15],"puff-print":[.4,.2,.1],"rubber-patch":[.35,.15,.1],"chenille-patch":[.35,.2,.1],"woven-patch":[.25,.1,.05]};
/* embroidery: S.emb[area]={st: kind of stitch, col: one thread colour for a picture, "" = the colours of the picture} */
const STITCH=[["satin","Satin stitch","Threads follow the shape. Smooth and shiny, best for flowers and letters."],["fill","Full fill","Flat rows of thread. Best for large shapes."],["outline","Outline","Only the edge is stitched. Light and elegant."],["chain","Chain stitch","Loops of thread. A vintage look for denim and jackets."],["cross","Cross stitch","Small crosses. A traditional, hand-made look."],["knot","French knots","Tiny raised knots of thread. Soft and hand-made."],["sequin","Sequin stitch","The design is filled with shiny sequins."],["bead","Bead stitch","The design is filled with small round beads."]];
const THREAD=[["#C9A24A","Gold thread"],["#C4C8CD","Silver thread"],["#D39A86","Rose gold thread"],["#FFFFFF","White"],["#F1E6D2","Cream"],["#D8BE94","Sand"],["#8A5A34","Brown"],["#1C1B1A","Black"],["#7D8287","Grey"],["#C92A0F","Red"],["#7A2433","Burgundy"],["#F07F3C","Orange"],["#F2C230","Yellow"],["#F3B7C0","Pink"],["#E0457B","Fuchsia"],["#26345E","Navy"],["#2F57B8","Royal blue"],["#8EC3E6","Sky blue"],["#1E8C8C","Teal"],["#2F5240","Bottle green"],["#4E9A51","Green"],["#A9B98C","Sage"],["#4A2F1E","Dark brown"],["#B9713D","Copper"],["#E8A06A","Peach"],["#F6D9A8","Vanilla"],["#6B3FA0","Violet"],["#B79BD6","Lavender"],["#8FD0B4","Mint"],["#C9CF3F","Lime"],["#3E4246","Charcoal"],["#A9ADB2","Light grey"],["#0F5C6E","Petrol"],["#5FA8A0","Aqua"]];
const METAL=THREAD.slice(0,3).map(t=>t[0]);
Stitch.setThreads(THREAD.map(t=>t[0]),METAL);
const MOOD=[["","Original colours"],["gold","Gold"],["silver","Silver"],["rose","Rose gold"],["tone","Tone on tone"],["jewel","Jewel"],["earth","Earth"],["soft","Soft"],["sadu","Sadu"],["night","Night"]];
/* the finished stitches of one place, kept until something in it changes. palOf[place] = the threads used */
const embKeep=new Map(),palOf={},oid=new WeakMap();let oidN=0;const idOf=o=>{if(!oid.has(o))oid.set(o,++oidN);return oid.get(o)};
const moving=()=>!!(fc&&fc._currentTransform&&fc._currentTransform.actionPerformed);
function embArt(a,os,Q,pc){const e=embOf(a.id),big=Math.max(Q.w,Q.h);let R=6;while(R<pc*.98)R*=1.25;R=Math.min(R,1500/big);const f=v=>Math.round(v*1000)/1000;
  const key=JSON.stringify([os.map(o=>[idOf(o),o.text||"",o.type==="i-text"||o.type==="text"?[o.fill,o.stroke,o.strokeWidth,o.styles,o.fontFamily,o.fontWeight,o.charSpacing]:0,f((o.left-Q.x)/Q.u),f((o.top-Q.y)/Q.u),f(o.scaleX/Q.u),f(o.scaleY/Q.u),f(o.angle-Q.ang),o.flipX]),e,R.toFixed(2),f(Q.w),f(Q.h),e.mood==="tone"?S.col:""]);
  let E=embKeep.get(key);if(E){embKeep.delete(key);embKeep.set(key,E);if(E.pal)setPal(a.id,E.pal);return E.cv?E:null}
  const c=document.createElement("canvas");c.width=Math.max(2,Math.ceil(Q.w*R));c.height=Math.max(2,Math.ceil(Q.h*R));const g=c.getContext("2d",{willReadFrequently:true});g.translate(c.width/2,c.height/2);g.scale(R/Q.u,R/Q.u);g.rotate(-Q.ang*Math.PI/180);g.translate(-Q.x,-Q.y);
  os.forEach(o=>{const k=o.clipPath;o.clipPath=null;o.render(g);o.clipPath=k});if(e.st==="outline"){g.setTransform(1,0,0,1,0,0);edge(g,Math.max(2,.17*R))}
  let out=null;try{out=Stitch.run(c,0,0,c.width,c.height,{st:e.st==="outline"?"satin":e.st,n:e.n||9,map:e.map,mood:e.mood,one:e.col,cloth:S.col,cm:R,metal:METAL})}catch(q){}
  E=out?{cv:out.cv,pal:out.pal}:{};embKeep.set(key,E);if(embKeep.size>14)embKeep.delete(embKeep.keys().next().value);if(E.pal)setPal(a.id,E.pal);return E.cv?E:null}
let palT=0;function setPal(id,p){const k=JSON.stringify(p.map(q=>q.slice(0,2)));if(palOf[id]&&palOf[id].k===k)return;palOf[id]={k,p};clearTimeout(palT);palT=setTimeout(()=>{const b=$("#sv-right .emb");if(b&&b.dataset.at===id)b.outerHTML=embBox(id)},80)}
const embOf=id=>Object.assign({st:"satin",col:""},(S.emb||{})[id]);
const isEmb=m=>m==="embroidery"||m==="puff-embroidery";
/* keep only a line along the edge of what is drawn */
let ecv=null,ecw=null;
/* thread stands up from the cloth: light on the upper left rim, shade on the lower right */
function relief(t,d){const c=t.canvas;ecv=ecv||document.createElement("canvas");ecw=ecw||document.createElement("canvas");[ecv,ecw].forEach(q=>{q.width=c.width;q.height=c.height});ecv.getContext("2d").drawImage(c,0,0);const w=ecw.getContext("2d");
  t.save();t.setTransform(1,0,0,1,0,0);[[1,"#FFF9E8",.55],[-1,"#000",.42]].forEach(([k,col,al])=>{w.globalCompositeOperation="copy";w.drawImage(ecv,0,0);w.globalCompositeOperation="destination-out";w.drawImage(ecv,k*d,k*d);w.globalCompositeOperation="source-in";w.fillStyle=col;w.fillRect(0,0,c.width,c.height);t.globalCompositeOperation="source-atop";t.globalAlpha=al;t.drawImage(ecw,0,0)});t.restore()}
function edge(t,r){const c=t.canvas;ecv=ecv||document.createElement("canvas");ecw=ecw||document.createElement("canvas");[ecv,ecw].forEach(q=>{q.width=c.width;q.height=c.height});const g=ecv.getContext("2d"),w=ecw.getContext("2d");g.drawImage(c,0,0);w.drawImage(c,0,0);w.globalCompositeOperation="destination-in";for(let i=0;i<12;i++){const q=i*Math.PI/6;w.drawImage(ecv,Math.cos(q)*r,Math.sin(q)*r)}
  t.save();t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation="destination-out";t.globalAlpha=1;t.drawImage(ecw,0,0);t.restore()}
/* ready borders, drawn to fill the chosen frame */
const BORDERS=[["vine","Leaf vine"],["diamond","Diamonds"],["arch","Arches"],["star","Eight point stars"],["wave","Waves"],["flower","Flowers"],["lattice","Lattice"],["lines","Fine lines"]];
function borderSvg(k,wc,hc){const R=40,long=Math.max(wc,hc)*R,sh=Math.min(wc,hc)*R,n=Math.max(1,Math.round(long/sh)),L=n*sh,s=sh,c="#1C1B1A";let q="";const P=(d,f,w)=>q+=`<path d="${d}" fill="${f?c:"none"}" stroke="${f?"none":c}" stroke-width="${w||s*.068}" stroke-linecap="round" stroke-linejoin="round"/>`,ci=(x,y,r,f)=>q+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${f?c:"none"}" stroke="${f?"none":c}" stroke-width="${s*.06}"/>`;
  const leaf=(x,y,l,a)=>{const C=Math.cos(a),S_=Math.sin(a),pt=(u,v)=>(x+u*C-v*S_).toFixed(1)+" "+(y+u*S_+v*C).toFixed(1);P(`M${pt(0,0)}Q${pt(l*.45,-l*.36)} ${pt(l,0)}Q${pt(l*.45,l*.36)} ${pt(0,0)}Z`,1)};
  if(k!=="lines")[.05,.95].forEach(y=>P(`M0 ${s*y}H${L}`,0,s*.06));
  for(let i=0;i<n;i++){const x=i*s,m=x+s/2,h=s/2;
    if(k==="vine"){P(`M${x} ${h}Q${x+s*.25} ${s*.14} ${m} ${h}T${x+s} ${h}`);leaf(x+s*.25,s*.34,s*.46,1.57);leaf(x+s*.75,s*.66,s*.46,-1.57);leaf(x+s*.38,s*.42,s*.3,-.75);leaf(x+s*.88,s*.58,s*.3,.75);ci(x+s*.1,s*.24,s*.05,1);ci(x+s*.6,s*.76,s*.05,1)}
    if(k==="diamond"){P(`M${m} ${s*.14}L${x+s*.94} ${h}L${m} ${s*.86}L${x+s*.06} ${h}Z`);P(`M${m} ${s*.3}L${x+s*.74} ${h}L${m} ${s*.7}L${x+s*.26} ${h}Z`,1);ci(x,s*.2,s*.05,1);ci(x,s*.8,s*.05,1)}
    if(k==="arch"){P(`M${x+s*.06} ${s*.9}V${s*.5}Q${x+s*.06} ${s*.3} ${m} ${s*.12}Q${x+s*.94} ${s*.3} ${x+s*.94} ${s*.5}V${s*.9}`);P(`M${x+s*.24} ${s*.9}V${s*.56}Q${x+s*.24} ${s*.42} ${m} ${s*.3}Q${x+s*.76} ${s*.42} ${x+s*.76} ${s*.56}V${s*.9}`);leaf(m,s*.86,s*.4,-Math.PI/2)}
    if(k==="star"){const o=r=>`M${m-r} ${h-r}H${m+r}V${h+r}H${m-r}Z`,d=r=>`M${m} ${h-r*1.42}L${m+r*1.42} ${h}L${m} ${h+r*1.42}L${m-r*1.42} ${h}Z`;P(o(s*.24));P(d(s*.24));ci(m,h,s*.11,1);ci(x,h,s*.05,1)}
    if(k==="wave")[.28,.5,.72].forEach((y,j)=>P(`M${x} ${s*y}Q${x+s*.25} ${s*(y-.2)} ${m} ${s*y}T${x+s} ${s*y}`,0,s*(j===1?.075:.04)));
    if(k==="flower"){for(let j=0;j<6;j++)leaf(m,h,s*.3,j*Math.PI/3+.52);ci(x,h,s*.07,1);leaf(x+s*.02,h,s*.18,-1.2);leaf(x+s*.02,h,s*.18,1.2)}
    if(k==="lattice"){P(`M${x} ${s*.12}L${x+s} ${s*.88}M${x} ${s*.88}L${x+s} ${s*.12}M${m} ${s*.12}L${x+s} ${h}L${m} ${s*.88}L${x} ${h}Z`,0,s*.035);ci(m,h,s*.06,1)}
    if(k==="lines"){[.12,.24,.76,.88].forEach(y=>P(`M${x} ${s*y}H${x+s}`,0,s*.04));ci(x+s*.25,h,s*.05,1);P(`M${x+s*.5} ${h}H${x+s*.95}`,0,s*.05)}}
  const up=hc>wc,W=up?s:L,H=up?L:s;return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${up?`<g transform="translate(${s} 0) rotate(90)">${q}</g>`:q}</svg>`)}
const PAIR={ol:"or",or:"ol",lk:"rk",rk:"lk",ls:"rs",rs:"ls",lo:"ro",ro:"lo"};
const pairOf=id=>{const m=id.match(/^([tb]?)(ol|or|lk|rk|ls|rs|lo|ro)$/);const p=m&&m[1]+PAIR[m[2]];return p&&areaById(p)?p:""};
async function addBorder(k){const id=S.area,both=[id,pairOf(id)].filter(Boolean);for(const q of both.reverse()){const a=areaById(q);if(sideOf(curView)!==a.v)await openView(a.v);S.area=q;S.meth[q]=isEmb(S.meth[q])?S.meth[q]:"embroidery";S.emb=S.emb||{};if(!embOf(q).col)S.emb[q]=Object.assign(embOf(q),{col:THREAD[0][0]});
    const F=frame(a,sp0);/* a new border takes the place of the old one */const l=live[a.v]||[];l.filter(o=>o.kind==="border"&&o.area===q).forEach(o=>{l.splice(l.indexOf(o),1);fc.remove(o)});
    const o=await new Promise(r=>fabric.Image.fromURL(borderSvg(k,F.w,q==="nk"?Math.min(F.h,F.w/3.4):F.h),r));await place(o,"border",1,{emb:1})}}
let letOn=-1;
/* one letter, or the whole text; joined Arabic letters keep one colour per word */
const partsIn=t=>/[\u0600-\u06FF]/.test(t)?[...t.matchAll(/\S+/g)].map(m=>[m.index,m[0].length,m[0]]):[...t].reduce((a,c,i,l)=>{const at=l.slice(0,i).join("").length;if(c.trim())a.push([at,c.length,c]);return a},[]);
function letCol(o,i,c){const p=partsIn(o.text)[i];if(p)o.setSelectionStyles({fill:c},p[0],p[0]+p[1])}
function textCol(o,c){o.au=0;if(letOn>=0)letCol(o,letOn,c);else{o.set("fill",c);o.removeStyle&&o.removeStyle("fill")}o.dirty=true;commit();side();redraw()}
const letFill=(o,p)=>{const q=(o.getSelectionStyles(p[0],p[0]+1)||[])[0];return q&&q.fill||o.fill};
function threads(attr,cur,none){return `<div class="sv-sw thr">${none?`<button type="button" data-${attr}="" class="org${cur?"":" on"}" aria-label="${esc(T("Original colours"))}" title="${esc(T("Original colours"))}"></button>`:""}${THREAD.map(([c,n],i)=>`<button type="button" data-${attr}="${c}" style="--c:${c}" class="${i<3?"mt":""}${String(cur).toUpperCase()===c?" on":""}" aria-label="${esc(T(n))}" title="${esc(T(n))}"></button>`).join("")}</div>`}
function textColours(o,emb){const P_=partsIn(o.text),ar=/[\u0600-\u06FF]/.test(o.text);if(letOn>=P_.length)letOn=-1;const cur=letOn<0?o.fill:letFill(o,P_[letOn]);
  return `<h3>${esc(T(emb?"Thread colour":"Text colour"))}</h3>${P_.length>1?`<div class="let" dir="${ar?"rtl":"ltr"}"><button type="button" data-let="-1" class="${letOn<0?"on":""}">${esc(T(ar?"All words":"All letters"))}</button>${P_.slice(0,40).map((p,i)=>`<button type="button" data-let="${i}" class="${letOn===i?"on":""}" data-noi18n><b style="--c:${letFill(o,p)}">${esc(p[2])}</b></button>`).join("")}</div>`:""}${emb?threads("ocol",cur):swatches("ocol",cur)}${P_.length>1?`<button type="button" class="sv-link" data-mix="1">${esc(T(ar?"A different colour for each word":"A different colour for each letter"))}</button>`:""}`}
function mixLetters(o,emb){o.au=0;const base=(emb?["#C92A0F","#F2C230","#2F57B8","#4E9A51","#F07F3C","#E0457B","#1E8C8C"]:["#C92A0F","#D7A532","#2F57B8","#2F5240","#FF4D2E","#7A2433"]);partsIn(o.text).forEach((p,i)=>letCol(o,i,base[i%base.length]));letOn=-1;o.dirty=true;commit();side();redraw()}
let thOn="";
function embBox(aid){const m=S.meth[aid]||defMeth(aid),x=it();if(!rules(x).meth.includes("embroidery"))return "";if(!isEmb(m))return `<div class="emb0"><button type="button" class="sv-btn ghost wide" data-emb-on="${aid}">${esc(T("Turn it into embroidery"))}</button></div>`;
  const e=embOf(aid),o=sel(),art=artIn(aid).filter(q=>!q.acc),strip=/^[tb]?(ol|or|lk|rk|hm|bh|ls|rs|lo|ro|nk)$/.test(aid),a=areaById(aid),F=strip&&a.v===sp0.side?frame(a,sp0):null,txt=o&&/text/.test(o.type),pal=art.length&&palOf[aid]?palOf[aid].p:[];if(!pal.some(q=>q[0]===thOn))thOn="";const cur=thOn?(pal.find(q=>q[0]===thOn)||[])[1]:e.col;
  return `<div class="emb" data-at="${aid}">${PRN(rules(x).meth)?`<button type="button" class="sv-btn ghost wide" data-emb-off="${aid}">${esc(T("Make it a print instead"))}</button>`:""}<h3>${esc(T("Kind of stitch"))}</h3><div class="st">${STITCH.map(([k,l])=>`<button type="button" data-stitch="${k}" data-aid="${aid}" class="${e.st===k?"on":""}" aria-pressed="${e.st===k}"><i style="background-image:url(${stitchPic(k)})"></i>${esc(T(l))}</button>`).join("")}</div><p class="sm">${esc(T(STITCH.find(q=>q[0]===e.st)[2]))}</p>
   <h3>${esc(T("Colour mood"))}</h3><div class="md">${MOOD.map(([k,l])=>`<button type="button" data-mood="${k}" class="${(e.mood||"")===k&&!e.col?"on":""}" aria-pressed="${(e.mood||"")===k}"><i>${(k==="tone"?Stitch.tones(S.col):k?Stitch.MOODS[k]:["#C92A0F","#F2C230","#4E9A51","#2F57B8"]).map(c=>`<u style="background:${c}"></u>`).join("")}</i>${esc(T(l))}</button>`).join("")}</div>
   ${pal.length&&!txt?`<h3>${esc(T("Threads in this design"))}</h3><p class="sm">${esc(T("Press a thread, then choose its new colour."))}</p><div class="th">${pal.map(q=>`<button type="button" data-thm="${q[0]}" class="${thOn===q[0]?"on":""}" style="--c:${q[1]}" aria-label="${esc(T((THREAD.find(t=>t[0]===q[1])||[0,"Thread"])[1]))}"><i></i></button>`).join("")}<button type="button" data-thm="" class="al${thOn?"":" on"}">${esc(T("All in one colour"))}</button></div>${threads("thr",cur,true)}`:""}
   ${pal.length>3?`<h3>${esc(T("Number of threads"))}</h3><div class="seg">${[3,6,9,14].map(n=>`<button type="button" data-thn="${n}" data-noi18n class="${(e.n||9)===n?"on":""}">${n}</button>`).join("")}</div>`:""}
   ${art.length?`<button type="button" class="sv-btn ghost wide" data-act="near">${esc(T("See the stitches close"))}</button>`:""}
   ${F?`<h3>${esc(T("Ready borders"))}</h3><div class="bd">${BORDERS.map(([k,l])=>`<button type="button" data-border="${k}" title="${esc(T(l))}" aria-label="${esc(T(l))}"><img alt="" src="${esc(borderSvg(k,9,3))}"></button>`).join("")}</div>${pairOf(aid)?`<p class="sm">${esc(T("The border goes on both sides."))}</p>`:""}`:""}</div>`}
const stPics={};function stitchPic(k){if(stPics[k])return stPics[k];const c=document.createElement("canvas");c.width=192;c.height=120;const d=document.createElement("canvas");d.width=192;d.height=120;const t=d.getContext("2d");petalPic(t);if(k==="outline")edge(t,8);const g=c.getContext("2d");g.fillStyle="#26345E";g.fillRect(0,0,192,120);const E=Stitch.run(d,0,0,192,120,{st:k==="outline"?"satin":k,n:6,cm:k==="satin"||k==="fill"||k==="outline"?46:38,metal:METAL});if(E){g.shadowColor="rgba(0,0,0,.4)";g.shadowBlur=5;g.shadowOffsetY=2;g.drawImage(E.cv,0,0)}return stPics[k]=c.toDataURL("image/webp",.9)}
function petalPic(t){t.translate(96,60);[["#F3B7C0",50],["#E0457B",30],["#F2C230",12]].forEach(([c,r],j)=>{t.fillStyle=c;if(j===2){t.beginPath();t.arc(0,0,r,0,7);t.fill();return}for(let i=0;i<6;i++){t.save();t.rotate(i*1.0472+j*.52);t.beginPath();t.ellipse(r*.62,0,r*.5,r*.33,0,0,7);t.fill();t.restore()}});t.fillStyle="#4E9A51";[[-78,20,.5],[78,-20,.5]].forEach(([x,y,a])=>{t.beginPath();t.ellipse(x,y,17,8,a,0,7);t.fill()});t.setTransform(1,0,0,1,0,0)}
function methodFx(t,a,os,F,base,pc,Q,done){const m=S.meth[a.id]||defMeth(a.id,os);
  /* the printed items' box inside the area, in cm */
  let b=null;os.forEach(o=>{const c=o.getCenterPoint(),w=o.getScaledWidth()/Q.u,h=o.getScaledHeight()/Q.u,q=(o.angle-Q.ang)*Math.PI/180,W=Math.abs(w*Math.cos(q))+Math.abs(h*Math.sin(q)),H=Math.abs(w*Math.sin(q))+Math.abs(h*Math.cos(q));
    const r=-Q.ang*Math.PI/180,dx=(c.x-Q.x)/Q.u,dy=(c.y-Q.y)/Q.u,x=dx*Math.cos(r)-dy*Math.sin(r),y=dx*Math.sin(r)+dy*Math.cos(r),v=[x-W/2,y-H/2,x+W/2,y+H/2];b=b?[Math.min(b[0],v[0]),Math.min(b[1],v[1]),Math.max(b[2],v[2]),Math.max(b[3],v[3])]:v});
  b=[Math.max(b[0],-F.w/2),Math.max(b[1],-F.h/2),Math.min(b[2],F.w/2),Math.min(b[3],F.h/2)];if(b[2]<=b[0]||b[3]<=b[1])return;
  t.save();base();t.scale(F.u,F.u);const X=-F.w/2,Y=-F.h/2;
  const atop=(fill,al)=>{t.globalCompositeOperation="source-atop";t.globalAlpha=al==null?1:al;t.fillStyle=fill;t.fillRect(X,Y,F.w,F.h);t.globalAlpha=1};
  const pat=(k,cm)=>{const T_=fxTile(k),p=t.createPattern(T_,"repeat"),s=Math.max((cm||.35)/T_.width,1.1/(pc*2));if(p.setTransform)p.setTransform(new DOMMatrix().scale(s,s));return p};
  const lin=st=>{const g=t.createLinearGradient(b[0],b[1],b[2],b[3]);st.forEach(([o,c])=>g.addColorStop(o,c));return g};
  const rr=(x,y,w,h,r)=>{t.beginPath();t.moveTo(x+r,y);t.arcTo(x+w,y,x+w,y+h,r);t.arcTo(x+w,y+h,x,y+h,r);t.arcTo(x,y+h,x,y,r);t.arcTo(x,y,x+w,y,r);t.closePath()};
  const badge=(fill,line,dash,rad)=>{const p=Math.max(.35,(b[3]-b[1])*.1),x=Math.max(b[0]-p,X),y=Math.max(b[1]-p,Y),w=Math.min(b[2]+p,-X)-x,h=Math.min(b[3]+p,-Y)-y,r=rad*Math.min(w,h);t.globalCompositeOperation="destination-over";t.fillStyle=fill;rr(x,y,w,h,r);t.fill();
    t.globalCompositeOperation="source-over";t.strokeStyle=line;t.lineWidth=p*.22;t.setLineDash(dash?[p*.5,p*.35]:[]);const i=p*.3;rr(x+i,y+i,w-2*i,h-2*i,Math.max(.01,r-i));t.stroke();t.setLineDash([])};
  switch(m){
    case"embroidery":case"puff-embroidery":{const e=embOf(a.id),cl=e.col;
      if(done){relief(t,Math.max(1,(m==="puff-embroidery"?.09:.045)*pc));if(m==="puff-embroidery")atop(lin([[0,"rgba(255,255,255,.22)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(0,0,0,.22)"]]));break}
      if(e.st==="outline")edge(t,Math.max(1.6,.16*pc));
      if(cl)atop(cl,os.every(o=>o.type==="image"&&!o.emb)?.9:1);
      atop(pat("st-"+({fill:"fill",chain:"chain",cross:"cross"}[e.st]||"satin"),{satin:.62,fill:.8,chain:.9,cross:1.1}[e.st]||.5));
      if(METAL.includes((cl||"").toUpperCase())||!cl&&os.some(o=>METAL.includes(String(o.fill).toUpperCase())))for(let y=Y,k=0;y<-Y;y+=1.1,k++){const g=t.createLinearGradient(X,y,X+1.2,y+1.1);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,"rgba(255,250,225,"+(k%3?.3:.62)+")");g.addColorStop(1,"rgba(60,40,0,.18)");t.globalCompositeOperation="source-atop";t.fillStyle=g;t.fillRect(X,y,F.w,1.1)}
      atop("rgba(255,246,220,.04)");relief(t,Math.max(1,.05*pc));
      if(m==="puff-embroidery")atop(lin([[0,"rgba(255,255,255,.35)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(0,0,0,.3)"]]));break}
    case"puff-print":atop(lin([[0,"rgba(255,255,255,.4)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(0,0,0,.25)"]]));atop(pat("noise",1.4),.5);break;
    case"foil":atop(lin([[0,"#8A6A1F"],[.3,"#F6E3A1"],[.5,"#B8902F"],[.72,"#FFF3C4"],[1,"#8A6A1F"]]));break;
    case"discharge":atop("rgba(255,255,255,.22)");atop(pat("noise",1.4),.7);break;
    case"dtg":atop(pat("noise",1.4),.35);break;
    case"spot-uv":atop(lin([[0,"rgba(255,255,255,0)"],[.45,"rgba(255,255,255,.4)"],[.55,"rgba(255,255,255,0)"],[1,"rgba(255,255,255,0)"]]));break;
    case"woven-patch":{const f=S.pbg&&S.pbg[a.id];atop(pat("weave",.12));badge(f||"#F4F0E6",f?isDark(f)?"rgba(255,255,255,.55)":"rgba(0,0,0,.4)":"#5B5650",true,.12)}break;
    case"rubber-patch":atop(lin([[0,"rgba(255,255,255,.25)"],[1,"rgba(0,0,0,.2)"]]));badge(S.pbg&&S.pbg[a.id]||"#2A2B2E",S.pbg&&S.pbg[a.id]?"rgba(0,0,0,.3)":"#121314",false,.2);break;
    case"chenille-patch":atop(pat("noise",1),.9);atop(pat("stitch",.35),.45);{const f=S.pbg&&S.pbg[a.id];badge(f||"#F2EBDD",f?isDark(f)?"rgba(255,255,255,.6)":"rgba(0,0,0,.35)":"#B8902F",true,.2)}break;
    case"leather-patch":atop("rgba(60,34,16,.85)");badge(S.pbg&&S.pbg[a.id]||"#A0703F",S.pbg&&S.pbg[a.id]?"rgba(0,0,0,.4)":"#6E4A27",true,.12);break;
    case"laser":atop("rgba(58,58,58,.88)");break;
    case"debossing":atop("rgba(0,0,0,.45)");break;
    case"embossing":atop(lin([[0,"rgba(255,255,255,.55)"],[1,"rgba(0,0,0,.25)"]]));break;
    case"knit-in":case"jacquard":atop(pat("rib",.3));break}
  t.restore();
  const r=RAISED[m];if(r){t.save();t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation="destination-over";t.shadowColor="rgba(0,0,0,"+r[0]+")";t.shadowBlur=r[1]*pc;t.shadowOffsetX=t.shadowOffsetY=r[2]*pc;t.drawImage(ltmp,0,0);t.restore()}}

/* ---------- fabric surface: threads you see when you zoom in ---------- */
/* fabric textures: one tile per fabric, values around 0 (dark lines < 0 < light threads) */
const texCache={};
function texKind(id){const m={"carded-cotton":"noise2","combed-cotton":"noise1","egyptian-cotton":"sheen1","cvc-heather":"heather","pique":"pique","polyester":"mesh","french-terry":"rib","fleece":"fleece","poplin":"poplin","oxford":"oxford","twill":"twill","crepe":"crepe","nida":"noise1","chiffon":"chiffon","linen":"linen","satin":"satin","jersey":"rib","denim":"denim","canvas":"canvas","mesh":"meshbig","jute":"jute","non-woven":"nonwoven","terry":"terry","waffle":"waffle","percale":"poplin","sateen":"satin","microfibre":"sheen1","combed":"rib","bamboo":"sheen1","poly":"mesh","pu":"leather","linen-cover":"linen","kraft":"kraft","tpe":"noise2","rubber":"noise2","canvas-print":"canvas","hard":"sheen1","acrylic":"satin","glass":"sheen1","tough":"noise2","silicone":"noise1"};return m[id]||""}
function texTile(kind){if(texCache[kind])return texCache[kind];const N=120,c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d"),d=g.createImageData(N,N),r=rnd(7);
  const v=new Float32Array(N*N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let t=0;const n=r()-.5;
    switch(kind){
      case"noise1":t=n*.35;break;case"noise2":t=n*.6;break;
      case"sheen1":t=n*.25;break;
      case"heather":t=(r()<.12?(r()<.5?-1:.8):n*.3);break;
      case"pique":{const cx=(x%6)-3,cy=((y+(Math.floor(x/6)%2)*3)%6)-3;t=(cx*cx+cy*cy<3?-.8:.2)+n*.25;break}
      case"mesh":{t=((x%4===0&&y%4===0)?-.9:.1)+n*.15;break}
      case"meshbig":{const cx=(x%6)-3,cy=(y%6)-3;t=(cx*cx+cy*cy<4?-1:.2);break}
      case"rib":t=(x%4<2?.45:-.55)+n*.2;break;
      case"fleece":t=n*.9;break;
      case"poplin":t=(y%3===0?-.5:.2)+n*.2;break;
      case"oxford":t=((Math.floor(x/3)+Math.floor(y/3))%2?.45:-.55)+n*.25;break;
      case"twill":t=((x+y)%6<3?.45:-.6)+n*.2;break;
      case"denim":t=((x+y)%5<2?.6:-.7)+n*.3;break;
      case"crepe":t=n*.8;break;
      case"chiffon":t=.25+n*.15;break;
      case"linen":t=(((x*7)%11<2)||((y*5)%13<2)?-.7:.15)+n*.4;break;
      case"satin":t=.1+n*.1;break;
      case"canvas":t=((x%4<2)!==(y%4<2)?.55:-.6)+n*.3;break;
      case"jute":t=((x%8<4)!==(y%8<4)?.6:-.85)+n*.5;break;
      case"nonwoven":t=(r()<.08?-1:n*.3);break;
      case"terry":{const cx=(x%5)-2,cy=(y%5)-2;t=(cx*cx+cy*cy<3?.6:-.6)+n*.5;break}
      case"waffle":t=(x%10<2||y%10<2?.55:-.55)+n*.2;break;
      case"leather":t=n*.5+(r()<.05?-.8:0);break;
      case"kraft":t=n*.5;break}
    v[y*N+x]=Math.max(-1,Math.min(1,t))}
    if(kind==="fleece"||kind==="crepe"||kind==="leather"||kind==="kraft"){const w=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s2=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)s2+=v[((y+j+N)%N)*N+(x+i+N)%N];w[y*N+x]=s2/9*2}v.set(w)}
  /* red = dark lines, green = light threads */
  for(let i=0;i<N*N;i++){d.data[i*4]=Math.max(0,-v[i])*255;d.data[i*4+1]=Math.max(0,v[i])*255;d.data[i*4+3]=255}
  g.putImageData(d,0,0);const o=document.createElement("canvas");o.width=o.height=128;o.getContext("2d").drawImage(c,0,0,128,128);return texCache[kind]=o}
function fabTile(id){const k=texKind(id);if(!k)return null;const big=/jute|canvas|terry|waffle|meshbig/.test(k);return {key:k,img:texTile(k),a:.13,sc:big?9:4.5}}
function curMat(){const x=it();return (matOf(x)||{}).id||""}

function matOf(x){const m=C.MAT[rules(x).mat]||[],f=l=>l.find(q=>q.id===S.mat);return f(matsFor(x,m))||f(m)}
function matsFor(x,mats){const kind=rules(x).mat;if(kind!=="tee"&&kind!=="bottom")return mats;const n=(x.n+" "+P[S.pid].sub).toLowerCase();const pick=ids=>ids.map(i=>mats.find(m=>m.id===i)).filter(Boolean);
  if(kind==="tee"&&/denim|jeans/i.test(x.n)&&!/t-shirt/i.test(x.n))return ["denim","twill"].map(i=>C.MAT.bottom.find(m=>m.id===i));
  if(kind==="bottom"){const b=x.n.toLowerCase();
    if(/legging|tights|yoga|cycling|compression|swim|tennis/.test(b))return pick(["polyester"]);
    if(/jean|denim/.test(b))return pick(["denim","twill"]);
    if(/jogger|sweat|fleece|track/.test(b))return pick(["fleece","polyester"]);
    if(/chino|cargo|trouser|work|scrub|chef|skirt|uniform/.test(b))return pick(["twill","polyester"]);
    if(/sport|running|training|basketball|football|tennis|gym/.test(n))return pick(["polyester","fleece"]);
    return mats}
  if(x.pq||/polo/i.test(x.n))return pick(["pique","polyester","combed-cotton"]);
  if(/hoodie|sweatshirt|pullover|fleece|tracksuit|jogger/.test(n))return pick(["fleece","french-terry","cvc-heather","polyester"]);
  if(/jacket|coat|blazer|vest|gilet|waistcoat|overall|coverall|suit|uniform|chef|scrub|tunic|smock|security|workwear/.test(n))return pick(["twill","polyester","poplin","combed-cotton"]);
  if(/shirt|blouse/.test(n)&&!/t-shirt|tee/.test(n))return pick(["poplin","oxford","twill","combed-cotton"]);
  if(/sport|jersey|training|running|tennis|yoga|compression|swim|burkini/.test(n))return pick(["polyester","cvc-heather","combed-cotton"]);
  if(/pajama|lounge|robe|nightgown|sleep/.test(n))return pick(["combed-cotton","modal","polyester","poplin"]).concat((C.MAT.dress||[]).filter(m=>m.id==="satin"));
  return pick(["carded-cotton","combed-cotton","egyptian-cotton","cvc-heather","polyester"])}
/* catalogue photo bundle that holds the photos of each material group (fabrics are in Clothing) */
const MATCAT={mat:"Sport & fitness",print:"Wall art & decor","case":"Phone & tech accessories",mug:"Corporate gifts & giveaways",bottle:"Corporate gifts & giveaways",notebook:"Corporate gifts & giveaways",paper:"Packaging & printing",board:"Packaging & printing"};

/* ---------- step 2: design ---------- */
let fc=null,curView="front",resizeT,live={},liveFor="",zoom=1,cen=null,swapping=false;
const areaList=()=>areasOf(it()), areaById=id=>areaList().find(a=>a.id===id);
const sleeves=()=>areaList().filter(a=>isSleeve(a.id));
function viewsOf(it_){if(it_.pcs)return it_.pcs.map(p=>[p[0],p[1]]);const v=[];if(isSet(it_)){if(it_.v.top)v.push(["top","Top"]);if(it_.v.bottom)v.push(["bottom","Bottom"]);v.push(["front","Full set"])}else v.push(["front","Front"]);if(it_.v.back)v.push(["back","Back side"]);
  sleeves().forEach(a=>v.push([a.id,a.id.endsWith("ls")?"Left sleeve":"Right sleeve"]));return v}
/* a sleeve button is the same photo, close up */
const sideOf=v=>isSleeve(v)?(areaById(v)||{v:"front"}).v:v;
const setOnly=()=>curView==="front"&&isSet(it());
/* a design, a picture or a word is printed. It is stitched only when the client asks for embroidery */
const PRN=r=>["dtf","digital-print","sublimation","dtg","screen-print"].find(k=>r.includes(k));
function defMeth(aid,os){const r=rules(it()).meth;const a=areaById(aid);if(!a)return r[0];if(a.full){const m=["digital-print","sublimation","giclee","dtf","uv-print","offset"].find(k=>r.includes(k));if(m)return m}if(r.includes("embroidery")&&(/^(ol|or|lk|rk|hm|bh|nk)$/.test(aid)||LONGWEAR.test(it().n||"")))return PRN(r)||"embroidery";const pic=(os||(live[a.v]||[]).filter(o=>o.area===aid)).some(o=>o.dk||o.kind==="image"||o.kind==="patch");
  if(!pic&&/lc|rc|bn|lg|sd|bk/.test(a.id.slice(-2))&&it().t==="cap"&&r.includes("embroidery"))return "embroidery";if(r.includes("dtf"))return "dtf";return (pic||it().t!=="cap")&&r.find(m=>/digital|sublimation|uv-print|giclee|offset|dtg/.test(m))||r[0]}
const ICO={des:'<path d="M12 3l2.600 5.600 6 .700-4.500 4.100 1.200 6-5.300-3-5.300 3 1.200-6L3.400 9.300l6-.700z"/>',pat:'<path d="M4 4h7v7H4zM13 13h7v7h-7z"/><circle cx="16.500" cy="7.500" r="3"/><path d="M7.500 13.500l3.500 6.500H4z"/>',text:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',emb:'<path d="M20 4L9 15M20 4l-3 .600L19.400 7zM9 15c-3 3-6 1-5-1.500s4-1 3 1.500-1 5 3 5 4-3 7-3"/>',acc:'<path d="M7 4h10l4 5-9 11L3 9zM3 9h18M9 4l3 5 3-5M12 9v11"/>',names:'<path d="M4 5h16v14H4zM8 15c1-3 7-3 8 0M12 11a2 2 0 100-4 2 2 0 000 4"/>',up:'<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>',col:'<path d="M12 3c4 5 6 7.500 6 11a6 6 0 01-12 0c0-3.500 2-6 6-11z"/>',mat:'<path d="M4 7c3-3 5 2 8 0s5-3 8 0v11c-3-3-5 2-8 0s-5-3-8 0zM4 12c3-3 5 2 8 0s5-3 8 0"/>',belt:'<path d="M3 9h18v6H3zM10 7.500h4v9h-4zM12 12h4"/>',place:'<path d="M12 21s7-6.500 7-12A7 7 0 005 9c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',size:'<path d="M4 14v6h6M20 10V4h-6M4 20l7-7M20 4l-7 7"/>',meth:'<path d="M7 8V4h10v4M5 8h14v8h-3v4H8v-4H5zM8 14h8"/>',layers:'<path d="M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4"/>'};
const ico=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
const TOOLS=[["des","Designs"],["pat","All-over"],["text","Text"],["names","Names"],["emb","Embroidery"],["acc","Accessories"],["col","Colour"],["mat","Fabric"],["belt","Belt"],["up","Upload"]];
const accOk=x=>rules(x).meth.includes("embroidery")&&!/^(towel|bedding|apron)$/.test(x.t);
/* TEE: the round neck T-shirt has its own trial screen, see tee.js */
/* TEE: the fixed layout, on every product. TSH: what only the round neck T-shirt has (3D, its own packs, the label inside the neck) */
const TEE=()=>!!S.pid,TSH=()=>S.pid==="tee-m1";
const toolsOf=x=>TTOOLS.filter(([k])=>k==="emb"?rules(x).meth.includes("embroidery"):k==="acc"?accOk(x):k==="belt"?canBelt(x):k==="mat"?matsFor(x,C.MAT[rules(x).mat]||[]).length>0:k==="col"?canRecolour(x):k==="pat"?canAop(x):k==="meth"?rules(x).meth.length>0:true);
function rDesign(){document.body.dataset.toolFirst=1;const x=it(),vs=viewsOf(x),al=areaList();
  if(!areaById(S.area)){const op=al.find(a=>a.id==="lp")||(splitB(x)||C.LAPEL.test(x.id)||C.TOPZ[x.id]>=.2||/jacket|coat|blazer|bomber|windbreaker|cardigan|full zip|zip hoodie|(?<!t-)\bshirt\b|waistcoat|gilet/i.test(x.n))&&al.find(a=>/^t?lc$/.test(a.id));S.area=(op||al[0]||{}).id}if(!vs.find(q=>q[0]===S.view))S.view=vs[0][0];
  if(!S.mat){const m=matsFor(x,C.MAT[rules(x).mat]||[]);if(m[0])S.mat=(m.find(q=>q.ph&&q.ph===x.k)||m[0]).id}
  $("#sv-v1").innerHTML=`<div class="ds">
   <nav class="ds-rail" aria-label="${esc(T("Design tools"))}">${toolsOf(it()).map(([k,l])=>`<button type="button" data-tool="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>${esc(T(l))}</button>`).join("")}</nav>
   <section class="ds-pan" id="sv-panel"></section>
   <section class="ds-st"><div class="ds-pic" id="sv-stage"><canvas id="sv-pc" role="img" aria-label="${esc(T("Your product with your design"))}"></canvas><div class="ds-fc"><canvas id="sv-cv"></canvas></div><p class="ds-note" id="sv-pvnote" hidden></p><span class="ds-load" id="sv-load" hidden></span></div>
     <div class="ds-bar"><div class="ds-v" role="group" aria-label="${esc(T("Views"))}">${vs.map(([k,l])=>`<button type="button" data-view="${k}">${esc(T(l))}</button>`).join("")}</div><div class="ds-v ds-z" dir="ltr"><button type="button" data-z="-1" aria-label="${esc(T("Zoom out"))}">−</button><button type="button" data-z="0" id="sv-zl" aria-label="${esc(T("Whole product"))}">100%</button><button type="button" data-z="1" aria-label="${esc(T("Zoom in"))}">+</button></div></div></section>
   <aside class="ds-r" id="sv-right"></aside></div>`;
  panel();side();initCanvas();openView(S.view)}
/* ---- live objects of every side ---- */
async function wake(){if(liveFor===S.pid&&live._ok)return;live={};liveFor=S.pid;await rebuild(S.design);live._ok=1}
async function rebuild(design){for(const k of Object.keys(design||{})){const arr=[];for(const j of design[k]||[]){const o=await revive(j);if(o)arr.push(o)}live[k]=arr}}
async function revive(j){j=JSON.parse(JSON.stringify(j));const src=async()=>j.acc?accPic(j.acc):j.mk?MOT.svg(j.mk):j.dk?DES.full(j.dk).catch(()=>DES.thumb(j.dk)):j.up?UP.get(j.up):j.src||"";
  if(j.kind==="patch"){const im=await img(await src().catch(()=>""));if(!im)return null;const o=patchObj(im,j.width,j.height,j.pcm);o.set({left:j.left,top:j.top,scaleX:j.scaleX,scaleY:j.scaleY,angle:j.angle,originX:"center",originY:"center"});return tag(o,j)}
  if(j.type==="image"){j.src=await src().catch(()=>"");if(!j.src)return null}
  if(j.fontFamily)await fontReady(j.fontFamily).catch(()=>{});
  return new Promise(r=>fabric.util.enlivenObjects([j],a=>r(a[0]?tag(a[0],j):null)))}
function tag(o,j){["area","kind","dk","up","srcW","pcm","sty","emb","acc","mk","au","pv","nm","fx"].forEach(k=>{if(j[k]!=null)o[k]=j[k]});o.objectCaching=false;o.setCoords();return o}
const pack=o=>{const j=o.toObject(["area","kind","dk","up","srcW","pcm","sty","emb","acc","mk","au","pv","nm","fx"]);delete j.clipPath;if(j.dk||j.up||j.acc||j.mk){j.src="";if(o.kind==="patch"){j.fill="";j.type="patch"}}return j};
function keepView(){Object.keys(live).forEach(k=>{if(Array.isArray(live[k]))S.design[k]=live[k].map(pack)});save()}
const allObjs=()=>Object.keys(live).filter(k=>Array.isArray(live[k])).reduce((a,k)=>a.concat(live[k]),[]);
function usedAreas(all){const out=new Set();Object.values(S.design).forEach(a=>(a||[]).forEach(o=>{if(all||!o.acc)out.add(o.area)}));return [...out]}
/* ---- undo ---- */
let hist=[],hidx=-1;
const stateNow=()=>JSON.stringify({design:S.design,fr:S.fr||{},emb:S.emb||{},aop:S.aop,belt:S.belt||null,col:S.col,colN:S.colN,parts:S.parts,meth:S.meth,mat:S.mat,pbg:S.pbg||{}});
function snap(){const st=stateNow();if(hist[hidx]===st)return;hist=hist.slice(0,hidx+1);hist.push(st);if(hist.length>50)hist.shift();hidx=hist.length-1;undoState()}
function undoState(){const u=$("#sv-undo"),r=$("#sv-redo");if(u){u.disabled=hidx<1;r.disabled=hidx>=hist.length-1}}
async function travel(d){if(hidx+d<0||hidx+d>=hist.length)return;hidx+=d;const j=JSON.parse(hist[hidx]);Object.assign(S,j);if(S.aop)aopWhere=aopAt();live={_ok:1};liveFor=S.pid;await rebuild(S.design);save();await readyAop();showObjs();panel();side();redraw();undoState()}
function commit(){allObjs().forEach(o=>{if(!o.au)return;const k=S.area;S.area=o.area;const c=autoCol();S.area=k;if(o.fill!==c)o.set("fill",c)});keepView();snap();price()}

/* ---- canvas ---- */
/* take the items out first: Fabric empties every picture that is still on a canvas it closes */
function closeCanvas(){if(!fc)return;swapping=true;try{fc.discardActiveObject();fc.remove(...fc.getObjects());fc.dispose()}catch(e){}fc=null;swapping=false}
function initCanvas(){closeCanvas();
  fabric.Object.prototype.set({cornerColor:"#fff",cornerStrokeColor:"#C92A0F",borderColor:"#C92A0F",cornerSize:phone()?16:12,touchCornerSize:34,transparentCorners:false,cornerStyle:"circle",borderScaleFactor:1.5});
  /* only corner handles, so a design can never be stretched out of shape */
  ["mt","mb","ml","mr"].forEach(k=>{[fabric.Object,fabric.IText].forEach(c=>{if(c&&c.prototype.controls&&c.prototype.controls[k])c.prototype.controls[k].visible=false})});
  fc=new fabric.Canvas("sv-cv",{preserveObjectStacking:true,selection:false,skipOffscreen:false,renderOnAddRemove:false,targetFindTolerance:6});
  /* the design itself is drawn by the mockup renderer; Fabric draws only handles and the print frame */
  fc._renderObjects=(ctx,os)=>os.forEach(o=>{if(o&&o.guide){o.render(ctx);if(frameOnNow())frameTag(ctx,o)}});
  /* a small text or logo: move the handles away from it, so it stays visible and easy to drag */
  fc.on("before:render",()=>{const o=fc.getActiveObject();if(!o)return;const m=Math.min(o.getScaledWidth(),o.getScaledHeight())*fc.getZoom(),pd=m<44?14:0;if(o.padding!==pd){o.set({padding:pd,cornerSize:pd?11:phone()?16:12,touchCornerSize:pd?24:34});o.setCoords()}});
  fc.on("after:render",draw);fc.on("object:modified",e=>{if(e.target&&e.target.guide){frFrom=null;guides()}commit();side()});
  /* while the frame is selected it is the frame that moves, also when the drag starts on the artwork; a plain click on the artwork selects it again */
  const find=fc.findTarget.bind(fc);let artAt=null;fc.findTarget=(e,x)=>{const g=fc.getActiveObject(),t=find(e,x);artAt=g&&g.guide&&t&&t!==g&&t.area?t:null;return artAt&&g.containsPoint(fc.getPointer(e,true))?g:t};
  fc.on("mouse:up",e=>{if(e.isClick&&artAt&&fc.getActiveObject()&&fc.getActiveObject().guide){fc.setActiveObject(artAt);fc.requestRenderAll()}});
  fc.on("mouse:down:before",e=>{fc.uniformScaling=!(e.target&&e.target.guide);frFrom=null});fc.on("object:moving",e=>{if(e.target.guide)frameDrag(e.target)});
  ["selection:created","selection:updated","selection:cleared"].forEach(n=>fc.on(n,e=>{if(swapping)return;letOn=-1;const o=fc.getActiveObject();if(o&&o.area&&o.area!==S.area){S.area=o.area;guides()}side()}));
  fc.on("text:changed",()=>{const t=$("#sv-etx"),o=fc.getActiveObject();if(t&&o)t.value=o.text});fc.on("text:editing:exited",commit);
  fc.on("object:scaling",e=>{if(e.target.guide)return frameDrag(e.target,e.transform.corner);if(TEE())return teeScale(e);const o=e.target,a=areaById(o.area);if(!a||!sp0)return;const F=frame(a,sp0),side_=turned(o,F),mx=Math.min(F.w*F.u/(side_?o.height:o.width),F.h*F.u/(side_?o.width:o.height))*1.35;if(o.scaleX>mx||o.scaleY>mx){const k=mx/Math.max(o.scaleX,o.scaleY);o.scaleX*=k;o.scaleY*=k}const s=$("#sv-sz");if(s){const c=o.getScaledWidth()/F.u;s.value=c;sizeNote(c)}});
  let pan=null,pinch=null;
  fc.on("mouse:down",e=>{if(!e.target&&zoom>1.01){const p=e.e.touches?e.e.touches[0]:e.e;pan=[p.clientX,p.clientY,cen[0],cen[1]]}});
  fc.on("mouse:move",e=>{if(!pan||pinch)return;const p=e.e.touches?e.e.touches[0]:e.e;const v=vrect(),el=fc.upperCanvasEl;cen=[pan[2]-(p.clientX-pan[0])/el.clientWidth*v[2],pan[3]-(p.clientY-pan[1])/el.clientHeight*v[3]];place0()});fc.on("mouse:up",e=>{pan=null;if(e.target&&!e.target.guide)document.body.removeAttribute("data-tool-first")});
  fc.on("mouse:wheel",o=>{const e=o.e;if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();setZoom(zoom*(e.deltaY<0?1.12:.89))});
  const w=$(".ds-fc"),dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  w.addEventListener("touchstart",e=>{if(e.touches.length===2){pinch=[dist(e.touches),zoom];pan=null;fc.discardActiveObject()}},{passive:true});
  w.addEventListener("touchmove",e=>{if(pinch&&e.touches.length===2){e.preventDefault();setZoom(pinch[1]*dist(e.touches)/pinch[0])}},{passive:false});w.addEventListener("touchend",()=>{pinch=null});
  window.removeEventListener("resize",onResize);window.addEventListener("resize",onResize)}
function onResize(){clearTimeout(resizeT);resizeT=setTimeout(()=>{if(S.step===1&&fc)place0();if(S.step===2)rShot()},120)}
let sp0=null;
async function openView(v){curView=v;S.view=v;save();$$(".ds-v [data-view]").forEach(b=>{const on=b.dataset.view===v;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  const sd=sideOf(v),ld=$("#sv-load"),pid=S.pid;if(ld)ld.hidden=false;const s=await spec(sd);if(S.step!==1||curView!==v||S.pid!==pid)return;if(!s){toast(T("The photo did not load. Check your connection and try again."));return}
  sp0=s;s.pid=pid;zoom=1;cen=[.5,.5];const a=areaById(S.area);
  if(isSleeve(v)){S.area=v;const F=frame(areaById(v),s),H=LW*s.h/s.w;cen=[F.x/LW,F.y/H];zoom=clamp(base0()/(Math.max(F.h,F.w)*F.u*2.6/LW),1.4,3.6)}
  else if(!a||a.v!==sd||isSleeve(a.id)){const n=areaList().find(q=>q.v===sd&&!isSleeve(q.id));if(n)S.area=n.id}
  await wake();await readyAop();if(S.step!==1||curView!==v)return;if(ld)ld.hidden=true;
  const nt=$("#sv-pvnote");nt.hidden=!setOnly();nt.textContent=T("This is the full set. Design each piece in the Top and Bottom views.");
  showObjs();place0();frameOn();side();if(hidx<0)snap()}
function showObjs(){if(!fc)return;swapping=true;fc.discardActiveObject();fc.remove(...fc.getObjects());if(!setOnly())(live[sideOf(curView)]||[]).forEach(o=>fc.add(o));swapping=false;guides()}
/* visible part of the photo */
const padv=()=>TEE()?1.03:1.1;
/* a wide product leaves room for the small pictures, the undo button and the finished product, so nothing lies on it */
function stageFit(W,H){const v=fitView(sp0,W,H,sp0.box,padv());if(!TEE()||TSH()||phone()||W<420)return v;const b=sp0.box,rtl=document.documentElement.dir==="rtl",A=112,Z=$("#t-fin")?$("#t-fin").closest("button").offsetWidth+26:16,L=rtl?Z:A,R=rtl?A:Z,l=(b[0]-v[0])/v[2]*W,r=(b[2]-v[0])/v[2]*W;if(l>=L&&W-r>=R)return v;
  const T=66,w=W-L-R,h=H-20,q=fitView(sp0,w,h,b,1.02),top=(b[1]-q[1])/q[3]*h+10,u=top<T&&w>260?fitView(sp0,w,H-T-12,b,1.02):q,y=u===q?10:T,k=u[2]/w,m=u[3]/(u===q?h:H-T-12);return [u[0]-L*k,u[1]-y*m,W*k,H*m]}
const base0=()=>{const el=$("#sv-stage");return stageFit(el.clientWidth,el.clientHeight)[2]};
function vrect(){const el=$("#sv-stage"),W=el.clientWidth,H=el.clientHeight,b=stageFit(W,H);if(zoom<=1.001){return b}
  const w=b[2]/zoom,h=b[3]/zoom,c=[clamp(cen[0],0,1),clamp(cen[1],0,1)];cen=c;return [c[0]-w/2,c[1]-h/2,w,h]}
function setZoom(z){if(!sp0)return;const was=zoom;zoom=clamp(z,1,8);if(was<=1.001&&zoom>1){const o=sel(),a=areaById(S.area),H=LW*sp0.h/sp0.w;const q=o?o.getCenterPoint():a&&!S.aop&&a.v===sideOf(curView)?frame(a,sp0):{x:(sp0.ge.cx||.5)*LW,y:H*.42};cen=[q.x/LW,q.y/H]}place0()}
function place0(){if(!fc||!sp0)return;const el=$("#sv-stage"),W=el.clientWidth,H=el.clientHeight,v=vrect(),LH=LW*sp0.h/sp0.w;if(fc.getWidth()!==W||fc.getHeight()!==H)fc.setDimensions({width:W,height:H});const k=W/(v[2]*LW);fc.setViewportTransform([k,0,0,k,-v[0]*LW*k,-v[1]*LH*k]);$("#sv-zl").textContent=Math.round(zoom*100)+"%";guides()}
let drawT=0;
function draw(){if(drawT)return;drawT=requestAnimationFrame(()=>{drawT=0;const pc=$("#sv-pc");if(!pc||!sp0||S.step!==1)return;const el=$("#sv-stage"),d=Math.min(2,devicePixelRatio||1),W=Math.round(el.clientWidth*d),H=Math.round(el.clientHeight*d);if(W<10||H<10)return;paintOn(pc,sp0,W,H,vrect(),setOnly()?{}:{})})}
function redraw(){if(S.step===1&&fc)fc.requestRenderAll();else if(S.step===2)rShot()}
/* ---------- the frame of the chosen print area: the designer drags it, or pulls its corners and sides ---------- */
const frameOnNow=()=>{const o=fc&&fc.getActiveObject();return !!(o&&o.guide)};
const artIn=id=>{const a=areaById(id);return a?(live[a.v]||[]).filter(o=>o.area===id):[]};
const frameArea=()=>{const a=areaById(S.area);return a&&sp0&&!setOnly()&&a.v===sideOf(curView)?a:null};
let frFrom=null,frCtl=null;
function guides(){if(!fc||!sp0)return;const was=frameOnNow(),a=frameArea(),old=fc.getObjects().filter(o=>o.guide);
  if(frFrom)return fc.requestRenderAll();
  swapping=true;if(was)fc.discardActiveObject();old.forEach(o=>fc.remove(o));
  if(a&&(!S.aop||was||sel()||artIn(a.id).length)){const F=frame(a,sp0),z=fc.viewportTransform[0];
    const g=new fabric.Rect({left:F.x,top:F.y,width:F.w*F.u,height:F.h*F.u,originX:"center",originY:"center",angle:F.ang,fill:"rgba(0,0,0,0)",stroke:autoCol()==="#FFFFFF"&&!S.aop?"rgba(255,255,255,.75)":"rgba(28,27,26,.55)",strokeDashArray:[6/z,5/z],strokeWidth:1.2/z,strokeUniform:true,lockRotation:true,lockScalingFlip:true,hoverCursor:"move",excludeFromExport:true,objectCaching:false});
    if(!frCtl){const c=fabric.Object.prototype.controls;frCtl={};["tl","tr","bl","br","mt","mb","ml","mr"].forEach(k=>{frCtl[k]=new fabric.Control(Object.assign({},c[k],{visible:true,actionHandler:k[0]==="m"?c[k].actionHandler:fabric.controlsUtils.scalingEqually}))})}
    g.controls=frCtl;g.guide=1;fc.add(g);fc.sendToBack(g);g.setCoords();if(was)fc.setActiveObject(g)}
  swapping=false;fc.requestRenderAll()}
/* show the handles straight away when the area is still empty */
function frameOn(force){if(!fc||!frameArea()||(!force&&(S.aop||artIn(S.area).length)))return;let g=fc.getObjects().find(o=>o.guide);swapping=true;if(!g&&force){fc.discardActiveObject()}swapping=false;
  if(!g){const k=S.aop;S.aop=null;guides();S.aop=k;g=fc.getObjects().find(o=>o.guide)}if(!g)return;swapping=true;fc.setActiveObject(g);swapping=false;fc.requestRenderAll()}
/* the size in cm above the frame */
function frameTag(ctx,g){const a=frameArea();if(!a)return;const F=frame(a,sp0),z=fc.viewportTransform[0],t=Math.round(F.w)+" × "+Math.round(F.h)+" "+T("cm"),b=g.getBoundingRect(true),px=12.5;
  ctx.save();ctx.font="600 "+px/z+"px Instrument Sans, sans-serif";ctx.direction=document.documentElement.dir==="rtl"?"rtl":"ltr";const w=ctx.measureText(t).width+16/z,h=22/z,x=b.left+b.width/2,y=Math.max(b.top-22/z,(6-fc.viewportTransform[5])/z+h/2);
  ctx.fillStyle="#1C1B1A";ctx.beginPath();const R=h/2,l=x-w/2,q=y-h/2;ctx.moveTo(l+R,q);ctx.arcTo(l+w,q,l+w,q+h,R);ctx.arcTo(l+w,q+h,l,q+h,R);ctx.arcTo(l,q+h,l,q,R);ctx.arcTo(l,q,l+w,q,R);ctx.fill();
  ctx.fillStyle="#fff";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(t,x,y+.5/z);ctx.restore()}
/* where the cloth is in the photo, and what lies under a frame */
function clothOf(sp){if(sp.cloth)return sp.cloth;const w=360,h=Math.round(w*sp.h/sp.w),c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");g.drawImage(sp.mask||sp.img,0,0,w,h);return sp.cloth={w,h,ch:sp.mask?0:3,d:g.getImageData(0,0,w,h).data}}
function inPoly(p,x,y){let c=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>y)!==(p[j+1]>y)&&x<(p[j]-p[i])*(y-p[i+1])/(p[j+1]-p[i+1])+p[i])c=!c;return c}
function under(a,F,sp){const C=clothOf(sp),H=LW*sp.h/sp.w,ge=sp.ge||{},Q=ge.Q||{},t=(F.ang||0)*Math.PI/180,own=isSleeve(a.id)?ge[/ls$/.test(a.id)?"R":"L"]:null,N=11,o={on:0,sleeve:0,pocket:0,hood:0,band:0};
  const hit=(l,x,y)=>Array.isArray(l)&&l.some(p=>Array.isArray(p)&&inPoly(p,x,y));
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const lx=(i/(N-1)-.5)*F.w*F.u,ly=(j/(N-1)-.5)*F.h*F.u,x=(F.x+lx*Math.cos(t)-ly*Math.sin(t))/LW,y=(F.y+lx*Math.sin(t)+ly*Math.cos(t))/H,q=(clamp(Math.floor(y*C.h),0,C.h-1)*C.w+clamp(Math.floor(x*C.w),0,C.w-1))*4+C.ch;
    if(x<0||y<0||x>1||y>1||C.d[q]<128)continue;if(own&&own.length>5&&!inPoly(own,x,y))continue;o.on++;
    if(!own){if([ge.L,ge.R].some(p=>p&&p.length>5&&inPoly(p,x,y)))o.sleeve++;if(!patchP()&&hit(Q.p,x,y))o[ge.lp?"band":"pocket"]++;if(!patchH()&&hit(Q.h,x,y))o.hood++;if(hit(Q.r,x,y))o.band++}}
  Object.keys(o).forEach(k=>o[k]/=N*N);
  /* the middle of the top and of the bottom edge must lie on the cloth */
  o.mid=own||[-.5,.5].every(e=>{const ly=e*F.h*F.u,x=(F.x-ly*Math.sin(t))/LW,y=(F.y+ly*Math.cos(t))/H;return x>=0&&y>=0&&x<1&&y<1&&C.d[(Math.floor(y*C.h)*C.w+Math.floor(x*C.w))*4+C.ch]>=128});return o}
const fits=(a,F,q)=>{const o=under(a,F,sp0);return o.on>=q.need&&(o.mid||!q.mid)};
function setFrame(a,F){const S0=stdFrame(a,sp0),t=(S0.ang||0)*Math.PI/180,x=(F.x-S0.x)/S0.u,y=(F.y-S0.y)/S0.u,r=v=>Math.round(v*10)/10,c={dx:r(x*Math.cos(t)+y*Math.sin(t)),dy:r(-x*Math.sin(t)+y*Math.cos(t)),w:r(F.w),h:r(F.h)};
  S.fr=S.fr||{};if(!c.dx&&!c.dy&&Math.abs(c.w-S0.w)<.06&&Math.abs(c.h-S0.h)<.06)delete S.fr[a.id];else S.fr[a.id]=c}
/* every print method has its own smallest and largest size (C.LIM); the method a place starts with always allows the standard frame */
/* the longest print that fits a real garment, in cm: the photos show some garments longer than they are */
const garLen=x=>x.g==="Kids"||/^(kids|girls|boys|baby)/i.test(x.n)?45:x.t==="bottom"||isLong(x)||BELT.test(x.n)?100:70;
const methAt=id=>S.meth[id]||defMeth(id);
function frameLimits(a,m){const F=stdFrame(a,sp0),own=defMeth(a.id),P=panelCm(a);if(P)return {w:Math.max(P[0],F.w),h:Math.max(P[1],F.h),mw:Math.min(3,F.w),mh:Math.min(3,F.h)};m=m||methAt(a.id);const l=C.LIM[m];if(!l)return {w:Math.max(a.max?a.max[0]*.98:40,F.w),h:Math.max(a.max?a.max[1]*.98:53,F.h),mw:Math.min(3,F.w),mh:Math.min(3,F.h)};
  return {w:m===own?Math.max(l[0],F.w):l[0],h:Math.max(Math.min(l[1],garLen(it())),m===own?F.h:0),mw:Math.min(l[2],F.w),mh:Math.min(l[2],F.h)}}
/* a new method: the frame shrinks to what the method can do, and opens again when the next one can do more */
function setMeth(id,m){const a=areaById(id);if(!a||!sp0||a.v!==sp0.side||sp0.pid&&sp0.pid!==S.pid){S.meth[id]=m;return}
  const c=S.fr&&S.fr[id],q=frameStart(a),B=c&&!c.au?q.F:stdFrame(a,sp0);S.meth[id]=m;const L=frameLimits(a),w=clamp(B.w,L.mw,L.w),h=clamp(B.h,L.mh,L.h),t=(B.ang||0)*Math.PI/180,dy=-(B.h-h)/2*B.u;
  const k=Math.min(w/B.w,h/B.h),k0=c&&c.au||1;frameTo(a,q,Object.assign({},B,{w,h,x:B.x-dy*Math.sin(t),y:B.y+dy*Math.cos(t)}),k/k0);if((!c||c.au)&&S.fr[id])S.fr[id].au=k;guides()}
/* the method of this product that prints the largest, when it is larger than the one in use */
function biggerMeth(a){const m=methAt(a.id),L=frameLimits(a),g=garLen(it()),ar=k=>C.LIM[k][0]*Math.min(g,C.LIM[k][1]),l=rules(it()).meth.filter(k=>k!==m&&C.LIM[k]&&C.LIM[k][0]>=L.w&&Math.min(g,C.LIM[k][1])>=Math.floor(L.h)&&ar(k)>L.w*L.h*1.05);return l.sort((x,y)=>C.LIM[y][0]*C.LIM[y][1]-C.LIM[x][0]*C.LIM[x][1])[0]||""}
const limTxt=(m,L)=>C.LIM[m]?esc(T("Size with {0}: {1} to {2} cm")).replace("{0}",esc(T(C.M[m][0]))).replace("{1}",`<span data-noi18n>${ltr(String(C.LIM[m][2]))}</span>`).replace("{2}",`<span data-noi18n>${ltr(Math.min(C.LIM[m][0],L.w)+" × "+Math.min(C.LIM[m][1],Math.round(L.h)))}</span>`):"";
function frameMore(){const a=frameArea();if(!a||!C.LIM[methAt(a.id)]||panelCm(a))return "";const F=frame(a,sp0),L=frameLimits(a),k=biggerMeth(a);return `<p class="sm">${limTxt(methAt(a.id),L)}</p>${k&&(F.w>L.w-.6||F.h>L.h-.6)?`<button type="button" class="sv-btn ghost wide" data-bigm="${k}">${esc(T("Print bigger with {0}")).replace("{0}",esc(T(C.M[k][0])))}</button>`:""}`}
function frameStart(a){const F=frame(a,sp0),s0=under(a,stdFrame(a,sp0),sp0),std=s0.on;return {F,mid:s0.mid&&under(a,F,sp0).mid,last:F,need:Math.min(.92,std)-.02,L:frameLimits(a),art:artIn(a.id).map(o=>({o,x:o.left-F.x,y:o.top-F.y,sx:o.scaleX,sy:o.scaleY}))}}
/* the artwork travels with its frame, and grows or shrinks with it */
function frameTo(a,q,F,k){setFrame(a,F);q.last=F;if(!k){const kw=F.w/q.F.w,kh=F.h/q.F.h;k=Math.min(kw,kh);
    /* only one side was pulled in: the artwork stays as it is while it still fits */
    if(k<1&&Math.max(kw,kh)>.995){const t=-(F.ang||0)*Math.PI/180,byW=kw<kh,half=(byW?F.w:F.h)*F.u/2;k=Math.min(1,...q.art.map(m=>half/Math.max(1,byW?Math.abs(m.x*Math.cos(t)-m.y*Math.sin(t))+m.o.width*m.sx/2:Math.abs(m.x*Math.sin(t)+m.y*Math.cos(t))+m.o.height*m.sy/2)))}}
  q.art.forEach(m=>{m.o.set({left:F.x+m.x*k,top:F.y+m.y*k,scaleX:m.sx*k,scaleY:m.sy*k});m.o.setCoords()})}
function frameDrag(g,corner){const a=frameArea();if(!a)return;const q=frFrom||(frFrom=frameStart(a)),F0=q.F,u=F0.u,ok=F=>fits(a,F,q),old=q.last;let tries;
  if(!corner){let x=g.left,y=g.top;const cx=(sp0.ge.cx||.5)*LW;if(sp0.ge.b&&!isSleeve(a.id)&&Math.abs(x-cx)<.7*u)x=cx;
    tries=[{x,y},{x,y:old.y},{x:old.x,y}].map(p=>Object.assign({},F0,p))}
  else{const L=q.L,sx=/l$/.test(corner)?-1:/r$/.test(corner)?1:0,sy=/^t/.test(corner)?-1:/^b/.test(corner)?1:0,t=(F0.ang||0)*Math.PI/180;
    let w=sx?clamp(g.width*g.scaleX/u,L.mw,L.w):F0.w,h=sy?clamp(g.height*g.scaleY/u,L.mh,L.h):F0.h;
    const mk=(w,h)=>{const dx=(w-F0.w)/2*sx*u,dy=(h-F0.h)/2*sy*u;return Object.assign({},F0,{w,h,x:F0.x+dx*Math.cos(t)-dy*Math.sin(t),y:F0.y+dx*Math.sin(t)+dy*Math.cos(t)})};
    tries=[mk(w,h),mk(w,old.h),mk(old.w,h)]}
  const F=tries.find(ok)||old;frameTo(a,q,F);g.set({left:F.x,top:F.y,scaleX:F.w*u/g.width,scaleY:F.h*u/g.height});g.setCoords();frameNums();fc.requestRenderAll()}
/* typed sizes and the reset button */
function frameSize(w,h){const a=frameArea();if(!a)return;const q=frameStart(a),L=q.L;let W=clamp(w||q.F.w,L.mw,L.w),H=clamp(h||q.F.h,L.mh,L.h),F;const want=[W,H],t=(q.F.ang||0)*Math.PI/180,at=(w,h)=>{const d=(h-q.F.h)/2*q.F.u;return Object.assign({},q.F,{w,h,x:q.F.x-d*Math.sin(t),y:q.F.y+d*Math.cos(t)})};
  for(let i=0;i<60;i++){F=at(W,H);if(fits(a,F,q))break;if(w)W=q.F.w+(W-q.F.w)*.93;if(h)H=q.F.h+(H-q.F.h)*.93}
  if(!fits(a,F,q))F=q.F;frameTo(a,q,F);guides();commit();side();if(want[0]-F.w>.6||want[1]-F.h>.6||(w||0)>L.w||(h||0)>L.h)toast(T("This is the largest frame that fits here."))}
function frameReset(){const a=frameArea();if(!a)return;frameTo(a,frameStart(a),stdFrame(a,sp0));setMeth(a.id,methAt(a.id));guides();commit();side()}
function frameNote(){const a=frameArea();if(!a)return "";const F=frame(a,sp0),o=under(a,F,sp0),x=it(),cx=(sp0.ge.cx||.5)*LW;
  const m=a.v!=="back"&&sp0.ge.b&&!isSleeve(a.id)&&!/^(hm|o[lr])$/.test(a.id)&&openOf(sp0)&&Math.abs(F.x-cx)<F.w*F.u/2-.3*F.u?"The design is split at the opening: half on each side.":o.pocket>.04?"The print crosses the pocket. We will check it with you.":!isSleeve(a.id)&&o.sleeve>.08||o.hood>.08&&S.fr&&S.fr[a.id]||o.band>.05?"The print crosses a seam. We will check it with you.":C.LIM[methAt(a.id)]&&(F.w>41||F.h>54)?"This is a very large print. It can change the final price.":"";return m?esc(T(m)):""}
function frameNums(){const a=frameArea();if(!a)return;const F=frame(a,sp0),w=$("#sv-fw"),h=$("#sv-fh"),n=$("#sv-fn"),b=$("#sv-f0");if(w)w.value=Math.round(F.w*10)/10;if(h)h.value=Math.round(F.h*10)/10;if(n){n.innerHTML=frameNote();n.hidden=!n.innerHTML}if(b)b.disabled=!(S.fr&&S.fr[a.id]);const e=$("#sv-fm");if(e)e.innerHTML=frameMore()}
function frameBox(){const a=frameArea();if(!a)return "";const F=frame(a,sp0),L=frameLimits(a),n=frameNote(),v=x=>Math.round(x*10)/10,inp=(id,l,x,mn,mx)=>`<label class="sv-lab" for="${id}">${esc(T(l))}<input id="${id}" type="number" inputmode="decimal" min="${v(mn)}" max="${v(mx)}" step="0.5" value="${v(x)}"></label>`;
  return `<div class="ds-frm"><h3>${esc(T("Print frame"))}</h3><p class="sm">${esc(T("Drag the frame to move it. Pull a corner or a side to make it bigger or smaller."))}</p><div class="fr-n">${inp("sv-fw","Width (cm)",F.w,L.mw,L.w)}${inp("sv-fh","Height (cm)",F.h,L.mh,L.h)}</div>
   <div class="ds-act">${sel()?`<button type="button" data-fr="on">${esc(T("Move the frame"))}</button>`:""}<button type="button" id="sv-f0" data-fr="std"${S.fr&&S.fr[a.id]?"":" disabled"}>${esc(T("Standard position"))}</button></div><div id="sv-fm">${frameMore()}</div><p class="ok low" id="sv-fn"${n?"":" hidden"}>${n}</p></div>`}
/* one line for the order: size, and how far the frame was moved from its standard place */
function frameTxt(id){const a=areaById(id),sp=a&&specs[S.pid+"-"+a.v];if(!a||!sp)return "";let F=frame(a,sp);const zz=(live[a.v]||[]).filter(o=>o.area===id&&!o.acc),big=zz.length?roomy(a,zz,F,sp):null,pn=big&&panelCm(a);if(pn&&(big.w>F.w+.5||big.h>F.h+.5))F=Object.assign({},F,{w:Math.min(big.w,pn[0]),h:realH(Math.min(big.h,pn[1]))});if(/^t?x[fb]$/.test(id))F=Object.assign({},F,{h:realH(F.h)});const c=S.fr&&S.fr[id],n=x=>Math.round(Math.abs(x)*10)/10,l=[`<span data-noi18n>${n(F.w)} × ${n(F.h)}</span> ${esc(T("cm"))}`],mv=(x,p,m)=>{if(Math.abs(x)>=.5)l.push(esc(T(x>0?p:m)).replace("{0}",n(x)))};
  if(c){const S0=stdFrame(a,sp);mv(c.dx,"moved {0} cm to the right","moved {0} cm to the left");mv(c.dy,"moved {0} cm down","moved {0} cm up")}return l.join(document.documentElement.dir==="rtl"?"، ":", ")}
function setArea(id){const a=areaById(id);if(!a)return;S.area=id;save();if(isSleeve(id)){if(curView!==id)return openView(id)}else if(sideOf(curView)!==a.v||isSleeve(curView))return openView(a.v);guides();frameOn();side()}
/* the picture travels to a place and comes closer to it */
let glideN=0;
function near(id,m){const a=areaById(id);if(!a||!sp0||S.step!==1)return;const F=frame(a,sp0),H=LW*sp0.h/sp0.w;let c=[F.x/LW,F.y/H],z;if(m){const o=sel()||artIn(id)[0];if(o){const q=o.getCenterPoint();c=[q.x/LW,q.y/H]}z=m}else{const t=F.ang*Math.PI/180,w=(Math.abs(F.w*Math.cos(t))+Math.abs(F.h*Math.sin(t)))*F.u/LW,h=(Math.abs(F.w*Math.sin(t))+Math.abs(F.h*Math.cos(t)))*F.u/H,el=$("#sv-stage"),b=fitView(sp0,el.clientWidth,el.clientHeight,sp0.box,padv());z=clamp(Math.min(b[2]/(w*1.9),b[3]/(h*1.7)),1,2.3);if(z<1.2){z=1}}
  const z0=zoom,c0=zoom>1.001?cen.slice():[.5,.5],n=++glideN;if(z===1&&z0<=1.001)return;const D_=matchMedia("(prefers-reduced-motion:reduce)").matches?1:420,t0=performance.now();
  const step=()=>{if(n!==glideN||!fc||S.step!==1)return;const k=Math.min(1,(performance.now()-t0)/D_),e=1-Math.pow(1-k,3);zoom=k===1?z:z0+(z-z0)*e;cen=[c0[0]+(c[0]-c0[0])*e,c0[1]+(c[1]-c0[1])*e];place0();if(k<1)requestAnimationFrame(step)};step()}
/* put something in the chosen area */
async function place(o,kind,fill,x){if(setOnly()||!sp0||sp0.pid!==S.pid||(areaById(S.area)||{}).v!==sideOf(curView))await openView(isSleeve(S.area)?S.area:areaById(S.area).v);
  const a=areaById(S.area);/* the place was left on embroidery and is empty: a design from the library, a file or a word is a print again */if(S.tool!=="emb"&&isEmb(S.meth[a.id])&&!(live[a.v]||[]).some(q=>q!==o&&q.area===a.id&&!q.acc))delete S.meth[a.id];const F=frame(a,sp0);Object.assign(o,x||{});o.area=a.id;o.kind=kind;o.objectCaching=false;
  /* words on a long sleeve run down the arm */
  /* something is already in this place: use the empty part above or below it */
  const oth=(live[a.v]||[]).filter(q=>q!==o&&q.area===a.id),T0=F.ang*Math.PI/180;let FH=F.h*F.u,sh=0,squeezed=false;
  if(oth.length&&kind!=="patch"){let t=1e9,b=-1e9;oth.forEach(q=>{const c=q.getCenterPoint(),y=-(c.x-F.x)*Math.sin(T0)+(c.y-F.y)*Math.cos(T0),h=(turned(q,F)?q.getScaledWidth():q.getScaledHeight())/2;t=Math.min(t,y-h);b=Math.max(b,y+h)});const up=t+FH/2,dn=FH/2-b,g=Math.max(up,dn);
    if(g>FH*.12){sh=dn>=up?FH/2-dn/2:-FH/2+up/2;FH=g*.94;squeezed=true}else if(kind==="acc"){sh=F.h*F.u*.5;squeezed=true}else if(kind==="text"||kind==="name"){FH*=.2;sh=F.h*F.u*.4;squeezed=true}}
  const turn=(kind==="text"||kind==="name")&&FH>F.w*F.u*2&&o.width>o.height*1.6,ow=o.width*(o.scaleX||1),oh=o.height*(o.scaleY||1);
  const k=Math.min(F.w*F.u*(fill||.8)/(turn?oh:ow),FH*(fill||.8)/(turn?ow:oh));o.scaleX=(o.scaleX||1)*k;o.scaleY=(o.scaleY||1)*k;
  /* big pictures sit at the top of the frame, like a real chest print */
  const dy=squeezed?sh:F.ang||!sp0.ge.b||!/^(top|bottom|denim)$/.test((it()||{}).t)?0:-Math.max(0,(F.h*F.u-o.getScaledHeight())/2)*(/ff|bf/.test(a.id)?.75:0);
  o.set({left:F.x-(squeezed?Math.sin(T0)*dy:0),top:F.y+(squeezed?Math.cos(T0):1)*dy,originX:"center",originY:"center",angle:F.ang+(turn?(a.id.endsWith("ls")?90:-90):0)});
  if(/^b?[lr]f$/.test(a.id)){if(!turn&&!squeezed)o.top-=F.h*F.u*.2;legFit(o,a,F)}
  o.setCoords();(live[a.v]=live[a.v]||[]).push(o);fc.add(o);fc.setActiveObject(o);guides();commit();side();if(!typing)toast(T("Added to")+" "+areaName(a))}
/* down the whole leg: the leg gets thinner, so the design is as wide as the leg where it lies, and nothing is cut off */
function legFit(o,a,F){const L=legsOf(sp0);if(!L)return;const u=LW/L.w,rt=a.id.slice(-2)[0]==="l",tn=turned(o,F),sw=tn?o.getScaledHeight():o.getScaledWidth(),hh=(tn?o.getScaledWidth():o.getScaledHeight())/2;let mn=1e9;[-1,-.5,0,.5,1].forEach(k=>{const r=L.row((o.top+k*hh)/u);mn=Math.min(mn,(rt?r.r-r.ir:r.il-r.l)*u)});const z=Math.min(1,mn*.86/sw),m=L.row(o.top/u);if(z<1){o.scaleX*=z;o.scaleY*=z}o.left=(rt?m.ir+m.r:m.l+m.il)/2*u}
const turned=(o,F)=>{const q=Math.abs(((o.angle-F.ang)%180+180)%180-90);return q<45};
const sel=()=>{const o=fc&&fc.getActiveObject();return o&&!o.guide?o:null};
function drop(o){const l=live[sideOf(curView)]||[],i=l.indexOf(o);if(i>=0)l.splice(i,1);fc.remove(o);fc.discardActiveObject();guides();frameOn();commit();side()}
/* move an item to another area, keeping it as large as fits */
async function moveTo(o,id){const a=areaById(id),from=areaById(o.area);if(!a)return;const vw=isSleeve(id)?id:a.v;if(id===o.area)return near(id);S.area=id;if(curView!==vw)await openView(vw);S.area=id;const l=live[from.v];l.splice(l.indexOf(o),1);swapping=true;fc.remove(o);swapping=false;const sm=S.meth[from.id];if(sm&&!S.meth[id])S.meth[id]=sm;S.area=id;const kd=o.kind,x={};o.scaleX=o.scaleY=1;await place(o,kd,.8,x);if(o.acc)accSize(o);movedFrom={o,from:from.id};near(id);side()}
let movedFrom=null;

/* ---------- left panel ---------- */
let tcol="",tfont="Instrument Sans",tsty=0,shown=60;
const FONTS=[["Instrument Sans","Clean"],["Bebas Neue","Bold block"],["Playfair Display","Elegant serif"],["Pacifico","Script"],["Permanent Marker","Marker"],["Space Mono","Tech mono"],["Cairo","Arabic modern"],["Amiri","Arabic classic"],["Reem Kufi","Arabic Kufi"],["Lalezar","Arabic display"]];
const TSTY=[["Classic",{}],["Outline",{fill:"rgba(0,0,0,0)",stroke:"#1C1B1A",strokeWidth:2}],["Shadow",{shadow:"3px 3px 0 rgba(0,0,0,0.35)"}],["Varsity",{stroke:"#FFFFFF",strokeWidth:3,paintFirst:"stroke",fontFamily:"Bebas Neue"}],["Neon",{fill:"#FF4D2E",shadow:"0 0 12px rgba(255,77,46,0.9)"}],["Stamp",{fontFamily:"Space Mono",fontWeight:"bold",charSpacing:200}],["Script",{fontFamily:"Pacifico"}],["Luxury",{fontFamily:"Playfair Display",charSpacing:300,fill:"#B8902F"}]];
const IDEAS=["Made in Egypt","Est. 2026","Team spirit","Good vibes only","Stay humble, hustle hard","Family reunion","Cairo nights","يلا بينا","أهل الخير","Dream big"];
const NST=[{n:"Classic",f:"Instrument Sans",c:"#1C1B1A",demo:"Laila",o:{fontWeight:"bold"}},{n:"Varsity",f:"Bebas Neue",c:"#C92A0F",demo:"LAILA",o:{stroke:"#1C1B1A",strokeWidth:3,paintFirst:"stroke"},up:1},{n:"Script",f:"Pacifico",c:"#1C1B1A",demo:"Laila"},{n:"Luxury",f:"Playfair Display",c:"#B8902F",demo:"LAILA",o:{charSpacing:400},up:1},{n:"Street",f:"Permanent Marker",c:"#1C1B1A",demo:"Laila"},{n:"Arabic Kufi",f:"Reem Kufi",c:"#1C1B1A",demo:"ليلى"},{n:"Arabic classic",f:"Amiri",c:"#1C1B1A",demo:"ليلى"},{n:"Cartouche",f:"Playfair Display",c:"#B8902F",demo:"LAILA",frame:"cartouche",up:1},{n:"Badge",f:"Bebas Neue",c:"#FFFFFF",demo:"LAILA",frame:"badge",up:1}];
const TPL=[{n:"Brand basic",d:"Logo text on the chest, big brand on the back",f:[["lc","BRAND",{fontFamily:"Bebas Neue",fontSize:60}],["bf","BRAND",{fontFamily:"Bebas Neue",fontSize:140}]]},
 {n:"Team kit",d:"Team name on the front, name and number on the back",f:[["ff","TEAM NAME",{fontFamily:"Bebas Neue",fontSize:110,stroke:"#fff",strokeWidth:3,paintFirst:"stroke",fill:"#C92A0F"}],["bu","PLAYER",{fontFamily:"Bebas Neue",fontSize:80}],["bf","10",{fontFamily:"Bebas Neue",fontSize:300}]]},
 {n:"Event",d:"Event name and date",f:[["ff","CAIRO RUN\n2026",{fontFamily:"Bebas Neue",fontSize:120,textAlign:"center"}]]},
 {n:"Staff",d:"Small logo and a role on the back",f:[["lc","LOGO",{fontFamily:"Instrument Sans",fontWeight:"bold",fontSize:50}],["bu","STAFF",{fontFamily:"Bebas Neue",fontSize:90}]]},
 {n:"Arabic quote",d:"A short Arabic phrase",f:[["ff","يلا بينا",{fontFamily:"Lalezar",fontSize:150}]]},
 {n:"Minimal",d:"One small word in the middle",f:[["cc","simple.",{fontFamily:"Playfair Display",fontSize:70}]]}];
/* average brightness of the all-over pattern, so new text is readable on it */
let aopLum={k:"",v:0};
function aopBright(){const K=(AI[S.aop.key]||{}).key;if(aopLum.k===K)return aopLum.v;const c=document.createElement("canvas");c.width=c.height=24;const g=c.getContext("2d");try{g.fillStyle="#fff";g.fillRect(0,0,24,24);g.drawImage(aopImg,0,0,24,24);const d=g.getImageData(0,0,24,24).data;let t=0;for(let i=0;i<d.length;i+=4)t+=d[i]*.3+d[i+1]*.59+d[i+2]*.11;aopLum={k:K,v:t/576};return aopLum.v}catch(e){return 255}}
function autoCol(){const x=it();if(!x)return "#1C1B1A";if(S.aop&&aopImg&&cutKey((areaById(S.area)||{}).v==="back"?"bk":isSleeve(S.area)?S.area.slice(-2):"fl")===S.aop.key)return aopBright()<120?"#FFFFFF":"#1C1B1A";const c=(canRecolour(x)?S.col:x.v.front[5])||"#FFFFFF";const v=c.match(/\w\w/g).map(h=>parseInt(h,16));return (v[0]*.3+v[1]*.59+v[2]*.11)<120?"#FFFFFF":"#1C1B1A"}
const TABS=[["g","Graphics"],["c","Countries"],["a","Art"]];
const RELIG=/^(d7_6[5-9]|d2_1[67])_/;
/* designs of the open tab. Religious words are offered for wall art and print, never for clothes */
function pool(){const wall=/^(print|flat)$/.test(it().t);return DES.list.filter(d=>(S.tab==="c"?d.cats.some(c=>c[0]==="@"):d.kind===S.tab)&&(wall||!RELIG.test(d.key)))}
const catsOf=l=>{const n={};l.forEach(d=>d.cats.forEach(c=>{if((c[0]==="@")===(S.tab==="c"))n[c]=(n[c]||0)+1}));return Object.keys(DES.cats).filter(c=>n[c])};
const fold=s=>String(s).toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي");
let query="";
/* design names are English; in Arabic they read as "Animals, design 12", and common Arabic words find the English names */
let nameOf=d=>!ar()?d.n:T(d.cats[0]?DES.cats[d.cats[0]]:"Designs")+"، "+T("Design")+" "+(DES.list.indexOf(d)+1);
const words=w=>{const q=window.PT_ARQ||{},k=Object.keys(q).filter(x=>{const f=fold(x);return f===w||"ال"+f===w||(w.length>2&&f.startsWith(w))});return [w,...k.map(x=>q[x])]};
function found(){const l=pool(),q=fold(query.trim()),qs=q.split(/\s+/).map(words);return l.filter(d=>(!S.cat||d.cats.includes(S.cat))&&(!q||qs.every(ws=>{const h=fold(d.n+" "+d.cats.map(c=>DES.cats[c]+" "+T(DES.cats[c])).join(" "));return ws.some((w,i)=>i?(" "+h).includes(" "+w):h.includes(w))})))}
function gridHtml(){const l=found();return l.length?`<div class="ds-g">${l.slice(0,shown).map(d=>`<button type="button" data-des="${d.key}" class="${d.kind}${(beltPick&&beltOn()?S.belt.key:S.aop&&(cutsOn()?cutKey(cutOn):S.aop.key))===d.key?" on":""}" aria-label="${esc(nameOf(d))}" title="${esc(nameOf(d))}"><img alt="" data-dt="${d.key}" width="100" height="100"></button>`).join("")}</div>${l.length>shown?`<div id="sv-more" class="ds-more"></div>`:""}`:`<p class="sv-note">${esc(T("Nothing found. Try another word, or press All."))}</p>`}
let io=null;
function wireGrid(){const p=$("#sv-panel");$$("img[data-dt]",p).forEach(im=>{if(im.src)return;DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{})});if(io)io.disconnect();const m=$("#sv-more");if(m){io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();const from=shown;shown+=60;const l=found().slice(from,shown),g=$(".ds-g",p),t=document.createElement("div");t.innerHTML=l.map(d=>`<button type="button" data-des="${d.key}" class="${d.kind}" aria-label="${esc(nameOf(d))}" title="${esc(nameOf(d))}"><img alt="" data-dt="${d.key}" width="100" height="100"></button>`).join("");while(t.firstChild)g.appendChild(t.firstChild);if(found().length<=shown)m.remove();wireGrid()}},{root:phone()?null:p,rootMargin:"400px"});io.observe(m)}}
function regrid(){shown=60;$("#sv-grid").innerHTML=gridHtml();wireGrid()}
const SWN={"#1C1B1A":"Black","#FFFFFF":"White","#C92A0F":"Red","#FF4D2E":"Orange","#B8902F":"Gold","#26345E":"Navy","#2F57B8":"Royal blue","#2F5240":"Bottle green","#7A2433":"Burgundy","#E9C3C0":"Blush","#D7A532":"Mustard","#6B7550":"Olive"};
const swatches=(name,cur)=>{const cs=["#1C1B1A","#FFFFFF","#C92A0F","#FF4D2E","#B8902F","#26345E","#2F57B8","#2F5240","#7A2433","#E9C3C0","#D7A532","#6B7550"];return `<div class="sv-sw">${cs.map(c=>`<button type="button" data-${name}="${c}" style="--c:${c}" class="${cur===c?"on":""}" aria-label="${esc(T(SWN[c]))}" title="${esc(T(SWN[c]))}"></button>`).join("")}<input type="color" data-${name}-own value="${/^#\w{6}$/.test(cur)?cur:"#1C1B1A"}" aria-label="${esc(T("Your own colour"))}"></div>`};
const colours=(cur=S.col)=>`<div class="sv-cols">${C.COL.map(([n,h])=>`<button type="button" class="sv-col${cur.toUpperCase()===h?" on":""}" data-col="${h}" data-coln="${esc(n)}" style="--c:${h}" aria-pressed="${cur.toUpperCase()===h}"><span></span><small>${esc(T(n))}</small></button>`).join("")}<label class="sv-own"><input type="color" id="sv-own" value="${esc(cur)}"><span>${esc(T("Your own colour"))}</span></label></div>`;
/* one colour, or a colour for each part of a hoodie */
const partNote=()=>`<div class="ok low">${esc(T("A hoodie with coloured parts is cut and sewn for you. The minimum quantity and the price are usually higher than for one colour. We confirm both with you before you pay."))}</div>`;
function colourBox(x){const L=partsOf(x);if(!L.length)return colours();const on=!!S.parts;if(!L.some(p=>p[0]===partOn))partOn="b";
  return `<div class="seg pt-seg"><button type="button" data-pm="0" class="${on?"":"on"}" aria-pressed="${!on}">${esc(T("One colour"))}</button><button type="button" data-pm="1" class="${on?"on":""}" aria-pressed="${on}">${esc(T("Colour by part"))}</button></div>`+(!on?colours():
   `<h3>${esc(T("1. Choose a part"))}</h3><div class="pt-l">${L.map(([k,l])=>`<button type="button" data-pt="${k}" class="${partOn===k?"on":""}" aria-pressed="${partOn===k}"><i style="--c:${partCol(k)[0]}"></i><span><b>${esc(T(l))}</b><small>${esc(T(partCol(k)[1]))}</small></span></button>`).join("")}</div>
    <h3>${esc(T("2. Choose its colour"))}</h3>${colours(partCol(partOn)[0])}${x.pcs?"":`<h3>${esc(T("Ready combinations"))}</h3><div class="pt-c">${combos().map(([n],i)=>`<button type="button" data-combo="${i}"><canvas width="220" height="220"></canvas><small>${esc(T(n))}</small></button>`).join("")}</div>${partNote()}`}`)}
async function comboPics(){const l=$$("[data-combo]");if(!l.length)return;const pid=S.pid,s=await spec("front");if(!s||S.pid!==pid)return;for(const b of l){if(!b.isConnected)return;const c=comboOf(combos()[+b.dataset.combo][1]),o={w:220,h:220,view:fitView(s,220,220,s.box,1.06),col:c.col,parts:partHex(c.parts)},g=$("canvas",b).getContext("2d");g.clearRect(0,0,220,220);g.drawImage(SVK.draw(s,o),0,0);await new Promise(r=>setTimeout(r))}}
function setCol(h,n){if(S.parts&&S.tool==="col"&&partOn!=="b")S.parts=Object.assign({},S.parts,{[partOn]:[h,n]});else{if(S.parts)partsOf(it()).forEach(([k])=>{if(k!=="b"&&!S.parts[k])S.parts=Object.assign({},S.parts,{[k]:[S.col,S.colN]})});S.col=h;S.colN=n}}
function partMode(on){if(on===!!S.parts)return;if(on){S.parts={};partsOf(it()).forEach(([k])=>{if(k!=="b")S.parts[k]=[S.col,S.colN]});partOn="s";if(it().pcs)partOn="b";else if(!partsOf(it()).some(p=>p[0]==="s"))partOn="h"}else S.parts=null;commit();panel();side();redraw()}
function panel(){const p=$("#sv-panel");if(!p)return;const x=it();if(S.tool==="des"&&S.tab==="p")S.tool="pat";if(S.tool==="pat")S.tab="p";if(!toolsOf(x).some(t=>t[0]===S.tool)){S.tool="des";if(S.tab==="p")S.tab="g"}const k=S.tool;$$(".ds-rail [data-tool]").forEach(b=>{const on=b.dataset.tool===k;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  if(k==="des"||k==="pat"){const cs=catsOf(pool());if(S.cat&&!cs.includes(S.cat))S.cat="";
    p.innerHTML=`<h2>${esc(T(k==="pat"?"All-over print":"Designs"))}</h2>${k==="pat"?"":`<div class="ds-tabs" role="tablist">${TABS.map(([t,l])=>`<button type="button" role="tab" data-tab="${t}" aria-selected="${S.tab===t}" class="${S.tab===t?"on":""}">${esc(T(l))}</button>`).join("")}</div>`}${S.tab==="p"&&canAop(x)?cutBox():""}
     <input type="search" id="sv-dq" class="ds-s" value="${esc(query)}" placeholder="${esc(T(S.tab==="p"?"Search patterns":"Search designs"))}" aria-label="${esc(T("Search designs"))}">
     <div class="ds-ch"><button type="button" data-cat="" class="${S.cat?"":"on"}">${esc(T("All"))}</button>${cs.map(c=>`<button type="button" data-cat="${esc(c)}" class="${S.cat===c?"on":""}">${esc(T(DES.cats[c]))}</button>`).join("")}</div>
     ${S.tab==="p"&&!canAop(x)?`<p class="sv-note">${esc(T("On this product a pattern fills the print area only."))}</p>`:""}<div id="sv-grid">${gridHtml()}</div>`;shown=60;wireGrid();const on=$(".ds-ch .on",p);if(on&&phone())on.scrollIntoView({block:"nearest",inline:"center"})}
  else if(k==="text")p.innerHTML=`<h2>${esc(T("Text"))}</h2><label class="sv-lab" for="sv-tx">${esc(T("Your text"))}</label><textarea id="sv-tx" rows="2" placeholder="${esc(T("Type any sentence, in English or Arabic"))}"></textarea>
    <p class="sv-lab">${esc(T("Font"))}</p><div class="sv-fonts">${FONTS.map(([f,l])=>`<button type="button" data-font="${f}" class="${tfont===f?"on":""}" style="font-family:'${f}'">${esc(T(l))}</button>`).join("")}</div>
    <p class="sv-lab">${esc(T("Style"))}</p><div class="sv-tsty">${TSTY.map(([n],i)=>`<button type="button" data-tsty="${i}" class="${tsty===i?"on":""}">${esc(T(n))}</button>`).join("")}</div>
    <p class="sv-lab">${esc(T("Colour"))}</p>${swatches("tcol",tcol||autoCol())}<button type="button" class="sv-btn wide" data-act="addtext">${esc(T("Add text"))}</button>
    <h3>${esc(T("Need an idea?"))}</h3><div class="ds-ch wrap">${IDEAS.map(i=>`<button type="button" data-idea="${esc(i)}">${esc(i)}</button>`).join("")}</div>
    ${x.t==="top"&&!isSet(x)?`<h3>${esc(T("Ready layouts"))}</h3><div class="sv-tpls">${TPL.map((t,i)=>`<button type="button" data-tpl="${i}"><b>${esc(T(t.n))}</b><small>${esc(T(t.d))}</small></button>`).join("")}</div>`:""}`;
  else if(k==="names"){const fr=DES.list.filter(d=>d.kind==="n");p.innerHTML=`<h2>${esc(T("Names"))}</h2><label class="sv-lab" for="sv-nm">${esc(T("Name"))}</label><input id="sv-nm" type="text" maxlength="24" value="${esc(nameTx)}" placeholder="${esc(T("e.g. Laila or ليلى"))}">
    <p class="sv-lab">${esc(T("Press a style to add the name"))}</p><div class="sv-nstyles">${NST.map((s,i)=>`<button type="button" data-nst="${i}"><span style="font-family:'${s.f}';color:${s.c==="#FFFFFF"?"#1C1B1A":s.c}">${esc(s.demo)}</span><small>${esc(T(s.n))}</small></button>`).join("")}</div>
    <h3>${esc(T("Name frames"))}</h3><p class="sv-note">${esc(T("Your name goes inside the frame."))}</p><div class="ds-g">${fr.map(d=>`<button type="button" data-frame="${d.key}" class="g" aria-label="${esc(nameOf(d))}"><img alt="" data-dt="${d.key}" width="100" height="100"></button>`).join("")}</div>
    <p class="sv-note">${esc(T("Team order? Add a list of names at the Sizes step. We print each name on its own piece."))}</p>`;wireGrid()}
  else if(k==="up")upPanel(p,x);
  else if(k==="emb")embPanel(p,x);
  else if(k==="acc")accPanel(p,x);
  else if(k==="belt")p.innerHTML=`<h2>${esc(T("Belt"))}</h2><p class="sv-note">${esc(T("A wide belt over the waist: plain, with a pattern or embroidered."))}</p>${beltBox()}`,$$("[data-bt=pick] img",p).forEach(im=>DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{}));
  else if(k==="col")p.innerHTML=`<h2>${esc(T("Colour"))}</h2>${colourBox(x)+(S.aop?`<p class="sv-note">${esc(T("The pattern covers the colour. The plain parts use this colour."))}</p>`:`<p class="sv-note">${esc(T("Colours are dyed to match. We send a colour swatch with your sample."))}</p>`)}`;
  else{const mats=matsFor(x,C.MAT[rules(x).mat]||[]);p.innerHTML=`<h2>${esc(T(isCloth(x)?"Fabric and material":"Material"))}</h2><p class="sv-note">${esc(T(isCloth(x)?"Press a fabric to see it on the product.":"Press a material to see it on the product."))}</p><div class="sv-mats">${mats.map(m=>`<button type="button" class="sv-mat${S.mat===m.id?" on":""}" data-mat="${m.id}" aria-pressed="${S.mat===m.id}">${photoKey(m.ph)?`<img alt="" src="${esc(photoKey(m.ph))}" width="64" height="64">`:`<span class="sv-noph"></span>`}<span><b>${esc(T(m.n))}</b><small>${esc(T(m.a))}</small></span></button>`).join("")}</div>`;comboPics();
    Promise.all(["Clothing",MATCAT[rules(x).mat]].filter(Boolean).map(loadThumbs)).then(()=>$$(".sv-mat",p).forEach(b=>{const m=mats.find(q=>q.id===b.dataset.mat),s=m&&photoKey(m.ph),e=$(".sv-noph",b);if(s&&e)e.outerHTML=`<img alt="" src="${esc(s)}" width="64" height="64">`}))}}

/* ---------- embroidery: ready stitched designs, letters and borders ---------- */
const EMBL=[["d2_02_arabian_horse","n"],["d2_01_falcon_head","n"],["d2_84_hummingbird","n"],["d2_82_owl_on_branch","n"],["d3_74_tiger_head","n"],["d2_88_spread_eagle_wings","n"],["d2_87_flamingo","n"],["d6_42_camel_babouche_pop","a"],["d3_73_hand_with_rose","f"],["d2_34_sakura_tree_moon","f"],["eg1_01_blue_lotus","f"],["eg1_39_egyptian_cotton_branch","f"],["d2_03_dallah_coffee_pot","a"],["d2_08_mabkhara","a"],["d2_15_geometric_hamsa_hand","a"],["d2_83_elephant_mandala","n"],["eg1_42_bedouin_tatreez_medallion","a"],["d2_11_moroccan_lantern","a"],["d6_61_karakou_embroidery_gold_badge","a"],["eg1_08_winged_sun_disc","a"],["d3_85_anchor_with_rope","c"],["d3_86_compass_rose","c"],["d1_badge_college_crest","c"],["d1_badge_laurel","c"],["y1_32_collegiate_laurel_crest_chest","c"],["d3_77_cherry_pair","n"],["d3_80_broken_heart","c"],["d2_85_vintage_octopus","n"]];
const EMBG=[["f","Flowers"],["a","Heritage"],["n","Nature"],["c","Crests"],["l","Letters"],["b","Borders"]];let embG="f",embTx="",accG="p";
const ELET=[["Gold serif","Playfair Display",METAL[0],700],["Varsity","Bebas Neue","#C92A0F",400,"#FFFFFF"],["Script","Pacifico","#26345E",400],["Arabic gold","Amiri",METAL[0],700],["Kufi","Reem Kufi","#2F5240",700],["Silver block","Bebas Neue",METAL[1],400],["Rose script","Pacifico",METAL[2],400],["Arabic modern","Cairo","#7A2433",800]];
const thumbKeep={};
async function embThumb(k,st){const id=k+(st||"");if(thumbKeep[id])return thumbKeep[id];const mo=MOT.by[k],im=await img(mo?MOT.svg(k):await DES.thumb(k));if(!im)return "";const N=208,c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d",{willReadFrequently:true}),q=Math.min(190/im.naturalWidth,190/im.naturalHeight),w=im.naturalWidth*q,h=im.naturalHeight*q;g.drawImage(im,(N-w)/2,(N-h)/2,w,h);const E=Stitch.run(c,0,0,N,N,{st:st||mo&&mo[3]||"satin",n:9,cm:30,metal:METAL});if(!E)return "";const o=document.createElement("canvas");o.width=o.height=N;const t=o.getContext("2d");t.shadowColor="rgba(0,0,0,.4)";t.shadowBlur=3;t.shadowOffsetY=2;t.drawImage(E.cv,0,0);return thumbKeep[id]=o.toDataURL("image/webp",.9)}
/* the borders are shown as they are sewn */
const EBC=["#C9A24B","#A82036","#1F6E54","#24407F","#B8763A","#8E2F4F","#2D8C8C"],ebPic={};
function borderPics(r){$$("[data-ebp]",r).forEach(async(e,n)=>{const k=e.dataset.ebp;if(!ebPic[k]){const m=await img(borderSvg(k,12,3));if(!m)return;const c=document.createElement("canvas");c.width=480;c.height=96;const g=c.getContext("2d",{willReadFrequently:true});const z=Math.min(480/(m.naturalWidth||480),96/(m.naturalHeight||96)),w=(m.naturalWidth||480)*z,h=(m.naturalHeight||96)*z;g.drawImage(m,(480-w)/2,(96-h)/2,w,h);g.globalCompositeOperation="source-in";g.fillStyle=EBC[n%EBC.length];g.fillRect(0,0,480,96);const E=Stitch.run(c,0,0,480,96,{st:"satin",n:2,cm:40,metal:METAL});ebPic[k]=E?E.cv.toDataURL():c.toDataURL()}e.src=ebPic[k]})}
const letterPic=(l,tx)=>{const c=document.createElement("canvas");c.width=300;c.height=130;const g=c.getContext("2d",{willReadFrequently:true});let z=92;g.textAlign="center";g.textBaseline="middle";const f=()=>{g.font=`${l[3]} ${z}px '${l[1]}'`};f();while(z>18&&g.measureText(tx).width>264){z-=4;f()}if(l[4]){g.strokeStyle=l[4];g.lineWidth=12;g.lineJoin="round";g.strokeText(tx,150,68)}g.fillStyle=l[2];g.fillText(tx,150,68);const E=Stitch.run(c,0,0,300,130,{st:"satin",n:4,cm:34,metal:METAL});if(!E)return "";const o=document.createElement("canvas");o.width=300;o.height=130;const t=o.getContext("2d");t.shadowColor="rgba(0,0,0,.4)";t.shadowBlur=3;t.shadowOffsetY=2;t.drawImage(E.cv,0,0);return o.toDataURL("image/webp",.9)};
const isAr=t=>/[\u0600-\u06FF]/.test(t);
function embPanel(p,x){const strips=areaList().filter(a=>/^[tb]?(ol|or|lk|rk|hm|bh|ls|rs|lo|ro|nk|wb)$/.test(a.id));if(embG==="b"&&!strips.length)embG="f";
  p.innerHTML=`<h2>${esc(T("Embroidery"))}</h2><p class="sv-note">${esc(T("Stitched with real thread. Choose a design, then change the stitch and every thread colour."))}</p>
   <div class="eg" role="tablist">${EMBG.filter(g=>g[0]!=="b"||strips.length).map(([k,l])=>`<button type="button" role="tab" data-eg="${k}" aria-selected="${embG===k}" class="${embG===k?"on":""}">${esc(T(l))}</button>`).join("")}</div>
   ${embG==="l"?`<label class="sv-lab" for="sv-etxt">${esc(T("Name, initials or a few words"))}</label><input id="sv-etxt" type="text" maxlength="28" value="${esc(embTx)}" placeholder="${esc(T("e.g. Laila or ليلى"))}"><p class="sv-lab">${esc(T("Press a style to stitch it"))}</p><div class="el" id="sv-el"></div>`
    :embG==="b"?`<div class="eb">${BORDERS.map(([k,l])=>`<button type="button" data-ebd="${k}"><img alt="" data-ebp="${k}"><span>${esc(T(l))}</span></button>`).join("")}</div>`
    :`<div class="ds-g emg">${MOT.list.filter(m=>m[2]===embG).map(m=>`<button type="button" class="g" data-mot="${m[0]}" aria-label="${esc(T(m[1]))}" title="${esc(T(m[1]))}"><img alt=""></button>`).join("")}${EMBL.filter(e=>e[1]===embG&&DES.by[e[0]]).map(([k])=>`<button type="button" class="g" data-emd="${k}" aria-label="${esc(nameOf(DES.by[k]))}"><img alt=""></button>`).join("")}</div><p class="sv-note">${esc(T("Any design or logo can become embroidery: add it, then press Turn it into embroidery."))}</p>`}`;
  if(embG==="l")embLetters();else if(embG==="b")borderPics(p);else(async()=>{for(const b of $$(".emg button",p)){if(!b.isConnected)return;const s=await embThumb(b.dataset.mot||b.dataset.emd).catch(()=>"");if(s)$("img",b).src=s;await new Promise(r=>setTimeout(r,0))}})()}
async function embLetters(){const e=$("#sv-el");if(!e)return;const tx=embTx.trim();await Promise.all(ELET.map(l=>fontReady(l[1])));if(!e.isConnected||tx!==embTx.trim())return;e.innerHTML=ELET.map((l,i)=>[l,i,tx||(/^(Amiri|Reem Kufi|Cairo)$/.test(l[1])?"ليلى":"Laila")]).map(([l,i,t])=>`<button type="button" data-elt="${i}"><img alt="" src="${letterPic(l,t)}"><small>${esc(T(l[0]))}</small></button>`).join("")}
const embPlace=()=>{const a=areaById(S.area);if(!a||a.full){const n=areaList().find(q=>!q.full);if(n)S.area=n.id}};
async function toEmb(st){embPlace();const id=S.area,a=areaById(id),vw=isSleeve(id)?id:a.v;if(curView!==vw&&sideOf(curView)!==a.v){await openView(vw);S.area=id}if(!isEmb(S.meth[id]))setMeth(id,"embroidery");S.emb=S.emb||{};if(!artIn(id).filter(o=>!o.acc).length)S.emb[id]=st?{st}:{};else if(embOf(id).col)S.emb[id]=Object.assign(embOf(id),{col:""})}
async function addMotif(k){const m=MOT.by[k];if(/^yoke/.test(k)){if(areaById("nk")&&!artIn("nk").length)S.area="nk";else if(C.OPENT[S.pid]&&areaById("ff"))S.area="ff"}await toEmb(m[3]);const o=await new Promise(r=>fabric.Image.fromURL(MOT.svg(k),r));await place(o,"gfx",.95,{mk:k,srcW:4096});if(/^yoke/.test(k)&&S.area==="nk"&&artIn("nk").length===1){const F=frame(areaById("nk"),sp0);o.top=F.y-F.h*F.u/2+o.getScaledHeight()/2;o.setCoords();commit();redraw()}}
async function addLetter(i){const t=embTx.trim();if(!t){$("#sv-etxt").focus();toast(T("Type a name first"));return}const l=ELET[i];await fontReady(l[1]);await toEmb();const o=new fabric.IText(t,Object.assign({fontFamily:l[1],fontSize:80,fontWeight:String(l[3]),fill:l[2],textAlign:"center"},l[4]?{stroke:l[4],strokeWidth:9,paintFirst:"stroke",strokeLineJoin:"round"}:{}));await place(o,"text",.85)}

/* ---------- accessories ---------- */
const accPic=q=>ACC.draw(q[0],q[1],q[2],q[3],q[4]).toDataURL("image/webp",.92);
/* the real size in cm: a line follows the whole edge, a single piece keeps its own size */
function accSize(o){const a=areaById(o.area),F=frame(a,sp0),q=o.acc,l=ACC.by[q[0]],w=(q[4]?q[3]:q[2]),k=l[2]==="row"?1:Math.min(1,F.w*1.1/q[2],F.h*1.25/q[3]);o.scaleX=o.scaleY=w*k*F.u/o.width;o.setCoords()}
async function addAcc(k){const l=ACC.by[k];embPlace();const id=S.area,a=areaById(id),vw=isSleeve(id)?id:a.v;if(curView!==vw&&sideOf(curView)!==a.v){await openView(vw);S.area=id}const F=frame(a,sp0),up=l[2]==="row"&&F.h>F.w*2,q=l[2]==="row"?[k,l[4],Math.round((up?F.h:F.w)*10)/10,l[3],up?1:0]:[k,l[4],l[3][0],l[3][1],0];
  const o=await new Promise(r=>fabric.Image.fromURL(accPic(q),r));await place(o,"acc",.6,{acc:q,srcW:4096});accSize(o);
  if(l[2]==="row"&&!artIn(id).some(b=>b!==o&&b.acc)&&artIn(id).length<2&&!up&&/^(ff|bf|cc)$/.test(id)){o.top=F.y-F.h*F.u*.42;o.left=F.x}o.setCoords();commit();redraw();side()}
async function accCol(c){const o=sel();if(!o||!o.acc)return;const q=o.acc.slice();q[1]=c;const im=await img(accPic(q)),w=o.getScaledWidth();o.setElement(im);o.scaleX=o.scaleY=w/o.width;o.acc=q;o.setCoords();commit();redraw();side()}
const accThumb={};
function accPanel(p,x){p.innerHTML=`<h2>${esc(T("Accessories"))}</h2><p class="sv-note">${esc(T("Sewn on by hand after printing or embroidery. Add as many as you like, then move each one."))}</p>
   <div class="eg" role="tablist">${ACC.groups.map(([k,l])=>`<button type="button" role="tab" data-ag="${k}" aria-selected="${accG===k}" class="${accG===k?"on":""}">${esc(T(l))}</button>`).join("")}</div>
   <div class="ac">${ACC.list.filter(l=>l[5]===accG).map(l=>`<button type="button" data-acc="${l[0]}" class="${l[2]}"><img alt="" src="${accThumb[l[0]]=accThumb[l[0]]||(()=>{const q=l[2]==="row"?[14,l[3]]:l[3];return ACC.draw(l[0],l[4],q[0],q[1]).toDataURL("image/webp",.9)})()}"><span><b>${esc(T(l[1]))}</b><small>${esc(T(l[2]==="row"?"Follows the edge":"Single piece"))}</small></span></button>`).join("")}</div>`}
const accOf=()=>allObjs().filter(o=>o.acc),accNames=()=>{const n={};accOf().forEach(o=>{n[o.acc[0]]=(n[o.acc[0]]||0)+1});return Object.entries(n).map(([k,c])=>esc(T(ACC.by[k][1]))+(c>1?` <span data-noi18n>× ${c}</span>`:"")).join(document.documentElement.dir==="rtl"?"، ":", ")};

/* ---------- adding things ---------- */
let fontReady=f=>document.fonts&&document.fonts.load?document.fonts.load("40px '"+f+"'").catch(()=>{}):Promise.resolve();
async function pick(key){const d=DES.by[key];if(!d)return;if(beltPick&&d.kind==="p"&&beltOn()){busy(key,true);await beltSet({mode:"pat",key});busy(key,false);$$(".ds-g button[data-des]").forEach(b=>b.classList.toggle("on",b.dataset.des===key));return}if(d.kind==="p"){if(canAop(it()))return setAop(key);return patch(key)}
  busy(key,true);let s="";try{s=await DES.full(key)}catch(e){}busy(key,false);if(!s){toast(T("This design did not load. Please try again."));return}
  fabric.Image.fromURL(s,o=>{if(o&&o.width)place(o,"gfx",/ff|bf/.test(S.area)?.92:.95,{dk:key,srcW:4096})})}
function busy(k,on){const b=$(`[data-des="${k}"],[data-frame="${k}"]`);if(b)b.classList.toggle("wait",on)}
let aopWhere="all",cutOn="fl"; /* where the next pattern goes: all, body, sleeves, or cuts (one cut at a time) */
const aopAt=()=>!S.aop?"":S.aop.cuts?"cuts":S.aop.sleeves===false?"body":S.aop.body===false?"sleeves":"all";
const cutsOn=()=>aopWhere==="cuts"&&cutsOf(it()).length>0;
const AOPL={all:"All-over print",body:"Pattern on the body only",sleeves:"Pattern on the sleeves only",cuts:"A different pattern on each part"};
const aopCuts=()=>it().pcs?"A different pattern on each piece":AOPL.cuts,aopTxt=()=>aopAt()==="cuts"?aopCuts():AOPL[aopAt()];
/* choose where the pattern goes, above the pattern library */
function cutBox(){if(beltPick&&beltOn())return `<div class="ct blt-t"><h3>${esc(T("Pattern for the belt"))}</h3><p class="sm">${esc(T("Press a pattern below. It goes on the belt only."))}</p><button type="button" class="sv-btn wide" data-bt="done">${esc(T("Done"))}</button></div>`;const L=cutsOf(it());if(L.length&&!L.some(c=>c[0]===cutOn))cutOn=L[0][0];const at=S.aop?aopAt():aopWhere,sl=L.some(c=>c[0]==="ls"||c[0]==="rs")||sleeves().length;if(!L.length&&!sl)return "";
  const m=[["all","Everywhere"]].concat(sl?[["body","Body only"],["sleeves","Sleeves only"]]:[],L.length?[["cuts",it().pcs?"Each piece":"Each part"]]:[]);
  return `<div class="ct"><h3>${esc(T("Where the pattern goes"))}</h3><div class="seg ct-m">${m.map(([w,l])=>`<button type="button" data-aopgo="${w}" class="${at===w?"on":""}" aria-pressed="${at===w}">${esc(T(l))}</button>`).join("")}</div>${at==="cuts"&&L.length?`<div class="ct-l">${L.map(([k,l])=>{const q=cutKey(k),d=DES.by[q];return `<button type="button" data-cut="${k}" class="${cutOn===k?"on":""}" aria-pressed="${cutOn===k}">${d?`<img alt="" data-dt="${q}" width="40" height="40">`:`<i style="--c:${esc(S.parts&&/^[hpr]$/.test(k)?partCol(k)[0]:S.parts&&/s$/.test(k)?partCol("s")[0]:S.col)}"></i>`}<span><b>${esc(T(l))}</b><small>${esc(T(d?"Pattern":"Plain"))}</small></span></button>`}).join("")}</div><p class="sv-note">${esc(T(it().pcs?"Choose a piece, then press a pattern below. Every piece can have its own pattern.":"Choose a part, then press a pattern below. The parts are printed one by one and sewn together."))}</p>${cutKey(cutOn)?`<button type="button" class="sv-btn ghost wide" data-act="cutoff">${esc(T("Make this part plain"))}</button>`:""}`:""}</div>`}
const allCuts=()=>Object.fromEntries(cutsOf(it()).map(([k])=>[k,cutKey(k)]));
function goAop(w){beltPick=0;aopWhere=w;if(S.aop){if(w==="cuts")S.aop.cuts=allCuts();else{S.aop.sleeves=w!=="body";S.aop.body=w!=="sleeves";delete S.aop.cuts}commit();readyAop().then(redraw)}if(w==="cuts"&&!cutsOf(it()).some(c=>c[0]===cutOn))cutOn=cutsOf(it())[0][0];if(fc)fc.discardActiveObject();S.tool="des";S.tab="p";S.cat="";save();document.body.dataset.toolFirst=1;panel();side();const p=$("#sv-panel");p.scrollTop=0;if(phone()){const st=$(".ds-st");scrollTo(0,Math.max(0,p.getBoundingClientRect().top+scrollY-56-(st?st.offsetHeight:0)))}if(!S.aop)toast(T(w==="sleeves"?"Now choose a pattern for the sleeves.":w==="cuts"?"Choose a part, then its pattern.":"Now choose a pattern."))}
async function setAop(key){busy(key,true);
  if(cutsOn()){const c=allCuts();c[cutOn]=key;S.aop={key:Object.values(c).includes(S.aop&&S.aop.key)?S.aop.key:key,cm:(S.aop&&S.aop.cm)||aopCm0(),cuts:c}}
  else S.aop={key,cm:(S.aop&&S.aop.cm)||aopCm0(),sleeves:S.aop?S.aop.sleeves:aopWhere!=="body",body:S.aop?S.aop.body:aopWhere!=="sleeves"};
  polyFor();if(fc)fc.discardActiveObject();try{await readyAop()}catch(e){}busy(key,false);commit();$$(".ds-g button").forEach(b=>b.classList.toggle("on",b.dataset.des===key));reCut();guides();side();redraw()}
function reCut(){const e=$(".ct");if(!e)return;e.outerHTML=cutBox();$$(".ct img[data-dt]").forEach(im=>DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{}))}
function patchObj(im,w,h,pcm){const p=new fabric.Pattern({source:im,repeat:"repeat"});const k=pcm/im.naturalWidth;p.patternTransform=[k,0,0,k,0,0];return new fabric.Rect({width:w,height:h,fill:p,objectCaching:false})}
async function patch(key){busy(key,true);const s=await DES.full(key).catch(()=>"");busy(key,false);const im=await img(s);if(!im)return;const a=areaById(S.area);if(!sp0)return;const F=frame(a,sp0);place(patchObj(im,F.w*F.u,F.h*F.u,F.w*F.u*.6),"patch",1,{dk:key,pcm:F.w*F.u*.6})}
const pFont=t=>TEE()?teeFont(t,tfont):tfont,pSty=t=>TEE()?teeSty(t):TSTY[tsty][1];
function addText(txt,opt){const o=new fabric.IText(txt,Object.assign({fontFamily:pFont(txt),fontSize:80,fill:tcol||autoCol(),textAlign:"center"},isEmb(S.meth[S.area])?{fontWeight:"700"}:{},pSty(txt),opt||{}));if(opt&&opt.fill==="#1C1B1A"&&autoCol()==="#FFFFFF")o.set("fill","#FFFFFF");if(TSTY[tsty][0]==="Outline"&&autoCol()==="#FFFFFF")o.set("stroke","#FFFFFF");if(!tcol&&!(pSty(txt).fill)&&!(opt&&opt.fill))o.au=1;return place(o,"text",.85)}
/* the words appear on the product while the person types. txNow = the text that the box is writing */
let txNow=null,typing=false,txWait=null;
const txLive=()=>txNow&&Object.values(live).some(l=>Array.isArray(l)&&l.includes(txNow))?txNow:txNow=null;
let txBtn=()=>{const b=$('[data-act="addtext"]');if(b)b.textContent=T(txLive()?"Add another text":"Add text")};
async function typeText(){const e=$("#sv-tx");if(!e||S.step!==1)return;if(typing){txWait=1;return}typing=true;
  try{do{txWait=null;const v=e.value.trimEnd(),o=txLive();
    if(!v){if(o){txNow=null;drop(o)}}
    else if(!o){await fontReady(pFont(v));await fontReady(pSty(v).fontFamily||"Cairo");await addText(v);const c=fc&&fc.getActiveObject();if(c&&c.kind==="text"&&c.text===v)txNow=c}
    else if(o.text!==v){const f=pSty(v).fontFamily||pFont(v);if(TEE()&&o.fontFamily!==f){await fontReady(f);o.set("fontFamily",f)}o.set("text",v);refit(o);redraw();const t=$("#sv-etx");if(t)t.value=v;clearTimeout(typeText.t);typeText.t=setTimeout(commit,400)}
  }while(txWait)}finally{typing=false}txBtn()}
/* keeps a text inside its place while it grows */
function refit(o){const a=areaById(o.area);if(!a||!sp0||a.v!==sideOf(curView))return;const F=frame(a,sp0),lg=/^b?[lr]f$/.test(a.id);if(lg&&o===txNow&&o.width>o.height*1.6&&!turned(o,F))o.set("angle",F.ang-90);const t=turned(o,F),w=o.getScaledWidth(),h=o.getScaledHeight();o.hMax=o.hMax||Math.max(h,1);const k=Math.min((t?F.h:F.w)*F.u*.92/w,Math.max(1,Math.min((t?F.w:F.h*.5)*F.u*.9,o.hMax)/h));o.scaleX*=k;o.scaleY*=k;if(lg)legFit(o,a,F);o.setCoords()}
/* font, style and colour chosen in the text panel change the text that was just typed */
async function reText(){const o=txLive()||(sel()&&sel().kind==="text"?sel():null);if(!o)return;const st=[TSTY[tsty][0],pSty(o.text)],s=Object.assign({stroke:null,strokeWidth:0,shadow:null,charSpacing:0,paintFirst:"fill",fontWeight:"normal",fontFamily:pFont(o.text),fill:tcol||autoCol()},st[1]);if(st[0]==="Outline")s.stroke=tcol||autoCol();else if(tcol)s.fill=tcol;if(typeof s.shadow==="string")s.shadow=new fabric.Shadow(s.shadow);await fontReady(s.fontFamily);o.au=!tcol&&!st[1].fill?1:0;o.styles={};o.set(s);if(o.initDimensions)o.initDimensions();refit(o);redraw();commit()}
let nameTx="";
async function addName(i){const nm=nameTx.trim();if(!nm){$("#sv-nm").focus();toast(T("Type a name first"));return}const s=NST[i];await fontReady(s.f);
  const t=new fabric.Text(s.up?nm.toUpperCase():nm,Object.assign({fontFamily:s.f,fontSize:90,fill:s.c==="#1C1B1A"?autoCol():s.c},s.o||{}));let o=t;
  if(s.frame){const w=t.width+80,h=t.height+50,fr=new fabric.Rect(Object.assign({width:w,height:h,rx:h/2,ry:h/2,originX:"center",originY:"center"},s.frame==="badge"?{fill:"#1C1B1A"}:{fill:"rgba(0,0,0,0)",stroke:"#B8902F",strokeWidth:6})),bar=s.frame==="cartouche"?new fabric.Rect({width:10,height:h,fill:"#B8902F",left:w/2+12,originX:"center",originY:"center"}):null;t.set({originX:"center",originY:"center"});o=new fabric.Group(bar?[fr,bar,t]:[fr,t])}
  place(o,"name",.8)}
/* a name inside one of the drawn frames: the text fills the empty middle */
async function addFrame(key){const nm=nameTx.trim();if(!nm){$("#sv-nm").focus();toast(T("Type a name first"));return}busy(key,true);const s=await DES.full(key).catch(()=>"");busy(key,false);const im=await img(s);if(!im)return;const arab=/[\u0600-\u06ff]/.test(nm),f=arab?"Amiri":/cart_|gold|floral|roses|deco/.test(key)?"Playfair Display":"Bebas Neue";await fontReady(f);
  const h=hole(im),light=(DES.by[key].fl||"").includes("d");const vert=/_v_/.test(key);const t=new fabric.Text(vert&&!arab?nm.toUpperCase().split("").join("\n"):nm,{fontFamily:f,fontSize:100,fontWeight:arab?"bold":"normal",fill:h.fill||(autoCol()),textAlign:"center",lineHeight:.95,originX:"center",originY:"center"});
  const k=Math.min(h.w/t.width,h.h/t.height)*.86;t.set({scaleX:k,scaleY:k,left:h.x-im.naturalWidth/2,top:h.y-im.naturalHeight/2});const pic=new fabric.Image(im,{originX:"center",originY:"center",left:0,top:0});
  const c=document.createElement("canvas"),z=2;c.width=im.naturalWidth*z;c.height=im.naturalHeight*z;const g=c.getContext("2d");g.scale(z,z);g.drawImage(im,0,0);g.translate(im.naturalWidth/2,im.naturalHeight/2);t.objectCaching=false;t.render(g);
  const id="f"+Date.now(),uri=c.toDataURL("image/webp",.92);await UP.put(id,uri);fabric.Image.fromURL(uri,o=>place(o,"name",.9,{up:id,srcW:4096}))}
/* biggest empty box around the middle of a frame drawing */
function hole(im){const W=im.naturalWidth,H=im.naturalHeight,c=document.createElement("canvas"),n=120;c.width=n;c.height=Math.round(n*H/W);const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(im,0,0,c.width,c.height);const h=c.height,d=g.getImageData(0,0,n,h).data,mid=((h>>1)*n+(n>>1))*4,A=[d[mid],d[mid+1],d[mid+2],d[mid+3]];
  const same=(x,y)=>{const i=(y*n+x)*4;return A[3]<60?d[i+3]<60:d[i+3]>60&&Math.abs(d[i]-A[0])+Math.abs(d[i+1]-A[1])+Math.abs(d[i+2]-A[2])<70};let x0=n>>1,x1=x0,y0=h>>1,y1=y0,go=true;const okc=(x,a,b)=>{if(x<1||x>n-2)return false;let k=0;for(let y=a;y<=b;y++)if(!same(x,y))k++;return k<=(b-a)*.04},okr=(y,a,b)=>{if(y<1||y>h-2)return false;let k=0;for(let x=a;x<=b;x++)if(!same(x,y))k++;return k<=(b-a)*.04};
  while(go){go=false;if(okc(x0-1,y0,y1)){x0--;go=true}if(okc(x1+1,y0,y1)){x1++;go=true}if(okr(y0-1,x0,x1)){y0--;go=true}if(okr(y1+1,x0,x1)){y1++;go=true}}
  let w=(x1-x0)/n*W,hh=(y1-y0)/h*H;if(w<W*.2||hh<H*.08){x0=n*.2;x1=n*.8;y0=h*.35;y1=h*.65;w=W*.6;hh=H*.3}
  return {x:(x0+x1)/2/n*W,y:(y0+y1)/2/h*H,w,h:hh,fill:A[3]<60?"":(A[0]*.3+A[1]*.59+A[2]*.11)<130?"#FFFFFF":"#1C1B1A"}}
/* ---- the client's own files: a logo, a finished print file, or a picture of a finished product ---- */
let upOk=0,upBusy="";
const UPK=[["logo","My logo","A logo or a small drawing. We take away the plain background and put it on the product.",'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500l1.400 3 3.300.400-2.400 2.200.600 3.300-2.900-1.600-2.900 1.600.600-3.300-2.400-2.200 3.300-.400z"/>'],["art","My finished design","A print file that is ready. It fills the whole print area. A PDF with two pages goes on the front and the back.",'<path d="M5 3h10l4 4v14H5zM15 3v4h4M8 17l3-4 2 2.500 1.500-2L17 17z"/>'],["ref","A photo of a design I like","A photo you took of a product or a person, or a mockup. Mark the design and see it on your product. Our team then redraws it clean for print.",'<path d="M8 4L3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 01-8 0z"/>']];
function upPanel(p){p.innerHTML=`<h2>${esc(T("Upload your design"))}</h2><p class="sv-note">${esc(T("Choose what you have. You see it on the product right away."))}</p><label class="sv-chk"><input type="checkbox" id="sv-rights"${upOk?" checked":""}> ${esc(T("I own this artwork or have the right to print it"))}</label>
  <div class="up-k">${UPK.map(([k,n,d,i])=>`<label data-upk="${k}" class="${upBusy===k?"busy":""}"><input type="file" data-upf="${k}" accept="${k==="ref"?"image/png,image/jpeg,image/webp,application/pdf":UPL.ACCEPT}"><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg><span><b>${esc(T(n))}</b><small>${esc(T(upBusy===k?"Opening your file…":d))}</small></span></label>`).join("")}</div>
  ${refs().length?`<h3>${esc(T("Pictures kept with your order"))}</h3><div class="up-r">${refs().map((q,i)=>`<div><img alt="" data-upi="${q.id}"><button type="button" class="sv-btn" data-upcut="${i}">${esc(T("Cut the design out and try it on"))}</button><button type="button" class="sv-link" data-updel="${i}">${esc(T("Remove"))}</button></div>`).join("")}</div>`:""}
  <p class="sv-note">${esc(T("PDF, AI, SVG, PNG, JPG or WebP. For a Photoshop file, save it as PNG first."))}</p><p class="sv-note">${esc(T("We do not copy famous brand logos or characters. We can make a new design in the same mood."))}</p><p class="sv-note">${esc(T("For a sharp print, use at least 300 dpi at print size. We check every file before printing."))}</p>
  ${S.pid&&usedAreas(1).length?`<button type="button" class="sv-btn ghost wide" data-act="next">${esc(T("See it on the finished product"))}</button>`:""}`;upPics(p)}
const refs=()=>S.refs||[];
const upPics=r=>$$("[data-upi]",r).forEach(i=>UP.get(i.dataset.upi).then(s=>{if(s)i.src=s}));
const upRight=()=>{if(upOk)return true;toast(T("Please tick the box to confirm you have the right to print this artwork"));const b=$("#sv-rights");if(b){b.focus();b.closest("label").classList.add("need")}return false};
let upN=0;const keepUp=async q=>{const id="u"+Date.now()+"_"+(++upN);await UP.put(id,q.src);return id};
const upObj=q=>new Promise(a=>fabric.Image.fromURL(q.src,a));
/* the big print area of a side */
const bigArea=v=>{const l=areaList().filter(a=>a.v===v&&!/^b?wl$/.test(a.id));return l.find(a=>a.id==="lp")||l.find(a=>/^t?(ff|bf)$/.test(a.id))||l.find(a=>/^b?lf$/.test(a.id))||l.slice().sort((a,b)=>(b.r[2]-b.r[0])*(b.r[3]-b.r[1])-(a.r[2]-a.r[0])*(a.r[3]-a.r[1]))[0]};
async function upload(file,k){if(!file||upBusy||!upRight())return;k=k||"logo";const pid=S.pid;upBusy=k;panel();let l=null;
  try{l=await UPL.read(file,k==="ref"?"":k==="logo"?"all":"edge")}catch(e){}
  upBusy="";if(S.pid!==pid||S.step!==1)return;if(!l||!l.length){panel();toast(T(/\.(psd|eps|cdr|tiff?|heic)$/i.test(file.name)?"We cannot open this kind of file here. Save it as PNG or PDF, then try again.":"We cannot open this file. Use PDF, PNG, JPG, WebP or SVG."));return}
  if(k==="ref"){S.refs=refs().concat({id:await keepUp(l[0]),n:file.name.slice(0,60)}).slice(-4);save();panel();toast(T("Picture kept with your order"));if(S.pid===pid)upCut(refs().length-1);return}
  const sides=k==="art"?[...new Set([sideOf(curView)].concat(l.length>1?viewsOf(it()).map(v=>v[0]).filter(v=>!isSleeve(v)&&v!==sideOf(curView)):[]))]:[""];
  for(let i=0;i<Math.min(l.length,sides.length);i++){if(sides[i]){const a=bigArea(sides[i]);if(!a)continue;S.area=a.id}await place(await upObj(l[i]),"image",sides[i]?.98:.8,{up:await keepUp(l[i]),srcW:l[i].w})}
  if(l.length>1&&sides.length>1){await openView(sides[0]);toast(T("Page 1 is on the front and page 2 is on the back"))}panel()}
/* takes the design out of a photo or a mockup and shows it on the real product */
async function upCut(i){const q=refs()[i],src=q&&await UP.get(q.id);if(!src)return;const c=await UPL.crop(src,T);if(!c||S.step!==1)return;const a=bigArea(sideOf(curView));if(a)S.area=a.id;await place(await upObj(c),"image",.9,{up:await keepUp(c),srcW:c.w,pv:1});panel()}
/* one clean picture for the box */
async function prep(file,rm,then){let l=null;try{l=await UPL.read(file,rm?"all":"")}catch(e){}if(!l||!l.length){toast(T("We cannot open this file. Use PDF, PNG, JPG, WebP or SVG."));return}then(await keepUp(l[0]),l[0].src,l[0].w)}
async function applyTpl(i){for(const [a0,txt,o] of TPL[i].f){const aid=/^(ff|cc)$/.test(a0)&&(C.OPENT[S.pid]||C.LAPEL.test(S.pid)||splitB(it()))?(["lp","lc","tlc"].find(k=>areaById(k)&&!artIn(k).length)||a0):a0;if(!areaById(aid))continue;S.area=aid;await fontReady(o.fontFamily);const q=tsty;tsty=0;await openView(areaById(aid).v);S.area=aid;await addText(txt,Object.assign({fill:"#1C1B1A"},o));tsty=q}
  await openView("front");toast(T("Layout added. Press any text to edit it."))}

/* ---------- right panel: only what matters for the thing you selected ---------- */
const methPhoto=m=>C.M[m][3]?"img/studio/"+m+".webp":photoKey(C.MPHOTO[m]);
function methBox(aid){const m=S.meth[aid]||defMeth(aid);return `<div><h3>${ico("meth")}${esc(T("Print method"))}</h3><div class="ds-m"><img alt="" src="${esc(methPhoto(m)||"")}" width="64" height="64"><div><b>${esc(T(C.M[m][0]))}</b><button type="button" class="sv-link" data-act="meth">${esc(T("Change method"))}</button></div></div></div>`}
function placeBox(cur){const o=sel(),mv=movedFrom&&o&&movedFrom.o===o&&movedFrom.from!==o.area&&areaById(movedFrom.from);
  return `<div class="pl-b"><h3>${ico("place")}${esc(T(o&&o.acc?"Where it goes":"Where to print"))}${manyPcs(it())?": "+esc(T((it().pcs.find(p=>p[0]===sideOf(curView))||[])[1]||"")):""}</h3><div class="pl">${areaList().filter(a=>!manyPcs(it())||a.v===sideOf(curView)).map(a=>`<button type="button" data-area="${a.id}" class="${cur===a.id?"on":""}" aria-pressed="${cur===a.id}"><canvas width="116" height="116" data-pp="${a.id}" aria-hidden="true"></canvas><span>${esc(manyPcs(it())?T(a.l):areaName(a))}</span></button>`).join("")}</div>${mv?`<button type="button" class="sv-btn ghost wide" data-act="keepold">${esc(T("Also keep it on:"))} ${esc(areaName(mv))}</button>`:""}</div>`}
/* the product with the place marked on it */
function placePics(r){$$("[data-pp]",r).forEach(async c=>{const a=areaById(c.dataset.pp);if(!a)return;const pid=S.pid,sp=a.v===sp0.side?sp0:await spec(a.v);if(!sp||pid!==S.pid||!c.isConnected)return;const g=c.getContext("2d"),v=fitView(sp,116,116,sp.box,1.12),F=frame(a,sp),H=LW*sp.h/sp.w,k=116/(v[2]*LW);
  g.drawImage(sp.img,-v[0]/v[2]*116,-v[1]/v[3]*116,116/v[2],116/v[3]);g.translate((F.x-v[0]*LW)*k,(F.y-v[1]*H)*k);g.rotate(F.ang*Math.PI/180);const w=Math.max(8,F.w*F.u*k),h=Math.max(8,F.h*F.u*k);g.fillStyle="rgba(201,42,15,.78)";g.strokeStyle="#fff";g.lineWidth=2;g.beginPath();g.rect(-w/2,-h/2,w,h);g.fill();g.stroke()})}
const priceBox=()=>`<div class="end"><div class="ds-pr" id="sv-price"></div><button type="button" class="sv-btn wide" data-act="next">${nextTo("Preview")}</button></div>`;
function price(){const e=$("#sv-price");if(e)e.innerHTML=`<span>${esc(T("From"))}</span> <b data-noi18n>${esc(money(unit(BR[BR.length-1])))}</b> <span>${esc(T("per piece"))}</span>`}
const maxW=(o,F)=>mostW(o,F)||(turned(o,F)?Math.min(F.h,F.w*o.width/o.height):Math.min(F.w,F.h*o.width/o.height));
const cmTxt=c=>`<span data-noi18n>${Math.round(c*10)/10}</span>`;
function sizeNote(c){const e=$("#sv-szn"),o=sel();if(!e||!o)return;const F=frame(areaById(o.area),sp0),big=c>=maxW(o,F)*.97;e.innerHTML=esc(T(big?"{0} cm wide, the largest size here.":"{0} cm wide on the real product.")).replace("{0}",cmTxt(c))}
function qual(o){if(o.type!=="image"&&o.kind!=="patch"||o.kind==="border"||o.acc||o.mk)return "";if(o.pv)return `<div class="ok low"><b>${esc(T("Preview only"))}</b><br>${esc(T("This is a first look, cut from your photo. Our team redraws it sharp and you approve it before printing."))}</div>`;if(o.dk||o.kind==="name")return `<div class="ok"><b>${esc(T("Print quality: sharp"))}</b><br>${esc(T("Our team prepares this design at full print size."))}</div>`;
  const F=frame(areaById(o.area),sp0),dpi=Math.round((o.srcW||o.width)/(o.getScaledWidth()/F.u/2.54));const l=dpi>=250?["","Print quality: sharp","{0} dpi at this size."]:dpi>=150?["","Print quality: good","{0} dpi at this size."]:["low","Print quality: low","{0} dpi at this size. Make it smaller or use a bigger file."];return `<div class="ok ${l[0]}"><b>${esc(T(l[1]))}</b><br>${esc(T(l[2])).replace("{0}",Math.min(dpi,1200))}</div>`}
const colRow=()=>S.parts&&partsOf(it()).length?`<div><h3>${esc(T(it().pcs?"A colour for each piece":"Colour by part"))}</h3><div class="pt-m">${partsOf(it()).map(([k,l])=>`<button type="button" data-pt="${k}" style="--c:${partCol(k)[0]}" aria-label="${esc(T(l))}" title="${esc(T(l))}"></button>`).join("")}<button type="button" class="sv-link" data-tool="col">${esc(T("Change"))}</button></div></div>`:canRecolour(it())&&(!S.aop||aopAt()!=="all")?`<div><h3>${esc(T("Product colour"))}</h3><div class="sv-sw">${[0,2,5,14,9,17].map(i=>C.COL[i]).map(([n,h])=>`<button type="button" data-col="${h}" data-coln="${esc(n)}" style="--c:${h}" class="${S.col.toUpperCase()===h?"on":""}" aria-label="${esc(T(n))}"></button>`).join("")}<button type="button" class="sv-link" data-tool="col">${esc(T("More"))}</button></div>${partsOf(it()).length?`<button type="button" class="sv-btn ghost wide pt-go" data-pm="1">${esc(T(it().pcs?"A colour for each piece":"Colour by part: hood, sleeves, pocket"))}</button>`:""}</div>`:"";
let methOpen=false;
function side(){const r=$("#sv-right");if(!r||!sp0)return;const x=it(),o=sel();
  if(methOpen){const aid=o?o.area:S.area,m=S.meth[aid]||defMeth(aid);r.innerHTML=`<div class="ds-hd"><h2>${esc(T("Print method"))}</h2><button type="button" class="sv-link" data-act="methx">${esc(T("Done"))}</button></div><button type="button" class="sv-link st" data-act="help">${esc(T("Help me choose"))}</button><div id="sv-help" class="sv-help" hidden></div><div class="sv-meths">${rules(x).meth.map(k=>`<button type="button" class="sv-meth${m===k?" on":""}" data-meth="${k}" aria-pressed="${m===k}"><img alt="" data-mp="${k}" src="${esc(methPhoto(k)||"")}" width="56" height="56"><span><b>${esc(T(C.M[k][0]))}</b><small>${esc(T(C.M[k][1]))}</small><em>${esc(T("Best for:"))} ${esc(T(C.M[k][2]))}</em>${C.LIM[k]?`<em class="lm">${esc(T("Size:"))} ${ltr(C.LIM[k][0]+" × "+C.LIM[k][1])} ${esc(T("cm at most"))}</em>`:""}</span></button>`).join("")}</div>${priceBox()}`;price();
    loadThumbs("Packaging & printing").then(()=>$$("img[data-mp]",r).forEach(i=>{const s=methPhoto(i.dataset.mp);if(s&&i.getAttribute("src")!==s)i.src=s}));return}
  if(o){const F=frame(areaById(o.area),sp0),txt=o.type==="i-text"||o.type==="text",cm=o.getScaledWidth()/F.u;
    r.innerHTML=`<h2>${esc(T(txt?"Text":o.acc?ACC.by[o.acc[0]][1]:o.mk?MOT.by[o.mk][1]:o.kind==="name"?"Name":o.kind==="border"?"Border":o.kind==="patch"?"Pattern":o.kind==="image"?"Your file":DES.by[o.dk]&&DES.by[o.dk].kind==="a"?"Art":"Graphic"))}</h2>
     ${txt?`<div><label class="sv-lab" for="sv-etx">${esc(T("Edit text"))}</label><input id="sv-etx" type="text" value="${esc(o.text)}">${textColours(o,isEmb(S.meth[o.area]||defMeth(o.area,[o])))}</div>`:""}
     <div><h3 id="sv-szl">${ico("size")}${esc(T(o.acc||o.mk?"Size":"Print size"))}</h3><input type="range" id="sv-sz" aria-labelledby="sv-szl" min="${Math.max(1,Math.round(F.w*.12))}" max="${Math.round(maxW(o,F)*10)/10}" step="0.5" value="${cm}"><p class="sm" id="sv-szn"></p></div>
     <div class="ds-act"><button type="button" data-o="center">${esc(T("Centre"))}</button><button type="button" data-o="dup">${esc(T("Copy"))}</button><button type="button" data-o="up">${esc(T("To front"))}</button><button type="button" data-o="del" class="del">${esc(T("Delete"))}</button></div>
     ${qual(o)}${DES.by[o.dk]&&DES.by[o.dk].fl.includes("d")&&autoCol()==="#FFFFFF"&&!S.aop?`<div class="ok low">${esc(T("This design is dark. It looks better on a light colour."))}</div>`:""}${o.acc?`<div class="emb"><h3>${esc(T("Colour"))}</h3><div class="sv-sw thr">${ACC.COL.map(([c,n])=>`<button type="button" data-accol="${c}" style="--c:${c}" class="${o.acc[1]===c?"on":""}" aria-label="${esc(T(n))}" title="${esc(T(n))}"></button>`).join("")}</div></div>${placeBox(o.area)}`:`${placeBox(o.area)}${embBox(o.area)}${frameBox()}${methBox(o.area)}`}${priceBox()}`;sizeNote(cm)}
  else if(S.aop){const sl=sleeves().length;r.innerHTML=`<h2>${esc(T("Pattern"))}</h2><div><h3 id="sv-psl">${esc(T("Pattern size"))}</h3><input type="range" id="sv-ps" aria-labelledby="sv-psl" min="${Math.max(1,Math.round(aopCm0()*.24))}" max="${Math.round(aopCm0()*2.1)}" step="${aopCm0()<12?.5:1}" value="${S.aop.cm}"><p class="sm" id="sv-psn">${psNote()}</p></div>
     ${sl?`<div><h3>${esc(T("Where the pattern goes"))}</h3><div class="seg">${[["all","Everywhere"],["body","Body only"],["sleeves","Sleeves only"]].map(([w,l])=>`<button type="button" data-sl="${w}" class="${aopAt()===w?"on":""}" aria-pressed="${aopAt()===w}">${esc(T(l))}</button>`).join("")}</div>${cutsOf(x).length?`<button type="button" class="sv-btn ghost wide pt-go" data-aopgo="cuts">${esc(T(aopCuts()))}</button>`:""}</div>`:""}
     <div class="ok"><b>${esc(T("Best method: all-over print"))}</b><br>${esc(T("Printed on the fabric before sewing."))}</div><button type="button" class="sv-btn ghost" data-act="aopoff">${esc(T("Remove the pattern"))}</button>${layersBox()}${placeBox("")}${priceBox()}`}
  else r.innerHTML=`<h2 data-noi18n>${esc(T(x.n))}</h2>${layersBox()}${placeBox(S.area)}${frameBox()}${S.area&&areaById(S.area)&&(isEmb(S.meth[S.area]||defMeth(S.area)))?embBox(S.area):""}${priceBox()}`;
  if(S.tool==="belt"){const b=$("#sv-panel .blt");if(b&&!b.contains(document.activeElement)||b&&document.activeElement.tagName==="BUTTON"){b.outerHTML=beltBox();$$("#sv-panel [data-bt=pick] img").forEach(im=>DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{}))}}
  $$("[data-bt=pick] img",r).forEach(im=>DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{}));placePics(r);price()}
const psNote=()=>esc(T("One repeat is {0} cm wide on the product.")).replace("{0}",cmTxt(S.aop.cm));
function layersBox(){const l=allObjs();return l.length?`<div><h3>${ico("layers")}${esc(T("On this product"))}</h3><div class="ds-l">${l.map((o,i)=>`<button type="button" data-layer="${i}"><b>${esc(/text/.test(o.type)?(o.text||"").replace(/\n/g," ").slice(0,22):o.dk?(DES.by[o.dk]?nameOf(DES.by[o.dk]):T("Graphic")):T(o.acc?ACC.by[o.acc[0]][1]:o.mk?MOT.by[o.mk][1]:o.kind==="name"?"Name":o.kind==="border"?"Border":"Your file"))}</b><small>${esc(areaName(areaById(o.area)))}</small></button>`).join("")}</div><button type="button" class="sv-link" data-act="clearall">${esc(T("Remove everything"))}</button></div>`:""}

function helpBox(){const h=$("#sv-help");if(!h.hidden){h.hidden=true;return}const r=rules(it());
  h.hidden=false;h.innerHTML=`<p><b>${esc(T("How many pieces?"))}</b></p><div class="sv-chips"><button type="button" data-hq="few">${esc(T("1 to 49"))}</button><button type="button" data-hq="many">${esc(T("50 or more"))}</button></div><p><b>${esc(T("What is your design?"))}</b></p><div class="sv-chips"><button type="button" data-hd="photo">${esc(T("Photo or many colours"))}</button><button type="button" data-hd="flat">${esc(T("1 to 3 flat colours"))}</button><button type="button" data-hd="logo">${esc(T("Small logo or text"))}</button></div><p class="sv-hres" id="sv-hres"></p>`;h.dataset.q="";h.dataset.d=""}
function helpPick(){const h=$("#sv-help"),q=h.dataset.q,d=h.dataset.d;if(!q||!d)return;const r=rules(it()).meth;
  const pref=d==="photo"?(q==="few"?["dtf","dtg","sublimation","uv-print","digital-print","giclee"]:["dtf","sublimation","dtg","uv-print","offset","digital-print"]):d==="flat"?(q==="few"?["dtf","vinyl","uv-print","screen-print-hard","label"]:["screen-print","flexo","offset","screen-print-hard","sublimation"]):["embroidery","knit-in","jacquard","laser","foil","debossing","woven-patch","uv-print"];
  const m=pref.find(p=>r.includes(p))||r[0];setMeth(S.area,m);save();redraw();$$(".sv-meth").forEach(b=>b.classList.toggle("on",b.dataset.meth===m));commit();$("#sv-hres").textContent=T("We suggest:")+" "+T(C.M[m][0])+". "+T(C.M[m][1]);toast(T("Print method:")+" "+T(C.M[m][0]))}

/* ---------- step 3: preview ---------- */
/* what kind of garment this is, to choose the worn photos that really show it */
function kindOf(x){const n=(x.n+" "+P[x.id].sub).toLowerCase();return x.wk||""}
/* photos on people: w.p = products of exactly this cut, w.q = products of a very similar cut */
/* the front, the back and the side are chosen one by one: a product can have its own front and the back of a very similar cut */
function wornOf(id){const kind=w=>w.sd?2:/back/i.test(w.l)?1:0,out=[];if(C.PARTN[id]&&id===S.pid&&(S.parts||S.aop&&S.aop.cuts))return out; /* the people wear a plain one, without the panels */[0,1,2].forEach(n=>{const all=WORN.filter(w=>kind(w)===n),has=(k,i)=>all.filter(w=>w[k]&&w[k].includes(i));let l=has("p",id),lk=false;if(!l.length){l=has("q",id);if(!l.length&&n<2&&C.LIKE[id])l=has("p",C.LIKE[id]);lk=!!l.length}l.forEach(w=>out.push({w,lk}))});return out}
/* a photo of a side is shown when that side has something on it: a sleeve, a leg or a cap side print, or an all-over pattern */
function sideShots(x){if(beltOn())return [];const us=usedAreas(1).map(handOf),out=[];wornOf(x.id).filter(q=>q.w.sd).forEach(({w,lk})=>{const cap=w.sa.sd;if(us.includes("L")||S.aop)out.push({id:"w-"+w.id,l:w.l,w,lk,sd:"L"});if(!cap&&(us.includes("R")||S.aop)){const m=mirrored(w);out.push({id:"w-"+m.id,l:m.l,w:m,lk,sd:"R"})}});return out}
function shotsOf(x){const out=(finOf(x)||[]).map((l,i)=>({id:"fin"+i,l:l.l||"Finished product",fin:i}));wornOf(x.id).filter(q=>!q.w.sd).forEach(({w,lk})=>out.push({id:"w-"+w.id,l:w.l,w,lk}));out.push(...sideShots(x));
  viewsOf(x).forEach(([k,l])=>{if(!isSleeve(k))out.push({id:k,l,view:k})});
  const us=usedAreas(1);sleeves().forEach(a=>{if(us.includes(a.id)||cutKey(a.id.slice(-2))&&(a.id.endsWith("ls")||cutKey("rs")!==cutKey("ls")))out.push({id:"z-"+a.id,l:a.id.endsWith("ls")?"Left sleeve":"Right sleeve",view:a.v,zoom:a.id})});
  const m=us.find(i=>!isSleeve(i))||(S.aop&&(areaList()[0]||{}).id);if(m)out.push({id:"z-"+m,l:"Close-up",view:areaById(m).v,zoom:m,close:1});out.push(...xsShots(x));return out}
let shot=null,shotSp=null,shotView=null,pz=1,pc_=null;
async function rPreview(){const x=it(),v=$("#sv-v2"),sh=shotsOf(x);/* open on a side that has the design */const on=new Set(usedAreas(1).map(a=>(areaById(a)||{}).v)),only=(l=>l.length&&!S.aop&&l.every(handOf)?l.map(handOf):null)(usedAreas(1)),sd=s=>s.sd?"side":s.w?/back/i.test(s.l)?"back":"front":s.view,ok=s=>s.fin!=null||!s.zoom&&(only&&sh.some(q=>q.sd)?only.includes(s.sd):!on.size&&!s.sd||!s.sd&&S.aop||on.has(sd(s))||s.w&&!s.sd&&!/back/i.test(s.l)&&(on.has("top")||on.has("bottom")));if(!sh.find(s=>s.id===S.shot&&(ok(s)||rPreview.k===S.cid+S.pid)))S.shot=(sh.find(ok)||sh[0]).id;rPreview.k=S.cid+S.pid;
  v.innerHTML=`<div class="pv"><div class="pv-t" role="group" aria-label="${esc(T("Views"))}">${sh.map(s=>`<button type="button" data-shot="${s.id}" class="${S.shot===s.id?"on":""}"><canvas width="248" height="196"></canvas><b>${esc(T(s.l))}</b></button>`).join("")}</div>
   <div class="pv-b" id="pv-b"><span class="pv-k" id="pv-k" hidden>${esc(T("The model wears a very similar cut"))}</span><canvas id="pv-c" role="img" aria-label="${esc(T("Your product with your design"))}"></canvas><span class="ds-load" id="pv-load"></span><div class="ds-v ds-z" dir="ltr"><button type="button" data-pz="-1" aria-label="${esc(T("Zoom out"))}">−</button><button type="button" data-pz="1" aria-label="${esc(T("Zoom in"))}">+</button></div></div>
   <aside class="pv-r"><canvas id="pv-z" width="720" height="720" aria-hidden="true"></canvas><h2>${esc(T(phone()?"Pinch or press + to zoom":"Move over the product to zoom"))}</h2><p class="sm">${esc(T(isCloth(it())?"See the fabric, the folds and the edges of the print.":"See the print and its edges closely."))}</p><div class="ok">${Object.values(S.design).flat().some(o=>o&&o.pv)?`<b>${esc(T("Preview only"))}</b><br>${esc(T("This is a first look, cut from your photo. Our team redraws it sharp and you approve it before printing."))}`:`<b>${esc(T("What you see is what we print"))}</b><br>${esc(T("The preview uses the same design and the same size in cm. Folds and colours can differ a little on the real product."))}`}</div><div class="ok" id="pv-xs" hidden><b>${esc(T("An example for ideas"))}</b><br>${esc(T("The brand in this picture is invented. Your product takes your own design."))}</div>
   <div class="end"><div class="ds-pr" id="sv-price"></div><button type="button" class="sv-btn ghost wide" data-act="back1">${esc(T("Back to design"))}</button><button type="button" class="sv-btn wide" data-act="next">${nextTo("Order")}</button></div></aside></div>`;
  price();await wake();await readyAop();const step=S.step;await openShot(S.shot);
  for(const s of sh){if(S.step!==step)return;const c=$(`[data-shot="${s.id}"] canvas`);const q=await shotSpec(s);if(c&&q)paintOn(c,q,248,196,shotRect(s,q,248,196,1),{bg:"#EDF1F3"})}
  wirePv()}
const shotSpec=s=>s.xs?xsSpec(s.xs):s.fin!=null?finSpec(s.fin):s.w?wornSpec(s.w):spec(s.view);
function shotRect(s,q,W,H,small){if(s.zoom){const F=frame(areaById(s.zoom),q),LH=LW*q.h/q.w,m=s.close?TEE()?1.7:.8:2.3,w=Math.max(F.w,F.h*W/H*.9)*F.u*m;const cw=w/LW,ch=w*H/W/LH;return [F.x/LW-cw/2,(F.y-(s.close&&!TEE()?F.h*F.u*.12:0))/LH-ch/2,cw,ch]}
  if(s.w&&s.w.r){/* in use: product (and the whole head of the person) always inside; beside a tall picture the backdrop goes on */
    const R=W*q.h/(H*q.w),lo=Math.min(q.box[1],s.w.hd==null?1:s.w.hd),hi=q.box[3],h=Math.min(1,Math.max(1/R,hi-lo+.08)),w=h*R,cx=(q.box[0]+q.box[2])/2;return [w>=1?.5-w/2:clamp(cx-w/2,0,1-w),clamp((lo+hi-h)/2,0,1-h),w,h]}
  /* on a person: always the whole photo, from the head to the end of the product; the backdrop goes on beside it */
  if(s.w){const w=W*q.h/(H*q.w);return [w>=1?.5-w/2:clamp((q.ge.cx||.5)-w/2,0,1-w),0,w,1]}
  return fitView(q,W,H,q.box,1.12)}
async function openShot(id){const s=shotsOf(it()).find(q=>q.id===id);if(!s)return;S.shot=id;save();$$("[data-shot]").forEach(b=>b.classList.toggle("on",b.dataset.shot===id));$("#pv-load").hidden=false;const q=await shotSpec(s);if(S.step!==2||S.shot!==id||!q)return;$("#pv-load").hidden=true;$("#pv-k").hidden=!s.lk;{const e=$("#pv-xs");if(e){e.hidden=!s.xs;e.previousElementSibling.hidden=!!s.xs}}shot=s;shotSp=q;pz=1;pc_=null;rShot();const F=!s.w&&!s.zoom&&areaById(usedAreas().find(i=>(areaById(i)||{}).v===s.view)||"")?null:null;{const b=s.w?q.box:0,m=s.w&&s.w.r?.5:q.h/q.w*(b[3]-b[1])>1.2?.2:.32;b&&shotView?lens(((b[0]+b[2])/2-shotView[0])/shotView[2],(b[1]+(b[3]-b[1])*m-shotView[1])/shotView[3]):lens(.5,.42)}}
function curRect(W,H){const b=shotRect(shot,shotSp,W,H);if(pz<=1.001){pc_=[b[0]+b[2]/2,b[1]+b[3]/2];return b}const w=b[2]/pz,h=b[3]/pz;pc_=[clamp(pc_[0],b[0]+w/2,b[0]+b[2]-w/2),clamp(pc_[1],b[1]+h/2,b[1]+b[3]-h/2)];return [pc_[0]-w/2,pc_[1]-h/2,w,h]}
function rShot(){const c=$("#pv-c");if(!c||!shotSp)return;const el=$("#pv-b"),d=Math.min(2,devicePixelRatio||1),W=Math.round(el.clientWidth*d),H=Math.round(el.clientHeight*d);if(W<10)return;shotView=curRect(W,H);paintOn(c,shotSp,W,H,shotView,{bg:"#EDF1F3"})}
let lensT=0;
function lens(fx,fy){const z=$("#pv-z");if(!z||!z.offsetParent||!shotSp||lensT)return;lensT=requestAnimationFrame(()=>{lensT=0;if(!shotView||!shotSp)return;const v=shotView,A=shotSp.w/shotSp.h,cm=shotSp.ge.k||1/70,w=clamp(16*cm,.06,v[2]*.45),h=w*A;paintOn(z,shotSp,720,720,[v[0]+fx*v[2]-w/2,v[1]+fy*v[3]-h/2,w,h],{bg:"#EDF1F3"})})}
function wirePv(){const el=$("#pv-b"),c=$("#pv-c");if(!el)return;let d=null,pin=null;const at=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]},pts=new Map();
  el.onpointerdown=e=>{if(e.target.closest("button"))return;pts.set(e.pointerId,e);if(pts.size===2){const [a,b]=[...pts.values()];pin=[Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),pz];d=null}else if(pz>1.01){d=[e.clientX,e.clientY,pc_[0],pc_[1]]}};
  el.onpointermove=e=>{if(pts.has(e.pointerId))pts.set(e.pointerId,e);if(pin&&pts.size===2){const [a,b]=[...pts.values()];pz=clamp(pin[1]*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/pin[0],1,6);rShot();return}
    if(d){const r=c.getBoundingClientRect();pc_=[d[2]-(e.clientX-d[0])/r.width*shotView[2],d[3]-(e.clientY-d[1])/r.height*shotView[3]];rShot()}else if(e.pointerType==="mouse"){const p=at(e);lens(p[0],p[1])}};
  el.onpointerup=el.onpointercancel=el.onpointerleave=e=>{pts.delete(e.pointerId);if(pts.size<2)pin=null;d=null};
  el.ondblclick=()=>{pz=pz>1?1:2.5;rShot()};el.style.touchAction="pan-y pinch-zoom".length?"none":""}
async function share(){const c=$("#pv-c");if(!c)return;const b=await new Promise(r=>c.toBlob(r,"image/jpeg",.92));const f=new File([b],"productory-design.jpg",{type:"image/jpeg"});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"Productory"});return}catch(e){if(e.name==="AbortError")return}}
  const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=f.name;a.click();toast(T("Picture saved. You can send it to anyone."))}

/* ---------- step 4: order (labels and packaging, sizes, sample or full order) ---------- */
const SUBN={lab:"Brand label",pack:"Packaging",size:"Sizes & quantity",order:"Your order"};
const subs=()=>rules(it()).lab?["lab","pack","size","order"]:["pack","size","order"];
function rOrderAll(){const v=$("#sv-v3"),l=subs();S.sub=clamp(S.sub,0,l.length-1);
  v.innerHTML=`<div class="or"><nav class="or-t" aria-label="${esc(T("Order steps"))}">${l.map((k,i)=>`<button type="button" data-sub="${i}" class="${S.sub===i?"on":i<S.sub?"done":""}" ${S.sub===i?'aria-current="step"':""}><i data-noi18n>${i<S.sub?"✓":i+1}</i>${esc(T(SUBN[k]))}</button>`).join("")}</nav><div class="or-k"${l[S.sub]==="order"?" hidden":""}><button type="button" class="sv-btn ghost" data-act="back1">${ico("des")}${esc(T("Back to my design"))}</button><button type="button" class="sv-btn ghost del" data-act="ask">${esc(T("Delete this design"))}</button></div><div id="or-b"></div></div>`;
  ({lab:rLabels,pack:rPack,size:rSizes,order:rOrder})[l[S.sub]]();foot();const on=$(".or-t .on",v);if(on&&phone())on.parentNode.scrollLeft=on.offsetLeft-on.parentNode.offsetLeft-16}
/* only the packaging that fits the product: its shape, its size and how easily it breaks (PACKS in sv2-config.js) */
const packsFor=x=>TSH()?teePacks():C.packIds(x,P[x.id].cat,P[x.id].sub).map(id=>{const d=C.PKD[id];return {id,n:d[0],a:d[1]}});
function rLabels(){const x=it(),r=rules(x),v=$("#or-b"),L=S.lab;
  const fab=(C.MAT[r.mat]||[]).find(m=>m.id===S.mat);
  v.innerHTML=`<div class="sv-lp">${r.lab?`<section><h2>${esc(T("Your brand label"))}</h2><div class="sv-cards">${C.LABELS.map(([k,n,a])=>`<button type="button" class="sv-card${L.type===k?" on":""}" data-lab="${k}" aria-pressed="${L.type===k}"><b>${esc(T(n))}</b><small>${esc(T(a))}</small></button>`).join("")}</div>
     ${L.type!=="none"?`<div class="sv-labed"><div class="sv-labform"><label class="sv-lab" for="sv-lb">${esc(T("Brand name"))}</label><input id="sv-lb" type="text" maxlength="22" value="${esc(L.brand)}" placeholder="${esc(WH())}"><label class="sv-lab" for="sv-ll">${esc(T("Second line"))}</label><input id="sv-ll" type="text" maxlength="30" value="${esc(L.line)}">
       <p class="sv-lab">${esc(T("Label colour"))}</p>${swatches("lbg",L.bg)}<p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("lfg",L.fg)}</div>
       <div class="sv-labprev"><div class="lab lab-${L.type}" style="--bg:${L.bg};--fg:${L.fg}"><b data-noi18n>${esc(L.brand||WH())}</b><small data-noi18n>${esc(L.line)}</small></div><p class="sv-note">${esc(T(L.type==="woven"?"Woven label, about 5 × 2 cm, sewn into the neck.":L.type==="satin"?"Satin label, about 5 × 2 cm, sewn into the neck.":"Printed inside the neck, about 6 × 4 cm."))}</p></div></div>`:""}
     <h2>${esc(T("Hang tag"))}</h2><label class="sv-chk"><input type="checkbox" id="sv-tag" ${L.tag?"checked":""}> ${esc(T("Add a hang tag"))}</label>
     ${L.tag?`<div class="sv-labed"><div class="sv-labform"><label class="sv-lab" for="sv-tt">${esc(T("Tag text"))}</label><input id="sv-tt" type="text" maxlength="40" value="${esc(L.tagText)}" placeholder="${esc(T("e.g. Thank you for choosing us"))}"><p class="sv-lab">${esc(T("Tag colour"))}</p>${swatches("tbg",L.tagBg)}<label class="sv-chk"><input type="checkbox" id="sv-qr" ${L.qr?"checked":""}> ${esc(T("Add a QR code to your shop"))}</label></div>
       <div class="sv-labprev"><div class="tag" style="--bg:${L.tagBg};--fg:${L.tagFg}"><i></i><b data-noi18n>${esc(L.brand||WH())}</b><small data-noi18n>${esc(L.tagText)}</small>${L.qr?`<span class="qr" aria-label="QR"></span>`:""}</div></div></div>`:""}
     <h2>${esc(T("Care label"))}</h2><div class="sv-care"><div class="care"><b>${esc(T(fab?fab.c:""))}</b><span>${esc(T("Made in Egypt"))}</span>${["Machine wash at 30°C","Do not bleach","Tumble dry low","Iron on medium heat"].map(c=>`<span>${esc(T(c))}</span>`).join("")}</div><p class="sv-note">${esc(T("Made for you from the fabric you chose. Required by law, included free."))}</p></div></section>`:""}</div>`}

/* ---------- packaging: choose it, then design it on the real photo ---------- */
const fixPack=()=>{const l=packsFor(it());if(!l.find(q=>q.id===S.pack)&&l[0]){S.pack=l[0].id;save()}return l};
const BXF=["Instrument Sans","Playfair Display","Bebas Neue","Pacifico","Space Mono","Cairo","Amiri","Reem Kufi"];
let bxShown=11,bxTab="p",bxQ="",bxSub="";
const bxOwn=(free,k)=>{const b=S.box;return b.own?`<div class="bx-u bx-ou"><img alt="${esc(T("Your design"))}" id="bx-oi"><span><b>${esc(T("Your design is on the packaging"))}</b><button type="button" class="sv-link" data-bx="noown">${esc(T("Remove it"))}</button></span></div>
     <label class="sv-drop bx-d"><input type="file" id="bx-own" accept="${UPL.ACCEPT}"><b>${esc(T("Upload another file"))}</b></label>
     ${free?`<p class="sv-lab">${esc(T("How it sits on the front"))}</p><div class="ds-ch">${[["cover","Fill the front"],["fit","Show all of it"]].map(q=>`<button type="button" data-bxfit="${q[0]}" class="${b.fit===q[0]?"on":""}" aria-pressed="${b.fit===q[0]}">${esc(T(q[1]))}</button>`).join("")}</div>${k.faces&&k.faces.length>1&&!k.disc?`<label class="sv-chk"><input type="checkbox" id="bx-all" ${b.all?"checked":""}> ${esc(T("Repeat it on the other sides too"))}</label>`:""}<p class="sv-lab">${esc(T("Colour around the design"))}</p>${swatches("bbg",b.col)}`:""}`
  :`<label class="sv-chk"><input type="checkbox" id="bx-ok"> ${esc(T("I own this artwork or have the right to print it"))}</label><label class="sv-drop bx-d bx-od"><input type="file" id="bx-own" accept="${UPL.ACCEPT}"><b>${esc(T("Upload your packaging design"))}</b><small>${esc(T("PDF, PNG, JPG, WebP or SVG. It is shown on the packaging as it is, nothing is removed from it."))}</small></label>`};
const bxSubs=()=>typeof LIBT==="undefined"?[]:LIBT[bxTab==="p"?"p":"d"].map(m=>LIBG[m[0]]);
const bxText=()=>S.box.text==null?S.lab.brand:S.box.text;
const bxList=()=>{const q=fold(bxQ.trim()),qs=q?q.split(/\s+/).map(words):[];if(!qs.length&&bxSub&&LIBG[bxSub])return LIBG[bxSub].k.map(k=>DES.by[k]);return DES.list.filter(d=>(bxTab==="p"?d.kind==="p":d.kind!=="p")&&!RELIG.test(d.key)&&qs.every(ws=>{const h=fold(d.n+" "+d.cats.map(c=>DES.cats[c]+" "+T(DES.cats[c])).join(" "));return ws.some((w,i)=>i?(" "+h).includes(" "+w):h.includes(w))}))};
const bxUsed=()=>{const b=S.box;return !!(b.text||b.own||b.line||b.up||b.art||b.pat||String(b.col).toUpperCase()!=="#FFFFFF")};
function rPack(){const v=$("#or-b"),packs=fixPack(),b=S.box,k=SVX.K[S.pack]||{},p=packs.find(q=>q.id===S.pack)||{},free=k.col!==0;
  const own=S.aop&&DES.by[S.aop.key];
  v.innerHTML=`<div class="bx"><div class="bx-l"><h2>${esc(T("Choose the packaging"))}</h2><p class="sv-note">${esc(T("Only packaging that suits this product is shown."))}</p>${C.FRAGILE.test(it().n.toLowerCase())&&!/^Packaging/.test(P[S.pid].cat)?`<p class="sv-note fragile">${esc(T("This product can break, so every piece is wrapped and cushioned inside its box."))}</p>`:""}
     <div class="sv-packs">${packs.map(q=>`<button type="button" class="sv-pack${S.pack===q.id?" on":""}" data-pack="${q.id}" aria-pressed="${S.pack===q.id}"><canvas data-pk="${q.id}" width="220" height="220" aria-hidden="true"></canvas><span><b>${esc(T(q.n))}</b><small>${esc(T(q.a))}</small></span></button>`).join("")}</div></div>
   <div class="bx-p"><div class="bx-s"><canvas id="bx-c" role="img" aria-label="${esc(T("Your packaging with your design"))}"></canvas><span class="ds-load" id="bx-load"></span></div><p class="sv-note">${esc(T(k.disc?"Your sticker closes the tissue paper. A pattern is printed on the paper.":free?"This is how your packaging will look. Every change shows at once.":/^(polybag|clear-bag)$/.test(S.pack)?"Your logo and text are printed on the clear bag.":S.pack==="crate"?"Your logo and text are burned or printed on the wood.":S.pack==="white-carton"?"Your logo and text are printed on the white carton.":"Your logo and text are printed on natural brown board."))}${S.pack==="clear-bag"&&C.bagShot(it())?" "+esc(T("The photo shows the type and the colour of your product. Your print is not shown on the folded piece.")):""}</p></div>
   <div class="bx-r"><h2>${esc(T("Design it"))}</h2><p class="sv-lead2">${esc(T(p.n||""))}</p>
     <div class="bx-m" role="group" aria-label="${esc(T("Design it"))}">${[["","Design it here","Name, logo, colour and pattern"],["own","I have a ready design","Upload the finished design of your packaging"]].map(q=>`<button type="button" data-bxm="${q[0]}" class="${b.mode===q[0]?"on":""}" aria-pressed="${b.mode===q[0]}"><b>${esc(T(q[1]))}</b><small>${esc(T(q[2]))}</small></button>`).join("")}</div>${bxUsed()?`<button type="button" class="sv-btn ghost wide del" data-bx="reset">${esc(T("Clear this packaging design"))}</button>`:""}
     ${b.mode==="own"?bxOwn(free,k):`${own&&free?`<label class="bx-same"><input type="checkbox" id="bx-same" ${b.pat===S.aop.key?"checked":""}><img alt="" data-dt="${S.aop.key}" width="56" height="56"><span><b>${esc(T("Use the same pattern as my product"))}</b><small>${esc(T("The packaging matches the product."))}</small></span></label>`:""}
     <label class="sv-lab" for="bx-t">${esc(T("Brand name"))}</label><input id="bx-t" type="text" maxlength="24" value="${esc(bxText())}" placeholder="${esc(WH())}">
     <label class="sv-lab" for="bx-n">${esc(T("Second line (optional)"))}</label><input id="bx-n" type="text" maxlength="40" value="${esc(b.line)}" placeholder="${esc(T("e.g. Thank you for choosing us"))}">
     <p class="sv-lab">${esc(T("Letter style"))}</p><div class="bx-f">${BXF.map(f=>`<button type="button" data-bxf="${f}" class="${b.font===f?"on":""}" style="font-family:'${f}'" aria-pressed="${b.font===f}" data-noi18n>${/Cairo|Amiri|Reem/.test(f)?"اكتب هنا":"Text"}</button>`).join("")}</div>
     <p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("bfg",b.fg)}
     ${free?`<p class="sv-lab">${esc(T(k.disc?"Sticker colour":"Packaging colour"))}</p>${swatches("bbg",b.col)}`:""}
     <h3>${esc(T("Your logo"))}</h3>${b.up?`<div class="bx-u"><img alt="" id="bx-ui"><button type="button" class="sv-link" data-bx="noup">${esc(T("Remove the logo"))}</button></div>`:`<label class="sv-chk"><input type="checkbox" id="bx-ok"> ${esc(T("I own this artwork or have the right to print it"))}</label><label class="sv-drop bx-d"><input type="file" id="bx-file" accept="${UPL.ACCEPT}"><b>${esc(T("Upload your logo"))}</b><small>${esc(T("A plain background is removed for you."))}</small></label>`}
     <h3>${esc(T("Add a design"))}</h3><div class="ds-tabs" role="tablist">${[["p","Patterns"],["g","Designs"]].filter(q=>q[0]!=="p"||free).map(([t,l])=>`<button type="button" role="tab" data-bxt="${t}" aria-selected="${bxTab===t}" class="${bxTab===t?"on":""}">${esc(T(l))}</button>`).join("")}</div>
     <input type="search" id="bx-q" class="ds-s" value="${esc(bxQ)}" placeholder="${esc(T("Search designs"))}" aria-label="${esc(T("Search designs"))}">
     <div class="lb-k bx-k" id="bx-k"></div><div id="bx-g"></div>
     ${free?`<div id="bx-sz" ${b.pat?"":"hidden"}><label class="sv-lab" for="bx-z">${esc(T("Pattern size"))}</label><input type="range" id="bx-z" min="15" max="100" value="${b.size}"></div>`:""}`}
     </div></div>`;
  if(!free&&bxTab==="p"){bxTab="g";bxSub="";return rPack()}$$(".bx-same img").forEach(i=>DES.thumb(i.dataset.dt).then(s=>{i.src=s}).catch(()=>{}));if(b.own)UP.get(b.own).then(s=>{const e=$("#bx-oi");if(e&&s)e.src=s});
  bxGrid();bxDraw();if(b.up)UP.get(b.up).then(s=>{const e=$("#bx-ui");if(e&&s)e.src=s});
packCards()}
/* the small pictures: the same photos as the large one, without a design */
async function packCards(){for(const c of $$("canvas[data-pk]")){const d=await bxLook(false,c.dataset.pk).catch(()=>null);if(!c.isConnected)return;if(d)SVX.draw(c,d,"#EDF1F3")}}
function bxGrid(){const e=$("#bx-g");if(!e)return;const ks=$("#bx-k");if(ks)ks.innerHTML=[["","All"]].concat(bxSubs().map(g=>[g.id,g.n])).map(([i,n])=>`<button type="button" data-bxs="${i}" class="${!bxQ&&bxSub===i?"on":""}" aria-pressed="${!bxQ&&bxSub===i}">${esc(i?two(n):T(n))}</button>`).join("");const b=S.box,cur=bxTab==="p"?b.pat:b.art,l=bxList();
  e.innerHTML=l.length?`<div class="ds-g bx-g"><button type="button" class="bx-no${cur?"":" on"}" data-bxd="">${esc(T("None"))}</button>${l.slice(0,bxShown).map(d=>`<button type="button" data-bxd="${d.key}" class="${d.kind}${cur===d.key?" on":""}" aria-label="${esc(nameOf(d))}" title="${esc(nameOf(d))}"><img alt="" data-dt="${d.key}" width="100" height="100"></button>`).join("")}</div>${l.length>bxShown?`<button type="button" class="sv-btn ghost wide" data-bx="more">${esc(T("Show more designs"))}</button>`:""}`:`<p class="sv-note">${esc(T("Nothing found. Try another word, or press All."))}</p>`;
  $$("img[data-dt]",e).forEach(im=>DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{}))}
/* everything the packaging picture needs; thumbnails first, the sharp design as soon as it is here */
/* what is seen inside a clear bag: the product as it is sold, only when our photo shows it lying flat, folded or rolled */
const INBAG=/pillow|cushion|yoga mat|pilates mat|foam roller|napkin|notebook|diary|hard cover|mouse pad|sticky notes|swaddle|puzzle|sticker|magnet|badge|coaster|laptop sleeve|cosmetic pouch|pencil case|document folder|tote|laundry bag|shoe bag|gym sack|jute bag/,NOTBAG=/curtain|robe|bed skirt|picnic|travel blanket|wearable|hooded|women's|leather/;
let inBag={k:""};
async function packInside(){const x=it(),n=x.n.toLowerCase();if(NOTBAG.test(n)||!(INBAG.test(n)||P[x.id].cat==="Home textiles"))return null;
  const lk=!!G.v[x.id+"-look"],key=[x.id,S.col,S.aop&&S.aop.key,JSON.stringify(S.design)].join("|");if(inBag.k===key)return inBag.c;
  const c=document.createElement("canvas");let g;
  if(lk){const im=await img(await photoOf(x.id,"look"));if(!im)return null;c.width=c.height=800;g=c.getContext("2d");g.drawImage(im,0,0,800,800);
    /* the folded photo takes the colour or the pattern of the design */
    if(canRecolour(x)&&(S.aop||String(S.col).toUpperCase()!=="#FFFFFF")){const t=document.createElement("canvas");t.width=t.height=800;const q=t.getContext("2d");q.fillStyle=S.col;const p=S.aop&&await img(await DES.thumb(S.aop.key).catch(()=>""));if(p){const m=document.createElement("canvas");m.width=200;m.height=Math.round(200*p.height/p.width);m.getContext("2d").drawImage(p,0,0,m.width,m.height);q.fillStyle=q.createPattern(m,"repeat")}q.fillRect(0,0,800,800);q.globalCompositeOperation="destination-in";q.drawImage(im,0,0,800,800);g.globalCompositeOperation="multiply";g.drawImage(t,0,0)}}
  else{const v=x.v.front?"front":Object.keys(x.v)[0],sp=await spec(v);if(!sp)return null;await readyAop();c.width=800;c.height=Math.round(800*sp.h/sp.w);paintOn(c,sp,c.width,c.height,[0,0,1,1],{});g=c.getContext("2d")}
  /* cut to the product */
  const m=g.getImageData(0,0,c.width,c.height).data;let a=c.width,b=c.height,e=0,f=0;for(let y=0;y<c.height;y+=2)for(let z=0;z<c.width;z+=2)if(m[(y*c.width+z)*4+3]>60){a=Math.min(a,z);e=Math.max(e,z);b=Math.min(b,y);f=Math.max(f,y)}
  if(e-a<20||f-b<20)return null;const o=document.createElement("canvas");o.width=e-a+2;o.height=f-b+2;o.getContext("2d").drawImage(c,-a,-b);inBag={k:key,c:o};return o}
async function bxLook(sharp,card){const b=card?bxNone():S.box,pk=card||S.pack,k=SVX.K[pk];if(!k)return null;const inside=k.bag?await packInside().catch(()=>null):null,shot=TSH()&&teeShot(pk,card)?teeShot(pk,card):!TSH()&&TP[pk+"-2"]?pk+"-2":k.bag&&!inside?C.bagShot(it(),P[S.pid].cat,P[S.pid].sub):"",ks=shot?SVX.K[shot]:k,src=ks.src||ks.img,cloth=ks.cloth?await clothNow().catch(()=>null):null;const pv=G.v[k.pid+"-look"]?"look":"front",g=src?null:G.v[k.pid+"-"+pv];
  const own=!card&&b.mode==="own",ow=own&&b.own?await img(await UP.get(b.own)):null;if(own){const o=!ow||k.disc?null:{img:ow,fit:b.fit,all:b.all};return bxFull(o)}return bxFull(null);async function bxFull(o){
  const flat=k.col===0||k.bag,B=own?Object.assign({},b,{pat:"",art:"",up:"",text:"",line:""}):b;const get=async key=>key?img(await (sharp?DES.full(key):DES.thumb(key)).catch(()=>"")):null;
  const [photo,pat,art]=await Promise.all([src?ks.pk?PACK.get(...ks.pk).then(img):src.startsWith("tp:")?tpImg(src.slice(3)):img(src):g?photoOf(k.pid,pv).then(img):null,k.col===0?null:get(B.pat),own?(k.disc||flat?ow:null):B.up?UP.get(B.up).then(img):get(B.art),fontReady(b.font),fontReady("Cairo")]);
  return photo&&{pack:pk,shot,cloth,photo,inside,own:flat?null:o,col:b.col,pat:pat?{img:pat,ar:(DES.by[b.pat]||{ar:1}).ar}:null,size:b.size/100,art,text:card||own?"":bxText()||($("#bx-c")&&!b.up&&!b.art?WH():""),line:B.line,fg:b.fg,font:/[\u0600-\u06ff]/.test(bxText()+b.line)&&!/Cairo|Amiri|Reem/.test(b.font)?"Cairo":b.font}}}
/* the colour of the product now: the one that was chosen, or the middle of its own photo when its colour is fixed */
let clNow={k:""};
async function clothNow(){const x=it(),key=x.id+S.col+(S.aop?S.aop.key:"");if(clNow.k===key)return clNow.v;let v={col:S.col||"#FFFFFF"};
  if(canRecolour(x)){if(S.aop)v.pat=await img(await DES.thumb(S.aop.key).catch(()=>""))}
  else{const sd=x.v.front?"front":Object.keys(x.v)[0],im=await img(await photoOf(x.id,sd));if(im){const c=document.createElement("canvas");c.width=c.height=40;const g=c.getContext("2d");g.drawImage(im,0,0,40,40);const m=g.getImageData(8,8,24,24).data,q=[[],[],[]];for(let i=0;i<m.length;i+=4)if(m[i+3]>240)for(let j=0;j<3;j++)q[j].push(m[i+j]);if(q[0].length){const p=q.map(a=>a.sort((a,b)=>a-b)[a.length*.6|0]);v.col=Math.min(...p)>205?"#FFFFFF":"#"+p.map(u=>u.toString(16).padStart(2,"0")).join("")}}}
  clNow={k:key,v};return v}
let bxN=0;
async function bxPaint(cv,w,h){const n=++bxN;for(const sharp of S.box.pat||S.box.art?[false,true]:[true]){const d=await bxLook(sharp);if(n!==bxN||!cv.isConnected)return;if(!d)continue;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}SVX.draw(cv,d,"#EDF1F3")}}
async function bxDraw(){const c=$("#bx-c");if(!c)return;const z=$("#bx-load"),zt=setTimeout(()=>{if(z)z.hidden=false},180);try{await bxDraw1(c)}finally{clearTimeout(zt)}}
async function bxDraw1(c){const el=c.parentNode,d=Math.min(2,devicePixelRatio||1);await bxPaint(c,Math.round(el.clientWidth*d),Math.round(el.clientHeight*d));const l=$("#bx-load");if(l)l.hidden=true}
const isDark=h=>{const v=h.match(/\w\w/g).map(q=>parseInt(q,16));return v[0]*.3+v[1]*.59+v[2]*.11<120};
/* the words stay readable when the pack changes from light to dark */
function bxInk(){const b=S.box,k=SVX.K[S.pack]||{},bg=k.col===0?"#FFFFFF":b.col;if(isDark(bg)===isDark(b.fg))b.fg=isDark(bg)?"#FFFFFF":"#1C1B1A"}
const bxNone=()=>blank().box;
const bxNew=()=>{const d=blank().box;S.box=d};
const packTxt=()=>{const p=packsFor(it()).find(q=>q.id===S.pack);return p?T(p.n):"-"};

/* words of the size screens live with the size advisor */
const FT=s=>SVF.T(s),FF=(s,...a)=>SVF.F(s,...a);
const LISTN={adult:"Adults",kid:"Children and teens",baby:"Babies"},REGS=[["eu","Europe"],["us","America"],["uk","UK"]];
const ltr=s=>`<bdi dir="ltr">${esc(s)}</bdi>`,yrs=k=>k.replace("-","–"),mos=k=>k.replace("-","–").replace(/m$/,"");
const listFor=k=>/m$/.test(k)&&/\d/.test(k)?"baby":/^\d+-\d+$/.test(k)?"kid":"adult";
const babyU=k=>ar()&&+mos(k).split("–")[1]<11?"أشهر":FT("months");
/* one size in plain text, for lists, menus and labels */
const sizeTxt=(k,x)=>{if(!fitOf(x||it()))return T(k);const l=listFor(k);return l==="kid"?yrs(k)+" "+FT("years"):l==="baby"?mos(k)+" "+babyU(k):k};
const rangeOf=x=>{const p=fitOf(x);return p.adult?(p.top===9?"XS to 6XL":"XS to 3XL"):p.kid?(p.baby?"Baby to 16 years":"2 to 16 years"):"0 to 24 months"};
const mineTxt=()=>S.mine.len?S.mine.len+" / "+S.mine.k:sizeTxt(S.mine.k);
function sizeGrid(){const x=it(),p=fitOf(x),ls=sizeLists(x);if(!ls.some(l=>l[0]===S.slist))S.slist=ls[0][0];const l=S.slist,sz=ls.find(q=>q[0]===l)[1];
  const sg=(at,opts,v)=>`<div class="sz-seg" role="group">${opts.map(([k,n])=>`<button type="button" data-${at}="${k}" aria-pressed="${k===v}">${n}</button>`).join("")}</div>`;
  const cnt=q=>q[1].reduce((n,k)=>n+(+S.sizes[k]||0),0);
  return `${ls.length>1?sg("sl2",ls.map(q=>[q[0],esc(FT(LISTN[q[0]]))+(cnt(q)?` <small>${cnt(q)}</small>`:"")]),l):""}
   ${l==="adult"?`<div class="sz-reg" data-noi18n><span><b>${esc(FT("Size labels for"))}</b><small>${esc(FT("An American L and a European L are not the same size."))}</small></span>${sg("rg",REGS.map(([k,n])=>[k,esc(FT(n))]),S.reg)}</div>`:l?`<p class="sv-note" data-noi18n>${esc(FT(l==="baby"?"Sizes in months. Length and weight decide, not the age.":"Sizes in years. Height and weight decide, not the age."))}</p>`:""}
   <div class="sv-szt" role="group" aria-label="${esc(T("Pieces per size"))}">${sz.map(s=>{const n=esc(p?sizeTxt(s,x):T(s));return `<div class="sv-szr${S.mine&&S.mine.k===s?" on":""}"><span class="sv-szn" data-noi18n>${l==="adult"?`${ltr(s)} <small>${ltr(SVF.numOf(p,S.reg,SVF.SIZES.indexOf(s)))}</small>`:l==="kid"?`${ltr(yrs(s))} <small>${esc(FT("years"))}</small>`:l==="baby"?`${ltr(mos(s))} <small>${esc(babyU(s))}</small>`:esc(T(s))}</span><button type="button" class="sv-step" data-qd="${esc(s)}" aria-label="${esc(T("Fewer"))} ${n}">−</button><input type="number" min="0" max="100000" inputmode="numeric" data-size="${esc(s)}" value="${S.sizes[s]||""}" placeholder="0" aria-label="${esc(T("Pieces in size"))} ${n}"><button type="button" class="sv-step" data-qu="${esc(s)}" aria-label="${esc(T("More"))} ${n}">+</button></div>`}).join("")}</div>
   <p class="sv-total">${esc(T("Total pieces"))}: <b class="sv-tq" data-noi18n>${totalQty()}</b></p>
   ${p&&p.ab?`<div class="sz-len" data-noi18n><h3>${esc(FT("Abaya length"))}</h3><div class="sz-pl" role="group" aria-label="${esc(FT("Abaya length"))}">${SVF.ALEN.map(n=>`<button type="button" data-al="${n}" aria-pressed="${+S.alen===n}"><b>${n}</b><small>${ltr(Math.round(n*2.54)+" cm")}</small></button>`).join("")}</div><p class="sv-note">${esc(FT("The number is the length from the shoulder to the hem, in inches."))} ${esc(FT("If you need more than one length, write it in the notes."))}</p></div>`:""}`}
/* the three doors to the size advisor */
function fitCards(p){const kids=!p.adult,ph=p.ph==="a"?"a_build_2":!p.adult&&!p.kid?"baby":kids?"g_age_09":p.sex==="m"?"m_polo":"w_wear_2",im=k=>`<img alt="" data-fk="${k}_c">`;
  return `<div class="ent" data-noi18n><button type="button" data-fit="find" class="e1">${im(ph)}<span><b>${esc(FT("Not sure about the size?"))}</b><small>${esc(FT(p.kid&&p.adult?"Enter height and weight, and we suggest the nearest size. For you, your team or your child.":"Enter height and weight, and we suggest the size."))}</small></span><span class="sv-btn">${esc(FT(S.mine?"Find another size":"Find my size"))}</span></button>
   ${p.team?`<button type="button" data-fit="team" class="e2">${im(kids?"b_age_09":ph==="m_polo"?"m_build_3":"m_polo")}<span><b>${esc(FT(kids?"School order":p.kid?"Team or school order":"Team order"))}</b><small>${esc(FT("Enter the total, get the sizes"))}</small></span></button>`:""}
   <button type="button" data-fit="chart" class="e3"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M4 20h52v20H4zM12 20v8M20 20v12M28 20v8M36 20v12M44 20v8M52 20v12" fill="none" stroke="currentColor" stroke-width="2.4"/></svg><span><b>${esc(FT("Size chart"))}</b><small>${esc(FT("All the measurements"))}</small></span></button></div>
   ${S.mine?`<p class="sz-mine" data-noi18n>${FF("Your choice: {0}",`<b>${esc(mineTxt())}</b>`)}. ${esc(FT("We added one piece."))}</p>`:""}`}
/* products with the same cut have the same size for the same body */
function sameSize(x,p){if(!S.mine||listFor(S.mine.k)!=="adult"||p.ab)return "";const s=D.cats[P[x.id].ci].subs[P[x.id].si].items.filter(i=>i.id!==x.id&&fitOf(i)).filter(i=>{const q=fitOf(i);return q.adult&&q.gar===p.gar&&q.top===p.top}).slice(0,2);
  return s.length?`<div class="sz-same" data-noi18n><h3>${esc(FT("Your size on other products"))}</h3>${s.map(i=>`<div><img alt="" data-th="${i.id}" width="64" height="64"><span><b>${esc(T(i.n))}</b><small>${FF("Your size: {0}",ltr(S.mine.k))}</small></span></div>`).join("")}</div>`:""}
function openFit(view){const x=it(),p=fitOf(x);if(!p)return;SVF.open(p,{name:T(x.n),view,reg:S.reg,use(r){S.reg=r.reg;S.slist=r.list;
    if(r.kind==="team"){Object.keys(S.sizes).forEach(k=>{if(listFor(k)===r.list)delete S.sizes[k]});Object.assign(S.sizes,r.sizes);S.mine=null;S.order.kind="order"}
    else{S.sizes[r.key]=(+S.sizes[r.key]||0)+1;S.mine={k:r.key,len:r.len};S.order.size=r.key;if(r.len)S.alen=r.len}
    save();if(S.step===0){rProduct();toast(FF("Your choice: {0}",mineTxt()))}else render();foot();priceChip()}})}
function rSizes(){const x=it(),v=$("#or-b"),p=fitOf(x);const top=rules(x).lab&&!!(p&&p.adult);const one=sizeSet(x).length===1;
  v.innerHTML=`<div class="sv-two sz"><div><h2>${esc(T(one?"How many pieces do you need?":"How many pieces in each size?"))}</h2>${p?fitCards(p):""}<p class="sv-note">${esc(T(one?"Type the number of pieces, or use the + and − buttons.":"Type the number of pieces for each size, or use the + and − buttons. Leave a size at 0 if you do not need it."))} ${esc(T("Order from 1 piece. The more you order, the lower the price per piece."))}</p>
   <div id="sz-g">${sizeGrid()}</div>
   ${top?`<h2>${esc(T("Team names (optional)"))}</h2><label class="sv-lab" for="sv-names">${esc(T("One per line: name, number, size"))}</label><textarea id="sv-names" rows="5" placeholder="Laila, 7, M&#10;Omar, 10, L">${esc(S.names)}</textarea>`:""}</div>
   <div class="sz-side"><div class="sv-pricecard" id="sv-pcard"></div>${p?sameSize(x,p):""}</div></div>`;pcardPrice();SVF.fill(v);if(p&&S.mine)loadThumbs(P[x.id].cat).then(paintThumbs)}
/* the grid is on the sizes screen and in the full order: draw it again where it is, keep the focus */
function regridSizes(sel){const b=$("#sz-g");if(!b)return;b.innerHTML=sizeGrid();const e=$(sel,b);if(e)e.focus({preventScroll:true})}
const alenTxt=()=>S.alen?ltr(S.alen+" ("+Math.round(S.alen*2.54)+" cm)"):esc(FT("Not chosen yet"));
/* the sizes as they go to the team, for example "M × 3, L × 2 (America)" */
function sizeSum(){const x=it(),q=S.order.kind==="sample"?[[S.order.size||sizeLists(x)[0][1][Math.min(2,sizeLists(x)[0][1].length-1)],1]]:sizeSet(x).filter(k=>+S.sizes[k]).map(k=>[k,S.sizes[k]]);if(!q.length)return esc(FT("Not chosen yet"));
  const reg=q.some(([k])=>listFor(k)==="adult")?" ("+esc(FT(REGS.find(r=>r[0]===S.reg)[1]))+")":"";return q.map(([k,n])=>`<bdi dir="${ar()&&listFor(k)!=="adult"?"rtl":"ltr"}">${esc(sizeTxt(k,x))} × ${n}</bdi>`).join(ar()?"، ":", ")+reg}
function bumpSize(s,d){S.sizes[s]=Math.max(0,(+S.sizes[s]||0)+d);save();$$("[data-size]").forEach(i=>{if(i.dataset.size===s)i.value=S.sizes[s]||""});qtyChanged()}
function qtyChanged(){const u=$("#sz-sum");if(u)u.innerHTML=sizeSum();$$(".sv-tq").forEach(e=>e.textContent=totalQty());pcardPrice();priceChip()}
function pcardPrice(){const el=$("#sv-pcard");if(!el)return;const q=totalQty();
  el.innerHTML=`<h3>${esc(T("Your price"))}</h3>${q?`<p class="big"><b data-noi18n>${esc(money(unit(q)))}</b> ${esc(T("per piece"))}</p><p>${esc(T("Total for {0} pieces").replace("{0}",q))}: <b data-noi18n>${esc(money(unit(q)*q))}</b></p>`:`<p class="sv-note">${esc(T("Enter quantities to see your price."))}</p>`}
   <table><caption>${esc(T("Price per piece by quantity"))}</caption><thead><tr><th>${esc(T("Pieces"))}</th><th>${esc(T("From"))}</th></tr></thead><tbody>${BR.map((b,i)=>`<tr class="${q&&bi(q)===i?"on":""}"><td data-noi18n>${b}+</td><td data-noi18n>${esc(money(unit(b)))}</td></tr>`).join("")}</tbody></table>
   <p class="sv-note">${esc(T("From prices. The final price depends on fabric, quantity and method, and on quotes from up to 5 production partners. You see the final price before you pay."))}</p>`}

/* CART: every product of this order, each one a full copy of its design with its own pictures */
const CK="pt_sv3_cart";let askDel="";
const cart=()=>{try{return JSON.parse(localStorage.getItem(CK)||"[]").filter(c=>P[c.pid])}catch(e){return []}};
const cartSave=l=>{try{localStorage.setItem(CK,JSON.stringify(l))}catch(e){toast(T("Your browser storage is full. Delete an old design first."))}};
function cartPut(pics){S.cid=S.cid||"c"+Date.now();const l=cart(),i=l.findIndex(c=>c.cid===S.cid),e=JSON.parse(JSON.stringify(S));e.pics=pics||(i>=0?l[i].pics:null)||[];if(i>=0)l[i]=e;else l.push(e);cartSave(l);save()}
/* run something as if another product of the order was open */
function asItem(c,fn){if(c.cid===S.cid)return fn();const k=S;S=Object.assign(blank(),c);S.order=Object.assign({},c.order,{kind:k.order.kind});try{return fn()}catch(e){return ""}finally{S=k}}
function cartOpen(c,step,sub){const o=S.order;const n=Object.assign(blank(),JSON.parse(JSON.stringify(c)));delete n.pics;delete n.pic;n.order=Object.assign({},n.order,{kind:o.kind,where:o.where,notes:o.notes});n.step=step;n.sub=sub||0;reset(n);if(step===3&&sub){S.sub=sub;save();render()}}
const sampleSize=x=>S.order.size||sizeLists(x)[0][1][Math.min(2,sizeLists(x)[0][1].length-1)];
function itemDl(){const x=it(),o=S.order;return `<dl class="sv-dl">${(m=>m?`<dt>${esc(T("Fabric"))}</dt><dd>${esc(T(m.n))}</dd>`:"")(matOf(x))}<dt>${esc(T("Colour"))}</dt><dd>${S.parts&&partsOf(x).length?partsOf(x).map(([k,l])=>`<span class="pt-o"><i style="--c:${partCol(k)[0]}"></i>${esc(T(l))}: ${esc(T(partCol(k)[1]))}</span>`).join("")+(x.pcs?"":`<small class="pt-n">${esc(T("Cut and sewn in parts. We confirm the minimum quantity and the price with you."))}</small>`):esc(T(S.colN))}${S.aop?`<span class="pt-o">${esc(T(aopTxt()))}</span>${S.aop.cuts?cutsOf(x).map(([k,l])=>`<span class="pt-o">${esc(T(l))}: ${esc(cutKey(k)&&DES.by[cutKey(k)]?nameOf(DES.by[cutKey(k)]):T("Plain"))}</span>`).join(""):""}`:""}</dd>
   ${beltOn()?`<dt>${esc(T("Belt"))}</dt><dd>${beltTxt()}</dd>`:""}<dt>${esc(T("Print areas"))}</dt><dd>${usedAreas().map(a=>`<span class="pt-o">${esc(areaName(areaById(a))||a)} (${esc(T(C.M[S.meth[a]||defMeth(a)][0]))})<small class="fr-t">${frameTxt(a)}</small></span>`).join("")||esc(T(S.aop?aopTxt():"No design yet"))}</dd>${accOf().length?`<dt>${esc(T("Accessories"))}</dt><dd>${accNames()}</dd>`:""}${rules(x).lab?`<dt>${esc(T("Brand label"))}</dt><dd data-noi18n>${esc(T(C.LABELS.find(l=>l[0]===S.lab.type)[1]))}${S.lab.type!=="none"&&S.lab.brand?" · "+esc(S.lab.brand):""}${S.lab.tag?" · "+esc(T("Hang tag")):""}</dd>`:""}${refs().length?`<dt>${esc(T("Your pictures"))}</dt><dd>${esc(T("Our team makes the print file from them and sends it to you to approve."))}</dd>`:""}<dt>${esc(T("Packaging"))}</dt><dd data-noi18n>${esc(packTxt()+(S.box.mode==="own"&&S.box.own?(ar()?"، ":", ")+T("with your own ready design"):""))}</dd>${fitOf(x)&&fitOf(x).ab?`<dt>${esc(FT("Abaya length"))}</dt><dd data-noi18n>${alenTxt()}</dd>`:""}</dl>`}
function itemRow(c,i,n){const me=c.cid===S.cid;return asItem(c,()=>{const x=it(),o=S.order,q=totalQty(),smp=o.kind==="sample",ls=sizeLists(x),vs=sumViews(x);
  return `<li class="oi${!smp&&!q?" need":""}" data-cid="${c.cid}"><div class="oi-h"><i data-noi18n>${i+1}</i><h3>${esc(T(x.n))}</h3><button type="button" class="sv-btn ghost" data-oi="edit">${esc(T("Edit"))}</button><button type="button" class="sv-btn ghost del" data-oi="ask">${esc(T("Delete"))}</button></div>
   ${askDel===c.cid?`<div class="oi-q" role="alert"><b>${esc(T("Delete this product from your order?"))}</b><button type="button" class="sv-btn del" data-oi="del">${esc(T("Yes, delete"))}</button><button type="button" class="sv-btn ghost" data-oi="no">${esc(T("Keep it"))}</button></div>`:""}
   <div class="oi-p">${me?vs.map(([k,l])=>`<figure><canvas data-sum="${k}" width="360" height="360"></canvas><figcaption>${esc(T(l))}</figcaption></figure>`).join("")+`<figure><canvas id="or-bx" width="360" height="360"></canvas><figcaption>${esc(T("Packaging"))}</figcaption></figure>`:(c.pics||[]).map(p=>`<figure><img alt="" src="${p[1]}" width="360" height="360"><figcaption>${esc(T(p[0]))}</figcaption></figure>`).join("")}${refs().map(q=>`<figure><img alt="" data-upi="${q.id}" width="360" height="360" class="rf"><figcaption>${esc(T("Your picture"))}</figcaption></figure>`).join("")}</div>
   <div class="oi-b">${smp?`<label for="ss-${c.cid}">${esc(T("Sample size"))}</label><select id="ss-${c.cid}" data-ssz="${c.cid}" data-noi18n>${ls.map(([l,zs])=>{const u=zs.map(z=>`<option value="${esc(z)}" ${sampleSize(x)===z?"selected":""}>${esc(sizeTxt(z,x))}</option>`).join("");return ls.length>1?`<optgroup label="${esc(FT(LISTN[l]))}">${u}</optgroup>`:u}).join("")}</select><span>${esc(T("1 sample piece"))}</span>`
     :`<div><b>${q?`<span data-noi18n>${q}</span> ${esc(T("pieces"))}`:esc(T("No quantity yet"))}</b>${q?`<small data-noi18n>${sizeSum()}</small>`:""}</div><button type="button" class="sv-btn ghost" data-oi="qty">${esc(T(q?"Change quantity":"Choose quantity"))}</button>${q?`<span class="oi-m" data-noi18n>${esc(money(unit(q)*q))}</span>`:""}`}</div>
   <details><summary>${esc(T("All the details"))}</summary>${itemDl()}</details></li>`})}
async function rOrder(){fixPack();const x=it(),v=$("#or-b"),o=S.order;cartPut();const l=cart(),n=l.length,tot=o.kind==="order"?l.reduce((a,c)=>{const r=asItem(c,()=>[totalQty(),totalQty()?unit(totalQty())*totalQty():0]);return [a[0]+r[0],a[1]+r[1]]},[0,0]):0;
  v.innerHTML=`<div class="sv-two oo"><div><h2>${esc(T("Products in your order"))} <span class="oo-n" data-noi18n>${n}</span></h2><ol class="ol">${l.map((c,i)=>itemRow(c,i,n)).join("")}</ol><button type="button" class="sv-btn ghost wide oo-a" data-act="addprod">+ ${esc(T("Add another product"))}</button></div>
   <div><h2>${esc(T("Sample or full order?"))}</h2><div class="sv-cards">
    <button type="button" class="sv-card${o.kind==="sample"?" on":""}" data-ok="sample" aria-pressed="${o.kind==="sample"}"><b>${esc(T("Order a sample first"))}</b><small>${esc(T("One finished piece to check fit, colour and print. Ready in 5 to 14 days. The sample fee is credited to your order."))}</small></button>
    <button type="button" class="sv-card${o.kind==="order"?" on":""}" data-ok="order" aria-pressed="${o.kind==="order"}"><b>${esc(T("Place the full order"))}</b><small>${esc(T("We confirm the final price and timeline with you before production starts."))}</small></button></div>
    ${o.kind==="order"&&tot[0]?`<div class="sv-obox oo-t"><span>${esc(T("Your whole order"))}</span><b><span data-noi18n>${tot[0]}</span> ${esc(T("pieces"))}</b><b data-noi18n>${esc(money(tot[1]))}</b></div>`:""}
    <h2>${esc(T("Delivery"))}</h2><div class="sv-cards"><button type="button" class="sv-card${o.where==="egypt"?" on":""}" data-ow="egypt" aria-pressed="${o.where==="egypt"}"><b>${esc(T("Inside Egypt"))}</b><small>${esc(T("1 to 2 days after it is ready."))}</small></button><button type="button" class="sv-card${o.where==="abroad"?" on":""}" data-ow="abroad" aria-pressed="${o.where==="abroad"}"><b>${esc(T("Outside Egypt"))}</b><small>${esc(T("3 to 5 days after it is ready."))}</small></button></div>
    <label class="sv-lab" for="sv-notes">${esc(T("Notes for our team (optional)"))}</label><textarea id="sv-notes" rows="3">${esc(o.notes)}</textarea>
    </div></div>`;
  upPics(v);bxPaint($("#or-bx"),360,360);await wake();await readyAop();
  const vs=sumViews(x);for(const [k] of vs){const c=$(`canvas[data-sum="${k}"]`),q=await(/^fin/.test(k)?finSpec(+k.slice(3)):spec(k));if(c&&q)paintOn(c,q,360,360,fitView(q,360,360,q.box,1.12),{bg:"#EDF1F3"})}
  /* keep small pictures of this product, for when another one is open */
  const id=S.cid;setTimeout(()=>{if(S.step!==3||S.cid!==id)return;const f=c=>{const m=document.createElement("canvas");m.width=m.height=280;m.getContext("2d").drawImage(c,0,0,280,280);return m.toDataURL("image/jpeg",.8)};try{cartPut(vs.map(([k,l])=>[l,$(`canvas[data-sum="${k}"]`)]).filter(q=>q[1]).map(q=>[q[0],f(q[1])]).concat($("#or-bx")?[["Packaging",f($("#or-bx"))]]:[]))}catch(e){}},1200)}
function cartDel(cid){askDel="";const l=cart().filter(c=>c.cid!==cid);cartSave(l);if(cid!==S.cid){rOrder();return}if(l.length)cartOpen(l[l.length-1],3,subs().length-1);else reset(blank());toast(T("Deleted"))}

/* ---------- My Designs ---------- */
function lib(){try{return JSON.parse(localStorage.getItem(LIB)||"[]")}catch(e){return []}}
function keep(){keepView();const l=lib();const i=l.findIndex(d=>d.id===S.id);S.id=S.id||("d"+Date.now());S.saved=new Date().toISOString().slice(0,10);const e=JSON.parse(JSON.stringify(S));if(i>=0)l[i]=e;else l.unshift(e);try{localStorage.setItem(LIB,JSON.stringify(l.slice(0,30)))}catch(err){toast(T("Your browser storage is full. Delete an old design first."));return}toast(T("Saved to My Designs"))}
/* start again: the design in work moves to My Designs and leaves the order */
function newStart(pid){keepView();const pic=picNow();toLib(S,pic);cartSave(cart().filter(c=>c.cid!==S.cid));try{localStorage.removeItem(THK)}catch(e){}const nav=S.nav,s=blank();if(pid){s.pid=pid;s.step=1;s.nav=nav}reset(s);if(pid){startCol();save();render()}top0();toast(T("New design. The one before is in My Designs."))}
function openNew(){const x=it();if(!x||!hasWork(S)){newStart(S.step>0?S.pid:"");return}const d=$("#sv-lib");d.innerHTML=`<div class="sv-libin"><h2>${esc(T("New design"))}</h2><p>${esc(T("The design you are working on stays safe in My Designs."))}</p><div class="sv-nw"><button type="button" data-nw="same"><canvas width="200" height="200"></canvas><b>${esc(T("Same product, from the beginning"))}</b><small>${esc(T(x.n))}</small></button><button type="button" data-nw="other"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.500 13.500v6M13.500 16.500h6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${esc(T("Another product"))}</b><small>${esc(T("Choose from all the products"))}</small></button></div><div class="sv-row"><button type="button" class="sv-btn ghost" data-act="closelib">${esc(T("Cancel"))}</button></div></div>`;d.showModal();const v=viewsOf(x)[0][0];spec(sideOf(v)).then(q=>{const c=$("canvas",d);if(q&&c)c.getContext("2d").drawImage(SVK.draw(q,{w:200,h:200,view:fitView(q,200,200,q.box,1.06),col:"#FFFFFF"}),0,0)}).catch(()=>{})}
function openLib(){const d=$("#sv-lib"),l=lib();d.innerHTML=`<div class="sv-libin"><h2>${esc(T("My Designs"))}</h2>${l.length?`<p>${esc(T("Press a design to continue it."))}</p><ul>${l.map((x,i)=>`<li><button type="button" data-open="${i}">${x.pic?`<img alt="" src="${x.pic}" width="96" height="96">`:`<i class="ph" style="--c:${esc(x.col||"#fff")}"></i>`}<b data-noi18n>${esc(P[x.pid]?T(P[x.pid].it.n):"")}</b><small data-noi18n>${esc((x.saved||"").replace("T"," "))}</small></button><button type="button" data-ldelx="${i}" aria-label="${esc(T("Delete"))}">${esc(T("Delete"))}</button></li>`).join("")}</ul>`:`<p>${esc(T("No designs yet. Every design you start is kept here by itself."))}</p>`}<div class="sv-row"><button type="button" class="sv-btn ghost" data-act="newd">${esc(T("Start a new design"))}</button><button type="button" class="sv-btn" data-act="closelib">${esc(T("Close"))}</button></div></div>`;d.showModal()}

/* ---------- render ---------- */
/* a product is chosen in one place only: the page Design Your Own, in the order that was approved */
function toPick(){const n=cart().length;try{if(n)localStorage.setItem(ADK,JSON.stringify({t:Date.now(),n,order:{kind:S.order.kind,where:S.order.where,notes:S.order.notes},lab:S.lab}));else localStorage.removeItem(ADK)}catch(e){}
  const c=url.get("c"),to="design-your-own.html?"+(n?"add":"pick")+"=1"+(c&&!S.pid?"#c="+encodeURIComponent(c):"");stillHere.off=1;stillHere();if(S.pid){S.step=S.step||1;save();location.href=to}else{save();location.replace(to)}}
function render(){if(S.step===0){toPick();return}document.body.dataset.step=S.step;steps();if(S.step!==1)closeCanvas();$$(".sv-view").forEach(v=>{v.hidden=+v.dataset.v!==S.step;if(v.hidden)v.innerHTML=""});[rProduct,rDesign,rPreview,rOrderAll][S.step]();foot();syncHist()}

/* ---------- events ---------- */
document.addEventListener("click",e=>{const t=e.target.closest("button,[data-nav]");if(!t)return;const d=t.dataset;
  if(d.go!=null){go(+d.go);return}
  if(d.act){const a=d.act;
    if(a==="next"){if(S.step===0&&!S.pid)return;go(S.step+1)}
    else if(a==="back1")go(1);
    else if(a==="near")near((sel()||{}).area||S.area,5);
    else if(a==="keepold"){const o=sel(),m=movedFrom;if(o&&m)revive(pack(o)).then(c=>{if(!c)return;S.area=m.from;movedFrom=null;c.scaleX=c.scaleY=1;place(c,o.kind,.8).then(()=>{if(c.acc)accSize(c);near(m.from)})})}
    else if(a==="clearall"){Object.keys(live).forEach(k=>{if(Array.isArray(live[k]))live[k]=[]});S.aop=null;aopImg=null;aopWhere="all";S.belt=null;showObjs();commit();panel();side();redraw();toast(T("Removed. Press Undo to bring it back."))}
    else if(a==="ask"){const b=t.parentNode;b.innerHTML=`<b>${esc(T("Delete this design? You cannot bring it back."))}</b><button type="button" class="sv-btn del" data-act="deldes">${esc(T("Yes, delete"))}</button><button type="button" class="sv-btn ghost" data-act="noask">${esc(T("Keep it"))}</button>`;$("button",b).focus()}
    else if(a==="noask")render();
    else if(a==="deldes"){if(S.id){const l=lib().filter(q=>q.id!==S.id);try{localStorage.setItem(LIB,JSON.stringify(l))}catch(q){}}if(S.cid)cartDel(S.cid);else{reset(blank());toast(T("Deleted"))}}
    else if(a==="addprod"){cartPut();toPick()}
    else if(a==="seecart"){const l=cart();if(l.length){const c=l[l.length-1];cartOpen(c,3,asItem(c,()=>subs().length)-1)}}
    else if(a==="nextsub"){S.sub++;save();render();top0()}
    else if(a==="back")uiBack();
    else if(a==="meth"){methOpen=true;side();$("#sv-right").scrollTop=0}
    else if(a==="methx"){methOpen=false;side()}
    else if(a==="help")helpBox();
    else if(a==="addtext"){const v=($("#sv-tx").value||"").trim();if(!v){$("#sv-tx").focus();toast(T("Type your text first"));return}if(txLive()&&txNow.text.trim()===v){txNow=null;$("#sv-tx").value="";txBtn();$("#sv-tx").focus();toast(T("Type the next text"));return}typeText()}
    else if(a==="undo")travel(-1);
    else if(a==="redo")travel(1);
    else if(a==="cutoff"){const c=allCuts();c[cutOn]="";const l=Object.values(c).filter(Boolean);if(!l.length){S.aop=null;aopImg=null}else{S.aop.cuts=c;if(!l.includes(S.aop.key))S.aop.key=l[0]}readyAop().then(redraw);commit();$$(".ds-g button.on[data-des]").forEach(b=>b.classList.remove("on"));reCut();guides();side()}
    else if(a==="aopoff"){S.aop=null;aopWhere="all";aopImg=null;commit();reCut();$$(".ds-g .on").forEach(b=>b.classList.remove("on"));guides();side()}
    else if(a==="keep")keep();
    else if(a==="share")share();
    else if(a==="send")send();
    else if(a==="closelib")$("#sv-lib").close();
    else if(a==="newd"){$("#sv-lib").close();openNew()}
    return}
  if(d.nav){if(d.nav==="home"){S.nav={c:-1,s:-1,q:"",g:""}}else if(d.nav==="cat"){S.nav.s=-1;S.nav.g=""}save();rProduct();steps();return}
  if(d.c!=null&&t.classList.contains("sv-cat")){S.nav={c:+d.c,s:-1,q:"",g:""};save();rProduct();steps();top0();return}
  if(d.s!=null&&t.classList.contains("sv-sub")){S.nav.s=+d.s;S.nav.g="";save();rProduct();steps();top0();return}
  if(d.g!=null&&t.closest(".sv-gf")){S.nav.g=d.g;save();rProduct();return}
  if(d.id){if(S.pid!==d.id){const nav=S.nav,keepAop=S.aop;S=blank();S.nav=nav;S.pid=d.id;startCol();if(keepAop&&canAop(it())){S.aop=keepAop;delete S.aop.cuts}fresh()}save();rProduct();foot();steps();if(phone()){const el=$(".sv-pside");if(el)el.scrollIntoView({behavior:"smooth",block:"start"})}return}
  if(d.sub!=null){S.sub=+d.sub;save();render();top0();return}
  if(d.shot){openShot(d.shot);return}
  if(d.pz){pz=clamp(pz*(+d.pz>0?1.5:1/1.5),1,6);rShot();return}
  if(d.z!=null){const z=+d.z;if(z===0){zoom=1;place0()}else setZoom(z>0?zoom*1.35:zoom/1.35);return}
  if(d.mat){const o=S.mat;S.mat=d.mat;matPicked(d.mat,o);commit();panel();redraw();return}
  if(d.col){setCol(d.col,d.coln);commit();if(S.parts){panel();side()}else $$("[data-col]").forEach(b=>b.classList.toggle("on",b.dataset.col===d.col));guides();redraw();return}
  if(d.pm){if(d.pm==="1"&&S.tool!=="col"){S.tool="col";document.body.dataset.toolFirst=1;if(!S.parts)partMode(true);else panel();$("#sv-panel").scrollTop=0;if(phone())scrollTo(0,0)}else partMode(d.pm==="1");return}
  if(d.pt){partOn=d.pt;if(S.tool!=="col"){S.tool="col";document.body.dataset.toolFirst=1;$("#sv-panel").scrollTop=0;if(phone())scrollTo(0,0)}panel();return}
  if(d.combo){Object.assign(S,comboOf(combos()[+d.combo][1]));commit();panel();side();guides();redraw();return}
  if(d.bt){if(d.bt==="add")beltSet({});else if(d.bt==="off"){S.belt=null;beltPick=0;commit();panel();side();redraw()}else beltLib(d.bt==="pick");return}
  if(d.bst){beltSet({st:d.bst});return}if(d.bmo){beltSet({mode:d.bmo}).then(()=>{if(d.bmo==="pat"&&!S.belt.key)beltLib(1);else if(beltPick&&d.bmo!=="pat"){beltPick=0;panel()}});return}
  if(d.bbd){beltSet({bd:d.bbd});return}if(d.bth!=null){beltSet({th:d.bth});return}if(d.bcol){beltSet({col:d.bcol});return}if(d.bmet){beltSet({met:d.bmet});return}
  if(d.aopgo){goAop(d.aopgo);return}
  if(d.cut){cutOn=d.cut;const v=/^([lr]s|h|r)$/.test(cutOn)&&curView==="back"?"back":cutView(it(),cutOn);/* always the whole garment, never zoomed on one sleeve */S.area="";if(curView!==v)openView(v);reCut();$$(".ds-g button[data-des]").forEach(b=>b.classList.toggle("on",b.dataset.des===cutKey(cutOn)));return}
  if(d.upcut!=null){upCut(+d.upcut);return}
  if(d.updel!=null){S.refs=refs().filter((q,i)=>i!==+d.updel);save();panel();return}
  if(d.tool){if(d.tool==="pat"&&S.tool!=="pat"||d.tool==="des"&&S.tab==="p"){S.cat="";beltPick=0}S.tool=d.tool;S.tab=d.tool==="pat"?"p":d.tool==="des"&&S.tab==="p"?"g":S.tab;save();document.body.dataset.toolFirst=1;panel();$("#sv-panel").scrollTop=0;if(phone())scrollTo(0,0);return}
  if(d.tab){S.tab=d.tab;S.cat="";save();panel();return}
  if(d.cat!=null&&t.closest(".ds-ch")){S.cat=d.cat;save();$$(".ds-ch [data-cat]").forEach(b=>b.classList.toggle("on",b===t));regrid();return}
  if(d.des){pick(d.des);return}
  if(d.frame){addFrame(d.frame);return}
  if(d.view){const a=areaById(S.area);if(!isSleeve(d.view)&&a&&(isSleeve(a.id)||a.v!==d.view))S.area="";openView(d.view);return}
  if(d.area){const o=sel();if(o)moveTo(o,d.area);else Promise.resolve(setArea(d.area)).then(()=>near(d.area));return}
  if(d.sl){S.aop.sleeves=d.sl!=="body";S.aop.body=d.sl!=="sleeves";delete S.aop.cuts;aopWhere=d.sl;reCut();commit();side();redraw();return}
  if(d.meth){const o=sel();setMeth(o?o.area:S.area,d.meth);commit();$$(".sv-meth").forEach(b=>{const on=b===t;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});redraw();toast(T("Print method:")+" "+T(C.M[d.meth][0]));return}
  if(d.hq){$("#sv-help").dataset.q=d.hq;$$("[data-hq]").forEach(b=>b.classList.toggle("on",b===t));helpPick();return}
  if(d.hd){$("#sv-help").dataset.d=d.hd;$$("[data-hd]").forEach(b=>b.classList.toggle("on",b===t));helpPick();return}
  if(d.font){tfont=d.font;$$("[data-font]").forEach(b=>b.classList.toggle("on",b===t));reText();return}
  if(d.tsty){tsty=+d.tsty;$$("[data-tsty]").forEach(b=>b.classList.toggle("on",b===t));reText();return}
  if(d.tcol){tcol=d.tcol;$$("[data-tcol]").forEach(b=>b.classList.toggle("on",b===t));reText();return}
  if(d.idea){$("#sv-tx").value=d.idea;typeText();return}
  if(d.nst!=null){addName(+d.nst);return}
  if(d.tpl!=null){applyTpl(+d.tpl);return}
  if(d.layer!=null){const o=allObjs()[+d.layer];if(!o)return;const a=areaById(o.area),want=isSleeve(a.id)?a.id:a.v;(async()=>{if(curView!==want){S.area=a.id;await openView(want)}fc.setActiveObject(o);guides()})();return}
  if(d.o){const o=sel();if(!o)return;const F=frame(areaById(o.area),sp0);
    if(d.o==="del")drop(o);
    else if(d.o==="center"){o.set({left:F.x,top:F.y,angle:F.ang});o.setCoords();commit();redraw();if(TEE()){side();toast(T("It is in the middle now."))}}
    else if(d.o==="up"){const l=live[sideOf(curView)];l.push(l.splice(l.indexOf(o),1)[0]);commit();redraw();if(TEE()){side();toast(T("It is above the other design now."))}}
    else if(d.o==="dup")revive(pack(o)).then(c=>{if(!c)return;c.set({left:o.left+2*F.u,top:o.top+2*F.u});c.setCoords();live[sideOf(curView)].push(c);fc.add(c);fc.setActiveObject(c);commit();redraw()});
    return}
  if(d.ocol){const o=sel();if(o)textCol(o,d.ocol);return}
  if(d.let!=null){letOn=+d.let;side();return}
  if(d.mix){const o=sel();if(o)mixLetters(o,isEmb(S.meth[o.area]||defMeth(o.area,[o])));return}
  if(d.fr){if(d.fr==="std")frameReset();else frameOn(1),side();return}
  if(d.bigm){const a=frameArea();if(a){setMeth(a.id,d.bigm);commit();side();redraw();toast(T("Now pull the frame bigger."))}return}
  if(d.embOff){setMeth(d.embOff,PRN(rules(it()).meth));commit();side();redraw();return}
  if(d.embOn){setMeth(d.embOn,"embroidery");commit();side();redraw();return}
  if(d.stitch){S.emb=S.emb||{};S.emb[d.aid]=Object.assign(embOf(d.aid),{st:d.stitch});commit();side();redraw();return}
  if(d.thr!=null){const id=(sel()||{}).area||S.area;S.emb=S.emb||{};[id,artIn(id).some(o=>o.kind==="border")?pairOf(id):""].filter(Boolean).forEach(q=>{const e=embOf(q);if(thOn){const m=Object.assign({},e.map);if(d.thr)m[thOn]=d.thr;else delete m[thOn];S.emb[q]=Object.assign(e,{map:m,col:""})}else S.emb[q]=Object.assign(e,{col:d.thr},d.thr?{}:{map:null,mood:""})});commit();side();redraw();return}
  if(d.border){addBorder(d.border);return}
  if(d.ebd){const L=areaList(),ok=/^[tb]?(ol|or|lk|rk|hm|bh|ls|rs|lo|ro|nk|wb)$/;if(!ok.test(S.area)){const n=["nk","hm","ol","lk","thm","ls","lo","wb"].map(areaById).find(Boolean)||L.find(a=>ok.test(a.id));if(!n)return;S.area=n.id}const at=S.area;addBorder(d.ebd).then(()=>near(at));return}
  if(d.eg){embG=d.eg;panel();return}
  if(d.ag){accG=d.ag;panel();return}
  if(d.mot){addMotif(d.mot);return}
  if(d.emd){t.classList.add("wait");toEmb().then(()=>pick(d.emd)).finally(()=>t.classList.remove("wait"));return}
  if(d.elt!=null){addLetter(+d.elt);return}
  if(d.acc){addAcc(d.acc);return}
  if(d.accol){accCol(d.accol);return}
  if(d.thm!=null){thOn=d.thm;side();return}
  if(d.mood!=null||d.thn){const id=(sel()||{}).area||S.area;S.emb=S.emb||{};[id,artIn(id).some(o=>o.kind==="border")?pairOf(id):""].filter(Boolean).forEach(q=>{S.emb[q]=Object.assign(embOf(q),d.thn?{n:+d.thn}:{mood:d.mood,col:"",map:null})});thOn="";commit();side();redraw();return}
  if(d.lab){S.lab.type=d.lab;save();rLabels();return}
  if(d.lbg){S.lab.bg=d.lbg;save();rLabels();return}
  if(d.lfg){S.lab.fg=d.lfg;save();rLabels();return}
  if(d.tbg){S.lab.tagBg=d.tbg;S.lab.tagFg=/^#(F|E|D)/i.test(d.tbg)?"#1C1B1A":"#FFFFFF";save();rLabels();return}
  if(d.pack){S.pack=d.pack;bxTab=(SVX.K[d.pack]||{}).col===0?"g":"p";bxShown=11;bxInk();save();rPack();foot();if(phone()){const e=$(".bx-p");if(e)e.scrollIntoView({behavior:"smooth",block:"start"})}return}
  if(d.bxf){S.box.font=d.bxf;save();$$("[data-bxf]").forEach(b=>{const on=b===t;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});bxDraw();return}
  if(d.bfg||d.bbg){if(d.bfg)S.box.fg=d.bfg;else{S.box.col=d.bbg;bxInk()}save();["bfg","bbg"].forEach(k=>$$("[data-"+k+"]").forEach(b=>b.classList.toggle("on",b.dataset[k]===(k==="bfg"?S.box.fg:S.box.col))));bxDraw();return}
  if(d.bxm!=null){S.box.mode=d.bxm;save();rPack();return}if(d.bxfit){S.box.fit=d.bxfit;save();$$("[data-bxfit]").forEach(b=>{const on=b===t;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});bxDraw();return}if(d.bxs!=null){bxSub=d.bxs;bxShown=11;bxQ="";$("#bx-q").value="";bxGrid();return}
  if(d.bxt){bxTab=d.bxt;bxSub="";bxShown=11;bxQ="";const q=$("#bx-q");q.value="";$$("[data-bxt]").forEach(b=>{const on=b===t;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});bxGrid();return}
  if(d.bxd!=null){const p=d.bxd?DES.by[d.bxd].kind==="p":bxTab==="p";if(p)S.box.pat=d.bxd;else{S.box.art=d.bxd;if(d.bxd&&S.box.up){S.box.up="";save();rPack();return}}save();$$(".bx-g [data-bxd]").forEach(b=>b.classList.toggle("on",b.dataset.bxd===d.bxd));const z=$("#bx-sz");if(z)z.hidden=!S.box.pat;const sm=$("#bx-same");if(sm)sm.checked=!!S.aop&&S.box.pat===S.aop.key;bxDraw();return}
  if(d.bx){if(d.bx==="more"){bxShown+=24;bxGrid()}else{if(d.bx==="noown")S.box.own="";else if(d.bx==="noup")S.box.up="";else bxNew();save();$("#bx-c")||!TEE()?rPack():rLabels()}return}
  if(d.qu!=null){bumpSize(d.qu,1);return}
  if(d.qd!=null){bumpSize(d.qd,-1);return}
  if(d.fit){openFit(d.fit);return}
  if(d.sl2){S.slist=d.sl2;save();regridSizes(`[data-sl2="${d.sl2}"]`);return}
  if(d.rg){S.reg=d.rg;save();regridSizes(`[data-rg="${d.rg}"]`);qtyChanged();return}
  if(d.al){S.alen=S.alen===d.al?"":d.al;save();regridSizes(`[data-al="${d.al}"]`);const u=$("#sz-al");if(u)u.innerHTML=alenTxt();return}
  if(d.oi){const cid=t.closest("[data-cid]").dataset.cid,c=cart().find(q=>q.cid===cid);if(!c)return;const me=cid===S.cid;
    if(d.oi==="edit"){if(me)go(1);else cartOpen(c,1)}
    else if(d.oi==="qty"){const i=asItem(c,()=>subs().indexOf("size"));if(me){S.sub=i;save();render();top0()}else cartOpen(c,3,i)}
    else if(d.oi==="ask"){askDel=cid;rOrder()}
    else if(d.oi==="no"){askDel="";rOrder()}
    else if(d.oi==="del")cartDel(cid);return}
  if(d.ok){S.order.kind=d.ok;save();rOrder();return}
  if(d.ow){S.order.where=d.ow;save();rOrder();return}
  if(d.open!=null){const x=lib()[+d.open];if(x&&P[x.pid]){$("#sv-lib").close();if(x.id!==S.id){toLib(S,picNow());cartSave(cart().filter(c=>c.cid!==S.cid))}const n=JSON.parse(JSON.stringify(x));delete n.pic;delete n.cid;n.step=1;n.sub=0;reset(Object.assign(blank(),n))}return}
  if(d.ldelx!=null){const l=lib();l.splice(+d.ldelx,1);localStorage.setItem(LIB,JSON.stringify(l));openLib();return}
  if(t.id==="sv-mine"){openLib();return}if(t.id==="sv-new"){openNew();return}if(d.nw){$("#sv-lib").close();newStart(d.nw==="same"?S.pid:"");return}
});
function fresh(){aopWhere=S.aop?aopAt():"all";cutOn="fl";partOn="b";live={};liveFor="";hist=[];hidx=-1;aopImg=null;sp0=null;shotSp=null;methOpen=false}
function reset(s){S=s;cleanSizes();fresh();save();render()}
document.addEventListener("input",e=>{const t=e.target;
  if(t.id==="sv-q"){S.nav.q=t.value.trim();clearTimeout(t._t);t._t=setTimeout(()=>{save();const pos=t.selectionStart;rProduct();steps();const n=$("#sv-q");n.focus();try{n.setSelectionRange(pos,pos)}catch(err){}},250);return}
  if(t.id==="sv-dq"){query=t.value;clearTimeout(t._t);t._t=setTimeout(regrid,200);return}
  if(t.id==="sv-own"){setCol(t.value.toUpperCase(),"Custom colour");if(S.parts){const b=$(`[data-pt="${partOn}"] i`);if(b)b.style.setProperty("--c",t.value)}$$("[data-col]").forEach(b=>b.classList.remove("on"));guides();redraw();clearTimeout(t._t);t._t=setTimeout(commit,300);return}
  if(/^bt-[wyc]$/.test(t.id)&&S.belt){S.belt[{w:"w",y:"y",c:"cm"}[t.id[3]]]=+t.value;const n=$("#bt-wn");if(n)n.innerHTML=ltr(S.belt.w+" cm");redraw();clearTimeout(t._t);t._t=setTimeout(commit,300);return}
  if(t.dataset&&"bcolOwn" in t.dataset&&S.belt){S.belt.col=t.value.toUpperCase();redraw();clearTimeout(t._t);t._t=setTimeout(commit,300);return}
  if(t.id==="sv-ps"&&S.aop){S.aop.cm=+t.value;$("#sv-psn").innerHTML=psNote();redraw();clearTimeout(t._t);t._t=setTimeout(commit,300);return}
  if(t.id==="sv-sz"){const o=sel();if(!o)return;const F=frame(areaById(o.area),sp0),k=+t.value*F.u/o.getScaledWidth();o.scaleX*=k;o.scaleY*=k;o.setCoords();sizeNote(+t.value);redraw();clearTimeout(t._t);t._t=setTimeout(commit,300);return}
  if(t.id==="sv-tx"){typeText();return}
  if(t.id==="sv-etxt"){embTx=t.value;clearTimeout(t._t);t._t=setTimeout(embLetters,180);return}
  if(t.id==="sv-nm"){nameTx=t.value;return}
  if(t.dataset&&t.dataset.size!=null){S.sizes[t.dataset.size]=Math.max(0,parseInt(t.value||"0",10)||0);save();$$("[data-size]").forEach(i=>{if(i!==t&&i.dataset.size===t.dataset.size)i.value=t.value});qtyChanged();return}
  if(t.id==="bx-t"||t.id==="bx-n"||t.id==="bx-z"){const b=S.box;if(t.id==="bx-t")b.text=t.value;else if(t.id==="bx-n")b.line=t.value;else b.size=+t.value;save();clearTimeout(t._t);t._t=setTimeout(bxDraw,60);return}
  if(t.id==="bx-q"){bxQ=t.value;bxShown=11;clearTimeout(t._t);t._t=setTimeout(bxGrid,200);return}
  if(t.dataset&&("bfgOwn" in t.dataset||"bbgOwn" in t.dataset)){if("bfgOwn" in t.dataset)S.box.fg=t.value.toUpperCase();else S.box.col=t.value.toUpperCase();save();clearTimeout(t._t);t._t=setTimeout(bxDraw,60);return}
  if(t.id==="sv-names"){S.names=t.value;save();return}
  if(t.id==="sv-notes"){S.order.notes=t.value;save();return}
  if(t.id==="sv-etx"){const o=sel();if(o){o.set("text",t.value);redraw();clearTimeout(t._t);t._t=setTimeout(commit,300)}return}
  if(!t.hasAttribute)return;
  if(t.hasAttribute("data-tcol-own")){tcol=t.value;reText();return}
  if(t.hasAttribute("data-ocol-own")){const o=sel();if(o){if(letOn>=0)letCol(o,letOn,t.value);else o.set("fill",t.value);redraw();clearTimeout(t._t);t._t=setTimeout(commit,300)}return}
  if(t.id==="sv-lb"||t.id==="sv-ll"||t.id==="sv-tt"){if(t.id==="sv-lb")S.lab.brand=t.value;if(t.id==="sv-ll")S.lab.line=t.value;if(t.id==="sv-tt")S.lab.tagText=t.value;save();
    const lp=$(".lab b");if(lp&&t.id==="sv-lb")lp.textContent=t.value||WH();const ls=$(".lab small");if(ls&&t.id==="sv-ll")ls.textContent=t.value;const tb=$(".tag b");if(tb&&t.id==="sv-lb")tb.textContent=t.value||WH();const ts=$(".tag small");if(ts&&t.id==="sv-tt")ts.textContent=t.value;return}
  if(t.hasAttribute("data-lbg-own")||t.hasAttribute("data-lfg-own")||t.hasAttribute("data-tbg-own")){if(t.hasAttribute("data-lbg-own"))S.lab.bg=t.value;if(t.hasAttribute("data-lfg-own"))S.lab.fg=t.value;if(t.hasAttribute("data-tbg-own"))S.lab.tagBg=t.value;save();const l=$(".lab");if(l){l.style.setProperty("--bg",S.lab.bg);l.style.setProperty("--fg",S.lab.fg)}const g=$(".tag");if(g)g.style.setProperty("--bg",S.lab.tagBg)}
});
document.addEventListener("change",e=>{const t=e.target;if(t.id==="sv-fw"||t.id==="sv-fh"){const v=parseFloat(t.value);if(v>0)frameSize(t.id==="sv-fw"?v:0,t.id==="sv-fh"?v:0);else side();return}
  if(t.dataset.ssz){const cid=t.dataset.ssz;if(cid===S.cid){S.order.size=t.value;save()}else{const l=cart(),c=l.find(q=>q.cid===cid);if(c){c.order=Object.assign({},c.order,{size:t.value});cartSave(l)}}return}
  if(t.dataset.upf){const f=t.files[0],k=t.dataset.upf;upload(f,k);t.value="";return}
  if(t.id==="sv-rights"){upOk=t.checked?1:0;t.closest("label").classList.remove("need");return}
  if(t.id==="bx-same"){S.box.pat=t.checked?S.aop.key:"";save();const z=$("#bx-sz");if(z)z.hidden=!S.box.pat;$$(".bx-g [data-bxd]").forEach(b=>b.classList.toggle("on",b.dataset.bxd===S.box.pat));bxDraw();toast(T(t.checked?"The pattern of your product is on the packaging":"The pattern is removed from the packaging"));return}
  if(t.id==="bx-all"){S.box.all=t.checked;save();bxDraw();return}
  if(t.id==="bx-own"){const f=t.files[0];t.value="";if(!f)return;const ok=$("#bx-ok");if(ok&&!ok.checked){toast(T("Please tick the box to confirm you have the right to print this artwork"));ok.focus();return}prep(f,false,id=>{S.box.own=id;S.box.mode="own";save();rPack();toast(T("Your design is on the packaging"))});return}
  if(t.id==="bx-file"){const f=t.files[0];t.value="";if(!f)return;if(!$("#bx-ok").checked){toast(T("Please tick the box to confirm you have the right to print this artwork"));$("#bx-ok").focus();return}prep(f,true,id=>{S.box.up=id;S.box.art="";save();if($("#bx-c"))rPack();else if(TEE()&&S.step===3)rLabels()});return}
  if(t.id==="sv-tag"){S.lab.tag=t.checked;save();tagRe();return}
  if(t.id==="sv-qr"){S.lab.qr=t.checked;save();rLabels();return}});
document.addEventListener("keydown",e=>{if(S.step!==1||!fc)return;if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;const o=sel();
  if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)){if(o&&o.isEditing)return;e.preventDefault();travel(e.key.toLowerCase()==="y"||e.shiftKey?1:-1);return}
  if(!o||o.isEditing)return;
  if(e.key==="Delete"||e.key==="Backspace"){drop(o);e.preventDefault()}
  const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(m){e.preventDefault();const k=e.shiftKey?6:1.5;o.set({left:o.left+m[0]*k,top:o.top+m[1]*k});o.setCoords();redraw();clearTimeout(sel._t);sel._t=setTimeout(commit,300)}});
function send(){cartPut();const l=cart();for(const c of l){const bad=asItem(c,()=>!usedAreas(1).length&&!S.aop&&!beltOn()&&!refs().length?"empty":S.order.kind==="order"&&!totalQty()?"qty":"");if(bad){toast((l.length>1?T(P[c.pid].it.n)+": ":"")+T(bad==="empty"?"Your design is empty. Add text, a name or a graphic first.":"Enter how many pieces you need in each size."));const e=$(`[data-cid="${c.cid}"] [data-oi="${bad==="empty"?"edit":"qty"}"]`);if(e){e.scrollIntoView({block:"center"});e.focus()}return}}
  keep();const d=$("#sign");$("#sg-form").hidden=false;$("#sg-done").hidden=true;d.showModal();$("#sg-mail").focus()}
document.addEventListener("submit",e=>{if(e.target.id!=="sg-form")return;e.preventDefault();const m=$("#sg-mail");if(!m.checkValidity()){m.reportValidity();return}$("#sg-form").hidden=true;$("#sg-done").hidden=false;sentNow=1;$("#sg-ok").focus()});
document.addEventListener("click",e=>{if(e.target.id==="sg-x"||e.target.id==="sg-ok")$("#sign").close();if(e.target.id==="sg-ok"&&sentNow){sentNow=0;cartSave([]);try{localStorage.removeItem(ADK)}catch(e){}S.cid="";reset(blank())}});let sentNow=0;
window.addEventListener("pt:lang",()=>{if(S.step===1)keepView();render()});
window.addEventListener("pt:cur",()=>{price();if(S.step===3){foot();pcardPrice()}});
/* no file window before the box about the rights is ticked */
document.addEventListener("click",e=>{const l=e.target.closest&&e.target.closest("[data-upk]");if(l&&!upOk&&!upRight())e.preventDefault()},true);
/* a file dropped on the page: the choice under it, or a finished design */
["dragover","drop"].forEach(n=>document.addEventListener(n,e=>{if(S.step!==1||!e.dataTransfer||![...e.dataTransfer.types].includes("Files"))return;e.preventDefault();if(n==="dragover")return;const f=e.dataTransfer.files[0],l=e.target.closest&&e.target.closest("[data-upk]");if(S.tool!=="up"){S.tool="up";panel()}upload(f,l?l.dataset.upk:"art")}));
let bxR;window.addEventListener("resize",()=>{clearTimeout(bxR);bxR=setTimeout(bxDraw,150)});
window.addEventListener("pt:cimg",paintThumbs);
/*TEE*/
window.SV2_TEST={packs:()=>{const o={};for(const id in P){const q=P[id],x=q.it;if(!x||!x.v)continue;const l=C.packIds(x,q.cat,q.sub),bs=l.includes("clear-bag")?C.bagShot(x,q.cat,q.sub):"",k=q.cat+" > "+q.sub,s=l.join(" ")+(bs?" [photo]":"");((o[k]=o[k]||{})[s]=o[k][s]||[]).push(id)}return o},fabs:()=>Object.values(P).map(q=>q.it||q.x||q.item).filter(x=>x&&x.v&&/^(tee|dress|bottom|twill|cap|scarf|towel|bedding|canvas|bag|pubag|polybag|socks|mat)$/.test(rules(x).mat||'')).map(x=>rules(x).mat+' | '+x.n+' | '+matsFor(x,C.MAT[rules(x).mat]||[]).map(m=>m.id).join(' ')).join('\n'),tpDraw:TEE_T.tpDraw,nmDraw:TEE_T.nmDraw,nfs:TEE_T.nfs,mirrored,openOf,opens,splitB,plk,beltSet,canBelt,setMeth,frameLimits:id=>frameLimits(areaById(id)),beltLib,waistOf,LW,addBorder,frameDrag,frameSize,frameReset,frameNote,stdFrame:id=>stdFrame(areaById(id),sp0),setCuts:c=>{const l=Object.values(c).filter(Boolean);S.aop={key:l[0],cm:26,cuts:c};return readyAop()},commit,mixLetters,legsIn,cutsOf,S:()=>S,go,bxLook,pick,openView,setArea,addText,sel,fc:()=>fc,live:()=>live,frame:id=>frame(areaById(id),sp0),spec:()=>sp0,openShot,DES,setAop,reset,blank,areas:()=>areaList().map(a=>a.id),addFrame,name:v=>{nameTx=v},paintOn,wornSpec,shotsOf:()=>shotsOf(it()),finSpec,finPanel,specs};
render();
})();
