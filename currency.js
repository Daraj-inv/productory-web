/* Productory currency: every price is stored once in Egyptian pounds (EGP)
   and shown in the visitor's currency. Saudi Arabia: SAR, UAE: AED,
   Egypt: EGP, everyone else: USD. The visitor can switch with the small
   currency button next to the language button.
   Rates are refreshed once a day from a free source; a 4% safety margin
   is added to converted prices and they are marked as approximate. */
(function(){
  var KEY="productory-cur", RKEY="productory-rates", MARGIN=0.04;
  var LIST=["EGP","SAR","AED","USD"];
  // EGP per 1 unit of each currency. Fallback only, used until the daily rates load
  // (USD about 54.8 EGP in late Nov 2026; SAR and AED follow their USD pegs).
  var FALLBACK={EGP:1,USD:54.8,SAR:54.8/3.75,AED:54.8/3.6725};
  var NAME={
    en:{EGP:"Egyptian pound",SAR:"Saudi riyal",AED:"UAE dirham",USD:"US dollar"},
    ar:{EGP:"جنيه مصري",SAR:"ريال سعودي",AED:"درهم إماراتي",USD:"دولار أمريكي"}
  };
  var UNIT_AR={EGP:"جنيه",SAR:"ريال",AED:"درهم",USD:"دولار"};
  var perUnit=Object.assign({},FALLBACK), live=false;

  function ls(get,k,v){try{if(get)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
  function guess(){
    var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
    if(tz==="Asia/Riyadh")return "SAR";
    if(tz==="Asia/Dubai")return "AED";
    if(tz==="Africa/Cairo")return "EGP";
    var langs=(navigator.languages||[navigator.language||""]).join(",");
    if(/-SA\b/i.test(langs))return "SAR";
    if(/-AE\b/i.test(langs))return "AED";
    if(/-EG\b/i.test(langs))return "EGP";
    return "USD";
  }
  var q=(location.search.match(/[?&]cur=([A-Za-z]{3})/)||[])[1];
  var cur=(q&&LIST.indexOf(q.toUpperCase())>-1)?q.toUpperCase():(LIST.indexOf(ls(1,KEY))>-1?ls(1,KEY):guess());

  // cached daily rates
  try{var c=JSON.parse(ls(1,RKEY)||"null");if(c&&c.r&&c.d===new Date().toISOString().slice(0,10)){apply(c.r);}}catch(e){}
  function apply(r){ // r = units of currency per 1 EGP
    LIST.forEach(function(k){if(k!=="EGP"&&r[k]>0)perUnit[k]=1/r[k]});live=true;
  }
  function refresh(){
    if(live||!window.fetch)return;
    fetch("https://open.er-api.com/v6/latest/EGP").then(function(x){return x.json()}).then(function(d){
      if(!d||!d.rates)return;var r={};LIST.forEach(function(k){r[k]=d.rates[k]});
      apply(r);ls(0,RKEY,JSON.stringify({d:new Date().toISOString().slice(0,10),r:r}));fire();
    }).catch(function(){});
  }

  function lang(){return (window.PT_lang&&PT_lang())||document.documentElement.lang||"en"}
  function conv(egp){return cur==="EGP"?egp:egp/perUnit[cur]*(1+MARGIN)}
  function num(v){
    var a=Math.abs(v),d=a<20?2:0;
    if(a>=20&&a<1000)v=Math.round(v);
    else if(a>=1000&&a<100000)v=Math.round(v/10)*10;
    else if(a>=100000)v=Math.round(v/100)*100;
    return v.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
  }
  var LRI="⁦",RLI="⁧",PDI="⁩";
  function wrap(nums){
    var approx=cur!=="EGP";
    if(lang()==="ar")return RLI+(approx?"≈ ":"")+LRI+nums+PDI+" "+UNIT_AR[cur]+PDI;
    var pre=cur==="USD"?"$":cur+" ";
    return (approx?"≈ ":"")+pre+nums;
  }
  function money(egp){return wrap(num(conv(egp)))}
  function range(lo,hi){return wrap(num(conv(lo))+" – "+num(conv(hi)))}
  function paint(){
    var els=document.querySelectorAll("[data-egp]");
    for(var i=0;i<els.length;i++){var e=els[i],lo=+e.getAttribute("data-egp"),hi=e.getAttribute("data-egp-hi");
      e.setAttribute("data-noi18n","");e.textContent=hi?range(lo,+hi):money(lo)}
  }
  function set(c){if(LIST.indexOf(c)<0)return;cur=c;ls(0,KEY,c);fire()}
  function fire(){syncBtn();paint();window.dispatchEvent(new Event("pt:cur"))}

  /* ---- the button ---- */
  var sel=null;
  function syncBtn(){
    if(!sel)return;var L=lang()==="ar"?"ar":"en";
    for(var i=0;i<sel.options.length;i++){var o=sel.options[i];o.textContent=(L==="ar"?UNIT_AR[o.value]:o.value)+" · "+NAME[L][o.value]}
    sel.value=cur;
    sel.setAttribute("aria-label",L==="ar"?"العملة":"Currency");
    var lab=sel.parentNode&&sel.parentNode.querySelector("b");if(lab)lab.textContent=L==="ar"?UNIT_AR[cur]:cur;
  }
  /* top menu fits on laptop screens on every page (also where the currency button is hidden) */
  function navfix(){
    if(document.getElementById("pt-navfix"))return;var n=document.createElement("style");n.id="pt-navfix";
    n.textContent=".links .tl,.links .ddb{white-space:nowrap}@media (min-width:1221px){.nav{gap:12px!important}.links{gap:14px!important;font-size:13.5px!important}.logo small{display:none!important}.links .soonb{display:none!important}}@media (min-width:1221px){.links{gap:10px!important;font-size:13px!important}.nav .btn{padding:.7em 1em!important}}";
    document.head.appendChild(n);
  }
  function mount(){
    navfix();
    var lb=document.querySelector(".nav .lang")||document.querySelector(".lang");
    if(!lb||document.querySelector(".curpick")||document.querySelector("[data-nocur]"))return;
    var st=document.createElement("style");
    st.textContent=""+
      ".curpick{position:relative;display:inline-flex;align-items:center;border:1px solid var(--line,#e3e0ef);background:var(--white,#fff);border-radius:999px;padding:.55em .9em;font-weight:800;font-size:13px;line-height:1;white-space:nowrap;cursor:pointer}"+
      ".curpick:focus-within{outline:2px solid var(--purple,#5A2BE8);outline-offset:2px}"+
      ".curpick b{font-weight:800;pointer-events:none}.curpick i{display:inline-block;width:6px;height:6px;border:solid currentColor;border-width:0 1.6px 1.6px 0;transform:rotate(45deg);margin:-3px 0 0 .45em;pointer-events:none}"+
      ".curpick select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px}"+
      ".curpick:hover{border-color:var(--purple,#5A2BE8)}"+
      "@media (max-width:520px){.curpick{padding:.5em .7em}}"+
      ".cur-note{font-size:12px;color:var(--muted,#6b6880)}";
    document.head.appendChild(st);
    var w=document.createElement("label");w.className="curpick";
    w.innerHTML="<b></b><i aria-hidden='true'></i>";
    sel=document.createElement("select");
    LIST.forEach(function(k){var o=document.createElement("option");o.value=k;sel.appendChild(o)});
    sel.addEventListener("change",function(){set(sel.value)});
    w.appendChild(sel);
    lb.insertAdjacentElement("afterend",w);
    lb.style.marginInlineEnd="0";
    syncBtn();paint();
  }
  window.addEventListener("pt:lang",function(){syncBtn();paint();window.dispatchEvent(new Event("pt:cur"))});
  window.PTC={get cur(){return cur},set:set,money:money,range:range,conv:conv,
    approx:function(){return cur!=="EGP"},paint:paint,list:LIST,
    note:function(){var ar=lang()==="ar";if(cur==="EGP")return "";return ar?"الأسعار بال"+UNIT_AR[cur]+" تقريبية وتُحدَّث يومياً، وتؤكد خطتك السعر النهائي.":"Prices in "+cur+" are approximate and updated daily. Your plan confirms the final price."}};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
  refresh();
})();
