(function(){
/* page title, description and photo descriptions follow the language */
var h=document.documentElement,d=document.querySelector('meta[name=description]');
function head(){var l=h.lang,t=h.getAttribute("data-t-"+l);if(!t)return;document.title=t;d.content=h.getAttribute("data-d-"+l);
  document.querySelectorAll("img[data-a-"+l+"]").forEach(function(i){i.alt=i.getAttribute("data-a-"+l)})}
window.addEventListener("pt:lang",head);if(h.lang!=="en")head();
/* contents list marks the section being read */
var links=[].slice.call(document.querySelectorAll(".toc li a"));
if(links.length&&window.IntersectionObserver){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("on",a.hash==="#"+e.target.id)})})},{rootMargin:"-15% 0px -70% 0px"});
  document.querySelectorAll(".prose h2[id]").forEach(function(x){io.observe(x)})}
document.querySelectorAll(".toc-m a").forEach(function(a){a.addEventListener("click",function(){a.closest("details").open=false})});
/* share */
document.querySelectorAll("[data-share]").forEach(function(b){b.addEventListener("click",function(){
  var u=location.href.split("#")[0],t=document.title,k=b.dataset.share;
  if(k==="copy"){var was=b.textContent,say=function(){b.textContent=b.dataset.done;setTimeout(function(){b.textContent=was},2000)};navigator.clipboard?navigator.clipboard.writeText(u).then(say,function(){}):0;return}
  window.open(k==="wa"?"https://wa.me/?text="+encodeURIComponent(t+"\n"+u):"https://www.linkedin.com/sharing/share-offsite/?url="+encodeURIComponent(u),"_blank","noopener")})});
/* topics on the blog home */
var tb=[].slice.call(document.querySelectorAll(".topics button"));
tb.forEach(function(b){b.addEventListener("click",function(){tb.forEach(function(x){x.setAttribute("aria-pressed",x.dataset.k===b.dataset.k)});
  document.querySelectorAll(".plist .post").forEach(function(p){p.hidden=b.dataset.k!=="all"&&p.dataset.k!==b.dataset.k})})});
var m=document.getElementById("mbar"),c=document.querySelector(".closer");
if(m&&c&&window.IntersectionObserver)new IntersectionObserver(function(es){m.classList.toggle("hide",es[0].isIntersecting)},{threshold:.15}).observe(c);
})();
