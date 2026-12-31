/* Ready Catalogue: groups and categories; one category (?c=) and one subcategory of it (&s=); products of one business (?b=); search (?q=); kits.
   Data: rp-data.js, made by tools/ready/build.py. Types without products are not in the data, so they never show. */
(function(){
  var D=window.RP_DATA,$=function(s){return document.querySelector(s)},Q=new URLSearchParams(location.search);
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  var cats={},types={},all=[];
  D.cats.forEach(function(c){cats[c.id]=c;c.subs.forEach(function(s){s.kids=c.subs.filter(function(x){return x.up===s.id});s.par=c.subs.filter(function(x){return x.id===s.up})[0]||null;s.t.forEach(function(t){t.sub=s;t.cat=c;types[t.s]=t;all.push(t)})})});
  /* links made before the categories were split (#c-fashion) open the new category */
  function oldLink(){var m=/^#c-([a-z-]+)$/.exec(location.hash);if(!m)return false;var id=D.oldcat[m[1]]||m[1];if(!cats[id])return false;location.replace("ready-products.html?c="+id);return true}
  if(oldLink())return;window.addEventListener("hashchange",oldLink);

  var img=function(p){return '<img src="'+PTP.src("img/rc/"+p+".webp")+'" alt="" width="400" height="500" loading="lazy" decoding="async">'};
  var many=function(n){return n+(n===1?" product":" products")};
  var card=function(t,tag){return '<a class="door" href="ready-type.html?t='+t.s+'"><figure>'+img(t.p)+'</figure>'+(tag?'<span class="tag">'+esc(t.cat.n)+'</span>':'')+'<h3>'+esc(t.n)+'</h3><span class="n">'+many(t.i.length)+'</span></a>'};
  var tile=function(c){return '<article class="ctile"><a href="ready-products.html?c='+c.id+'"><figure>'+img(c.p)+'</figure><h3>'+esc(c.n)+'</h3></a><p>'+esc(c.d)+'</p><span class="n">'+many(c.q)+'</span></article>'};
  var covers=function(list){var k={};list.forEach(function(t){k[t.cat.k]=1});Object.keys(k).forEach(function(n){PTP.load("photos/rc-"+n+".txt").catch(function(){})})};
  var top=function(){PTP.load("photos/ready-top.txt").catch(function(){})};

  /* bar: groups on the main page, categories of the same group inside a category; one list on phones */
  var cat=cats[Q.get("c")],biz=D.biz.filter(function(b){return b.id===Q.get("b")})[0];
  $("#cbar").innerHTML=(cat?D.cats.filter(function(c){return c.g===cat.g}).map(function(c){return '<a class="chip'+(c===cat?' on" aria-current="page':'')+'" href="ready-products.html?c='+c.id+'">'+esc(c.n)+'</a>'})
      :D.groups.map(function(g){return '<a class="chip" href="'+(biz?"ready-products.html":"")+'#g-'+g.id+'">'+esc(g.n)+'</a>'})).join("")+
    '<select aria-label="Jump to a category"><option value="">Jump to a category</option>'+D.groups.map(function(g){return '<optgroup label="'+esc(g.n)+'">'+D.cats.filter(function(c){return c.g===g.id}).map(function(c){return '<option value="'+c.id+'"'+(c===cat?" selected":"")+'>'+esc(c.n)+'</option>'}).join("")+'</optgroup>'}).join("")+'</select>';
  $("#cbar select").addEventListener("change",function(e){if(e.target.value)location.href="ready-products.html?c="+e.target.value});

  /* category: one tile per subcategory; subcategory (&s=): one card per kind; a kind opens all its products on ready-type.html */
  if(cat){
    document.body.classList.add("incat");
    var sub=cat.subs.filter(function(s){return s.id===(D.oldsub[Q.get("s")]||Q.get("s")||location.hash.slice(1))})[0];
    if(sub&&sub.t.length<2&&!sub.kids.length){location.replace("ready-type.html?t="+sub.t[0].s);return}
    /* a subcategory can sit inside another one (T-shirts > Polo shirts): its card stands among the kinds */
    var total=function(s){var k={};[s].concat(s.kids).forEach(function(x){x.t.forEach(function(t){t.i.forEach(function(i){k[i]=1})})});return Object.keys(k).length};
    var scard=function(s){return '<a class="door" href="'+go(s)+'"><figure>'+img(s.t[0].p)+'</figure><h3>'+esc(s.n)+'</h3><span class="n">'+many(total(s))+'</span></a>'};
    var used={},go=function(s){return s.t.length<2&&!s.kids.length?"ready-type.html?t="+s.t[0].s:"ready-products.html?c="+cat.id+"&amp;s="+s.id};
    var stile=function(s){var t=s.t.filter(function(t){return !used[t.p]})[0]||s.t[0];used[t.p]=1;var L=s.kids.map(function(k){return [go(k),k.n]}).concat(s.t.map(function(t){return ["ready-type.html?t="+t.s,t.n]}));
      return '<article class="stile"><a href="'+go(s)+'"><figure>'+img(s.p||t.p)+'</figure><h2>'+esc(s.n)+'</h2></a><span class="n">'+many(total(s))+'</span>'+(L.length>1?'<ul>'+L.slice(0,5).map(function(x){return '<li><a href="'+x[0]+'">'+esc(x[1])+'</a></li>'}).join("")+(L.length>5?'<li><a href="'+go(s)+'">See all kinds</a></li>':'')+'</ul>':'')+'</article>'};
    var N=sub||cat,all_="ready-type.html?s="+(sub?sub.id:"");
    document.title=N.n+": finished products | Productory";
    $("#catview").innerHTML='<section class="chero"><div class="wrap"><p class="crumb"><bdi><a href="ready-products.html">Ready Catalogue</a></bdi> / '+(sub?'<bdi><a href="ready-products.html?c='+cat.id+'">'+esc(cat.n)+'</a></bdi> / '+(sub.par?'<bdi><a href="'+go(sub.par)+'">'+esc(sub.par.n)+'</a></bdi> / ':''):'')+'<bdi>'+esc(N.n)+'</bdi></p><h1>'+esc(N.n)+'</h1>'+(sub?'':'<p class="lead">'+esc(cat.d)+'</p>')+'<p class="cnt"><b>'+many(sub?total(sub):cat.q)+'</b></p>'+
        (sub?'<nav class="subs" aria-label="Subcategories">'+cat.subs.filter(function(s){return sub.par?s.par===sub.par:!s.par}).map(function(s){return '<a class="chip'+(s===sub?' on" aria-current="page':'')+'" href="'+go(s)+'">'+esc(s.n)+'</a>'}).join("")+'</nav>':'')+'</div></section>'+
      '<section class="csec"><div class="wrap">'+(sub?
        '<div class="chead"><div><h2>Choose a kind</h2></div><a class="btn btn-ghost" href="'+all_+'">See all products</a></div>'+
        (sub.m?'<div class="mats"><span>By material</span>'+sub.m.map(function(m){return '<a class="chip" href="'+all_+'&amp;m='+encodeURIComponent(m)+'">'+esc(m)+'</a>'}).join("")+'</div>':'')+
        '<div class="grid kinds">'+sub.t.map(function(t){return card(t)}).concat(sub.kids.map(scard)).join("")+'</div>'
        :'<div class="sgrid">'+cat.subs.filter(function(s){return !s.par}).map(stile).join("")+'</div>')+'</div></section>';
    PTP.load("photos/rc-"+cat.k+".txt").catch(function(){});
    /* on phones the open subcategory may sit outside its row */
    document.querySelectorAll(".subs .on").forEach(function(c){var b=c.parentNode;if(b.scrollWidth>b.clientWidth){var x=c.getBoundingClientRect(),y=b.getBoundingClientRect();b.scrollLeft+=x.left+x.width/2-y.left-y.width/2}});
    return;
  }

  /* a business is a page of its own, like a category */
  if(biz){var bt=biz.t.map(function(s){return types[s]});
    document.body.classList.add("incat");document.title=biz.n+": finished products | Productory";
    $("#catview").innerHTML='<section class="chero"><div class="wrap"><p class="crumb"><bdi><a href="ready-products.html">Ready Catalogue</a></bdi> / <bdi>'+esc(biz.n)+'</bdi></p><h1>'+esc(biz.n)+'</h1><p class="cnt"><b>'+bt.length+' types</b></p></div></section><section class="csec"><div class="wrap"><div class="grid">'+bt.map(function(t){return card(t,1)}).join("")+'</div></div></section>';
    covers(bt);return}

  document.querySelectorAll("img[data-rp]").forEach(function(i){i.src=PTP.src("img/rp/"+i.dataset.rp+".webp")});top();
  $("#cindex").innerHTML=D.groups.map(function(g){return '<section class="cgroup" id="g-'+g.id+'"><h3 class="sh">'+esc(g.n)+'</h3><div class="cindex">'+D.cats.filter(function(c){return c.g===g.id}).map(tile).join("")+'</div></section>'}).join("");
  $("#bgrid").innerHTML=D.biz.map(function(b){return '<a class="bcard" href="ready-products.html?b='+b.id+'"'+(b===biz?' aria-current="page"':'')+'>'+img(types[b.t[0]].p)+img(types[b.t[1]].p)+'<span class="bt"><b>'+esc(b.n)+'</b><small>'+b.t.length+' types</small></span></a>'}).join("");
  $("#kgrid").innerHTML=D.kits.map(function(k,i){var it=k.t.map(function(s){return types[s]});
    return '<div class="kit"><div class="ks">'+it.slice(0,3).map(function(t){return img(t.p)}).join("")+'</div><h3>'+esc(k.n)+'</h3><p>'+esc(k.d)+'</p><ul>'+it.map(function(t){return '<li>'+esc(t.n)+'</li>'}).join("")+'</ul><button type="button" class="btn btn-primary" data-k="'+i+'">Add the whole kit</button></div>'}).join("");
  $("#kgrid").addEventListener("click",function(e){var b=e.target.closest("[data-k]");if(!b)return;
    window.RPT&&RPT.add(D.kits[+b.dataset.k].t.map(function(s){return types[s].n}));b.textContent="Added to your request"});

  /* results: a business, or a search in types, categories, materials and product names (product names load on first use) */
  var box=$("#results"),input=$("#q"),items=null,ar=function(){return !!(window.PT_lang&&PT_lang()==="ar")};
  function show(title,list,note){box.hidden=!title;document.body.classList.toggle("finding",!!title);if(!title)return;
    box.innerHTML='<div class="wrap"><div class="chead"><div><h2'+(note?' data-noi18n':'')+'>'+esc(title)+'</h2><span class="n">'+list.length+' types</span></div><a class="btn btn-ghost" href="ready-products.html">Show all categories</a></div>'+
      (list.length?'<div class="grid">'+list.map(function(t){return card(t,1)}).join("")+'</div>':'<div class="empty"><p>Nothing here yet. Tell us what you need and we will find it.</p><a class="btn btn-primary" href="index.html#quote">Send Your Request</a></div>')+'</div>';
    covers(list)}
  var norm=function(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[-’']/g," ")};
  function hit(t,q){
    if(!t.h)t.h=" "+norm([t.n,t.sub.n,t.cat.n].join(" "));
    if(items&&!t.hp)t.hp=" "+norm(t.i.map(function(i){return items[i][1]+" "+items[i][5]}).join(" "));
    var h=t.h+(t.hp||"");
    return q.split(/\s+/).every(function(w){w=w.length>3?w.replace(/s$/,""):w;return h.indexOf(" "+w)>=0})||!!(window.RP_AR&&RP_AR.match(t,q))}
  function score(t,q){var n=" "+norm(t.n)+(window.RP_AR?RP_AR.name(t):"");return n.indexOf(q.replace(/s$/,""))>=0?0:1}
  function find(){var q=norm(input.value.trim());history.replaceState(null,"",q?"?q="+encodeURIComponent(input.value.trim()):"ready-products.html");
    if(!q){show("");return}
    var l=all.filter(function(t){return hit(t,q)});l=l.map(function(t,i){return [score(t,q),i,t]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).map(function(x){return x[2]});
    show((ar()?"نتائج البحث عن «"+input.value.trim()+"»":"Results for “"+input.value.trim()+"”"),l,1)}
  function names(){if(names.on)return;names.on=1;var s=document.createElement("script");s.src="rp-items.js";s.onload=function(){items=window.RP_ITEMS;if(input.value.trim())find()};document.head.appendChild(s)}
  var t;input.addEventListener("focus",names);
  input.addEventListener("input",function(){names();clearTimeout(t);t=setTimeout(find,160)});
  input.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();clearTimeout(t);find();if(!box.hidden)box.scrollIntoView({block:"start"})}});
  window.addEventListener("pt:lang",function(){if(input.value.trim())find()});
  if(Q.get("q")){input.value=Q.get("q");names();find()}
})();
