/* Design Your Own: categories first, then types, then the blank products. Products come from the Studio's own list
   (sv2-data.js), so both always show the same. Address: design-your-own.html#c=Clothing&s=Dresses */
(function(){
var S=window.SV2,$=function(s){return document.querySelector(s)},T=function(s){return window.PT?PT(s):s},isAr=function(){return !!(window.PT_lang&&PT_lang()==="ar")};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
/* photo of a category or type: a worn / in-use photo (img/dy) or a product photo. Without one, its first product is shown.
   After a change: python3 tools/photos/dyo_covers.py && python3 tools/photos/build.py dyo */
var COVER={
"Clothing":"wm_12","Modest & Gulf wear":"wg_04","Sport & fitness":"wu_13","Uniforms & workwear":"wu_01","Bags, caps & accessories":"hd_05","Home textiles":"hm_01","Wall art & decor":"ob_08",
"Beauty & personal care":"img/rp/76.webp","Food & beverage":"ob_13","Hotel supplies":"img/rp/78.webp","Corporate gifts & giveaways":"ob_02","Phone & tech accessories":"ob_07","Packaging & printing":"ob_12"};
var COVERS={
"T-shirts & polos":"wm_01","Shirts & blouses":"ww_18","Sweatshirts & hoodies":"ww_12","Jackets & coats":"wm_18","Dresses":"ww_23","Sleepwear & loungewear":"ww_25","Kids & baby wear":"wk_16","Socks":"bg_08",
"Abayas":"wg_27","Kaftans & modest wear":"wg_12","Gulf & traditional wear":"wg_22","Hijabs & scarves":"wg_19",
"Yoga, gym & fitness":"wu_23","Sportswear":"wu_22","Swimwear & burkinis":"wg_18","Fitness accessories":"img/rf/gym2.webp",
"Hotel":"wu_16","Restaurant & kitchen":"wu_03","Corporate & airline":"wu_19","Healthcare":"wu_05","School":"wk_24","Security, retail & service":"wu_09","Workwear & safety":"wu_07",
"Caps & hats":"hd_01","Bags":"bg_02","Bedding & pillows":"hm_03","Towels & bathrobes":"hm_07","Cushions & curtains":"hm_02","Table & kitchen linen":"hm_09","Blankets & throws":"hm_05","Baby bedding":"img/rf/E36.webp",
"Skin, hair & body care":"img/rf/C48.webp","Fragrance":"img/rf/C4.webp","Men's grooming":"img/rf/C45.webp","Makeup":"img/rf/C24.webp",
"Dates & dried fruits":"img/rf/O23.webp","Coffee & tea":"ob_13","Honey, spreads & spices":"img/rp/88.webp","Snacks & sweets":"img/rf/O13.webp","Drinks":"img/rf/O27.webp",
"Guest amenities":"img/rp/78.webp","Room items":"img/rf/A17.webp","Welcome & gift food packs":"img/rf/O8.webp",
"Gift sets & tech gifts":"img/rp/106.webp","Drinkware":"ob_01","Notebooks & stationery":"ob_05","Signs & displays":"ob_10",
"Boxes":"ob_11","Luxury boxes":"img/rp/91.webp","Pouches & mailers":"img/rf/K18.webp","Paper bags":"ob_12","Bottles, jars & tubes":"img/rp/98.webp","Labels & stickers":"img/rp/100.webp","Food service":"ob_14","Shipping & protective":"img/rf/G32.webp","Printing":"img/rf/G33.webp"};
/* end of covers */
var cover=function(id){return PTP.src(id.indexOf("img/")===0?id:"img/dy/"+id+".webp")};

/* photos of the blank products: the T-shirts are files, the rest arrives per category (ci-*.js, shared with the Studio) */
var asked={};
function photos(cn){var f=S.ci[cn];if(!f||asked[cn])return;asked[cn]=1;var s=document.createElement("script");s.src=f;s.async=true;s.onload=paint;s.onerror=function(){asked[cn]=0};document.head.appendChild(s)}
function pic(p){return p.tee?"img/ts/"+p.tee+"-s.webp":(window.PT_CIMG||{})[p.k||p.sub+"|"+p.n]||""}
function paint(){document.querySelectorAll("#pick img[data-id]").forEach(function(im){var u=pic(ALL[im.dataset.id]);if(u&&im.getAttribute("src")!==u)im.src=u})}
var ALL={},LIST=[];S.cats.forEach(function(c){c.subs.forEach(function(s){s.items.forEach(function(p){var o={id:p.id,n:p.n,g:p.g,k:p.k,tee:p.tee,sub:s.n,cat:c.n};ALL[p.id]=o;LIST.push(o)})})});

/* where we are */
var cat=null,sub=null,g="All",q="";
function read(){var h=new URLSearchParams(location.hash.slice(1));cat=S.cats.filter(function(c){return c.n===h.get("c")})[0]||null;
  sub=cat?cat.subs.filter(function(s){return s.n===h.get("s")})[0]||(cat.subs.length===1?cat.subs[0]:null):null;g="All";q="";$("#q").value=""}
var link=function(c,s){return "#c="+encodeURIComponent(c)+(s?"&s="+encodeURIComponent(s):"")};
/* Arabic counting takes a different form for 1, 2, 3-10 and 11+ */
var count=function(n){if(!isAr())return n+(n===1?" product":" products");var r=n%100;return n===1?"منتج واحد":n===2?"منتجان":r>=3&&r<=10?n+" منتجات":r>=11?n+" منتجًا":n+" منتج"};
var size=function(c){return c.subs.reduce(function(a,s){return a+s.items.length},0)};

function tile(href,name,n,im,small){return '<a class="ptile" href="'+href+'">'+im+'<span class="tx"><b>'+esc(T(name))+'</b><small>'+count(n)+'</small>'+(small?'<span class="in">'+esc(small)+'</span>':'')+'</span></a>'}
function cards(l){return '<div class="dgrid">'+l.map(function(p){var many=p.g&&l.some(function(x){return x.g!==p.g});
  return '<a class="dcard" href="studio.html?p='+encodeURIComponent(p.id)+'"><span class="ph"><img data-id="'+esc(p.id)+'" src="'+(pic(p)||BLANK)+'" alt="" width="360" height="360"></span><span class="tx">'+(many?'<small>'+esc(T(p.g))+'</small>':'')+'<b>'+esc(T(p.n))+'</b><span class="btn btn-ghost">'+esc(T("Design this"))+'</span></span></a>'}).join("")+'</div>'}
var BLANK="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/* search: English names, and the Arabic ones once Arabic is on */
var fold=function(s){return String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[’']/g,"")};
var stem=function(w){w=w.replace(/^ال(?=.{3})/,"");return w.length>4?w.replace(/(ات|ين|ies|es|s)$/,""):w.length>3?w.replace(/(s|ه)$/,""):w};
function found(){var w=fold(q).split(/[\s\-]+/).filter(Boolean).map(stem);
  return LIST.filter(function(p){var h=fold(p.n+" "+p.sub+" "+p.cat+" "+p.g+" "+(isAr()?T(p.n)+" "+T(p.sub)+" "+T(p.g):""));return w.every(function(x){return h.indexOf(x)>=0})})}

function draw(){
  var H="",crumb="",title,cats=S.cats;
  if(q){var l=found();title=l.length?T("Search results"):T("No product found");
    H='<div class="ptop"><div><h2>'+title+'</h2><p>'+(l.length?count(l.length):esc(T("Try another word, or tell us what you need and we will find it.")))+'</p></div><button type="button" class="btn btn-ghost" data-all>'+esc(T("All categories"))+'</button></div>'+(l.length?cards(l.slice(0,120)):'');
    l.slice(0,120).forEach(function(p){if(!p.tee)photos(p.cat)})}
  else if(!cat){
    H='<div class="ptop"><div><h2>'+esc(T("Choose a category"))+'</h2></div></div><div class="ptiles">'+cats.map(function(c){return tile(link(c.n),c.n,size(c),'<img src="'+cover(COVER[c.n]||"")+'" alt="" width="560" height="700">',c.subs.length>1?c.subs.slice(0,3).map(function(s){return T(s.n)}).join(isAr()?"، ":", "):"")}).join("")+'</div>'}
  else{
    photos(cat.n);
    crumb='<nav class="pcrumb" aria-label="'+esc(T("You are here"))+'"><a href="#">'+esc(T("All categories"))+'</a><span>/</span>'+(sub&&cat.subs.length>1?'<a href="'+link(cat.n)+'">'+esc(T(cat.n))+'</a><span>/</span><b>'+esc(T(sub.n))+'</b>':'<b>'+esc(T(cat.n))+'</b>')+'</nav>';
    if(!sub)H=crumb+'<div class="ptop"><div><h2>'+esc(T(cat.n))+'</h2><p>'+count(size(cat))+'</p></div></div><div class="ptiles">'+cat.subs.map(function(s){var f=ALL[s.items[0].id];
        return tile(link(cat.n,s.n),s.n,s.items.length,COVERS[s.n]?'<img src="'+cover(COVERS[s.n])+'" alt="" width="560" height="700">':'<img data-id="'+esc(f.id)+'" src="'+(pic(f)||BLANK)+'" alt="" width="560" height="700">')}).join("")+'</div>';
    else{var a=sub.items.map(function(p){return ALL[p.id]}),gs=["Men","Women","Kids","Unisex"].filter(function(x){return a.some(function(p){return p.g===x})});
      var chips=cat.subs.length>1?'<nav class="pchips" aria-label="'+esc(T(cat.n))+'">'+cat.subs.map(function(s){return '<a class="chip'+(s===sub?' on" aria-current="page':'')+'" href="'+link(cat.n,s.n)+'">'+esc(T(s.n))+'</a>'}).join("")+'</nav>':'';
      var l2=a.filter(function(p){return g==="All"||p.g===g});
      H=crumb+'<div class="ptop"><div><h2>'+esc(T(sub.n))+'</h2><p>'+count(l2.length)+'</p></div>'+(gs.length>1?'<div class="gfil" role="group" aria-label="'+esc(T("Who it is for"))+'">'+["All"].concat(gs).map(function(x){return '<button type="button" data-g="'+x+'" aria-pressed="'+(x===g)+'">'+esc(T(x))+'</button>'}).join("")+'</div>':'')+'</div>'+chips+cards(l2)}}
  $("#pick").innerHTML=H;
  var on=$(".pchips .on"),row=$(".pchips");if(on&&row.scrollWidth>row.clientWidth){var a=on.getBoundingClientRect(),b=row.getBoundingClientRect();row.scrollLeft+=a.left+a.width/2-b.left-b.width/2}}

/* the hash moves the page: land at the top of the products, with working Back */
var pos={},here=location.hash;
function go(){pos[here]=scrollY;here=location.hash;read();draw();
  var back=popped;popped=false;
  var y=back&&pos[here]!=null?pos[here]:cat?$("#products").getBoundingClientRect().top+scrollY-74:0;scrollTo({top:y,behavior:"instant"})}
var popped=false,clicked=false;
document.addEventListener("click",function(e){var a=e.target.closest("#pick a[href^='#']");
  if(a){clicked=true;if(a.getAttribute("href")==="#"){e.preventDefault();clicked=false;history.pushState(null,"",location.pathname+location.search);go()}return}
  var b=e.target.closest("#pick [data-g]");if(b){g=b.dataset.g;draw();return}
  if(e.target.closest("#pick [data-all]")){q="";$("#q").value="";if(location.hash)history.pushState(null,"",location.pathname+location.search);go()}});
window.addEventListener("popstate",function(){if(!clicked){popped=true;if(location.hash===here){popped=false;return}go();done=true}clicked=false});
var done=false;window.addEventListener("hashchange",function(){if(done){done=false;return}go()});
if("scrollRestoration" in history)history.scrollRestoration="manual";
var t;$("#q").addEventListener("input",function(e){clearTimeout(t);t=setTimeout(function(){q=e.target.value.trim();draw()},180)});
$("#q").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();clearTimeout(t);q=e.target.value.trim();draw();$("#products").scrollIntoView({block:"start"})}});
window.addEventListener("pt:lang",draw);
read();draw();if(cat)addEventListener("load",function(){scrollTo({top:$("#products").getBoundingClientRect().top+scrollY-74,behavior:"instant"})});
})();
