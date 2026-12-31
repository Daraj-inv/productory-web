/* Ready Catalogue: the products of one subcategory (?s=) or one type (?t=), with type, material and "who for" filters.
   rp-data.js lists the types, rp-items.js the products; both are made by tools/ready/build.py */
(function(){
  var D=window.RP_DATA,X=window.RP_ITEMS,P=window.PT_PRICES||{},$=function(s){return document.querySelector(s)};
  var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var subs={},types={};D.cats.forEach(function(c){c.subs.forEach(function(s){s.cat=c;s.par=c.subs.filter(function(x){return x.id===s.up})[0]||null;s.kids=c.subs.filter(function(x){return x.up===s.id});subs[s.id]=s;s.t.forEach(function(t){t.sub=s;types[t.s]=t})})});
  var U=new URLSearchParams(location.search),want=U.get("t")||"",sid=D.oldsub[U.get("s")]||U.get("s")||"",now=null;
  if(!types[want]&&D.fold[want]){want=D.fold[want];if(want.slice(0,2)==="s:"){sid=want.slice(2);want=""}}
  now=types[want]||null;
  var S=now?now.sub:subs[sid]||D.cats[0].subs[0],C=S.cat,one=S.t.length<2,K=S.t;
  /* all of T-shirts holds the polos, sweatshirts and pullovers inside it too */
  if(!now&&S.kids.length)K=S.t.concat.apply(S.t,S.kids.map(function(k){return k.t}));
  var packs={};K.forEach(function(t){t.sub.k.forEach(function(k){packs[k]=1})});Object.keys(packs).forEach(function(k){PTP.load("photos/rf-"+k+".txt").catch(function(){})});

  /* products of the subcategory, each once, with the types it belongs to */
  function price(k){if(!k)return null;var a=k.split("."),v=(P[a[0]]||{})[a[1]];return a[0]==="from"?{e:v[0],u:v[1]}:{e:v[v.length-1],u:"piece"}}
  var by={},list=[];K.forEach(function(t){t.i.forEach(function(i){var o=X[i],r=by[o[0]];if(!r){r=by[o[0]]={id:list.length,k:o[0].replace(/^r[fpd]\//,"").toUpperCase(),src:"img/"+o[0]+".webp",n:o[1],g:o[2],st:o[3],p:price(o[4]),m:o[5],spec:o[6],t:[]};list.push(r)}r.t.push(t.s)})});
  var mat=S.m&&S.m.indexOf(U.get("m"))>=0?U.get("m"):"",who="";
  var WHO=["Men","Women","Kids","Baby","Unisex"].filter(function(g){return list.some(function(r){return r.g===g})});

  /* bdi: each step is translated by itself */
  $("#crumb").innerHTML='<bdi><a href="ready-products.html">Ready Catalogue</a></bdi> / <bdi><a href="ready-products.html?c='+C.id+'">'+esc(C.n)+'</a></bdi>'+(S.par?' / <bdi><a href="ready-products.html?c='+C.id+'&amp;s='+S.par.id+'">'+esc(S.par.n)+'</a></bdi>':'')+(one?'':' / <bdi><a href="ready-products.html?c='+C.id+'&amp;s='+S.id+'">'+esc(S.n)+'</a></bdi>');
  $("#tlead").textContent="Add the ones you like to your request, and we put your brand on them.";
  $("#sibs").innerHTML=C.subs.length>1&&(!now||one)?C.subs.filter(function(s){return s.par===S.par}).map(function(s){return '<a class="chip'+(s===S?' on" aria-current="page':'')+'" href="ready-type.html?s='+s.id+'">'+esc(s.n)+'</a>'}).join(""):"";

  var acts=function(r){var on=RPT.has(r.k);
    return '<div class="act"><button type="button" class="btn btn-primary'+(on?' added':'')+'" data-n="'+esc(r.k)+'" data-i="'+r.id+'" aria-pressed="'+on+'">'+(on?'Added':'Add to request')+'</button>'+
      (r.st?'<a class="btn btn-ghost" href="studio.html?p='+encodeURIComponent(r.st)+'">Add your logo</a>':'<a class="btn btn-ghost" href="index.html#quote">Talk to Us</a>')+'</div>'};
  var cost=function(r){return r.p?'<p class="pr">From <b data-egp="'+r.p.e+'"></b> <span>per '+esc(r.p.u)+'</span></p>':'<p class="pr">Price on request</p>'};
  var ok=function(r,t,m,w){return (!t||r.t.indexOf(t.s)>=0)&&(!m||r.m===m)&&(!w||r.g===w)};
  var row=function(label,kind,opts){return '<div class="frow" role="group" aria-label="'+label+'"><span class="fl">'+label+'</span><div class="subs">'+opts.map(function(o){return '<button type="button" class="chip" data-f="'+kind+'" data-v="'+esc(o[0])+'">'+esc(o[1])+'</button>'}).join("")+'</div></div>'};
  $("#body").innerHTML='<div class="filters">'+(one?'':row("Type","t",[["","All"]].concat(K.map(function(t){return [t.s,t.n]}))))+(S.m?row("Material","m",[["","All"]].concat(S.m.map(function(m){return [m,m]}))):'')+(WHO.length>1?row("For","w",[["","All"]].concat(WHO.map(function(g){return [g,g]}))):'')+'</div>'+
    '<p class="cnt" id="cnt" role="status"></p><div class="vgrid" id="vg"></div>'+
    (list.some(function(r){return r.p})?'<p class="note">Prices are sample "From" prices for large orders. Your final price depends on material, quantity and branding method, and we compare up to 5 factory quotes for every product. Minimum order is confirmed with your offer.</p>':'')+
    '<div class="band"><div><h2>Need something made to your design?</h2><p>Tell us your idea, a photo or a sample. We find the right factory and make it under your brand.</p></div><div class="ctas"><a class="btn btn-primary" href="index.html#quote">Send Your Request</a>'+(list.some(function(r){return r.st})?'<a class="btn btn-ghost" href="design-your-own.html">Design Your Own</a>':'')+'</div></div>';

  function draw(){
    var n=now?now.n:S.n;$("#th").textContent=n;document.title=n+": finished products | Productory";
    var L=list.filter(function(r){return ok(r,now,mat,who)});
    $("#cnt").textContent=L.length+(L.length===1?" product":" products");
    $("#vg").innerHTML=L.map(function(r){
      return '<article class="var"><button type="button" class="pic" data-v="'+r.id+'" aria-label="See it larger"><img src="'+PTP.src(r.src)+'" alt="'+esc(r.n)+'" width="560" height="700" loading="lazy" decoding="async"></button><h3>'+esc(r.n)+'</h3>'+cost(r)+(window.FM&&FM.has(r.k)?'<button type="button" class="fm-go" data-v="'+r.id+'"><i></i><span>Change the materials</span></button>':'')+acts(r)+'</article>'}).join("");
    document.querySelectorAll("[data-f]").forEach(function(b){var f=b.dataset.f,v=b.dataset.v,on=v===(f==="t"?(now?now.s:""):f==="m"?mat:who);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);
      /* a choice that would give an empty page is switched off */
      b.disabled=!on&&!!v&&!list.some(function(r){return f==="t"?ok(r,types[v],mat,who):f==="m"?ok(r,now,v,who):ok(r,now,mat,v)})});
    window.PTC&&PTC.paint()}
  function url(){history.replaceState(null,"","ready-type.html?"+(now?"t="+now.s:"s="+S.id)+(mat?"&m="+encodeURIComponent(mat):""))}

  var dlg=$("#view");
  function view(r){dlg.querySelector(".vw").innerHTML='<img src="'+PTP.src(r.src)+'" alt="'+esc(r.n)+'" width="560" height="700"><div class="vt"><p class="vs">'+esc(types[r.t[0]].n)+'</p><h2>'+esc(r.n)+'</h2>'+cost(r)+'<p class="vm"><span>Product number</span> <b data-noi18n dir="ltr">'+esc(r.k)+'</b></p>'+(window.FM&&FM.has(r.k)?'<div class="fm"></div>':r.m?'<p class="vm"><span>Material</span> <b>'+esc(r.m)+'</b></p>':'')+
      /* specifications come with the supplier's upload: [[name, value], ...]; nothing shows until then */
      (r.spec&&r.spec.length?'<h3>Specifications</h3><dl>'+r.spec.map(function(x){return '<dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd>'}).join("")+'</dl>':'')+
      '<ul class="ticks"><li>Your logo, colours and packaging</li><li>Sample before production</li><li>Fixed quote</li><li>WhatsApp reply in 24h</li></ul>'+acts(r)+'</div>';
    var fb=dlg.querySelector(".fm");if(fb)FM.mount(r.k,fb,dlg.querySelector(".vw img"),function(){if(RPT.has(r.k))RPT.note(r.k,FM.chosen(r.k))});
    window.PTC&&PTC.paint();if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
  document.addEventListener("click",function(e){var c=e.target.closest("[data-f]");
    if(c){var v=c.dataset.v;if(c.dataset.f==="t")now=types[v]||null;else if(c.dataset.f==="m")mat=v;else who=v;url();draw();window.PT_top&&PT_top();return}
    var p=e.target.closest("[data-v]");if(p){view(list[+p.dataset.v]);return}
    if(e.target===dlg||e.target.closest("#view .vx")){dlg.close();return}
    var b=e.target.closest("[data-n]");if(b){var ch=window.FM?FM.chosen(b.dataset.n):[];RPT.toggle(ch.length?{k:b.dataset.n,n:list[+b.dataset.i].n,m:ch}:{k:b.dataset.n,n:list[+b.dataset.i].n})}});
  window.addEventListener("rp:tray",function(){document.querySelectorAll("[data-n]").forEach(function(b){var on=RPT.has(b.dataset.n);b.textContent=on?"Added":"Add to request";b.classList.toggle("added",on);b.setAttribute("aria-pressed",on)})});
  draw();
  /* on phones the chosen chip may sit outside its row */
  document.querySelectorAll(".sibs .on,.frow .on").forEach(function(c){var b=c.parentNode;if(b.scrollWidth>b.clientWidth){var x=c.getBoundingClientRect(),y=b.getBoundingClientRect();b.scrollLeft+=x.left+x.width/2-y.left-y.width/2}});
})();
