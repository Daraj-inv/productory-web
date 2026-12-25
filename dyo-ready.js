/* Ready designs on Design Your Own: our own designs, ordered as they are or with changes.
   ON:false hides the whole section. PREVIEW:true shows the full collection while the site is private. Before the public launch set it to false (the page then keeps a small
   selection, and ?all=1 still opens everything for the team) and leave photos/in-3.txt out: the full collection is for the client portal. */
(function(){
var ON=true,PREVIEW=true,D=window.DYO_READY||[];if(!ON||!D.length)return;
var ALL=PREVIEW||/[?&]all=1/.test(location.search),L=D.filter(function(d){return ALL||d[3]!=="team"}),MIX="03 43 56a 20 45 57b 41 66 30 47 65a 09 44 67b 53".split(" "),box=$("#rdy"),dlg=$("#rdy-d"),grp="",cur=null,wide=false;
var GR=["Men","Women","Abayas","Furniture","Wall art and decor"].filter(function(g){return L.some(function(d){return d[1]===g})});
/* MIX: the first rows of "All", clothes and home pieces side by side */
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
  (d[5]>1?'<button type="button" class="fl" aria-pressed="false">'+esc(T(second(d)))+'</button>':'')+'<div class="tx"><b>'+esc(T(d[2]))+'</b><small>'+esc(T(d[1]))+'</small></div></li>'}
function packs(){PTP.load("photos/in-1.txt").catch(function(){}).then(function(){if(wide||grp||cur||ALL)rest()})}
function rest(){PTP.load("photos/in-2.txt").catch(function(){});if(ALL)PTP.load("photos/in-3.txt").catch(function(){})}
/* the page keeps this section on its first view only: not over a category or search results */
function away(){return /[#&]c=/.test(location.hash)||$("#q").value.trim()}
function draw(){
  box.hidden=!!away();if(box.hidden)return;
  var l=L.filter(function(d){return !grp||d[1]===grp}),first=l;
  if(!wide&&!grp){first=MIX.map(function(c){return l.filter(function(d){return d[0]===c})[0]}).filter(Boolean)}
  box.innerHTML='<div class="wrap"><div class="ptop"><div><h2>'+esc(T("Signature designs, ready to order"))+'</h2><p>'+esc(T("Finished pieces designed by our team. Order one as it is, or tell us what to change."))+'</p></div></div>'+
    '<div class="pchips" role="group" aria-label="'+esc(T("Signature designs, ready to order"))+'">'+[""].concat(GR).map(function(g){return '<button type="button" class="chip'+(g===grp?" on":"")+'" aria-pressed="'+(g===grp)+'" data-rg="'+g+'">'+esc(T(g||"All"))+'</button>'}).join("")+'</div>'+
    '<ul class="rgrid'+(first.length<l.length?" few":"")+'">'+first.map(card).join("")+'</ul>'+(first.length<l.length?'<div class="rmore"><button type="button" class="btn btn-ghost" data-rall>'+esc(T("See all designs"))+'</button></div>':'')+'</div>'}
function show(d){
  if(!d)return;
  cur=d;rest();var n=no(d),cl=d[4]==="c";
  dlg.innerHTML='<div class="rd"><div class="rp'+(d[5]>1?"":" one")+'"><img src="'+src(d)+'" alt="'+esc(T(d[2]))+'" width="660" height="880">'+(d[5]>1?'<img src="'+src(d,1)+'" alt="'+esc(T(second(d)))+'" width="660" height="880">':'')+'</div>'+
   '<form class="rt" method="dialog"><button type="button" class="rx" data-rx aria-label="'+esc(T("Close"))+'">&times;</button><h2 id="rdy-t">'+esc(T(d[2]))+'</h2><p class="mu">'+esc(T("Product number"))+' <bdi>'+n+'</bdi></p><p class="pr">'+esc(T("Price on request"))+'</p>'+
   CH[d[4]].map(function(c,i){return '<fieldset><legend>'+esc(T(c[0]))+'</legend><div class="ops">'+c[1].map(function(o,k){return '<label><input type="radio" name="o'+i+'" value="'+esc(o)+'"'+(!cl&&k===0?" checked":"")+'><span>'+(/^[\dA-Z]+$/.test(o)||/cm$/.test(o)?'<bdi>'+esc(T(o))+'</bdi>':esc(T(o)))+'</span></label>'}).join("")+'</div></fieldset>'}).join("")+
   '<label class="nt" for="rdy-n">'+esc(T(cl?"Changes you would like (optional)":"Colour, size or other notes (optional)"))+'<textarea id="rdy-n" rows="3" maxlength="300" placeholder="'+esc(T(cl?"For example another colour, or your logo on the chest":"For example 240 cm wide, in olive green"))+'"></textarea></label>'+
   '<p class="er" role="alert" hidden></p><button type="button" class="btn btn-primary" data-ro>'+esc(T(cl?"Order this design":"Order this piece"))+'</button><p class="fi">'+esc(T("It is added to your request. Your account manager replies with the price before anything is made."))+'</p></form></div>';
  if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
box.addEventListener("click",function(e){var b=e.target.closest("[data-rg]");
  if(b){grp=b.dataset.rg;rest();draw();var on=box.querySelector('[data-rg="'+grp+'"]');if(on)on.focus({preventScroll:true});return}
  if(e.target.closest("[data-rall]")){wide=true;rest();draw();return}
  var f=e.target.closest(".fl");if(f){var li=f.parentNode,o=!li.classList.contains("on");rest();li.classList.toggle("on",o);f.setAttribute("aria-pressed",o);var d=by(li.querySelector("[data-d]").dataset.d);f.textContent=T(o?"Front":second(d))}});
box.addEventListener("pointerover",function once(){rest();box.removeEventListener("pointerover",once)});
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
window.addEventListener("hashchange",draw);window.addEventListener("popstate",draw);
var t;$("#q").addEventListener("input",function(){clearTimeout(t);t=setTimeout(draw,190)});
window.addEventListener("pt:lang",function(){draw();if(cur)show(cur)});
/* a link to one design: design-your-own.html#d=SD-43 */
var m=/^#d=([\w-]+)/.exec(location.hash);draw();packs();if(m)show(by(m[1]))})();
