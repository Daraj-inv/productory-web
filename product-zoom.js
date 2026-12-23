/* Productory product buttons: a visitor presses a product name and the photo moves in to that product.
   Used by the product explorer of the industry pages.
     const PZ=ProductZoom({img:"#tx-ximg",list:"#tx-xprod",go:"#tx-xgo",src:key=>PTP.src(key)});
     PZ.show({key:"img/bp/soap.webp",alt:"…",name:"Soap",names:[…],z:[…]},fade);
   stage: the row that holds the photo and the text (".tx-xstage" when left out).
   z has one entry for each name:
     [x,y,w,h]        the product in the same photo: centre, width and height in % of the photo
     ["key",x,y,w,h]  the product in another photo
     0                no photo of it: the name is written as plain text, never as a button */
(function(){
window.PT_AR=Object.assign(window.PT_AR||{},{
"Press a product to see it up close":"اضغط على المنتج لتراه عن قرب",
"Show the whole photo":"اعرض الصورة كاملة",
"We also make:":"ننتج أيضًا:"});
var css=document.createElement("style");css.textContent=
".pz-box{position:relative;overflow:hidden}"+
".pz-box img.pz{position:absolute;top:0;left:0;max-width:none;object-fit:fill;transform-origin:0 0}"+
".pz-box img.pz.move{transition:transform .55s cubic-bezier(.2,.7,.2,1),opacity .22s ease}"+
".pz-side{position:sticky;top:92px;align-self:start;z-index:3}"+
".pz-list{display:flex;flex-wrap:wrap;gap:8px}"+
".pz-list button{border:1.5px solid var(--line);background:var(--white);color:inherit;border-radius:999px;padding:.4em 1.05em;min-height:44px;font:inherit;font-size:14px;font-weight:700;text-align:start;cursor:pointer;transition:background .2s,color .2s,border-color .2s}"+
".pz-list button:hover{border-color:var(--ink)}"+
".pz-list button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}"+
".pz-all{border:0;background:none;padding:0;min-height:44px;font:inherit;font-weight:700;font-size:14px;color:var(--purple);text-decoration:underline;text-underline-offset:4px;cursor:pointer}"+
".pz-all[hidden],.pz-more[hidden]{display:none}"+
".pz-more{font-size:14px;margin:10px 0 0}"+
".pz-list button:focus-visible,.pz-all:focus-visible{outline:3px solid var(--purple);outline-offset:2px}"+
"@media (max-width:860px){.pz-side{top:84px}}"+
"@media (prefers-reduced-motion:reduce){.pz-box img.pz.move{transition:none}}";
document.head.appendChild(css);
window.ProductZoom=function(o){
  var $=function(s){return document.querySelector(s)},T=function(s){return window.PT?PT(s):s};
  var im=$(o.img),box=im.parentElement,old=$(o.list),head=old.previousElementSibling,go=o.go&&$(o.go),thumbs=o.thumbs&&$(o.thumbs);
  var still=matchMedia("(prefers-reduced-motion:reduce)"),cur=null,q=-1,timer=0,shown="",filled="";
  var list=document.createElement("div"),all=document.createElement("button"),more=document.createElement("p");
  list.className="pz-list";list.id=old.id;list.setAttribute("role","group");list.setAttribute("aria-label","Press a product to see it up close");
  all.type="button";all.className="pz-all";all.hidden=true;all.textContent="Show the whole photo";
  more.className="pz-more";old.replaceWith(list);list.after(all,more);
  box.classList.add("pz-box");im.classList.add("pz");im.removeAttribute("loading");
  var side=box,stage=box.closest(o.stage||".tx-xstage");while(stage&&side.parentElement!==stage)side=side.parentElement;side.classList.add("pz-side");
  function view(){if(q<0||!cur)return null;var z=cur.z[q];return typeof z[0]==="string"?{key:z[0],b:z.slice(1)}:{key:cur.key,b:z}}
  /* the photo always covers its box; a product is made as large as the box allows, at most 3 times */
  function place(move){
    var W=box.clientWidth,H=box.clientHeight,nw=im.naturalWidth,nh=im.naturalHeight,v=view();if(!W||!H)return;
    if(nw<20||nh<20){nw=W;nh=H;v=null}
    var c=Math.max(W/nw,H/nh),w=nw*c,h=nh*c,s=1,x=w/2,y=h/2;
    if(v){s=Math.max(1,Math.min(3,W/(w*v.b[2]/100),H/(h*v.b[3]/100)));x=w*v.b[0]/100;y=h*v.b[1]/100}
    var tx=Math.min(0,Math.max(W-w*s,W/2-x*s)),ty=Math.min(0,Math.max(H-h*s,H/2-y*s));
    im.classList.toggle("move",!!move);im.style.width=w+"px";im.style.height=h+"px";
    im.style.transform="translate("+tx+"px,"+ty+"px) scale("+s+")";
  }
  function photo(key,alt,fade){
    clearTimeout(timer);im.alt=alt;
    if(key===shown){im.classList.remove("fade");im.src=o.src(key);return place(fade)}
    var put=function(){shown=key;im.src=o.src(key);im.classList.remove("fade");place(false)};
    if(fade&&!still.matches){im.classList.add("move","fade");timer=setTimeout(put,180)}else put();
  }
  function paint(fade){
    var v=view(),key=v?v.key:cur.key;
    photo(key,T(v?cur.names[q]:cur.alt),fade);
    list.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",+b.dataset.q===q)});
    all.hidden=!v;
    if(thumbs&&cur.keys)thumbs.querySelectorAll("button").forEach(function(b,i){b.setAttribute("aria-pressed",cur.keys[i]===key)});
  }
  list.addEventListener("click",function(e){var b=e.target.closest("[data-q]");if(!b)return;var n=+b.dataset.q;q=q===n?-1:n;paint(true);
    box.scrollIntoView({block:"nearest",behavior:still.matches?"auto":"smooth"})});
  box.style.scrollMargin="92px 0 16px";
  all.addEventListener("click",function(){var b=list.querySelector('[data-q="'+q+'"]');q=-1;paint(true);if(b)b.focus({preventScroll:true})});
  /* the chosen product goes into the message, but never over the visitor's own words */
  if(go)go.addEventListener("click",function(){var f=$("#f-msg");if(!f||q<0||(f.value&&f.value!==filled))return;
    filled=T(cur.name)+(document.documentElement.lang==="ar"?"، ":": ")+T(cur.names[q]);f.value=filled});
  im.addEventListener("load",function(){place(false)});
  if(window.ResizeObserver)new ResizeObserver(function(){place(false)}).observe(box);
  return {show:function(s,fade){
    var same=cur&&cur.names===s.names&&cur.key===s.key;cur=s;if(!same)q=-1;
    list.textContent="";more.textContent="";var plain=[];
    s.names.forEach(function(n,i){if(!s.z[i]){plain.push(T(n));return}
      var b=document.createElement("button");b.type="button";b.dataset.q=i;b.textContent=T(n);b.setAttribute("aria-pressed",i===q);list.appendChild(b)});
    var any=plain.length<s.names.length;list.hidden=!any;
    if(head)head.textContent=T(any?"Press a product to see it up close":"Example products");
    all.textContent=T("Show the whole photo");list.setAttribute("aria-label",T("Press a product to see it up close"));
    more.hidden=!plain.length;more.textContent=plain.length?T("We also make:")+" "+plain.join(" · "):"";
    paint(fade)}};
};
})();
