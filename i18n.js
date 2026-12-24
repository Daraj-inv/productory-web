/* Productory i18n: English <-> Arabic (RTL).
   Put this in <head>, before every other script:
     <script src="i18n.js" data-ar="ar.js"></script>            shared Arabic
     <script src="i18n.js" data-ar="ar.js ar-page.js"></script>  shared + page Arabic
   English lives in the page. The Arabic files are downloaded only when Arabic is needed, and the
   button answers from the first moment, even while the page is still loading.
   Dictionaries: Object.assign(window.PT_AR=window.PT_AR||{},{"English":"Arabic"}). Keys are the English
   text, with numbers written as {0}, {1}… so dynamic values (prices, counts) still translate.
   Page words win over shared words, whichever arrives first. */
(function(){
if(window.PT_set)return;
var me=document.currentScript,root=document.documentElement;
/* on the launched site each language has its own address (tools/seo/build.py): data-other is this page in
   the other language. Without it, as in the preview, one page holds both and the button switches in place */
var OTHER=root.getAttribute("data-other"),FIXED=OTHER?root.lang:null;
var FILES=((me&&me.getAttribute("data-ar"))||"").split(/\s+/).filter(Boolean);
var AR=window.PT_AR||{};
/* the shared words are kept for this visit, so later pages turn Arabic without downloading them again */
var CK="pt-words",sharing=false;
function keep(v){try{sessionStorage.setItem(CK,JSON.stringify({f:FILES[0],t:Date.now(),w:v}))}catch(e){}}
function kept(){try{var c=JSON.parse(sessionStorage.getItem(CK));return c&&c.f===FILES[0]?c:null}catch(e){return null}}
/* a file that assigns window.PT_AR={…} adds its words instead of wiping the page's own */
try{Object.defineProperty(window,"PT_AR",{configurable:true,get:function(){return AR},set:function(v){if(!v||v===AR)return;if(sharing)keep(v);for(var k in v)if(!Object.prototype.hasOwnProperty.call(AR,k))AR[k]=v[k]}})}catch(e){}
var INLINE={B:1,STRONG:1,EM:1,I:1,SPAN:1,BR:1,A:1,SMALL:1,SUP:1,SUB:1,TSPAN:1};
var SKIP={SCRIPT:1,STYLE:1,NOSCRIPT:1,SVG:0,TEXTAREA:1,CODE:1};
var ATTRS=["placeholder","aria-label","alt","title"];
var lang="en";
var NUM=/\d[\d,.]*\d|\d/g;
function norm(s){return s.replace(/\s+/g," ").trim()}
function tpl(s){var n=[];var k=s.replace(NUM,function(m){n.push(m);return "{"+(n.length-1)+"}"});return {k:k,n:n}}
function tr(s){
  if(s==null)return s;var t=norm(s);if(!t)return s;
  if(AR[t]!=null)return AR[t];
  if(t.indexOf("&amp;")>=0){var t2=t.replace(/&amp;/g,"&");if(AR[t2]!=null)return AR[t2].replace(/&/g,"&amp;");t=t2}
  var p=tpl(t);if(p.n.length&&AR[p.k]!=null)return AR[p.k].replace(/\{(\d+)\}/g,function(_,i){return p.n[+i]});
  return null;
}
/* a loose text next to a number or a link keeps the spaces around it, so words never stick together */
function gaps(en,ar){return (/^\s/.test(en)&&/^[\p{L}\p{N}(]/u.test(ar)?" ":"")+ar+(/\s$/.test(en)&&/[^\s]$/.test(ar)?" ":"")}
window.PT=function(s){if(lang!=="ar")return s;var r=tr(s);return r==null?s:r};
window.PT_lang=function(){return lang};
/* segmentation: an element whose direct children are text + inline tags only is one unit */
function isUnit(el){
  var hasText=false;
  for(var c=el.firstChild;c;c=c.nextSibling){
    if(c.nodeType===3){if(c.nodeValue.trim())hasText=true}
    else if(c.nodeType===1){if(!INLINE[c.tagName]||c.hasAttribute("data-noi18n")||c.children.length&&!allInline(c))return false}
  }
  return hasText;
}
function allInline(el){for(var i=0;i<el.children.length;i++){var c=el.children[i];if(!INLINE[c.tagName]||!allInline(c))return false}return true}
function units(root,cb){
  if(root.nodeType!==1||root.hasAttribute&&root.hasAttribute("data-noi18n"))return;
  if(root.tagName==="TEXTAREA"){if(root.hasAttribute("placeholder"))cb({el:root,attr:"placeholder"});return}
  if(SKIP[root.tagName])return;
  ATTRS.forEach(function(a){if(root.hasAttribute(a))cb({el:root,attr:a})});
  if(root.tagName==="svg"){root.querySelectorAll("text").forEach(function(t){cb({el:t,svg:1})});return}
  if(isUnit(root)&&root.tagName!=="BODY"){cb({el:root});root.querySelectorAll("*").forEach(function(c){ATTRS.forEach(function(a){if(c.hasAttribute(a))cb({el:c,attr:a})})});return}
  for(var c=root.firstChild;c;c=c.nextSibling){
    if(c.nodeType===3){if(c.nodeValue.trim())cb({tn:c})}
    else if(c.nodeType===1)units(c,cb);
  }
}
function apply(u){
  if(u.tn){var n=u.tn;if(lang==="ar"&&n.__ar!=null&&n.nodeValue===n.__ar)return;if(n.__ar!==n.nodeValue)n.__en=n.nodeValue;if(lang==="ar"){var r=tr(n.__en);if(r!=null){r=gaps(n.__en,r);n.nodeValue=r;n.__ar=r}}else if(n.__en!=null&&n.nodeValue===n.__ar){n.nodeValue=n.__en}return}
  var el=u.el;
  if(u.attr){var key="__en_"+u.attr,v=el.getAttribute(u.attr);if(lang==="ar"&&el["__ar_"+u.attr]!=null&&v===el["__ar_"+u.attr])return;if(el["__ar_"+u.attr]!==v)el[key]=v;if(lang==="ar"){var r2=tr(el[key]);if(r2!=null){el.setAttribute(u.attr,r2);el["__ar_"+u.attr]=r2}}else if(el[key]!=null&&v===el["__ar_"+u.attr])el.setAttribute(u.attr,el[key]);return}
  var cur=u.svg?el.textContent:el.innerHTML;
  if(lang==="ar"&&el.__ar!=null&&cur===el.__ar)return;
  if(el.__ar!==cur)el.__en=cur;
  if(lang==="ar"){var r3=tr(el.__en);if(r3!=null){if(u.svg)el.textContent=r3;else el.innerHTML=r3;el.__ar=u.svg?el.textContent:el.innerHTML}}
  else if(el.__en!=null&&cur===el.__ar){if(u.svg)el.textContent=el.__en;else el.innerHTML=el.__en}
}
var busy=false;
function run(root){busy=true;units(root||document.body,apply);busy=false}
var mo=new MutationObserver(function(ms){if(busy||lang!=="ar")return;var roots=new Set();ms.forEach(function(m){var t=m.target.nodeType===3?m.target.parentNode:m.target;if(t)roots.add(t)});busy=true;try{roots.forEach(function(r){var e=r.nodeType===1?r:r.parentNode;if(r.isConnected&&!e.closest("svg[data-noi18n]"))units(e,apply)})}finally{busy=false}});

/* ---------- remembered choice ---------- */
var KEY="productory-lang",canStore=true;
function saved(){try{return localStorage.getItem(KEY)}catch(e){canStore=false;return null}}
function remember(l){try{localStorage.setItem(KEY,l)}catch(e){canStore=false}}

/* ---------- Arabic files: fetched once, on demand, in the order listed, with
   retries. Page files run after the page is parsed, so they may use the page's own data ---------- */
var dict=null;
function loadFile(src,left){return new Promise(function(ok,no){var s=document.createElement("script");s.src=src;s.async=true;
  s.onload=ok;s.onerror=function(){s.remove();left>0?setTimeout(function(){loadFile(src,left-1).then(ok,no)},600):no(new Error(src))};document.head.appendChild(s)})}
function shared(){sharing=true;return loadFile(FILES[0],2).then(function(){sharing=false},function(e){sharing=false;throw e})}
function words(){if(!dict){
  var c=FILES.length?kept():null,first=!FILES.length?Promise.resolve():c?Promise.resolve(void(window.PT_AR=c.w)):shared();
  /* kept words older than ten minutes are refreshed in the background for the next page */
  if(c&&Date.now()-c.t>6e5)window.addEventListener("load",function(){setTimeout(function(){shared().catch(function(){})},3000)});
  dict=FILES.slice(1).reduce(function(p,f){return p.then(function(){return parsed}).then(function(){return loadFile(f,2)})},first);
  dict.catch(function(){dict=null})}return dict}
var parsed=new Promise(function(r){if(document.readyState!=="loading")r();else document.addEventListener("DOMContentLoaded",function(){r()})});

/* ---------- switching ---------- */
var want="en",turn=0;
function buttons(fn){document.querySelectorAll(".lang").forEach(fn)}
function label(l,wait){buttons(function(b){b.setAttribute("data-noi18n","");b.textContent=l==="ar"?"English":"عربي";
  b.setAttribute("aria-label",l==="ar"?"Switch to English":"التبديل إلى العربية");wait?b.setAttribute("aria-busy","true"):b.removeAttribute("aria-busy")})}
function show(l){
  lang=l;root.lang=l==="ar"?"ar":"en";root.dir=l==="ar"?"rtl":"ltr";
  run();label(l);root.classList.remove("pt-wait");
  window.dispatchEvent(new Event("pt:lang"));window.dispatchEvent(new Event("resize"));
}
function setLang(l){
  l=l==="ar"?"ar":"en";want=l;var t=++turn;remember(l);
  label(l,true);
  return Promise.all([parsed,l==="ar"?words():null]).then(function(){if(t===turn)show(l)},function(){
    if(t!==turn)return;want=lang;remember(lang);label(lang);root.classList.remove("pt-wait");root.lang="en";root.dir="ltr"});
}
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest(".lang");if(b){e.preventDefault();if(OTHER){remember(FIXED==="ar"?"en":"ar");location.href=OTHER+location.search+location.hash}else setLang(want==="ar"?"en":"ar");return}
  /* browsers that block storage: carry Arabic to the next page in the link */
  if(!OTHER&&!canStore&&want==="ar"){var a=e.target.closest&&e.target.closest("a[href]"),h=a&&a.getAttribute("href");
    if(h&&/^[\w-]+\.html/.test(h)&&!/[?&]lang=/.test(h)){var p=h.split("#");a.setAttribute("href",p[0]+(p[0].indexOf("?")<0?"?":"&")+"lang=ar"+(p[1]?"#"+p[1]:""))}}
},true);
/* collector for building the dictionary (dev only) */
window.PT_collect=function(){var out=new Set();units(document.body,function(u){var s=u.tn?u.tn.nodeValue:u.attr?u.el.getAttribute(u.attr):(u.svg?u.el.textContent:u.el.innerHTML);s=norm(s||"");if(s&&/[A-Za-z]/.test(s))out.add(tpl(s).k)});return [...out]};
window.PT_missing=function(){var out=new Set();units(document.body,function(u){var s=u.tn?u.tn.nodeValue:u.attr?u.el.getAttribute(u.attr):(u.svg?u.el.textContent:u.el.innerHTML);s=norm((s||"").replace(/<[^>]+>/g," "));if(/[A-Za-z]{2,}/.test(s.replace(/Productory|API|app\.productory\.com|WhatsApp|Unsplash|PDF|PNG|JPG|DWG|STEP|HS|SKU|PR-\d+|INV-\d+|PB-\d+|\bSA\b|\bKE\b|\bAE\b|\bKW\b|LED|USB|CNC|MDF|PVC|PPR|PET|HDPE|PCR|ABS|EVA|TPR|PU|PP|PC|LSZH|XLPE|RoHS|IEC|ISO|EN|BRC|BS|HACCP|FDA|SASO|EOS|G-Mark|CE|RGB|CMYK|DTF|UV|IP|DL|RAL|PEI|MSDS|CPNP|FIBC|QR|EUR|BB|GU\d+|XS|\d*XL|Low-E|T\d|AI|USD|CAGR/g,"")))out.add(s)});return [...out]};
window.PT_set=setLang;

/* Arabic was chosen on an earlier page: lay the page out right-to-left from the first paint and
   keep the English hidden until the Arabic is in (never longer than 4 seconds) */
var st=document.createElement("style");st.textContent="html.pt-wait body{visibility:hidden}.lang[aria-busy=true]{opacity:.6}";document.head.appendChild(st);
if(FIXED){if(FIXED==="ar")setLang("ar");else remember("en")}
else if((/[?&]lang=ar/.test(location.search)?"ar":saved())==="ar"){
  root.lang="ar";root.dir="rtl";root.classList.add("pt-wait");
  setTimeout(function(){root.classList.remove("pt-wait")},4000);
  setLang("ar");
}
parsed.then(function(){mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS})});
/* photos wait for the Arabic when a reader needs it (photos.js) */
window.PT_first=function(){return want==="ar"&&lang!=="ar"?words().catch(function(){}):Promise.resolve()};
/* English readers: fetch the Arabic quietly once the page is done, so the button is instant */
window.addEventListener("load",function(){setTimeout(function(){if(want==="en"&&!OTHER)words().catch(function(){})},2500)});
/* the Back button follows the last choice */
window.addEventListener("pageshow",function(e){if(e.persisted&&!OTHER){var s=saved()||"en";if(s!==want)setLang(s)}});
})();
