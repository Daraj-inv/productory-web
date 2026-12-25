/* Productory photos: a page opens first, then its photos arrive one by one in reading order.
   One text file holds all the photos of a page, one per line: name <TAB> data URI
   (made by tools/photos/build.py). One file per page keeps the preview under its file limit.
     <script src="photos.js" data-pack="photos/food.txt"></script>   in <head>
     <img data-ph="img/fd/closing.webp" alt="…">                     in the page
     im.src=PTP.src("img/fd/closing.webp")                           in script, at any moment
     PTP.load("photos/more.txt")                                     another file, when needed
   The first photo of a page (the hero) stays a normal image file so that it shows at once. */
(function(){
var me=document.currentScript,GIF="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7#";
var have={},packs={};
function src(k){return k?(have[k]||GIF+k):""}
function keyOf(im){var s=im.getAttribute("src")||"";return s.indexOf(GIF)===0?s.slice(GIF.length):""}
function fill(im){var k=keyOf(im);if(k&&have[k])im.src=have[k]}
function arrived(k,uri){
  if(have[k])return;
  var c=uri.indexOf(","),b=atob(uri.slice(c+1)),n=b.length,a=new Uint8Array(n);for(var i=0;i<n;i++)a[i]=b.charCodeAt(i);
  have[k]=URL.createObjectURL(new Blob([a],{type:uri.slice(5,uri.indexOf(";"))}));
  document.querySelectorAll('img[src^="'+GIF+'"]').forEach(fill);
}
function line(l){var t=l.indexOf("\t");if(t>0)try{arrived(l.slice(0,t),l.slice(t+1).trim())}catch(e){}}
/* The preview's server lets the browser keep nothing, so each visit used to download every photo again.
   A photo file is kept here after its first download. Its size (and version, where the server gives one) is
   checked on the next visit, so a changed file is always fetched again. */
var STORE="pt-photos",sig=function(r){return (r.headers.get("etag")||r.headers.get("last-modified")||"")+"|"+(r.headers.get("content-length")||"")};
function kept(url){return Promise.resolve().then(function(){return caches.open(STORE)}).then(function(c){return c.match(url)}).then(function(k){
  if(!k)return null;return fetch(url,{method:"HEAD"}).then(function(h){return h.ok&&/\d/.test(sig(h))&&sig(h)===k.headers.get("x-sig")?k:null})}).catch(function(){return null})}
function keep(url,r){try{if(/\d/.test(sig(r)))var c=r.clone(),s=sig(r);else return;
  caches.open(STORE).then(function(st){return st.put(url,new Response(c.body,{headers:{"content-type":"text/plain","x-sig":s}}))}).catch(function(){})}catch(e){}}
function read(url){return kept(url).then(function(k){if(k)return k;return fetch(url,{priority:"low"}).then(function(r){
  if(!r.ok)throw new Error(url+" "+r.status);keep(url,r);return r})}).then(function(r){
  if(!r.body||!r.body.getReader)return r.text().then(function(t){t.split("\n").forEach(line)});
  var rd=r.body.getReader(),dec=new TextDecoder(),buf=[];
  function next(){return rd.read().then(function(x){
    if(x.done){line(buf.join(""));return}
    var p=dec.decode(x.value,{stream:true}).split("\n");buf.push(p[0]);
    for(var i=1;i<p.length;i++){line(buf.join(""));buf=[p[i]]}
    return next()})}
  return next()})}
function load(url){
  if(!packs[url]){var go=function(left){return read(url).catch(function(e){if(left<=0)throw e;return new Promise(function(r){setTimeout(r,800)}).then(function(){return go(left-1)})})};
    packs[url]=go(3);packs[url].catch(function(){delete packs[url]})}
  return packs[url]}
window.PTP={src:src,load:load,has:function(k){return !!have[k]}};
/* a placeholder put in the page after its photo arrived is filled as soon as it loads */
document.addEventListener("load",function(e){if(e.target&&e.target.tagName==="IMG")fill(e.target)},true);
var st=document.createElement("style");st.textContent='img[src^="data:image/gif"]{background:#EEF0F6}';document.head.appendChild(st);
function start(){document.querySelectorAll("img[data-ph]").forEach(function(im){if(!im.getAttribute("src"))im.src=src(im.dataset.ph)});
  var packs=((me&&me.getAttribute("data-pack"))||"").split(/\s+/).filter(Boolean);
  if(packs.length)(window.PT_first?window.PT_first():Promise.resolve()).then(function(){packs.forEach(function(u){load(u).catch(function(){})})})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
