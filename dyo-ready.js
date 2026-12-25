/* Ready designs (ready-designs.html): our own designs, ordered as they are or with changes. Nothing here leads to the Studio and the Studio does not lead here.
   Three sections that never share a grid: clothing, furniture, wall art. Address of one section: ready-designs.html?s=clothing (&g=Women).
   ON:false empties the page. PREVIEW:true shows the full collection while the site is private. Before the public launch set it to false (the page then keeps a small
   selection, and ?all=1 still opens everything for the team) and leave photos/in-3.txt out: the full collection is for the client portal. */
(function(){
var ON=true,PREVIEW=true,D=window.DYO_READY||[];if(!ON||!D.length)return;
var Q=new URLSearchParams(location.search),ALL=PREVIEW||Q.get("all")==="1",L=D.filter(function(d){return ALL||d[3]!=="team"}),box=$("#rdy"),head=$("#rdy-h"),dlg=$("#rdy-d"),cur=null;
/* [address, name, groups, first pieces on the page with all sections] */
var SEC=[["clothing","Clothing",["Men","Women","Abayas"],"03 43 44 20 45 09 48 30 46 16"],["furniture","Furniture",["Furniture"],"57a 65a 66 56a 62 69 63 56c 61 68"],["wall-art","Wall art and decor",["Wall art and decor"],""]].map(function(s){
  return {id:s[0],n:s[1],g:s[2],first:s[3].split(" "),l:L.filter(function(d){return s[2].indexOf(d[1])>=0})}}).filter(function(s){return s.l.length});
var sec=SEC.filter(function(s){return s.id===Q.get("s")})[0],grp=sec&&sec.g.length>1&&sec.g.indexOf(Q.get("g"))>=0?Q.get("g"):"";
var to=function(s,g){return "ready-designs.html"+(s?"?s="+s.id+(g?"&amp;g="+encodeURIComponent(g):""):"")+(Q.get("all")==="1"?(s?"&amp;":"?")+"all=1":"")};
/* what a client chooses per kind of piece */
var CH={c:[["Size",["XS","S","M","L","XL","XXL","3XL"]]],
 s:[["Fabric",["As shown","Bouclé","Velvet","Linen","Leather"]],["Size",["As shown","Smaller","Larger"]]],
 w:[["Finish",["As shown","Oak","Walnut","Painted colour"]],["Size",["As shown","Smaller","Larger"]]],
 t:[["Top",["As shown","Marble","Travertine","Wood"]],["Size",["As shown","Smaller","Larger"]]],
 l:[["Colour",["As shown","White","Black"]],["Size",["As shown","Smaller","Larger"]]],
 a:[["Size",["As shown","40 x 60 cm","60 x 90 cm","80 x 120 cm"]],["Frame",["As shown","Wood","Black","Gold"]]]};
var no=function(d){return "SD-"+d[0].toUpperCase()},src=function(d,b){return PTP.src("img/in/"+d[0]+(b?"b":"")+".webp")};
var by=function(n){return L.filter(function(d){return no(d)===n})[0]};
/* the "back" photo of these three shows the side of the leg */
var second=function(d){return /^3[789]$/.test(d[0])?"Side":"Back"};
function card(d){return '<li class="rc"><button type="button" class="op" data-d="'+no(d)+'" aria-label="'+esc(T(d[2]))+'"><span class="ph"><img src="'+src(d)+'" alt="'+esc(T(d[2]))+'" width="330" height="440">'+(d[5]>1?'<img class="bk" src="'+src(d,1)+'" alt="" width="330" height="440">':'')+'</span></button>'+
  '<div class="tx"><b>'+esc(T(d[2]))+'</b>'+(d[4]==="c"?'<small>'+esc(T(d[1]))+'</small>':'')+'</div></li>'}
/* the first photos are in in-1; the rest follow */
function packs(){PTP.load("photos/in-1.txt").catch(function(){}).then(function(){PTP.load("photos/in-2.txt").catch(function(){});if(ALL)PTP.load("photos/in-3.txt").catch(function(){})})}
var grid=function(l,few){return '<ul class="rgrid'+(few?" few":"")+'">'+l.map(card).join("")+'</ul>'};
var chips=function(a){return a.map(function(c){return '<a class="chip'+(c[2]?' on" aria-current="page':'')+'" href="'+c[1]+'">'+esc(T(c[0]))+'</a>'}).join("")};
function draw(){
  head.innerHTML='<p class="crumb"><a href="index.html">'+esc(T("Home"))+'</a> / <a href="ready-products.html">'+esc(T("Ready Catalogue"))+'</a> / '+(sec?'<a href="'+to()+'">'+esc(T("Ready designs"))+'</a> / '+esc(T(sec.n)):esc(T("Ready designs")))+'</p>'+
    '<h1>'+esc(T(sec?sec.n:"Signature designs, ready to order"))+'</h1>'+(sec?'':'<p class="lead">'+esc(T("Finished pieces designed by our team. Order one as it is, or tell us what to change."))+'</p>')+
    '<nav class="pchips" aria-label="'+esc(T("Sections"))+'">'+chips([["All sections",to(),!sec]].concat(SEC.map(function(s){return [s.n,to(s),s===sec]})))+'</nav>';
  if(sec){var l=sec.l.filter(function(d){return !grp||d[1]===grp});
    box.innerHTML=(sec.g.length>1?'<nav class="pchips rsub" aria-label="'+esc(T("Who it is for"))+'">'+chips([["All",to(sec),!grp]].concat(sec.g.filter(function(g){return sec.l.some(function(d){return d[1]===g})}).map(function(g){return [g,to(sec,g),g===grp]})))+'</nav>':'')+grid(l);return}
  box.innerHTML=SEC.map(function(s){var f=s.first.map(function(c){return s.l.filter(function(d){return d[0]===c})[0]}).filter(Boolean);if(f.length<5)f=s.l.slice(0,10);
    return '<section class="rsec" id="'+s.id+'"><div class="ptop"><h2>'+esc(T(s.n))+'</h2>'+(f.length<s.l.length?'<a class="btn btn-ghost" href="'+to(s)+'">'+esc(T("See all in "+s.n))+'</a>':'')+'</div>'+grid(f,f.length<s.l.length)+'</section>'}).join("")}
function show(d){
  if(!d)return;
  cur=d;var n=no(d),cl=d[4]==="c";
  dlg.innerHTML='<div class="rd"><div class="rp'+(d[5]>1?"":" one")+'"><img src="'+src(d)+'" alt="'+esc(T(d[2]))+'" width="660" height="880">'+(d[5]>1?'<img src="'+src(d,1)+'" alt="'+esc(T(second(d)))+'" width="660" height="880">':'')+'</div>'+
   '<form class="rt" method="dialog"><button type="button" class="rx" data-rx aria-label="'+esc(T("Close"))+'">&times;</button><h2 id="rdy-t">'+esc(T(d[2]))+'</h2><p class="mu">'+esc(T("Product number"))+' <bdi>'+n+'</bdi></p><p class="pr">'+esc(T("Price on request"))+'</p>'+
   CH[d[4]].map(function(c,i){return '<fieldset><legend>'+esc(T(c[0]))+'</legend><div class="ops">'+c[1].map(function(o,k){return '<label><input type="radio" name="o'+i+'" value="'+esc(o)+'"'+(!cl&&k===0?" checked":"")+'><span>'+(/^[\dA-Z]+$/.test(o)||/cm$/.test(o)?'<bdi>'+esc(T(o))+'</bdi>':esc(T(o)))+'</span></label>'}).join("")+'</div></fieldset>'}).join("")+
   '<label class="nt" for="rdy-n">'+esc(T(cl?"Changes you would like (optional)":"Colour, size or other notes (optional)"))+'<textarea id="rdy-n" rows="3" maxlength="300" placeholder="'+esc(T(cl?"For example another colour, or your logo on the chest":"For example 240 cm wide, in olive green"))+'"></textarea></label>'+
   '<p class="er" role="alert" hidden></p><button type="button" class="btn btn-primary" data-ro>'+esc(T(cl?"Order this design":"Order this piece"))+'</button><p class="fi">'+esc(T("It is added to your request. Your account manager replies with the price before anything is made."))+'</p></form></div>';
  if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
/* the browser's Back closes the window by itself (i18n.js) */
box.addEventListener("click",function(e){var b=e.target.closest("[data-d]");if(b)show(by(b.dataset.d))});
dlg.addEventListener("close",function(){cur=null});
dlg.addEventListener("change",function(){dlg.querySelector(".er").hidden=true});
dlg.addEventListener("click",function(e){
  if(e.target===dlg||e.target.closest("[data-rx]"))return dlg.close();
  if(e.target.closest("[data-ro]")){var o=[].slice.call(dlg.querySelectorAll("fieldset")).map(function(f){var c=f.querySelector(":checked");return c&&c.value}),er=dlg.querySelector(".er");
    if(cur[4]==="c"&&!o[0]){er.textContent=T("Choose a size first.");er.hidden=false;return}
    var n=$("#rdy-n").value.trim(),k=no(cur)+(cur[4]==="c"?"-"+o[0]:"");
    if(RPT.has(k))RPT.toggle({k:k});
    RPT.add([{k:k,n:[T(cur[2])].concat(o.map(function(x){return T(x)})).concat(n?[n]:[]).join(isAr()?"، ":", ")}]);dlg.close()}});
window.addEventListener("pt:lang",function(){draw();if(cur)show(cur)});
/* a link to one design: ready-designs.html#d=SD-43 */
var m=/^#d=([\w-]+)/.exec(location.hash);draw();packs();if(m)show(by(m[1]))})();
