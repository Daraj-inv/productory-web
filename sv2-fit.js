/* Productory size advisor, built from tools/studio2/size */
window.SVF=(function(){
"use strict";
const TEE_REG={"note":"Regular round neck T-shirt (tee-m1 only). Approved by Mohamed as a DRAFT on 31 Dec 2026, changes again after a washed sample is measured. Same numbers as sizes/regular-t-shirt/source/data.json. Edit here, then run tools/studio2/build.py. Garment in cm, laid flat, after washing. body_chest = the body each size is for.","sizes":["XS","S","M","L","XL","2XL","3XL","4XL","5XL","6XL"],"chest":[44,47,52,56,61,66,71,76,81,86],"length":[68.5,71,74,76.5,79,81.5,84,86,88,90],"shoulder":[41,43.5,46,48.5,51,53.5,55.5,57.5,59.5,61.5],"sleeve":[18.5,19.5,20.5,21.5,22.5,23.5,24.5,25,25.5,26],"opening":[16,17,18,19,20,21.5,22.5,23.5,24.5,25.5],"neck":[17,17.5,18,18.5,19,19.5,20,20.5,21,21.5],"body_chest":[[78,86],[86,92],[92,98],[98,106],[106,114],[114,124],[124,134],[134,144],[144,154],[154,164]]};
/* ---------- size logic: no page code here, so it can be tested alone (test.js) ---------- */
const SIZES=["XS","S","M","L","XL","2XL","3XL","4XL","5XL","6XL"];
/* a product has its own range: top = index of its last size (6 = 3XL, 9 = 6XL). 4XL to 6XL continue the steps of 3XL. */
/* body ranges in cm. Chest and bust letters: European size standard EN 13402-3. Waist and hips: the pairs in the same standard. */
const BODY={
 m:{chest:[[78,86],[86,94],[94,102],[102,110],[110,118],[118,129],[129,141],[141,153],[153,165],[165,177]],waist:[[66,74],[74,82],[82,90],[90,98],[98,106],[106,117],[117,129],[129,141],[141,153],[153,165]]},
 w:{chest:[[74,82],[82,90],[90,98],[98,107],[107,119],[119,131],[131,143],[143,155],[155,167],[167,179]],waist:[[58,66],[66,74],[74,82],[82,91],[91,103],[103,115],[115,127],[127,139],[139,151],[151,163]],hip:[[82,90],[90,98],[98,106],[106,115],[115,125],[125,135],[135,145],[145,155],[155,165],[165,175]]}};
/* American letters: men by chest inches (S 35-37, M 38-40, L 42-44, XL 46-48, 2XL 50-52), women by the ASTM D5585 misses table (S 4-6, M 8-10, L 12-14, XL 16-18).
   Ranges are joined halfway between two sizes. 3XL for men and 2XL-3XL for women continue the same steps. */
const steps=e=>e.slice(1).map((x,i)=>[e[i],x]),us=(e,d)=>steps(e.map(x=>x+d));
const UM=[82,88,95,104,114,124,135,145,155,165,175],UW=[77,82,88,93,101,110,121,131,141,151,161];
const TABLE={eu:BODY,uk:BODY,us:{m:{chest:steps(UM),waist:us(UM,-12)},w:{chest:steps(UW),waist:us(UW,-20),hip:us(UW,6)}}};
/* numbers printed on labels, per letter. Men: Europe = half the chest in cm, UK and US = chest in inches. Women: UK = Europe - 26. */
const NUM={eu:{m:["40–42","44–46","48–50","52–54","56–58","60–64","66–70","72–76","78–82","84–88"],w:["32–34","36–38","40–42","44–46","48–50","52–54","56–58","60–62","64–66","68–70"]},
 uk:{m:["30–32","34–36","38–40","42–44","46–48","50–54","56–60","62–66","68–72","74–78"],w:["6–8","10–12","14–16","18–20","22–24","26–28","30–32","34–36","38–40","42–44"]},
 us:{m:["34","36","38–40","42–44","46–48","50–52","54–56","58–60","62–64","66–68"],w:["0–2","4–6","8–10","12–14","16–18","20–22","24–26","28–30","32–34","36–38"]}};
let REG="eu";const setReg=r=>{REG=r},inReg=(r,fn)=>{const o=REG;REG=r;try{return fn()}finally{REG=o}},tab=s=>TABLE[REG][s];
const mid=r=>(r[0]+r[1])/2;
/* sample garments: body middle + ease. A factory's real chart replaces these numbers. */
const G={
 tee_m:{sex:"m",ease:10,hem:0,t:{chest:10,waist:22,hip:14},top:9,len:[67,70,72,74,76,78,80,82,84,86]},
 /* the regular round neck T-shirt has its own approved chart (tee-reg.json) */
 tee_reg:{sex:"m",own:TEE_REG,ease:0,hem:0,t:{chest:10,waist:21,hip:13},top:9,len:TEE_REG.length},
 tee_w:{sex:"w",ease:8,hem:4,t:{chest:8,waist:24,hip:4},top:9,len:[60,62,64,66,68,70,72,74,76,78]},
 abaya:{sex:"w",ease:28,hem:20,t:{chest:28,waist:44,hip:40},top:9,len:[]},
 /* long loose men's wear: thobe, jalabiya, djellaba */
 loose_m:{sex:"m",ease:26,hem:16,t:{chest:26,waist:40,hip:30},top:6,len:[]},
 /* trousers, shorts and skirts: chosen by the waist (men) or the hips (women), not by the chest */
 bot_m:{sex:"m",key:"waist",ease:0,hem:0,t:{chest:0,waist:0,hip:0},top:6,len:[]},
 bot_w:{sex:"w",key:"hip",ease:0,hem:0,t:{chest:0,waist:0,hip:0},top:6,len:[]}};
/* a product with its own chart: where a chest sits on it. 2 = the middle of the third size, 2.5 = the border with the next one */
const ownAt=(g,c)=>{const B=g.own.body_chest,n=B.length-1;let i=B.findIndex(b=>c<b[1]);if(i<0)i=n;const [a,b]=B[i];return i-.5+(c-a)/(b-a)};
const girth=(g,i)=>g.own?g.own.chest[i]*2:mid(tab(g.sex)[g.key||"chest"][i])+g.ease;
/* first estimate of the body from height and weight: girth grows with the square root of weight / height (stomach faster).
   Averages: first estimates, to be tuned on a public body survey before launch. */
const AVG={m:{r:48.7,chest:[106,.45],waist:[94,.64],hip:[102,.42]},w:{r:41.6,chest:[95,.45],waist:[86,.59],hip:[102,.42]}};
const SHAPE={chest:5,waist:7,hip:5};
function estimate(a){const s=a.sex==="w"?"w":"m",A=AVG[s],r=a.w/(a.h/100)/A.r,o={};
 for(const k of ["chest","waist","hip"]){const m=a.tape&&+a.tape[k];o[k]=m>40&&m<200?m:A[k][0]*Math.pow(r,A[k][1])+(a.shape[k]||0)*SHAPE[k]}return o}
/* how a size sits: 0 = as designed, -1 = one size closer, +1 = one size looser */
function sits(g,i,b){if(g.key){const t=tab(g.sex),w=(mid(t.waist[i])-b.waist)/8,h=((t.hip?mid(t.hip[i]):mid(t.waist[i])+14)-b.hip)/8;return {chest:g.key==="hip"?h:w,waist:w,hip:h}}
 const c=girth(g,i);return {chest:g.own?i-ownAt(g,b.chest):(c-b.chest-g.t.chest)/8,waist:(c+g.hem/2-b.waist-g.t.waist-(REG==="us"&&g.sex==="w"?4:0))/8,hip:(c+g.hem-b.hip-g.t.hip-(REG==="us"&&g.sex==="w"?2:0))/8}}
/* tight = one size smaller, loose = one size bigger. A piece that does not stretch (stiff) never goes below its real room at the chest. */
const LIM={waist:-1,hip:-1};
function advise(g,b,wear){const want=wear,LIMIT={waist:LIM.waist+Math.min(want,0),hip:LIM.hip+Math.min(want,0)},M=g.top,all=SIZES.slice(0,M+1).map((s,i)=>({i,p:sits(g,i,b)}));
 const off=all.map(x=>Math.abs(x.p.chest-want)),ord=all.map(x=>x.i).sort((x,y)=>off[x]-off[y]);
 if(want<0&&g.stiff&&all[ord[0]].p.chest<-1.05)return advise(g,b,0);
 let best=ord[0],second=ord[1],why="clear",part="";
 const top=all[M];if(top.p.chest<-.75+Math.min(want,0)||top.p.waist<LIMIT.waist||top.p.hip<LIMIT.hip)return {best:M,why:"big",all};
 const low=all[0];if(low.p.chest>1.2+Math.max(want,0))return {best:0,why:"small",all};
 if(Math.abs(off[ord[0]]-off[ord[1]])<.3)why="between";
 let i=best;while(i<M&&(all[i].p.waist<LIMIT.waist||all[i].p.hip<LIMIT.hip)){part=all[i].p.waist<LIMIT.waist?"waist":"hip";i++}
 if(i!==best){if(!(why==="between"&&i===second)){why="up"}second=best;best=i}
 return {best,second,why,part,all}}
/* children and teenagers: height gives the size, weight can move it up. The bigger of the two wins.
   Height bands: European standard. Weight limits: usual weight at the top of each band plus 12%, a first estimate to check against real growth tables. */
const KIDS=[["2–4",92,104],["4–6",104,116],["6–8",116,128],["8–10",128,140],["10–12",140,152],["12–14",152,164],["14–16",164,176]];
const usualKg=h=>2.396*Math.exp(.01863*h);
const kidMax=i=>Math.round(usualKg(KIDS[i][2])*1.12);
function kidSize(h,w,grow){const e=h+(grow?6:0),n=KIDS.length-1;let H=KIDS.findIndex(k=>e<k[2]);if(H<0)H=n;let W=KIDS.findIndex((k,i)=>w<=kidMax(i));const over=W<0;if(over)W=n;
 const i=Math.min(Math.max(H,W),H+2);return {i,byH:H,byW:W,over:over||h>=KIDS[n][2],why:h<KIDS[0][1]-4?"small":i>H?"weight":w<usualKg(h)*.82?"light":"clear"}}
/* a teenager who is past the children's sizes gets adult sizes */
const teenAdult=(h,w)=>h>=176||w>kidMax(6)||h>=158&&w>usualKg(h)*1.45;
/* babies: the size number is the body length it fits up to. Weight limits are first estimates near the WHO averages. */
const BABY=[["0–1",50,3.8],["1–2",56,5],["2–4",62,6.5],["4–6",68,8],["6–9",74,9.5],["9–12",80,11],["12–18",86,12.6],["18–24",92,14.6]];
function babySize(l,w,grow){const n=BABY.length-1,e=l+(grow?3:0);let L=BABY.findIndex(b=>e<=b[1]),W=BABY.findIndex(b=>w<=b[2]);if(L<0)L=n;if(W<0)W=n;
 const i=Math.min(Math.max(L,W),L+2);return {i,byH:L,byW:W,why:l>92?"big":i>L?"weight":w<BABY[L][2]*.68?"light":"clear"}}
/* a starting point when the parent only knows the age. Baby: WHO averages, boys and girls together. Child: European height for each age. */
const near=(t,x)=>{let i=0;while(i<t.length-2&&t[i+1][0]<x)i++;const [a,b]=[t[i],t[i+1]],k=(x-a[0])/(b[0]-a[0]);return [1,2].map(j=>a[j]+(b[j]-a[j])*k)};
const BABY_AGE=[[0,50,3.3],[1,54,4.3],[2,58,5.4],[3,61,6.1],[4,63,6.7],[6,67,7.6],[9,71,8.6],[12,75,9.3],[18,82,10.6],[24,87,11.8]];
const KID_AGE=[[2,92],[3,98],[4,104],[5,110],[6,116],[7,122],[8,128],[9,134],[10,140],[11,146],[12,152],[13,158],[14,164],[15,169],[16,173],[17,175]].map(([a,h])=>[a,h,usualKg(h)]);
/* school order: the same number of children in every age, each at the usual height for the age */
function schoolSplit(n,from,to,grow){const f=KIDS.map(()=>0),N=to-from+1;for(let a=from;a<=to;a++){const c=Math.floor(n/N)+(a-from<n%N?1:0),[h,w]=near(KID_AGE,a+.5);f[kidSize(h,w,grow).i]+=c}return f}
/* abaya: the number is the length in inches, shoulder to hem */
const ALEN=[50,52,54,56,58,60,62];
function abayaLen(h,hem,heel){const cm=.845*h+4-[0,2,8][hem]+(heel?5:0);const i=ALEN.reduce((b,x,k)=>Math.abs(x*2.54-cm)<Math.abs(ALEN[b]*2.54-cm)?k:b,0);return {i,n:ALEN[i],cm:ALEN[i]*2.54}}
/* a small or large group = the same split moved by one size.
   team split: average of four published group-order guides (share per 100) */
const MIX=[1,13,23,27,21,10,5,0,0,0];
function split(n,build){let m=MIX.slice();if(build){m=m.map((v,i)=>MIX[i-build]||0)}
 const t=m.reduce((a,b)=>a+b),x=m.map(v=>v/t*n),f=x.map(Math.floor);let left=n-f.reduce((a,b)=>a+b,0);
 x.map((v,i)=>[v-f[i],i]).sort((a,b)=>b[0]-a[0]).slice(0,left).forEach(q=>f[q[1]]++);return f}

/* made by imgs.py: the photos we have */
const HAVE=new Set(["m_fit_1", "m_fit_2", "m_fit_3", "w_fit_1", "w_fit_2", "w_fit_3", "m", "w", "a", "b", "g", "m_long", "m_polo", "m_relaxed", "w_relaxed", "m_build_1", "m_build_2", "m_build_3", "m_build_4", "m_build_5", "m_build_6", "m_build_7", "m_chest_1", "m_hips_1", "m_stomach_1", "m_chest_2", "m_hips_2", "m_stomach_2", "m_chest_3", "m_hips_3", "m_stomach_3", "m_wear_2", "m_wear_1", "m_wear_3", "w_build_1", "w_build_2", "w_build_3", "w_build_4", "w_build_5", "w_build_6", "w_build_7", "w_chest_1", "w_hips_1", "w_stomach_1", "w_chest_2", "w_hips_2", "w_stomach_2", "w_chest_3", "w_hips_3", "w_stomach_3", "w_wear_2", "w_wear_1", "w_wear_3", "a_build_3", "b_age_03", "tb_age_17", "tg_age_14", "g_age_03", "a_build_1", "g_age_09", "tb_age_14", "tg_age_17", "a_build_5", "b_age_12", "a_build_2", "g_age_12", "b_age_06", "g_age_06", "a_build_4", "b_age_09", "baby"]);
/* made by geo.py: top of the head, soles, middle, hem, as parts of the photo */
const GEO={"m_build_3":[0.0302,0.9692,0.5048,0.5192],"w_build_3":[0.0743,0.9542,0.5019,0.5175],"a_build_2":[0.0843,0.9425,0.5042,0.0],"b_age_03":[0.0468,0.9558,0.5054,0.5708],"b_age_06":[0.0477,0.9558,0.5016,0.5608],"b_age_09":[0.0468,0.9558,0.5022,0.5592],"b_age_12":[0.0477,0.9558,0.5048,0.56],"baby":[0.1993,0.8533,0.4946,0.6558],"g_age_03":[0.0585,0.9575,0.5038,0.5792],"g_age_06":[0.0585,0.9558,0.5029,0.5608],"g_age_09":[0.0585,0.9558,0.5032,0.5608],"g_age_12":[0.0602,0.9558,0.5026,0.5608],"m_build_2":[0.0302,0.9692,0.5045,0.5192],"m_polo":[0.046,1.0,0.5087,0.8083],"tb_age_14":[0.0577,0.9533,0.5045,0.54],"tb_age_17":[0.0577,0.9533,0.5045,0.54],"tg_age_14":[0.0518,0.9667,0.5042,0.5225],"tg_age_17":[0.0518,0.9667,0.5042,0.5225],"w_build_2":[0.0743,0.9542,0.5029,0.5175],"m_fit_1":[0.0418,1.0,0.4994,0.8033],"m_fit_2":[0.0418,1.0,0.5026,0.8042],"m_fit_3":[0.0418,1.0,0.5019,0.8567],"w_fit_1":[0.0593,1.0,0.5013,0.7858],"w_fit_2":[0.0593,1.0,0.5003,0.7817],"w_fit_3":[0.0593,1.0,0.5026,0.8733]};

const AR={"Europe":"أوروبا","America":"أمريكا","UK":"بريطانيا","The same body, other labels":"الجسم نفسه بمقاسات أخرى","Size labels for":"نظام المقاسات","An American L and a European L are not the same size.":"مقاس L الأمريكي يختلف عن مقاس L الأوروبي.","EU number":"رقم أوروبي","US number":"رقم أمريكي","UK number":"رقم بريطاني","Less":"أقل","You":"أنت","Your size so far":"مقاسك حتى الآن","It changes as you move the sliders":"يتغير مع تحريك المؤشر","The next steps make it more exact":"الخطوات التالية تجعله أدق","One more step to go":"بقيت خطوة واحدة","Crew neck T-shirt":"تي شيرت برقبة دائرية","Kids T-shirt":"تي شيرت أطفال","Abaya":"عباية","T-shirt":"تي شيرت","Close":"قريب من الجسم","Follows the body":"يتبع شكل الجسم","As designed":"كما صُمم","The way it is meant to look":"بالشكل الذي صُمم له","Relaxed":"واسع مريح","Extra room, softer shape":"مساحة أكبر وانسدال أنعم",
"Chest":"الصدر","Stomach":"البطن","Hips":"الأرداف","Slimmer":"أنحف","Average":"متوسط","Broader":"أعرض","Flatter":"مسطح","Rounder":"ممتلئ","Narrower":"أضيق","Fuller":"أعرض","about":"حوالي","Drawn figure, {0} tall":"شكل مرسوم بطول {0}",
"The T-shirt follows the body.":"التي شيرت قريب من الجسم.","The T-shirt sits as it was designed.":"التي شيرت كما صُمم.","The T-shirt hangs with extra room.":"التي شيرت واسع ومريح.","Measure around these three lines.":"قِس حول هذه الخطوط الثلاثة.","The figure changes with every choice.":"الشكل يتغير مع كل اختيار.","The figure grows with your numbers.":"الشكل يتغير مع طولك ووزنك.","Wearing size {0}":"يرتدي مقاس {0}",
"How tall is the child?":"كم طول الطفل؟","Children of the same age differ in height, so height gives the best size.":"الأطفال في العمر نفسه تختلف أطوالهم، لذلك الطول هو أفضل دليل للمقاس.","Height":"الطول","Weight":"الوزن","How should it fit?":"كيف تريد المقاس؟","Fits now":"مناسب الآن","The right size for today":"المقاس الصحيح اليوم","Room to grow":"مساحة للنمو","Fits for longer":"يناسبه لفترة أطول",
"Let’s find your size":"لنجد مقاسك","Two numbers you already know. No measuring tape needed.":"رقمان تعرفهما بالفعل، ولا تحتاج إلى شريط قياس.","Who will wear it?":"من سيرتديه؟","Man":"رجل","Woman":"امرأة","Your answers stay on this device. Only the size goes on your order.":"إجاباتك تبقى على هذا الجهاز، والمقاس فقط هو ما يظهر في طلبك.",
"Which shape is closest to yours?":"أي شكل أقرب إليك؟","Look at the pictures, not the numbers. Not sure? Leave it on average.":"اختر من الصور لا من الأرقام. لست متأكدًا؟ اترك الاختيار على المتوسط.","Not sure, use average for all":"لست متأكدًا، اختر المتوسط للكل",
"How do you like to wear it?":"كيف تحب أن ترتديه؟","The same body can wear two sizes. This is about your taste.":"الجسم نفسه قد يناسبه مقاسان، والاختيار هنا لذوقك.","Where should it end?":"أين تنتهي العباية؟","At the floor":"عند الأرض","Covers the shoes":"تغطي الحذاء","Just above the floor":"فوق الأرض بقليل","Easy to walk in":"سهلة في المشي","At the ankle":"عند الكاحل","Shows the shoes":"يظهر الحذاء","I wear it with heels":"أرتديها مع كعب",
"Length":"الطول","Shorter":"أقصر","Longer":"أطول","your stomach":"البطن","your hips":"الأرداف","Best size":"أفضل مقاس","Best size, between two":"أفضل مقاس، بين مقاسين","years":"سنوات","Taller than our kids sizes. Try the adult sizes, starting from XS.":"الطول أكبر من مقاسات الأطفال. جرّب مقاسات الكبار بدءًا من XS.","Smaller than our kids sizes. Look at the baby sizes.":"الطول أصغر من مقاسات الأطفال. انظر مقاسات الرضّع.",
"Made for {0} to {1}, so there is room to grow.":"مناسب لطول من {0} إلى {1}، مع مساحة للنمو.","Made for {0} to {1}.":"مناسب لطول من {0} إلى {1}.","Try another size on the figure":"جرّب مقاسًا آخر على الشكل","Best":"الأفضل","Size {0} is made for {1} to {2}.":"مقاس {0} مناسب لطول من {1} إلى {2}.",
"{0} is our largest standard size and may feel tight. Ask our team about a larger size.":"{0} هو أكبر مقاس قياسي لدينا وقد يكون ضيقًا. اسأل فريقنا عن مقاس أكبر.","{0} is our smallest adult size and may feel loose. Look at the kids sizes too.":"{0} هو أصغر مقاس للكبار وقد يكون واسعًا. انظر مقاسات الأطفال أيضًا.","{0} fits your chest. We went up to {1} to leave room for {2}.":"{0} يناسب الصدر، واخترنا {1} لترك مساحة أكبر عند {2}.","You are between {0} and {1}. {0} sits closer, {1} hangs looser.":"أنت بين {0} و{1}. مقاس {0} أقرب إلى الجسم، ومقاس {1} أوسع.","You are between {1} and {0}. {1} sits closer, {0} hangs looser.":"أنت بين {1} و{0}. مقاس {1} أقرب إلى الجسم، ومقاس {0} أوسع.","{0} is a clear match for you.":"{0} هو المقاس المناسب لك بوضوح.",
"length":"الطول","width":"العرض","Width":"العرض","How {0} sits on you":"كيف يبدو مقاس {0} عليك","Have a measuring tape? Add your real numbers":"لديك شريط قياس؟ أضف قياساتك الحقيقية",
"Size, years":"المقاس بالسنوات","Size":"المقاس","Garment width":"عرض القطعة","Garment length":"طول القطعة","Size chart":"جدول المقاسات","Men":"رجال","Women":"نساء","inches":"بوصة","The marked row matches the answers you gave.":"الصف المميز يطابق إجاباتك.","Abaya length":"طول العباية","The number is the length from the shoulder to the hem, in inches.":"الرقم هو الطول من الكتف إلى أسفل العباية بالبوصة.","How to measure":"طريقة القياس","Around the fullest part, tape level, arms down.":"حول أعرض جزء من الصدر، والشريط مستوٍ والذراعان إلى أسفل.","Around your natural waist. Do not pull the tape tight.":"حول الخصر الطبيعي، دون شد الشريط.","Around the widest part, feet together.":"حول أعرض جزء، والقدمان متلاصقتان.",
"How many of each size?":"كم قطعة من كل مقاس؟","Tell us how many people. We suggest the split, and you change any number.":"اكتب العدد الكلي، ونقترح عليك التوزيع، ويمكنك تغيير أي رقم.","Pieces in total":"إجمالي القطع","What is the group like?":"كيف هي المجموعة؟","Smaller":"أصغر","Mixed":"متنوعة","Larger":"أكبر","Fewer":"أقل","More":"أكثر","Pieces in size":"عدد القطع في مقاس","Total":"الإجمالي","Go back to our suggestion":"العودة إلى اقتراحنا","Our suggestion follows how groups usually order. If you have a staff list with sizes, use that instead.":"اقتراحنا مبني على ما تطلبه المجموعات عادةً. إذا كانت لديك قائمة بمقاسات الموظفين فاستخدمها.","Seven people, one for each size, with the number of pieces":"سبعة أشخاص، واحد لكل مقاس، مع عدد القطع","{0} pieces, split by size":"{0} قطعة موزعة على المقاسات",
"Labels & packaging":"الملصقات والتغليف","Sizes & quantity":"المقاسات والكمية","Sample or order":"عينة أو طلب","How many pieces in each size?":"كم قطعة من كل مقاس؟","Change my size":"تغيير مقاسي","Find my size":"اعرف مقاسي","Two numbers, one size":"رقمان ومقاس واحد","Height, weight and shape. About a minute.":"الطول والوزن وشكل الجسم، في دقيقة تقريبًا.","Split a team order":"توزيع طلب فريق","Enter the total, get the sizes":"اكتب العدد واحصل على المقاسات","All the measurements":"كل القياسات","Your size: {0}":"مقاسك: {0}","We added one piece for you.":"أضفنا قطعة واحدة لك.","Total pieces":"إجمالي القطع","Your size on other products":"مقاسك في المنتجات الأخرى","Answer once. Every product then shows your size.":"أجب مرة واحدة، ويظهر مقاسك على كل منتج.","Pique polo":"بولو بيكيه","Long sleeve T-shirt":"تي شيرت بأكمام طويلة","Order from 1 piece. The more you order, the lower the price per piece.":"اطلب من قطعة واحدة. كلما زادت الكمية انخفض سعر القطعة.",
"Team order":"طلب فريق","Back":"رجوع","Back to order":"العودة إلى الطلب","Choose {0}":"اختر {0}","See my size":"اعرض مقاسي","Continue":"متابعة","Use these numbers":"استخدم هذه الأعداد","1. Product":"1. المنتج","2. Design":"2. التصميم","3. Preview":"3. المعاينة","4. Order":"4. الطلب","Design preview, not on the site yet. Sizes are standard samples.":"معاينة للتصميم، غير موجودة على الموقع بعد. المقاسات عينات قياسية.",
"It changes with your answers": "يتغير مع إجاباتك", "Size so far": "المقاس حتى الآن", "Photo coming": "الصورة قادمة", "Adult": "بالغ", "18 and older": "18 سنة فأكثر", "Teenager": "مراهق", "13 to 17 years": "من 13 إلى 17 سنة", "Child": "طفل", "2 to 12 years": "من 2 إلى 12 سنة", "Baby": "رضيع", "0 to 24 months": "من 0 إلى 24 شهرًا", "Who is it for?": "لمن هذه القطعة؟", "Each group has its own sizes, so we ask this first.": "لكل فئة مقاساتها، لذلك نبدأ بهذا السؤال.", "Baby sizes are the same for boys and girls.": "مقاسات الرضّع واحدة للأولاد والبنات.", "Man or woman?": "رجل أم امرأة؟", "Boy or girl?": "ولد أم بنت؟", "Boy": "ولد", "Girl": "بنت", "months": "شهرًا", "adult size": "مقاس بالغين", "How to measure your baby": "كيف تقيس طفلك الرضيع", "How to measure your child": "كيف تقيس طفلك", "Lay the baby on the back on a flat surface, with straight legs. Measure from the top of the head to the heel.": "ضع الرضيع على ظهره فوق سطح مستوٍ وساقاه ممدودتان، ثم قِس من أعلى الرأس إلى الكعب.", "Weigh yourself holding the baby, then alone. The difference is the baby’s weight.": "زِن نفسك وأنت تحمل الرضيع، ثم وحدك. الفرق هو وزن الرضيع.", "The nappy needs room. If you are between two sizes, take the bigger one.": "الحفاض يحتاج إلى مساحة. إذا كنت بين مقاسين فاختر الأكبر.", "Shoes off, back against a wall, looking straight ahead. Mark the top of the head and measure to the floor.": "بدون حذاء، والظهر إلى الحائط، والنظر إلى الأمام. ضع علامة عند أعلى الرأس وقِس حتى الأرض.", "Weigh the child in light clothes. A fuller child may need a bigger size than the height says.": "زِن الطفل بملابس خفيفة. الطفل الأكثر امتلاءً قد يحتاج إلى مقاس أكبر مما يحدده الطول.", "Children can grow a full size in a year. Between two sizes, take the bigger one.": "قد يكبر الطفل مقاسًا كاملًا خلال سنة. بين مقاسين، اختر الأكبر.", "How big is the baby?": "ما طول الرضيع ووزنه؟", "Two babies of the same age can be very different, so length and weight decide the size. Start with the age if you do not know them.": "قد يختلف رضيعان في العمر نفسه كثيرًا، لذلك يحدد الطول والوزن المقاس. ابدأ بالعمر إذا كنت لا تعرفهما.", "Age": "العمر", "{0} months": "{0} شهرًا", "{0} years": "{0} سنوات", "How tall is the child, and what is the weight?": "ما طول الطفل ووزنه؟", "Children of the same age are not the same size. Start with the age if you are not sure, then correct the two numbers.": "الأطفال في العمر نفسه تختلف أحجامهم. ابدأ بالعمر إذا لم تكن متأكدًا، ثم صحّح الرقمين.", "Height and weight": "الطول والوزن", "Taller teenagers move to adult sizes. We do this for you.": "المراهقون الأطول ينتقلون إلى مقاسات البالغين، ونحن نفعل ذلك تلقائيًا.", "The height says {0}, but the weight needs more room, so we suggest {1}. The sleeves may be a little long.": "الطول يشير إلى مقاس {0}، لكن الوزن يحتاج إلى مساحة أكبر، لذلك نقترح {1}. قد تكون الأكمام أطول قليلًا.", "Longer than our baby sizes. Choose Child in the first step.": "الطول أكبر من مقاسات الرضّع. اختر «طفل» في الخطوة الأولى.", "Smaller than our kids sizes. Choose Baby in the first step.": "الطول أصغر من مقاسات الأطفال. اختر «رضيع» في الخطوة الأولى.", "Made for {0} to {1}. The child is light for this height, so it may sit a little loose. Do not go smaller, or it will be too short.": "مناسب لطول من {0} إلى {1}. الوزن خفيف بالنسبة إلى هذا الطول، فقد يكون المقاس واسعًا قليلًا. لا تختر مقاسًا أصغر حتى لا يكون قصيرًا.", "How we chose it": "كيف اخترنا المقاس", "says {0}": "يشير إلى {0}", "Compare another size": "قارن بمقاس آخر", "Size {0} is made for {1} to {2}, up to about {3}.": "مقاس {0} مناسب لطول من {1} إلى {2}، ووزن حتى {3} تقريبًا.", "Children’s sizes follow height, so there is no European or American version to choose.": "مقاسات الأطفال تتبع الطول، فلا حاجة إلى الاختيار بين الأوروبي والأمريكي.", "Weight up to": "الوزن حتى", "Size, months": "المقاس بالأشهر", "European number": "الرقم الأوروبي", "Length up to": "الطول حتى", "Staff or adults": "موظفون أو بالغون", "School, by age": "مدرسة، حسب العمر", "How old are the children?": "كم أعمار الأطفال؟", "From": "من", "To": "إلى", "Leave room to grow": "اترك مساحة للنمو", "We count the same number of children in every age, at the usual height for that age. If you have a class list with heights, use that instead.": "نفترض العدد نفسه من الأطفال في كل عمر، وبالطول المعتاد لهذا العمر. إذا كانت لديك قائمة بأطوال الطلاب فاستخدمها.", "Our suggestion follows how groups usually order. Add the sizes 4XL to 6XL yourself, so every employee is covered. If you have a staff list with sizes, use that instead.": "اقتراحنا مبني على ما تطلبه المجموعات عادةً. أضف مقاسات 4XL إلى 6XL بنفسك حتى يجد كل موظف مقاسه. إذا كانت لديك قائمة بمقاسات الموظفين فاستخدمها.", "Adults": "البالغون", "Children and teens": "الأطفال والمراهقون", "Babies": "الرضّع", "Find another size": "اعرف مقاسًا آخر", "For a baby, a child or a teenager": "لرضيع أو طفل أو مراهق", "For you, your team or your child": "لك أو لفريقك أو لطفلك", "School order": "طلب مدرسة", "Team or school order": "طلب فريق أو مدرسة", "Team or school": "فريق أو مدرسة", "Your choice: {0}": "اختيارك: {0}", "We added one piece.": "أضفنا قطعة واحدة.", "Sizes in months. Length and weight decide, not the age.": "المقاسات بالأشهر، والطول والوزن هما ما يحدد المقاس، لا العمر.", "Sizes in years. Height and weight decide, not the age.": "المقاسات بالسنوات، والطول والوزن هما ما يحدد المقاس، لا العمر.", "Baby to 16 years": "من الرضّع حتى 16 سنة", "Sizes XS to 6XL": "المقاسات من XS إلى 6XL", "Also for children and babies.": "متوفر أيضًا للأطفال والرضّع.", "Your choices change the suggested size.": "اختياراتك تغيّر المقاس المقترح.","Not sure about the size?":"لست متأكدًا من المقاس؟","Enter height and weight, and we suggest the size.":"أدخل الطول والوزن ونقترح عليك المقاس.","Enter height and weight, and we suggest the nearest size. For you, your team or your child.":"أدخل الطول والوزن ونقترح عليك أقرب مقاس. لك أو لفريقك أو لطفلك.",
"Measure around these two lines.":"قِس حول هذين الخطين.",
"Longer than our baby sizes. Look at the kids products.":"أطول من مقاسات الرضّع لدينا. شاهد منتجات الأطفال.",
"Smaller than our kids sizes. Look at the baby products.":"أصغر من مقاسات الأطفال لدينا. شاهد منتجات الرضّع.",
"Bigger than our kids sizes. Look at the adult products.":"أكبر من مقاسات الأطفال لدينا. شاهد منتجات البالغين.",
"{0} is our smallest size and may feel loose.":"{0} هو أصغر مقاس لدينا وقد يكون واسعًا قليلًا.",
"{0} fits your hips. We went up to {1} to leave room for {2}.":"{0} يناسب أردافك. اخترنا {1} لنترك مساحة عند {2}.",
"{0} fits your stomach. We went up to {1} to leave room for {2}.":"{0} يناسب بطنك. اخترنا {1} لنترك مساحة عند {2}.",
"This product is cut to men’s sizes, so the letter can be smaller than your usual size.":"هذا المنتج مفصّل على مقاسات الرجال، لذلك قد يكون الحرف أصغر من مقاسك المعتاد.",
"Garment measurements are standard samples. The factory’s own chart comes with your offer.":"قياسات القطعة نموذجية. تصلك قياسات المصنع الفعلية مع عرض السعر.",
"Unisex pieces follow men’s sizes.":"القطع المناسبة للجنسين تتبع مقاسات الرجال.",
"Sizes":"المقاسات",
"XS to 3XL":"من XS إلى 3XL","XS to 6XL":"من XS إلى 6XL",
"2 to 16 years":"من 2 إلى 16 سنة",
"Not chosen yet":"لم يُحدد بعد",
"If you need more than one length, write it in the notes.":"إذا كنت تحتاج أكثر من طول، فاكتبه في الملاحظات.",
"Close window":"إغلاق",
"Tight":"ضيق",
"Normal":"عادي",
"Loose":"واسع",
"Very tight":"ضيق جدًا",
"Very loose":"واسع جدًا",
"Sits close to the body":"قريب من الجسم",
"A little room. Most people choose this":"فيه مساحة بسيطة، وهو اختيار أغلب الناس",
"Hangs away from the body":"منسدل وبعيد عن الجسم",
"Tight, normal or loose?":"ضيق أم عادي أم واسع؟",
"We change the size to match. Not sure? Choose Normal.":"نغيّر المقاس حسب اختيارك. لست متأكدًا؟ اختر عادي.",
"Same as Normal, because a smaller size would be too tight":"نفس مقاس العادي، لأن المقاس الأصغر سيكون ضيقًا جدًا",
"Same as Normal, because it is the largest size":"نفس مقاس العادي، لأنه أكبر مقاس",
"in Europe {0}":"في أوروبا {0}",
"in America {0}":"في أمريكا {0}",
"in the UK {0}":"في بريطانيا {0}",
"The same body on other labels: {0}.":"الجسم نفسه بمقاسات أخرى: {0}.",
"{0} on you:":"{0} عليك:",
"See the details":"عرض التفاصيل",
"Hide the details":"إخفاء التفاصيل",
"Order for a school":"طلب لمدرسة",
"Order for a team":"طلب لفريق",
"Answer two questions. We suggest how many pieces of each size, and you can change any number.":"أجب عن سؤالين. نقترح لك عدد القطع من كل مقاس، ويمكنك تغيير أي رقم.",
"Adults, a team or staff":"بالغون: فريق أو موظفون",
"Children, a school":"أطفال: مدرسة",
"How many children?":"كم عدد الأطفال؟",
"How many people?":"كم عدد الأشخاص؟",
"What size do most of them wear?":"ما المقاس الذي يلبسه أغلبهم؟",
"Mostly small sizes":"أغلبهم مقاسات صغيرة",
"A normal mix":"مقاسات متنوعة",
"Mostly large sizes":"أغلبهم مقاسات كبيرة",
"Most wear {0} or {1}":"الأغلب {0} أو {1}",
"Not sure? Choose this":"لست متأكدًا؟ اختر هذا",
"Pieces of each size":"عدد القطع من كل مقاس",
"{0} more than the number of people":"أكثر من عدد الأشخاص بـ {0}",
"{0} fewer than the number of people":"أقل من عدد الأشخاص بـ {0}",
"Each photo stands for about {0} pieces":"كل صورة تمثل نحو {0} قطعة",
"{0} of room at the chest":"مساحة {0} عند الصدر",
"{0} too small at the chest":"أصغر بـ {0} عند الصدر",
"{0} of room at the waist":"مساحة {0} عند الخصر",
"{0} too small at the waist":"أصغر بـ {0} عند الخصر",
"{0} of room at the hips":"مساحة {0} عند الأرداف",
"{0} too small at the hips":"أصغر بـ {0} عند الأرداف",
"Ends {0} above the floor":"ينتهي فوق الأرض بـ {0}","{0} longer than the floor":"أطول من الأرض بـ {0}","Ends at the floor":"ينتهي عند الأرض",
"Your chest":"محيط صدرك","T-shirt width":"عرض التيشيرت","T-shirt length":"طول التيشيرت","Shoulder":"الكتف","Sleeve":"الكم",
"The T-shirt is measured flat, after washing. We confirm the numbers on your first sample.":"التيشيرت مقاس وهو مفرود بعد الغسيل. نؤكد الأرقام على أول عينة لك."};

/* ---------- what the advisor needs to know about a product ----------
   grp: who can wear it. sex: fixed by the product, or null = we ask. cut: whose size table it follows.
   gar: how it is cut (logic.js, G). top: index of the last size, 6 = 3XL, 9 = 6XL. */
const MAIN=/^(T-shirts & polos|Shirts & blouses|Sweatshirts & hoodies|Abayas)$/;
const TEENS=/^(T-shirts & polos|Shirts & blouses|Sweatshirts & hoodies|Jackets & coats|Jeans & denim|Sportswear)$/;
const STRETCH=/^(Sportswear|Yoga, gym & fitness|Swimwear & burkinis)$/; /* stretchy, so a tight size is fine */
const FAMILY=["tee-m1","tee-m8","apparel-photogr-m1","apparel-photogr-m4"],WITHBABY=["tee-m1","tee-u1","tee-k1"];
const isKids=(n,g)=>g==="Kids"||/\b(kids?|girls?|boys?|school)\b/.test(n),isBaby=n=>/\b(baby|toddler|sleepsuit|bodysuit|romper)\b/.test(n);
/* x = {id, n, g, t, cat, sub}. Null for pieces that are not worn as a garment. */
function profile(x){const n=x.n.toLowerCase(),wear=x.sub==="Kids & baby wear";
 if(/^swim (hijab|turban)|headband|^sheer shayla$/.test(n))return null;
 const baby=isBaby(n),kids=!baby&&(wear||isKids(n,x.g));
 const uni=x.g==="Unisex",girl=/\bgirls?\b/.test(n),boy=/\bboys?\b/.test(n);
 if(baby)return {id:x.id,grp:["baby"],sex:null,cut:"m",gar:"tee_m",top:6,baby:true,tops:false};
 if(kids)return {id:x.id,grp:["teen","child"].concat(WITHBABY.includes(x.id)?["baby"]:[]),sex:girl?"w":boy?"m":null,cut:"m",gar:"tee_m",top:6,kid:true,baby:WITHBABY.includes(x.id),team:true};
 const men=x.g==="Men"||/\b(men's|men|thobe|kandura|dishdasha|galabeya|jabador|burnous|swim trunks)\b|egyptian jalabiya|moroccan djellaba|kurta/.test(n)&&!/women/.test(n)&&x.g!=="Women";
 const women=!men&&(x.g==="Women"||/women|dress|abaya|kaftan|caftan|takchita|burkini|bikini|tankini|skirt|swimsuit|swim skirt|halter|jalabiya|djellaba|gandoura|daraa|modest|maternity|tunic|moroccan lounge|maxi|midi|\bmini\b|gown|bra\b/.test(n)&&!/patient gown|tunic unisex/.test(n)||x.sub==="Dresses");
 const base=x.sub==="T-shirts & polos"||x.sub==="Sweatshirts & hoodies",ab=x.sub==="Abayas"&&!/inner dress/.test(n)||/^gulf abaya/.test(n);
 const modest=x.cat==="Modest & Gulf wear"||/burkini/.test(n);
 const cut=women?"w":"m",bot=x.t==="bottom"||/^(men's swim|.*skirt$)/.test(n)&&!/set|suit|with/.test(n);
 const main=MAIN.test(x.sub)&&!/inner dress/.test(n)||x.cat==="Uniforms & workwear"||ab||/(t-shirt|polo|hoodie)(?! dress| blanket)/.test(n)&&x.sub!=="Dresses"&&!/set\b/.test(n);
 const fam=base&&(uni||FAMILY.includes(x.id));
 /* men's and unisex T-shirts, polos and hoodies are worn by everybody, so we ask who it is for */
 const sex=women?"w":uni||base||!men?null:"m";
 return {id:x.id,grp:["adult"].concat(TEENS.test(x.sub)&&!/bra\b/.test(n)?["teen"]:[],fam?["child"]:[],WITHBABY.includes(x.id)?["baby"]:[]),sex,cut,uni:!women&&!men,
  gar:ab?"abaya":bot?"bot_"+cut:modest&&!/burkini|swim/.test(n)?(cut==="w"?"abaya":"loose_m"):x.id==="tee-m1"?"tee_reg":"tee_"+cut,tee:x.sub==="T-shirts & polos",stiff:!base&&!modest&&!STRETCH.test(x.sub),
  top:main?9:6,adult:true,kid:fam,baby:WITHBABY.includes(x.id),ab,ph:modest&&cut==="w"?"a":"",tops:!modest&&!bot&&x.t==="top",team:!ab}}
/* the number printed next to the letter. Men's trousers in America and the UK carry the waist in inches. */
const numOf=(p,reg,i)=>G[p.gar].own?G[p.gar].own.body_chest[i].map(c=>Math.round(reg==="eu"?c/2:c/2.54)).join("–"):p.gar==="bot_m"&&reg!=="eu"?TABLE[reg].m.waist[i].map(c=>Math.round(c/2.54)).join("–"):NUM[reg][p.cut][i];
/* the sizes a client can order, by group */
function lists(p){return [p.adult&&["adult",SIZES.slice(0,p.top+1)],p.kid&&["kid",KIDS.map(k=>kidKey(k[0]))],p.baby&&["baby",BABY.map(k=>babyKey(k[0]))]].filter(Boolean)}

const CSS_TEXT=":host{color-scheme:light;--ink:#1C1B1A;--mut:#56616A;--line:#D7DBDE;--s2:#EDF1F3;--pri:#C92A0F;--pric:#FDEBE7}\n*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}\n.sa{margin:0;background:#fff;color:var(--ink);font:16px/1.5 \"Instrument Sans\",system-ui,sans-serif;min-height:100%}\n.sa[dir=rtl],[dir=rtl] button,[dir=rtl] input,[dir=rtl] svg text{font-family:Cairo,\"Instrument Sans\",system-ui,sans-serif}\nbutton,input{font:inherit;color:inherit}button{cursor:pointer}:focus-visible{outline:3px solid var(--pri);outline-offset:2px;border-radius:6px}h1:focus{outline:0}\nheader{display:flex;align-items:center;height:64px;padding:0 24px;border-bottom:1px solid #E4E6E8;gap:16px}.logo{font-size:19px;letter-spacing:-.01em;min-width:110px}\nh1{font-size:34px;line-height:1.15;letter-spacing:-.02em;margin:0 0 8px;text-wrap:balance}h2{font-size:17px;margin:18px 0 8px}[dir=rtl] h1{line-height:1.35;letter-spacing:0}\n.lead{color:var(--mut);margin:0 0 20px;max-width:56ch}.note{color:var(--mut);font-size:14px;margin:14px 0 0}.note.l{margin:0 0 12px}\n#sheet{display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);grid-template-rows:minmax(0,1fr);height:calc(100dvh - 64px);min-height:640px}\n#stage{background:var(--s2);overflow:hidden;position:relative;background:#B4BFC7}.fr,#fig,#lines{position:absolute;inset:0}#fig>img,#fig>.miss{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#fig .in{animation:fi .24s ease-out}@keyframes fi{from{opacity:0}}#chip{position:absolute;top:20px;inset-inline-start:20px;margin:0;display:flex;flex-direction:column;gap:8px;align-items:flex-start}#chip b{background:#fff;border-radius:9px;padding:7px 14px;font-size:17px;line-height:1.4;font-variant-numeric:tabular-nums}#chip .r{background:var(--ink);color:#fff}#cap{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);margin:0;background:#fff;border-radius:9px;padding:7px 14px;font-size:15px;font-weight:600;white-space:nowrap}#cap:empty{display:none}\n.miss{display:grid;place-items:center;background:#B4BFC7;color:#2c363c;font-size:14px;font-weight:600;text-align:center}.row{position:absolute;inset:0;display:grid;grid-auto-flow:column;grid-auto-columns:1fr}.row.n4{grid-template:1fr 1fr/1fr 1fr;grid-auto-flow:row}.row.n2 img{transform:scale(1.08);transform-origin:50% 0}.row{overflow:hidden}.row img{width:100%;height:100%;object-fit:cover;object-position:50% 0}\n#lines i{position:absolute;inset-inline:22%;height:2px;background:var(--pri)}#lines .n{inset-inline:36%}#lines span{position:absolute;bottom:4px;inset-inline-start:0;font-style:normal;background:#fff;border-radius:7px;padding:3px 10px;font-size:14px;font-weight:600;white-space:nowrap}#lines .n span,#lines i span{transform:translateX(-50%)}[dir=rtl] #lines i span{transform:translateX(50%)}\n#right{display:flex;flex-direction:column;padding:0 48px;min-height:0}#right>*{flex:none}\n#tabs{display:flex;gap:24px;border-bottom:1px solid #E4E6E8;padding-top:8px}#tabs button{border:0;background:none;padding:12px 0;min-height:48px;font-weight:600;color:var(--mut)}#tabs [aria-current]{color:var(--ink);box-shadow:inset 0 -3px var(--pri)}\n#prog{display:flex;gap:6px;margin-top:18px}#prog i{height:4px;flex:1;border-radius:2px;background:var(--line);transition:background .2s}#prog .on{background:var(--ink)}\n#right>#pan{flex:1 1 0}#pan{overflow:auto;padding:22px 4px 20px;margin:0 -4px;scrollbar-width:thin}#nav{display:flex;justify-content:space-between;gap:12px;padding:14px 0;border-top:1px solid #E4E6E8}\n.btn{border:1px solid var(--pri);background:var(--pri);color:#fff;font-weight:600;border-radius:9px;min-height:48px;padding:10px 26px}.btn:hover{background:#A92209}.btn.gh{background:#fff;color:var(--ink);border-color:#C9CED2}.btn.gh:hover{border-color:var(--ink)}\n.link{border:0;background:none;color:var(--pri);font-weight:600;text-decoration:underline;padding:10px 0;min-height:44px;font-size:15px;text-align:start}\n.fld{margin-bottom:16px}.fh{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:4px;min-height:44px}.fh label{font-weight:600}.fh .seg{width:170px}\n.seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;border:1px solid #C9CED2;border-radius:9px;overflow:hidden}.seg button{border:0;background:#fff;padding:8px 6px;min-height:44px;font-weight:600;font-size:15px}.seg [aria-pressed=true]{background:var(--ink);color:#fff}\noutput{display:block;font-size:44px;font-weight:700;letter-spacing:-.03em;line-height:1.15;font-variant-numeric:tabular-nums}\ninput[type=range]{appearance:none;-webkit-appearance:none;width:100%;height:44px;background:none;margin:0;cursor:pointer}input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:var(--line)}input[type=range]::-moz-range-track{height:6px;border-radius:3px;background:var(--line)}input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;border-radius:50%;background:var(--pri);margin-top:-11px;border:3px solid #fff;box-shadow:0 1px 5px rgba(28,27,26,.35)}input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:var(--pri);border:3px solid #fff}\n.res{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}.lab p{margin:0 0 6px;font-size:14px;color:var(--mut);font-weight:600}.lab>div,.lab{min-width:270px}.lab>div{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.lab button{border:1px solid var(--line);background:#fff;border-radius:10px;padding:6px 4px;display:grid;justify-items:center;line-height:1.25}.lab button:hover{border-color:var(--ink)}.lab [aria-pressed=true]{border-color:var(--pri);box-shadow:inset 0 0 0 1px var(--pri);background:#FFF7F5}.lab small,.lab span{font-size:13px;color:var(--mut)}.lab b{font-size:20px}.rng{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;gap:14px;align-items:center}.rng button{border:1px solid #C9CED2;background:#fff;border-radius:9px;height:44px;font-size:20px;line-height:1}.rng button:hover{border-color:var(--ink)}.est{display:flex;justify-content:space-between;align-items:center;gap:16px;background:var(--s2);border-radius:12px;padding:10px 18px;margin-top:12px}.est b,.est small{display:block}.est small{color:var(--mut);font-size:14px}.est strong{font-size:32px;letter-spacing:-.03em;line-height:1.2}.you{position:relative;height:32px;border-bottom:2px solid var(--line);margin-bottom:10px}.you i{position:absolute;bottom:-7px;transform:translateX(-50%);font-style:normal;font-size:13px;font-weight:700;color:var(--pri);padding-bottom:14px;line-height:1.2;transition:inset-inline-start .25s}[dir=rtl] .you i{transform:translateX(50%)}.you i::after{content:\"\";position:absolute;bottom:0;left:calc(50% - 6px);width:12px;height:12px;border-radius:50%;background:var(--pri)}.opts{display:grid;gap:10px}.three{grid-template-columns:repeat(3,minmax(0,1fr))}.two{grid-template-columns:1fr 1fr}.opts button{border:1px solid var(--line);background:#fff;border-radius:12px;padding:10px;display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center;transition:border-color .15s}.opts button:hover{border-color:var(--ink)}.opts [aria-pressed=true]{border-color:var(--pri);box-shadow:inset 0 0 0 1px var(--pri);background:#FFF7F5}.opts small{color:var(--mut);font-size:14px;line-height:1.35}.opts b{font-size:15px}\n.shp{display:grid;grid-template-columns:84px minmax(0,1fr);align-items:center;gap:12px;margin-bottom:12px}.shp h2{margin:0}.shp button{padding:6px 6px 8px}.opts img,.opts .miss{width:100%;border-radius:8px;object-fit:cover;object-position:50% 12%;margin-bottom:4px}.shp img,.shp .miss{height:94px;object-position:50% 50%}.who img,.who .miss{height:138px}.sexs{max-width:420px}.sexs img,.sexs .miss{height:150px}.wear img,.wear .miss{height:250px;object-position:50% 0}.txt button{padding:14px 10px}.who.n4{grid-template-columns:repeat(4,minmax(0,1fr))}.who.n3{grid-template-columns:repeat(3,minmax(0,1fr))}.guide{margin:0;padding:14px 18px 14px 38px;background:var(--s2);border-radius:12px;display:grid;gap:8px;max-width:64ch}[dir=rtl] .guide{padding:14px 38px 14px 18px}.how{display:grid;grid-template-columns:1fr 1fr;gap:10px}.how>div{border:1px solid var(--line);border-radius:12px;padding:10px 16px;display:grid;grid-template-columns:1fr auto;align-items:baseline}.how .on{border-color:var(--pri);background:#FFF7F5}.how span{color:var(--mut)}.how b{font-size:20px}.how i{font-style:normal;grid-column:1/-1;font-weight:600}.big-n{font-size:16px}.est strong small{display:inline;font-size:16px;letter-spacing:0;font-weight:500}.tk{max-width:380px;margin-bottom:14px}.ages{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ages label{display:flex;align-items:center;gap:10px;font-weight:600}select{font:inherit;color:inherit;flex:1;min-height:52px;border:1px solid #C9CED2;border-radius:9px;background:#fff;padding:0 12px}.ls{margin-bottom:14px}.ls small{font-size:13px;opacity:.8}\n.chk{display:flex;gap:10px;align-items:center;min-height:44px;margin-top:8px}.chk input{width:20px;height:20px;accent-color:var(--pri)}\n.over{margin:0;color:var(--mut);font-weight:600}.big{font-size:84px;font-weight:700;letter-spacing:-.04em;line-height:1;margin:4px 0 10px}.big span{font-size:20px;letter-spacing:0;font-weight:500;color:var(--mut)}.why{font-size:18px;margin:0;max-width:48ch;text-wrap:pretty}\n.sl{margin:10px 0 6px;font-size:14px;font-weight:600;color:var(--mut)}.pills{display:flex;gap:6px}.pills button{flex:1;border:1px solid var(--line);background:#fff;border-radius:10px;min-height:54px;padding:4px 2px;font-weight:600;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.2}.pills button:hover{border-color:var(--ink)}.pills small{font-size:13px;font-weight:600;color:var(--pri)}.pills [aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}.pills [aria-pressed=true] small{color:#fff}\n.sits{display:grid;gap:4px}.ax,.sr{display:grid;grid-template-columns:84px minmax(0,1fr) 104px;gap:12px;align-items:center}.ax{display:flex;justify-content:space-between;padding-inline:96px 116px;font-size:13px;color:var(--mut)}.sr i{height:8px;border-radius:4px;background:linear-gradient(90deg,var(--line) 0 40%,#9FB0BA 40% 60%,var(--line) 60%);position:relative;margin:12px 0}.sr u{position:absolute;top:-6px;width:20px;height:20px;margin-inline-start:-10px;border-radius:50%;background:var(--pri);border:3px solid #fff;box-shadow:0 1px 4px rgba(28,27,26,.35);transition:inset-inline-start .25s}.sr b{font-size:15px}\n.tape{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.tape label{font-size:14px;font-weight:600}.tape input,.tq input{width:100%;border:1px solid #C9CED2;border-radius:9px;min-height:46px;padding:0 12px;font-size:16px;margin-top:4px}\n.crow{display:flex;flex-wrap:wrap;gap:12px;margin:14px 0}.crow .seg{width:170px}.crow .rs .seg{width:250px}.crow .gs .seg{width:360px}table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}th,td{text-align:start;padding:9px 8px;border-bottom:1px solid var(--line)}thead th{font-size:14px;color:var(--mut);font-weight:600;vertical-align:bottom;line-height:1.25}tr.on>*{background:var(--pric);font-weight:700}.dot{display:inline-block;width:14px;height:14px;border-radius:4px;background:var(--pric);border:1px solid #e9b3a8;vertical-align:-2px;margin-inline-end:8px}\ndl{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:0}dt{font-weight:600}dd{margin:0;color:var(--mut);font-size:14px}.lens{display:flex;gap:6px}.lens span{flex:1;text-align:center;font-size:13px;color:var(--mut);padding:8px 2px;border-radius:9px;background:var(--s2)}.lens b{display:block;font-size:17px;color:var(--ink)}.lens .on{background:var(--pric)}\n.tq{display:grid;grid-template-columns:140px 1fr;gap:12px;align-items:center}.tq input{font-size:24px;font-weight:700;min-height:52px;margin:0}.quick{display:flex;gap:6px}.quick button{border:1px solid var(--line);background:#fff;border-radius:9px;min-height:44px;padding:0 14px;font-weight:600}.quick [aria-pressed=true]{background:var(--ink);color:#fff}\n.duo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 24px}.quick button{flex:1}.duo .tq{grid-template-columns:96px 1fr;gap:8px}.duo .quick button{padding:0}.br{display:grid;grid-template-columns:52px minmax(0,1fr) 44px 72px 44px;gap:8px;align-items:center;padding:1px 0}.br i{height:22px;border-radius:5px;background:var(--s2);overflow:hidden}.br u{display:block;height:100%;background:#8FA0AA;border-radius:5px;transition:width .25s}.br button{border:1px solid var(--line);background:#fff;border-radius:9px;min-height:44px;font-size:20px;line-height:1}.br button:hover{border-color:var(--ink)}.br input{width:100%;border:1px solid var(--line);border-radius:9px;min-height:44px;text-align:center;font-size:16px;-moz-appearance:textfield}input::-webkit-inner-spin-button{-webkit-appearance:none}\n.cmp{display:grid;grid-template-columns:1fr auto;margin-bottom:6px;align-items:center}.cmp .fh{margin:0;grid-row:1;justify-content:flex-start}.cmp .fh .seg{width:130px}.cmp output{grid-row:1;grid-column:2;font-size:28px}.cmp .rng{grid-column:1/-1}#chip .so{display:none}.sa[data-v=shape] #chip .so{display:block}.br b,.pills bdi{white-space:nowrap}.est{position:sticky;bottom:-20px;z-index:2}\n.tw{overflow-x:auto}\n.sum{margin:12px 0 0;display:flex;gap:8px;align-items:center;flex-wrap:wrap;min-height:44px}.sum .link{margin-inline-start:12px}\n@media(max-width:979px){\n header{height:56px;padding:0 14px}\n #sheet{display:block;height:auto;min-height:0;padding-bottom:78px}#stage{position:sticky;top:0;z-index:5;height:38vh;min-height:250px;padding:0}#cap{font-size:14px}.est{position:static}#chip .so{display:block!important}.sa:not([data-v=find]):not([data-v=shape]):not([data-v=wear]) #stage{position:relative}.pills:not(.w10) button{font-size:14px}.cmp output{font-size:24px!important}#right{display:block;padding:0 16px}#pan{overflow:visible;padding-top:16px}\n #nav{position:fixed;inset-inline:0;bottom:0;background:#fff;padding:12px 16px;z-index:6}.btn{padding:10px 18px}#tabs{gap:18px;overflow-x:auto}#tabs button{white-space:nowrap}\n h1{font-size:26px}output{font-size:36px}.shp{grid-template-columns:1fr;gap:6px}.shp img,.shp .miss{height:118px}.wear img,.wear .miss{height:150px}.who img,.who .miss{height:92px}.sexs img,.sexs .miss{height:150px}.who.n4{gap:6px}.who.n4 button{padding:5px 4px 8px}.who small{font-size:12px!important}.pills{flex-wrap:wrap}.w10 button{flex:1 0 17%}.you{display:none}#chip{top:12px;inset-inline-start:12px;gap:6px}#chip b{font-size:15px;padding:4px 10px}#cap{bottom:12px;padding:4px 10px}.how{gap:8px}.how>div{padding:10px 12px}.how b{font-size:17px}.crow .gs{flex:1 0 100%}.crow .gs .seg{width:100%}.opts small{font-size:13px}.big{font-size:64px}\n .ax{padding-inline:70px 96px}.sr{grid-template-columns:60px minmax(0,1fr) 88px;gap:10px}.ax{grid-template-columns:none}.pills{gap:4px}.pills button{font-size:15px}.pills small{font-size:12px}dl{grid-template-columns:1fr;gap:8px}th,td{padding:9px 3px;font-size:13px;white-space:nowrap}thead th{white-space:normal}thead th{font-size:13px}\n .duo{grid-template-columns:minmax(0,1fr)}.crow{flex-wrap:wrap}.crow .seg{flex:1 1 40%}.crow .rs{flex:1 0 100%}.crow .rs .seg{width:100%}.res{display:block}.lab{margin-bottom:12px}.tq{grid-template-columns:110px 1fr}.quick button{padding:0;flex:1}.br{grid-template-columns:48px minmax(0,1fr) 44px 60px 44px;gap:6px}.lens{flex-wrap:wrap}.lens span{flex:1 0 22%}\n .sa[data-v=team] #stage{height:30vh;min-height:200px}\n}\n@media(max-width:979px){.shp img{height:84px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n@media(min-width:980px) and (max-width:1240px){.duo{grid-template-columns:minmax(0,1fr)}#right{padding:0 24px}}\n@media(max-width:400px){th,td{padding:9px 2px;font-size:12px}}\n\n/* the page sits in a dialog over the Studio */\nheader{position:relative}#ttl{color:var(--mut);font-weight:600;margin-inline-start:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#x{margin-inline-start:auto;width:48px;height:48px;flex:none;border:1px solid #C9CED2;background:#fff;border-radius:9px;font-size:26px;line-height:1}#x:hover{border-color:var(--ink)}.logo{min-width:0}\n@media(max-width:979px){header{position:sticky;top:0;z-index:8;background:#fff}.sa:is([data-v=find],[data-v=shape],[data-v=wear]) #stage{top:56px}.sa:not([data-v=find]):not([data-v=shape]):not([data-v=wear]) #stage{top:0}}\n/* smaller window and smaller type (Mohamed's review) */\n.sa{font-size:15px}h1{font-size:22px;margin-bottom:4px}h2{font-size:15px;margin:14px 0 6px}.lead{font-size:14px;margin-bottom:14px}.note{font-size:13px;margin-top:10px}.cmp output{font-size:22px}.opts small{font-size:13px}.opts b{font-size:14px}.est{padding:8px 14px}.est strong{font-size:22px}.big{font-size:52px;margin:0 0 6px}.big span{font-size:16px}.why{font-size:15px}.btn{min-height:44px;padding:8px 22px}.how b{font-size:16px}.pills button{min-height:46px;font-size:14px}.pills small{font-size:12px}.fitw{margin:12px 0 0;font-size:16px}.fit strong{margin-top:6px;font-size:16px}#chip b{font-size:14px;padding:5px 12px}#cap{font-size:13px}.logo{font-size:16px}.tq input{font-size:18px;min-height:44px}th,td{padding:7px 6px;font-size:14px}thead th{font-size:13px}\n@media(min-width:980px){.sa{height:100%;display:flex;flex-direction:column}header{height:52px;padding:0 20px;flex:none}#x{width:44px;height:44px;border:0}#sheet{flex:1;height:auto;min-height:0;grid-template-columns:minmax(0,38fr) minmax(0,62fr)}#right{padding:0 28px}#tabs{padding-top:0}#tabs button{font-size:14px;min-height:44px;padding:10px 0}#prog{margin-top:12px}#pan{padding-top:16px}#nav{padding:10px 0}.who img,.who .miss{height:104px}.sexs{max-width:300px}.sexs img,.sexs .miss{height:104px}.shp{margin-bottom:8px}.shp img,.shp .miss{height:74px}.wear img,.wear .miss{height:210px}.duo{grid-template-columns:minmax(0,1fr)}.br button,.br input{min-height:38px}}\n@media(max-width:979px){h1{font-size:20px}.cmp output{font-size:20px!important}.big{font-size:46px}#stage,.sa[data-v=team] #stage{height:26vh;min-height:190px}.pills button{font-size:14px}}\n/* the whole head stays in the picture; the shape step fits without scrolling */\n@media(min-width:980px){.shp{margin-bottom:6px}.shp img,.shp .miss{height:62px}}\n#pan>.link{display:block}#pan>.link+.link{margin-top:0}\n/* fit photos: head and hem always in the picture */\n.sa .wear img,.sa .wear .miss{height:auto;aspect-ratio:.74;object-fit:cover;object-position:50% 0}.fit.wear strong{margin-top:4px}@media(max-width:979px){.sa .fit.wear{gap:8px}.sa .fit.wear button{padding:6px 6px 10px}}\n/* the live picture: ruler, measuring lines, team photos */\n#cv{position:absolute;inset:0;width:100%;height:100%;display:block}#nop{position:absolute;inset:0}#rul{position:absolute;inset-block:0;inset-inline-end:0;width:64px}#tk i{position:absolute;inset-inline-end:0;height:2px;margin-top:-1px;width:22px;background:#4B5A64;font:600 12px/1 \"Instrument Sans\",system-ui,sans-serif;color:#2C363C}#tk .m{width:15px;opacity:.75}#tk .s{width:9px;opacity:.5}#tk i bdi{position:absolute;right:28px;top:-5px}#mk{position:absolute;inset-inline-end:0;width:calc(50cqw - 6px);height:2px;margin-top:-1px;background:var(--pri)}#mk b{position:absolute;inset-inline-end:30px;bottom:6px;background:var(--pri);color:#fff;border-radius:8px;padding:3px 10px;font-size:15px;white-space:nowrap;font-variant-numeric:tabular-nums}.fr{container-type:size}#bd{position:absolute;inset-inline-end:0;width:22px;background:rgba(201,42,15,.28);border-block:2px solid var(--pri)}\n#lines i,#lines .n{inset-inline:auto;position:absolute;margin-top:-1px}#lines i::before,#lines i::after{content:\"\";position:absolute;top:-5px;height:12px;width:2px;background:inherit}#lines i::before{left:0}#lines i::after{right:0}#lines i span,[dir=rtl] #lines i span{inset-inline-start:auto;left:50%;right:auto;transform:translateX(-50%);bottom:7px;font-size:13px;line-height:1.35;padding:2px 9px;box-shadow:0 1px 4px rgba(28,27,26,.22)}#lines .q{background:#8A979F}#lines .q span{color:var(--mut)}#tk .nr bdi{display:none}[dir=rtl] #tk i bdi{right:auto;left:28px}[dir=rtl] #mk b bdi{unicode-bidi:isolate}\n#cap b{font-weight:700}#chip .so{display:block}\n#tiles{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:2px}#tiles span{position:relative;overflow:hidden;background:#B4BFC7}#tiles img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 0}#tiles b{position:absolute;bottom:8px;inset-inline-start:8px;background:var(--ink);color:#fff;border-radius:8px;padding:2px 10px;font-size:14px}\n.no{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--ink);color:#fff;font:700 13px/1 \"Instrument Sans\",system-ui,sans-serif;margin-inline-end:8px}.mixs button{padding:10px 8px}.df{color:var(--pri);font-weight:600;font-size:14px}.sa .tk{max-width:440px}\n@media(max-width:979px){.sa #stage,.sa[data-v=team] #stage{height:36vh;min-height:250px}#tiles{grid-template-columns:repeat(5,1fr)}#tiles b{font-size:12px;padding:1px 7px;bottom:6px;inset-inline-start:6px}#mk b{font-size:14px}#cap{font-size:13px}}\n.sa[data-v=team] #tiles{bottom:34px}.sa[data-v=team] #cap{inset:auto 0 0;transform:none;border-radius:0;text-align:center;height:34px;line-height:20px}\n.sa[data-v=find] #cap{left:auto;inset-inline-start:20px;transform:none;font-size:15px;font-weight:700}@media(max-width:979px){.sa[data-v=find] #cap{inset-inline-start:12px}.who.n2{grid-template-columns:1fr 1fr}}\n@media(min-width:980px) and (min-height:840px){.shp img,.shp .miss{height:88px}}\n@media(max-width:979px){.sa[data-v=result] #stage{position:sticky!important;top:56px!important}.sa[data-v=result][data-ab] #cap{display:none}}\n.sa[data-v=result][data-ab] #cap{display:none}\n";
/* Size advisor for the Studio: "Find my size", team and school orders, size chart. Opens over the Studio in its own
   shadow page, so neither side can change the look of the other. Sizes come from logic.js, words from ar.js.
   open(profile, options) is the only way in; the Studio gets the chosen sizes back in options.use(). */
let R=null,D=null,P=null,O={};
const $=(s,r=R)=>r.querySelector(s),$$=(s,r=R)=>[...r.querySelectorAll(s)];
let S={reg:"eu",view:"find",grp:"adult",sex:"m",h:180,w:84,th:168,tw:57,age:8,kh:129,kw:27,bm:6,bl:67,bw:7.6,hu:"cm",wu:"kg",shape:{chest:0,waist:0,hip:0},wear:0,grow:false,tape:{},tapeOpen:false,guide:false,pick:null,len:null,cu:"cm",
 part:"",hem:1,heel:false,team:100,build:0,teamQ:null,tk:"staff",from:6,to:11};
const RG=[["eu","Europe"],["us","America"],["uk","UK"]];
const isAr=()=>!!(window.PT_lang&&PT_lang()==="ar");
const T=s=>isAr()?(AR[s]||(window.SVF_MISS=window.SVF_MISS||new Set()).add(s)&&s):s;
const F=(s,...a)=>a.reduce((t,v,i)=>t.split("{"+i+"}").join(v),T(s));
const nb=v=>`<bdi dir="${/[\u0600-\u06ff]/.test(v)?"rtl":"ltr"}">${v}</bdi>`;
const GRP={adult:["Adult","18 and older"],teen:["Teenager","13 to 17 years"],child:["Child","2 to 12 years"],baby:["Baby","0 to 24 months"]};
/* the product decides the cut: men's and unisex pieces use men's sizes for everybody, women's pieces use women's sizes */
const kidLike=()=>S.grp==="child"||S.grp==="teen"&&P.kid&&(!P.adult||!teenAdult(S.th,S.tw));
const mode=()=>S.grp==="baby"?"baby":kidLike()?"kid":"adult";
const g=()=>Object.assign({},G[P.gar],{top:P.top,stiff:P.stiff});
const who=()=>P.sex||S.sex,cut=()=>P.cut,asks=()=>!P.sex&&S.grp!=="baby";
const bot=()=>!!G[P.gar].key,tee=()=>/^tee_/.test(P.gar)&&P.tee;
const HW=()=>S.grp==="teen"?[S.th,S.tw]:S.grp==="child"?[S.kh,S.kw]:S.grp==="baby"?[S.bl,S.bw]:[S.h,S.w];
const body=()=>{const [h,w]=HW(),ad=S.grp==="adult";return estimate({sex:who(),h,w,shape:ad?S.shape:{},tape:ad?S.tape:{}})};
const adv=()=>advise(g(),body(),bot()?0:S.wear);
const kid=()=>S.grp==="teen"?kidSize(S.th,S.tw,S.wear===1):kidSize(S.kh,S.kw,S.grow);
const baby=()=>babySize(S.bl,S.bw,S.grow);
const sizes=()=>SIZES.slice(0,g().top+1);
const ft=c=>{const i=Math.round(c/2.54);return Math.floor(i/12)+"′ "+i%12+"″"},lb=k=>Math.round(k*2.2046);
const hTxt=c=>S.hu==="cm"?Math.round(c)+" cm":S.grp==="baby"?(Math.round(c/2.54*2)/2)+" in":ft(c),wTxt=k=>S.wu==="kg"?(S.grp==="baby"?(+k).toFixed(1):Math.round(k))+" kg":S.grp==="baby"?(k*2.2046).toFixed(1)+" lb":lb(k)+" lb";
const WEAR=[["Tight","Sits close to the body"],["Normal","A little room. Most people choose this"],["Loose","Hangs away from the body"]];
/* the size each fit gives, shown on its card */
const wearSize=v=>{const o=S.wear;S.wear=v;try{return best()}finally{S.wear=o}};
const SH={chest:["Chest",["Slimmer","Average","Broader"]],waist:["Stomach",["Flatter","Average","Rounder"]],hip:["Hips",["Narrower","Average","Fuller"]]};
const KEY=()=>(P.grp.length>1||asks()?["who"]:[]).concat(S.grp==="adult"?["find","shape"]:["find"],(S.grp==="adult"||S.grp==="teen")&&!bot()?["wear"]:[],["result"]);
const BP=()=>bot()?["waist","hip"]:["chest","waist","hip"];
const isFlow=()=>KEY().includes(S.view);
const go=v=>{S.view=v;draw();D.scrollTop=0;const p=$("#pan");if(p)p.scrollTop=0};
const seg=(name,opts,val)=>`<div class="seg" role="group">${opts.map(([k,l])=>`<button type="button" data-set="${name}" data-v="${k}" aria-pressed="${String(val)===String(k)}">${l}</button>`).join("")}</div>`;

/* ---------- photos of people. The first photo that exists is used. ---------- */
const first=(...k)=>k.find(x=>x&&HAVE.has(x))||null;
/* all photos are lines of one file; each one shows as soon as its line arrives */
const BLANK="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",got={},asked={};
const src=k=>got[k]||BLANK;
const photo=k=>asked[k]=asked[k]||window.SV_PACK.get("photos/fit.txt",k).then(u=>{got[k]=u}).catch(e=>{delete asked[k];throw e});
function fill(root){$$("img[data-fk]",root).forEach(im=>{const k=im.dataset.fk,set=()=>{if(im.dataset.fk===k){im.src=got[k];im.removeAttribute("data-fk")}};if(got[k])set();else photo(k).then(set).catch(()=>{})})}
const nearest=(list,x)=>list.reduce((b,v)=>Math.abs(v-x)<Math.abs(b-x)?v:b);
const stand=(grp,sex=who())=>grp==="baby"?first("baby"):grp==="teen"?first((sex==="w"?"tg":"tb")+"_age_14"):grp==="child"?first((sex==="w"?"g":"b")+"_age_09",sex==="w"?"g":"b"):P.ph==="a"?first("a_build_2","a"):first((sex==="w"?"w":"m")+"_build_3",sex==="w"?"w":"m");
function personPhoto(){
 if(S.grp==="baby")return stand("baby");
 if(S.grp==="teen"){const p=who()==="w"?"tg":"tb";return first(p+"_age_"+(S.th<(who()==="w"?162.5:170)?14:17),p+"_age_14")}
 if(S.grp==="child"){const p=who()==="w"?"g":"b";return first(p+"_age_"+String(nearest([3,6,9,12],(S.kh-80)/6)).padStart(2,"0"),p)}
 /* one normal model for every height and weight: the picture never judges the client's body */
 return stand(S.grp)}
const pic=(k,alt,cls="")=>k?`<img class="${cls}" src="${src(k+"_c")}" data-fk="${k}_c" alt="${alt||""}">`:`<span class="miss ${cls}">${T("Photo coming")}</span>`;

/* ---------- the stage: a live picture. One photo is drawn row by row, so the person can stand taller or shorter against
   the ruler, the camera can move closer, and the T-shirt can get wider and longer with the size. The person's own body
   never changes with the weight: the picture must not judge anybody. Heads are always inside the picture. ---------- */
const CMAX=()=>S.grp==="child"?172:212,ROOF=.05;
const now={},goal={};let kNow=null,kOld=null,mixK=1,raf=0,cvx=null,wide=0,high=0,dpr=1;
const imgs={};const pict=k=>imgs[k]||(imgs[k]=new Promise((ok,no)=>photo(k).then(()=>{const i=new Image();i.onload=()=>{imgs[k].i=calmWall(i,k);ok(i)};i.onerror=no;i.src=got[k]}).catch(e=>{delete imgs[k];no(e)})));
/* the plain wall above the head is made smooth, so it can stretch without lines */
function calmWall(i,k){const c=document.createElement("canvas"),t=document.createElement("canvas"),y=Math.floor((GEO[k]||[0])[0]*i.height)-4;c.width=i.width;c.height=i.height;const x=c.getContext("2d");x.drawImage(i,0,0);
 if(y>12){t.width=10;t.height=3;const z=t.getContext("2d");z.imageSmoothingQuality="high";z.drawImage(i,0,0,i.width,y,0,0,10,3);x.imageSmoothingQuality="high";x.drawImage(t,.5,.5,9,2,0,0,i.width,y)}return c}
const lerp=(P,x)=>{let i=0;while(i<P.length-2&&P[i+1][0]<x)i++;const [a,b]=[P[i],P[i+1]],t=Math.max(0,Math.min(1,(x-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*t*t*(3-2*t)};
const isFit=k=>/_fit_/.test(k||"");
/* where a height of the photo lands in the scene, and back */
function maps(k,q){const [top,sole,,hem]=GEO[k]||[.05,.95,.5,0],hd=q.head==null?top:q.head,z=(sole-hd)/(sole-top),L=isFit(k)&&hem?q.gl:0,m=.45;
 return {z,cx:(GEO[k]||[0,0,.5])[2],
  src:y=>{if(isFit(k))return !L||y<m?y:y<hem+L?m+(y-m)*(hem-m)/(hem+L-m):hem+(y-hem-L)*(1-hem)/(1-hem-L);return y<hd?y*top/hd:y<sole?top+(y-hd)/z:y},
  dst:v=>{if(isFit(k))return !L||v<m?v:v<hem?m+(v-m)*(hem+L-m)/(hem-m):hem+L+(v-hem)*(1-hem-L)/(1-hem);return v<top?v*hd/top:v<sole?hd+(v-top)*z:v}}}
/* how wide a row of the photo is drawn: the chosen shape, and the room of the garment */
function widths(k,q){const hem=(GEO[k]||[0,0,0,0])[3];if(isFit(k))return v=>lerp([[.27,1],[.42,1+q.gw],[hem-.02,1+q.gw],[Math.min(.99,hem+.07),1]],v);
 return v=>lerp([[.17,1],[.25,1+q.c],[.34,1+q.c],[.41,1+q.w],[.45,1+q.w],[.52,1+q.p],[.62,1+q.p],[.8,1]],v)*lerp(q.kind==="a"?[[.2,1],[.34,1+q.gw],[.9,1+q.gw],[.97,1]]:q.kind==="b"?[[.5,1],[.58,1+q.gw],[.88,1+q.gw],[.96,1]]:[[0,1],[1,1]],v)}
function paint(k,q,alpha,fine){const im=imgs[k]&&imgs[k].i;if(!im)return;const c=cvx,W=wide*dpr,H=high*dpr,IW=im.width,IH=im.height,M=maps(k,q),kw=widths(k,q),n=q.y1-q.y0,px=H/(n*IH),step=fine?1:2;
 const half=W/2/px/IW,A=.155,B=.27,E=Math.min(.5,Math.max(half,B)),mx=W/2,at=u=>u*IW*px;c.globalAlpha=alpha;
 for(let y=0;y<H;y+=step){const v=M.src(q.y0+(y+step/2)/H*n),v2=M.src(q.y0+(y+step/2+step)/H*n),sh=Math.max(.5,(v2-v)*IH),sy=Math.max(0,Math.min(IH-sh,v*IH-sh/2)),K=(v<(GEO[k]||[0])[0]?1:M.z)*kw(v),a=at(A*K),b=at(B),e=Math.max(b,W/2);
  for(const d of [-1,1]){const L=(u0,u1,x0,x1)=>{const s0=Math.min(d*u0,d*u1),s1=Math.max(d*u0,d*u1),t0=Math.min(d*x0,d*x1),t1=Math.max(d*x0,d*x1);c.drawImage(im,(M.cx+s0)*IW,sy,(s1-s0)*IW,sh,mx+t0,y,t1-t0,step)};
   if(e>b)L(B-.004,E-.006,b-1,e+1);L(A-.006,B,a-3,b+1)}
  c.drawImage(im,(M.cx-A)*IW,sy,2*A*IW,sh,mx-a,y,2*a,step)}
 c.globalAlpha=1}
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function fit2(){const f=$("#fig"),w=f.clientWidth,h=f.clientHeight;if(!w||!h)return false;const d=Math.min(2,window.devicePixelRatio||1);if(w!==wide||h!==high||d!==dpr){wide=w;high=h;dpr=d;const c=$("#cv");c.width=w*d;c.height=h*d}return true}
function frame(){raf=0;if(!D.open||S.view==="team"||!fit2())return;let run=false;const jump=calm()||now.y1==null;
 for(const p in goal){if(typeof goal[p]!=="number"||typeof now[p]!=="number"){now[p]=goal[p];continue}const d=goal[p]-now[p];if(jump||Math.abs(d)<.0006)now[p]=goal[p];else{now[p]+=d*.24;run=true}}
 if(mixK<1){mixK=jump?1:Math.min(1,mixK+.12);run=run||mixK<1}
 if(mixK<1&&kOld)paint(kOld,now,1,false);if(kNow)paint(kNow,now,mixK<1?mixK:1,!run);marks();
 $("#fig").dataset.live=run?"1":"0";if(run)raf=requestAnimationFrame(frame)}
const kick=()=>{if(!raf)raf=requestAnimationFrame(frame)};
/* ruler, measuring lines */
const LINE={m:[.27,.385,.49],w:[.3,.4,.505],a:[.31,.42,.53]};
const yp=v=>(v-now.y0)/(now.y1-now.y0)*100;
const ruled=()=>!!kNow&&!isFit(kNow)&&S.grp!=="baby"&&(S.view==="find"||S.view==="result"&&mode()==="kid");
function rulerHtml(){const max=CMAX(),cm=S.hu==="cm";let h="";if(cm)for(let c=0;c<=max;c+=5)h+=`<i data-c="${c}" class="${c%20?c%10?"s":"m":""}">${c%20?"":nb(c)}</i>`;else for(let i=0;i*2.54<=max;i+=3)h+=`<i data-c="${i*2.54}" class="${i%12?i%6?"s":"m":""}">${i%12?"":nb(i/12+"′")}</i>`;return h}
const tall=()=>HW()[0],yOf=c=>{const s=GEO[kNow][1];return s-c*(s-ROOF)/CMAX()};
function marks(){const R1=$("#rul"),on=ruled();R1.hidden=!on;
 if(on){const id=S.hu+CMAX();if(R1.dataset.id!==id){R1.dataset.id=id;$("#tk").innerHTML=rulerHtml()}
  $$("#tk i").forEach(e=>{e.style.top=yp(yOf(+e.dataset.c))+"%";e.classList.toggle("nr",Math.abs(+e.dataset.c-tall())<CMAX()/28)});const m=$("#mk");m.style.top=yp(now.head)+"%";$("#mk b").innerHTML=nb(hTxt(tall()));
  const bd=$("#bd"),K=S.view==="result"&&KIDS[S.pick==null?kid().i:S.pick];bd.hidden=!K;if(K){bd.style.top=yp(yOf(K[2]))+"%";bd.style.height=yp(yOf(K[1]))-yp(yOf(K[2]))+"%"}}
 $$("#lines i").forEach(e=>{const M=maps(kNow,now),v=+e.dataset.y,h=.082*(isFit(kNow)?1.24:1)*M.z*widths(kNow,now)(v)*1560/1200*high/(now.y1-now.y0);e.style.top=yp(M.dst(v))+"%";e.style.left=wide/2-h+"px";e.style.width=2*h+"px"})}
const room=()=>{const i=S.pick==null?adv().best:S.pick,b=body(),k=g();if(k.key){const r=tab(k.sex)[k.key][i];return Math.round(r[1]-b[k.key])}return Math.round(girth(k,i)-b.chest)};
/* abaya: how far the chosen length ends from the floor */
const hemGap=()=>{const i=S.len==null?abayaLen(S.h,S.hem,S.heel).i:S.len;return Math.round(.845*S.h+4+(S.heel?5:0)-ALEN[i]*2.54)};
const cmTxt=c=>S.hu==="cm"?c+" cm":(Math.round(c/2.54*2)/2)+" in";
const lineList=()=>{const ad=S.grp==="adult",b=ad?body():null,Y=isFit(kNow)?[.44]:LINE[P.ph==="a"?"a":who()],ix={chest:0,waist:1,hip:2};if(!ad&&S.view!=="chart"||S.grp==="baby"||S.grp==="child")return [];
 if(S.view==="chart"&&mode()==="adult")return BP().map((q,i)=>[Y[ix[q]],`${i+1}. ${T(SH[q][0])}`,1]);
 if(S.view==="shape")return BP().map(q=>[Y[ix[q]],`${T(SH[q][0])} ${nb("≈ "+cmTxt(Math.round(b[q])))}`,q===S.part]);
 if(S.view==="result"){const q=g().key||"chest";const L=[[isFit(kNow)?.44:Y[ix[q]],nb((room()>0?"+":"−")+cmTxt(Math.abs(room()))),1]];
  if(P.ab){const [a,z]=GEO[kNow],d=hemGap();L.push([Math.max(.6,Math.min(z,z-d*(z-a)/S.h)),F(d>1?"Ends {0} above the floor":d<-1?"{0} longer than the floor":"Ends at the floor",nb(cmTxt(Math.abs(d)))),1])}return L}return []};
/* the picture for this screen: which photo, how tall, how close */
/* every step still shows, but each one adds a little less */
const soft=(x,max)=>max*(1-Math.exp(-x/4.5));
function stage(){const v=S.view,ad=S.grp==="adult",phone=innerWidth<980,k0=P.tops&&ad&&(v==="wear"||v==="result")&&mode()==="adult";let p=0,pick=0;
 if(ad&&mode()==="adult"){const i=v==="result"&&S.pick!=null?S.pick:adv().best;p=sits(g(),i,body())[g().key||"chest"]}
 if(v==="wear")p=[-1,0,1][S.wear+1];pick=p<-.55?-1:p<=.55?0:1;
 const k=k0?wearPic(pick):personPhoto(),G0=GEO[k]||[.05,.95],cl=(x,a,b)=>Math.max(a,Math.min(b,x));
 const measured=S.grp!=="baby"&&(v==="find"||v==="result"&&mode()==="kid");
 Object.assign(goal,{y0:0,y1:v==="shape"?({chest:.56,waist:.63,hip:.72}[S.part]||.76):v==="chart"&&ad?.76:v==="result"&&!k0&&ad&&P.ph!=="a"&&phone?.8:1,
  head:isFit(k)?G0[0]:measured?G0[1]-HW()[0]*(G0[1]-ROOF)/CMAX():S.grp==="baby"?G0[0]+.14*(1-cl((S.bl-46)/50,0,1)):G0[0],
  /* the T-shirt: the person is a real photo and is never bent */c:ad&&v==="shape"&&!g().own?S.shape.chest*.07:0,w:ad&&v==="shape"&&!g().own?S.shape.waist*.08:0,p:ad&&v==="shape"&&!g().own?S.shape.hip*.08:0,
  gw:g().own?0:k0?(v!=="result"||pick<0?0:pick?soft(p-1,.17):p*.03):ad&&mode()==="adult"&&(v==="result"||v==="wear")&&(P.ab||P.ph==="a"||bot())?(p<0?-soft(-p,.06):soft(p,.15)):0,
  gl:g().own||v!=="result"||!k0?0:pick<0?-soft(-p-1,.1):pick?soft(p-1,.065):p*.012,kind:bot()?"b":P.ph==="a"||P.ab?"a":""});
 const f=$("#fig");$("#tiles").hidden=true;$("#cv").hidden=false;
 const show=()=>{if(f.dataset.k!==String(k))return;$("#nop").hidden=true;if(kNow!==k){kOld=kNow;mixK=kOld?0:1;kNow=k;if(!kOld||isFit(kOld)!==isFit(k))for(const q in goal)now[q]=goal[q]}lines();kick()};
 if(f.dataset.k!==String(k)){f.dataset.k=k;if(!k){$("#nop").hidden=false}else if(imgs[k]&&imgs[k].i)show();else pict(k).then(show).catch(()=>{})}else if(kNow===k)show();
 $("#chip").innerHTML=v==="result"?`<b class="r">${T("Size")} ${nb(chosen())}</b>`:v==="find"||v==="shape"||v==="wear"?`<b class="r">${T("Size")} ${nb(best())}</b>`:"";$("#cap").innerHTML=cap()}
function lines(){$("#lines").innerHTML=kNow?lineList().map(([y,t,on])=>`<i data-y="${y}" class="${on?"":"q"}"><span>${t}</span></i>`).join(""):""}
/* the cards carry photos only when tight, normal and loose really look different (STUDIO 10) */
const wearPh=()=>P.tops&&S.grp==="adult"&&HAVE.has(who()+"_fit_1");
const wearPic=v=>first(who()+"_fit_"+(v+2),who());
function cap(){const v=S.view,m=mode();
 if(v==="chart")return m==="adult"?T(bot()?"Measure around these two lines.":"Measure around these three lines."):"";
 if(v==="find"&&S.grp!=="baby")return nb(wTxt(HW()[1]));
 if(v==="find")return `${nb(hTxt(S.bl))} · ${nb(wTxt(S.bw))}`;
 if(v==="wear")return T(WEAR[S.wear+1][0]);
 if(v==="result"&&m==="adult"&&S.grp==="adult"){const q=g().key||"chest",i=S.pick==null?adv().best:S.pick,r=room(),w={chest:["{0} of room at the chest","{0} too small at the chest"],waist:["{0} of room at the waist","{0} too small at the waist"],hip:["{0} of room at the hips","{0} too small at the hips"]}[q];return `<b>${T(word(sits(g(),i,body())[q]))}</b> · ${F(w[r<0?1:0],nb(cmTxt(Math.abs(r))))}`}
 if(v==="result"&&m==="kid"){const i=S.pick==null?kid().i:S.pick;return F("Made for {0} to {1}.",nb(hTxt(KIDS[i][1])),nb(hTxt(KIDS[i][2]))).replace(/\.$/,"")}
 return ""}

/* a number with its word, right in both languages */
const yrN=n=>isAr()?n===2?"سنتان":n+(n<11?" سنوات":" سنة"):n+" years";
const monN=n=>isAr()?["حديث الولادة","شهر واحد","شهران"][n]||n+(n<11?" أشهر":" شهرًا"):n===0?"Newborn":n===1?"1 month":n+" months";
/* ---------- screens ---------- */
const field=(id,l,unit,opts,min,max,val,out,step=1)=>`<div class="fld cmp"><div class="fh"><label for="${id}">${T(l)}</label>${opts?seg(unit,opts,S[unit]):""}</div><output id="${id}-o" for="${id}">${nb(out)}</output><div class="rng"><button type="button" data-n="${id}" data-d="-1" aria-label="${T("Less")}: ${T(l)}">−</button><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}" aria-valuetext="${out}"><button type="button" data-n="${id}" data-d="1" aria-label="${T("More")}: ${T(l)}">+</button></div></div>`;
const best=()=>{const m=mode();return m==="baby"?BABY[baby().i][0]:m==="kid"?KIDS[kid().i][0]:SIZES[adv().best]};
const unitN=()=>{const m=mode();return m==="baby"?isAr()&&baby().i<5?"أشهر":T("months"):m==="kid"?T("years"):S.grp==="teen"?T("adult size"):""};
const est=()=>{const K=KEY(),last=K.length-2===K.indexOf(S.view);return `<div class="est"><span><b>${T(S.grp==="adult"?"Your size so far":"Size so far")}</b><small>${T(last?"It changes with your answers":"The next steps make it more exact")}</small></span><strong id="est">${nb(best())} <small>${unitN()}</small></strong></div>`};
/* where the person stands on the size row, as a position between sizes */
function youAt(a,b){if(a.why==="up")return a.best;const k=g();if(k.own)return Math.max(-.3,Math.min(k.top+.3,ownAt(k,b.chest)+S.wear));const q=k.key||"chest",t=b[q]+k.t[q]+S.wear*8;const m=k.top;let i=0;while(i<m-1&&girth(k,i+1)<t)i++;return Math.max(-.3,Math.min(m+.3,i+(t-girth(k,i))/(girth(k,i+1)-girth(k,i))))}
function vWho(){const gs=P.grp,L=S.grp==="child"||S.grp==="teen"?["Boy","Girl"]:["Man","Woman"];
 return `<h1>${T("Who is it for?")}</h1><p class="lead">${T("Each group has its own sizes, so we ask this first.")}</p>
 <div class="opts who n${gs.length}"${gs.length<2?" hidden":""}>${gs.map(k=>`<button type="button" data-set="grp" data-v="${k}" aria-pressed="${S.grp===k}">${pic(stand(k,P.sex||(k==="teen"?"w":"m")))}<b>${T(GRP[k][0])}</b><small>${T(GRP[k][1])}</small></button>`).join("")}</div>
 ${S.grp==="baby"?`<p class="note big-n">${T("Baby sizes are the same for boys and girls.")}</p>`:!asks()?"":`<h2>${T(S.grp==="adult"?"Man or woman?":"Boy or girl?")}</h2><div class="opts two sexs">${["m","w"].map((k,i)=>`<button type="button" data-set="sex" data-v="${k}" aria-pressed="${S.sex===k}">${pic(stand(S.grp,k))}<b>${T(L[i])}</b></button>`).join("")}</div>`}`}
const growQ=()=>`<h2>${T("How should it fit?")}</h2><div class="opts two txt">${[[false,"Fits now","The right size for today"],[true,"Room to grow","Fits for longer"]].map(([k,a,b])=>`<button type="button" data-set="grow" data-v="${k}" aria-pressed="${S.grow===k}"><b>${T(a)}</b><small>${T(b)}</small></button>`).join("")}</div>`;
/* a short guide for parents, opened from the question */
const guide=()=>`<button type="button" class="link" data-act="guide" aria-expanded="${S.guide}">${T(S.grp==="baby"?"How to measure your baby":"How to measure your child")}</button>${S.guide?`<ol class="guide">${(S.grp==="baby"?["Lay the baby on the back on a flat surface, with straight legs. Measure from the top of the head to the heel.","Weigh yourself holding the baby, then alone. The difference is the baby’s weight.","The nappy needs room. If you are between two sizes, take the bigger one."]:["Shoes off, back against a wall, looking straight ahead. Mark the top of the head and measure to the floor.","Weigh the child in light clothes. A fuller child may need a bigger size than the height says.","Children can grow a full size in a year. Between two sizes, take the bigger one."]).map(x=>`<li>${T(x)}</li>`).join("")}</ol>`:""}`;
const H2=[["cm","cm"],["ft","ft / in"]],W2=[["kg","kg"],["lb","lb"]];
function vFind(){const [h,w]=HW();
 if(S.grp==="baby")return `<h1>${T("How big is the baby?")}</h1><p class="lead">${T("Two babies of the same age can be very different, so length and weight decide the size. Start with the age if you do not know them.")}</p>
  ${field("bm","Age","",null,0,24,S.bm,monN(S.bm))}${field("bl","Length","hu",[["cm","cm"],["ft",T("inches")]],46,96,S.bl,hTxt(S.bl))}${field("bw","Weight","wu",W2,2,17,S.bw,wTxt(S.bw),.1)}${growQ()}${est()}${guide()}`;
 if(S.grp==="child")return `<h1>${T("How tall is the child, and what is the weight?")}</h1><p class="lead">${T("Children of the same age are not the same size. Start with the age if you are not sure, then correct the two numbers.")}</p>
  ${field("age","Age","",null,2,12,S.age,yrN(S.age))}${field("kh","Height","hu",H2,84,164,S.kh,hTxt(S.kh))}${field("kw","Weight","wu",W2,9,75,S.kw,wTxt(S.kw))}${growQ()}${est()}${guide()}`;
 if(S.grp==="teen")return `<h1>${T("Height and weight")}</h1><p class="lead">${T("Taller teenagers move to adult sizes. We do this for you.")}</p>
  ${field("th","Height","hu",H2,140,200,S.th,hTxt(S.th))}${field("tw","Weight","wu",W2,30,130,S.tw,wTxt(S.tw))}${est()}${guide()}`;
 return `<h1>${T("Let’s find your size")}</h1><p class="lead">${T("Two numbers you already know. No measuring tape needed.")}</p>
  ${field("h","Height","hu",H2,145,205,S.h,hTxt(S.h))}${field("w","Weight","wu",W2,40,200,S.w,wTxt(S.w))}
  ${est()}<p class="note">${T("Your answers stay on this device. Only the size goes on your order.")}</p>`}
const shapePic=(k,v)=>{const s=who(),n={chest:"chest",waist:"stomach",hip:"hips"}[k];return first(s+"_"+n+"_"+(v+2))};
function vShape(){return `<h1>${T("Which shape is closest to yours?")}</h1><p class="lead">${T("Look at the pictures, not the numbers. Not sure? Leave it on average.")}</p>
 ${BP().map(k=>`<div class="shp" role="group" aria-label="${T(SH[k][0])}"><h2>${T(SH[k][0])}</h2><div class="opts three">${[-1,0,1].map(v=>`<button type="button" data-shape="${k}" data-v="${v}" aria-pressed="${S.shape[k]===v}">${pic(shapePic(k,v))}<b>${T(SH[k][1][v+1])}</b></button>`).join("")}</div></div>`).join("")}
 <button type="button" class="link" data-act="avg">${T("Not sure, use average for all")}</button>`}
function vWear(){const ab=P.ab,ph=wearPh(),nm=wearSize(0),L=mode()==="kid"?[0,1]:[-1,0,1];
 return `<h1>${T("Tight, normal or loose?")}</h1><p class="lead">${T("We change the size to match. Not sure? Choose Normal.")}</p><div class="opts ${L.length>2?"three":"two"} ${ph?"wear":"txt"} fit">${L.map(v=>{const z=wearSize(v);return `<button type="button" data-set="wear" data-v="${v}" aria-pressed="${S.wear===v}">${ph?pic(wearPic(v)):""}<b>${T(WEAR[v+1][0])}</b><small>${T(WEAR[v+1][1])}</small><strong>${T("Size")} ${nb(z)}</strong>${v&&z===nm?`<small>${T(v<0?"Same as Normal, because a smaller size would be too tight":"Same as Normal, because it is the largest size")}</small>`:""}</button>`}).join("")}</div>
 ${ab?`<h2>${T("Where should it end?")}</h2><div class="opts three txt">${[["At the floor","Covers the shoes"],["Just above the floor","Easy to walk in"],["At the ankle","Shows the shoes"]].map((x,i)=>`<button type="button" data-set="hem" data-v="${i}" aria-pressed="${S.hem===i}"><b>${T(x[0])}</b><small>${T(x[1])}</small></button>`).join("")}</div><label class="chk"><input type="checkbox" id="heel" ${S.heel?"checked":""}> ${T("I wear it with heels")}</label>`:""}`}
const word=p=>p<-1.6?"Very tight":p<-.55?"Tight":p<=.55?"Normal":p<=1.6?"Loose":"Very loose";
function sitRows(i,b){const p=sits(g(),i,b),r=BP().map(k=>[SH[k][0],p[k]]);
 if(tee())r.push(["Length",(g().len[i]/HW()[0]-(cut()==="w"?.39:.413))/.024]);
 return `<div class="sits"><div class="ax"><span>${T("Tight")}</span><span>${T("Normal")}</span><span>${T("Loose")}</span></div>${r.map(([l,v])=>{const w=l==="Length"?(v<-.6?"Shorter":v>.6?"Longer":"Normal"):word(v);return `<div class="sr"><span>${T(l)}</span><i><u style="inset-inline-start:${Math.max(3,Math.min(97,50+v*24)).toFixed(1)}%"></u></i><b>${T(w)}</b></div>`}).join("")}</div>`}
const partN=p=>T({waist:"your stomach",hip:"your hips"}[p]||"");
function vResult(){
 if(mode()!=="adult"){const bb=mode()==="baby",k=bb?baby():kid(),LS=bb?BABY:KIDS,i=S.pick==null?k.i:S.pick,R=j=>bb?[j?BABY[j-1][1]:46,BABY[j][1]]:KIDS[j].slice(1),n=j=>nb(LS[j][0]),r=c=>nb(hTxt(c)),m=bb?BABY[k.byH][2]:kidMax(k.byH);
  const why=!bb&&k.over?T("Bigger than our kids sizes. Look at the adult products."):k.why==="weight"?F("The height says {0}, but the weight needs more room, so we suggest {1}. The sleeves may be a little long.",n(k.byH),n(k.i)):k.why==="big"?T(P.grp.includes("child")?"Longer than our baby sizes. Choose Child in the first step.":"Longer than our baby sizes. Look at the kids products."):k.why==="small"?T(P.grp.includes("baby")?"Smaller than our kids sizes. Choose Baby in the first step.":"Smaller than our kids sizes. Look at the baby products."):F(k.why==="light"?"Made for {0} to {1}. The child is light for this height, so it may sit a little loose. Do not go smaller, or it will be too short.":(bb?S.grow:S.grp==="child"&&S.grow)?"Made for {0} to {1}, so there is room to grow.":"Made for {0} to {1}.",r(R(k.i)[0]),r(R(k.i)[1]));
  const rows=[["Height",k.byH,hTxt(HW()[0])],["Weight",k.byW,wTxt(HW()[1])]];if(bb)rows[0][0]="Length";
  return `<p class="over">${T("Best size")}</p><p class="big">${n(k.i)} <span>${bb&&isAr()&&k.i<5?"أشهر":T(bb?"months":"years")}</span></p><p class="why">${why}</p>
  <h2>${T("How we chose it")}</h2><div class="how">${rows.map(([l,j,v])=>`<div class="${j===k.i?"on":""}"><span>${T(l)}</span><b>${nb(v)}</b><i>${F("says {0}",n(j))}</i></div>`).join("")}</div>
  <h2>${T("Compare another size")}</h2><div class="pills w${LS.length}">${LS.map((x,j)=>`<button type="button" data-pick="${j}" aria-pressed="${i===j}">${nb(x[0])}${j===k.i?`<small>${T("Best")}</small>`:""}</button>`).join("")}</div>
  <p class="note">${F("Size {0} is made for {1} to {2}, up to about {3}.",n(i),r(R(i)[0]),r(R(i)[1]),nb(wTxt(bb?BABY[i][2]:kidMax(i))))}</p>
  <p class="note">${T("Children’s sizes follow height, so there is no European or American version to choose.")}</p>`}
 const b=body(),a=adv(),i=S.pick==null?a.best:S.pick,B=nb(SIZES[a.best]),C=a.second!=null?nb(SIZES[a.second]):"",ab=P.ab,L=ab?abayaLen(S.h,S.hem,S.heel):null,li=ab?(S.len==null?L.i:S.len):0;
 const lo=a.second!=null&&a.second<a.best;
 const why=a.why==="big"?F("{0} is our largest standard size and may feel tight. Ask our team about a larger size.",B):a.why==="small"?F(P.kid?"{0} is our smallest adult size and may feel loose. Look at the kids sizes too.":"{0} is our smallest size and may feel loose.",B):a.why==="up"?F({hip:"{0} fits your hips. We went up to {1} to leave room for {2}.",waist:"{0} fits your stomach. We went up to {1} to leave room for {2}."}[G[P.gar].key]||"{0} fits your chest. We went up to {1} to leave room for {2}.",C,B,partN(a.part)):a.why==="between"?F(lo?"You are between {0} and {1}. {0} sits closer, {1} hangs looser.":"You are between {1} and {0}. {1} sits closer, {0} hangs looser.",C,B):F("{0} is a clear match for you.",B);
 const other=RG.filter(x=>x[0]!==S.reg).map(([k,l])=>inReg(k,()=>F({eu:"in Europe {0}",us:"in America {0}",uk:"in the UK {0}"}[k],nb(SIZES[advise(g().own?Object.assign({},G.tee_m,{top:P.top}):g(),b,bot()?0:S.wear).best])))).join(isAr()?"، ":", ");
 const p=sits(g(),i,b),pw=word(p[g().key||"chest"]);
 return `<p class="over">${T(a.why==="between"?"Best size, between two":"Best size")}</p><p class="big">${ab?`${nb(L.n)} <span>${T("length")}</span> `:""}${B}${ab?` <span>${T("width")}</span>`:""}</p><p class="why">${why}</p>${cut()==="m"&&who()==="w"?`<p class="note">${T("This product is cut to men’s sizes, so the letter can be smaller than your usual size.")}</p>`:""}
 <h2>${T("Compare another size")}</h2>${ab?`<p class="sl">${T("Length")}</p><div class="pills">${ALEN.map((x,j)=>`<button type="button" data-len="${j}" aria-pressed="${li===j}">${nb(x)}${j===L.i?`<small>${T("Best")}</small>`:""}</button>`).join("")}</div><p class="sl">${T("Width")}</p>`:""}
 <div class="you" aria-hidden="true"><i style="inset-inline-start:${((youAt(a,b)+.5)/sizes().length*100).toFixed(1)}%">${T("You")}</i></div><div class="pills w10" style="--n:${sizes().length}">${sizes().map((x,j)=>`<button type="button" data-pick="${j}" aria-pressed="${i===j}">${nb(x)}${j===a.best?`<small>${T("Best")}</small>`:""}</button>`).join("")}</div>
 <p class="fitw">${F("{0} on you:",nb(SIZES[i]))} <b>${T(pw)}</b></p><p class="note">${F("The same body on other labels: {0}.",other)}</p>
 <button type="button" class="link" data-act="more" aria-expanded="${!!S.more}">${T(S.more?"Hide the details":"See the details")}</button>${S.more?sitRows(i,b):""}
 ${S.grp==="teen"?"":`<button type="button" class="link" data-act="tape" aria-expanded="${S.tapeOpen}">${T("Have a measuring tape? Add your real numbers")}</button>`}
 ${S.tapeOpen&&S.grp==="adult"?`<div class="tape">${BP().map(k=>`<label for="t-${k}">${T(SH[k][0])} (cm)<input id="t-${k}" type="number" inputmode="numeric" min="50" max="190" value="${S.tape[k]||""}" placeholder="${Math.round(b[k])}"></label>`).join("")}</div>`:""}`}
function vChart(){const cm=S.cu==="cm",c=v=>cm?Math.round(v):(Math.round(v/2.54*2)/2),r=a=>nb(c(a[0])+"–"+c(a[1]));
 let h,rows,best;
 const M=mode(),kgs=x=>nb(cm?Math.round(x*10)/10+" kg":lb(x)+" lb");if(M==="kid"){best=kid().i;h=["Size, years","Height","Weight up to"];rows=KIDS.map((k,i)=>[nb(k[0]),r([k[1],k[2]]),kgs(kidMax(i))])}
 else if(M==="baby"){best=baby().i;h=["Size, months","European number","Length up to","Weight up to"];rows=BABY.map(k=>[nb(k[0]),nb(k[1]),nb(c(k[1])),kgs(k[2])])}
 else{const s=cut(),k=g(),B=tab(s),bp=k.own?["chest"]:BP().filter(q=>B[q]);best=adv().best;h=["Size",REGN[S.reg],...bp.map(q=>SH[q][0])];rows=sizes().map((x,i)=>[nb(x),nb(numOf(P,S.reg,i)),...bp.map(q=>r(k.own?k.own.body_chest[i]:B[q][i]))]);
  if(k.own){const d=v=>nb(cm?v:c(v));h[2]="Your chest";h.push("T-shirt width","T-shirt length","Shoulder","Sleeve");rows.forEach((q,i)=>q.push(...["chest","length","shoulder","sleeve"].map(m=>d(k.own[m][i]))))}
  else if(tee()){h.push("Garment width","Garment length");rows.forEach((q,i)=>q.push(nb(c(girth(k,i)/2)),nb(c(k.len[i]))))}}
 return `<h1>${T("Size chart")}</h1><div class="crow">${P.grp.length<2?"":`<div class="gs">${seg("grp",P.grp.map(k=>[k,T(GRP[k][0])]),S.grp)}</div>`}${M!=="adult"?"":`<div class="rs">${seg("reg",RG.map(([k,l])=>[k,T(l)]),S.reg)}</div>`}${seg("cu",[["cm","cm"],["in",T("inches")]],S.cu)}</div>
 <div class="tw" tabindex="0" role="region" aria-label="${T("Size chart")}"><table><thead><tr>${h.map(x=>`<th scope="col">${T(x)}</th>`).join("")}</tr></thead><tbody>${rows.map((q,i)=>`<tr class="${i===best?"on":""}">${q.map((x,j)=>j?`<td>${x}</td>`:`<th scope="row">${x}</th>`).join("")}</tr>`).join("")}</tbody></table></div>
 <p class="note"><span class="dot"></span>${T("The marked row matches the answers you gave.")}</p>${tee()&&M==="adult"?`<p class="note l">${T(g().own?"The T-shirt is measured flat, after washing. We confirm the numbers on your first sample.":"Garment measurements are standard samples. The factory’s own chart comes with your offer.")}</p>`:""}${P.uni&&M==="adult"?`<p class="note l">${T("Unisex pieces follow men’s sizes.")}</p>`:""}
 ${P.ab?`<h2>${T("Abaya length")}</h2><p class="note l">${T("The number is the length from the shoulder to the hem, in inches.")}</p><div class="lens">${ALEN.map((x,j)=>`<span class="${j===abayaLen(S.h,S.hem,S.heel).i?"on":""}"><b>${nb(x)}</b>${nb(Math.round(x*2.54)+" cm")}</span>`).join("")}</div>`:""}
 ${M!=="adult"?guide():`<h2>${T("How to measure")}</h2><dl>${bot()?"":`<div><dt>${T("Chest")}</dt><dd>${T("Around the fullest part, tape level, arms down.")}</dd></div>`}<div><dt>${T("Stomach")}</dt><dd>${T("Around your natural waist. Do not pull the tape tight.")}</dd></div><div><dt>${T("Hips")}</dt><dd>${T("Around the widest part, feet together.")}</dd></div></dl>`}`}
const total=q=>q.reduce((a,b)=>a+b,0);
const school=()=>!P.adult||P.kid&&S.tk==="school";
const teamL=()=>school()?KIDS.map(k=>k[0]):sizes();
/* a product that ends at 3XL keeps every piece: what is above goes to the last size */
const foldTo=(q,n)=>q.slice(0,n).map((v,i)=>i===n-1?v+total(q.slice(n)):v);
const teamN=()=>S.teamQ||(school()?schoolSplit(S.team,S.from,S.to,S.grow):foldTo(split(S.team,S.build),sizes().length));
const ages=(id,l,v,lo,hi)=>`<label for="${id}">${T(l)}<select id="${id}">${Array.from({length:hi-lo+1},(_,i)=>`<option ${lo+i===v?"selected":""}>${lo+i}</option>`).join("")}</select></label>`;
const BUILD=[[-1,"Mostly small sizes"],[0,"A normal mix"],[1,"Mostly large sizes"]];
const topTwo=q=>q.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).slice(0,2).map(x=>x[1]).sort((a,b)=>a-b);
function vTeam(){const q=teamN(),mx=Math.max(...q,1),sc=school(),L=teamL(),d=total(q)-S.team;return `<h1>${T(sc?"Order for a school":"Order for a team")}</h1><p class="lead">${T("Answer two questions. We suggest how many pieces of each size, and you can change any number.")}</p>
 ${!(P.adult&&P.kid)?"":`<div class="tk">${seg("tk",[["staff",T("Adults, a team or staff")],["school",T("Children, a school")]],S.tk)}</div>`}
 <h2><i class="no">1</i>${T(sc?"How many children?":"How many people?")}</h2><div class="tq"><input id="team" type="number" inputmode="numeric" min="1" max="100000" value="${S.team}" aria-label="${T(sc?"How many children?":"How many people?")}"><div class="quick">${[50,100,250,500].map(n=>`<button type="button" data-team="${n}" aria-pressed="${S.team===n}">${nb(n)}</button>`).join("")}</div></div>
 <h2><i class="no">2</i>${T(sc?"How old are the children?":"What size do most of them wear?")}</h2>${sc?`<div class="ages">${ages("from","From",S.from,2,15)}${ages("to","To",S.to,S.from,15)}</div><label class="chk"><input type="checkbox" id="grow" ${S.grow?"checked":""}> ${T("Leave room to grow")}</label>`
 :`<div class="opts three txt mixs">${BUILD.map(([k,l])=>{const t=topTwo(foldTo(split(1000,k),sizes().length));return `<button type="button" data-set="build" data-v="${k}" aria-pressed="${S.build===k}"><b>${T(l)}</b><small>${F("Most wear {0} or {1}",nb(SIZES[t[0]]),nb(SIZES[t[1]]))}</small>${k?"":`<small>${T("Not sure? Choose this")}</small>`}</button>`}).join("")}</div>`}
 <h2><i class="no">3</i>${T("Pieces of each size")}</h2>
 <div class="bars">${L.map((s,i)=>`<div class="br"><b>${nb(s)}</b><i><u style="width:${(q[i]/mx*100).toFixed(1)}%"></u></i><button type="button" data-tq="${i}" data-d="-1" aria-label="${T("Fewer")} ${s}">−</button><input id="tq-${i}" type="number" inputmode="numeric" min="0" value="${q[i]}" aria-label="${T("Pieces in size")} ${s}"><button type="button" data-tq="${i}" data-d="1" aria-label="${T("More")} ${s}">+</button></div>`).join("")}</div>
 <p class="sum">${T("Total")}: <b>${nb(total(q))}</b> ${d?`<span class="df">${F(d>0?"{0} more than the number of people":"{0} fewer than the number of people",nb(Math.abs(d)))}</span>`:""}${S.teamQ?`<button type="button" class="link" data-act="resplit">${T("Go back to our suggestion")}</button>`:""}</p>
 <p class="note">${T(sc?"We count the same number of children in every age, at the usual height for that age. If you have a class list with heights, use that instead.":P.top===9?"Our suggestion follows how groups usually order. Add the sizes 4XL to 6XL yourself, so every employee is covered. If you have a staff list with sizes, use that instead.":"Our suggestion follows how groups usually order. If you have a staff list with sizes, use that instead.")}</p>`}
/* ten people, each one stands for a tenth of the order. The sizes on them follow the numbers. */
const CROWD={m:["m_fit_2","m_polo","m_build_3","m_long","m_fit_1"],w:["w_fit_2","w_wear_2","w_build_3","w_fit_1","w_fit_3"],kid:["03","06","06","09","12"]};
function teamStage(){const q=teamN(),t=total(q),n=Math.min(10,t),x=q.map(v=>v/Math.max(t,1)*n),f=x.map(Math.floor);x.map((v,i)=>[v-f[i],i]).sort((a,b)=>b[0]-a[0]).slice(0,n-total(f)).forEach(z=>f[z[1]]++);
 const sc=school(),L=teamL(),H=[];f.forEach((c,i)=>{for(let j=0;j<c;j++)H.push(i)});
 const key=(i,j)=>sc?i>4?(j%2?"tg":"tb")+(i>5?"_age_17":"_age_14"):(j%2?"g":"b")+"_age_"+CROWD.kid[i]:P.sex?CROWD[P.sex][j%5]:CROWD[j%2?"w":"m"][(j>>1)%5];
 const el=$("#fig");el.dataset.k="team";el.dataset.live="0";kNow=kOld=null;$("#cv").hidden=$("#nop").hidden=true;$("#rul").hidden=true;const B=$("#tiles");B.hidden=false;B.className="n"+n;
 B.innerHTML=H.map((i,j)=>`<span><img src="${src(key(i,j)+"_c")}" data-fk="${key(i,j)}_c" alt=""><b>${nb(L[i])}</b></span>`).join("");
 $("#chip").innerHTML=$("#lines").innerHTML="";$("#cap").innerHTML=t>10?F("Each photo stands for about {0} pieces",nb(Math.round(t/10))):F("{0} pieces, split by size",nb(t))}
/* ---------- frame ---------- */
const REGN={eu:"EU number",us:"US number",uk:"UK number"};
const teamName=()=>!P.adult?"School order":P.kid?"Team or school":"Team order";
const VIEWS={who:vWho,find:vFind,shape:vShape,wear:vWear,result:vResult,chart:vChart,team:vTeam};
function draw(){setReg(S.reg);const W=$(".sa");W.lang=isAr()?"ar":"en";W.dir=isAr()?"rtl":"ltr";W.dataset.v=S.view;W.toggleAttribute("data-ab",!!P.ab);
 $("#ttl").textContent=O.name||"";$("#x").setAttribute("aria-label",T("Close window"));
 const flow=isFlow(),K=KEY(),at=K.indexOf(S.view);
 $("#tabs").innerHTML=[["find","Find my size"],...(P.team?[["team",teamName()]]:[]),["chart","Size chart"]].map(([k,l])=>`<button type="button" data-go="${k==="find"?KEY()[0]:k}" ${(k==="find"?flow:S.view===k)?'aria-current="page"':""}>${T(l)}</button>`).join("");
 $("#prog").innerHTML=flow?K.map((k,i)=>`<i class="${i<=at?"on":""}"></i>`).join(""):"";$("#prog").hidden=!flow;
 $("#pan").innerHTML=VIEWS[S.view]();S.view==="team"?teamStage():stage();fill($("#pan"));if(S.view==="team")fill($("#fig"));
 const res=S.view==="result",use=res?chosen():"";
 $("#nav").innerHTML=flow?`${at?`<button type="button" class="btn gh" data-go="${K[at-1]}">${T("Back")}</button>`:`<button type="button" class="btn gh" data-act="close">${T("Back to order")}</button>`}${res?`<button type="button" class="btn" data-act="use">${F("Choose {0}",nb(use))}</button>`:`<button type="button" class="btn" data-go="${K[at+1]}">${T(at===K.length-2?"See my size":"Continue")}</button>`}`
  :S.view==="team"?`<button type="button" class="btn gh" data-act="close">${T("Back to order")}</button><button type="button" class="btn" data-act="useteam">${T("Use these numbers")}</button>`:`<button type="button" class="btn gh" data-act="close">${T("Back to order")}</button><button type="button" class="btn" data-go="${KEY()[0]}">${T("Find my size")}</button>`}
function chosen(){const m=mode();if(m!=="adult"){const i=S.pick==null?(m==="baby"?baby():kid()).i:S.pick;return (m==="baby"?BABY:KIDS)[i][0]}const s=SIZES[S.pick==null?adv().best:S.pick];return P.ab?ALEN[S.len==null?abayaLen(S.h,S.hem,S.heel).i:S.len]+" / "+s:s}
const kidKey=l=>l.replace("–","-"),babyKey=l=>l.replace("–","-")+"m";
function close(){D.close()}
function take(){const m=mode(),s=chosen(),k=m==="adult"?s.split(" / ").pop():m==="kid"?kidKey(s):babyKey(s);close();
 O.use({kind:"one",list:m,key:k,label:s,len:P.ab?s.split(" / ")[0]:"",grp:S.grp,reg:S.reg})}
const keepFocus=fn=>{const a=R.activeElement,k=a&&a.id,q=a&&a.dataset&&Object.keys(a.dataset).length?a.tagName.toLowerCase()+Object.entries(a.dataset).map(([x,v])=>`[data-${x}="${CSS.escape(v)}"]`).join(""):"";fn();const e=k?R.getElementById(k):q?$(q):null;if(e)e.focus({preventScroll:true})};
const onClick=(e=>{const t=e.target;if(t.id==="x"){close();return}onBtn(e)});
const onBtn=(e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.go){if(d.go===KEY()[0]||d.go==="find")S.pick=S.len=null;go(d.go);const h=$("#pan h1");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}return}
 if(d.n){const r=$("#"+d.n);r.value=+r.value+(+d.d)*(+r.step||1);r.dispatchEvent(new Event("input",{bubbles:true}));return}
 if(d.set){let v=d.v;if(["wear","build","hem"].includes(d.set))v=+v;if(d.set==="grow")v=v==="true";if(d.set==="grp"&&v!==S.grp)S.wear=0;
  if(d.set==="sex"&&v!==S.sex){const D={m:[180,84],w:[165,64]};if(S.h===D[S.sex][0]&&S.w===D[S.sex][1])[S.h,S.w]=D[v];S.tape={}}
  S[d.set]=v;S.pick=S.len=null;if(d.set==="build"||d.set==="tk")S.teamQ=null;keepFocus(draw);return}
 if(d.shape){S.part=d.shape;S.shape[d.shape]=+d.v;S.pick=null;keepFocus(draw);return}
 if(d.pick){S.pick=+d.pick;keepFocus(draw);return}if(d.len){S.len=+d.len;keepFocus(draw);return}
 if(d.team){S.team=+d.team;S.teamQ=null;keepFocus(draw);return}
 if(d.tq){const q=teamN().slice();q[+d.tq]=Math.max(0,q[+d.tq]+(+d.d));S.teamQ=q;keepFocus(draw);return}
 if(d.act==="more"){S.more=!S.more;keepFocus(draw)}
 if(d.act==="avg"){S.part="";S.shape={chest:0,waist:0,hip:0};draw()}
 if(d.act==="tape"){S.tapeOpen=!S.tapeOpen;keepFocus(draw)}
 if(d.act==="resplit"){S.teamQ=null;draw()}
 if(d.act==="guide"){S.guide=!S.guide;keepFocus(draw)}
 if(d.act==="use")take();
 if(d.act==="close")close();
 if(d.act==="useteam"){const q=teamN(),l=school()?"kid":"adult",m={};teamL().forEach((x,i)=>m[l==="kid"?kidKey(x):x]=q[i]);close();O.use({kind:"team",list:l,sizes:m,total:total(q),reg:S.reg})}});
const onInput=(e=>{const t=e.target,i=t.id;
 if(["h","w","th","tw","age","kh","kw","bm","bl","bw"].includes(i)){S[i]=+t.value;S.pick=S.len=null;
  if(i==="bm"){const [l,w]=near(BABY_AGE,S.bm);S.bl=Math.round(l);S.bw=Math.round(w*10)/10}if(i==="age"){const [h,w]=near(KID_AGE,S.age);S.kh=Math.round(h);S.kw=Math.round(w)}
  const O={h:hTxt,th:hTxt,kh:hTxt,bl:hTxt,w:wTxt,tw:wTxt,kw:wTxt,bw:wTxt,bm:monN,age:yrN};
  for(const k of i==="bm"?["bm","bl","bw"]:i==="age"?["age","kh","kw"]:[i]){const o=O[k](S[k]),e=$("#"+k);e.value=S[k];$("#"+k+"-o").innerHTML=nb(o);e.setAttribute("aria-valuetext",o)}
  const x=$(".est");if(x)x.outerHTML=est();stage();return}
 if(i==="team"){S.team=Math.max(1,Math.min(100000,+t.value||1));S.teamQ=null;const v=t.value;keepFocus(draw);const n=$("#team");n.value=v;return}
 if(i.startsWith("t-")){S.tape[i.slice(2)]=t.value;S.pick=null;if(!t.value||+t.value>=50){const v=t.value;keepFocus(draw);$("#"+i).value=v}return}
 if(i.startsWith("tq-")){const q=teamN().slice();q[+i.slice(3)]=Math.max(0,parseInt(t.value||"0",10)||0);S.teamQ=q;const v=t.value;keepFocus(draw);$("#"+i).value=v;return}});
const onChange=(e=>{const t=e.target;if(t.id==="heel"){S.heel=t.checked;S.len=null;keepFocus(draw)}if(t.id==="grow"){S.grow=t.checked;S.teamQ=null;keepFocus(draw)}if(t.id==="from"||t.id==="to"){S[t.id]=+t.value;S.to=Math.max(S.to,S.from);S.teamQ=null;keepFocus(draw)}});

/* ---------- opening and closing ---------- */
const MEM="pt_fit",KEEP=["h","w","th","tw","age","kh","kw","bm","bl","bw","hu","wu","shape","sex","grp"];
try{const m=JSON.parse(localStorage.getItem(MEM)||"null");if(m)KEEP.forEach(k=>{if(m[k]!=null)S[k]=m[k]})}catch(e){}
const remember=()=>{const m={};KEEP.forEach(k=>m[k]=S[k]);try{localStorage.setItem(MEM,JSON.stringify(m))}catch(e){}};
function build(){D=document.createElement("dialog");D.id="sv-fit";D.setAttribute("data-noi18n","");{const c=document.createElement("style");c.textContent="#sv-fit{border:0;padding:0;margin:auto;width:min(1120px,95vw);max-width:none;height:min(760px,94dvh);max-height:none;background:#fff;border-radius:16px;overflow:hidden;overscroll-behavior:contain}#sv-fit>div{height:100%}#sv-fit::backdrop{background:rgba(28,27,26,.55)}@media(max-width:979px){#sv-fit{margin:0;width:100vw;height:100dvh;border-radius:0;overflow:auto}#sv-fit>div{height:auto}}";document.head.appendChild(c)}
 D.addEventListener("click",e=>{if(e.target===D)close()});
 document.body.appendChild(D);const h=document.createElement("div");D.appendChild(h);R=h.attachShadow({mode:"open"});
 R.innerHTML=`<style>${CSS_TEXT}</style><div class="sa"><header><b class="logo">Productory</b><b id="ttl"></b><button type="button" id="x">×</button></header>
 <main id="sheet"><section id="stage"><div class="fr"><div id="fig"><canvas id="cv"></canvas><div id="tiles" hidden></div><span class="miss" id="nop" hidden></span></div><div id="rul" aria-hidden="true" hidden><span id="bd" hidden></span><div id="tk"></div><div id="mk"><b></b></div></div><div id="lines" aria-hidden="true"></div><p id="chip" aria-live="polite"></p></div><p id="cap" aria-live="polite"></p></section>
 <section id="right"><div id="tabs"></div><div id="prog" aria-hidden="true"></div><div id="pan"></div><div id="nav"></div></section></main></div>`;
 cvx=$("#cv").getContext("2d");new ResizeObserver(()=>{if(D.open)kick()}).observe($("#stage"));R.addEventListener("click",onClick);R.addEventListener("input",onInput);R.addEventListener("change",onChange);
 D.addEventListener("close",()=>{remember();document.documentElement.style.overflow="";if(O.closed)O.closed()});
 window.addEventListener("pt:lang",()=>{if(D.open)draw()})}
/* p = the product's profile, o = {name, view, reg, use(result), closed()} */
function open(p,o){P=p;O=o;if(!D)build();if(!P.grp.includes(S.grp))S.grp=P.grp[0];S.reg=o.reg||S.reg;S.pick=S.len=S.teamQ=null;S.wear=0;S.guide=S.tapeOpen=S.more=false;
 if(P.sex==="w"&&S.h===180&&S.w===84){S.h=165;S.w=64}
 if(S.last&&S.last!==P.id)S.tape={};S.last=P.id;S.tk="staff";S.part="";$("#nop").textContent=T("Photo coming");delete $("#fig").dataset.k;kNow=kOld=null;for(const q in now)delete now[q];
 document.documentElement.style.overflow="hidden";if(!D.open)D.showModal();go(o.view==="team"||o.view==="chart"?o.view:KEY()[0]);
 const h=$("#pan h1");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}

return {open,profile,lists,T,F,fill,numOf,SIZES,ALEN,test:{S,get root(){return R},logic:{advise,estimate,G,KIDS,BABY,kidSize,babySize,split}}};
})();
