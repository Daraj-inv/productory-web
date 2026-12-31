/* ===================================================================================================
   TEXT AND NAMES in one tool (T-shirt trial): the words, ready styles, fonts and name frames.
   A style is drawn, not a picture: it follows the words, the colour and the size, and prints sharp.
   =================================================================================================== */
const TX={tab:"s",st:0,fA:"",fL:""};
/* fonts: [family, weights for the link]. Only the letters that are on the screen are really downloaded */
const TFL=[["Simple|بسيطة",["Instrument Sans","Montserrat:700","Poppins:600","Oswald:600","Raleway:700","Space Mono:700"]],["Bold|عريضة",["Bebas Neue","Anton","Archivo Black","Bungee","Black Ops One","Bowlby One","Titan One"]],["Elegant|أنيقة",["Playfair Display:700","Cinzel:700","Abril Fatface","DM Serif Display","Cormorant Garamond:600","Italiana"]],["Handwriting|خط اليد",["Pacifico","Lobster","Great Vibes","Dancing Script:700","Sacramento","Caveat:700","Permanent Marker","Rock Salt"]],["Sport and street|رياضة وشارع",["Graduate","Bangers","Luckiest Guy","Rubik Wet Paint","UnifrakturCook:700","Special Elite"]],["Retro and games|ريترو وألعاب",["Righteous","Monoton","Fredoka:600","Press Start 2P","Orbitron:800","Audiowide"]]];
const TFA=[["Simple|بسيطة",["Cairo:800","Tajawal:700","Almarai:700","Alexandria:700","Noto Kufi Arabic:700","IBM Plex Sans Arabic:600"]],["Bold|عريضة",["Lalezar","Changa:800","Jomhuria","Rakkas","Baloo Bhaijaan 2:800","Rubik:800"]],["Classic|كلاسيكية",["Amiri:700","Aref Ruqaa:700","Scheherazade New:700","Lateef:700","Mirza:700","Markazi Text:700"]],["Calligraphy|خط عربي أصيل",["Reem Kufi:700","Noto Nastaliq Urdu:700","Gulzar","Katibeh","Qahiri","Ruwudu:700","Kufam:800"]],["Playful|مرحة",["Lemonada:700","Marhey:700","El Messiri:700","Vibes","Playpen Sans Arabic:700","Mada:900"]],["Special|مميزة",["Blaka","Blaka Hollow","Handjet:800","Rubik Wet Paint","Alkalami"]]].map(([g,l])=>[g,l.filter(f=>f!=="Rubik Wet Paint")]);
const fam=f=>f.split(":")[0],wtOf={};[...TFL,...TFA].forEach(g=>g[1].forEach(f=>{wtOf[fam(f)]=f.split(":")[1]||"normal"}));
const TFAR=new Set(TFA.flatMap(g=>g[1].map(fam)));
let txLink=0;function txFonts(){if(txLink)return;txLink=1;const l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?"+Object.keys(wtOf).sort().map(f=>"family="+f.replace(/ /g,"+")+(wtOf[f]!=="normal"?":wght@"+wtOf[f]:"")).join("&")+"&display=swap";txLink=new Promise(r=>{l.onload=l.onerror=()=>r()});document.head.append(l)}
const txReady=async f=>{txFonts();await txLink;const w=wtOf[f]||"normal";await Promise.race([document.fonts.load(`${w==="normal"?400:w} 40px "${f}"`,"Aa بسم").catch(()=>{}),new Promise(r=>setTimeout(r,6000))]);if(!txReady[f]){txReady[f]=1;fabric.util.clearFabricFontCache(f)}};

/* ---------- how a style is drawn. Sizes are in hundredths of the letter size. C the colour, D darker, L lighter, W what reads on it ---------- */
const mixC=(c,t,k)=>{const h=s=>(String(s).match(/^#?(\w\w)(\w\w)(\w\w)/)||[0,"1c","1b","1a"]).slice(1).map(v=>parseInt(v,16)),a=h(c),b=h(t);return "#"+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,"0")).join("")};
const K_="#1C1B1A",run=(n,f)=>Array.from({length:n},(_,i)=>f(i));
/* one layer: [x, y, fill, line colour, line width, more] */
const FXD={
 shade:{L:c=>[[4.5,4.5,mixC(c.C,c.W,.62)],[0,0,c.C]]},
 out:{L:c=>[[0,0,null,c.C,3.2,{hollow:1}]]},
 off:{L:c=>[[5,5,mixC(c.C,"#ffffff",.25)],[0,0,null,K_,2.4,{hollow:1}]]},
 coll:{p:9,L:c=>[[0,0,c.C,c.C,17],[0,0,"#FFFFFF","#FFFFFF",9.5],[0,0,c.C]]},
 block:{p:7,m:1.12,L:c=>[...run(12,i=>[12-i-5,12-i-4,c.D]),[-5,-4,c.C,mixC(c.C,"#ffffff",.55),1.6]]},
 comic:{p:9,m:1.1,L:c=>[[6,7,K_,K_,16],[0,0,K_,K_,17],[0,0,"#FFFFFF","#FFFFFF",9],[0,0,c.C]]},
 retro:{p:7,m:1.1,L:c=>[[9,9,"#2A6F77"],[6,6,"#F2B134"],[3,3,"#E4572E"],[-1,-1,c.C]]},
 metal:{p:3,L:c=>[[2.5,3,"rgba(0,0,0,.28)"],[0,0,c.D,c.D,4.5],[0,0,{g:[[0,mixC(c.C,"#ffffff",.75)],[.38,c.C],[.5,c.D],[.56,mixC(c.C,"#ffffff",.8)],[.78,c.C],[1,c.D]]}]]},
 neon:{p:12,m:1.15,L:c=>[[0,0,c.C,c.C,5,{blur:26}],[0,0,c.C,c.C,5,{blur:12}],[0,0,mixC(c.C,"#ffffff",.82)]]},
 split:{L:c=>[[0,0,{g:[[0,c.C],[.53,c.C],[.531,mixC(c.C,c.W,.45)],[1,mixC(c.C,c.W,.45)]]}]]},
 fade:{L:c=>[[0,0,{g:[[0,"#FFB23E"],[.5,c.C],[1,"#A3195B"]]}]]},
 glitch:{p:4,L:c=>[[-3.5,-1,"#00B8C4"],[3.5,1,"#FF2D55"],[0,0,c.C]]},
 stitch:{p:9,L:c=>[[0,0,c.C,c.C,17],[0,0,c.W,c.W,1.8,{dash:[6,4]}],[0,0,c.C,c.C,.6]],a:1},
 rep:{m:2.75,L:c=>[[0,-88,null,c.C,1.8,{hollow:1}],[0,88,null,c.C,1.8,{hollow:1}],[0,0,c.C]]},
 mark:{p:16,m:1.1,pre:(g,w,h,c)=>{g.fillStyle=c.C;g.beginPath();g.moveTo(-w/2,-h*.42);g.lineTo(w/2-h*.06,-h*.47);g.lineTo(w/2,h*.43);g.lineTo(-w/2+h*.05,h*.47);g.fill()},L:c=>[[0,0,c.W]]},
 pill:{p:32,m:1.12,pre:(g,w,h,c)=>{g.fillStyle=c.C;g.beginPath();g.roundRect(-w/2,-h/2,w,h,h/2);g.fill();g.strokeStyle=c.W;g.lineWidth=h*.018;g.beginPath();g.roundRect(-w/2+h*.07,-h/2+h*.07,w-h*.14,h*.86,h*.43);g.stroke()},L:c=>[[0,0,c.W]]},
 stamp:{p:24,m:1.35,pre:(g,w,h,c,f)=>{g.strokeStyle=c.C;g.lineWidth=f*.055;g.strokeRect(-w/2+f*.03,-h/2+f*.03,w-f*.06,h-f*.06);g.lineWidth=f*.018;g.strokeRect(-w/2+f*.12,-h/2+f*.12,w-f*.24,h-f*.24)},L:c=>[[0,0,c.C]]},
 lines:{p:6,m:1.45,pre:(g,w,h,c,f)=>{g.fillStyle=c.C;[-1,1].forEach(s=>{g.fillRect(-w/2,s*h*.46-f*.01,w,f*.022);g.save();g.translate(0,s*h*.46);g.rotate(Math.PI/4);g.fillRect(-f*.06,-f*.06,f*.12,f*.12);g.restore()})},L:c=>[[0,0,c.C]]},
 tail:{p:4,m:1.35,up:12,pre:(g,w,h,c,f)=>{const y=h*.36;g.fillStyle=c.C;g.beginPath();g.moveTo(-w*.46,y+f*.1);g.bezierCurveTo(-w*.15,y-f*.04,w*.2,y-f*.06,w*.5,y-f*.13);g.bezierCurveTo(w*.3,y+f*.03,-w*.05,y+f*.02,-w*.46,y+f*.1);g.fill()},L:c=>[[0,0,c.C]]},
 arch:{m:1.5,w:t=>[(t*t-.5)*.5,1],L:c=>[[0,0,c.C]]},
 archc:{p:8,m:1.55,w:t=>[(t*t-.5)*.5,1],L:c=>[[0,0,c.C,c.C,15],[0,0,"#FFFFFF","#FFFFFF",8],[0,0,c.C]]},
 smile:{m:1.5,w:t=>[(.5-t*t)*.5,1],L:c=>[[0,0,c.C]]},
 wave:{m:1.4,w:t=>[Math.sin(t*Math.PI)*.2,1],L:c=>[[0,0,c.C]]},
 bulge:{m:1.55,w:t=>[0,.85+(1-t*t)*.65],L:c=>[[0,0,c.C]]},
 pinch:{m:1.4,w:t=>[0,.72+t*t*.65],L:c=>[[0,0,c.C]]},
 rise:{p:6,m:1.55,w:t=>[-t*.25,1],L:c=>[...run(8,i=>[8-i-3,8-i-3,c.D]),[-3,-3,c.C]]}};
/* the ready styles: name, Latin font, Arabic font, drawing, colour, more */
const TS=[["Simple|بسيط","Instrument Sans","Cairo","","",{b:1}],["Poster|ملصق","Anton","Lalezar","",""],["College|جامعي","Graduate","Changa","coll","#A8231A"],["3D block|بارز","Bungee","Lalezar","block","#E8452C"],["Arch|قوس","Bebas Neue","Lalezar","arch",""],["Gold|ذهبي","Cinzel","Amiri","metal","#C8982F"],["Retro|ريترو","Pacifico","Lemonada","retro","#8E2A3B"],["Outline|مفرّغ","Archivo Black","Changa","out",""],["Handwriting|خط اليد","Great Vibes","Aref Ruqaa","",""],["Comic|كوميكس","Bangers","Lalezar","comic","#F2B21B"],["Signature|توقيع","Lobster","Rakkas","tail",""],["Stamp|ختم","Space Mono","Noto Kufi Arabic","stamp","#A8231A"],["Neon|نيون","Righteous","Marhey","neon","#FF3D7F"],["Repeat|مكرر","Anton","Changa","rep",""],["Label|شريط","Archivo Black","Cairo","mark",""],["Chrome|كروم","Black Ops One","Rakkas","metal","#8F9BA8"],["Wave|موجة","Luckiest Guy","Baloo Bhaijaan 2","wave","#2F57B8"],["Bulge|منتفخ","Anton","Lalezar","bulge",""],["College arch|جامعي مقوّس","Graduate","Changa","archc","#26345E"],["Elegant|أنيق","Playfair Display","Reem Kufi","lines",""],["Stitched|مخيّط","Fredoka","Lemonada","stitch","#26345E"],["Glitch|تشويش","Orbitron","Handjet","glitch",""],["Rising|صاعد","Bangers","Rakkas","rise","#E8452C"],["Offset|ظل ملوّن","Bowlby One","Lalezar","off","#F2B21B"],["Sunset|غروب","Righteous","Marhey","fade","#F0533A"],["Two tones|لونان","Oswald","Alexandria","split","#2F5240"],["Gothic|قوطي","UnifrakturCook","Blaka","",""],["Badge|شارة","Bebas Neue","Cairo","pill","#26345E"],["Shadow|ظل","Montserrat","Tajawal","shade",""],["Smile|قوس مقلوب","Titan One","Lalezar","smile","#C92A0F"],["Pinched|مضغوط","Anton","Changa","pinch",""],["Pixel|بكسل","Press Start 2P","Handjet","",""]];
{const F=fabric.Text.prototype,rt=F._renderText,ch=F.calcTextHeight,cw=F.calcTextWidth;
  F.calcTextHeight=function(){const h=ch.call(this),x=FXD[this.fx];return x?h*(x.m||1):h};
  F.calcTextWidth=function(){const w=cw.call(this),x=FXD[this.fx];return x?w+(x.p||0)*this.fontSize/50:w};
  /* Arabic letters join, so the width of a line is measured whole, not letter by letter */
  const ml=F.measureLine;let mc=null;F.measureLine=function(i){const r=ml.call(this,i);if(!TEE()||this.charSpacing||!this._textLines[i])return r;const s=this._textLines[i].join("");if(!isAr(s))return r;mc=mc||document.createElement("canvas").getContext("2d");mc.font=this._getFontDeclaration();const m=mc.measureText(s);r.width=Math.max(m.width,m.actualBoundingBoxLeft+m.actualBoundingBoxRight);return r};
  const layer=function(t,g,[x,y,f,s,w,o]){const k=t.fontSize/100,q={fill:t.fill,stroke:t.stroke,strokeWidth:t.strokeWidth,paintFirst:t.paintFirst,styles:t.styles,strokeDashArray:t.strokeDashArray,strokeLineJoin:t.strokeLineJoin},own=f===t.fill;o=o||{};g.save();g.translate(x*k,y*k);
    const h0=ch.call(t);if(f&&f.g){const st=f.g;const Y=-t.height/2;f={offsetX:t.width/2,offsetY:t.height/2,toLive:c=>{const v=c.createLinearGradient(0,Y,0,Y+h0);st.forEach(([a,b])=>v.addColorStop(a,b));return v}}}
    if(o.blur){const m=g.getTransform();g.shadowColor=t.fill;g.shadowBlur=o.blur*k*Math.hypot(m.a,m.b)}
    Object.assign(t,{fill:f||"",stroke:s||"",strokeWidth:s?w*k:0,paintFirst:"stroke",strokeDashArray:o.dash?o.dash.map(v=>v*k):null,strokeLineJoin:"round"});if(!own)t.styles={};
    t._setFillStyles(g,t);t._setStrokeStyles(g,t);
    /* an empty letter: the line, minus everything inside it. So the joins of Arabic letters do not show */
    if(o.hollow){t.strokeWidth*=2;t._setStrokeStyles(g,t);rt.call(t,g);g.globalCompositeOperation="destination-out";t.fill="#000";t.stroke="";t.strokeWidth=0;t._setFillStyles(g,t);rt.call(t,g)}else rt.call(t,g);
    Object.assign(t,q);g.restore()};
  const off=(t,g,W,H,draw)=>{const m=g.getTransform(),s=Math.min(6,Math.max(.4,Math.hypot(m.a,m.b)),4000/W),c=document.createElement("canvas");c.width=Math.ceil(W*s);c.height=Math.ceil(H*s);const q=c.getContext("2d");q.setTransform(s,0,0,s,c.width/2,c.height/2);draw(q);return [c,s]};
  F._renderText=function(g){const x=FXD[this.fx];if(!x)return rt.call(this,g);const C=typeof this.fill==="string"&&this.fill[0]==="#"?this.fill:K_,lum=lumOf(C),c={C:this.fill,D:mixC(C,"#000000",.5),L:mixC(C,"#ffffff",.5),W:lum>.55?K_:"#FFFFFF"},f=this.fontSize,H=this.height,W=this.width,h0=ch.call(this),t=this,all=x.L(c);
    /* fabric starts at the top of the box; the box is taller than the words */
    const words=q=>{q.save();q.translate(0,(H-h0)/2-(x.up||0)*f/100);all.forEach(l=>{if(l[5]&&l[5].hollow){const [cv]=off(t,q,W+f,H*2+f,z=>layer(t,z,l));q.drawImage(cv,-(W+f)/2,-(H*2+f)/2,W+f,H*2+f)}else layer(t,q,l)});q.restore()};
    if(!x.w){if(x.pre){g.save();g.shadowColor="transparent";x.pre(g,W,H,c,f);g.restore()}return words(g)}
    /* bent words: drawn flat once, then bent one thin column at a time, and kept until something changes */
    const m=g.getTransform(),z=Math.min(8,Math.max(1,Math.pow(1.5,Math.ceil(Math.log(Math.hypot(m.a,m.b)*1.5)/Math.log(1.5)))),3600/W),key=[this.text,this.fontFamily,this.fontWeight,this.fx,this.fill,JSON.stringify(this.styles),W,H,z].join("|");
    if(this._wk!==key){const Ho=h0*1.6,q0=document.createElement("canvas").getContext("2d");q0.setTransform(z,0,0,z,0,0);const [cv,s]=off(t,q0,W,Ho,q=>words(q)),r=document.createElement("canvas"),R=H*1.25;r.width=cv.width;r.height=Math.ceil(R*s);const q=r.getContext("2d");for(let i=0;i<cv.width;i++){const [dy,k]=x.w((i+.5)/cv.width*2-1);q.drawImage(cv,i,0,1,cv.height,i,r.height/2+(dy*h0-Ho*k/2)*s,1,Ho*k*s)}this._wc=r;this._wk=key;this._wR=R}
    g.drawImage(this._wc,-W/2,-this._wR/2,W,this._wR)}}

/* ---------- which look the next words get ---------- */
const txOpts=(t,st)=>{const s=TS[st==null?TX.st:st],A=isAr(t||""),own=st==null?(A?TX.fA:TX.fL):"",f=own||s[A?2:1],o={fontFamily:f,fontWeight:s[5]&&!own?"700":wtOf[f]==="normal"?"normal":String(wtOf[f]||"normal"),fx:s[3],sty:st==null?TX.st:st,stroke:null,strokeWidth:0,shadow:null,charSpacing:0};if(s[4])o.fill=s[4];if(st==null&&tcol)o.fill=tcol;return o};
teeFont=t=>txOpts(t).fontFamily;teeSty=t=>txOpts(t);
O_.fontReady=fontReady;fontReady=f=>wtOf[f]?txReady(f):O_.fontReady(f);
const txSel=()=>{const o=sel();return o&&o.kind==="text"?o:o&&o.kind==="name"&&/text/.test(o.type)?o:o?null:txLive()};
/* a taller style must not climb out of the print place */
const inFrame=o=>{const F=frame(areaById(o.area),sp0),t=F.ang*Math.PI/180,c=o.getCenterPoint(),dx=c.x-F.x,dy=c.y-F.y,tn=turned(o,F),w=(tn?o.getScaledHeight():o.getScaledWidth()),h=(tn?o.getScaledWidth():o.getScaledHeight()),mx=Math.max(0,(F.w*F.u-w)/2),my=Math.max(0,(F.h*F.u-h)/2),x=clamp(dx*Math.cos(t)+dy*Math.sin(t),-mx,mx),y=clamp(-dx*Math.sin(t)+dy*Math.cos(t),-my,my);o.setPositionByOrigin(new fabric.Point(F.x+x*Math.cos(t)-y*Math.sin(t),F.y+x*Math.sin(t)+y*Math.cos(t)),"center","center");o.setCoords()};
const txWords=()=>{const i=$("#sv-tx"),o=sel(),l=txSel();return (i&&i.value.trim())||(l&&l.text)||(o&&o.nm&&o.nm.t)||""};
O_.reText=reText;reText=async function(){if(!TEE())return O_.reText();const o=txSel();if(!o)return;const s=Object.assign({fill:tcol||autoCol(),paintFirst:"fill"},txOpts(o.text));await txReady(s.fontFamily);const m=q=>(FXD[q]||{}).m||1,k=m(s.fx)/m(o.fx);if(o.hMax)o.hMax*=k;o.au=!tcol&&!TS[TX.st][4]?1:0;o.styles={};o.set(s);o.fx=s.fx;o.sty=s.sty;o.initDimensions();refit(o);refitTee(o);inFrame(o);redraw();commit();side()};
O_.txBtn=txBtn;txBtn=()=>{O_.txBtn();const b=$(".tx-a");if(b)b.hidden=!txLive()};
/* a frame becomes plain words, or plain words go into a frame: never two of the same */
function txOut(o){const l=live[areaById(o.area).v];l.splice(l.indexOf(o),1);swapping=true;fc.remove(o);swapping=false;if(o===txNow)txNow=null}
async function txStyle(i){TX.st=i;TX.fA=TX.fL="";tcol="";const o=sel(),t=txWords();txMark();if(o&&o.nm){const w=o.nm.t;S.area=o.area;txOut(o);await txPut(w);return}if(txSel()){await reText();return}if(t)await typeText();else await txDemo()}
async function txFont(f){const A=TFAR.has(f),o=sel(),t=txWords();if(t&&isAr(t)!==A&&!/^(Rubik|Handjet)$/.test(f))toast(T(isAr(t)?"This font has no Arabic letters.":"This font has no English letters."));TX[A?"fA":"fL"]=f;txMark();if(o&&o.nm){await txReady(f);nmSet(o,{f});return}if(txSel()){await reText();return}if(t)await typeText();else await txDemo()}
/* nothing is typed yet: a sample word shows what the press does, ready to be changed */
async function txDemo(){const i=$("#sv-tx");if(!i)return;i.value=ar()?"اكتب هنا":"Your text";await typeText();i.focus();i.select()}
async function txPut(w){const i=$("#sv-tx");if(i)i.value=w;await typeText()}
async function txFrame(key){const o=sel(),w=(txWords()||nDemo()).split("\n")[0].slice(0,24);nameTx=w;const i=$("#sv-tx");if(i&&!i.value.trim())i.value=w;const l=txSel();if(l&&!(o&&o.nm)){S.area=l.area;txOut(l);guides()}await addFrame(key);txMark()}
const txMark=()=>{$$("[data-txs]").forEach(b=>b.classList.toggle("on",+b.dataset.txs===TX.st));const o=sel(),t=txWords(),f=o&&o.nm?o.nm.f:t||TX.fA||TX.fL?txOpts(t||(ar()?"ب":"b")).fontFamily:"";$$("[data-txf]").forEach(b=>b.classList.toggle("on",b.dataset.txf===f));$$("[data-frame]").forEach(b=>b.classList.toggle("on",!!(o&&o.nm&&o.nm.k===b.dataset.frame)))};
/* the little picture of a style is drawn with the same code as the print */
async function txTile(b,run_){const i=+b.dataset.txs,t=(txWords().split("\n")[0]||(ar()?"اكتب هنا":"Text")).slice(0,16),o=txOpts(t,i);await txReady(o.fontFamily);if(run_!==txPics.n||!b.isConnected)return;const c=$("canvas",b),g=c.getContext("2d"),W=c.width,H=c.height,x=new fabric.Text(t,Object.assign({fontSize:80,textAlign:"center",fill:tcol||autoCol(),originX:"center",originY:"center",left:W/2,top:H/2,objectCaching:false},o,tcol?{fill:tcol}:{})),k=Math.min(W*.86/x.width,H*.8/x.height,1.5);x.set({scaleX:k,scaleY:k});g.clearRect(0,0,W,H);x.render(g);b.classList.remove("wait")}
async function txPics(){const run_=txPics.n=(txPics.n||0)+1,e=$("#t-tx");if(!e)return;if(TX.tab==="f")return nmPics();if(TX.tab==="s"){for(const b of $$("[data-txs]",e)){if(run_!==txPics.n)return;txTile(b,run_);await new Promise(r=>setTimeout(r,8))}return}
  const t=(txWords().split("\n")[0]||"").slice(0,16),A=t?isAr(t):ar();$$("[data-txf] b",e).forEach(q=>{q.textContent=t||(A?"اكتب هنا":"Text");q.style.fontSize=""});const fit=()=>$$("[data-txf] b",e).forEach(q=>{if(q.scrollWidth>q.clientWidth+1){const z=parseFloat(getComputedStyle(q).fontSize);q.style.fontSize=Math.max(9,Math.floor(z*q.clientWidth/q.scrollWidth*.96))+"px"}});fit();txLink&&txLink.then(()=>document.fonts.ready).then(fit);[700,2000].forEach(ms=>setTimeout(()=>run_===txPics.n&&fit(),ms))}
const two=s=>s.split("|")[ar()?1:0];
function txTab(){const e=$("#t-tx");if(!e)return;const t=txWords(),A=t?isAr(t):ar(),tc=S.aop?"#EDF1F3":S.col;$$("[data-txt]").forEach(b=>{const on=b.dataset.txt===TX.tab;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});TX.A=A;
  e.innerHTML=TX.tab==="s"?`<div class="tx-g" style="--tc:${tc}">${TS.map((s,i)=>`<button type="button" data-txs="${i}" class="wait"><canvas width="300" height="150" aria-hidden="true"></canvas><small>${esc(two(s[0]))}</small></button>`).join("")}</div>`
   :TX.tab==="t"?(A?TFA:TFL).map(([g,l])=>`<h3>${esc(two(g))}</h3><div class="tx-f">${l.map(fam).map(f=>`<button type="button" data-txf="${f}" data-noi18n aria-label="${esc(f)}" title="${esc(f)}"><b dir="auto" data-noi18n style="font-family:'${f}',Cairo;font-weight:${wtOf[f]==="normal"?400:wtOf[f]}"></b></button>`).join("")}</div>`).join("")+`<p class="sv-note">${esc(T(A?"Type in English to see the English fonts.":"Type in Arabic to see the Arabic fonts."))}</p>`
   :`<p class="sv-note">${esc(T("Your name or word goes inside the frame."))}</p><div class="t-fr" id="t-fr" style="--tc:${tc}">${nfs().map(d=>`<button type="button" data-frame="${d.key}" class="wait" aria-label="${esc(T("Frame"))}"><canvas width="320" height="240"></canvas></button>`).join("")}</div><p class="sv-note">${esc(T("Team order? Add a list of names at the Sizes step. We print each name on its own piece."))}</p>`;txMark();txPics()}
const TXI=[["Made in Egypt","Good vibes only","Dream big","Stay humble","Cairo nights","Est. 2026","Team spirit","Family reunion"],["يلا بينا","صنع في مصر","خليك طبيعي","أهل الخير","أم الدنيا","أحلى أيام","فريق واحد","لمّة العيلة"]];
function textPanel(p){txFonts();const o=sel(),l=txLive(),v=o&&o.nm?o.nm.t:o&&o.kind==="text"?o.text:l?l.text:"",I=ar()?[...TXI[1].slice(0,5),...TXI[0].slice(0,3)]:[...TXI[0].slice(0,6),...TXI[1].slice(0,2)];if(o&&o.kind==="text")txNow=o;
  p.innerHTML=`<h2>${esc(T("Text and names"))}</h2><label class="sv-lab" for="sv-tx">${esc(T("Write a word, a sentence or a name"))}</label><textarea id="sv-tx" rows="1" dir="${v?"auto":ar()?"rtl":"ltr"}" placeholder="${esc(T("e.g. Laila"))}">${esc(v)}</textarea>
   <div class="tx-i">${I.map(i=>`<button type="button" data-idea="${esc(i)}" dir="auto" data-noi18n>${esc(i)}</button>`).join("")}</div><button type="button" class="sv-btn ghost wide tx-a" data-act="addtext"${l?"":" hidden"}>${esc(T(l?"Add another text":"Add text"))}</button>
   <div class="tx-c">${swatches("tcol",tcol||autoCol())}</div>
   <div class="tx-t" role="tablist">${[["s","Styles"],["t","Fonts"],["f","Frames"]].map(([k,n])=>`<button type="button" role="tab" data-txt="${k}">${esc(T(n))}</button>`).join("")}</div><div id="t-tx"></div>`;txTab()}
document.addEventListener("click",e=>{if(!TEE()||S.step!==1)return;const t=e.target.closest("button");if(!t)return;const d=t.dataset,stop=()=>{e.stopPropagation();e.preventDefault()};
  if(d.txt){stop();TX.tab=d.txt;txTab()}
  else if(d.txs){stop();txStyle(+d.txs)}
  else if(d.txf){stop();txFont(d.txf)}
  else if(d.frame){stop();txFrame(d.frame)}
  else if(d.idea&&$("#t-tx")){stop();const i=$("#sv-tx"),o=sel();i.value=d.idea;if(o&&o.nm){nmSet(o,{t:d.idea.slice(0,24)});txPics();return}typeText().then(()=>{if(TX.A!==isAr(d.idea))txTab();else txPics()})}
  else if(d.tcol){const o=sel();tcol=d.tcol;if(o&&o.nm){stop();$$("[data-tcol]").forEach(b=>b.classList.toggle("on",b===t));nmSet(o,{c:d.tcol})}setTimeout(()=>TX.tab==="s"&&txPics(),60)}},true);
document.addEventListener("input",e=>{if(!TEE()||e.target.id!=="sv-tx"||!$("#t-tx"))return;const o=sel(),v=e.target.value;clearTimeout(txPics.t);txPics.t=setTimeout(()=>{const w=v.trim();if(w&&isAr(w)!==TX.A)txTab();else txPics()},260);if(o&&o.nm){e.stopImmediatePropagation();clearTimeout(nmSet.t);nmSet.t=setTimeout(()=>{const w=v.trim().split("\n")[0].slice(0,24);if(w)nmSet(o,{t:w})},240)}},true);
