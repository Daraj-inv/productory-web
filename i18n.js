/* Productory i18n: English <-> Arabic (RTL).
   English lives in the page. Arabic comes from window.PT_AR (ar.js): keys are English text,
   with numbers written as {0}, {1}… so dynamic values (prices, counts) still translate. */
(function(){
var AR=window.PT_AR||{};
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
  if(u.tn){var n=u.tn;if(lang==="ar"&&n.__ar!=null&&n.nodeValue===n.__ar)return;if(n.__ar!==n.nodeValue)n.__en=n.nodeValue;if(lang==="ar"){var r=tr(n.__en);if(r!=null){n.nodeValue=r;n.__ar=r}}else if(n.__en!=null&&n.nodeValue===n.__ar){n.nodeValue=n.__en}return}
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
var mo=new MutationObserver(function(ms){if(busy||lang!=="ar")return;var roots=new Set();ms.forEach(function(m){var t=m.target.nodeType===3?m.target.parentNode:m.target;if(t)roots.add(t)});busy=true;roots.forEach(function(r){if(r.isConnected){units(r.nodeType===1?r:r.parentNode,apply)}});busy=false});
function setLang(l){
  lang=l;document.documentElement.lang=l==="ar"?"ar":"en";document.documentElement.dir=l==="ar"?"rtl":"ltr";
  run();
  document.querySelectorAll(".lang").forEach(function(b){b.setAttribute("data-noi18n","");b.textContent=l==="ar"?"English":"عربي";b.setAttribute("aria-label",l==="ar"?"Switch to English":"التبديل إلى العربية")});
  try{localStorage.setItem("productory-lang",l)}catch(e){}
  window.dispatchEvent(new Event("pt:lang"));window.dispatchEvent(new Event("resize"));
}
mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".lang");if(b){e.preventDefault();setLang(lang==="ar"?"en":"ar")}});
/* collector for building the dictionary (dev only) */
window.PT_collect=function(){var out=new Set();units(document.body,function(u){var s=u.tn?u.tn.nodeValue:u.attr?u.el.getAttribute(u.attr):(u.svg?u.el.textContent:u.el.innerHTML);s=norm(s||"");if(s&&/[A-Za-z]/.test(s))out.add(tpl(s).k)});return [...out]};
window.PT_missing=function(){var out=new Set();units(document.body,function(u){var s=u.tn?u.tn.nodeValue:u.attr?u.el.getAttribute(u.attr):(u.svg?u.el.textContent:u.el.innerHTML);s=norm((s||"").replace(/<[^>]+>/g," "));if(/[A-Za-z]{2,}/.test(s.replace(/Productory|API|app\.productory\.com|WhatsApp|Unsplash|PDF|PNG|JPG|DWG|STEP|HS|SKU|PR-\d+|INV-\d+|PB-\d+|\bSA\b|\bKE\b|\bAE\b|\bKW\b|LED|USB|CNC|MDF|PVC|PPR|PET|HDPE|PCR|ABS|EVA|TPR|PU|PP|PC|LSZH|XLPE|RoHS|IEC|ISO|EN|BRC|BS|HACCP|FDA|SASO|EOS|G-Mark|CE|RGB|CMYK|DTF|UV|IP|DL|RAL|PEI|MSDS|CPNP|FIBC|QR|EUR|BB|GU\d+|XS|\d*XL|Low-E|T\d|AI|USD|CAGR/g,"")))out.add(s)});return [...out]};
window.PT_set=setLang;
var saved="en";try{saved=localStorage.getItem("productory-lang")||"en"}catch(e){}
if(/[?&]lang=ar/.test(location.search))saved="ar";
if(saved==="ar")setLang("ar");
})();
