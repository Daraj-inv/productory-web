/* ===================================================================================================
   THE DESIGN LIBRARY AS SHELVES (T-shirt trial): sections, groups with a picture and a number, then one group at a time.
   The groups are made by shelves.py. Each group's small pictures sit in one small file.
   =================================================================================================== */
const SHV=((window.SVD||{}).shelves||[]).map(([t,n,l])=>({t,n,l:l.map(([id,m,c,k])=>({id,t,n:m,c,k:k.split(" ").map(i=>DES.list[parseInt(i,36)].key).filter(q=>!RELIG.test(q))}))})),SHB={},SHOF={};
SHV.forEach(s=>s.l.forEach(g=>{SHB[g.id]=g;g.k.forEach(k=>(SHOF[k]=SHOF[k]||[]).push(g))}));
const shTab=()=>S.tool==="pat"?"p":/^[gca]$/.test(S.tab)?S.tab:"g",shNow=()=>{const g=SHB[S.cat];return g&&g.t===shTab()?g:null};
O_.nameOf=nameOf;nameOf=d=>{const g=TEE()&&ar()&&SHOF[d.key];return g?two(g[0].n)+"، "+T("Design")+" "+(DES.list.indexOf(d)+1):O_.nameOf(d)};
O_.found=found;found=function(){if(!TEE())return O_.found();const q=fold(query.trim()),t=shTab();if(!q){const g=shNow();return g?g.k.map(k=>DES.by[k]):[]}
  const qs=q.split(/\s+/).map(words);return DES.list.filter(d=>(t==="p"?d.kind==="p":d.kind==="g"||d.kind==="a")&&!RELIG.test(d.key)).map(d=>{const n=fold(d.n),h=" "+n+" "+fold((SHOF[d.key]||[]).map(g=>g.n).join(" ")+" "+d.cats.map(c=>DES.cats[c]+" "+T(DES.cats[c])).join(" "));return [d,qs.every(ws=>ws.some((w,i)=>i?h.includes(" "+w):h.includes(w)))?(ws=>ws.some(w=>n.includes(w))?0:1)(qs[0]):9]}).filter(x=>x[1]<9).sort((a,b)=>a[1]-b[1]).map(x=>x[0])};
const shPic=g=>`<button type="button" class="sh-c ${g.t}" data-shelf="${g.id}"><span><img alt="" data-dt="${g.c}"></span><b>${esc(two(g.n))}</b><i dir="ltr" aria-label="${g.k.length} ${esc(T("designs"))}">${g.k.length}</i></button>`;
const shHome=()=>SHV.filter(s=>s.t===shTab()).map(s=>`<section class="sh-s"><h3>${esc(two(s.n))}</h3><div class="sh-g">${s.l.map(shPic).join("")}</div></section>`).join("");
/* the groups beside this one, to move on without going back */
function shOne(g){const s=SHV.find(s=>s.l.includes(g));return `<div class="sh-h"><button type="button" class="sh-b" data-shelf="">${teeIcon('<path d="M15 5l-7 7 7 7"/>',18)}${esc(T("All groups"))}</button><h3>${esc(two(g.n))} <i dir="ltr">${g.k.length}</i></h3><div class="sh-n">${s.l.filter(x=>x!==g).map(x=>`<button type="button" data-shelf="${x.id}">${esc(two(x.n))}</button>`).join("")}</div></div>${gridHtml()}`}
O_.regrid=regrid;regrid=function(){if(!TEE())return O_.regrid();shown=60;const e=$("#sv-grid");if(!e)return;const q=query.trim(),g=shNow();e.innerHTML=q?`<p class="sh-r">${esc(T("Results for"))} “<bdi>${esc(q)}</bdi>”: ${ltr(found().length)}</p>${gridHtml()}`:g?shOne(g):shHome();wireGrid();shAhead()};
/* bring the small pictures before they are asked for: the group under the finger at once, the others one by one while nothing else loads */
const shGet=g=>{const f=new Set();g.k.forEach(k=>{const d=DES.by[k];if(!f.has(d.t[0])){f.add(d.t[0]);DES.thumb(k).catch(()=>{})}})};
let shA="";async function shAhead(){const t=shTab();if(shA===t||phone()||(navigator.connection||{}).saveData)return;shA=t;const f={};SHV.filter(s=>s.t===t).forEach(s=>s.l.forEach(g=>g.k.forEach(k=>{f[DES.by[k].t[0]]=k})));await new Promise(r=>setTimeout(r,900));for(const k of Object.values(f)){if(shTab()!==t||!TEE()){shA="";return}await DES.thumb(k).catch(()=>{});await new Promise(r=>setTimeout(r,60))}}
document.addEventListener("pointerover",e=>{const b=TEE()&&e.target.closest&&e.target.closest("[data-shelf]");if(b&&SHB[b.dataset.shelf])shGet(SHB[b.dataset.shelf])});
document.addEventListener("pointerdown",e=>{const b=TEE()&&e.target.closest&&e.target.closest("[data-shelf]");if(b&&SHB[b.dataset.shelf])shGet(SHB[b.dataset.shelf])});
function desPanel(p,k){const t=shTab();if(S.cat&&!shNow())S.cat="";
  p.innerHTML=`<h2>${esc(T(k==="pat"?"All-over print":"Designs"))}</h2>${k==="pat"?cutBox():""}<input type="search" id="sv-dq" class="ds-s" value="${esc(query)}" placeholder="${esc(T(k==="pat"?"Search patterns":"Search designs"))}" aria-label="${esc(T(k==="pat"?"Search patterns":"Search designs"))}">
   ${k==="pat"?"":`<div class="ds-tabs" role="tablist">${[["g","Graphics"],["c","Countries"],["a","Art"]].map(([q,l])=>`<button type="button" role="tab" data-tab="${q}" aria-selected="${t===q}" class="${t===q?"on":""}">${esc(T(l))}</button>`).join("")}</div>`}<div id="sv-grid"></div>`;regrid()}
let shTop=0;document.addEventListener("click",e=>{if(!TEE()||S.step!==1)return;const b=e.target.closest("[data-shelf]");if(!b)return;e.stopPropagation();const p=$("#sv-panel"),id=b.dataset.shelf;if(id&&!S.cat)shTop=phone()?scrollY:p.scrollTop;S.cat=id;query="";const q=$("#sv-dq");if(q)q.value="";save();regrid();
  if(phone()){const g=$("#sv-grid").getBoundingClientRect().top+scrollY,st=$(".ds-st");scrollTo(0,id?g-60-(st?st.offsetHeight:0):shTop)}else if(!id)p.scrollTop=shTop;else p.scrollTop=Math.max(0,$("#sv-grid").offsetTop-p.offsetTop-10)},true);

/* ---------- a design lands at its real place and size at once ---------- */
/* the small picture is the real object from the first moment; the sharp print file then takes its place without any move */
O_.pick=pick;pick=async function(key){const d=DES.by[key];if(!TEE()||!d||d.kind==="p")return O_.pick(key);busy(key,true);const full=DES.full(key).catch(()=>"");let s="";try{s=await DES.thumb(key)}catch(e){}const im=await img(s||await full);busy(key,false);if(!im){toast(T("This design did not load. Please try again."));return}
  const o=new fabric.Image(im,{});await place(o,"gfx",/ff|bf/.test(S.area)?.92:.95,{dk:key,srcW:4096});if(!s)return;const e=document.createElement("div");e.className="t-gh";e.innerHTML=`<p role="status"><span class="ds-load"></span>${esc(T("Making it sharp…"))}</p>`;const w=setTimeout(()=>{const st=$("#sv-stage");if(st)st.append(e)},500),f=await img(await full);clearTimeout(w);e.remove();if(!f)return;
  imSwap(o,f);if(!allObjs().includes(o))return;keepView();if(hist[hidx]){hist[hidx]=stateNow()}redraw();tvDraw()};
/* another picture in the same box: same place, same width */
function imSwap(o,f){const w=o.getScaledWidth(),h=o.getScaledHeight(),c=o.getCenterPoint();o.setElement(f);o.scaleX=w/o.width;o.scaleY=h/o.height;o.setPositionByOrigin(c,"center","center");o.setCoords()}
tag=function(o,j){O_.tag(o,j);/* saved while only the small picture was there */if(TEE()&&o.dk&&o._element&&o._element.naturalWidth&&Math.abs(o._element.naturalWidth-o.width)>2){const w=o.getScaledWidth(),h=o.getScaledHeight();o.width=o._element.naturalWidth;o.height=o._element.naturalHeight;o.scaleX=w/o.width;o.scaleY=h/o.height;o.setCoords()}return o};
