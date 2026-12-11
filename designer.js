/* Productory Design Studio: full-screen T-shirt design editor built on Fabric.js (lib/fabric.min.js, loaded on first open) */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const T=s=>window.PT?window.PT(s):s;
const TV=k=>{const t=T(k+" view");return t===k+" view"?k:t};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const isAr=()=>document.documentElement.lang==="ar";
const L=600; /* logical canvas size; the stage is scaled with CSS */
const FONTS=[
 ["Anton","Bold street"],["Bebas Neue","Tall bold"],["Bungee","Sign"],["Permanent Marker","Marker"],["Sedgwick Ave Display","Graffiti"],["Rock Salt","Hand drawn"],["Bangers","Comic"],["Rubik Mono One","Heavy"],["Monoton","Neon lines"],["Press Start 2P","Pixel"],["Black Ops One","Army"],["Righteous","Retro"],["Shrikhand","Retro script"],["Pacifico","Script"],["Lobster","Classic script"],["Caveat Brush","Brush"],["Audiowide","Tech"],["Bowlby One SC","College"],["Fredoka","Soft round"],["Rubik Glitch","Glitch"],
 ["Lalezar","عربي عريض"],["Rakkas","عربي فني"],["Jomhuria","عربي ضخم"],["Lemonada","عربي دائري"],["Reem Kufi","كوفي"],["Aref Ruqaa","رقعة"],["Amiri","نسخ كلاسيكي"],["Marhey","عربي مرح"],["Blaka","عربي حاد"],["Changa","عربي حديث"],["El Messiri","مسيري"],["Kufam","كوفي حديث"],["Cairo","القاهرة"],["Tajawal","تجوال"],["Vibes","فايبز"],["Baloo Bhaijaan 2","بالو"]
];
const AR_FONTS=new Set(FONTS.slice(20).map(f=>f[0]));
const FONT_CSS="https://fonts.googleapis.com/css2?"+FONTS.map(f=>"family="+f[0].replace(/ /g,"+")).join("&")+"&display=swap";
const INK=["#141238","#FFFFFF","#000000","#5A2BE8","#2F7BFF","#00B3A4","#16C784","#FFD23F","#FF8A00","#FF4D8D","#E63946","#C9A227","#8E8E93","#F5E6C8"];
const PRESETS=[
 {t:"GOOD VIBES",f:"Bungee",c:"#FFD23F",o:"#141238",ow:10,sh:1,cv:0},
 {t:"DREAM BIG",f:"Anton",c:"#FFFFFF",o:"#5A2BE8",ow:12,sh:0,cv:40,dark:1},
 {t:"Stay Wild",f:"Pacifico",c:"#FF4D8D",o:"#FFFFFF",ow:8,sh:1,cv:0},
 {t:"CAIRO 2026",f:"Bowlby One SC",c:"#141238",o:"#FFD23F",ow:8,sh:0,cv:55},
 {t:"NO LIMITS",f:"Sedgwick Ave Display",c:"#16C784",o:"#141238",ow:8,sh:1,cv:0},
 {t:"GAME OVER",f:"Press Start 2P",c:"#FF4D8D",o:"#141238",ow:6,sh:0,cv:0},
 {t:"ELECTRIC",f:"Monoton",c:"#2F7BFF",o:"",ow:0,sh:1,shc:"#00E5FF",cv:0,dark:1},
 {t:"Keep Going",f:"Permanent Marker",c:"#141238",o:"",ow:0,sh:0,cv:-30},
 {t:"يلا بينا",f:"Lalezar",c:"#FFD23F",o:"#141238",ow:10,sh:1,cv:0},
 {t:"أم الدنيا",f:"Aref Ruqaa",c:"#C9A227",o:"#141238",ow:6,sh:0,cv:35,dark:1},
 {t:"ولا يهمك",f:"Rakkas",c:"#E63946",o:"#FFFFFF",ow:10,sh:1,cv:0},
 {t:"حلمي كبير",f:"Marhey",c:"#5A2BE8",o:"#FFFFFF",ow:8,sh:0,cv:-35}
];
const CATS=["All","Arabic words","English words","Graffiti","Y2K","Anime","Retro","Varsity","Egypt pop","Minimal","Badges","Icons","Patterns"];
const IC={
 back:'<path d="M15 18l-6-6 6-6"/>',undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',redo:'<path d="M15 14l5-5-5-5"/><path d="M20 9H9a5 5 0 0 0 0 10h3"/>',
 text:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',gfx:'<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',upload:'<path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
 shirt:'<path d="M8 3l-5 3 2 5 3-1v11h8V10l3 1 2-5-5-3c-.5 1.7-2 3-4 3s-3.5-1.3-4-3z"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 save:'<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h8V3M8 21v-7h8v7"/>',dl:'<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
 up:'<path d="M12 19V5M6 11l6-6 6 6"/>',down:'<path d="M12 5v14M6 13l6 6 6-6"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',eyeoff:'<path d="M3 3l18 18M10.6 6.1A10 10 0 0 1 12 6c6 0 10 6 10 6a17 17 0 0 1-3.2 3.8M6.1 7.4C3.6 9.1 2 12 2 12s4 7 10 7c1.6 0 3-.4 4.3-1"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',unlock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V5a1 1 0 0 1 1-1h11"/>',flip:'<path d="M12 3v18M8 7L3 12l5 5zM16 7l5 5-5 5z"/>',centre:'<path d="M12 3v18M3 12h18"/><rect x="8" y="8" width="8" height="8" rx="1"/>'
};
const ico=(k,cls="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${IC[k]}</svg>`;
const PROPS=["ptKind","ptText","ptName","ptW","selectable","evented","visible","lockMovementX","lockMovementY","lockScalingX","lockScalingY","lockRotation","hasControls"];
const DEF={t:"",f:"Anton",c:"#141238",o:"#FFFFFF",ow:0,sh:0,shc:"rgba(0,0,0,.45)",cv:0,al:"center"};

let C=null,cv=null,view="front",views={front:null,back:null},hist=[],fut=[],lock=false,zoom=1,tab="text",gcat="All",aop={on:false,src:"",scale:14},col=0,dirty=false,histT=0;
const root=()=>$("#ds");

/* ---------- geometry ---------- */
function pa(r,v){const[x0,y0,x1,y1]=r.bb,w=x1-x0,h=y1-y0,cx=(x0+x1)/2,tank=r.sl==="Sleeveless";const pw=(tank?.44:.46)*w,ph=(v==="back"?.62:.58)*h,top=y0+(v==="back"?.16:(tank?.26:.22))*h;return{x:(cx-pw/2)*L,y:top*L,w:pw*L,h:ph*L}}
const PA=()=>pa(C.r,view);
const physIn=()=>(C.r.c==="k4"?16:C.r.g==="Kids"?22:30)/2.54;
function clipRect(){const p=PA();return new fabric.Rect({left:p.x,top:p.y,width:p.w,height:p.h,absolutePositioned:true})}

/* ---------- loading ---------- */
let fabP=null;
function loadScript(src){return new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function needFabric(){if(window.fabric&&window.PT_GT)return Promise.resolve();return fabP||(fabP=Promise.all([window.fabric?0:loadScript("lib/fabric.min.js"),window.PT_GFX?0:loadScript("gfx-data.js"),window.PT_GT?0:loadScript("gfx/t.js").catch(()=>0)]))}
const GL={},BL={};
function gslug(c){return c.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function thumb(n){return (window.PT_GT&&window.PT_GT[n])||`img/gfx/${n}-t.webp`}
function gsrc(n){if(BL[n])return Promise.resolve(BL[n]);const g=(window.PT_GFX||[]).find(x=>x[0]===n);if(!g)return Promise.resolve(`img/gfx/${n}.webp`);const f=`gfx/${gslug(g[1])}.js`;return (GL[f]||(GL[f]=loadScript(f).catch(()=>0))).then(()=>{const d=window.PT_GF&&window.PT_GF[n];if(!d)return `img/gfx/${n}.webp`;BL[n]=d;return d})}
async function fixViews(v){for(const k of ["front","back"]){const j=v[k];if(j&&j.objects)for(const o of j.objects)if(o.ptKind==="gfx"&&o.ptName)o.src=await gsrc(o.ptName)}}
function loadFonts(){if($("#ds-fonts-css"))return;const l=document.createElement("link");l.id="ds-fonts-css";l.rel="stylesheet";l.href=FONT_CSS;document.head.appendChild(l)}
function fontReady(f,t){if(!document.fonts||!document.fonts.load)return Promise.resolve();return Promise.race([document.fonts.load(`160px "${f}"`,t||"Aa").catch(()=>{}),new Promise(r=>setTimeout(r,2500))])}

/* ---------- text rendering (handles Arabic shaping, outline, shadow and arc) ---------- */
function textCanvas(p){
  const fs=160,lines=String(p.t||" ").split("\n"),ar=/[\u0600-\u06FF]/.test(p.t||"");
  const c=document.createElement("canvas"),x=c.getContext("2d");
  const font=`${fs}px "${p.f}", ${ar?'"Cairo", ':""}sans-serif`;
  x.font=font;const lh=fs*(AR_FONTS.has(p.f)?1.35:1.15),ow=+p.ow||0,pad=Math.ceil(ow+(p.sh?fs*.12:0)+fs*.18);
  const ws=lines.map(l=>x.measureText(l).width);
  const W=Math.ceil(Math.max(20,...ws)+pad*2),H=Math.ceil(lh*lines.length+pad*2);
  c.width=W;c.height=H;
  x.font=font;x.textBaseline="middle";x.lineJoin="round";x.miterLimit=2;try{x.direction=ar?"rtl":"ltr"}catch(e){}
  const al=p.al||"center";x.textAlign=al==="center"?"center":al;const ax=al==="center"?W/2:al==="left"?pad:W-pad;
  lines.forEach((l,i)=>{const y=pad+lh*(i+.5);
    if(+p.sh){x.save();x.shadowColor=p.shc||"rgba(0,0,0,.45)";x.shadowBlur=fs*.07;x.shadowOffsetX=fs*.045;x.shadowOffsetY=fs*.055;x.fillStyle=p.c;x.fillText(l,ax,y);if(ow>0&&p.o){x.strokeStyle=p.o;x.lineWidth=ow*2;x.strokeText(l,ax,y)}x.restore()}
    if(ow>0&&p.o){x.strokeStyle=p.o;x.lineWidth=ow*2;x.strokeText(l,ax,y)}
    x.fillStyle=p.c;x.fillText(l,ax,y)});
  return +p.cv?arc(c,+p.cv):c;
}
function arc(src,k){const W=src.width,H=src.height,b=Math.abs(k)/100*Math.min(W*.32,H*2.2),o=document.createElement("canvas");o.width=W;o.height=Math.ceil(H+b);const x=o.getContext("2d");
  for(let i=0;i<W;i+=1){const t=(i-W/2)/(W/2),d=k>0?b*t*t:b*(1-t*t);x.drawImage(src,i,0,1,H,i,d,1,H)}return o}

/* ---------- DOM ---------- */
function shell(){
  return `<div class="ds-top">
    <button type="button" class="ds-ib flip" id="ds-x" aria-label="${esc(T("Back to the product"))}" title="${esc(T("Back to the product"))}">${ico("back")}</button>
    <div class="ds-title grow">${esc(T("Design studio"))} <span style="color:var(--muted);font-weight:600">· ${esc(T(C.r.n))}</span></div>
    <div class="ds-views" role="group" aria-label="${esc(T("Side"))}"><button type="button" data-view="front" aria-pressed="true">${esc(T("Front"))}</button><button type="button" data-view="back" aria-pressed="false">${esc(TV("Back"))}</button></div>
    <span class="ds-sep ds-hide-s"></span>
    <button type="button" class="ds-ib flip" id="ds-undo" aria-label="${esc(T("Undo"))}" title="${esc(T("Undo"))}">${ico("undo")}</button>
    <button type="button" class="ds-ib flip" id="ds-redo" aria-label="${esc(T("Redo"))}" title="${esc(T("Redo"))}">${ico("redo")}</button>
    <button type="button" class="ds-ib ds-hide-s" id="ds-save" aria-label="${esc(T("Save design"))}" title="${esc(T("Save design"))}">${ico("save")}</button>
    <button type="button" class="ds-ib" id="ds-mock" aria-label="${esc(T("Download mockup"))}" title="${esc(T("Download mockup"))}">${ico("dl")}</button>
    <button type="button" class="btn btn-primary ds-done" id="ds-done">${esc(T("Done"))}</button>
  </div>
  <div class="ds-body">
    <nav class="ds-rail" role="tablist" aria-label="${esc(T("Tools"))}">
      ${[["text","Text"],["gfx","Graphics"],["upload","Upload"],["shirt","Shirt"],["layers","Layers"]].map(([k,n])=>`<button type="button" class="ds-tb" role="tab" data-tab="${k}" aria-selected="${k===tab}">${ico(k)}<span>${esc(T(n))}</span></button>`).join("")}
    </nav>
    <aside class="ds-panel" id="ds-panel" role="tabpanel"></aside>
    <div class="ds-main">
      <div class="ds-vp" id="ds-vp"><div class="ds-zoomwrap" id="ds-zw"><div class="ds-stage" id="ds-stage">
        <img class="ds-photo" id="ds-photo" alt="">
        <div class="ds-l ds-tint" id="ds-tint"></div>
        <div class="ds-l ds-aop" id="ds-aop"></div>
        <img class="ds-shade" id="ds-shade" alt="">
        <canvas id="ds-cv" width="${L}" height="${L}"></canvas>
        <div class="ds-guide" id="ds-guide"><span>${esc(T("Print area"))}</span></div>
      </div></div></div>
      <div class="ds-zoom"><div class="ds-row" id="ds-zb">${[1,1.5,2].map(z=>`<button type="button" data-z="${z}" aria-pressed="${z===1}">${z===1?"100%":z*100+"%"}</button>`).join("")}</div>
        <span class="ds-sep"></span>
        <div class="ds-row" id="ds-selbar" hidden>
          <button type="button" data-act="dup" title="${esc(T("Duplicate"))}" aria-label="${esc(T("Duplicate"))}">${ico("copy")}</button>
          <button type="button" data-act="flip" title="${esc(T("Mirror"))}" aria-label="${esc(T("Mirror"))}">${ico("flip")}</button>
          <button type="button" data-act="centre" title="${esc(T("Centre"))}" aria-label="${esc(T("Centre"))}">${ico("centre")}</button>
          <button type="button" data-act="del" title="${esc(T("Delete"))}" aria-label="${esc(T("Delete"))}">${ico("trash")}</button>
        </div></div>
    </div>
  </div>`;
}
function ensureDom(){
  let d=root();if(!d){d=document.createElement("div");d.id="ds";d.className="ds";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.hidden=true;document.body.appendChild(d)}
  d.setAttribute("aria-label",T("Design studio"));d.innerHTML=shell();
}

/* ---------- stage ---------- */
function paintStage(){
  const r=C.r,im=`img/ts/${r.c}`,colr=C.COL[col][1],white=colr.toUpperCase()==="#FFFFFF"&&!aop.on;
  $("#ds-photo").src=im+".webp";$("#ds-shade").src=im+"-sh.webp";
  [$("#ds-tint"),$("#ds-aop")].forEach(e=>{e.style.webkitMaskImage=e.style.maskImage=`url(${im}-m.webp)`});
  $("#ds-tint").style.backgroundColor=colr;$("#ds-stage").classList.toggle("is-white",white);
  const a=$("#ds-aop");a.classList.toggle("on",aop.on&&!!aop.src);a.style.backgroundImage=aop.on&&aop.src?`url("${aop.src}")`:"none";a.style.backgroundSize=aop.scale+"% auto";
  const p=PA(),g=$("#ds-guide");g.style.left=p.x/L*100+"%";g.style.top=p.y/L*100+"%";g.style.width=p.w/L*100+"%";g.style.height=p.h/L*100+"%";
  $$("[data-view]",root()).forEach(b=>b.setAttribute("aria-pressed",b.dataset.view===view));
}
function sizeStage(){
  const vp=$("#ds-vp");if(!vp)return;const pad=window.innerWidth<=980?20:48;
  const S=Math.max(240,Math.min(vp.clientWidth-pad,(window.innerWidth<=980?window.innerHeight*.46:vp.clientHeight-pad),760));
  $("#ds-stage").style.setProperty("--S",S+"px");$("#ds-zw").style.width=S*zoom+"px";$("#ds-zw").style.height=S*zoom+"px";
  $("#ds-stage").style.transform=`scale(${zoom})`;$("#ds-stage").style.transformOrigin="0 0";
  if(cv)cv.calcOffset();
}

/* ---------- canvas ---------- */
function initCanvas(){
  fabric.Object.prototype.set({transparentCorners:false,cornerColor:"#fff",cornerStrokeColor:"#5A2BE8",borderColor:"#5A2BE8",cornerSize:14,touchCornerSize:28,cornerStyle:"circle",padding:6,borderScaleFactor:1.5});
  cv=new fabric.Canvas("ds-cv",{width:L,height:L,preserveObjectStacking:true,selection:false,enableRetinaScaling:true,allowTouchScrolling:true});
  cv.setDimensions({width:"100%",height:"100%"},{cssOnly:true});
  cv.on("object:modified",()=>{pushHist();refreshSel()});
  cv.on("object:scaling",refreshWarn);
  ["selection:created","selection:updated","selection:cleared"].forEach(e=>cv.on(e,()=>{refreshSel();if(tab==="layers")renderPanel();else if(tab==="text"&&isText(sel())||tab==="text"&&e==="selection:cleared")renderPanel()}));
}
const sel=()=>cv&&cv.getActiveObject();
const isText=o=>o&&o.ptKind==="text";
function add(o,select=true){o.clipPath=clipRect();cv.add(o);if(select)cv.setActiveObject(o);cv.requestRenderAll();pushHist()}
function snap(){return JSON.stringify(cv.toJSON(PROPS))}
function pushHist(){if(lock)return;hist.push(snap());if(hist.length>40)hist.shift();fut=[];dirty=true;updUndo();if(tab==="layers")renderPanel()}
function pushHistSoon(){clearTimeout(histT);histT=setTimeout(pushHist,350)}
function loadJSON(j,cb){lock=true;cv.loadFromJSON(j,()=>{cv.getObjects().forEach(o=>o.clipPath=clipRect());cv.renderAll();lock=false;updUndo();refreshSel();if(tab==="layers")renderPanel();cb&&cb()})}
function updUndo(){const u=$("#ds-undo"),r=$("#ds-redo");if(u)u.disabled=hist.length<2;if(r)r.disabled=!fut.length}
function undo(){if(hist.length<2)return;fut.push(hist.pop());loadJSON(hist[hist.length-1]);dirty=true}
function redo(){if(!fut.length)return;const s=fut.pop();hist.push(s);loadJSON(s);dirty=true}
function setView(v){if(v===view)return;views[view]=cv.toJSON(PROPS);view=v;cv.discardActiveObject();cv.clear();paintStage();const j=views[v];hist=[];fut=[];if(j&&j.objects&&j.objects.length)loadJSON(j,()=>{hist=[snap()];updUndo()});else{hist=[snap()];updUndo()}renderPanel()}

/* ---------- objects ---------- */
async function addText(p){
  p={...DEF,...p};if(!String(p.t).trim())return;await fontReady(p.f,p.t);
  const el=textCanvas(p),pp=PA(),img=new fabric.Image(el,{ptKind:"text",ptText:p,originX:"center",originY:"center",left:pp.x+pp.w/2,top:pp.y+pp.h*.32});
  img.scale(Math.min(pp.w*.82/el.width,pp.h*.3/el.height));add(img);
}
async function updText(o,ch){
  const p={...o.ptText,...ch};o.ptText=p;await fontReady(p.f,p.t);if(o.ptText!==p)return;
  const w0=o.getScaledWidth(),el=textCanvas(p);o.setElement(el);
  if(ch.t!==undefined||ch.f!==undefined){/* keep the letter height when the words change */}
  else if(ch.cv!==undefined||ch.ow!==undefined){const s=w0/o.width;o.scale(s)}
  const pp=PA(),mw=pp.w*.96,mh=pp.h*.96;if(o.getScaledWidth()>mw||o.getScaledHeight()>mh){o.scale(o.scaleX*Math.min(mw/o.getScaledWidth(),mh/o.getScaledHeight()))}
  o.setCoords();cv.requestRenderAll();pushHistSoon();
}
function addImage(url,kind,name){
  fabric.Image.fromURL(url,img=>{if(!img||!img.width){toast(T("This file could not be opened. Try a PNG or JPG."));return}
    const pp=PA();img.set({ptKind:kind,ptName:name,ptW:img.width,originX:"center",originY:"center",left:pp.x+pp.w/2,top:pp.y+pp.h*.42});
    img.scale(Math.min(pp.w*(kind==="upload"?.7:.6)/img.width,pp.h*.6/img.height));add(img);refreshWarn()});
}
function dpi(o){if(!o||o.ptKind!=="upload"||!o.ptW)return 999;const inches=o.getScaledWidth()/PA().w*physIn();return o.ptW/inches}
function refreshWarn(){const w=$("#ds-warn");if(!w)return;const o=sel();const d=dpi(o);w.hidden=!(o&&d<110);if(!w.hidden)w.textContent=T("Low quality: this image may print blurry at this size. Make it smaller or upload a bigger file.")}
function refreshSel(){const b=$("#ds-selbar");if(b)b.hidden=!sel();refreshWarn()}
function act(a){const o=sel();if(!o)return;
  if(a==="del"){cv.remove(o);cv.discardActiveObject();cv.requestRenderAll();pushHist()}
  else if(a==="dup"){o.clone(c=>{c.set({left:o.left+18,top:o.top+18});["ptKind","ptText","ptName","ptW"].forEach(k=>c[k]=o[k]&&typeof o[k]==="object"?{...o[k]}:o[k]);add(c)},PROPS)}
  else if(a==="flip"){o.set("flipX",!o.flipX);cv.requestRenderAll();pushHist()}
  else if(a==="centre"){const pp=PA();o.set({left:pp.x+pp.w/2});o.setCoords();cv.requestRenderAll();pushHist()}
  else if(a==="up"){cv.bringForward(o);pushHist()}else if(a==="down"){cv.sendBackwards(o);pushHist()}
}

/* ---------- panels ---------- */
function swatches(id,list,val,withPicker){return `<div class="ds-sw" id="${id}">`+list.map(c=>`<button type="button" data-c="${c}" style="background:${c}" aria-pressed="${String(val).toLowerCase()===c.toLowerCase()}" aria-label="${esc(T("Colour"))} ${list.indexOf(c)+1}"></button>`).join("")+(withPicker?`<input type="color" value="${/^#[0-9a-f]{6}$/i.test(val)?val:"#141238"}" aria-label="${esc(T("Any colour"))}">`:"")+`</div>`}
function range(id,label,min,max,val){return `<label class="lbl" for="${id}">${esc(T(label))}</label><div class="ds-range"><input type="range" id="${id}" min="${min}" max="${max}" value="${val}"><output>${val}</output></div>`}
function panelText(){
  const o=isText(sel())?sel():null,p=o?o.ptText:{...DEF,t:""};
  return `<h3>${esc(T(o?"Edit your text":"Add your words"))}</h3><p class="hint">${esc(T("Write anything, in Arabic or English. Full sentences and new lines work too."))}</p>
   <textarea class="ds-ta" id="ds-t" dir="auto" placeholder="${esc(T("Type your words here"))}">${esc(o?p.t:"")}</textarea>
   ${o?"":`<button type="button" class="ds-btn wide" id="ds-addt" style="margin-top:10px">${esc(T("Add to shirt"))}</button>`}
   ${o?`<span class="lbl">${esc(T("Font"))}</span><div class="ds-fonts" id="ds-fl">${FONTS.map(([f,d])=>`<button type="button" class="ds-font" data-f="${esc(f)}" aria-pressed="${f===p.f}" style="font-family:'${f}',sans-serif" title="${esc(f)}">${esc(AR_FONTS.has(f)?d:f)}</button>`).join("")}</div>
   <span class="lbl">${esc(T("Colour"))}</span>${swatches("ds-tc",INK,p.c,true)}
   <span class="lbl">${esc(T("Outline"))}</span>${swatches("ds-oc",INK,p.o,true)}
   ${range("ds-ow","Outline thickness",0,24,p.ow)}
   ${range("ds-cv","Curve",-100,100,p.cv)}
   <label class="ds-tog"><input type="checkbox" id="ds-sh" ${+p.sh?"checked":""}>${esc(T("Shadow"))}</label>
   <span class="lbl">${esc(T("Alignment"))}</span><div class="ds-cats" id="ds-al">${[["left","Left"],["center","Centre"],["right","Right"]].map(([k,n])=>`<button type="button" data-al="${k}" aria-pressed="${p.al===k}">${esc(T(n))}</button>`).join("")}</div>`:""}
   <span class="lbl">${esc(T("Ready text styles"))}</span><p class="hint" style="margin:0 0 8px">${esc(T("Tap a style, then change the words."))}</p>
   <div class="ds-presets">${PRESETS.map((s,i)=>`<button type="button" class="ds-pre${s.dark?" dark":""}" data-pre="${i}" style="font-family:'${s.f}',sans-serif;color:${s.c};${s.ow?`-webkit-text-stroke:${Math.min(2,s.ow/5)}px ${s.o};paint-order:stroke fill;`:""}${s.sh?`text-shadow:2px 2px 0 ${s.shc||"rgba(0,0,0,.35)"};`:""}">${esc(s.t)}</button>`).join("")}</div>`;
}
function panelGfx(){
  const G=(window.PT_GFX||[]).filter(g=>gcat==="All"?g[1]!=="Patterns":g[1]===gcat);
  return `<h3>${esc(T("Graphics"))}</h3><p class="hint">${esc(T("Tap a graphic to add it. Drag the corners to resize or turn it."))}</p>
   <div class="ds-cats" id="ds-gc">${CATS.map(c=>`<button type="button" data-gc="${esc(c)}" aria-pressed="${c===gcat}">${esc(T(c))}</button>`).join("")}</div>
   <div class="ds-gfx">${G.map(([n,c])=>`<button type="button" class="ds-g${c==="Patterns"?" pat":""}" data-g="${n}" title="${esc(gname(n))}" aria-label="${esc(gname(n))}"><img src="${thumb(n)}" alt="" loading="lazy"></button>`).join("")||`<p class="ds-empty">${esc(T("Graphics are loading."))}</p>`}</div>
   ${gcat==="Patterns"?`<p class="hint" style="margin-top:12px">${esc(T("To cover the whole shirt with a pattern, open Shirt and turn on all-over print."))}</p>`:""}
   ${imgProps()}`;
}
function imgProps(){const o=sel();if(!o||isText(o))return"";
  return `<div style="border-top:1px solid var(--line);margin-top:18px;padding-top:4px"><span class="lbl">${esc(T("Colour of the selected graphic"))}</span>${swatches("ds-ic",INK,o.ptTint||"",true)}<button type="button" class="ds-btn ghost" id="ds-icr" style="margin-top:8px">${esc(T("Original colours"))}</button></div>`}
function panelUpload(){
  return `<h3>${esc(T("Upload your own"))}</h3><p class="hint">${esc(T("Your logo, a photo or a drawing. PNG with a clear background looks best."))}</p>
   <label class="ds-btn wide" for="ds-file">${ico("upload")}${esc(T("Choose a file"))}</label><input id="ds-file" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden>
   <p class="ds-warn" id="ds-warn" hidden></p>
   <p class="hint" style="margin-top:14px">${esc(T("For a sharp print, use a file at least 2000 pixels wide."))}</p>${imgProps()}`;
}
function panelShirt(){
  return `<h3>${esc(T("Shirt colour"))}</h3><div class="ds-sw" id="ds-col" style="margin-top:10px">${C.COL.map(([n,c],i)=>`<button type="button" data-col="${i}" style="background:${c};width:38px;height:38px" aria-pressed="${i===col}" aria-label="${esc(T(n))}" title="${esc(T(n))}"></button>`).join("")}</div>
   <p class="hint" style="margin-top:8px">${esc(T(C.COL[col][0]))}</p>
   <div style="border-top:1px solid var(--line);margin-top:16px;padding-top:6px">
   <h3 style="margin-top:10px">${esc(T("All-over print"))}</h3><p class="hint">${esc(T("Repeat a pattern over the whole shirt. Printed on polyester fabric."))}</p>
   <label class="ds-tog"><input type="checkbox" id="ds-aon" ${aop.on?"checked":""}>${esc(T("Cover the whole shirt"))}</label>
   ${aop.on?`${range("ds-asc","Pattern size",5,40,aop.scale)}<span class="lbl">${esc(T("Choose a pattern"))}</span>
   <div class="ds-gfx">${(window.PT_GFX||[]).filter(g=>g[1]==="Patterns"||g[1]==="Icons").map(([n,c])=>`<button type="button" class="ds-g${c==="Patterns"?" pat":""}" data-ap="${n}" aria-label="${esc(gname(n))}"><img src="${thumb(n)}" alt="" loading="lazy"></button>`).join("")}</div>
   <label class="ds-btn ghost wide" for="ds-afile" style="margin-top:10px">${esc(T("Use my own pattern"))}</label><input id="ds-afile" type="file" accept="image/png,image/jpeg,image/webp" hidden>`:""}
   </div>`;
}
function panelLayers(){
  const objs=cv?cv.getObjects().slice().reverse():[],a=sel();
  const name=o=>o.ptKind==="text"?(o.ptText.t||"").split("\n")[0]:o.ptKind==="upload"?T("Your image"):gname(o.ptName);
  return `<h3>${esc(T("Layers"))}</h3><p class="hint">${esc(T("The top of the list is in front. Tap a layer to select it."))}</p>
   <div class="ds-layers">${objs.map(o=>{const i=cv.getObjects().indexOf(o);return `<div class="ds-layer${o===a?" on":""}" data-li="${i}"><span class="th">${o.ptKind==="text"?"T":`<img src="${o.getSrc&&o.ptKind==="gfx"?thumb(o.ptName):o.getSrc()}" alt="">`}</span><span class="nm" dir="auto">${esc(name(o))}</span><span class="ac">
     <button type="button" data-la="up" aria-label="${esc(T("Move forward"))}" title="${esc(T("Move forward"))}">${ico("up")}</button><button type="button" data-la="down" aria-label="${esc(T("Move back"))}" title="${esc(T("Move back"))}">${ico("down")}</button>
     <button type="button" data-la="vis" aria-label="${esc(T(o.visible?"Hide":"Show"))}" title="${esc(T(o.visible?"Hide":"Show"))}">${ico(o.visible?"eye":"eyeoff")}</button><button type="button" data-la="lock" aria-label="${esc(T(o.selectable?"Lock":"Unlock"))}" title="${esc(T(o.selectable?"Lock":"Unlock"))}">${ico(o.selectable?"unlock":"lock")}</button>
     <button type="button" data-la="del" aria-label="${esc(T("Delete"))}" title="${esc(T("Delete"))}">${ico("trash")}</button></span></div>`}).join("")||`<p class="ds-empty">${esc(T("Nothing on this side yet. Add text, a graphic or your own image."))}</p>`}</div>`;
}
function renderPanel(){
  const P=$("#ds-panel");if(!P)return;
  P.innerHTML=({text:panelText,gfx:panelGfx,upload:panelUpload,shirt:panelShirt,layers:panelLayers})[tab]();
  $$("[data-tab]",root()).forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===tab));
  bindPanel();refreshWarn();
}
function bindPanel(){
  const P=$("#ds-panel"),o=sel();
  /* text */
  const ta=$("#ds-t",P);if(ta){if(isText(o))ta.oninput=()=>updText(o,{t:ta.value||" "});}
  const at=$("#ds-addt",P);if(at)at.onclick=()=>{const v=ta.value.trim();if(!v){ta.focus();toast(T("Type your words first."));return}addText({t:ta.value,f:/[\u0600-\u06FF]/.test(v)?"Lalezar":"Anton",c:darkShirt()?"#FFFFFF":"#141238"}).then(renderPanel)};
  $$("[data-pre]",P).forEach(b=>b.onclick=()=>{const s=PRESETS[+b.dataset.pre];const cur=isText(o)?o:null;if(cur){updText(cur,{...s,t:cur.ptText.t,dark:undefined}).then(renderPanel)}else addText({...DEF,...s}).then(renderPanel)});
  $$("[data-f]",P).forEach(b=>b.onclick=()=>{if(!isText(o))return;$$("[data-f]",P).forEach(x=>x.setAttribute("aria-pressed",x===b));updText(o,{f:b.dataset.f})});
  const sw=(id,key)=>{const w=$("#"+id,P);if(!w||!isText(o))return;$$("button",w).forEach(b=>b.onclick=()=>{$$("button",w).forEach(x=>x.setAttribute("aria-pressed",x===b));const ch={[key]:b.dataset.c};if(key==="o"&&!+o.ptText.ow)ch.ow=8;updText(o,ch).then(()=>{if(ch.ow){const r=$("#ds-ow",P);if(r){r.value=8;r.nextElementSibling.value=8}}})});const pk=$("input[type=color]",w);if(pk)pk.oninput=()=>updText(o,{[key]:pk.value})};
  sw("ds-tc","c");sw("ds-oc","o");
  const rg=(id,key)=>{const r=$("#"+id,P);if(!r||!isText(o))return;r.oninput=()=>{r.nextElementSibling.value=r.value;updText(o,{[key]:+r.value})}};
  rg("ds-ow","ow");rg("ds-cv","cv");
  const sh=$("#ds-sh",P);if(sh&&isText(o))sh.onchange=()=>updText(o,{sh:sh.checked?1:0});
  $$("[data-al]",P).forEach(b=>b.onclick=()=>{$$("[data-al]",P).forEach(x=>x.setAttribute("aria-pressed",x===b));updText(o,{al:b.dataset.al})});
  /* graphics */
  $$("[data-gc]",P).forEach(b=>b.onclick=()=>{gcat=b.dataset.gc;renderPanel()});
  $$("[data-g]",P).forEach(b=>b.onclick=()=>gsrc(b.dataset.g).then(u=>addImage(u,"gfx",b.dataset.g)));
  const ic=$("#ds-ic",P);if(ic&&o&&!isText(o)){const tint=c=>{o.ptTint=c;o.filters=[new fabric.Image.filters.BlendColor({color:c,mode:"tint",alpha:1})];o.applyFilters();cv.requestRenderAll();pushHist()};
    $$("button",ic).forEach(b=>b.onclick=()=>{$$("button",ic).forEach(x=>x.setAttribute("aria-pressed",x===b));tint(b.dataset.c)});const pk=$("input[type=color]",ic);if(pk)pk.onchange=()=>tint(pk.value);
    const rs=$("#ds-icr",P);if(rs)rs.onclick=()=>{o.ptTint="";o.filters=[];o.applyFilters();cv.requestRenderAll();pushHist();renderPanel()}}
  /* upload */
  const f=$("#ds-file",P);if(f)f.onchange=e=>{const fl=e.target.files[0];if(!fl)return;if(fl.size>15e6){toast(T("This file is too big. Please use a file under 15 MB."));return}const rd=new FileReader();rd.onload=()=>addImage(rd.result,"upload",fl.name);rd.readAsDataURL(fl);f.value=""};
  /* shirt */
  $$("[data-col]",P).forEach(b=>b.onclick=()=>{col=+b.dataset.col;paintStage();renderPanel();dirty=true});
  const aon=$("#ds-aon",P);if(aon)aon.onchange=()=>{aop.on=aon.checked;if(aop.on&&!aop.src){const g=(window.PT_GFX||[]).find(x=>x[1]==="Patterns");if(g){aop.name=g[0];gsrc(g[0]).then(u=>{if(aop.name===g[0]){aop.src=u;paintStage()}})}}paintStage();renderPanel();dirty=true;if(aop.on)toast(T("All-over print is printed on polyester fabric. We will switch the fabric for you."))};
  const asc=$("#ds-asc",P);if(asc)asc.oninput=()=>{asc.nextElementSibling.value=asc.value;aop.scale=+asc.value;paintStage();dirty=true};
  $$("[data-ap]",P).forEach(b=>b.onclick=()=>{const n=b.dataset.ap;aop.name=n;dirty=true;gsrc(n).then(u=>{if(aop.name===n){aop.src=u;paintStage()}})});
  const af=$("#ds-afile",P);if(af)af.onchange=e=>{const fl=e.target.files[0];if(!fl)return;const rd=new FileReader();rd.onload=()=>{aop.name="";aop.src=rd.result;paintStage();dirty=true};rd.readAsDataURL(fl)};
  /* layers */
  $$("[data-li]",P).forEach(row=>{const ob=cv.getObjects()[+row.dataset.li];row.onclick=e=>{if(e.target.closest("[data-la]"))return;if(!ob.selectable){toast(T("This layer is locked. Unlock it to edit."));return}cv.setActiveObject(ob);cv.requestRenderAll();renderPanel()};
    $$("[data-la]",row).forEach(b=>b.onclick=()=>{const a=b.dataset.la;
      if(a==="up")cv.bringForward(ob);else if(a==="down")cv.sendBackwards(ob);else if(a==="del"){cv.remove(ob);cv.discardActiveObject()}
      else if(a==="vis")ob.set("visible",!ob.visible);else if(a==="lock"){const l=ob.selectable;ob.set({selectable:!l,evented:!l});if(l)cv.discardActiveObject()}
      cv.requestRenderAll();pushHist();renderPanel()})});
}
function gname(n){const G=window.PT_GFX||[],g=G.find(x=>x[0]===n);if(!g)return T("Graphic");const i=G.filter(x=>x[1]===g[1]).findIndex(x=>x[0]===n)+1;return T(g[1])+" "+i}
const darkShirt=()=>["Black","Navy","Burgundy","Olive","Royal blue"].includes(C.COL[col][0]);

/* ---------- export ---------- */
function exportView(j,v){return new Promise(ok=>{if(!j||!j.objects||!j.objects.length){ok(null);return}
  const el=document.createElement("canvas"),sc=new fabric.StaticCanvas(el,{width:L,height:L,enableRetinaScaling:false});
  sc.loadFromJSON(j,()=>{const p=pa(C.r,v);sc.getObjects().forEach(o=>{o.clipPath=new fabric.Rect({left:p.x,top:p.y,width:p.w,height:p.h,absolutePositioned:true})});sc.renderAll();
    const url=sc.toDataURL({format:"png",left:p.x,top:p.y,width:p.w,height:p.h,multiplier:2.5});sc.dispose();ok(url)})})}
function loadImg(src){return new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src})}
async function mockup(design){
  const r=C.r,im=`img/ts/${r.c}`,N=1000,[photo,mask,shade]=await Promise.all([loadImg(im+".webp"),loadImg(im+"-m.webp"),loadImg(im+"-sh.webp")]);
  const colr=C.COL[col][1],white=colr.toUpperCase()==="#FFFFFF"&&!aop.on;const aimg=aop.on&&aop.src?await loadImg(aop.src):null;
  const one=async v=>{const c=document.createElement("canvas");c.width=c.height=N;const x=c.getContext("2d");x.drawImage(photo,0,0,N,N);
    if(!white){const t=document.createElement("canvas");t.width=t.height=N;const tx=t.getContext("2d");tx.fillStyle=colr;tx.fillRect(0,0,N,N);
      if(aimg){const tw=N*aop.scale/100,th=tw*aimg.height/aimg.width;for(let yy=0;yy<N;yy+=th)for(let xx=0;xx<N;xx+=tw)tx.drawImage(aimg,xx,yy,tw,th)}
      tx.globalCompositeOperation="destination-in";tx.drawImage(mask,0,0,N,N);x.drawImage(t,0,0);
      x.globalCompositeOperation="multiply";x.drawImage(shade,0,0,N,N);x.globalCompositeOperation="source-over"}
    if(design[v]){const d=await loadImg(design[v]),p=pa(r,v),k=N/L;x.drawImage(d,p.x*k,p.y*k,p.w*k,p.h*k)}
    return c};
  const out=document.createElement("canvas"),sides=["front","back"].filter(v=>v==="front"||design[v]);out.width=N*sides.length;out.height=N+90;const ox=out.getContext("2d");
  ox.fillStyle="#fff";ox.fillRect(0,0,out.width,out.height);
  for(let i=0;i<sides.length;i++){ox.drawImage(await one(sides[i]),i*N,0)}
  ox.fillStyle="#141238";ox.font="600 30px 'Plus Jakarta Sans', 'Cairo', sans-serif";ox.textBaseline="middle";
  sides.forEach((v,i)=>{ox.textAlign="center";ox.fillText(v==="front"?T("Front"):TV("Back"),i*N+N/2,N+45)});
  return out.toDataURL("image/png");
}
async function collect(){views[view]=cv.toJSON(PROPS);const design={front:await exportView(views.front,"front"),back:await exportView(views.back,"back")};return design}
function showMock(url){
  let m=$("#ds-mm");if(!m){m=document.createElement("div");m.id="ds-mm";m.className="ds-mm";document.body.appendChild(m)}
  m.innerHTML=`<div style="background:#fff;border-radius:20px;max-width:min(900px,100%);max-height:100%;overflow:auto;padding:16px;display:grid;gap:12px" role="dialog" aria-modal="true" aria-label="${esc(T("Your mockup"))}"><img src="${url}" alt="${esc(T("Your mockup"))}" style="width:100%;border-radius:12px;background:#F4F4F7"><p style="font-size:13px;color:var(--muted)">${esc(T("If the download does not start, press and hold the image (or right-click it) to save it."))}</p><div class="ds-row" style="justify-content:flex-end"><button type="button" class="ds-btn ghost" id="ds-mmx">${esc(T("Close"))}</button><a class="ds-btn" id="ds-mmd" href="${url}" download="productory-design.png">${esc(T("Download image"))}</a></div></div>`;
  m.hidden=false;$("#ds-mmx").onclick=()=>{m.hidden=true};m.onclick=e=>{if(e.target===m)m.hidden=true};$("#ds-mmd").focus();
}
function toast(t){if(window.PT_toast)window.PT_toast(t)}

/* ---------- open / close ---------- */
function bindShell(){
  const d=root();
  $("#ds-x").onclick=()=>finish(false);
  $("#ds-done").onclick=()=>finish(true);
  $("#ds-undo").onclick=undo;$("#ds-redo").onclick=redo;
  $$("[data-view]",d).forEach(b=>b.onclick=()=>setView(b.dataset.view));
  $$("[data-tab]",d).forEach(b=>b.onclick=()=>{tab=b.dataset.tab;renderPanel()});
  $$("[data-z]",d).forEach(b=>b.onclick=()=>{zoom=+b.dataset.z;$$("[data-z]",d).forEach(x=>x.setAttribute("aria-pressed",x===b));sizeStage()});
  $$("[data-act]",d).forEach(b=>b.onclick=()=>{act(b.dataset.act);renderPanel()});
  $("#ds-save").onclick=()=>{views[view]=cv.toJSON(PROPS);try{localStorage.setItem("pt_design_"+C.r.c,JSON.stringify({views,aop,col}));toast(T("Design saved on this device."))}catch(e){toast(T("Could not save on this device. Press Done to keep it in your request."))}};
  $("#ds-mock").onclick=async()=>{cv.discardActiveObject();cv.requestRenderAll();const b=$("#ds-mock");b.disabled=true;try{showMock(await mockup(await collect()))}finally{b.disabled=false}};
}
function onKey(e){if(!root()||root().hidden)return;const tag=(e.target.tagName||"").toLowerCase();const typing=tag==="textarea"||tag==="input";
  if(e.key==="Escape"){const m=$("#ds-mm");if(m&&!m.hidden){m.hidden=true;return}if(sel()){cv.discardActiveObject();cv.requestRenderAll();return}}
  if(typing)return;
  if((e.key==="Delete"||e.key==="Backspace")&&sel()){e.preventDefault();act("del");renderPanel()}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();e.shiftKey?redo():undo()}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="y"){e.preventDefault();redo()}
}
let opener=null;
async function open(o){
  C=o;opener=document.activeElement;loadFonts();
  view="front";tab="text";zoom=1;gcat="All";dirty=false;
  const saved=(()=>{try{return JSON.parse(localStorage.getItem("pt_design_"+o.r.c)||"null")}catch(e){return null}})();
  const src=o.st.dz||null;views={front:null,back:null,...(src||{})};
  aop={on:o.st.meth==="all-over",src:o.st.aopSrc||"",name:o.st.aopName||"",scale:o.st.aopScale||14};col=o.st.col||0;
  ensureDom();const d=root();d.hidden=false;document.documentElement.style.overflow="hidden";
  $("#ds-panel").innerHTML=`<p class="hint">${esc(T("Opening the design studio..."))}</p>`;
  try{await needFabric()}catch(e){$("#ds-panel").innerHTML=`<p class="ds-warn">${esc(T("The design studio could not load. Please check your connection and try again."))}</p>`;return}
  if(cv){try{cv.dispose()}catch(e){}cv=null}
  initCanvas();bindShell();paintStage();sizeStage();
  if(!src&&saved&&saved.views&&(saved.views.front||saved.views.back)){views={front:null,back:null,...saved.views};if(saved.aop)aop=saved.aop;if(saved.col!=null)col=saved.col;await fixViews(views);if(aop.name)aop.src=await gsrc(aop.name);paintStage();setTimeout(()=>toast(T("We opened the design you saved on this device.")),300)}
  hist=[];fut=[];const j=views.front;
  if(j&&j.objects&&j.objects.length)loadJSON(j,()=>{hist=[snap()];updUndo()});else{hist=[snap()];updUndo()}
  renderPanel();setTimeout(()=>{const t=$("#ds-t");if(t&&window.innerWidth>980)t.focus()},60);
}
async function finish(keep){
  if(!keep&&dirty&&!confirmLeave())return;
  let res=null;
  if(keep){cv.discardActiveObject();cv.requestRenderAll();const b=$("#ds-done");b.disabled=true;b.textContent=T("Saving...");
    const design=await collect();res={dz:{front:views.front,back:views.back},design,aop:{...aop},col}}
  root().hidden=true;document.documentElement.style.overflow="";
  if(res&&C.onDone)C.onDone(res);
  if(opener&&opener.focus)setTimeout(()=>opener.focus({preventScroll:true}),30);
}
function confirmLeave(){/* inline confirm to avoid browser dialogs */
  const b=$("#ds-x");if(b.dataset.sure){return true}
  b.dataset.sure="1";toast(T("Press back again to leave without keeping your changes. Press Done to keep them."));setTimeout(()=>{delete b.dataset.sure},4000);return false}
addEventListener("keydown",onKey);
addEventListener("resize",()=>{if(root()&&!root().hidden)sizeStage()});
addEventListener("pt:lang",()=>{if(!root()||root().hidden||!cv)return;views[view]=cv.toJSON(PROPS);const keepV=view,keepH=hist,keepF=fut;const d=root();d.innerHTML=shell();cv.dispose();cv=null;initCanvas();bindShell();view=keepV;paintStage();sizeStage();loadJSON(views[view]||{objects:[]},()=>{hist=keepH;fut=keepF;updUndo()});renderPanel()});
window.PT_designer={open,pa:(r,v)=>pa(r,v||"front"),L};
})();
