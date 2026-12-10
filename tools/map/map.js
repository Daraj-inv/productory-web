/* ---------- Egypt Manufacturing Map ---------- */
const M=window.PT_MAP,NS="http://www.w3.org/2000/svg";
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const SECT=Object.keys(M.sectors);
const govTotal=g=>SECT.reduce((a,s)=>a+(M.sectors[s][g]||0),0);
const ALL=Object.keys(M.gov).reduce((a,g)=>a+govTotal(g),0);
let sel="All",cur=null;
const cnt=(g)=>sel==="All"?govTotal(g):(M.sectors[sel][g]||0);
const secTotal=s=>Object.keys(M.gov).reduce((a,g)=>a+(M.sectors[s][g]||0),0);
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
const drive=k=>{const m=Math.round(k/75*60/5)*5;const h=Math.floor(m/60),r=m%60;return h?(r?T("about {0} h {1} min").replace("{0}",h).replace("{1}",r):T("about {0} h").replace("{0}",h)):T("about {0} min").replace("{0}",m)};

/* build svg */
const svg=$("#map");svg.setAttribute("viewBox",`0 0 ${M.W} ${M.H}`);
const defs=el("defs",{},svg);
defs.innerHTML=`<radialGradient id="glow"><stop offset="0" stop-color="#F0C75E" stop-opacity="1"/><stop offset=".3" stop-color="#E0B04F" stop-opacity=".7"/><stop offset="1" stop-color="#C9A04A" stop-opacity="0"/></radialGradient>
<linearGradient id="silver" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8FA3B3"/><stop offset=".5" stop-color="#DDE6EC"/><stop offset="1" stop-color="#9DB1C0"/></linearGradient>
<pattern id="waves" width="34" height="12" patternUnits="userSpaceOnUse"><path d="M0 6q8.5-5 17 0t17 0" fill="none" stroke="#C5D3DC" stroke-width=".7"/></pattern>
<pattern id="dune" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r=".7" fill="#E3D8C2"/><circle cx="10" cy="10" r=".55" fill="#E8DFCC"/></pattern>`;
el("rect",{x:0,y:0,width:M.W,height:M.H,fill:"url(#waves)"},svg);
const gL=el("g",{},svg);
for(const n in M.land)el("path",{d:M.land[n],class:n==="Egypt"?"eg"+(reduce?"":" draw"):"land","fill-rule":"evenodd"},gL);
if(M.land.Egypt)el("path",{d:M.land.Egypt,fill:"url(#dune)","fill-rule":"evenodd",opacity:".9"},gL);
for(const n in M.seas){const t=el("text",{x:M.seas[n][0],y:M.seas[n][1],class:"sea","text-anchor":"middle"},gL);t.textContent=n}

M.nile.forEach((d,i)=>{el("path",{d,class:"nile-u"},gL);el("path",{d,class:"nile"+(reduce?"":" ndraw"),style:`animation-delay:${.6+i*.5}s`},gL)});
/* museum-print furniture: cartouche, compass, scale */
const fx=el("g",{class:"furn"},svg);
fx.innerHTML=`<g transform="translate(28,${M.H-240})"><rect width="210" height="92" rx="2" class="plate"/><rect x="5" y="5" width="200" height="82" rx="1" class="plate-in"/><text x="105" y="34" class="pt1" text-anchor="middle">EGYPT</text><text x="105" y="54" class="pt2" text-anchor="middle">Manufacturing Atlas</text><text x="105" y="72" class="pt3" text-anchor="middle">Factories by governorate · 2026</text></g>
<g transform="translate(70,300)" class="compass"><circle r="26"/><circle r="19"/><path d="M0-34L5 0 0 34-5 0Z"/><path d="M-34 0L0 4 34 0 0-4Z" class="cw"/><text y="-38" text-anchor="middle">N</text></g>
<g transform="translate(34,${M.H-118})" class="scale"><path d="M0 0H${(100/111*80).toFixed(1)}M0-4V4M${(50/111*80).toFixed(1)}-3V3M${(100/111*80).toFixed(1)}-4V4"/><text y="-8">0</text><text x="${(100/111*80).toFixed(1)}" y="-8" text-anchor="middle">100 km</text></g>`;
el("path",{d:M.canal,class:"canal"},gL);
const gR=el("g",{"data-layer":"route"},svg);
M.routes.forEach(([p,[x2,y2],lbl],ri)=>{const [x1,y1]=M.ports[p];const d=`M${x1},${y1}Q${(x1+x2)/2+20},${(y1+y2)/2-10} ${x2},${y2}`;el("path",{d,class:"route"},gR);if(!reduce){const sh=el("circle",{r:3.4,class:"ship"},gR);const am=el("animateMotion",{dur:(7+ri*1.3)+"s",repeatCount:"indefinite",path:d,begin:(2+ri*.7)+"s"},sh)}const t=el("text",{x:Math.min(x2,M.W-8),y:Math.max(14,y2-8),class:"rlbl","text-anchor":x2>M.W-60?"end":"middle"},gR);t.textContent=lbl});
const gZ=el("g",{"data-layer":"zone",hidden:""},svg);
const gP=el("g",{"data-layer":"port"},svg);
for(const p in M.ports){const [x,y]=M.ports[p];const g=el("g",{class:"port",transform:`translate(${x},${y})`},gP);el("path",{d:"M0,-6V5M-4,-3H4M-5,2Q0,8 5,2"},g);const t=el("text",{x:8,y:-6,class:"lbl sm"},g);if(p==="Ain Sokhna"||p==="Safaga")t.textContent=p}
const gF=el("g",{"data-layer":"fac"},svg);
const NODES={};
Object.keys(M.gov).forEach((g,i)=>{const o=M.gov[g];const n=el("g",{class:"clu"+(reduce?"":" clu-in"),tabindex:"0",role:"button","aria-label":g,style:`transform-origin:${o.x}px ${o.y}px;animation-delay:${1.2+i*.04}s`},gF);
  n.halo=el("circle",{cx:o.x,cy:o.y,class:"halo",fill:"url(#glow)"},n);n.core=el("circle",{cx:o.x,cy:o.y,class:"core"},n);
  n.addEventListener("click",()=>pick(g));n.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(g)}});
  n.addEventListener("mouseenter",()=>show(g));n.addEventListener("mouseleave",()=>show(cur));NODES[g]=n});
const gLink=el("g",{class:"plink"},svg);const gMed=el("g",{class:"meds"},svg);const gT=el("g",{},svg);
const LBL=["Cairo","Giza","Alexandria","Sharqia","Damietta","Port Said","Suez","Ismailia","Minya","Assiut","Sohag","Aswan","Luxor","Qena","Beni Suef","Fayoum","Red Sea","Matrouh","New Valley","North Sinai","South Sinai"];
const OFF={Cairo:[12,4],Giza:[-12,14,"end"],Alexandria:[-10,-10,"end"],Qalyubia:[10,-4],Sharqia:[12,4],Gharbia:[-10,-6,"end"],Monufia:[-12,6,"end"],Dakahlia:[8,-10],Damietta:[8,-10],"Port Said":[10,14],Ismailia:[12,4],Suez:[12,12],Beheira:[-10,4,"end"],"Kafr El Sheikh":[-6,-12,"end"]};
LBL.forEach(g=>{const o=M.gov[g];if(!o)return;const f=OFF[g]||[10,4];const t=el("text",{x:o.x+f[0],y:o.y+f[1],class:"lbl"+(["Cairo","Giza","Alexandria","Sharqia"].includes(g)?"":" sm"),"text-anchor":f[2]||"start"},gT);t.textContent=g;NODES[g].lbl=t});

function zones(){gZ.innerHTML="";for(const z in M.zones){const [x,y]=M.zones[z];const c=sel==="All"?SECT.reduce((a,s)=>a+((M.zdata[s]||{})[z]||0),0):((M.zdata[sel]||{})[z]||0);const g=el("g",{class:"zone",transform:`translate(${x},${y})`},gZ);const w=Math.max(30,String(c).length*7+14);el("rect",{x:-w/2,y:-22,width:w,height:16,rx:8},g);const t=el("text",{y:-10.5,"text-anchor":"middle"},g);t.textContent=c.toLocaleString("en-US");g.appendChild(el("title",{}));g.lastChild.textContent=z}}
function draw(){
  const max=Math.max(...Object.keys(M.gov).map(cnt),1);
  const top=Object.keys(M.gov).sort((a,b)=>cnt(b)-cnt(a)).slice(0,3);
  for(const g in NODES){const v=cnt(g),n=NODES[g];const r=v?6+Math.sqrt(v/max)*38:0;n.core.setAttribute("r",v?Math.max(2.5,r*.16):0);n.halo.setAttribute("r",r);n.style.opacity=v?1:.15;n.classList.toggle("top",top.includes(g));n.setAttribute("aria-label",`${g}: ${v.toLocaleString("en-US")} ${T("factories")}`)}
  gMed.innerHTML="";top.forEach((g,i)=>{const o=M.gov[g],r=+NODES[g].halo.getAttribute("r");const m=el("g",{class:"med",transform:`translate(${o.x+r*.55+6},${o.y-r*.55-6})`},gMed);el("circle",{r:9},m);const t=el("text",{y:3.6,"text-anchor":"middle"},m);t.textContent=i+1});
  zones();best(top);show(cur||top[0]);
}
function show(g){
  if(!g){g=Object.keys(M.gov).sort((a,b)=>cnt(b)-cnt(a))[0]}
  const o=M.gov[g];for(const k in NODES)NODES[k].classList.toggle("on",k===g);
  const [px,py]=M.ports[o.port];gLink.innerHTML="";if(Math.hypot(px-o.x,py-o.y)>6){el("path",{d:`M${o.x},${o.y}L${px},${py}`,class:"pl"},gLink);el("circle",{cx:px,cy:py,r:6,class:"pr"},gLink);const t=el("text",{x:(o.x+px)/2+6,y:(o.y+py)/2-4,class:"plt"},gLink);t.textContent=o.km+" km"}
  const tops=SECT.map(s=>[s,M.sectors[s][g]||0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,3);const tmax=tops.length?tops[0][1]:1;
  $("#mcard").innerHTML=`<h3 data-noi18n>${esc(g)}</h3><div class="sub">${esc(sel==="All"?T("All sectors"):T(sel))}</div><dl>
  <div><dt>${esc(T("Factories"))}</dt><dd class="big">${cnt(g).toLocaleString("en-US")}</dd></div>
  <div><dt>${esc(T("Top sectors here"))}</dt><dd><div class="bars">${tops.map(([s,v])=>`<div class="bar"><span>${esc(T(s))}</span><span>${v.toLocaleString("en-US")}</span><i style="width:${Math.round(v/tmax*100)}%"></i></div>`).join("")||esc(T("No factories recorded yet"))}</div></dd></div>
  <div><dt>${esc(T("Nearest port"))}</dt><dd><span data-noi18n>${esc(o.port)}</span> · ${esc(T("{0} km by road").replace("{0}",o.km))} · ${esc(drive(o.km))}</dd></div>
  ${o.zones.length?`<div><dt>${esc(T("Industrial zones"))}</dt><dd data-noi18n>${esc(o.zones.join(", "))}</dd></div>`:""}
  </dl><p class="hint">${esc(T("Tap any gold circle on the map to compare areas."))}</p>`;
}
function pick(g){cur=g;show(g)}
function best(top){
  $("#b-sec").textContent=sel==="All"?T("your product."):(isAr()?T(sel):T(sel).toLowerCase())+".";
  $("#bgrid").innerHTML=top.map((g,i)=>{const o=M.gov[g];const tot=sel==="All"?ALL:secTotal(sel);const pc=tot?Math.round(cnt(g)/tot*100):0;
    return `<button type="button" class="bc" data-g="${esc(g)}"><span class="rk">${i+1}</span><h3 data-noi18n>${esc(g)}</h3><p>${esc(T("{0} factories, {1}% of the sector in Egypt").replace("{0}",cnt(g).toLocaleString("en-US")).replace("{1}",pc))}</p><p>${esc(T("Nearest port"))}: <b data-noi18n>${esc(o.port)}</b>, ${esc(T("{0} km by road").replace("{0}",o.km))}</p></button>`}).join("");
  $$("#bgrid .bc").forEach(b=>b.onclick=()=>{pick(b.dataset.g);$(".mapsec").scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"})});
}
function list(){
  const items=[["All",ALL]].concat(SECT.map(s=>[s,secTotal(s)]).sort((a,b)=>b[1]-a[1]));
  $("#slist").innerHTML=items.map(([s,v])=>`<button type="button" role="option" aria-selected="${s===sel}" data-s="${esc(s)}"><span>${esc(s==="All"?T("All sectors"):T(s))}</span><small>${v.toLocaleString("en-US")}</small></button>`).join("");
  $$("#slist button").forEach(b=>b.onclick=()=>{sel=b.dataset.s;cur=null;$$("#slist button").forEach(x=>x.setAttribute("aria-selected",x===b));draw()});
}
$$(".layers input").forEach(i=>i.onchange=()=>{const g=svg.querySelector(`[data-layer=${i.dataset.l}]`);if(i.checked)g.removeAttribute("hidden");else g.setAttribute("hidden","")});
function stats(){const govs=Object.keys(M.gov).filter(g=>govTotal(g)).length;
  $("#mstats").innerHTML=`<div><b>${ALL.toLocaleString("en-US")}</b><span>${esc(T("factories mapped"))}</span></div><div><b>${SECT.length}</b><span>${esc(T("sectors"))}</span></div><div><b>${govs}</b><span>${esc(T("governorates"))}</span></div><div><b>${Object.keys(M.ports).length}</b><span>${esc(T("main export ports"))}</span></div>`}
function countUp(){if(reduce)return;$$("#mstats b").forEach(b=>{const end=+b.textContent.replace(/,/g,"");const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);b.textContent=Math.round(end*e).toLocaleString("en-US");if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
let first=true;function render(){stats();if(first){countUp();first=false}list();draw()}
render();
window.addEventListener("pt:lang",render);
