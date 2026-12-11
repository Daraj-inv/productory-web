/* Ready Catalogue v3: one simple journey.
   Home (4 groups, 18 industries) > industry > product type > product page with up to 5 simple picture options,
   design, quantity, sample or order, delivery > request (sign-in later). Data: cat3-data.js (window.PT_C3). */
(()=>{
const D=window.PT_C3,PP=window.PT_PRICES,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const T=s=>window.PT?window.PT(s):s;
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm=s=>String(s).toLowerCase().normalize("NFKD").replace(/[̀-ًͯ-ٟ]/g,"").replace(/[إأآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي");
const mny=n=>window.PTC?window.PTC.money(n):"EGP "+Math.round(n).toLocaleString("en-US");
const toast=t=>{const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),2600)};
const QNOTE=()=>T("Final price depends on your options (fabric, quantity, method). You can receive up to {0} quotes for the same product.").replace("{0}",PP?PP.quotes:5);
const APP=["APP_TOP","APP_BOTTOM","UNIFORM","WORKWEAR"],RECIPE=["COSM","FRAG","SOAP","AMENITY","CLEAN","CANDLE"];
const IND=["TILE","STONE","ALU","SANIT","PAINT","BUILD_BASIC","ELEC","CABLE","APPLIANCE","METAL_PART","PLASTIC_PART","MED","MEDEQ","FABRIC","SIGN"];
const UNIT={piece:"pieces",pair:"pairs",pack:"packs",box:"boxes",metre:"metres",litre:"litres","m²":"m²"};
const UNIT1={piece:"per piece",pair:"per pair",pack:"per pack",box:"per box",metre:"per metre",litre:"per litre","m²":"per m²"};

/* ---------- thumbnails (lazy bundles per industry) ---------- */
const CIL={};
function need(ind){const f=D.ci&&D.ci[ind];if(!f)return Promise.resolve();if(CIL[f])return CIL[f];
  CIL[f]=new Promise(r=>{const s=document.createElement("script");s.src=f;s.async=true;s.onload=r;s.onerror=r;document.body.appendChild(s)});return CIL[f]}
function paint(){const M=window.PT_CIMG||{};$$("img[data-k]").forEach(im=>{const s=M[im.dataset.k];if(s&&im.getAttribute("src")!==s){im.src=s;im.classList.add("on")}})}
window.addEventListener("pt:cimg",paint);
const thumb=p=>p.r?`src="img/ts/${esc(p.r.c)}.webp" class="on"`:`data-k="${esc(p.k)}"`;

/* ---------- products ---------- */
const ALL=[];
D.cats.forEach((c,ci)=>c.subs.forEach((s,si)=>{
  (s.rich||[]).forEach(r=>ALL.push({ci,si,id:"tee-"+r.c,n:r.n,g:r.g,des:1,r,t:s.t,key:"r:"+r.c}));
  Object.entries(s.ph).forEach(([n,a])=>ALL.push({ci,si,id:a[0],n,g:a[1],des:a[2],back:a[3],k:a[4]+"|"+n,t:s.t,key:n}))}));
const bySub=(ci,si)=>ALL.filter(p=>p.ci===ci&&p.si===si);
const findP=(ci,si,key)=>ALL.find(p=>p.ci===ci&&p.si===si&&p.key===key);
function teeType(r){return r.c==="k4"?"baby":r.g==="Kids"?"kids":/polo/i.test(r.n)?"polo":/tank/i.test(r.n)?"tank":/long sleeve|3\/4|mock neck/i.test(r.n)?"long":"tee"}
function from(p){if(!PP)return null;if(p.r)return [PP.base[teeType(p.r)][2],"piece"];return PP.from[p.t]||null}
function fromHtml(p){const f=from(p);if(!f)return "";return `<span class="c3-from"><small>${esc(T("From"))}</small> <b data-noi18n>${esc(mny(f[0]))}</b> <small>${esc(T(UNIT1[f[1]]||"per piece"))}</small></span>`}

/* ---------- simple options per product ---------- */
const COLS=[["White","#FFFFFF"],["Off-white","#F3EFE6"],["Black","#1B1B1F"],["Navy","#1F2A44"],["Grey","#9AA0A6"],["Beige","#D8C3A5"],["Olive","#6B7046"],["Burgundy","#6D1F2F"],["Sky blue","#9CC7E8"],["Pink","#F2B8C6"],["Red","#C8282E"],["Green","#2E6B4A"]];
const CCOLS=[["Clear","#EEF3F6"],["Frosted","#DCE3E8"],["White","#FFFFFF"],["Amber","#A0612A"],["Black","#1B1B1F"],["Gold","#C9A24B"]];
const st=(n,d,f)=>({n,d,img:"img/studio/"+f+".webp"});
const kp=(n,d,k,i)=>({n,d,k,i});
const FAB={
 knit:[st("Cotton","Soft and breathable, for every day","cotton"),st("Combed cotton","Smoother and stronger","combed-cotton"),st("Egyptian cotton","Premium long fibre, very soft","egyptian-cotton"),st("Cotton and polyester","Keeps its shape, fewer wrinkles","cotton-poly"),st("Polyester","Light and dries fast, for sport","polyester")],
 sweat:[kp("French terry","Soft loops inside, light and warm","Fabrics & trims|French terry","Clothing"),kp("Fleece","Brushed inside, very warm","Fabrics & trims|Fleece","Clothing"),st("Cotton and polyester","Keeps its shape, fewer wrinkles","cotton-poly")],
 shirt:[kp("Cotton poplin","Smooth and crisp, for formal shirts","Fabrics & trims|Cotton poplin","Clothing"),kp("Oxford cloth","Soft texture, smart and casual","Fabrics & trims|Oxford cloth","Clothing"),kp("Linen","Cool and light for hot days","Fabrics & trims|Linen","Clothing"),kp("Denim","Strong cotton with a classic look","Fabrics & trims|Denim","Clothing"),kp("Satin","Smooth with a soft shine","Fabrics & trims|Polyester satin","Clothing")],
 flow:[kp("Crepe","Flowing and does not crease easily","Fabrics & trims|Crepe","Clothing"),kp("Chiffon","Light and sheer","Fabrics & trims|Chiffon","Clothing"),kp("Linen","Cool and light for hot days","Fabrics & trims|Linen","Clothing"),kp("Satin","Smooth with a soft shine","Fabrics & trims|Polyester satin","Clothing"),kp("Cotton voile","Fine, soft cotton","Fabrics & trims|Cotton voile","Clothing"),kp("Jacquard","Pattern woven into the fabric","Fabrics & trims|Jacquard","Clothing")],
 jacket:[kp("Cotton twill","Strong and smart","Fabrics & trims|Cotton twill","Clothing"),kp("Denim","Strong cotton with a classic look","Fabrics & trims|Denim","Clothing"),kp("Fleece","Brushed inside, very warm","Fabrics & trims|Fleece","Clothing"),kp("Cotton canvas","Thick and tough","Fabrics & trims|Cotton canvas","Clothing")],
 uniform:[kp("Cotton and polyester","Easy care, keeps colour after many washes","Fabrics & trims|Poly cotton","Clothing"),kp("Cotton twill","Strong and smart","Fabrics & trims|Cotton twill","Clothing"),kp("Cotton poplin","Smooth and crisp, for formal shirts","Fabrics & trims|Cotton poplin","Clothing"),kp("Oxford cloth","Soft texture, smart and casual","Fabrics & trims|Oxford cloth","Clothing")],
 work:[kp("Cotton twill","Strong and smart","Fabrics & trims|Cotton twill","Clothing"),kp("Cotton canvas","Thick and tough","Fabrics & trims|Cotton canvas","Clothing"),kp("Cotton and polyester","Easy care, keeps colour after many washes","Fabrics & trims|Poly cotton","Clothing"),kp("Fire resistant fabric","For welding and hot work","Fabrics & trims|Flame retardant fabric","Clothing")],
 sleep:[st("Cotton","Soft and breathable, for every day","cotton"),st("Modal","Silky soft and cool","modal"),kp("Satin","Smooth with a soft shine","Fabrics & trims|Polyester satin","Clothing"),kp("Waffle knit","Textured, light and absorbent","Fabrics & trims|Waffle knit","Clothing")],
 sport:[st("Polyester","Light and dries fast, for sport","polyester"),st("Cotton and polyester","Keeps its shape, fewer wrinkles","cotton-poly"),st("Pique","Textured knit used for polo shirts","pique")],
 home:[kp("Cotton sateen","Smooth with a soft shine","Fabrics & trims|Cotton sateen","Clothing"),kp("Cotton muslin","Light, airy and soft","Fabrics & trims|Cotton muslin","Clothing"),kp("Terry towelling","Thick loops that absorb water","Fabrics & trims|Terry towelling","Clothing"),kp("Waffle knit","Textured, light and absorbent","Fabrics & trims|Waffle knit","Clothing"),kp("Linen","Cool and light for hot days","Fabrics & trims|Linen","Clothing"),kp("Velvet","Rich and soft to touch","Fabrics & trims|Velvet","Clothing")]};
const NOTSURE={n:"Not sure, advise me",d:"Your account manager suggests the best choice"};
const LOGO_APP=[st("Embroidery","Stitched with thread, lasts for years","embroidery"),st("Screen print","Bright colours, best for 50 pieces or more","screen-print"),st("Full colour print","Photos and many colours, from 1 piece","dtf"),st("Woven patch","A sewn-on badge with your logo","woven-patch"),{n:"No logo",d:"Plain product"}];
const PACK_APP=[st("Clear polybag","Simple and low cost","pack-polybag"),st("Tissue wrap","Wrapped in tissue paper with a sticker","pack-tissue"),kp("Printed mailer box","A box with your brand, ready to post","Boxes|Mailer box","Packaging & printing")];
const PACK_LUX=[st("Clear polybag","Simple and low cost","pack-polybag"),kp("Garment bag","Keeps long pieces safe and neat","Bags|Garment bag","Bags, caps & accessories"),st("Gift box","A premium box for gifting","pack-giftbox")];
const LABELS=[st("Printed label","Soft label printed with your brand","label-printed"),st("Woven label","Your brand woven into a fabric label","label-woven"),{n:"No brand label",d:"Only the care label"}];
const BOXES=[{n:"No box",d:"Product only"},kp("Printed box","A paper box printed with your brand","Boxes|Folding carton","Packaging & printing"),kp("Luxury box","A rigid gift box","Luxury rigid boxes|Lid and base rigid box","Packaging & printing")];
const FINISH=[{n:"No special finish",d:"Clean print"},kp("Soft touch","Velvet-like feel","Print finishes|Soft touch","Packaging & printing"),kp("Gold foil","Shiny gold details","Print finishes|Gold hot foil","Packaging & printing"),kp("Spot gloss","A shiny layer on your logo","Print finishes|Spot UV gloss","Packaging & printing"),kp("Embossing","Your logo raised from the paper","Print finishes|Blind embossing","Packaging & printing")];
const RECIPES=[{n:"Our ready recipe",d:"We make it with a tested recipe. You choose the scent and colour."},{n:"Change a ready recipe",d:"Start from our recipe and tell us what to add or remove."},{n:"I have my own recipe",d:"Upload or describe your formula. We follow it exactly.",up:1}];
const VERSION=[{n:"Same as the photo",d:"We quote this product as shown."},{n:"Similar, with my changes",d:"Tell us what to change in the notes."},{n:"Made to my drawing",d:"Upload your drawing or a photo of a sample.",up:1}];
const CERTS={MED:["CE","ISO 13485","FDA","Egyptian Drug Authority"],MEDEQ:["CE","ISO 13485","FDA","Egyptian Drug Authority"],ELEC:["CE","IEC","SASO (Saudi Arabia)","Egyptian standard"],CABLE:["CE","IEC","SASO (Saudi Arabia)","Egyptian standard"],APPLIANCE:["CE","IEC","SASO (Saudi Arabia)","Egyptian standard"]};
const FINI={TILE:["Matte","Glossy","Stone look","Wood look"],STONE:["Polished","Honed","Brushed"],ALU:["Silver","Black","White","Wood look"],SANIT:["White","Black","Chrome","Gold"],PAINT:["Matte","Satin","Gloss"],ELEC:["Warm white light","Cool white light","Daylight"],FABRIC:["Undyed","Stock colour","My own colour code"],SIGN:["Indoor","Outdoor","With light","Without light"]};
const o=(id,q,type,items,x)=>Object.assign({id,q,type,items},x||{});
function optionsFor(p){const t=p.t,c=D.cats[p.ci],s=c.subs[p.si],sn=s.n,n=p.n.toLowerCase(),L=[];
  if(p.r||APP.includes(t)){
    const f=/sweat|hood/i.test(sn)?FAB.sweat:/shirt/i.test(sn)&&!p.r?FAB.shirt:/dress|abaya|kaftan|gulf/i.test(sn)?FAB.flow:/jacket/i.test(sn)?FAB.jacket:/workwear/i.test(sn)?FAB.work:t==="UNIFORM"?FAB.uniform:/sleep/i.test(sn)?FAB.sleep:/sport|swim/i.test(sn)?FAB.sport:FAB.knit;
    L.push(o("fabric","Which fabric?","photo",f.concat(NOTSURE)));
    L.push(o("colour","Which colour?","swatch",COLS,{multi:1}));
    L.push(o("logo","How should your logo look?","photo",LOGO_APP));
    L.push(o("label","Your brand label inside","photo",LABELS));
    L.push(o("pack","How should each piece be packed?","photo",/dress|abaya|kaftan|gulf/i.test(sn)?PACK_LUX:PACK_APP));
    return L}
  if(t==="FOOTWEAR"){L.push(o("mat","Which material?","chips",["Leather","Suede","Canvas","Knit mesh","Rubber"]));L.push(o("colour","Which colour?","swatch",COLS,{multi:1}));
    L.push(o("logo","How should your logo look?","chips",["Embossed logo","Printed logo","Woven label","No logo"]));
    L.push(o("pack","Box","photo",[kp("Shoe box","A printed shoe box","Luxury rigid boxes|Shoe box","Packaging & printing"),kp("Dust bag","A fabric bag with a drawstring","Bags|Fabric drawstring gift bag","Bags, caps & accessories"),kp("Plain carton","Low-cost shipping carton","Boxes|Shipping carton","Packaging & printing")]));return L}
  if(t==="ACCESS"||t==="BAGS"){
    const m=/cap|hat|beanie|visor|bucket/i.test(sn+" "+n)?["Cotton twill","Mesh back","Wool blend","Knit"]:/sock/i.test(sn)?["Cotton","Bamboo","Sport polyester"]:/hijab|scarf/i.test(sn)?["Chiffon","Jersey","Modal","Crepe"]:null;
    if(t==="BAGS")L.push(o("mat","Which material?","photo",[kp("Cotton canvas","Strong and washable","Fabrics & trims|Cotton canvas","Clothing"),kp("Jute","Natural and eco-friendly","Bags|Jute tote","Bags, caps & accessories"),kp("Non-woven","Light and low cost","Bags|Non-woven shopping bag","Bags, caps & accessories"),{n:"Leather or leather look",d:"Premium bags and cases"},NOTSURE]));
    else L.push(o("mat","Which material?","chips",(m||["Cotton","Polyester","Leather","Metal"]).concat("Not sure, advise me")));
    L.push(o("colour","Which colour?","swatch",COLS,{multi:1}));
    L.push(o("logo","How should your logo look?","photo",[st("Embroidery","Stitched with thread, lasts for years","embroidery"),st("Printed logo","Bright print of your logo","screen-print"),st("Woven patch","A sewn-on badge with your logo","woven-patch"),st("Rubber patch","Soft rubber badge, great for caps","rubber-patch"),{n:"No logo",d:"Plain product"}]));
    if(t==="BAGS")L.push(o("size","Size","chips",["Small","Medium","Large","My own size"]));
    else L.push(o("pack","Packing","chips",["Polybag","Printed card or tag","Gift box"]));return L}
  if(t==="HOME_TEX"){L.push(o("mat","Which fabric?","photo",FAB.home.concat(NOTSURE)));L.push(o("colour","Which colour?","swatch",COLS,{multi:1}));
    L.push(o("size","Size","chips",/towel|robe|bath/i.test(sn+" "+n)?["Hand towel 50 × 90 cm","Bath towel 70 × 140 cm","Bath sheet 90 × 160 cm","Robe S to XL"]:/bed|duvet|sheet|pillow|quilt|blanket|throw/i.test(sn+" "+n)?["Single","Double","Queen","King","My own size"]:["Small","Medium","Large","My own size"]));
    L.push(o("logo","How should your logo look?","photo",[st("Embroidery","Stitched with thread, lasts for years","embroidery"),st("Woven label","Your brand woven into a fabric label","label-woven"),{n:"No logo",d:"Plain product"}]));
    L.push(o("pack","Packing","chips",["Polybag","Paper band with your brand","Gift box"]));return L}
  if(t==="FURN"){L.push(o("mat","Main material","chips",["Solid wood","Wood veneer","Metal","Rattan","Plastic"]));
    L.push(o("uph","Upholstery fabric","photo",[kp("Velvet","Rich and soft to touch","Fabrics & trims|Velvet","Clothing"),kp("Boucle","Soft looped texture","Fabrics & trims|Boucle","Clothing"),kp("Linen","Natural and light","Fabrics & trims|Linen","Clothing"),kp("Hard-wearing fabric","For hotels, offices and restaurants","Fabrics & trims|Upholstery fabric","Clothing"),{n:"No upholstery",d:"Wood or metal only"}]));
    L.push(o("colour","Which colour?","swatch",COLS,{multi:1}));L.push(o("size","Size","chips",["As shown","My own size"]));return L}
  if(t==="DECOR"){L.push(o("size","Size","chips",["30 × 40 cm","50 × 70 cm","70 × 100 cm","My own size"]));L.push(o("frame","Frame","chips",["No frame","Black frame","White frame","Wood frame"]));
    L.push(o("mat","Printed on","chips",["Canvas","Art paper","Wood","Metal"]));return L}
  if(t==="KITCH"){L.push(o("mat","Which material?","chips",["Porcelain or ceramic","Stainless steel","Glass","Bamboo or wood","Plastic"]));L.push(o("colour","Which colour?","swatch",COLS,{multi:1}));
    L.push(o("logo","How should your logo look?","chips",["Printed logo","Engraved logo","Sticker or label","No logo"]));
    L.push(o("pack","Packing","photo",[kp("Plain carton","Low-cost shipping carton","Boxes|Shipping carton","Packaging & printing"),kp("Printed box","A paper box printed with your brand","Boxes|Folding carton","Packaging & printing"),kp("Window box","Shows the product through a window","Boxes|Window box","Packaging & printing")]));return L}
  if(RECIPE.includes(t)){const mk=/makeup/i.test(sn);
    if(!mk)L.push(o("recipe","Which recipe?","pick",RECIPES));
    if(t==="CANDLE"){L.push(o("vessel","Candle or diffuser type","photo",[kp("Tin candle","A metal tin with a lid","Home fragrance|Tin candle","Home & kitchen"),kp("Glass jar candle","A glass jar, easy to brand","Home fragrance|Glass jar candle","Home & kitchen"),kp("Pillar candle","A free-standing candle","Home fragrance|Pillar candle","Home & kitchen"),kp("Reed diffuser","A bottle with reed sticks","Home fragrance|Reed diffuser","Home & kitchen")]));
      L.push(o("scent","Scent","chips",["Oud","Amber","Vanilla","Fresh linen","Rose","Lemon","No scent"]));L.push(o("size","Size","chips",["Small","Medium","Large"]));L.push(o("box","Box","photo",BOXES));return L}
    if(t==="CLEAN"){L.push(o("cont","Container","photo",[kp("Trigger spray","For surfaces and glass","Bottles, jars & containers|Trigger spray bottle","Packaging & printing"),kp("Foam pump","For hand wash and soap","Bottles, jars & containers|Foam pump bottle","Packaging & printing"),kp("Large bottle","For laundry and floor cleaner","Cleaning products|Laundry detergent bottle","Home & kitchen"),kp("Refill pouch","Low cost, less plastic","Cleaning products|Refill pouch","Home & kitchen")]));
      L.push(o("size","Size","chips",["500 ml","1 litre","3 litres","5 litres"]));L.push(o("scent","Scent","chips",["Lemon","Lavender","Fresh","Rose","No scent"]));return L}
    if(t==="AMENITY"){L.push(o("cont","Container","photo",[kp("Small bottle","For shampoo, gel and lotion","Guest amenities|Shampoo bottle","Hotel supplies"),kp("Refill pump bottle","Large bottle on the wall or sink","Guest amenities|Refill pump bottle","Hotel supplies"),kp("Soap bar","Wrapped soap with your brand","Guest amenities|Round soap bar","Hotel supplies"),kp("Kit box","Small kits in a branded box","Guest amenities|Kraft box set 3 sizes","Hotel supplies")]));
      L.push(o("colour","Bottle colour","swatch",CCOLS));L.push(o("size","Size","chips",["30 ml","40 ml","50 ml","Refill 300 ml"]));L.push(o("scent","Scent","chips",["Oud","Amber","Citrus","Fresh","No scent"]));return L}
    if(t==="FRAG")L.push(o("cont","Bottle","photo",[kp("Perfume bottle","Glass bottle with a spray","Bottles, jars & containers|Perfume bottle round","Beauty & personal care"),kp("Roll-on","Oil perfume, small and easy to carry","Bottles, jars & containers|Oud oil roller","Beauty & personal care"),kp("Body mist","Light spray in a larger bottle","Bottles, jars & containers|Body mist spray","Beauty & personal care")]));
    else if(!mk)L.push(o("cont","Container","photo",[kp("Pump bottle","For lotion, serum and wash","Bottles, jars & containers|Frosted glass pump bottle","Packaging & printing"),kp("Dropper bottle","For oils and serums","Bottles, jars & containers|Glass dropper bottle","Packaging & printing"),kp("Jar","For creams and masks","Bottles, jars & containers|Double wall plastic jar","Packaging & printing"),kp("Tube","For creams and gels","Bottles, jars & containers|Squeeze tube","Packaging & printing"),kp("Spray bottle","For mists and toners","Bottles, jars & containers|Fine mist spray bottle","Packaging & printing"),kp("Airless pump","Keeps the cream fresh","Bottles, jars & containers|Airless pump bottle","Packaging & printing")]));
    if(mk){L.push(o("finish","Finish","chips",["Matte","Satin","Glossy","Shimmer"]));L.push(o("shades","Shades","chips",["Light shades","Medium shades","Deep shades","Full range"]))}
    else L.push(o("colour","Container colour","swatch",CCOLS));
    if(!mk)L.push(o("size","Size","chips",t==="FRAG"?["10 ml","30 ml","50 ml","100 ml"]:["15 ml","30 ml","50 ml","100 ml","250 ml","500 ml"]));
    L.push(o("box","Outer box","photo",BOXES));return L}
  if(t==="FOOD"){L.push(o("pack","Pack type","photo",[kp("Stand-up pouch","Light, with a zip","Boxes|Stand up pouch","Packaging & printing"),kp("Glass jar","For honey, spreads and sauces","Hotel & gift food packs|Honey jar","Food & beverage"),kp("Tin","Keeps food fresh, premium look","Bottles, jars & containers|Round metal tin","Packaging & printing"),kp("Printed box","A paper box printed with your brand","Boxes|Folding carton","Packaging & printing"),kp("Gift box","A premium box for gifting","Luxury rigid boxes|Dates or chocolate box","Packaging & printing")]));
    L.push(o("size","Net weight","chips",["50 g","100 g","250 g","500 g","1 kg"]));L.push(o("brand","Label","chips",["With my brand","Plain, no brand"]));
    L.push(o("cert","Certificates","chips",["Halal","ISO 22000","Organic","Not needed"],{multi:1}));return L}
  if(t==="GIFT"){L.push(o("budget","Budget per box","chips",["Under 500 EGP","500 to 1,000 EGP","1,000 to 2,500 EGP","Above 2,500 EGP"]));
    L.push(o("box","Box","photo",[kp("Magnetic gift box","Rigid box with a magnetic lid","Luxury rigid boxes|Magnetic closure rigid box","Packaging & printing"),kp("Lid and base box","A classic rigid gift box","Luxury rigid boxes|Lid and base rigid box","Packaging & printing"),kp("Mailer box","A printed box, ready to post","Boxes|Mailer box","Packaging & printing")]));
    L.push(o("pers","Personal touch","chips",["Same for everyone","A name on each box"]));L.push(o("logo","How should your logo look?","chips",["Printed logo","Engraved logo","Embossed logo","No logo"]));return L}
  if(t==="PROMO"||t==="PRINT_ITEM"&&/notebook|stationery/i.test(sn)){L.push(o("colour","Which colour?","swatch",COLS,{multi:1}));
    L.push(o("logo","How should your logo look?","chips",["Printed logo","Full colour print","Engraved logo","Embossed logo","No logo"]));
    L.push(o("pack","Packing","photo",[{n:"Bulk, no box",d:"Lowest cost"},kp("Printed box","A paper box printed with your brand","Boxes|Folding carton","Packaging & printing"),kp("Gift box","A rigid gift box","Luxury rigid boxes|Magnetic closure rigid box","Packaging & printing")]));return L}
  if(/^PKG_|PAPERBAG|PRINT_ITEM/.test(t)){
    L.push(o("size","Size","chips",["Small","Medium","Large","My own size"]));
    const m={PKG_BOX:["Kraft card","White card","Rigid board","Corrugated carton"],PKG_FLEX:["Kraft paper","Clear plastic","Matte plastic","Recyclable film"],PAPERBAG:["Kraft paper","White paper","Coated paper"],PKG_LABEL:["Paper","Clear plastic","Woven fabric"],PKG_CONT:["Glass","Plastic","Metal"],PRINT_ITEM:["Standard paper","Thick card","Recycled paper"]}[t]||["Paper","Plastic"];
    L.push(o("mat","Material","chips",m.concat("Not sure, advise me")));
    if(t==="PKG_CONT")L.push(o("colour","Colour","swatch",CCOLS));
    else{L.push(o("print","Printing","chips",["No print","1 colour","Full colour"]));L.push(o("finish","Special finish","photo",FINISH))}
    return L}
  /* industry and medical: keep it short */
  L.push(o("version","What do you need?","pick",VERSION));
  if(FINI[t])L.push(o("finish",t==="ELEC"?"Light colour":"Finish","chips",FINI[t]));
  L.push(o("cert","Certificates","chips",(CERTS[t]||["CE","ISO","SASO (Saudi Arabia)","Egyptian standard"]).concat("Not needed","Not sure, advise me"),{multi:1}));
  L.push(o("repeat","How often?","chips",["One-time order","Every month","Every few months"]));
  return L}
const branded=p=>!IND.includes(p.t);

/* sizes */
function sizesFor(p){const n=p.n.toLowerCase();
  if(p.t==="FOOTWEAR")return ["36","37","38","39","40","41","42","43","44","45","46"];
  if(!(p.r||APP.includes(p.t)))return null;
  if(/baby|sleepsuit|bodysuit|romper|onesie/.test(n)||p.r&&p.r.c==="k4")return ["0-3M","3-6M","6-12M","12-18M","18-24M"];
  if(p.g==="Kids"||/kids|school/.test(n))return ["2-3Y","4-5Y","6-7Y","8-9Y","10-11Y","12-13Y"];
  return ["XS","S","M","L","XL","2XL","3XL"]}

/* ---------- state + routing ---------- */
let REQ=[];try{REQ=JSON.parse(localStorage.getItem("pt_req3")||"[]")}catch(e){}
const saveReq=()=>{try{localStorage.setItem("pt_req3",JSON.stringify(REQ))}catch(e){}$("#cartn").textContent=REQ.length};
let CUR=null; /* current product form state */
function route(){const h=new URLSearchParams(location.hash.slice(1));
  if(h.has("p")){const [ci,si]=h.get("p").split(".").map(Number);const p=findP(ci,si,h.get("k"));if(p)return pageProduct(p)}
  if(h.has("q"))return pageSearch(h.get("q"));
  if(h.has("i")){const ci=+h.get("i");if(D.cats[ci]){if(h.has("s")&&D.cats[ci].subs[+h.get("s")])return pageSub(ci,+h.get("s"),h.get("g")||"");return pageInd(ci)}}
  pageHome()}
function go(hash){if(location.hash===hash)route();else location.hash=hash}
window.addEventListener("hashchange",()=>{route();window.scrollTo(0,0)});
const crumbs=a=>`<nav class="c3-crumb" aria-label="${esc(T("Breadcrumb"))}"><a href="#">${esc(T("Catalogue"))}</a>${a.map(([t,h])=>h?`<span aria-hidden="true">/</span><a href="${h}">${esc(T(t))}</a>`:`<span aria-hidden="true">/</span><b>${esc(T(t))}</b>`).join("")}</nav>`;
const back=(h,t)=>`<a class="c3-back" href="${h}"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>${esc(T(t))}</a>`;
const V=$("#c3");
const count=c=>c.subs.reduce((a,s)=>a+Object.keys(s.ph).length+(s.rich||[]).length,0);

function pageHome(){CUR=null;document.title=T("Ready Catalogue")+" · Productory";
  V.innerHTML=`<section class="c3-hero"><span class="kick">${esc(T("Ready Catalogue"))}</span><h1>${esc(T("What do you want to make?"))}</h1>
   <p class="lead">${esc(T("Pick a product, choose a few simple options and send one request. We make it under your brand in Egypt."))}</p>${searchBox("")}
   <ol class="c3-how"><li><b>1</b>${esc(T("Pick a product"))}</li><li><b>2</b>${esc(T("Choose simple options"))}</li><li><b>3</b>${esc(T("Get your offer"))}</li></ol></section>`+
   D.groups.map(([g,ids])=>`<section class="c3-group"><h2>${esc(T(g))}</h2><div class="c3-inds">${ids.map(i=>{const c=D.cats[i];return `<a class="c3-ind" href="#i=${i}"><span class="im"><img src="${esc(c.img)}" alt="" loading="lazy" width="480" height="360"></span><b>${esc(T(c.n))}</b><small>${esc(T("{0} products").replace("{0}",count(c)))}</small></a>`}).join("")}</div></section>`).join("");
  wireSearch()}
function searchBox(v){return `<form class="c3-search" id="c3-sf" role="search"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M20 20l-3.6-3.6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><label class="sr" for="c3-q">${esc(T("Search products"))}</label><input id="c3-q" type="search" value="${esc(v)}" placeholder="${esc(T("Search, for example polo shirt or honey jar"))}" autocomplete="off"><button type="submit" class="btn btn-primary">${esc(T("Search"))}</button></form>`}
function wireSearch(){const f=$("#c3-sf");if(f)f.addEventListener("submit",e=>{e.preventDefault();const q=$("#c3-q").value.trim();go(q?"#q="+encodeURIComponent(q):"#")})}
function card(p){return `<a class="c3-card" href="#p=${p.ci}.${p.si}&k=${encodeURIComponent(p.key)}"><span class="im"><img ${thumb(p)} alt="" loading="lazy" width="360" height="360"></span><b>${esc(T(p.n))}</b>${fromHtml(p)}${p.des?`<em class="c3-tag">${esc(T("Design it yourself"))}</em>`:""}</a>`}
function pageInd(ci){CUR=null;const c=D.cats[ci];document.title=T(c.n)+" · Productory";need(c.n).then(paint);
  V.innerHTML=back("#","All industries")+crumbs([[c.n]])+`<header class="c3-head"><h1>${esc(T(c.n))}</h1><p class="lead">${esc(T("Choose a product type."))}</p></header>
   <div class="c3-subs">${c.subs.map((s,si)=>{const ps=bySub(ci,si);const p=ps[0];return `<a class="c3-sub" href="#i=${ci}&s=${si}"><span class="im"><img ${thumb(p)} alt="" loading="lazy" width="360" height="360"></span><b>${esc(T(s.n))}</b><small>${esc(T("{0} products").replace("{0}",ps.length))}</small></a>`}).join("")}</div>`;paint()}
function pageSub(ci,si,g){CUR=null;const c=D.cats[ci],s=c.subs[si];document.title=T(s.n)+" · Productory";need(c.n).then(paint);
  const ps=bySub(ci,si),gs=["Men","Women","Kids","Unisex"].filter(x=>ps.some(p=>p.g===x));const show=g?ps.filter(p=>p.g===g):ps;
  V.innerHTML=back("#i="+ci,c.n)+crumbs([[c.n,"#i="+ci],[s.n]])+`<header class="c3-head"><h1>${esc(T(s.n))}</h1><p class="c3-note">${esc(T("All prices are \"From\" prices."))} ${esc(QNOTE())}</p></header>`+
   (gs.length>1?`<div class="c3-gf" role="group" aria-label="${esc(T("Filter"))}">${["",...gs].map(x=>`<a href="#i=${ci}&s=${si}${x?"&g="+x:""}" class="${g===x?"on":""}" aria-current="${g===x}">${esc(T(x||"All"))}</a>`).join("")}</div>`:"")+
   `<div class="c3-grid">${show.map(card).join("")}</div>`;paint()}
function pageSearch(q){CUR=null;const nq=norm(q);const res=ALL.filter(p=>{const c=D.cats[p.ci],s=c.subs[p.si];return [p.n,s.n,c.n,T(p.n),T(s.n),T(c.n)].some(x=>norm(x).includes(nq))}).slice(0,120);
  [...new Set(res.map(p=>D.cats[p.ci].n))].forEach(n=>need(n).then(paint));
  V.innerHTML=back("#","All industries")+`<header class="c3-head"><h1>${esc(T("Search results"))}</h1></header>`+searchBox(q)+
   (res.length?`<p class="c3-note">${esc(T("{0} products found").replace("{0}",res.length))}</p><div class="c3-grid">${res.map(card).join("")}</div>`:`<div class="c3-none"><p>${esc(T("We could not find this product. Describe it and we will find it for you."))}</p><a class="btn btn-primary" href="index.html#quote">${esc(T("Describe my product"))}</a></div>`);
  wireSearch();paint()}

/* ---------- product page ---------- */
function facts(p){const r=p.r;if(r)return [[T("Fabric"),T(r.fb)],[T("Sizes"),T(r.sz)],[T("Best for"),T(r.bf)]];
  return [[T("Made for you"),T("Made in Egypt under your brand")],[T("Minimum order"),T("Confirmed with your offer")],[T("Sample"),T("Ready in 5 to 14 days")]]}
function optHtml(op,i){const sel=CUR.o[op.id]||(op.multi?[]:"");const on=x=>op.multi?sel.includes(x):sel===x;
  let body="";
  if(op.type==="swatch")body=`<div class="c3-sw">${op.items.map(([n,h])=>`<button type="button" class="c3-swb${on(n)?" on":""}" data-o="${op.id}" data-v="${esc(n)}" aria-pressed="${on(n)}" style="--c:${h}"><span></span><small>${esc(T(n))}</small></button>`).join("")}<label class="c3-own">${esc(T("Your own colour code"))}<input type="text" data-own="${op.id}" value="${esc(CUR.own[op.id]||"")}" placeholder="${esc(T("For example Pantone 19-4052"))}"></label></div>`;
  else if(op.type==="chips")body=`<div class="c3-chips">${op.items.map(n=>`<button type="button" class="c3-chip${on(n)?" on":""}" data-o="${op.id}" data-v="${esc(n)}" aria-pressed="${on(n)}">${esc(T(n))}</button>`).join("")}</div>`;
  else body=`<div class="c3-ph${op.type==="pick"?" pick":""}">${op.items.map(x=>`<button type="button" class="c3-opt${on(x.n)?" on":""}" data-o="${op.id}" data-v="${esc(x.n)}" aria-pressed="${on(x.n)}">${op.type==="photo"?`<span class="im">${x.img?`<img src="${esc(x.img)}" alt="" loading="lazy" width="160" height="160" class="on">`:x.k?`<img data-k="${esc(x.k)}" alt="" loading="lazy" width="160" height="160">`:`<i aria-hidden="true"></i>`}</span>`:""}<b>${esc(T(x.n))}</b>${x.d?`<small>${esc(T(x.d))}</small>`:""}</button>`).join("")}</div>`+
    (op.items.some(x=>x.up&&on(x.n))?upBox("u-"+op.id,op.id==="recipe"?"Upload your recipe or formula":"Upload your drawing or sample photo"):"");
  return `<section class="c3-step" data-step="${op.id}"><h3><span class="n">${i}</span>${esc(T(op.q))}${op.multi?` <small>${esc(T("Choose one or more"))}</small>`:""}</h3>${body}</section>`}
function upBox(id,label){const f=CUR.files[id]||[];return `<div class="c3-up"><label class="btn btn-ghost" for="${id}">${esc(T(label))}</label><input class="sr" type="file" id="${id}" data-up="${id}" multiple accept=".png,.jpg,.jpeg,.pdf,.ai,.svg,.eps,.doc,.docx,.xlsx"><small>${esc(T("PNG, JPG, PDF or AI files"))}</small><div class="c3-files">${f.map((x,j)=>`<span class="c3-file">${x.u?`<img src="${x.u}" alt="" width="56" height="56">`:`<i aria-hidden="true">${esc(x.n.split(".").pop().toUpperCase())}</i>`}<b data-noi18n>${esc(x.n)}</b><button type="button" data-rm="${id}:${j}" aria-label="${esc(T("Remove"))}">✕</button></span>`).join("")}</div></div>`}
function designHtml(p,i){const d=CUR.design;const cards=[["upload","Upload my design","Your logo or artwork. We check it before printing."]];
  if(p.des)cards.push(["studio","Design it in the Studio","Add text, graphics and your logo, and see it on the product."]);
  cards.push(["team","Ask our designers","Tell us your idea. We send you designs to choose from (paid service)."],["none","No design","A plain product with no logo."]);
  return `<section class="c3-step" data-step="design"><h3><span class="n">${i}</span>${esc(T("Your design"))}</h3><div class="c3-ph pick">${cards.map(([k,n,dd])=>`<button type="button" class="c3-opt${d===k?" on":""}" data-design="${k}" aria-pressed="${d===k}"><b>${esc(T(n))}</b><small>${esc(T(dd))}</small></button>`).join("")}</div>`+
   (d==="upload"?upBox("u-design","Choose files"):d==="studio"?`<p class="c3-hint"><a class="btn btn-primary" href="studio.html?p=${encodeURIComponent(p.id)}">${esc(T("Open the Design Studio"))}</a></p>`:d==="team"?`<label class="c3-lab" for="c3-idea">${esc(T("Describe your idea"))}</label><textarea id="c3-idea" class="in" data-f="idea" placeholder="${esc(T("For example a gold logo on the chest, simple and elegant"))}">${esc(CUR.f.idea||"")}</textarea>`:"")+`</section>`}
function qtyHtml(p,i){const sz=sizesFor(p),f=from(p),u=f?f[1]:"piece";
  const body=sz?`<p class="c3-hint">${esc(T("How many pieces in each size?"))}</p><div class="c3-szt">${sz.map(s=>`<div class="c3-szr"><span data-noi18n>${esc(T(s))}</span><button type="button" class="c3-stp" data-qd="${esc(s)}" aria-label="${esc(T("Fewer"))} ${esc(s)}">−</button><input type="number" min="0" inputmode="numeric" data-sz="${esc(s)}" value="${CUR.sz[s]||""}" placeholder="0" aria-label="${esc(T("Pieces in size"))} ${esc(s)}"><button type="button" class="c3-stp" data-qu="${esc(s)}" aria-label="${esc(T("More"))} ${esc(s)}">+</button></div>`).join("")}</div>`
   :`<div class="c3-szr one"><button type="button" class="c3-stp" data-qd="_" aria-label="${esc(T("Fewer"))}">−</button><input type="number" min="0" inputmode="numeric" data-sz="_" value="${CUR.sz._||""}" placeholder="0" aria-label="${esc(T("Quantity"))}"><button type="button" class="c3-stp" data-qu="_" aria-label="${esc(T("More"))}">+</button><span>${esc(T(UNIT[u]||"pieces"))}</span></div>`;
  return `<section class="c3-step" data-step="qty"><h3><span class="n">${i}</span>${esc(T("How many?"))}</h3>${body}<p class="c3-total">${esc(T("Total"))}: <b data-noi18n id="c3-tq">${tq()}</b> ${esc(T(UNIT[u]||"pieces"))}${f?` · ${esc(T("From"))} <b data-noi18n>${esc(mny(f[0]))}</b> ${esc(T(UNIT1[u]||"per piece"))}`:""}</p><p class="c3-note">${esc(QNOTE())}</p></section>`}
const tq=()=>Object.values(CUR.sz).reduce((a,b)=>a+(+b||0),0);
function finalHtml(i){const so=CUR.so,dl=CUR.dl;
  return `<section class="c3-step" data-step="sample"><h3><span class="n">${i}</span>${esc(T("Sample or order?"))}</h3><div class="c3-ph pick">
   <button type="button" class="c3-opt${so==="sample"?" on":""}" data-so="sample" aria-pressed="${so==="sample"}"><b>${esc(T("Paid sample first"))}</b><small>${esc(T("One piece, ready in 5 to 14 days. Its cost is taken off your order."))}</small></button>
   <button type="button" class="c3-opt${so==="order"?" on":""}" data-so="order" aria-pressed="${so==="order"}"><b>${esc(T("Go straight to the order"))}</b><small>${esc(T("Your account manager confirms the price and timing in your offer."))}</small></button></div></section>
  <section class="c3-step" data-step="delivery"><h3><span class="n">${i+1}</span>${esc(T("Where do we deliver?"))}</h3><div class="c3-ph pick">
   <button type="button" class="c3-opt${dl==="eg"?" on":""}" data-dl="eg" aria-pressed="${dl==="eg"}"><b>${esc(T("Inside Egypt"))}</b><small>${esc(T("Delivery in 1 to 2 days after production"))}</small></button>
   <button type="button" class="c3-opt${dl==="ab"?" on":""}" data-dl="ab" aria-pressed="${dl==="ab"}"><b>${esc(T("Outside Egypt"))}</b><small>${esc(T("Delivery in 3 to 5 days after production"))}</small></button></div>
   <label class="c3-lab" for="c3-city">${esc(T(dl==="ab"?"Country and city":"City"))}</label><input id="c3-city" class="in" data-f="city" value="${esc(CUR.f.city||"")}" placeholder="${esc(T(dl==="ab"?"For example Dubai, UAE":"For example Cairo"))}">
   <label class="c3-lab" for="c3-notes">${esc(T("Notes (optional)"))}</label><textarea id="c3-notes" class="in" data-f="notes" placeholder="${esc(T("Anything else we should know"))}">${esc(CUR.f.notes||"")}</textarea></section>`}
function moreHtml(p){const tp=D.tpl[p.t];if(!tp)return "";return `<details class="c3-more"><summary>${esc(T("More details (optional)"))}</summary><p class="c3-hint">${esc(T("Only if you already know. Your account manager can fill these in with you."))}</p>${tp.f.map(([n,ph],j)=>`<label class="c3-lab" for="c3-m${j}">${esc(T(n))}</label><input id="c3-m${j}" class="in" data-m="${esc(n)}" value="${esc(CUR.m[n]||"")}" placeholder="${esc(T("Optional"))}">`).join("")}</details>`}
function summary(p){const ops=optionsFor(p);const rows=ops.map(op=>{const v=CUR.o[op.id];const s=Array.isArray(v)?v.map(T).join(", "):v?T(v):"";const own=CUR.own[op.id];return s||own?`<li><span>${esc(T(op.q))}</span><b>${esc([s,own].filter(Boolean).join(", "))}</b></li>`:""}).join("");
  const d={upload:"Upload my design",studio:"Design it in the Studio",team:"Ask our designers",none:"No design"}[CUR.design];
  return `<h4>${esc(T("Your choices"))}</h4><ol>${rows}${d?`<li><span>${esc(T("Your design"))}</span><b>${esc(T(d))}</b></li>`:""}<li><span>${esc(T("Total"))}</span><b data-noi18n>${tq()}</b></li>${CUR.so?`<li><span>${esc(T("Sample or order?"))}</span><b>${esc(T(CUR.so==="sample"?"Paid sample first":"Go straight to the order"))}</b></li>`:""}</ol>`}
function pageProduct(p){const c=D.cats[p.ci],s=c.subs[p.si];document.title=T(p.n)+" · Productory";need(c.n).then(paint);
  if(!CUR||CUR.pid!==p.id)CUR={pid:p.id,o:{},own:{},files:{},design:"",sz:{},so:"",dl:"eg",f:{},m:{}};
  const ops=optionsFor(p);ops.forEach(op=>op.items.forEach(x=>{if(x.i)need(x.i).then(paint)}));
  let i=0;const steps=ops.map(op=>optHtml(op,++i)).join("")+(branded(p)?designHtml(p,++i):"")+qtyHtml(p,++i)+finalHtml(++i);
  V.innerHTML=back(`#i=${p.ci}&s=${p.si}`,s.n)+crumbs([[c.n,"#i="+p.ci],[s.n,`#i=${p.ci}&s=${p.si}`],[p.n]])+
   `<div class="c3-prod"><div class="c3-pl"><div class="c3-big"><img ${thumb(p)} alt="${esc(T(p.n))}" width="480" height="480"></div>
     <h1>${esc(T(p.n))}</h1>${p.g&&p.g!=="Unisex"?`<p class="c3-g">${esc(T(p.g))}</p>`:""}<dl class="c3-facts">${facts(p).map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
     <p class="c3-price">${fromHtml(p)}</p><p class="c3-note">${esc(QNOTE())}</p>${p.des?`<a class="btn btn-ghost" href="studio.html?p=${encodeURIComponent(p.id)}">${esc(T("Design it yourself, from 1 piece"))}</a>`:""}
     <aside class="c3-sum" id="c3-sum" aria-live="polite">${summary(p)}</aside></div>
    <form class="c3-pr" id="c3-form" novalidate><h2>${esc(T("Make it yours"))}</h2><p class="c3-hint">${esc(T("Tap the options you like. You can change everything later with your account manager."))}</p>${steps}${moreHtml(p)}
     <div class="c3-act"><button type="button" class="btn btn-ghost" id="c3-add">${esc(T("Add to my request"))}</button><button type="submit" class="btn btn-primary" id="c3-send">${esc(T("Send my request"))}</button></div><p class="c3-err" id="c3-err" role="alert"></p></form></div>`;
  paint();wireProduct(p)}
function rerender(p,keep){const y=window.scrollY;pageProduct(p);window.scrollTo(0,y);if(keep){const e=document.getElementById(keep);if(e)e.focus()}}
function wireProduct(p){const F=$("#c3-form"),ops=optionsFor(p);
  F.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
    if(b.dataset.o){const op=ops.find(x=>x.id===b.dataset.o),v=b.dataset.v;if(op.multi){const a=CUR.o[op.id]||[];CUR.o[op.id]=a.includes(v)?a.filter(x=>x!==v):a.concat(v)}else CUR.o[op.id]=CUR.o[op.id]===v?"":v;rerender(p);return}
    if(b.dataset.design){CUR.design=CUR.design===b.dataset.design?"":b.dataset.design;rerender(p);return}
    if(b.dataset.so){CUR.so=b.dataset.so;rerender(p);return}
    if(b.dataset.dl){CUR.dl=b.dataset.dl;rerender(p);return}
    if(b.dataset.rm){const [id,j]=b.dataset.rm.split(":");CUR.files[id].splice(+j,1);rerender(p);return}
    if(b.dataset.qu||b.dataset.qd){const k=b.dataset.qu||b.dataset.qd,step=CUR.sz[k]>=50||sizesFor(p)==null?10:1;CUR.sz[k]=Math.max(0,(+CUR.sz[k]||0)+(b.dataset.qu?step:-step));const inp=F.querySelector(`[data-sz="${CSS.escape(k)}"]`);inp.value=CUR.sz[k]||"";qtyChanged();return}
    if(b.id==="c3-add"){addReq(p,false)}});
  F.addEventListener("input",e=>{const t=e.target;if(t.dataset.sz){CUR.sz[t.dataset.sz]=Math.max(0,parseInt(t.value)||0);qtyChanged()}
    else if(t.dataset.own){CUR.own[t.dataset.own]=t.value;$("#c3-sum").innerHTML=summary(p)}else if(t.dataset.f)CUR.f[t.dataset.f]=t.value;else if(t.dataset.m)CUR.m[t.dataset.m]=t.value});
  F.addEventListener("change",e=>{const t=e.target;if(!t.dataset.up)return;const id=t.dataset.up;CUR.files[id]=CUR.files[id]||[];
    [...t.files].slice(0,8).forEach(f=>{const x={n:f.name,s:f.size};CUR.files[id].push(x);if(/^image\//.test(f.type)&&f.size<8e6){const r=new FileReader();r.onload=()=>{x.u=r.result;rerender(p)};r.readAsDataURL(f)}});rerender(p)});
  F.addEventListener("submit",e=>{e.preventDefault();addReq(p,true)});
  function qtyChanged(){$("#c3-tq").textContent=tq();$("#c3-sum").innerHTML=summary(p)}}
function check(p){if(!tq())return "Please enter how many you need.";if(!CUR.so)return "Please choose a paid sample or the order.";return ""}
function addReq(p,send){const err=check(p);$("#c3-err").textContent=err?T(err):"";if(err){const s=$(!tq()?'[data-step="qty"]':'[data-step="sample"]');s&&s.scrollIntoView({behavior:"smooth",block:"center"});return}
  REQ.push({id:p.id,n:p.n,ci:p.ci,si:p.si,key:p.key,k:p.k||"",r:p.r?p.r.c:"",o:CUR.o,own:CUR.own,design:CUR.design,files:Object.values(CUR.files).flat().map(x=>x.n),sz:CUR.sz,so:CUR.so,dl:CUR.dl,f:CUR.f,m:CUR.m});saveReq();
  if(send)openSign();else toast(T("Added to your request"))}

/* ---------- my request + sign-in ---------- */
function openDlg(html){$("#c3-dlg-b").innerHTML=html;const d=$("#c3-dlg");if(d.showModal)d.showModal();else d.setAttribute("open","")}
function openCart(){Promise.all([...new Set(REQ.map(r=>D.cats[r.ci]&&D.cats[r.ci].n))].map(need)).then(paint);
  openDlg(`<h3>${esc(T("My request"))}</h3>`+(REQ.length?`<ul class="c3-cart">${REQ.map((r,j)=>`<li><img ${r.r?`src="img/ts/${esc(r.r)}.webp" class="on"`:`data-k="${esc(r.k)}"`} alt="" width="64" height="64"><span><b>${esc(T(r.n))}</b><small>${esc(T("Total"))}: <span data-noi18n>${Object.values(r.sz).reduce((a,b)=>a+(+b||0),0)}</span> · ${esc(T(r.so==="sample"?"Paid sample first":"Go straight to the order"))}</small></span><button type="button" class="btn btn-ghost" data-del="${j}">${esc(T("Remove"))}</button></li>`).join("")}</ul><div class="c3-act"><button type="button" class="btn btn-primary" id="c3-sendall">${esc(T("Send my request"))}</button></div>`:`<p>${esc(T("Your request is empty. Pick a product to start."))}</p>`));paint()}
function openSign(){openDlg(`<h3>${esc(T("Sign in to send your request"))}</h3><p>${esc(T("Create a free account or sign in, so your account manager can send you the offer. Your request is saved on this device."))}</p>
  <label class="c3-lab" for="c3-em">${esc(T("Email"))}</label><input id="c3-em" class="in" type="email" autocomplete="email" placeholder="name@company.com"><div class="c3-act"><button type="button" class="btn btn-primary" id="c3-signgo">${esc(T("Continue"))}</button></div><p class="c3-hint" id="c3-signmsg" role="status"></p>`)}
document.addEventListener("click",e=>{const t=e.target;
  if(t.closest("#cartbtn")){openCart();return}
  if(t.closest("#c3-dlg-x")){$("#c3-dlg").close?$("#c3-dlg").close():$("#c3-dlg").removeAttribute("open");return}
  const del=t.closest("[data-del]");if(del){REQ.splice(+del.dataset.del,1);saveReq();openCart();return}
  if(t.closest("#c3-sendall")){openSign();return}
  if(t.closest("#c3-signgo")){const em=$("#c3-em").value.trim();$("#c3-signmsg").textContent=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)?T("Sign-in opens soon. Your request is saved on this device and nothing was sent yet."):T("Please enter a valid email.")}});

/* old links: catalogue.html?cat=N */
const qp=new URLSearchParams(location.search);if(qp.has("cat")&&!location.hash){const n=D.old[qp.get("cat")];const i=D.cats.findIndex(c=>c.n===n);if(i>=0)history.replaceState(null,"","#i="+i)}
saveReq();route();
window.C3_TEST={D,ALL,optionsFor,sizesFor,go,state:()=>CUR,req:()=>REQ};
})();
