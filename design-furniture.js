/* Furniture in Design Your Own: every piece of img/furn-white/furniture.json in the client's fabric and wood colours. The pictures are painted by furn-white.js. */
(function(){
"use strict";
var $=function(s){return document.querySelector(s)},T=function(s){return window.PT?PT(s):s},K="pt_furn",W=1200,H=896,BG="#EDF1F3";
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
/* the order on the page; a piece shows only when its data is there */
var NAMES=[["sofa","Sofa"],["sofa2","Two seat sofa"],["corner","Corner sofa"],["armchair","Armchair"],["lounge","Lounge chair"],["pouf","Round pouf"],["bench","Upholstered bench"],["chair","Chair"],["stool","Counter stool"],["headboard","Headboard"],["table","Oval table"],["coffee","Round coffee table"],["side","Round side table"],["console","Console table"],["desk","Desk"],["nightstand","Bedside table"],["drawers","Chest of drawers"],["sideboard","Sideboard"],["tv","TV unit"]];
var PIECES=[],DATA={},TH={};
var FAB=[["White","#F6F6F4"],["Cream","#E6DAC3"],["Sage","#96A387"],["Forest green","#24402F"],["Blue","#7690A8"],["Navy","#1F2D4A"],["Terracotta","#B4603F"],["Mustard","#C9973F"],["Charcoal","#3B3B3E"]];
var WOOD=[["oak","Natural oak","#C9A77C"],["white","White","#E3DBD1"],["honey","Honey","#BA7F43"],["grey","Grey","#9F9B93"],["walnut","Walnut colour","#67493A"],["wenge","Dark brown","#41302A"],["black","Black","#22211F"]];
var S={p:"sofa",f:"#F6F6F4",w:"oak"};try{var o=JSON.parse(localStorage.getItem(K));if(o&&o.p)S=o}catch(e){}
var u=new URLSearchParams(location.search).get("p");
var name=function(l,v){var r=l.filter(function(q){return q[l===WOOD?0:1].toLowerCase()===v.toLowerCase()})[0];return r?r[l===WOOD?1:0]:"Your own colour"};
var has=function(k){return ((DATA[S.p]||{}).parts||[]).indexOf(k)>=0},hasF=function(){return has("fabric")};
var run=0,big=$("#fw"),ready=FW.load("img/furn-white/");
function paint(){var n=++run,w=$("#fw-w"),t=setTimeout(function(){if(n===run)w.hidden=false},250);
  ready.then(function(){return FW.piece(S.p)}).then(function(p){clearTimeout(t);if(n!==run)return;FW.paint(big,p,{fabric:S.f,wood:S.w,bg:BG});w.hidden=true})
  .catch(function(){clearTimeout(t);if(n===run){w.hidden=false;w.textContent=T("The picture did not load. Please try again.")}})}
function chosen(){var m=[];if(hasF())m.push(["f",T("Fabric")+": "+T(name(FAB,S.f))+(name(FAB,S.f)==="Your own colour"?" "+S.f.toUpperCase():"")]);if(has("wood"))m.push(["w",T("Wood")+": "+T(name(WOOD,S.w))]);return m}
var code=function(){return "FURN-"+S.p.toUpperCase()};
function marks(){document.querySelectorAll("[data-p],[data-f],[data-w]").forEach(function(b){var d=b.dataset,on=d.p?d.p===S.p:d.w?d.w===S.w:d.f.toLowerCase()===S.f.toLowerCase();b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  var own=name(FAB,S.f)==="Your own colour";$(".own").classList.toggle("on",own);$("#fw-f").hidden=!hasF();$("#fw-d").hidden=!has("wood");$("#fw-fn").textContent=T(name(FAB,S.f));$("#fw-dn").textContent=T(name(WOOD,S.w));
  var a=$("#fw-add"),ad=RPT.has(code());a.textContent=T(ad?"Added":"Add to request");a.classList.toggle("added",ad);a.setAttribute("aria-pressed",ad)}
function set(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}if(RPT.has(code()))RPT.note(code(),chosen());marks();paint()}
function build(){
  $("#fw-t").innerHTML=PIECES.map(function(q){return '<button type="button" data-p="'+q[0]+'"><img src="'+(TH[q[0]]||"")+'" alt="" width="360" height="269">'+esc(T(q[1]))+'</button>'}).join("");
  $("#fw-fo").innerHTML=FAB.map(function(q){return '<button type="button" data-f="'+q[1]+'"><i style="--c:'+q[1]+'"></i>'+esc(T(q[0]))+'</button>'}).join("")+'<label class="own"><i></i>'+esc(T("Your own colour"))+'<input type="color" id="fw-own" value="'+S.f+'" aria-label="'+esc(T("Your own colour"))+'"></label>';
  $("#fw-do").innerHTML=WOOD.map(function(q){return '<button type="button" data-w="'+q[0]+'"><i style="--c:'+q[2]+'"></i>'+esc(T(q[1]))+'</button>'}).join("");
  marks();paint()}
document.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var d=b.dataset;
  if(d.p){S.p=d.p;history.replaceState(null,"","design-furniture.html?p="+S.p);set();var g=$(".fwp").getBoundingClientRect();if(g.bottom>innerHeight+40)scrollBy({top:Math.min(g.bottom-innerHeight+24,g.top-88),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}else if(d.f){S.f=d.f;$("#fw-own").value=S.f;set()}else if(d.w){S.w=d.w;set()}
  else if(b.id==="fw-add")RPT.toggle({k:code(),n:T(PIECES.filter(function(q){return q[0]===S.p})[0][1]),m:chosen()});
  else if(b.id==="fw-save")big.toBlob(function(f){var a=document.createElement("a");a.href=URL.createObjectURL(f);a.download="productory-"+S.p+".jpg";a.click()},"image/jpeg",.93)});
var t=0;document.addEventListener("input",function(e){if(e.target.id!=="fw-own")return;var v=e.target.value;clearTimeout(t);t=setTimeout(function(){S.f=v;set()},90)});
addEventListener("rp:tray",marks);addEventListener("pt:lang",build);
Promise.all([ready,fetch("img/furn-white/thumbs.json").then(function(r){return r.json()}).catch(function(){return {}})]).then(function(a){DATA=a[0].pieces;TH=a[1];
  PIECES=NAMES.filter(function(q){return DATA[q[0]]});var ok=function(k){return PIECES.some(function(q){return q[0]===k})};if(ok(u))S.p=u;else if(!ok(S.p))S.p=PIECES[0][0];
  build();var on=$("#fw-t .on");if(on&&on.parentNode.scrollWidth>on.parentNode.clientWidth)on.parentNode.scrollLeft+=on.getBoundingClientRect().left-on.parentNode.getBoundingClientRect().left-20}).catch(function(){$("#fw-w").hidden=false;$("#fw-w").textContent=T("The picture did not load. Please try again.")});
})();
