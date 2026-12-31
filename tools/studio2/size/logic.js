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
