/* Arabic for the lines updated in December 2026 */
Object.assign(window.PT_AR=window.PT_AR||{},{
"Egypt has trade agreements with the European Union, the Arab world, Africa, Turkey, EFTA and Mercosur. When your product meets the origin rules, your buyers pay no import duty, while competitors from countries without a deal pay the full rate.":"لدى مصر اتفاقيات تجارية مع الاتحاد الأوروبي والعالم العربي وأفريقيا وتركيا ورابطة الإفتا وتجمع الميركوسور. عندما يستوفي منتجك قواعد المنشأ، لا يدفع المشترون منك رسوم استيراد، بينما يدفع المنافسون من الدول التي لا تملك اتفاقية الرسوم كاملة.",
"Populations are rounded. Duty-free access applies when the product meets each agreement's rules of origin. Rates are indicative: we confirm the exact rate for your HS code in the site study. Duty into the United States is checked for each product.":"أعداد السكان تقريبية. يسري الإعفاء الجمركي عندما يستوفي المنتج قواعد المنشأ في كل اتفاقية. النسب استرشادية: نؤكد النسبة الدقيقة لكود HS الخاص بمنتجك في دراسة الموقع. أما رسوم الدخول إلى الولايات المتحدة فنراجعها لكل منتج على حدة.",
"EGP 8,500":"8,500 جنيه",
"private-sector minimum monthly wage from January 2027, about US$157":"الحد الأدنى للأجر الشهري في القطاع الخاص من يناير 2027، نحو 157 دولارًا",
"Investment cost deduction, set by law":"خصم من تكلفة الاستثمار بنص القانون",
"Article 11 of the Investment Law deducts 50% of the investment cost (priority areas) or 30% (other sectors) from taxable profit, for up to 7 years. It was written for companies set up by 28 October 2026. We confirm if your project still qualifies.":"تخصم المادة 11 من قانون الاستثمار 50% من تكلفة الاستثمار (المناطق ذات الأولوية) أو 30% (باقي القطاعات) من الأرباح الخاضعة للضريبة، لمدة تصل إلى 7 سنوات. وهي مقررة للشركات المؤسسة حتى 28 أكتوبر 2026، ونؤكد لك إن كان مشروعك لا يزال مستحقًا.",
"Checked in December 2026: the law lets the Cabinet extend the Article 11 date, but we have not found a published extension. Before you decide, we confirm in writing which incentives are open to your project, including the tax cut in the Suez Canal Economic Zone.":"تمت المراجعة في ديسمبر 2026: يسمح القانون لمجلس الوزراء بمد موعد المادة 11، لكننا لم نجد قرار مد منشورًا. وقبل أن تتخذ قرارك، نؤكد لك كتابةً الحوافز المتاحة لمشروعك، ومنها التخفيض الضريبي في المنطقة الاقتصادية لقناة السويس.",
"The three costs that decide a factory's margin. Exchange rate used: about EGP 54 per US dollar.":"التكاليف الثلاث التي تحدد هامش ربح المصنع. سعر الصرف المستخدم: نحو 54 جنيهًا للدولار.",
"Monthly minimum wage":"الحد الأدنى للأجر الشهري",
"Egypt: EGP 8,500 from January 2027 (about US$157). The other countries are 2025 figures: Turkey US$628 net; Morocco about US$310; Vietnam about US$170 to 200; Bangladesh about US$100 to 115.":"مصر: 8,500 جنيه من يناير 2027 (نحو 157 دولارًا). أرقام باقي الدول لعام 2025: تركيا 628 دولارًا صافيًا، والمغرب نحو 310 دولارات، وفيتنام من 170 إلى 200 دولار تقريبًا، وبنغلاديش من 100 إلى 115 دولارًا تقريبًا.",
"High-voltage industrial electricity, about US$0.035":"كهرباء صناعية على الجهد العالي، نحو 0.035 دولار",
"Arab Finance, minimum wage EGP 8,500 from January 2027":"أراب فاينانس، الحد الأدنى للأجور 8,500 جنيه من يناير 2027"
});
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const T=s=>window.PT?PT(s):s;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num=n=>Math.round(n).toLocaleString("en-US");
/* ---------- 3 journey ---------- */
const STG=[
 {img:"img/hub-hero.jpg",alt:"Market charts on a screen",h:"Know the market and the right place before you spend.",p:"We study demand in your target markets, the duty you would pay from Egypt, shipping and the landed cost. Then we use our factory data to shortlist the best zones for your industry.",f:[["You get","Feasibility report and landed cost"],["Who does it","Your project manager and our analysts"],["Data","Our factory database and the Intelligence Hub"],["Timeline","In your plan"]]},
 {img:"img/mfg-brief.jpg",alt:"Company documents on a desk",h:"Your company set up and licensed correctly.",p:"We prepare and follow every file: company registration, tax and customs registration, the industrial licence and any investor approvals your project qualifies for. You sign, we run it.",f:[["You get","A registered company ready to operate"],["Who does it","Our legal and setup partners"],["Your part","Sign documents and approve the structure"],["Timeline","In your plan"]]},
 {img:"img/warehouse.jpg",alt:"A large empty industrial building",h:"The right building, ready for your machines.",p:"Lease a ready building or land in an industrial zone. We review the contract, connect power and water, clear your machines through customs and coordinate installation.",f:[["You get","A ready site with machines installed"],["Who does it","Our site and customs team"],["Options","Ready building or land"],["Timeline","In your plan"]]},
 {img:"img/how-floor.jpg",alt:"Workers at sewing machines on a production floor",h:"Your team hired, suppliers lined up, first orders in.",p:"We recruit and train your first team, connect you with checked local suppliers for raw materials and packaging, set up quality checks and introduce you to buyers in Egypt and the Gulf.",f:[["You get","A running factory with local supply"],["Who does it","Our HR, sourcing and sales teams"],["Bonus","Your products can join our Ready Catalogue"],["Timeline","In your plan"]]}
];
let SI=0;
function renderJ(){const s=STG[SI];
 $$(".mj-tabs button").forEach(b=>b.setAttribute("aria-selected",+b.dataset.s===SI));
 const im=$("#mj-img");im.src=s.img;im.alt=T(s.alt);
 $("#mj-h").textContent=T(s.h);$("#mj-p").textContent=T(s.p);
 $("#mj-f").innerHTML=s.f.map(([k,v])=>`<div><small>${esc(T(k))}</small><b>${esc(T(v))}</b></div>`).join("");
}
$$(".mj-tabs button").forEach(b=>b.addEventListener("click",()=>{SI=+b.dataset.s;renderJ()}));

/* ---------- 4 where to build (counts from the factory database) ---------- */
const M=window.PT_MAP||{sectors:{},zdata:{},gov:{}};
const SECT=Object.keys(M.sectors).map(s=>[s,Object.values(M.sectors[s]).reduce((a,b)=>a+b,0)]).sort((a,b)=>b[1]-a[1]);
const PICK=SECT.slice(0,8).map(x=>x[0]);
let CUR=PICK[0];
function bars(list,col){const mx=Math.max(1,...list.map(x=>x[1]));return list.map(([n,c])=>`<div class="fz-bar"><span>${esc(n)}</span><em>${num(c)}</em><u style="--w:${(c/mx*100).toFixed(1)}%;--c:${col}"></u></div>`).join("")}
function renderW(){
 $("#fz-picks").innerHTML=PICK.map(s=>`<button type="button" data-k="${esc(s)}" aria-pressed="${s===CUR}">${esc(T(s))}</button>`).join("");
 const g=Object.entries(M.sectors[CUR]||{}).sort((a,b)=>b[1]-a[1]).slice(0,5);
 const z=Object.entries((M.zdata||{})[CUR]||{}).sort((a,b)=>b[1]-a[1]).slice(0,5);
 $("#fz-gov").innerHTML=bars(g,"#C8902A");
 $("#fz-zone").innerHTML=z.length?bars(z,"#0F8577"):`<p class="mm-note">${esc(T("No zone data for this industry yet."))}</p>`;
 const ports={};g.forEach(([n,c])=>{const G=M.gov[n];if(G){ports[G.port]=ports[G.port]||{c:0,km:[]};ports[G.port].c+=c;ports[G.port].km.push(G.km)}});
 $("#fz-port").innerHTML=Object.entries(ports).sort((a,b)=>b[1].c-a[1].c).map(([p,o])=>`<div class="fz-pr"><b>${esc(p)}</b><span>${esc(T("about {0} km by road from the main clusters").replace("{0}",Math.min(...o.km)))}</span></div>`).join("");
}
$("#fz-picks").addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(b){CUR=b.dataset.k;renderW()}});
$("#fz-total")&&($("#fz-total").textContent=num(SECT.reduce((a,x)=>a+x[1],0)));

/* ---------- 7 form ---------- */
$$(".mstart button").forEach(b=>b.addEventListener("click",()=>$$(".mstart button").forEach(x=>x.setAttribute("aria-checked",x===b))));
const ta=$("#f-msg"),taP=ta.getAttribute("placeholder"),fc=$("#f-co"),fcP=fc.getAttribute("placeholder");
function renderInd(){const v=$("#f-ind").selectedIndex;$("#f-ind").innerHTML=SECT.map(([s])=>`<option>${esc(T(s))}</option>`).join("")+`<option>${esc(T("Other"))}</option>`;$("#f-ind").selectedIndex=Math.max(0,v)}
function all(){renderJ();renderW();renderInd();ta.setAttribute("placeholder",T(taP));fc.setAttribute("placeholder",T(fcP))}
all();window.addEventListener("pt:lang",all);

const form=$("#form"),dlg=$("#sign");
form.addEventListener("submit",e=>{e.preventDefault();let ok=true;
 ["f-name","f-contact","f-co"].forEach(id=>{const el=$("#"+id),bad=!el.value.trim();el.closest(".fld").classList.toggle("bad",bad);if(bad&&ok){el.focus();ok=false}});
 if(!ok)return;const c=$("#f-contact").value;if(c.includes("@"))$("#sg-mail").value=c;
 $("#sg-form").style.display="";$("#sg-done").classList.remove("on");dlg.showModal()});
$("#sg-x").addEventListener("click",()=>dlg.close());
$("#sg-form").addEventListener("submit",e=>{const m=$("#sg-mail");e.preventDefault();if(!m.checkValidity()){m.focus();return}$("#sg-form").style.display="none";$("#sg-done").classList.add("on");form.reset()});
$("#sg-ok").addEventListener("click",()=>dlg.close());
const mbar=$("#mbar");new IntersectionObserver(es=>es.forEach(en=>mbar.classList.toggle("hide",en.isIntersecting)),{threshold:.15}).observe($("#start"));

/* numbers: wage bars, sea days, duty calculator */
(function(){const T=s=>window.PT?PT(s):s;
const W=[["Turkey",628],["Morocco",310],["Vietnam",185],["Egypt",157],["Bangladesh",108]],S=[["Jeddah, Saudi Arabia",2],["Piraeus, Greece",3],["Jebel Ali, UAE",9],["Rotterdam, Netherlands",13],["New York, USA",20]];
function bars(id,arr,unit,max,hi){const el=document.getElementById(id);if(!el)return;el.innerHTML=arr.map(([n,v])=>`<div class="fz-bar"><span>${T(n)}</span>${unit==="$"?`<em data-noi18n>US$${v}</em>`:`<em>${v} days</em>`}<u style="--w:${Math.round(v/max*100)}%;--c:${n===hi?"var(--purple)":"#B8B2C9"}"></u></div>`).join("")}
const R=[[12,32,5],[17,10,5],[12,9,5],[6.5,3,5],[2.7,0,5]];
function calc(){const p=+document.getElementById("fc-p").value,mk=+document.getElementById("fc-m").value,v=Math.max(0,+document.getElementById("fc-v").value||0);const r=R[p][mk];
 document.getElementById("fc-r").textContent=r+"%";document.getElementById("fc-s").textContent="US$"+Math.round(v*r/100).toLocaleString("en-US")}
function all(){bars("fz-wage",W,"$",650,"Egypt");bars("fz-sea",S,"d",20,"")}
all();window.addEventListener("pt:lang",all);
["fc-p","fc-m","fc-v"].forEach(id=>{const e=document.getElementById(id);if(e)e.addEventListener("input",calc)});calc()})();
(function(){function L(){document.querySelectorAll('.fz-tbl td[data-l]').forEach(function(t){if(!t.dataset.le)t.dataset.le=t.dataset.l;t.dataset.l=window.PT?PT(t.dataset.le):t.dataset.le})}document.addEventListener('pt:lang',L);window.addEventListener('pt:lang',L);setTimeout(L,50)})();
