
/* ===== Egypt Manufacturing Map v2 (counts only, map labels in English) ===== */
(()=>{
const D=window.PT_MAP;if(!D)return;
const $=s=>document.querySelector(s);
const T=s=>window.PT?window.PT(s):s;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=n=>Math.round(n).toLocaleString("en-US");
const NS="http://www.w3.org/2000/svg";
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const svg=$("#map"),wrap=$("#mapwrap"),tip=$("#tip");
const GOVS=Object.keys(D.gov),SECT=Object.keys(D.sectors),ZN=Object.keys(D.zones),PN=Object.keys(D.ports);
const COL={fac:"#C8902A",zone:"#0F8577",port:"#1E3A5C",road:"#B8653A",route:"#E2502F"};
const S={sector:"",layers:{fac:1,zone:1,port:1,road:0,route:1},sel:null,view:"egypt",route:null};

/* ---------- data helpers ---------- */
const govCount=g=>S.sector?(D.sectors[S.sector][g]||0):SECT.reduce((a,s)=>a+(D.sectors[s][g]||0),0);
const zoneCount=z=>S.sector?((D.zdata[S.sector]||{})[z]||0):Object.keys(D.zdata).reduce((a,s)=>a+(D.zdata[s][z]||0),0);
const total=()=>GOVS.reduce((a,g)=>a+govCount(g),0);
const sectorTotal=s=>GOVS.reduce((a,g)=>a+(D.sectors[s][g]||0),0);
const catch_=p=>GOVS.filter(g=>D.gov[g].port===p);
const portCount=p=>catch_(p).reduce((a,g)=>a+govCount(g),0);
const routesFrom=p=>D.routes.filter(r=>r.from===p);
const hrs=km=>{const m=Math.round(km/75*60/5)*5;const h=Math.floor(m/60),mm=m%60;return h?T("about {0} h {1} min").replace("{0}",h).replace("{1}",mm):T("about {0} min").replace("{0}",mm)};
const LR=x=>"\u2066"+x+"\u2069";
const days=r=>T(r.mode==="road"?"{0} days by road":"{0} days by sea").replace("{0}",LR(r.days));

/* ---------- svg helpers ---------- */
function el(n,a,p){const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
const pd=pts=>"M"+pts.map(p=>p[0]+","+p[1]).join("L");
function smooth(pts){if(pts.length<3)return pd(pts);let d=`M${pts[0][0]},${pts[0][1]}`;for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+=`C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`}return d}
const PX=lon=>(lon-24.9)*80*Math.cos(27*Math.PI/180),PY=lat=>(31.95-lat)*80;

/* ---------- build map ---------- */
svg.innerHTML=`<defs>
<radialGradient id="goldg" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#F6D98F"/><stop offset=".55" stop-color="#D59B30"/><stop offset="1" stop-color="#9A6414"/></radialGradient>
<linearGradient id="nileg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#6FA9C6"/><stop offset=".5" stop-color="#4C8FB4"/><stop offset="1" stop-color="#2F7AA6"/></linearGradient>
<linearGradient id="seag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3EDF1"/><stop offset="1" stop-color="#D3E2E9"/></linearGradient>
<pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="rgba(15,133,119,.08)"/><path d="M0 0v6" stroke="rgba(15,133,119,.45)" stroke-width="1.4"/></pattern>
<filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#2A3A48" flood-opacity=".28"/></filter>
<filter id="land" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#5B7A8C" flood-opacity=".22"/></filter>
</defs>`;
const W=D.world;
el("rect",{x:W[0]-4000,y:W[1]-4000,width:W[2]+8000,height:W[3]+8000,fill:"url(#seag)"},svg);
const gGrat=el("g",{class:"grat-g"},svg);
for(let lo=-20;lo<=65;lo+=5)el("path",{class:"grat",d:`M${PX(lo)},${PY(56)}V${PY(-9)}`,"vector-effect":"non-scaling-stroke"},gGrat);
for(let la=-5;la<=55;la+=5)el("path",{class:"grat",d:`M${PX(-21)},${PY(la)}H${PX(65)}`,"vector-effect":"non-scaling-stroke"},gGrat);
const gLand=el("g",{filter:"url(#land)"},svg);
for(const n in D.land)if(n!=="Egypt")el("path",{class:"land",d:D.land[n],"vector-effect":"non-scaling-stroke"},gLand);
el("path",{class:"eg-glow",d:D.land.Egypt},svg);
el("path",{class:"eg",d:D.land.Egypt,"vector-effect":"non-scaling-stroke"},svg);
const gSea=el("g",{},svg);
for(const n in D.seas){const t=el("text",{class:"seal",x:D.seas[n][0],y:D.seas[n][1],"text-anchor":"middle"},gSea);t.textContent=n.toUpperCase()}
const gCtry=el("g",{},svg);
[["LIBYA",26.2,27.2],["SUDAN",30.6,21.0],["SAUDI ARABIA",37.2,27.6],["JORDAN",36.4,30.7]].forEach(([n,lo,la])=>{const t=el("text",{class:"cl",x:PX(lo),y:PY(la),"text-anchor":"middle"},gCtry);t.textContent=n});
/* density dots */
const gDots=el("g",{},svg);
/* thousands of dots drawn as 24 paths, one per density step: one element per dot froze slower computers */
const STEPS=24,dotEls=Array.from({length:STEPS+1},()=>el("path",{class:"dot",fill:"none","stroke-linecap":"round"},gDots));
/* water */
el("path",{class:"lake",d:pd(D.lake)+"Z"},svg);
const gN=el("g",{},svg);
const nileEls=D.nile.map((l,i)=>el("path",{class:"nile",d:smooth(l),"stroke-width":i?2.2:3.2,"vector-effect":"non-scaling-stroke"},gN));
el("path",{class:"canal",d:smooth(D.canal),"vector-effect":"non-scaling-stroke"},gN);
/* layers */
const L={zoneA:el("g",{},svg),road:el("g",{},svg),route:el("g",{},svg),fac:el("g",{},svg),zone:el("g",{},svg),port:el("g",{},svg),dest:el("g",{},svg),label:el("g",{},svg)};
el("path",{class:"scz",d:pd(D.scz)+"Z"},L.zoneA);
for(const n in D.roads){const g=el("g",{class:"road-g","data-road":n},L.road);const d=smooth(D.roads[n]);el("path",{class:"road-c",d,"vector-effect":"non-scaling-stroke"},g);el("path",{class:"road",d,"vector-effect":"non-scaling-stroke"},g);el("path",{class:"road-h",d,"vector-effect":"non-scaling-stroke"},g)}
/* routes. Each curve is measured once, here: asking the browser for a point on it 60 times a second made the page heavy */
function trace(d){const n=d.match(/-?\d+(?:\.\d+)?(?:e-?\d+)?/g).map(Number),out=[[n[0],n[1],0]];let x=n[0],y=n[1],L=0;
  for(let i=2;i+5<n.length;i+=6)for(let j=1;j<=12;j++){const t=j/12,u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,e=t*t*t,X=a*x+b*n[i]+c*n[i+2]+e*n[i+4],Y=a*y+b*n[i+1]+c*n[i+3]+e*n[i+5],q=out[out.length-1];
    L+=Math.hypot(X-q[0],Y-q[1]);out.push([X,Y,L]);if(j===12){x=n[i+4];y=n[i+5]}}
  return out}
function pointAt(l,s){let a=0,b=l.length-1;while(b-a>1){const m=a+b>>1;l[m][2]<=s?a=m:b=m}const p=l[a],q=l[b],f=(s-p[2])/((q[2]-p[2])||1);return{x:p[0]+(q[0]-p[0])*f,y:p[1]+(q[1]-p[1])*f}}
const R={};
D.routes.forEach(r=>{const g=el("g",{class:"rg"+(r.mode==="road"?" road-mode":""),"data-route":r.id},L.route);const d=smooth(r.pts);
  const base=el("path",{class:"rbase",d,"vector-effect":"non-scaling-stroke"},g);const flow=el("path",{class:"rflow",d},g);el("path",{class:"rhit",d,"vector-effect":"non-scaling-stroke"},g);
  const line=trace(d),len=line[line.length-1][2];const dots=[0,1,2].map(i=>el("circle",{class:"rdot",r:3},g));
  const end=r.pts[r.pts.length-1];
  const m=el("g",{class:"mk dest","data-route":r.id,tabindex:"-1"},L.dest);
  el("circle",{class:"pulse",r:7},m);el("circle",{r:5,fill:"#E2502F",stroke:"#fff","stroke-width":2,filter:"url(#sh)"},m);
  const lab=el("g",{transform:"translate(10,-30)"},m);const left=["gulf","libya","eafrica"].includes(r.id);const rc=el("rect",{x:0,y:0,rx:9,height:44,filter:"url(#sh)"},lab);
  const t1=el("text",{class:"dt",x:10,y:17},lab);t1.textContent=r.city;const t2=el("text",{class:"dd",x:10,y:33},lab);t2.textContent=`≈ ${r.days} days · ${r.mode==="road"?"by road":"by sea"}`;
  R[r.id]={r,g,base,line,flow,len,dots,m,rc,t1,t2,lab,end,left};
});
/* industrial zones */
const ZE={};
ZN.forEach(z=>{const p=D.zones[z];const m=el("g",{class:"mk","data-zone":z,tabindex:"0",role:"button","aria-label":z},L.zone);
  el("path",{class:"ring",d:"M0,-15 L13,-7.5 L13,7.5 L0,15 L-13,7.5 L-13,-7.5Z",fill:"none"},m);
  el("path",{d:"M0,-12 L10.4,-6 L10.4,6 L0,12 L-10.4,6 L-10.4,-6Z",fill:COL.zone,stroke:"#fff","stroke-width":1.8,filter:"url(#sh)"},m);
  el("path",{d:"M-5,4V-1l3-2v2l3-2v2l3-2V4Z",fill:"#fff"},m);
  const n=el("text",{class:"zl",x:15,y:4},m);ZE[z]={m,p,n}});
/* ports */
const PE={};
const ANCH='M0,-6.5a1.8,1.8 0 1 1 0,3.6a1.8,1.8 0 1 1 0,-3.6M0,-2.9V6M-3.5,0H3.5M-6,2.5C-5,5.5 -2.5,6.8 0,6.8C2.5,6.8 5,5.5 6,2.5';
PN.forEach(n=>{const p=D.ports[n];const m=el("g",{class:"mk","data-port":n,tabindex:"0",role:"button","aria-label":n+" port"},L.port);
  el("circle",{class:"ring",r:15,fill:"none"},m);el("circle",{r:12,fill:COL.port,stroke:"#fff","stroke-width":2,filter:"url(#sh)"},m);
  el("path",{d:ANCH,fill:"none",stroke:"#fff","stroke-width":1.6,"stroke-linecap":"round"},m);
  const t=el("text",{class:"pl",x:16,y:4},m);t.textContent=n;PE[n]={m,p,t}});
/* factory bubbles */
const GE={};
GOVS.forEach(g=>{const p=D.gov[g];const m=el("g",{class:"mk","data-gov":g,tabindex:"0",role:"button"},L.fac);
  const h=el("circle",{class:"bub-h",r:0},m);const ring=el("circle",{class:"ring",r:0,fill:"none"},m);const b=el("circle",{class:"bub",r:0,filter:"url(#sh)"},m);const n=el("text",{class:"bn"},m);
  const lab=el("text",{class:"gl"},m);lab.textContent=g;GE[g]={m,p,h,ring,b,n,lab}});

/* ---------- view (pan / zoom) ---------- */
let vb={x:0,y:0,w:D.W,h:D.H},cw=1,ch=1;
function pads(){const w=innerWidth;if(w<=860)return{l:14,r:14,t:104,b:60};const a=w<=1280?306:332,b=w<=1280?334:364,rtl=document.documentElement.dir==="rtl",l=rtl?b+12:a,r=rtl?a-12:b;return{l,r,t:124,b:80}}
function fitBox(b){const p=pads();cw=wrap.clientWidth;ch=wrap.clientHeight;const aw=Math.max(80,cw-p.l-p.r),ah=Math.max(80,ch-p.t-p.b);const k=Math.min(aw/b[2],ah/b[3]);
  const w=cw/k,h=ch/k;const cx=b[0]+b[2]/2-((p.l-p.r)/2)/k,cy=b[1]+b[3]/2-((p.t-p.b)/2)/k;return{x:cx-w/2,y:cy-h/2,w,h}}
const egBox=()=>[D.egypt[0]+30,D.egypt[1]+10,D.egypt[2]-60,D.egypt[3]-20];
const DELTA=[PX(29.3),PY(31.75),PX(32.95)-PX(29.3),PY(29.05)-PY(31.75)];
const box=()=>S.view==="world"?D.world:S.view==="delta"?DELTA:egBox();
function setVB(v){vb=v;svg.setAttribute("viewBox",`${v.x} ${v.y} ${v.w} ${v.h}`);apply()}
let anim=0;
function animateTo(t,ms=900){cancelAnimationFrame(anim);if(RM){setVB(t);return}const f={...vb},t0=performance.now();
  const step=n=>{let q=Math.min(1,(n-t0)/ms);q=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;
    const lw=Math.log(f.w)+(Math.log(t.w)-Math.log(f.w))*q,w=Math.exp(lw),h=w*(t.h/t.w);
    const cx=f.x+f.w/2+(t.x+t.w/2-f.x-f.w/2)*q,cy=f.y+f.h/2+(t.y+t.h/2-f.y-f.h/2)*q;setVB({x:cx-w/2,y:cy-h/2,w,h});if(q<1)anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step)}
function zoomAt(f,sx,sy){const k0=cw/vb.w;const minW=D.W/9,maxW=D.world[2]*1.4;let w=Math.min(maxW,Math.max(minW,vb.w/f));const h=w*(ch/cw);
  const ux=vb.x+sx/cw*vb.w,uy=vb.y+sy/ch*vb.h;setVB({x:ux-(sx/cw)*w,y:uy-(sy/ch)*h,w,h})}
const K=()=>cw/vb.w;

/* ---------- render ---------- */
let maxG=1;
function apply(){const k=K(),s=1/k;
  const sc=(o,p)=>o.setAttribute("transform",`translate(${p[0]},${p[1]}) scale(${s})`);
  GOVS.forEach(g=>sc(GE[g].m,[GE[g].p.x,GE[g].p.y]));ZN.forEach(z=>sc(ZE[z].m,[ZE[z].p.x,ZE[z].p.y]));PN.forEach(n=>sc(PE[n].m,PE[n].p));
  for(const id in R){const o=R[id];sc(o.m,o.end);o.dots.forEach(d=>d.setAttribute("r",3.2*s));o.flow.setAttribute("stroke-width",2.6*s);o.flow.style.strokeDasharray=`${7*s} ${12*s}`}
  const zf=Math.min(1,Math.max(.5,k/2.2));
  GOVS.forEach(g=>{const e=GE[g],r=(e.r||0)*zf;e.rr=r;e.b.setAttribute("r",r);e.h.setAttribute("r",e.c?r+4:0);e.ring.setAttribute("r",e.c?r+3.5:0);
    e.n.textContent=r>=13?(e.c>=1000?(e.c/1000).toFixed(e.c>=10000?0:1)+"k":e.c):"";e.lab.setAttribute("x",r+5);e.lab.setAttribute("y",4)});
  /* labels: priority order with collision checks in screen space */
  const sx=x=>(x-vb.x)*k,sy=y=>(y-vb.y)*k,boxes=[],hit=b=>boxes.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]),put=b=>{if(hit(b))return false;boxes.push(b);return true};
  const selId=S.sel&&S.sel.id;
  if(S.layers.port)PN.forEach(n=>{const p=PE[n].p;boxes.push([sx(p[0])-13,sy(p[1])-13,sx(p[0])+13,sy(p[1])+13])});
  if(S.layers.zone)ZN.forEach(z=>{const p=ZE[z].p;boxes.push([sx(p.x)-11,sy(p.y)-12,sx(p.x)+11,sy(p.y)+12])});
  const lab=(x,y,dx,txt)=>[x+dx,y-8,x+dx+txt.length*6.7+4,y+8];
  const order=[];
  if(S.layers.port)PN.forEach(n=>order.push(["p",n]));
  if(selId)order.unshift([S.sel.t==="gov"?"g":S.sel.t==="zone"?"z":"x",selId]);
  GOVS.filter(g=>GE[g].c).sort((a,b)=>GE[b].c-GE[a].c).forEach(g=>order.push(["g",g]));
  if(S.layers.zone)ZN.forEach(z=>order.push(["z",z]));
  const shown=new Set();
  order.forEach(([t,id])=>{if(shown.has(t+id))return;let ok=false;
    if(t==="p"){const p=PE[id].p;ok=k>=.3&&put(lab(sx(p[0]),sy(p[1]),16,id));PE[id].t.style.display=ok?"":"none"}
    else if(t==="g"&&S.layers.fac){const e=GE[id];ok=k>=.42&&put(lab(sx(e.p.x),sy(e.p.y),e.rr+5,id));e.lab.style.display=ok?"":"none"}
    else if(t==="z"){const e=ZE[id];ok=k>=.42&&put(lab(sx(e.p.x),sy(e.p.y),15,e.n.textContent));e.n.style.display=ok?"":"none"}
    shown.add(t+id)});
  gSea.style.display=gCtry.style.display=k<.3?"none":"";
}
function densColor(t){const st=[[233,226,210],[235,203,134],[200,144,42],[126,78,12]];const x=Math.min(.999,t)*3,i=Math.floor(x),f=x-i;const a=st[i],b=st[i+1];return`rgb(${a.map((v,j)=>Math.round(v+(b[j]-v)*f)).join(",")})`}
function paintDensity(){const cs=GOVS.map(g=>[D.gov[g].x,D.gov[g].y,govCount(g)]).filter(c=>c[2]>0);const sig2=2*24*24;let mx=0;
  const v=D.dots.map(p=>{let s=0;for(const c of cs){const dx=p[0]-c[0],dy=p[1]-c[1],d2=dx*dx+dy*dy;if(d2<sig2*9)s+=c[2]*Math.exp(-d2/sig2)}if(s>mx)mx=s;return s});
  const ds=dotEls.map(()=>"");D.dots.forEach((p,i)=>{ds[mx?Math.round(Math.pow(v[i]/mx,.42)*STEPS):0]+=`M${p[0]} ${p[1]}h0`});
  dotEls.forEach((e,i)=>{const t=i/STEPS;e.setAttribute("d",ds[i]);e.setAttribute("stroke",densColor(t));e.setAttribute("stroke-width",(2.6+5.8*t).toFixed(2))})}
function paintBubbles(){maxG=Math.max(1,...GOVS.map(govCount));
  GOVS.forEach(g=>{const e=GE[g],c=govCount(g),r=c?6+26*Math.sqrt(c/maxG):0;e.r=r;e.c=c;
    e.m.style.display=c?"":"none";e.m.setAttribute("aria-label",`${g}: ${fmt(c)} factories`);e.m.classList.toggle("sel",!!(S.sel&&S.sel.t==="gov"&&S.sel.id===g))});
  ZN.forEach(z=>{ZE[z].n.textContent=`${z} · ${fmt(zoneCount(z))}`;ZE[z].m.classList.toggle("sel",!!(S.sel&&S.sel.t==="zone"&&S.sel.id===z))});
  PN.forEach(n=>PE[n].m.classList.toggle("sel",!!(S.sel&&S.sel.t==="port"&&S.sel.id===n)));
  /* biggest bubbles behind small ones */
  GOVS.slice().sort((a,b)=>govCount(b)-govCount(a)).forEach(g=>L.fac.appendChild(GE[g].m));
}
function paintLayers(){const on=S.layers;
  L.fac.classList.toggle("hide",!on.fac);gDots.style.opacity=on.fac?1:.35;
  L.zone.classList.toggle("hide",!on.zone);L.zoneA.classList.toggle("hide",!on.zone);
  L.port.classList.toggle("hide",!on.port);L.road.classList.toggle("hide",!on.road);
  L.route.classList.toggle("hide",!on.route);L.dest.classList.toggle("hide",!on.route);
  const focusP=S.sel&&S.sel.t==="port"?S.sel.id:S.sel&&S.sel.t==="gov"?D.gov[S.sel.id].port:S.sel&&S.sel.t==="zone"?D.zones[S.sel.id].port:null;
  for(const id in R){const o=R[id],hi=S.route?S.route===id:focusP?o.r.from===focusP:false,dim=S.route?S.route!==id:focusP?o.r.from!==focusP:false;
    o.g.classList.toggle("hi",hi);o.g.classList.toggle("dim",dim);o.m.style.opacity=dim?.25:1;
    /* destination cards only in the wide view or when the route is focused */
    o.lab.style.display=S.view==="world"||hi?"":"none";
    const w=Math.max(o.t1.getComputedTextLength(),o.t2.getComputedTextLength())+20;o.rc.setAttribute("width",w);if(o.left)o.lab.setAttribute("transform",`translate(${-w-10},-30)`)}
}

/* route flow animation */
let off=0,last=0;
function tick(n){const dt=Math.min(64,n-(last||n));last=n;off+=dt*.03;const s=1/K();
  for(const id in R){const o=R[id];if(!S.layers.route)continue;o.flow.style.strokeDashoffset=-off*s*1.2;
    o.dots.forEach((d,i)=>{const L0=o.len,sp=L0/(Math.max(6,+o.r.days.split("–")[0])*2600);const pos=((n*sp)+(i/3)*L0)%L0;const pt=pointAt(o.line,pos);d.setAttribute("cx",pt.x);d.setAttribute("cy",pt.y)})}
  requestAnimationFrame(tick)}

/* ---------- panels ---------- */
const IC={fac:'<circle cx="7" cy="7" r="5.5" fill="#C8902A" stroke="#fff" stroke-width="1.5"/>',
 zone:'<path d="M7,1 L12.2,4 L12.2,10 L7,13 L1.8,10 L1.8,4Z" fill="#0F8577"/>',
 port:'<circle cx="7" cy="7" r="6" fill="#1E3A5C"/><path d="M7,3.6V10.5M4.8,6H9.2M3.8,8.2C4.4,10 5.6,10.8 7,10.8C8.4,10.8 9.6,10 10.2,8.2" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>',
 road:'<path d="M1,11 C4,9 6,5 13,3" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M1,11 C4,9 6,5 13,3" fill="none" stroke="#B8653A" stroke-width="2" stroke-linecap="round"/>',
 route:'<path d="M1,11 C5,11 8,3 13,3" fill="none" stroke="#E2502F" stroke-width="2.2" stroke-dasharray="2 2.5" stroke-linecap="round"/><circle cx="13" cy="3" r="1.8" fill="#E2502F"/>'};
const icon=k=>`<svg viewBox="0 0 14 14" aria-hidden="true">${IC[k]}</svg>`;
const VIEWS=[["egypt","Egypt"],["delta","Delta & Canal"],["world","Egypt to the world"]];
const LAYERS=[["fac","Factories"],["zone","Industrial zones"],["port","Ports"],["road","Main roads"],["route","Routes to market"]];
function layerCount(k){return k==="fac"?fmt(total()):k==="zone"?ZN.filter(z=>zoneCount(z)>0).length:k==="port"?PN.length:k==="road"?Object.keys(D.roads).length:D.routes.length}
function renderBar(){$("#lbar").innerHTML=LAYERS.map(([k,n])=>`<button type="button" class="lb" data-l="${k}" aria-pressed="${!!S.layers[k]}"><span class="sw" style="background:${S.layers[k]?COL[k]+"22":"#EFEBE3"}">${icon(k)}</span><span class="lt">${esc(T(n))}</span><em>${layerCount(k)}</em></button>`).join("")}
function renderKpis(){const t=total(),gs=GOVS.filter(g=>govCount(g)>0).length,zt=ZN.reduce((a,z)=>a+zoneCount(z),0);const top=GOVS.slice().sort((a,b)=>govCount(b)-govCount(a))[0];
  $("#kpis").innerHTML=`<div class="kpi${S.layers.fac?"":" off"}"><b data-n="${t}">${fmt(t)}</b><small><i style="background:${COL.fac}"></i>${esc(T(S.sector?"Factories in this sector":"Factories on the map"))}</small></div>
  <div class="kpi${S.layers.zone?"":" off"}"><b>${fmt(zt)}</b><small><i style="background:${COL.zone}"></i>${esc(T("In the 6 main industrial zones"))}</small></div>
  <div class="kpi${S.layers.fac?"":" off"}"><b>${gs}</b><small>${esc(T("Governorates with factories"))}</small></div>
  <div class="kpi"><b style="font-size:16px;line-height:1.35">${esc(top)}</b><small>${esc(T("Biggest cluster"))} · ${t?Math.round(govCount(top)/t*100):0}%</small></div>`}
const SGRP=[["Consumer goods",["Textiles & Apparel","Leather & Footwear","Food & Beverages","Furniture & Wood","Pharma, Medical & Cosmetics","Packaging","Paper, Printing & Advertising"]],["Materials & chemicals",["Chemicals","Plastics & Rubber","Glass & Ceramics","Building Materials & Construction","Agrochemicals & Animal Feed","Petroleum, Gas & Energy"]],["Engineering & electrical",["Metals & Metal Products","Machinery & Equipment","Electrical & Electronics","Automotive & Transport","HVAC & Refrigeration"]],["Services & other",["Business & Industrial Services","Safety, Security & Fire","Water & Environment"]]];
function renderSectors(){const q=($("#sq").value||"").trim().toLowerCase();const all=GOVS.reduce((a,g)=>a+SECT.reduce((b,s)=>b+(D.sectors[s][g]||0),0),0);
  const list=SECT.map(s=>[s,sectorTotal(s)]).sort((a,b)=>b[1]-a[1]);const mx=list[0][1];const tot={};list.forEach(([s,c])=>tot[s]=c);
  const grp=SGRP.map(g=>[g[0],g[1].filter(s=>SECT.includes(s))]);const known=new Set(grp.flatMap(g=>g[1]));const rest=SECT.filter(s=>!known.has(s));if(rest.length)grp[grp.length-1][1].push(...rest);
  const row=(s,c,lab)=>`<button type="button" class="so" data-s="${esc(s)}" aria-pressed="${S.sector===s}" aria-selected="${S.sector===s}"><span>${esc(lab)}</span><em>${fmt(c)}</em><u style="--w:${(c/(s?mx:all)*100).toFixed(1)}%"></u></button>`;
  const hit=s=>!q||s.toLowerCase().includes(q)||T(s).toLowerCase().includes(q);
  const body=grp.map(([g,ss])=>{const f=ss.filter(hit).sort((x,y)=>tot[y]-tot[x]);return f.length?`<div class="sg"><h3>${esc(T(g))}</h3>${f.map(s=>row(s,tot[s],T(s))).join("")}</div>`:""}).join("");
  $("#sgroups").innerHTML=(q?"":`<div class="sm-all">${row("",all,T("All sectors"))}</div>`)+(body||`<p class="note" style="padding:8px">${esc(T("No sector matches your search."))}</p>`);
  $("#smsub").textContent=T("{0} sectors, sorted by number of factories").replace("{0}",SECT.length);
  $("#scur").textContent=S.sector?T(S.sector):T("All sectors");$("#scnt").textContent=fmt(S.sector?tot[S.sector]:all);
  const quick=list.slice(0,5).map(x=>x[0]);if(S.sector&&!quick.includes(S.sector))quick.unshift(S.sector);
  $("#squick").innerHTML=quick.map(s=>`<button type="button" class="sq" data-s="${esc(s)}" aria-pressed="${S.sector===s}">${esc(T(s))}<em>${fmt(tot[s])}</em></button>`).join("");
  $("#sall2t").textContent=T("See all {0} sectors").replace("{0}",SECT.length)}
function openMega(o){const m=$("#smega");if(o){m.hidden=false;$("#sopen").setAttribute("aria-expanded","true");renderSectors();setTimeout(()=>$("#sq").focus(),30)}else if(!m.hidden){m.hidden=true;$("#sopen").setAttribute("aria-expanded","false");$("#sq").value="";$("#sopen").focus()}}
function renderLegend(){const it=[];
  if(S.layers.fac)it.push(`<span class="lg">${icon("fac")}${esc(T("Factories by governorate (circle size = count)"))}</span><span class="lg dens"><i></i>${esc(T("Factory density"))}</span>`);
  if(S.layers.zone)it.push(`<span class="lg">${icon("zone")}${esc(T("Industrial zone"))}</span><span class="lg"><svg viewBox="0 0 22 16"><rect x="2" y="3" width="18" height="10" rx="2" fill="url(#hatch)" stroke="#0F8577" stroke-dasharray="3 2"/></svg>${esc(T("Suez Canal Economic Zone"))}</span>`);
  if(S.layers.port)it.push(`<span class="lg">${icon("port")}${esc(T("Sea port"))}</span>`);
  if(S.layers.road)it.push(`<span class="lg">${icon("road")}${esc(T("Main road"))}</span>`);
  if(S.layers.route)it.push(`<span class="lg">${icon("route")}${esc(T("Route to market"))}</span>`);
  $("#legend").innerHTML=it.join("")||`<span class="lg">${esc(T("Turn on a layer to see it on the map."))}</span>`;$("#legend").hidden=false}
function renderView(){$("#vsw").innerHTML=VIEWS.map(([k,n])=>`<button type="button" data-v="${k}" aria-pressed="${S.view===k}">${esc(T(n))}</button>`).join("")}
function renderGsel(){$("#gsel").innerHTML=`<option value="">${esc(T("Choose"))}</option>`+GOVS.slice().sort().map(g=>`<option value="${esc(g)}"${S.sel&&S.sel.id===g?" selected":""}>${esc(g)}</option>`).join("")}

const XB=()=>`<button type="button" class="c-x" id="cx" aria-label="${esc(T("Close"))}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
const bar=(lab,c,mx,attr="",col="")=>`<${attr?"button type=\"button\"":"div"} class="bar" ${attr}><span>${esc(lab)}</span><em>${fmt(c)}</em><u style="--w:${mx?(c/mx*100).toFixed(1):0}%${col?";--c:"+col:""}"></u></${attr?"button":"div"}>`;
const routeRow=r=>`<button type="button" class="rt${S.route===r.id?" on":""}" data-route="${r.id}"><i><svg viewBox="0 0 24 24">${r.mode==="road"?'<path d="M3 16h13V7H3zM16 10h3l2 3v3h-5"/><circle cx="7" cy="17" r="2"/><circle cx="18" cy="17" r="2"/>':'<path d="M3 17l2 3h14l2-3M5 17V11h14v6M12 4v7M8 8h8"/>'}</svg></i><span><b>${esc(r.to)}</b><small>${esc(r.city)} · ${esc(T("from"))} ${esc(r.from)}</small></span><em>${esc(days(r))}</em></button>`;
const secLab=()=>S.sector?T(S.sector):T("All sectors");
function renderCard(){const c=$("#card"),t=total();let h="";
  if(!S.sel){const ranked=GOVS.map(g=>[g,govCount(g)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);const mx=ranked.length?ranked[0][1]:1;const zs=ZN.map(z=>[z,zoneCount(z)]).sort((a,b)=>b[1]-a[1]);const zmx=Math.max(1,zs[0][1]);
    h=`<div class="c-eye"><i style="background:${COL.fac}"></i>${esc(T("Egypt overview"))}</div><h2 class="c-t">${esc(secLab())}</h2>
    <div class="big"><b>${fmt(t)}</b><span>${esc(T("factories"))}</span></div>
    <p class="c-s">${esc(T("Tap a circle, zone or port on the map to see its numbers, nearest port and routes to market."))}</p>
    <div class="c-h">${esc(T("Top governorates"))}</div><div class="bars">${ranked.slice(0,8).map(([g,n])=>bar(g,n,mx,`data-gov="${esc(g)}"`)).join("")}</div>
    <div class="c-h">${esc(T("Industrial zones"))}</div><div class="bars">${zs.map(([z,n])=>bar(z,n,zmx,`data-zone="${esc(z)}"`,"linear-gradient(90deg,#9BD5CC,#0F8577)")).join("")}</div>
    <div class="c-h">${esc(T("Factories by nearest port"))}</div><div class="bars">${PN.map(p=>[p,portCount(p)]).sort((a,b)=>b[1]-a[1]).map(([p,n],i,a)=>bar(p,n,a[0][1],`data-port="${esc(p)}"`,"linear-gradient(90deg,#B9C8D9,#1E3A5C)")).join("")}</div>`}
  else if(S.sel.t==="gov"){const g=S.sel.id,G=D.gov[g],n=govCount(g),rank=GOVS.map(govCount).filter(v=>v>n).length+1;
    const mix=SECT.map(s=>[s,D.sectors[s][g]||0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);const all=mix.reduce((a,x)=>a+x[1],0);
    h=`${XB()}<div class="c-eye"><i style="background:${COL.fac}"></i>${esc(T("Governorate"))}</div><h2 class="c-t">${esc(g)}</h2>
    <div class="big"><b>${fmt(n)}</b><span>${esc(T("factories"))} · ${esc(secLab())}</span></div>
    <div class="chips"><span class="chip g">${t?(n/t*100).toFixed(1):0}% ${esc(T("of Egypt"))}</span><span class="chip">${esc(T("Rank"))} ${rank} / ${GOVS.length}</span></div>
    <div class="c-h">${esc(T("Nearest sea port"))}</div>
    <div class="facts"><div class="fact"><b>${esc(G.port)}</b><small>${esc(T("Nearest port"))}</small></div><div class="fact"><b>≈ ${G.km} km</b><small>${esc(hrs(G.km))} ${esc(T("by truck"))}</small></div></div>
    ${G.zones.length?`<div class="c-h">${esc(T("Industrial zones here"))}</div><div class="bars">${G.zones.map(z=>bar(z,zoneCount(z),Math.max(1,zoneCount(z)),`data-zone="${esc(z)}"`,"linear-gradient(90deg,#9BD5CC,#0F8577)")).join("")}</div>`:""}
    <div class="c-h">${esc(T("Sector mix (all sectors)"))}</div><div class="bars">${mix.slice(0,6).map(([s,v])=>bar(T(s),v,mix[0][1],`data-s="${esc(s)}"`)).join("")}</div>
    <div class="c-h">${esc(T("Routes to market from"))} ${esc(G.port)}</div><div class="rlist">${routesFrom(G.port).map(routeRow).join("")||`<p class="c-s">${esc(T("Exports from here usually go through Alexandria or Ain Sokhna."))}</p>`}</div>
    <div class="c-cta"><a class="btn btn-primary" href="index.html#quote">${esc(T("Send Your Request"))}</a></div>`}
  else if(S.sel.t==="zone"){const z=S.sel.id,Z=D.zones[z],n=zoneCount(z);const mix=Object.keys(D.zdata).map(s=>[s,D.zdata[s][z]||0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
    h=`${XB()}<div class="c-eye"><i style="background:${COL.zone};border-radius:2px"></i>${esc(T("Industrial zone"))}</div><h2 class="c-t">${esc(z)}</h2>
    <div class="big"><b>${fmt(n)}</b><span>${esc(T("factories"))} · ${esc(secLab())}</span></div>
    <div class="chips"><span class="chip t">${esc(Z.gov)}</span><span class="chip n">${esc(Z.port)} ≈ ${Z.km} km</span></div>
    <div class="c-h">${esc(T("Top sectors in this zone"))}</div><div class="bars">${mix.slice(0,7).map(([s,v])=>bar(T(s),v,mix[0][1],`data-s="${esc(s)}"`,"linear-gradient(90deg,#9BD5CC,#0F8577)")).join("")}</div>
    <div class="c-h">${esc(T("Routes to market from"))} ${esc(Z.port)}</div><div class="rlist">${routesFrom(Z.port).map(routeRow).join("")}</div>`}
  else if(S.sel.t==="port"){const p=S.sel.id,cg=catch_(p).map(g=>[g,govCount(g)]).sort((a,b)=>b[1]-a[1]),n=cg.reduce((a,x)=>a+x[1],0);
    h=`${XB()}<div class="c-eye"><i style="background:${COL.port}"></i>${esc(T("Sea port"))}</div><h2 class="c-t">${esc(p)}</h2>
    <div class="big"><b>${fmt(n)}</b><span>${esc(T("factories have this as their nearest port"))}</span></div>
    <div class="chips"><span class="chip n">${cg.length} ${esc(T("governorates"))}</span><span class="chip r">${routesFrom(p).length} ${esc(T("routes"))}</span><span class="chip">${esc(secLab())}</span></div>
    <div class="c-h">${esc(T("Routes to market"))}</div><div class="rlist">${routesFrom(p).map(routeRow).join("")||`<p class="c-s">${esc(T("No main route drawn from this port yet."))}</p>`}</div>
    <div class="c-h">${esc(T("Governorates served"))}</div><div class="bars">${cg.slice(0,10).map(([g,v])=>bar(g,v,Math.max(1,cg[0][1]),`data-gov="${esc(g)}"`,"linear-gradient(90deg,#B9C8D9,#1E3A5C)")).join("")}</div>`}
  else if(S.sel.t==="route"){const r=D.routes.find(x=>x.id===S.sel.id),fc=portCount(r.from);
    h=`${XB()}<div class="c-eye"><i style="background:${COL.route}"></i>${esc(T("Route to market"))}</div><h2 class="c-t">${esc(r.to)}</h2>
    <div class="big"><b>≈ ${esc(LR(r.days))}</b><span>${esc(T(r.mode==="road"?"days by road":"days by sea"))}</span></div>
    <div class="chips"><span class="chip r">${esc(r.city)}</span><span class="chip n">${esc(T("from"))} ${esc(r.from)}</span></div>
    <div class="facts" style="margin-top:12px"><div class="fact"><b>${fmt(fc)}</b><small>${esc(T("factories near"))} ${esc(r.from)} · ${esc(secLab())}</small></div><div class="fact"><b>${routesFrom(r.from).length}</b><small>${esc(T("routes from this port"))}</small></div></div>
    <div class="c-h">${esc(T("Other routes from"))} ${esc(r.from)}</div><div class="rlist">${routesFrom(r.from).filter(x=>x.id!==r.id).map(routeRow).join("")}</div>
    <p class="note">${esc(T("Typical time, port to port. Your exact time is confirmed in your offer."))}</p>`}
  c.innerHTML=h;c.scrollTop=0;if(window.innerWidth>860)c.style.display="";
}

/* ---------- actions ---------- */
function renderAll(){renderBar();renderKpis();renderSectors();renderLegend();renderView();renderGsel();paintBubbles();paintLayers();renderCard();apply()}
function select(sel,fly){S.sel=sel;S.route=sel&&sel.t==="route"?sel.id:null;
  if(sel&&sel.t==="route"){S.layers.route=1;if(S.view!=="world"){S.view="world";fly=0;animateTo(fitBox(D.world))}}
  paintBubbles();paintLayers();renderCard();renderGsel();renderBar();renderLegend();apply();
  if(fly&&sel){let p=sel.t==="gov"?[D.gov[sel.id].x,D.gov[sel.id].y]:sel.t==="zone"?[D.zones[sel.id].x,D.zones[sel.id].y]:sel.t==="port"?D.ports[sel.id]:null;
    if(p){if(S.view==="world"){S.view="delta";renderView()}const t=fitBox(egBox());const kk=Math.max(K(),cw/t.w*1.6),w=cw/kk,h=ch/kk,pp=pads();const ox=((pp.l-pp.r)/2)/kk,oy=((pp.t-pp.b)/2)/kk;animateTo({x:p[0]-w/2-ox,y:p[1]-h/2-oy,w,h},700)}}}
function setSector(s){S.sector=s;paintDensity();renderAll()}
function setView(v){userMoved=1;S.view=v;renderView();paintLayers();animateTo(fitBox(box()))}

$("#lbar").addEventListener("click",e=>{const b=e.target.closest("[data-l]");if(!b)return;const k=b.dataset.l;S.layers[k]=S.layers[k]?0:1;
  if(k==="route"&&S.layers.route&&S.view==="egypt"&&!S.sel)setView("world");if(k==="route"&&!S.layers.route&&S.route){S.route=null;if(S.sel&&S.sel.t==="route")S.sel=null}
  renderAll()});
$("#sgroups").addEventListener("click",e=>{const b=e.target.closest("[data-s]");if(b){setSector(b.dataset.s);openMega(0)}});$("#squick").addEventListener("click",e=>{const b=e.target.closest("[data-s]");if(b)setSector(b.dataset.s===S.sector?"":b.dataset.s)});$("#sopen").onclick=()=>openMega($("#smega").hidden);$("#sopen2").onclick=()=>openMega(1);$("#smx").onclick=()=>openMega(0);
$("#sall").onclick=()=>{$("#sq").value="";setSector("")};
$("#sq").addEventListener("input",renderSectors);
$("#gsel").addEventListener("change",e=>{if(e.target.value)select({t:"gov",id:e.target.value},1)});
$("#vsw").addEventListener("click",e=>{const b=e.target.closest("[data-v]");if(b)setView(b.dataset.v)});
$("#card").addEventListener("click",e=>{if(e.target.closest("#cx")){select(null);return}
  const b=e.target.closest("[data-gov],[data-zone],[data-port],[data-route],[data-s]");if(!b)return;
  if(b.dataset.s!==undefined){setSector(b.dataset.s);return}
  if(b.dataset.gov)select({t:"gov",id:b.dataset.gov},1);else if(b.dataset.zone)select({t:"zone",id:b.dataset.zone},1);else if(b.dataset.port)select({t:"port",id:b.dataset.port},1);else if(b.dataset.route)select({t:"route",id:b.dataset.route})});
$("#zin").onclick=()=>zoomAt(1.5,cw/2,ch/2);$("#zout").onclick=()=>zoomAt(1/1.5,cw/2,ch/2);$("#zfit").onclick=()=>animateTo(fitBox(box()),600);
addEventListener("keydown",e=>{if(e.key!=="Escape")return;if(!$("#smega").hidden){openMega(0);return}if(S.sel)select(null)});

/* map pointer: pan, pinch, click, hover */
let userMoved=0;const pts=new Map();let moved=0,start=null,pinch=null;
svg.addEventListener("pointerdown",e=>{userMoved=1;svg.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=0;start={x:e.clientX,y:e.clientY,vb:{...vb}};
  if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),vb:{...vb}}}});
svg.addEventListener("pointermove",e=>{if(pts.has(e.pointerId)){pts.set(e.pointerId,[e.clientX,e.clientY]);const r=svg.getBoundingClientRect();
    if(pts.size===2&&pinch){const [a,b]=[...pts.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);const f=d/pinch.d;vb={...pinch.vb};zoomAt(f,(a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top);moved=9;return}
    const dx=e.clientX-start.x,dy=e.clientY-start.y;if(Math.abs(dx)+Math.abs(dy)>4){moved=Math.max(moved,Math.abs(dx)+Math.abs(dy));svg.classList.add("drag");tip.hidden=true;
      setVB({x:start.vb.x-dx/cw*vb.w,y:start.vb.y-dy/ch*vb.h,w:vb.w,h:vb.h})}return}
  hover(e)});
const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null;svg.classList.remove("drag");
  if(e.type==="pointerup"&&moved<5){const m=e.target.closest(".mk,.rg,.road-g");if(!m){if(S.sel)select(null);return}
    if(m.dataset.gov)select({t:"gov",id:m.dataset.gov});else if(m.dataset.zone)select({t:"zone",id:m.dataset.zone});else if(m.dataset.port)select({t:"port",id:m.dataset.port});else if(m.dataset.route)select({t:"route",id:m.dataset.route})}
  if(pts.size===1){const [p]=[...pts.values()];start={x:p[0],y:p[1],vb:{...vb}}}};
svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",up);
svg.addEventListener("pointerleave",()=>{tip.hidden=true});
svg.addEventListener("wheel",e=>{e.preventDefault();userMoved=1;const r=svg.getBoundingClientRect();zoomAt(Math.exp(-e.deltaY*.0018),e.clientX-r.left,e.clientY-r.top)},{passive:false});
svg.addEventListener("keydown",e=>{const m=e.target.closest(".mk");if(m&&(e.key==="Enter"||e.key===" ")){e.preventDefault();if(m.dataset.gov)select({t:"gov",id:m.dataset.gov},1);else if(m.dataset.zone)select({t:"zone",id:m.dataset.zone},1);else if(m.dataset.port)select({t:"port",id:m.dataset.port},1)}});
function hover(e){const m=e.target.closest(".mk,.rg,.road-g");if(!m){tip.hidden=true;return}let h="";
  if(m.dataset.gov){const g=m.dataset.gov;h=`<b>${esc(g)}</b>${fmt(govCount(g))} ${esc(T("factories"))} <span>· ${esc(secLab())}</span>`}
  else if(m.dataset.zone){const z=m.dataset.zone;h=`<b>${esc(z)}</b>${fmt(zoneCount(z))} ${esc(T("factories"))} <span>· ${esc(T("Industrial zone"))}</span>`}
  else if(m.dataset.port){const p=m.dataset.port;h=`<b>${esc(p)} ${esc(T("port"))}</b>${fmt(portCount(p))} ${esc(T("factories nearby"))} <span>· ${routesFrom(p).length} ${esc(T("routes"))}</span>`}
  else if(m.dataset.route){const r=D.routes.find(x=>x.id===m.dataset.route);h=`<b>${esc(r.from)} → ${esc(r.city)}</b>≈ ${esc(days(r))}`}
  else if(m.dataset.road){h=`<b>${esc(m.dataset.road)}</b><span>${esc(T("Main road"))}</span>`}
  const r=wrap.getBoundingClientRect();tip.innerHTML=h;tip.hidden=false;tip.style.left=(e.clientX-r.left)+"px";tip.style.top=(e.clientY-r.top)+"px"}

/* ---------- start ---------- */
function intro(){if(RM)return;
  nileEls.forEach(n=>{n.style.opacity=0;n.style.transition="opacity 1.2s ease .2s"});
  dotEls.forEach((e,i)=>{e.style.opacity=0;e.style.transition=`opacity .6s ease ${((STEPS-i)*40)|0}ms`});
  [L.fac,L.zone,L.port].forEach((g,i)=>{g.style.opacity=0;g.style.transition=`opacity .8s ease ${0.9+i*.25}s`});
  requestAnimationFrame(()=>requestAnimationFrame(()=>{dotEls.forEach(e=>e.style.opacity=1);nileEls.forEach(n=>n.style.opacity=1);[L.fac,L.zone,L.port].forEach(g=>g.style.opacity=1)}))}
paintDensity();
cw=wrap.clientWidth;ch=wrap.clientHeight;S.view=RM?"delta":"egypt";setVB(fitBox(box()));
renderAll();intro();
if(!RM)setTimeout(()=>{if(S.view==="egypt"&&!S.sel&&!userMoved){S.view="delta";renderView();animateTo(fitBox(box()),1600)}},2300);
if(!RM)requestAnimationFrame(tick);else{for(const id in R)R[id].dots.forEach(d=>d.style.display="none")}
let rz=0;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{const k0=K();const cx=vb.x+vb.w/2,cy=vb.y+vb.h/2;cw=wrap.clientWidth;ch=wrap.clientHeight;setVB(fitBox(box()))},120)});
addEventListener("pt:lang",()=>{renderAll()});
})();
