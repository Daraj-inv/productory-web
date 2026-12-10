"""Fork designer.js into sv1-editor.js: inline editor for Design Studio v1 (views, print areas, templates, names, patterns, bg removal)."""
R = '/home/user/productory-web/'
s = open(R + 'designer.js', encoding='utf8').read()
def rep(a, b, cnt=1):
    global s
    assert a in s, a[:80]
    s = s.replace(a, b, cnt)
def cut(start, end, new):
    global s
    i = s.index(start); j = s.index(end, i)
    s = s[:i] + new + s[j:]

rep('/* Productory Design Studio: full-screen T-shirt design editor', '/* Productory Design Studio v1: inline editor (forked from designer.js)')
# icons
rep("const ico=(k,cls=\"\")", """Object.assign(IC,{tpl:'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
 names:'<path d="M4 7h10M9 7v12M14 13h6M17 13v6"/>',pat:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1.5"/><circle cx="16" cy="8" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="8" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/>',
 areas:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><rect x="8" y="8" width="8" height="8" rx="1"/>',wand:'<path d="M4 20L16 8M14 6l4 4M18 3v3M21 6h-3M6 3v2M7 4H5"/>',shuffle:'<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>'});
const ico=(k,cls="")""")
# state
rep('let C=null,cv=null,view="front"', 'let pview="",area={front:"full",back:"full"},C=null,cv=null,view="front"')
# geometry: print areas
rep('const PA=()=>pa(C.r,view);\nconst physIn=()=>(C.r.c==="k4"?16:C.r.g==="Kids"?22:30)/2.54;',
'''const AREAS={front:[["full","Full front"],["centre","Centre chest"],["chest","Left chest"]],back:[["full","Full back"],["upper","Upper back"],["neck","Back neck"]]};
const fullCm=()=>C.r.c==="k4"?[16,20]:C.r.g==="Kids"?[22,28]:[30,40];
function areaCm(v,a){const f=fullCm();return a==="full"?f:a==="centre"?[Math.round(f[0]*.83),Math.round(f[0]*.33)]:a==="chest"?[10,10]:a==="upper"?[f[0],Math.round(f[0]/3)]:[8,4]}
function paA(r,v,a){const b=pa(r,v);if(!a||a==="full")return b;const cm=areaCm(v,a),ff=fullCm(),k=b.w/ff[0];let w=cm[0]*k,h=cm[1]*k;
  if(a==="chest")return{x:b.x+b.w*.6-w/2,y:b.y+b.h*.05,w,h};if(a==="centre")return{x:b.x+(b.w-w)/2,y:b.y+b.h*.04,w,h};if(a==="upper")return{x:b.x,y:b.y+b.h*.02,w,h};return{x:b.x+(b.w-w)/2,y:b.y-b.h*.1,w,h}}
const PA=()=>paA(C.r,view,area[view]);
const physIn=()=>areaCm(view,area[view])[0]/2.54;''')
# text canvas: cartouche frame
rep("  return +p.cv?arc(c,+p.cv):c;\n}", """  const out=+p.cv?arc(c,+p.cv):c;return p.fr==="cart"?cartouche(out,p):out;
}
function cartouche(src,p){const pad=Math.round(src.height*.32),W=src.width+pad*2+Math.round(src.height*.35),H=src.height+pad*2,o=document.createElement("canvas");o.width=W;o.height=H;const x=o.getContext("2d");
  const lw=Math.max(6,H*.05),r=(H-lw*2)/2,col=p.o||p.c;x.strokeStyle=col;x.lineWidth=lw;
  const rr=(i)=>{const m=lw+i;x.beginPath();x.moveTo(m+r,m);x.lineTo(W-m-r-H*.18,m);x.arc(W-m-r-H*.18,H/2,r-i,-Math.PI/2,Math.PI/2);x.lineTo(m+r,H-m);x.arc(m+r,H/2,r-i,Math.PI/2,Math.PI*1.5);x.stroke()};
  rr(0);x.lineWidth=lw*.45;rr(lw*1.6);x.lineWidth=lw;x.beginPath();x.moveTo(W-lw*1.2,lw*2);x.lineTo(W-lw*1.2,H-lw*2);x.stroke();
  x.drawImage(src,pad,pad);return o}""")
# text placement options
rep("const el=textCanvas(p),pp=PA(),img=new fabric.Image(el,{ptKind:\"text\",ptText:p,originX:\"center\",originY:\"center\",left:pp.x+pp.w/2,top:pp.y+pp.h*.32});\n  img.scale(Math.min(pp.w*.82/el.width,pp.h*.3/el.height));add(img);",
    "const el=textCanvas(p),pp=PA(),img=new fabric.Image(el,{ptKind:\"text\",ptText:p,originX:\"center\",originY:\"center\",left:pp.x+pp.w*(p.x!=null?p.x:.5),top:pp.y+pp.h*(p.y!=null?p.y:(area[view]==='full'?.32:.5))});\n  img.scale(Math.min(pp.w*(p.s||.82)/el.width,pp.h*(p.s?Math.max(.3,p.s*.6):.3)/el.height,area[view]==='full'?9:pp.h*.9/el.height));add(img);")

# shell
cut('function shell(){', 'function ensureDom(){', r'''function shell(){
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
''')
rep('''function ensureDom(){
  let d=root();if(!d){d=document.createElement("div");d.id="ds";d.className="ds";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.hidden=true;document.body.appendChild(d)}''',
'''function ensureDom(){
  let d=root();if(!d){d=document.createElement("div");d.id="ds";d.className="ds";document.body.appendChild(d)}''')
# stage paint: back photo, previews, area label
cut('function paintStage(){', 'function sizeStage(){', r'''function paintStage(){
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
''')
# setView: previews
rep('function setView(v){if(v===view)return;', 'function setView(v){if(v==="side"||v==="model"){pview=v;cv.discardActiveObject();cv.requestRenderAll();paintStage();return}const wasPv=pview;pview="";if(v===view){paintStage();return}')
rep('cv.on("object:scaling",refreshWarn);', 'cv.on("object:scaling",()=>{refreshWarn();quality()});cv.on("object:added",quality);cv.on("object:removed",quality);')

# panels: templates, names, patterns, areas, upload bg removal
rep('function panelLayers(){', r'''const TPL=[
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
function panelLayers(){''')
rep('P.innerHTML=({text:panelText,gfx:panelGfx,upload:panelUpload,shirt:panelShirt,layers:panelLayers})[tab]();',
    'P.innerHTML=({tpl:panelTpl,text:panelText,names:panelNames,gfx:panelGfx,pat:panelPattern,upload:panelUpload,areas:panelAreas,shirt:panelShirt,layers:panelLayers})[tab]();')
rep('''   <p class="hint" style="margin-top:14px">${esc(T("For a sharp print, use a file at least 2000 pixels wide."))}</p>${imgProps()}`;''',
    '''   <p class="hint" style="margin-top:14px">${esc(T("For a sharp print, use a file at least 2000 pixels wide."))}</p>${sel()&&sel().ptKind==="upload"?`<button type="button" class="ds-btn ghost wide" id="sv-rbg" style="margin-top:10px">${ico("wand")}${esc(T("Remove plain background"))}</button>`:""}
   <label class="ds-tog" style="margin-top:14px"><input type="checkbox" id="sv-rights">${esc(T("I own this file or have the right to print it."))}</label>${imgProps()}`;''')
rep('  /* layers */\n', r'''  /* templates, names, areas */
  $$("[data-tpl]",P).forEach(b=>b.onclick=async()=>{const t=TPL[+b.dataset.tpl];lock=true;cv.getObjects().slice().forEach(x=>cv.remove(x));lock=false;for(const o of t.o){await addText({...DEF,...o})}pushHist();toast(T("Template added. Tap the words to change them."))});
  const rx=$("#sv-remix",P);if(rx)rx.onclick=()=>{const ts=cv.getObjects().filter(isText);if(!ts.length){toast(T("Add some text first, then remix it."));return}ts.forEach(o=>{const ar=/[؀-ۿ]/.test(o.ptText.t);const pool=PRESETS.filter(p=>/[؀-ۿ]/.test(p.t)===ar);const p=pool[Math.floor(Math.random()*pool.length)];updText(o,{f:p.f,c:p.c,o:p.o,ow:p.ow,sh:p.sh,shc:p.shc,cv:p.cv})})};
  $$("[data-ns]",P).forEach(b=>b.onclick=()=>{nsty=b.dataset.ns;$$("[data-ns]",P).forEach(x=>x.setAttribute("aria-pressed",x===b));$("#sv-nnw",P).hidden=nsty!=="number"});
  const na=$("#sv-nadd",P);if(na)na.onclick=()=>{const n=$("#sv-nm",P).value.trim();if(!n){$("#sv-nm",P).focus();toast(T("Type a name first."));return}const st=NSTY.find(x=>x[0]===nsty)[2];const num=($("#sv-nn",P)||{}).value||"";
    addText({...DEF,...st,t:nsty==="number"&&num?n.toUpperCase()+"\n"+num:(nsty==="varsity"||nsty==="block"?n.toUpperCase():n)})};
  $$("[data-area]",P).forEach(b=>b.onclick=()=>{area[view]=b.dataset.area;cv.getObjects().forEach(o=>o.clipPath=clipRect());cv.requestRenderAll();paintStage();renderPanel();dirty=true});
  const rb=$("#sv-rbg",P);if(rb&&o&&o.ptKind==="upload")rb.onclick=()=>removeBg(o);
  /* layers */
''')
# mockup: back photo + missing shade
rep("const r=C.r,im=`img/ts/${r.c}`,N=1000,[photo,mask,shade]=await Promise.all([loadImg(im+\".webp\"),loadImg(im+\"-m.webp\"),loadImg(im+\"-sh.webp\")]);",
    "const r=C.r,im=`img/ts/${r.c}`,N=1000,bk=window.PT_BK&&window.PT_BK[r.c],[photo,mask,shade,bp,bm]=await Promise.all([loadImg(im+\".webp\"),loadImg(im+\"-m.webp\"),Promise.resolve(null),bk?loadImg(bk.p):null,bk?loadImg(bk.m):null]);")
rep("const one=async v=>{const c=document.createElement(\"canvas\");c.width=c.height=N;const x=c.getContext(\"2d\");x.drawImage(photo,0,0,N,N);",
    "const one=async v=>{const PH=v==\"back\"&&bp?bp:photo,MK=v==\"back\"&&bm?bm:mask;const c=document.createElement(\"canvas\");c.width=c.height=N;const x=c.getContext(\"2d\");x.drawImage(PH,0,0,N,N);")
rep('tx.globalCompositeOperation="destination-in";tx.drawImage(mask,0,0,N,N);x.drawImage(t,0,0);\n      x.globalCompositeOperation="multiply";x.drawImage(shade,0,0,N,N);x.globalCompositeOperation="source-over"}',
    'tx.globalCompositeOperation="destination-in";tx.drawImage(MK,0,0,N,N);x.globalCompositeOperation="multiply";x.drawImage(t,0,0);x.globalCompositeOperation="destination-over";x.drawImage(PH,0,0,N,N);x.globalCompositeOperation="source-over"}')
rep("if(design[v]){const d=await loadImg(design[v]),p=pa(r,v),k=N/L;", "if(design[v]){const d=await loadImg(design[v]),p=paA(r,v,area[v]),k=N/L;")
rep("sc.loadFromJSON(j,()=>{const p=pa(C.r,v);", "sc.loadFromJSON(j,()=>{const p=paA(C.r,v,area[v]);")
rep("const url=sc.toDataURL({format:\"png\",left:p.x,top:p.y,width:p.w,height:p.h,multiplier:2.5});", "const url=sc.toDataURL({format:\"png\",left:p.x,top:p.y,width:p.w,height:p.h,multiplier:3});")

# shell binding + open, remove finish
cut('function bindShell(){', 'function onKey(e){', r'''function bindShell(){
  const d=root();
  $("#ds-undo").onclick=undo;$("#ds-redo").onclick=redo;
  $$("[data-view]",d).forEach(b=>b.onclick=()=>setView(b.dataset.view));
  $$("[data-tab]",d).forEach(b=>b.onclick=()=>{tab=b.dataset.tab;renderPanel()});
  $$("[data-z]",d).forEach(b=>b.onclick=()=>{zoom=+b.dataset.z;$$("[data-z]",d).forEach(x=>x.setAttribute("aria-pressed",x===b));sizeStage()});
  $$("[data-act]",d).forEach(b=>b.onclick=()=>{act(b.dataset.act);renderPanel()});
  $("#ds-mock").onclick=async()=>{cv.discardActiveObject();cv.requestRenderAll();const b=$("#ds-mock");b.disabled=true;try{showMock(await mockup(await collect()))}finally{b.disabled=false}};
}
''')
cut('let opener=null;', 'addEventListener("keydown",onKey);', r'''async function open(o){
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
''')
rep('addEventListener("resize",()=>{if(root()&&!root().hidden)sizeStage()});', 'addEventListener("resize",()=>{if(root()&&root().offsetParent&&cv)sizeStage()});')
rep('addEventListener("pt:lang",()=>{if(!root()||root().hidden||!cv)return;', 'addEventListener("pt:lang",()=>{if(!root()||!cv)return;')
rep('window.PT_designer={open,pa:(r,v)=>pa(r,v||"front"),L};', 'window.SV_ED={open,state,count,snapshot,setCol,setAop,size:()=>{if(cv)sizeStage()},areaCm,L};')
# sizeStage: inline sizing
rep("const vp=$(\"#ds-vp\");if(!vp)return;const pad=window.innerWidth<=980?20:48;\n  const S=Math.max(240,Math.min(vp.clientWidth-pad,(window.innerWidth<=980?window.innerHeight*.46:vp.clientHeight-pad),760));",
    "const vp=$(\"#ds-vp\");if(!vp)return;const pad=window.innerWidth<=980?16:36;\n  const S=Math.max(240,Math.min(vp.clientWidth-pad,(window.innerWidth<=980?window.innerWidth-24:vp.clientHeight-pad),820));")
s = s.replace('#5A2BE8', '#E8432A')
open(R + 'sv1-editor.js', 'w', encoding='utf8').write(s)
print('ok', len(s))
