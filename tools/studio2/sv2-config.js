/* Productory Design Studio v2: product-type rules (print areas, methods, materials, sizes, packaging).
   Areas: [id, label, help, view, [x0,y0,x1,y1] as fractions of the product outline, [width cm, height cm]] */
var SVC=(function(){
const A=(id,l,h,v,r,cm)=>({id,l,h,v,r,cm});
const TOP=[
 A("ff","Big front print","The main print across the chest and belly","front",[.30,.25,.70,.64],[30,40]),
 A("xf","Whole front","One design from the neck to the hem, from seam to seam","front",[.24,.12,.76,.97],[50,66]),
 A("cc","Centre chest","A wide line across the chest","front",[.35,.22,.65,.34],[25,10]),
 A("lc","Left chest logo","Small logo over the heart","front",[.57,.23,.69,.32],[10,10]),
 A("rc","Right chest","Small logo on the other side","front",[.31,.23,.43,.32],[10,10]),
 A("ls","Left sleeve","On the upper left arm","front",[.83,.19,.95,.31],[8,9]),
 A("rs","Right sleeve","On the upper right arm","front",[.05,.19,.17,.31],[8,9]),
 A("bf","Big back print","The main print across the back","back",[.28,.20,.72,.62],[30,40]),
 A("xb","Whole back","One design from the neck to the hem, from seam to seam","back",[.24,.06,.76,.97],[50,68]),
 A("bu","Upper back","A name or line across the shoulders","back",[.30,.13,.70,.22],[30,8]),
 A("bn","Back neck","A small mark under the collar","back",[.43,.06,.57,.12],[8,4]),
 A("bl","Lower back","Near the hem on the back","back",[.36,.66,.64,.76],[20,8])];
/* long garments (abayas, kaftans, thobes): the places where embroidery goes */
const TRIM=[
 A("nk","Neckline","Below the neck, at the centre front","front",[.36,.05,.64,.25],[22,24]),
 A("ol","Left front edge","A long border down the left side of the opening","front",[.51,.12,.57,.95],[6,110]),
 A("or","Right front edge","A long border down the right side of the opening","front",[.43,.12,.49,.95],[6,110]),
 A("lk","Left cuff","Around the end of the left sleeve","front",[.86,.5,.98,.58],[18,7]),
 A("rk","Right cuff","Around the end of the right sleeve","front",[.02,.5,.14,.58],[18,7]),
 A("hm","Hem border","A band along the bottom edge","front",[.10,.86,.90,.96],[90,10]),
 A("bh","Back hem border","A band along the bottom edge","back",[.10,.86,.90,.96],[90,10])];
const LONG=[
 A("ff","Big front print","The main print on the bodice","front",[.30,.14,.70,.40],[30,40]),
 A("xf","Whole front","One design from the neck to the hem, from seam to seam","front",[.24,.12,.76,.97],[50,120]),
 A("cc","Centre chest","A wide line across the chest","front",[.35,.13,.65,.21],[25,10]),
 A("lc","Left chest logo","Small logo over the heart","front",[.56,.13,.68,.20],[10,10]),
 A("rc","Right chest","Small logo on the other side","front",[.32,.13,.44,.20],[10,10]),
 A("ls","Left sleeve","On the upper left arm","front",[.80,.14,.93,.24],[8,9]),
 A("rs","Right sleeve","On the upper right arm","front",[.07,.14,.20,.24],[8,9]),
 A("hm","Hem border","A band along the bottom edge","front",[.10,.86,.90,.96],[60,10]),
 A("bf","Big back print","The main print on the back","back",[.28,.12,.72,.40],[30,40]),
 A("xb","Whole back","One design from the neck to the hem, from seam to seam","back",[.24,.06,.76,.97],[50,125]),
 A("bn","Back neck","A small mark under the collar","back",[.43,.03,.57,.07],[8,4]),
 A("bh","Back hem border","A band along the bottom edge","back",[.10,.86,.90,.96],[60,10])];
const BOTTOM=[
 A("ll","Left leg","On the front of the left leg","front",[.55,.10,.80,.30],[10,25]),
 A("rl","Right leg","On the front of the right leg","front",[.20,.10,.45,.30],[10,25]),
 A("lo","Left leg, outer side","A long print down the outer side of the leg","front",[.80,.15,.90,.85],[6,70]),
 A("ro","Right leg, outer side","A long print down the outer side of the leg","front",[.10,.15,.20,.85],[6,70]),
 A("lf","Left leg, full length","From the hip to the ankle","front",[.55,.08,.90,.92],[16,80]),
 A("rf","Right leg, full length","From the hip to the ankle","front",[.10,.08,.45,.92],[16,80]),
 A("wl","Both legs, one big design","One design over the whole front, from the waistband to the hem","front",[.08,.08,.92,.92],[40,80]),
 A("wb","Waistband","Across the front waistband","front",[.25,.01,.75,.07],[25,4]),
 A("bp","Back pocket","Over the back pocket","back",[.55,.12,.75,.26],[8,8]),
 A("kl","Back of left leg","On the back of the left leg","back",[.20,.40,.45,.65],[10,25]),
 A("kr","Back of right leg","On the back of the right leg","back",[.55,.40,.80,.65],[10,25])];
/* jeans: both back pockets and the patch on the waistband, placed on each photo (tools/studio2/denim-pockets.json) */
const DENIM=[
 A("bp","Right back pocket","Over the right back pocket","back",[.66,.15,.90,.25],[10,10]),
 A("kq","Left back pocket","Over the left back pocket","back",[.10,.15,.34,.25],[10,10]),
 A("kw","Waist patch at the back","On the waistband, above the right back pocket","back",[.60,.005,.85,.045],[8,4])].concat(BOTTOM.filter(a=>a.id!=="bp"));
const CAP=[A("ff","Front panel","The front of the crown","front",[.28,.22,.72,.60],[12,6]),A("sd","Side","The left side panel","front",[.70,.40,.88,.62],[6,4]),A("bk","Back side","Above the strap","back",[.35,.45,.65,.65],[8,3])];
const BAG=[A("ff","Front","The front of the bag","front",[.18,.30,.82,.85],[35,35]),A("bf","Back side","The back of the bag","back",[.18,.30,.82,.85],[35,35])];
const FLAT=(cm)=>[A("ff","Main face","The whole visible face","front",[.08,.08,.92,.92],cm||[40,40]),A("lg","Corner logo","A small logo in the corner","front",[.70,.74,.90,.92],[8,8])];
const T={
 top:{areas:TOP,meth:["screen-print","dtf","dtg","embroidery","puff-embroidery","vinyl","puff-print","discharge","foil","woven-patch","rubber-patch","chenille-patch"],aop:1,lab:1,mat:"tee",size:"adult",pack:"apparel"},
 long:{areas:LONG,meth:["embroidery","dtf","screen-print","foil","woven-patch","dtg"],aop:1,lab:1,mat:"dress",size:"adult",pack:"apparel-premium"},
 denim:{areas:DENIM,meth:["embroidery","leather-patch","dtf","screen-print","puff-embroidery","discharge","woven-patch","rubber-patch","chenille-patch","vinyl"],aop:1,lab:1,mat:"bottom",size:"adult",pack:"apparel"},
 bottom:{areas:BOTTOM,meth:["dtf","embroidery","screen-print","vinyl","woven-patch","rubber-patch"],aop:1,lab:1,mat:"bottom",size:"adult",pack:"apparel"},
 apron:{areas:[A("ff","Chest","On the bib","front",[.30,.16,.70,.38],[22,12]),A("pk","Pocket","Above the front pocket","front",[.30,.55,.70,.72],[22,10])],meth:["embroidery","screen-print","dtf","woven-patch"],lab:1,mat:"twill",size:"one",pack:"apparel"},
 cap:{areas:CAP,meth:["embroidery","puff-embroidery","woven-patch","rubber-patch","leather-patch","dtf"],lab:1,mat:"cap",size:"cap",pack:"cap"},
 bag:{areas:BAG,meth:["screen-print","dtf","embroidery","woven-patch"],lab:1,mat:"bag",size:"one",pack:"bag"},
 socks:{areas:[A("ff","Leg","The outside of the leg","front",[.22,.04,.78,.55],[8,15])],meth:["knit-in","sublimation"],aop:1,lab:0,mat:"socks",size:"socks",pack:"socks"},
 scarf:{areas:FLAT([60,60]),meth:["sublimation","embroidery"],aop:1,lab:1,mat:"scarf",size:"one",pack:"textile"},
 /* aop: towels printed edge to edge */
 towel:{aop:1,areas:[A("bd","Border","A band near the end","front",[.06,.78,.94,.90],[40,8]),A("lg","Corner logo","A small logo in the corner","front",[.66,.62,.90,.76],[10,8])],meth:["embroidery","jacquard","sublimation"],lab:1,mat:"towel",size:"towel",pack:"textile"},
 bedding:{areas:FLAT([50,50]),meth:["embroidery","digital-print","jacquard"],aop:1,lab:1,mat:"bedding",size:"bed",pack:"textile"},
 pillow:{areas:FLAT([40,40]),meth:["digital-print","embroidery","sublimation"],aop:1,lab:1,mat:"bedding",size:"pillow",pack:"textile"},
 mat:{areas:FLAT([60,170]),meth:["uv-print","sublimation"],aop:1,lab:0,mat:"mat",size:"one",pack:"bag"},
 print:{areas:[A("ff","Printed face","The full printed face","front",[.06,.06,.94,.94],[30,42])],meth:["giclee","uv-print"],aop:0,lab:0,mat:"print",size:"print",pack:"print"},
 "case":{areas:[A("ff","Back of case","The full back","front",[.06,.04,.94,.96],[8,16])],meth:["uv-print","sublimation"],aop:1,lab:0,mat:"case",size:"one",pack:"small"},
 mug:{areas:[A("ff","Wrap print","Around the mug","front",[.10,.14,.80,.88],[20,9])],meth:["sublimation","uv-print"],aop:1,lab:0,mat:"mug",size:"mug",pack:"mug"},
 cup:{areas:[A("ff","Print band","Around the cup","front",[.15,.22,.85,.78],[22,8])],meth:["offset","flexo"],aop:1,lab:0,mat:"paper",size:"cup",pack:"carton"},
 bottle:{areas:[A("ff","Front print","The front of the bottle","front",[.24,.30,.76,.78],[7,10])],meth:["screen-print-hard","uv-print","laser","label"],aop:0,lab:0,mat:"bottle",size:"one",pack:"mug"},
 notebook:{areas:[A("ff","Cover","The front cover","front",[.10,.08,.90,.92],[15,21]),A("lg","Cover logo","A small logo on the cover","front",[.62,.78,.86,.90],[4,2])],meth:["foil","debossing","uv-print","laser"],aop:1,lab:0,mat:"notebook",size:"one",pack:"small"},
 small:{areas:[A("ff","Print area","The printable face","front",[.20,.20,.80,.80],[4,4])],meth:["uv-print","laser","pad-print"],aop:0,lab:0,mat:"none",size:"one",pack:"small"},
 flat:{areas:FLAT([20,20]),meth:["digital-print","uv-print","offset"],aop:1,lab:0,mat:"none",size:"one",pack:"carton"},
 box:{areas:[A("ff","Front face","The face you see first","front",[.14,.20,.86,.82],[20,15]),A("lg","Logo spot","A small foil or emboss logo","front",[.38,.40,.62,.56],[6,4])],meth:["offset","foil","embossing","spot-uv","debossing"],aop:1,lab:0,mat:"board",size:"one",pack:"carton"},
 amenity:{areas:[A("ff","Label","The front label","front",[.24,.36,.76,.72],[4,6])],meth:["label","screen-print-hard","foil"],aop:0,lab:0,mat:"none",size:"one",pack:"carton"}
};
/* decoration methods: name, what it is, best for, photo (img/studio/<id>.webp when we have it) */
const M={
 "screen-print":["Screen print","Ink pushed through a mesh, one colour at a time. Bold and very durable.","1 to 6 flat colours, from 50 pieces",1],
 "dtf":["DTF print","Your design is printed on film and heat pressed. Sharp, full colour.","Photos and many colours, from 1 piece",1],
 "dtg":["DTG print","Printed straight into the cotton, like a paper printer. Very soft.","Detailed full-colour art on cotton, small runs",1],
 "embroidery":["Embroidery","Your logo stitched with thread. Premium and long lasting.","Small logos, chest and caps",1],
 "puff-embroidery":["3D puff embroidery","Stitched over foam so the logo stands up.","Bold logos on caps and chests",1],
 "vinyl":["Vinyl (heat transfer)","Cut coloured film pressed on. Clean solid colour.","Names, numbers and team kits",1],
 "puff-print":["Puff print","Ink that rises when heated. Soft and raised.","Streetwear graphics and text",1],
 "discharge":["Discharge print","Removes the dye so the print is part of the fabric.","Soft vintage look on dark cotton",1],
 "foil":["Foil","A shiny gold, silver or colour metallic layer.","Luxury details and logos",1],
 "woven-patch":["Woven patch","A fine woven badge sewn or pressed on.","Brand badges with small text",1],
 "rubber-patch":["Rubber (PVC) patch","A soft raised rubber badge sewn on.","Outdoor, sport and workwear logos",1],
 "chenille-patch":["Chenille patch","A fluffy towel-like badge.","Varsity letters and college style",1],
 "leather-patch":["Leather patch","Real or faux leather, debossed with your logo.","Caps, denim and bags",1],
 "all-over":["All-over print","Your pattern covers the whole product, seam to seam.","Patterns on white polyester",1],
 "sublimation":["Sublimation","Ink turns to gas and dyes the polyester. Never cracks or peels.","All-over patterns, sportswear, mugs",0],
 "knit-in":["Knitted-in design","The design is knitted into the sock itself.","Logos and stripes on socks",0],
 "jacquard":["Jacquard woven","The pattern is woven into the fabric.","Towels and bedding with a logo",0],
 "digital-print":["Digital print","Full-colour print straight onto the fabric or sheet.","Photos and detailed art",0],
 "uv-print":["UV print","Ink cured instantly with UV light. Sharp on hard surfaces.","Cases, signs, gifts and bottles",0],
 "giclee":["Fine-art print","Museum-quality pigment inks on paper or canvas.","Wall art and posters",0],
 "laser":["Laser engraving","A laser marks the surface. Permanent and elegant.","Steel bottles, pens and leather",0],
 "pad-print":["Pad print","A soft pad transfers ink onto small curved items.","Pens and small gifts",0],
 "screen-print-hard":["Screen print on bottle","Ink printed straight on the glass or plastic.","Bottles and jars, from 500 pieces",0],
 "label":["Printed label","A self-adhesive label with your design.","Bottles and amenities, any quantity",0],
 "offset":["Offset print","High-quality press print on paper and board.","Boxes, cups and print, from 1,000 pieces",0],
 "flexo":["Flexo print","Fast roll printing for cups and bags.","Big runs of cups and bags",0],
 "embossing":["Embossing","Your logo raised up from the board.","Luxury boxes and cards",0],
 "debossing":["Debossing","Your logo pressed into the surface.","Notebooks, leather and boxes",0],
 "spot-uv":["Spot UV","A clear shiny layer on part of the design.","Premium boxes and cards",0]};
/* flat pieces (sheets, towels, scarves, cards...): the print areas of one piece of w x h cm, as shares of its outline. full = to the edges, so a printing method and not a logo method */
const PCS=(function(){const area=(id,l,h,r,full)=>({id,l,h,r,full}),mid=(w,h)=>{const q=Math.min(w*.46,h*.4,40);return [.5-q/2/w,.5-q/2/h,.5+q/2/w,.5+q/2/h]};
  const corner=(w,h)=>{const a=Math.min(14,w*.3),b=Math.min(10,h*.2),e=Math.min(4,w*.05);return [1-(a+e)/w,1-(b+e)/h,1-e/w,1-e/h]},band=(w,h)=>[.05,1-Math.min(10,h*.12)/h-.03,.95,.97];
  const ff=(r,l)=>area("ff",l||"Whole face","One design over the whole piece, edge to edge",r,1);
  const cloth=(w,h)=>[ff([.04,.03,.96,.97]),area("cn","Middle of the piece","A design in the middle","MID"),area("lg","Corner logo","A small logo in the bottom corner","COR"),area("bd","Bottom border","A band along the bottom edge","BAND")].map(a=>Object.assign(a,a.r==="MID"?{r:mid(w,h)}:a.r==="COR"?{r:corner(w,h)}:a.r==="BAND"?{r:band(w,h)}:{}));
  return {cloth,towel:cloth,tag:(w,h,r)=>[ff(r,"Printed face")],face:()=>[ff([.04,.04,.96,.96],"Printed face")],win:(w,h,o)=>{const g=.012,a=[area("ff","Above the window","The clear window is never printed",[o[0],g*2,o[2],o[1]-g*1.5]),area("fb","Below the window","The clear window is never printed",[o[0],o[3]+g*1.5,o[2],1-g*2])];return h*(1-o[3])>=h*o[1]?a.reverse():a},small:()=>[ff([.16,.3,.84,.7],"Print area")],pen:()=>[ff([.42,.3,.68,.7],"Print area")],cupb:()=>[ff([.07,.22,.61,.82],"Print area")],low:()=>[ff([.2,.52,.8,.92],"Print area")],bib:()=>[ff([.18,.5,.82,.9],"Print area")],
    body:()=>[ff([.3,.3,.7,.62],"Big front print"),area("lc","Left chest logo","Small logo over the heart",[.56,.26,.68,.36])],legs:()=>[area("rl","Right leg","On the front of the leg",[.12,.42,.42,.8]),area("ll","Left leg","On the front of the leg",[.58,.42,.88,.8])],
    wear:()=>[area("cc","Centre chest","A wide line across the chest",[.36,.2,.64,.28]),area("lc","Left chest logo","Small logo over the heart",[.56,.17,.66,.22]),area("rl","Right leg","On the front of the leg",[.27,.6,.45,.85]),area("ll","Left leg","On the front of the leg",[.55,.6,.73,.85])],look:()=>[]}})();
/* print sizes by method, in cm: [widest, tallest, smallest side]. Usual machine sizes (DTG table 40 x 53, DTF film 56 wide, jumbo screen 55 x 70, jacket-back embroidery 30);
   the team replaces them with the sizes of our own printers */
/* shirts and jackets with buttoned pocket flaps: the top edge of the flaps in each photo (share of the height). Chest logos and names sit above them */
const FLAP={"pan-overshirt":.308,"pan-yoke-jacket":.322,"pan-jean-jacket":.292,"e-commerce-appa-shirts-m5":.325,"e-commerce-appa-shirts-m6":.318,"e-commerce-appa-shirts-m12":.318,"e-commerce-appa-shirts-m15":.31,"e-commerce-appa-shirts-w15":.305,"e-commerce-appa-shirts-k6":.285,"e-commerce-appa-shirts-u4":.33,"apparel-photogr-jackets-m2":.3,"apparel-photogr-jackets-w2":.292,"denim-trucker-jacket":.312,"denim-oversized-jacket":.31,"denim-kids-jacket":.318,"uniform-catalog-av2":.275,"uniform-catalog-x1":.285,"uniform-catalog-wt10":.315,"uniform-catalog-ww7":.295,"uniform-catalog-cn5":.305,wm_17:.41,ww_16:.4,wf_19:.279,wu_09:.42};
/* wall art with a frame, a rod or a rope: the part that takes the print, as shares of the outline */
const WALL={"pan-large-canvas":[.035,.028,.965,.97],"productory-wall-02":[.055,.045,.945,.955],"productory-wall-15":[.09,.065,.93,.94],"productory-wall-16":[.2,.27,.82,.88],"productory-wall-11":[.12,.27,.89,.96],"productory-wall-12":[.06,.16,.94,.96],"productory-wall-17":[.27,.16,.87,.96],"productory-wall-09":[.15,.13,.86,.87],"productory-wall-04":[.055,.045,.945,.955],"productory-wall-07":[.02,.015,.98,.985],"packaging-comme-pk-45":[.03,.04,.97,.92],"productory-wall-01":[0,0,1,1],"productory-wall-03":[0,0,1,1],"productory-wall-05":[0,0,1,1],"productory-wall-06":[0,0,1,1],"productory-wall-10":[0,0,1,1],"productory-wall-13":[0,0,1,1],"productory-wall-18":[0,0,1,1],"packaging-comme-pk-38":[0,0,1,1],"packaging-comme-pk-39":[0,0,1,1]};
const LIM={"screen-print":[40,50,2],"dtf":[55,100,2],"dtg":[40,50,2],"embroidery":[30,30,1.5],"puff-embroidery":[25,15,2],"vinyl":[48,100,2],"puff-print":[35,45,3],"discharge":[40,50,3],"foil":[35,45,3],"woven-patch":[19,19,2.5],"rubber-patch":[10,10,1.5],"chenille-patch":[30,40,2.5],"leather-patch":[12,10,3]};
/* method photos we have for non-apparel methods: catalogue "Print finishes" photos */
const MPHOTO={"digital-print":"ph:img/studio/digital-print.webp","uv-print":"ph:img/studio/uv-print.webp","giclee":"ph:img/studio/giclee.webp","laser":"ph:img/studio/laser.webp","pad-print":"ph:img/studio/pad-print.webp","knit-in":"ph:img/studio/knit-in.webp","jacquard":"ph:img/studio/jacquard.webp","screen-print-hard":"ph:img/studio/screen-print-hard.webp","label":"ph:img/studio/label.webp","offset":"ph:img/studio/offset.webp","flexo":"ph:img/studio/flexo.webp","sublimation":"img:img/studio/all-over.webp","foil":"Print finishes|Gold hot foil","embossing":"Print finishes|Blind embossing","debossing":"Print finishes|Debossing","spot-uv":"Print finishes|Spot UV gloss"};
/* materials: [id, name, about, composition, swatch photo key (catalogue Fabrics & trims) ] */
const F=(id,n,a,c,ph)=>({id,n,a,c,ph});
const MAT={
 tee:[F("carded-cotton","Standard cotton","Soft everyday cotton at a good price.","100% cotton","Fabrics & trims|Single jersey"),F("combed-cotton","Combed ring-spun cotton","Smoother and softer, with a premium feel.","100% combed cotton","img:img/studio/combed-cotton.webp"),F("egyptian-cotton","Egyptian cotton","Long, fine fibres. Very soft and strong.","100% Egyptian cotton","img:img/studio/egyptian-cotton.webp"),F("cvc-heather","Cotton-rich blend (CVC)","Mostly cotton with some polyester. Keeps its shape.","60% cotton, 40% polyester","img:img/studio/cvc-heather.webp"),F("pique","Cotton pique","Honeycomb texture, the classic polo fabric.","100% cotton","Fabrics & trims|Pique"),F("polyester","Polyester (sports)","Light and quick-drying. Needed for all-over print.","100% polyester","img:img/studio/polyester.webp"),F("french-terry","French terry","Loops inside, smooth outside. For sweatshirts.","100% cotton","Fabrics & trims|French terry"),F("fleece","Brushed fleece","Warm and fluffy inside. For hoodies.","80% cotton, 20% polyester","Fabrics & trims|Fleece"),F("poplin","Cotton poplin","Crisp and smooth. For shirts.","100% cotton","Fabrics & trims|Cotton poplin"),F("oxford","Oxford cloth","Soft basket weave. For casual shirts.","100% cotton","Fabrics & trims|Oxford cloth"),F("twill","Poly-cotton twill","Strong and easy care. For uniforms and jackets.","65% polyester, 35% cotton","Fabrics & trims|Cotton twill")],
 dress:[F("crepe","Crepe","Light, flowing and does not crease easily.","100% polyester","Fabrics & trims|Crepe"),F("nida","Nida","The classic abaya fabric: matte, soft and light.","100% polyester","ph:img/studio/mat-nida.webp"),F("chiffon","Chiffon","Sheer and airy, for layers.","100% polyester","Fabrics & trims|Chiffon"),F("linen","Linen","Natural, breathable, for summer.","100% linen","Fabrics & trims|Linen"),F("satin","Satin","Smooth with a soft shine.","100% polyester","Fabrics & trims|Polyester satin"),F("jersey","Cotton jersey","Stretchy and comfortable.","95% cotton, 5% elastane","Fabrics & trims|Single jersey")],
 bottom:[F("fleece","Brushed fleece","Warm joggers and track pants.","80% cotton, 20% polyester","Fabrics & trims|Fleece"),F("twill","Cotton twill","Strong trousers and uniforms.","100% cotton","Fabrics & trims|Cotton twill"),F("polyester","Polyester (sports)","Light and quick-drying.","100% polyester","img:img/studio/polyester.webp"),F("denim","Denim","Classic jeans fabric.","100% cotton","Fabrics & trims|Denim")],
 twill:[F("twill","Poly-cotton twill","Strong, easy to wash.","65% polyester, 35% cotton","Fabrics & trims|Cotton twill"),F("canvas","Cotton canvas","Heavy and durable.","100% cotton","Fabrics & trims|Cotton canvas")],
 cap:[F("twill","Cotton twill","The classic cap fabric.","100% cotton","Fabrics & trims|Cotton twill"),F("mesh","Twill with mesh back","Cool and breathable trucker style.","Cotton front, polyester mesh","ph:img/studio/mat-cap-mesh.webp"),F("polyester","Performance polyester","Light, for running and sport.","100% polyester","img:img/studio/polyester.webp")],
 bag:[F("canvas","Cotton canvas","Thick and strong.","100% cotton, 10 to 12 oz","Fabrics & trims|Cotton canvas"),F("jute","Jute","Natural and eco-friendly.","100% jute","Bags|Jute tote"),F("non-woven","Non-woven","Light and low cost.","Polypropylene","Bags|Non-woven shopping bag"),F("polyester","Polyester","Light and water resistant.","100% polyester","img:img/studio/polyester.webp")],
 canvas:[F("canvas","Cotton canvas","Thick and strong.","100% cotton, 10 to 12 oz","Fabrics & trims|Cotton canvas")],
 pubag:[F("pu","PU leather","Soft leather look.","PU","Stationery & print|Leather diary"),F("canvas","Cotton canvas","Thick and strong.","100% cotton, 10 to 12 oz","Fabrics & trims|Cotton canvas")],
 polybag:[F("polyester","Polyester","Light and water resistant.","100% polyester","img:img/studio/polyester.webp"),F("canvas","Cotton canvas","Thick and strong.","100% cotton, 10 to 12 oz","Fabrics & trims|Cotton canvas")],
 socks:[F("combed","Combed cotton","Soft everyday socks.","80% cotton, 17% polyamide, 3% elastane","img:img/studio/combed-cotton.webp"),F("bamboo","Bamboo viscose","Very soft and cool.","70% bamboo, 25% polyamide, 5% elastane","ph:img/studio/mat-bamboo.webp"),F("poly","Polyester (sublimation)","Needed for all-over print.","95% polyester, 5% elastane","img:img/studio/polyester.webp")],
 scarf:[F("chiffon","Chiffon","Light and airy.","100% polyester","Fabrics & trims|Chiffon"),F("jersey","Jersey","Stretchy and easy.","95% viscose, 5% elastane","Fabrics & trims|Single jersey"),F("satin","Satin","Smooth with a soft shine.","100% polyester","Fabrics & trims|Polyester satin")],
 towel:[F("terry","Cotton terry","Soft and absorbent.","100% cotton, 450 to 600 gsm","Fabrics & trims|Terry towelling"),F("waffle","Waffle cotton","Light, quick-drying.","100% cotton","Fabrics & trims|Waffle knit")],
 bedding:[F("percale","Cotton percale","Crisp and cool, hotel style.","100% cotton, 200 to 300 thread count","Fabrics & trims|Cotton poplin"),F("sateen","Cotton sateen","Smooth with a soft shine.","100% cotton, 300 thread count","Fabrics & trims|Cotton sateen"),F("microfibre","Microfibre","Soft and low cost.","100% polyester","ph:img/studio/mat-microfibre.webp")],
 mat:[F("tpe","TPE foam","Light with good grip.","TPE","Fitness accessories|Yoga mat"),F("rubber","Natural rubber","Heavy grip for studios.","Natural rubber","ph:img/studio/mat-rubber.webp")],
 print:[F("matte","Matte paper","Deep colours, no shine.","200 gsm matte","Wall art & prints|Matte poster A2"),F("canvas","Canvas","Stretched on a wooden frame.","Cotton canvas","Wall art & prints|Stretched canvas A4"),F("acrylic","Acrylic","Glossy and modern.","5 mm acrylic","Wall art & prints|Acrylic print A4")],
 "case":[F("silicone","Soft silicone","Soft touch and grip.","Silicone","Phone cases & accessories|Soft silicone case"),F("hard","Hard case","Slim and glossy.","Polycarbonate","Phone cases & accessories|Case for iPhone 16"),F("tough","Tough double layer","Extra drop protection.","TPU and polycarbonate","Phone cases & accessories|Tough double layer case")],
 mug:[F("ceramic","White ceramic","The classic mug.","Ceramic","Drinkware|Ceramic mug"),F("enamel","Enamel","Light camping style.","Enamel on steel","Drinkware|Enamel mug")],
 paper:[F("single","Single wall","For cold drinks or with a sleeve.","Food-grade paper","Food service packaging|Single wall hot cup"),F("double","Double wall","No sleeve needed for hot drinks.","Food-grade paper","Food service packaging|Double wall hot cup")],
 bottle:[F("steel","Stainless steel","Keeps drinks hot or cold.","Stainless steel","Drinkware|Stainless steel water bottle"),F("glass","Glass","Clean and premium.","Glass","Drinkware|Glass bottle"),F("tritan","Tritan plastic","Light and strong, BPA-free.","Tritan","ph:img/studio/mat-tritan.webp")],
 notebook:[F("pu","PU leather","Soft leather look.","PU","Stationery & print|Leather diary"),F("linen","Linen cover","Textured and elegant.","Linen on board","ph:img/studio/mat-linen.webp"),F("kraft","Kraft","Natural and eco.","Recycled board","ph:img/studio/mat-kraft.webp")],
 board:[F("folding","Folding carton","Light printed board.","300 to 400 gsm board","Boxes|Folding carton"),F("rigid","Rigid board","Strong luxury box.","1.5 to 2 mm board","Luxury rigid boxes|Lid and base rigid box"),F("corrugated","Corrugated","Strong for shipping.","E-flute","Boxes|Mailer box")],
 none:[]};
/* sizes */
const SZ={adult:["XS","S","M","L","XL","2XL","3XL"],kids:["2-4","4-6","6-8","8-10","10-12","12-14"],baby:["0-3m","3-6m","6-12m","12-18m","18-24m"],cap:["S/M","L/XL"],socks:["35-38","39-42","43-46"],
 towel:["Hand","Bath","Beach"],bed:["Single","Double","Queen","King"],pillow:["40 x 40 cm","50 x 50 cm","50 x 75 cm"],mug:["11 oz","15 oz"],print:["A4","A3","A2","A1"],cup:["8 oz","12 oz","16 oz"],one:["One size"]};
/* packaging. PKD = every pack we can show: name, what it is (the pictures are in box.js). PACKS = which packs fit which product, by shape, size and how easily it breaks.
   The first line that matches wins; the first pack in it is the one we suggest */
const PKD={
 "polybag":["Clear polybag","A clear recyclable bag that keeps dust and moisture out."],
 "clear-bag":["Clear plastic bag","A clear bag made to the size of the product. It keeps dust and water out."],
 "scarf-box":["Scarf gift box","A flat box with a lid. The scarf lies in white tissue paper."],
 "sock-band":["Paper band","A printed paper band around the folded pair."],
 "sock-card":["Hanging card","A printed card that holds the pair and hangs in the shop."],
 "towel-band":["Paper band","A printed paper band around the folded towel."],
 "towel-ribbon":["Ribbon and tag","A towel set tied with a ribbon and your printed tag."],
 "blanket-band":["Paper band","A wide printed paper band around the folded blanket."],
 "umbrella-sleeve":["Fabric sleeve","A cloth sleeve in your colour that the customer keeps."],
 "cap-box":["Cap box","A strong box that keeps the shape of the cap."],
 "lipstick-card":["Blister card","A printed card with a clear cover, ready to hang in the shop."],
 "mascara-card":["Blister card","A printed card with a clear cover, ready to hang in the shop."],
 "poly-mailer":["Printed mailer bag","Your logo on a strong postal bag."],
 "bubble-mailer":["Bubble mailer","A padded envelope for small and flat things sent by post."],
 "tissue":["Tissue wrap and sticker","Wrapped in tissue with your sticker seal."],
 "belly-band":["Paper sleeve","A printed paper band that slides over the box or the book."],
 "hang-tag":["Hang tag","A printed card tied to the product, ready for the shop."],
 "drawstring":["Fabric drawstring bag","A cloth bag the customer can use again."],
 "garment-bag":["Garment bag","Hung and covered, ready for the shop."],
 "mailer-box":["Printed mailer box","For online shops: your colours and logo, inside and out."],
 "flat-box":["Flat printed box","A light, slim board box made to the size of the product."],
 "cube-box":["Square printed box","A strong small box for mugs, jars and other round things."],
 "shoe-box":["Shoe box","A strong box with a lid. Each pair is wrapped in paper inside."],
 "perfume-box":["Perfume box","A thick, smooth box that stands on the shelf."],
 "display-box":["Counter display box","Holds many pieces and opens on the shop counter."],
 "window-box":["Window box","Shows the product inside."],
 "pillow-box":["Pillow box","A small curved box for light things."],
 "bottle-box":["Tall slim box","A thin board box, made to the exact size of the product."],
 "tube":["Round tube box","For round and rolled things: bottles, posters, wallpaper."],
 "gift-box":["Rigid gift box","A strong lidded box for gifts and launches."],
 "magnetic-box":["Magnetic gift box","A flat luxury box with a magnetic lid."],
 "gift-bag":["Luxury paper bag","A strong paper bag with rope handles, for the shop."],
 "art-box":["Flat art box","A slim, strong box made to the size of the piece, with foam corners inside."],
 "crate":["Wooden crate","A slim wooden case. The safest choice for glass, mirrors and large frames."],
 "white-carton":["White carton","Each product goes in a clear bag first, then in a strong white carton."],
 "carton":["Shipping carton","A strong carton for many pieces. Every piece is protected inside."]};
const PACKS=[
 /* wall art: only soft sheets can be rolled. Everything stiff travels flat */
 [/roll up banner/,"carton"],
 [/poster(?! frame)/,"tube art-box",/framed/],[/wallpaper|wall sticker|growth chart/,"tube"],[/tapestry|wall flag/,"clear-bag tube"],
 [/acrylic print|mirror|framed poster|calligraphy canvas/,"art-box crate"],[/canvas a4|round canvas|panoramic|gallery set|aluminium print|wood print|name sign|framed canvas/,"art-box white-carton"],[/photo frame/,"flat-box art-box"],
 /* fitness */
 [/yoga mat|pilates mat|foam roller/,"clear-bag white-carton"],[/dumbbell/,"white-carton"],[/resistance band|skipping rope/,"drawstring flat-box"],[/yoga block/,"clear-bag"],[/gym gloves|headband|wristband set|under cap|neck gaiter|swim turban|bonnet/,"clear-bag hang-tag"],
 /* bedding: big and soft, always in clear plastic; filled things then go in a white carton */
 [/mattress|topper|filled duvet|duvet comforter|filled pillow|foam pillow|fibre.*pillow|down pillow|neck pillow|body pillow|kids pillow|weighted|electric/,"clear-bag white-carton"],
 [/duvet cover|sheet|bedding set|sateen|pillowcase/,"clear-bag drawstring",/mask/],[/bed skirt|pillow protector|curtain/,"clear-bag white-carton"],
 [/baby hat|bib|swaddle/,"window-box clear-bag",/bib apron|overalls|training/],[/baby (knit )?blanket|receiving|hooded baby/,"clear-bag magnetic-box"],
 [/travel blanket|picnic/,"clear-bag drawstring"],[/bedspread|coverlet/,"clear-bag white-carton"],[/blanket|throw\b/,"blanket-band clear-bag white-carton",/wearable/],[/wearable/,"clear-bag white-carton"],
 [/bathrobe|robe\b/,"clear-bag drawstring magnetic-box"],[/bath mat/,"clear-bag white-carton"],[/hooded/,"clear-bag magnetic-box"],[/^(sage )?bath towels|hand and face towels/,"towel-ribbon towel-band clear-bag white-carton"],[/towel/,"towel-band clear-bag white-carton"],[/napkin/,"clear-bag flat-box"],[/cushion/,"clear-bag white-carton"],
 /* phones and small electronics */
 [/laptop skin|phone strap/,"clear-bag bubble-mailer"],[/tablet case/,"flat-box bubble-mailer"],[/speaker/,"cube-box magnetic-box"],[/power bank|charger|charging|usb|earbuds|cable organiser/,"flat-box magnetic-box"],[/phone case|case for|silicone case|magsafe|case with|layer case|flip case|phone grip/,"flat-box clear-bag bubble-mailer"],
 /* drinks: tall ones in tall boxes, mugs and cups in square boxes */
 [/bottle bag/,"clear-bag carton"],
 [/water bottle|sports bottle|glass bottle|steel bottle|shaker|tumbler|tall drinking glass/,"bottle-box tube white-carton",/aftershave|packag|drinks/],[/\bmug|glass cup|can cup|^ceramic$/,"cube-box gift-box window-box white-carton"],[/coaster/,"flat-box gift-box"],
 /* desk and gifts */
 [/pen gift set|executive gift/,"gift-bag white-carton"],[/\bpen\b/,"bottle-box clear-bag",/eyeliner|notepad/],[/welcome kit|gift box|food box|hamper/,"gift-bag white-carton",/packag|boxes/],
 [/calendar|desk planner/,"clear-bag flat-box"],[/notebook|diary|hard cover/,"clear-bag belly-band magnetic-box"],[/wallet|card holder|passport/,"flat-box magnetic-box drawstring"],[/luggage tag/,"flat-box clear-bag"],[/desk organiser/,"white-carton"],[/sticky notes/,"clear-bag"],[/mouse pad/,"clear-bag flat-box"],
 [/umbrella/,"umbrella-sleeve bottle-box"],[/keychain/,"clear-bag flat-box"],[/badge|magnet|wristband/,"clear-bag flat-box",/case/],[/lanyard/,"clear-bag carton"],[/sticker/,"clear-bag bubble-mailer"],[/jigsaw|puzzle/,"clear-bag gift-bag"],
 /* things people wear */
 [/^sheer shayla/,"clear-bag pillow-box magnetic-box"],[/\btie\b|bow tie/,"flat-box magnetic-box clear-bag",/blouse/],[/apron|surgical|chef|security cap|head scarf/,"clear-bag carton"],[/fedora|panama|wide brim/,"gift-box white-carton"],[/amira|khimar|niqab|turban hijab|sports hijab/,"clear-bag pillow-box magnetic-box"],[/hijab|scarf|shawl|shayla$|pashmina|wrap$/,"clear-bag scarf-box pillow-box",/abaya|dress|burkini/],
 [/eye mask/,"flat-box drawstring"],
 [/messenger|briefcase|laptop bag|duffel|weekender|conference|lunch/,"clear-bag drawstring white-carton"],
 [/tote|jute bag|shopping bag|laundry|gym sack|drawstring|shoe bag|garment bag|gift bag|non woven/,"clear-bag carton",/leather|women/],[/pouch|pencil case|laptop sleeve|document/,"clear-bag drawstring",/food|packag|coffee|nuts|fruit/],
 /* beauty: a box made to the exact size of the product */
 [/perfume bottle|aftershave/,"perfume-box magnetic-box gift-bag",/packag|box/],[/oud oil|body mist|beard oil|setting spray|foundation/,"bottle-box display-box"],[/bakhoor/,"gift-bag white-carton"],[/sachet|sheet mask/,"display-box flat-box"],[/soap/,"flat-box belly-band"],
 [/brush set/,"drawstring flat-box"],[/nail polish/,"display-box cube-box"],[/^lipstick/,"bottle-box lipstick-card display-box"],[/^mascara/,"bottle-box mascara-card display-box"],[/\blip|mascara|eyeliner|concealer|deodorant/,"bottle-box display-box",/slipper/],[/palette|compact/,"flat-box display-box"],[/hair wax/,"cube-box display-box"]];
/* when no line matches, by the family of the product */
const PACKT={premium:"garment-bag magnetic-box clear-bag",dress:"garment-bag clear-bag mailer-box",uniform:"clear-bag carton",suit:"garment-bag carton",swim:"clear-bag drawstring mailer-box",jacket:"garment-bag clear-bag mailer-box",baby:"clear-bag gift-box",shoes:"shoe-box drawstring",
 /* the photos of the folded polybag and the tissue wrap show a T-shirt, so only T-shirts use them */
 tee:"polybag poly-mailer tissue mailer-box",apparel:"clear-bag poly-mailer mailer-box",cap:"clear-bag mailer-box white-carton",peak:"cap-box clear-bag white-carton",bag:"drawstring clear-bag white-carton",socks:"sock-band sock-card clear-bag",ankle:"sock-card sock-band clear-bag",textile:"clear-bag white-carton",small:"flat-box clear-bag",mug:"cube-box white-carton",print:"art-box carton",carton:"carton"};
const FRAGILE=/acrylic print|mirror|framed|photo frame|calligraphy|glass|ceramic|(?<!enamel |enamel camping )\bmug|coaster|perfume|foundation|dropper|nail polish|jar\b|roll.?on|oil roller|syrup|aftershave|compact|palette/;
function packBase(x,cat,sub){const n=x.n.toLowerCase(),m=n+" "+sub.toLowerCase(),t=T[x.t]?x.t:"flat",L=k=>k.split(" "),K=k=>L(PACKT[k]);
  if(/^Packaging/.test(cat))return /label|sticker|tag|card|sachet|zip lock|vacuum|flyer|booklet|brochure|voucher|letterhead|menu|napkin/.test(n)?["clear-bag","carton"]:/a2 poster/.test(n)?["tube","carton"]:["carton"];
  if(/^Food/.test(cat)||/Welcome/.test(sub))return /sachet|chocolate bar|pouch|snack pack/.test(n)?["display-box","carton"]:/\btin\b/.test(n)?["cube-box","carton"]:/jar/.test(n)?["cube-box","carton"]:/capsule|bag|coffee pack/.test(n)?["carton"]:/box|tray/.test(n)?["gift-bag","carton"]:/syrup/.test(n)?["bottle-box","carton"]:["carton"];
  if(/^Hotel/.test(cat))return /laundry|door hanger|key card|notepad/.test(n)?["clear-bag","carton"]:["carton"];
  const wear=/^(top|bottom)$/.test(t);
  if(/^Uniforms/.test(cat)&&wear)return K(/blazer|suit|waistcoat|abaya/.test(n)&&!/boiler/.test(n)||/doorman|chauffeur/.test(n)?"suit":"uniform");
  if(!wear||/robe|under cap|gaiter|turban|headband|swim hijab|blanket|eye mask|baby hat|bib$|shayla$/.test(n)&&!/burkini|kimono abaya|with shayla|training bib/.test(n))for(const [q,l,no] of PACKS)if(q.test(n)&&!(no&&no.test(m)))return L(l);
  if(/shoe|slipper|sandal|slide|clog|boot/.test(n)&&!/bootcut/.test(n))return K("shoes");
  if(t==="socks")return K(/ankle|no show|quarter|toe|grip/.test(n)?"ankle":"socks");
  if(t==="cap"&&/\bcap\b/.test(n)&&!/cadet|newsboy|under|desert/.test(n))return K("peak");
  if(wear)return K(/\bbaby\b|newborn|romper|sleepsuit|bodysuit/.test(n)?"baby":/burkini|swim|bikini|tankini|rash guard/.test(m)&&!/tennis/.test(n)?"swim":/tennis|nightgown|t-shirt dress|sweatshirt dress|hoodie dress|polo dress|tank dress/.test(n)?"apparel":/abaya|kaftan|caftan|jalabiya|jellaba|galabeya|bisht|thobe|kandura|dishdasha|evening|cocktail|occasion|bridesmaid|party|takchita|gandoura|burnous|jabador|daraa/.test(n)?"premium":/dress|gown/.test(n)||/^dresses/i.test(sub)?"dress":/jacket|coat|blazer|parka|puffer/.test(n)?"jacket":/^T-shirts/.test(sub)&&!/polo|tank|sleeveless|henley/.test(n)||/\bt-shirt$/.test(n)?"tee":"apparel");
  return K((T[t]||T.flat).pack in PACKT?(T[t]||T.flat).pack:"carton")}
/* the whole range: what every family can also be sold in. The first pack stays the one we suggest */
const PKX=[
 [n=>/wallpaper|wall sticker|growth chart|roll.?up banner/.test(n),"carton"],[(n,b,c)=>/^Wall/.test(c)&&!/tapestry|flag/.test(n),"art-box white-carton carton"],[(n,b)=>b[0]==="carton","white-carton"],
 [(n,b,c)=>/^Packaging/.test(c),"white-carton"],[(n,b,c)=>/^Food/.test(c),"gift-bag gift-box mailer-box white-carton"],[(n,b,c)=>/^Hotel/.test(c),"drawstring gift-bag mailer-box white-carton"],
 [(n,b)=>b[0]==="shoe-box","gift-bag mailer-box poly-mailer white-carton"],[(n,b)=>/^sock/.test(b[0]),"gift-bag gift-box drawer card-env drawstring poly-mailer kraft-mailer"],
 [(n,b)=>b[0]==="cap-box","gift-bag gift-box drawstring mailer-box"],[(n,b)=>b.includes("scarf-box"),"gift-bag drawstring magnetic-box drawer mailer-box poly-mailer kraft-mailer card-env tissue"],
 [(n,b)=>/^towel/.test(b[0]),"gift-bag drawstring gift-box mailer-box tissue"],[(n,b)=>b[0]==="blanket-band","gift-bag drawstring gift-box mailer-box"],[n=>/bathrobe|robe\b/.test(n),"gift-bag gift-box mailer-box poly-mailer tissue"],
 [n=>/yoga mat|pilates mat|foam roller/.test(n),"drawstring carton gift-bag"],[n=>/dumbbell/.test(n),"carton gift-box"],[n=>/resistance band|skipping rope|gym gloves|headband|wristband set|under cap|gaiter|turban|bonnet|eye mask|yoga block/.test(n),"clear-bag drawstring gift-bag mailer-box poly-mailer kraft-mailer"],
 [n=>/mattress|topper/.test(n),""],[n=>/filled duvet|duvet comforter|pillow(?!case)|weighted|electric/.test(n),"drawstring"],[n=>/duvet cover|sheet|bedding set|sateen|pillowcase|bedspread|coverlet|curtain|bed skirt|travel blanket|picnic|throw/.test(n),"drawstring gift-box gift-bag mailer-box white-carton"],[n=>/napkin|cushion|bath mat/.test(n),"drawstring gift-box gift-bag mailer-box"],[n=>/bib|swaddle|baby|hooded/.test(n),"window-box gift-bag gift-box drawstring mailer-box tissue"],
 [n=>/perfume bottle|aftershave/.test(n),"gift-box drawer tube drawstring mailer-box"],[n=>/bakhoor|oud oil|body mist|beard oil|setting spray|foundation|soap|nail polish|lipstick|\blip|mascara|eyeliner|concealer|deodorant|palette|compact|hair wax|brush set|sachet|sheet mask/.test(n),"drawer magnetic-box gift-bag drawstring mailer-box"],
 [n=>/phone case|case for|silicone case|magsafe|case with|layer case|flip case|phone grip|tablet case|laptop skin/.test(n),"pillow-box drawer gift-bag kraft-mailer"],[n=>/speaker|power bank|charger|charging|usb|earbuds|cable organiser/.test(n),"drawer gift-bag mailer-box white-carton"],
 [(n,b)=>/^cube-box/.test(b[0]),"gift-box gift-bag mailer-box white-carton"],[(n,b)=>b[0]==="bottle-box"&&/bottle|shaker|tumbler|glass/.test(n),"gift-box gift-bag drawstring mailer-box"],[n=>/coaster|calendar|planner|notebook|diary|hard cover|mouse pad|notepad|\bpen\b|sticky notes|puzzle|jigsaw/.test(n),"gift-box gift-bag mailer-box kraft-mailer"],
 [n=>/wallet|card holder|passport|luggage tag|keychain|umbrella|\btie\b|bow tie/.test(n),"gift-bag gift-box drawer mailer-box kraft-mailer"],[n=>/badge|magnet|wristband|lanyard|sticker|desk organiser/.test(n),"gift-bag kraft-mailer mailer-box"],[n=>/pen gift set|executive gift|welcome kit|gift box|hamper/.test(n),"gift-box magnetic-box mailer-box"],
 [(n,b)=>b.includes("art-box")||b[0]==="tube","art-box white-carton carton"],[n=>/fedora|panama|wide brim|hat\b/.test(n),"gift-bag mailer-box"],[n=>/amira|khimar|niqab|sheer shayla/.test(n),"gift-bag drawstring drawer mailer-box poly-mailer kraft-mailer card-env"],[n=>/apron|chef|surgical|security cap|head scarf/.test(n),"drawstring poly-mailer kraft-mailer paper-wrap mailer-box"],
 [n=>/tote|bag\b|backpack|duffel|weekender|briefcase|messenger|pouch|pencil case|sleeve|clutch|purse|sack/.test(n),"gift-bag tissue drawstring clear-bag mailer-box poly-mailer white-carton"]];
const PKW={premium:"mailer-box gift-bag gift-box drawer tissue drawstring paper-wrap poly-mailer",dress:"gift-bag gift-box drawer tissue paper-wrap poly-mailer kraft-mailer drawstring",uniform:"drawstring garment-bag paper-wrap poly-mailer kraft-mailer mailer-box white-carton",suit:"clear-bag gift-bag mailer-box magnetic-box",swim:"gift-bag gift-box tissue paper-wrap card-env tube-tee poly-mailer silver",jacket:"gift-bag gift-box tissue poly-mailer kraft-mailer white-carton",baby:"window-box mailer-box gift-bag drawer tissue drawstring card-env poly-mailer",apparel:"drawstring gift-bag gift-box drawer tissue paper-wrap card-env kraft-mailer silver",tee:"clear-bag drawstring gift-bag gift-box drawer paper-wrap card-env tube-tee kraft-mailer silver"};
const PKO="polybag clear-bag zip-clear zip-black zip-grey zip-white drawstring garment-bag gift-bag kraft-window umbrella-sleeve poly-mailer bubble-mailer kraft-mailer silver mailer-box gift-box magnetic-box drawer window-box flat-box pillow-box scarf-box cap-box shoe-box perfume-box bottle-box cube-box display-box tube tube-tee art-box crate white-carton carton sock-band sock-card towel-ribbon towel-band blanket-band belly-band tissue paper-wrap card-env lipstick-card mascara-card hang-tag".split(" ");
const famOf=l=>{const s=l.join(" ");return Object.keys(PKW).find(k=>PACKT[k]===s)};
function packIds(x,cat,sub){let b=packBase(x,cat,sub);const n=x.n.toLowerCase(),wear=/^(top|bottom)$/.test(x.t),f=wear&&famOf(b);
  /* only the round-neck T-shirt is on the photo of the plain polybag */
  if(f==="tee"&&b[0]==="polybag")b=["clear-bag"].concat(b.slice(1));
  let a=f?PKW[f]:"";if(!f){const h=PKX.find(q=>q[0](n,b,cat));a=h?h[1]:"gift-bag mailer-box white-carton"}
  a=a.split(" ").filter(Boolean);
  /* thick clothes do not fit in a thin envelope or a small tube */if(/puffer|parka|coat|fleece|sherpa|hoodie|sweatshirt|jacket|blazer|onesie/.test(n))a=a.filter(k=>!/^(card-env|tube-tee|silver|paper-wrap)$/.test(k));
  return [b[0]].concat(PKO.filter(k=>k!==b[0]&&(b.includes(k)||a.includes(k))))}
const PGR={"bag":"polybag clear-bag zip-clear zip-black zip-grey zip-white drawstring garment-bag gift-bag kraft-window umbrella-sleeve".split(" "),"mail":"poly-mailer bubble-mailer kraft-mailer silver".split(" "),"pap":"sock-band sock-card towel-ribbon towel-band blanket-band belly-band tissue paper-wrap card-env lipstick-card mascara-card hang-tag".split(" ")};
const packGrp=k=>Object.keys(PGR).find(g=>PGR[g].includes(k))||"box";
/* colours for white templates */
const COL=[["White","#FFFFFF"],["Off white","#F3EEE3"],["Black","#25252A"],["Charcoal","#4A4B50"],["Heather grey","#B6B8BD"],["Navy","#26345E"],["Royal blue","#2F57B8"],["Sky blue","#A9C8E8"],["Bottle green","#2F5240"],["Olive","#6B7550"],["Sage","#B9C4A8"],["Sand","#D9CBB0"],["Camel","#B58A5A"],["Burgundy","#7A2433"],["Red","#C8322F"],["Coral","#E8674F"],["Blush","#E9C3C0"],["Mustard","#D7A532"]];
const LABELS=[["printed","Printed neck label","Printed inside the neck, nothing to scratch."],["woven","Woven label","A sewn-in label woven with your brand."],["satin","Satin label","Smooth and soft, with a premium shine."],["none","No brand label","Only the care label required by law."]];
/* no model photo of its own yet: the model photo of a product with nearly the same cut, and we say so. Remove a line when the real photo comes (photo prompts STUDIO 13 to 17) */
const LIKE={},/* under caps and ring shapes: the only front place that is cloth and not an opening */
/* model photos that already show the real colour of the product */OWNCOL=/^(wf_19|ww_16|wm_17|wm_10|wu_07|wu_09|x13_(09|10|11|20|21|22|23)|x14_41|x15_(31|40|45)|x17_(14|21|23)|x18_(20|23|33)|x19_(07|08|14|15|16|17|24)|x25_41|x26_(04|05|06|07|08|09|10)|x27_(04|10|12|13|30|31|34)|x28_(03|20|27|30|35)|x45_)/,
/* sets whose top ends well above the point where the legs part: cm to go up */LOWB={"uniform-catalog-hk2":7,"uniform-catalog-hk4":9,"uniform-catalog-hk11":31,"uniform-catalog-ww10":36},
/* see-through plates: the empty middle of the cut-out is filled, so a print has something to sit on */FILL={"productory-drin-drink-18":[[.33,.372],[.683,.372],[.697,.39],[.697,.885],[.68,.91],[.345,.937],[.317,.915],[.317,.39]]},
/* the front opening. OPENT: photos of garments worn open, the edge of the left and of the right half of the picture, [row, place] in fractions of the photo.
   LAPEL: a collar, a V or a wrap lies over the chest, so there is no print across the front. TOPZ: a V neck, a short zip or a placket ends here (part of the height of the garment), a print across the front starts below it. BTN: more products that open all the way down */
OPENT={"pan-long-jacket":[[[0.09,0.487],[0.16,0.479],[0.22,0.475],[0.28,0.473],[0.46,0.474],[0.58,0.477],[0.7,0.482],[0.82,0.486],[0.95,0.487]],[[0.09,0.514],[0.16,0.518],[0.22,0.523],[0.28,0.526],[0.4,0.526],[0.52,0.523],[0.64,0.519],[0.76,0.516],[0.88,0.513],[0.95,0.513]]],"pan-linen-robe":[[[0.07,0.47],[0.16,0.474],[0.22,0.479],[0.28,0.484],[0.34,0.488],[0.46,0.491],[0.52,0.493],[0.7,0.493],[0.95,0.49]],[[0.07,0.54],[0.16,0.529],[0.22,0.524],[0.28,0.519],[0.34,0.514],[0.4,0.511],[0.46,0.508],[0.58,0.504],[0.7,0.505],[0.88,0.511],[0.95,0.512]]],"x18_01f":[[[0.214,0.4363],[0.237,0.4646],[0.269,0.4811],[0.309,0.4941],[0.356,0.4953],[0.411,0.4953],[0.475,0.4965],[0.554,0.4965],[0.633,0.4965],[0.712,0.4988],[0.791,0.5],[0.862,0.5012]],[[0.214,0.566],[0.237,0.5472],[0.269,0.5307],[0.309,0.5177],[0.356,0.5177],[0.411,0.5189],[0.475,0.52],[0.554,0.5236],[0.633,0.5259],[0.712,0.5271],[0.791,0.5295],[0.862,0.5318]]],"x18_02f":[[[0.214,0.4363],[0.237,0.4646],[0.269,0.5024],[0.309,0.4988],[0.356,0.4976],[0.411,0.4976],[0.475,0.4976],[0.554,0.4976],[0.633,0.4965],[0.712,0.4965],[0.791,0.4965],[0.862,0.4976]],[[0.214,0.566],[0.237,0.546],[0.269,0.5094],[0.309,0.513],[0.356,0.5142],[0.411,0.5165],[0.475,0.5177],[0.554,0.5212],[0.633,0.5236],[0.712,0.5259],[0.791,0.5283],[0.862,0.5318]]],"x18_03f":[[[0.214,0.4363],[0.237,0.4587],[0.269,0.4741],[0.309,0.4894],[0.356,0.4917],[0.411,0.4917],[0.475,0.4941],[0.554,0.4953],[0.633,0.4953],[0.712,0.4965],[0.791,0.4965],[0.862,0.4976]],[[0.214,0.566],[0.237,0.5495],[0.269,0.5342],[0.309,0.5189],[0.356,0.5153],[0.411,0.5177],[0.475,0.5189],[0.554,0.5224],[0.633,0.5248],[0.712,0.5248],[0.791,0.5271],[0.862,0.5307]]],"x18_04f":[[[0.214,0.4363],[0.237,0.467],[0.269,0.4858],[0.309,0.4941],[0.356,0.4953],[0.411,0.4953],[0.475,0.4965],[0.554,0.4965],[0.633,0.4965],[0.712,0.4988],[0.791,0.5],[0.862,0.5012]],[[0.214,0.566],[0.237,0.5436],[0.269,0.5259],[0.309,0.5177],[0.356,0.5177],[0.411,0.5189],[0.475,0.52],[0.554,0.5236],[0.633,0.5259],[0.712,0.5271],[0.791,0.5295],[0.862,0.5318]]],"x18_05f":[[[0.214,0.4363],[0.237,0.4623],[0.269,0.4741],[0.309,0.4847],[0.356,0.4894],[0.411,0.4917],[0.475,0.4929],[0.554,0.4929],[0.633,0.4929],[0.712,0.4929],[0.791,0.4917],[0.862,0.4894]],[[0.214,0.566],[0.237,0.5483],[0.269,0.5377],[0.309,0.5259],[0.356,0.5224],[0.411,0.5224],[0.475,0.5224],[0.554,0.5248],[0.633,0.5248],[0.712,0.5271],[0.791,0.5295],[0.862,0.5342]]],"x18_07f":[[[0.214,0.4363],[0.237,0.4646],[0.269,0.4811],[0.309,0.4941],[0.356,0.4953],[0.411,0.4953],[0.475,0.4965],[0.554,0.4965],[0.633,0.4965],[0.712,0.4988],[0.791,0.5],[0.862,0.5012]],[[0.214,0.566],[0.237,0.5472],[0.269,0.5307],[0.309,0.5177],[0.356,0.5177],[0.411,0.5189],[0.475,0.52],[0.554,0.5236],[0.633,0.5259],[0.712,0.5271],[0.791,0.5295],[0.862,0.5318]]],"x18_08f":[[[0.214,0.4363],[0.237,0.4623],[0.269,0.4764],[0.309,0.4894],[0.356,0.4917],[0.411,0.4929],[0.475,0.4929],[0.554,0.4929],[0.633,0.4917],[0.712,0.4906],[0.791,0.4882],[0.862,0.4858]],[[0.214,0.566],[0.237,0.5507],[0.269,0.5366],[0.309,0.5236],[0.356,0.5224],[0.411,0.5224],[0.475,0.5236],[0.554,0.5259],[0.633,0.5248],[0.712,0.5259],[0.791,0.5271],[0.862,0.5318]]],"x18_09f":[[[0.214,0.4623],[0.269,0.4941],[0.309,0.4929],[0.356,0.4906],[0.411,0.4882],[0.475,0.4882],[0.554,0.4894],[0.633,0.4882],[0.712,0.4894],[0.791,0.4882]],[[0.214,0.5259],[0.269,0.5059],[0.309,0.5083],[0.356,0.5094],[0.411,0.513],[0.475,0.513],[0.554,0.5142],[0.633,0.5236],[0.712,0.5189],[0.791,0.5248]]],"abaya-product-c-ab-01":[[[0.059,0.467],[0.181,0.4792],[0.322,0.4858],[0.407,0.4896],[0.538,0.4915],[0.707,0.4858],[0.923,0.4811]],[[0.059,0.533],[0.2,0.516],[0.322,0.5123],[0.407,0.5085],[0.538,0.5066],[0.707,0.5094],[0.923,0.5151]]],"abaya-product-c-ab-05":[[[0.059,0.4632],[0.2,0.4858],[0.294,0.4943],[0.407,0.4991],[0.576,0.5009],[0.763,0.5019],[0.904,0.5057]],[[0.059,0.5377],[0.167,0.5189],[0.247,0.5113],[0.341,0.5057],[0.435,0.5028],[0.576,0.5028],[0.763,0.5057],[0.904,0.5104]]],"new-cape-abaya":[[[0.059,0.4615],[0.2,0.4775],[0.294,0.4869],[0.388,0.4944],[0.491,0.4991],[0.576,0.5009],[0.669,0.5075],[0.763,0.515],[0.923,0.5254]],[[0.059,0.5423],[0.191,0.5216],[0.285,0.5141],[0.36,0.5103],[0.463,0.5075],[0.547,0.5038],[0.623,0.5075],[0.707,0.5178],[0.792,0.5282],[0.923,0.5404]]],"new-straight-open-abaya":[[[0.054,0.45],[0.073,0.4604],[0.083,0.4745],[0.09,0.4906],[0.294,0.4915],[0.407,0.4925],[0.576,0.4962],[0.763,0.4991],[0.9,0.5]],[[0.054,0.5509],[0.07,0.5453],[0.084,0.5292],[0.09,0.5113],[0.294,0.5104],[0.407,0.5094],[0.576,0.5066],[0.763,0.5028],[0.9,0.5009]]],"abaya-product-c-ab-11":[[[0.082,0.4623],[0.341,0.4689],[0.444,0.4689],[0.689,0.466],[0.886,0.4642]],[[0.082,0.533],[0.2,0.5368],[0.313,0.5311],[0.444,0.5283],[0.557,0.5274],[0.745,0.5302],[0.886,0.5321]]],"white-dress-cat-27":[[[0.091,0.4736],[0.171,0.4896],[0.265,0.4943],[0.407,0.4953],[0.557,0.4991],[0.67,0.5047],[0.783,0.5113],[0.933,0.516]],[[0.087,0.5283],[0.397,0.5264],[0.67,0.5208],[0.83,0.5264],[0.933,0.5396]]],"white-dress-cat-34":[[[0.101,0.4717],[0.2,0.484],[0.294,0.4877],[0.388,0.4943],[0.519,0.4981],[0.669,0.5028],[0.801,0.5085],[0.932,0.5151]],[[0.101,0.5264],[0.181,0.5179],[0.275,0.5142],[0.35,0.5104],[0.425,0.5075],[0.538,0.5057],[0.651,0.5066],[0.801,0.5104],[0.932,0.5245]]],"abaya-product-c-ab-02":[[[0.09,0.503],[0.94,0.503]],[[0.09,0.51],[0.94,0.51]]],"moroccan-modest-mr9":[[[0.261,0.5],[0.313,0.4972],[0.454,0.4962],[0.595,0.4906],[0.783,0.4887],[0.933,0.4877]],[[0.261,0.5038],[0.454,0.5028],[0.595,0.4991],[0.783,0.4943],[0.933,0.4925]]],"wg_04f":[[[0.25,0.4687],[0.318,0.4798],[0.371,0.4869],[0.447,0.4929],[0.515,0.497],[0.652,0.496],[0.804,0.4949],[0.948,0.4919]],[[0.25,0.5404],[0.295,0.5303],[0.348,0.5233],[0.417,0.5182],[0.5,0.5152],[0.652,0.5131],[0.804,0.5162],[0.948,0.5222]]],"wg_02f":[[[0.25,0.4704],[0.28,0.4796],[0.348,0.4857],[0.417,0.4908],[0.5,0.4939],[0.652,0.4949],[0.804,0.4939],[0.948,0.4908]],[[0.25,0.5408],[0.295,0.5327],[0.348,0.5265],[0.417,0.5245],[0.5,0.5224],[0.652,0.5214],[0.804,0.5235],[0.948,0.5296]]],"wg_27f":[[[0.247,0.4562],[0.297,0.4657],[0.354,0.4733],[0.425,0.4781],[0.496,0.481],[0.624,0.481],[0.766,0.479],[0.872,0.4781]],[[0.247,0.5448],[0.283,0.5381],[0.333,0.5305],[0.382,0.5267],[0.432,0.5238],[0.517,0.5238],[0.595,0.5248],[0.624,0.5229],[0.766,0.5257],[0.872,0.5248]]]},
LAPEL=/^(pan-biker-jacket|e-commerce-appa-shirts-w5|apparel-photogr-jackets-(m9|w4|w6)|blank-dress-pro-dr-10|dress-product-c-dr-(04|11)|sportswear-prod-pajamas-(m6|w9|k3|u1)|abaya-product-c-ab-0[34]|white-dress-cat-29|moroccan-modest-k9|sportswear-prod-b11|uniform-catalog-(h[12367]|hk2|hk12|r[127]|wt[1-7]|av1|hc3|s1|x3))$/,
TOPZ={"pan-rugby-sweatshirt":0.28,"pan-knit-polo":0.33,"pan-collar-polo":0.36,"uniform-catalog-hk9":0.32,"uniform-catalog-rt1":0.29,"uniform-catalog-ww6":0.33,"uniform-catalog-cn4":0.38,"e-commerce-appa-shirts-m9":0.26,"sportswear-prod-pajamas-m1":0.27,"sportswear-prod-pajamas-m2":0.26,"sportswear-prod-pajamas-w1":0.27,"uniform-catalog-ww4":0.35,"new-coverall-buttoned":0.09,"apparel-photogr-m5":0.35,"apparel-photogr-u4":0.38,"gym-quarter-zip-run":0.35,"tee-m8":0.3,"tee-m9":0.3,"tee-w8":0.31,"tee-k3":0.28,"tee-u3":0.27,"sportswear-prod-t7":0.41,"blank-dress-pro-dr-04":0.21,"blank-dress-pro-dr-20":0.15,"blank-dress-pro-dr-16":0.16,"blank-dress-pro-dr-39":0.33,"dress-product-c-dr-14":0.14,"sportswear-prod-pajamas-w2":0.36,"sportswear-prod-pajamas-w3":0.26,"sportswear-prod-pajamas-w10":0.24,"moroccan-modest-mr5":0.12,"moroccan-modest-mr4":0.25,"sportswear-prod-b5":0.29,"modest-fashion-m1a":0.28,"modest-fashion-m1b":0.34,"modest-fashion-m1c":0.33,"modest-fashion-m1d":0.31,"modest-fashion-m1e":0.29,"modest-fashion-m1f":0.3,"modest-fashion-k1":0.38,"modest-fashion-m2":0.31,"modest-fashion-m4":0.38,"white-dress-cat-37":0.24,"uniform-catalog-hc4":0.23},BTN=/^(pan-(overshirt|side-shirt)|e-commerce-appa-shirts-w(4|6|8|9|14|16)|denim-denim-shirt|blank-dress-pro-dr-2[01]|dress-product-c-dr-14|sportswear-prod-(pajamas-(m4|w2|w3|w10|k4)|u2|b3|b6|b15)|moroccan-modest-(b3|b4|k8|mr1|mr2|mr3|mr7|mr8|mr10)|abaya-product-c-ab-(06|10)|white-dress-cat-35|uniform-catalog-(h4|h5|hk1|hk4|hk11|hc2|hc4))$/,/* small move of the zip from the middle, in fractions of the photo *//* a wide collar: the chest logo sits further to the side */WIDEC=/^(sportswear-prod-pajamas-(m6|k3|u1)|apparel-photogr-jackets-(m9|w4)|abaya-product-c-ab-04)$/,ZIPX={"uniform-catalog-cn6":-.014},/* the front panels end above the trousers under them */HEMUP={"abaya-product-c-ab-11":.045},
PANEL=[A("lp","Left front panel","On the left side of the opening","front",[.53,.2,.66,.5],[16,32]),A("rp","Right front panel","On the right side of the opening","front",[.34,.2,.47,.5],[16,32])],
/* sheets of stickers: every sticker on the photo [middle x, middle y, width, height, shape] in thousandths; the first number = the one the client designs on */
CELLS={"productory-blan-32":[8,[[247,145,108,108,"e"],[248,283,122,122,"e"],[247,427,118,118,"e"],[247,563,118,118,"e"],[247,700,118,118,"e"],[247,837,120,120,"e"],[391,142,122,122,"e"],[391,285,128,128,"e"],[391,431,128,128,"e"],[391,572,120,124,"p"],[392,703,126,104,"r"],[393,838,136,114,"r"],[542,143,126,84,"r"],[543,281,136,122,"x"],[543,425,126,126,"p"],[543,565,146,118,"e"],[543,701,126,116,"o"],[543,837,128,118,"x"],[714,142,166,114,"r"],[715,281,174,114,"r"],[714,414,168,106,"e"],[714,535,168,104,"e"],[714,656,168,90,"e"],[714,761,168,68,"l"],[714,858,168,70,"l"]]],"blank-packaging-pk-27":[17,[[230,118,96,96,"e"],[337,118,96,96,"e"],[444,118,96,96,"e"],[575,118,144,96,"e"],[732,118,144,96,"e"],[230,227,96,96,"e"],[337,227,96,96,"e"],[444,227,96,96,"e"],[575,227,144,96,"e"],[732,227,144,96,"e"],[230,336,96,96,"e"],[337,336,96,96,"e"],[444,336,96,96,"e"],[575,336,144,96,"e"],[732,336,144,96,"e"],[230,445,96,96,"e"],[337,445,96,96,"e"],[444,445,96,96,"e"],[575,445,144,96,"e"],[732,445,144,96,"e"],[230,554,96,96,"e"],[337,554,96,96,"e"],[444,554,96,96,"e"],[575,554,144,96,"e"],[732,554,144,96,"e"],[230,663,96,96,"e"],[337,663,96,96,"e"],[444,663,96,96,"e"],[575,663,144,96,"e"],[732,663,144,96,"e"],[230,771,96,96,"e"],[337,771,96,96,"e"],[444,771,96,96,"e"],[575,771,144,96,"e"],[732,771,144,96,"e"],[230,880,96,96,"e"],[337,880,96,96,"e"],[444,880,96,96,"e"],[575,880,144,96,"e"],[732,880,144,96,"e"]]]},
SPOT={"uniform-catalog-r3":["Front of the band","In the middle of the band",[.27,.8,.73,.97],[14,5]],"abaya-product-c-ab-14":["One end of the shayla","Near the hem, where a logo sits",[.4,.7,.72,.9],[18,20]],"moroccan-modest-b9":["Front of the bib","Below the neck opening",[.1,.47,.9,.93],[18,13]],"productory-blan-35":["On one panel","Near the edge, where a logo sits",[.33,.66,.67,.92],[30,22]],"headwear-catalo-31":["Whole bandana","The whole square, edge to edge",[.04,.04,.96,.96],[52,52]],"headwear-catalo-32":["Front of the band","In the middle, above the forehead",[.3,.875,.7,.975],[14,3.5]],"headwear-catalo-26":["Front of the crown","Above the brim",[.36,.04,.76,.2],[9,3.6]],"headwear-catalo-29":["Front of the hat","Above the fold",[.2,.4,.8,.7],[14,7]],"moroccan-modest-b8":["Front of the hat","In the middle, above the fold",[.2,.28,.8,.68],[11,6]],"hijab-e-commerc-15":["Front of the turban","In the middle, above the forehead",[.3,.06,.7,.24],[16,5]],"socks-collectio-19":["On the ankle","Below the top edge of the sock",[.13,.25,.37,.36],[8,5]],"bedding-product-32":["Whole face","One design over the blanket, edge to edge",[.02,.03,.77,.97],[135,145]],"luxury-home-tex-h7-29":["Left chest","Where a robe logo goes",[.55,.15,.77,.25],[11,8]],"productory-blan-36":["Front of the magnet","In the middle, away from the edge",[.12,.2,.88,.8],[4.5,3.6]],"blank-product-c-pr-08":["Face of the coaster","In the middle, away from the edge",[.12,.2,.88,.8],[7.5,6]],"blank-product-c-pr-19":["Cover of the calendar","The printed page",[.2,.14,.82,.88],[14,17]],"modest-swimwear-bk-08":["On the chest cape","Below the chin, the face stays free",[.2,.66,.7,.93],[26,18]],"sportswear-prod-b19":["Front of the turban","In the middle, above the forehead",[.3,.13,.7,.29],[16,5]],"pan-eye-mask":["Front of the mask","In the middle, above the nose",[.27,.16,.73,.66],[13.2,5.3]],"productory-blan-33":["Along the strap","The words follow the strap",[.157,.311,.288,.633],[1.6,10.3],-17],"productory-drin-drink-18":["Main face","The front of the keychain",[.15,.4,.93,.92],[4.2,5.6]],"uniform-catalog-hc6":["Front of the cap","Centred on the forehead",[.22,.1,.78,.42],[14,8]],"hijab-e-commerc-19":["Forehead","Across the forehead",[.28,.05,.72,.21],[12,4]],"hijab-e-commerc-20":["Forehead","Across the forehead",[.28,.07,.72,.26],[12,4]],"hijab-e-commerc-21":["Neck cover","The front of the neck cover",[.3,.76,.7,.94],[14,6]],"hijab-e-commerc-22":["Forehead","Across the forehead",[.28,.05,.72,.2],[12,4]],"hijab-e-commerc-23":["Front print","Below the opening",[.28,.65,.72,.92],[20,12]]};Object.entries({"tee-m1":"tee-m6 tee-m11 tee-m12",
"tee-m3":"tee-m10 tee-u4 sportswear-prod-m3",
"tee-m4":"tee-u7 pan-curved-tee",
"tee-w1":"tee-w12",
"tee-w7":"pan-lace-tank",
"e-commerce-appa-shirts-m6":"pan-overshirt",
"e-commerce-appa-shirts-m14":"pan-side-shirt",
"sportswear-prod-m7":"pan-side-joggers",
"gym-wide-yoga-pants":"pan-side-trousers pan-linen-trousers pan-satin-trousers",
"e-commerce-appa-shirts-m1":"e-commerce-appa-shirts-m8 e-commerce-appa-shirts-m12 e-commerce-appa-shirts-m13 e-commerce-appa-shirts-m16 e-commerce-appa-shirts-m15 e-commerce-appa-shirts-u2",
"e-commerce-appa-shirts-w1":"e-commerce-appa-shirts-w12",
"apparel-photogr-m5":"apparel-photogr-u4 gym-quarter-zip-run",
"apparel-photogr-m1":"gym-gym-hoodie",
"apparel-photogr-m4":"apparel-photogr-u3",
"apparel-photogr-jackets-m6":"apparel-photogr-jackets-m4 apparel-photogr-jackets-u3 gym-running-jacket",
"sportswear-prod-u3":"gym-gym-tshirt",
"tee-m7":"gym-gym-tank",
"tee-m8":"pan-collar-polo sportswear-prod-t1 uniform-catalog-hk6",
"new-crew-football":"sportswear-prod-m4 sportswear-prod-j4 sportswear-prod-j5 sportswear-prod-j6 sportswear-prod-j8",
"new-mesh-basketball":"sportswear-prod-m5",
"new-long-sport-top":"gym-split-hem-gym-top gym-modest-gym-top",
"sportswear-prod-pajamas-m1":"sportswear-prod-pajamas-m4",
"sportswear-prod-pajamas-w1":"sportswear-prod-pajamas-w2",
"new-straight-open-abaya":"abaya-product-c-ab-02",
"white-dress-cat-28":"abaya-product-c-ab-09 abaya-product-c-ab-10 white-dress-cat-34",
"abaya-product-c-ab-01":"white-dress-cat-29",
"modest-fashion-w14":"modest-fashion-w13 moroccan-modest-mr5 white-dress-cat-33",
"new-prayer-hood":"modest-fashion-w17",
"blank-dress-pro-dr-35":"abaya-product-c-ab-13",
"modest-fashion-m1b":"modest-fashion-m1c modest-fashion-m1e modest-fashion-m1f",
"modest-fashion-m1a":"modest-fashion-m1d white-dress-cat-38",
"modest-fashion-m2":"moroccan-modest-mr11",
"uniform-catalog-h5":"uniform-catalog-hk2 uniform-catalog-hk4",
"uniform-catalog-r6":"uniform-catalog-hk7",
"uniform-catalog-r5":"uniform-catalog-hk8 uniform-catalog-r8 uniform-catalog-rt2",
"uniform-catalog-hc1":"uniform-catalog-hc2",
"uniform-catalog-cn4":"uniform-catalog-ww6",
"new-coverall-buttoned":"uniform-catalog-ww3 uniform-catalog-cl2",
"new-zip-work-jacket":"uniform-catalog-ww4",
"uniform-catalog-x1":"uniform-catalog-ww1",
"e-commerce-appa-shirts-u3":"uniform-catalog-av2",
"new-women-34-shirt":"e-commerce-appa-shirts-w3",
"sportswear-prod-b7":"sportswear-prod-b1 sportswear-prod-b2-2 modest-swimwear-bk-02 sportswear-prod-b6 sportswear-prod-b15 sportswear-prod-b20"}).forEach(([from,l])=>l.split(" ").forEach(id=>{LIKE[id]=from}));
/* products sewn from panels: what each coloured part is called (keys as in PARTS of sv2.js) */
const PARTN={"pan-overshirt":{p:"Left half"},"pan-side-shirt":{p:"Side panel"},"pan-yoke-jacket":{p:"Shoulder panel"},"pan-patchwork-jacket":{p:"First patches",h:"Second patches"},"pan-jean-jacket":{h:"Collar",p:"Shoulder panel"},"pan-curved-tee":{p:"Upper panel",h:"Lower panel",r:"Neckband"},"pan-rugby-sweatshirt":{h:"Collar"},"pan-knit-polo":{h:"Collar",p:"Middle panel",r:"Hem and sleeve ends"},"pan-collar-polo":{h:"Collar",p:"Button strip",r:"Sleeve ends"},"pan-knit-jumper":{p:"First patches",h:"Second patches",r:"Neckband, cuffs and hem"},"pan-side-trousers":{b:"Trousers",p:"Side panels",r:"Waistband"},"pan-side-joggers":{b:"Trousers",p:"Side panels",r:"Waistband and cuffs"},"pan-linen-robe":{p:"Front border",r:"Hem and sleeve ends"}};
/* sleeves added in tools/studio2/arms.py */
const ARMS=new Set("modest-swimwear-bk-16 moroccan-modest-mr4 sportswear-prod-b3 blank-dress-pro-dr-19 blank-dress-pro-dr-12 e-commerce-appa-shirts-w18 blank-dress-pro-dr-15 blank-dress-pro-dr-16 blank-dress-pro-dr-25 moroccan-modest-k10 blank-dress-pro-dr-29".split(" "));
/* the photo of the folded product inside the clear bag. No photo that is honestly the same kind: the plain clear bag is shown */
function bagShot(x,cat,sub){if(SVX.BU[x.id])return SVX.BU[x.id];const n=x.n.toLowerCase(),t=x.t;
  if(t==="scarf")return /hijab|shawl|scarf|shayla|pashmina/.test(n)&&!/turban|amira|sports|knit|khimar|head scarf|swim|tube/.test(n)?"bag-hijab":"";
  if(t==="bottom")return /short|skirt|baby|pyjama|pajama|set\b/.test(n)?"":/jean|denim/.test(n)?/black|white/.test(n)?"bag-trousers":"bag-jeans":/legging|tights/.test(n)?"bag-leggings":/trouser|pants|jogger|chino/.test(n)?"bag-trousers":"";
  if(t!=="top")return "";
  if(/burkini/.test(n))return /zip|kaftan|wrap|marble|block|botanical|gradient|mosaic/.test(n)?"":"bag-burkini";
  if(/scrub set/.test(n))return "bag-scrubs";
  if(/bodysuit/.test(n))return /short/.test(n)?"bag-baby":"";
  if(/dress|sleeveless|tank|crop|apron|vest|overall/.test(n)&&!/t-shirt dress/.test(n))return "";
  if(/polo/.test(n))return /zip|dress/.test(n)?"":"bag-polo";
  if(/hoodie/.test(n))return /zip|blanket|panel|long|patch/.test(n)?"":"bag-hoodie";
  if(/windbreaker/.test(n))return "bag-jacket";
  if(/crewneck sweatshirt|t-shirt dress|raglan crewneck/.test(n))return "bag-round";
  if(/mandarin|grandad|collarless|tie neck|wrap|peplum|ruffle|peasant|off shoulder|cuban|puff|tunic|football|basketball|safety|hi vis|t-shirt|henley|sweatshirt|overshirt|safari|flannel|sleeveless|chef|set\b|half and half|panel/.test(n))return "";
  return /shirt|oxford|formal|spread collar|classic fitted/.test(n)?"bag-shirt":""}
return {bagShot,ARMS,PARTN,OPENT,LAPEL,TOPZ,BTN,WIDEC,ZIPX,HEMUP,PANEL,LIKE,CELLS,SPOT,OWNCOL,LOWB,FILL,TRIM,T,M,LIM,FLAP,MPHOTO,WALL,MAT,SZ,PKD,packIds,packGrp,FRAGILE,PCS,COL,LABELS};
})();
