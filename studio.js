/* Product Studio: full-page request with a live preview (catalogue products with photos) */
(()=>{
const D=window.PT_CAT,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const T=s=>window.PT?window.PT(s):s;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const HAVE=new Set(["slub","cotton","cotton-poly","modal","carded-cotton","all-over", "chenille-patch", "combed-cotton", "cvc-heather", "discharge", "dtf", "dtg", "egyptian-cotton", "embroidery", "finish-garment-dyed", "finish-vintage-wash", "foil", "hem-curved", "hem-slits", "hem-straight", "label-printed", "label-woven", "leather-patch", "pack-giftbox", "pack-polybag", "pack-tissue", "pique", "polyester", "puff-embroidery", "puff-print", "rubber-patch", "screen-print", "tri-blend", "vinyl", "woven-patch"]); // photo files received for option cards, e.g. "screen"
const ICON={
 screen:'<path d="M4 15h16M7 15V6h10v9M9 19h6"/>',
 dtf:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
 embroidery:'<path d="M5 19L19 5M15 5h4v4"/><path d="M4 12c3 0 3 3 6 3s3-3 6-3 3 3 4 3"/>',
 woven:'<rect x="4" y="7" width="16" height="10" rx="2"/><path d="M7 10h10M7 14h6"/>',
 rubber:'<path d="M12 3l7 4v6c0 4-3 7-7 8-4-1-7-4-7-8V7z"/>',
 unsure:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01"/>',
 upload:'<path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
 ask:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 lprint:'<path d="M6 4h12v16H6z"/><path d="M9 9h6M9 13h4"/>',
 lwoven:'<rect x="5" y="8" width="14" height="8" rx="1"/><path d="M8 12h8"/>',
 lnone:'<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
 polybag:'<path d="M6 3h12l1 18H5z"/><path d="M6 7h12"/>',
 tissue:'<path d="M4 8l8-4 8 4-8 4z"/><path d="M4 8v8l8 4 8-4V8"/>',
 fabric:'<path d="M4 4h16v16H4z"/><path d="M4 9h16M4 14h16M9 4v16M14 4v16"/>',
 hem:'<path d="M6 3h12l2 15c-3 2-13 2-16 0z"/>',
 finish:'<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',
 giftbox:'<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 9h18M12 9v12M12 9c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1"/>'
};
const ico=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
const COL=[["White","#FFFFFF"],["Black","#2A2A2E"],["Navy","#26345E"],["Heather grey","#B6B8BD"],["Olive","#6B7550"],["Burgundy","#7A2433"],["Royal blue","#2F57B8"],["Sand","#D9CBB0"]];
const FAB_T=[["carded-cotton","Standard cotton","Soft everyday cotton at a good price."],["combed-cotton","Combed ring-spun cotton","Smoother and softer, with a premium feel."],["egyptian-cotton","Egyptian cotton","Long, fine fibres. Very soft and strong."],["slub","Slub cotton","Uneven yarn for a natural textured look."],["cvc-heather","Cotton-rich blend (CVC)","Mostly cotton with some polyester. Keeps its shape."],["tri-blend","Tri-blend","Cotton, polyester and rayon. Very soft, vintage feel."],["modal","Modal blend","Silky and smooth, drapes well."],["polyester","Polyester (sports)","Light and quick-drying, for sport."]];
const FAB_P=[["pique","Cotton pique","The classic polo fabric with a honeycomb texture."],["pique-blend","Cotton-polyester pique","Keeps colour and shape, easy care."],["pique-poly","Polyester pique (sports)","Light and quick-drying."]];
const HEM=[["hem-straight","Straight hem",""],["hem-curved","Curved hem","Longer at the front and back."],["hem-slits","Side slits","Small openings at the sides."]];
const FIN=[["finish-standard","Standard",""],["finish-garment-dyed","Garment dyed","Rich colour with a soft, lived-in look."],["finish-vintage-wash","Vintage wash","Faded, worn-in effect."]];
const FITS=["Regular","Slim","Relaxed"];
const METH=[["screen-print","Screen print","Bold flat colours that last. Best for bigger orders.","Print"],["dtg","DTG print","Printed straight into the fabric. Soft, good for many colours.","Print"],["dtf","DTF print","A thin full-colour film with sharp detail. Good for small orders.","Print"],["vinyl","Vinyl","Cut smooth vinyl in a solid colour. Good for names and numbers.","Print"],["puff-print","Puff print","Raised soft ink you can feel.","Print"],["discharge","Discharge print","Removes the dye from dark shirts. Very soft, vintage look.","Print"],["foil","Foil print","Shiny metallic gold or silver.","Print"],["all-over","All-over print","A pattern over the whole shirt. Polyester only.","Print"],["embroidery","Embroidery","Stitched thread with a premium feel. Ideal for chest logos.","Stitch"],["puff-embroidery","3D puff embroidery","A raised stitched logo, like on caps.","Stitch"],["woven-patch","Woven patch","A fine woven label sewn on.","Patch"],["rubber-patch","Rubber (PVC) patch","A soft raised badge with a modern look.","Patch"],["chenille-patch","Chenille patch","A fluffy, towel-like badge in college style.","Patch"],["leather-patch","Leather patch","Pressed leather for a premium casual look.","Patch"],["unsure","Not sure","We recommend the best method for your design and quantity.","Help"]];
const ONE=new Set(["dtg","dtf","vinyl","all-over","embroidery","unsure"]);
const MSTYLE=k=>/patch/.test(k)?(k==="woven-patch"?"woven":"rubber"):/embroidery/.test(k)?"embroidery":k==="unsure"?"screen":"screen";
const MICON=g=>({Print:"screen",Stitch:"embroidery",Patch:"woven",Help:"unsure"})[g];
const POS=[["chest","Left chest"],["front","Centre front"],["full","Full front"],["back","Back"],["sleeve","Sleeve"]];
const LAB=[["label-printed","Printed label","Printed inside the neck, nothing to scratch."],["label-woven","Woven label","A sewn-in label with your brand."],["label-none","No label",""]];
const PACK=[["pack-polybag","Single polybag","Each piece folded in its own clear bag."],["pack-tissue","Folded in tissue","Wrapped in tissue paper with a sticker seal."],["pack-giftbox","Gift box","Each piece in a branded box."]];
const SIZES={adult:["XS","S","M","L","XL","2XL","3XL"],kids:["2-4","4-6","6-8","8-10","10-12","12-14"],baby:["0-6m","6-12m","12-18m","18-24m"]};
const ICK=k=>{const m=METH.find(x=>x[0]===k);if(m)return MICON(m[3]);if(/cotton|slub|cvc|blend|modal|poly|pique/.test(k))return"fabric";if(/^hem/.test(k))return"hem";if(/^finish/.test(k))return"finish";return({"label-printed":"lprint","label-woven":"lwoven","label-none":"lnone","pack-polybag":"polybag","pack-tissue":"tissue","pack-giftbox":"giftbox"})[k]||k};
const AOP="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="30" r="12" fill="#5A2BE8"/><rect x="22" y="48" width="36" height="8" rx="2" fill="#2F7BFF"/></svg>');
let cur=null,st=null,lastScroll=0;

function blank(r,one){return{one:!!one,fab:r.pq?"pique":"carded-cotton",hem:"hem-straight",fin:"finish-standard",fit:r.fit?"":FITS[0],col:0,pms:"",qty:one?"1":"",split:false,sz:{},art:one?"studio":"upload",logo:"",logoName:"",brief:"",dz:null,design:null,aopSrc:"",aopScale:14,meth:"unsure",pos:"chest",lab:"label-printed",tag:false,pack:"pack-polybag",dest:"Inside Egypt",city:"",sample:!one,notes:""}}
function sizeSet(r){return r.c==="k4"?SIZES.baby:r.g==="Kids"?SIZES.kids:SIZES.adult}

function opts(name,list,val,lab){return `<div class="st-opts" role="radiogroup" aria-label="${esc(T(lab))}">`+list.map(v=>`<button type="button" role="radio" data-k="${name}" data-v="${esc(v)}" aria-checked="${v===val}">${esc(T(v))}</button>`).join("")+`</div>`}
function cards(name,list,val,lab,wide){return `<div class="st-cards" role="radiogroup" aria-label="${esc(T(lab))}">`+list.map(([k,t,d])=>`<button type="button" role="radio" class="st-card${wide?" wide":""}${HAVE.has(k)?"":" noimg"}" data-k="${name}" data-v="${k}" aria-checked="${k===val}"><span class="im">${HAVE.has(k)?`<img src="img/studio/${k}.webp" alt="" loading="lazy">`:ico(ICK(k))}</span><span class="tx"><b>${esc(T(t))}</b>${d?`<small>${esc(T(d))}</small>`:""}</span></button>`).join("")+`</div>`}

function html(r){
  const s=st,im=`img/ts/${r.c}`,fabs=r.pq?FAB_P:FAB_T,sizes=sizeSet(r);
  return `<button type="button" class="st-back" id="st-back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>${esc(T(s.one?"Back to Design Your Own":"Back to T-shirts & polos"))}</button>
  <div class="st-grid">
   <div class="st-view">
    <div class="st-stage" id="st-stage">
      <img src="${im}.webp" alt="${esc(T(r.n))}" width="1000" height="1000">
      <div class="st-tint" id="st-tint" style="-webkit-mask-image:url(${im}-m.webp);mask-image:url(${im}-m.webp)"></div>
      <div class="st-aop" id="st-aop" style="-webkit-mask-image:url(${im}-m.webp);mask-image:url(${im}-m.webp)"></div>
      <img class="st-shade" id="st-shade" src="${im}-sh.webp" alt="">
      <img class="st-fold" id="st-fold" src="${im}.webp" alt="" style="-webkit-mask-image:url(${im}-m.webp);mask-image:url(${im}-m.webp)">
      <img class="st-dz" id="st-dz" alt="" hidden>
      <div class="st-logo" id="st-logo"></div>
      <p class="st-note" id="st-note" hidden></p>
    </div>
    <div class="st-sum" id="st-sum"></div>
    <button type="button" class="st-dsbtn st-dso">${esc(T(s.design?"Edit my design":"Design it in the studio"))}</button>
   </div>
   <form class="st-form" id="st-form" novalidate>
    <div class="st-head"><span class="ptag">${esc(T(r.g))}</span>${s.one?`<span class="ptag one">${esc(T("Single piece, from 1"))}</span>`:""}<h1>${esc(T(r.n))}</h1>
      <div class="st-fix">${[r.nk,r.sl,r.fit].filter(Boolean).map(x=>`<span>${esc(T(x))}</span>`).join("")}</div>
      ${r.d?`<p class="diff"><b>${esc(T("What makes it different"))}</b>${esc(T(r.d))}</p>`:""}
      <p class="meta">${esc(T("Sizes"))}: <b>${esc(T(r.sz))}</b>. ${esc(T("Best for"))}: <b>${esc(T(r.bf))}</b>.</p>
    </div>

    <section class="st-step"><h2><span class="n">1</span>${esc(T("Fabric and colour"))}</h2>
      <div class="st-q"><span class="lb">${esc(T("Fabric"))}</span>${cards("fab",fabs,s.fab,"Fabric")}</div>
      ${r.fit?"":`<div class="st-q"><span class="lb">${esc(T("Fit"))}</span>${opts("fit",FITS,s.fit,"Fit")}</div>`}
      ${r.pq?"":`<div class="st-q"><span class="lb">${esc(T("Hem"))}</span>${cards("hem",HEM,s.hem,"Hem",true)}</div>
      <div class="st-q"><span class="lb">${esc(T("Finish"))}</span>${cards("fin",FIN,s.fin,"Finish",true)}</div>`}
      <div class="st-q"><span class="lb">${esc(T("Colour"))}</span><div class="st-sw" role="radiogroup" aria-label="${esc(T("Colour"))}">${COL.map(([n,c],i)=>`<button type="button" role="radio" data-k="col" data-v="${i}" aria-checked="${i===s.col}" aria-label="${esc(T(n))}" title="${esc(T(n))}" style="background:${c}"></button>`).join("")}</div>
        <p class="st-swl" id="st-swl"></p>
        <label class="lb" for="st-pms" style="display:block;margin-top:12px;font-size:13.5px;font-weight:700">${esc(T("Or your own colour code"))} <small style="color:var(--muted);font-weight:600">${esc(T("(optional)"))}</small></label>
        <input class="st-in" id="st-pms" data-f="pms" placeholder="${esc(T("For example Pantone 19-4052"))}" value="${esc(s.pms)}" style="margin-top:6px">
      </div>
    </section>

    <section class="st-step"><h2><span class="n">2</span>${esc(T("Quantity"))}</h2>
      <div class="st-q"><label class="lb" for="st-qty">${esc(T(s.one?"How many pieces?":"How many pieces in total?"))}</label><input class="st-in" id="st-qty" data-f="qty" type="number" min="1" inputmode="numeric" placeholder="${esc(T("For example 300"))}" value="${esc(s.qty)}"></div>
      ${s.one?`<p class="h" style="color:var(--muted);font-size:13.5px;margin-top:8px">${esc(T("Order one piece or a few. For bigger quantities, start a project."))}</p>`:""}<button type="button" class="st-split" id="st-split" ${s.one?"hidden":""} aria-expanded="${s.split}">${esc(T(s.split?"Hide the size split":"Split by size (optional)"))}</button>
      <div id="st-sizes" ${s.split?"":"hidden"}><p class="h" style="color:var(--muted);font-size:13.5px;margin-top:6px">${esc(T("How many of each size? You can also leave this for later."))}</p>
        <div class="st-sizes">${sizes.map(z=>`<label>${esc(T(z))}<input class="st-in" type="number" min="0" inputmode="numeric" data-z="${z}" value="${esc(s.sz[z]||"")}"></label>`).join("")}</div>
        <p class="st-check" id="st-chk"></p></div>
    </section>

    <section class="st-step"><h2><span class="n">3</span>${esc(T("Your design"))}</h2>
      <div class="st-q"><span class="lb">${esc(T("Your artwork"))}</span>${cards("art",[["studio","Design it yourself","Add your words, graphics and photos, on the front and back."],["upload","Upload my logo or design","PNG, JPG or SVG. You see it on the shirt right away."],["ask","Ask Productory to design it","Tell us your idea and our designers prepare it."]],s.art,"Your artwork",true)}
        <div id="st-dsw" ${s.art==="studio"?"":"hidden"} style="margin-top:12px"><button type="button" class="btn btn-primary st-dso">${esc(T(s.design?"Edit my design":"Open the design studio"))}</button><p class="h" style="color:var(--muted);font-size:13.5px;margin-top:8px">${esc(T(s.design?"Your design is on the shirt. You can change it any time.":"Text in Arabic or English, graphics, your photos, front and back."))}</p></div>
        <div id="st-up" ${s.art==="upload"?"":"hidden"}><div class="st-file"><label class="btn btn-ghost" for="st-file">${esc(T(s.logo?"Change file":"Choose file"))}</label><input id="st-file" type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp"><small id="st-fname">${esc(s.logoName||T("No file chosen yet"))}</small></div></div>
        <div id="st-ask" ${s.art==="ask"?"":"hidden"}><textarea class="st-in" data-f="brief" style="margin-top:12px" placeholder="${esc(T("Describe your idea: brand name, style, colours, any example you like"))}" aria-label="${esc(T("Describe your idea"))}">${esc(s.brief)}</textarea></div>
      </div>
      <div class="st-q"><span class="lb">${esc(T("Branding method"))}</span>${["Print","Stitch","Patch","Help"].filter(g=>!(s.one&&g==="Patch")).map(g=>`<p class="st-grp">${esc(T(g==="Help"?"Need advice?":g))}</p>`+cards("meth",METH.filter(m=>m[3]===g&&(!s.one||ONE.has(m[0]))),s.meth,g)).join("")}</div>
      <div class="st-q"><span class="lb">${esc(T("Position"))}</span>${opts("pos",POS.map(p=>p[1]),POS.find(p=>p[0]===s.pos)[1],"Position")}</div>
    </section>

    ${s.one?"":`<section class="st-step"><h2><span class="n">4</span>${esc(T("Label and packaging"))}</h2>
      <div class="st-q"><span class="lb">${esc(T("Neck label"))}</span>${cards("lab",LAB,s.lab,"Neck label",true)}</div>
      <div class="st-q"><label class="st-tog"><input type="checkbox" data-f="tag" ${s.tag?"checked":""}><span>${esc(T("Add a hang tag"))}<small>${esc(T("A card tag with your brand, attached to each piece."))}</small></span></label></div>
      <div class="st-q"><span class="lb">${esc(T("Packaging"))}</span>${cards("pack",PACK,s.pack,"Packaging",true)}</div>
    </section>`}

    <section class="st-step"><h2><span class="n">${s.one?4:5}</span>${esc(T("Delivery and notes"))}</h2>
      <div class="st-q"><span class="lb">${esc(T("Deliver to"))}</span>${opts("dest",["Inside Egypt","Outside Egypt"],s.dest,"Deliver to")}
        <input class="st-in" data-f="city" style="margin-top:10px" placeholder="${esc(T("City and country"))}" aria-label="${esc(T("City and country"))}" value="${esc(s.city)}"></div>
      ${s.one?"":`<div class="st-q"><label class="st-tog"><input type="checkbox" data-f="sample" ${s.sample?"checked":""}><span>${esc(T("Send me a paid sample first"))}<small>${esc(T("The sample cost is credited to your order."))}</small></span></label></div>`}
      <div class="st-q"><label class="lb" for="st-notes">${esc(T("Notes"))} <small>${esc(T("(optional)"))}</small></label><textarea class="st-in" id="st-notes" data-f="notes" placeholder="${esc(T("Anything else, for example certificates, a deadline or a second colour"))}">${esc(s.notes)}</textarea></div>
    </section>
   </form>
  </div>`;
}

function place(){
  const r=cur.r,s=st,[x0,y0,x1,y1]=r.bb,w=x1-x0,h=y1-y0,cx=(x0+x1)/2;
  const tank=r.sl==="Sleeveless";const P={chest:[cx+(tank?.13:.16)*w,y0+(tank?.36:.30)*h,(tank?.2:.13)*w],front:[cx,y0+.36*h,(tank?.45:.27)*w],full:[cx,y0+.50*h,(tank?.7:.42)*w]};
  const lg=$("#st-logo"),note=$("#st-note");const p=P[s.pos];
  lg.className="st-logo m-"+MSTYLE(s.meth)+(p&&s.meth!=="all-over"?"":" hide");
  if(p){lg.style.left=(p[0]*100)+"%";lg.style.top=(p[1]*100)+"%";lg.style.width=(p[2]*100)+"%"}
  const ao=s.meth==="all-over";note.hidden=!!p&&!ao;note.textContent=ao?T("All-over print covers the whole shirt. It works on polyester fabric only."):p?"":T("Back and sleeve prints appear on your final mockup.");
  const aop=$("#st-aop");aop.classList.toggle("on",ao);aop.style.backgroundImage=ao?`url("${s.art==="studio"&&s.aopSrc?s.aopSrc:s.art==="upload"&&s.logo?s.logo:AOP}")`:"none";aop.style.backgroundSize=ao&&s.art==="studio"&&s.aopSrc?s.aopScale+"% auto":"";
  const dz=$("#st-dz"),hasD=s.art==="studio"&&s.design&&s.design.front;dz.hidden=!hasD;
  if(hasD&&window.PT_designer){const q=window.PT_designer.pa(r,"front"),Lq=window.PT_designer.L;dz.src=s.design.front;dz.style.left=q.x/Lq*100+"%";dz.style.top=q.y/Lq*100+"%";dz.style.width=q.w/Lq*100+"%";dz.style.height=q.h/Lq*100+"%"}
  if(s.art==="studio"){lg.classList.toggle("hide",!!hasD||ao);if(!hasD&&!ao&&window.PT_designer){const q=window.PT_designer.pa(r,"front"),Lq=window.PT_designer.L;lg.style.left=(q.x+q.w/2)/Lq*100+"%";lg.style.top=(q.y+q.h*.4)/Lq*100+"%";lg.style.width=q.w*.7/Lq*100+"%"}}
  const c=COL[s.col][1],dark=["Black","Navy","Burgundy","Olive","Royal blue"].includes(COL[s.col][0]);
  lg.style.color=dark?"#fff":"#141238";
  lg.innerHTML=s.art==="upload"&&s.logo?`<img src="${s.logo}" alt="${esc(T("Your logo"))}">`:`<span class="ph">${esc(T(s.art==="ask"?"Our design":s.art==="studio"?"Your design":"Your logo"))}</span>`;
  const white=c.toUpperCase()==="#FFFFFF"&&!ao;$("#st-tint").style.backgroundColor=c;$("#st-stage").classList.toggle("is-white",white);$("#st-fold").style.opacity=dark?".12":"0";
  $("#st-swl").textContent=T(COL[s.col][0]);
  summary();
}
function summary(){
  const s=st,r=cur.r;const items=[`<span><i style="background:${COL[s.col][1]}"></i>${esc(T(COL[s.col][0]))}</span>`,`<span>${esc(T([...FAB_T,...FAB_P].find(f=>f[0]===s.fab)[1]))}</span>`,`<span>${esc(T(METH.find(m=>m[0]===s.meth)[1]))}</span>`,`<span>${esc(T(POS.find(p=>p[0]===s.pos)[1]))}</span>`];
  $("#st-sum").innerHTML=items.join("");
  const q=+s.qty;$("#st-bt").textContent=T(r.n)+" ("+T(r.g)+")";
  $("#st-bs").textContent=[T(COL[s.col][0]),T(METH.find(m=>m[0]===s.meth)[1]),q?(q==1?T("1 piece"):T("{0} pieces").replace("{0}",q.toLocaleString())):T("Quantity not set")].join(document.documentElement.lang==="ar"?"، ":", ");
  const pr=$("#st-pr"),P=window.PT_PRICES;if(pr&&P){const t=r.c==="k4"?"baby":r.g==="Kids"?"kids":/polo/i.test(r.n)?"polo":/tank/i.test(r.n)?"tank":/long sleeve|3\/4|mock neck/i.test(r.n)?"long":"tee";const qq=Math.max(1,q||50);let i=0;P.breaks.forEach((b,k)=>{if(qq>=b)i=k});
    const m=P.method[s.meth]||0,u=P.base[t][i]+(P.fabric[s.fab]||0)+m*(qq<50?P.methodSmall:1),mn=window.PTC?window.PTC.money(u):"EGP "+Math.round(u);
    pr.innerHTML=`<span>${esc(T("From"))}</span> <b data-noi18n>${esc(mn)}</b> <span>${esc(T("per piece"))}</span><small>${esc(T("Final price depends on your options (fabric, quantity, method). You can receive up to {0} quotes for the same product.").replace("{0}",P.quotes))}</small>`}
  const chk=$("#st-chk");if(chk){const sum=Object.values(s.sz).reduce((a,b)=>a+(+b||0),0);chk.textContent=sum?T("Sizes add up to {0} of {1} pieces").replace("{0}",sum).replace("{1}",q||0):"";chk.classList.toggle("bad",!!(sum&&q&&sum!==q))}
}
function bind(){
  $("#st-back").onclick=()=>{if(st.one&&/[?&]one=1/.test(location.search)&&document.referrer.indexOf("design-your-own")>=0||st.one&&history.length<2){location.href="design-your-own.html#styles"}else if(history.state&&history.state.studio&&history.length>1&&!st.direct){history.back()}else{close(true)}};
  $$("#studio [role=radio]").forEach(b=>b.onclick=()=>{const k=b.dataset.k,v=b.dataset.v;
    if(k==="col")st.col=+v;else if(k==="pos")st.pos=POS.find(p=>p[1]===v)[0];else st[k]=v;
    $$(`#studio [data-k="${k}"]`).forEach(x=>x.setAttribute("aria-checked",x===b));
    if(k==="art"){$("#st-up").hidden=v!=="upload";$("#st-ask").hidden=v!=="ask";$("#st-dsw").hidden=v!=="studio"}
    if(k==="meth"&&v==="all-over"){const pf=cur.r.pq?"pique-poly":"polyester";if(st.fab!==pf){st.fab=pf;$$('#studio [data-k="fab"]').forEach(x=>x.setAttribute("aria-checked",x.dataset.v===pf));window.PT_toast&&window.PT_toast(T("Fabric changed to polyester for all-over print."))}}
    place()});
  $$("#studio [data-f]").forEach(i=>i.addEventListener(i.type==="checkbox"?"change":"input",()=>{st[i.dataset.f]=i.type==="checkbox"?i.checked:i.value;summary()}));
  $$("#studio [data-z]").forEach(i=>i.addEventListener("input",()=>{st.sz[i.dataset.z]=i.value;summary()}));
  $("#st-split").onclick=()=>{st.split=!st.split;$("#st-sizes").hidden=!st.split;$("#st-split").setAttribute("aria-expanded",st.split);$("#st-split").textContent=T(st.split?"Hide the size split":"Split by size (optional)")};
  $$("#studio .st-dso").forEach(b=>b.onclick=openDesigner);
  $("#st-file").onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{st.logo=rd.result;st.logoName=f.name;$("#st-fname").textContent=f.name;place()};rd.readAsDataURL(f)};
}
function openDesigner(){
  if(!window.PT_designer)return;
  window.PT_designer.open({r:cur.r,st,COL,onDone:res=>{
    st.dz=res.dz;st.design=(res.design.front||res.design.back)?res.design:null;st.col=res.col;st.art="studio";
    if(res.aop.on){st.meth="all-over";st.aopSrc=res.aop.src;st.aopName=res.aop.name||"";st.aopScale=res.aop.scale;const pf=cur.r.pq?"pique-poly":"polyester";st.fab=pf}
    else{st.aopSrc="";if(st.meth==="all-over")st.meth=st.one?"dtg":"unsure"}
    if(st.one&&st.meth==="unsure")st.meth=res.aop.on?"all-over":"dtg";
    render();summary();window.PT_toast&&window.PT_toast(T(st.design||res.aop.on?"Your design is on the shirt.":"Design studio closed."));
  }});
}
function render(){if(!cur)return;$("#studio").innerHTML=html(cur.r);bind();place()}
function open(ci,si,k,push=true,one=false){
  const r=D.cats[ci].subs[si].rich[k];if(!r)return;
  if(one&&D.cats[ci].subs[si].n==="T-shirts & polos"){location.href="studio.html?p="+encodeURIComponent(r.c);return}
  if(!cur||cur.r.c!==r.c||st.one!==!!one)st=blank(r,one);
  cur={ci,si,k,r};lastScroll=scrollY;
  document.querySelector("main.wrap").hidden=true;$("#studio").hidden=false;$("#st-bar").hidden=false;
  render();
  if(push)history.pushState({studio:r.c},"",`?cat=${ci}&p=${r.c}${one?"&one=1":""}`);
  window.scrollTo({top:0,behavior:"auto"});
  setTimeout(()=>{const h=$("#studio h1");if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:true})}},30);
  if(st.one&&!st.autoDs){st.autoDs=true;setTimeout(openDesigner,60)}
}
function close(push){
  if($("#studio").hidden)return;
  $("#studio").hidden=true;$("#st-bar").hidden=true;document.querySelector("main.wrap").hidden=false;
  if(push)history.pushState(null,"",`?cat=${cur?cur.ci:0}`);
  window.scrollTo({top:lastScroll,behavior:"auto"});
}
function find(code){for(let ci=0;ci<D.cats.length;ci++)for(let si=0;si<D.cats[ci].subs.length;si++){const R=D.cats[ci].subs[si].rich;if(R){const k=R.findIndex(x=>x.c===code);if(k>=0)return[ci,si,k]}}return null}
addEventListener("popstate",()=>{const q=new URLSearchParams(location.search),p=q.get("p");const f=p&&find(p);if(f)open(...f,false,q.get("one")==="1");else close(false)});
addEventListener("pt:lang",()=>{if(cur&&!$("#studio").hidden){render();summary()}});
addEventListener("pt:cur",()=>{if(cur&&!$("#studio").hidden)summary()});
$("#st-add").onclick=()=>{
  const r=cur.r,s=st;
  if(!(+s.qty>0)){const q=$("#st-qty");q.focus();q.scrollIntoView({block:"center"});window.PT_toast&&window.PT_toast(T("Please add the total quantity."));return}
  window.PT_addToCart&&window.PT_addToCart({p:r.n,crumb:"Textiles & Apparel › T-shirts & polos › "+r.g+(s.one?" › Single piece":""),picks:6,contract:false,studio:{...s,logo:s.logo?"(file)":"",dz:s.dz?"(design)":"",design:s.design?{front:!!s.design.front,back:!!s.design.back}:null,aopSrc:s.aopSrc&&s.aopSrc.length>200?"(file)":s.aopSrc}});
  if(s.direct)close(true);else history.back();
};
window.PT_studio={open,close};
const q0=new URLSearchParams(location.search),p0=q0.get("p");const f0=p0&&find(p0);if(f0){history.replaceState({studio:p0},"",location.href);open(...f0,false,q0.get("one")==="1");st.direct=true}
})();
