/* Ready Products page: category doors, business filter, search, kits */
(function(){
  /* every product has a photo; it arrives after the page opens (photos.js) */
  var D=window.RP_DATA,IMG={};D.doors.forEach(function(d){IMG[d.c]=PTP.src(d.p||"img/rp/"+d.c+".webp")});var $=function(s){return document.querySelector(s)};
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
  // how many real products stand behind these doors
  var total=function(ds){return ds.reduce(function(n,d){return n+d.q},0)};
  var byCode={};D.doors.forEach(function(d){byCode[d.c]=d});
  var HERO={fashion:13,hometex:49,furniture:56,tableware:66,beauty:72,medical:81,food:83,packaging:90,promo:106,lighting:107,plastics:111,metal:117,building:118,fabrics:122};
  var subsOf=function(cid){var s=[];D.doors.forEach(function(d){if(d.cat===cid&&s.indexOf(d.sub)<0)s.push(d.sub)});return s};
  var slug=function(s){return s.toLowerCase().replace(/&/g,"and").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")};
  var pic=function(c,cls){return '<img src="'+IMG[c]+'" alt="" loading="lazy" decoding="async"'+(cls?' class="'+cls+'"':'')+'>'};
  document.querySelectorAll("img[data-rp]").forEach(function(i){i.src=IMG[i.dataset.rp]||""});
  PTP.load("photos/ready-top.txt").catch(function(){});

  // category bar + index
  var SHORT={fashion:"Fashion",hometex:"Home Textiles",furniture:"Furniture",tableware:"Tableware",beauty:"Beauty",medical:"Medical",food:"Food & Drinks",packaging:"Packaging",promo:"Print & Promo",lighting:"Lighting",plastics:"Plastics",metal:"Metal",building:"Building",fabrics:"Fabrics"};
  $("#cbar").innerHTML=D.cats.map(function(c){return '<a class="chip" href="#c-'+c.id+'" data-c="'+c.id+'" title="'+esc(c.n)+'">'+esc(SHORT[c.id]||c.n)+'</a>'}).join("")+
    '<select aria-label="Jump to a category"><option value="">Jump to a category</option>'+D.cats.map(function(c){return '<option value="'+c.id+'">'+esc(c.n)+'</option>'}).join("")+'</select>';
  $("#cbar select").addEventListener("change",function(e){var el=document.getElementById("c-"+e.target.value);if(el)el.scrollIntoView({block:"start"})});
  $("#cindex").innerHTML=D.cats.map(function(c){var h=HERO[c.id];
    return '<div class="ctile rv"><a href="#c-'+c.id+'" style="text-decoration:none;color:inherit" aria-label="'+esc(c.n)+'"><figure style="background:'+c.bg+'">'+pic(h)+'</figure><h3>'+esc(c.n)+'</h3><p>'+esc(c.d)+'</p></a><ul>'+
      subsOf(c.id).map(function(s){return '<li><a href="#c-'+c.id+'" data-sub="'+esc(s)+'" data-cat="'+c.id+'">'+esc(s)+'</a></li>'}).join("")+'</ul></div>'}).join("");

  // business cards
  $("#bgrid").innerHTML=D.biz.map(function(b){var withImg=b.codes.filter(function(c){return IMG[c]}).slice(0,2);while(withImg.length<2)withImg.push(0);
    return '<button type="button" class="bcard rv" data-b="'+b.id+'">'+withImg.map(function(c){return c?'<img src="'+IMG[c]+'" alt="" loading="lazy">':'<span class="bph"></span>'}).join("")+'<span class="bt"><b>'+esc(b.n)+'</b><small>'+total(b.codes.map(function(c){return byCode[c]}))+' products</small></span></button>'}).join("");

  // category sections
  $("#cats").innerHTML=D.cats.map(function(c,i){var ds=D.doors.filter(function(d){return d.cat===c.id}),ss=subsOf(c.id);
    return '<section class="csec" id="c-'+c.id+'" data-cat="'+c.id+'"><div class="wrap">'+
      '<div class="chead"><span class="num" aria-hidden="true">'+String(i+1).padStart(2,"0")+'</span><div><h2>'+esc(c.n)+'</h2><p>'+esc(c.d)+'</p></div><span class="cnt" data-cnt>'+total(ds)+' products</span></div>'+
      (ss.length>1?'<div class="subs" role="group" aria-label="'+esc(c.n)+' types"><button type="button" class="chip on" data-s="">All</button>'+ss.map(function(s){return '<button type="button" class="chip" data-s="'+esc(s)+'">'+esc(s)+'</button>'}).join("")+'</div>':'')+
      (ds.length>=8?ss:[""]).map(function(sb){var grp=ds.length>=8,g=grp?ds.filter(function(d){return d.sub===sb}):ds;return '<div class="sgrp" data-sub="'+esc(sb)+'">'+(grp&&ss.length>1?'<h3 class="sh">'+esc(sb)+' <span>'+g.length+'</span></h3>':'')+'<div class="grid">'+g.map(function(d){return '<a class="door rv" href="ready-type.html?t='+d.s+'" data-code="'+d.c+'"><figure style="background:'+c.bg+'">'+pic(d.c)+'</figure>'+(grp?'':'<span class="tag">'+esc(d.sub)+'</span>')+'<h3>'+esc(d.n)+'</h3><p>'+esc(d.i)+'</p><span class="go">See '+d.q+' products</span></a>'}).join("")+'</div></div>'}).join("")+'</div></section>'}).join("");

  // sub chips inside a section
  document.querySelectorAll(".csec .subs").forEach(function(g){g.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
    g.querySelectorAll("button").forEach(function(x){x.classList.toggle("on",x===b)});apply()})});
  // index sub links preselect chip
  document.querySelectorAll("#cindex li a").forEach(function(a){a.addEventListener("click",function(){var sec=document.getElementById("c-"+a.dataset.cat);
    sec.querySelectorAll(".subs button").forEach(function(x){x.classList.toggle("on",x.dataset.s===a.dataset.sub)});apply()})});

  // filters: business + search + sub
  var biz=null,q="",catName={};D.cats.forEach(function(c){catName[c.id]=c.n});
  $("#ftext").setAttribute("data-noi18n","");window.addEventListener("pt:lang",function(){apply()});
  var ar=function(){return !!(window.PT_lang&&PT_lang()==="ar")};
  // search always reads the English data, plus the Arabic words once Arabic is loaded. EXTRA = other words people type
  var EXTRA={95:"coffee tea"};
  function match(d,cn){var h=(d.n+" "+d.i+" "+d.sub+" "+cn+" "+(EXTRA[d.c]||"")).toLowerCase();
    return q.split(/\s+/).every(function(w){return h.indexOf(w)>=0})||!!(window.RP_AR&&RP_AR.match(d,q))}
  function message(set,n){if(!set&&!q)return "";
    if(!ar())return set?"Showing "+n+" products for "+bizName():n?n+" products match “"+q+"”":"Nothing matches “"+q+"” yet. Tell us what you need and we will find it.";
    var c=RP_AR.products(n);
    return set?PT(bizName())+": "+c:n?"نتائج البحث عن «"+q+"»: "+c:"لا توجد نتائج عن «"+q+"» حتى الآن. أخبرنا بما تحتاجه وسنجده لك."}
  function bizName(){return D.biz.filter(function(b){return b.id===biz})[0].n}
  function apply(){var set=biz?D.biz.filter(function(b){return b.id===biz})[0].codes:null,shown=0;
    document.querySelectorAll(".csec").forEach(function(sec){var on=sec.querySelector(".subs .on"),sub=on?on.dataset.s:"",n=0;
      sec.querySelectorAll(".door").forEach(function(el){var d=byCode[el.dataset.code],ok=true;
        if(set&&set.indexOf(d.c)<0)ok=false;
        if(q&&!match(d,catName[d.cat]))ok=false;
        if(sub&&!set&&!q&&d.sub!==sub)ok=false;
        el.classList.toggle("hide",!ok);if(ok){n+=d.q;el.classList.add("in")}});
      sec.querySelectorAll(".sgrp").forEach(function(g){g.classList.toggle("hide",!g.querySelector(".door:not(.hide)"))});
      sec.classList.toggle("hide",n===0);var s=sec.querySelector(".subs");if(s)s.classList.toggle("hide",!!(set||q));
      sec.querySelector("[data-cnt]").textContent=n+" products";shown+=n});
    var fb=$("#fbar");fb.classList.toggle("on",!!(set||q));
    $("#ftext").textContent=message(set,shown);
    document.querySelectorAll(".bcard").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.b===biz)})}
  document.getElementById("bgrid").addEventListener("click",function(e){var b=e.target.closest(".bcard");if(!b)return;biz=b.dataset.b;q="";$("#q").value="";apply();
    $("#fbar").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"})});
  $("#fclear").addEventListener("click",function(){biz=null;q="";$("#q").value="";apply()});
  var t;$("#q").addEventListener("input",function(e){clearTimeout(t);t=setTimeout(function(){q=e.target.value.trim().toLowerCase();biz=null;apply()},150)});
  $("#q").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();$("#fbar").scrollIntoView({block:"start"})}});

  // kits
  $("#kgrid").innerHTML=D.kits.map(function(k,i){var it=k.codes.map(function(c){return byCode[c]});
    return '<div class="kit rv"><div class="ks">'+k.codes.slice().sort(function(a,b){return (IMG[b]?1:0)-(IMG[a]?1:0)}).slice(0,3).map(function(c){return IMG[c]?'<img src="'+IMG[c]+'" alt="" loading="lazy">':'<div></div>'}).join("")+'</div><h3>'+esc(k.n)+'</h3><p>'+esc(k.d)+'</p><ul>'+it.map(function(d){return '<li>'+esc(d.n)+'</li>'}).join("")+'</ul><button type="button" class="btn btn-primary" data-k="'+i+'">Add the whole kit</button></div>'}).join("");
  $("#kgrid").addEventListener("click",function(e){var b=e.target.closest("[data-k]");if(!b)return;var k=D.kits[+b.dataset.k];
    window.RPT&&RPT.add(k.codes.map(function(c){return byCode[c].n}));b.textContent="Added to your request"});

  // each category fetches its own photos shortly before it is reached
  var near=function(s){PTP.load("photos/ready-"+s.dataset.cat+".txt").catch(function(){})};
  if("IntersectionObserver" in window){var ph=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){near(e.target);ph.unobserve(e.target)}})},{rootMargin:"1500px 0px"});
    document.querySelectorAll(".csec").forEach(function(s){ph.observe(s)})}
  else document.querySelectorAll(".csec").forEach(near);

  // active chip while scrolling
  var chips={};document.querySelectorAll("#cbar .chip").forEach(function(c){chips[c.dataset.c]=c});
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){Object.keys(chips).forEach(function(k){chips[k].classList.toggle("on",k===e.target.dataset.cat)});
      var sl=document.querySelector("#cbar select");if(sl)sl.value=e.target.dataset.cat}})},{rootMargin:"-45% 0px -50% 0px"});
    document.querySelectorAll(".csec").forEach(function(s){io.observe(s)});
    var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});
    document.querySelectorAll(".rv").forEach(function(el){rv.observe(el)});
  } else document.querySelectorAll(".rv").forEach(function(el){el.classList.add("in")});
})();
