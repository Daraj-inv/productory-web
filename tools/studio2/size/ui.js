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
