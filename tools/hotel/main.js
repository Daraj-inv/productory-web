<script>
(function(){
const T=s=>window.PT?PT(s):s,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const IM=window.HHIMG||{};
const RM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const SEC=[
 {k:"bed",n:"Bed linen and bedding",img:"bed",alt:"White sateen bedding with a blue embroidered border and a blue jacquard bed runner",p:"Sheets, duvet covers and pillowcases in long-staple cotton, plus duvets, pillows and mattress protectors, made for daily hotel laundry.",pr:["Percale and sateen sheet sets","Duvet covers with embroidered borders","Pillows, duvets and mattress protectors"],s:[["Typical specs","Percale and sateen, 250 to 600 thread count"],["Branding","Embroidery, jacquard runners, woven labels"]]},
 {k:"bath",n:"Bath and pool towels",img:"bath",alt:"Stack of white towels with coral and green jacquard borders on a stone block",p:"Bath sheets, towels, hand towels, face cloths and bath mats in thick cotton terry, plus pool and beach towels.",pr:["Bath, hand and face towels","Heavy bath mats","Pool and beach towels"],s:[["Typical specs","Cotton terry, 500 to 700 gsm"],["Branding","Woven jacquard borders, embroidered logos"]]},
 {k:"amen",n:"Guest amenities",img:"amen",alt:"Branded shampoo, conditioner, body wash and hand wash bottles on a green marble tray",p:"Shampoo, conditioner, shower gel and lotion in your own bottles and fragrance: refillable dispensers, bulk refills, or small bottles where they are still allowed.",pr:["Refillable pump dispensers","Bulk refill cans","Soap bars in printed wraps"],s:[["Formats","Dispensers of 300 to 500 ml, refills in litres"],["Branding","Printed labels, your fragrance and colours"]]},
 {k:"robe",n:"Robes, slippers and dry amenities",img:"robe",alt:"White waffle bathrobe with navy piping, embroidered slippers, a printed sleeve and a green laundry bag",p:"Bathrobes, slippers and laundry bags, plus dental, shaving and vanity kits in printed boxes and paper sleeves.",pr:["Waffle and velour bathrobes","Closed-toe slippers","Dental, shaving and vanity kits"],s:[["Typical specs","Waffle and terry robes, cotton and velour slippers"],["Branding","Embroidery, printed sleeves and boxes"]]},
 {k:"inroom",n:"In-room accessories",img:"inroom",alt:"Matching green leatherette tray, tissue box, bin, key-card holder and door hanger with a debossed monogram",p:"Leatherette trays, tissue boxes, bins, key-card holders and door hangers that match, plus wooden hangers and printed room directories.",pr:["Trays and tissue box covers","Waste bins and key-card holders","Door hangers and room directories"],s:[["Materials","Leatherette, leather, wood, printed board"],["Branding","Debossed monograms, contrast stitching"]]},
 {k:"table",n:"Tableware and table linen",img:"table",alt:"Porcelain plates with a gold rim, an olive cup, etched glasses, an olive napkin and a menu cover on a terracotta tablecloth",p:"Porcelain plates and cups, glassware, cutlery, tablecloths, napkins and menu covers for hotel restaurants, cafés and banquets.",pr:["Porcelain dinner and coffee sets","Etched glassware","Table linen and menu covers"],s:[["Materials","Hotel porcelain, glass, cotton and linen blends"],["Branding","Gold or colour bands, logo marks, etching"]]},
 {k:"uni",n:"Staff uniforms",img:"uniform",alt:"Folded navy blazer, white chef jacket, sage housekeeping tunic and navy apron with an embroidered monogram",p:"Front office, housekeeping, kitchen, restaurant, spa and security uniforms, built for daily wear and washing.",pr:["Front office suits and blazers","Chef jackets and aprons","Housekeeping tunics"],s:[["Typical specs","Poly-cotton, twill and suiting fabrics"],["Extras","Logo embroidery, size kits, top-ups"]]},
 {k:"house",n:"Housekeeping supplies",img:"house",alt:"Teal printed tissue boxes, wrapped toilet rolls, cleaning bottles and a laundry bag on an oak shelf",p:"Tissue boxes, toilet rolls, cleaning liquids, bin liners and laundry bags: the items every hotel reorders each month.",pr:["Facial tissue and toilet rolls","Cleaning liquids for glass, floors and surfaces","Bin liners and laundry bags"],s:[["Packs","Retail boxes, bulk cartons, refill cans"],["Branding","Printed tissue boxes and labels"]]},
 {k:"spa",n:"Spa and wellness",img:"spa",alt:"Olive treatment bed linen with rolled towels, amber massage oil bottles and a bowl of salt scrub",p:"Treatment bed linen, face-cradle covers, spa towels and robes, massage oils and scrubs in your own spa brand.",pr:["Treatment sheets and cradle covers","Spa towels and robes","Massage oils and body scrubs"],s:[["Typical specs","Brushed cotton, terry, glass bottles"],["Branding","Embroidery, printed labels and boxes"]]}
];
const COMMON=[["Sample","5 to 14 days"],["Minimum order","Confirmed in your offer"]];
let SI=0;
function renderX(fade){
 const s=SEC[SI];
 $("#tx-xlist").innerHTML=SEC.map((x,i)=>`<button type="button" role="tab" id="tx-xt${i}" aria-controls="tx-xpanel" aria-selected="${i===SI}" tabindex="${i===SI?0:-1}" data-i="${i}"><i data-noi18n>${String(i+1).padStart(2,"0")}</i>${esc(T(x.n))}</button>`).join("");
 $("#tx-xpanel").setAttribute("aria-labelledby","tx-xt"+SI);
 const im=$("#tx-ximg");
 const set=()=>{im.src=IM[s.img]||im.src;im.alt=T(s.alt);im.classList.remove("fade")};
 if(fade&&!RM()){im.classList.add("fade");setTimeout(set,180)}else set();
 $("#tx-xh").textContent=T(s.n);$("#tx-xp").textContent=T(s.p);
 $("#tx-xprod").innerHTML=s.pr.map(p=>`<li>${esc(T(p))}</li>`).join("");
 $("#tx-xspec").innerHTML=s.s.concat(COMMON).map(([k,v])=>`<div><dt>${esc(T(k))}</dt><dd>${esc(T(v))}</dd></div>`).join("");
 $("#tx-xgo").dataset.sec=s.k;
}
$("#tx-xlist").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(!b)return;SI=+b.dataset.i;renderX(true);$("#tx-xt"+SI).focus()});
$("#tx-xlist").addEventListener("keydown",e=>{const k=e.key,rtl=document.dir==="rtl";let d=0;if(k==="ArrowDown"||k===(rtl?"ArrowLeft":"ArrowRight"))d=1;if(k==="ArrowUp"||k===(rtl?"ArrowRight":"ArrowLeft"))d=-1;if(!d)return;e.preventDefault();SI=(SI+d+SEC.length)%SEC.length;renderX(true);$("#tx-xt"+SI).focus()});

/* tap the room */
const SPOTS=[
 {x:11,y:43,n:"Sheets and pillowcases",d:"Crisp hotel bed linen with your monogram embroidered on each pillowcase.",m:"Percale or sateen, 250 to 600 thread count",b:"Embroidered monogram",r:"Through the year, as linen wears",f:0},
 {x:31,y:66,n:"Jacquard bed runner",d:"A runner with your own pattern woven into the cloth, the first thing a guest sees.",m:"Woven jacquard in your colours",b:"Your pattern woven in",r:"Every few years, or at a refresh",f:0},
 {x:34,y:12,n:"Bath towels",d:"Thick cotton terry with a woven border in your pattern.",m:"Cotton terry, 500 to 700 gsm",b:"Jacquard border",r:"Through the year, as towels wear",f:1},
 {x:35,y:28,n:"Refill dispensers",d:"Shampoo, conditioner and body wash in your bottles and your fragrance.",m:"Pump dispensers of 300 to 500 ml, with bulk refills",b:"Your label and fragrance",r:"Refills every month",f:2},
 {x:48,y:58,n:"Waffle bathrobe",d:"A soft robe with your logo and piping in your colour.",m:"Cotton waffle or velour",b:"Embroidered logo and piping",r:"Through the year",f:3},
 {x:46,y:91,n:"Slippers",d:"Closed-toe slippers with your logo on the toe, in a printed sleeve.",m:"Cotton or velour, non-slip sole",b:"Embroidered logo",r:"Every stay",f:3},
 {x:17.5,y:39,n:"Tissue box and key-card holder",d:"Matching leatherette pieces for the bedside and the door.",m:"Leatherette with stitched edges",b:"Debossed monogram",r:"Every few years",f:4},
 {x:74,y:80,n:"Desk tray and notepad",d:"A leatherette tray with a printed notepad and pencil.",m:"Leatherette tray, printed paper",b:"Debossed logo, printed pages",r:"Notepads every stay",f:4},
 {x:91,y:73,n:"Welcome gift box",d:"A rigid box with foil print and ribbon for VIP guests and special stays.",m:"Rigid board with foil print and ribbon",b:"Your colours and foil logo",r:"Seasons and VIP guests",f:-1}
];
let SP=0;
function renderRoom(){
 $("#hh-dots").innerHTML=SPOTS.map((s,i)=>`<button type="button" class="hh-dot" style="left:${s.x}%;top:${s.y}%" data-i="${i}" aria-pressed="${i===SP}" aria-label="${esc(T(s.n))}"></button>`).join("");
 const s=SPOTS[SP];
 const btn=s.f<0?`<a class="btn btn-primary" href="branded-supplies.html">${esc(T("See our Branded Supplies program"))}</a>`:`<a class="btn btn-primary" href="#products" data-fam="${s.f}">${esc(T("See all "+SEC[s.f].n.toLowerCase()))}</a>`;
 $("#hh-rpanel").innerHTML=`<span class="hh-n" data-noi18n>${SP+1} / ${SPOTS.length}</span><h3>${esc(T(s.n))}</h3><p>${esc(T(s.d))}</p><dl><div><dt>${esc(T("Made of"))}</dt><dd>${esc(T(s.m))}</dd></div><div><dt>${esc(T("Your brand"))}</dt><dd>${esc(T(s.b))}</dd></div><div><dt>${esc(T("Hotels reorder"))}</dt><dd>${esc(T(s.r))}</dd></div><div><dt>${esc(T("Sample"))}</dt><dd>${esc(T("5 to 14 days"))}</dd></div></dl>${btn}<div class="hh-rnav"><button type="button" data-step="-1">${esc(T("Previous"))}</button><button type="button" data-step="1">${esc(T("Next"))}</button></div>`;
}
$("#hh-dots").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(!b)return;SP=+b.dataset.i;renderRoom();const nb=$(`#hh-dots [data-i="${SP}"]`);nb&&nb.focus()});
$("#hh-rpanel").addEventListener("click",e=>{const st=e.target.closest("[data-step]");if(st){SP=(SP+(+st.dataset.step)+SPOTS.length)%SPOTS.length;renderRoom();const nb=$(`#hh-rpanel [data-step="${st.dataset.step}"]`);nb&&nb.focus();return}
 const a=e.target.closest("[data-fam]");if(a){SI=+a.dataset.fam;renderX(false)}});

/* trade map + regions */
const P={eg:[32.3,31.26],genoa:[8.9,44.4],valencia:[-0.32,39.45],rotterdam:[4.4,51.9],felixstowe:[1.35,51.96],jeddah:[39.17,21.5],jebelali:[55.03,25.0],dammam:[50.1,26.4],mombasa:[39.66,-4.05],lagos:[3.4,6.45],newyork:[-74,40.7]};
const PN={genoa:"Genoa",valencia:"Valencia",rotterdam:"Rotterdam",felixstowe:"Felixstowe",jeddah:"Jeddah",jebelali:"Jebel Ali",dammam:"Dammam",mombasa:"Mombasa",lagos:"Lagos",newyork:"New York"};
const REG={
 eu:{t:"Europe and UK",d:"0%",ports:["genoa","valencia","rotterdam","felixstowe"],f:[["Agreements","EU–Egypt and UK–Egypt Association Agreements, and EFTA"],["Origin rule","Enough of the making done in Egypt, for example towels woven and sewn here"],["Documents","EUR.1 or EUR-MED certificate"],["Days at sea","Genoa 4 to 6, Valencia 5 to 7, Rotterdam and Felixstowe 10 to 13"],["Others pay","China 12% on linen, porcelain and uniforms. Turkey also 0%"]]},
 gcc:{t:"Gulf and Arab world",d:"0%",ports:["jeddah","jebelali","dammam"],f:[["Agreement","Greater Arab Free Trade Area (GAFTA)"],["Origin rule","At least 40% Arab value added"],["Documents","Arab certificate of origin; SABER for Saudi Arabia"],["Days at sea","Jeddah 2 to 3, Jebel Ali 7 to 10, Dammam 8 to 11"],["Others pay","5% Gulf common tariff, higher on some goods"]]},
 af:{t:"Africa",d:"0%",ports:["mombasa","lagos"],f:[["Agreements","COMESA free trade area; AfCFTA cutting duties step by step"],["Origin rule","Enough value added in Egypt under COMESA rules"],["Documents","COMESA certificate of origin"],["Days at sea","Mombasa 8 to 11, Lagos 18 to 24"],["Others pay","Up to 35% on textiles in East Africa"]]},
 us:{t:"United States",d:"Checked per product",ports:["newyork"],f:[["Agreement","No general free trade agreement for these products"],["Duty","Depends on the HS code and on current US tariffs, which changed often in 2025 and 2026"],["What we do","We confirm the rate for your product before you order"],["Days at sea","New York 14 to 18"]]}
};
let RG="eu",MAPOK=false;
function renderR(){
 $$("#tx-rtabs button").forEach(b=>{const on=b.dataset.r===RG;b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1});
 const r=REG[RG];
 $("#tx-rcard").innerHTML=`<h3>${esc(T(r.t))}</h3><div class="duty"${/%/.test(r.d)?" data-noi18n":""}>${esc(T(r.d))}</div><small>${esc(T(RG==="us"?"Import duty on Egyptian hotel supplies":"Import duty on Egyptian hotel supplies that meet the origin rules"))}</small><dl>${r.f.map(([k,v])=>`<div><dt>${esc(T(k))}</dt><dd>${esc(T(v))}</dd></div>`).join("")}</dl>`;
 $$("#tx-map [data-p]").forEach(el=>el.classList.toggle("on",r.ports.includes(el.dataset.p)));
}
$("#tx-rtabs").addEventListener("click",e=>{const b=e.target.closest("[data-r]");if(b){RG=b.dataset.r;renderR()}});
$("#tx-rtabs").addEventListener("keydown",e=>{const ks=Object.keys(REG),rtl=document.dir==="rtl";let d=0;if(e.key===(rtl?"ArrowLeft":"ArrowRight"))d=1;if(e.key===(rtl?"ArrowRight":"ArrowLeft"))d=-1;if(!d)return;e.preventDefault();RG=ks[(ks.indexOf(RG)+d+ks.length)%ks.length];renderR();$(`#tx-rtabs [data-r=${RG}]`).focus()});
function drawMap(land){
 const svg=$("#tx-map"),W=960,H=520;
 const proj=d3.geoMercator().fitExtent([[60,50],[W-110,H-40]],{type:"MultiPoint",coordinates:Object.values(P)});
 const path=d3.geoPath(proj);
 const e=proj(P.eg);let h=`<path class="land" d="${path(land)}"/>`;
 const lab={jebelali:[6,-8],dammam:[6,-8],jeddah:[-8,14,"end"],felixstowe:[-8,-4,"end"],rotterdam:[8,4],genoa:[6,4],valencia:[-6,12,"end"],mombasa:[6,4],lagos:[-6,4,"end"],newyork:[6,-6]};
 Object.keys(PN).forEach(k=>{const p=proj(P[k]);const mx=(e[0]+p[0])/2,my=(e[1]+p[1])/2-Math.hypot(p[0]-e[0],p[1]-e[1])*.22;
  h+=`<path class="rt" data-p="${k}" d="M${e[0].toFixed(1)},${e[1].toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${p[0].toFixed(1)},${p[1].toFixed(1)}"/>`});
 Object.keys(PN).forEach(k=>{const p=proj(P[k]),l=lab[k]||[6,4];h+=`<circle class="pt" data-p="${k}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5"/><text data-p="${k}" x="${(p[0]+l[0]).toFixed(1)}" y="${(p[1]+l[1]).toFixed(1)}"${l[2]?` text-anchor="end"`:""}>${esc(T(PN[k]))}</text>`});
 h+=`<circle class="eg" cx="${e[0].toFixed(1)}" cy="${e[1].toFixed(1)}" r="7"/><text class="eglab" x="${(e[0]+10).toFixed(1)}" y="${(e[1]+16).toFixed(1)}">${esc(T("Egypt"))}</text>`;
 svg.innerHTML=h;MAPOK=true;renderR();
}
let LAND=null;
fetch("lib/land-110m.json").then(r=>r.json()).then(t=>{LAND=topojson.feature(t,t.objects.land);drawMap(LAND)}).catch(()=>{$("#tx-map").closest(".tx-map").style.display="none"});

/* calculator: published MFN rates vs 0% for Egyptian origin; null = checked per product */
const EUR={cn:12,tr:0},EU0={cn:0,tr:0},G5={cn:5,tr:5},K35={cn:35,tr:35};
const DUTY={
 linen:{eun:EUR,eus:EUR,uk:EUR,sa:G5,ae:G5,ke:K35},
 porc:{eun:EUR,eus:EUR,uk:EUR,sa:G5,ae:G5,ke:null},
 uni:{eun:EUR,eus:EUR,uk:EUR,sa:G5,ae:G5,ke:K35},
 amen:{eun:EU0,eus:EU0,uk:EU0,sa:G5,ae:G5,ke:null}
};
const DAYS={eun:{eg:[10,14],cn:[30,40],tr:[11,15]},eus:{eg:[4,7],cn:[26,35],tr:[5,8]},uk:{eg:[10,13],cn:[30,38],tr:[11,14]},sa:{eg:[2,3],cn:[18,24],tr:[7,10]},ae:{eg:[7,10],cn:[14,20],tr:[13,17]},ke:{eg:[8,11],cn:[20,26],tr:[15,19]}};
const ON={cn:"China",tr:"Turkey"};
const usd=n=>"US$"+Math.round(n).toLocaleString("en-US");
const rng=a=>a[0]+"–"+a[1];
const FN_EXP="Duty is charged on the landed value, so the real amount is a little higher than shown. Egypt's 0% applies when the product meets the origin rules. Sea times are typical port-to-port ranges and depend on the shipping line.";
const FN_EG="VAT applies to local and imported goods alike, so it is not counted here. Enter everything else you paid on your last import: customs duty, fees and clearance.";
function calc(){
 const pd=$("#c-pd").value,mk=$("#c-mk").value,or=$("#c-or").value,pr=parseFloat($("#c-pr").value),q=parseFloat($("#c-q").value);
 const eg=mk==="eg";$("#c-egw").hidden=!eg;
 const egp=parseFloat($("#c-eg").value);
 const badPQ=!(pr>0)||!(q>0),badEg=eg&&!(egp>=0&&egp<=300&&$("#c-eg").value!=="");
 $("#c-err").hidden=!(badPQ||badEg);
 $("#c-err").textContent=T(badPQ?"Enter a price and a quantity above zero.":"Enter the duty and fees from your last import, in %.");
 $("#c-fn").textContent=T(eg?FN_EG:FN_EXP);
 $("#c-r1l").textContent=T(eg?"Duty and fees you pay today":"Import duty you pay today");
 $("#c-r2").textContent=eg?T("No import duty"):"0%";
 let r=null,ask=false;
 if(eg)r=badEg?null:egp;else{const t=DUTY[pd][mk];if(t)r=t[or];else ask=true}
 const ok=!badPQ&&r!=null;
 $("#c-r1").textContent=ask?T("Ask us"):r==null?"–":(mk==="ke"?T("up to "+r+"%"):r+"%");
 const d1=ok?pr*q*r/100:0;
 $("#c-d1").textContent=ok?usd(d1):"–";$("#c-sv").textContent=ok?usd(d1):"–";
 if(eg){
  $("#c-del").textContent=T("Delivery inside Egypt");$("#c-de").textContent=T("1 to 2 days");
  $("#c-dol").textContent=T("Shipping from "+ON[or]);$("#c-do").textContent=T("Weeks, plus customs");
 }else{
  const de=DAYS[mk].eg,dd=DAYS[mk][or];
  $("#c-del").textContent=T("Days at sea from Egypt");$("#c-de").textContent=rng(de);
  $("#c-dol").textContent=T("Days at sea from "+ON[or]);$("#c-do").textContent=rng(dd);
 }
 let m="";
 if(eg){if(ok)m=T("Buying locally removes import duty and port clearance, and you can top up stock in days instead of weeks.")}
 else if(ask)m=T("We check the duty for this product in Kenya before you order.");
 else if(!badPQ){
  const de=DAYS[mk].eg,dd=DAYS[mk][or],fewer=Math.round((dd[0]+dd[1])/2-(de[0]+de[1])/2);
  if(r===0)m=fewer>1?T("Same 0% duty as Egypt here. Egypt's edge is about "+fewer+" fewer days at sea and our guarantees."):fewer===1?T("Same 0% duty as Egypt here. Egypt's edge is a shorter trip at sea and our guarantees."):T("Same 0% duty as Egypt here. Egypt's edge is our guarantees and one team for every product.");
  else m=fewer>0?T("Making it in Egypt removes this duty on every order, and saves about "+fewer+" days at sea."):T("Making it in Egypt removes this duty on every order.");
 }
 $("#c-msg").textContent=m;
}
["c-pd","c-mk","c-or","c-pr","c-q","c-eg"].forEach(id=>{$("#"+id).addEventListener("input",calc);$("#"+id).addEventListener("change",calc)});
window.HH_calc=calc;

/* form sector select + prefill */
function renderSel(){const sel=$("#f-ind"),v=sel.value;sel.innerHTML=SEC.map(s=>`<option value="${s.k}">${esc(T(s.n))}</option>`).join("")+`<option value="room">${esc(T("A full room package"))}</option><option value="other">${esc(T("Other"))}</option>`;if(v)sel.value=v}
document.addEventListener("click",e=>{const a=e.target.closest("a[data-sec]");if(a){const sel=$("#f-ind");if(sel)sel.value=a.dataset.sec}});

function all(){renderX();renderRoom();if(MAPOK)drawMap(LAND);else renderR();calc();renderSel()}
all();window.addEventListener("pt:lang",all);

/* start form */
$$(".mstart button").forEach(b=>b.addEventListener("click",()=>$$(".mstart button").forEach(x=>x.setAttribute("aria-checked",x===b))));
const form=$("#form"),dlg=$("#sign");
form.addEventListener("submit",e=>{e.preventDefault();let ok=true;
 ["f-name","f-contact","f-co"].forEach(id=>{const el=$("#"+id),bad=!el.value.trim();el.closest(".fld").classList.toggle("bad",bad);if(bad&&ok){el.focus();ok=false}});
 if(!ok)return;const c=$("#f-contact").value;if(c.includes("@"))$("#sg-mail").value=c;
 $("#sg-form").style.display="";$("#sg-done").classList.remove("on");dlg.showModal()});
$("#sg-x").addEventListener("click",()=>dlg.close());
$("#sg-form").addEventListener("submit",e=>{const m=$("#sg-mail");e.preventDefault();if(!m.checkValidity()){m.focus();return}$("#sg-form").style.display="none";$("#sg-done").classList.add("on");form.reset();renderSel()});
$("#sg-ok").addEventListener("click",()=>dlg.close());
const mbar=$("#mbar");if(mbar)new IntersectionObserver(es=>es.forEach(en=>mbar.classList.toggle("hide",en.isIntersecting)),{threshold:.15}).observe($("#start"));
})();
</script>
