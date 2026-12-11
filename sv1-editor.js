/* Productory Design Studio v1: inline editor (forked from designer.js) built on Fabric.js (lib/fabric.min.js, loaded on first open) */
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
const INK=["#141238","#FFFFFF","#000000","#E8432A","#2F7BFF","#00B3A4","#16C784","#FFD23F","#FF8A00","#FF4D8D","#E63946","#C9A227","#8E8E93","#F5E6C8"];
const PRESETS=[
 {t:"GOOD VIBES",f:"Bungee",c:"#FFD23F",o:"#141238",ow:10,sh:1,cv:0},
 {t:"DREAM BIG",f:"Anton",c:"#FFFFFF",o:"#E8432A",ow:12,sh:0,cv:40,dark:1},
 {t:"Stay Wild",f:"Pacifico",c:"#FF4D8D",o:"#FFFFFF",ow:8,sh:1,cv:0},
 {t:"CAIRO 2026",f:"Bowlby One SC",c:"#141238",o:"#FFD23F",ow:8,sh:0,cv:55},
 {t:"NO LIMITS",f:"Sedgwick Ave Display",c:"#16C784",o:"#141238",ow:8,sh:1,cv:0},
 {t:"GAME OVER",f:"Press Start 2P",c:"#FF4D8D",o:"#141238",ow:6,sh:0,cv:0},
 {t:"ELECTRIC",f:"Monoton",c:"#2F7BFF",o:"",ow:0,sh:1,shc:"#00E5FF",cv:0,dark:1},
 {t:"Keep Going",f:"Permanent Marker",c:"#141238",o:"",ow:0,sh:0,cv:-30},
 {t:"يلا بينا",f:"Lalezar",c:"#FFD23F",o:"#141238",ow:10,sh:1,cv:0},
 {t:"أم الدنيا",f:"Aref Ruqaa",c:"#C9A227",o:"#141238",ow:6,sh:0,cv:35,dark:1},
 {t:"ولا يهمك",f:"Rakkas",c:"#E63946",o:"#FFFFFF",ow:10,sh:1,cv:0},
 {t:"حلمي كبير",f:"Marhey",c:"#E8432A",o:"#FFFFFF",ow:8,sh:0,cv:-35}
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
Object.assign(IC,{tpl:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
 names:'<path d="M4 7h10M9 7v12M14 13h6M17 13v6"/>',pat:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1.5"/><circle cx="16" cy="8" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="8" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/>',
 areas:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><rect x="8" y="8" width="8" height="8" rx="1"/>',wand:'<path d="M4 20L16 8M14 6l4 4M18 3v3M21 6h-3M6 3v2M7 4H5"/>',shuffle:'<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>'});
const ico=(k,cls="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${IC[k]}</svg>`;
const PROPS=["ptKind","ptText","ptName","ptW","selectable","evented","visible","lockMovementX","lockMovementY","lockScalingX","lockScalingY","lockRotation","hasControls"];
const DEF={t:"",f:"Anton",c:"#141238",o:"#FFFFFF",ow:0,sh:0,shc:"rgba(0,0,0,.45)",cv:0,al:"center"};

let pview="",area={front:"full",back:"full"},C=null,cv=null,view="front",views={front:null,back:null},hist=[],fut=[],lock=false,zoom=1,tab="text",gcat="All",aop={on:false,src:"",scale:14},col=0,dirty=false,histT=0;
const root=()=>$("#ds");

/* ---------- geometry ---------- */
function pa(r,v){const[x0,y0,x1,y1]=r.bb,w=x1-x0,h=y1-y0,cx=(x0+x1)/2,tank=r.sl==="Sleeveless";const pw=(tank?.44:.46)*w,ph=(v==="back"?.62:.58)*h,top=y0+(v==="back"?.16:(tank?.26:.22))*h;return{x:(cx-pw/2)*L,y:top*L,w:pw*L,h:ph*L}}
const AREAS={front:[["full","Full front"],["centre","Centre chest"],["chest","Left chest"]],back:[["full","Full back"],["upper","Upper back"],["neck","Back neck"]]};
const fullCm=()=>C.r.c==="k4"?[16,20]:C.r.g==="Kids"?[22,28]:[30,40];
function areaCm(v,a){const f=fullCm();return a==="full"?f:a==="centre"?[Math.round(f[0]*.83),Math.round(f[0]*.33)]:a==="chest"?[10,10]:a==="upper"?[f[0],Math.round(f[0]/3)]:[8,4]}
function paA(r,v,a){const b=pa(r,v);if(!a||a==="full")return b;const cm=areaCm(v,a),ff=fullCm(),k=b.w/ff[0];let w=cm[0]*k,h=cm[1]*k;
  if(a==="chest")return{x:b.x+b.w*.6-w/2,y:b.y+b.h*.05,w,h};if(a==="centre")return{x:b.x+(b.w-w)/2,y:b.y+b.h*.04,w,h};if(a==="upper")return{x:b.x,y:b.y+b.h*.02,w,h};return{x:b.x+(b.w-w)/2,y:b.y-b.h*.1,w,h}}
const PA=()=>paA(C.r,view,area[view]);
const physIn=()=>areaCm(view,area[view])[0]/2.54;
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
  const out=+p.cv?arc(c,+p.cv):c;return p.fr==="cart"?cartouche(out,p):out;
}
function cartouche(src,p){const pad=Math.round(src.height*.32),W=src.width+pad*2+Math.round(src.height*.35),H=src.height+pad*2,o=document.createElement("canvas");o.width=W;o.height=H;const x=o.getContext("2d");
  const lw=Math.max(6,H*.05),r=(H-lw*2)/2,col=p.o||p.c;x.strokeStyle=col;x.lineWidth=lw;
  const rr=(i)=>{const m=lw+i;x.beginPath();x.moveTo(m+r,m);x.lineTo(W-m-r-H*.18,m);x.arc(W-m-r-H*.18,H/2,r-i,-Math.PI/2,Math.PI/2);x.lineTo(m+r,H-m);x.arc(m+r,H/2,r-i,Math.PI/2,Math.PI*1.5);x.stroke()};
  rr(0);x.lineWidth=lw*.45;rr(lw*1.6);x.lineWidth=lw;x.beginPath();x.moveTo(W-lw*1.2,lw*2);x.lineTo(W-lw*1.2,H-lw*2);x.stroke();
  x.drawImage(src,pad,pad);return o}
function arc(src,k){const W=src.width,H=src.height,b=Math.abs(k)/100*Math.min(W*.32,H*2.2),o=document.createElement("canvas");o.width=W;o.height=Math.ceil(H+b);const x=o.getContext("2d");
  for(let i=0;i<W;i+=1){const t=(i-W/2)/(W/2),d=k>0?b*t*t:b*(1-t*t);x.drawImage(src,i,0,1,H,i,d,1,H)}return o}

/* ---------- DOM ---------- */
function shell(){
  const tabs=[["tpl","Templates"],["text","Text"],["names","Names"],["gfx","Graphics"],["pat","Patterns"],["upload","Upload"],["areas","Print areas"],["layers","Layers"]];
  return `<div class="ds-body">
    <nav class="ds-rail" role="tablist" aria-label="${esc(T("Tools"))}">
      ${tabs.map(([k,n])=>`<button type="button" class="ds-tb" role="tab" data-tab="${k}" aria-selected="${k===tab}">${ico(k==="tpl"?"tpl":k==="pat"?"pat":k)}<span>${esc(T(n))}</span></button>`).join("")}
    </nav>
    <aside class="ds-panel" id="ds-panel" role="tabpanel"></aside>
    <div class="ds-main">
      <div class="sv-bar">
        <div class="ds-views" role="group" aria-label="${esc(T("View"))}">${[["front","Front"],["back","Back"],["side","Side"],["model","On model"]].map(([k,n])=>`<button type="button" data-view="${k}" aria-pressed="${k==="front"}">${esc(TV(n))}</button>`).join("")}</div>
        <span class="grow"></span>
        <span class="sv-q" id="ds-q" data-noi18n></span>
        <button type="button" class="ds-ib flip" id="ds-undo" aria-label="${esc(T("Undo"))}" title="${esc(T("Undo"))}">${ico("undo")}</button>
        <button type="button" class="ds-ib flip" id="ds-redo" aria-label="${esc(T("Redo"))}" title="${esc(T("Redo"))}">${ico("redo")}</button>
        <button type="button" class="ds-ib" id="ds-mock" aria-label="${esc(T("Download mockup"))}" title="${esc(T("Download mockup"))}">${ico("dl")}</button>
      </div>
      <div class="ds-vp" id="ds-vp"><div class="ds-zoomwrap" id="ds-zw"><div class="ds-stage" id="ds-stage">
        <img class="ds-photo" id="ds-photo" alt="">
        <div class="ds-l ds-tint" id="ds-tint"></div>
        <div class="ds-l ds-aop" id="ds-aop"></div>
        <canvas id="ds-cv" width="${L}" height="${L}"></canvas>
        <div class="ds-guide" id="ds-guide"><span id="ds-gl"></span></div>
      </div></div>
      <div class="sv-pv" id="ds-pv" hidden><img id="ds-pvi" alt=""><p id="ds-pvt"></p></div></div>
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
  let d=root();if(!d){d=document.createElement("div");d.id="ds";d.className="ds";document.body.appendChild(d)}
  d.setAttribute("aria-label",T("Design studio"));d.innerHTML=shell();
}

/* ---------- stage ---------- */
function paintStage(){
  const r=C.r,im=`img/ts/${r.c}`,colr=C.COL[col][1],white=colr.toUpperCase()==="#FFFFFF"&&!aop.on;
  const bk=view==="back"&&window.PT_BK&&window.PT_BK[r.c];
  const ph=bk?bk.p:im+".webp",mk=bk?bk.m:im+"-m.webp";
  $("#ds-photo").src=ph;
  [$("#ds-tint"),$("#ds-aop")].forEach(e=>{e.style.webkitMaskImage=e.style.maskImage=`url(${mk})`});
  $("#ds-tint").style.backgroundColor=colr;$("#ds-stage").classList.toggle("is-white",white);
  const a=$("#ds-aop");a.classList.toggle("on",aop.on&&!!aop.src);a.style.backgroundImage=aop.on&&aop.src?`url("${aop.src}")`:"none";a.style.backgroundSize=aop.scale+"% auto";
  const p=PA(),g=$("#ds-guide");g.style.left=p.x/L*100+"%";g.style.top=p.y/L*100+"%";g.style.width=p.w/L*100+"%";g.style.height=p.h/L*100+"%";
  const cm=areaCm(view,area[view]),an=(AREAS[view].find(x=>x[0]===area[view])||AREAS[view][0])[1];$("#ds-gl").textContent=`${T(an)} · ${cm[0]} × ${cm[1]} cm`;
  $$("[data-view]",root()).forEach(b=>b.setAttribute("aria-pressed",pview?b.dataset.view===pview:b.dataset.view===view));
  const pv=$("#ds-pv");if(pv){pv.hidden=!pview;$("#ds-zw").style.visibility=pview?"hidden":"";
    if(pview){const v=window.PT_VW&&window.PT_VW[r.c];const src=v&&v[pview==="side"?"s":"m"];$("#ds-pvi").src=src||"";$("#ds-pvi").hidden=!src;
      $("#ds-pvt").textContent=T(src?"Preview of the product shape. Your design is placed on the Front and Back views.":"This view is coming soon for this product.")}}
  quality();
}
function quality(){const q=$("#ds-q");if(!q||!cv)return;let worst=999;cv.getObjects().forEach(o=>{if(o.ptKind==="upload"&&o.ptW){const inches=o.getScaledWidth()/PA().w*physIn();worst=Math.min(worst,o.ptW/inches)}});
  const cm=areaCm(view,area[view]);const st=worst>=250?["ok","Print-ready"]:worst>=150?["mid","Check quality"]:["low","Low quality"];
  q.className="sv-q "+st[0];q.innerHTML=`<b>${esc(T(st[1]))}</b><span>${cm[0]} × ${cm[1]} cm · 300 dpi</span>`}
function sizeStage(){
  const vp=$("#ds-vp");if(!vp)return;const pad=window.innerWidth<=980?16:36;
  const S=Math.max(240,Math.min(vp.clientWidth-pad,(window.innerWidth<=980?window.innerWidth-24:vp.clientHeight-pad),820));
  $("#ds-stage").style.setProperty("--S",S+"px");$("#ds-zw").style.width=S*zoom+"px";$("#ds-zw").style.height=S*zoom+"px";
  $("#ds-stage").style.transform=`scale(${zoom})`;$("#ds-stage").style.transformOrigin="0 0";
  if(cv)cv.calcOffset();
}

/* ---------- canvas ---------- */
function initCanvas(){
  fabric.Object.prototype.set({transparentCorners:false,cornerColor:"#fff",cornerStrokeColor:"#E8432A",borderColor:"#E8432A",cornerSize:14,touchCornerSize:28,cornerStyle:"circle",padding:6,borderScaleFactor:1.5});
  cv=new fabric.Canvas("ds-cv",{width:L,height:L,preserveObjectStacking:true,selection:false,enableRetinaScaling:true,allowTouchScrolling:true});
  cv.setDimensions({width:"100%",height:"100%"},{cssOnly:true});
  cv.on("object:modified",()=>{pushHist();refreshSel()});
  cv.on("object:scaling",()=>{refreshWarn();quality()});cv.on("object:added",quality);cv.on("object:removed",quality);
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
function setView(v){if(v==="side"||v==="model"){pview=v;cv.discardActiveObject();cv.requestRenderAll();paintStage();return}const wasPv=pview;pview="";if(v===view){paintStage();return}views[view]=cv.toJSON(PROPS);view=v;cv.discardActiveObject();cv.clear();paintStage();const j=views[v];hist=[];fut=[];if(j&&j.objects&&j.objects.length)loadJSON(j,()=>{hist=[snap()];updUndo()});else{hist=[snap()];updUndo()}renderPanel()}

/* ---------- objects ---------- */
async function addText(p){
  p={...DEF,...p};if(!String(p.t).trim())return;await fontReady(p.f,p.t);
  const el=textCanvas(p),pp=PA(),img=new fabric.Image(el,{ptKind:"text",ptText:p,originX:"center",originY:"center",left:pp.x+pp.w*(p.x!=null?p.x:.5),top:pp.y+pp.h*(p.y!=null?p.y:(area[view]==='full'?.32:.5))});
  img.scale(Math.min(pp.w*(p.s||.82)/el.width,pp.h*(p.s?Math.max(.3,p.s*.6):.3)/el.height,area[view]==='full'?9:pp.h*.9/el.height));add(img);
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
   <p class="hint" style="margin-top:14px">${esc(T("For a sharp print, use a file at least 2000 pixels wide."))}</p>${sel()&&sel().ptKind==="upload"?`<button type="button" class="ds-btn ghost wide" id="sv-rbg" style="margin-top:10px">${ico("wand")}${esc(T("Remove plain background"))}</button>`:""}
   <label class="ds-tog" style="margin-top:14px"><input type="checkbox" id="sv-rights">${esc(T("I own this file or have the right to print it."))}</label>${imgProps()}`;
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
const TPL=[
 {n:"Varsity",o:[{t:"CAIRO",f:"Bowlby One SC",c:"#1C1B1A",o:"#FFD23F",ow:8,cv:45,y:.2},{t:"26",f:"Anton",c:"#FF4D2E",o:"#1C1B1A",ow:8,y:.55,s:.55}]},
 {n:"Street",o:[{t:"NO LIMITS",f:"Sedgwick Ave Display",c:"#16C784",o:"#1C1B1A",ow:8,sh:1,y:.25},{t:"EST. 2026",f:"Bebas Neue",c:"#1C1B1A",y:.5,s:.4}]},
 {n:"Retro sun",o:[{t:"Good Vibes",f:"Shrikhand",c:"#FF8A00",o:"#1C1B1A",ow:6,cv:40,y:.25},{t:"ONLY",f:"Righteous",c:"#1C1B1A",y:.5,s:.35}]},
 {n:"Minimal",o:[{t:"studio",f:"Fredoka",c:"#1C1B1A",y:.2,s:.35}]},
 {n:"Arabic pop",o:[{t:"يلا بينا",f:"Lalezar",c:"#FFD23F",o:"#1C1B1A",ow:10,sh:1,y:.25},{t:"صُنع في مصر",f:"Changa",c:"#1C1B1A",y:.5,s:.45}]},
 {n:"Team",o:[{t:"TEAM NAME",f:"Anton",c:"#2F7BFF",o:"#FFFFFF",ow:6,cv:30,y:.2},{t:"10",f:"Bowlby One SC",c:"#2F7BFF",o:"#1C1B1A",ow:8,y:.55,s:.5}]},
 {n:"Neon",o:[{t:"ELECTRIC",f:"Monoton",c:"#2F7BFF",sh:1,shc:"#00E5FF",y:.3}]},
 {n:"Bilingual",o:[{t:"HELLO",f:"Anton",c:"#1C1B1A",y:.22,s:.6},{t:"أهلاً",f:"Aref Ruqaa",c:"#FF4D2E",y:.52,s:.5}]}
];
function panelTpl(){return `<h3>${esc(T("Ready templates"))}</h3><p class="hint">${esc(T("Start from a template, then change the words, colours and fonts."))}</p>
  <div class="sv-tpl">${TPL.map((t,i)=>`<button type="button" data-tpl="${i}"><span>${t.o.map(o=>`<i style="font-family:'${o.f}',sans-serif;color:${o.c};${o.ow?`-webkit-text-stroke:1px ${o.o};`:""}font-size:${o.s?Math.round(12+o.s*10):19}px" dir="auto">${esc(o.t)}</i>`).join("")}</span><b>${esc(T(t.n))}</b></button>`).join("")}</div>
  <div style="border-top:1px solid var(--line);margin-top:16px;padding-top:12px"><h3>${esc(T("Remix"))}</h3><p class="hint">${esc(T("Try new fonts and colours on your words with one tap."))}</p><button type="button" class="ds-btn wide" id="sv-remix">${ico("shuffle")}${esc(T("Remix my design"))}</button></div>`}
const NSTY=[["varsity","Varsity arc",{f:"Bowlby One SC",c:"#1C1B1A",o:"#FFD23F",ow:8,cv:45}],["script","Signature script",{f:"Pacifico",c:"#FF4D2E"}],["block","Bold block",{f:"Anton",c:"#1C1B1A"}],["graffiti","Graffiti",{f:"Sedgwick Ave Display",c:"#16C784",o:"#1C1B1A",ow:8,sh:1}],["ruqaa","Arabic calligraphy",{f:"Aref Ruqaa",c:"#C9A227",o:"#1C1B1A",ow:4}],["lalezar","Arabic bold",{f:"Lalezar",c:"#FF4D2E",o:"#FFFFFF",ow:8}],["cart","Cartouche",{f:"Righteous",c:"#1C1B1A",o:"#C9A227",fr:"cart"}],["number","Name and number",{f:"Anton",c:"#2F57B8",o:"#FFFFFF",ow:6}]];
let nsty="varsity";
function panelNames(){return `<h3>${esc(T("Name designer"))}</h3><p class="hint">${esc(T("Type a name in any language and pick a style. Great for gifts and teams."))}</p>
  <label class="lbl" for="sv-nm">${esc(T("Name"))}</label><input class="ds-in" id="sv-nm" dir="auto" maxlength="24" placeholder="${esc(T("For example: Omar or نور"))}">
  <div id="sv-nnw"${nsty==="number"?"":" hidden"}><label class="lbl" for="sv-nn">${esc(T("Number"))}</label><input class="ds-in" id="sv-nn" inputmode="numeric" maxlength="3" placeholder="10"></div>
  <span class="lbl">${esc(T("Style"))}</span><div class="sv-nst">${NSTY.map(([k,n,p])=>`<button type="button" data-ns="${k}" aria-pressed="${k===nsty}" style="font-family:'${p.f}',sans-serif;color:${p.c}">${esc(T(n))}</button>`).join("")}</div>
  <button type="button" class="ds-btn wide" id="sv-nadd" style="margin-top:14px">${esc(T("Add name"))}</button>
  <p class="hint" style="margin-top:10px">${esc(T("Ordering for a team? Add everyone's name and size in step 4."))}</p>`}
function panelPattern(){return panelShirt().replace(/^[\s\S]*?<div style="border-top:1px solid var\(--line\);margin-top:16px;padding-top:6px">/,"<div>")}
function panelAreas(){return `<h3>${esc(T("Print areas"))}</h3><p class="hint">${esc(T("Choose where your design goes on this side. Each area has its own design."))}</p>
  <div class="sv-areas">${AREAS[view].map(([k,n])=>{const cm=areaCm(view,k);return `<button type="button" data-area="${k}" aria-pressed="${area[view]===k}"><b>${esc(T(n))}</b><span>${cm[0]} × ${cm[1]} cm</span></button>`}).join("")}</div>
  <p class="hint" style="margin-top:12px">${esc(T("Switch to the Back view to choose the back areas. Files are prepared at 300 dpi at the real print size."))}</p>`}
function removeBg(o){const el=o.getElement(),c=document.createElement("canvas");c.width=el.naturalWidth||el.width;c.height=el.naturalHeight||el.height;const x=c.getContext("2d");x.drawImage(el,0,0);
  const W=c.width,H=c.height,d=x.getImageData(0,0,W,H),a=d.data,seen=new Uint8Array(W*H),st=[];const at=i=>[a[i*4],a[i*4+1],a[i*4+2]];const bg=at(0),tol=38;
  const near=i=>{const p=at(i);return Math.abs(p[0]-bg[0])+Math.abs(p[1]-bg[1])+Math.abs(p[2]-bg[2])<tol*3&&a[i*4+3]>0};
  for(let i=0;i<W;i++){st.push(i,(H-1)*W+i)}for(let j=0;j<H;j++){st.push(j*W,j*W+W-1)}
  while(st.length){const i=st.pop();if(seen[i])continue;seen[i]=1;if(!near(i))continue;a[i*4+3]=0;const xx=i%W,yy=(i/W)|0;if(xx>0)st.push(i-1);if(xx<W-1)st.push(i+1);if(yy>0)st.push(i-W);if(yy<H-1)st.push(i+W)}
  x.putImageData(d,0,0);const url=c.toDataURL("image/png");o.setSrc(url,()=>{cv.requestRenderAll();pushHist()})}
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
  P.innerHTML=({tpl:panelTpl,text:panelText,names:panelNames,gfx:panelGfx,pat:panelPattern,upload:panelUpload,areas:panelAreas,shirt:panelShirt,layers:panelLayers})[tab]();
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
  /* templates, names, areas */
  $$("[data-tpl]",P).forEach(b=>b.onclick=async()=>{const t=TPL[+b.dataset.tpl];lock=true;cv.getObjects().slice().forEach(x=>cv.remove(x));lock=false;for(const o of t.o){await addText({...DEF,...o})}pushHist();toast(T("Template added. Tap the words to change them."))});
  const rx=$("#sv-remix",P);if(rx)rx.onclick=()=>{const ts=cv.getObjects().filter(isText);if(!ts.length){toast(T("Add some text first, then remix it."));return}ts.forEach(o=>{const ar=/[؀-ۿ]/.test(o.ptText.t);const pool=PRESETS.filter(p=>/[؀-ۿ]/.test(p.t)===ar);const p=pool[Math.floor(Math.random()*pool.length)];updText(o,{f:p.f,c:p.c,o:p.o,ow:p.ow,sh:p.sh,shc:p.shc,cv:p.cv})})};
  $$("[data-ns]",P).forEach(b=>b.onclick=()=>{nsty=b.dataset.ns;$$("[data-ns]",P).forEach(x=>x.setAttribute("aria-pressed",x===b));$("#sv-nnw",P).hidden=nsty!=="number"});
  const na=$("#sv-nadd",P);if(na)na.onclick=()=>{const n=$("#sv-nm",P).value.trim();if(!n){$("#sv-nm",P).focus();toast(T("Type a name first."));return}const st=NSTY.find(x=>x[0]===nsty)[2];const num=($("#sv-nn",P)||{}).value||"";
    addText({...DEF,...st,t:nsty==="number"&&num?n.toUpperCase()+"\n"+num:(nsty==="varsity"||nsty==="block"?n.toUpperCase():n)})};
  $$("[data-area]",P).forEach(b=>b.onclick=()=>{area[view]=b.dataset.area;cv.getObjects().forEach(o=>o.clipPath=clipRect());cv.requestRenderAll();paintStage();renderPanel();dirty=true});
  const rb=$("#sv-rbg",P);if(rb&&o&&o.ptKind==="upload")rb.onclick=()=>removeBg(o);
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
  sc.loadFromJSON(j,()=>{const p=paA(C.r,v,area[v]);sc.getObjects().forEach(o=>{o.clipPath=new fabric.Rect({left:p.x,top:p.y,width:p.w,height:p.h,absolutePositioned:true})});sc.renderAll();
    const url=sc.toDataURL({format:"png",left:p.x,top:p.y,width:p.w,height:p.h,multiplier:3});sc.dispose();ok(url)})})}
function loadImg(src){return new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src})}
async function mockup(design){
  const r=C.r,im=`img/ts/${r.c}`,N=1000,bk=window.PT_BK&&window.PT_BK[r.c],[photo,mask,shade,bp,bm]=await Promise.all([loadImg(im+".webp"),loadImg(im+"-m.webp"),Promise.resolve(null),bk?loadImg(bk.p):null,bk?loadImg(bk.m):null]);
  const colr=C.COL[col][1],white=colr.toUpperCase()==="#FFFFFF"&&!aop.on;const aimg=aop.on&&aop.src?await loadImg(aop.src):null;
  const one=async v=>{const PH=v=="back"&&bp?bp:photo,MK=v=="back"&&bm?bm:mask;const c=document.createElement("canvas");c.width=c.height=N;const x=c.getContext("2d");x.drawImage(PH,0,0,N,N);
    if(!white){const t=document.createElement("canvas");t.width=t.height=N;const tx=t.getContext("2d");tx.fillStyle=colr;tx.fillRect(0,0,N,N);
      if(aimg){const tw=N*aop.scale/100,th=tw*aimg.height/aimg.width;for(let yy=0;yy<N;yy+=th)for(let xx=0;xx<N;xx+=tw)tx.drawImage(aimg,xx,yy,tw,th)}
      tx.globalCompositeOperation="destination-in";tx.drawImage(MK,0,0,N,N);x.globalCompositeOperation="multiply";x.drawImage(t,0,0);x.globalCompositeOperation="destination-over";x.drawImage(PH,0,0,N,N);x.globalCompositeOperation="source-over"}
    if(design[v]){const d=await loadImg(design[v]),p=paA(r,v,area[v]),k=N/L;x.drawImage(d,p.x*k,p.y*k,p.w*k,p.h*k)}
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
  $("#ds-undo").onclick=undo;$("#ds-redo").onclick=redo;
  $$("[data-view]",d).forEach(b=>b.onclick=()=>setView(b.dataset.view));
  $$("[data-tab]",d).forEach(b=>b.onclick=()=>{tab=b.dataset.tab;renderPanel()});
  $$("[data-z]",d).forEach(b=>b.onclick=()=>{zoom=+b.dataset.z;$$("[data-z]",d).forEach(x=>x.setAttribute("aria-pressed",x===b));sizeStage()});
  $$("[data-act]",d).forEach(b=>b.onclick=()=>{act(b.dataset.act);renderPanel()});
  $("#ds-mock").onclick=async()=>{cv.discardActiveObject();cv.requestRenderAll();const b=$("#ds-mock");b.disabled=true;try{showMock(await mockup(await collect()))}finally{b.disabled=false}};
}
function onKey(e){if(!root()||root().hidden)return;const tag=(e.target.tagName||"").toLowerCase();const typing=tag==="textarea"||tag==="input";
  if(e.key==="Escape"){const m=$("#ds-mm");if(m&&!m.hidden){m.hidden=true;return}if(sel()){cv.discardActiveObject();cv.requestRenderAll();return}}
  if(typing)return;
  if((e.key==="Delete"||e.key==="Backspace")&&sel()){e.preventDefault();act("del");renderPanel()}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();e.shiftKey?redo():undo()}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="y"){e.preventDefault();redo()}
}
async function open(o){
  C=o;loadFonts();view="front";pview="";tab=o.tab||"tpl";zoom=1;gcat="All";dirty=false;
  const st=o.st||{};views={front:null,back:null,...(st.dz||{})};area={front:"full",back:"full",...(st.area||{})};
  aop={on:st.meth==="all-over",src:"",name:st.aopName||"",scale:st.aopScale||14};col=st.col||0;
  ensureDom();$("#ds-panel").innerHTML=`<p class="hint">${esc(T("Opening the design studio..."))}</p>`;
  try{await needFabric()}catch(e){$("#ds-panel").innerHTML=`<p class="ds-warn">${esc(T("The design studio could not load. Please check your connection and try again."))}</p>`;return}
  if(cv){try{cv.dispose()}catch(e){}cv=null}
  await fixViews(views);if(aop.name)aop.src=await gsrc(aop.name);
  initCanvas();bindShell();paintStage();sizeStage();
  hist=[];fut=[];const j=views.front;
  if(j&&j.objects&&j.objects.length)loadJSON(j,()=>{hist=[snap()];updUndo();quality()});else{hist=[snap()];updUndo()}
  renderPanel();
}
function state(){if(cv&&!pview)views[view]=cv.toJSON(PROPS);return{dz:{front:views.front,back:views.back},area:{...area},aopName:aop.name,aopScale:aop.scale,aopOn:aop.on,col}}
function count(){const st=state(),n=k=>(st.dz[k]&&st.dz[k].objects||[]).filter(o=>o.visible!==false).length;return{front:n("front"),back:n("back")}}
async function snapshot(){if(!cv)return null;cv.discardActiveObject();cv.requestRenderAll();const des=await collect();return mockup(des)}
function setCol(i){col=i;if(cv)paintStage()}
function setAop(on){aop.on=on;if(cv)paintStage()}
addEventListener("keydown",onKey);
addEventListener("resize",()=>{if(root()&&root().offsetParent&&cv)sizeStage()});
addEventListener("pt:lang",()=>{if(!root()||!cv)return;views[view]=cv.toJSON(PROPS);const keepV=view,keepH=hist,keepF=fut;const d=root();d.innerHTML=shell();cv.dispose();cv=null;initCanvas();bindShell();view=keepV;paintStage();sizeStage();loadJSON(views[view]||{objects:[]},()=>{hist=keepH;fut=keepF;updUndo()});renderPanel()});
window.SV_ED={open,state,count,snapshot,setCol,setAop,size:()=>{if(cv)sizeStage()},areaCm,L};
})();
