/* Ready Products: one product type with all its options (varieties) */
(function(){
  var D=window.RP_DATA,P=window.PT_PRICES||{},IMG={};D.doors.forEach(function(d){IMG[d.c]=PTP.src("img/rp/"+d.c+".webp")});var $=function(s){return document.querySelector(s)};
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var slug=document.documentElement.getAttribute("data-type")||new URLSearchParams(location.search).get("t")||"tshirt";
  var d=D.doors.filter(function(x){return x.s===slug})[0]||D.doors[0];
  var cat=D.cats.filter(function(c){return c.id===d.cat})[0];
  PTP.load("photos/ready-"+d.cat+".txt").catch(function(){});
  if(!document.documentElement.hasAttribute("data-type"))document.title=d.n+": all options | Productory Ready Products";
  $("#tfig").style.background=cat.bg;
  $("#tfig").innerHTML=IMG[d.c]?'<img src="'+IMG[d.c]+'" alt="'+esc(d.n)+'">':'';
  if(!IMG[d.c])$("#tfig").style.display="none";
  $("#crumb").innerHTML='<a href="ready-products.html">Ready Catalogue</a> / <a href="ready-products.html#c-'+cat.id+'">'+esc(cat.n)+'</a> / '+esc(d.n);
  $("#th").textContent=d.n;

  // varieties per type (sample data until the admin portal feeds this page)
  var tee=[];try{tee=window.PT_CAT.cats[0].subs[1].rich||[]}catch(e){}
  var isPolo=function(r){return /polo/i.test(r.n)};
  var V={tshirt:tee.filter(function(r){return !isPolo(r)}),polo:tee.filter(isPolo),kids_tshirt:tee.filter(function(r){return r.g==="Kids"&&!isPolo(r)})};
  var list=(V[slug]||[]).slice();
  var base=function(r){var b=P.base||{},k=/polo/i.test(r.n)?"polo":r.g==="Kids"?(/baby/i.test(r.n)?"baby":"kids"):/tank/i.test(r.n)?"tank":/long sleeve|3\/4/i.test(r.n)?"long":"tee";var a=b[k]||[0];return a[a.length-1]};

  $("#tlead").innerHTML=list.length?('<b>'+list.length+' options</b> from our partner factories. '+esc(d.i)+'. Pick the ones you want, add your brand, and send one request.'):esc(d.i)+'. We are adding the options for this product now.';

  var body=$("#body");
  if(!list.length){
    var sibs=D.doors.filter(function(x){return x.sub===d.sub&&x.cat===d.cat&&x.c!==d.c});
    body.innerHTML='<div class="empty"><h2>Options for '+esc(d.n.toLowerCase())+' are coming soon</h2><p>Our team is adding every version our partner factories make. Tell us what you need now, with quantity and any photo, and your account manager replies on WhatsApp within 24 hours.</p><div class="ctas" style="display:flex;gap:12px;flex-wrap:wrap"><button type="button" class="btn btn-primary" id="addd">Add '+esc(d.n.toLowerCase())+' to my request</button><a class="btn btn-ghost" href="index.html#quote">Talk to Us</a></div></div>'+
      (sibs.length?'<h2 style="font-size:28px;font-weight:800;margin:48px 0 20px">More in '+esc(d.sub)+'</h2><div class="grid">'+sibs.map(function(x){return '<a class="door" href="ready-type.html?t='+x.s+'"><figure style="background:'+cat.bg+'">'+(IMG[x.c]?'<img src="'+IMG[x.c]+'" alt="" loading="lazy">':'')+'</figure><h3 style="margin-top:12px">'+esc(x.n)+'</h3><p>'+esc(x.i)+'</p></a>'}).join("")+'</div>':'');
    $("#addd").addEventListener("click",function(e){RPT.add([d.n]);e.target.textContent="Added to your request"});
    return;
  }
  var G=["All"];list.forEach(function(r){if(G.indexOf(r.g)<0)G.push(r.g)});
  body.innerHTML='<div class="tool"><div class="subs" role="group" aria-label="Who it is for">'+G.map(function(g,i){return '<button type="button" class="chip'+(i?'':' on')+'" data-g="'+g+'">'+g+'</button>'}).join("")+'</div>'+
    '<label style="display:flex;align-items:center;gap:10px;font-weight:700;font-size:14px">Sort <select id="sort"><option value="r">Recommended</option><option value="p">Lowest price first</option><option value="n">Name</option></select></label></div>'+
    '<div class="vgrid" id="vg"></div><p class="note">Prices are sample "From" prices per piece for large orders. Your final price depends on fabric, quantity and branding method, and we compare up to 5 factory quotes for every product. Minimum order is confirmed with your offer.</p>'+
    '<div class="band"><div><h2>Add a ready design or your logo</h2><p>Open any option in the Design Studio to place your logo, text or one of our ready designs.</p></div><a class="btn btn-primary" href="studio.html">Open the Design Studio</a></div>';
  var g="All",sort="r";
  function draw(){var a=list.filter(function(r){return g==="All"||r.g===g});
    if(sort==="p")a.sort(function(x,y){return base(x)-base(y)});if(sort==="n")a.sort(function(x,y){var T=window.PT||String;return T(x.n).localeCompare(T(y.n),window.PT_lang?PT_lang():"en")});
    $("#vg").innerHTML=a.map(function(r){var nm=r.n+" ("+r.g+")",on=RPT.has(nm);
      return '<article class="var"><figure><img src="img/ts/'+r.c+'.webp" alt="'+esc(r.n)+', '+esc(r.g)+'" loading="lazy" width="500" height="500">'+(r.d?'<img class="dt" src="img/ts/'+r.c+'-d.webp" alt="" loading="lazy" onerror="this.remove()">':'')+'<span class="g">'+esc(r.g)+'</span></figure>'+
        '<h3>'+esc(r.n)+'</h3><dl><dt>Fabric</dt><dd>'+esc(r.fb)+'</dd><dt>Weight</dt><dd>'+esc(r.w)+'</dd><dt>Sizes</dt><dd>'+esc(r.sz)+'</dd>'+(r.bf?'<dt>Best for</dt><dd>'+esc(r.bf)+'</dd>':'')+'</dl>'+
        '<p class="pr">From <b data-egp="'+base(r)+'"></b> <span>per piece</span></p>'+
        '<div class="act"><button type="button" class="btn '+(on?'btn-primary added':'btn-primary')+'" data-n="'+esc(nm)+'" aria-pressed="'+on+'">'+(on?'Added':'Add to request')+'</button><a class="btn btn-ghost" href="studio.html">Customise</a></div></article>'}).join("");
    window.PTC&&PTC.paint()}
  body.addEventListener("click",function(e){var c=e.target.closest(".chip");if(c){g=c.dataset.g;body.querySelectorAll(".tool .chip").forEach(function(x){x.classList.toggle("on",x===c)});draw();return}
    var b=e.target.closest("[data-n]");if(b){var on=RPT.toggle(b.dataset.n);b.textContent=on?"Added":"Add to request";b.classList.toggle("added",on);b.setAttribute("aria-pressed",on)}});
  $("#sort").addEventListener("change",function(e){sort=e.target.value;draw()});
  window.addEventListener("rp:tray",function(){body.querySelectorAll("[data-n]").forEach(function(b){var on=RPT.has(b.dataset.n);b.textContent=on?"Added":"Add to request";b.classList.toggle("added",on)})});
  window.addEventListener("pt:lang",function(){if(sort==="n")draw()});
  draw();
})();
