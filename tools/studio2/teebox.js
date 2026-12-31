
/* ---------- the T-shirt's packaging, paid extras and hang tags: photos of STUDIO 41 and 42 (teepacks.py) ---------- */
Object.keys(TP).forEach(k=>{TP[k].tp=1;SVX.K[k]=TP[k]});SVX.K["box-tee"].tp=1;
const tpImg=k_=>{const k=k_.replace(/-n$/,'');return TPA[k]?PACK.get("photos/tee-packs.txt",k,TPA[k][0],TPA[k][1]).then(img).catch(()=>null):Promise.resolve(null)};
Object.assign(C.PKD,{"zip-clear":["Clear zip bag","See-through, with a slider that closes again."],"zip-black":["Smoky black zip bag","Dark see-through plastic, best with a large white logo."],"zip-grey":["Light grey zip bag","Soft frosted grey, with a slider that closes again."],"zip-white":["Matte zip bag","Not see-through. Takes your colour."],
 "kraft-mailer":["Kraft paper mailer","A strong brown paper envelope for sending by post."],"silver":["Silver foil mailer","A shiny silver bag for sending by post."],"drawer":["Drawer box with a ribbon","A strong box that slides open with a satin ribbon."],
 "card-env":["Card envelope with a band","A folded card with a paper band around it. Both take your colour."],"kraft-window":["Kraft bag with a window","Brown paper, with a round window that shows the T-shirt."],"paper-wrap":["Paper wrap with a handle","A folded paper cover the customer carries by the handle."],"tube-tee":["Round tube with a window","Rolled inside a strong round tube with a small window."]});
const TPG=[["bag","Packing bags",["polybag","zip-clear","zip-black","zip-grey","zip-white","gift-bag","kraft-window"]],["mail","Shipping envelopes",["poly-mailer","kraft-mailer","silver"]],["box","Boxes",["mailer-box","drawer","tube-tee"]],["pap","Paper and card",["card-env","paper-wrap","tissue"]]];
const TPIC={bag:'<path d="M5 8h14l1 13H4zM8.500 11V7a3.500 3.500 0 017 0v4"/>',mail:'<path d="M3 6h18v13H3zM3 7l9 7 9-7"/>',box:'<path d="M12 3l8.500 4.500v9L12 21l-8.500-4.500v-9zM3.500 7.500L12 12l8.500-4.500M12 12v9M7.700 5.300l8.500 4.500"/>',pap:'<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5"/>'},TPA_={bag:"Clear, matte or paper",mail:"To send by post",box:"Mailer box, drawer or tube",pap:"Card, paper wrap or tissue"};
const TPK={"mailer-box":"box-tee","polybag":"bag-round","poly-mailer":"poly-tee","gift-bag":"bag-tee"};
const teePacks=()=>TPG.flatMap(g=>g[2]).map(id=>({id,n:C.PKD[id][0],a:C.PKD[id][1]})),teeShot=(pk,card)=>{const k=TPK[pk]||(TP[pk]?pk:"");return !card&&tShut&&TP[k+"-2"]?k+"-2":k};
/* the groups of any other product: the same four, with what suits it */
const PG_=x=>x.id==="tee-m1"?TPG:TPG.map(g=>[g[0],g[1],packsFor(x).map(q=>q.id).filter(k=>C.packGrp(k)===g[0])]).filter(g=>g[2].length);
const PGS=g=>T(TPA_[g[0]]);
const packPriced=k=>(PR.pack2||{})[k]!=null;
/* finished examples: the one of this pack first */
const TEXN={"ex-bag":"Clear bag","ex-mailer":"Printed mailer bag","ex-tissue":"Tissue wrap and sticker","ex-box":"Printed mailer box","ex-paperbag":"Luxury paper bag","ex-zip-black":"Smoky black zip bag","ex-zip-grey":"Light grey zip bag","ex-zip-clear":"Clear zip bag","ex-zip-white":"Matte zip bag","ex-kraft-window":"Kraft bag with a window","ex-drawer":"Drawer box with a ribbon","ex-kraft-mailer":"Kraft paper mailer","ex-card-env":"Card envelope with a band","ex-paper-wrap":"Paper wrap with a handle","ex-tube-tee":"Round tube with a window","ex-silver":"Silver foil mailer"};
const TEXK={"polybag":"ex-bag","poly-mailer":"ex-mailer","tissue":"ex-tissue","mailer-box":"ex-box","gift-bag":"ex-paperbag"};
let tShut=false,tGrp="",tEx=false;const tLast={};
const exImg=(k,n,c)=>`<figure${c?` class="${c}"`:""}><img alt="${esc(T(n))}" ${TPA[k]?`data-tp="${k}"`:`loading="lazy" src="img/studio/${k}.webp"`} width="640" height="640"><figcaption>${esc(T(n))}</figcaption></figure>`;
const exLoad=e=>$$("img[data-tp]",e).forEach(i=>{const k=i.dataset.tp;i.removeAttribute("data-tp");tpImg(k).then(m=>{if(m)i.src=m.src})});
const grpOf=k=>{const l=PG_(it());return (l.find(g=>g[2].includes(k))||l[0])[0]};
rPack=function(){const h0=$("#or-b"),y0=scrollY;if(h0){h0.style.minHeight=h0.offsetHeight+"px";setTimeout(()=>{h0.style.minHeight=""},400)}O_.rPack();if($("#t-x2"))return;const PGL=PG_(it()),g=tGrp&&PGL.some(q=>q[0]===tGrp)?tGrp:grpOf(S.pack),L=$(".bx-l"),P_=$(".bx-p"),G_=PGL.find(q=>q[0]===g),ids=G_[2],me=TEXK[S.pack]||"ex-"+S.pack,sub=q=>TSH()?T(TPA_[q[0]]):q[2].slice(0,3).map(k=>T(C.PKD[k][0])).join(ar()?"، ":", ");
  $$(".sv-pack",L).forEach(b=>{if(!ids.includes(b.dataset.pack))b.remove()});
  $("h2",L).textContent=T(G_[1]);{const q=$(".sv-note",L);if(q)q.remove()}
  $(".bx").insertAdjacentHTML("beforebegin",`<h2 class="t-h2">${esc(T("Choose the packaging"))}</h2><div class="t-pg n${PGL.length}" role="tablist">${PGL.map(q=>`<button type="button" role="tab" data-tpg="${q[0]}" aria-selected="${q[0]===g}" class="${q[0]===g?"on":""}">${teeIcon(TPIC[q[0]],34)}<span><b>${esc(T(q[1]))}</b><small>${esc(sub(q))}</small></span></button>`).join("")}</div>`);
  if(!TSH()){const n=$(".sv-note",P_);if(n){if(S.pack==="silver")n.textContent=T("Your logo and text are printed on the bag.");if(/^kraft/.test(S.pack))n.textContent=T("Your logo and text are printed on natural brown paper.")}
    if(!packPriced(S.pack))$(".bx-r .sv-lead2").insertAdjacentHTML("afterend",`<p class="t-pr">${esc(T("The price of this packaging is confirmed with your offer. It is not in the total yet."))}</p>`);
    xsStage();$(".bx").insertAdjacentHTML("afterend",`<section class="t-x2" id="t-x2"></section>`);packCards();rExtras();if(Math.abs(scrollY-y0)>2)scrollTo({top:y0,behavior:"instant"});return}
  const base=teeShot(S.pack,1),two=!!TP[base+"-2"],n=$(".sv-note",P_);
  /* what the client asked for: the finished pack stands beside the choice, not at the end of the page */
  const src=k=>TPA[k]?`data-tp="${k}"`:`src="${(SVX.K[k]||{}).src||"img/studio/"+k+".webp"}"`,V=[["",base,two?"Shown open":"Your pack"]].concat(two?[["1",base+"-2","Shown closed"]]:[],[["ex",me,"Finished example"]]);
  const bs=$(".bx-s",P_),w=document.createElement("div");w.className="t-bs";bs.replaceWith(w);w.innerHTML=`<div class="t-vs" role="group" aria-label="${esc(T("Views"))}">${V.map(q=>`<button type="button" data-tshut="${q[0]}"><img alt="" ${src(q[1])} width="160" height="160"><b>${esc(T(q[2]))}</b></button>`).join("")}</div>`;w.append(bs);bs.insertAdjacentHTML("beforeend",`<img class="t-xi" id="t-xi" alt="${esc(T("Finished example"))}" ${src(me)} hidden>`);exLoad(w);tSee();
  if(n){if(/^(zip|silver)/.test(S.pack)&&S.pack!=="zip-white")n.textContent=T("Your logo and text are printed on the bag.");if(/^kraft/.test(S.pack))n.textContent=T("Your logo and text are printed on natural brown paper.");if(!packPriced(S.pack))$(".bx-r .sv-lead2").insertAdjacentHTML("afterend",`<p class="t-pr">${esc(T("The price of this packaging is confirmed with your offer. It is not in the total yet."))}</p>`)}
  $(".bx").insertAdjacentHTML("afterend",`<section class="t-x2" id="t-x2"></section>`);
  packCards();rExtras();if(Math.abs(scrollY-y0)>2)scrollTo({top:y0,behavior:"instant"})};
function tSee(){const v=tEx?"ex":tShut?"1":"";$$("[data-tshut]").forEach(b=>{const on=b.dataset.tshut===v;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});const i=$("#t-xi");if(i)i.hidden=!tEx}

/* paid extras: tissue paper, message card, sticker, ribbon. Kept in S.ex, no price until a printer has quoted */
/* the photos of the extras show a round-neck T-shirt: for every other product the picture is cut to the extra itself, on plain cloth */
[["tis-white",[110,215,430,322]],["tis-black",[110,215,430,322]],["tis-thin",[180,430,640,480]],["msg",[262,370,484,363]]].forEach(([k,v])=>{TP[k+"-n"]=SVX.K[k+"-n"]=Object.assign({},TP[k],{view:v})});
const NEU=k=>TSH()?k:TP[k+"-n"]?k+"-n":k,isPack=()=>/^Packaging/.test(P[S.pid].cat);
const EX0={tis:"",msg:{on:false,text:"",bg:"#FFFFFF",fg:"#1C1B1A",font:"Playfair Display"},st:{on:false,shape:"round",fin:"matte",bg:"#FFFFFF",fg:"#1C1B1A"},rib:{on:false,bg:"#7A2433",fg:"#FFFFFF"}};
const EX=()=>{const e=S.ex=S.ex||{};["msg","st","rib"].forEach(k=>e[k]=Object.assign({},EX0[k],e[k]));e.tis=e.tis||"";return e};
const TIS=[["","No tissue"],["white","White"],["thin","See-through white"],["black","Black"]],STS=[["round","Round"],["square","Square"],["oval","Oval"]],STF=[["matte","Matte"],["glossy","Glossy"],["clear","Clear"],["gold","Gold"]];
const MSGS=["Thank you for your order. We hope you love it.","Made with care, just for you.","Welcome to the family.","A small gift for you: 10% off your next order."];
const exBtn=(attr,v,l,on)=>`<button type="button" ${attr}="${v}" class="${on?"on":""}" aria-pressed="${on}">${esc(T(l))}</button>`;
const exOn=(k,l,a,on)=>`<label class="t-sw"><input type="checkbox" data-xon="${k}" ${on?"checked":""}><span><b>${esc(T(l))}</b><small>${esc(T(a))}</small></span></label>`;
const xEx=k=>{if(!TSH()&&/^ex-msg$/.test(k))return "";const a=`${TPA[k]?`data-tp="${k}"`:`src="img/studio/${k}.webp"`} width="640" height="640"`;return `<img class="t-xb" alt="${esc(T("Finished example"))}" ${a} hidden><button type="button" class="t-xs" data-xex aria-label="${esc(T("See a finished example"))}"><img alt="" ${a}><b>${esc(T("Example"))}</b></button>`};
function rExtras(){const v=$("#t-x2");if(!v)return;if(isPack()){v.remove();return}const e=EX(),tis=S.pack==="tissue";
  v.innerHTML=`<h2>${esc(T("Extras for your packaging"))} <small>${esc(T("optional"))}</small></h2><p class="sv-lead2">${esc(T("Add only what you want. Every picture shows your own logo, name and colours. The prices are confirmed with your offer and are not in the total yet."))}</p>
  <div class="t-xg">
  <article><canvas data-xc="tis" width="640" height="480"></canvas>${xEx("ex-tissue")}<div class="t-xt"><b>${esc(T("Tissue paper"))}</b><small>${esc(T(tis?"Your packaging already has tissue paper.":"Soft paper around the product, inside any bag or box."))}</small></div>${tis?"":`<div class="ds-ch">${TIS.map(q=>exBtn("data-xtis",q[0],q[1],e.tis===q[0])).join("")}</div>`}</article>
  <article><canvas data-xc="msg" width="640" height="480"></canvas>${xEx("ex-msg")}${exOn("msg","Message card","A small card with your own words to your customer.",e.msg.on)}${e.msg.on?`<label class="sv-lab" for="t-msg">${esc(T("Your message"))}</label><textarea id="t-msg" rows="3" maxlength="160">${esc(e.msg.text)}</textarea><p class="sv-lab">${esc(T("Or start with a ready message"))}</p><div class="t-ms">${MSGS.map((m,i)=>`<button type="button" data-xmsg="${i}">${esc(T(m))}</button>`).join("")}</div>
    <p class="sv-lab">${esc(T("Letter style"))}</p><div class="bx-f">${BXF.map(f=>`<button type="button" data-xfont="${f}" class="${e.msg.font===f?"on":""}" style="font-family:'${f}'" aria-pressed="${e.msg.font===f}" data-noi18n>${/Cairo|Amiri|Reem/.test(f)?"رسالتك":"Hello"}</button>`).join("")}</div><p class="sv-lab">${esc(T("Card colour"))}</p>${swatches("xmb",e.msg.bg)}<p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("xmf",e.msg.fg)}`:""}</article>
  <article><canvas data-xc="st" width="640" height="480"></canvas>${xEx("ex-st-matte")}${exOn("st","Logo sticker","Closes the tissue paper, the bag or the box.",e.st.on)}${e.st.on?`<p class="sv-lab">${esc(T("Shape"))}</p><div class="ds-ch">${STS.map(q=>exBtn("data-xshape",q[0],q[1],e.st.shape===q[0])).join("")}</div><p class="sv-lab">${esc(T("Finish"))}</p><div class="ds-ch">${STF.map(q=>exBtn("data-xfin",q[0],q[1],e.st.fin===q[0])).join("")}</div>${/clear|gold/.test(e.st.fin)?"":`<p class="sv-lab">${esc(T("Sticker colour"))}</p>${swatches("xsb",e.st.bg)}`}<p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("xsf",e.st.fg)}`:""}</article>
  <article><canvas data-xc="rib" width="640" height="480"></canvas>${xEx("ex-ribbon")}${exOn("rib","Satin ribbon","Your name again and again along the ribbon.",e.rib.on)}${e.rib.on?`<p class="sv-lab">${esc(T("Ribbon colour"))}</p>${swatches("xrb",e.rib.bg)}<p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("xrf",e.rib.fg)}`:""}</article></div>`;
  if(!rules(it()).lab&&!isPack()){v.insertAdjacentHTML("beforeend",`<div class="t-xh"><h2>${esc(T("Hang tag"))} <small>${esc(T("optional"))}</small></h2><label class="sv-chk"><input type="checkbox" id="sv-tag" ${S.lab.tag?"checked":""}> ${esc(T("Add a hang tag"))}</label></div>`);rTags()}
  exLoad(v);xDraw()}
/* the hang tag stands in the label step for clothes, and with the extras for everything else */
const tagRe=()=>$("#t-x2 .t-xh")?rExtras():rLabels();
/* the message, set as large as the card allows */
function msgArt(m,brand,logo){const c=document.createElement("canvas");c.width=1240;c.height=840;const g=c.getContext("2d"),t=(m.text||T(MSGS[0])).trim(),rt=isAr(t),f=rt&&!/Cairo|Amiri|Reem/.test(m.font)?"Cairo":m.font;g.fillStyle=m.fg;g.textAlign="center";g.textBaseline="middle";try{g.direction=rt?"rtl":"ltr"}catch(e){}
  const foot=brand||logo?150:0;let s=132,l;for(;s>34;s-=4){g.font=`${s}px "${f}"`;l=[];t.split("\n").forEach(p=>{let q="";p.split(/\s+/).forEach(w=>{const n=q?q+" "+w:w;if(q&&g.measureText(n).width>1160){l.push(q);q=w}else q=n});l.push(q)});if(l.length*s*1.42<=800-foot&&l.every(q=>g.measureText(q).width<=1180))break}
  const H=l.length*s*1.42,y=(840-foot-H)/2+s*.71;l.forEach((q,i)=>g.fillText(q,620,y+i*s*1.42));
  if(logo){const k=Math.min(420/logo.width,120/logo.height);g.drawImage(logo,620-logo.width*k/2,840-logo.height*k,logo.width*k,logo.height*k)}else if(brand){let z=62;g.font=`700 ${z}px "${isAr(brand)?"Cairo":"Instrument Sans"}"`;const w=g.measureText(brand).width;if(w>1100)g.font=`700 ${z*1100/w}px "${isAr(brand)?"Cairo":"Instrument Sans"}"`;g.fillText(brand,620,790)}return c}
const boxLogo=async()=>{const b=S.box;return b.up?img(await UP.get(b.up)):b.art?img(await DES.thumb(b.art).catch(()=>"")):null};
const arFont=(f,t)=>isAr(t)&&!/Cairo|Amiri|Reem/.test(f)?"Cairo":f;
async function tpDraw(cv,key,o){const n=cv._n=(cv._n||0)+1,[photo,cloth]=await Promise.all([tpImg(key),TP[key].cloth?clothNow().catch(()=>null):null,fontReady(o.font||"Cairo"),fontReady("Cairo"),fontReady("Instrument Sans")]);if(!photo||!cv.isConnected||cv._n!==n)return;SVX.draw(cv,Object.assign({pack:key,shot:key,photo,cloth,col:"#FFFFFF",size:.5,text:"",line:"",fg:"#1C1B1A",font:"Cairo"},o),"#EDF1F3")}
async function xDraw(){const e=EX(),b=S.box,t=bxText()||WH(),logo=await boxLogo(),f=arFont(b.font,t),c=k=>$(`[data-xc="${k}"]`);if(!c("tis"))return;
  await Promise.all([fontReady(e.msg.font),fontReady(arFont(e.msg.font,e.msg.text||T(MSGS[0])))]);
  tpDraw(c("tis"),NEU("tis-"+(e.tis||"white")),{});tpDraw(c("msg"),NEU("msg"),{col:e.msg.bg,art:msgArt(e.msg,bxText(),logo)});
  tpDraw(c("st"),"st-"+e.st.shape,{col:e.st.fin==="clear"?"#C3CFD8":e.st.fin==="gold"?"#E2BC62":e.st.bg,fin:e.st.fin,fg:e.st.fg,art:logo,text:t,font:f});
  tpDraw(c("rib"),"ribbon",{col:e.rib.bg,fg:e.rib.fg,art:logo,text:t,font:f,tall:1})}
const exTxt=()=>{const e=EX(),l=[],n=(a,v)=>(a.find(q=>q[0]===v)||a[0])[1];if(e.tis&&S.pack!=="tissue")l.push(T("Tissue paper")+": "+T(n(TIS,e.tis)));if(e.msg.on)l.push(T("Message card")+": "+(e.msg.text||T(MSGS[0])));if(e.st.on)l.push(T("Logo sticker")+": "+T(n(STS,e.st.shape))+(ar()?"، ":", ")+T(n(STF,e.st.fin)));if(e.rib.on)l.push(T("Satin ribbon"));return l};
itemDl=function(){let h=O_.itemDl();const l=TEE()?exTxt():[],np=TEE()&&!packPriced(S.pack);
  if(S.lab.tag)h=h.replace(" · "+esc(T("Hang tag")),"$& ("+esc(T(tagOf()[1]))+")");
  return h.replace(/<\/dl>$/,(l.length?`<dt>${esc(T("Packaging extras"))}</dt><dd>${l.map(q=>`<span class="pt-o">${esc(q)}</span>`).join("")}</dd>`:"")+(l.length||np?`<dt>${esc(T("Price"))}</dt><dd>${esc(T(l.length&&np?"The packaging and the extras are priced in your offer. They are not in the total yet.":np?"The packaging is priced in your offer. It is not in the total yet.":"The extras are priced in your offer. They are not in the total yet."))}</dd>`:"")+"</dl>")};

/* eight hang tags */
const TAGS=[["classic","Classic","White card, any colour"],["natural","Natural","Brown recycled card"],["elegant","Elegant","Long black card"],["soft","Soft round","Round card with a soft edge"],["street","Street","Two layers and a metal chain"],["denim","Denim","Leather look"],["luxury","Luxury","Oval card with a ribbon"],["sport","Sport","Ticket shape"]];
const tagOf=()=>TAGS.find(t=>t[0]===S.lab.tagSt)||TAGS[0];
async function tagDraw(cv,id){const L=S.lab,t=L.brand||WH(),f=arFont(S.box.font,t+L.tagText);tpDraw(cv,"tag-"+id,{col:L.tagBg,fg:L.tagFg,art:await boxLogo(),text:t,line:L.tagText,font:f})}
const tagAll=()=>{$$("canvas[data-tgc]").forEach(c=>tagDraw(c,c.dataset.tgc))};
function rTags(){const q=$("#sv-tag");if(!q)return;const L=S.lab,box=q.closest("label"),old=box.nextElementSibling;if(old&&old.classList.contains("sv-labed"))old.remove();if(!L.tag){box.insertAdjacentHTML("afterend",`<p class="sv-note">${esc(T("Eight tags to choose from, each with your own logo and colour."))}</p>`);return}
  const me=tagOf(),k=TP["tag-"+me[0]];
  box.insertAdjacentHTML("afterend",`<div class="t-tg"><div class="t-tp"><canvas data-tgc="${me[0]}" width="900" height="900" role="img" aria-label="${esc(T("Your hang tag"))}"></canvas>${/^top$/.test(it().t)?exImg("ex-tag-"+me[0],"Finished example"):""}</div>
   <div class="t-tc">${TAGS.map(t=>`<button type="button" data-tgs="${t[0]}" class="${me===t?"on":""}" aria-pressed="${me===t}"><canvas data-tgc="${t[0]}" width="260" height="260" aria-hidden="true"></canvas><b>${esc(T(t[1]))}</b><small>${esc(T(t[2]))}</small></button>`).join("")}</div>
   <div class="t-tf sv-labform"><div><label class="sv-lab" for="t-tb">${esc(T("Brand name"))}</label><input id="t-tb" type="text" maxlength="22" value="${esc(L.brand)}" placeholder="${esc(WH())}"><label class="sv-lab" for="sv-tt">${esc(T("Tag text"))}</label><input id="sv-tt" type="text" maxlength="40" value="${esc(L.tagText)}" placeholder="${esc(T("e.g. Thank you for choosing us"))}">
     <p class="sv-lab">${esc(T("Letter style"))}</p><div class="bx-f">${BXF.map(f=>`<button type="button" data-tgf="${f}" class="${S.box.font===f?"on":""}" style="font-family:'${f}'" aria-pressed="${S.box.font===f}" data-noi18n>${/Cairo|Amiri|Reem/.test(f)?"اكتب هنا":"Text"}</button>`).join("")}</div></div>
    <div>${k.col===0?`<p class="sv-note">${esc(T("This tag keeps its own colour. You choose the logo and the text colour."))}</p>`:`<p class="sv-lab">${esc(T("Tag colour"))}</p>${swatches("xtb",L.tagBg)}`}<p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("xtf",L.tagFg)}
     ${$("#bx-c")?"":`<p class="sv-lab">${esc(T("Your logo"))}</p>${S.box.up?`<div class="bx-u"><img alt="" id="t-tl"><button type="button" class="sv-link" data-bx="noup">${esc(T("Remove the logo"))}</button></div>`:`<label class="sv-chk"><input type="checkbox" id="bx-ok"> ${esc(T("I own this artwork or have the right to print it"))}</label><label class="sv-drop bx-d"><input type="file" id="bx-file" accept="${UPL.ACCEPT}"><b>${esc(T("Upload your logo"))}</b><small>${esc(T("The same logo is used on your packaging."))}</small></label>`}`}
     <label class="sv-chk"><input type="checkbox" id="sv-qr" ${L.qr?"checked":""}> ${esc(T("Add a QR code to your shop, on the back of the tag"))}</label></div></div></div>`);
  if(S.box.up)UP.get(S.box.up).then(s=>{const i=$("#t-tl");if(i&&s)i.src=s});exLoad($(".t-tg"));tagAll()}

/* presses and typing of the three places above */
const XSW={xmb:["msg","bg"],xmf:["msg","fg"],xsb:["st","bg"],xsf:["st","fg"],xrb:["rib","bg"],xrf:["rib","fg"],xtb:["tag","tagBg"],xtf:["tag","tagFg"]};
function xCol(k,c){const [w,p]=XSW[k],o=w==="tag"?S.lab:EX()[w],b=w==="tag"?["tagBg","tagFg"]:["bg","fg"];o[p]=c.toUpperCase();if(p===b[0]&&isDark(o[b[0]])===isDark(o[b[1]]))o[b[1]]=isDark(o[b[0]])?"#FFFFFF":"#1C1B1A";save();
  Object.keys(XSW).filter(q=>XSW[q][0]===w).forEach(q=>$$("button[data-"+q+"]").forEach(e=>e.classList.toggle("on",e.dataset[q]===o[XSW[q][1]])));w==="tag"?tagAll():xDraw()}
document.addEventListener("click",e=>{if(!TEE()||S.step!==3)return;const t=e.target.closest("button");if(!t)return;const d=t.dataset,ok=()=>{e.stopPropagation();e.preventDefault();save()},x=S.step===3?EX():0;
  if(d.pack!=null){tShut=tEx=false;tGrp="";return}
  if(d.tpg){tGrp=d.tpg;const l=PG_(it()).find(q=>q[0]===tGrp)[2];if(!l.includes(S.pack)){tLast[grpOf(S.pack)]=S.pack;S.pack=tLast[tGrp]||l[0];tShut=tEx=false;bxTab=(SVX.K[S.pack]||{}).col===0?"g":"p";bxInk()}ok();rPack();foot();return}if(d.xex!=null){ok();const i=t.closest("article").querySelector(".t-xb");i.hidden=!i.hidden;t.classList.toggle("on",!i.hidden);return}if(d.tshut!=null){tEx=d.tshut==="ex";if(!tEx)tShut=d.tshut==="1";ok();tSee();if(!tEx)bxDraw();return}
  if(d.xtis!=null){x.tis=d.xtis;ok();rExtras();return}if(d.xmsg!=null){x.msg.text=T(MSGS[+d.xmsg]);ok();$("#t-msg").value=x.msg.text;xDraw();return}if(d.xfont){x.msg.font=d.xfont;ok();rExtras();return}
  if(d.xshape){x.st.shape=d.xshape;ok();rExtras();return}if(d.xfin){x.st.fin=d.xfin;if(d.xfin==="gold"||d.xfin==="clear")x.st.fg="#1C1B1A";ok();rExtras();return}
  if(d.tgs){const k=TP["tag-"+d.tgs],was=TP["tag-"+tagOf()[0]];S.lab.tagSt=d.tgs;if(k.dark)S.lab.tagFg="#FFFFFF";else if(was.dark||k.col===0)S.lab.tagFg=k.col!==0&&isDark(S.lab.tagBg)?"#FFFFFF":"#1C1B1A";ok();tagRe();return}if(d.tgf){S.box.font=d.tgf;ok();$$("[data-tgf]").forEach(b=>b.classList.toggle("on",b===t));tagAll();return}
  const k=Object.keys(XSW).find(q=>d[q]);if(k){ok();xCol(k,d[k])}
},true);
let xT=0;const later=f=>{clearTimeout(xT);xT=setTimeout(f,120)};
document.addEventListener("input",e=>{if(!TEE()||S.step!==3)return;const t=e.target;if(t.id==="t-msg"){EX().msg.text=t.value;save();later(xDraw)}else if(t.id==="t-tb"){S.lab.brand=t.value;const b=$("#sv-lb");if(b)b.value=t.value;save();later(()=>{tagAll();teeLab()})}else if(t.id==="sv-lb"){const b=$("#t-tb");if(b)b.value=t.value;later(tagAll)}else if(t.id==="sv-tt")later(tagAll);else if(/^bx-[tn]$/.test(t.id))later(xDraw);
  else{const k=Object.keys(XSW).find(q=>t.hasAttribute&&t.hasAttribute("data-"+q+"-own"));if(k){clearTimeout(xT);xT=setTimeout(()=>xCol(k,t.value),60)}}});
document.addEventListener("change",e=>{if(!TEE()||S.step!==3)return;const t=e.target,k=t.dataset&&t.dataset.xon;if(!k)return;EX()[k].on=t.checked;save();rExtras();const n=$(`[data-xon="${k}"]`);if(n)n.focus()});
TEE_T.tpDraw=tpDraw;
