(function(){
const T=s=>window.PT?PT(s):s,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const I=k=>PTP.src("img/bm/"+k+".webp");
const RM=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
/* the new photo fades in on top of the old one, so only the surface seems to change */
function show(box,key,alt,fade){
 const cur=box.lastElementChild;
 if(cur&&cur.dataset.k===key){cur.alt=alt;return}
 const im=new Image();im.dataset.k=key;im.alt=alt;
 const old=[...box.children];old.forEach(o=>{o.alt=""});
 const drop=()=>old.forEach(o=>o.remove());
 if(fade&&!RM&&old.length){im.className="in";im.onload=()=>requestAnimationFrame(()=>{im.className="in go";im.classList.remove("in");setTimeout(drop,500)});im.onerror=drop}
 else drop();
 im.src=I(key);box.appendChild(im);
}
/* arrow keys inside any group of buttons */
function keys(e,sel){
 const x=e.target.closest(sel);if(!x)return;const rtl=document.dir==="rtl";let d=0;
 if(e.key===(rtl?"ArrowLeft":"ArrowRight")||e.key==="ArrowDown")d=1;
 if(e.key===(rtl?"ArrowRight":"ArrowLeft")||e.key==="ArrowUp")d=-1;
 if(!d)return;e.preventDefault();const all=[...x.parentNode.querySelectorAll(sel)];all[(all.indexOf(x)+d+all.length)%all.length].click();
}
const dl=(el,rows)=>{el.innerHTML=rows.map(([k,v])=>`<div><dt>${esc(T(k))}</dt><dd>${esc(T(v))}</dd></div>`).join("")};
const list=a=>a.map(T).join(document.documentElement.lang==="ar"?"، ":", ");

/* nine families */
const SEC=[
 {k:"tiles",n:"Ceramic and porcelain tiles",tg:"w",a:"Three columns covered in emerald relief, black-and-white patterned and saffron tiles beside a stack of printed tile boxes",p:"Floor, wall, outdoor and pool tiles for homes, hotels and shops, made for repeat container orders.",pr:[["Relief wall tiles", 37.5, 52, 30], ["Patterned tiles", 50, 38, 30], ["Plain glazed tiles", 64, 46, 28], ["Terracotta porcelain", "wall_tile_terracotta"], ["Emerald mosaic", "wall_tile_emerald"], ["Your printed box", 66, 80, 34], ["Porcelain floor tiles 60×60", "x_floor_tile_60x60"], ["Porcelain floor tiles 60×120", "x_floor_tile_60x120"], ["Anti-slip outdoor tiles", "x_outdoor_tiles"]],o:"",s:[["Surfaces","Matt, polished, relief or stone-look"],["Edges","Pressed or cut straight for thin joints"]]},
 {k:"stone",n:"Marble, granite and natural stone",tg:"w",a:"A floating staircase in polished red Aswan granite with a round sunburst inlay in cream marble and black granite",p:"Egyptian marble and granite, cut to size from your drawings and finished for floors, walls, stairs and counters.",pr:[["Red granite stairs", 58, 68, 46], ["Marble and granite inlay", 72, 42, 32], ["Galala marble", "wall_stone_galala"], ["Sunny marble", "wall_stone_sunny"], ["Black granite", "wall_stone_black"], ["Window sills", "x_window_sills"], ["Countertops", "x_countertops"], ["Wall cladding", "x_wall_cladding"]],o:"",s:[["Thickness","2 cm or 3 cm, or as drawn"],["Finishes","Polished, honed, flamed or bush-hammered"]]},
 {k:"sanitaryware",n:"Sanitaryware",tg:"w",a:"A sage green wall-hung toilet and a matching round basin on a wall of small white tiles",p:"Toilets, basins and shower trays for homes and hotels, in white or in colour, with matching sets.",pr:[["Wall-hung toilets", 39, 72, 28], ["Countertop basins", 62.5, 56, 26], ["Shower trays", "x_showertray"], ["Bathtubs", "x_bathtub"], ["Floor-standing toilets", "x_floor_standing_toilet"], ["Pedestal basins", "x_pedestal_basin"], ["Cisterns", "x_cisterns"]],o:"",s:[["Material","Glazed ceramic or acrylic"],["Colours","White, or matt colours on request"]]},
 {k:"mixers",n:"Mixers, showers and accessories",tg:"w",a:"A brushed-brass basin mixer, rain shower, hand shower, towel rail and hook on a deep teal tiled wall",p:"Basin and shower mixers with matching accessories, in finishes that stay the same across the whole room.",pr:[["Wall-mounted mixers", 50, 51, 24], ["Basin mixers", "mixer_brass"], ["Rain showers", 66, 21, 26], ["Hand showers", 66, 61, 44], ["Towel rails", 27, 51, 36], ["Robe hooks", 77.5, 50, 16], ["Kitchen mixers", "x_kitchen_mixer"], ["Concealed shower sets", "x_concealed_shower_set"], ["Paper holders", "x_paper_holder"]],o:"",s:[["Material","Brass and stainless steel"],["Finishes","Chrome, brass, nickel or matt black"]]},
 {k:"paints",n:"Paints and decorative coatings",tg:"r",a:"Three thick arches in terracotta, saffron and sage with a pyramid of matching paint tins",p:"Interior, exterior and decorative paints under your own brand, in your colours and your tins.",pr:[["Paint tins, your brand", 50.5, 68, 46], ["Textured colour", 28, 18, 40], ["Limewash paint", "wall_paint_sage"], ["Matt wall paint", "wall_paint_saffron"], ["Mineral paint", "wall_paint_skyteal"], ["Weatherproof exterior paint", "x_exterior_paint"], ["Primers and sealers", "x_primers_sealers"]],o:"",s:[["Base","Water-based, low odour"],["Colours","Matched to your RAL or NCS code"]]},
 {k:"adhesives",n:"Adhesives, grout and waterproofing",tg:"r",a:"Blue and white bags of tile adhesive, small grout tubs with coloured lids and silicone cartridges",p:"Everything that holds the finish in place, packed under your brand and paired with your tiles.",pr:[["Tile adhesive in 25 kg bags", 34, 72, 36], ["Coloured grout", 68, 79, 38], ["Silicone sealant", 88, 80, 20], ["Waterproofing for wet areas", "x_waterproofing"]],o:"",s:[["Packing","Bags, tubs and cartridges in your design"],["Colours","Grout matched to your tile"]]},
 {k:"doors",n:"Doors, wood floors and wall panels",tg:"r",a:"An oak door with vertical slats in a white frame, a walnut slatted panel and an oak herringbone floor",p:"Interior doors, wood floors and slatted wall panels that match each other across the project.",pr:[["Interior and hotel room doors", 44, 48, 56], ["Slatted wall panels", 75, 46, 34], ["Engineered wood flooring", 47, 85, 58], ["Fire-rated doors", "x_firedoor"]],o:"",s:[["Surfaces","Oak or walnut veneer, or painted"],["Made to","Your door schedule and sizes"]]},
 {k:"glass",n:"Glass and shower enclosures",tg:"r",a:"A frameless glass shower with one fluted panel and brass hinges on a white terrazzo base",p:"Safety glass cut to size for showers, partitions, railings and mirrors, with matching metal parts.",pr:[["Frameless shower enclosures", 62, 40, 60], ["Fluted glass", 35, 46, 32], ["Brass hinges", 69, 22, 22], ["Shower base", 52, 83, 56], ["Partitions", "x_partition"], ["Glass railings", "x_railing"], ["Mirrors", "x_mirror"], ["Frosted glass", "x_frosted_glass"]],o:"",s:[["Glass","Tempered or laminated safety glass"],["Metal parts","Chrome, brass or matt black"]]},
 {k:"basics",n:"Building basics",tg:"g",a:"A screen wall of white and terracotta breeze blocks casting a lattice shadow on a terrazzo floor",p:"Terrazzo, decorative blocks, gypsum boards and pipes for projects close to Egypt.",pr:[["Decorative breeze blocks", 24, 36, 36], ["Terrazzo floor tiles", 30, 90, 36], ["Water pipes", "x_waterpipes"], ["Drainage pipes", "x_drainpipes"], ["Gypsum boards", "x_gypsum_boards"]],o:"",s:[["Best for","Projects close to Egypt"],["Colours","Terrazzo chips and cement in your mix"]]}
];
const TAG={w:"Ships well worldwide",r:"Best for the Gulf, Africa and Egypt",g:"Best for Egypt and nearby markets"};
const COMMON=[["Sample","5 to 14 days"],["Minimum order","Confirmed in your offer"]];
let SI=0,Q=-1;
/* each product name moves in on that product in the family photo, or shows its own photo.
   [name, centre x %, centre y %, width shown %] or [name, photo] */
function look(fade){
 const s=SEC[SI],p=s.pr[Q],own=p&&typeof p[1]==="string",box=$("#bm-xph");
 show(box,own?p[1]:"family_"+s.k,p?T(p[0]):T(s.a),fade);
 const im=box.lastElementChild;let t="none";
 if(p&&!own){const z=100/p[3],c=v=>Math.min(0,Math.max(100-100*z,50-v*z));t=`translate(${c(p[1])}%,${c(p[2])}%) scale(${z})`}
 im.style.transform=t;
 $$("#bm-xprod [data-q]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.q===Q));
 $("#bm-xall").hidden=!p;
}
function renderX(fade){
 const s=SEC[SI];
 $("#bm-xlist").innerHTML=SEC.map((x,i)=>`<button type="button" role="tab" id="bm-xt${i}" aria-controls="bm-xpanel" aria-selected="${i===SI}" tabindex="${i===SI?0:-1}" data-i="${i}"><i data-noi18n>${String(i+1).padStart(2,"0")}</i>${esc(T(x.n))}</button>`).join("");
 $("#bm-xpanel").setAttribute("aria-labelledby","bm-xt"+SI);
 look(fade);
 $("#bm-xh").textContent=T(s.n);$("#bm-xp").textContent=T(s.p);
 const tg=$("#bm-xtag");tg.textContent=T(TAG[s.tg]);tg.className="mp-tag"+(s.tg==="g"?" proj":"");
 $("#bm-xprod").innerHTML=s.pr.map((p,i)=>`<button type="button" aria-pressed="${i===Q}" data-q="${i}">${esc(T(p[0]))}</button>`).join("");
 $("#bm-xmore").textContent=s.o?T(s.o):"";$("#bm-xmore").parentElement.hidden=!s.o;
 dl($("#bm-xspec"),s.s.concat(COMMON));
 $("#bm-xgo").dataset.sec=s.k;
}
$("#bm-xlist").addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(!b)return;SI=+b.dataset.i;Q=-1;renderX(true);const n=$("#bm-xt"+SI);n.focus({preventScroll:true});const l=$("#bm-xlist");if(l.scrollWidth>l.clientWidth)n.scrollIntoView({block:"nearest",inline:"center"})});
$("#bm-xprod").addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b)return;Q=Q===+b.dataset.q?-1:+b.dataset.q;look(true);$("#bm-xph").scrollIntoView({block:"nearest",behavior:RM?"auto":"smooth"})});
$("#bm-xall").addEventListener("click",()=>{const b=$(`#bm-xprod [data-q="${Q}"]`);Q=-1;look(true);if(b)b.focus({preventScroll:true})});
$("#bm-xlist").addEventListener("keydown",e=>keys(e,"[data-i]"));

/* surfaces: [photo, name, swatch, text, where, options] */
const W=[
 [["tile_cobalt","Cobalt ribbed tile","#1F4FB4","Glossy ribbed ceramic that catches the light from every side.","Feature walls, receptions and bathrooms","Any glaze colour, matt or glossy"],
  ["tile_terracotta","Terracotta porcelain","#B5533A","Large matt porcelain tiles with thin, even joints.","Floors, outdoor walls and terraces","Sizes up to 60×120 cm"],
  ["tile_emerald","Emerald mosaic","#0F6B4F","Small glazed tiles with a gentle change of tone from piece to piece.","Pools, showers and curved walls","Colour mixes made for you"],
  ["tile_pattern","Patterned tile","repeating-conic-gradient(#1A1A1A 0 25%,#F2B632 0 50%)","A bold black, white and saffron pattern on 20×20 cm tiles.","Cafés, shops and entrances","Your own pattern and colours"]],
 [["stone_galala","Galala marble","#EFE8DA","Cream-white Egyptian marble with soft, fine veins.","Lobbies, floors and bathrooms","Polished, honed or brushed"],
  ["stone_sunny","Sunny marble","#E2BE74","Warm golden Egyptian marble with natural veins.","Walls, floors and stairs","Polished, honed or tumbled"],
  ["stone_aswan_red","Aswan red granite","#A5493F","Strong red granite with black and grey crystals.","Stairs, entrances and outdoor paving","Polished, flamed or bush-hammered"],
  ["stone_black","Black granite","#23262B","Deep black granite with fine silver crystals.","Counters, facades and floors","Polished, honed or flamed"]],
 [["paint_sage","Sage limewash","#93A68A","Soft, cloudy brush movement with a chalky finish.","Bedrooms, restaurants and calm spaces","Any limewash colour"],
  ["paint_saffron","Saffron matt","#EDB02E","A smooth, even matt colour full of sun.","Living rooms, shops and schools","Matched to your RAL or NCS code"],
  ["paint_skyteal","Deep teal mineral","#1D6F78","Mineral paint with a fine texture and a rich, deep colour.","Outdoor walls and feature rooms","Fine or medium texture"],
  ["paint_chalk","Chalk white texture","#F6F5F1","White plaster-effect paint combed into fine lines.","Hotels, villas and reception walls","Lines, waves or a smooth finish"]]
];
const GN=["Tiles","Natural stone","Paint"],GS=["tiles","stone","paints"];
let WS=[0,0];
const sw=(arr,on,d)=>arr.map((x,i)=>`<button type="button" role="radio" aria-checked="${i===on}" tabindex="${i===Math.max(on,0)?0:-1}" data-${d}="${i}"><i style="--c:${x[2]}"></i>${esc(T(x[1]))}</button>`).join("");
function renderS(fade){
 [0,1,2].forEach(g=>{$("#bm-s"+g).innerHTML=sw(W[g],g===WS[0]?WS[1]:-1,"s")});
 const s=W[WS[0]][WS[1]];
 show($("#bm-sph"),"wall_"+s[0],T(s[1])+": "+T(s[3]),fade);
 $("#bm-scap").innerHTML=`<b>${esc(T(s[1]))}</b> <span>${esc(T(GN[WS[0]]))}</span>`;
 $("#bm-sh").textContent=T(s[1]);$("#bm-sp").textContent=T(s[3]);
 dl($("#bm-sspec"),[["Good for",s[4]],["You can change",s[5]]].concat(COMMON));
}
[0,1,2].forEach(g=>{const el=$("#bm-s"+g);
 el.addEventListener("click",e=>{const b=e.target.closest("[data-s]");if(!b)return;WS=[g,+b.dataset.s];renderS(true);$(`#bm-s${g} [data-s="${WS[1]}"]`).focus({preventScroll:true})});
 el.addEventListener("keydown",e=>keys(e,"[data-s]"))});
$("#bm-sgo").addEventListener("click",()=>{const s=W[WS[0]][WS[1]];$("#f-msg").value=T("My surface")+": "+T(s[1])+".";$("#f-ind").value=GS[WS[0]]});

/* finishes */
const F=[
 [["finish_polished","Polished","A mirror shine that shows the full colour of the stone. Best for walls, counters and dry floors."],
  ["finish_honed","Honed","Smooth and matt, with no reflections. Best for floors and bathrooms with a calm look."],
  ["finish_flamed","Flamed","A rough, natural texture that gives good grip. Best for outdoor floors, steps and ramps."],
  ["finish_bushhammered","Bush-hammered","Small, even dimples across the surface. Best for paving, facades and pool surrounds."]],
 [["mixer_chrome","Polished chrome","Bright and classic. The easiest finish to match with other brands.","linear-gradient(135deg,#F4F6F8,#9AA3AC)"],
  ["mixer_brass","Brushed brass","Warm and soft, for hotels and homes that want a golden touch.","linear-gradient(135deg,#E3C27A,#A8823A)"],
  ["mixer_nickel","Brushed nickel","A quiet, warm silver that hides fingerprints well.","linear-gradient(135deg,#D9D6CF,#9C978C)"],
  ["mixer_black","Matt black","Strong and modern, and clear against white or coloured tiles.","#1C1D20"]]
];
const FS=[0,0];
function renderF(g,fade){
 $("#bm-f"+g).innerHTML=F[g].map((x,i)=>`<button type="button" role="radio" aria-checked="${i===FS[g]}" tabindex="${i===FS[g]?0:-1}" data-f="${i}">${esc(T(x[1]))}</button>`).join("");
 const x=F[g][FS[g]];
 show($(`#bm-f${g}ph`),x[0],T(g?"Basin mixer":"Red Aswan granite")+": "+T(x[1]),fade);
 $(`#bm-f${g}p`).textContent=T(x[2]);
}
[0,1].forEach(g=>{const el=$("#bm-f"+g);
 el.addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;FS[g]=+b.dataset.f;renderF(g,true);$(`#bm-f${g} [data-f="${FS[g]}"]`).focus({preventScroll:true})});
 el.addEventListener("keydown",e=>keys(e,"[data-f]"))});

/* palette: one tile, one stone, one paint, one mixer */
const PO=[W[0],W[1],W[2],F[1].map(x=>[x[0],x[1],x[3]])],PL=["Tile","Stone","Paint","Mixer"];
const PS=[2,0,0,1];
$("#bm-board").innerHTML=PL.map((l,g)=>`<figure><div class="bm-x" id="bm-b${g}"></div><figcaption><b id="bm-bn${g}"></b><span>${l}</span></figcaption></figure>`).join("");
function renderP(fade){
 PO.forEach((o,g)=>{const x=o[PS[g]];$("#bm-p"+g).innerHTML=sw(o,PS[g],"o");
  show($("#bm-b"+g),(g<3?"wall_":"")+x[0],T(PL[g])+": "+T(x[1]),fade);$("#bm-bn"+g).textContent=T(x[1])});
}
[0,1,2,3].forEach(g=>{const el=$("#bm-p"+g);
 el.addEventListener("click",e=>{const b=e.target.closest("[data-o]");if(!b)return;PS[g]=+b.dataset.o;renderP(true);$(`#bm-p${g} [data-o="${PS[g]}"]`).focus({preventScroll:true})});
 el.addEventListener("keydown",e=>keys(e,"[data-o]"))});
$("#bm-pgo").addEventListener("click",()=>{$("#f-msg").value=T("My palette")+": "+list(PO.map((o,g)=>o[PS[g]][1]))+".";$("#f-ind").value="project"});

/* rules by market and product */
const MK={sa:"Saudi Arabia",ae:"United Arab Emirates",gq:"Kuwait, Qatar, Oman and Bahrain",eu:"European Union",uk:"United Kingdom",us:"United States"};
const TY={tile:["Tiles and stone","tiles"],bath:["Sanitaryware and mixers","sanitaryware"],paint:["Paints and adhesives","paints"],door:["Doors and wood","doors"],glass:["Glass and showers","glass"]};
const TA={};SEC.forEach(s=>TA[s.k]=s.a);
const DUTYNOTE={eu:"0% import duty with an EUR.1 or EUR-MED certificate",uk:"0% import duty with an EUR.1 certificate",sa:"0% import duty with an Arab certificate of origin",ae:"0% import duty with an Arab certificate of origin",gq:"0% import duty with an Arab certificate of origin",us:"Import duty checked for your HS code"};
const RULES={
 sa:[["doc","SASO rules and SABER certificates","Product and shipment certificates are needed before customs clearance.",null],
  ["now","Saudi Quality Mark for tiles","The factory must hold the mark. We only match Saudi tile orders with factories that have it.",["tile"]],
  ["now","Water-saving rules","Taps, showers and toilets must meet Saudi water-saving limits and carry the label.",["bath"]],
  ["doc","Paint and varnish rules","Paints must meet Saudi limits and carry the right label and safety sheet.",["paint"]],
  ["doc","Fire test reports","Fire-rated doors need test reports accepted by the local authority.",["door"]],
  ["doc","Safety glass reports","Test reports show that the glass breaks safely.",["glass"]]],
 ae:[["doc","Conformity where required","Some products need Emirates conformity certificates.",null],
  ["now","Water-saving rules","Taps, showers and toilets must meet UAE water-saving rules.",["bath"]],
  ["doc","Slip test reports","Projects often ask for slip test reports for floors and pool areas.",["tile"]],
  ["doc","Low-emission paint","Green building projects ask for low-emission test reports.",["paint"]],
  ["doc","Civil Defence approval","Fire-rated doors need approval from Civil Defence.",["door"]],
  ["doc","Safety glass reports","Test reports show that the glass breaks safely.",["glass"]]],
 gq:[["doc","Conformity certificates","Each country has its own list. We check your product before we quote.",null],
  ["doc","Test reports for your project","Consultants often ask for slip, strength, fire or safety tests. We arrange them with you.",null]],
 eu:[["now","New EU rules for construction products","Regulation 2024/3110 applies since 8 January 2026 and is introduced product by product. Current European standards stay valid until they are replaced.",null],
  ["doc","CE marking and declaration of performance","Tiles and stone are tested to European standards such as EN 14411 and EN 12058.",["tile"]],
  ["now","No extra tile duty on Egypt","The EU charges extra duty on tiles from China, India and Turkey. Egypt is not on that list.",["tile"]],
  ["doc","CE marking and declaration of performance","Toilets and basins are tested to standards such as EN 997 and EN 14688.",["bath"]],
  ["doc","Drinking water rules for taps","Parts that touch drinking water must use accepted materials.",["bath"]],
  ["doc","Paint limits and safety sheets","Decorative paints must stay under EU emission limits. Tile adhesive is tested to EN 12004.",["paint"]],
  ["now","Deforestation rules for wood","From 30 December 2026 large and medium importers must show where the wood comes from, and small ones from 30 June 2027. We prepare the timber records.",["door"]],
  ["doc","CE marking for glass and showers","Safety glass and shower enclosures are tested to standards such as EN 12150 and EN 14428.",["glass"]]],
 uk:[["doc","UKCA or CE marking","Construction products need the right mark and a declaration of performance.",null],
  ["doc","Water fittings rules","Taps and toilets must meet the UK water fittings rules.",["bath"]],
  ["doc","Slip test reports","UK projects usually ask for a pendulum slip test for floors.",["tile"]],
  ["doc","Fire test reports","Fire-rated doors need test reports accepted by the local authority.",["door"]]],
 us:[["now","Tariffs checked per product","Egyptian goods pay 12.5% under Section 301. We confirm the rate for your HS code before you order.",null],
  ["doc","ANSI tile standard","Tiles are tested to ANSI A137.1, including grip on wet floors.",["tile"]],
  ["now","Lead-free taps","Taps for drinking water must meet the US lead-free limit.",["bath"]],
  ["doc","State paint limits","Paint emission limits differ by state. We check yours before we quote.",["paint"]],
  ["now","Formaldehyde limits for wood panels","Doors and panels made with composite wood must meet TSCA Title VI.",["door"]],
  ["doc","Safety glass standard","Shower and door glass must meet US safety glazing rules.",["glass"]]]
};
const WE=["The certificate of origin for customs","Lab tests arranged in accredited labs","Test reports and data sheets for your consultant","A technical file your importer can use","A check of the rules before we quote"];
const ST={now:"In force",doc:"Documents"};
let RMK="sa",RTY="tile";
function renderRules(fade){
 $("#bm-rmk").innerHTML=Object.keys(MK).map(k=>`<button type="button" role="radio" aria-checked="${k===RMK}" tabindex="${k===RMK?0:-1}" data-m="${k}">${esc(T(MK[k]))}</button>`).join("");
 $("#bm-rty").innerHTML=Object.keys(TY).map(k=>`<button type="button" role="radio" aria-checked="${k===RTY}" tabindex="${k===RTY?0:-1}" data-t="${k}">${esc(T(TY[k][0]))}</button>`).join("");
 const ty=TY[RTY];show($("#bm-rph"),"family_"+ty[1],T(TA[ty[1]]),fade);
 $("#bm-rout").innerHTML=`<h3>${esc(T(MK[RMK]))}<span class="pk-rty"> · ${esc(T(ty[0]))}</span></h3><p class="sub">${esc(T(DUTYNOTE[RMK]))}</p><ul class="pk-rlist">${RULES[RMK].filter(r=>!r[3]||r[3].includes(RTY)).map(r=>`<li><i class="${r[0]}">${esc(T(ST[r[0]]))}</i><div><b>${esc(T(r[1]))}</b><span>${esc(T(r[2]))}</span></div></li>`).join("")}</ul><div class="pk-rwe"><b>${esc(T("What we prepare"))}</b><ul>${WE.map(w=>`<li>${esc(T(w))}</li>`).join("")}</ul></div>`;
}
$("#bm-rmk").addEventListener("click",e=>{const x=e.target.closest("[data-m]");if(x){RMK=x.dataset.m;renderRules(true);$(`[data-m="${RMK}"]`).focus({preventScroll:true})}});
$("#bm-rty").addEventListener("click",e=>{const x=e.target.closest("[data-t]");if(x){RTY=x.dataset.t;renderRules(true);$(`[data-t="${RTY}"]`).focus({preventScroll:true})}});
$("#bm-rmk").addEventListener("keydown",e=>keys(e,"[data-m]"));
$("#bm-rty").addEventListener("keydown",e=>keys(e,"[data-t]"));

/* trade map */
const P={eg:[32.3,31.26],genoa:[8.9,44.4],valencia:[-0.32,39.45],rotterdam:[4.4,51.9],felixstowe:[1.35,51.96],jeddah:[39.17,21.5],jebelali:[55.03,25.0],dammam:[50.1,26.4],mombasa:[39.66,-4.05],lagos:[3.4,6.45],newyork:[-74,40.7],cn:[113,28],in:[77,22],tr:[33,39.5]};
const PN={genoa:"Genoa",valencia:"Valencia",rotterdam:"Rotterdam",felixstowe:"Felixstowe",jeddah:"Jeddah",jebelali:"Jebel Ali",dammam:"Dammam",mombasa:"Mombasa",lagos:"Lagos",newyork:"New York"},AN={cn:"China",in:"India",tr:"Turkey"};
const REG={
 gcc:{t:"Gulf and Arab world",d:"0%",ports:["jeddah","jebelali","dammam"],ad:["cn","in"],f:[["Agreement","Greater Arab Free Trade Area (GAFTA)"],["Origin rule","At least 40% Arab value added"],["Documents","Arab certificate of origin; SABER for Saudi Arabia"],["Extra duty on tiles","China 23.5% to 76%, India 17.6% to 106%"],["Extra duty on toilets and basins","China 33.8% to 51%, India 21.4% to 83.4%"]]},
 eu:{t:"Europe and UK",d:"0%",ports:["genoa","valencia","rotterdam","felixstowe"],ad:["cn","in","tr"],f:[["Agreements","EU–Egypt and UK–Egypt Association Agreements, and EFTA"],["Origin rule","Made in Egypt under each agreement's product rule"],["Documents","EUR.1 or EUR-MED certificate"],["Extra duty on tiles","The EU charges it on China, India and Turkey, by company"],["Good to know","Italy and Spain also sell duty-free inside the EU. Egypt competes on its own stone, custom work and service"]]},
 af:{t:"Africa",d:"0%",ports:["mombasa","lagos"],ad:[],f:[["Agreements","COMESA free trade area; AfCFTA cutting duties step by step"],["Origin rule","Enough value added in Egypt under COMESA rules"],["Documents","COMESA certificate of origin"],["Good to know","0% covers COMESA free trade members. Other countries are checked one by one"]]},
 us:{t:"United States",d:"Checked per product",ports:["newyork"],ad:[],f:[["Egypt","12.5% Section 301 tariff since 24 July 2026, under legal challenge"],["What we do","We confirm the rate for your HS code before you order"]]}
};
let RG="gcc",MAPOK=false,LAND=null;
function renderR(){
 $$("#bm-rtabs button").forEach(b=>{const on=b.dataset.r===RG;b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1});
 const r=REG[RG];
 $("#bm-rcard").innerHTML=`<h3>${esc(T(r.t))}</h3><div class="duty"${/%/.test(r.d)?" data-noi18n":""}>${esc(T(r.d))}</div><small>${esc(T(RG==="us"?"Import duty on Egyptian goods":"Import duty on Egyptian goods that meet the origin rules"))}</small><dl>${r.f.map(([k,v])=>`<div><dt>${esc(T(k))}</dt><dd>${esc(T(v))}</dd></div>`).join("")}</dl>`;
 $$("#bm-map [data-p]").forEach(el=>el.classList.toggle("on",r.ports.includes(el.dataset.p)||r.ad.includes(el.dataset.p)));
}
$("#bm-rtabs").addEventListener("click",e=>{const b=e.target.closest("[data-r]");if(b){RG=b.dataset.r;renderR();b.focus({preventScroll:true})}});
$("#bm-rtabs").addEventListener("keydown",e=>keys(e,"[data-r]"));
function drawMap(land){
 const svg=$("#bm-map"),W=960,H=520;
 const proj=d3.geoMercator().fitExtent([[60,60],[W-70,H-50]],{type:"MultiPoint",coordinates:Object.values(P)});
 const path=d3.geoPath(proj),e=proj(P.eg);let h=`<path class="land" d="${path(land)}"/>`;
 const lab={jebelali:[8,6],dammam:[4,-8],jeddah:[-8,14,"end"],felixstowe:[-8,-4,"end"],rotterdam:[8,-2],genoa:[7,-4],valencia:[-6,12,"end"],mombasa:[7,4],lagos:[-7,4,"end"],newyork:[7,-6],cn:[10,4],in:[10,4],tr:[8,-6]};
 Object.keys(PN).forEach(k=>{const p=proj(P[k]),mx=(e[0]+p[0])/2,my=(e[1]+p[1])/2-Math.hypot(p[0]-e[0],p[1]-e[1])*.22;
  h+=`<path class="rt" data-p="${k}" d="M${e[0].toFixed(1)},${e[1].toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${p[0].toFixed(1)},${p[1].toFixed(1)}"/>`});
 Object.keys({...PN,...AN}).forEach(k=>{const p=proj(P[k]),l=lab[k],a=AN[k];h+=`<circle class="${a?"ad":"pt"}" data-p="${k}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${a?6:4.5}"/><text${a?' class="ad"':""} data-p="${k}" x="${(p[0]+l[0]).toFixed(1)}" y="${(p[1]+l[1]).toFixed(1)}"${l[2]?` text-anchor="end"`:""}>${esc(T(a||PN[k]))}</text>`});
 h+=`<circle class="eg" cx="${e[0].toFixed(1)}" cy="${e[1].toFixed(1)}" r="7"/><text class="eglab" text-anchor="end" x="${(e[0]-10).toFixed(1)}" y="${(e[1]+14).toFixed(1)}">${esc(T("Egypt"))}</text>`;
 svg.innerHTML=h;MAPOK=true;renderR();
}
fetch("lib/land-110m.json").then(r=>r.json()).then(t=>{LAND=topojson.feature(t,t.objects.land);drawMap(LAND)}).catch(()=>{$("#bm-map").closest(".tx-map").style.display="none"});

/* calculator: the buyer's own order value and published Gulf duty rates, in % */
const AD={tile:{cn:[23.5,76],in:[17.6,106]},san:{cn:[33.8,51],in:[21.4,83.4]}};
const usd=n=>"US$"+Math.round(n).toLocaleString("en-US");
const span=(a,f)=>a[0]===a[1]?f(a[0]):f(a[0])+"–"+f(a[1]);
function calc(){
 const mk=$("#k-mk").value,pd=$("#k-pd").value,or=$("#k-or").value,v=parseFloat($("#k-pr").value),n=parseFloat($("#k-n").value);
 const bad=!(v>0)||!(n>0);$("#k-err").hidden=!bad;
 const base=mk==="sa"?[5,15]:[5,5],ad=(AD[pd]&&AD[pd][or])||[0,0],sum=[base[0]+ad[0],base[1]+ad[1]];
 const pct=x=>x+"%";
 $("#k-r1").textContent=span(base,pct);$("#k-r3").textContent=span(ad,pct);
 $("#k-d1").textContent=bad?"–":span(sum,x=>usd(v*x/100));
 $("#k-sv").textContent=bad?"–":span(sum,x=>usd(v*n*x/100));
 $("#k-msg").textContent=bad?"":T(ad[1]?"Egyptian goods that meet the origin rules pay neither of these two duties.":"There is no extra duty here. Making it in Egypt still removes the normal import duty on every order.");
}
["k-mk","k-pd","k-or","k-pr","k-n"].forEach(id=>{$("#"+id).addEventListener("input",calc);$("#"+id).addEventListener("change",calc)});

/* form */
function renderSel(){const sel=$("#f-ind"),v=sel.value;sel.innerHTML=`<option value="project">${esc(T("Several finishes for a project"))}</option>`+SEC.map(s=>`<option value="${s.k}">${esc(T(s.n))}</option>`).join("")+`<option value="custom">${esc(T("My own design"))}</option><option value="other">${esc(T("Other"))}</option>`;if(v)sel.value=v}
document.addEventListener("click",e=>{const a=e.target.closest("a[data-sec]");if(a)$("#f-ind").value=a.dataset.sec});
function all(){renderX();renderS();renderF(0);renderF(1);renderP();renderRules();if(MAPOK)drawMap(LAND);else renderR();calc();renderSel()}
all();window.addEventListener("pt:lang",all);
/*FORM*/
})();
