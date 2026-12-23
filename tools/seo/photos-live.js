/* Launch copy of photos.js: on real hosting every photo is an ordinary image file, so search
   engines can find it and the browser can cache it. Same calls as photos.js. */
(function(){
function src(k){return k?"/"+String(k).replace(/^\//,""):""}
window.PTP={src:src,load:function(){return Promise.resolve()},has:function(){return true}};
/* photos named by a script after the page opened */
function fill(r){r.querySelectorAll("img[data-ph]:not([src])").forEach(function(im){im.src=src(im.dataset.ph)})}
function start(){fill(document);new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1&&n.parentNode)fill(n.parentNode)})})}).observe(document.body,{childList:true,subtree:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
