/* Ready Products: one product type with its finished, designed products (rp-items.js, made by tools/ready/build.py) */
(function(){
  var D=window.RP_DATA,X=window.RP_ITEMS,P=window.PT_PRICES||{};var $=function(s){return document.querySelector(s)};
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var slug=document.documentElement.getAttribute("data-type")||new URLSearchParams(location.search).get("t")||"tshirt";
  slug=D.fold[slug]||slug;
  var d=D.doors.filter(function(x){return x.s===slug})[0]||D.doors[0];
  var cat=D.cats.filter(function(c){return c.id===d.cat})[0],door=X[d.s];
  PTP.load("photos/rf-"+d.k+".txt").catch(function(){});
  if(!document.documentElement.hasAttribute("data-type"))document.title=d.n+": finished products | Productory";
  $("#crumb").innerHTML='<a href="ready-products.html">Ready Catalogue</a> / <a href="ready-products.html#c-'+cat.id+'">'+esc(cat.n)+'</a> / '+esc(d.n);
  $("#th").textContent=d.n;
  $("#tlead").innerHTML='<b>'+door.i.length+' finished products</b>. '+esc(d.i)+'. Add the ones you like to your request, and we put your brand on them.';

  /* neighbours: same group, or the whole category when the group is small */
  var near=D.doors.filter(function(x){return x.cat===d.cat&&x.sub===d.sub});if(near.length<4)near=D.doors.filter(function(x){return x.cat===d.cat});
  $("#sibs").innerHTML=near.map(function(x){return '<a class="chip'+(x===d?' on" aria-current="page':'')+'" href="ready-type.html?t='+x.s+'">'+esc(x.n)+'</a>'}).join("");
  var cur=$("#sibs .on"),row=$("#sibs");if(cur&&row.scrollWidth>row.clientWidth){var a=cur.getBoundingClientRect(),b=row.getBoundingClientRect();row.scrollLeft+=a.left+a.width/2-b.left-b.width/2};

  /* photo, name, who, Studio product, price */
  function price(k){var a=k.split("."),v=(P[a[0]]||{})[a[1]];return a[0]==="from"?{e:v[0],u:v[1]}:{e:v[v.length-1],u:"piece"}}
  var list=door.i.map(function(r,i){var p=price(r[4]||door.p);return {i:i,src:"img/"+r[0]+".webp",n:r[1],g:r[2],st:r[3],e:p.e,u:p.u}});
  var who=[];["Men","Women","Kids","Baby","Unisex"].forEach(function(g){if(list.some(function(r){return r.g===g}))who.push(g)});
  var body=$("#body"),g="All";
  var acts=function(r){var on=RPT.has(r.n);
    return '<div class="act"><button type="button" class="btn btn-primary'+(on?' added':'')+'" data-n="'+esc(r.n)+'" aria-pressed="'+on+'">'+(on?'Added':'Add to request')+'</button>'+
      (r.st?'<a class="btn btn-ghost" href="studio.html?p='+encodeURIComponent(r.st)+'">Add your logo</a>':'<a class="btn btn-ghost" href="index.html#quote">Talk to Us</a>')+'</div>'};
  var cost=function(r){return '<p class="pr">From <b data-egp="'+r.e+'"></b> <span>per '+esc(r.u)+'</span></p>'};
  body.innerHTML=(who.length>1?'<div class="tool"><div class="subs" role="group" aria-label="Who it is for">'+["All"].concat(who).map(function(x,i){return '<button type="button" class="chip'+(i?'':' on')+'" data-g="'+x+'" aria-pressed="'+!i+'">'+x+'</button>'}).join("")+'</div></div>':'')+
    '<div class="vgrid" id="vg"></div><p class="note">Prices are sample "From" prices for large orders. Your final price depends on material, quantity and branding method, and we compare up to 5 factory quotes for every product. Minimum order is confirmed with your offer.</p>'+
    '<div class="band"><div><h2>Need something made to your design?</h2><p>Tell us your idea, a photo or a sample. We find the right factory and make it under your brand.</p></div><div class="ctas"><a class="btn btn-primary" href="index.html#quote">Send Your Request</a>'+(list.some(function(r){return r.st})?'<a class="btn btn-ghost" href="design-your-own.html">Design Your Own</a>':'')+'</div></div>';
  function draw(){
    $("#vg").innerHTML=list.filter(function(r){return g==="All"||r.g===g}).map(function(r){
      return '<article class="var"><button type="button" class="pic" data-v="'+r.i+'" aria-label="See it larger"><img src="'+PTP.src(r.src)+'" alt="'+esc(r.n)+'" width="560" height="700"></button><h3>'+esc(r.n)+'</h3>'+cost(r)+acts(r)+'</article>'}).join("");
    window.PTC&&PTC.paint()}
  var dlg=$("#view");
  function view(r){dlg.querySelector(".vw").innerHTML='<img src="'+PTP.src(r.src)+'" alt="'+esc(r.n)+'" width="560" height="700"><div class="vt"><p class="vs">'+esc(d.n)+'</p><h2>'+esc(r.n)+'</h2>'+cost(r)+
      '<ul class="ticks"><li>Your logo, colours and packaging</li><li>Sample before production</li><li>Fixed quote</li><li>WhatsApp reply in 24h</li></ul>'+acts(r)+'</div>';
    window.PTC&&PTC.paint();if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
  document.addEventListener("click",function(e){var c=e.target.closest(".tool .chip");
    if(c){g=c.dataset.g;body.querySelectorAll(".tool .chip").forEach(function(x){x.classList.toggle("on",x===c);x.setAttribute("aria-pressed",x===c)});draw();return}
    var v=e.target.closest("[data-v]");if(v){view(list[+v.dataset.v]);return}
    if(e.target===dlg||e.target.closest("#view .vx")){dlg.close();return}
    var b=e.target.closest("[data-n]");if(b)RPT.toggle(b.dataset.n)});
  window.addEventListener("rp:tray",function(){document.querySelectorAll("[data-n]").forEach(function(b){var on=RPT.has(b.dataset.n);b.textContent=on?"Added":"Add to request";b.classList.toggle("added",on);b.setAttribute("aria-pressed",on)})});
  draw();
})();
