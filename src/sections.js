<script>
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
const T=s=>(window.PT?window.PT(s):s);

/* ---- how it works stepper (no scroll hijack) ---- */
const steps=$$("#how-steps li"),photos=$$(".how-photo img");
const STATUS=["Brief received · spec in progress","Sample approved by you","In production · photos sent weekly","Inspection passed · report shared","Delivered to your warehouse"];
let hi=0,ht=null,paused=false,t0=0;const DUR=6000;
function setStep(i){hi=i;steps.forEach((s,k)=>s.classList.toggle("on",k===i));photos.forEach((p,k)=>p.classList.toggle("on",k===i));$("#how-status").textContent=T(STATUS[i]);steps.forEach(s=>s.querySelector(".bar i").style.width="0");t0=performance.now()}
steps.forEach((s,k)=>s.querySelector("button").addEventListener("click",()=>{setStep(k)}));
$(".how-grid").addEventListener("mouseenter",()=>paused=true);$(".how-grid").addEventListener("mouseleave",()=>{paused=false;t0=performance.now()-(parseFloat(steps[hi].querySelector(".bar i").style.width)||0)/100*DUR});
let visible=false;new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)t0=performance.now()},{threshold:.3}).observe($(".how-grid"));
function loop(t){if(visible&&!paused&&!reduce){const k=Math.min(1,(t-t0)/DUR);steps[hi].querySelector(".bar i").style.width=(k*100)+"%";if(k>=1)setStep((hi+1)%steps.length)}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.addEventListener("pt:lang",()=>{$("#how-status").textContent=T(STATUS[hi])});

/* ---- WhatsApp chat demo ---- */
const body=$("#ph-body"),acts=$("#ph-actions");
const S={
 start:{bot:[{t:"Hi Sara 👋 The sample for your order PR-2421 (240 wooden chairs) is ready."},{img:"img/woodchair.jpg",t:"Here is the photo from the workshop."}],opts:[["Approve sample","approve"],["Request a change","change"]]},
 approve:{me:"Approve sample",bot:[{t:"Approved ✅ Production starts tomorrow. I'll send you photos every week."}],opts:[["Where is my shipment?","track"],["Send my invoice","invoice"]]},
 change:{me:"Request a change",bot:[{t:"Of course. Tell me what to change and your designer will send a new version within 24 hours."}],opts:[["Approve sample","approve"]]},
 track:{me:"Where is my shipment?",bot:[{t:"Your order PR-2417 left Sokhna port and arrives in Jeddah on 29 Oct.",trk:1}],opts:[["Reorder 3,000 T-shirts","reorder"],["Send my invoice","invoice"]]},
 invoice:{me:"Send my invoice",bot:[{doc:"Invoice INV-1043.pdf",t:"Your invoice and quality report are also in your dashboard."}],opts:[["Reorder 3,000 T-shirts","reorder"],["Start again","start"]]},
 reorder:{me:"Reorder 3,000 T-shirts",bot:[{t:"Done. Same specs and the same locked price from your supply contract. Delivery in 21 days."}],opts:[["Start again","start"]]}
};
let busy=false,auto=!reduce,aT=null,clock=9*60+41;
const tm=()=>{clock+=1;const h=Math.floor(clock/60),m=clock%60;return `${h}:${String(m).padStart(2,"0")}`};
function bubble(cls,html){const d=document.createElement("div");d.className="msg "+cls;d.innerHTML=html+`<time>${tm()}</time>`;body.appendChild(d);body.scrollTop=body.scrollHeight}
function run(key,fromUser){
  if(busy)return;busy=true;const s=S[key];acts.innerHTML="";
  if(key==="start")body.innerHTML="";
  if(s.me)bubble("out",T(s.me));
  let i=0;const next=()=>{
    if(i>=s.bot.length){busy=false;acts.innerHTML=s.opts.map(([l,k])=>`<button type="button" data-k="${k}">${T(l)}</button>`).join("");
      acts.querySelectorAll("button").forEach(b=>b.onclick=()=>{auto=false;clearTimeout(aT);run(b.dataset.k,true)});
      if(auto){aT=setTimeout(()=>{const b=acts.querySelector("button");if(b&&auto)run(b.dataset.k)},3200)}return}
    const m=s.bot[i++];const ty=document.createElement("div");ty.className="typing";ty.innerHTML="<i></i><i></i><i></i>";body.appendChild(ty);body.scrollTop=body.scrollHeight;
    setTimeout(()=>{ty.remove();bubble("in",(m.img?`<img src="${m.img}" alt="">`:"")+(m.doc?`<div class="doc"><i>PDF</i>${T(m.doc)}</div>`:"")+T(m.t)+(m.trk?`<div class="trk"><i></i></div>`:""));next()},reduce?0:900);
  };next();
}
let started=false;new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=true;run("start")}},{threshold:.3}).observe($(".phone"));
window.addEventListener("pt:lang",()=>{if(started){busy=false;clearTimeout(aT);run("start")}});
})();
</script>
