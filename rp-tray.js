/* Ready Products request list: shared by ready-products.html and ready-type.html (saved in this browser). */
(function(){
  var K="productory-request";
  function get(){try{return JSON.parse(localStorage.getItem(K))||[]}catch(e){return []}}
  /* an entry is a product {k: its number, n: its name} or, from a kit, the name of a type */
  var key=function(x){return x&&x.k||x},esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")};
  var at=function(a,k){for(var i=0;i<a.length;i++)if(key(a[i])===k)return i;return -1};
  function save(a){try{localStorage.setItem(K,JSON.stringify(a))}catch(e){}paint();window.dispatchEvent(new Event("rp:tray"))}
  var el=document.createElement("div");el.className="tray";
  el.innerHTML='<div class="tpanel" id="tpanel" role="dialog" aria-label="Your request"><h3>Your request</h3><small>One request, one reply. Your account manager answers on WhatsApp within 24 hours with your options and prices.</small><ul></ul><div class="row"><a class="btn btn-primary" href="index.html#quote">Send request</a><button type="button" class="btn btn-ghost" data-clear>Clear</button></div></div><button type="button" aria-expanded="false" aria-controls="tpanel">Your request <em data-noi18n>0</em></button>';
  function paint(){var a=get();el.classList.toggle("on",a.length>0);if(!a.length)el.classList.remove("open");
    el.querySelector("em").textContent=a.length;
    el.querySelector("ul").innerHTML=a.map(function(x,i){return '<li><span><bdi>'+esc(x.n||x)+'</bdi>'+(x.k?' <small data-noi18n dir="ltr">'+esc(x.k)+'</small>':'')+(x.m&&x.m.length?'<br><small>'+x.m.map(function(q){return '<bdi>'+esc(q[1])+'</bdi>'}).join(', ')+'</small>':'')+'</span><button type="button" data-i="'+i+'" aria-label="Remove">Remove</button></li>'}).join("")}
  el.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;
    if(t.dataset.i!=null){var a=get();a.splice(+t.dataset.i,1);save(a);return}
    if(t.hasAttribute("data-clear")){save([]);return}
    if(t.parentNode===el){var o=!el.classList.contains("open");el.classList.toggle("open",o);t.setAttribute("aria-expanded",o)}});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")el.classList.remove("open")});
  window.RPT={get:get,has:function(k){return at(get(),k)>=0},
    add:function(list){var a=get();list.forEach(function(n){if(at(a,key(n))<0)a.push(n)});save(a);el.classList.add("open")},
    /* the materials the client chose for a product that is already in the list */
    note:function(k,m){var a=get(),i=at(a,k);if(i>=0&&a[i].k){a[i].m=m;save(a)}},
    toggle:function(n){var a=get(),i=at(a,key(n));if(i<0)a.push(n);else a.splice(i,1);save(a);return i<0}};
  function mount(){document.body.appendChild(el);paint()}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
