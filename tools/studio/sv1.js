/* Productory Design Studio v1: start screen, 5 steps, live "From" price, labels & packaging, sizes, sample or order */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const T=s=>window.PT?window.PT(s):s;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const P=window.PT_PRICES,PROD=window.SV_PROD;
const money=n=>window.PTC?window.PTC.money(n):"EGP "+Math.round(n).toLocaleString("en-US");
const fmt=n=>Math.round(n).toLocaleString("en-US");
const tr=(s,...a)=>a.reduce((x,v,i)=>x.replace("{"+i+"}",v),T(s));
window.PT_toast=t=>{const e=$("#sv-toast");e.textContent=t;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),3200)};

/* ---------- options ---------- */
const COL=[["White","#FFFFFF"],["Black","#2A2A2E"],["Navy","#26345E"],["Heather grey","#B6B8BD"],["Olive","#6B7550"],["Burgundy","#7A2433"],["Royal blue","#2F57B8"],["Sand","#D9CBB0"],["Coral","#E8674F"],["Bottle green","#2F5240"]];
const FAB_T=[["carded-cotton","Standard cotton","Soft everyday cotton at a good price.","100% cotton"],["combed-cotton","Combed ring-spun cotton","Smoother and softer, with a premium feel.","100% combed cotton"],["egyptian-cotton","Egyptian cotton","Long, fine fibres. Very soft and strong.","100% Egyptian cotton"],["slub","Slub cotton","Uneven yarn for a natural textured look.","100% cotton"],["cvc-heather","Cotton-rich blend (CVC)","Mostly cotton with some polyester. Keeps its shape.","60% cotton, 40% polyester"],["tri-blend","Tri-blend","Cotton, polyester and rayon. Very soft, vintage feel.","50% polyester, 25% cotton, 25% rayon"],["modal","Modal blend","Silky and smooth, drapes well.","50% cotton, 50% modal"],["polyester","Polyester (sports)","Light and quick-drying, for sport and all-over print.","100% polyester"]];
const FAB_P=[["pique","Cotton pique","The classic polo fabric with a honeycomb texture.","100% cotton"],["pique-blend","Cotton-polyester pique","Keeps colour and shape, easy care.","65% polyester, 35% cotton"],["pique-poly","Polyester pique (sports)","Light and quick-drying.","100% polyester"]];
const METH=[["dtf","DTF print","Sharp full-colour film. Great from 1 piece."],["dtg","DTG print","Printed into the fabric. Soft, many colours."],["screen-print","Screen print","Bold flat colours. Best value from 50 pieces."],["vinyl","Vinyl","Solid colour, perfect for names and numbers."],["puff-print","Puff print","Raised soft ink you can feel."],["discharge","Discharge print","Soft vintage look on dark cotton."],["foil","Foil print","Shiny metallic gold or silver."],["embroidery","Embroidery","Stitched thread, ideal for chest logos."],["puff-embroidery","3D puff embroidery","A raised stitched logo."],["woven-patch","Woven patch","A fine woven badge sewn on."],["rubber-patch","Rubber (PVC) patch","A soft raised badge."],["chenille-patch","Chenille patch","Fluffy college-style badge."],["all-over","All-over print","Pattern over the whole garment. Polyester only."]];
const LAB=[["label-printed","Printed label","Printed inside the neck, nothing to scratch."],["label-woven","Woven label","A sewn-in label with your brand."],["label-satin","Satin label","Smooth and soft, with a premium shine."],["label-tagless","Tagless heat transfer","Pressed on the fabric, no tag at all."],["label-none","No brand label","Only the care label required by law."]];
const PACK=[["pack-polybag","Clear polybag","Folded in a clear recyclable bag.","img/studio/pack-polybag.webp"],["pack-printed-bag","Printed polybag","Your logo printed on the bag.","img/p-bags.jpg"],["pack-tissue","Tissue and sticker","Wrapped in tissue with your sticker seal.","img/studio/pack-tissue.webp"],["pack-kraft-mailer","Kraft mailer box","Strong brown box, ready to post.","img/p-kraftbox.jpg"],["pack-printed-mailer","Printed mailer box","Your colours and logo, inside and out.","img/p-pinkbox.jpg"],["pack-giftbox","Rigid gift box","A premium box for gifts and launches.","img/studio/pack-giftbox.webp"],["pack-magnetic","Magnetic gift box","Luxury box with a magnetic lid.","img/hp/start-project.webp"]];
const SIZES={adult:["XS","S","M","L","XL","2XL","3XL"],kids:["2-4","4-6","6-8","8-10","10-12","12-14"],baby:["0-6m","6-12m","12-18m","18-24m"]};
const CARE={cotton:["Machine wash at 30°C","Do not bleach","Tumble dry low","Iron on medium heat","Wash dark colours separately"],poly:["Machine wash at 30°C","Do not bleach","Do not tumble dry","Cool iron, not on the print"],blend:["Machine wash at 30°C","Do not bleach","Tumble dry low","Cool iron"]};

/* ---------- state ---------- */
const KEY="pt_sv1_cur",LIB="pt_sv1_lib";
const blank=()=>({v:1,door:"",step:0,c:"m1",fab:"",col:0,meth:"dtf",ed:null,label:"label-printed",brand:"",made:true,llang:"en",tag:false,qr:true,pack:"pack-polybag",kit:{logo:"",c1:"#1C1B1A",c2:"#FF4D2E"},sizes:{},names:"",order:"sample",dest:0,pay:"deposit",rights:false,id:"",name:""});
let S=blank();
try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(s&&s.v===1)S={...blank(),...s}}catch(e){}
const prod=()=>PROD.find(p=>p.c===S.c)||PROD[0];
const ptype=p=>p.c==="k4"?"baby":p.g==="Kids"?"kids":/polo/i.test(p.n)?"polo":/tank/i.test(p.n)?"tank":/long sleeve|3\/4|mock neck/i.test(p.n)?"long":"tee";
const fabs=()=>ptype(prod())==="polo"?FAB_P:FAB_T;
const sizeSet=()=>{const t=ptype(prod());return t==="baby"?SIZES.baby:t==="kids"?SIZES.kids:SIZES.adult};
const methOk=()=>{const t=ptype(prod());return METH.filter(m=>t==="baby"?["dtf","dtg","screen-print"].includes(m[0]):true)};
function fixState(){const fl=fabs();if(!fl.find(f=>f[0]===S.fab))S.fab=S.c==="u2"?"combed-cotton":fl[0][0];if(!methOk().find(m=>m[0]===S.meth))S.meth="dtf";
  const ss=sizeSet();Object.keys(S.sizes).forEach(k=>{if(!ss.includes(k))delete S.sizes[k]})}
let saveT=0;function save(){clearTimeout(saveT);saveT=setTimeout(()=>{if(window.SV_ED&&ed_open)S.ed=window.SV_ED.state();try{localStorage.setItem(KEY,JSON.stringify(S));const e=$("#sv-saved");if(e){e.textContent=T("Saved on this device");e.classList.add("on")}}catch(e){}},400)}

/* ---------- price ---------- */
const qty=()=>Object.values(S.sizes).reduce((a,b)=>a+(+b||0),0);
const tierIx=q=>{let i=0;P.breaks.forEach((b,k)=>{if(q>=b)i=k});return i};
function sides(){if(S.door==="brand")return 0;const n=window.SV_ED&&ed_open?window.SV_ED.count():(S.ed&&S.ed.dz?{front:((S.ed.dz.front||{}).objects||[]).length,back:((S.ed.dz.back||{}).objects||[]).length}:{front:0,back:0});return (n.front?1:0)+(n.back?1:0)}
function unit(q){q=Math.max(1,q);const t=ptype(prod()),i=tierIx(q);let u=P.base[t][i]+(P.fabric[S.fab]||0);
  const sd=Math.max(S.door==="brand"?0:1,sides());if(S.door!=="brand")u+=(P.method[S.meth]||0)*sd*(q<50?P.methodSmall:1);
  u+=(P.label[S.label]||0)+(S.tag?P.hangtag+(S.qr?P.qr:0):0)+(P.pack[S.pack]||0);return u}
const setup=()=>S.door==="brand"?0:(P.setup[S.meth]||0)*Math.max(1,sides());
function priceChip(){const q=qty()||1;$("#sv-price").innerHTML=`<small>${esc(T("From"))}</small><b data-noi18n>${esc(money(unit(q)))}</b><small>${esc(T("per piece"))}</small>`}

/* ---------- top bar & steps ---------- */
const STEPS=[["Product and fabric"],["Design"],["Labels and packaging"],["Sizes and price"],["Sample or order"]];
function renderSteps(){$("#sv-steps").innerHTML=STEPS.map(([n],i)=>{const skip=S.door==="brand"&&i===1;return `<button type="button" data-step="${i+1}" aria-current="${S.step===i+1?"step":"false"}"${skip?" disabled":""}><i>${i+1}</i><span>${esc(T(n))}</span></button>`}).join("");
  $("#sv-prod").textContent=S.step?T(prod().n):"";priceChip()}
let ed_open=false;
async function go(n){if(n===2&&S.door==="brand")n=S.step<2?3:1;
  if(ed_open&&window.SV_ED){S.ed=window.SV_ED.state()}
  S.step=n;if(n)S.last=n;save();$$(".sv-view").forEach(v=>v.hidden=v.dataset.v!==String(n));$("#sv-start").hidden=n!==0;$("#sv-foot").hidden=n===0;document.body.classList.toggle("sv-ed",n===2);document.body.classList.toggle("sv-in",n>0);
  renderSteps();render();scrollTo(0,0);
  if(n===2){const o={r:prod(),COL,st:{...(S.ed||{}),col:S.col,meth:S.meth},tab:pendingTab||"tpl"};pendingTab="";
    if(!ed_open||edFor!==S.c){await window.SV_ED.open(o);ed_open=true;edFor=S.c}else{window.SV_ED.setCol(S.col);window.SV_ED.size()}
    if(pendingUpload){pendingUpload=false;setTimeout(()=>{const t=$('[data-tab="upload"]');t&&t.click();setTimeout(()=>{const f=$("#ds-file");f&&f.click()},80)},60)}}
  if(n===5)snap()}
let edFor="",pendingTab="",pendingUpload=false;
function render(){fixState();const v=S.step;if(v===1)r1();if(v===2)r2();if(v===3)r3();if(v===4)r4();if(v===5)r5();foot()}
function foot(){const q=qty()||1;$("#sv-foot").innerHTML=`<button type="button" class="btn btn-ghost" id="sv-back"${S.step<1?" hidden":""}>${esc(T("Back"))}</button>
  <div class="sv-fp"><span>${esc(T("From"))} <b data-noi18n>${esc(money(unit(q)))}</b> ${esc(T("per piece"))}</span><small>${esc(tr("Final price depends on fabric, quantity and options. You can receive up to {0} quotes for the same product.",P.quotes))}</small></div>
  ${S.step<5?`<button type="button" class="btn btn-primary" id="sv-next">${esc(T(S.step===4?"Review and order":"Continue"))}</button>`:""}`;
  const b=$("#sv-back");if(b)b.onclick=()=>go(S.step===3&&S.door==="brand"?1:S.step-1);const n=$("#sv-next");if(n)n.onclick=()=>{if(S.step===4&&!qty()){toast(T("Add at least one piece in the sizes table."));$(".sv-sz input")&&$(".sv-sz input").focus();return}go(S.step===1&&S.door==="brand"?3:S.step+1)}}
const toast=t=>window.PT_toast(t);
const AR_=k=>{const A=window.PT_AR||{};if(A[k])return A[k];const m=String(k).match(/^(\d+)% (.+)$/);return m&&A[m[2]]?m[1]+"% "+A[m[2]]:A[k.replace(/\d+/,"{0}")]?A[k.replace(/\d+/,"{0}")].replace("{0}",k.match(/\d+/)[0]):k};

/* ---------- start ---------- */
function rStart(){const lib=loadLib();$("#sv-start").innerHTML=`<div class="sv-hero">
  <span class="sv-eye">${esc(T("Productory Design Studio"))}</span><h1>${esc(T("What do you want to make?"))}</h1>
  <p>${esc(T("Design your own clothes from 1 piece, or brand ready products with your labels and packaging. Your work saves on this device as you go."))}</p></div>
  <div class="sv-doors">
   <button type="button" class="sv-door" data-door="custom"><img src="img/hp/start-design.webp" alt="" width="1200" height="896"><span><b>${esc(T("Customize a product"))}</b><small>${esc(T("Pick a garment, add your design on the front and back, then choose labels, packaging and sizes."))}</small><em>${esc(T("Start designing"))}</em></span></button>
   <button type="button" class="sv-door" data-door="brand"><img src="img/studio/pack-giftbox.webp" alt="" width="1200" height="896"><span><b>${esc(T("Brand it: labels and packaging"))}</b><small>${esc(T("Keep the product as it is. Add your neck label, hang tag and packaging to sell it as your brand."))}</small><em>${esc(T("Brand a product"))}</em></span></button>
  </div>
  <div class="sv-quick"><span>${esc(T("Quick start"))}</span>
   <button type="button" data-q="logo">${esc(T("Upload your logo"))}</button>
   <button type="button" data-q="tpl">${esc(T("Start from a template"))}</button>
   <button type="button" data-q="blank">${esc(T("Blank product"))}</button>
   <button type="button" data-q="lib"${lib.length?"":" disabled"}>${esc(T("Reopen a saved design"))}${lib.length?` (${lib.length})`:""}</button>
   ${S.door&&S.last?`<button type="button" data-q="cont" class="hi">${esc(T("Continue where you left off"))}</button>`:""}
  </div>
  <ol class="sv-how"><li><b>1</b>${esc(T("Choose a product, fabric and colour"))}</li><li><b>2</b>${esc(T("Design it, or add only your labels and packaging"))}</li><li><b>3</b>${esc(T("See your price, then order a sample or the full order"))}</li></ol>`;
  $$("[data-door]").forEach(b=>b.onclick=()=>{S.door=b.dataset.door;go(1)});
  $$("[data-q]").forEach(b=>b.onclick=()=>{const q=b.dataset.q;if(q==="lib"){openLib();return}if(q==="cont"){go(S.last||1);return}S.door="custom";if(q==="blank"){go(1);return}pendingTab=q==="tpl"?"tpl":"upload";pendingUpload=q==="logo";go(2)})}

/* ---------- step 1 ---------- */
let gF="All";
function r1(){const p=prod(),G=["All","Men","Women","Kids","Unisex"];const list=PROD.filter(x=>gF==="All"||x.g===gF);
  $('[data-v="1"]').innerHTML=`<div class="sv-2col"><section class="sv-pick"><div class="sv-h"><h2>${esc(T("Choose your product"))}</h2>
  <div class="sv-chips" role="group" aria-label="${esc(T("Who it is for"))}">${G.map(g=>`<button type="button" data-g="${g}" aria-pressed="${g===gF}">${esc(T(g))}</button>`).join("")}</div></div>
  <div class="sv-prods">${list.map(x=>`<button type="button" class="sv-pc" data-c="${x.c}" aria-pressed="${x.c===S.c}"><img src="img/ts/${x.c}-s.webp" alt="" loading="lazy" width="500" height="500"><b>${esc(T(x.n))}</b><small>${esc(T(x.g))} · ${esc(money(P.base[ptype(x)][2]+0))} ${esc(T("from 50 pcs"))}</small></button>`).join("")}</div></section>
  <aside class="sv-side"><div class="sv-card sv-sel"><img src="img/ts/${p.c}.webp" alt="${esc(T(p.n))}" width="1000" height="1000"><div><b>${esc(T(p.n))}</b><dl>
   <dt>${esc(T("Fabric weight"))}</dt><dd>${esc(T(p.w||""))}</dd><dt>${esc(T("Sizes"))}</dt><dd>${esc(T(p.sz||""))}</dd>${p.nk?`<dt>${esc(T("Neck"))}</dt><dd>${esc(T(p.nk))}</dd>`:""}${p.sl?`<dt>${esc(T("Sleeves"))}</dt><dd>${esc(T(p.sl))}</dd>`:""}</dl></div></div>
   <h3>${esc(T("Fabric"))}</h3><div class="sv-fabs">${fabs().map(([k,n,d])=>`<button type="button" data-fab="${k}" aria-pressed="${k===S.fab}"><img src="img/studio/${k==="pique-blend"||k==="pique-poly"?"pique":k}.webp" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><span><b>${esc(T(n))}</b><small>${esc(T(d))}</small></span><em data-noi18n>${P.fabric[k]>0?"+ "+esc(money(P.fabric[k])):P.fabric[k]<0?"− "+esc(money(-P.fabric[k])):esc(T("Included"))}</em></button>`).join("")}</div>
   <h3>${esc(T("Colour"))} <span class="sv-cn">${esc(T(COL[S.col][0]))}</span></h3><div class="sv-cols">${COL.map(([n,c],i)=>`<button type="button" data-col="${i}" aria-pressed="${i===S.col}" style="--c:${c}" aria-label="${esc(T(n))}" title="${esc(T(n))}"></button>`).join("")}</div>
   ${S.door==="brand"?`<p class="sv-note">${esc(T("Brand mode: the product stays plain. Next you add your labels and packaging."))}</p>`:""}
  </aside></div>`;
  const V=$('[data-v="1"]');$$("[data-g]",V).forEach(b=>b.onclick=()=>{gF=b.dataset.g;r1()});
  $$("[data-c]",V).forEach(b=>b.onclick=()=>{S.c=b.dataset.c;fixState();save();renderSteps();r1();foot()});
  $$("[data-fab]",V).forEach(b=>b.onclick=()=>{S.fab=b.dataset.fab;save();r1();foot()});
  $$("[data-col]",V).forEach(b=>b.onclick=()=>{S.col=+b.dataset.col;save();r1();foot()})}

/* ---------- step 2 (editor) ---------- */
function recommend(){const q=qty();return q&&q<50?"dtf":q>=50?"screen-print":"dtf"}
function r2(){const bar=$("#sv-meth");bar.innerHTML=`<span class="lbl">${esc(T("Decoration method"))}</span><div class="sv-mchips">${methOk().map(([k,n,d])=>`<button type="button" data-m="${k}" aria-pressed="${k===S.meth}" title="${esc(T(d))}"><img src="img/studio/${k}.webp" alt="" loading="lazy">${esc(T(n))}</button>`).join("")}</div>
  <button type="button" class="sv-help" id="sv-rec">${esc(T("Help me choose"))}</button><span class="sv-md" id="sv-md">${esc(T((METH.find(m=>m[0]===S.meth)||METH[0])[2]))}</span>`;
  $$("[data-m]",bar).forEach(b=>b.onclick=()=>{S.meth=b.dataset.m;const ao=S.meth==="all-over";window.SV_ED.setAop(ao);if(ao&&S.fab!=="polyester"&&S.fab!=="pique-poly"){S.fab=ptype(prod())==="polo"?"pique-poly":"polyester";toast(T("All-over print is printed on polyester fabric. We switched the fabric for you."))}save();r2();foot();renderSteps()});
  $("#sv-rec").onclick=()=>{const m=recommend();S.meth=m;save();r2();foot();toast(T(m==="dtf"?"For small quantities we recommend DTF: sharp, full colour, from 1 piece.":"For 50 pieces or more we recommend screen print: bold colours at the best price."))}}

/* ---------- step 3 ---------- */
function care(){const f=S.fab;return /poly/.test(f)&&!/blend/.test(f)?CARE.poly:/cvc|tri|blend|modal/.test(f)?CARE.blend:CARE.cotton}
function comp(){return (fabs().find(f=>f[0]===S.fab)||fabs()[0])[3]}
function r3(){const V=$('[data-v="3"]'),k=S.kit,brand=S.brand||T("Your brand"),ar=S.llang!=="en",en=S.llang!=="ar";
  V.innerHTML=`<div class="sv-2col"><section>
   <div class="sv-h"><h2>${esc(T("Labels and packaging"))}</h2></div>
   <h3>${esc(T("Brand kit"))}</h3><div class="sv-kit">
    <label class="sv-up">${k.logo?`<img src="${k.logo}" alt="">`:`<span>${esc(T("Upload logo"))}</span>`}<input type="file" id="sv-logo" accept="image/png,image/jpeg,image/svg+xml,image/webp" hidden></label>
    <label>${esc(T("Brand name"))}<input class="ds-in" id="sv-brand" maxlength="28" value="${esc(S.brand)}" placeholder="${esc(T("Your brand"))}" dir="auto"></label>
    <label>${esc(T("Main colour"))}<input type="color" id="sv-c1" value="${k.c1}"></label><label>${esc(T("Accent colour"))}<input type="color" id="sv-c2" value="${k.c2}"></label></div>
   <h3>${esc(T("Neck label"))}</h3><div class="sv-opts">${LAB.map(([k2,n,d])=>`<button type="button" data-lab="${k2}" aria-pressed="${k2===S.label}"><b>${esc(T(n))}</b><small>${esc(T(d))}</small><em data-noi18n>${P.label[k2]?"+ "+esc(money(P.label[k2])):esc(T("Included"))}</em></button>`).join("")}</div>
   <div class="sv-row"><span class="lbl">${esc(T("Label language"))}</span><div class="sv-chips">${[["en","English"],["ar","Arabic"],["both","English and Arabic"]].map(([k2,n])=>`<button type="button" data-ll="${k2}" aria-pressed="${k2===S.llang}">${esc(T(n))}</button>`).join("")}</div>
   <label class="ds-tog"><input type="checkbox" id="sv-made" ${S.made?"checked":""}>${esc(T("Add “Made in Egypt”"))}</label></div>
   <h3>${esc(T("Hang tag"))}</h3><div class="sv-row"><label class="ds-tog"><input type="checkbox" id="sv-tag" ${S.tag?"checked":""}>${esc(T("Add a printed hang tag"))} <em data-noi18n>+ ${esc(money(P.hangtag))}</em></label>
   <label class="ds-tog"${S.tag?"":" hidden"}><input type="checkbox" id="sv-qr" ${S.qr?"checked":""}>${esc(T("Add a QR code to your shop or Instagram"))}</label></div>
   <h3>${esc(T("Packaging"))}</h3><div class="sv-packs">${PACK.map(([k2,n,d,img])=>`<button type="button" data-pk="${k2}" aria-pressed="${k2===S.pack}"><img src="${img}" alt="" loading="lazy"><b>${esc(T(n))}</b><small>${esc(T(d))}</small><em data-noi18n>+ ${esc(money(P.pack[k2]))}</em></button>`).join("")}</div>
  </section>
  <aside class="sv-side sv-prev"><h3>${esc(T("Live preview"))}</h3>
   ${S.label!=="label-none"?`<div class="sv-lab ${S.label}" style="--b1:${k.c1};--b2:${k.c2}">${k.logo?`<img src="${k.logo}" alt="">`:""}<b dir="auto">${esc(brand)}</b><span data-noi18n>M</span>${S.made?`<small>${en?"MADE IN EGYPT":""}${S.llang==="both"?" · ":""}${ar?"صُنع في مصر":""}</small>`:""}</div>`:""}
   <div class="sv-care"><b>${esc(T("Care label (added automatically)"))}</b><div data-noi18n class="sv-carel">${[comp(),...care()].map((c,i)=>`<p${i?' class="li"':' class="cp"'}>${en?`<span dir="ltr">${esc(c)}</span>`:""}${ar?`<span dir="rtl">${esc(AR_(c))}</span>`:""}</p>`).join("")}<p class="mi">${S.made?`${en?'<span dir="ltr">Made in Egypt</span>':""}${ar?'<span dir="rtl">صُنع في مصر</span>':""}`:""}</p></div></div>
   ${S.tag?`<div class="sv-tag" style="--b1:${k.c1};--b2:${k.c2}"><i></i>${k.logo?`<img src="${k.logo}" alt="">`:`<b dir="auto">${esc(brand)}</b>`}<span>${esc(T(prod().n))}</span>${S.qr?`<em>QR</em>`:""}</div>`:""}
   <div class="sv-unbox"><img src="${(PACK.find(x=>x[0]===S.pack)||PACK[0])[3]}" alt=""><span style="--b1:${k.c1}">${k.logo?`<img src="${k.logo}" alt="">`:esc(brand)}</span><small>${esc(T("Brand unboxing preview"))}</small></div>
  </aside></div>`;
  const up=()=>{save();r3();foot()};
  $("#sv-logo").onchange=e=>{const f=e.target.files[0];if(!f)return;if(f.size>5e6){toast(T("Please use a logo file under 5 MB."));return}const rd=new FileReader();rd.onload=()=>{S.kit.logo=rd.result;up()};rd.readAsDataURL(f)};
  $("#sv-brand").oninput=e=>{S.brand=e.target.value;save();clearTimeout(r3._t);r3._t=setTimeout(()=>{const pos=e.target.selectionStart;r3();const b=$("#sv-brand");b.focus();b.setSelectionRange(pos,pos)},500)};
  $("#sv-c1").onchange=e=>{S.kit.c1=e.target.value;up()};$("#sv-c2").onchange=e=>{S.kit.c2=e.target.value;up()};
  $$("[data-lab]",V).forEach(b=>b.onclick=()=>{S.label=b.dataset.lab;up()});$$("[data-ll]",V).forEach(b=>b.onclick=()=>{S.llang=b.dataset.ll;up()});
  $("#sv-made").onchange=e=>{S.made=e.target.checked;up()};$("#sv-tag").onchange=e=>{S.tag=e.target.checked;up()};$("#sv-qr").onchange=e=>{S.qr=e.target.checked;up()};
  $$("[data-pk]",V).forEach(b=>b.onclick=()=>{S.pack=b.dataset.pk;up()})}

/* ---------- step 4 ---------- */
function r4(){const V=$('[data-v="4"]'),ss=sizeSet(),q=qty(),u=unit(q||1),su=setup();
  V.innerHTML=`<div class="sv-2col"><section><div class="sv-h"><h2>${esc(T("Sizes and quantity"))}</h2></div>
   <p class="sv-note">${esc(T("Order from 1 piece. Prices drop from 12, 50 and 100 pieces."))}</p>
   <div class="sv-sz">${ss.map(z=>`<label><b>${esc(z)}</b><span><button type="button" data-d="-1" data-z="${z}" aria-label="${esc(T("Less"))} ${esc(z)}">−</button><input type="number" min="0" max="99999" inputmode="numeric" data-sz="${z}" value="${S.sizes[z]||""}" placeholder="0" aria-label="${esc(z)}"><button type="button" data-d="1" data-z="${z}" aria-label="${esc(T("More"))} ${esc(z)}">+</button></span></label>`).join("")}</div>
   <p class="sv-tot">${esc(T("Total"))}: <b data-noi18n>${fmt(q)}</b> ${esc(T("pieces"))}</p>
   <h3>${esc(T("Team or staff names"))}</h3><p class="sv-note">${esc(T("One person per line: name, number, size. We print each name and count the sizes for you."))}</p>
   <textarea class="ds-ta" id="sv-names" dir="auto" placeholder="Omar, 10, M&#10;Nour, 7, S">${esc(S.names)}</textarea>
   <button type="button" class="btn btn-ghost" id="sv-nuse">${esc(T("Count sizes from this list"))}</button>
  </section>
  <aside class="sv-side"><div class="sv-card sv-price"><small>${esc(T("Your price"))}</small>
   <div class="sv-big"><span>${esc(T("From"))}</span><b data-noi18n>${esc(money(u))}</b><span>${esc(T("per piece"))}</span></div>
   <p data-noi18n class="sv-est">${q?esc(tr("About {0} for {1} pieces",money(u*q+su),fmt(q))):esc(T("Add sizes to see your total."))}</p>
   ${su?`<p class="sv-note">${esc(tr("Includes a one-time setup of {0} for your design.",money(su)))}</p>`:""}
   <p class="sv-q5">${esc(tr("Final price depends on fabric, quantity and options. You can receive up to {0} quotes for the same product.",P.quotes))}</p>
   <table class="sv-tbl"><caption>${esc(T("Price per piece by quantity"))}</caption><thead><tr><th>${esc(T("Pieces"))}</th><th>${esc(T("From"))}</th></tr></thead><tbody>${P.breaks.map((b,i)=>`<tr${tierIx(Math.max(1,q))===i?' class="on"':""}><td data-noi18n>${fmt(b)}+</td><td data-noi18n>${esc(money(unit(b)))}</td></tr>`).join("")}</tbody></table>
   <ul class="sv-inc"><li>${esc(T(prod().n))}, ${esc(T((fabs().find(f=>f[0]===S.fab)||fabs()[0])[1]))}</li>${S.door!=="brand"?`<li>${esc(T((METH.find(m=>m[0]===S.meth)||METH[0])[1]))} · ${tr("{0} print areas",Math.max(1,sides()))}</li>`:""}<li>${esc(T((LAB.find(l=>l[0]===S.label)||LAB[0])[1]))}${S.tag?" · "+esc(T("Hang tag")):""}</li><li>${esc(T((PACK.find(l=>l[0]===S.pack)||PACK[0])[1]))}</li></ul>
  </div></aside></div>`;
  const upd=()=>{save();r4();foot();priceChip()};
  $$("[data-sz]",V).forEach(i=>i.onchange=()=>{const v=Math.max(0,Math.min(99999,parseInt(i.value)||0));if(v)S.sizes[i.dataset.sz]=v;else delete S.sizes[i.dataset.sz];upd();const n=$(`[data-sz="${i.dataset.sz}"]`);n&&n.focus()});
  $$("[data-d]",V).forEach(b=>b.onclick=()=>{const z=b.dataset.z,v=Math.max(0,(S.sizes[z]||0)+(+b.dataset.d));if(v)S.sizes[z]=v;else delete S.sizes[z];upd()});
  $("#sv-names").oninput=e=>{S.names=e.target.value;save()};
  $("#sv-nuse").onclick=()=>{const c={};let n=0;S.names.split("\n").forEach(l=>{const p=l.split(/[,،;\t]/).map(x=>x.trim());const z=(p[2]||"").toUpperCase().replace("XXL","2XL").replace("XXXL","3XL");const hit=ss.find(s=>s.toUpperCase()===z);if(p[0]&&hit){c[hit]=(c[hit]||0)+1;n++}});
    if(!n){toast(T("We could not read any sizes. Use: name, number, size on each line."));return}S.sizes=c;upd();toast(tr("{0} people counted from your list.",n))}}

/* ---------- step 5 ---------- */
let mock="";
async function snap(){const im=$("#sv-mock");if(S.door==="brand"){mock="";if(im)r5();return}
  try{if(window.SV_ED&&ed_open){mock=await window.SV_ED.snapshot()}}catch(e){mock=""}if(S.step===5)r5()}
function r5(){const V=$('[data-v="5"]'),q=qty(),u=unit(q||1),su=setup(),s1=unit(1)+P.sampleFee;
  const hasUp=S.ed&&S.ed.dz&&["front","back"].some(k=>((S.ed.dz[k]||{}).objects||[]).some(o=>o.ptKind==="upload"));
  V.innerHTML=`<div class="sv-2col"><section><div class="sv-h"><h2>${esc(T("Sample or order"))}</h2></div>
   <div class="sv-opts sv-2">
    <button type="button" data-ord="sample" aria-pressed="${S.order==="sample"}"><b>${esc(T("Order a sample first"))}</b><small>${esc(T("One piece made for your approval in 5 to 14 days. The sample cost is credited to your order."))}</small><em data-noi18n>${esc(T("From"))} ${esc(money(s1))}</em></button>
    <button type="button" data-ord="bulk" aria-pressed="${S.order==="bulk"}"${q?"":" disabled"}><b>${esc(T("Place the full order"))}</b><small>${q?esc(tr("{0} pieces, made after you approve the final proof.",fmt(q))):esc(T("Add sizes in step 4 first."))}</small><em data-noi18n>${q?esc(T("From"))+" "+esc(money(u*q+su)):""}</em></button></div>
   <h3>${esc(T("Delivery"))}</h3><div class="sv-chips">${[[0,"Inside Egypt"],[1,"Outside Egypt"]].map(([k,n])=>`<button type="button" data-dest="${k}" aria-pressed="${S.dest===k}">${esc(T(n))}</button>`).join("")}</div>
   <h3>${esc(T("Payment"))}</h3><div class="sv-chips">${[["deposit","50% deposit, balance before delivery"],["full","Full payment"]].map(([k,n])=>`<button type="button" data-pay="${k}" aria-pressed="${S.pay===k}">${esc(T(n))}</button>`).join("")}</div>
   <h3>${esc(T("Timeline"))}</h3><ol class="sv-time">
    <li><b>${esc(T("Final proof"))}</b><span>${esc(T("We check your print files and send a proof to approve"))}</span></li>
    ${S.order==="sample"?`<li><b>${esc(T("Sample"))}</b><span>${esc(T("5 to 14 days"))}</span></li>`:""}
    <li><b>${esc(T("Production"))}</b><span>${esc(T("Time confirmed in your offer, by product and quantity"))}</span></li>
    <li><b>${esc(T("Delivery"))}</b><span>${esc(T(S.dest?"3 to 5 days abroad after production":"1 to 2 days inside Egypt after production"))}</span></li></ol>
   <label class="ds-tog sv-rights"><input type="checkbox" id="sv-rt" ${S.rights?"checked":""}>${esc(T(hasUp?"I own the logos and images I uploaded, or have the right to print them.":"I confirm my design does not copy another brand's logo or artwork."))}</label>
   <div class="sv-acts"><button type="button" class="btn btn-primary" id="sv-send">${esc(T(S.order==="sample"?"Request my sample":"Send my order request"))}</button>
    <button type="button" class="btn btn-ghost" id="sv-wa">${esc(T("Send to WhatsApp"))}</button><button type="button" class="btn btn-ghost" id="sv-keep">${esc(T("Save to My Designs"))}</button></div>
   <p class="sv-q5">${esc(tr("Final price depends on fabric, quantity and options. You can receive up to {0} quotes for the same product.",P.quotes))}</p>
  </section>
  <aside class="sv-side"><div class="sv-card">${S.door==="brand"?`<img src="img/ts/${prod().c}.webp" alt="" class="sv-mockimg">`:mock?`<img id="sv-mock" src="${mock}" alt="${esc(T("Your design"))}" class="sv-mockimg">`:`<div id="sv-mock" class="sv-mockimg sv-load">${esc(T("Preparing your preview..."))}</div>`}
   <dl class="sv-sum"><dt>${esc(T("Product"))}</dt><dd>${esc(T(prod().n))}</dd><dt>${esc(T("Fabric"))}</dt><dd>${esc(T((fabs().find(f=>f[0]===S.fab)||fabs()[0])[1]))}</dd><dt>${esc(T("Colour"))}</dt><dd>${esc(T(COL[S.col][0]))}</dd>
   ${S.door!=="brand"?`<dt>${esc(T("Method"))}</dt><dd>${esc(T((METH.find(m=>m[0]===S.meth)||METH[0])[1]))}</dd>`:""}<dt>${esc(T("Label"))}</dt><dd>${esc(T((LAB.find(l=>l[0]===S.label)||LAB[0])[1]))}</dd><dt>${esc(T("Packaging"))}</dt><dd>${esc(T((PACK.find(l=>l[0]===S.pack)||PACK[0])[1]))}</dd>
   <dt>${esc(T("Pieces"))}</dt><dd data-noi18n>${fmt(q)}</dd><dt>${esc(T("Price"))}</dt><dd data-noi18n>${esc(T("From"))} ${esc(money(u))} / ${esc(T("piece"))}</dd></dl></div></aside></div>`;
  const up=()=>{save();r5();foot()};
  $$("[data-ord]",V).forEach(b=>b.onclick=()=>{S.order=b.dataset.ord;up()});$$("[data-dest]",V).forEach(b=>b.onclick=()=>{S.dest=+b.dataset.dest;up()});$$("[data-pay]",V).forEach(b=>b.onclick=()=>{S.pay=b.dataset.pay;up()});
  $("#sv-rt").onchange=e=>{S.rights=e.target.checked;save()};
  $("#sv-send").onclick=()=>{if(!S.rights){toast(T("Please tick the box to confirm the rights to your design."));$("#sv-rt").focus();return}$("#sg-form").style.display="";$("#sg-done").classList.remove("on");$("#sign").showModal()};
  $("#sv-wa").onclick=()=>{const txt=`${T("My Productory design")}: ${T(prod().n)}, ${T(COL[S.col][0])}, ${fmt(q||1)} ${T("pieces")}. ${T("From")} ${money(u)} / ${T("piece")}.`;window.open("https://wa.me/?text="+encodeURIComponent(txt),"_blank","noopener")};
  $("#sv-keep").onclick=()=>keep()}

/* ---------- My Designs ---------- */
function loadLib(){try{return JSON.parse(localStorage.getItem(LIB)||"[]")}catch(e){return[]}}
async function keep(asB){if(window.SV_ED&&ed_open)S.ed=window.SV_ED.state();const lib=loadLib();let th="";try{if(ed_open&&S.door!=="brand"){const m=await window.SV_ED.snapshot();th=await shrink(m)}}catch(e){}
  const id=asB||!S.id?String(Date.now()):S.id;const name=(asB?T("Version B")+" · ":"")+T(prod().n);S.id=id;
  const item={id,name,time:Date.now(),thumb:th||`img/ts/${prod().c}-s.webp`,state:{...S}};const i=lib.findIndex(x=>x.id===id);if(i>=0)lib[i]=item;else lib.unshift(item);
  try{localStorage.setItem(LIB,JSON.stringify(lib.slice(0,24)));toast(T(asB?"Saved as a new version in My Designs.":"Saved to My Designs on this device."))}catch(e){toast(T("This device is out of space. Remove an old design and try again."))}save()}
function shrink(url){return new Promise(ok=>{if(!url){ok("");return}const i=new Image();i.onload=()=>{const c=document.createElement("canvas"),w=360,h=Math.round(i.height*w/i.width);c.width=w;c.height=h;c.getContext("2d").drawImage(i,0,0,w,h);ok(c.toDataURL("image/jpeg",.7))};i.onerror=()=>ok("");i.src=url})}
function openLib(){const d=$("#sv-lib"),lib=loadLib();d.innerHTML=`<div class="sv-libin"><div class="sv-h"><h2>${esc(T("My Designs"))}</h2><button type="button" class="ds-ib" id="sv-libx" aria-label="${esc(T("Close"))}">✕</button></div>
  <p class="sv-note">${esc(T("Saved on this device. Sign in when you send a request to keep them in your account."))}</p>
  <div class="sv-libg">${lib.map(x=>`<div class="sv-li"><img src="${x.thumb}" alt=""><b>${esc(x.name)}</b><small data-noi18n>${new Date(x.time).toLocaleDateString(window.PT_lang&&PT_lang()==="ar"?"ar-EG":"en-GB")}</small><span><button type="button" class="btn btn-primary" data-open="${x.id}">${esc(T("Open"))}</button><button type="button" class="btn btn-ghost" data-del="${x.id}">${esc(T("Remove"))}</button></span></div>`).join("")||`<p class="sv-note">${esc(T("No saved designs yet."))}</p>`}</div>
  ${S.step>0?`<div class="sv-acts"><button type="button" class="btn btn-ghost" id="sv-libb">${esc(T("Save current as version B"))}</button></div>`:""}</div>`;
  d.showModal();$("#sv-libx").onclick=()=>d.close();const b=$("#sv-libb");if(b)b.onclick=()=>{keep(true).then(openLib)};
  $$("[data-open]",d).forEach(b=>b.onclick=()=>{const x=loadLib().find(y=>y.id===b.dataset.open);if(!x)return;S={...blank(),...x.state};ed_open=false;edFor="";d.close();save();go(S.step&&S.step<6?S.step:1)});
  $$("[data-del]",d).forEach(b=>b.onclick=()=>{localStorage.setItem(LIB,JSON.stringify(loadLib().filter(y=>y.id!==b.dataset.del)));openLib()})}

/* ---------- wiring ---------- */
$("#sv-steps").addEventListener("click",e=>{const b=e.target.closest("[data-step]");if(b&&!b.disabled){if(!S.door)S.door="custom";go(+b.dataset.step)}});
$("#sv-mine").onclick=openLib;
$("#sg-x").onclick=()=>$("#sign").close();$("#sg-ok").onclick=()=>$("#sign").close();
$("#sg-form").addEventListener("submit",e=>{e.preventDefault();const m=$("#sg-mail");if(!m.checkValidity()){m.focus();return}keep();$("#sg-form").style.display="none";$("#sg-done").classList.add("on")});
addEventListener("pt:lang",()=>{rStart();renderSteps();if(S.step)render()});
addEventListener("pt:cur",()=>{renderSteps();if(S.step)render()});
const qp=new URLSearchParams(location.search);const qc=qp.get("p");
if(qc&&PROD.find(p=>p.c===qc)){if(S.c!==qc){S={...blank(),c:qc}}S.door=S.door||"custom";S.step=Math.max(1,S.step||1)}
fixState();rStart();
go(qc?S.step:0);
})();
