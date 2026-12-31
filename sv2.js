/* Productory Design Studio v2: product-type rules (print areas, methods, materials, sizes, packaging).
   Areas: [id, label, help, view, [x0,y0,x1,y1] as fractions of the product outline, [width cm, height cm]] */
var SVC=(function(){
const A=(id,l,h,v,r,cm)=>({id,l,h,v,r,cm});
const TOP=[
 A("ff","Big front print","The main print across the chest and belly","front",[.30,.25,.70,.64],[30,40]),
 A("cc","Centre chest","A wide line across the chest","front",[.35,.22,.65,.34],[25,10]),
 A("lc","Left chest logo","Small logo over the heart","front",[.57,.23,.69,.32],[10,10]),
 A("rc","Right chest","Small logo on the other side","front",[.31,.23,.43,.32],[10,10]),
 A("ls","Left sleeve","On the upper left arm","front",[.83,.19,.95,.31],[8,9]),
 A("rs","Right sleeve","On the upper right arm","front",[.05,.19,.17,.31],[8,9]),
 A("bf","Big back print","The main print across the back","back",[.28,.20,.72,.62],[30,40]),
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
 A("cc","Centre chest","A wide line across the chest","front",[.35,.13,.65,.21],[25,10]),
 A("lc","Left chest logo","Small logo over the heart","front",[.56,.13,.68,.20],[10,10]),
 A("rc","Right chest","Small logo on the other side","front",[.32,.13,.44,.20],[10,10]),
 A("ls","Left sleeve","On the upper left arm","front",[.80,.14,.93,.24],[8,9]),
 A("rs","Right sleeve","On the upper right arm","front",[.07,.14,.20,.24],[8,9]),
 A("hm","Hem border","A band along the bottom edge","front",[.10,.86,.90,.96],[60,10]),
 A("bf","Big back print","The main print on the back","back",[.28,.12,.72,.40],[30,40]),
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
  return {cloth,towel:cloth,tag:(w,h,r)=>[ff(r,"Printed face")],face:()=>[ff([.04,.04,.96,.96],"Printed face")],win:(w,h,o)=>{const g=.012,a=[area("ff","Above the window","The clear window is never printed",[o[0],g*2,o[2],o[1]-g*1.5]),area("fb","Below the window","The clear window is never printed",[o[0],o[3]+g*1.5,o[2],1-g*2])];return h*(1-o[3])>=h*o[1]?a.reverse():a},small:()=>[ff([.16,.3,.84,.7],"Print area")],pen:()=>[ff([.42,.3,.68,.7],"Print area")],low:()=>[ff([.2,.52,.8,.92],"Print area")],bib:()=>[ff([.18,.5,.82,.9],"Print area")],
    body:()=>[ff([.3,.3,.7,.62],"Big front print"),area("lc","Left chest logo","Small logo over the heart",[.56,.26,.68,.36])],legs:()=>[area("rl","Right leg","On the front of the leg",[.12,.42,.42,.8]),area("ll","Left leg","On the front of the leg",[.58,.42,.88,.8])],
    wear:()=>[area("cc","Centre chest","A wide line across the chest",[.36,.2,.64,.28]),area("lc","Left chest logo","Small logo over the heart",[.56,.17,.66,.22]),area("rl","Right leg","On the front of the leg",[.27,.6,.45,.85]),area("ll","Left leg","On the front of the leg",[.55,.6,.73,.85])],look:()=>[]}})();
/* print sizes by method, in cm: [widest, tallest, smallest side]. Usual machine sizes (DTG table 40 x 53, DTF film 56 wide, jumbo screen 55 x 70, jacket-back embroidery 30);
   the team replaces them with the sizes of our own printers */
/* shirts and jackets with buttoned pocket flaps: the top edge of the flaps in each photo (share of the height). Chest logos and names sit above them */
const FLAP={"pan-overshirt":.308,"pan-yoke-jacket":.322,"pan-jean-jacket":.292,"e-commerce-appa-shirts-m5":.325,"e-commerce-appa-shirts-m6":.318,"e-commerce-appa-shirts-m12":.318,"e-commerce-appa-shirts-m15":.31,"e-commerce-appa-shirts-w15":.305,"e-commerce-appa-shirts-k6":.285,"e-commerce-appa-shirts-u4":.33,"apparel-photogr-jackets-m2":.3,"apparel-photogr-jackets-w2":.292,"denim-trucker-jacket":.312,"denim-oversized-jacket":.31,"denim-kids-jacket":.318,"uniform-catalog-av2":.275,"uniform-catalog-x1":.285,"uniform-catalog-wt10":.315,"uniform-catalog-ww7":.295,"uniform-catalog-cn5":.305,wm_17:.41,ww_16:.4,wf_19:.279,wu_09:.42};
/* wall art with a frame, a rod or a rope: the part that takes the print, as shares of the outline */
const WALL={"pan-large-canvas":[.035,.028,.965,.97],"productory-wall-02":[.153,.117,.847,.885],"productory-wall-15":[.09,.065,.93,.94],"productory-wall-16":[.2,.27,.82,.88],"productory-wall-11":[.12,.27,.89,.96],"productory-wall-12":[.06,.16,.94,.96],"productory-wall-17":[.27,.16,.87,.96],"productory-wall-09":[.15,.13,.86,.87],"productory-wall-04":[.055,.045,.945,.955],"productory-wall-07":[.075,.06,.925,.94],"packaging-comme-pk-45":[.03,.04,.97,.92],"productory-wall-01":[0,0,1,1],"productory-wall-03":[0,0,1,1],"productory-wall-05":[0,0,1,1],"productory-wall-06":[0,0,1,1],"productory-wall-10":[0,0,1,1],"productory-wall-13":[0,0,1,1],"productory-wall-18":[0,0,1,1],"packaging-comme-pk-38":[0,0,1,1],"packaging-comme-pk-39":[0,0,1,1]};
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
function packIds(x,cat,sub){const n=x.n.toLowerCase(),m=n+" "+sub.toLowerCase(),t=T[x.t]?x.t:"flat",L=k=>k.split(" "),K=k=>L(PACKT[k]);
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
/* colours for white templates */
const COL=[["White","#FFFFFF"],["Off white","#F3EEE3"],["Black","#25252A"],["Charcoal","#4A4B50"],["Heather grey","#B6B8BD"],["Navy","#26345E"],["Royal blue","#2F57B8"],["Sky blue","#A9C8E8"],["Bottle green","#2F5240"],["Olive","#6B7550"],["Sage","#B9C4A8"],["Sand","#D9CBB0"],["Camel","#B58A5A"],["Burgundy","#7A2433"],["Red","#C8322F"],["Coral","#E8674F"],["Blush","#E9C3C0"],["Mustard","#D7A532"]];
const LABELS=[["printed","Printed neck label","Printed inside the neck, nothing to scratch."],["woven","Woven label","A sewn-in label woven with your brand."],["satin","Satin label","Smooth and soft, with a premium shine."],["none","No brand label","Only the care label required by law."]];
/* no model photo of its own yet: the model photo of a product with nearly the same cut, and we say so. Remove a line when the real photo comes (photo prompts STUDIO 13 to 17) */
const LIKE={},/* under caps and ring shapes: the only front place that is cloth and not an opening */
/* model photos that already show the real colour of the product */OWNCOL=/^(wf_19|ww_16|wm_17|wm_10|wu_07|wu_09|x13_(09|10|11|20|21|22|23)|x14_41|x15_(31|40|45)|x17_(14|21|23)|x18_(20|23|33)|x19_(07|08|14|15|16|17|24)|x25_41|x26_(04|05|06|07|08|09|10)|x27_(04|10|12|13|30|31|34)|x28_(03|20|27|30|35))/,
/* sets whose top ends well above the point where the legs part: cm to go up */LOWB={"uniform-catalog-hk2":7,"uniform-catalog-hk4":9,"uniform-catalog-hk11":31,"uniform-catalog-ww10":36},
/* see-through plates: the empty middle of the cut-out is filled, so a print has something to sit on */FILL={"productory-drin-drink-18":[[.33,.372],[.683,.372],[.697,.39],[.697,.885],[.68,.91],[.345,.937],[.317,.915],[.317,.39]]},
/* the front opening. OPENT: photos of garments worn open, the edge of the left and of the right half of the picture, [row, place] in fractions of the photo.
   LAPEL: a collar, a V or a wrap lies over the chest, so there is no print across the front. TOPZ: a V neck, a short zip or a placket ends here (part of the height of the garment), a print across the front starts below it. BTN: more products that open all the way down */
OPENT={"pan-long-jacket":[[[0.09,0.487],[0.16,0.479],[0.22,0.475],[0.28,0.473],[0.46,0.474],[0.58,0.477],[0.7,0.482],[0.82,0.486],[0.95,0.487]],[[0.09,0.514],[0.16,0.518],[0.22,0.523],[0.28,0.526],[0.4,0.526],[0.52,0.523],[0.64,0.519],[0.76,0.516],[0.88,0.513],[0.95,0.513]]],"pan-linen-robe":[[[0.07,0.47],[0.16,0.474],[0.22,0.479],[0.28,0.484],[0.34,0.488],[0.46,0.491],[0.52,0.493],[0.7,0.493],[0.95,0.49]],[[0.07,0.54],[0.16,0.529],[0.22,0.524],[0.28,0.519],[0.34,0.514],[0.4,0.511],[0.46,0.508],[0.58,0.504],[0.7,0.505],[0.88,0.511],[0.95,0.512]]],"x18_01f":[[[0.214,0.4363],[0.237,0.4646],[0.269,0.4811],[0.309,0.4941],[0.356,0.4953],[0.411,0.4953],[0.475,0.4965],[0.554,0.4965],[0.633,0.4965],[0.712,0.4988],[0.791,0.5],[0.862,0.5012]],[[0.214,0.566],[0.237,0.5472],[0.269,0.5307],[0.309,0.5177],[0.356,0.5177],[0.411,0.5189],[0.475,0.52],[0.554,0.5236],[0.633,0.5259],[0.712,0.5271],[0.791,0.5295],[0.862,0.5318]]],"x18_02f":[[[0.214,0.4363],[0.237,0.4646],[0.269,0.5024],[0.309,0.4988],[0.356,0.4976],[0.411,0.4976],[0.475,0.4976],[0.554,0.4976],[0.633,0.4965],[0.712,0.4965],[0.791,0.4965],[0.862,0.4976]],[[0.214,0.566],[0.237,0.546],[0.269,0.5094],[0.309,0.513],[0.356,0.5142],[0.411,0.5165],[0.475,0.5177],[0.554,0.5212],[0.633,0.5236],[0.712,0.5259],[0.791,0.5283],[0.862,0.5318]]],"x18_03f":[[[0.214,0.4363],[0.237,0.4587],[0.269,0.4741],[0.309,0.4894],[0.356,0.4917],[0.411,0.4917],[0.475,0.4941],[0.554,0.4953],[0.633,0.4953],[0.712,0.4965],[0.791,0.4965],[0.862,0.4976]],[[0.214,0.566],[0.237,0.5495],[0.269,0.5342],[0.309,0.5189],[0.356,0.5153],[0.411,0.5177],[0.475,0.5189],[0.554,0.5224],[0.633,0.5248],[0.712,0.5248],[0.791,0.5271],[0.862,0.5307]]],"x18_04f":[[[0.214,0.4363],[0.237,0.467],[0.269,0.4858],[0.309,0.4941],[0.356,0.4953],[0.411,0.4953],[0.475,0.4965],[0.554,0.4965],[0.633,0.4965],[0.712,0.4988],[0.791,0.5],[0.862,0.5012]],[[0.214,0.566],[0.237,0.5436],[0.269,0.5259],[0.309,0.5177],[0.356,0.5177],[0.411,0.5189],[0.475,0.52],[0.554,0.5236],[0.633,0.5259],[0.712,0.5271],[0.791,0.5295],[0.862,0.5318]]],"x18_05f":[[[0.214,0.4363],[0.237,0.4623],[0.269,0.4741],[0.309,0.4847],[0.356,0.4894],[0.411,0.4917],[0.475,0.4929],[0.554,0.4929],[0.633,0.4929],[0.712,0.4929],[0.791,0.4917],[0.862,0.4894]],[[0.214,0.566],[0.237,0.5483],[0.269,0.5377],[0.309,0.5259],[0.356,0.5224],[0.411,0.5224],[0.475,0.5224],[0.554,0.5248],[0.633,0.5248],[0.712,0.5271],[0.791,0.5295],[0.862,0.5342]]],"x18_07f":[[[0.214,0.4363],[0.237,0.4646],[0.269,0.4811],[0.309,0.4941],[0.356,0.4953],[0.411,0.4953],[0.475,0.4965],[0.554,0.4965],[0.633,0.4965],[0.712,0.4988],[0.791,0.5],[0.862,0.5012]],[[0.214,0.566],[0.237,0.5472],[0.269,0.5307],[0.309,0.5177],[0.356,0.5177],[0.411,0.5189],[0.475,0.52],[0.554,0.5236],[0.633,0.5259],[0.712,0.5271],[0.791,0.5295],[0.862,0.5318]]],"x18_08f":[[[0.214,0.4363],[0.237,0.4623],[0.269,0.4764],[0.309,0.4894],[0.356,0.4917],[0.411,0.4929],[0.475,0.4929],[0.554,0.4929],[0.633,0.4917],[0.712,0.4906],[0.791,0.4882],[0.862,0.4858]],[[0.214,0.566],[0.237,0.5507],[0.269,0.5366],[0.309,0.5236],[0.356,0.5224],[0.411,0.5224],[0.475,0.5236],[0.554,0.5259],[0.633,0.5248],[0.712,0.5259],[0.791,0.5271],[0.862,0.5318]]],"x18_09f":[[[0.214,0.4623],[0.269,0.4941],[0.309,0.4929],[0.356,0.4906],[0.411,0.4882],[0.475,0.4882],[0.554,0.4894],[0.633,0.4882],[0.712,0.4894],[0.791,0.4882]],[[0.214,0.5259],[0.269,0.5059],[0.309,0.5083],[0.356,0.5094],[0.411,0.513],[0.475,0.513],[0.554,0.5142],[0.633,0.5236],[0.712,0.5189],[0.791,0.5248]]],"abaya-product-c-ab-01":[[[0.059,0.467],[0.181,0.4792],[0.322,0.4858],[0.407,0.4896],[0.538,0.4915],[0.707,0.4858],[0.923,0.4811]],[[0.059,0.533],[0.2,0.516],[0.322,0.5123],[0.407,0.5085],[0.538,0.5066],[0.707,0.5094],[0.923,0.5151]]],"abaya-product-c-ab-05":[[[0.059,0.4632],[0.2,0.4858],[0.294,0.4943],[0.407,0.4991],[0.576,0.5009],[0.763,0.5019],[0.904,0.5057]],[[0.059,0.5377],[0.167,0.5189],[0.247,0.5113],[0.341,0.5057],[0.435,0.5028],[0.576,0.5028],[0.763,0.5057],[0.904,0.5104]]],"new-cape-abaya":[[[0.059,0.4615],[0.2,0.4775],[0.294,0.4869],[0.388,0.4944],[0.491,0.4991],[0.576,0.5009],[0.669,0.5075],[0.763,0.515],[0.923,0.5254]],[[0.059,0.5423],[0.191,0.5216],[0.285,0.5141],[0.36,0.5103],[0.463,0.5075],[0.547,0.5038],[0.623,0.5075],[0.707,0.5178],[0.792,0.5282],[0.923,0.5404]]],"new-straight-open-abaya":[[[0.054,0.45],[0.073,0.4604],[0.083,0.4745],[0.09,0.4906],[0.294,0.4915],[0.407,0.4925],[0.576,0.4962],[0.763,0.4991],[0.9,0.5]],[[0.054,0.5509],[0.07,0.5453],[0.084,0.5292],[0.09,0.5113],[0.294,0.5104],[0.407,0.5094],[0.576,0.5066],[0.763,0.5028],[0.9,0.5009]]],"abaya-product-c-ab-11":[[[0.082,0.4623],[0.341,0.4689],[0.444,0.4689],[0.689,0.466],[0.886,0.4642]],[[0.082,0.533],[0.2,0.5368],[0.313,0.5311],[0.444,0.5283],[0.557,0.5274],[0.745,0.5302],[0.886,0.5321]]],"white-dress-cat-27":[[[0.091,0.4736],[0.171,0.4896],[0.265,0.4943],[0.407,0.4953],[0.557,0.4991],[0.67,0.5047],[0.783,0.5113],[0.933,0.516]],[[0.087,0.5283],[0.397,0.5264],[0.67,0.5208],[0.83,0.5264],[0.933,0.5396]]],"white-dress-cat-34":[[[0.101,0.4717],[0.2,0.484],[0.294,0.4877],[0.388,0.4943],[0.519,0.4981],[0.669,0.5028],[0.801,0.5085],[0.932,0.5151]],[[0.101,0.5264],[0.181,0.5179],[0.275,0.5142],[0.35,0.5104],[0.425,0.5075],[0.538,0.5057],[0.651,0.5066],[0.801,0.5104],[0.932,0.5245]]],"abaya-product-c-ab-02":[[[0.09,0.503],[0.94,0.503]],[[0.09,0.51],[0.94,0.51]]],"moroccan-modest-mr9":[[[0.261,0.5],[0.313,0.4972],[0.454,0.4962],[0.595,0.4906],[0.783,0.4887],[0.933,0.4877]],[[0.261,0.5038],[0.454,0.5028],[0.595,0.4991],[0.783,0.4943],[0.933,0.4925]]],"wg_04f":[[[0.25,0.4687],[0.318,0.4798],[0.371,0.4869],[0.447,0.4929],[0.515,0.497],[0.652,0.496],[0.804,0.4949],[0.948,0.4919]],[[0.25,0.5404],[0.295,0.5303],[0.348,0.5233],[0.417,0.5182],[0.5,0.5152],[0.652,0.5131],[0.804,0.5162],[0.948,0.5222]]],"wg_02f":[[[0.25,0.4704],[0.28,0.4796],[0.348,0.4857],[0.417,0.4908],[0.5,0.4939],[0.652,0.4949],[0.804,0.4939],[0.948,0.4908]],[[0.25,0.5408],[0.295,0.5327],[0.348,0.5265],[0.417,0.5245],[0.5,0.5224],[0.652,0.5214],[0.804,0.5235],[0.948,0.5296]]],"wg_27f":[[[0.247,0.4562],[0.297,0.4657],[0.354,0.4733],[0.425,0.4781],[0.496,0.481],[0.624,0.481],[0.766,0.479],[0.872,0.4781]],[[0.247,0.5448],[0.283,0.5381],[0.333,0.5305],[0.382,0.5267],[0.432,0.5238],[0.517,0.5238],[0.595,0.5248],[0.624,0.5229],[0.766,0.5257],[0.872,0.5248]]]},
LAPEL=/^(pan-biker-jacket|e-commerce-appa-shirts-w5|apparel-photogr-jackets-(m9|w4|w6)|blank-dress-pro-dr-10|dress-product-c-dr-(04|11)|sportswear-prod-pajamas-(m6|w9|k3|u1)|abaya-product-c-ab-0[34]|white-dress-cat-29|moroccan-modest-k9|sportswear-prod-b11|uniform-catalog-(h[12367]|hk2|hk12|r[127]|wt[1-7]|av1|hc3|s1|x3))$/,
TOPZ={"pan-rugby-sweatshirt":0.28,"pan-knit-polo":0.33,"pan-collar-polo":0.36,"uniform-catalog-hk9":0.32,"uniform-catalog-rt1":0.29,"uniform-catalog-ww6":0.33,"uniform-catalog-cn4":0.38,"e-commerce-appa-shirts-m9":0.26,"sportswear-prod-pajamas-m1":0.27,"sportswear-prod-pajamas-m2":0.26,"sportswear-prod-pajamas-w1":0.27,"uniform-catalog-ww4":0.35,"new-coverall-buttoned":0.09,"apparel-photogr-m5":0.35,"apparel-photogr-u4":0.38,"gym-quarter-zip-run":0.35,"tee-m8":0.3,"tee-m9":0.3,"tee-w8":0.31,"tee-k3":0.28,"tee-u3":0.27,"sportswear-prod-t7":0.41,"blank-dress-pro-dr-04":0.21,"blank-dress-pro-dr-20":0.15,"blank-dress-pro-dr-16":0.16,"blank-dress-pro-dr-39":0.33,"dress-product-c-dr-14":0.14,"sportswear-prod-pajamas-w2":0.36,"sportswear-prod-pajamas-w3":0.26,"sportswear-prod-pajamas-w10":0.24,"moroccan-modest-mr5":0.12,"moroccan-modest-mr4":0.25,"sportswear-prod-b5":0.29,"modest-fashion-m1a":0.28,"modest-fashion-m1b":0.34,"modest-fashion-m1c":0.33,"modest-fashion-m1d":0.31,"modest-fashion-m1e":0.29,"modest-fashion-m1f":0.3,"modest-fashion-k1":0.38,"modest-fashion-m2":0.31,"modest-fashion-m4":0.38,"white-dress-cat-37":0.24,"uniform-catalog-hc4":0.23},BTN=/^(pan-(overshirt|side-shirt)|e-commerce-appa-shirts-w(4|6|8|9|14|16)|denim-denim-shirt|blank-dress-pro-dr-2[01]|dress-product-c-dr-14|sportswear-prod-(pajamas-(m4|w2|w3|w10|k4)|u2|b3|b6|b15)|moroccan-modest-(b3|b4|k8|mr1|mr2|mr3|mr7|mr8|mr10)|abaya-product-c-ab-(06|10)|white-dress-cat-35|uniform-catalog-(h4|h5|hk1|hk4|hk11|hc2|hc4))$/,/* small move of the zip from the middle, in fractions of the photo *//* a wide collar: the chest logo sits further to the side */WIDEC=/^(sportswear-prod-pajamas-(m6|k3|u1)|apparel-photogr-jackets-(m9|w4)|abaya-product-c-ab-04)$/,ZIPX={"uniform-catalog-cn6":-.014},/* the front panels end above the trousers under them */HEMUP={"abaya-product-c-ab-11":.045},
PANEL=[A("lp","Left front panel","On the left side of the opening","front",[.53,.2,.66,.5],[16,32]),A("rp","Right front panel","On the right side of the opening","front",[.34,.2,.47,.5],[16,32])],
SPOT={"pan-eye-mask":["Front of the mask","In the middle, above the nose",[.27,.16,.73,.66],[13.2,5.3]],"productory-blan-33":["Along the strap","The words follow the strap",[.157,.311,.288,.633],[1.6,10.3],-17],"productory-drin-drink-18":["Main face","The front of the keychain",[.15,.4,.93,.92],[4.2,5.6]],"uniform-catalog-hc6":["Front of the cap","Centred on the forehead",[.22,.1,.78,.42],[14,8]],"hijab-e-commerc-19":["Forehead","Across the forehead",[.28,.05,.72,.21],[12,4]],"hijab-e-commerc-20":["Forehead","Across the forehead",[.28,.07,.72,.26],[12,4]],"hijab-e-commerc-21":["Neck cover","The front of the neck cover",[.3,.76,.7,.94],[14,6]],"hijab-e-commerc-22":["Forehead","Across the forehead",[.28,.05,.72,.2],[12,4]],"hijab-e-commerc-23":["Front print","Below the opening",[.28,.65,.72,.92],[20,12]]};Object.entries({"tee-m1":"tee-m6 tee-m11 tee-m12",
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
const ARMS=new Set("modest-swimwear-bk-16 moroccan-modest-mr4 sportswear-prod-b3 blank-dress-pro-dr-19 blank-dress-pro-dr-12".split(" "));
/* the photo of the folded product inside the clear bag. No photo that is honestly the same kind: the plain clear bag is shown */
function bagShot(x,cat,sub){const n=x.n.toLowerCase(),t=x.t;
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
return {bagShot,ARMS,PARTN,OPENT,LAPEL,TOPZ,BTN,WIDEC,ZIPX,HEMUP,PANEL,LIKE,SPOT,OWNCOL,LOWB,FILL,TRIM,T,M,LIM,FLAP,MPHOTO,WALL,MAT,SZ,PKD,packIds,FRAGILE,PCS,COL,LABELS};
})();

/* ONE TABLE for every product that is not a garment (Mohamed, 31 Dec 2026): which part is really printed in production, where a design
   starts, what that place is called, and which methods suit the material. A new product = one line here.
   Numbers are percent of the product's outline in its front photo (x to the right, y down).
   h = real height of the whole product in cm · b = the printed band [x0,y0,x1,y1,sag of the top edge,sag of the bottom edge]
   p = the printed part as a polygon, when it is not a band · x = never printed: [x0,y0,x1,y1,corner radius] or ["~",width,x,y,x,y…] for a rope
   m = the natural main place [x0,y0,x1,y1,angle] · c:1 = the colour also stays on that part · k = kind (names and methods below) · me = own methods · aop 1/0 = a full pattern is possible */
var SVP=(function(){
"use strict";
const KIND={
 cup:{l:"Around the cup",t:"On the body of the cup. The lid is never printed",me:["offset","flexo"],aop:1},
 clear:{l:"Around the cup",t:"On the clear body, below the rim. The lid is never printed",me:["screen-print-hard","label"],aop:0},
 bowl:{l:"Around the bowl",t:"On the side of the bowl. The clear lid is never printed",me:["offset","flexo"],aop:1},
 tub:{l:"Around the tub",t:"On the side of the tub. The lid is never printed",me:["label","screen-print-hard"],aop:0},
 mug:{l:"Around the mug",t:"On the outside. The handle and the inside stay plain",me:["sublimation","uv-print"],aop:1},
 glass:{l:"Around the glass",t:"On the outside of the glass",me:["screen-print-hard","uv-print","laser"],aop:0},
 steel:{l:"Around the bottle",t:"On the steel body. The lid stays plain",me:["laser","uv-print","screen-print-hard"],aop:1},
 plastic:{l:"Around the bottle",t:"On the body. The lid stays plain",me:["screen-print-hard","uv-print","label"],aop:0},
 bottle:{l:"Front of the bottle",t:"On the body. The cap stays plain",me:["screen-print-hard","label"],aop:0},
 gbottle:{l:"Front of the bottle",t:"On the glass. The cap stays plain",me:["screen-print-hard","label"],aop:0},
 jar:{l:"Label on the jar",t:"A label on the glass. The lid stays plain",me:["label"],aop:0},
 label:{l:"Label",t:"A label around the bottle",me:["label"],aop:0},
 can:{l:"Around the can",t:"The whole side. Top and bottom stay metal",me:["offset","label"],aop:1},
 tin:{l:"Around the tin",t:"On the side of the tin, below the lid",me:["offset","label"],aop:1},
 tube:{l:"Front of the tube",t:"On the body. The cap stays plain",me:["screen-print-hard","label"],aop:1},
 stick:{l:"Along the tube",t:"On the body. The cap stays plain",me:["screen-print-hard","label"],aop:0},
 metal:{l:"Along the case",t:"On one half, never over the joint",me:["laser","pad-print"],aop:0},
 sachet:{l:"Front of the sachet",t:"The whole front is printed",me:["digital-print","flexo"],aop:1},
 pouch:{l:"Front of the pouch",t:"On the front, below the seal",me:["digital-print","flexo","label"],aop:1},
 window:{l:"Front, above the window",t:"The clear window is never printed",me:["digital-print","flexo","label"],aop:1},
 paper:{l:"Front of the bag",t:"On the paper. The handles stay plain",me:["offset","flexo","screen-print"],aop:1},
 luxbag:{l:"Front of the bag",t:"On the paper. The rope stays plain",me:["offset","foil","embossing","spot-uv"],aop:1},
 mailer:{l:"Front of the mailer",t:"On the front, below the flap",me:["flexo","offset"],aop:1},
 clearbag:{l:"Front of the bag",t:"On the clear front, below the closure",me:["flexo","label"],aop:0},
 bag:{l:"Front of the bag",t:"On the front panel. Handles and metal parts stay plain",me:["screen-print","dtf","embroidery","woven-patch"],aop:1},
 pu:{l:"Front of the bag",t:"On the front. Straps and metal parts stay plain",me:["debossing","foil","leather-patch","screen-print"],aop:1},
 poly:{l:"Front of the bag",t:"On the front panel. Straps, zips and buckles stay plain",me:["screen-print","dtf","embroidery","rubber-patch","woven-patch"],aop:1},
 case:{l:"Back of the case",t:"The whole back. The camera opening stays free",me:["uv-print","sublimation"],aop:1},
 gadget:{l:"Main face",t:"On the flat face you see first",me:["uv-print","laser","pad-print"],aop:0},
 book:{l:"Front cover",t:"The whole front cover",me:["foil","debossing","uv-print","laser"],aop:1},
 leather:{l:"Front",t:"On the front, away from the stitching",me:["debossing","foil","laser"],aop:0},
 soap:{l:"Middle of the soap",t:"Pressed into the soap",me:["debossing"],aop:0},
 kit:{l:"Front of the pack",t:"On the paper front",me:["offset","foil","label"],aop:0},
 board:{l:"Front",t:"The face you see first",me:["offset","foil","embossing","spot-uv"],aop:1},
 straw:{l:"All the straws",t:"The pattern goes around every straw",me:["offset"],aop:1},
 lid:{l:"Lid",t:"On the lid you see first",me:["screen-print-hard","foil","label"],aop:0},
 wood:{l:"Main face",t:"On the plain wood",me:["laser","uv-print"],aop:0}
};
const Q=(k,h,o)=>Object.assign({k,h},o),R={};
const add=(pre,rows)=>Object.keys(rows).forEach(n=>{const [k,h,o]=rows[n];R[pre+n]=Q(k,h,o)});
const B=(y0,y1,o)=>Object.assign({b:[0,y0,100,y1]},o),S=(y0,y1,c0,c1,o)=>Object.assign({b:[0,y0,100,y1,c0,c1]},o),M=(b,m,o)=>Object.assign({b,m},o);
/* cups, bowls, tubs */
add("packaging-produ-",{"pk-03":["clear",17,M([0,20,100,96,3,3],[24,34,76,78])],"pk-01":["cup",12,M([0,25,100,99,3,3],[20,38,80,86])],"pk-02":["cup",12,M([0,25,100,99,3,3],[20,38,80,86])],
 "pk-04":["cup",12,M([0,28,100,78,3,4],[24,38,76,72],{l:"Around the sleeve",t:"On the paper sleeve. The cup inside stays plain"})],
 "pk-06":["bowl",11,M([0,54,100,100,4,4],[18,64,82,92],{c:1})],"pk-12":["tub",11,M([0,30,100,96,4,3],[20,42,80,84])],
 "pk-09":["cup",15,{p:[2,18,22,17,28,25,38,31,50,34.5,62,35,74,33,84,28,90,21,93,17,90,60,87,93,22,99,8,98],m:[30,46,82,86],l:"Front of the scoop",t:"On the outside. The inside stays plain"}],
 "pk-17":["straw",20,M([0,0,100,100],[4,4,96,96])],"pk-20":["board",42,M([0,0,100,100],[6,5,94,95],{l:"Whole sheet",t:"One design over the whole sheet",me:["offset"]})],
 "pk-14":["soap",23,M([12,10,88,90],[32,34,68,66],{l:"Middle of the plate",t:"Pressed into the plate",me:["embossing"]})],"pk-21":["paper",24,M([0,23,100,100],[16,42,84,84],{c:1,l:"Front of the pouch",t:"On the paper. The cutlery stays plain"})],
 "pk-22":["clearbag",30,M([4,18,96,96],[22,34,78,74])],"pk-23":["clearbag",30,M([4,4,96,96],[22,24,78,72])],"pk-25":["mailer",45,M([0,0,100,100],[14,30,82,80])]});
/* mugs and glasses: the handle is on the right */
add("blank-product-c-pr-",{"02":["mug",9,M([0,11,72,99,3,2],[10,24,64,86])],"01":["mug",9.6,M([0,9,67,99,3,2],[8,22,60,86])],"03":["glass",10,M([0,12,70,96],[10,28,62,82])],
 "04":["steel",20,M([0,16,100,99,1.5,1.5],[18,30,82,84],{l:"Around the tumbler"})],"05":["steel",24,M([0,17,100,99,1,1.5],[18,34,82,84])],"07":["gbottle",22,M([0,58,100,98],[16,64,84,92],{c:1,l:"Around the sleeve",t:"On the soft sleeve. The glass stays plain",me:["screen-print-hard","uv-print"]})],
 "06":["plastic",24,M([0,29,100,98],[20,42,80,84],{aop:1})],
 "20":["gadget",14,M([10,2,100,98],[24,24,88,76])],"23":["gadget",18,M([4,13,96,92],[32,42,70,60],{l:"Front of the speaker",t:"A small logo on the front"})],"24":["case",5.5,M([0,0,100,100],[24,42,76,84],{l:"Front of the case",t:"On the lower half, below the lid line"})],
 "09":["book",21,M([0,0,89,100],[10,12,70,88],{c:1,t:"On the cover, beside the elastic band"})],"10":["book",21,{b:[9,2,95,100],x:[[48,89.5,80,101,0]],m:[24,22,84,74]}],"11":["book",21,M([11,0,95,100],[16,8,92,92],{c:1,t:"On the cover, beside the spiral",me:["offset","foil","spot-uv","uv-print"]})],
 "13":["board",30,M([0,11,100,100],[5,15,95,95],{l:"Whole sheet",t:"Below the binding",me:["offset"]})]});
add("productory-drin-drink-",{"01":["mug",9.6,M([0,9,66,99,3,2],[8,22,59,86])],"02":["mug",11,M([0,9,66,99,3,2],[8,22,59,86])],"03":["mug",9.6,M([0,9,68,99,3,2],[8,22,60,86],{t:"The picture appears when the mug is hot. The handle stays plain",me:["sublimation"]})],"04":["mug",9,M([0,12,73,99,3,2],[10,26,64,86])],"05":["mug",13,M([0,6,70,99,2,2],[10,18,62,86])],
 "12":["glass",19,M([0,37,100,98,2,2],[20,48,80,88],{c:1,t:"On the frosted glass. The bamboo lid and the straw stay plain"})],"13":["glass",15,M([0,5,100,86,2,2],[20,20,80,74])],
 "06":["steel",26,M([0,19,100,99,1,1.5],[18,34,82,84],{c:1})],"07":["steel",27,M([0,26,69,74,2,2],[12,34,58,66],{l:"Around the tumbler",t:"On the steel body. Lid, straw and handle stay plain"})],"08":["steel",18,M([0,17,100,91,2,2],[18,30,82,78],{l:"Around the tumbler"})],"09":["gbottle",22,M([0,21,100,95],[22,40,78,82],{c:1,t:"On the glass. The bamboo lid stays plain",me:["screen-print-hard","laser","label"]})],
 "10":["plastic",18,M([0,36,88,98],[16,48,74,86],{t:"On the body. The lid and the straw stay plain"})],"11":["plastic",22,M([0,33,100,98],[20,46,80,84],{t:"On the body. The lid stays plain"})],
 "18":["gadget",9,{b:[4,36,96,99],aop:1,keep:1}],"19":["book",21,M([0,0,90,100],[10,10,82,90],{c:1})],"21":["board",42,M([0,8,100,100],[5,12,95,96],{c:1,l:"Whole sheet",t:"Below the binding",me:["offset"]})]});
R["new-slim-steel-bottle"]=Q("steel",27,M([0,15,100,91,1,1],[18,30,82,80]));R["new-clear-lid-tumbler"]=Q("steel",21,M([0,11,100,99,1.5,1.5],[18,26,82,84],{c:1,l:"Around the tumbler",t:"On the steel body. The clear lid is never printed"}));
/* beauty and care: the cap, the pump and the dropper stay plain */
const bt=(k,h,y0,y1,o)=>[k,h,Object.assign({b:[0,y0,100,y1],m:[18,y0+(y1-y0)*.18,82,y1-(y1-y0)*.14]},o)];
add("productory-pack-beauty-",{"46":["tin",5,M([0,44,100,98,3,3],[20,54,80,90],{aop:0,l:"Front of the tin",me:["label","offset"]})],"41":bt("gbottle",12,31,95),"42":bt("gbottle",9,37,90),"44":bt("bottle",18,31,98),"21":bt("stick",13,28,92),"45":bt("gbottle",11,46,97),"47":bt("gbottle",14,31,95),"24":bt("metal",7.5,55,97,{l:"On the base",t:"On the metal base. Never over the joint"}),
 "27":bt("stick",7,26,99),"29":bt("gbottle",13,38,92),"30":bt("stick",11,37,95),"31":bt("stick",12,37,97),"38":bt("bottle",17,31,98),"39":bt("gbottle",7,50,88),"25":bt("stick",11,39,98),"26":bt("stick",11,41,95),
 "01":bt("bottle",17,29,98),"02":bt("bottle",17,23,98),"03":bt("bottle",18,25,98),"04":bt("bottle",18,25,98),"05":bt("gbottle",16,37,92),"06":bt("gbottle",15,39,97),"07":bt("gbottle",10,55,92),"08":bt("bottle",15,34,98),"09":bt("bottle",17,36,98),"10":["bottle",24,M([25,33,92,98],[34,46,84,88],{t:"On the body. The trigger stays plain"})],"11":bt("bottle",16,33,98),"12":bt("bottle",17,19,98),"13":bt("bottle",17,25,98),
 "15":bt("jar",3,48,80),"16":bt("jar",6,33,86,{l:"Around the jar",t:"On the side. The lid stays plain",me:["screen-print-hard","label"]}),"17":bt("tin",5,40,95,{aop:0,l:"Front of the tin",me:["label","offset"]}),"18":bt("tube",15,8,82),"19":bt("tube",14,31,98),"20":bt("tube",8,8,80),"14":bt("gbottle",7,39,88),
 "22":["sachet",16,M([0,0,100,100],[14,14,86,86])],"23":["sachet",9,M([0,0,100,100],[14,16,86,84])],"48":["soap",6,M([5,5,95,95],[24,28,76,72])],"43":["wood",10,M([4,30,96,96],[22,52,78,88],{l:"Front of the box",t:"On the plain wood, below the lid"})],
 "34":["lid",9,M([2,2,98,98],[24,18,76,62],{l:"Front of the palette"})],"35":["lid",7.5,M([4,4,96,96],[26,28,74,72])],"36":["lid",7.5,M([4,4,96,96],[26,28,74,72])],"37":["lid",7.5,M([4,4,96,96],[26,20,74,60])]});
add("hotel-amenities-",{"01":bt("bottle",12,29,98),"02":bt("bottle",12,29,98),"03":bt("bottle",12,29,98),"04":bt("bottle",12,29,98),"05":bt("bottle",22,34,97),"14":["kit",18,M([0,21,100,98],[12,36,68,86],{c:1,l:"Front of the sleeve",t:"On the paper sleeve. The comb stays plain"})],
 "06":["kit",5,M([5,5,95,95],[30,30,70,70],{l:"Middle of the wrap",t:"A round seal on the pleated paper",me:["label","foil"]})],"07":["kit",5,M([4,6,96,94],[18,26,82,76],{l:"Front of the box",me:["offset","foil","embossing"]})],"15":["bag",55,M([0,20,100,100],[20,38,80,80],{me:["screen-print"],t:"On the front, below the drawstring"})],"16":["board",24,M([0,0,100,100],[12,38,88,92],{x:[[22,8,78,28,50]],t:"Below the opening for the door handle",me:["offset","foil"]})]});
/* food and drinks */
add("packaging-mocku-fb-",{"15":["jar",10,M([0,24,100,96],[16,40,84,82])],"21":["jar",10,M([0,24,100,96],[16,42,84,82])],"24":["jar",10,M([0,29,100,86],[14,40,86,78])],"25":["jar",10,M([0,29,100,86],[14,40,86,78])],
 "06":["label",22,M([0,38,100,66],[10,40,90,64],{c:1,t:"The label around the bottle"})],"07":["gbottle",24,M([0,29,100,97],[16,48,84,84])],"26":["label",20,M([0,37,100,72],[12,42,88,70])],"27":["can",12,M([0,11,100,93,2,2],[14,22,86,84],{c:1})],"28":["can",16.5,M([0,10,100,94,2,2],[14,20,86,86],{c:1})],"29":["label",27,M([0,50,100,97],[14,58,86,90])],
 "17":["pouch",28,M([0,0,100,100],[32,32,88,84])],"18":["tin",14,M([0,23,100,98,2,3],[16,34,84,88])],"09":["pouch",22,M([0,0,100,100],[30,22,90,84],{t:"The whole front is printed"})],"16":["pouch",28,M([0,0,100,100],[32,32,90,84])],"03":["pouch",26,M([0,0,100,100],[14,42,66,86],{x:[[57,25.5,68,33,50]],t:"On the front, below the valve"})],
 "23":["window",24,M([0,0,100,100],[34,24,90,50],{x:[[25,55,89,78,3]]})],"22":["window",24,M([0,0,100,100],[12,20,74,50],{x:[[10,55,82,78,3,1]]})]});
/* bags, pouches and mailers in paper and film */
add("blank-packaging-",{"pk-05":["board",13,M([0,0,100,100],[26,20,88,80],{me:["offset","foil"]})],"pk-11":["paper",44,M([0,22,100,100],[34,42,90,82])],"pk-12":["paper",42,M([0,24,100,100],[30,38,88,86])],"pk-13":["paper",42,M([0,20,100,100],[30,36,90,82])],"pk-14":["paper",34,M([0,0,100,100],[12,30,66,80],{t:"On the front, below the fold"})],
 "pk-15":["bag",46,M([0,22,100,100],[12,38,68,86],{me:["screen-print","dtf"],t:"On the front. The handles stay plain"})],"pk-16":["mailer",44,M([0,0,100,100],[16,26,84,80])],"pk-17":["mailer",24,M([0,0,100,100],[14,40,84,86])],"pk-18":["pouch",24,M([0,0,100,100],[22,32,78,78])],
 "pk-19":["window",28,M([0,0,100,100],[14,80,86,95],{x:[[17,27,85,77,2]],l:"Front, below the window"})],"pk-20":["pouch",28,M([0,0,100,100],[36,28,90,82],{t:"On the front"})],"pk-21":["sachet",12,M([0,0,100,100],[20,20,80,80])],"pk-22":["pouch",20,M([0,12,100,100],[20,32,80,80],{t:"On the front. The spout stays plain"})]});
R["luxury-packagin-pl-42"]=Q("luxbag",40,{b:[0,0,100,100],x:[["~",2.4,26,8,29,22,35,34,42,40,48,34,54,22,57,8]],m:[14,48,68,86]});R["luxury-packagin-pl-34"]=Q("board",26,M([0,0,100,100],[18,40,84,86],{l:"Around the tube",t:"On the tube, below the lid line"}));
R["packaging-comme-pk-44"]=Q("board",24,M([0,0,100,100],[10,36,90,92],{x:[[25,11,72,30,50,2]],t:"Below the opening for the door handle",me:["offset","foil"]}));
/* bags */
const T="bags-catalogue-bags-";
add(T,{"03":["pu",17,M([0,0,100,100],[26,26,76,60],{t:"On the flap"})],"02":["pu",48,M([0,0,100,100],[30,66,74,88])],"05":["pu",48,M([0,55,85,100],[16,66,72,90])],"06":["pu",27,M([0,33,100,100],[44,42,84,60],{t:"On the flap. The handle stays plain"})],"01":["pu",55,M([0,40,100,100],[32,60,86,88])],"04":["pu",55,M([0,40,100,100],[36,58,88,88])],
 "07":["poly",32,{b:[0,0,100,100],x:[[63,77,100,100,0],[0,16,8,28,0]],m:[24,20,74,52],t:"On the flap. The strap stays plain"}],"08":["poly",38,M([0,24,100,100],[18,46,76,84])],"09":["poly",40,M([0,12,66,100],[12,34,42,62])],"10":["poly",17,M([30,0,100,100],[44,30,92,76])],
 "11":["poly",40,{b:[0,24,100,100],x:[[60,78,100,100,0]],m:[16,46,78,76]}],"12":["poly",27,M([0,2,100,100],[22,28,78,80],{l:"Front of the sleeve",t:"On the front, away from the zip"})],"13":["poly",31,M([0,0,100,100],[30,42,72,76,-16],{t:"On the front, below the zip"})],"14":["bag",60,M([0,32,100,100],[28,46,88,88])],
 "15":["bag",64,M([0,40,100,100],[28,54,86,88])],"16":["bag",55,M([0,35,100,100],[26,54,86,86])],"17":["bag",56,M([0,34,100,100],[14,50,72,84])],"18":["bag",50,M([0,33,100,100],[26,46,90,86],{me:["screen-print","woven-patch","leather-patch"]})],"19":["bag",54,M([0,28,100,100],[28,42,90,86],{me:["screen-print","dtf"]})],"20":["poly",58,M([0,33,100,100],[22,50,68,86],{me:["screen-print","dtf"]})],
 "21":["poly",42,M([0,30,100,100],[26,50,60,78],{t:"Between the two straps"})],"22":["poly",46,{b:[0,32,100,100],x:[[64,84,100,100,0]],m:[40,52,66,82],t:"In the middle, between the two seams"}],"23":["poly",21,M([0,0,100,100],[32,32,88,80])],"24":["bag",120,M([0,0,100,100],[24,18,76,36],{me:["screen-print"],l:"Top of the bag",t:"Across the chest"})],
 "25":["poly",45,M([0,0,100,100],[26,30,76,80],{t:"On the front. The cords stay plain"})],"26":["bag",18,M([0,7,100,100],[24,36,84,80],{t:"On the front, below the zip"})],"27":["bag",11,M([0,8,100,100],[14,34,78,70,9],{t:"On the side, below the zip"})],"28":["poly",30,M([0,22,100,100],[36,46,90,88],{t:"On the front, below the zip"})],"29":["bag",32,M([0,0,100,100],[22,38,80,84],{t:"On the front, below the cord"})],"30":["bag",42,M([0,25,100,100],[28,46,86,84])],"31":["bag",60,M([0,0,100,100],[22,36,80,80],{me:["screen-print","embroidery"],t:"On the front, below the cord"})]});
add("luxury-home-tex-h7-",{"06":["bag",46,M([14,0,86,92],[32,38,66,78])],"04":["bag",44,M([0,36,100,100],[14,42,88,55],{me:["screen-print","woven-patch","leather-patch"],t:"Above the woven band"})],"03":["bag",58,M([0,40,100,100],[20,60,86,90],{t:"On the front. The leather handles stay plain"})],"10":["bag",17,M([0,4,100,100],[30,26,92,84],{t:"On the front, below the zip"})],"11":["clearbag",20,M([0,33,100,100],[18,52,82,86])],"12":["pu",56,M([0,44,100,100],[34,58,90,88],{me:["debossing","foil","leather-patch"]})],"01":["bag",60,M([0,43,100,100],[14,52,88,92])],"07":["bag",38,M([0,0,100,100],[26,32,86,84],{me:["embroidery","leather-patch","woven-patch"],l:"Front of the sleeve",t:"On the front pocket, below the flap"})],"14":["bag",32,M([0,39,66,100],[18,54,56,88])],"16":["luxbag",34,{b:[0,0,100,100],x:[["~",3,26,6,30,26,42,40,54,40,66,26,70,6]],m:[20,50,76,88]}]});
R["productory-blan-38"]=Q("bag",62,M([0,40,100,100],[16,54,86,88]));
/* phones, tablets, small electronics. The camera opening is never printed */
const PH="productory-mobi-mobile-",cs=(x,o)=>["case",15.5,Object.assign({b:[0,0,100,100],x:[x],m:[7,31,93,95],t:"The whole back, below the camera"},o)];
add(PH,{"22":cs([9,3.5,36,28,40]),"26":["case",15.5,{b:[0,0,100,100],x:[[9,2.5,35,28,40]],m:[16,48,84,90],l:"Card pocket",t:"On the pocket for the cards"}],"24":cs([8,3,38,28,30]),"21":cs([9,3,38,28.5,40]),"25":cs([8,3,40,28,40],{me:["debossing","foil","uv-print"]}),"27":["case",18,{b:[24,0,71,82],x:[[27,3,41,25,40]],m:[29,30,67,76],t:"On the case. The cord stays plain"}],
 "28":["case",5,M([0,0,100,100],[26,46,74,84],{l:"Front of the case",t:"On the lower half, below the lid line"})],"29":["case",25,M([0,0,100,100],[14,14,86,86],{l:"Front of the case",t:"The whole front"})],"33":["gadget",14,M([0,0,100,100],[20,22,80,78])],"34":["case",24,M([0,0,100,100],[5,6,95,94],{l:"Whole skin",t:"One design over the whole skin",me:["uv-print","digital-print"]})]});
/* "Case for …": the camera shape of each phone */
Object.entries({"01":[8,3.5,34,28.5,45],"02":[8,4,95,30,30],"03":[8,4.5,92,28.5,30],"04":[8,3.5,33,27.5,45],"05":[8,3.5,59,30,30],"06":[8,3.5,59,30,30],"07":[8,3.5,53,27.5,30],"08":[8,3.5,58,29.5,30],"09":[8,3.5,33,36.5,45],"11":[8,3.5,33,37,45],"12":[8,3.5,33,36,45],"13":[9,3.5,31,35.5,45],"14":[8,3.5,49,37.5,22],"18":[9,3.5,47,36.5,45],"19":[7,10,94,25.5,45]}).forEach(([n,x])=>{R[PH+n]=Q("case",15.5,{b:[0,0,100,100],x:[x].concat({"01":[[36,13,45,18,50]],"04":[[36,13,45,18,50]],"09":[[30,12,44,18,45]],"11":[[33,12,42,17.500,50]],"12":[[31,12.500,40,17,50]],"13":[[31,12,42,18,50]]}[n]||[]),m:[7,/^(09|1[1348])$/.test(n)?40:n==="19"?29:33,93,95],t:"The whole back, below the camera",mt:"case"})});
R["new-slim-matte-case"]=Q("case",15.5,{b:[0,0,100,100],x:[[8.5,3,44,26,25]],m:[7,31,93,95],t:"The whole back, below the camera"});
R["productory-blan-26"]=Q("leather",10,M([0,0,85,100],[14,34,72,74]));R["productory-blan-30"]=Q("leather",14,M([0,0,91,100],[16,24,80,74],{l:"Front cover"}));
R["moroccan-modest-b9"]={k:null,h:30,b:[0,0,100,100],x:[[27,13.5,77,47,50,1]],keep:1};
/* a paper kit box, slippers, lanyard, brush roll */
["08","09","10","11","12","13"].forEach(n=>R["hotel-amenities-"+n]=Q("kit",{"08":9,"09":13,"10":9,"11":8,"12":9,"13":9}[n],M([0,0,100,100],[16,24,84,78],{l:"Front of the box",me:["offset","foil","embossing"]})));
R["productory-pack-beauty-40"]=Q("leather",9,M([0,0,100,100],[10,40,44,72],{t:"On the flap, beside the tie"}));
R["moroccan-modest-mr13"]=Q("leather",27,M([0,0,100,100],[60,16,89,42],{l:"Top of the slipper",t:"Above the toes. The same on both slippers",me:["embroidery","foil"]}));
R["productory-blan-33"]={b:[0,0,100,100],me:["sublimation","screen-print"],aop:1,keep:1};
R["pan-eye-mask"]={b:[13,0,87,100],keep:1};
/* wall art: the frame, the rope and the wooden parts keep their own colour */
Object.entries({"pan-large-canvas":[3.5,2.8,96.5,97],"productory-wall-02":[4.5,3.5,95.5,96.5],"productory-wall-15":[9,6.5,93,94],"productory-wall-11":[8,24,92,100],"productory-wall-12":[0,12.5,100,100],"productory-wall-04":[4.5,3.5,95,96],"productory-wall-07":[7,5.5,93,94.5],"productory-wall-17":[8,10,92,97],"packaging-comme-pk-45":[0,3,100,93]}).forEach(([i,b])=>{R[i]={b,c:1,keep:1}});
/* real choices of material. A glass bottle is glass and a jute bag is jute: no choice is shown there */
const mat=x=>{const n=x.n.toLowerCase();if(R[x.id]&&R[x.id].mt)return R[x.id].mt;
  if(x.t==="bag")return /jute|non.woven|leather|felt|clear|foldable|garment/.test(n)?"none":/women|clutch|hobo|shoulder|mini top/.test(n)?"pubag":/tote|gift bag|laundry|bottle bag/.test(n)?"canvas":"polybag";
  if(/^(notebook)$/.test(x.t))return /hard ?cover/.test(n)?"notebook":"none";
  return /^(box|small|flat|amenity|bottle|mug|cup|print|case)$/.test(x.t)?"none":null};
const of=x=>x&&!x.pcs&&R[x.id]||null;
/* the outline of the printed part on a canvas: px(x), py(y) turn percent into pixels */
function band(g,q,px,py){g.beginPath();if(q.p){for(let i=0;i<q.p.length;i+=2)g[i?"lineTo":"moveTo"](px(q.p[i]),py(q.p[i+1]));g.closePath();return}
  const [x0,y0,x1,y1,a,b]=q.b,L=x0<=0?-3:x0,Rr=x1>=100?103:x1,T=y0<=0?-3:y0,Bt=y1>=100?103:y1,m=(L+Rr)/2;g.moveTo(px(L),py(T));g.quadraticCurveTo(px(m),py(T+2*(a||0)),px(Rr),py(T));g.lineTo(px(Rr),py(Bt));g.quadraticCurveTo(px(m),py(Bt+2*(b||0)),px(L),py(Bt));g.closePath()}
/* the parts that are never printed */
function holes(g,q,px,py,fl){(q.x||[]).forEach(h=>{if(fl&&(h[0]==="~"||h[5]!==fl))return;g.beginPath();if(h[0]==="~"){g.lineWidth=Math.abs(px(h[1])-px(0));g.lineCap=g.lineJoin="round";for(let i=2;i<h.length;i+=2)g[i>2?"lineTo":"moveTo"](px(h[i]),py(h[i+1]));g.stroke();return}
  const x=px(h[0]),y=py(h[1]),w=px(h[2])-x,t=py(h[3])-y;if(h[4]>=50)g.ellipse(x+w/2,y+t/2,w/2,t/2,0,0,7);else{const r=Math.min(w,t)*(h[4]||0)/100;g.roundRect?g.roundRect(x,y,w,t,r):g.rect(x,y,w,t)}g.fill()})}
/* see-through parts: 1 = never coloured (a window), 2 = a real hole */
const flag=(q,n)=>(q.x||[]).some(h=>h[0]!=="~"&&h[5]===n);
/* does the band leave anything out? */
const cuts=q=>!!(q.p||(q.x||[]).length||q.b[0]>0||q.b[1]>0||q.b[2]<100||q.b[3]<100);
/* what is designed on flat panels: methods by what it is made of */
const pcm=x=>{const n=x.n.toLowerCase();for(const [r,m] of [[/coaster|puzzle|magnets|mouse|desk mat|notebook/,null],[/shipping carton|fibc/,"flexo screen-print"],[/foil container|clear/,"label"],[/acrylic/,"uv-print laser"],[/wood|crate/,"laser uv-print screen-print-hard"],[/leatherette|velvet/,"foil debossing"],[/pizza|burger|cake|kraft|salad|greaseproof|wrapped cutlery/,"offset flexo"],[/sachet|chocolate bar/,"flexo digital-print"],[/label|tape\b/,"flexo digital-print"],
  [/card holder|usb|charg/,"laser uv-print pad-print"],[/key card|business card|voucher|brochure|booklet|letterhead|folder|menu|tent|flyer|hang tag|thank|sticky|notepad|calendar|card/,"offset digital-print foil spot-uv"],[/umbrella/,"screen-print sublimation"],[/wristbands$/,"debossing screen-print"],[/organiser/,"debossing foil"],[/tray|dates tray/,"laser uv-print"],[/yoga block|foam|dumbbell|skipping|resistance/,"screen-print-hard pad-print"],[/box|carton|kit|gift|set|belly band|display|tissue/,"offset foil embossing spot-uv"]])if(r.test(n))return m&&m.split(" ");return null};
/* a full pattern only where the whole face really goes through a printing machine: paper, card, film, labels, sublimation; never wood, metal, clear plastic, velvet, foam, bulk bags */
const pcAop=x=>/acrylic|crate|wood|leatherette|velvet|fibc|organiser|usb|charg|(?<!key )card holder|yoga block|foam|skipping|dumbbell|bands|wristbands|pen\b/i.test(x.n)&&!/notepad|gift/i.test(x.n)?0:1;
return {R,KIND,pcm,pcAop,mat,of,band,holes,cuts,flag};
})();

/* THE FINISHED PRODUCT (Mohamed, 31 Dec 2026: the client always sees the real product with the design on it).
   Boxes, cards, tins and other things that are designed on flat panels: where each panel sits in the photo of the product.
   f = [panel, four corners (top left, top right, bottom right, bottom left; thousandths of the photo), more]:
   s = only this part of the panel [x0,y0,x1,y1], cyl = bends around · only = the part of the photo that takes colour · cut = never coloured · p = photo of another product (the closed box) */
var SVL=(function(){
"use strict";
const L={},A=(pre,o)=>Object.keys(o).forEach(k=>L[pre+k]=[].concat(o[k])),F=(f,o)=>Object.assign({f},o),q=(v,...c)=>[v,c],q2=(...c)=>["q2",c],q3=(...c)=>["q3",c],f=(...c)=>["front",c];
const PL="luxury-packagin-pl-",lid44=F([f(56,152,884,180,874,858,66,782)],{p:PL+"44",l:"The closed box"});
A("blank-product-c-pr-",{"12":F([f(395,60,920,145,632,340,75,222),q2(75,222,632,340,632,940,90,810)]),"16":lid44,"18":F([f(82,452,560,452,560,735,85,735)],{only:[68,440,580,440,590,630,945,630,935,742,75,742]}),"21":F([f(360,520,900,440,905,520,385,640)]),"22":F([f(75,280,930,280,930,668,75,668)]),"25":F([f(150,190,395,180,362,308,135,308)])});
A("productory-blan-",{"31":F([f(145,235,625,235,625,740,145,740),q2(415,410,765,410,765,762,415,762),q3(62,567,258,567,258,765,62,765)]),"34":F([["front",[62,520,483,520,483,590,62,590],{cyl:.4}],["q2",[530,520,940,520,940,590,530,590],{cyl:.4}]]),
 "35":F([["front",[430,150,840,150,860,370,400,375],{s:[.3,.5,.7,1]}]],{only:[635,133,560,150,470,250,400,365,520,350,740,350,862,365,800,230,720,155]}),
 "39":[lid44,F([q2(65,575,690,825,675,920,70,675)],{l:"The open box"})],"40":[lid44,F([q2(330,770,905,585,902,730,335,940)],{l:"The open box"})],"41":[lid44,F([q2(65,565,618,772,655,892,112,682)],{l:"The open box"})],"42":[lid44,F([q2(505,795,935,560,930,632,505,905)],{l:"The open box"})],"43":[lid44,F([q2(395,845,935,675,930,758,398,940)],{l:"The open box"})]});
A("productory-mobi-mobile-",{"30":F([f(65,120,942,120,942,700,65,700)]),"32":F([f(55,215,945,215,925,720,75,720)])});
A("hotel-amenities-",{"21":F([f(55,478,212,482,212,670,55,660),q2(285,405,505,412,505,672,285,655),q3(583,328,882,340,882,682,583,662)]),"17":F([f(55,125,462,125,462,870,55,870),q2(545,180,905,180,905,435,545,435)]),"18":F([q2(130,385,345,385,325,585,150,585),q2(400,385,615,385,595,585,420,585)]),"20":F([f(250,335,862,415,812,645,112,520)])});
A("packaging-mocku-fb-",{"01":F([f(180,85,662,110,665,945,183,895),q2(662,110,812,85,808,870,665,945)]),"02":F([f(232,70,628,85,622,945,232,900),q2(628,85,768,72,752,888,622,945)]),"19":F([f(182,65,660,72,655,942,185,905),q2(660,72,812,68,800,868,655,942)]),"13":F([f(52,170,822,250,812,862,62,752),q2(205,135,935,205,822,250,52,170)]),
 "08":F([f(60,120,740,180,740,942,75,845),q2(740,180,935,112,925,800,740,942),q3(330,62,935,112,740,180,60,118)]),"10":F([f(75,140,790,185,785,895,88,775),q2(210,112,940,160,800,185,60,128)]),"04":F([f(208,245,310,285,170,795,62,742)]),"12":F([f(72,305,890,345,880,690,65,620)]),"14":Object.assign({},lid44),"11":F([f(420,330,640,330,650,470,405,470),q2(140,640,890,640,870,745,150,745)],{only:[60,600,130,650,890,650,940,600,900,700,860,760,150,760,110,700]})});
A("blank-packaging-pk-",{"01":F([f(72,298,942,298,935,825,75,825),q3(125,178,875,178,942,298,72,298)]),"02":F([f(255,108,902,95,900,887,257,940)]),"03":F([f(293,62,604,62,607,943,298,922),q2(604,62,705,75,701,902,607,943)]),
 "04":F([f(58,88,792,104,783,925,70,812),q2(792,104,942,96,940,874,783,925)],{cut:[135,192,672,214,686,218,695,232,695,790,690,802,676,804,150,728,136,720,128,704,122,212,126,198]}),"06":F([f(200,365,645,375,642,942,200,895),q2(645,375,797,345,795,880,642,942)]),"07":F([f(145,285,850,285,940,465,58,465),q2(180,610,805,610,800,715,180,715)]),"08":F([f(60,485,942,485,930,788,72,788)]),"09":F([f(324,68,548,91,548,941,321,918),q2(548,91,675,65,672,896,548,941)]),
 "10":F([f(372,56,876,76,866,514,368,468),q2(126,712,674,776,670,944,128,880)]),"26":F([f(75,70,925,60,920,940,75,940)]),"28":F([f(390,166,760,152,757,822,395,858)],{only:[260,147,640,130,700,132,757,152,764,240,764,500,757,822,395,858,403,740,408,560,405,380,398,240,390,166,350,156]}),
 "23":F([f(340,290,492,290,492,410,340,410),f(342,445,490,445,490,565,342,565),f(345,600,490,600,490,735,345,735),f(345,775,490,775,490,910,345,910),q2(650,345,935,345,935,530,650,530),q2(650,550,935,550,935,725,650,725),q2(650,745,935,745,935,915,650,915)],{own:1}),"29":F([f(85,425,945,437,945,580,85,583)])});
A(PL,{"30":F([f(275,108,809,75,800,880,275,943)]),"31":F([f(495,94,942,172,517,274,58,182),q2(72,352,520,458,522,905,85,770)]),"32":F([f(188,62,715,60,708,702,198,680),q2(198,682,708,702,708,930,200,898)]),"33":F([f(185,70,738,60,738,942,188,905),q2(738,60,810,70,805,915,738,942)]),"35":F([f(60,185,942,185,942,392,60,392),q2(275,522,722,525,722,812,278,812)]),"36":F([f(85,250,678,310,678,900,85,835)]),
 "37":F([f(406,114,754,94,744,910,408,944),q2(246,76,406,114,408,944,250,868)]),"38":F([f(370,112,942,165,672,268,55,215),q2(58,430,668,492,668,888,70,808)]),"39":F([f(215,98,688,88,688,900,215,885)]),"40":F([f(60,160,805,205,805,890,65,795)]),"41":F([f(90,275,728,315,728,930,90,865),q2(310,65,942,95,728,190,75,155)],{free:1}),"43":F([f(266,268,944,308,810,416,56,366),q2(68,472,806,520,802,730,76,674)]),"44":F([f(56,152,884,180,874,858,66,782)]),"45":F([f(65,95,820,125,820,942,72,865)])});
A("packaging-produ-pk-",{"07":F([f(290,190,940,282,735,458,60,345),q2(65,350,738,462,705,805,125,690)]),"08":F([f(150,290,640,330,655,555,70,545),q2(70,590,645,655,645,785,150,715)]),"10":F([f(540,60,840,85,440,940,155,865)],{cut:[530,190,780,215,775,700,515,805,265,740]}),"11":F([f(85,520,622,690,632,792,138,622)]),"13":F([f(545,248,915,385,490,565,95,405)],{only:[545,244,922,385,490,572,88,405],base:[545,246,918,385,490,570,92,405]}),"16":F([f(285,60,735,60,740,935,270,935)]),"19":F([f(190,65,815,65,815,940,190,940)]),"24":F([f(235,195,470,215,465,535,240,515)],{own:1})});
A("packaging-comme-pk-",{"31":F([f(195,215,625,225,625,940,195,880)]),"32":F([f(450,255,945,170,935,745,450,912),q2(500,85,945,158,442,250,62,165)]),"33":F([f(350,330,885,285,942,655,398,712)]),"34":F([f(250,75,775,55,740,942,228,880)]),"35":F([f(325,82,708,65,700,888,332,942)]),"36":F([f(250,58,748,92,742,895,250,942)]),"37":F([f(235,58,718,95,718,942,245,850)]),"41":F([f(125,62,740,62,740,940,125,940)],{only:[125,62,740,62,740,465,275,465,275,830,740,830,740,940,125,940]}),"42":F([f(270,105,765,75,752,865,275,942)]),"43":F([f(272,62,738,68,640,940,168,878)]),"46":F([f(62,160,875,72,900,460,85,550),q3(65,530,925,530,940,925,65,925)])});
A("fitness-accesso-fa-",{"04":F([f(175,350,620,275,615,625,178,735)]),"05":F([f(110,345,780,262,850,585,190,735)]),"06":F([f(140,205,270,205,270,930,150,930),f(305,205,435,205,430,930,312,930)],{only:[138,203,272,203,275,370,305,370,303,203,437,203,434,932,308,932,305,420,272,420,272,932,146,932]})});
/* the other faces that show in the photo: a full pattern goes round the whole box, words and logos stay on the panels above */
const S=(k,...c)=>L[k][L[k].length>1&&/-39$|-4\d$/.test(k)&&!L[k][0].p?1:0].f.push(...c.map(q=>["front",q,{a:1}]));
S("packaging-mocku-fb-10",[798,190,938,158,933,835,803,895]);S("packaging-mocku-fb-13",[822,250,938,202,935,790,812,865]);
S("blank-packaging-pk-02",[70,82,238,115,240,935,70,880],[905,100,930,95,925,870,900,885]);
S("blank-packaging-pk-06",[330,205,605,205,645,375,200,365],[605,205,700,210,797,345,645,375]);
S("blank-packaging-pk-08",[140,210,862,210,942,480,60,480]);L["blank-packaging-pk-08"][0].cut=[215,240,770,240,808,425,190,425];
S(PL+"30",[195,90,275,108,275,943,195,895]);S(PL+"31",[58,182,517,274,517,458,58,350],[517,274,942,172,940,340,517,458],[520,458,925,345,920,752,522,905]);
S(PL+"32",[715,60,815,72,810,885,708,942]);S(PL+"35",[272,392,725,390,722,520,275,522],[60,285,272,392,275,522,60,415],[725,390,942,285,940,410,722,522],[72,420,275,522,278,812,80,695],[722,525,928,420,925,695,722,812]);
S(PL+"38",[55,215,672,268,668,490,58,430],[672,268,942,165,940,335,668,490],[668,492,938,340,935,720,668,888]);
S(PL+"43",[56,366,810,416,806,520,58,470],[810,416,944,308,940,410,806,520],[806,520,935,415,932,605,802,730]);
S(PL+"44",[884,185,942,180,940,818,874,858],[110,140,942,180,884,185,56,152]);S(PL+"45",[820,125,940,90,935,840,820,942],[220,55,940,90,820,125,65,95]);lid44.f.push(...[[884,185,942,180,940,818,874,858],[110,140,942,180,884,185,56,152]].map(q=>["front",q,{a:1}]));
S("packaging-produ-pk-07",[738,462,940,290,875,630,705,805]);S("packaging-produ-pk-08",[640,330,870,250,935,430,655,555],[655,640,930,440,870,680,645,785],[420,210,870,250,640,330,150,290],[60,545,655,555,645,655,60,590]);
S("packaging-comme-pk-35",[290,60,325,82,332,942,300,850]);S("blank-product-c-pr-12",[632,340,920,145,920,800,632,940]);
return L})();

/* Productory mockup renderer: puts a colour, an all-over pattern and the client's artwork on a photo of a garment.
   The print follows the folds, takes the light of the photo, turns with each sleeve and keeps its real size in cm.
   WebGL; without WebGL the Studio falls back to flat colour on the photo. */
var SVK=(function(){
"use strict";
const VS="attribute vec2 p;varying vec2 o;void main(){o=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
const FS=`precision highp float;varying vec2 o;
uniform sampler2D uP,uM,uL,uS,uD,uT,uF,uQ;
uniform vec4 uV;uniform vec2 uPx,uO,uR,uTc,uDsp;uniform vec3 uC,uC1,uC2,uC3,uC4,uC5;uniform float uW,uMode,uK,uFlat,uAs,uFs,uFa,uHas,uOnly,uPt,uPs,uSn;uniform vec4 uA;uniform vec3 uB;
float lu(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 tile(vec2 p,float a){vec2 q=vec2(p.x*cos(a)+p.y*sin(a),-p.x*sin(a)+p.y*cos(a));return texture2D(uT,q/uTc).rgb;}
void main(){
 vec2 s=vec2(o.x,1.-o.y),uv=uV.xy+s*uV.zw;
 if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.){gl_FragColor=vec4(0.);return;}
 vec4 ph=texture2D(uP,uv);float m=uFlat>.5?ph.a:texture2D(uM,uv).r;
 vec4 L=texture2D(uL,uv);vec2 dsp=(L.rg*255.-128.)/127.*uDsp;
 float l=lu(ph.rgb),a1=0.;vec2 e=uPx*2.;
 a1+=lu(texture2D(uP,uv+vec2(e.x,0.)).rgb)+lu(texture2D(uP,uv-vec2(e.x,0.)).rgb)+lu(texture2D(uP,uv+vec2(0.,e.y)).rgb)+lu(texture2D(uP,uv-vec2(0.,e.y)).rgb);
 float sm=mix((a1+l)*.2,l,step(m,.9)),r=clamp(sm/uW,0.,1.03);
 float f=clamp(1.+(l-sm)*2.2,.82,1.18);
 float sh=clamp(1.-(1.-r)*1.75,.12,1.02);
 vec3 w=texture2D(uS,uv).rgb,q3=texture2D(uQ,uv).rgb,C=uC;float sl=max(w.r,w.g);
 if(uPt>.5)C=mix(mix(mix(mix(mix(uC,uC1,sl),uC4,q3.b),uC2,q3.r),uC3,q3.g),uC5,w.b);
 float dk=1.-lu(C);
 /* which panels carry this pattern: uA = left sleeve, right sleeve, left half, right half of the body; uB = hood, pocket, cuffs and band */
 float hf=smoothstep(uO.x-uPx.x*.8,uO.x+uPx.x*.8,uv.x);
 float on=mix(mix(mix(mix(mix(uA.z,uA.w,hf),mix(uA.x,uA.y,step(w.r,w.g)),sl),uB.z,q3.b),uB.x,q3.r),uB.y,q3.g)*(1.-w.b*uPt);
 if(uPs>.5&&uPs<1.5){gl_FragColor=vec4(on);return;}
 vec3 c=ph.rgb;
 if(uMode>.5){
  float k=mix(1.15,2.1,dk);vec3 col=C*clamp(1.-(1.-r)*k,.1,1.03)*f+smoothstep(.92,1.02,r)*.05*dk;col=mix(col,ph.rgb,smoothstep(.975,.99,1.-dk));
  if(uMode>1.5){
   vec2 p=(uv+dsp-uO)*vec2(1.,uAs)/uK;   vec3 t=tile(p,0.),tl=tile(p+vec2(13.,5.),uR.x),tr=tile(p-vec2(13.,-5.),uR.y);
   t=mix(mix(t,tl,w.r),tr,w.g);
   float sd=max(w.r*(1.-w.r),w.g*(1.-w.g))*4.;
   t=(t*.95+.03)*sh*f*(1.-sd*.22);col=uPs>1.5?t:mix(col,t,on);}
  c=col;}
 if(uFa>0.){vec2 q=texture2D(uF,uv*vec2(1.,uAs)*uFs).rg;c*=1.-q.r*uFa;c+=q.g*uFa*.6*(1.-c);}
 if(uSn>0.){float hl=smoothstep(.8,1.01,r);c*=1.-(1.-hl)*uSn*.34;c+=hl*hl*uSn*.3*(1.-c);}
 if(uHas>.5){vec2 q=s+dsp*.8/uV.zw;vec4 d=texture2D(uD,q);float br=smoothstep(.45,.75,uW);c=c*(1.-d.a)+d.rgb*mix(1.,clamp(sh,.4,1.02),mix(.35,.6,br))*mix(1.,f,mix(.55,1.,br));}
 c=clamp(c,0.,1.);
 if(uFlat>.5||uOnly>.5)gl_FragColor=vec4(c*m,m);else gl_FragColor=vec4(mix(ph.rgb,c,m),1.);
 if(uPs>1.5)gl_FragColor*=on;
}`;
let gl=null,cv=null,U={},bad=false,TX={};
function init(){if(gl||bad)return !!gl;try{cv=document.createElement("canvas");gl=cv.getContext("webgl",{premultipliedAlpha:true,preserveDrawingBuffer:true,antialias:false});if(!gl)throw 0;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const at=gl.getAttribLocation(p,"p");gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
  "uP uM uL uS uD uT uF uQ uV uPx uO uR uTc uDsp uC uW uMode uK uFlat uAs uFs uFa uHas uOnly uPt uPs uSn uA uB uC1 uC2 uC3 uC4 uC5".split(" ").forEach(n=>U[n]=gl.getUniformLocation(p,n));
  "uP uM uL uS uD uT uF uQ".split(" ").forEach((n,i)=>gl.uniform1i(U[n],i));
  cv.addEventListener("webglcontextlost",e=>{e.preventDefault();gl=null;U={};TX={};stats.clear()});
 }catch(e){bad=true;gl=null;if(window.console)console.warn("mockup: no WebGL",e&&e.message)}return !!gl}
function tex(unit,src,o){o=o||{};let t=o.key&&TX[o.key];gl.activeTexture(gl.TEXTURE0+unit);
  if(t){gl.bindTexture(gl.TEXTURE_2D,t);if(!o.live)return}
  else{t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);if(o.key){TX[o.key]=t;keep(o.key)}
   const w=o.rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,o.mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   if(o.mip){const x=gl.getExtension("EXT_texture_filter_anisotropic");if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4)}}
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!o.pre);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);if(o.mip)gl.generateMipmap(gl.TEXTURE_2D)}
const order=[];function keep(k){order.push(k);if(order.length>34){const x=order.shift();if(x==="live:d"||x==="one"){order.push(x);return}gl.deleteTexture(TX[x]);delete TX[x]}}
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return c};
const path=(g,P,w,h)=>{for(let i=0;i<P.length;i+=2)g[i?"lineTo":"moveTo"](P[i]*w,P[i+1]*h);g.closePath()};
/* light and folds of one photo: brightness of the white fabric and a small shift map */
const stats=new Map();
function analyse(v){if(stats.has(v.key))return stats.get(v.key);const W=160,H=Math.round(W*v.h/v.w),c=mk(W,H),g=c.getContext("2d",{willReadFrequently:true});g.imageSmoothingQuality="high";
  const rd=im=>{const big=mk(W*3,H*3),bg=big.getContext("2d");bg.imageSmoothingQuality="high";bg.drawImage(im,0,0,W*3,H*3);g.clearRect(0,0,W,H);g.drawImage(big,0,0,W,H);return g.getImageData(0,0,W,H).data};
  const p=rd(v.img).slice(),n=W*H,M=new Float32Array(n),Y=new Float32Array(n);const q=v.mask?rd(v.mask):null;const vals=[];
  for(let i=0;i<n;i++){M[i]=(q?q[i*4]:p[i*4+3])/255;Y[i]=(p[i*4]*.299+p[i*4+1]*.587+p[i*4+2]*.114)/255;if(M[i]>.95)vals.push(Y[i])}
  vals.sort((a,b)=>a-b);const white=vals.length?Math.max(.12,vals[Math.floor(vals.length*.93)]):1,mean=vals.length?vals[Math.floor(vals.length*.6)]:1;
  let A=new Float32Array(n),B=new Float32Array(n);for(let i=0;i<n;i++)A[i]=M[i]>.9?Y[i]:mean;
  for(let k=0;k<3;k++){const r=2;for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let d=-r;d<=r;d++)s+=A[y*W+Math.min(W-1,Math.max(0,x+d))];B[y*W+x]=s/5}for(let y=0;y<H;y++)for(let x=0;x<W;x++){let s=0;for(let d=-r;d<=r;d++)s+=B[Math.min(H-1,Math.max(0,y+d))*W+x];A[y*W+x]=s/5}}
  const gx=new Float32Array(n),gy=new Float32Array(n),mg=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;gx[i]=(A[i+1]-A[i-1])/white;gy[i]=(A[i+W]-A[i-W])/white;if(M[i]>.95)mg.push(Math.hypot(gx[i],gy[i]))}
  mg.sort((a,b)=>a-b);const k=Math.max(.02,mg[Math.floor(mg.length*.985)]||1);const d=g.createImageData(W,H);
  for(let i=0;i<n;i++){d.data[i*4]=128+127*Math.max(-1,Math.min(1,gx[i]/k));d.data[i*4+1]=128+127*Math.max(-1,Math.min(1,gy[i]/k));d.data[i*4+2]=A[i]*255;d.data[i*4+3]=255}
  g.putImageData(d,0,0);
  const G=v.ge||{},Q=G.Q,map=l=>{const s=mk(1024,Math.round(1024*v.h/v.w)),sg=s.getContext("2d");sg.fillStyle="#000";sg.fillRect(0,0,s.width,s.height);sg.globalCompositeOperation="lighter";
   l.forEach(([Ps,co])=>{if(!Ps)return;sg.fillStyle=co;sg.beginPath();Ps.forEach(P=>path(sg,P,s.width,s.height));sg.fill()});return s};
  /* pan: left sleeve, right sleeve, drawstrings; prt: hood, front pocket, cuffs and bottom band (hoodies only) */
  const o={white,disp:c,pan:map([[G.L&&[G.L],"#f00"],[G.R&&[G.R],"#0f0"],[Q&&Q.s,"#00f"]]),prt:Q?map([[Q.h,"#f00"],[Q.p,"#0f0"],[Q.r,"#00f"]]):null};stats.set(v.key,o);if(stats.size>14)stats.delete(stats.keys().next().value);return o}
const pot=im=>{const k=im.__pot;if(k)return k;const c=mk(1024,1024),g=c.getContext("2d");g.imageSmoothingQuality="high";g.fillStyle="#fff";g.fillRect(0,0,1024,1024);g.drawImage(im,0,0,1024,1024);im.__pot=c;return c};
let blank=null;
const hex=h=>{const m=String(h).match(/[0-9a-f]{2}/gi)||["ff","ff","ff"];return m.slice(0,3).map(x=>parseInt(x,16)/255)};
/* v: {key,img,mask,w,h,flat,ge}; o: {w,h,view:[x,y,w,h] fractions,col,parts:{s,h,p,r,d} colours of sleeves, hood, pocket, bands, strings,aop:{cm,list:[{key,img,ar,on:{L,R,a,b,h,p,r}}]},layer,fab:{key,img,a,sc}} -> canvas (valid until the next call) */
/* o.only: just the garment, see-through around it (second piece of a set) */
function draw(v,o){if(!init())return flat(v,o);if(!blank)blank=mk(1,1);const st=analyse(v),ge=v.ge||{};
  if(cv.width!==o.w||cv.height!==o.h){cv.width=o.w;cv.height=o.h}gl.viewport(0,0,o.w,o.h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  tex(0,v.img,{key:"p:"+v.key,mip:false});tex(1,v.mask||blank,{key:v.mask?"m:"+v.key:"one"});tex(2,st.disp,{key:"l:"+v.key});tex(3,st.pan,{key:"s:"+v.key});
  tex(4,o.layer||blank,{key:"live:d",live:true,pre:true});if(!o.aop)tex(5,blank,{key:"one"});
  if(o.fab)tex(6,o.fab.img,{key:"f:"+o.fab.key,rep:true,mip:true});else tex(6,blank,{key:"one"});tex(7,st.prt||blank,{key:st.prt?"q:"+v.key:"one"});
  const V=o.view||[0,0,1,1],c=hex(o.col||"#FFFFFF"),rd=Math.PI/180,k=ge.k||1/70;
  gl.uniform4f(U.uV,V[0],V[1],V[2],V[3]);gl.uniform2f(U.uPx,1/v.w,1/v.h);gl.uniform2f(U.uO,ge.cx==null?.5:ge.cx,ge.s==null?.1:ge.s);gl.uniform2f(U.uR,(ge.la||0)*rd,(ge.ra||0)*rd);
  gl.uniform3f(U.uC,c[0],c[1],c[2]);const pt=o.parts;gl.uniform1f(U.uPt,pt?1:0);if(pt)["s","h","p","r","d"].forEach((K,i)=>{const q=pt[K]?hex(pt[K]):c;gl.uniform3f(U["uC"+(i+1)],q[0],q[1],q[2])});gl.uniform1f(U.uW,st.white);gl.uniform1f(U.uMode,o.aop?2:pt||(o.col&&o.col.toUpperCase()!=="#FFFFFF")?1:0);gl.uniform1f(U.uK,k);gl.uniform1f(U.uFlat,v.flat?1:0);gl.uniform1f(U.uAs,v.h/v.w);
  gl.uniform2f(U.uDsp,v.bend==null?.0052:v.bend,(v.bend==null?.0052:v.bend)*v.w/v.h);
  gl.uniform1f(U.uFs,o.fab?1/(k*o.fab.sc):1);gl.uniform1f(U.uFa,o.fab?o.fab.a:0);gl.uniform1f(U.uSn,o.fab&&o.fab.sn||0);gl.uniform1f(U.uHas,o.layer?1:0);gl.uniform1f(U.uOnly,o.only?1:0);
  /* one pattern: one pass. Every further pattern first clears its own panels, then fills them */
  const run=()=>gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.disable(gl.BLEND);gl.uniform1f(U.uPs,0);
  if(!o.aop)run();else{o.aop.list.forEach((q,i)=>{const n=q.on;tex(5,pot(q.img),{key:"t:"+q.key,rep:true,mip:true});gl.uniform2f(U.uTc,o.aop.cm,o.aop.cm*(q.ar||1));gl.uniform4f(U.uA,n.L?1:0,n.R?1:0,n.a?1:0,n.b?1:0);gl.uniform3f(U.uB,n.h?1:0,n.p?1:0,n.r?1:0);
   if(!i){run();return}gl.enable(gl.BLEND);gl.uniform1f(U.uPs,1);gl.blendFunc(gl.ZERO,gl.ONE_MINUS_SRC_ALPHA);run();gl.uniform1f(U.uPs,2);gl.blendFunc(gl.ONE,gl.ONE);run()});gl.disable(gl.BLEND)}
  return cv}
let fcv=null;
function flat(v,o){const c=fcv||(fcv=mk(1,1));c.width=o.w;c.height=o.h;const g=c.getContext("2d"),V=o.view||[0,0,1,1];const put=(x,im)=>x.drawImage(im,-V[0]/V[2]*o.w,-V[1]/V[3]*o.h,o.w/V[2],o.h/V[3]);if(!o.only)put(g,v.img);
  if(v.flat&&(o.aop||o.col)){const t=mk(o.w,o.h),q=t.getContext("2d");if(o.aop){const P0=o.aop.list[0],s=o.aop.cm*((v.ge||{}).k||1/70)*o.w/V[2],z=mk(Math.max(8,s),Math.max(8,s*(P0.ar||1)));z.getContext("2d").drawImage(P0.img,0,0,z.width,z.height);q.fillStyle=q.createPattern(z,"repeat")}else q.fillStyle=o.col;q.fillRect(0,0,o.w,o.h);if(o.parts&&!o.aop){const G=v.ge||{},Q=G.Q||{};[["s",[G.L,G.R]],["r",Q.r],["h",Q.h],["p",Q.p],["d",Q.s]].forEach(([K,Ps])=>{if(!o.parts[K]||!Ps)return;q.save();q.scale(o.w/V[2],o.h/V[3]);q.translate(-V[0],-V[1]);q.fillStyle=o.parts[K];q.beginPath();Ps.forEach(P=>P&&path(q,P,1,1));q.fill();q.restore()})}q.globalCompositeOperation="destination-in";put(q,v.img);g.globalCompositeOperation="multiply";g.drawImage(t,0,0);g.globalCompositeOperation="source-over"}
  if(o.layer)g.drawImage(o.layer,0,0,o.w,o.h);return c}
return {draw,ok:init};
})();

/* Packaging mockups: the client's colour, pattern, logo and brand name on the real photo of a box, bag, band or tag.
   Every pack has its faces as four corners (top left, top right, bottom right, bottom left, thousandths of the photo) and
   their size in cm, so a print turns with the side of the box. */
var SVX=(function(){
"use strict";
const B="blank-packaging-",L="luxury-packagin-";
const rigid={pid:L+"pl-31",faces:[
  {q:[72,352,520,458,522,905,85,770],w:21,h:17,logo:[.1,.14,.9,.84]},{q:[520,458,930,340,920,748,522,905],w:21,h:17},
  {q:[58,182,495,94,942,172,517,274],w:22,h:22},{q:[58,182,517,274,520,457,62,350],w:22,h:6},{q:[517,274,942,172,937,335,520,457],w:22,h:6}]};
/* pid: photo of a Studio product, or src: a photo with its own background. col 0 = the colour stays (kraft, clear). only = the part that takes colour. cut = never coloured */
const K={
 "mailer-box":{pid:B+"pk-02",faces:[{q:[255,108,902,95,900,887,257,940],w:26,h:30,logo:[.12,.2,.88,.8]},{q:[66,97,240,125,247,928,74,868],w:9,h:30},{q:[70,78,905,60,902,95,255,108],w:26,h:9}]},
 "rigid-box":rigid,"gift-box":rigid,
 "magnetic-box":{pid:L+"pl-30",faces:[{q:[275,108,809,75,800,880,275,943],w:24,h:34,logo:[.12,.24,.88,.76]},{q:[190,92,275,110,275,943,196,893],w:8,h:34}]},
 "white-box":{pid:B+"pk-03",faces:[{q:[293,62,604,62,607,943,298,922],w:9,h:25,logo:[.1,.24,.9,.78]},{q:[604,62,705,75,701,902,607,943],w:5,h:25}]},
 "window-box":{pid:B+"pk-04",cut:[[135,192,672,214,686,218,695,232,695,790,690,802,676,804,150,728,136,720,128,704,122,212,126,198]],faces:[{q:[58,88,792,104,783,925,70,812],w:26,h:28,logo:[.07,.875,.93,.985]},{q:[792,104,942,96,940,874,783,925],w:9,h:28}]},
 "belly-band":{pid:B+"pk-28",only:[260,147,640,130,700,132,757,152,764,240,764,500,757,822,395,858,403,740,408,560,405,380,398,240,390,166,350,156],faces:[{q:[390,166,760,152,757,822,395,858],w:15,h:25,logo:[.1,.25,.9,.75]},{q:[260,147,700,131,760,152,390,166],w:15,h:7}]},
 "carton":{pid:B+"pk-01",col:0,faces:[{q:[72,298,942,298,935,825,75,825],w:45,h:28,logo:[.2,.16,.8,.84]}]},
 "pillow-box":{pid:B+"pk-05",col:0,faces:[{q:[190,200,890,200,890,780,190,796],w:20,h:16,logo:[.12,.2,.88,.8]}]},
 "tube":{pid:L+"pl-34",faces:[{q:[330,72,668,72,667,922,332,922],w:22,h:40,cyl:.024,logo:[.24,.34,.76,.84]}]},
 "poly-mailer":{pid:B+"pk-16",faces:[{q:[190,55,808,55,808,943,190,943],w:30,h:43,logo:[.14,.26,.86,.76]}]},
 "garment-bag":{pid:"bags-catalogue-bags-24",faces:[{q:[343,50,655,50,655,940,343,940],w:60,h:150,logo:[.56,.2,.93,.32]}]},
 "drawstring":{pid:"bags-catalogue-bags-29",only:[290,112,350,70,470,82,600,64,690,68,704,130,742,250,758,420,772,600,792,800,810,945,150,945,168,760,184,480,200,300,240,200],faces:[{q:[170,60,795,60,805,940,155,940],w:25,h:35,logo:[.2,.42,.8,.86]}]},
 "hang-tag":{pid:B+"pk-24",view:[245,535,415,415],wipe:[[200,500,172,130],[200,700,60,260],[600,660,100,300]],only:[347,692,395,645,488,645,535,692,535,930,524,943,360,943,347,930],cut:[[428,618,452,618,456,672,446,686,434,686,424,672]],faces:[{q:[347,645,535,645,535,943,347,943],w:6,h:9.5,logo:[.1,.3,.9,.9]}]},
 "polybag":{src:"img/studio/pack-polybag.webp",view:[190,110,650,780],col:0,faces:[{q:[440,430,726,430,726,770,440,770],w:18,h:21,logo:[.04,.04,.96,.96]}]},
 "bottle-box":{pid:B+"pk-09",faces:[{q:[324,68,548,91,548,941,321,918],w:9,h:34,logo:[.12,.3,.88,.78]},{q:[548,91,675,65,672,896,548,941],w:6,h:34}]},
 "bubble-mailer":{pid:B+"pk-17",faces:[{q:[57,165,943,165,943,827,57,827],w:32,h:24,logo:[.16,.32,.84,.88]}]},
 "gift-bag":{pid:L+"pl-42",faces:[{q:[199,75,708,55,689,941,176,879],w:26,h:40,logo:[.14,.46,.86,.88]},{q:[708,55,796,62,825,912,689,941],w:8,h:40}]},
 "zip-bag":{pid:"packaging-produ-pk-22",col:0,faces:[{q:[289,58,740,84,750,908,243,921],w:45,h:70,logo:[.2,.34,.8,.76]}]},
 "art-box":{pid:L+"pl-30",faces:[{q:[275,108,809,75,800,880,275,943],w:50,h:70,logo:[.14,.28,.86,.72]},{q:[190,92,275,110,275,943,196,893],w:8,h:70}]},
 "crate":{pid:L+"pl-39",col:0,faces:[{q:[195,81,704,62,704,941,201,909],w:50,h:78,logo:[.16,.28,.84,.72]}]},
 "white-carton":{img:"img/studio/pack-white-carton.webp",col:0,white:1,faces:[{q:[72,298,942,298,935,825,75,825],w:45,h:28,logo:[.2,.16,.8,.84]}]},
 "shoe-box":{pid:L+"pl-43",faces:[{q:[68,472,806,520,802,730,76,674],w:33,h:10,logo:[.12,.1,.88,.9]},{q:[266,268,944,308,810,416,56,366],w:33,h:20},{q:[56,366,810,416,808,520,62,470],w:33,h:4},{q:[810,416,944,308,940,410,808,520],w:20,h:4},{q:[806,520,934,416,934,614,802,730],w:20,h:10}]},
 "perfume-box":{pid:L+"pl-37",faces:[{q:[406,114,754,94,744,910,408,944],w:8,h:18,logo:[.1,.2,.9,.8]},{q:[246,76,406,114,408,944,250,868],w:8,h:18}]},
 "display-box":{pid:B+"pk-10",faces:[{q:[372,56,876,76,866,514,368,468],w:24,h:20,logo:[.1,.14,.9,.86]},{q:[126,712,674,776,670,944,128,880],w:24,h:7,logo:[.12,.36,.88,.92]}]},
 "flat-box":{pid:L+"pl-44",faces:[{q:[56,152,884,180,874,858,66,782],w:20,h:17,logo:[.14,.2,.86,.8]},{q:[884,180,938,180,934,816,874,858],w:3,h:17},{q:[100,142,938,180,884,180,56,152],w:20,h:3}]},
 "cube-box":{pid:"packaging-produ-pk-24",faces:[{q:[60,184,666,240,666,934,70,840],w:11,h:11,logo:[.14,.52,.86,.92]},{q:[666,240,942,112,932,772,666,934],w:11,h:11},{q:[370,62,942,112,666,240,60,184],w:11,h:11}]},
 /* a clear bag around the product itself: the shine and the creases come from a photo of a real bag */
 "clear-bag":{img:"img/studio/pack-film.webp",col:0,bag:1,faces:[]},
 "tissue":{src:"img/studio/pack-tissue.webp",view:[190,150,620,700],disc:[500,500,79],faces:[{q:[256,207,743,207,743,795,257,795],w:27,h:33}]}};
/* STUDIO 21: photos of real products in their pack (made by packshots.py). cloth takes the colour or the pattern of the product, only takes the colour of the pack */
const PS=/*S21*/{"bag-trousers":{"cloth":[[666,220,659,219,654,214,650,213,552,219,502,219,468,221,349,220,344,222,340,243,322,245,323,313,318,372,311,502,298,642,296,650,276,678,272,682,268,682,266,685,266,697,268,701,268,713,274,758,276,763,278,781,280,784,281,801,286,823,287,838,292,848,344,849,358,847,380,847,398,849,708,849,718,846,725,838,726,828,723,817,726,769,724,677,725,558,722,359,724,300,727,296,727,287,724,281,724,276,721,272,711,270,690,270,676,267,671,226]],"bd":"#8DA3B2"},"bag-jeans":{"bd":"#8BA2B5"},"bag-hoodie":{"cloth":[[251,228,248,232,248,237,243,243,239,253,239,337,244,420,239,621,243,717,243,787,240,801,241,831,244,838,247,841,251,842,280,842,302,840,457,841,478,843,533,843,559,841,744,843,757,839,760,836,764,825,764,815,761,810,759,801,758,747,762,641,762,568,758,477,758,416,764,318,764,264,763,252,760,244,748,235,732,230,717,228,713,224,697,218,688,205,667,205,659,200,652,198,572,195,564,198,547,217,515,213,496,213,487,216,470,215,464,208,458,196,453,191,446,188,437,188,419,195,409,197,400,197,385,200,369,200,358,205,353,210,343,210,334,206,326,205,322,206,317,212,309,217,304,217,297,220,282,221,274,228]],"bd":"#93A6B7"},"bag-shirt":{"cloth":[[233,203,234,208,243,210,243,215,246,221,244,277,244,414,246,495,248,505,248,541,246,568,245,646,243,669,242,748,244,807,244,881,250,884,282,885,318,883,405,883,472,887,574,887,589,883,677,886,734,886,756,884,759,880,758,702,756,690,753,567,753,512,756,418,756,253,752,201,748,197,725,191,723,189,642,170,639,164,636,150,628,139,613,126,596,119,551,111,462,110,425,113,399,119,384,125,371,135,362,135,358,128,354,128,354,163,343,184,253,201]],"bd":"#90A4B5"},"bag-polo":{"cloth":[[243,230,238,238,236,259,238,262,239,390,242,433,241,725,243,762,243,823,240,828,240,836,244,848,247,851,251,852,266,850,295,851,300,849,326,849,332,852,409,850,537,853,572,851,754,852,759,843,759,830,757,826,757,475,762,261,759,231,753,228,744,228,725,223,682,218,674,209,668,198,644,171,635,156,629,153,618,153,580,161,517,166,479,166,442,163,397,157,382,153,370,154,359,166,350,166,331,211,277,221,267,225,253,226,250,229]],"bd":"#93A5B4"},"bag-jacket":{"cloth":[[372,199,363,210,348,241,345,242,342,280,340,287,258,296,253,303,251,331,251,454,254,548,256,568,256,611,254,621,254,659,252,681,253,807,250,817,250,829,254,837,256,852,262,855,400,853,410,851,431,851,476,854,491,853,499,856,520,854,585,853,603,850,616,850,647,854,743,853,746,849,746,833,748,824,748,814,746,807,747,682,744,575,742,565,748,429,748,322,747,305,745,298,743,296,733,294,670,288,659,270,658,263,649,238,626,199,595,198,586,200,561,200,539,203,482,203,393,197]],"bd":"#92A5B4"},"bag-scrubs":{"cloth":[[709,222,592,218,590,216,577,213,566,214,563,218,557,220,507,222,462,222,442,220,387,219,336,222,292,221,286,224,283,233,275,233,269,236,268,262,272,277,271,322,273,424,271,427,268,481,264,509,265,661,268,692,269,761,267,774,268,793,265,800,265,808,268,820,272,825,282,826,286,831,290,832,410,831,425,833,526,833,593,830,711,832,723,830,726,826,726,822,736,816,737,798,733,786,733,606,736,559,736,522,734,512,731,432,729,423,727,386,724,372,723,268,721,259,712,252,713,230]],"bd":"#92A5B4"},"bag-leggings":{"cloth":[[322,227,312,271,301,280,293,371,283,548,272,660,275,835,725,834,725,262,680,259,678,253,676,227]],"bd":"#91A6B7"},"bag-round":{"cloth":[[746,207,735,206,729,198,695,196,684,191,668,190,645,182,636,183,618,198,607,199,413,200,380,198,372,194,359,184,348,183,321,193,311,193,296,198,260,198,254,201,253,213,250,220,250,299,254,422,254,504,252,523,254,527,255,590,253,668,255,783,252,844,256,850,304,851,309,849,382,847,389,845,445,844,460,847,510,849,522,851,593,844,610,844,625,847,676,848,686,850,742,850,746,849,749,846,749,600,747,597,748,528,746,362,749,338,749,211]],"bd":"#90A5B6"},"bag-baby":{"cloth":[[224,206,221,210,221,229,217,234,217,245,240,327,243,332,245,354,249,360,292,369,302,382,307,400,303,495,303,651,301,674,297,685,295,711,318,732,341,763,358,797,375,842,379,857,386,863,408,868,477,869,488,871,584,869,612,861,616,855,618,842,633,803,657,757,682,727,696,716,704,713,708,708,708,698,705,683,702,677,702,652,700,643,701,577,699,549,698,455,695,422,696,389,698,382,708,368,719,364,750,360,755,356,770,292,774,283,779,278,779,262,785,242,784,231,782,229,766,225,760,221,750,218,744,214,738,213,713,201,679,177,672,170,635,157,614,153,594,146,579,148,564,161,559,162,546,169,533,173,511,175,473,173,447,164,439,158,436,158,426,148,419,146,398,148,377,154,347,159,342,164,325,171,320,178,297,196,285,200,282,203,252,218,244,218,243,210,240,206]],"bd":"#91A5B6"},"bag-burkini":{"cloth":[[271,278,268,393,277,596,278,767,294,769,298,771,301,835,708,835,708,770,717,767,719,353,714,271,650,268,625,247,611,218,607,218,581,240,506,253,437,241,432,239,406,219,400,218,377,237,370,254,366,257]],"bd":"#90A6B7"},"bag-hijab":{"cloth":[[296,207,282,220,280,225,282,248,281,391,283,720,279,790,279,822,283,846,289,849,303,849,308,855,324,856,339,853,374,850,476,853,557,853,584,855,644,854,652,856,685,856,691,853,694,843,721,842,724,838,724,809,728,782,724,676,722,506,722,228,718,225,713,224,705,213,664,206,514,212,405,210,342,211,318,209,307,206]],"bd":"#8EA1B2"},"scarf-box":{"only":[[232,191,764,191,755,500,242,500],[209,711,794,711,792,812,212,812]],"cloth":[[755,685,755,674,750,657,750,640,746,635,743,593,738,588,732,577,729,566,729,553,722,541,707,538,668,538,632,542,517,547,276,547,272,548,268,553,268,566,258,568,255,572,255,597,251,608,249,637,244,640,243,645,237,652,237,664,249,677,254,699,256,701,266,702,276,707,284,707,304,701,322,701,333,699,352,693,486,693,507,691,587,696,627,701,638,704,647,704,680,694,695,694,716,701,743,701,747,700,750,697]],"bd":"#95A6B6"},"sock-band":{"only":[[345,391,647,391,647,602,345,602]],"cloth":[[679,125,659,124,593,132,570,146,553,154,520,175,495,188,448,202,437,203,413,210,389,214,335,227,330,233,330,273,336,297,343,375,343,389,341,392,343,606,339,646,339,674,344,726,352,754,354,776,365,790,363,817,365,878,369,883,381,884,452,879,529,879,580,881,622,885,631,883,634,879,636,843,635,784,648,748,655,713,657,682,655,618,653,615,653,605,651,601,652,388,659,351,660,337,665,322,668,305,685,254,688,234,690,230,694,198,695,154,691,146,685,143,684,133],[344,391,647,390,648,602,345,603]],"bd":"#93A6B5"},"sock-card":{"only":[[367,89,632,89,632,380,367,380],[517,127,515,134,511,140,505,144,498,145,492,144,486,140,482,134,480,127,482,120,486,114,492,110,498,109,505,110,511,114,515,120]],"cloth":[[363,245,358,256,346,311,343,353,346,432,349,442,349,453,354,477,354,551,353,558,349,567,345,602,342,608,339,627,329,658,321,692,318,723,320,757,324,771,333,791,363,823,373,830,376,830,386,840,392,843,401,851,405,852,424,869,433,875,448,880,476,910,484,913,509,911,517,907,525,897,528,896,541,883,544,878,554,869,556,869,560,864,562,864,571,854,575,852,577,848,585,845,595,835,597,835,604,827,607,827,613,822,625,818,633,812,636,812,639,808,649,805,654,801,666,798,672,791,683,790,686,786,700,782,705,776,705,763,700,755,698,746,687,724,683,706,660,649,650,598,649,575,645,558,643,493,645,464,649,445,651,413,652,330,649,298,645,282,643,262,641,259,640,245,633,245,632,381,367,381,366,245]],"bd":"#90A3B4"},"towel-band":{"only":[[215,373,785,373,785,632,215,632]],"cloth":[[785,153,779,151,746,153,741,141,738,138,731,136,719,136,712,129,692,126,682,126,672,129,650,128,640,132,596,130,584,132,564,131,559,133,505,134,497,136,495,138,482,138,468,135,439,136,433,138,402,138,392,135,382,135,375,133,339,133,327,130,319,130,306,137,287,136,279,133,269,132,253,134,242,142,237,151,211,155,198,166,191,187,191,221,193,227,194,257,193,293,195,299,195,308,198,314,199,349,207,373,213,378,214,614,205,622,201,632,198,656,198,691,193,712,195,750,193,754,193,784,198,802,198,810,195,821,195,843,198,847,200,855,209,863,228,865,233,867,281,870,331,869,364,871,369,869,378,869,383,871,404,872,495,872,501,870,511,870,516,872,558,871,577,873,583,871,623,870,650,864,706,867,729,867,733,866,736,863,747,863,752,865,773,865,782,861,795,860,802,855,809,841,811,831,811,809,809,806,808,792,805,784,806,759,809,748,809,718,804,691,804,656,802,652,800,634,794,620,786,612,786,377,796,364,799,356,799,346,803,333,805,311,804,276,806,270,806,251,808,240,809,198,804,173,792,160,789,159],[214,373,785,372,786,632,215,633]],"bd":"#91A6B7"},"towel-ribbon":{"only":[[503,321,586,288,686,385,595,433]],"cloth":[[164,439,162,462,158,477,153,488,153,494,146,519,146,527,143,534,143,539,128,566,125,580,116,598,116,602,109,622,109,630,105,637,101,658,101,671,103,679,102,716,104,720,103,744,108,760,113,766,127,767,132,765,151,764,187,766,189,768,203,770,234,767,237,771,241,772,284,771,289,773,317,771,332,772,336,771,339,767,377,767,380,770,388,771,392,770,395,767,410,766,424,772,439,773,455,766,463,766,466,769,475,770,481,767,483,761,502,761,508,764,527,764,530,767,534,768,546,765,570,766,577,769,597,771,601,777,605,778,613,777,616,774,635,773,639,772,642,769,682,769,685,772,689,773,714,770,721,773,732,774,741,773,743,771,762,770,764,772,787,776,795,774,798,771,809,771,814,774,825,775,829,774,832,770,837,770,852,765,863,765,868,769,882,771,891,770,894,766,894,753,899,736,898,655,889,604,873,553,865,540,865,525,858,503,858,495,851,459,847,425,841,419,816,416,807,412,794,412,791,410,783,395,779,358,776,353,774,344,774,331,769,324,763,322,742,322,732,319,728,312,724,298,723,248,720,244,706,241,689,241,686,238,682,237,638,236,636,223,626,213,604,196,587,195,567,205,553,215,535,232,527,244,491,246,470,228,440,208,413,196,396,196,388,203,366,239,336,239,330,241,309,240,299,245,292,254,292,278,290,282,290,291,288,294,288,311,280,320,252,322,241,330,238,337,235,373,228,391,227,401,221,412,218,415,186,417,176,422],[585,287,687,385,595,434,502,321]],"bd":"#859FAF"},"blanket-band":{"only":[[255,402,736,402,736,647,255,647]],"cloth":[[234,649,229,675,228,711,226,714,224,733,224,757,227,775,223,790,223,820,230,833,236,839,239,839,244,844,249,846,290,854,389,860,438,860,460,858,481,860,553,860,567,858,587,858,592,856,653,855,681,852,718,855,724,853,727,849,737,848,746,830,777,829,786,816,787,786,784,766,784,753,776,720,774,702,765,669,754,647,744,634,737,633,736,648,255,648,254,633,244,634,240,638,238,644],[781,231,778,224,767,214,760,212,748,204,740,203,736,199,732,187,726,181,712,177,696,177,690,164,677,155,669,153,648,155,630,154,616,140,609,138,598,138,582,141,573,139,537,141,529,144,511,144,500,147,498,149,492,149,482,152,465,150,455,147,441,147,430,149,360,149,347,155,314,154,306,156,292,169,251,170,247,172,235,185,230,194,225,210,225,240,228,255,229,304,232,322,233,355,235,360,236,374,244,389,245,394,252,400,256,401,736,401,737,403,739,403,746,397,756,379,763,354,766,333,767,299,779,272,783,254,783,241]],"bd":"#8CA1B2"},"umbrella-sleeve":{"only":[[415,255,586,255,585,455,582,864,564,894,436,894,418,871,420,455]],"bd":"#93A5B3"},"cap-box":{"only":[[297,196,293,200,287,214,286,240,286,391,289,498,283,517,280,534,277,540,270,574,268,577,263,609,259,621,255,643,255,751,258,789,260,797,260,811,263,826,266,829,270,830,733,829,737,822,742,769,744,731,744,650,743,638,736,611,735,599,729,571,726,564,724,549,721,542,721,537,716,528,712,527,707,529,696,529,706,573,706,586,681,587,681,641,581,641,568,634,537,627,517,626,460,628,440,633,424,640,320,641,318,590,296,587,292,576,307,503,320,470,342,426,360,400,380,380,406,367,440,354,460,349,482,347,484,339,490,336,501,335,513,338,515,345,538,350,583,363,617,380,640,402,662,437,679,469,690,502,691,496,706,495,709,491,709,446,711,426,712,231,711,214,704,200,700,196,696,195]],"cloth":[[348,417,321,470,308,503,293,573,296,586,315,588,319,590,320,640,424,639,440,632,460,627,490,625,537,626,568,633,581,640,681,640,680,587,705,586,705,573,690,503,678,469,661,437,639,402,617,381,583,364,538,351,517,347,514,345,513,339,496,336,486,338,482,348,460,350,440,355,406,368,380,381,361,400]],"bd":"#90A4B5"},"lipstick-card":{"only":[[315,126,683,126,683,867,315,867],[524,189,522,199,517,208,508,213,498,215,489,213,480,208,475,199,473,189,475,180,480,171,489,166,498,164,508,166,517,171,522,180],[391,273,606,273,620,288,620,836,606,850,391,850,379,836,379,288]],"bd":"#889EAE"},"mascara-card":{"only":[[297,121,702,121,702,892,297,892],[521,173,519,181,515,189,507,194,498,195,490,194,482,189,477,181,476,173,477,164,482,157,490,152,498,150,507,152,515,157,519,164],[424,229,577,229,591,244,591,864,576,880,424,880,411,864,411,244]],"bd":"#899DAE"}}/*S21*/,PV={"bag-trousers":[190,90,620,810],"bag-jeans":[190,110,620,780],"bag-hoodie":[170,90,660,820],"bag-shirt":[170,60,660,880],"bag-polo":[180,110,640,790],"bag-jacket":[180,90,640,830],"bag-scrubs":[190,110,620,790],"bag-leggings":[190,110,620,790],"bag-round":[180,90,640,820],"bag-baby":[160,100,680,820],"bag-burkini":[190,110,620,790],"bag-hijab":[190,100,620,820],
  "scarf-box":[150,120,700,760],"sock-band":[200,90,600,830],"sock-card":[180,50,660,900],"towel-band":[140,80,720,830],"towel-ribbon":[60,140,880,720],"blanket-band":[170,90,680,810],"umbrella-sleeve":[200,70,600,860],"cap-box":[190,130,620,770],"lipstick-card":[170,80,660,840],"mascara-card":[150,70,700,870]};
const PF={bag:[{q:[330,390,670,390,670,640,330,640],w:17,h:12.5,logo:[0,0,1,1]}],
  "scarf-box":[{q:[242,224,755,224,752,497,246,497],w:25,h:13,logo:[.12,.1,.88,.9]},{q:[212,718,792,718,791,806,214,806],w:27,h:4}],
  "sock-band":[{q:[345,391,647,391,647,602,345,602],w:9,h:6.3,logo:[.1,.14,.9,.86]}],"sock-card":[{q:[367,150,632,150,632,380,367,380],w:7,h:6,logo:[.1,.1,.9,.9]}],
  "towel-band":[{q:[215,373,785,373,785,632,215,632],w:26,h:12,logo:[.14,.14,.86,.86]}],"blanket-band":[{q:[255,402,736,402,736,647,255,647],w:26,h:13,logo:[.14,.14,.86,.86]}],
  "towel-ribbon":[{q:[586,288,686,385,595,433,503,321],w:9,h:5.4,logo:[.2,.12,.94,.88]}],
  "umbrella-sleeve":[{q:[420,865,420,300,580,300,580,865],w:26,h:7.4,logo:[.06,.1,.94,.9]}],"cap-box":[{q:[265,644,736,644,738,829,267,829],w:20,h:8,logo:[.08,.12,.92,.88]}],
  "lipstick-card":[{q:[385,221,612,221,612,271,385,271],w:6,h:1.32,logo:[0,.04,1,.96]}],"mascara-card":[{q:[308,860,308,255,402,255,402,860],w:15,h:2.33,logo:[.02,.1,.98,.9]}]};
Object.keys(PS).forEach(k=>K[k]=Object.assign({src:"img/studio/ps-"+k+".webp",view:PV[k],shot:1,faces:PF[k]||PF.bag},PS[k],/^bag-/.test(k)?{col:0}:{}));
/* STUDIO 24 photo 1 without its print (mailer.py): the T-shirt lies in the open box */
K["box-tee"]={"src":"img/studio/ps-box-tee.webp","view":[40,57,960,890],"shot":1,"only":[[898,580,895,580,809,635,785,649,782,652,780,652,777,655,758,666,755,669,753,669,750,672,685,712,682,718,598,699,594,697,576,694,572,692,554,689,550,687,532,684,528,682,510,679,506,677,488,674,484,672,475,671,471,669,453,666,449,664,444,664,419,657,414,657,397,652,392,652,375,647,313,634,296,629,291,629,287,627,243,619,240,617,239,598,208,606,206,608,207,723,250,735,266,738,277,742,293,745,308,750,324,753,335,757,351,760,386,770,390,770,393,772,409,775,412,777,421,778,470,792,479,793,509,802,537,808,540,810,556,813,567,817,571,817,598,825,614,828,625,832,629,832,664,842,687,847,897,692],[999,285,989,300,981,316,961,349,961,351,887,480,883,576,893,574,999,369],[547,172,501,152,486,152,475,154,457,154,445,156,408,157,396,159,378,159,367,161,329,162,318,164,300,164,288,166,251,167,240,169,222,169,210,171,172,172,161,174,143,174,131,176,69,179,78,559,106,591,137,588,170,587,179,585,196,585,206,583,230,582,303,541,339,527,341,525,403,499,408,498,415,494,420,493,430,488,439,487,464,488,462,477,460,474,442,419,442,394,463,370,489,335,568,235,568,233,566,233,549,246,547,245]],"cloth":[[287,627,296,628,300,630,326,635,330,637,339,638,352,642,427,658,444,663,449,663,466,668,471,668,475,670,545,685,571,692,580,693,593,697,602,698,619,703,635,705,659,675,700,637,767,613,804,589,804,587,787,582,778,581,767,577,758,576,747,572,741,572,709,581,702,581,685,577,673,576,668,574,662,574,657,572,633,569,629,567,622,567,600,562,587,561,578,558,553,543,549,539,543,527,469,524,376,581,288,624]],"faces":[{"q":[113,201,541,174,539,562,117,589],"w":33,"h":28,"logo":[0.16,0.3,0.72,0.72]},{"q":[216,615,677,720,675,845,214,726],"w":33,"h":10,"logo":[0.08,0.2,0.7,0.85]}]};
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
/* square to four corners (projective) */
function homo(q){const [x0,y0,x1,y1,x2,y2,x3,y3]=q,dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,d=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/d,h=(dx1*sy-sx*dy1)/d;
  return (u,v)=>{const w=g*u+h*v+1;return [((x1-x0+g*x1)*u+(x3-x0+h*x3)*v+x0)/w,((y1-y0+g*y1)*u+(y3-y0+h*y3)*v+y0)/w]}}
function warp(g,src,f,s){const H=homo(f.q),N=f.cyl?18:12,W=src.width,Hh=src.height;
  const at=(u,v)=>{let x=u,y=v;if(f.cyl){const a=(u-.5)*2.7;x=.5+Math.sin(a)/Math.sin(1.35)*.5;y=v+f.cyl*Math.cos(a)}const p=H(x,y);return [p[0]*s,p[1]*s]};
  const tri=(a,b,c,A,B,C)=>{const d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);if(!d)return;const m=[((B[0]-A[0])*(c[1]-a[1])-(C[0]-A[0])*(b[1]-a[1]))/d,((B[1]-A[1])*(c[1]-a[1])-(C[1]-A[1])*(b[1]-a[1]))/d,((C[0]-A[0])*(b[0]-a[0])-(B[0]-A[0])*(c[0]-a[0]))/d,((C[1]-A[1])*(b[0]-a[0])-(B[1]-A[1])*(c[0]-a[0]))/d];
    const cx=(A[0]+B[0]+C[0])/3,cy=(A[1]+B[1]+C[1])/3,o=p=>{const x=p[0]-cx,y=p[1]-cy,l=Math.hypot(x,y)||1;return [p[0]+x/l*.9,p[1]+y/l*.9]},P=[o(A),o(B),o(C)];
    g.save();g.beginPath();g.moveTo(P[0][0],P[0][1]);g.lineTo(P[1][0],P[1][1]);g.lineTo(P[2][0],P[2][1]);g.closePath();g.clip();g.transform(m[0],m[1],m[2],m[3],A[0]-m[0]*a[0]-m[2]*a[1],A[1]-m[1]*a[0]-m[3]*a[1]);g.drawImage(src,0,0);g.restore()};
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const u=i/N,v=j/N,U=(i+1)/N,V=(j+1)/N,a=[u*W,v*Hh],b=[U*W,v*Hh],c=[U*W,V*Hh],d=[u*W,V*Hh],A=at(u,v),Bb=at(U,v),C=at(U,V),D=at(u,V);tri(a,b,c,A,Bb,C);tri(a,c,d,A,C,D)}}
const poly=(g,p,s)=>{g.beginPath();(Array.isArray(p[0])?p:[p]).forEach(p=>{for(let i=0;i<p.length;i+=2)g[i?"lineTo":"moveTo"](p[i]*s,p[i+1]*s);g.closePath()})};
const lum=c=>{const n=parseInt(String(c).slice(1),16);return (.3*(n>>16)+.59*(n>>8&255)+.11*(n&255))/255};
/* the product in the photo takes the colour or the pattern of the design. A dark cloth keeps a little of the light on its folds */
let cl=null;
function dress(g,k,d,im,X,Y,N,z){const c=d.cloth;if(!k.cloth||!c||(!c.pat&&lum(c.col)>.97))return;cl=cl||mk(1,1);cl.width=cl.height=N;const q=cl.getContext("2d");q.fillStyle=c.col;q.fillRect(0,0,N,N);
  if(c.pat){const w=N*.3,p=mk(w,w*c.pat.height/c.pat.width);p.getContext("2d").drawImage(c.pat,0,0,p.width,p.height);q.fillStyle=q.createPattern(p,"repeat");q.fillRect(0,0,N,N)}
  q.globalCompositeOperation="destination-in";poly(q,k.cloth,z);q.fill("evenodd");q.globalCompositeOperation="source-over";
  g.save();g.globalCompositeOperation="multiply";g.drawImage(cl,X,Y);const dk=c.pat?0:Math.max(0,.45-lum(c.col))/.45;
  if(dk){q.globalCompositeOperation="source-in";q.drawImage(im,0,0,N,N);g.globalCompositeOperation="screen";g.globalAlpha=.16*dk;g.drawImage(cl,X,Y)}g.restore()}
/* logo above, brand name below, second line under it: as large as fits in x,y,w,h */
function art(g,d,x,y,w,h){const im=d.art,t=(d.text||"").trim(),l=(d.line||"").trim();if(!im&&!t&&!l)return;
  const F=n=>`${d.font==="Bebas Neue"||d.font==="Pacifico"?400:700} ${n}px "${d.font}"`,wide=w/h>3;const M=(s,n)=>{g.font=F(n);return g.measureText(s).width};
  g.save();g.textAlign="center";g.textBaseline="middle";g.fillStyle=d.fg;const cx=x+w/2;
  if(wide&&im&&t){/* a flat strip: the logo beside the name */
    let k=h,iw=k*im.width/im.height,ts=Math.min(h*.72,h*.72*(w*.94-iw)/Math.max(1,M(t,h*.72)));const tw=M(t,ts),X=cx-(iw+h*.3+tw)/2;g.drawImage(im,X,y,iw,k);g.font=F(ts);g.fillText(t,X+iw+h*.3+tw/2,y+h/2);g.restore();return}
  const ih=im?(t||l?h*.62:h):0;const th=wide&&d.tall?.8:.42;let ts=t?Math.min(h*(im?.26:th),h*.42*w/Math.max(1,M(t,h*.42))):0;const ls=l&&!wide?Math.min(Math.max(ts*.36,h*.06),h*.1,h*.1*w*.9/Math.max(1,M(l,h*.1))):0;
  let IW=0,IH=0;if(im){const k=Math.min(w/im.width,ih/im.height);IW=im.width*k;IH=im.height*k}
  const g1=im&&(t||ls)?h*.05:0,g2=ls&&t?ts*.28:0,tot=IH+g1+ts+g2+ls;let Y=y+(h-tot)/2;
  if(im){g.drawImage(im,cx-IW/2,Y,IW,IH);Y+=IH+g1}if(t){g.font=F(ts);g.fillText(t,cx,Y+ts/2);Y+=ts+g2}if(ls){g.font=F(ls);g.fillText(l,cx,Y+ls/2)}g.restore()}
/* the clear bag, made to the size of what is in it (d.inside: a picture without background). Empty when we have no flat picture of the product */
function bag(g,d,W,H,bg){const n=d.inside,a=n?n.width/n.height:.74,M=Math.min(W,H)*.07;
  /* a rim all around, and a closed strip above the product */
  const rim=.07,strip=.13;let h=H-2*M,w=0;const inW=()=>h*(1-strip-rim)*a;w=inW()/(1-2*rim);if(w>W-2*M){w=W-2*M;h=w*(1-2*rim)/a/(1-strip-rim)}
  const x=(W-w)/2,y=(H-h)/2,R=Math.min(w,h)*.018,box=()=>{g.beginPath();g.roundRect?g.roundRect(x,y,w,h,R):g.rect(x,y,w,h)};
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-over";g.globalAlpha=1;g.clearRect(0,0,W,H);if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H)}
  g.save();g.shadowColor="rgba(28,40,48,.28)";g.shadowBlur=W*.03;g.shadowOffsetY=W*.012;g.fillStyle="#E3EAEE";box();g.fill();g.restore();
  g.save();box();g.clip();
  if(n){const iw=w*(1-2*rim),ih=iw/a,ix=x+w*rim,iy=y+h*strip+(h*(1-strip-rim)-ih)/2;g.save();g.shadowColor="rgba(28,40,48,.3)";g.shadowBlur=W*.02;g.shadowOffsetY=W*.006;g.drawImage(n,ix,iy,iw,ih);g.restore()}
  g.fillStyle="rgba(226,234,240,.16)";g.fillRect(x,y,w,h);g.globalAlpha=n?.8:1;g.drawImage(d.photo,x,y,w,h);g.globalAlpha=1;
  /* the closed strip and the welded edges */
  const t=y+h*.075;g.fillStyle="rgba(255,255,255,.3)";g.fillRect(x,y,w,h*.075);[[0,"rgba(110,130,145,.45)"],[h*.006,"rgba(255,255,255,.9)"],[h*.016,"rgba(110,130,145,.35)"]].forEach(([k,c])=>{g.fillStyle=c;g.fillRect(x,t+k,w,Math.max(1,h*.003))});
  g.strokeStyle="rgba(95,115,130,.55)";g.lineWidth=Math.max(1,W*.003);box();g.stroke();g.restore();
  if(n)art(g,d,x+w*.33,y+h*.83,w*.34,h*.11);else art(g,d,x+w*.18,y+h*.36,w*.64,h*.34)}
/* d: {photo,pack,col,pat:{img,ar}|null,size (share of the front),art,text,line,fg,font}. The whole pack centred in the canvas */
let ly=null;
function draw(cv,d,bg){const k=K[d.shot||d.pack];if(!k||!d.photo)return;if(k.bd)bg=k.bd;if(d.shot&&lum(d.fg)<.5&&(k.tp?k.dark||/^zip-(clear|grey)$/.test(d.shot)&&d.cloth&&!d.cloth.pat&&lum(d.cloth.col)<.4:d.shot==="bag-jeans"||k.cloth&&d.cloth&&!d.cloth.pat&&lum(d.cloth.col)<.4))d=Object.assign({},d,{fg:"#FFFFFF"});if(k.bag)return bag(cv.getContext("2d"),d,cv.width,cv.height,bg);const im=d.photo,v=k.view||[20,20,960,960],W=cv.width,H=cv.height,z=Math.min(W/v[2],H/v[3])*(k.src?1:.94),X=(W-v[2]*z)/2-v[0]*z,Y=(H-v[3]*z)/2-v[1]*z,g=cv.getContext("2d");
  const N=Math.round(1000*z);ly=ly||mk(1,1);if(ly.width!==N){ly.width=ly.height=N}const t=ly.getContext("2d");t.globalCompositeOperation="source-over";t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,N,N);const s=z;
  const f0=k.faces[0]||{w:30,h:30},px=Math.min(60,1100*z/Math.max(f0.w,f0.h)/1),tileW=f0.w*(d.size||.5);
  const tiles=(c,w,h)=>{const q=c.getContext("2d"),p=mk(tileW*px,tileW*px*(d.pat.ar||1));p.getContext("2d").drawImage(d.pat.img,0,0,p.width,p.height);q.fillStyle=q.createPattern(p,"repeat");q.fillRect(0,0,w,h)};
  const paper=k.disc?"#FFFFFF":d.col,fd=f=>f.ln?Object.assign({},d,{art:null,text:d.line,line:"",tall:1}):f.tall?Object.assign({},d,{tall:1,line:""}):d;
  if(k.col!==0){t.fillStyle=paper;t.fillRect(0,0,N,N);
    if(d.pat){tiles(ly,N,N);k.faces.forEach(f=>{const c=mk(f.w*px,f.h*px);tiles(c,c.width,c.height);warp(t,c,f,s)})}}
  /* the client's own finished design: it covers the front, or stands whole on it */
  if(d.own)k.faces.forEach((f,i)=>{if(i&&!d.own.all||f.ln)return;const c=mk(f.w*px,f.h*px),q=c.getContext("2d"),im=d.own.img,W=c.width,H=c.height,z=Math[d.own.fit==="fit"?"min":"max"](W/im.width,H/im.height);q.imageSmoothingQuality="high";q.drawImage(im,(W-im.width*z)/2,(H-im.height*z)/2,im.width*z,im.height*z);warp(t,c,f,s)});
  else k.faces.forEach(f=>{if(!f.logo)return;const c=mk(f.w*px,f.h*px),q=c.getContext("2d"),r=f.logo,x=r[0]*c.width,y=r[1]*c.height,w=(r[2]-r[0])*c.width,h=(r[3]-r[1])*c.height;
    if(d.pat&&(d.art||d.text)&&r[3]-r[1]>.2){/* a plain panel keeps the name readable on a pattern */
      const o=mk(c.width,c.height);art(o.getContext("2d"),fd(f),x,y,w,h);const m=o.getContext("2d").getImageData(0,0,o.width,o.height).data;let a=o.width,b=o.height,e=0,n=0;for(let j=0;j<o.height;j+=2)for(let i=0;i<o.width;i+=2)if(m[(j*o.width+i)*4+3]>20){a=Math.min(a,i);e=Math.max(e,i);b=Math.min(b,j);n=Math.max(n,j)}
      if(e>a){const p=c.width*.05;q.fillStyle=d.col;q.fillRect(a-p,b-p,e-a+2*p,n-b+2*p)}}
    art(q,fd(f),x,y,w,h);warp(t,c,f,s)});
  t.globalCompositeOperation="destination-in";if(k.only){t.fillStyle="#000";poly(t,k.only,s);t.fill("evenodd")}
  if(k.src){if(k.col!==0&&!k.only){t.fillStyle="#000";poly(t,k.faces[0].q,s);t.fill()}}else t.drawImage(im,0,0,N,N);
  t.globalCompositeOperation="destination-out";(k.cut||[]).forEach(c=>{poly(t,c,s);t.fill()});t.globalCompositeOperation="source-over";
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="source-over";g.clearRect(0,0,W,H);
  if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H)}
  if(k.src){/* the photo has its own backdrop: it goes on to the edges */const A=im.naturalWidth||im.width,Bh=im.naturalHeight||im.height;g.drawImage(im,0,0,A*.02,Bh,0,Y,Math.max(1,X+2),N);g.drawImage(im,A*.98,0,A*.02,Bh,X+N-2,Y,Math.max(1,W-X-N+2),N)}
  else{g.save();g.shadowColor="rgba(28,40,48,.22)";g.shadowBlur=26*z;g.shadowOffsetY=12*z;g.drawImage(im,X,Y,N,N);g.restore()}
  if(k.view&&!k.src){g.clearRect(0,0,W,H);if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H)}g.save();g.beginPath();g.rect(X+k.view[0]*z,Y+k.view[1]*z,k.view[2]*z,k.view[3]*z);g.clip();g.drawImage(im,X,Y,N,N);g.restore();g.fillStyle=bg||"#fff";(k.wipe||[]).forEach(r=>g.fillRect(X+r[0]*z,Y+r[1]*z,r[2]*z,r[3]*z))}
  else if(k.src)g.drawImage(im,X,Y,N,N);
  dress(g,k,d,im,X,Y,N,z);
  /* the plastic or the thin paper that lies over the cloth */
  if(k.veil&&d.cloth&&(d.cloth.pat||lum(d.cloth.col)<.97)){g.save();g.beginPath();const p=k.veil[0];for(let i=0;i<p.length;i+=2)g[i?"lineTo":"moveTo"](X+p[i]*z,Y+p[i+1]*z);g.clip();g.fillStyle=`rgba(218,224,227,${k.veil[1]})`;g.fillRect(X,Y,N,N);g.restore()}
  g.globalCompositeOperation="multiply";g.drawImage(ly,X,Y);
  /* light ink on a dark or kraft pack: multiply would lose it, so a part of it is laid on top */
  if(k.col===0){g.globalCompositeOperation="source-over";g.globalAlpha=.82;g.drawImage(ly,X,Y);g.globalAlpha=1}
  g.globalCompositeOperation="source-over";
  if(d.fin&&d.fin!=="matte"&&k.only){g.save();g.translate(X,Y);poly(g,k.only,z);g.clip("evenodd");const f=k.faces[0].q,l=g.createLinearGradient(f[0]*z,f[1]*z,f[4]*z,f[5]*z),A=d.fin==="gold"?[[0,"rgba(255,246,205,.55)"],[.28,"rgba(150,105,20,.22)"],[.48,"rgba(255,250,220,.62)"],[.7,"rgba(150,105,20,.24)"],[1,"rgba(255,240,190,.45)"]]:[[0,"rgba(255,255,255,.5)"],[.36,"rgba(255,255,255,.3)"],[.37,"rgba(255,255,255,0)"],[.8,"rgba(255,255,255,0)"],[1,"rgba(255,255,255,.28)"]];A.forEach(q=>l.addColorStop(q[0],q[1]));g.fillStyle=l;g.fillRect(0,0,N,N);g.restore()}
  if(k.disc){const [cx,cy,r]=k.disc,x=X+cx*z,y=Y+cy*z,R=r*z;g.save();g.shadowColor="rgba(0,0,0,.25)";g.shadowBlur=5*z;g.shadowOffsetY=2*z;g.fillStyle=d.col;g.beginPath();g.arc(x,y,R,0,7);g.fill();g.restore();g.save();g.beginPath();g.arc(x,y,R,0,7);g.clip();art(g,d,x-R*.72,y-R*.6,R*1.44,R*1.2);const l=g.createLinearGradient(x-R,y-R,x+R,y+R);l.addColorStop(0,"rgba(255,255,255,.16)");l.addColorStop(.5,"rgba(255,255,255,0)");l.addColorStop(1,"rgba(0,0,0,.08)");g.fillStyle=l;g.fillRect(x-R,y-R,2*R,2*R);g.restore()}}
return {K,draw,warp,poly,lum};
})();

/* ---------- embroidery made of real stitches ----------
   Takes what is drawn in a print area, matches every colour to a thread, finds the direction of each shape
   and lays the threads one by one. o: {st, n: most threads, map: {thread: other thread}, mood, cm: pixels in one cm} */
const Stitch=(function(){
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  let TH=[],TR=[],lut=null;
  const dist=(a,b)=>{const m=(a[0]+b[0])/2,r=a[0]-b[0],g=a[1]-b[1],l=a[2]-b[2];return (2+m/256)*r*r+4*g*g+(2+(255-m)/256)*l*l};
  function setThreads(l,metal){TH=l;TR=l.map(rgb);lut=new Uint8Array(32768).fill(255);metalOn=metal.map(m=>l.indexOf(m));const flat=l.map((h,i)=>!metal.includes(h));
    const ex=new Map(TR.map((c,i)=>[c[0]<<16|c[1]<<8|c[2],i]));near=(r,g,b)=>{const e=ex.get(r<<16|g<<8|b);if(e!=null)return e;const k=(r>>3)<<10|(g>>3)<<5|b>>3;if(lut[k]<255)return lut[k];let m=1e9,at=0;for(let i=0;i<TR.length;i++){if(!flat[i])continue;const d=dist([r,g,b],TR[i]);if(d<m){m=d;at=i}}return lut[k]=at}}
  let near=()=>0,metalOn=[];
  const lum=c=>c[0]*.3+c[1]*.59+c[2]*.11;
  const MOODS={gold:["#7D5A1C","#C9A24A","#F1E6D2"],silver:["#7D8287","#C4C8CD","#FFFFFF"],rose:["#7A2433","#D39A86","#F1E6D2"],earth:["#4A2F1E","#8A5A34","#A9B98C","#D8BE94","#F1E6D2"],jewel:["#26345E","#7A2433","#1E8C8C","#C92A0F","#C9A24A"],soft:["#A9B98C","#F3B7C0","#8EC3E6","#F6D9A8","#F1E6D2"],sadu:["#1C1B1A","#7A2433","#C92A0F","#F2C230","#FFFFFF"],night:["#26345E","#2F57B8","#1E8C8C","#8EC3E6","#FFFFFF"]};
  const rnd=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
  /* running mean over a square, three channels of a small grid */
  function blur(A,w,h,r){const B=new Float32Array(A.length);for(let p=0;p<2;p++){for(let y=0;y<h;y++){let s=0;for(let x=-r;x<w;x++){if(x+r<w)s+=A[y*w+x+r];if(x-r-1>=0)s-=A[y*w+x-r-1];if(x>=0)B[y*w+x]=s}}for(let x=0;x<w;x++){let s=0;for(let y=-r;y<h;y++){if(y+r<h)s+=B[(y+r)*w+x];if(y-r-1>=0)s-=B[(y-r-1)*w+x];if(y>=0)A[y*w+x]=s}}}return A}
  function run(src,x0,y0,w,h,o){
    const D=src.getContext("2d").getImageData(x0,y0,w,h).data,N=w*h,L=new Uint8Array(N).fill(255),cnt=new Float64Array(TH.length);
    for(let i=0;i<N;i++)if(D[i*4+3]>110){const k=near(D[i*4],D[i*4+1],D[i*4+2]);L[i]=k;cnt[k]++}
    /* gold, silver and rose gold: pixels almost the same colour belong to them too */
    metalOn.forEach(m=>{if(cnt[m]>N*.0008)for(let i=0;i<N;i++)if(L[i]<255&&L[i]!==m&&dist([D[i*4],D[i*4+1],D[i*4+2]],TR[m])<2600){cnt[L[i]]--;L[i]=m;cnt[m]++}});
    /* keep the threads that matter; the rest go to the nearest one kept */
    const tot=cnt.reduce((a,b)=>a+b,0);if(!tot)return null;
    const keep=[...cnt.keys()].filter(k=>cnt[k]>tot*.006).sort((a,b)=>cnt[b]-cnt[a]).slice(0,o.n||9);if(!keep.length)keep.push([...cnt.keys()].sort((a,b)=>cnt[b]-cnt[a])[0]);
    const to=TH.map((_,k)=>{if(keep.includes(k))return k;let m=1e9,at=keep[0];keep.forEach(q=>{const d=dist(TR[k],TR[q]);if(d<m){m=d;at=q}});return at});
    for(let i=0;i<N;i++)if(L[i]<255)L[i]=to[L[i]];
    /* single stray pixels join their neighbours: thread cannot draw a dot that small */
    const px=o.cm,tw=Math.max(1.9,Math.min(5,.055*px)),M=new Uint8Array(N);
    for(let p=0;p<(px>14?2:1);p++){M.set(L);for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,c=M[i];let same=0;const q=[M[i-1],M[i+1],M[i-w],M[i+w],M[i-w-1],M[i-w+1],M[i+w-1],M[i+w+1]];for(const v of q)if(v===c)same++;if(same<3){let b=c,n=0;for(const v of q){let k=0;for(const u of q)if(u===v)k++;if(k>n){n=k;b=v}}L[i]=b}}}
    /* thread colours after the client's choices */
    const col={},order=keep.slice().sort((a,b)=>lum(TR[a])-lum(TR[b])),ramp=MOODS[o.mood]||(o.mood==="tone"&&o.cloth?tones(o.cloth):null);
    order.forEach((k,i)=>{let c=TH[k];if(ramp)c=ramp[order.length<2?(ramp.length>>1):Math.round(i*(ramp.length-1)/(order.length-1))];if(o.one)c=o.one;if(o.map&&o.map[TH[k]])c=o.map[TH[k]];col[k]=c});
    /* direction of the shapes, on a small grid */
    const G=Math.max(2,Math.round(tw*1.2)),gw=Math.ceil(w/G)+1,gh=Math.ceil(h/G)+1,V=new Float32Array(gw*gh);
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const i=Math.min(h-1,y*G)*w+Math.min(w-1,x*G),k=L[i];V[y*gw+x]=k===255?330:lum(TR[k])*.7+k*2.3}
    const A=new Float32Array(gw*gh),B=new Float32Array(gw*gh),C=new Float32Array(gw*gh);
    for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){const i=y*gw+x,gx=V[i+1]-V[i-1]+.5*(V[i+1+gw]-V[i-1+gw]+V[i+1-gw]-V[i-1-gw]),gy=V[i+gw]-V[i-gw]+.5*(V[i+gw+1]-V[i-gw+1]+V[i+gw-1]-V[i-gw-1]);A[i]=gx*gx;B[i]=gy*gy;C[i]=gx*gy}
    const r=Math.max(1,Math.round(.16*px/G));[A,B,C].forEach(q=>blur(q,gw,gh,r));
    const base=k=>(-.62+(keep.indexOf(k)%5)*.52),sat=o.st!=="fill";
    const ang=(x,y,k)=>{if(!sat)return base(k);const i=Math.min(gh-1,Math.round(y/G))*gw+Math.min(gw-1,Math.round(x/G)),a=A[i],b=B[i],c=C[i],e=a+b;if(e<1)return base(k);const co=Math.hypot(a-b,2*c)/e;return co<.18?base(k):.5*Math.atan2(2*c,a-b)};
    const cv=document.createElement("canvas");cv.width=w;cv.height=h;const g=cv.getContext("2d"),R=rnd(w*31+h);
    const at=(x,y)=>x<0||y<0||x>=w||y>=h?255:L[(y|0)*w+(x|0)];
    const css=(c,f,al)=>{const q=typeof c==="string"?rgb(c):c;return "rgba("+q.map(v=>Math.max(0,Math.min(255,f>1?v+(255-v)*(f-1):v*f))|0)+","+(al==null?1:al)+")"};
    const under=f=>{const I=g.createImageData(w,h),c={};keep.forEach(k=>c[k]=rgb(col[k]).map(v=>v*f));for(let i=0;i<N;i++)if(L[i]<255){const q=c[L[i]];I.data[i*4]=q[0];I.data[i*4+1]=q[1];I.data[i*4+2]=q[2];I.data[i*4+3]=255}g.putImageData(I,0,0)};
    const metal=c=>o.metal.includes(c);g.lineCap="round";g.lineJoin="round";
    const cell=(s,fn)=>{let n=0;for(let y=s*.5;y<h+s*.4;y+=s*fn.dy,n++)for(let x=s*(fn.hex&&n%2?1:.5);x<w+s*.4;x+=s){const k=at(x,y);if(k!==255)fn(x,y,col[k],k)}};
    if(o.st==="cross"){const s=Math.max(5,.2*px),f=(x,y,c)=>{const d=s*.36,v=.92+R()*.12;g.lineWidth=s*.3;[[1,.62],[-1,1]].forEach(([q,l])=>{g.strokeStyle=css(c,.45,.75);g.beginPath();g.moveTo(x-d*q+s*.06,y-d+s*.08);g.lineTo(x+d*q+s*.06,y+d+s*.08);g.stroke();g.strokeStyle=css(c,(q>0?.84:1.02)*v);g.beginPath();g.moveTo(x-d*q,y-d);g.lineTo(x+d*q,y+d);g.stroke();g.lineWidth=s*.09;g.strokeStyle=css(c,1.4,.6);g.beginPath();g.moveTo(x-d*q*.8-s*.04,y-d*.8-s*.04);g.lineTo(x+d*q*.8-s*.04,y+d*.8-s*.04);g.stroke();g.lineWidth=s*.3})};f.dy=1;cell(s,f)}
    else if(o.st==="knot"||o.st==="bead"){const s=Math.max(4.5,(o.st==="bead"?.24:.19)*px),f=(x,y,c)=>{x+=(R()-.5)*s*.14;y+=(R()-.5)*s*.14;const r=s*.5;g.fillStyle=css(c,.35,.6);g.beginPath();g.arc(x+r*.16,y+r*.22,r,0,7);g.fill();const q=g.createRadialGradient(x-r*.35,y-r*.4,r*.05,x,y,r);if(o.st==="bead"){q.addColorStop(0,"#fff");q.addColorStop(.25,css(c,1.5));q.addColorStop(.7,css(c,.98));q.addColorStop(1,css(c,.55))}else{q.addColorStop(0,css(c,1.35));q.addColorStop(.6,css(c,1));q.addColorStop(1,css(c,.6))}g.fillStyle=q;g.beginPath();g.arc(x,y,r*.94,0,7);g.fill();if(o.st==="knot"&&s>5){g.strokeStyle=css(c,.55,.7);g.lineWidth=s*.08;g.beginPath();g.arc(x,y,r*.5,R()*6,R()*6+4);g.stroke()}};f.dy=.87;f.hex=1;cell(s,f)}
    else if(o.st==="sequin"){under(.5);const s=Math.max(6,.3*px),f=(x,y,c)=>{const r=s*.66,a=R()*6.28,l=.75+R()*.55;g.fillStyle="rgba(0,0,0,.3)";g.beginPath();g.arc(x+r*.1,y+r*.16,r,0,7);g.fill();const q=g.createLinearGradient(x-Math.cos(a)*r,y-Math.sin(a)*r,x+Math.cos(a)*r,y+Math.sin(a)*r);q.addColorStop(0,css(c,l*.7));q.addColorStop(.42,css(c,l));q.addColorStop(.52,css(c,1.75));q.addColorStop(.62,css(c,l));q.addColorStop(1,css(c,l*.8));g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=css(c,1.6,.5);g.lineWidth=.7;g.stroke();g.fillStyle="rgba(0,0,0,.45)";g.beginPath();g.arc(x,y-r*.3,Math.max(.6,r*.12),0,7);g.fill()};f.dy=.72;f.hex=1;cell(s,f)}
    else if(o.st==="chain"){const s=Math.max(4,.17*px),occ=new Uint8Array(N),ln=s*1.7,free=(x,y,k)=>at(x,y)===k&&!occ[(y|0)*w+(x|0)],mark=(x,y)=>{const q=s*.46|0;for(let j=-q;j<=q;j++)for(let i=-q;i<=q;i++){const X=x+i|0,Y=y+j|0;if(X>=0&&Y>=0&&X<w&&Y<h)occ[Y*w+X]=1}};
      under(.42);for(let y=s*.4;y<h;y+=s*.5)for(let x=s*.4;x<w;x+=s*.5){const k=at(x,y);if(k===255||!free(x,y,k))continue;let X=x,Y=y,pr=null;const P=[[x,y]];for(let n=0;n<26;n++){let a=ang(X,Y,k)+Math.PI/2;if(pr!=null&&Math.cos(a-pr)<0)a+=Math.PI;pr=a;const nx=X+Math.cos(a)*ln*.8,ny=Y+Math.sin(a)*ln*.8;if(!free(nx,ny,k))break;X=nx;Y=ny;P.push([X,Y])}
        P.forEach(([a,b])=>mark(a,b));for(let i=0;i<Math.max(1,P.length-1);i++){const p=P[i],q=P[i+1]||[p[0]+ln*.5,p[1]],a=Math.atan2(q[1]-p[1],q[0]-p[0]);g.save();g.translate((p[0]+q[0])/2,(p[1]+q[1])/2);g.rotate(a);g.lineWidth=s*.34;g.strokeStyle=css(col[k],.5,.8);g.beginPath();g.ellipse(s*.04,s*.08,ln*.52,s*.34,0,0,7);g.stroke();g.lineWidth=s*.26;g.strokeStyle=css(col[k],1);g.beginPath();g.ellipse(0,0,ln*.52,s*.32,0,0,7);g.stroke();g.lineWidth=s*.08;g.strokeStyle=css(col[k],1.55,.7);g.beginPath();g.ellipse(0,-s*.03,ln*.52,s*.32,0,3.4,6);g.stroke();g.restore()}}}
    else{/* satin follows the shape; full fill lies in flat rows */
      under(.66);const ln=sat?Math.max(12,.62*px):Math.max(10,.34*px),step=tw*.8,light=-.9,by={};keep.forEach(k=>by[k]=[]);
      if(sat){const f=step*1.7;for(let y=f*.5;y<h;y+=f)for(let x=f*.5;x<w;x+=f)for(let q=0;q<1;q++){const X=x+(R()-.5)*f,Y=y+(R()-.5)*f,k=at(X,Y);if(k===255)continue;by[k].push(X,Y)}}
      else keep.forEach(k=>{const a=base(k),c=Math.cos(a),s=Math.sin(a),R0=Math.hypot(w,h)/2;let n=0;for(let v=-R0;v<R0;v+=step,n++)for(let u=-R0+(n%4)*ln*.25;u<R0;u+=ln){const X=w/2+u*c-v*s,Y=h/2+u*s+v*c;if(at(X,Y)===k||at(X+c*ln*.4,Y+s*ln*.4)===k||at(X-c*ln*.4,Y-s*ln*.4)===k)by[k].push(X,Y)}});
      const trace=(X,Y,a,k,m)=>{const c=Math.cos(a),s=Math.sin(a);let d=0;while(d<m&&at(X+c*(d+1.5),Y+s*(d+1.5))===k)d+=1.5;return d};
      keep.slice().sort((a,b)=>cnt[b]-cnt[a]).forEach(k=>{const P=by[k],c=col[k],mt=metal(c);for(let i=0;i<P.length;i+=2){let X=P[i],Y=P[i+1];const a=ang(X,Y,k);if(!sat&&at(X,Y)!==k){const cc=Math.cos(a)*ln*.4,ss=Math.sin(a)*ln*.4;if(at(X+cc,Y+ss)===k){X+=cc;Y+=ss}else{X-=cc;Y-=ss}}
        const f=trace(X,Y,a,k,ln*.5),b=trace(X,Y,a+Math.PI,k,ln*.5);const ca=Math.cos(a),sa=Math.sin(a),x1=X-ca*b,y1=Y-sa*b,x2=X+ca*f,y2=Y+sa*f,sh=Math.pow(Math.abs(Math.cos(a-light)),1.5),v=(mt?.72:.84)+(mt?.62:.3)*sh+(R()-.5)*(mt?.3:.1);
        g.lineWidth=tw*1.05;g.strokeStyle=css(c,.52*v,.5);g.beginPath();g.moveTo(x1-sa*tw*.34,y1+ca*tw*.34);g.lineTo(x2-sa*tw*.34,y2+ca*tw*.34);g.stroke();
        g.lineWidth=tw*.82;g.strokeStyle=css(c,v);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
        if(R()<(mt?.6:.42)){const m=.2+R()*.2;g.lineWidth=Math.max(.6,tw*.3);g.strokeStyle=css(c,mt?1.75:1.38,mt?.75:.5);g.beginPath();g.moveTo(X-ca*b*m*2+sa*tw*.15,Y-sa*b*m*2-ca*tw*.15);g.lineTo(X+ca*f*m*2+sa*tw*.15,Y+sa*f*m*2-ca*tw*.15);g.stroke()}}})}
    return {cv,pal:keep.map(k=>[TH[k],col[k],cnt[k]/tot])}}
  const tones=h=>{const c=rgb(h),d=lum(c)<110,f=d?[1.18,1.34,1.52]:[.62,.76,.88];return f.map(v=>"#"+c.map(q=>Math.max(0,Math.min(255,v>1?q+(255-q)*(v-1):q*v))|0).map(q=>q.toString(16).padStart(2,"0")).join("").toUpperCase())};
  return {run,setThreads,MOODS,tones:h=>tones(h)}})();

/* ---------- ready embroidery designs, drawn here in thread colours; stitch.js turns them into stitches ----------
   MOTIF: [key, name, group, kind of stitch, how to draw it]. Every picture is a drawing, 400 units wide */
const MOT=(function(){
  const G1="#2F5240",G2="#4E9A51",G3="#A9B98C",RD="#C92A0F",BU="#7A2433",PK="#F3B7C0",FU="#E0457B",YE="#F2C230",OR="#F07F3C",WH="#FFFFFF",CR="#F1E6D2",NV="#26345E",BL="#2F57B8",SK="#8EC3E6",TE="#1E8C8C",GO="#C9A24A",SA="#D8BE94",BK="#1C1B1A",LV="#B79BD6",VI="#6B3FA0",BR="#8A5A34",PE="#E8A06A";
  let q="",box=[0,0,400,400];const n=v=>v.toFixed(1);
  const P=(d,f,s,w)=>{q+=`<path d="${d}" fill="${f||"none"}"${s?` stroke="${s}" stroke-width="${w||5}" stroke-linecap="round" stroke-linejoin="round"`:""}/>`};
  const C=(x,y,r,f,s,w)=>{q+=`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f||"none"}"${s?` stroke="${s}" stroke-width="${w}"`:""}/>`};
  const at=(x,y,a)=>{const c=Math.cos(a),s=Math.sin(a);return (u,v)=>n(x+u*c-v*s)+" "+n(y+u*s+v*c)};
  const petal=(x,y,l,w,a,f,t)=>{const p=at(x,y,a);P(`M${p(0,0)}C${p(l*.25,-w*.75)} ${p(l*.85,-w*.62)} ${p(l,0)}C${p(l*.85,w*.62)} ${p(l*.25,w*.75)} ${p(0,0)}Z`,f);if(t)P(`M${p(l*.12,0)}C${p(l*.3,-w*.3)} ${p(l*.5,-w*.22)} ${p(l*.62,0)}C${p(l*.5,w*.22)} ${p(l*.3,w*.3)} ${p(l*.12,0)}Z`,t)};
  const leaf=(x,y,l,a,f,v)=>{const p=at(x,y,a),w=l*.36;P(`M${p(0,0)}Q${p(l*.42,-w)} ${p(l,0)}Q${p(l*.5,-w*.06)} ${p(0,0)}Z`,f);P(`M${p(0,0)}Q${p(l*.42,w)} ${p(l,0)}Q${p(l*.5,w*.06)} ${p(0,0)}Z`,v||f)};
  const ring=(x,y,r,k,w,f,t,a0)=>{for(let i=0;i<k;i++)petal(x,y,r,w,(a0||0)+i*6.2832/k,f,t)};
  const daisy=(x,y,r,f,c,k)=>{ring(x,y,r,k||9,r*.42,f||WH);C(x,y,r*.3,c||YE);C(x,y,r*.13,OR)};
  const dots=(x,y,r,k,s,f,a0)=>{for(let i=0;i<k;i++){const a=(a0||0)+i*6.2832/k;C(x+Math.cos(a)*r,y+Math.sin(a)*r,s,f)}};
  const rose=(x,y,r,c)=>{c=c||[BU,RD,PK];ring(x,y,r,6,r*.95,c[0],"",.2);ring(x,y,r*.88,5,r*.85,c[1],"",.75);ring(x,y,r*.62,5,r*.62,c[2],"",.1);ring(x,y,r*.5,5,r*.5,c[1],"",.7);ring(x,y,r*.3,4,r*.34,c[0],"",.3);C(x,y,r*.09,c[2])};
  const peony=(x,y,r,c)=>{c=c||[FU,PK,CR];ring(x,y,r,9,r*.62,c[0]);ring(x,y,r*.78,8,r*.52,c[1],"",.4);ring(x,y,r*.54,7,r*.36,c[2],"",.1);C(x,y,r*.16,YE);dots(x,y,r*.24,8,r*.04,OR)};
  const tulip=(x,y,r,a,c)=>{c=c||[RD,OR];petal(x,y,r,r*.5,a-.42,c[0]);petal(x,y,r,r*.5,a+.42,c[0]);petal(x,y,r*1.02,r*.46,a,c[1]||c[0])};
  const bud=(x,y,r,a,c)=>{petal(x,y,r,r*.6,a,c[0],c[1]);leaf(x,y,r*.6,a-.5,G1,G2);leaf(x,y,r*.6,a+.5,G2,G1)};
  const Q=(a,b,c,t)=>{const u=1-t;return [u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1],Math.atan2(2*u*(b[1]-a[1])+2*t*(c[1]-b[1]),2*u*(b[0]-a[0])+2*t*(c[0]-b[0]))]};
  const stem=(a,b,c,k,l,o)=>{o=o||{};P(`M${a}Q${b} ${c}`,"",o.s||G1,o.w||5);for(let i=0;i<k;i++){const p=Q(a,b,c,(i+.8)/(k+.8)),s=i%2?1:-1;leaf(p[0],p[1],l*(1-(o.sh||0)*i/k),p[2]+s*(o.a||.75),i%3?(o.f||G2):(o.v||G1),i%3?(o.v||G1):(o.f||G2));if(o.two)leaf(p[0],p[1],l*(1-(o.sh||0)*i/k),p[2]-s*(o.a||.75),o.f||G2,o.v||G1)}};
  const lav=(a,b,c,f)=>{P(`M${a}Q${b} ${c}`,"",G2,4);for(let i=0;i<9;i++){const p=Q(a,b,c,.45+i*.066),r=15-i*.7;petal(p[0],p[1],r,r*.55,p[2]-.8,i%2?LV:f||VI);petal(p[0],p[1],r,r*.55,p[2]+.8,i%2?f||VI:LV)}petal(c[0],c[1],14,7,Q(a,b,c,1)[2],f||VI)};
  const mir=fn=>{fn();const s=q;q+=`<g transform="translate(400 0) scale(-1 1)">${s}</g>`};
  const crossed=(rows,cs)=>{const h=rows.length,w=rows[0].length*2-1,u=400/w;box=[0,0,400,h*u];rows.forEach((r,y)=>{const f=r+[...r].slice(0,-1).reverse().join("");[...f].forEach((c,x)=>{if(cs[c])q+=`<rect x="${n(x*u)}" y="${n(y*u)}" width="${n(u+.4)}" height="${n(u+.4)}" fill="${cs[c]}"/>`})})};
  const wing=(x,y,l,w,a,c)=>{petal(x,y,l,w,a,c[0]);petal(x+Math.cos(a)*l*.14,y+Math.sin(a)*l*.14,l*.7,w*.66,a,c[1]);C(x+Math.cos(a)*l*.72,y+Math.sin(a)*l*.72,l*.07,c[2])};
  const D={
    rose:()=>{stem([205,390],[180,300],[196,170],4,74,{a:.8});stem([190,290],[110,270],[78,196],2,46);bud(78,198,46,-1.9,[RD,PK]);stem([196,300],[290,280],[322,214],2,46);bud(322,216,46,-1.2,[RD,PK]);rose(198,130,98)},
    wild:()=>{stem([200,392],[170,260],[92,120],3,44);stem([200,392],[205,250],[200,96],3,46);stem([200,392],[240,260],[312,130],3,44);stem([200,392],[130,300],[60,240],2,38);stem([200,392],[280,310],[346,250],2,38);daisy(92,112,52);tulip(200,128,92,-1.57,[FU,PK]);peony(314,118,54,[OR,YE,CR]);daisy(60,236,32,SK,YE,7);daisy(346,246,32,LV,YE,7);P("M176 372Q200 384 226 370","",RD,9);P("M200 378Q170 400 160 392M202 378Q236 400 244 388","",RD,5)},
    lav:()=>{[[-86,70],[-48,34],[0,14],[46,38],[88,76]].forEach(([d,y],i)=>lav([200+d*.1,392],[200+d*.25,260],[200+d*1.5,y],i%2?NV:VI));leaf(196,360,90,-2.3,G2,G1);leaf(204,360,90,-.85,G1,G2);P("M172 338Q200 350 230 336","",YE,9)},
    wreath:()=>{for(let i=0;i<26;i++){const a=i*6.2832/26,x=200+Math.cos(a)*150,y=200+Math.sin(a)*150;leaf(x,y,44,a+1.57+(i%2?.6:-.6),i%2?G1:G2,i%2?G2:G3)}C(200,200,150,"",G1,4);[[.9,38,1],[2.3,38,1],[1.57,54,0],[-1.3,34,1],[-1.85,30,1]].forEach(([a,r,d],i)=>{const x=200+Math.cos(a)*150,y=200+Math.sin(a)*150;d?i%2?daisy(x,y,r):daisy(x,y,r,PK):rose(x,y,r)});dots(200,200,150,9,6,RD,.35)},
    corner:()=>{stem([40,60],[60,250],[50,392],5,50,{sh:.4});stem([60,40],[250,60],[392,50],5,50,{sh:.4});stem([90,90],[170,190],[260,250],3,48,{sh:.3});rose(104,104,86);peony(212,92,50);daisy(92,220,42);bud(258,250,44,.75,[FU,PK]);dots(170,170,30,5,6,YE)},
    peony:()=>{leaf(150,240,170,2.6,G1,G2);leaf(250,240,170,.55,G2,G1);leaf(200,250,150,1.57,G2,G1);leaf(160,150,120,-2.5,G2,G1);leaf(250,150,120,-.65,G1,G2);peony(200,185,140)},
    sakura:()=>{P("M20 330Q140 300 210 210T390 70","",BR,11);P("M150 290Q190 320 250 318M236 178Q230 110 260 70","",BR,7);[[120,300,34],[210,212,46],[300,140,40],[262,66,30],[250,318,32],[376,78,28]].forEach(([x,y,r])=>{ring(x,y,r,5,r*.75,PK,"",.3);ring(x,y,r*.45,5,r*.2,FU,"",.3);C(x,y,r*.13,YE)});[[170,250],[330,110],[60,322],[206,300]].forEach(([x,y])=>C(x,y,9,FU))},
    tulips:()=>{[[90,150,-1.75,[YE,OR]],[200,110,-1.57,[RD,FU]],[310,150,-1.39,[FU,PK]]].forEach(([x,y,a,c],i)=>{stem([200+(i-1)*24,392],[200+(i-1)*60,280],[x,y+20],0,0,{w:7});tulip(x,y+30,108,a,c)});leaf(180,390,190,-2.05,G2,G1);leaf(222,390,190,-1.1,G1,G2);leaf(200,392,150,-1.75,G1,G2);leaf(204,392,150,-1.4,G2,G1)},
    olive:()=>{stem([30,330],[170,150],[376,70],9,76,{a:.7,f:G3,v:G1});[[120,258],[196,176],[268,138],[150,206]].forEach(([x,y],i)=>{petal(x,y,34,19,1.1+i*.3,G1,G2)})},
    laurel:()=>mir(()=>{const a=[196,372],b=[20,340],c=[84,40];P(`M${a}Q${b} ${c}`,"",GO,5);for(let i=0;i<9;i++){const p=Q(a,b,c,.12+i*.1);leaf(p[0],p[1],58-i*2,p[2]+.6,GO,SA);leaf(p[0],p[1],58-i*2,p[2]-.6,SA,GO)}leaf(c[0],c[1],40,-1.2,GO,SA)}),
    lotus:()=>{[[0,170,60,FU,PK],[-.5,160,56,PK,FU],[.5,160,56,PK,FU],[-1,150,50,FU,PK],[1,150,50,FU,PK]].reverse().forEach(([a,l,w,f,t])=>petal(200,270,l,w,a-1.57,f,t));petal(200,276,170,34,3.02,PK,FU);petal(200,276,170,34,.12,PK,FU);C(200,262,18,YE);[0,1,2].forEach(i=>P(`M${60+i*20} ${306+i*22}Q${130+i*8} ${290+i*22} 200 ${306+i*22}T${340-i*20} ${306+i*22}`,"",TE,6))},
    poppy:()=>{[[110,150,74],[270,110,86],[210,250,62]].forEach(([x,y,r],i)=>{stem([200,394],[x,300],[x,y],1,50);ring(x,y,r,4,r*1.05,i%2?RD:"#C92A0F","",.4);ring(x,y,r*.7,4,r*.6,i%2?OR:BU,"",1.2);C(x,y,r*.2,BK);dots(x,y,r*.32,10,r*.04,BK)})},
    sun:()=>{stem([200,396],[204,340],[200,250],2,100,{w:9});ring(200,160,142,16,44,YE);ring(200,160,118,16,34,OR,"",.2);C(200,160,56,"#4A2F1E");dots(200,160,40,14,6,BR);dots(200,160,22,8,6,GO)},
    butter:()=>mir(()=>{wing(192,190,176,96,-2.35,[NV,BL,SK]);wing(192,210,136,86,2.35,[NV,TE,YE]);dots(70,100,16,3,5,WH);if(!mir.b)P("M200 130Q196 200 200 300","",BK,13);P("M198 134Q176 84 150 70","",BK,4);C(150,70,6,BK)}),
    bee:()=>{petal(196,170,130,74,-2.2,SK,WH);petal(204,170,130,74,-.94,SK,WH);petal(200,120,220,86,1.57,YE);[176,222,266].forEach((y,i)=>P(`M${150+i*6} ${y}Q200 ${y+16} ${250-i*6} ${y}`,"",BK,20-i*3));C(200,124,36,BK);P("M186 96Q170 60 150 58M214 96Q230 60 250 58","",BK,5);C(150,58,7,BK);C(250,58,7,BK)},
    dragon:()=>{[[-2.75,TE,SK],[2.95,BL,SK],[-.39,TE,SK],[.19,BL,SK]].forEach(([a,c,t])=>petal(200,130,176,40,a,c,t));P("M200 120V360","",NV,12);[170,210,250,290,330].forEach(y=>P(`M194 ${y}H206`,"",GO,6));C(200,98,24,NV);C(188,92,8,GO);C(212,92,8,GO)},
    cherry:()=>{P("M130 260Q150 130 260 50M280 280Q290 150 260 50","",G1,8);leaf(260,54,130,2.7,G2,G1);leaf(258,54,110,.35,G1,G2);[[126,306,64],[284,322,60]].forEach(([x,y,r])=>{C(x,y,r,RD);P(`M${x-r*.5} ${y+r*.1}A${r*.6} ${r*.6} 0 0 1 ${x-r*.05} ${y-r*.5}`,"",PK,11);P(`M${x-r*.2} ${y+r*.72}A${r*.76} ${r*.76} 0 0 0 ${x+r*.72} ${y+r*.1}`,"",BU,13)})},
    straw:()=>{P("M200 384C60 300 60 140 130 124C160 116 184 126 200 140C216 126 240 116 270 124C340 140 340 300 200 384Z",RD);[[140,180],[190,180],[245,184],[118,226],[166,226],[214,230],[270,230],[144,274],[194,278],[244,276],[172,320],[222,320]].forEach(([x,y])=>petal(x,y,16,9,1.57,YE));[-2.9,-2.3,-1.57,-.84,-.24].forEach((a,i)=>leaf(200,136,78,a+(i<2?-.3:i>2?.3:0),i%2?G1:G2,i%2?G2:G1));daisy(306,96,42)},
    lemon:()=>{P("M30 60Q200 40 372 96","",BR,8);[[90,60,2.2],[150,54,1.2],[240,60,1.9],[320,78,.9],[200,52,-.6],[290,70,-.9]].forEach(([x,y,a],i)=>leaf(x,y,100,a,i%2?G1:G2,i%2?G2:G1));[[130,190],[270,220]].forEach(([x,y])=>{P(`M${x} ${y-92}C${x+80} ${y-70} ${x+82} ${y+60} ${x+8} ${y+84}L${x} ${y+98}L${x-8} ${y+84}C${x-82} ${y+60} ${x-80} ${y-70} ${x} ${y-92}Z`,YE);P(`M${x-42} ${y+6}Q${x-44} ${y-34} ${x-16} ${y-56}`,"",CR,11)});daisy(210,120,34)},
    moon:()=>{P("M250 40A165 165 0 1 0 360 300A135 135 0 1 1 250 40Z",GO);const s=(x,y,r,c)=>{let d="";for(let i=0;i<10;i++){const a=-1.57+i*.6283,k=i%2?r*.42:r;d+=(i?"L":"M")+n(x+Math.cos(a)*k)+" "+n(y+Math.sin(a)*k)}P(d+"Z",c)};s(300,150,46,GO);s(238,226,24,SA);s(352,218,20,SA);stem([96,120],[60,230],[130,330],5,40,{f:SA,v:CR,s:CR,sh:.3})},
    star:()=>{const sq=(r,a,f,s,w)=>{let d="";for(let i=0;i<4;i++)d+=(i?"L":"M")+n(200+Math.cos(a+i*1.5708)*r)+" "+n(200+Math.sin(a+i*1.5708)*r);P(d+"Z",f,s,w)};C(200,200,186,"",GO,8);dots(200,200,168,24,6,TE);sq(160,.785,"",GO,10);sq(160,0,"",GO,10);sq(112,.785,TE);sq(112,0,TE);ring(200,200,96,8,34,GO,NV);ring(200,200,56,8,20,CR,"",.39);C(200,200,18,RD)},
    rosette:()=>{ring(200,200,190,8,64,NV,BL);ring(200,200,150,8,40,GO,"",.3927);ring(200,200,112,8,40,CR,TE);ring(200,200,70,8,24,GO,"",.3927);C(200,200,26,NV);dots(200,200,176,8,9,GO,.3927);C(200,200,10,GO)},
    paisley:()=>{P("M130 370C20 330 10 170 130 110C200 74 250 60 270 20C330 110 350 370 200 380C176 384 150 380 130 370Z",BU);P("M146 346C64 316 56 196 146 146C206 116 246 104 266 70C300 160 306 340 200 352C180 356 160 352 146 346Z",GO);P("M156 324C100 300 92 216 160 176C206 150 236 140 254 116C274 190 270 312 200 326C184 330 168 328 156 324Z",TE);peony(192,254,52,[RD,PK,CR]);[[134,116],[78,166],[48,232],[62,304],[118,366]].forEach(([x,y])=>C(x-12,y-6,9,GO));bud(196,196,44,-1.1,[YE,OR])},
    yokeV:()=>{box=[0,0,400,330];mir(()=>{P("M20 10Q60 170 200 310","",GO,8);P("M46 8Q84 150 200 268","",GO,4);stem([22,30],[60,190],[196,306],8,44,{a:1,f:G3,v:G1,s:G1});[[52,96,28],[96,176,32],[150,244,26]].forEach(([x,y,r],i)=>i%2?peony(x-10,y+10,r+4):daisy(x-10,y+8,r,CR,GO));dots(28,46,12,4,4,GO)});rose(200,286,40)},
    yokeU:()=>{box=[0,0,400,360];mir(()=>{P("M60 6C60 130 130 190 200 190","",GO,9);P("M84 6C84 110 140 164 200 164","",GO,4);[[62,60,2.9],[84,118,2.5],[122,162,2.1],[168,188,1.8]].forEach(([x,y,a],i)=>{petal(x,y,66,26,a,i%2?TE:BU,GO);C(x+Math.cos(a)*78,y+Math.sin(a)*78,6,GO)})});petal(200,196,110,40,1.57,BU,GO);P("M200 306V336","",GO,5);C(200,344,9,GO);petal(200,196,54,22,1.57,GO)},
    pair:()=>mir(()=>{stem([170,392],[20,300],[120,150],6,52,{sh:.3});P("M120 150Q170 90 130 40Q100 10 80 44","",G1,5);C(80,46,9,GO);peony(116,140,46,[BU,RD,PK]);daisy(70,270,34);daisy(150,336,30,PK);bud(130,44,34,-1.2,[RD,PK])}),
    heart:()=>{const H=t=>{const s=Math.sin(t);return [200+160*s*s*s,186-10*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))]};for(let i=0;i<60;i++){const a=H(i*6.2832/60),b=H(i*6.2832/60+.05);leaf(a[0],a[1],40,Math.atan2(b[1]-a[1],b[0]-a[0])+(i%2?.7:-.7),i%2?G1:G2,G3)}[[.75,34],[1.6,28],[2.5,30],[-.75,34],[-1.6,28],[-2.5,30],[3.14,36]].forEach(([t,r],i)=>{const p=H(t);i%3===0?rose(p[0],p[1],r):daisy(p[0],p[1],r,i%2?WH:PK)})},
    crown:()=>{P("M50 300L30 120L120 210L200 70L280 210L370 120L350 300Z",GO);P("M54 316H346V352H54Z",GO);[[30,112],[200,60],[370,112]].forEach(([x,y])=>C(x,y,17,RD));[110,200,290].forEach((x,i)=>petal(x,262,30,22,-1.57,i%2?TE:RD));P("M66 334H334","",SA,7)},
    eye:()=>{P("M20 200Q200 30 380 200Q200 370 20 200Z",WH,NV,12);C(200,200,82,BL);C(200,200,54,SK);C(200,200,28,BK);C(184,182,10,WH);for(let i=0;i<9;i++){const a=-2.6+i*.257;P(`M${n(200+Math.cos(a)*150)} ${n(196+Math.sin(a)*112)}L${n(200+Math.cos(a)*186)} ${n(190+Math.sin(a)*160)}`,"",GO,8)}},
    palm:()=>{P("M184 390Q196 260 204 150Q216 262 222 390Z",BR);[200,240,280,320,360].forEach(y=>P(`M190 ${y}L214 ${y-8}`,"","#4A2F1E",5));[-2.95,-2.5,-2,-1.57,-1.14,-.64,-.19].forEach((a,i)=>{const p=at(204,150,a);leaf(204,150,150,a,i%2?G1:G2,i%2?G2:G1)});leaf(204,150,120,2.7,G1,G2);leaf(204,150,120,.44,G2,G1);[[180,168],[204,178],[228,168]].forEach(([x,y])=>C(x,y,13,OR))},
    cypress:()=>crossed([".......r",".......r","......rr","....g.rr","...gg..r","..ggg.rr","...gg..r","....g.rr","..r....r",".rrr..rr","..r.g..r","...gg.rr","..ggg..r","...gg.rr","....g..r","..k...rr",".kkk...r","..k..rrr",".....r.r","...kkkkk","...k.k.k","...kkkkk"],{r:RD,g:G1,k:BK}),
    tstar:()=>crossed(["...........k",".r........kr","rrr......krr",".r..kkkkkrry","....krrrkryy","....krrykyyr","..k.kryykyrr",".krkkyykyrrr","krrrkkkyrrkk",".krryyyrrkgg","..krrryrkggg","kkkkkkkrkgyy","..krrryrkggg",".krryyyrrkgg","krrrkkkyrrkk",".krkkyykyrrr","..k.kryykyrr","....krrykyyr","....krrrkryy",".r..kkkkkrry","rrr......krr",".r........kr","...........k"],{r:RD,k:BK,y:YE,g:G1}),
    tband:()=>crossed(["kkkkkkkkkkkkkkkkkkkkkkkkk","r.r.r.r.r.r.r.r.r.r.r.r.r","...........b.............","..b.......bbb.......b....",".bbb.....bbybb.....bbb..b","bbybb...bbyyybb...bbybb.b",".bbb.....bbybb.....bbb..b","..b..g....bbb....g..b....","....ggg....b....ggg......","r.r.r.r.r.r.r.r.r.r.r.r.r","kkkkkkkkkkkkkkkkkkkkkkkkk"],{r:RD,k:BK,b:BL,y:YE,g:G1})
  };
  const L=[["rose","Rose stem","f"],["wild","Wild flowers","f"],["peony","Peony","f"],["lav","Lavender","f"],["wreath","Flower wreath","f"],["corner","Corner flowers","f"],["heart","Flower heart","f"],["pair","Pair of branches","f"],["sakura","Cherry blossom","f"],["tulips","Tulips","f"],["poppy","Poppies","f"],["sun","Sunflower","f"],["lotus","Lotus","f"],["olive","Olive branch","f"],
    ["yokeV","V neckline","a"],["yokeU","Round neckline","a"],["star","Star medallion","a"],["rosette","Rosette","a"],["paisley","Paisley","a"],["moon","Moon and stars","a"],["cypress","Palestinian cypress","a","cross"],["tstar","Palestinian star","a","cross"],["tband","Tatreez band","a","cross"],["palm","Date palm","a"],
    ["butter","Butterfly","n"],["bee","Bee","n"],["dragon","Dragonfly","n"],["cherry","Cherries","n"],["straw","Strawberry","n"],["lemon","Lemon branch","n"],["laurel","Gold laurel","c"],["crown","Crown","c"],["eye","Blue eye","c"]];
  const cache={};
  const svg=k=>{if(cache[k])return cache[k];q="";box=[0,0,400,400];D[k]();return cache[k]="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${box[2]*2}" height="${n(box[3]*2)}" viewBox="${box.map(n).join(" ")}">${q}</svg>`)};
  return {list:L,svg,by:Object.fromEntries(L.map(l=>[l[0],l]))}})();

/* ---------- accessories sewn on top: pearls, crystals, sequins, tassels, lace, trims ----------
   ACC.list: [key, name, "row" (follows an edge) or "one" (a single piece), size in cm, starting colour, price group] */
const ACC=(function(){
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const css=(c,f,al)=>"rgba("+rgb(c).map(v=>Math.max(0,Math.min(255,f>1?v+(255-v)*(f-1):v*f))|0)+","+(al==null?1:al)+")";
  let R=()=>.5;const seed=s=>{R=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}};
  const ball=(g,x,y,r,c)=>{g.fillStyle="rgba(0,0,0,.28)";g.beginPath();g.arc(x+r*.12,y+r*.2,r,0,7);g.fill();const q=g.createRadialGradient(x-r*.35,y-r*.4,r*.04,x,y,r);q.addColorStop(0,"#fff");q.addColorStop(.18,css(c,1.7));q.addColorStop(.62,css(c,1));q.addColorStop(.9,css(c,.7));q.addColorStop(1,css(c,.82));g.fillStyle=q;g.beginPath();g.arc(x,y,r*.97,0,7);g.fill()};
  const gem=(g,x,y,r,c,oval,a)=>{g.save();g.translate(x,y);g.rotate(a||0);if(oval)g.scale(1,oval);g.fillStyle="rgba(0,0,0,.28)";g.beginPath();g.arc(r*.1,r*.18,r*1.08,0,7);g.fill();g.fillStyle="#C4C8CD";g.beginPath();g.arc(0,0,r*1.08,0,7);g.fill();const n=10;for(let i=0;i<n;i++){const p=i*6.2832/n,q=(i+1)*6.2832/n,m=(p+q)/2,l=.75+.75*Math.pow(Math.max(0,Math.cos(m+2.2)),1)+(i%2?.22:-.12);g.fillStyle=css(c,l);g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(p)*r,Math.sin(p)*r);g.lineTo(Math.cos(q)*r,Math.sin(q)*r);g.fill()}
    g.fillStyle=css(c,1.35);g.beginPath();for(let i=0;i<n;i++){const p=(i+.5)*6.2832/n;g[i?"lineTo":"moveTo"](Math.cos(p)*r*.52,Math.sin(p)*r*.52)}g.fill();g.fillStyle="rgba(255,255,255,.92)";g.beginPath();g.moveTo(-r*.5,-r*.42);g.lineTo(-r*.05,-r*.5);g.lineTo(-r*.3,-r*.08);g.fill();g.beginPath();g.arc(r*.3,r*.34,r*.09,0,7);g.fill();g.restore()};
  const rope=(g,x0,y,x1,h,c)=>{const s=h*.62;g.fillStyle=css(c,.55);g.fillRect(x0,y-h*.42,x1-x0,h*.84);for(let x=x0;x<x1+s;x+=s){const q=g.createLinearGradient(x-s,y-h/2,x,y+h/2);q.addColorStop(0,css(c,1.5));q.addColorStop(.5,css(c,1));q.addColorStop(1,css(c,.62));g.strokeStyle=q;g.lineWidth=s*.78;g.lineCap="round";g.beginPath();g.moveTo(x-s*.55,y+h*.26);g.quadraticCurveTo(x,y+h*.1,x+s*.55,y-h*.26);g.stroke()}};
  const tassel=(g,x,y,w,h,c,u)=>{const cap=w*.42;g.strokeStyle=css(c,.8);g.lineWidth=Math.max(1,w*.09);g.beginPath();g.moveTo(x,y);g.lineTo(x,y+h*.14);g.stroke();const n=Math.max(16,Math.round(w*1.1));for(let k=0;k<2;k++)for(let i=0;i<n;i++){const t=(i+R()*.6)/n-.5,l=h*(.96+R()*.07),v=.62+R()*.62-(k?0:.2);g.strokeStyle=css(c,v);g.lineWidth=Math.max(.9,w/n*1.25);g.beginPath();g.moveTo(x+t*cap*1.1,y+h*.32);g.quadraticCurveTo(x+t*w*.95,y+h*.42,x+t*w*(1+R()*.06),y+l);g.stroke()}
    const q=g.createRadialGradient(x-cap*.2,y+h*.18,1,x,y+h*.22,cap*.72);q.addColorStop(0,css(c,1.45));q.addColorStop(1,css(c,.62));g.fillStyle=q;g.beginPath();g.ellipse(x,y+h*.215,cap*.6,h*.1,0,0,7);g.fill();for(let i=0;i<9;i++){g.strokeStyle=css(c,i%2?.6:1.25,.7);g.lineWidth=Math.max(.7,cap*.05);g.beginPath();g.moveTo(x+(i-4)*cap*.05,y+h*.125);g.quadraticCurveTo(x+(i-4)*cap*.17,y+h*.22,x+(i-4)*cap*.1,y+h*.31);g.stroke()}rope(g,x-cap*.56,y+h*.325,x+cap*.5,h*.05,"#C9A24A")};
  const seq=(g,x,y,r,c)=>{const a=R()*6.28,l=.75+R()*.5,q=g.createLinearGradient(x-Math.cos(a)*r,y-Math.sin(a)*r,x+Math.cos(a)*r,y+Math.sin(a)*r);g.fillStyle="rgba(0,0,0,.28)";g.beginPath();g.arc(x+r*.1,y+r*.18,r,0,7);g.fill();q.addColorStop(0,css(c,l*.7));q.addColorStop(.42,css(c,l));q.addColorStop(.52,css(c,1.8));q.addColorStop(.62,css(c,l));q.addColorStop(1,css(c,l*.8));g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle="rgba(0,0,0,.45)";g.beginPath();g.arc(x,y-r*.3,Math.max(.6,r*.12),0,7);g.fill()};
  const coin=(g,x,y,r,c)=>{const q=g.createLinearGradient(x-r,y-r,x+r,y+r);q.addColorStop(0,css(c,1.7));q.addColorStop(.45,css(c,1));q.addColorStop(.6,css(c,1.4));q.addColorStop(1,css(c,.6));g.fillStyle="rgba(0,0,0,.28)";g.beginPath();g.arc(x+r*.1,y+r*.2,r,0,7);g.fill();g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=css(c,.6);g.lineWidth=r*.1;g.beginPath();g.arc(x,y,r*.74,0,7);g.stroke();for(let i=0;i<8;i++){const a=i*.7854;g.strokeStyle=css(c,.62);g.lineWidth=r*.08;g.beginPath();g.moveTo(x+Math.cos(a)*r*.18,y+Math.sin(a)*r*.18);g.lineTo(x+Math.cos(a)*r*.52,y+Math.sin(a)*r*.52);g.stroke()}};
  /* lace: threads around open holes */
  const loop=(g,x,y,rx,ry,a,w,c)=>{g.lineWidth=w;g.strokeStyle=css(c,.7,.55);g.beginPath();g.ellipse(x+w*.25,y+w*.35,rx,ry,a||0,0,7);g.stroke();g.strokeStyle=css(c,1);g.beginPath();g.ellipse(x,y,rx,ry,a||0,0,7);g.stroke();g.setLineDash([w*.5,w*.6]);g.lineWidth=w*.45;g.strokeStyle=css(c,.82,.8);g.beginPath();g.ellipse(x,y,rx,ry,a||0,0,7);g.stroke();g.setLineDash([])};
  const net=(g,x,y,w,h,s,c)=>{g.strokeStyle=css(c,.95,.62);g.lineWidth=Math.max(.8,s*.1);g.beginPath();for(let i=-h;i<w+h;i+=s){g.moveTo(x+i,y);g.lineTo(x+i+h,y+h);g.moveTo(x+i+h,y);g.lineTo(x+i,y+h)}g.stroke()};
  const flower=(g,x,y,r,k,w,c)=>{for(let i=0;i<k;i++){const a=i*6.2832/k;g.fillStyle=css(c,.98,.86);g.beginPath();g.ellipse(x+Math.cos(a)*r*.58,y+Math.sin(a)*r*.58,r*.4,r*.2,a,0,7);g.fill();loop(g,x+Math.cos(a)*r*.58,y+Math.sin(a)*r*.58,r*.42,r*.22,a,w,c)}g.fillStyle=css(c,1);g.beginPath();g.arc(x,y,r*.18,0,7);g.fill();loop(g,x,y,r*.18,r*.18,0,w,c)};
  const even=(W,s,fn)=>{const n=Math.max(1,Math.round(W/s)),d=W/n;for(let i=0;i<n;i++)fn((i+.5)*d,i,d)};
  const D={
    pearls:(g,W,H,u,c)=>even(W,H*.98,(x,i,d)=>ball(g,x,H/2,Math.min(d,H)*.48,c)),
    drops:(g,W,H,u,c)=>{const r=H*.11;even(W,r*2,(x,i,d)=>ball(g,x,r*1.05,d*.48,c));even(W,r*7,(x,i,d)=>{for(let k=1;k<9;k++){const t=k/9,X=x-d/2+d*t,Y=r*2+Math.sin(t*3.1416)*H*.3;ball(g,X,Y,r*.62,c)}ball(g,x,r*2+H*.3+r*1.9,r*1.25,c)})},
    pscat:(g,W,H,u,c)=>{seed(7);const P=[];for(let i=0;i<900&&P.length<130;i++){const a=R()*6.28,d=Math.pow(R(),.75),x=W/2+Math.cos(a)*d*W*.47,y=H/2+Math.sin(a)*d*H*.47,r=W*(.034-.02*d)*(R()<.3?1.25:.8);if(P.every(p=>Math.hypot(p[0]-x,p[1]-y)>p[2]+r+W*.006))P.push([x,y,r])}P.forEach((p,i)=>i%6===3?gem(g,p[0],p[1],p[2]*.9,"#E8F0F6"):ball(g,...p,c))},
    gems:(g,W,H,u,c)=>even(W,H*1.02,(x,i,d)=>gem(g,x,H/2,Math.min(d,H)*.43,c)),
    gemband:(g,W,H,u,c)=>{even(W,H*.2,(x,i,d)=>{ball(g,x,H*.1,d*.45,"#F6F1E7");ball(g,x,H*.9,d*.45,"#F6F1E7")});even(W,H*.98,(x,i,d)=>{gem(g,x,H/2,H*.26,c,.78);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>gem(g,x+a*d*.38,H/2+b*H*.13,H*.075,"#E8F0F6"))})},
    burst:(g,W,H,u,c)=>{const x=W/2,y=H/2,r=W/2;for(let i=0;i<16;i++){const a=i*.3927;gem(g,x+Math.cos(a)*r*.78,y+Math.sin(a)*r*.78,r*(i%2?.07:.1),i%2?"#E8F0F6":c,1.7,a+1.57)}for(let i=0;i<16;i++){const a=(i+.5)*.3927;ball(g,x+Math.cos(a)*r*.56,y+Math.sin(a)*r*.56,r*.07,"#F6F1E7")}for(let i=0;i<10;i++){const a=i*.6283;gem(g,x+Math.cos(a)*r*.37,y+Math.sin(a)*r*.37,r*.085,"#E8F0F6")}gem(g,x,y,r*.24,c)},
    seqs:(g,W,H,u,c)=>{seed(5);const r=H*.2;for(let k=0;k<4;k++)for(let x=r+(k%2?r*.8:0);x<W-r*.4;x+=r*1.6)seq(g,x,H-r-k*(H-2*r)/3,r,c)},
    seqm:(g,W,H,u,c)=>{seed(9);const L=[];for(let k=0;k<8;k++){const a=k*.7854;for(let j=7;j>=1;j--)for(let s=-1;s<=1;s+=2){const d=j/7*W*.44,o=Math.sin(j/8*3.14)*W*.055;L.push([W/2+Math.cos(a)*d-Math.sin(a)*o*s,H/2+Math.sin(a)*d+Math.cos(a)*o*s,j])}}L.forEach(p=>seq(g,p[0],p[1],W*.036,c));for(let i=0;i<9;i++){const a=i*.698;ball(g,W/2+Math.cos(a)*W*.06,H/2+Math.sin(a)*W*.06,W*.02,"#F6F1E7")}gem(g,W/2,H/2,W*.04,"#E8F0F6")},
    tassel:(g,W,H,u,c)=>{seed(3);tassel(g,W/2,H*.02,W*.8,H*.95,c,u)},
    tassel2:(g,W,H,u,c)=>{seed(4);g.lineCap="round";const y=H*.42;[[.2,1],[.8,1.08]].forEach(([t,k])=>{g.strokeStyle=css(c,.7);g.lineWidth=W*.05;g.beginPath();g.moveTo(W/2,H*.08);g.quadraticCurveTo(W*(t<.5?.14:.86),H*.12,W*t,y);g.stroke();g.strokeStyle=css(c,1.3);g.lineWidth=W*.018;g.setLineDash([W*.03,W*.03]);g.stroke();g.setLineDash([]);tassel(g,W*t,y-H*.01,W*.36,H*.5*k,c,u)});loop(g,W*.38,H*.09,W*.13,H*.05,.35,W*.045,c);loop(g,W*.62,H*.09,W*.13,H*.05,-.35,W*.045,c);ball(g,W/2,H*.09,W*.065,"#C9A24A")},
    tassels:(g,W,H,u,c)=>{seed(6);even(W,H*.52,(x)=>tassel(g,x,H*.1,H*.38,H*.86,c,u));rope(g,0,H*.08,W,H*.15,c)},
    fringe:(g,W,H,u,c)=>{seed(8);const s=Math.max(1.3,.07*u);for(let k=0;k<2;k++)for(let x=0;x<W;x+=s*.75){const l=H*(.95+R()*.05),v=.6+R()*.6;g.strokeStyle=css(c,v);g.lineWidth=s*.8;g.beginPath();g.moveTo(x,H*.12);g.quadraticCurveTo(x+(R()-.5)*s*2,H*.5,x+(R()-.5)*s*4,l);g.stroke()}rope(g,0,H*.09,W,H*.16,c)},
    coins:(g,W,H,u,c)=>{even(W,H*.3,(x,i,d)=>{ball(g,x,H*.13,d*.36,c);g.strokeStyle=css(c,.7);g.lineWidth=H*.025;g.beginPath();g.moveTo(x,H*.2);g.lineTo(x,H*(i%2?.62:.42));g.stroke();coin(g,x,H*(i%2?.78:.52),H*.19,c)});rope(g,0,H*.06,W,H*.1,c)},
    lace:(g,W,H,u,c)=>{const w=Math.max(1.2,H*.03);const n=Math.max(1,Math.round(W/(H*.95))),d=W/n;g.save();g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,H*.55);for(let i=n-1;i>=0;i--)g.quadraticCurveTo((i+.5)*d,H*1.3,i*d,H*.55);g.closePath();g.fillStyle=css(c,1,.16);g.fill();g.clip();net(g,0,0,W,H,H*.09,c);g.restore();for(let i=0;i<n;i++){const x=(i+.5)*d;flower(g,x,H*.46,H*.3,7,w,c);loop(g,x-d*.5,H*.3,H*.09,H*.15,0,w,c);for(let k=0;k<=8;k++){const t=k/8,X=i*d+d*t,Y=(1-t)*(1-t)*H*.55+2*t*(1-t)*H*1.3+t*t*H*.55;loop(g,X,Y-H*.02,H*.05,H*.05,0,w*.9,c)}}even(W,H*.13,x=>loop(g,x,H*.07,H*.045,H*.045,0,w*.9,c));g.fillStyle=css(c,1);g.fillRect(0,0,W,H*.03);g.fillRect(0,H*.13,W,H*.022)},
    lacem:(g,W,H,u,c)=>{const x=W/2,y=H/2,r=W/2,w=r*.02;g.fillStyle=css(c,1,.14);g.beginPath();g.arc(x,y,r*.86,0,7);g.fill();g.save();g.clip();net(g,0,0,W,H,r*.075,c);g.restore();for(let i=0;i<12;i++){const a=i*.5236;loop(g,x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82,r*.13,r*.17,a+1.57,w*1.2,c);loop(g,x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82,r*.06,r*.08,a+1.57,w,c)}for(let i=0;i<8;i++){const a=i*.7854;flower(g,x+Math.cos(a)*r*.52,y+Math.sin(a)*r*.52,r*.17,6,w,c)}flower(g,x,y,r*.34,8,w*1.2,c)},
    cord:(g,W,H,u,c)=>rope(g,0,H/2,W,H*.92,c),
    satin:(g,W,H,u,c)=>{const q=g.createLinearGradient(0,0,0,H);[[0,.7],[.12,1.2],[.4,1.02],[.62,1.5],[.8,.95],[1,.62]].forEach(([a,f])=>q.addColorStop(a,css(c,f)));g.fillStyle=q;g.fillRect(0,H*.04,W,H*.92);g.strokeStyle=css(c,.7,.7);g.lineWidth=H*.03;[.1,.9].forEach(t=>{g.beginPath();g.moveTo(0,H*t);g.lineTo(W,H*t);g.stroke()})},
    bow:(g,W,H,u,c)=>{const sh=(pts,a,b)=>{const q=g.createLinearGradient(...a,...b);q.addColorStop(0,css(c,.6));q.addColorStop(.35,css(c,1.35));q.addColorStop(.6,css(c,1));q.addColorStop(1,css(c,.62));g.fillStyle=q;const p=new Path2D(pts);g.fill(p);g.strokeStyle=css(c,.5,.5);g.lineWidth=W*.006;g.stroke(p)},s=(x,y)=>(x*W).toFixed(1)+" "+(y*H).toFixed(1);
      sh(`M${s(.48,.4)}Q${s(.34,.62)} ${s(.2,.96)}L${s(.3,.88)}L${s(.38,.99)}Q${s(.48,.7)} ${s(.52,.44)}Z`,[W*.2,H*.6],[W*.45,H*.8]);sh(`M${s(.52,.4)}Q${s(.66,.62)} ${s(.8,.96)}L${s(.7,.88)}L${s(.62,.99)}Q${s(.52,.7)} ${s(.48,.44)}Z`,[W*.55,H*.8],[W*.8,H*.6]);
      sh(`M${s(.5,.36)}C${s(.36,.06)} ${s(.06,-.02)} ${s(.03,.2)}C${s(0,.44)} ${s(.02,.66)} ${s(.14,.66)}C${s(.3,.66)} ${s(.42,.5)} ${s(.5,.4)}Z`,[W*.1,0],[W*.25,H*.66]);sh(`M${s(.5,.36)}C${s(.64,.06)} ${s(.94,-.02)} ${s(.97,.2)}C${s(1,.44)} ${s(.98,.66)} ${s(.86,.66)}C${s(.7,.66)} ${s(.58,.5)} ${s(.5,.4)}Z`,[W*.9,0],[W*.75,H*.66]);
      g.strokeStyle=css(c,.55,.5);g.lineWidth=W*.01;[[.46,.34,.2,.22],[.46,.42,.18,.44],[.54,.34,.8,.22],[.54,.42,.82,.44]].forEach(([a,b,d,e])=>{g.beginPath();g.moveTo(a*W,b*H);g.quadraticCurveTo((a+d)/2*W,b*H,d*W,e*H);g.stroke()});sh(`M${s(.44,.28)}Q${s(.5,.24)} ${s(.56,.28)}L${s(.565,.5)}Q${s(.5,.54)} ${s(.435,.5)}Z`,[W*.44,H*.3],[W*.56,H*.5])},
    studs:(g,W,H,u,c)=>even(W,H*1.25,(x,i,d)=>{const r=H*.46;g.fillStyle="rgba(0,0,0,.3)";g.fillRect(x-r+H*.05,H/2-r+H*.08,2*r,2*r);[[[-1,-1],[1,-1],1.55],[[1,-1],[1,1],.85],[[1,1],[-1,1],.55],[[-1,1],[-1,-1],1.15]].forEach(([a,b,f])=>{g.fillStyle=css(c,f);g.beginPath();g.moveTo(x,H/2);g.lineTo(x+a[0]*r,H/2+a[1]*r);g.lineTo(x+b[0]*r,H/2+b[1]*r);g.fill()})}),
    beadf:(g,W,H,u,c)=>{const r=W/2;for(let k=0;k<6;k++){const a=k*1.0472-1.57;for(let j=0;j<12;j++){const t=j/12*6.2832,X=W/2+Math.cos(a)*r*.56+Math.cos(a)*Math.cos(t)*r*.36-Math.sin(a)*Math.sin(t)*r*.2,Y=H/2+Math.sin(a)*r*.56+Math.sin(a)*Math.cos(t)*r*.36+Math.cos(a)*Math.sin(t)*r*.2;ball(g,X,Y,r*.062,c)}for(let j=0;j<4;j++)ball(g,W/2+Math.cos(a)*r*(.36+j*.13),H/2+Math.sin(a)*r*(.36+j*.13),r*.055,"#C9A24A")}gem(g,W/2,H/2,r*.17,"#E8F0F6")},
    buttons:(g,W,H,u,c)=>{const n=5;for(let i=0;i<n;i++){const y=H*(i+.5)/n,r=Math.min(W*.46,H/n*.42);ball(g,W/2,y,r,c);g.strokeStyle=css(c,.55,.7);g.lineWidth=r*.08;g.beginPath();g.arc(W/2,y,r*.72,0,7);g.stroke();gem(g,W/2,y,r*.3,"#E8F0F6")}},
    feather:(g,W,H,u,c)=>{seed(12);g.lineCap="round";const s=Math.max(3,.55*u);for(let k=0;k<3;k++)for(let x=-s;x<W+s;x+=s*.55){const l=H*(.72+R()*.25)*(1-k*.13),b=(R()-.5)*s*2.4,f=.8+R()*.35+k*.05;const p=t=>[x+b*t*t,H*.04+l*t];g.strokeStyle=css(c,f*.85,.8);g.lineWidth=Math.max(.8,s*.05);g.beginPath();g.moveTo(...p(0));g.lineTo(...p(.5));g.lineTo(...p(1));g.stroke();for(let t=.12;t<1;t+=.045){const q=p(t),L=s*(.55+R()*.5)*(1.1-t*.45);for(const d of[-1,1]){g.strokeStyle=css(c,f*(.88+R()*.26),.5);g.lineWidth=Math.max(.6,s*.035);g.beginPath();g.moveTo(q[0],q[1]);g.quadraticCurveTo(q[0]+d*L*.6,q[1]+L*.12,q[0]+d*L*.85,q[1]+L*.75);g.stroke()}}}rope(g,0,H*.05,W,H*.07,c)}
  };
  const L=[["pearls","Pearl line","row",.8,"#F6F1E7","p"],["drops","Pearl swags","row",4,"#F6F1E7","p"],["pscat","Scattered pearls","one",[14,14],"#F6F1E7","p"],["beadf","Beaded flower","one",[7,7],"#F6F1E7","p"],
    ["gems","Crystal line","row",.8,"#DCE9F2","c"],["gemband","Crystal band","row",3.4,"#1E6B4E","c"],["burst","Crystal brooch","one",[8,8],"#B3243A","c"],
    ["seqs","Sequin band","row",2,"#C9A24A","s"],["seqm","Sequin star","one",[12,12],"#C9A24A","s"],
    ["tassel","Tassel","one",[3.4,9],"#7A2433","t"],["tassel2","Pair of tassels","one",[8,13],"#C9A24A","t"],["tassels","Row of tassels","row",5.5,"#7A2433","t"],["fringe","Fringe","row",7,"#1C1B1A","t"],["feather","Feather trim","row",7,"#F1E6D2","t"],
    ["lace","Lace edge","row",5,"#FFFFFF","l"],["lacem","Lace medallion","one",[16,16],"#FFFFFF","l"],["satin","Satin ribbon","row",2,"#1C1B1A","l"],["bow","Satin bow","one",[11,10],"#F3B7C0","l"],
    ["cord","Twisted cord","row",.9,"#C9A24A","m"],["coins","Row of coins","row",4.4,"#C9A24A","m"],["studs","Metal studs","row",.9,"#C4C8CD","m"],["buttons","Pearl buttons","one",[1.8,14],"#F6F1E7","m"]];
  const G=[["p","Pearls and beads"],["c","Crystals"],["s","Sequins"],["t","Tassels and fringes"],["l","Lace and ribbons"],["m","Cords and metal"]];
  const COL=[["#F6F1E7","Ivory"],["#FFFFFF","White"],["#C9A24A","Gold"],["#C4C8CD","Silver"],["#D39A86","Rose gold"],["#1C1B1A","Black"],["#DCE9F2","Clear crystal"],["#B3243A","Ruby"],["#1E6B4E","Emerald"],["#2A4BA0","Sapphire"],["#7A2433","Burgundy"],["#26345E","Navy"],["#F3B7C0","Pink"],["#E0457B","Fuchsia"],["#1E8C8C","Teal"],["#F1E6D2","Cream"],["#8A5A34","Brown"],["#A9B98C","Sage"]];
  const by=Object.fromEntries(L.map(l=>[l[0],l]));
  /* w, h in cm; the drawing is made sharp enough for the close view */
  function draw(k,c,w,h,up){const u=Math.min(46,2400/Math.max(w,h),Math.sqrt(2.6e6/(w*h))),m=document.createElement("canvas"),W=w*u,H=h*u;m.width=Math.ceil(up?H:W);m.height=Math.ceil(up?W:H);const g=m.getContext("2d");if(up){g.translate(H,0);g.rotate(Math.PI/2)}seed(11);D[k](g,W,H,u,c);return m}
  return {list:L,groups:G,COL,by,draw}})();

/* ---------- Files that clients bring: reads them, cleans them, cuts a design out of a picture ---------- */
const UPL=(function(){
  const MAX=3000,ACCEPT="image/png,image/jpeg,image/webp,image/svg+xml,application/pdf,.pdf,.ai,.svg";
  const text=f=>new Promise((a,b)=>{const r=new FileReader();r.onload=()=>a(r.result);r.onerror=b;r.readAsDataURL(f)});
  const load=s=>new Promise((a,b)=>{const i=new Image();i.onload=()=>a(i);i.onerror=b;i.src=s});
  const canvas=(w,h)=>{const c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
  /* the PDF reader is big, so it is loaded only when somebody brings a PDF */
  let lib;const pdf=()=>lib||(lib=new Promise((a,b)=>{const s=document.createElement("script");s.src="lib/pdfjs.min.js";s.onload=()=>window.pdfjsLib?a(window.pdfjsLib):b(new Error("pdf"));s.onerror=()=>{lib=null;b(new Error("pdf"))};document.head.append(s)}));
  async function pages(file){const L=await pdf(),d=await L.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false}).promise,out=[];
    for(let n=1;n<=Math.min(2,d.numPages);n++){const p=await d.getPage(n),b=p.getViewport({scale:1}),v=p.getViewport({scale:Math.min(12,MAX/Math.max(b.width,b.height))}),c=canvas(v.width,v.height);
      await p.render({canvasContext:c.getContext("2d"),viewport:v,background:"rgba(0,0,0,0)"}).promise;out.push(c)}
    return out}
  /* the four corners have the same colour: it is a plain background, not a photo */
  function plain(d){const p=d.data,w=d.width,h=d.height,at=(x,y)=>{const i=(y*w+x)*4;return [p[i],p[i+1],p[i+2],p[i+3]]},c=[at(0,0),at(w-1,0),at(0,h-1),at(w-1,h-1)];
    return c.every(q=>q[3]>250&&Math.abs(q[0]-c[0][0])+Math.abs(q[1]-c[0][1])+Math.abs(q[2]-c[0][2])<40)?c[0]:null}
  /* "all" takes the colour away everywhere (a logo); "edge" only from the outside in, so white inside the art stays */
  function clean(c,how){const g=c.getContext("2d"),d=g.getImageData(0,0,c.width,c.height),p=d.data,w=c.width,h=c.height,k=plain(d);if(!k)return c;
    const df=i=>Math.abs(p[i]-k[0])+Math.abs(p[i+1]-k[1])+Math.abs(p[i+2]-k[2]),cut=(i,v)=>{p[i+3]=v<36?0:Math.min(p[i+3],Math.round(255*(v-36)/34))};
    if(how==="all"){for(let i=0;i<p.length;i+=4){const v=df(i);if(v<70)cut(i,v)}}
    else{const seen=new Uint8Array(w*h),st=new Int32Array(w*h);let n=0;const push=q=>{if(!seen[q]){seen[q]=1;st[n++]=q}};
      for(let x=0;x<w;x++){push(x);push((h-1)*w+x)}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1)}
      while(n){const q=st[--n],v=df(q*4);if(v>=70)continue;cut(q*4,v);if(v>=36)continue;const x=q%w;if(x)push(q-1);if(x<w-1)push(q+1);if(q>=w)push(q-w);if(q<w*(h-1))push(q+w)}}
    g.putImageData(d,0,0);return c}
  /* a piece cut out of a photo: the cloth round the design has light and shade, so walk in from the edge as long as the colour changes slowly */
  function lift(c){const g=c.getContext("2d"),d=g.getImageData(0,0,c.width,c.height),p=d.data,w=c.width,h=c.height,o=p.slice(),seen=new Uint8Array(w*h),st=[];let R=0,G=0,B=0,n=0;
    const rim=q=>{const i=q*4;R+=o[i];G+=o[i+1];B+=o[i+2];n++;st.push(q);seen[q]=1};for(let x=0;x<w;x++){rim(x);rim((h-1)*w+x)}for(let y=1;y<h-1;y++){rim(y*w);rim(y*w+w-1)}R/=n;G/=n;B/=n;
    const far=q=>{const i=q*4;return Math.abs(o[i]-R)+Math.abs(o[i+1]-G)+Math.abs(o[i+2]-B)},gap=(a,b)=>{a*=4;b*=4;return Math.abs(o[a]-o[b])+Math.abs(o[a+1]-o[b+1])+Math.abs(o[a+2]-o[b+2])};
    let gone=0;while(st.length){const q=st.pop();if(far(q)>110)continue;p[q*4+3]=0;gone++;const x=q%w;for(const z of [x?q-1:-1,x<w-1?q+1:-1,q>=w?q-w:-1,q<w*(h-1)?q+w:-1])if(z>=0&&!seen[z]&&gap(q,z)<(far(z)<48?40:16)){seen[z]=1;st.push(z)}}
    if(gone>w*h*.97)return c;
    /* crumbs of cloth, and bits of table or arm that enter from the side, are not part of the design */
    const id=new Int32Array(w*h),sz=[0],rimOf=[0];for(let q0=0;q0<w*h;q0++){if(id[q0]||!p[q0*4+3])continue;const k=sz.length;let m=0,e=0;st.push(q0);id[q0]=k;while(st.length){const q=st.pop(),x=q%w;m++;if(!x||x===w-1||q<w||q>=w*(h-1))e++;for(const z of [x?q-1:-1,x<w-1?q+1:-1,q>=w?q-w:-1,q<w*(h-1)?q+w:-1])if(z>=0&&!id[z]&&p[z*4+3]){id[z]=k;st.push(z)}}sz.push(m);rimOf.push(e)}
    const top=Math.max(...sz);for(let q=0;q<w*h;q++){const k=id[q];if(k&&sz[k]<top&&(sz[k]<w*h*.0004||rimOf[k]>3&&sz[k]<top*.35))p[q*4+3]=0}
    /* a soft edge where the cloth ends */
    for(let q=0;q<w*h;q++)if(p[q*4+3]){const x=q%w;let m=0;if(x&&!p[q*4-1])m++;if(x<w-1&&!p[q*4+7])m++;if(q>=w&&!p[(q-w)*4+3])m++;if(q<w*(h-1)&&!p[(q+w)*4+3])m++;if(m)o[q*4+3]=255-m*55}
    for(let q=0;q<w*h;q++)if(p[q*4+3])p[q*4+3]=Math.min(p[q*4+3],o[q*4+3]);
    g.putImageData(d,0,0);return c}
  /* take the empty edge away, so the size we show is the size of the design itself */
  function trim(c){const w=c.width,h=c.height,p=c.getContext("2d").getImageData(0,0,w,h).data;let l=w,r=-1,t=h,b=-1;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(p[(y*w+x)*4+3]>12){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;b=y}
    if(r<0)return null;if(l<3&&t<3&&r>w-4&&b>h-4)return c;const o=canvas(r-l+1,b-t+1);o.getContext("2d").drawImage(c,-l,-t);return o}
  /* gives [{src,w}], one for each page. how: "all", "edge" or "" (leave the picture as it is) */
  async function read(file,how){let cs;
    if(/pdf|postscript|illustrator/.test(file.type)||/\.(pdf|ai)$/i.test(file.name))cs=await pages(file);
    else{const src=await text(file),i=await load(src),w=i.naturalWidth||1200,h=i.naturalHeight||1200,svg=/svg/.test(file.type)||/\.svg$/i.test(file.name),q=(svg?MAX:Math.min(MAX,Math.max(w,h)))/Math.max(w,h),c=canvas(w*q,h*q);c.getContext("2d").drawImage(i,0,0,c.width,c.height);cs=[c]}
    if(how)cs=cs.map(c=>trim(clean(c,how))).filter(Boolean);
    return cs.map(c=>({src:c.toDataURL("image/webp",how?.95:.88),w:c.width}))}
  /* four corners on a tilted design -> a straight rectangle (the usual perspective transform) */
  function flat(im,Q){const W=im.naturalWidth,H=im.naturalHeight,q=Q.map(p=>[p[0]*W,p[1]*H]),D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let w=Math.max(D(q[0],q[1]),D(q[3],q[2])),h=Math.max(D(q[0],q[3]),D(q[1],q[2]));const up=Math.min(2,1400/Math.max(w,h));w=Math.max(8,Math.round(w*up));h=Math.max(8,Math.round(h*up));
    const [a,b,c,d]=q,dx1=b[0]-c[0],dx2=d[0]-c[0],dx3=a[0]-b[0]+c[0]-d[0],dy1=b[1]-c[1],dy2=d[1]-c[1],dy3=a[1]-b[1]+c[1]-d[1],de=dx1*dy2-dx2*dy1||1e-9,g=(dx3*dy2-dx2*dy3)/de,k=(dx1*dy3-dx3*dy1)/de,m=[b[0]-a[0]+g*b[0],d[0]-a[0]+k*d[0],a[0],b[1]-a[1]+g*b[1],d[1]-a[1]+k*d[1],a[1]];
    const sc=Math.min(1,2400/Math.max(W,H)),s=canvas(W*sc,H*sc),sg=s.getContext("2d",{willReadFrequently:true});sg.drawImage(im,0,0,s.width,s.height);const S=sg.getImageData(0,0,s.width,s.height).data,o=canvas(w,h),og=o.getContext("2d"),O=og.createImageData(w,h),P=O.data,sw=s.width,sh=s.height;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const U=(x+.5)/w,V=(y+.5)/h,z=g*U+k*V+1,X=Math.max(0,Math.min(sw-1.001,(m[0]*U+m[1]*V+m[2])/z*sc-.5)),Y=Math.max(0,Math.min(sh-1.001,(m[3]*U+m[4]*V+m[5])/z*sc-.5)),x0=X|0,y0=Y|0,fx=X-x0,fy=Y-y0,i=(y0*sw+x0)*4,r=i+4,t=i+sw*4,n=(y*w+x)*4;
      for(let e=0;e<3;e++)P[n+e]=(S[i+e]*(1-fx)+S[r+e]*fx)*(1-fy)+(S[t+e]*(1-fx)+S[t+4+e]*fx)*fy;P[n+3]=255}
    og.putImageData(O,0,0);return o}
  /* light and shade of the folds: divide by the soft brightness of the cloth round the design */
  function calm(c){const w=c.width,h=c.height,g=c.getContext("2d"),d=g.getImageData(0,0,w,h),p=d.data,lum=(x,y)=>{const i=(Math.min(h-1,Math.max(0,Math.round(y)))*w+Math.min(w-1,Math.max(0,Math.round(x))))*4;return (p[i]+p[i+1]+p[i+2])/3},med=l=>l.sort((a,b)=>a-b)[l.length>>1],N=9;
    const edge=(f)=>Array.from({length:N},(_,i)=>{const l=[];for(let a=-4;a<=4;a++)for(let b=0;b<5;b++)l.push(f((i+.5)/N+a/200,b/200));return med(l)}),T=edge((t,b)=>lum(t*w,b*h)),B=edge((t,b)=>lum(t*w,h-1-b*h)),L=edge((t,b)=>lum(b*w,t*h)),R=edge((t,b)=>lum(w-1-b*w,t*h)),all=T.concat(B,L,R),mx=Math.max(...all),mn=Math.min(...all);
    if(mn<40||mx/mn>2.6||mx/mn<1.04)return c;const at=(A,t)=>{const q=Math.max(0,Math.min(N-1.001,t*N-.5)),i=q|0;return A[i]+(A[i+1]-A[i])*(q-i)},ref=med(all.slice());
    for(let y=0;y<h;y++){const v=(y+.5)/h,l=at(L,v),r=at(R,v);for(let x=0;x<w;x++){const u=(x+.5)/w,a=[u,1-u,v,1-v].map(z=>1/(z+.03)),e=(l*a[0]+r*a[1]+at(T,u)*a[2]+at(B,u)*a[3])/(a[0]+a[1]+a[2]+a[3]),k=ref/e,i=(y*w+x)*4;p[i]*=k;p[i+1]*=k;p[i+2]*=k}}
    g.putImageData(d,0,0);return c}
  const cutOut=(im,Q)=>{const c=calm(flat(im,Q)),keep=canvas(c.width,c.height);keep.getContext("2d").drawImage(c,0,0);return trim(lift(c))||keep};
  /* four points on the picture: the client puts them on the corners of the design. Gives the straight, clean picture, or null */
  function crop(src,T){return new Promise(async done=>{const im=await load(src).catch(()=>null);if(!im)return done(null);
    const d=document.createElement("dialog"),Q=[[.3,.3],[.7,.3],[.7,.7],[.3,.7]],N=["Top left corner","Top right corner","Bottom right corner","Bottom left corner"];d.className="sv-lib up-c";
    d.innerHTML=`<div class="sv-libin"><h2></h2><p class="sv-note"></p><div class="up-w"><div class="up-i" dir="ltr"><img alt=""><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path fill-rule="evenodd"/><polygon/></svg>${N.map((n,i)=>`<button type="button" data-k="${i}"></button>`).join("")}</div><figure class="up-v"><canvas width="220" height="220"></canvas><figcaption></figcaption></figure></div><div class="sv-row"><button type="button" class="sv-btn ghost" data-no></button><button type="button" class="sv-btn" data-yes></button></div></div>`;
    const q=s=>d.querySelector(s),box=q(".up-i"),dots=[...d.querySelectorAll("[data-k]")],no=q("[data-no]"),yes=q("[data-yes]"),pv=q(".up-v canvas");q("h2").textContent=T("Cut the design out of the picture");q(".sv-note").textContent=T("Put the four points on the corners of the design. If the picture is tilted, we make it straight.");q("figcaption").textContent=T("Your design");dots.forEach((b,i)=>b.setAttribute("aria-label",T(N[i])));no.textContent=T("Cancel");yes.textContent=T("Put it on my product");q("img").src=src;
    const lim=v=>Math.max(0,Math.min(1,v));let g=null,t=0;
    const show=()=>{const c=cutOut(im,Q),x=pv.getContext("2d");x.clearRect(0,0,220,220);const k=Math.min(212/c.width,212/c.height);x.drawImage(c,(220-c.width*k)/2,(220-c.height*k)/2,c.width*k,c.height*k)};
    const put=()=>{dots.forEach((b,i)=>{b.style.left=Q[i][0]*100+"%";b.style.top=Q[i][1]*100+"%"});const s=Q.map(p=>p[0]*100+" "+p[1]*100);q("path").setAttribute("d","M0 0H100V100H0Z M"+s.join("L")+"Z");q("polygon").setAttribute("points",s.join(" "));clearTimeout(t);t=setTimeout(show,g?250:60)};put();
    box.addEventListener("pointerdown",e=>{e.preventDefault();const k=e.target.dataset.k;box.setPointerCapture(e.pointerId);if(k!=null)e.target.focus();g={k:k==null?-1:+k,x:e.clientX,y:e.clientY,q:Q.map(p=>p.slice())}});
    box.addEventListener("pointermove",e=>{if(!g)return;const r=box.getBoundingClientRect(),dx=(e.clientX-g.x)/r.width,dy=(e.clientY-g.y)/r.height;(g.k<0?[0,1,2,3]:[g.k]).forEach(i=>{Q[i]=[lim(g.q[i][0]+dx),lim(g.q[i][1]+dy)]});put()});
    ["pointerup","pointercancel"].forEach(n=>box.addEventListener(n,()=>{g=null}));
    box.addEventListener("keydown",e=>{const s={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],k=e.target.dataset.k;if(!s||k==null)return;e.preventDefault();Q[k]=[lim(Q[k][0]+s[0]*.01),lim(Q[k][1]+s[1]*.01)];put()});
    const end=v=>{clearTimeout(t);d.close();d.remove();done(v)};no.onclick=()=>end(null);d.addEventListener("cancel",e=>{e.preventDefault();end(null)});
    yes.onclick=()=>{const o=cutOut(im,Q);end(o?{src:o.toDataURL("image/webp",.95),w:o.width}:null)};
    document.body.append(d);d.showModal();dots[0].focus()})}
  return {read,crop,cutOut,ACCEPT}
})();

/* Productory Design Studio v3: four steps (Product, Design, Preview, Order).
   Editing with Fabric.js 5; the picture is drawn by SVK (mock.js) from the product photo, the shape data
   in sv2-geo.js and the client's design, so the same print in the same cm shows on every photo. */
(function(){
"use strict";
const T=s=>{s=(window.PT_AS||{})[s]||s;return window.PT?PT(s):s};
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const C=window.SVC, D=window.SV2, PR=window.PT_PRICES||{}, G=window.SVG2||{}, WORN=window.SVW||[];
const LS="pt_sv3_cur", LIB="pt_sv3_lib";
const STEPS=["Product","Design","Preview","Order"];
const LW=600; /* a photo is 600 units wide in the editor */
const ar=()=>!!(window.PT_lang&&PT_lang()==="ar"), join=a=>a.join(ar()?"، ":", ");
const phone=()=>innerWidth<980;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- product index ---------- */
/* the cut-out of this photo lost half of the garment: it comes back when a new photo arrives */
const NOPHOTO=["abaya-product-c-ab-14"];D.cats.forEach(c=>c.subs.forEach(s=>s.items=s.items.filter(i=>!NOPHOTO.includes(i.id))));
const P={}; D.cats.forEach((c,ci)=>c.subs.forEach((s,si)=>s.items.forEach(it=>{P[it.id]={it,cat:c.n,sub:s.n,b:s.b,ci,si}})));
const CIF=D.ci||{};
function loadScript(src){return new Promise(res=>{if(document.querySelector('script[data-src="'+src+'"]'))return res();const s=document.createElement("script");s.src=src;s.dataset.src=src;s.onload=res;s.onerror=res;document.body.appendChild(s)})}
const loadThumbs=cat=>CIF[cat]?loadScript(CIF[cat]):Promise.resolve();
function thumb(id){const p=P[id];if(p.it.tee)return "img/ts/"+p.it.tee+".webp";return (window.PT_CIMG||{})[p.it.k||(p.sub+"|"+p.it.n)]||""}

/* ---------- files that hold many pictures: one line per picture, name<TAB>data URI.
   Asks only for the bytes of one picture when the server allows it; otherwise reads the file as it
   arrives and hands over each picture the moment its line is complete. */
const PACK=(function(){
  const have={},files={};let part=null,probe=null;
  const blob=uri=>{const c=uri.indexOf(","),b=atob(uri.slice(c+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:uri.slice(5,uri.indexOf(";"))}))};
  /* a line is key<TAB>photo, or "key":"photo", in an uploaded file (JSON) */
  function put(f,l){if(l[0]==='"')l=l.replace('":"',"\t").slice(1).replace(/",?\s*$/,"");const t=l.indexOf("\t");if(t<1)return;const k=l.slice(0,t);if(!have[k])try{have[k]=blob(l.slice(t+1).trim())}catch(e){return}(f.wait[k]||[]).forEach(w=>w[0](have[k]));delete f.wait[k]}
  async function eat(f,r){if(!r.body||!r.body.getReader){(await r.text()).split("\n").forEach(l=>put(f,l))}
    else{const rd=r.body.getReader(),dec=new TextDecoder();let buf=[];for(;;){const x=await rd.read();if(x.done){put(f,buf.join(""));break}const p=dec.decode(x.value,{stream:true}).split("\n");buf.push(p[0]);for(let i=1;i<p.length;i++){put(f,buf.join(""));buf=[p[i]]}}}
    f.done=true;Object.keys(f.wait).forEach(k=>{f.wait[k].forEach(w=>w[1](new Error("not in file "+k)))});f.wait={}}
  async function stream(url,first){const f=files[url];if(f.run)return;f.run=true;
    for(let n=0;n<4;n++){try{f.ctl=window.AbortController?new AbortController():null;const r=first||await fetch(url,f.ctl?{signal:f.ctl.signal}:{});first=null;if(!r.ok)throw new Error(r.status);await eat(f,r);f.run=false;return}
      catch(e){if(f.stop){f.stop=false;f.run=false;if(Object.keys(f.wait).length)stream(url);return}await new Promise(r=>setTimeout(r,600*(n+1)))}}
    f.run=false;Object.keys(f.wait).forEach(k=>f.wait[k].forEach(w=>w[1](new Error("no connection"))));f.wait={}}
  function get(url,key,off,len,grp){if(have[key])return Promise.resolve(have[key]);
    const f=files[url]=files[url]||{wait:{},grp};
    if(f.run||f.done||part===false||off==null)return new Promise((a,b)=>{(f.wait[key]=f.wait[key]||[]).push([a,b]);if(!f.run){
      /* another big file nobody waits for any more: stop it, so this one gets the whole line */
      if(grp)Object.values(files).forEach(o=>{if(o!==f&&o.grp===grp&&o.run&&o.ctl&&!Object.keys(o.wait).length){o.stop=true;o.ctl.abort()}});
      stream(url)}});
    /* the first call finds out if the server can send a piece of a file; the others wait for its answer */
    if(part===null&&probe)return probe.then(()=>get(url,key,off,len,grp));
    let told;if(part===null)probe=new Promise(r=>told=()=>{probe=null;r()});
    return (async()=>{let r;try{r=await fetch(url,{headers:{Range:"bytes="+off+"-"+(off+len-1)}})}catch(e){part=false;told&&told();return get(url,key,off,len,grp)}
      if(r.status===206){const t=await r.text();if(t.startsWith(key+"\t")||t.startsWith('"'+key+'"')){part=true;put(f,t.replace(/\n$/,""));told&&told();if(have[key])return have[key]}part=false;told&&told();return get(url,key,off,len,grp)}
      part=false;told&&told();const q=new Promise((a,b)=>{(f.wait[key]=f.wait[key]||[]).push([a,b])});if(!f.run)stream(url,r.ok?r:null);return q})()}
  return {get,has:k=>have[k]||""}})();
window.SV_PACK=PACK; /* the size advisor reads its photos with it */
/* product photos */
const photoOf=(pid,view)=>{const g=G.v&&G.v[pid+"-"+view];return g?PACK.get(G.f.replace("#",g.p),g.as||pid+"-"+view,g.o,g.n):Promise.resolve("")};
const paintSide=()=>$$("img[data-sv]").forEach(im=>{const [,pid,v]=im.dataset.sv.match(/^(.*)-(\w+)$/);photoOf(pid,v).then(s=>{if(s)im.src=s}).catch(()=>{})});
/* material and method photos (key "ph:..."): one file, loaded after the studio opens */
addEventListener("load",()=>PTP.load("photos/studio.txt").catch(()=>{}));
function photoKey(k){if(!k)return "";if(k.startsWith("img:"))return k.slice(4);if(k.startsWith("ph:"))return PTP.src(k.slice(3));return (window.PT_CIMG||{})[k]||""}

/* ---------- design library (sv-designs.js): every design has a key, a kind and its place in the files ---------- */
const DES=(function(){const X=window.SVD||{kinds:{},cats:{}},by={},list=[];
  Object.keys(X.kinds).forEach(kind=>X.kinds[kind].split("\n").forEach(l=>{if(!l)return;const a=l.split("|");
    const d={key:a[0],n:a[1],cats:a[2].split(","),fl:a[3],ar:+a[4]||1,f:[+a[5],+a[6],+a[7]],t:[+a[8],+a[9],+a[10]],kind};by[d.key]=d;list.push(d)}));
  /* uploaded files are JSON, 5 letters longer per line: move the start of each design */
  if(window.SVB){const g={};list.forEach(d=>(g[d.f[0]]=g[d.f[0]]||[]).push(d.f));Object.values(g).forEach(a=>a.sort((x,y)=>x[1]-y[1]).forEach((f,i)=>{f[1]+=2+5*i;f[2]+=4}))}
  const url=(p,t)=>!t&&window.SVB&&SVB[p-1]?"/_blob/"+SVB[p-1]:"photos/"+(t?"dt-":"d-")+String(p).padStart(2,"0")+".txt";
  return {by,list,cats:X.cats,full:k=>{const d=by[k];return d?PACK.get(url(d.f[0]),k,d.f[1],d.f[2],"d"):Promise.resolve("")},thumb:k=>{const d=by[k];return d?PACK.get(url(d.t[0],1),"t:"+k,d.t[1],d.t[2]):Promise.resolve("")}}})();

/* ---------- product rules ---------- */
const isLong=it=>{const b=it.v.front;return it.t==="top"&&((b[3]-b[1])/(b[2]-b[0])>1.55||/abaya/i.test(it.n))};
function rules(it){const t=isLong(it)?"long":it.t==="bottom"&&/^denim-/.test(it.id)?"denim":it.t;const b=C.T[t]||C.T.flat;if(RU[it.id])return RU[it.id];const hard=it.pcs&&(/^(box|small|flat|amenity|cup|bottle)$/.test(it.t)||/^(blank-pack|packaging-|luxury-|fitness-|blank-product)/.test(it.id)),q=SVP.of(it)||(hard&&SVP.pcm(it)?{me:SVP.pcm(it),aop:SVP.pcAop(it)}:null),m=SVP.mat(it),K=q&&SVP.KIND[q.k];if(!K&&m==null&&!(q&&q.me))return b;return RU[it.id]=Object.assign({},b,K?{meth:q.me||K.me,aop:q.aop!=null?q.aop:K.aop}:q&&q.me?{meth:q.me,aop:q.aop}:{},m!=null?{mat:m}:{})}
const RU={};
/* clothes: the size advisor knows who can wear a product and which sizes it has (tools/studio2/size) */
const FIT={};
function fitOf(it){if(rules(it).size!=="adult")return null;if(!(it.id in FIT)){const p=P[it.id];FIT[it.id]=SVF.profile({id:it.id,n:it.n,g:it.g||"",t:it.t,cat:p.cat,sub:p.sub})}return FIT[it.id]}
function sizeLists(it){const r=rules(it),p=fitOf(it);return p?SVF.lists(p):[["",r.size==="adult"?C.SZ.one:C.SZ[r.size]||C.SZ.one]]}
const sizeSet=it=>sizeLists(it).reduce((a,l)=>a.concat(l[1]),[]);
/* sizes a product no longer has are dropped, so the total is always what the client can see */
function cleanSizes(){if(!S.pid)return;const ok=sizeSet(it());Object.keys(S.sizes).forEach(k=>{if(!ok.includes(k))delete S.sizes[k]});if(S.order.size&&!ok.includes(S.order.size))S.order.size=""}
const canRecolour=it=>!!it.v.front[4];
/* colour by part: hoodies whose photos carry the part lines (tools/studio2/hoodparts.py) */
const PARTS=[["b","Hoodie body"],["s","Both sleeves"],["h","Hood"],["p","Front pocket"],["r","Cuffs and bottom band"],["d","Drawstrings"]];
const partsOf=x=>{if(x&&x.pcs)return manyPcs(x)&&canRecolour(x)?pcsOf(x).map(([v,l])=>[v==="front"?"b":v,l]):[];const lp=(((gv(x.id,"front")||{}).ge)||{}).lp;return parts0(x).map(p=>p[0]==="p"&&lp?["p","Leggings"].concat(p.slice(2)):C.PARTN[x.id]?[p[0],partName(x,p[0],p[1])]:p)};
/* the h part is usually a hood or a collar at the top; on some clothes it is a panel lower down */
const patchP=()=>!!(C.PARTN[S.pid]||{}).p;
const patchH=()=>{const h=(C.PARTN[S.pid]||{}).h;return !!h&&h!=="Collar"};
const partName=(x,k,l)=>(C.PARTN[x.id]||{})[k]||(k==="b"?"Body":l);
const parts0=x=>{const g=x&&canRecolour(x)&&gv(x.id,"front"),e=g&&g.ge,Q=e&&e.Q;return Q?PARTS.filter(([k])=>k==="b"||(k==="s"?e.L||e.R:Q[k==="d"?"s":k])):[]};
const partCol=k=>k==="b"?[S.col,S.colN]:(S.parts&&S.parts[k])||[S.col,S.colN];
const partHex=P=>P?Object.fromEntries(Object.entries(P).map(([k,v])=>[k,v[0]])):null;
let partOn="b";
/* ready combinations, by colour name: b body, then the other parts; a part that is left out keeps the body colour */
const COMBOS=[["Black, cream sleeves",{b:"Black",s:"Off white",d:"Off white"}],["Cream, black sleeves and hood",{b:"Off white",s:"Black",h:"Black",r:"Black",d:"Black"}],["Navy, grey sleeves",{b:"Navy",s:"Heather grey",d:"White"}],["Green, sand hood and pocket",{b:"Bottle green",h:"Sand",p:"Sand",d:"Bottle green"}],["White, burgundy sleeves",{b:"White",s:"Burgundy",h:"Burgundy",r:"Burgundy",d:"White"}],["Sage, off white details",{b:"Sage",p:"Off white",r:"Off white",d:"Off white"}],["Sky blue and navy",{b:"Sky blue",h:"Navy",r:"Navy",d:"White"}],["Grey, black pocket",{b:"Heather grey",p:"Black",r:"Black",d:"Black"}],["Colour blocks",{b:"Royal blue",s:"Mustard",h:"Coral",p:"Mustard",r:"Coral",d:"White"}]];
const colOf=n=>C.COL.find(c=>c[0]===n);
/* for clothes sewn from panels: names without a hood or a pocket */
const COMBOP=[["Black and cream",{b:"Black",p:"Off white",h:"Off white"}],["Cream and black",{b:"Off white",s:"Off white",p:"Black",h:"Black",r:"Black"}],["Navy and grey",{b:"Navy",s:"Navy",p:"Heather grey",h:"Heather grey",r:"Navy"}],["Green and sand",{b:"Bottle green",s:"Bottle green",p:"Sand",h:"Sand",r:"Bottle green"}],["White and burgundy",{b:"White",s:"White",p:"Burgundy",h:"Burgundy",r:"Burgundy"}],["Sage and off white",{b:"Sage",s:"Sage",p:"Off white",h:"Off white",r:"Off white"}],["Sky blue and navy",{b:"Sky blue",s:"Sky blue",p:"Navy",h:"Navy",r:"Navy"}],["Three colours",{b:"Off white",s:"Navy",p:"Mustard",h:"Navy",r:"Navy"}],["Colour blocks",{b:"Royal blue",s:"Mustard",h:"Coral",p:"Mustard",r:"Coral",d:"White"}]],combos=()=>C.PARTN[S.pid]?COMBOP:COMBOS;
const comboOf=c=>{const P={};Object.keys(c).forEach(k=>{if(k!=="b"&&partsOf(it()).some(p=>p[0]===k)){const q=colOf(c[k]);P[k]=[q[1],q[0]]}});const q=colOf(c.b);return {col:q[1],colN:q[0],parts:P}};
const isSet=it=>!!(it.v.top||it.v.bottom);
const isCloth=x=>/^(tee|dress|bottom|twill|cap|socks|scarf|towel|bedding|canvas|bag|mat)$/.test(rules(x).mat||"");
const canAop=it=>!!(rules(it).aop&&(canRecolour(it)||(it.pcs&&SVL[it.id]&&!/wood|crate|acrylic|tray/i.test(it.n))));
const LONGWEAR=/abaya|kaftan|caftan|jalabiya|galabeya|galabia|thobe|kandura|dishdasha|djellaba|takchita|bisht|prayer dress|isdal/i,CLOSED=/closed|butterfly|kaftan|pullover|slip|one-piece/i;
const legsIn=it=>{const g=gv(it.id,it.v.bottom?"bottom":"front");return !!(g&&g.ge&&g.ge.lg)};
/* products opened flat, piece by piece (tools/studio2/flat.py): pcs = [view, name, width cm, height cm, kind] */
const pcsOf=it=>(it.pcs||[]).filter(p=>p[4]!=="look"),manyPcs=it=>pcsOf(it).length>1;
const pcsAreas=it=>pcsOf(it).reduce((o,[v,l,w,h,k,own])=>o.concat(C.PCS[k](w,h,own).map(a=>Object.assign(a,{id:(v==="front"?"":v)+a.id,v,cm:[(a.r[2]-a.r[0])*w,(a.r[3]-a.r[1])*h],max:[w,h],piece:manyPcs(it)?l:""}))),[]);
const areaName=a=>a?T(a.l)+(a.piece?" · "+T(a.piece):""):"";
function areasOf(it){if(it.pcs)return pcsAreas(it);const r=rules(it);let out=[];
  if(isSet(it)){
    if(it.v.top)C.T.top.areas.filter(a=>a.v==="front").forEach(a=>out.push(Object.assign({},a,{id:"t"+a.id,v:"top",piece:"Top"})));
    if(it.v.bottom)C.T.bottom.areas.filter(a=>a.v==="front").forEach(a=>out.push(Object.assign({},a,{id:"b"+a.id,v:"bottom",piece:"Bottom"})));
    if(it.v.back)C.T.top.areas.filter(a=>a.v==="back").forEach(a=>out.push(Object.assign({},a)))}
  else r.areas.concat(it.t==="top"&&LONGWEAR.test(it.n||"")?C.TRIM.filter(a=>/^o[lr]$/.test(a.id)?opens(it)||C.OPENT[it.id]||/abaya/i.test(it.n)&&!CLOSED.test(it.n):a.id==="nk"?!(opens(it)||C.OPENT[it.id]||/abaya/i.test(it.n)&&!CLOSED.test(it.n)):true):[]).forEach(a=>{if(a.v==="back"&&!it.v.back)return;out.push(Object.assign({},a))});
  /* a garment worn open has a place on each front panel; under lapels and wraps there is no place across the front */
  if(C.OPENT[it.id])out=C.PANEL.concat(out).filter(a=>a.id!=="cc").map(a=>a.id==="ff"?Object.assign(a,{l:"Both sides of the opening",h:"The design is split in two halves, one on each side"}):Object.assign({},a));
  if(C.LAPEL.test(it.id))out=out.filter(a=>!/^t?(ff|cc)$/.test(a.id)||it.id===S.pid&&Object.values(S.design||{}).some(l=>(l||[]).some(o=>o.area===a.id)));
  else if(!C.OPENT[it.id]&&splitB(it))out.forEach(a=>{if(/^t?(ff|cc)$/.test(a.id))a.h="Split at the zip or the buttons, half on each side"});
  /* a skirt has no legs: one print on each side of the front, nothing down the side */
  if(/short/i.test(it.n||""))out=out.filter(a=>!/^b?[lr]f$/.test(a.id));
  if(!legsIn(it))out=out.filter(a=>!/^b?[lr][of]$|^k[lr]$|^b?wl$/.test(a.id)).map(a=>/skirt/i.test(it.n||"")&&/^[lr]l$/.test(a.id)?Object.assign(a,a.id==="ll"?{l:"Left side",h:"On the front, left side"}:{l:"Right side",h:"On the front, right side"}):a);
  if(/sleeveless|tank|camisole|singlet|vest\b|gilet|strapless|tube top|bandeau/i.test(it.n||""))out=out.filter(a=>!/^[tb]?[lr]s$/.test(a.id));
  /* wall art: the print has the size in its name */
  if(it.t==="print"){const n=it.n,q=/ (\d+) x (\d+) cm/.exec(n),m=q?[+q[1],+q[2]]:/A4/.test(n)?[21,29.7]:/A2/.test(n)?[42,59.4]:/50\s?cm/.test(n)?[50,50]:/panoramic/i.test(n)?[90,30]:/roll up/i.test(n)?[85,200]:/growth/i.test(n)?[20,120]:/name sign/i.test(n)?[40,15]:null;out.forEach(a=>{if(C.WALL[it.id])a.r=C.WALL[it.id]});if(m)out.forEach(a=>{a.cm=[m[0]*(a.r[2]-a.r[0]),m[1]*(a.r[3]-a.r[1])];a.max=m})}
  /* what is not a garment: the printed part, its name and its real size come from one table (print-parts.js) */
  const qp=SVP.of(it),bx=it.v.front;if(qp&&qp.m&&!qp.keep){const K=SVP.KIND[qp.k]||{},W=qp.h*(bx[2]-bx[0])/(bx[3]-bx[1]),m=qp.m;return [{id:"ff",l:qp.l||K.l,h:qp.t||K.t,v:"front",r:m.slice(0,4).map(n=>n/100),cm:[(m[2]-m[0])/100*W,(m[3]-m[1])/100*qp.h],ang:m[4]||0,fx:1}].concat(r.areas.filter(a=>a.v==="back"&&it.v.back))}
  const sp=C.SPOT[it.id];if(sp)return [{id:"ff",l:sp[0],h:sp[1],v:"front",r:sp[2],cm:sp[3],ang:sp[4]||0,fx:1}].concat(r.areas.filter(a=>a.v==="back"&&it.v.back&&!(it.ar&&it.ar[a.id]===null)));
  if(it.ar&&it.id!=="tee-w7")out=out.filter(a=>it.ar[a.id]!==null||C.ARMS.has(it.id)&&/^[lr]s$/.test(a.id)||C.OPENT[it.id]&&a.id==="ff"||C.LAPEL.test(it.id)&&/^[lr]c$/.test(a.id)).map(a=>it.ar[a.id]?Object.assign(a,{r:it.ar[a.id]}):a);
  if(/coverall|boiler|jumpsuit|overall/i.test(it.n||"")||/^gym-burkini/.test(it.id))out=out.filter(a=>!/^(hm|bh)$/.test(a.id));
  /* a sleeve print needs a sleeve in the photo */
  const once={};out=out.filter(a=>once[a.id]?false:once[a.id]=true);
  return out.filter(a=>{const m=a.id.match(/^t?([lr])[sk]$/);if(!m)return true;if(it.id==="white-dress-cat-32")return false;const g=gv(it.id,a.v);return !(g&&g.ge&&g.ge.k&&!(g.ge[m[1]==="l"?"R":"L"]||[]).length)})}
const isSleeve=id=>/^t?[lr]s$/.test(id);
const gv=(pid,view)=>G.v&&G.v[pid+"-"+view];

/* where a print area sits on one photo: centre and size in editor units, direction, and units per cm.
   Garments use the shape found in the photo and real cm; other products use the fixed frames of sv2-config.js */
/* the two legs of one pair of trousers, row by row: outer edge, inner edge (in photo pixels of clothOf) */
function legsOf(sp){if("legs" in sp)return sp.legs;const C=clothOf(sp),w=C.w,h=C.h,on=(x,y)=>C.d[(y*w+x)*4+C.ch]>127,R=[];let y0=-1,y1=0;
  for(let y=0;y<h;y++){let a=-1,b=-1;for(let x=0;x<w;x++)if(on(x,y)){if(a<0)a=x;b=x}R.push([a,b]);if(b-a>w*.02){if(y0<0)y0=y;y1=y}}
  if(y0<0)return sp.legs=null;const mid=[];for(let y=y0;y<=y1;y++){const [a,b]=R[y],m=(a+b)/2;let g=0,ga=0,s=-1,best=0;for(let x=Math.round(a+(b-a)*.2);x<=a+(b-a)*.8;x++){if(!on(x,y)){if(s<0)s=x;if(x-s+1>best){best=x-s+1;ga=s;g=(s+x)/2}}else s=-1}mid.push(best>1?[y,g,ga,ga+best-1]:null)}
  const gaps=mid.filter(Boolean),few=gaps.length<(y1-y0)*.12;if(few&&!legsIn(it()))return sp.legs=null;/* wide legs that touch are split in the middle */const xs=gaps.map(g=>g[1]).sort((a,b)=>a-b),cx=few?(R[y0][0]+R[y0][1])/2:xs[xs.length>>1],crotch=few?y1+1:gaps[0][0];
  const row=y=>{y=clamp(Math.round(y),y0,y1);const [a,b]=R[y],m=mid[y-y0];return {l:a,r:b,il:m&&y>=crotch?m[2]-1:cx,ir:m&&y>=crotch?m[3]+1:cx}};
  return sp.legs={y0,y1,cx,crotch,row,w,h,wide:Math.max(...R.map(q=>q[1]-q[0]))}}
/* real length of trousers from the waist to the hem, in cm */
function legLen(x,L){const n=x.n+" "+(x.g||""),k=/baby/i.test(n)?.42:/kids|girls|boys/i.test(n)?.7:1,r=(L.y1-L.y0)/L.wide;return k*(/biker/i.test(n)?45:r>1.75?/capri|cropped/i.test(n)?78:100:r>1.2?70:/bikini|swimsuit|tankini/i.test(n)?22:42)}
/* a legging lying flat is narrower than on the leg: the cloth stretches, and the print with it */
const NARROW=11.2,STRETCH=1.35;
function legFrame(id,sp){const L=legsOf(sp);if(!L)return null;const x=it(),home=specs[S.pid+"-"+(x.v.bottom?"bottom":"front")]||sp,HL=home===sp?L:legsOf(home)||L,len=legLen(x,HL),own=!sp.worn||!sp.worn.ge.k,u=own?(L.y1-L.y0)*LW/L.w/len:sp.ge.k*LW,s=LW/L.w,q=u/s,right=id[0]==="l"; /* the left leg is on the right of the picture */
  if(id==="wl"){const y0=len*.1,y1=len*.03,h=len-y0-y1,yc=L.y0+(y0+h/2)*q;let l=1e9,r=0;for(let y=L.y0;y<=L.y1;y+=4){const a=L.row(y);l=Math.min(l,a.l);r=Math.max(r,a.r)}return {x:(l+r)/2*s,y:yc*s,w:(r-l)/q*.98,h,ang:0,u}}
  if(id[1]==="f"){const top=len*.14,bot=len*.05,h=len-top-bot,m=r=>right?(r.ir+r.r)/2:(r.l+r.il)/2,a=L.row(L.y1-(bot+h*.92)*q),b=L.row(L.y1-(bot+h*.08)*q),ax=m(a),bx=m(b);let w=0;for(let i=0;i<=12;i++){const r=L.row(L.y1-(bot+h*i/12)*q);w=Math.max(w,(right?r.r-r.ir:r.il-r.l)/q)}
    return {x:(ax+bx)/2*s,y:(L.y1-(bot+h/2)*q)*s,w:Math.min(w,34),h,ang:-Math.atan2(bx-ax,h*.84*q)*180/Math.PI,u}}
  if(id[1]==="l"){const long=len>60,h=len>60?len*.34:len*.42,yc=L.y1-(long?len*.6:len*.3)*q,a=L.row(yc-h*.4*q),b=L.row(yc+h*.4*q),m=r=>right?(r.ir+r.r)/2:(r.l+r.il)/2,wd=r=>(right?r.r-r.ir:r.il-r.l)/q,ax=m(a),bx=m(b);
    return {x:(ax+bx)/2*s,y:yc*s,w:clamp(Math.min(wd(a),wd(L.row(yc)))*.96,4,26),h,ang:-Math.atan2(bx-ax,h*.8*q)*180/Math.PI,u}}
  const top=len*(len>60?.2:.16),bot=len*.07,ys=[],xe=[],ws=[];for(let i=0;i<=16;i++){const y=L.y1-(bot+(len-top-bot)*i/16)*q,r=L.row(y);ys.push(y);xe.push(right?r.r:r.l);ws.push((right?r.r-r.ir:r.il-r.l)/q)}
  /* wide enough to read from the side: three quarters of a wide leg, nearly all of a narrow one. No longer than the side photo can show */
  const lw=ws.sort((a,b)=>a-b)[5],w=clamp(lw*.92,Math.min(10.4,lw*1.15),13),sd=(window.SVW||[]).find(e=>e.sa&&e.sa.lo&&e.p.concat(e.q||[]).includes(x.id)),h=Math.min(len-top-bot,sd?sd.sa.lo[3]/(w<NARROW?STRETCH:1):1e3);
  const n=ys.length,my=ys.reduce((a,b)=>a+b)/n,mx=xe.reduce((a,b)=>a+b)/n;let sxy=0,syy=0;ys.forEach((y,i)=>{sxy+=(y-my)*(xe[i]-mx);syy+=(y-my)**2});const k=sxy/syy,sg=right?1:-1,off=ys.map((y,i)=>(xe[i]-(mx+k*(y-my)))*sg).sort((a,b)=>a-b)[4];
  return {x:(mx+sg*off-sg*(w/2+Math.min(.6,(lw-w)/2))*q)*s,y:my*s,w,h,ang:-Math.atan(k)*180/Math.PI,u}}
/* the opening of a front photo: l(y) and r(y) are the edges of the two halves, y1 the row where it ends (fractions of the photo).
   Garments worn open have measured edges (sv2-config.js); a zip or a row of buttons keeps a strip of 2 cm free */
const ipol=(q,y)=>{if(y<=q[0][0])return q[0][1];for(let i=1;i<q.length;i++)if(y<=q[i][0]){const a=q[i-1],b=q[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])}return q[q.length-1][1]};
const splitB=x=>!!x&&!x.pcs&&x.t==="top"&&!C.LAPEL.test(x.id)&&(opens(x)||C.BTN.test(x.id));
function openOf(sp){const x=it(),ge=sp.ge;if(!x||x.pcs||sp.at||sp.sa||!ge||!ge.k||!/^(front|top)$/.test(sp.side))return null;const m=ge.cx||.5,q=C.OPENT[sp.worn?sp.worn.id:x.id];
  if(q&&C.OPENT[x.id])return {m,l:y=>ipol(q[0],y),r:y=>ipol(q[1],y),y1:1,wide:1};
  if(!splitB(x))return null;const c=sp.worn?m:m+(C.ZIPX[x.id]||0);return {m,l:()=>c-ge.k,r:()=>c+ge.k,y1:1}}
/* cm from the shoulder to the end of a V neck, a short zip or a placket */
function plk(){const z=C.TOPZ[S.pid];if(!z)return 0;const h=specs[S.pid+"-top"]||specs[S.pid+"-front"];if(!h||!h.ge.k)return 0;const b=h.box||[0,0,1,1];return (b[1]+(b[3]-b[1])*z-h.ge.s)*h.h/h.w/h.ge.k+1.5}
/* what is drawn across the opening is parted: each half moves to its own edge, row by row, and nothing stays between them */
let osp=null;
function part(c,a,F,sp,view,W,H,keep){if(sp.sa){const P=sideKey(a.id)==="ls"&&(sp.ge.R||sp.ge.L);if(!P)return;const t=c.getContext("2d");t.save();t.setTransform(1,0,0,1,0,0);t.globalAlpha=1;t.shadowColor="transparent";t.globalCompositeOperation="destination-in";t.beginPath();for(let i=0;i<P.length;i+=2)t[i?"lineTo":"moveTo"]((P[i]-view[0])/view[2]*W,(P[i+1]-view[1])/view[3]*H);t.fill();t.restore();return}
  const O=!/^(ls|rs|tls|trs|lk|rk)$/.test(a.id)&&a.v!=="back"&&openOf(sp);if(!O)return;const id=a.id,fx=F.x/LW,edge=/^o[lr]$/.test(id),mid=!edge&&!/^([lr][cp]|t[lr]c)$/.test(id)&&Math.abs(fx-O.m)<F.w*F.u/2/LW,PX=f=>(f-view[0])/view[2]*W,g0=edge?gapOf(sp)*sp.ge.k:0;
  osp=osp||document.createElement("canvas");if(osp.width!==W||osp.height!==H){osp.width=W;osp.height=H}const o=osp.getContext("2d");o.clearRect(0,0,W,H);o.drawImage(c,0,0);const t=c.getContext("2d");t.save();t.setTransform(1,0,0,1,0,0);t.globalAlpha=1;t.globalCompositeOperation="source-over";t.shadowColor="transparent";t.clearRect(0,0,W,H);
  const n=Math.max(1,Math.round(H/600)),cm=PX(O.m);for(let y=0;y<H;y+=n){const f=view[1]+(y+n/2)/H*view[3],l=O.l(f),r=O.r(f),L=PX(l),R=PX(r);
    if(edge){const d=id==="ol"?R-PX(O.m+g0):L-PX(O.m-g0);t.drawImage(osp,0,y,W,n,d,y,W,n);continue}
    const dl=mid?L-cm:0,dr=mid?R-cm:0,sl=mid?cm:L,sr=mid?cm:R;
    if(sl>0)t.drawImage(osp,0,y,sl,n,dl,y,sl,n);if(sr<W)t.drawImage(osp,sr,y,W-sr,n,sr+dr,y,W-sr,n)}
  t.restore()}
/* a pin or a button on the opening goes to the nearest edge: how far to move it, in editor units of this photo */
function offGap(o,a,F,Q,sp){const O=a.v!=="back"&&!isSleeve(a.id)&&openOf(sp);if(!O||/^o[lr]$/.test(a.id)||(o.acc&&o.getScaledWidth()/Q.u>F.w*.7))return 0;const p=o.getCenterPoint(),t=((F.ang||0)-(Q.ang||0))*Math.PI/180,k=F.u/Q.u,dx=(p.x-Q.x)*k,dy=(p.y-Q.y)*k,x=F.x+dx*Math.cos(t)-dy*Math.sin(t),y=(F.y+dx*Math.sin(t)+dy*Math.cos(t))/(LW*sp.h/sp.w),w=o.getScaledWidth()*k/2+.3*F.u,l=O.l(y)*LW,r=O.r(y)*LW;if(x+w<l||x-w>r)return 0;return x>=(l+r)/2?r+w-x:l-w-x}
/* half the width, in cm, of an abaya that hangs open: the shadow in the middle of the photo */
function gapOf(sp){const h=specs[S.pid+"-front"]||sp;if("gap" in h)return h.gap;if(C.OPENT[S.pid])return h.gap=2;const Z=clothOf(h),ge=h.ge,cx=Math.round(ge.cx*Z.w),lum=(x,y)=>{const i=(y*Z.w+x)*4;return Z.d[i+3]<128?0:(Z.d[i]+Z.d[i+1]+Z.d[i+2])/3},y0=ge.s*Z.h,y1=ge.y[1]*Z.h,out=[];if(h.mask)return 0;
  for(let q=.25;q<.9;q+=.04){const y=Math.round(y0+(y1-y0)*q),v=[];for(let x=0;x<Z.w;x++){const l=lum(x,y);if(l)v.push(l)}v.sort((a,b)=>a-b);const m=v[v.length>>1]*.8;let a=0,b=0;while(a<40&&lum(cx-a,y)<m)a++;while(b<40&&lum(cx+b,y)<m)b++;out.push((a+b)/2)}
  out.sort((a,b)=>a-b);return h.gap=Math.min(12,out[out.length>>1]/Z.w/ge.k)}
/* the end of a sleeve: found along the arm, so it also fits an arm that is bent */
function cuffOf(sp,K){const c=sp.cuffs=sp.cuffs||{};if(K in c)return c[K];const ge=sp.ge,P=ge[K],C=clothOf(sp),t=(ge[K.toLowerCase()+"a"]||0)*Math.PI/180,pts=[];if(!P||P.length<6)return c[K]=null;
  for(let y=0;y<C.h;y+=2)for(let x=0;x<C.w;x+=2)if(C.d[(y*C.w+x)*4+C.ch]>127&&inPoly(P,x/C.w,y/C.h)){const X=x/C.w*LW,Y=y/C.w*LW;pts.push([-X*Math.sin(t)+Y*Math.cos(t),X*Math.cos(t)+Y*Math.sin(t)])}
  if(pts.length<30)return c[K]=null;const u=ge.k*LW,e=pts.map(p=>p[0]).sort((a,b)=>a-b)[Math.floor(pts.length*.985)],b=pts.filter(p=>p[0]>e-8*u&&p[0]<=e).map(p=>p[1]).sort((a,b)=>a-b),l=b[Math.floor(b.length*.03)],r=b[Math.floor(b.length*.97)],w=clamp((r-l)/u*.94,6,34),h=Math.min(7,w*.8),d=e-(h/2+.8)*u,m=(l+r)/2;
  return c[K]={x:m*Math.cos(t)-d*Math.sin(t),y:m*Math.sin(t)+d*Math.cos(t),w,h,ang:t*180/Math.PI,u}}
/* one cm on the photo of a pair of trousers, shorts or a skirt */
function lowUnit(sp){const x=it(),b=sp.box||[0,0,1,1],H=LW*sp.h/sp.w,L=legsOf(sp),r=(b[3]-b[1])*H/((b[2]-b[0])*LW);return (b[3]-b[1])*H/(L?legLen(x,L):(/kids|girls|boys/i.test(x.n+" "+(x.g||""))?.7:1)*(r>1.4?88:42))}
/* a cropped or scooped back: the neck print goes down and the hem print goes up until they lie on the cloth */
/* photos of the left or right side of a person: the sleeve, the outer leg and the side of a cap have a fixed place there (sp.sa), and keep the size in cm they have on the product */
const handOf=id=>/^t?ls$|^b?lo$|^sd$/.test(id)?"L":/^t?rs$|^b?ro$/.test(id)?"R":"",sideKey=id=>/s$/.test(id)?"ls":/d$/.test(id)?"sd":"lo";
const onSide=(a,sp)=>handOf(a.id)===(sp.rt?"R":"L")&&!!sp.sa[sideKey(a.id)]&&(!sp.lower||sideKey(a.id)==="lo");
function sideFrame(a,sp){const q=sp.sa[sideKey(a.id)],home=specs[S.pid+"-"+a.v]||sp0,H=stdFrame(a,home),u=sp.ge.k*LW,f=q[3]?Math.min(/^b?[lr]o$/.test(a.id)&&H.w<NARROW?STRETCH:1,q[3]/H.h,q[4]?q[4]/H.w:9):1;return {x:q[0]*LW,y:q[1]*LW*sp.h/sp.w,w:H.w,h:H.h,ang:q[2],u:u*f}}
function stdFrame(a,sp){if(sp.sa&&onSide(a,sp))return sideFrame(a,sp);const F=rawFrame(a,sp),d=/^t?bn$/.test(a.id)?1:/^t?bl$/.test(a.id)?-1:0;if(!sp.img)return F;if(/^t?(cc|lc|rc|bu|bf|lg|bd)$/.test(a.id))return onCloth(F,sp,S.pid+a.id);if(!d)return F;const m=sp.seat=sp.seat||{},k=S.pid+a.id;if(!(k in m)){const C=clothOf(sp),q=C.w/LW,on=dy=>{let n=0;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const x=Math.round((F.x+i/8*F.w*F.u)*q),y=Math.round((F.y+dy+j/8*F.h*F.u)*q);if(x>=0&&y>=0&&x<C.w&&y<C.h&&C.d[(y*C.w+x)*4+C.ch]>127)n++}return n/81};
    let best=0,v=on(0);for(let c=.5;v<.97&&c<=44;c+=.5){const t=on(d*c*F.u);if(t>v+.001){v=t;best=c}}m[k]=best?d*(best+.8)*F.u:0}
  F.y+=m[k];return F}
/* a print that would hang over an edge or an opening moves, and then shrinks, until it lies on the cloth */
function onCloth(F,sp,key){const m=sp.seat=sp.seat||{};if(!(key in m)){const C=clothOf(sp),q=C.w/LW,t=(F.ang||0)*Math.PI/180,mid=/lg$/.test(key),bx=sp.box||[0,0,1,1],cx=(bx[0]+bx[2])/2*LW-F.x,cy=(bx[1]+bx[3])/2*LW*sp.h/sp.w-F.y,only=/bd$/.test(key),on=(dy,k,dx)=>{let n=0;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const a=i/8*F.w*F.u*k,b=j/8*F.h*F.u*k,x=Math.round((F.x+(dx||0)+a*Math.cos(t)-b*Math.sin(t))*q),y=Math.round((F.y+dy+a*Math.sin(t)+b*Math.cos(t))*q);if(x>=0&&y>=0&&x<C.w&&y<C.h&&C.d[(y*C.w+x)*4+C.ch]>127)n++}return n/81};
    m[key]=null;/* a corner logo moves towards the middle, a band only gets narrower, the rest go up or down */if(mid){if(on(0,1)<.95)for(let i=1;i<=30;i++)if(on(cy*i/33,1.3,cx*i/33)>.985){m[key]=[cy*i/33,1,cx*i/33];break}}else if(on(0,1)<(/bu$/.test(key)?.86:.72)){const st=F.h*F.u*.06;out:for(let k=1;k>.35;k-=.08)for(let i=0;i<=(only?0:22);i++)for(const d of [-1,1])if(on(d*i*st,k*1.04)>.985){m[key]=[d*i*st,k];break out}}}
  const c=m[key];return c?Object.assign(F,{x:F.x+(c[2]||0),y:F.y+c[0],w:F.w*c[1],h:F.h*c[1]}):F}
/* a set or an overall photographed with its trousers: the row where the legs part, or 0 */
function partRow(sp){if("part" in sp)return sp.part;const C=clothOf(sp),b=sp.box||[0,0,1,1],cx=Math.round((sp.ge&&sp.ge.cx||.5)*C.w),y1=Math.floor(b[3]*C.h),y0=Math.floor((b[1]+(b[3]-b[1])*.35)*C.h),on=(x,y)=>C.d[(y*C.w+x)*4+C.ch]>127;let n=0,f=0;for(let y=y0;y<y1;y++){let o=0;for(let d=-6;d<=6;d++)if(!on(cx+d,y))o++;if(o>1){n++;if(!f)f=y}}return sp.part=n>(y1-y0)*.25?f/C.h:0}
function rawFrame(a,sp){
  /* the back of a leg: seen from behind the left leg is on the left of the picture; the print starts below the pocket */
  if(!it().pcs){if(/^k[lr]$/.test(a.id)){const F=legFrame(a.id==="kl"?"rl":"ll",sp);if(F){const d=6*F.u,t=(F.ang||0)*Math.PI/180;return Object.assign(F,{x:F.x-Math.sin(t)*d,y:F.y+Math.cos(t)*d})}}if(/^b?([lr][lof]|wl)$/.test(a.id)){const F=legFrame(a.id.slice(-2),sp);if(F)return F}}const ge=sp.ge||{},H=LW*sp.h/sp.w,id=a.id.replace(/^t(?=[a-z]{2}$)/,"");
  if(ge.k&&ge.b){const u=ge.k*LW,b=ge.b,s=ge.s*H,cx=ge.cx*LW,end=ge.y[1]*H,deep=ge.d||0;
    const box=(x,y,w,h,ang)=>({x,y,w,h,ang:ang||0,u});
    const avail=t=>Math.max(8,Math.min((end-s)/u,ge.ln||999)-t-(ge.ln?9:6));
    const col=(t,w,h,dx)=>box(cx+(dx||0)*u,s+(t+h/2)*u,w,h);
    /* international print placement for a chest of b cm: the middle of a chest logo is level with the lower armhole, a full front starts below the collar */
    const nar=!ge.L&&/dress|tank|cami|slip|sleeveless/i.test((it()||{}).n||""),wd=nar?.66:S.pid==="tee-m1"?.88:.76, /* no sleeves: the armholes leave less room */lv=(nar?3:0)+Math.min(b*.48+deep*.6,Math.max(b*.56,deep+b*.2)),hood=/hood/i.test((it()||{}).n||""),tip=a.v==="back"&&ge.Q&&ge.Q.h&&!patchH()?(Math.max(...ge.Q.h[0].filter((_,i)=>i%2))*H-s)/u+1.5:0; /* tip: where the hanging hood ends */
    switch(id){
      case"lk":case"rk":{const F=cuffOf(sp,id==="lk"?"R":"L");if(F)return F;break}
      case"hm":case"bh":{const up=sp.worn||id==="bh"?0:(C.HEMUP[S.pid]||0)*H,Z=clothOf(sp),q=Z.w/LW,y0=Math.min(Z.h-1,Math.round((end-up-7*u)*q));let l=-1,r=-1;for(let x=0;x<Z.w;x++)if(Z.d[(y0*Z.w+x)*4+Z.ch]>127){if(l<0)l=x;r=x}if(l<0)break;return box((l+r)/2/q,end-up-7.5*u,clamp((r-l)/q/u*.9,20,110),10)}
      case"ol":case"or":{const gp=gapOf(sp),t=deep+(gp?3:7),h=Math.max(40,(end-s)/u-t-4);return box(cx+(id==="ol"?1:-1)*(gp+4.5)*u,s+(t+h/2)*u,7,h)}
      case"lp":case"rp":{const q=C.OPENT[S.pid],h=specs[S.pid+"-front"]||sp,g=h.ge,m=g.cx||.5,yy=[.28,.42,.56].map(c=>g.s+(g.y[1]-g.s)*c),gp=q?Math.max(...yy.map(y=>Math.max(m-ipol(q[0],y),ipol(q[1],y)-m)))/g.k:3,i=Math.max(6.5,gp+2),o=Math.max(i+9,Math.min(b*.47,24)),w=o-i;return col(b*.3+deep*.3,w,Math.min(w*2.1,avail(b*.3+deep*.3)*.6),(id==="lp"?1:-1)*(i+o)/2)}
      case"nk":return col(deep+1,22,24);
      case"ff":{const pk=ge.Q&&ge.Q.p&&!(C.PARTN[S.pid]||{}).p?(Math.min(...ge.Q.p[0].filter((_,i)=>i%2))*H-s)/u-2.5:99, /* the print stops above the front pocket */hb=ge.Q&&ge.Q.h&&ge.Q.h[0]&&!patchH()?(Math.max(...ge.Q.h[0].filter((_,i)=>i%2))*H-s)/u+1:0,t=Math.max(plk(),hb,hood?b*.13+deep:(nar?4:0)+Math.min(b*.2+deep,Math.max(b*.36,deep+b*.06))),w=Math.min(40,b*wd),h=Math.min(w*1.32,avail(t),pk-t);return col(t,w,h)}
      case"cc":{const h=Math.min(14,b*.27);return col(Math.max(plk(),Math.max(lv,Math.min(b*.33+deep,Math.max(b*.5,deep+b*.18)))-h/2),Math.min(40,b*wd),h)}
      case"lc":case"rc":{const fy=a.v==="front"&&C.FLAP[sp.worn?sp.worn.id.slice(0,5):(it()||{}).id];if(fy){const w=b<45?6.5:8.5;return box(cx+(id==="lc"?1:-1)*b*.265*u,fy*H-(w/2+1.2)*u,w,w)}
        const w=hood?Math.min(14,b*.25):Math.min(13,b*.24);
        if(b>=44&&C.OPENT[S.pid])return col(lv-4.25,8.5,8.5,(id==="lc"?1:-1)*14); /* open front: the logo stays on the cloth beside the opening */
        return col(lv-w/2,w,w,(id==="lc"?1:-1)*b*(nar&&!C.LAPEL.test(S.pid)?.21:C.WIDEC.test(S.pid)?.325:.265))}
      case"bf":{const t=Math.max(tip,b*(hood?.28:.17)+deep), /* below the hanging hood */w=Math.min(40,b*wd);return col(t,w,Math.min(w*1.32,avail(t)))}
      case"bu":return col(Math.max(tip+1,b*(hood?.33:.15)+deep),Math.min(40,b*wd),Math.min(14,b*.27)); /* same size as the centre chest */
      case"bn":return col(deep?deep+3.5:-.5,b>=44?8:5,b>=44?4:2.5);
      case"bl":{const h=8,w=Math.min(20,b*.42),pr=/^b/.test(id)&&partRow(sp);return box(cx,(pr?Math.min(end,pr*H-(6+(C.LOWB[S.pid]||0))*u):end)-(5+h/2)*u,w,h)}
      case"ls":case"rs":{const K=id==="ls"?"R":"L",k=K.toLowerCase(),c=ge[k+"c"];if(!c)break;const long=ge[k+"l"]>34,sw=ge[k+"w"],w=long?clamp(sw*.84,4,14):clamp(sw*.78,5,15),h=long?Math.min(w*2.6,ge[k+"l"]*.62):clamp(ge[k+"l"]*.56,4,10),ang=ge[k+"a"]||0,t=ang*Math.PI/180;
        if(!long)return box(c[0]*LW+(K==="R"?1:-1)*sw*.11*u,c[1]*H+sw*.05*u,w,h,ang*.5); /* short sleeve: middle of the outer side, level with the hem */
        return box(c[0]*LW-Math.sin(t)*(h/2-4)*u,c[1]*H+Math.cos(t)*(h/2-4)*u,w,h,ang)}}}
  const b=sp.box||[0,0,1,1],bw=(b[2]-b[0])*LW,bh=(b[3]-b[1])*H,w=(a.r[2]-a.r[0])*bw,h=(a.r[3]-a.r[1])*bh,u=/^(bp|kq|kw)$/.test(a.id)&&rules(it())===C.T.denim?lowUnit(sp):Math.max(w/a.cm[0],h/a.cm[1]);
  /* bags with handles, pairs, scarves: the print sits on the plain part found in the photo */
  if(ge.r&&!a.fx&&/^(ff|lg)$/.test(a.id)){const R=ge.r,rw=(R[2]-R[0])*LW,rh=(R[3]-R[1])*H,m=a.id==="lg"?.45:.94,k=Math.min(1,rw*m/w,rh*m/h);return {x:(R[0]+R[2])/2*LW,y:(R[1]+R[3])/2*H,w:w*k/u,h:h*k/u,ang:0,u}}
  return {x:b[0]*LW+(a.r[0]+a.r[2])/2*bw,y:b[1]*H+(a.r[1]+a.r[3])/2*bh,w:w/u,h:h/u,ang:a.ang||0,u}}

/* the frame as the designer left it: S.fr[area]={dx,dy,w,h} in cm, measured from the standard place, so the product, the model and the order all agree */
function frame(a,sp){const F=stdFrame(a,sp),c=S.fr&&S.fr[a.id];if(!c)return F;const t=(F.ang||0)*Math.PI/180;
  return Object.assign({},F,{x:F.x+(c.dx*Math.cos(t)-c.dy*Math.sin(t))*F.u,y:F.y+(c.dx*Math.sin(t)+c.dy*Math.cos(t))*F.u,w:c.w,h:c.h})}

/* ---------- state ---------- */
const blank=()=>({step:0,sub:0,pid:"",mat:"",col:"#FFFFFF",colN:"White",parts:null,aop:null,belt:null,design:{},fr:{},emb:{},meth:{},area:"",view:"front",shot:"",tool:"des",tab:"g",cat:"",lab:{type:"printed",brand:"",line:"Made in Egypt",bg:"#1C1B1A",fg:"#FFFFFF",tag:false,tagBg:"#FFFFFF",tagFg:"#1C1B1A",tagText:"",qr:true,care:true},pack:"",box:{col:"#FFFFFF",pat:"",size:50,art:"",up:"",mode:"",own:"",fit:"cover",all:false,text:null,line:"",fg:"#1C1B1A",font:"Instrument Sans"},sizes:{},slist:"",reg:"eu",alen:"",mine:null,refs:[],names:"",order:{kind:"sample",where:"egypt",notes:""},nav:{c:-1,s:-1,q:"",g:""},name:"My design"});
let S=blank();
/* a product named after a colour opens in that colour */
function startCol(){const c=C.COL.find(q=>q[0]===P[S.pid].it.dc);if(c){S.colN=c[0];S.col=c[1]}}
try{const j=JSON.parse(localStorage.getItem(LS)||"null");if(j&&j.pid&&P[j.pid])S=Object.assign(blank(),j)}catch(e){}
/* opening the Studio always starts a NEW design. What was there before goes to My Designs, with its picture. Only a reload or Back keeps the place */
const THK="pt_sv3_pic",OLD=[];
const hasWork=s=>!!(s&&s.pid&&(Object.values(s.design||{}).some(l=>l&&l.length)||s.aop||s.parts||(s.refs||[]).length||s.lab&&s.lab.brand||s.box&&(s.box.text||s.box.own||s.box.up||s.box.art||s.box.pat)||String(s.col||"").toUpperCase()!=="#FFFFFF"||Object.values(s.sizes||{}).some(Number)));
function toLib(s,pic){if(!hasWork(s)||!P[s.pid])return false;let l=[];try{l=JSON.parse(localStorage.getItem(LIB)||"[]")}catch(e){}const e=JSON.parse(JSON.stringify(s));e.pic=pic||s.pic||((s.pics||[])[0]||[])[1]||"";delete e.pics;e.id=e.id||e.cid||"d"+Date.now()+Math.random().toString(36).slice(2,5);e.saved=(d=>new Date(d-d.getTimezoneOffset()*6e4))(new Date()).toISOString().slice(0,16);const i=l.findIndex(d=>d.id===e.id||e.cid&&d.cid===e.cid);if(i>=0){e.pic=e.pic||l[i].pic;l.splice(i,1)}l.unshift(e);
  for(l=l.slice(0,30);l.length;l.pop())try{localStorage.setItem(LIB,JSON.stringify(l));return true}catch(x){if(l.length<2)return false}return false}
const ADK="pt_sv3_add",addOf=()=>{try{const m=JSON.parse(localStorage.getItem(ADK)||"null");return m&&Date.now()-m.t<6*36e5&&JSON.parse(localStorage.getItem("pt_sv3_cart")||"[]").length?m:null}catch(e){return null}};
const picNow=()=>{try{const q=JSON.parse(localStorage.getItem(THK)||"null");return q&&q.p===S.pid?q.s:""}catch(e){return ""}};
(function(){const u=new URLSearchParams(location.search),n=performance.getEntriesByType&&performance.getEntriesByType("navigation")[0];if(u.get("back")||window.PT_RET||n&&n.type==="reload"||S.pid&&!u.get("p"))return;
  /* one more product for the same order: the products before it stay in the order, with the same delivery and label */
  const m=u.get("p")&&addOf();if(m){S=blank();Object.assign(S.order,m.order);Object.assign(S.lab,m.lab);return}
  try{JSON.parse(localStorage.getItem("pt_sv3_cart")||"[]").forEach(c=>{if(c.cid!==S.cid&&toLib(c))OLD.push(1)});localStorage.removeItem("pt_sv3_cart")}catch(e){}
  if(toLib(S,picNow()))OLD.push(1);try{localStorage.removeItem(THK)}catch(e){}S=blank()})();
/* a sign that the client is still here, for the case that the page is loaded again under them */
const stillHere=on=>{try{on?localStorage.setItem("pt-st-on",Date.now()):localStorage.removeItem("pt-st-on")}catch(e){}};
setInterval(()=>{if(S.pid&&S.step>0&&!stillHere.off)stillHere(1)},4000);
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[href]");if(a&&!/^#/.test(a.getAttribute("href"))&&a.target!=="_blank"){stillHere.off=1;stillHere()}},true);
window.addEventListener("pageshow",()=>{stillHere.off=0});
setTimeout(cleanSizes)
const url=new URLSearchParams(location.search);
if(url.get("p")){const q=url.get("p");const id=P[q]?q:P["tee-"+q]?"tee-"+q:"";if(id&&id!==S.pid){const o=S;S=blank();S.order=o.order;S.lab=o.pid?S.lab:o.lab;S.pid=id;startCol();S.step=1;const p=P[id];S.nav={c:p.ci,s:p.si,q:"",g:""}}else if(id&&!S.step)S.step=1}
if(url.get("order"))try{const l=JSON.parse(localStorage.getItem("pt_sv3_cart")||"[]").filter(d=>P[d.pid]),c=l[l.length-1];if(c)S=Object.assign(blank(),c,{step:3,sub:9});localStorage.removeItem(ADK)}catch(e){}
if(url.get("back")&&!S.pid)try{const l=JSON.parse(localStorage.getItem(LIB)||"[]").find(d=>P[d.pid]);if(l)S=Object.assign(blank(),l,{step:1})}catch(e){}
if(url.get("c")){/* a category is chosen on the page Design Your Own */S.step=0}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
const it=()=>S.pid?P[S.pid].it:null;
let toastT;function toast(m){const t=$("#sv-toast");t.textContent=m;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),2600)}
/* uploads stay in this browser (IndexedDB): the design keeps only their key */
const UP=(function(){const mem={};let db;const open=()=>db||(db=new Promise((a,b)=>{const r=indexedDB.open("pt_studio",1);r.onupgradeneeded=()=>r.result.createObjectStore("up");r.onsuccess=()=>a(r.result);r.onerror=()=>b(r.error)}));
  return {put:async(k,v)=>{mem[k]=v;try{const d=await open();d.transaction("up","readwrite").objectStore("up").put(v,k)}catch(e){}},get:async k=>{if(mem[k])return mem[k];try{const d=await open();return mem[k]=await new Promise((a,b)=>{const r=d.transaction("up").objectStore("up").get(k);r.onsuccess=()=>a(r.result||"");r.onerror=()=>b(r.error)})}catch(e){return ""}}}})();

/* ---------- prices (sample numbers from prices.js; the admin portal replaces them) ---------- */
const BR=PR.breaks||[1,12,50,100,250,500,1000];
const bi=q=>{let i=0;BR.forEach((b,k)=>{if(q>=b)i=k});return i};
const money=v=>window.PTC?PTC.money(v):("EGP "+Math.round(v).toLocaleString());
function baseFor(x){const t=rules(x),b=PR.sv2||{};const k=x.tee?(x.pq?"polo":/long/i.test(x.n)?"long":"tee"):(isLong(x)?"long-garment":x.t);return b[k]||b.top||[400,300,220,190,170,155,145]}
function unit(q){const x=it();if(!x)return 0;const i=bi(q);let p=baseFor(x)[i];const fd=(PR.fabric||{})[S.mat];if(fd)p+=fd;
  const small=q<50?(PR.methodSmall||1.6):1;usedAreas().forEach(a=>{const m=S.meth[a]||defMeth(a);p+=((PR.method||{})[m]||(PR.method2||{})[m]||35)*small*(/(ff|bf)$/.test(a)?1:.6)});
  Object.values(S.design).forEach(a=>(a||[]).forEach(o=>{if(o.acc)p+=((PR.acc||{})[(ACC.by[o.acc[0]]||[])[5]]||40)*(q<50?1.3:1)}));
  if(S.aop)p+=((PR.method||{})["all-over"]||130)*small;
  if(rules(x).lab&&S.lab.type!=="none")p+=(PR.label||{})["label-"+S.lab.type]||6;if(S.lab.tag)p+=(PR.hangtag||5)+(S.lab.qr?(PR.qr||1):0);
  if(S.pack)p+=(PR.pack2||{})[S.pack]||(TSH()?0:8);return p}
const totalQty=()=>Object.values(S.sizes).reduce((a,b)=>a+(+b||0),0);
const priceChip=()=>price();

/* ---------- header, price, moving between steps ---------- */
function steps(){$("#sv-steps").innerHTML=STEPS.map((s,i)=>`<button type="button" class="${i===S.step?"on":i<S.step?"done":i===S.step+1&&S.pid?"nx":""}" data-go="${i}" ${i>0&&!S.pid?"disabled":""} ${i===S.step?'aria-current="step"':""}><i data-noi18n>${i<S.step?"✓":i+1}</i>${esc(T(s))}</button>`).join("");
  $("#sv-hd").textContent=S.step===0?"":S.step===1?T(it().n):T(STEPS[S.step]);
  const u=$("#sv-undo"),r=$("#sv-redo"),s=$("#sv-save"),h=$("#sv-share"),b=$("#sv-back"),n=$("#sv-next");u.hidden=r.hidden=S.step!==1;s.hidden=!S.pid||S.step===0;h.hidden=S.step!==2;b.hidden=depth()<1;$("#sv-new").hidden=S.step===0||!TEE();
  n.hidden=S.step===0||S.step===3;n.innerHTML=nextTo(S.step===1?"Preview":"Order");undoState()}
/* every main button says where it goes */
const nextTo=k=>`<span>${esc(T("Next"))}: ${esc(T(k))}</span><svg class="go" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function foot(){const f=$("#sv-foot"),x=it();f.hidden=!(S.step===0&&x)&&S.step!==3;if(f.hidden){f.innerHTML="";return}
  const l=S.step===3?subs():[],last=S.step===3&&S.sub>=l.length-1,to=S.step===3&&!last?SUBN[l[S.sub+1]]:"";
  f.innerHTML=`<div class="sv-fsum"${last?" hidden":""}><b data-noi18n>${esc(T(x.n))}</b><small>${S.step===3?`${esc(T("From"))} <span data-noi18n>${esc(money(unit(totalQty()||1)))}</span> ${esc(T("per piece"))}`:esc(T(P[S.pid].sub))}</small></div><button type="button" class="sv-btn" data-act="${S.step===0?"next":last?"send":"nextsub"}">${to?nextTo(to):esc(T(S.step===0?"Design this product":"Send my order"))}</button>`;
  if(S.step===3)f.insertAdjacentHTML("afterbegin",`<button type="button" class="sv-btn ghost" data-act="back">${esc(T("Back"))}</button>`)}
function depth(){return S.step>0?2+S.step+(S.step===3?S.sub:0):(S.nav.q?1:0)+(S.nav.c>=0?1:0)+(S.nav.s>=0?1:0)}
/* where the Studio opened (one product from another page, or a saved design): one Back from there returns to that page */
const direct=!!(url.get("p")&&S.pid),hb=depth(),hd=()=>Math.max(0,depth()-hb);
let popping=false,at=(history.state&&history.state.i)||0;/* at: place in the browser's history, to tell Back from Forward */
function syncHist(){if(popping)return;const cur=(history.state&&history.state.sv)||0,t=hd();
  if(t>cur){for(let i=cur+1;i<=t;i++)history.pushState({sv:i,i:++at},"")}else if(t<cur)history.replaceState({sv:t,i:at},"")}
const top0=()=>window.scrollTo({top:0,behavior:"instant"});
function backOne(){if(S.step===3&&S.sub>0){S.sub--;save();render();top0();return true}if(S.step>0){go(S.step-1);return true}
  const n=S.nav;if(n.q)n.q="";else if(n.s>=0){n.s=-1;n.g=""}else if(n.c>=0){n.c=-1}else return false;
  save();rProduct();steps();top0();return true}
const leave=()=>{stillHere.off=1;stillHere();return window.PT_leave?window.PT_leave():history.back()};
function uiBack(){if(history.state&&history.state.sv>0)history.back();else if(!depth()||direct&&depth()===hb)leave();else backOne()}
window.PT_BACK=uiBack;
window.addEventListener("popstate",()=>{const st=history.state||{},to=st.sv||0,fwd=(st.i||0)>at;at=st.i||0;
  if(!fwd){if(!hd()){stillHere.off=1;stillHere();history.back();return}popping=true;if(to<hd()){while(hd()>to&&backOne());}else backOne();popping=false}
  history.replaceState({sv:hd(),i:at},"")});
function go(n){if(n>0&&!S.pid)return;if(S.step===1)keepView();S.step=clamp(n,0,3);if(S.step===3)S.sub=0;save();render();top0()}

/* ---------- step 1: product (category > subcategory > product) ---------- */
function rProduct(){
  const v=$("#sv-v0"),n=S.nav;
  const crumbs=[`<button type="button" data-nav="home">${esc(T("All categories"))}</button>`];
  if(n.c>=0)crumbs.push(`<button type="button" data-nav="cat">${esc(T(D.cats[n.c].n))}</button>`);
  if(n.c>=0&&n.s>=0)crumbs.push(`<span>${esc(T(D.cats[n.c].subs[n.s].n))}</span>`);
  let body="";
  if(n.q){const q=n.q.toLowerCase();const hits=Object.keys(P).filter(id=>{const p=P[id];return (p.it.n+" "+T(p.it.n)+" "+p.sub+" "+T(p.sub)).toLowerCase().includes(q)});
    const cats=[...new Set(hits.map(id=>P[id].cat))];Promise.all(cats.map(loadThumbs)).then(()=>{if(S.nav.q===n.q)paintThumbs()});
    body=`<p class="sv-count">${esc(T("{0} products found").replace("{0}",hits.length))}</p>`+grid(hits.slice(0,120))}
  else if(n.c<0){body=`<div class="sv-cats">${D.cats.map((c,i)=>{const cnt=c.subs.reduce((a,s)=>a+s.items.length,0);const ids=c.subs.map(s=>s.items[0].id).concat(c.subs.flatMap(s=>s.items.slice(2,4).map(i=>i.id))).slice(0,4);
      return `<button type="button" class="sv-cat" data-c="${i}"><span class="sv-mos">${ids.map(id=>`<img alt="" data-th="${id}" width="140" height="140">`).join("")}</span><b>${esc(T(c.n))}</b><small>${esc(T("{0} subcategories · {1} products").replace("{0}",c.subs.length).replace("{1}",cnt))}</small></button>`}).join("")}</div>`;
    D.cats.forEach(c=>loadThumbs(c.n).then(paintThumbs))}
  else if(n.s<0){const c=D.cats[n.c];body=`<div class="sv-subs">${c.subs.map((s,i)=>`<button type="button" class="sv-sub" data-s="${i}"><img alt="" data-th="${s.items[0].id}" width="200" height="200"><b>${esc(T(s.n))}</b><small>${esc(T("{0} products").replace("{0}",s.items.length))}</small></button>`).join("")}</div>`;loadThumbs(c.n).then(paintThumbs)}
  else{const s=D.cats[n.c].subs[n.s];const gs=[...new Set(s.items.map(x=>x.g).filter(Boolean))];
    const ids=s.items.filter(x=>!n.g||x.g===n.g).map(x=>x.id);
    body=(gs.length>1?`<div class="sv-gf" role="group" aria-label="${esc(T("Filter"))}">${["",...gs].map(g=>`<button type="button" data-g="${g}" class="${n.g===g?"on":""}">${esc(T(g||"All"))}</button>`).join("")}</div>`:"")+grid(ids);loadThumbs(D.cats[n.c].n).then(paintThumbs)}
  const sel=it();
  v.innerHTML=`<div class="sv-pick"><div class="sv-pmain"><h1>${esc(T("What do you want to make?"))}</h1><p class="sv-lead">${esc(T("Pick a category, then a product. Then you design it."))}</p>
    ${cart().length&&!(S.cid&&S.pid)?`<div class="oc"><span>${esc(T("Products in your order"))}: <b data-noi18n>${cart().length}</b></span><button type="button" class="sv-btn ghost" data-act="seecart">${esc(T("See my order"))}</button></div>`:""}<div class="sv-search"><input type="search" id="sv-q" value="${esc(n.q)}" placeholder="${esc(T("Search all products, e.g. hoodie, abaya, mug"))}" aria-label="${esc(T("Search all products"))}"></div>
    <nav class="sv-crumbs" aria-label="${esc(T("Where you are"))}">${crumbs.join('<span aria-hidden="true">/</span>')}</nav>${body}</div>
    <aside class="sv-pside" aria-live="polite">${sel?pcard(sel):`<div class="sv-pempty"><b>${esc(T("How it works"))}</b><ol><li>${esc(T("Choose the product"))}</li><li>${esc(T("Add your design, pattern or name"))}</li><li>${esc(T("See it on the product and zoom in"))}</li><li>${esc(T("Choose labels, packaging and sizes, then order"))}</li></ol><p>${esc(T("Order from 1 piece. Samples in 5 to 14 days."))}</p></div>`}</aside></div>`;
  paintThumbs();if(sel)paintSide();foot();syncHist();
}
function grid(ids){return `<div class="sv-grid">${ids.map(id=>{const p=P[id],x=p.it,ar=areasOf(x).length;return `<button type="button" class="sv-it${id===S.pid?" on":""}" data-id="${id}" aria-pressed="${id===S.pid}"><img alt="" data-th="${id}" width="220" height="220" loading="lazy"><b>${esc(T(x.n))}</b><small>${x.g?esc(T(x.g))+" · ":""}${esc(x.pcs?manyPcs(x)?T("{0} pieces in the set").replace("{0}",pcsOf(x).length):T("Open flat"):T(x.v.back?"Front and back":"Front"))} · ${esc(T("{0} print areas").replace("{0}",ar))}</small></button>`}).join("")}</div>`}
function paintThumbs(){$$("img[data-th]").forEach(im=>{const s=thumb(im.dataset.th);if(s&&im.getAttribute("src")!==s)im.src=s})}
function pcard(x){const p=P[S.pid],ar=areasOf(x),r=rules(x);
  return `<div class="sv-pcard"><div class="sv-pviews">${viewsOf(x).filter(q=>!isSleeve(q[0])).map(([k,l])=>`<figure><img alt="${esc(T(x.n))}" data-sv="${S.pid}-${k}" width="300" height="300"><figcaption>${esc(T(l))}</figcaption></figure>`).join("")}</div>
   <h2 data-noi18n>${esc(T(x.n))}</h2><p class="sv-meta">${esc(T(p.cat))} · ${esc(T(p.sub))}${x.g?" · "+esc(T(x.g)):""}</p>
   <dl>${beltOn()?`<dt>${esc(T("Belt"))}</dt><dd>${beltTxt()}</dd>`:""}<dt>${esc(T("Print areas"))}</dt><dd>${[...new Set(ar.map(a=>esc(T(a.l))))].join(window.PT_lang&&PT_lang()==="ar"?"، ":", ")}</dd><dt>${esc(T("Decoration"))}</dt><dd>${r.meth.slice(0,5).map(m=>esc(T(C.M[m][0]))).join(window.PT_lang&&PT_lang()==="ar"?"، ":", ")}</dd><dt>${esc(T("Colours"))}</dt><dd>${esc(T(canRecolour(x)?"Any colour (white template)":"As shown in the photo"))}</dd>${fitOf(x)?`<dt>${esc(FT("Sizes"))}</dt><dd>${esc(FT(rangeOf(x)))} <button type="button" class="sv-link" data-fit="find">${esc(FT(S.mine?"Find another size":"Find my size"))}</button>${S.mine?`<b class="sv-mys">${FF("Your choice: {0}",esc(mineTxt()))}</b>`:""}</dd>`:""}</dl>
   <button type="button" class="sv-btn wide" data-act="next">${esc(T("Design this product"))}</button></div>`}

/* ---------- the picture: photo + colour + pattern + print ---------- */
const imgCache=new Map();
function img(src){if(!src)return Promise.resolve(null);if(imgCache.has(src))return imgCache.get(src);const p=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});imgCache.set(src,p);if(imgCache.size>60)imgCache.delete(imgCache.keys().next().value);return p}
/* one photo with everything the renderer needs. side = whose print goes on it */
const specs={},TK=1.18;
/* a long garment is about 145 cm from the shoulder to the hem; sizes measured from its chest alone come out too long */
function longFix(x,ge,wn){if(x.id==="tee-m1"&&ge.k){const o=Object.assign({},ge),f=wn?TK*1.14:TK;["b","d","lw","ll","rw","rl"].forEach(k=>{if(o[k])o[k]=o[k]/f});o.k=ge.k*f;return o}/* the photo of the T-shirt is longer than a real one: this factor gives a print its real look on the body */const r=G.v[x.id+"-front"],g=r&&r.ge;if(!g||!g.b||!g.k||!g.y||!ge.b)return ge;const len=(g.y[1]-g.s)/g.k;if(len<150)return ge;const f=len/145,o=Object.assign({},ge);["b","d","lw","ll","rw","rl"].forEach(k=>{if(o[k])o[k]=o[k]/f});o.k=ge.k*f;return o}
/* half-long sleeves measured differently left and right: both get the same length, so both prints look alike */
function evenArms(e){if(!e||!e.ll||!e.rl||(e.ll>34)===(e.rl>34))return e;const l=(e.ll+e.rl)/2,w=((e.lw||0)+(e.rw||0))/2;return Object.assign({},e,{ll:l,rl:l},e.lw&&e.rw?{lw:w,rw:w}:{})}
async function spec(view){const id=S.pid+"-"+view;if(specs[id])return specs[id];const x=it(),src=await photoOf(x.id,view);const im=await img(src);if(!im)return null;
  const g=gv(x.id,view)||{};specs[id]={key:id,img:cleanEdge(im,C.FILL[x.id]),w:im.naturalWidth,h:im.naturalHeight,flat:true,ge:g.ge&&g.ge.k?g.ge:Object.assign(flatGe(x,view,im),g.ge||{}),box:x.v[view],side:view};const q=specs[id];q.ge=evenArms(longFix(x,q.ge));if(view==="bottom"||x.t==="bottom"&&view==="front"){const L=legsOf(q);if(L)q.ge=Object.assign({},q.ge,{k:(L.y1-L.y0)/L.w/legLen(x,L)})}
  /* the full set: its two pieces, at the place they have in this photo (legs.py) */
  if(view==="front"&&isSet(x)&&q.ge.pl){const [a,b]=await Promise.all([spec("top"),spec("bottom")]);if(a&&b)q.set=[[b,q.ge.pl.slice(3)],[a,q.ge.pl.slice(0,3)]]}return q}
function flatGe(x,view,im,b){b=b||x.v[view];const as=areasOf(x),a=as.find(q=>q.v===view)||as[0];const u=a?((a.r[2]-a.r[0])*(b[2]-b[0]))/a.cm[0]:1/60;return {k:u,cx:(b[0]+b[2])/2,s:b[1]}}
/* a photo on a person or in use. A set has a second mask for its lower piece (low) */
/* the right side is the photo of the left side, mirrored */
const flip=im=>{if(!im)return im;const c=document.createElement("canvas"),w=c.width=c.naturalWidth=im.naturalWidth,h=c.height=c.naturalHeight=im.naturalHeight,g=c.getContext("2d");g.translate(w,0);g.scale(-1,1);g.drawImage(im,0,0);return c};
const flipBox=b=>[1-b[2],b[1],1-b[0],b[3]],flipPts=p=>p&&p.map((v,i)=>i%2?v:+(1-v).toFixed(4));
function mirrored(w){const g=w.ge,o=Object.assign({},w,{id:w.id+"r",rt:1,l:"Right side",box:flipBox(w.box),sa:{},ge:Object.assign({},g,{cx:1-g.cx})});if(w.bx)o.bx=flipBox(w.bx);if(g.R){o.ge.L=flipPts(g.R);o.ge.la=-g.ra;delete o.ge.R;delete o.ge.ra}if(g.Q)o.ge.Q={};if(g.Q)Object.keys(g.Q).forEach(k=>{o.ge.Q[k]=g.Q[k].map(flipPts)});
  Object.keys(w.sa).forEach(k=>{const q=w.sa[k].slice();q[0]=1-q[0];q[2]=-q[2];o.sa[k]=q});return o}
async function wornSpec(w){const x=it();/* a set worn by the model, on a product that has one picture only */if(w.side==="top"&&!x.v.top&&!x.pcs)w=Object.assign({},w,{side:"front"});const id="w:"+w.id+x.id;if(specs[id])return specs[id];const src=w.rt?w.id.slice(0,-1):w.id,at=(k,o,n)=>PACK.get(w.f,src+k,o,n).then(img).then(q=>w.rt?flip(q):q);const [im,mk,mb]=await Promise.all([at("",w.o,w.n),at(":m",w.mo,w.mn),w.bn?at(":b",w.bo,w.bn):null]);if(!im||!mk)return null;
  const g=w.ge.k?Object.assign({},w.ge):Object.assign(flatGe(x,w.side,im,w.box),w.ge),pg=(gv(x.id,w.side)||{}).ge||{};if(w.ge.k&&pg.b)["b","p","ln","lw","ll","rw","rl"].forEach(k=>{if(pg[k]&&(g[k]||k==="p"||k==="ln"))g[k]=pg[k]}); /* print areas keep the size, in cm, that they have on the product */
  const q={key:id,img:im,mask:mk,w:im.naturalWidth,h:im.naturalHeight,flat:false,ge:w.ge.k?evenArms(longFix(x,g,1)):g,box:w.box,side:w.side,worn:w};if(w.sa){q.sa=w.sa;q.rt=w.rt;await Promise.all([...new Set(areaList().filter(a=>onSide(a,q)).map(a=>a.v))].map(v=>spec(v)))}if(w.r){q.at=w.r;await spec(w.side);if(x.pcs)await Promise.all(pcsOf(x).map(p=>spec(p[0])));const a=areaById("ff");if(a)q.ge.k=usedAt(a,q,specs[x.id+"-"+w.side]||q)[0].u/LW}
  if(mb)q.low=Object.assign({},q,{key:id+":b",mask:mb,ge:{k:g.k,cx:g.cx,s:w.bx[1]},box:w.bx,side:w.side==="top"?"bottom":"-",low:null,lower:1});return specs[id]=q}
/* trim the soft halo of a cut-out by one pixel, so colour never shows outside the product */
function cleanEdge(im,fill){const w=im.naturalWidth,h=im.naturalHeight,c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");g.drawImage(im,0,0);if(fill){g.globalCompositeOperation="destination-over";g.fillStyle="#F5F7F9";g.beginPath();fill.forEach((q,i)=>g[i?"lineTo":"moveTo"](q[0]*w,q[1]*h));g.fill();g.globalCompositeOperation="source-over"}const d=g.getImageData(0,0,w,h),p=d.data,n=w*h,a=new Uint8Array(n);for(let i=0;i<n;i++)a[i]=p[i*4+3];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!a[i])continue;const m=Math.min(a[i],x?a[i-1]:0,x<w-1?a[i+1]:0,y?a[i-w]:0,y<h-1?a[i+w]:0);p[i*4+3]=m<128?Math.max(0,(m-70)*2.2):Math.min(255,m<235?128+(m-128)*1.18:255)}
  g.putImageData(d,0,0);return c}
/* all-over print: S.aop={key,cm,sleeves,body,cuts:{cut:pattern key, or "" for plain}}; pictures of the patterns in use: AI[key]={img,key} */
const AI={};let aopImg=null;
/* the front is one piece of cloth, unless the garment opens all the way down (zip, buttons, open abaya): then it is sewn from two halves */
const opens=x=>{const n=x.n;if(/quarter|half zip|sweatshirt|sweater|t-shirt|polo|pullover|tunic|dress|smock/i.test(n)&&!/shirt.*dress|smock coat|button front/i.test(n))return false;if(/t-shirt|sweatshirt/i.test(n))return false;if(/shirts-/.test(x.id))return !/wrap|peplum|peasant|off shoulder|blouse|tunic/i.test(n);
  return /zip|jacket|coat|blazer|waistcoat|vest|gilet|windbreaker|open|cycling|robe|kimono|burnous|coverall|boiler|button|formal shirt|work shirt|safety shirt|service shirt|uniform shirt|staff shirt|pilot shirt|security shirt|shirt.*dress|corporate|hi vis long|basic zip/i.test(n)};
const CUTS=[["f","Front"],["fr","Front right"],["fl","Front left"],["bk","Back side"],["rs","Right sleeve"],["ls","Left sleeve"],["h","Hood"],["p","Front pocket"],["r","Cuffs and bottom band"],["rg","Right leg"],["lg","Left leg"],["bt","Lower piece"]];
const cutsOf=x=>{if(!x||!canAop(x))return [];if(x.pcs)return manyPcs(x)?pcsOf(x).map(([v,l])=>[v,l]):[];const set=isSet(x),pants=x.t==="bottom",g=gv(x.id,set&&x.v.top?"top":"front"),e=(g&&g.ge)||{},legs=legsIn(x);
  if(pants)return CUTS.filter(([k])=>legs?k==="rg"||k==="lg":x.v.back&&(k==="f"||k==="bk"));
  if(!e.k||!e.b)return set?CUTS.filter(([k])=>k==="f"||(legs?k==="rg"||k==="lg":k==="bt"&&x.v.bottom)):x.v.back?CUTS.filter(([k])=>k==="f"||k==="bk"):[];
  const Q=e.Q||{},two=opens(x),arm=K=>e[K]&&e[K].length>5;return CUTS.filter(([k])=>k==="f"?!two:k==="fr"||k==="fl"?two:k==="bk"?x.v.back:k==="rs"?arm("L"):k==="ls"?arm("R"):/^[hpr]$/.test(k)?Q[k]&&!(k==="p"&&e.lp):k==="bt"?set&&x.v.bottom&&!legs||e.lp:set&&legs).map(c=>c[0]==="bt"&&e.lp?["bt","Leggings"]:/^[hpr]$/.test(c[0])&&C.PARTN[x.id]?[c[0],partName(x,c[0],c[1])]:c)};
/* the photo on which a cut is seen best */
const cutView=(x,k)=>x.pcs?k:k==="bk"?"back":isSet(x)?/^(rg|lg|bt)$/.test(k)&&x.v.bottom?"bottom":x.v.top?"top":"front":"front";
const cutKey=k=>{const a=S.aop;if(!a)return "";if(a.cuts){const c=a.cuts;if(k in c)return c[k];if(k==="f")return c.fl||c.fr||"";if((k==="fr"||k==="fl")&&"f" in c)return c.f}return (k==="ls"||k==="rs"?a.sleeves!==false:a.body!==false)?a.key:""};
const aopKeys=()=>{if(!S.aop)return [];const l=cutsOf(it());return [...new Set((l.length?l.map(c=>cutKey(c[0])):[]).concat(S.aop.key).filter(Boolean))]};
async function readyAop(){await readyBelt().catch(()=>{});if(!S.aop){aopImg=null;return}await Promise.all(aopKeys().map(async k=>{if(AI[k])return;const t=await img(await DES.thumb(k).catch(()=>""));if(t&&!AI[k])AI[k]={img:t,key:"t:"+k};const full=DES.full(k).then(img).then(f=>{if(f){AI[k]={img:f,key:k};redraw()}}).catch(()=>{});if(!AI[k])await full}));if(S.aop)aopImg=(AI[S.aop.key]||{}).img||null}
/* the panels of one photo: on a front photo the right sleeve is on the left of the picture, on a back photo it is the other way round */
/* a burkini shown whole in one photo: the leggings are the part that is the front pocket on a hoodie */
const onePiece=x=>{const g=gv(x.id,"front");return !!(g&&g.ge&&g.ge.lp)};
/* the lower piece of a set: a motif is as big on it as on the top, judged by how the two pieces sit in the photo of the full set */
function lowScale(x){const f=gv(x.id,"front"),t=specs[x.id+"-top"]||gv(x.id,"top"),b=specs[x.id+"-bottom"],p=f&&f.ge&&f.ge.pl,k=t&&t.ge&&t.ge.k;return p&&k&&b&&b.ge.k&&p[3]?k*p[0]/p[3]/b.ge.k:1}
function aopLook(sd,low,sp){const x=it(),sa=sp&&sp.sa?sp.rt?"R":"L":"",pc=x.pcs&&(pcsOf(x).some(p=>p[0]===sd)?sd:"front"),back=sd==="back",pants=low||sd==="bottom"||x.t==="bottom",P=pc?{L:pc,R:pc,a:pc,b:pc}:sa?pants?legsIn(x)?{a:sa==="L"?"lg":"rg",b:sa==="L"?"lg":"rg"}:isSet(x)?{a:"bt",b:"bt"}:{a:"f",b:"f"}:sa==="L"?{R:"ls",a:"fl",b:"bk",h:"h",r:"r"}:{L:"rs",a:"bk",b:"fr",h:"h",r:"r"}:pants?legsIn(x)?{a:back?"lg":"rg",b:back?"rg":"lg"}:isSet(x)?{a:"bt",b:"bt"}:{a:back?"bk":"f",b:back?"bk":"f"}:{L:back?"ls":"rs",R:back?"rs":"ls",a:back?"bk":"fr",b:back?"bk":"fl",h:"h",p:onePiece(x)?"bt":"p",r:"r"},by={};Object.keys(P).forEach(k=>{const q=cutKey(P[k]);if(q&&AI[q])(by[q]=by[q]||{})[k]=1});const l=Object.keys(by);return l.length?{cm:S.aop.cm*(sd==="bottom"?lowScale(x):1),list:l.map(k=>({key:AI[k].key,img:AI[k].img,ar:(DES.by[k]||{ar:1}).ar,on:by[k]}))}:null}
function look(sd,sp){const x=it(),o={col:!canRecolour(x)?"#FFFFFF":x.pcs?partCol(sd==="front"?"b":sd)[0]:S.col};if(S.aop){const a=aopLook(sd,0,sp);if(a)o.aop=a}if(S.parts&&!x.pcs&&partsOf(x).length)o.parts=partHex(S.parts);
  const f=fabTile(curMat());if(f&&rules(x).mat!=="none")o.fab=f;return o}
/* a photo narrower than the picture: its left and right edge colours carry on to the sides */
function sides(g,im,v,W,H){const w=im.naturalWidth,h=im.naturalHeight,y=clamp(v[1],0,1)*h,n=clamp(v[3],0,1)*h,L=Math.ceil(-v[0]/v[2]*W)+1,R=Math.floor((1-v[0])/v[2]*W)-1;
  [[0,0,L],[w*.98,R,W-R]].forEach(([sx,dx,dw])=>{if(dw<=1)return;const c=document.createElement("canvas");c.width=1;c.height=200;c.getContext("2d").drawImage(im,sx,y,w*.02,n,0,0,1,200);g.imageSmoothingEnabled=true;g.drawImage(c,0,.5,1,199,dx,0,dw,H)})}
/* ---------- the finished product: every flat panel on the real photo of the product (finished.js) ---------- */
const finOf=x=>x&&x.pcs&&SVL[x.id]||null;
async function finSpec(i){const x=it(),l=(finOf(x)||[])[i];if(!l)return null;const pid=l.p||x.id,v=G.v[pid+"-look"]?"look":"front",id=S.pid+"-fin"+i;await Promise.all([...new Set(l.f.map(f=>f[0]))].map(spec));if(specs[id])return specs[id];
  const im=await img(await photoOf(pid,v));if(!im)return null;const y=l.p?P[l.p].it:x;return specs[id]={key:id,img:im,w:im.naturalWidth,h:im.naturalHeight,fin:l,side:"fin",ge:{},box:(y.v.look||y.v.front).slice(0,4),flat:true,col:canRecolour(x)}}
/* one panel with its colour, its pattern and what was put on it, without light and shade */
function finPanel(sp,s,px,cm){const b=sp.box,x=it(),p=x.pcs.find(q=>q[0]===sp.side),r=s||[0,0,1,1],w=cm?cm[0]:p[2]*(r[2]-r[0]),h=cm?cm[1]:p[3]*(r[3]-r[1]),k=Math.min(px/w,1500/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.max(2,Math.round(w*k));c.height=Math.max(2,Math.round(h*k));
  const g=c.getContext("2d"),view=[b[0]+r[0]*(b[2]-b[0]),b[1]+r[1]*(b[3]-b[1]),(r[2]-r[0])*(b[2]-b[0]),(r[3]-r[1])*(b[3]-b[1])],o=look(sp.side,sp);if(canRecolour(x)){g.fillStyle=o.col;g.fillRect(0,0,c.width,c.height)}
  if(o.aop)o.aop.list.forEach(a=>{if(!a.img)return;const z=o.aop.cm*k/a.img.width,t=g.createPattern(a.img,"repeat");t.setTransform(new DOMMatrix().translate(c.width/2,c.height/2).scale(z));g.fillStyle=t;g.fillRect(0,0,c.width,c.height)});
  if(cm)return c;if(hasPrint(sp.side))g.drawImage(layer(sp,view,c.width,c.height),0,0);g.globalCompositeOperation="destination-in";g.drawImage(sp.img,view[0]*sp.w,view[1]*sp.h,view[2]*sp.w,view[3]*sp.h,0,0,c.width,c.height);return c}
const eLen=(q,a,b)=>Math.hypot(q[a*2]-q[b*2],q[a*2+1]-q[b*2+1]);
const sumViews=x=>(finOf(x)||[]).map((l,i)=>["fin"+i,l.l||"Finished product"]).concat(viewsOf(x).filter(q=>!isSleeve(q[0])));
let fnc=null;
function finDraw(cv,sp,W,H,view,opt){if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const g=cv.getContext("2d"),l=sp.fin,N=W/view[2],s=N/1000,X=-view[0]*N,Y=-view[1]*H/view[3],rec=sp.col;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation="source-over";g.clearRect(0,0,W,H);if(opt&&opt.bg){g.fillStyle=opt.bg;g.fillRect(0,0,W,H)}
  g.save();g.shadowColor="rgba(28,40,48,.2)";g.shadowBlur=20*s;g.shadowOffsetY=9*s;g.imageSmoothingQuality="high";if(l.base){g.save();g.translate(X,Y);g.fillStyle="#f1f1ef";SVX.poly(g,l.base,s);g.fill();g.restore()}g.drawImage(sp.img,X,Y,N,N);g.restore();
  fnc=fnc||document.createElement("canvas");if(fnc.width!==W||fnc.height!==H){fnc.width=W;fnc.height=H}const t=fnc.getContext("2d");t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation="source-over";t.clearRect(0,0,W,H);
  if(rec&&!l.own){t.fillStyle=partCol("b")[0];t.fillRect(0,0,W,H)}t.save();t.translate(X,Y);
  const f0=l.f[0],p0=it().pcs.find(q=>q[0]===f0[0]),cmu=p0[3]/((eLen(f0[1],0,3)+eLen(f0[1],1,2))/2);
  l.f.forEach(([v,q,o])=>{const p=specs[S.pid+"-"+v];if(!p)return;const cm=o&&o.a?[(eLen(q,0,1)+eLen(q,3,2))/2*cmu*1.25,(eLen(q,0,3)+eLen(q,1,2))/2*cmu*1.25]:null;if(cm&&!(S.aop&&aopLook(v,0,p)))return;const w=Math.max(Math.hypot(q[2]-q[0],q[3]-q[1]),Math.hypot(q[4]-q[6],q[5]-q[7]))*s;const c=finPanel(p,o&&o.s,Math.min(1500,w*1.15),cm);SVX.warp(t,c,Object.assign({q},o),s)});
  t.globalCompositeOperation="destination-in";if(l.only){t.fillStyle="#000";SVX.poly(t,l.only,s);t.fill("evenodd")}if(!l.free)t.drawImage(sp.img,0,0,N,N);if(l.cut){t.globalCompositeOperation="destination-out";SVX.poly(t,l.cut,s);t.fill()}t.restore();
  g.globalCompositeOperation="multiply";g.drawImage(fnc,0,0);if(!rec){g.globalCompositeOperation="source-over";g.globalAlpha=.82;g.drawImage(fnc,0,0);g.globalAlpha=1}g.globalCompositeOperation="source-over"}
/* the plain product first, then the pattern and the print, only on the part that is really printed */
let pdc=null;
function partDraw(g,sp,o,r,q,view,W,H,bg){const b=sp.box||[0,0,1,1],px=x=>(b[0]+x/100*(b[2]-b[0])-view[0])/view[2]*W,py=y=>(b[1]+y/100*(b[3]-b[1])-view[1])/view[3]*H;
  pdc=pdc||document.createElement("canvas");if(pdc.width!==W||pdc.height!==H){pdc.width=W;pdc.height=H}const t=pdc.getContext("2d");t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation="source-over";t.clearRect(0,0,W,H);t.drawImage(r,0,0);
  t.globalCompositeOperation="destination-in";t.fillStyle=t.strokeStyle="#000";SVP.band(t,q,px,py);t.fill();t.globalCompositeOperation="destination-out";SVP.holes(t,q,px,py);t.globalCompositeOperation="source-over";
  const plain=(k,c)=>{k.drawImage(SVK.draw(sp,Object.assign({},o,{aop:null,layer:null},c?{col:"#FFFFFF"}:{})),0,0)};plain(g,q.c);g.drawImage(pdc,0,0);
  if(SVP.flag(q,1)&&canRecolour(it())){t.clearRect(0,0,W,H);t.fillStyle="#000";SVP.holes(t,q,px,py,1);t.globalCompositeOperation="source-in";plain(t,1);t.globalCompositeOperation="source-over";g.drawImage(pdc,0,0)}
  if(SVP.flag(q,2)){g.save();if(bg)g.fillStyle=bg;else{g.globalCompositeOperation="destination-out";g.fillStyle="#000"}SVP.holes(g,q,px,py,2);g.restore()}}
/* one repeat of a pattern: 34 cm on clothes; on smaller things about half of their width */
function aopCm0(){const x=it();if(/^(top|bottom|apron)$/.test(x.t))return 34;const p=x.pcs&&x.pcs[0],q=SVP.of(x),v=x.v.front,w=p?Math.min(p[2],p[3]*1.4):q&&q.h?q.h*(v[2]-v[0])/(v[3]-v[1]):{socks:16,scarf:60,towel:50,pillow:34,cap:18}[x.t]||34;return Math.max(1.5,Math.min(34,Math.round(w*8)/10))}
/* view = [x,y,w,h] of the photo (fractions) to show on a W x H picture */
function paintOn(cv,sp,W,H,view,opt){if(sp.fin)return finDraw(cv,sp,W,H,view,opt);
  if(sp.set&&(S.aop||beltOn()||hasPrint("top")||hasPrint("bottom"))){if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const g=cv.getContext("2d");g.clearRect(0,0,W,H);if(opt&&opt.bg){g.fillStyle=opt.bg;g.fillRect(0,0,W,H)}
    sp.set.forEach(([q,[k,x,y]],i)=>{const v=[(view[0]-x)/k,(view[1]-y)/k,view[2]/k,view[3]/k],o=Object.assign(look(q.side),{w:W,h:H,view:v});o.layer=hasPrint(q.side)?layer(q,v,W,H):null;const r=SVK.draw(q,o);g.save();if(i){g.shadowColor="rgba(0,0,0,.28)";g.shadowBlur=W*.012;g.shadowOffsetY=W*.004}g.drawImage(r,0,0);g.restore();belt(g,q,v,W,H)});return}
  const o=Object.assign(look(sp.side,sp),opt||{},{w:W,h:H,view});if(sp.worn&&sp.worn.tint&&!canRecolour(it()))o.col=sp.worn.tint;else if(sp.worn&&!canRecolour(it())&&!C.OWNCOL.test(sp.worn.id)){const v=it().v,dk=q=>q&&Math.min(...q.match(/\w\w/g).map(c=>parseInt(c,16)))<200,h=[(v[sp.side]||v.front)[5],v.front&&v.front[5]].find(dk);if(h)o.col=h}const QP=!sp.worn&&sp.side==="front"&&SVP.of(it());o.layer=(sp.sa?allObjs().some(q=>onSide(areaById(q.area)||{id:""},sp)):hasPrint(sp.side))?layer(sp,view,W,H):null;const r=SVK.draw(sp,o);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const g=cv.getContext("2d");g.clearRect(0,0,W,H);if(opt&&opt.bg){g.fillStyle=opt.bg;g.fillRect(0,0,W,H)}
  if(QP&&(o.aop||o.layer||QP.c||SVP.flag(QP,1)||SVP.flag(QP,2))&&SVP.cuts(QP)){partDraw(g,sp,o,r,QP,view,W,H,opt&&opt.bg);return}
  if(sp.worn&&(view[0]<-.001||view[0]+view[2]>1.001))sides(g,sp.img,view,W,H);g.drawImage(r,0,0);
  /* the pattern is on the garment, not on what is seen inside the opening */
  const O=S.aop&&openOf(sp);if(O&&O.wide){const PX=f=>(f-view[0])/view[2]*W,PY=f=>(f-view[1])/view[3]*H,q=SVK.draw(sp,Object.assign({},o,{aop:null,layer:null}));g.save();g.beginPath();for(let i=0;i<=60;i++)g[i?"lineTo":"moveTo"](PX(O.l(i/60)),PY(i/60));for(let i=60;i>=0;i--)g.lineTo(PX(O.r(i/60)),PY(i/60));g.clip();g.drawImage(q,0,0);g.restore()}
  if(S.aop&&TSH()&&sp.side==="front"&&!sp.worn&&!sp.sa){const q=SVK.draw(sp,Object.assign({},o,{aop:null,layer:null}));g.save();g.beginPath();NECKIN.forEach(([x,y],i)=>g[i?"lineTo":"moveTo"]((x-view[0])/view[2]*W,(y-view[1])/view[3]*H));g.clip();g.drawImage(q,0,0);g.restore()}
  if(sp.low&&SVK.ok()){const l=sp.low;o.layer=sp.sa||hasPrint(l.side)?layer(l,view,W,H):null;o.only=1;if(S.aop){const q=aopLook(sp.side,1,sp);if(q)o.aop=q;else delete o.aop}g.drawImage(SVK.draw(l,o),0,0)}belt(g,sp,view,W,H)}
/* ---------- a wide belt, added on top of the product: plain, with a pattern, or with an embroidered border ---------- */
const BELT=/burkini|dress|abaya|kaftan|caftan|jalabiya|takchita|daraa|djellaba|gandoura|tunic|modest (maxi|long|two|tiered|shirt|tennis)|two piece modest|maxi|midi|gown|swim skirt set|inner dress/i,NOBELT=/belt|wrap|corset|trench|shayla$|hijab$|turban|trunks|kurta|egyptian|cut out|baby|tennis|socks|with hood|prayer|mosaic|long pleated burkini|scrub|lab coat|tie waist|hoodie|long T-shirt|housekeeping|spa |nurse|men's|patient|school|sweater|closed butterfly|cape|^shirt dress|modest shirt maxi|shirt midi|kimono/i;
/* burkinis: height of the waist in the photo of the top, and the shoulder where the size data has none */
const WAIST={"gym-burkini-marble":.42,"gym-burkini-blocks":.415,"gym-burkini-botanical":.42,"gym-burkini-gradient":.42,"modest-swimwear-bk-04":.42,"modest-swimwear-bk-16":.43,"sportswear-prod-b18":.6,"sportswear-prod-b17":.61,"sportswear-prod-b15":.57,"sportswear-prod-b14":.52,"sportswear-prod-b20":.52,"sportswear-prod-b1":.56,"sportswear-prod-b3":.415,"sportswear-prod-b4":.55,"sportswear-prod-b5":.54,"sportswear-prod-b6":.65,"sportswear-prod-b7":.56,"sportswear-prod-b9":.66,"sportswear-prod-b12":.54,"sportswear-prod-b13":.56},UP_={"moroccan-modest-mr3":-6,"white-dress-cat-36":-5,"white-dress-cat-39":-8},
/* half of the waist, in photo widths, where the arms touch the body */
HALF={"gym-burkini-marble":.084,"gym-burkini-blocks":.074,"gym-burkini-botanical":.08,"gym-burkini-gradient":.08,"modest-swimwear-bk-04":.074,"modest-swimwear-bk-16":.07,"sportswear-prod-b14":.235,"blank-dress-pro-dr-29":.085,"moroccan-modest-mr3":.112};
const canBelt=x=>!!x&&x.t==="top"&&BELT.test(x.n)&&!NOBELT.test(x.n)&&x.g!=="Men"&&!/-m\d+$/.test(x.id)&&!/^modest-swimwear-bk-(02|08)$/.test(x.id);
const beltOn=()=>S.belt&&canBelt(it())?S.belt:null;
const BST=[["band","Plain band"],["bow","Tied bow"],["sash","Side knot"],["buckle","Buckle"]];
const BIM={};let beltPick=0;
const bdKey=b=>b.bd+"|"+b.th;
async function readyBelt(){const b=S.belt;if(!b)return;if(b.mode==="pat"&&b.key&&!AI[b.key]){const t=await img(await DES.thumb(b.key).catch(()=>""));if(t&&!AI[b.key])AI[b.key]={img:t,key:"t:"+b.key};DES.full(b.key).then(img).then(f=>{if(f){AI[b.key]={img:f,key:b.key};redraw()}}).catch(()=>{})}
  if(b.mode==="bd"&&b.bd&&!BIM[bdKey(b)]){const n=3,im=await img(borderSvg(b.bd,n*4,4)),c=document.createElement("canvas"),H=220;c.height=H;c.width=H*n;const t=c.getContext("2d");t.drawImage(im,0,0,c.width,H);t.globalCompositeOperation="source-in";t.fillStyle=b.th;t.fillRect(0,0,c.width,H);t.globalCompositeOperation="source-atop";t.fillStyle=t.createPattern(fxTile("st-satin"),"repeat");t.fillRect(0,0,c.width,H);t.globalCompositeOperation="source-over";relief(t,3);BIM[bdKey(b)]=c}}
/* where the body starts and ends on one row (0 to 1 from the top), without the sleeves; in fractions of the width */
function bodyRow(sp,y){const C=clothOf(sp),ge=sp.ge,r=clamp(Math.round(y*C.h),0,C.h-1),cx=ge.cx||.5,lim=Math.min((ge.b||50)*.8,27)*(sp.bk||ge.k),hf=!sp.worn&&HALF[S.pid]||9,ok=i=>{const x=(i+.5)/C.w;if(Math.abs(x-cx)>Math.min(lim,hf)||C.d[(r*C.w+i)*4+C.ch]<128)return false;return ![ge.L,ge.R].some(p=>p&&p.length>5&&inPoly(p,x,y))};let a=-1,b=-1;for(let i=0;i<C.w;i++)if(ok(i)){if(a<0)a=i;b=i}return a<0?null:[a/C.w,(b+1)/C.w]}
/* the waist: about 43 cm under the shoulder; where the garment is clearly narrower a little higher or lower, there */
function waistOf(sp){if(sp.waist)return sp.waist;const ge=sp.ge,q=ge.k*sp.w/sp.h,wy=!sp.worn&&WAIST[S.pid];if(wy){sp.bk=Math.max(ge.k,(wy-Math.max(ge.s,S.pid.endsWith("-b5")?.29:0))/43*sp.h/sp.w);return sp.waist=(wy-ge.s)/q}const at=c=>ge.s+c*q,R=[];for(let c=40;c<=52;c++){const r=bodyRow(sp,at(c));if(r)R.push([c,r[1]-r[0]])}let c=43;if(R.length){const m=R.slice().sort((a,b)=>a[1]-b[1])[0],h=R.find(r=>r[0]===43);if(h&&m[1]<h[1]*.94&&m[0]<52)c=m[0]}return sp.waist=c+(UP_[S.pid]||0)}
let bcv=null;
function belt(g,sp,view,W,H){const b=beltOn();if(!b||!sp||!sp.ge||!sp.ge.k||!/^(front|back|top)$/.test(sp.side)||sp.at||sp.sa)return;const ge=sp.ge,LH=LW*sp.h/sp.w,k0=ge.k*sp.w/sp.h,wc=waistOf(sp),u=(sp.bk||ge.k)*LW,q=u/LH,y0=ge.s+wc*k0+b.y*q,h=b.w,R=[],n=8;
  if(y0+h*q/2>(ge.y?ge.y[1]:1))return;
  for(let i=0;i<=n;i++){const y=y0+(i/n-.5)*h*q,r=bodyRow(sp,y);if(r)R.push([y*LH,r[0]*LW,r[1]*LW])}if(R.length<4)return;
  /* wide sleeves can hang in front of the body: the belt is never wider than the garment is just below the sleeves */
  if(LONGWEAR.test(it().n)){let a=1e9,z=-1e9;for(let c=30;c<=56;c+=4){const y=y0+c*q;if(y>ge.y[1]-3*q)break;const w=bodyRow(sp,y);if(w){a=Math.min(a,w[0]*LW);z=Math.max(z,w[1]*LW)}}if(z>a)R.forEach(w=>{w[1]=Math.max(w[1],a);w[2]=Math.min(w[2],z)})}
  /* straight sides through the measured rows */
  const fit=j=>{const m=R.length,my=R.reduce((a,r)=>a+r[0],0)/m,mx=R.reduce((a,r)=>a+r[j],0)/m;let a=0,c=0;R.forEach(r=>{a+=(r[0]-my)*(r[j]-mx);c+=(r[0]-my)**2});const k=c?clamp(a/c,-.3,.3):0;return y=>mx+k*(y-my)},l=fit(1),r=fit(2),yt=(y0-h/2*q)*LH,yb=(y0+h/2*q)*LH,cx=(l(y0*LH)+r(y0*LH))/2,wd=r(y0*LH)-l(y0*LH),sag=Math.min(wd*.045,1.6*u),ex=.35*u,back=sp.side==="back";
  const sx=W/(view[2]*LW),sy=H/(view[3]*LH),px=sx*u;bcv=bcv||document.createElement("canvas");if(bcv.width!==W||bcv.height!==H){bcv.width=W;bcv.height=H}const t=bcv.getContext("2d");
  const base=k=>k.setTransform(sx,0,0,sy,-view[0]*LW*sx,-view[1]*LH*sy);
  /* the cloth is gathered by the belt: soft shade and short folds above and below it */
  g.save();base(g);[[-1,yt],[1,yb]].forEach(([d,y])=>{const len=(d>0?9:6)*u,e=1.5*u;g.save();g.beginPath();g.moveTo(l(y),y);g.quadraticCurveTo(cx,y+2*sag,r(y),y);const y2=y+d*len;g.lineTo(r(y2)-e*.4,y2);g.lineTo(l(y2)+e*.4,y2);g.closePath();g.clip();
    const s=g.createLinearGradient(0,y+sag*.6,0,y+sag*.6+d*(d>0?3.2:1.8)*u);s.addColorStop(0,"rgba(0,0,0,"+(d>0?.34:.2)+")");s.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=s;g.fillRect(l(y)-e,Math.min(y,y2)-e,wd+2*e,len+2*e+sag*2);
    const N=Math.max(6,Math.round(wd/u/3.4)),rn=rnd(11+d);for(let i=1;i<N;i++){const f=(i+(rn()-.5)*.6)/N,x=l(y)+f*wd,cy=y+sag*4*f*(1-f)*.5,L=len*(.45+rn()*.5),o=(f-.5)*L*.35,w=(.7+rn()*.7)*u;[[0,"0,0,0",.2],[w*1.3,"255,255,255",.05]].forEach(([k,c,al])=>{const G=g.createLinearGradient(0,cy,0,cy+d*L);G.addColorStop(0,`rgba(${c},${al})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.beginPath();g.moveTo(x+k-w/2,cy);g.quadraticCurveTo(x+k+o*.4,cy+d*L*.5,x+k+o,cy+d*L);g.quadraticCurveTo(x+k+w*.6+o*.4,cy+d*L*.5,x+k+w/2,cy);g.fill()})}g.restore()});g.restore();
  const cloth=(k,x,y,ang)=>{k.fillStyle=b.col;k.fill();if(b.mode==="pat"&&AI[b.key]){const im=AI[b.key].img,s=(b.cm||16)*u/im.width,p=k.createPattern(im,"repeat");p.setTransform(new DOMMatrix().translate(x,y).rotate(ang||0).scale(s));k.fillStyle=p;k.fill()}};
  const dk=lumOf(b.col)<.25&&b.mode!=="pat",rim=dk?"rgba(255,255,255,.16)":"rgba(0,0,0,.24)";
  t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,W,H);base(t);
  const P=()=>{t.beginPath();t.moveTo(l(yt)-ex,yt);t.quadraticCurveTo(cx,yt+2*sag,r(yt)+ex,yt);t.lineTo(r(yb)+ex,yb);t.quadraticCurveTo(cx,yb+2*sag,l(yb)-ex,yb);t.closePath()};
  P();cloth(t,cx,(yt+yb)/2+sag);t.save();P();t.clip();
  if(b.mode==="bd"&&BIM[bdKey(b)]){const im=BIM[bdKey(b)],bh=h*u*.74,bw=bh*im.width/im.height,N=Math.ceil(wd/bw/2)+1,M=48;for(let i=-N;i<=N;i++)for(let j=0;j<M;j++){const x=cx+i*bw-bw/2+j*bw/M,f=clamp((x-l(y0*LH))/wd,0,1);t.drawImage(im,j*im.width/M,0,im.width/M,im.height,x,(yt+yb)/2-bh/2+4*sag*f*(1-f)*.98,bw/M+.4,bh)}}
  const curve=(f,c,w)=>{const y=yt+(yb-yt)*f;t.strokeStyle=c;t.lineWidth=w*u;t.beginPath();t.moveTo(l(y)-ex,y);t.quadraticCurveTo(cx,y+2*sag,r(y)+ex,y);t.stroke()};
  if(b.st==="buckle"){[.09,.91].forEach(f=>{t.setLineDash([.5*u,.28*u]);curve(f,dk?"rgba(255,255,255,.4)":"rgba(0,0,0,.38)",.1);t.setLineDash([])})}
  else if(b.mode!=="bd")[[.24,.1,.5],[.5,.09,.6],[.76,.12,.5]].forEach(([f,al,w])=>{curve(f,`rgba(0,0,0,${al})`,w);curve(f+.035,`rgba(255,255,255,${al*1.1})`,w*.7)});
  curve(.012,"rgba(255,255,255,.3)",.22);curve(.985,"rgba(0,0,0,.3)",.3);
  const S0=t.createLinearGradient(l(y0*LH),0,r(y0*LH),0);[[0,.42,0],[.12,.2,0],[.3,0,0],[.42,.13,1],[.56,.04,1],[.72,.04,0],[.88,.2,0],[1,.44,0]].forEach(([f,al,w])=>S0.addColorStop(f,w?`rgba(255,255,255,${al})`:`rgba(0,0,0,${al})`));t.fillStyle=S0;t.fillRect(l(y0*LH)-u*9,yt-u*3,wd+u*18,yb-yt+u*8);t.restore();
  /* bow, knot or buckle */
  if(!back&&b.st!=="band"){const kx=b.st==="sash"?cx+wd*.27:cx,f=(kx-l(y0*LH))/wd,ky=(yt+yb)/2+4*sag*f*(1-f)*.95,H0=h*u,end=(ge.y?ge.y[1]:1)*LH,sh=(c,o)=>{t.shadowColor=c;t.shadowBlur=.9*px;t.shadowOffsetY=o*px;t.shadowOffsetX=0};
    const part=(path,ang,g0,g1,st)=>{t.save();sh("rgba(0,0,0,.45)",.45);path();cloth(t,kx,ky,ang);t.shadowColor="transparent";path();t.clip();const G=t.createLinearGradient(...g0,...g1);st.forEach(([k,al,w])=>G.addColorStop(k,w?`rgba(255,255,255,${al})`:`rgba(0,0,0,${al})`));t.fillStyle=G;t.fillRect(kx-80*u,ky-80*u,160*u,200*u);t.restore();t.strokeStyle=rim;t.lineWidth=.12*u;path();t.stroke()};
    if(b.st==="buckle"){const bw=h*u*.92,bh=H0*1.2,m=b.th&&METAL.includes(b.met)?b.met:"#C9A24A",rr=(x,y,w,hh,q)=>{t.moveTo(x+q,y);t.arcTo(x+w,y,x+w,y+hh,q);t.arcTo(x+w,y+hh,x,y+hh,q);t.arcTo(x,y+hh,x,y,q);t.arcTo(x,y,x+w,y,q);t.closePath()},ring=()=>{t.beginPath();rr(kx-bw/2,ky-bh/2,bw,bh,.9*u);rr(kx-bw/2+1.1*u,ky-bh/2+1.1*u,bw-2.2*u,bh-2.2*u,.45*u)};
      t.save();sh("rgba(0,0,0,.5)",.4);ring();t.fillStyle=m;t.fill("evenodd");t.shadowColor="transparent";ring();t.clip("evenodd");const G=t.createLinearGradient(kx-bw/2,ky-bh/2,kx+bw/2,ky+bh/2);[[0,.65,1],[.22,.05,1],[.42,.32,0],[.55,.5,1],[.75,.1,0],[1,.42,0]].forEach(([k,al,w])=>G.addColorStop(k,w?`rgba(255,255,255,${al})`:`rgba(40,20,0,${al})`));t.fillStyle=G;t.fillRect(kx-bw,ky-bh,bw*2,bh*2);t.restore();
      t.save();sh("rgba(0,0,0,.45)",.25);t.fillStyle=m;t.beginPath();rr(kx-bw/2+.5*u,ky-.4*u,bw-.9*u,.8*u,.3*u);t.fill();t.shadowColor="transparent";t.fillStyle="rgba(255,255,255,.35)";t.fillRect(kx-bw/2+.8*u,ky-.3*u,bw-1.6*u,.2*u);t.restore()}
    else{const tw=clamp(h*.62,3,7)*u,L0=Math.max(8*u,Math.min((b.st==="sash"?46:38)*u,(end-ky)*.86));
      [[-1,.9],[1,1]].forEach(([d,k])=>{const L=L0*k,dx=d*(b.st==="sash"?2.4:5)*u+(b.st==="sash"?1.5*u:0),x1=kx+dx,y1=ky+L,w=tw*.42;const path=()=>{t.beginPath();t.moveTo(kx-w*.6,ky);t.bezierCurveTo(kx+dx*.2-w,ky+L*.35,x1-tw*.8,ky+L*.6,x1-tw*.55,y1-(d>0?0:tw*.5));t.lineTo(x1+tw*.55,y1-(d>0?tw*.5:0));t.bezierCurveTo(x1+tw*.55,ky+L*.6,kx+dx*.5+w*1.2,ky+L*.35,kx+w*.6,ky);t.closePath()};
        part(path,d*-6,[x1-tw*.7,0],[x1+tw*.6,0],[[0,.28,0],[.25,.12,1],[.45,.16,0],[.62,.16,1],[1,.26,0]])});
      if(b.st==="bow")[-1,1].forEach(d=>{const Lx=clamp(h*1.35,8,14)*u*d,Hy=clamp(h*.5,3.4,6)*u,dr=1.6*u,path=()=>{t.beginPath();t.moveTo(kx,ky-Hy*.28);t.bezierCurveTo(kx+Lx*.4,ky-Hy*1.25,kx+Lx*.95,ky-Hy*.95,kx+Lx,ky+dr*.3);t.bezierCurveTo(kx+Lx*1.03,ky+Hy*1.05+dr,kx+Lx*.5,ky+Hy*.95+dr*.6,kx,ky+Hy*.28);t.closePath()};
        part(path,d*12,[kx,0],[kx+Lx,0],[[0,.42,0],[.22,.16,0],[.5,.16,1],[.8,.02,1],[1,.26,0]]);t.save();t.strokeStyle="rgba(0,0,0,.24)";t.lineWidth=.22*u;[-.35,.1,.5].forEach(k=>{t.beginPath();t.moveTo(kx+Lx*.08,ky+Hy*k*.2);t.quadraticCurveTo(kx+Lx*.35,ky+Hy*k*.8,kx+Lx*.58,ky+Hy*k+dr*.2);t.stroke()});t.restore()});
      const kw=clamp(h*.42,2.8,4.6)*u,kh=clamp(h*.62,3.8,7)*u,path=()=>{t.beginPath();t.moveTo(kx-kw*.42,ky-kh/2);t.quadraticCurveTo(kx,ky-kh*.62,kx+kw*.42,ky-kh/2);t.quadraticCurveTo(kx+kw*.72,ky,kx+kw*.42,ky+kh/2);t.quadraticCurveTo(kx,ky+kh*.62,kx-kw*.42,ky+kh/2);t.quadraticCurveTo(kx-kw*.72,ky,kx-kw*.42,ky-kh/2);t.closePath()};
      part(path,0,[kx-kw*.6,0],[kx+kw*.6,0],[[0,.32,0],[.35,.2,1],[.6,.05,0],[1,.34,0]])}}
  g.save();g.shadowColor="rgba(0,0,0,.35)";g.shadowBlur=.7*px;g.shadowOffsetY=.35*px;g.drawImage(bcv,0,0);g.restore()}
const lumOf=h=>{const n=parseInt(String(h).slice(1),16);return ((n>>16&255)*.3+(n>>8&255)*.59+(n&255)*.11)/255};
/* the belt block on the right */
function beltBox(){const x=it();if(!canBelt(x))return "";const b=S.belt;if(!b)return `<div class="blt"><h3>${esc(T("Belt"))}</h3><button type="button" class="sv-btn ghost wide" data-bt="add">${esc(T("Add a wide belt"))}</button></div>`;
  const seg=(l,cur,n)=>`<div class="seg blt-s">${l.map(([k,t])=>`<button type="button" data-${n}="${k}" class="${cur===k?"on":""}" aria-pressed="${cur===k}">${esc(T(t))}</button>`).join("")}</div>`,d=DES.by[b.key];
  return `<div class="blt"><h3>${esc(T("Belt"))}</h3>${seg(BST,b.st,"bst")}
   <label class="sv-lab" for="bt-w">${esc(T("Belt width"))} <span id="bt-wn" data-noi18n>${ltr(b.w+" cm")}</span><input type="range" id="bt-w" min="3" max="14" step="0.5" value="${b.w}"></label>
   <label class="sv-lab" for="bt-y">${esc(T("Higher or lower"))}<input type="range" id="bt-y" min="-14" max="16" step="0.5" value="${b.y}"></label>
   <h3>${esc(T("Belt design"))}</h3>${seg([["col","One colour"],["pat","Pattern"],["bd","Embroidered"]],b.mode,"bmo")}
   ${b.mode==="pat"?`<button type="button" class="sv-btn ghost wide blt-p" data-bt="pick">${d?`<img alt="" data-dt="${b.key}" width="40" height="40">`:""}<span>${esc(T(d?"Change the belt pattern":"Choose the belt pattern"))}</span></button><label class="sv-lab" for="bt-c">${esc(T("Pattern size"))}<input type="range" id="bt-c" min="5" max="45" step="1" value="${b.cm}"></label>`:""}
   ${b.mode==="bd"?`<div class="bd">${BORDERS.map(([k,l])=>`<button type="button" data-bbd="${k}" class="${b.bd===k?"on":""}" title="${esc(T(l))}" aria-label="${esc(T(l))}"><img alt="" src="${esc(borderSvg(k,9,3))}"></button>`).join("")}</div><h3>${esc(T("Thread colour"))}</h3>${threads("bth",b.th,false)}`:""}
   ${b.mode!=="pat"?`<h3>${esc(T("Belt colour"))}</h3>${swatches("bcol",b.col)}`:""}
   ${b.st==="buckle"?`<h3>${esc(T("Buckle colour"))}</h3>${seg([[METAL[0],"Gold"],[METAL[1],"Silver"],[METAL[2],"Rose gold"]],b.met||METAL[0],"bmet")}`:""}
   <p class="sm">${esc(T("The belt is an extra piece. It is added to the final price."))}</p><button type="button" class="sv-link" data-bt="off">${esc(T("Remove the belt"))}</button></div>`}
async function beltSet(o){S.belt=Object.assign({st:"band",w:10,y:0,mode:"col",col:lumOf(S.col)<.3?"#D7A532":"#1C1B1A",key:"",cm:16,bd:"vine",th:THREAD[0][0],met:METAL[0]},S.belt||{},o);try{await readyBelt()}catch(e){}commit();side();redraw()}
/* the pattern library, choosing for the belt */
function beltLib(on){beltPick=on?1:0;S.tool="des";S.tab="p";S.cat="";if(fc)fc.discardActiveObject();save();document.body.dataset.toolFirst=1;panel();side();const p=$("#sv-panel");p.scrollTop=0;if(on&&phone()){const st=$(".ds-st");scrollTo(0,Math.max(0,p.getBoundingClientRect().top+scrollY-56-(st?st.offsetHeight:0)))}}
const beltTxt=()=>{const b=beltOn();if(!b)return "";const n=THREAD.find(t=>t[0]===b.th);return [T((BST.find(q=>q[0]===b.st)||BST[0])[1]),ltr(b.w+" cm"),b.mode==="pat"&&DES.by[b.key]?T("Pattern")+": "+nameOf(DES.by[b.key]):b.mode==="bd"?T("Embroidered")+": "+T((BORDERS.find(q=>q[0]===b.bd)||BORDERS[0])[1])+(n?", "+T(n[1]):""):T((C.COL.find(q=>q[1]===b.col.toUpperCase())||[0])[0]||"Custom colour")].join(document.documentElement.dir==="rtl"?"، ":", ")};
/* whole photo (or one part) centred in a W x H frame */
function fitView(sp,W,H,part,pad){const p=part||[0,0,1,1],A=sp.w/sp.h,pw=p[2]-p[0],ph=(p[3]-p[1])/A,k=(pad||1)*Math.max(pw/W,ph/H),w=k*W,h=k*H*A;return [(p[0]+p[2])/2-w/2,(p[1]+p[3])/2-h/2,w,h]}
const hasPrint=side=>(live[side]||[]).length>0;
let lay=null,ltmp=null;
/* a photo of the product in use: the main print fills the place marked in the photo (tilted with it), the corner logo keeps its distance to it */
function usedAt(a,sp,home){const AT=sp.at.some(r=>r[7]===a.id);if(!AT&&!/(ff|lg|cn|bd)$/.test(a.id))return [];home=specs[S.pid+"-"+a.v]||home;const Q=frame(a,home),M=AT?stdFrame(a,home):stdFrame(areaById(a.id.replace(/..$/,"ff"))||areaById("ff")||a,home),H=LW*sp.h/sp.w;
  return sp.at.filter(r=>AT?r[7]===a.id:!r[7]&&(r[6]||sp.side)===a.v).map(r=>{const p=r.slice(0,6).map((v,i)=>v*(i%2?H:LW)),w=Math.hypot(p[2]-p[0],p[3]-p[1]),h=Math.hypot(p[4]-p[0],p[5]-p[1]),u=Math.min(w/M.w,h/M.h);
    return {x:w/2+(Q.x-M.x)/M.u*u,y:h/2+(Q.y-M.y)/M.u*u,w:Q.w,h:Q.h,ang:0,u,m:[(p[2]-p[0])/w,(p[3]-p[1])/w,(p[4]-p[0])/h,(p[5]-p[1])/h,p[0],p[1]]}})}
function layer(sp,view,W,H){lay=lay||document.createElement("canvas");ltmp=ltmp||document.createElement("canvas");if(lay.width!==W||lay.height!==H){lay.width=W;lay.height=H}if(ltmp.width!==W||ltmp.height!==H){ltmp.width=W;ltmp.height=H}
  const g=lay.getContext("2d"),t=ltmp.getContext("2d");g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);
  const LH=LW*sp.h/sp.w,sx=W/(view[2]*LW),sy=H/(view[3]*LH),tx=-view[0]*LW*sx,ty=-view[1]*LH*sy,x=it();
  const home=specs[S.pid+"-"+sp.side]||sp,by={};(sp.at&&x.pcs||sp.sa?allObjs():live[sp.side]||[]).forEach(o=>{if(sp.sa&&!onSide(areaById(o.area),sp))return;(by[o.area]=by[o.area]||[]).push(o)});
  const extra=[];areaList().forEach(a=>{if(!by[a.id])return;const os=by[a.id].filter(o=>!o.acc),ac=by[a.id].filter(o=>o.acc);const Q=frame(a,specs[S.pid+"-"+a.v]||home);(sp.at?usedAt(a,sp,home):[frame(a,sp)]).forEach(F=>{const rad=F.ang*Math.PI/180;
    t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,W,H);const base=()=>{t.setTransform(sx,0,0,sy,tx,ty);if(F.m)t.transform(...F.m);t.translate(F.x,F.y);t.rotate(rad)};
    if(ac.length)extra.push([ac,base,F,Q,a]);if(!os.length)return;
    if(isEmb(S.meth[a.id]||defMeth(a.id,os))&&!moving()){const E=embArt(a,os,Q,sx*F.u);if(E){t.save();base();t.scale(F.u,F.u);t.imageSmoothingQuality="high";t.drawImage(E.cv,-F.w/2,-F.h/2,F.w,F.h);t.restore();methodFx(t,a,os,F,base,sx*F.u,Q,1);part(ltmp,a,F,sp,view,W,H);g.drawImage(ltmp,0,0);return}}
    t.save();base();t.scale(F.u,F.u);t.beginPath();t.rect(-F.w/2,-F.h/2,F.w,F.h);t.clip();
    base();t.scale(F.u/Q.u,F.u/Q.u);t.rotate(-Q.ang*Math.PI/180);t.translate(-Q.x,-Q.y);
    os.forEach(o=>{const c=o.clipPath;o.clipPath=null;o.render(t);o.clipPath=c});t.restore();
    methodFx(t,a,os,F,base,sx*F.u,Q);part(ltmp,a,F,sp,view,W,H);g.drawImage(ltmp,0,0)})});
  /* accessories are sewn on last, above every print */
  extra.forEach(([ac,base,F,Q,a])=>{t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,W,H);const rows=ac.filter(o=>o.acc&&o.getScaledWidth()/Q.u>F.w*.7||/^o[lr]$/.test(a.id)),draw=(o,d)=>{t.save();base();if(d){t.setTransform(sx,0,0,sy,tx+d*sx,ty);if(F.m)t.transform(...F.m);t.translate(F.x,F.y);t.rotate(F.ang*Math.PI/180)}t.scale(F.u/Q.u,F.u/Q.u);t.rotate(-Q.ang*Math.PI/180);t.translate(-Q.x,-Q.y);t.imageSmoothingQuality="high";o.render(t);t.restore()};
    if(rows.length){rows.forEach(o=>draw(o,0));part(ltmp,a,F,sp,view,W,H)}ac.forEach(o=>{if(!rows.includes(o))draw(o,offGap(o,a,F,Q,sp))});
    const p=sx*F.u;g.save();g.shadowColor="rgba(0,0,0,.42)";g.shadowBlur=.22*p;g.shadowOffsetX=.05*p;g.shadowOffsetY=.12*p;g.drawImage(ltmp,0,0);g.restore()});
  return lay}

/* ---------- each print method shows its own surface ---------- */
const fxCache={};
function rnd(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function fxTile(k){if(fxCache[k])return fxCache[k];const c=document.createElement("canvas"),N=k==="noise"?64:16;c.width=c.height=N;const g=c.getContext("2d");
  if(k==="stitch"){g.fillStyle="rgba(0,0,0,.34)";g.fillRect(0,0,N,N);g.strokeStyle="rgba(255,255,255,.6)";g.lineWidth=4;g.beginPath();for(let i=-N;i<=N*2;i+=8){g.moveTo(i,0);g.lineTo(i+N,N)}g.stroke()}
  else if(/^st-/.test(k)){const dark="rgba(0,0,0,",li="rgba(255,255,255,",M=32;c.width=c.height=M;g.lineCap="round";
    if(k==="st-satin"){for(let i=-M;i<M*2;i+=4){g.strokeStyle=dark+".3)";g.lineWidth=1.3;g.beginPath();g.moveTo(i,M);g.lineTo(i+M,0);g.stroke();g.strokeStyle=li+".34)";g.lineWidth=1.2;g.beginPath();g.moveTo(i+2,M);g.lineTo(i+2+M,0);g.stroke()}}
    else if(k==="st-fill")for(let y=0,n=0;y<M;y+=4,n++)for(let x=-16+(n%4)*4;x<M+16;x+=16){g.strokeStyle=dark+".3)";g.lineWidth=1.2;g.beginPath();g.moveTo(x,y+3.4);g.lineTo(x+13,y+3.4);g.stroke();g.strokeStyle=li+".3)";g.beginPath();g.moveTo(x,y+1.4);g.lineTo(x+13,y+1.4);g.stroke();g.fillStyle=dark+".34)";g.fillRect(x+14,y,1.6,4)}
    else if(k==="st-chain")for(let y=0;y<M;y+=8)for(let x=0;x<=M;x+=16)[[x,y+4]].forEach(([X,Y])=>{g.strokeStyle=dark+".5)";g.lineWidth=2;g.beginPath();g.ellipse(X+8,Y,7.5,3.1,0,0,7);g.stroke();g.strokeStyle=li+".42)";g.lineWidth=1;g.beginPath();g.ellipse(X+8,Y-.8,7,2.5,0,3.3,6.1);g.stroke()});
    else for(let y=0;y<M;y+=8)for(let x=0;x<M;x+=8){g.fillStyle=dark+".42)";g.fillRect(x,y,8,1);g.fillRect(x,y,1,8);g.lineWidth=1.8;g.strokeStyle=dark+".3)";g.beginPath();g.moveTo(x+1.5,y+1.5);g.lineTo(x+7,y+7);g.stroke();g.strokeStyle=li+".45)";g.beginPath();g.moveTo(x+7,y+1.5);g.lineTo(x+1.5,y+7);g.stroke()}}
  else if(k==="weave"){g.fillStyle="rgba(255,255,255,.18)";for(let y=0;y<N;y+=4)g.fillRect(0,y,N,2)}
  else if(k==="rib"){g.fillStyle="rgba(0,0,0,.25)";for(let x=0;x<N;x+=4)g.fillRect(x,0,1.5,N)}
  else{const d=g.createImageData(N,N),r=rnd(3);for(let i=0;i<N*N;i++){const v=r()*255;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=60}g.putImageData(d,0,0)}
  return fxCache[k]=c}
const RAISED={"embroidery":[.4,.1,.05],"puff-embroidery":[.5,.25,.15],"puff-print":[.4,.2,.1],"rubber-patch":[.35,.15,.1],"chenille-patch":[.35,.2,.1],"woven-patch":[.25,.1,.05]};
/* embroidery: S.emb[area]={st: kind of stitch, col: one thread colour for a picture, "" = the colours of the picture} */
const STITCH=[["satin","Satin stitch","Threads follow the shape. Smooth and shiny, best for flowers and letters."],["fill","Full fill","Flat rows of thread. Best for large shapes."],["outline","Outline","Only the edge is stitched. Light and elegant."],["chain","Chain stitch","Loops of thread. A vintage look for denim and jackets."],["cross","Cross stitch","Small crosses. A traditional, hand-made look."],["knot","French knots","Tiny raised knots of thread. Soft and hand-made."],["sequin","Sequin stitch","The design is filled with shiny sequins."],["bead","Bead stitch","The design is filled with small round beads."]];
const THREAD=[["#C9A24A","Gold thread"],["#C4C8CD","Silver thread"],["#D39A86","Rose gold thread"],["#FFFFFF","White"],["#F1E6D2","Cream"],["#D8BE94","Sand"],["#8A5A34","Brown"],["#1C1B1A","Black"],["#7D8287","Grey"],["#C92A0F","Red"],["#7A2433","Burgundy"],["#F07F3C","Orange"],["#F2C230","Yellow"],["#F3B7C0","Pink"],["#E0457B","Fuchsia"],["#26345E","Navy"],["#2F57B8","Royal blue"],["#8EC3E6","Sky blue"],["#1E8C8C","Teal"],["#2F5240","Bottle green"],["#4E9A51","Green"],["#A9B98C","Sage"],["#4A2F1E","Dark brown"],["#B9713D","Copper"],["#E8A06A","Peach"],["#F6D9A8","Vanilla"],["#6B3FA0","Violet"],["#B79BD6","Lavender"],["#8FD0B4","Mint"],["#C9CF3F","Lime"],["#3E4246","Charcoal"],["#A9ADB2","Light grey"],["#0F5C6E","Petrol"],["#5FA8A0","Aqua"]];
const METAL=THREAD.slice(0,3).map(t=>t[0]);
Stitch.setThreads(THREAD.map(t=>t[0]),METAL);
const MOOD=[["","Original colours"],["gold","Gold"],["silver","Silver"],["rose","Rose gold"],["tone","Tone on tone"],["jewel","Jewel"],["earth","Earth"],["soft","Soft"],["sadu","Sadu"],["night","Night"]];
/* the finished stitches of one place, kept until something in it changes. palOf[place] = the threads used */
const embKeep=new Map(),palOf={},oid=new WeakMap();let oidN=0;const idOf=o=>{if(!oid.has(o))oid.set(o,++oidN);return oid.get(o)};
const moving=()=>!!(fc&&fc._currentTransform&&fc._currentTransform.actionPerformed);
function embArt(a,os,Q,pc){const e=embOf(a.id),big=Math.max(Q.w,Q.h);let R=6;while(R<pc*.98)R*=1.25;R=Math.min(R,1500/big);const f=v=>Math.round(v*1000)/1000;
  const key=JSON.stringify([os.map(o=>[idOf(o),o.text||"",o.type==="i-text"||o.type==="text"?[o.fill,o.stroke,o.strokeWidth,o.styles,o.fontFamily,o.fontWeight,o.charSpacing]:0,f((o.left-Q.x)/Q.u),f((o.top-Q.y)/Q.u),f(o.scaleX/Q.u),f(o.scaleY/Q.u),f(o.angle-Q.ang),o.flipX]),e,R.toFixed(2),f(Q.w),f(Q.h),e.mood==="tone"?S.col:""]);
  let E=embKeep.get(key);if(E){embKeep.delete(key);embKeep.set(key,E);if(E.pal)setPal(a.id,E.pal);return E.cv?E:null}
  const c=document.createElement("canvas");c.width=Math.max(2,Math.ceil(Q.w*R));c.height=Math.max(2,Math.ceil(Q.h*R));const g=c.getContext("2d",{willReadFrequently:true});g.translate(c.width/2,c.height/2);g.scale(R/Q.u,R/Q.u);g.rotate(-Q.ang*Math.PI/180);g.translate(-Q.x,-Q.y);
  os.forEach(o=>{const k=o.clipPath;o.clipPath=null;o.render(g);o.clipPath=k});if(e.st==="outline"){g.setTransform(1,0,0,1,0,0);edge(g,Math.max(2,.17*R))}
  let out=null;try{out=Stitch.run(c,0,0,c.width,c.height,{st:e.st==="outline"?"satin":e.st,n:e.n||9,map:e.map,mood:e.mood,one:e.col,cloth:S.col,cm:R,metal:METAL})}catch(q){}
  E=out?{cv:out.cv,pal:out.pal}:{};embKeep.set(key,E);if(embKeep.size>14)embKeep.delete(embKeep.keys().next().value);if(E.pal)setPal(a.id,E.pal);return E.cv?E:null}
let palT=0;function setPal(id,p){const k=JSON.stringify(p.map(q=>q.slice(0,2)));if(palOf[id]&&palOf[id].k===k)return;palOf[id]={k,p};clearTimeout(palT);palT=setTimeout(()=>{const b=$("#sv-right .emb");if(b&&b.dataset.at===id)b.outerHTML=embBox(id)},80)}
const embOf=id=>Object.assign({st:"satin",col:""},(S.emb||{})[id]);
const isEmb=m=>m==="embroidery"||m==="puff-embroidery";
/* keep only a line along the edge of what is drawn */
let ecv=null,ecw=null;
/* thread stands up from the cloth: light on the upper left rim, shade on the lower right */
function relief(t,d){const c=t.canvas;ecv=ecv||document.createElement("canvas");ecw=ecw||document.createElement("canvas");[ecv,ecw].forEach(q=>{q.width=c.width;q.height=c.height});ecv.getContext("2d").drawImage(c,0,0);const w=ecw.getContext("2d");
  t.save();t.setTransform(1,0,0,1,0,0);[[1,"#FFF9E8",.55],[-1,"#000",.42]].forEach(([k,col,al])=>{w.globalCompositeOperation="copy";w.drawImage(ecv,0,0);w.globalCompositeOperation="destination-out";w.drawImage(ecv,k*d,k*d);w.globalCompositeOperation="source-in";w.fillStyle=col;w.fillRect(0,0,c.width,c.height);t.globalCompositeOperation="source-atop";t.globalAlpha=al;t.drawImage(ecw,0,0)});t.restore()}
function edge(t,r){const c=t.canvas;ecv=ecv||document.createElement("canvas");ecw=ecw||document.createElement("canvas");[ecv,ecw].forEach(q=>{q.width=c.width;q.height=c.height});const g=ecv.getContext("2d"),w=ecw.getContext("2d");g.drawImage(c,0,0);w.drawImage(c,0,0);w.globalCompositeOperation="destination-in";for(let i=0;i<12;i++){const q=i*Math.PI/6;w.drawImage(ecv,Math.cos(q)*r,Math.sin(q)*r)}
  t.save();t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation="destination-out";t.globalAlpha=1;t.drawImage(ecw,0,0);t.restore()}
/* ready borders, drawn to fill the chosen frame */
const BORDERS=[["vine","Leaf vine"],["diamond","Diamonds"],["arch","Arches"],["star","Eight point stars"],["wave","Waves"],["flower","Flowers"],["lattice","Lattice"],["lines","Fine lines"]];
function borderSvg(k,wc,hc){const R=40,long=Math.max(wc,hc)*R,sh=Math.min(wc,hc)*R,n=Math.max(1,Math.round(long/sh)),L=n*sh,s=sh,c="#1C1B1A";let q="";const P=(d,f,w)=>q+=`<path d="${d}" fill="${f?c:"none"}" stroke="${f?"none":c}" stroke-width="${w||s*.068}" stroke-linecap="round" stroke-linejoin="round"/>`,ci=(x,y,r,f)=>q+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${f?c:"none"}" stroke="${f?"none":c}" stroke-width="${s*.06}"/>`;
  const leaf=(x,y,l,a)=>{const C=Math.cos(a),S_=Math.sin(a),pt=(u,v)=>(x+u*C-v*S_).toFixed(1)+" "+(y+u*S_+v*C).toFixed(1);P(`M${pt(0,0)}Q${pt(l*.45,-l*.36)} ${pt(l,0)}Q${pt(l*.45,l*.36)} ${pt(0,0)}Z`,1)};
  if(k!=="lines")[.05,.95].forEach(y=>P(`M0 ${s*y}H${L}`,0,s*.06));
  for(let i=0;i<n;i++){const x=i*s,m=x+s/2,h=s/2;
    if(k==="vine"){P(`M${x} ${h}Q${x+s*.25} ${s*.14} ${m} ${h}T${x+s} ${h}`);leaf(x+s*.25,s*.34,s*.46,1.57);leaf(x+s*.75,s*.66,s*.46,-1.57);leaf(x+s*.38,s*.42,s*.3,-.75);leaf(x+s*.88,s*.58,s*.3,.75);ci(x+s*.1,s*.24,s*.05,1);ci(x+s*.6,s*.76,s*.05,1)}
    if(k==="diamond"){P(`M${m} ${s*.14}L${x+s*.94} ${h}L${m} ${s*.86}L${x+s*.06} ${h}Z`);P(`M${m} ${s*.3}L${x+s*.74} ${h}L${m} ${s*.7}L${x+s*.26} ${h}Z`,1);ci(x,s*.2,s*.05,1);ci(x,s*.8,s*.05,1)}
    if(k==="arch"){P(`M${x+s*.06} ${s*.9}V${s*.5}Q${x+s*.06} ${s*.3} ${m} ${s*.12}Q${x+s*.94} ${s*.3} ${x+s*.94} ${s*.5}V${s*.9}`);P(`M${x+s*.24} ${s*.9}V${s*.56}Q${x+s*.24} ${s*.42} ${m} ${s*.3}Q${x+s*.76} ${s*.42} ${x+s*.76} ${s*.56}V${s*.9}`);leaf(m,s*.86,s*.4,-Math.PI/2)}
    if(k==="star"){const o=r=>`M${m-r} ${h-r}H${m+r}V${h+r}H${m-r}Z`,d=r=>`M${m} ${h-r*1.42}L${m+r*1.42} ${h}L${m} ${h+r*1.42}L${m-r*1.42} ${h}Z`;P(o(s*.24));P(d(s*.24));ci(m,h,s*.11,1);ci(x,h,s*.05,1)}
    if(k==="wave")[.28,.5,.72].forEach((y,j)=>P(`M${x} ${s*y}Q${x+s*.25} ${s*(y-.2)} ${m} ${s*y}T${x+s} ${s*y}`,0,s*(j===1?.075:.04)));
    if(k==="flower"){for(let j=0;j<6;j++)leaf(m,h,s*.3,j*Math.PI/3+.52);ci(x,h,s*.07,1);leaf(x+s*.02,h,s*.18,-1.2);leaf(x+s*.02,h,s*.18,1.2)}
    if(k==="lattice"){P(`M${x} ${s*.12}L${x+s} ${s*.88}M${x} ${s*.88}L${x+s} ${s*.12}M${m} ${s*.12}L${x+s} ${h}L${m} ${s*.88}L${x} ${h}Z`,0,s*.035);ci(m,h,s*.06,1)}
    if(k==="lines"){[.12,.24,.76,.88].forEach(y=>P(`M${x} ${s*y}H${x+s}`,0,s*.04));ci(x+s*.25,h,s*.05,1);P(`M${x+s*.5} ${h}H${x+s*.95}`,0,s*.05)}}
  const up=hc>wc,W=up?s:L,H=up?L:s;return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${up?`<g transform="translate(${s} 0) rotate(90)">${q}</g>`:q}</svg>`)}
const PAIR={ol:"or",or:"ol",lk:"rk",rk:"lk",ls:"rs",rs:"ls",lo:"ro",ro:"lo"};
const pairOf=id=>{const m=id.match(/^([tb]?)(ol|or|lk|rk|ls|rs|lo|ro)$/);const p=m&&m[1]+PAIR[m[2]];return p&&areaById(p)?p:""};
async function addBorder(k){const id=S.area,both=[id,pairOf(id)].filter(Boolean);for(const q of both.reverse()){const a=areaById(q);if(sideOf(curView)!==a.v)await openView(a.v);S.area=q;S.meth[q]=isEmb(S.meth[q])?S.meth[q]:"embroidery";S.emb=S.emb||{};if(!embOf(q).col)S.emb[q]=Object.assign(embOf(q),{col:THREAD[0][0]});
    const F=frame(a,sp0);/* a new border takes the place of the old one */const l=live[a.v]||[];l.filter(o=>o.kind==="border"&&o.area===q).forEach(o=>{l.splice(l.indexOf(o),1);fc.remove(o)});
    const o=await new Promise(r=>fabric.Image.fromURL(borderSvg(k,F.w,q==="nk"?Math.min(F.h,F.w/3.4):F.h),r));await place(o,"border",1,{emb:1})}}
let letOn=-1;
/* one letter, or the whole text; joined Arabic letters keep one colour per word */
const partsIn=t=>/[\u0600-\u06FF]/.test(t)?[...t.matchAll(/\S+/g)].map(m=>[m.index,m[0].length,m[0]]):[...t].reduce((a,c,i,l)=>{const at=l.slice(0,i).join("").length;if(c.trim())a.push([at,c.length,c]);return a},[]);
function letCol(o,i,c){const p=partsIn(o.text)[i];if(p)o.setSelectionStyles({fill:c},p[0],p[0]+p[1])}
function textCol(o,c){o.au=0;if(letOn>=0)letCol(o,letOn,c);else{o.set("fill",c);o.removeStyle&&o.removeStyle("fill")}o.dirty=true;commit();side();redraw()}
const letFill=(o,p)=>{const q=(o.getSelectionStyles(p[0],p[0]+1)||[])[0];return q&&q.fill||o.fill};
function threads(attr,cur,none){return `<div class="sv-sw thr">${none?`<button type="button" data-${attr}="" class="org${cur?"":" on"}" aria-label="${esc(T("Original colours"))}" title="${esc(T("Original colours"))}"></button>`:""}${THREAD.map(([c,n],i)=>`<button type="button" data-${attr}="${c}" style="--c:${c}" class="${i<3?"mt":""}${String(cur).toUpperCase()===c?" on":""}" aria-label="${esc(T(n))}" title="${esc(T(n))}"></button>`).join("")}</div>`}
function textColours(o,emb){const P_=partsIn(o.text),ar=/[\u0600-\u06FF]/.test(o.text);if(letOn>=P_.length)letOn=-1;const cur=letOn<0?o.fill:letFill(o,P_[letOn]);
  return `<h3>${esc(T(emb?"Thread colour":"Text colour"))}</h3>${P_.length>1?`<div class="let" dir="${ar?"rtl":"ltr"}"><button type="button" data-let="-1" class="${letOn<0?"on":""}">${esc(T(ar?"All words":"All letters"))}</button>${P_.slice(0,40).map((p,i)=>`<button type="button" data-let="${i}" class="${letOn===i?"on":""}" data-noi18n><b style="--c:${letFill(o,p)}">${esc(p[2])}</b></button>`).join("")}</div>`:""}${emb?threads("ocol",cur):swatches("ocol",cur)}${P_.length>1?`<button type="button" class="sv-link" data-mix="1">${esc(T(ar?"A different colour for each word":"A different colour for each letter"))}</button>`:""}`}
function mixLetters(o,emb){o.au=0;const base=(emb?["#C92A0F","#F2C230","#2F57B8","#4E9A51","#F07F3C","#E0457B","#1E8C8C"]:["#C92A0F","#D7A532","#2F57B8","#2F5240","#FF4D2E","#7A2433"]);partsIn(o.text).forEach((p,i)=>letCol(o,i,base[i%base.length]));letOn=-1;o.dirty=true;commit();side();redraw()}
let thOn="";
function embBox(aid){const m=S.meth[aid]||defMeth(aid),x=it();if(!rules(x).meth.includes("embroidery"))return "";if(!isEmb(m))return `<div class="emb0"><button type="button" class="sv-btn ghost wide" data-emb-on="${aid}">${esc(T("Turn it into embroidery"))}</button></div>`;
  const e=embOf(aid),o=sel(),art=artIn(aid).filter(q=>!q.acc),strip=/^[tb]?(ol|or|lk|rk|hm|bh|ls|rs|lo|ro|nk)$/.test(aid),a=areaById(aid),F=strip&&a.v===sp0.side?frame(a,sp0):null,txt=o&&/text/.test(o.type),pal=art.length&&palOf[aid]?palOf[aid].p:[];if(!pal.some(q=>q[0]===thOn))thOn="";const cur=thOn?(pal.find(q=>q[0]===thOn)||[])[1]:e.col;
  return `<div class="emb" data-at="${aid}"><h3>${esc(T("Kind of stitch"))}</h3><div class="st">${STITCH.map(([k,l])=>`<button type="button" data-stitch="${k}" data-aid="${aid}" class="${e.st===k?"on":""}" aria-pressed="${e.st===k}"><i style="background-image:url(${stitchPic(k)})"></i>${esc(T(l))}</button>`).join("")}</div><p class="sm">${esc(T(STITCH.find(q=>q[0]===e.st)[2]))}</p>
   <h3>${esc(T("Colour mood"))}</h3><div class="md">${MOOD.map(([k,l])=>`<button type="button" data-mood="${k}" class="${(e.mood||"")===k&&!e.col?"on":""}" aria-pressed="${(e.mood||"")===k}"><i>${(k==="tone"?Stitch.tones(S.col):k?Stitch.MOODS[k]:["#C92A0F","#F2C230","#4E9A51","#2F57B8"]).map(c=>`<u style="background:${c}"></u>`).join("")}</i>${esc(T(l))}</button>`).join("")}</div>
   ${pal.length&&!txt?`<h3>${esc(T("Threads in this design"))}</h3><p class="sm">${esc(T("Press a thread, then choose its new colour."))}</p><div class="th">${pal.map(q=>`<button type="button" data-thm="${q[0]}" class="${thOn===q[0]?"on":""}" style="--c:${q[1]}" aria-label="${esc(T((THREAD.find(t=>t[0]===q[1])||[0,"Thread"])[1]))}"><i></i></button>`).join("")}<button type="button" data-thm="" class="al${thOn?"":" on"}">${esc(T("All in one colour"))}</button></div>${threads("thr",cur,true)}`:""}
   ${pal.length>3?`<h3>${esc(T("Number of threads"))}</h3><div class="seg">${[3,6,9,14].map(n=>`<button type="button" data-thn="${n}" data-noi18n class="${(e.n||9)===n?"on":""}">${n}</button>`).join("")}</div>`:""}
   ${art.length?`<button type="button" class="sv-btn ghost wide" data-act="near">${esc(T("See the stitches close"))}</button>`:""}
   ${F?`<h3>${esc(T("Ready borders"))}</h3><div class="bd">${BORDERS.map(([k,l])=>`<button type="button" data-border="${k}" title="${esc(T(l))}" aria-label="${esc(T(l))}"><img alt="" src="${esc(borderSvg(k,9,3))}"></button>`).join("")}</div>${pairOf(aid)?`<p class="sm">${esc(T("The border goes on both sides."))}</p>`:""}`:""}</div>`}
const stPics={};function stitchPic(k){if(stPics[k])return stPics[k];const c=document.createElement("canvas");c.width=192;c.height=120;const d=document.createElement("canvas");d.width=192;d.height=120;const t=d.getContext("2d");petalPic(t);if(k==="outline")edge(t,8);const g=c.getContext("2d");g.fillStyle="#26345E";g.fillRect(0,0,192,120);const E=Stitch.run(d,0,0,192,120,{st:k==="outline"?"satin":k,n:6,cm:k==="satin"||k==="fill"||k==="outline"?46:38,metal:METAL});if(E){g.shadowColor="rgba(0,0,0,.4)";g.shadowBlur=5;g.shadowOffsetY=2;g.drawImage(E.cv,0,0)}return stPics[k]=c.toDataURL("image/webp",.9)}
function petalPic(t){t.translate(96,60);[["#F3B7C0",50],["#E0457B",30],["#F2C230",12]].forEach(([c,r],j)=>{t.fillStyle=c;if(j===2){t.beginPath();t.arc(0,0,r,0,7);t.fill();return}for(let i=0;i<6;i++){t.save();t.rotate(i*1.0472+j*.52);t.beginPath();t.ellipse(r*.62,0,r*.5,r*.33,0,0,7);t.fill();t.restore()}});t.fillStyle="#4E9A51";[[-78,20,.5],[78,-20,.5]].forEach(([x,y,a])=>{t.beginPath();t.ellipse(x,y,17,8,a,0,7);t.fill()});t.setTransform(1,0,0,1,0,0)}
function methodFx(t,a,os,F,base,pc,Q,done){const m=S.meth[a.id]||defMeth(a.id,os);
  /* the printed items' box inside the area, in cm */
  let b=null;os.forEach(o=>{const c=o.getCenterPoint(),w=o.getScaledWidth()/Q.u,h=o.getScaledHeight()/Q.u,q=(o.angle-Q.ang)*Math.PI/180,W=Math.abs(w*Math.cos(q))+Math.abs(h*Math.sin(q)),H=Math.abs(w*Math.sin(q))+Math.abs(h*Math.cos(q));
    const r=-Q.ang*Math.PI/180,dx=(c.x-Q.x)/Q.u,dy=(c.y-Q.y)/Q.u,x=dx*Math.cos(r)-dy*Math.sin(r),y=dx*Math.sin(r)+dy*Math.cos(r),v=[x-W/2,y-H/2,x+W/2,y+H/2];b=b?[Math.min(b[0],v[0]),Math.min(b[1],v[1]),Math.max(b[2],v[2]),Math.max(b[3],v[3])]:v});
  b=[Math.max(b[0],-F.w/2),Math.max(b[1],-F.h/2),Math.min(b[2],F.w/2),Math.min(b[3],F.h/2)];if(b[2]<=b[0]||b[3]<=b[1])return;
  t.save();base();t.scale(F.u,F.u);const X=-F.w/2,Y=-F.h/2;
  const atop=(fill,al)=>{t.globalCompositeOperation="source-atop";t.globalAlpha=al==null?1:al;t.fillStyle=fill;t.fillRect(X,Y,F.w,F.h);t.globalAlpha=1};
  const pat=(k,cm)=>{const T_=fxTile(k),p=t.createPattern(T_,"repeat"),s=Math.max((cm||.35)/T_.width,1.1/(pc*2));if(p.setTransform)p.setTransform(new DOMMatrix().scale(s,s));return p};
  const lin=st=>{const g=t.createLinearGradient(b[0],b[1],b[2],b[3]);st.forEach(([o,c])=>g.addColorStop(o,c));return g};
  const rr=(x,y,w,h,r)=>{t.beginPath();t.moveTo(x+r,y);t.arcTo(x+w,y,x+w,y+h,r);t.arcTo(x+w,y+h,x,y+h,r);t.arcTo(x,y+h,x,y,r);t.arcTo(x,y,x+w,y,r);t.closePath()};
  const badge=(fill,line,dash,rad)=>{const p=Math.max(.35,(b[3]-b[1])*.1),x=Math.max(b[0]-p,X),y=Math.max(b[1]-p,Y),w=Math.min(b[2]+p,-X)-x,h=Math.min(b[3]+p,-Y)-y,r=rad*Math.min(w,h);t.globalCompositeOperation="destination-over";t.fillStyle=fill;rr(x,y,w,h,r);t.fill();
    t.globalCompositeOperation="source-over";t.strokeStyle=line;t.lineWidth=p*.22;t.setLineDash(dash?[p*.5,p*.35]:[]);const i=p*.3;rr(x+i,y+i,w-2*i,h-2*i,Math.max(.01,r-i));t.stroke();t.setLineDash([])};
  switch(m){
    case"embroidery":case"puff-embroidery":{const e=embOf(a.id),cl=e.col;
      if(done){relief(t,Math.max(1,(m==="puff-embroidery"?.09:.045)*pc));if(m==="puff-embroidery")atop(lin([[0,"rgba(255,255,255,.22)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(0,0,0,.22)"]]));break}
      if(e.st==="outline")edge(t,Math.max(1.6,.16*pc));
      if(cl)atop(cl,os.every(o=>o.type==="image"&&!o.emb)?.9:1);
      atop(pat("st-"+({fill:"fill",chain:"chain",cross:"cross"}[e.st]||"satin"),{satin:.62,fill:.8,chain:.9,cross:1.1}[e.st]||.5));
      if(METAL.includes((cl||"").toUpperCase())||!cl&&os.some(o=>METAL.includes(String(o.fill).toUpperCase())))for(let y=Y,k=0;y<-Y;y+=1.1,k++){const g=t.createLinearGradient(X,y,X+1.2,y+1.1);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,"rgba(255,250,225,"+(k%3?.3:.62)+")");g.addColorStop(1,"rgba(60,40,0,.18)");t.globalCompositeOperation="source-atop";t.fillStyle=g;t.fillRect(X,y,F.w,1.1)}
      atop("rgba(255,246,220,.04)");relief(t,Math.max(1,.05*pc));
      if(m==="puff-embroidery")atop(lin([[0,"rgba(255,255,255,.35)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(0,0,0,.3)"]]));break}
    case"puff-print":atop(lin([[0,"rgba(255,255,255,.4)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(0,0,0,.25)"]]));atop(pat("noise",1.4),.5);break;
    case"foil":atop(lin([[0,"#8A6A1F"],[.3,"#F6E3A1"],[.5,"#B8902F"],[.72,"#FFF3C4"],[1,"#8A6A1F"]]));break;
    case"discharge":atop("rgba(255,255,255,.22)");atop(pat("noise",1.4),.7);break;
    case"dtg":atop(pat("noise",1.4),.35);break;
    case"spot-uv":atop(lin([[0,"rgba(255,255,255,0)"],[.45,"rgba(255,255,255,.4)"],[.55,"rgba(255,255,255,0)"],[1,"rgba(255,255,255,0)"]]));break;
    case"woven-patch":{const f=S.pbg&&S.pbg[a.id];atop(pat("weave",.12));badge(f||"#F4F0E6",f?isDark(f)?"rgba(255,255,255,.55)":"rgba(0,0,0,.4)":"#5B5650",true,.12)}break;
    case"rubber-patch":atop(lin([[0,"rgba(255,255,255,.25)"],[1,"rgba(0,0,0,.2)"]]));badge(S.pbg&&S.pbg[a.id]||"#2A2B2E",S.pbg&&S.pbg[a.id]?"rgba(0,0,0,.3)":"#121314",false,.2);break;
    case"chenille-patch":atop(pat("noise",1),.9);atop(pat("stitch",.35),.45);{const f=S.pbg&&S.pbg[a.id];badge(f||"#F2EBDD",f?isDark(f)?"rgba(255,255,255,.6)":"rgba(0,0,0,.35)":"#B8902F",true,.2)}break;
    case"leather-patch":atop("rgba(60,34,16,.85)");badge(S.pbg&&S.pbg[a.id]||"#A0703F",S.pbg&&S.pbg[a.id]?"rgba(0,0,0,.4)":"#6E4A27",true,.12);break;
    case"laser":atop("rgba(58,58,58,.88)");break;
    case"debossing":atop("rgba(0,0,0,.45)");break;
    case"embossing":atop(lin([[0,"rgba(255,255,255,.55)"],[1,"rgba(0,0,0,.25)"]]));break;
    case"knit-in":case"jacquard":atop(pat("rib",.3));break}
  t.restore();
  const r=RAISED[m];if(r){t.save();t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation="destination-over";t.shadowColor="rgba(0,0,0,"+r[0]+")";t.shadowBlur=r[1]*pc;t.shadowOffsetX=t.shadowOffsetY=r[2]*pc;t.drawImage(ltmp,0,0);t.restore()}}

/* ---------- fabric surface: threads you see when you zoom in ---------- */
/* fabric textures: one tile per fabric, values around 0 (dark lines < 0 < light threads) */
const texCache={};
function texKind(id){const m={"carded-cotton":"noise2","combed-cotton":"noise1","egyptian-cotton":"sheen1","cvc-heather":"heather","pique":"pique","polyester":"mesh","french-terry":"rib","fleece":"fleece","poplin":"poplin","oxford":"oxford","twill":"twill","crepe":"crepe","nida":"noise1","chiffon":"chiffon","linen":"linen","satin":"satin","jersey":"rib","denim":"denim","canvas":"canvas","mesh":"meshbig","jute":"jute","non-woven":"nonwoven","terry":"terry","waffle":"waffle","percale":"poplin","sateen":"satin","microfibre":"sheen1","combed":"rib","bamboo":"sheen1","poly":"mesh","pu":"leather","linen-cover":"linen","kraft":"kraft","tpe":"noise2","rubber":"noise2","canvas-print":"canvas","hard":"sheen1","acrylic":"satin","glass":"sheen1","tough":"noise2","silicone":"noise1"};return m[id]||""}
function texTile(kind){if(texCache[kind])return texCache[kind];const N=120,c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d"),d=g.createImageData(N,N),r=rnd(7);
  const v=new Float32Array(N*N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let t=0;const n=r()-.5;
    switch(kind){
      case"noise1":t=n*.35;break;case"noise2":t=n*.6;break;
      case"sheen1":t=n*.25;break;
      case"heather":t=(r()<.12?(r()<.5?-1:.8):n*.3);break;
      case"pique":{const cx=(x%6)-3,cy=((y+(Math.floor(x/6)%2)*3)%6)-3;t=(cx*cx+cy*cy<3?-.8:.2)+n*.25;break}
      case"mesh":{t=((x%4===0&&y%4===0)?-.9:.1)+n*.15;break}
      case"meshbig":{const cx=(x%6)-3,cy=(y%6)-3;t=(cx*cx+cy*cy<4?-1:.2);break}
      case"rib":t=(x%4<2?.45:-.55)+n*.2;break;
      case"fleece":t=n*.9;break;
      case"poplin":t=(y%3===0?-.5:.2)+n*.2;break;
      case"oxford":t=((Math.floor(x/3)+Math.floor(y/3))%2?.45:-.55)+n*.25;break;
      case"twill":t=((x+y)%6<3?.45:-.6)+n*.2;break;
      case"denim":t=((x+y)%5<2?.6:-.7)+n*.3;break;
      case"crepe":t=n*.8;break;
      case"chiffon":t=.25+n*.15;break;
      case"linen":t=(((x*7)%11<2)||((y*5)%13<2)?-.7:.15)+n*.4;break;
      case"satin":t=.1+n*.1;break;
      case"canvas":t=((x%4<2)!==(y%4<2)?.55:-.6)+n*.3;break;
      case"jute":t=((x%8<4)!==(y%8<4)?.6:-.85)+n*.5;break;
      case"nonwoven":t=(r()<.08?-1:n*.3);break;
      case"terry":{const cx=(x%5)-2,cy=(y%5)-2;t=(cx*cx+cy*cy<3?.6:-.6)+n*.5;break}
      case"waffle":t=(x%10<2||y%10<2?.55:-.55)+n*.2;break;
      case"leather":t=n*.5+(r()<.05?-.8:0);break;
      case"kraft":t=n*.5;break}
    v[y*N+x]=Math.max(-1,Math.min(1,t))}
    if(kind==="fleece"||kind==="crepe"||kind==="leather"||kind==="kraft"){const w=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s2=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)s2+=v[((y+j+N)%N)*N+(x+i+N)%N];w[y*N+x]=s2/9*2}v.set(w)}
  /* red = dark lines, green = light threads */
  for(let i=0;i<N*N;i++){d.data[i*4]=Math.max(0,-v[i])*255;d.data[i*4+1]=Math.max(0,v[i])*255;d.data[i*4+3]=255}
  g.putImageData(d,0,0);const o=document.createElement("canvas");o.width=o.height=128;o.getContext("2d").drawImage(c,0,0,128,128);return texCache[kind]=o}
function fabTile(id){const k=texKind(id);if(!k)return null;const big=/jute|canvas|terry|waffle|meshbig/.test(k);return {key:k,img:texTile(k),a:.13,sc:big?9:4.5}}
function curMat(){const x=it();return ((C.MAT[rules(x).mat]||[]).find(m=>m.id===S.mat)||{}).id||""}

function matsFor(x,mats){const kind=rules(x).mat;if(kind!=="tee"&&kind!=="bottom")return mats;const n=(x.n+" "+P[S.pid].sub).toLowerCase();const pick=ids=>ids.map(i=>mats.find(m=>m.id===i)).filter(Boolean);
  if(kind==="tee"&&/denim|jeans/i.test(x.n)&&!/t-shirt/i.test(x.n))return ["denim","twill"].map(i=>C.MAT.bottom.find(m=>m.id===i));
  if(kind==="bottom"){const b=x.n.toLowerCase();
    if(/legging|tights|yoga|cycling|compression|swim|tennis/.test(b))return pick(["polyester"]);
    if(/jean|denim/.test(b))return pick(["denim","twill"]);
    if(/jogger|sweat|fleece|track/.test(b))return pick(["fleece","polyester"]);
    if(/chino|cargo|trouser|work|scrub|chef|skirt|uniform/.test(b))return pick(["twill","polyester"]);
    if(/sport|running|training|basketball|football|tennis|gym/.test(n))return pick(["polyester","fleece"]);
    return mats}
  if(x.pq||/polo/i.test(x.n))return pick(["pique","polyester","combed-cotton"]);
  if(/hoodie|sweatshirt|pullover|fleece|tracksuit|jogger/.test(n))return pick(["fleece","french-terry","cvc-heather","polyester"]);
  if(/jacket|coat|blazer|vest|gilet|waistcoat|overall|coverall|suit|uniform|chef|scrub|tunic|smock|security|workwear/.test(n))return pick(["twill","polyester","poplin","combed-cotton"]);
  if(/shirt|blouse/.test(n)&&!/t-shirt|tee/.test(n))return pick(["poplin","oxford","twill","combed-cotton"]);
  if(/sport|jersey|training|running|tennis|yoga|compression|swim|burkini/.test(n))return pick(["polyester","cvc-heather","combed-cotton"]);
  if(/pajama|lounge|robe|nightgown|sleep/.test(n))return pick(["combed-cotton","modal","polyester","poplin"]).concat((C.MAT.dress||[]).filter(m=>m.id==="satin"));
  return pick(["carded-cotton","combed-cotton","egyptian-cotton","cvc-heather","polyester"])}
/* catalogue photo bundle that holds the photos of each material group (fabrics are in Clothing) */
const MATCAT={mat:"Sport & fitness",print:"Wall art & decor","case":"Phone & tech accessories",mug:"Corporate gifts & giveaways",bottle:"Corporate gifts & giveaways",notebook:"Corporate gifts & giveaways",paper:"Packaging & printing",board:"Packaging & printing"};

/* ---------- step 2: design ---------- */
let fc=null,curView="front",resizeT,live={},liveFor="",zoom=1,cen=null,swapping=false;
const areaList=()=>areasOf(it()), areaById=id=>areaList().find(a=>a.id===id);
const sleeves=()=>areaList().filter(a=>isSleeve(a.id));
function viewsOf(it_){if(it_.pcs)return it_.pcs.map(p=>[p[0],p[1]]);const v=[];if(isSet(it_)){if(it_.v.top)v.push(["top","Top"]);if(it_.v.bottom)v.push(["bottom","Bottom"]);v.push(["front","Full set"])}else v.push(["front","Front"]);if(it_.v.back)v.push(["back","Back side"]);
  sleeves().forEach(a=>v.push([a.id,a.id.endsWith("ls")?"Left sleeve":"Right sleeve"]));return v}
/* a sleeve button is the same photo, close up */
const sideOf=v=>isSleeve(v)?(areaById(v)||{v:"front"}).v:v;
const setOnly=()=>curView==="front"&&isSet(it());
function defMeth(aid,os){const r=rules(it()).meth;const a=areaById(aid);if(!a)return r[0];if(a.full){const m=["digital-print","sublimation","giclee","dtf","uv-print","offset"].find(k=>r.includes(k));if(m)return m}if(r.includes("embroidery")&&(/^(ol|or|lk|rk|hm|bh|nk)$/.test(aid)||LONGWEAR.test(it().n||"")))return "embroidery";const pic=(os||(live[a.v]||[]).filter(o=>o.area===aid)).some(o=>o.dk||o.kind==="image"||o.kind==="patch");
  if(!pic&&/lc|rc|bn|lg|sd|bk/.test(a.id.slice(-2))&&r.includes("embroidery"))return "embroidery";if(r.includes("dtf"))return "dtf";return pic&&r.find(m=>/digital|sublimation|uv-print|giclee|offset|dtg/.test(m))||r[0]}
const ICO={des:'<path d="M12 3l2.600 5.600 6 .700-4.500 4.100 1.200 6-5.300-3-5.300 3 1.200-6L3.400 9.300l6-.700z"/>',pat:'<path d="M4 4h7v7H4zM13 13h7v7h-7z"/><circle cx="16.500" cy="7.500" r="3"/><path d="M7.500 13.500l3.500 6.500H4z"/>',text:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',emb:'<path d="M20 4L9 15M20 4l-3 .600L19.400 7zM9 15c-3 3-6 1-5-1.500s4-1 3 1.500-1 5 3 5 4-3 7-3"/>',acc:'<path d="M7 4h10l4 5-9 11L3 9zM3 9h18M9 4l3 5 3-5M12 9v11"/>',names:'<path d="M4 5h16v14H4zM8 15c1-3 7-3 8 0M12 11a2 2 0 100-4 2 2 0 000 4"/>',up:'<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>',col:'<path d="M12 3c4 5 6 7.500 6 11a6 6 0 01-12 0c0-3.500 2-6 6-11z"/>',mat:'<path d="M4 7c3-3 5 2 8 0s5-3 8 0v11c-3-3-5 2-8 0s-5-3-8 0zM4 12c3-3 5 2 8 0s5-3 8 0"/>',belt:'<path d="M3 9h18v6H3zM10 7.500h4v9h-4zM12 12h4"/>',place:'<path d="M12 21s7-6.500 7-12A7 7 0 005 9c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',size:'<path d="M4 14v6h6M20 10V4h-6M4 20l7-7M20 4l-7 7"/>',meth:'<path d="M7 8V4h10v4M5 8h14v8h-3v4H8v-4H5zM8 14h8"/>',layers:'<path d="M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4"/>'};
const ico=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
const TOOLS=[["des","Designs"],["pat","All-over"],["text","Text"],["names","Names"],["emb","Embroidery"],["acc","Accessories"],["col","Colour"],["mat","Fabric"],["belt","Belt"],["up","Upload"]];
const accOk=x=>rules(x).meth.includes("embroidery")&&!/^(towel|bedding|apron)$/.test(x.t);
/* TEE: the round neck T-shirt has its own trial screen, see tee.js */
/* TEE: the fixed layout, on every product. TSH: what only the round neck T-shirt has (3D, its own packs, the label inside the neck) */
const TEE=()=>!!S.pid,TSH=()=>S.pid==="tee-m1";
const toolsOf=x=>TTOOLS.filter(([k])=>k==="emb"?rules(x).meth.includes("embroidery"):k==="acc"?accOk(x):k==="belt"?canBelt(x):k==="mat"?matsFor(x,C.MAT[rules(x).mat]||[]).length>0:k==="col"?canRecolour(x):k==="pat"?canAop(x):k==="meth"?rules(x).meth.length>0:true);
function rDesign(){document.body.dataset.toolFirst=1;const x=it(),vs=viewsOf(x),al=areaList();
  if(!areaById(S.area)){const op=al.find(a=>a.id==="lp")||(splitB(x)||C.LAPEL.test(x.id)||C.TOPZ[x.id]>=.2||/jacket|coat|blazer|bomber|windbreaker|cardigan|full zip|zip hoodie|(?<!t-)\bshirt\b|waistcoat|gilet/i.test(x.n))&&al.find(a=>/^t?lc$/.test(a.id));S.area=(op||al[0]||{}).id}if(!vs.find(q=>q[0]===S.view))S.view=vs[0][0];
  if(!S.mat){const m=matsFor(x,C.MAT[rules(x).mat]||[]);if(m[0])S.mat=(m.find(q=>q.ph&&q.ph===x.k)||m[0]).id}
  $("#sv-v1").innerHTML=`<div class="ds">
   <nav class="ds-rail" aria-label="${esc(T("Design tools"))}">${toolsOf(it()).map(([k,l])=>`<button type="button" data-tool="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>${esc(T(l))}</button>`).join("")}</nav>
   <section class="ds-pan" id="sv-panel"></section>
   <section class="ds-st"><div class="ds-pic" id="sv-stage"><canvas id="sv-pc" role="img" aria-label="${esc(T("Your product with your design"))}"></canvas><div class="ds-fc"><canvas id="sv-cv"></canvas></div><p class="ds-note" id="sv-pvnote" hidden></p><span class="ds-load" id="sv-load" hidden></span></div>
     <div class="ds-bar"><div class="ds-v" role="group" aria-label="${esc(T("Views"))}">${vs.map(([k,l])=>`<button type="button" data-view="${k}">${esc(T(l))}</button>`).join("")}</div><div class="ds-v ds-z" dir="ltr"><button type="button" data-z="-1" aria-label="${esc(T("Zoom out"))}">−</button><button type="button" data-z="0" id="sv-zl" aria-label="${esc(T("Whole product"))}">100%</button><button type="button" data-z="1" aria-label="${esc(T("Zoom in"))}">+</button></div></div></section>
   <aside class="ds-r" id="sv-right"></aside></div>`;
  panel();side();initCanvas();openView(S.view)}
/* ---- live objects of every side ---- */
async function wake(){if(liveFor===S.pid&&live._ok)return;live={};liveFor=S.pid;await rebuild(S.design);live._ok=1}
async function rebuild(design){for(const k of Object.keys(design||{})){const arr=[];for(const j of design[k]||[]){const o=await revive(j);if(o)arr.push(o)}live[k]=arr}}
async function revive(j){j=JSON.parse(JSON.stringify(j));const src=async()=>j.acc?accPic(j.acc):j.mk?MOT.svg(j.mk):j.dk?DES.full(j.dk).catch(()=>DES.thumb(j.dk)):j.up?UP.get(j.up):j.src||"";
  if(j.kind==="patch"){const im=await img(await src().catch(()=>""));if(!im)return null;const o=patchObj(im,j.width,j.height,j.pcm);o.set({left:j.left,top:j.top,scaleX:j.scaleX,scaleY:j.scaleY,angle:j.angle,originX:"center",originY:"center"});return tag(o,j)}
  if(j.type==="image"){j.src=await src().catch(()=>"");if(!j.src)return null}
  if(j.fontFamily)await fontReady(j.fontFamily).catch(()=>{});
  return new Promise(r=>fabric.util.enlivenObjects([j],a=>r(a[0]?tag(a[0],j):null)))}
function tag(o,j){["area","kind","dk","up","srcW","pcm","sty","emb","acc","mk","au","pv","nm","fx"].forEach(k=>{if(j[k]!=null)o[k]=j[k]});o.objectCaching=false;o.setCoords();return o}
const pack=o=>{const j=o.toObject(["area","kind","dk","up","srcW","pcm","sty","emb","acc","mk","au","pv","nm","fx"]);delete j.clipPath;if(j.dk||j.up||j.acc||j.mk){j.src="";if(o.kind==="patch"){j.fill="";j.type="patch"}}return j};
function keepView(){Object.keys(live).forEach(k=>{if(Array.isArray(live[k]))S.design[k]=live[k].map(pack)});save()}
const allObjs=()=>Object.keys(live).filter(k=>Array.isArray(live[k])).reduce((a,k)=>a.concat(live[k]),[]);
function usedAreas(all){const out=new Set();Object.values(S.design).forEach(a=>(a||[]).forEach(o=>{if(all||!o.acc)out.add(o.area)}));return [...out]}
/* ---- undo ---- */
let hist=[],hidx=-1;
const stateNow=()=>JSON.stringify({design:S.design,fr:S.fr||{},emb:S.emb||{},aop:S.aop,belt:S.belt||null,col:S.col,colN:S.colN,parts:S.parts,meth:S.meth,mat:S.mat,pbg:S.pbg||{}});
function snap(){const st=stateNow();if(hist[hidx]===st)return;hist=hist.slice(0,hidx+1);hist.push(st);if(hist.length>50)hist.shift();hidx=hist.length-1;undoState()}
function undoState(){const u=$("#sv-undo"),r=$("#sv-redo");if(u){u.disabled=hidx<1;r.disabled=hidx>=hist.length-1}}
async function travel(d){if(hidx+d<0||hidx+d>=hist.length)return;hidx+=d;const j=JSON.parse(hist[hidx]);Object.assign(S,j);if(S.aop)aopWhere=aopAt();live={_ok:1};liveFor=S.pid;await rebuild(S.design);save();await readyAop();showObjs();panel();side();redraw();undoState()}
function commit(){allObjs().forEach(o=>{if(!o.au)return;const k=S.area;S.area=o.area;const c=autoCol();S.area=k;if(o.fill!==c)o.set("fill",c)});keepView();snap();price()}

/* ---- canvas ---- */
/* take the items out first: Fabric empties every picture that is still on a canvas it closes */
function closeCanvas(){if(!fc)return;swapping=true;try{fc.discardActiveObject();fc.remove(...fc.getObjects());fc.dispose()}catch(e){}fc=null;swapping=false}
function initCanvas(){closeCanvas();
  fabric.Object.prototype.set({cornerColor:"#fff",cornerStrokeColor:"#C92A0F",borderColor:"#C92A0F",cornerSize:phone()?16:12,touchCornerSize:34,transparentCorners:false,cornerStyle:"circle",borderScaleFactor:1.5});
  /* only corner handles, so a design can never be stretched out of shape */
  ["mt","mb","ml","mr"].forEach(k=>{[fabric.Object,fabric.IText].forEach(c=>{if(c&&c.prototype.controls&&c.prototype.controls[k])c.prototype.controls[k].visible=false})});
  fc=new fabric.Canvas("sv-cv",{preserveObjectStacking:true,selection:false,skipOffscreen:false,renderOnAddRemove:false,targetFindTolerance:6});
  /* the design itself is drawn by the mockup renderer; Fabric draws only handles and the print frame */
  fc._renderObjects=(ctx,os)=>os.forEach(o=>{if(o&&o.guide){o.render(ctx);if(frameOnNow())frameTag(ctx,o)}});
  /* a small text or logo: move the handles away from it, so it stays visible and easy to drag */
  fc.on("before:render",()=>{const o=fc.getActiveObject();if(!o)return;const m=Math.min(o.getScaledWidth(),o.getScaledHeight())*fc.getZoom(),pd=m<44?14:0;if(o.padding!==pd){o.set({padding:pd,cornerSize:pd?11:phone()?16:12,touchCornerSize:pd?24:34});o.setCoords()}});
  fc.on("after:render",draw);fc.on("object:modified",e=>{if(e.target&&e.target.guide){frFrom=null;guides()}commit();side()});
  /* while the frame is selected it is the frame that moves, also when the drag starts on the artwork; a plain click on the artwork selects it again */
  const find=fc.findTarget.bind(fc);let artAt=null;fc.findTarget=(e,x)=>{const g=fc.getActiveObject(),t=find(e,x);artAt=g&&g.guide&&t&&t!==g&&t.area?t:null;return artAt&&g.containsPoint(fc.getPointer(e,true))?g:t};
  fc.on("mouse:up",e=>{if(e.isClick&&artAt&&fc.getActiveObject()&&fc.getActiveObject().guide){fc.setActiveObject(artAt);fc.requestRenderAll()}});
  fc.on("mouse:down:before",e=>{fc.uniformScaling=!(e.target&&e.target.guide);frFrom=null});fc.on("object:moving",e=>{if(e.target.guide)frameDrag(e.target)});
  ["selection:created","selection:updated","selection:cleared"].forEach(n=>fc.on(n,e=>{if(swapping)return;letOn=-1;const o=fc.getActiveObject();if(o&&o.area&&o.area!==S.area){S.area=o.area;guides()}side()}));
  fc.on("text:changed",()=>{const t=$("#sv-etx"),o=fc.getActiveObject();if(t&&o)t.value=o.text});fc.on("text:editing:exited",commit);
  fc.on("object:scaling",e=>{if(e.target.guide)return frameDrag(e.target,e.transform.corner);if(TEE())return teeScale(e);const o=e.target,a=areaById(o.area);if(!a||!sp0)return;const F=frame(a,sp0),side_=turned(o,F),mx=Math.min(F.w*F.u/(side_?o.height:o.width),F.h*F.u/(side_?o.width:o.height))*1.35;if(o.scaleX>mx||o.scaleY>mx){const k=mx/Math.max(o.scaleX,o.scaleY);o.scaleX*=k;o.scaleY*=k}const s=$("#sv-sz");if(s){const c=o.getScaledWidth()/F.u;s.value=c;sizeNote(c)}});
  let pan=null,pinch=null;
  fc.on("mouse:down",e=>{if(!e.target&&zoom>1.01){const p=e.e.touches?e.e.touches[0]:e.e;pan=[p.clientX,p.clientY,cen[0],cen[1]]}});
  fc.on("mouse:move",e=>{if(!pan||pinch)return;const p=e.e.touches?e.e.touches[0]:e.e;const v=vrect(),el=fc.upperCanvasEl;cen=[pan[2]-(p.clientX-pan[0])/el.clientWidth*v[2],pan[3]-(p.clientY-pan[1])/el.clientHeight*v[3]];place0()});fc.on("mouse:up",e=>{pan=null;if(e.target&&!e.target.guide)document.body.removeAttribute("data-tool-first")});
  fc.on("mouse:wheel",o=>{const e=o.e;if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();setZoom(zoom*(e.deltaY<0?1.12:.89))});
  const w=$(".ds-fc"),dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  w.addEventListener("touchstart",e=>{if(e.touches.length===2){pinch=[dist(e.touches),zoom];pan=null;fc.discardActiveObject()}},{passive:true});
  w.addEventListener("touchmove",e=>{if(pinch&&e.touches.length===2){e.preventDefault();setZoom(pinch[1]*dist(e.touches)/pinch[0])}},{passive:false});w.addEventListener("touchend",()=>{pinch=null});
  window.removeEventListener("resize",onResize);window.addEventListener("resize",onResize)}
function onResize(){clearTimeout(resizeT);resizeT=setTimeout(()=>{if(S.step===1&&fc)place0();if(S.step===2)rShot()},120)}
let sp0=null;
async function openView(v){curView=v;S.view=v;save();$$(".ds-v [data-view]").forEach(b=>{const on=b.dataset.view===v;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  const sd=sideOf(v),ld=$("#sv-load"),pid=S.pid;if(ld)ld.hidden=false;const s=await spec(sd);if(S.step!==1||curView!==v||S.pid!==pid)return;if(!s){toast(T("The photo did not load. Check your connection and try again."));return}
  sp0=s;s.pid=pid;zoom=1;cen=[.5,.5];const a=areaById(S.area);
  if(isSleeve(v)){S.area=v;const F=frame(areaById(v),s),H=LW*s.h/s.w;cen=[F.x/LW,F.y/H];zoom=clamp(base0()/(Math.max(F.h,F.w)*F.u*2.6/LW),1.4,3.6)}
  else if(!a||a.v!==sd||isSleeve(a.id)){const n=areaList().find(q=>q.v===sd&&!isSleeve(q.id));if(n)S.area=n.id}
  await wake();await readyAop();if(S.step!==1||curView!==v)return;if(ld)ld.hidden=true;
  const nt=$("#sv-pvnote");nt.hidden=!setOnly();nt.textContent=T("This is the full set. Design each piece in the Top and Bottom views.");
  showObjs();place0();frameOn();side();if(hidx<0)snap()}
function showObjs(){if(!fc)return;swapping=true;fc.discardActiveObject();fc.remove(...fc.getObjects());if(!setOnly())(live[sideOf(curView)]||[]).forEach(o=>fc.add(o));swapping=false;guides()}
/* visible part of the photo */
const padv=()=>TEE()?1.03:1.1;
/* a wide product leaves room for the small pictures, the undo button and the finished product, so nothing lies on it */
function stageFit(W,H){const v=fitView(sp0,W,H,sp0.box,padv());if(!TEE()||TSH()||phone()||W<420)return v;const b=sp0.box,rtl=document.documentElement.dir==="rtl",A=112,Z=$("#t-fin")?$("#t-fin").closest("button").offsetWidth+26:16,L=rtl?Z:A,R=rtl?A:Z,l=(b[0]-v[0])/v[2]*W,r=(b[2]-v[0])/v[2]*W;if(l>=L&&W-r>=R)return v;
  const T=66,w=W-L-R,h=H-20,q=fitView(sp0,w,h,b,1.02),top=(b[1]-q[1])/q[3]*h+10,u=top<T&&w>260?fitView(sp0,w,H-T-12,b,1.02):q,y=u===q?10:T,k=u[2]/w,m=u[3]/(u===q?h:H-T-12);return [u[0]-L*k,u[1]-y*m,W*k,H*m]}
const base0=()=>{const el=$("#sv-stage");return stageFit(el.clientWidth,el.clientHeight)[2]};
function vrect(){const el=$("#sv-stage"),W=el.clientWidth,H=el.clientHeight,b=stageFit(W,H);if(zoom<=1.001){return b}
  const w=b[2]/zoom,h=b[3]/zoom,c=[clamp(cen[0],0,1),clamp(cen[1],0,1)];cen=c;return [c[0]-w/2,c[1]-h/2,w,h]}
function setZoom(z){if(!sp0)return;const was=zoom;zoom=clamp(z,1,8);if(was<=1.001&&zoom>1){const o=sel(),a=areaById(S.area),H=LW*sp0.h/sp0.w;const q=o?o.getCenterPoint():a&&!S.aop&&a.v===sideOf(curView)?frame(a,sp0):{x:(sp0.ge.cx||.5)*LW,y:H*.42};cen=[q.x/LW,q.y/H]}place0()}
function place0(){if(!fc||!sp0)return;const el=$("#sv-stage"),W=el.clientWidth,H=el.clientHeight,v=vrect(),LH=LW*sp0.h/sp0.w;if(fc.getWidth()!==W||fc.getHeight()!==H)fc.setDimensions({width:W,height:H});const k=W/(v[2]*LW);fc.setViewportTransform([k,0,0,k,-v[0]*LW*k,-v[1]*LH*k]);$("#sv-zl").textContent=Math.round(zoom*100)+"%";guides()}
let drawT=0;
function draw(){if(drawT)return;drawT=requestAnimationFrame(()=>{drawT=0;const pc=$("#sv-pc");if(!pc||!sp0||S.step!==1)return;const el=$("#sv-stage"),d=Math.min(2,devicePixelRatio||1),W=Math.round(el.clientWidth*d),H=Math.round(el.clientHeight*d);if(W<10||H<10)return;paintOn(pc,sp0,W,H,vrect(),setOnly()?{}:{})})}
function redraw(){if(S.step===1&&fc)fc.requestRenderAll();else if(S.step===2)rShot()}
/* ---------- the frame of the chosen print area: the designer drags it, or pulls its corners and sides ---------- */
const frameOnNow=()=>{const o=fc&&fc.getActiveObject();return !!(o&&o.guide)};
const artIn=id=>{const a=areaById(id);return a?(live[a.v]||[]).filter(o=>o.area===id):[]};
const frameArea=()=>{const a=areaById(S.area);return a&&sp0&&!setOnly()&&a.v===sideOf(curView)?a:null};
let frFrom=null,frCtl=null;
function guides(){if(!fc||!sp0)return;const was=frameOnNow(),a=frameArea(),old=fc.getObjects().filter(o=>o.guide);
  if(frFrom)return fc.requestRenderAll();
  swapping=true;if(was)fc.discardActiveObject();old.forEach(o=>fc.remove(o));
  if(a&&(!S.aop||was||sel()||artIn(a.id).length)){const F=frame(a,sp0),z=fc.viewportTransform[0];
    const g=new fabric.Rect({left:F.x,top:F.y,width:F.w*F.u,height:F.h*F.u,originX:"center",originY:"center",angle:F.ang,fill:"rgba(0,0,0,0)",stroke:autoCol()==="#FFFFFF"&&!S.aop?"rgba(255,255,255,.75)":"rgba(28,27,26,.55)",strokeDashArray:[6/z,5/z],strokeWidth:1.2/z,strokeUniform:true,lockRotation:true,lockScalingFlip:true,hoverCursor:"move",excludeFromExport:true,objectCaching:false});
    if(!frCtl){const c=fabric.Object.prototype.controls;frCtl={};["tl","tr","bl","br","mt","mb","ml","mr"].forEach(k=>{frCtl[k]=new fabric.Control(Object.assign({},c[k],{visible:true,actionHandler:k[0]==="m"?c[k].actionHandler:fabric.controlsUtils.scalingEqually}))})}
    g.controls=frCtl;g.guide=1;fc.add(g);fc.sendToBack(g);g.setCoords();if(was)fc.setActiveObject(g)}
  swapping=false;fc.requestRenderAll()}
/* show the handles straight away when the area is still empty */
function frameOn(force){if(!fc||!frameArea()||(!force&&(S.aop||artIn(S.area).length)))return;let g=fc.getObjects().find(o=>o.guide);swapping=true;if(!g&&force){fc.discardActiveObject()}swapping=false;
  if(!g){const k=S.aop;S.aop=null;guides();S.aop=k;g=fc.getObjects().find(o=>o.guide)}if(!g)return;swapping=true;fc.setActiveObject(g);swapping=false;fc.requestRenderAll()}
/* the size in cm above the frame */
function frameTag(ctx,g){const a=frameArea();if(!a)return;const F=frame(a,sp0),z=fc.viewportTransform[0],t=Math.round(F.w)+" × "+Math.round(F.h)+" "+T("cm"),b=g.getBoundingRect(true),px=12.5;
  ctx.save();ctx.font="600 "+px/z+"px Instrument Sans, sans-serif";ctx.direction=document.documentElement.dir==="rtl"?"rtl":"ltr";const w=ctx.measureText(t).width+16/z,h=22/z,x=b.left+b.width/2,y=Math.max(b.top-22/z,(6-fc.viewportTransform[5])/z+h/2);
  ctx.fillStyle="#1C1B1A";ctx.beginPath();const R=h/2,l=x-w/2,q=y-h/2;ctx.moveTo(l+R,q);ctx.arcTo(l+w,q,l+w,q+h,R);ctx.arcTo(l+w,q+h,l,q+h,R);ctx.arcTo(l,q+h,l,q,R);ctx.arcTo(l,q,l+w,q,R);ctx.fill();
  ctx.fillStyle="#fff";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(t,x,y+.5/z);ctx.restore()}
/* where the cloth is in the photo, and what lies under a frame */
function clothOf(sp){if(sp.cloth)return sp.cloth;const w=360,h=Math.round(w*sp.h/sp.w),c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");g.drawImage(sp.mask||sp.img,0,0,w,h);return sp.cloth={w,h,ch:sp.mask?0:3,d:g.getImageData(0,0,w,h).data}}
function inPoly(p,x,y){let c=false;for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)if((p[i+1]>y)!==(p[j+1]>y)&&x<(p[j]-p[i])*(y-p[i+1])/(p[j+1]-p[i+1])+p[i])c=!c;return c}
function under(a,F,sp){const C=clothOf(sp),H=LW*sp.h/sp.w,ge=sp.ge||{},Q=ge.Q||{},t=(F.ang||0)*Math.PI/180,own=isSleeve(a.id)?ge[/ls$/.test(a.id)?"R":"L"]:null,N=11,o={on:0,sleeve:0,pocket:0,hood:0,band:0};
  const hit=(l,x,y)=>Array.isArray(l)&&l.some(p=>Array.isArray(p)&&inPoly(p,x,y));
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const lx=(i/(N-1)-.5)*F.w*F.u,ly=(j/(N-1)-.5)*F.h*F.u,x=(F.x+lx*Math.cos(t)-ly*Math.sin(t))/LW,y=(F.y+lx*Math.sin(t)+ly*Math.cos(t))/H,q=(clamp(Math.floor(y*C.h),0,C.h-1)*C.w+clamp(Math.floor(x*C.w),0,C.w-1))*4+C.ch;
    if(x<0||y<0||x>1||y>1||C.d[q]<128)continue;if(own&&own.length>5&&!inPoly(own,x,y))continue;o.on++;
    if(!own){if([ge.L,ge.R].some(p=>p&&p.length>5&&inPoly(p,x,y)))o.sleeve++;if(!patchP()&&hit(Q.p,x,y))o[ge.lp?"band":"pocket"]++;if(!patchH()&&hit(Q.h,x,y))o.hood++;if(hit(Q.r,x,y))o.band++}}
  Object.keys(o).forEach(k=>o[k]/=N*N);
  /* the middle of the top and of the bottom edge must lie on the cloth */
  o.mid=own||[-.5,.5].every(e=>{const ly=e*F.h*F.u,x=(F.x-ly*Math.sin(t))/LW,y=(F.y+ly*Math.cos(t))/H;return x>=0&&y>=0&&x<1&&y<1&&C.d[(Math.floor(y*C.h)*C.w+Math.floor(x*C.w))*4+C.ch]>=128});return o}
const fits=(a,F,q)=>{const o=under(a,F,sp0);return o.on>=q.need&&(o.mid||!q.mid)};
function setFrame(a,F){const S0=stdFrame(a,sp0),t=(S0.ang||0)*Math.PI/180,x=(F.x-S0.x)/S0.u,y=(F.y-S0.y)/S0.u,r=v=>Math.round(v*10)/10,c={dx:r(x*Math.cos(t)+y*Math.sin(t)),dy:r(-x*Math.sin(t)+y*Math.cos(t)),w:r(F.w),h:r(F.h)};
  S.fr=S.fr||{};if(!c.dx&&!c.dy&&Math.abs(c.w-S0.w)<.06&&Math.abs(c.h-S0.h)<.06)delete S.fr[a.id];else S.fr[a.id]=c}
/* every print method has its own smallest and largest size (C.LIM); the method a place starts with always allows the standard frame */
/* the longest print that fits a real garment, in cm: the photos show some garments longer than they are */
const garLen=x=>x.g==="Kids"||/^(kids|girls|boys|baby)/i.test(x.n)?45:x.t==="bottom"||isLong(x)||BELT.test(x.n)?100:70;
const methAt=id=>S.meth[id]||defMeth(id);
function frameLimits(a,m){const F=stdFrame(a,sp0),own=defMeth(a.id);m=m||methAt(a.id);const l=C.LIM[m];if(!l)return {w:Math.max(a.max?a.max[0]*.98:40,F.w),h:Math.max(a.max?a.max[1]*.98:53,F.h),mw:Math.min(3,F.w),mh:Math.min(3,F.h)};
  return {w:m===own?Math.max(l[0],F.w):l[0],h:Math.max(Math.min(l[1],garLen(it())),m===own?F.h:0),mw:Math.min(l[2],F.w),mh:Math.min(l[2],F.h)}}
/* a new method: the frame shrinks to what the method can do, and opens again when the next one can do more */
function setMeth(id,m){const a=areaById(id);if(!a||!sp0||a.v!==sp0.side||sp0.pid&&sp0.pid!==S.pid){S.meth[id]=m;return}
  const c=S.fr&&S.fr[id],q=frameStart(a),B=c&&!c.au?q.F:stdFrame(a,sp0);S.meth[id]=m;const L=frameLimits(a),w=clamp(B.w,L.mw,L.w),h=clamp(B.h,L.mh,L.h),t=(B.ang||0)*Math.PI/180,dy=-(B.h-h)/2*B.u;
  const k=Math.min(w/B.w,h/B.h),k0=c&&c.au||1;frameTo(a,q,Object.assign({},B,{w,h,x:B.x-dy*Math.sin(t),y:B.y+dy*Math.cos(t)}),k/k0);if((!c||c.au)&&S.fr[id])S.fr[id].au=k;guides()}
/* the method of this product that prints the largest, when it is larger than the one in use */
function biggerMeth(a){const m=methAt(a.id),L=frameLimits(a),g=garLen(it()),ar=k=>C.LIM[k][0]*Math.min(g,C.LIM[k][1]),l=rules(it()).meth.filter(k=>k!==m&&C.LIM[k]&&C.LIM[k][0]>=L.w&&Math.min(g,C.LIM[k][1])>=Math.floor(L.h)&&ar(k)>L.w*L.h*1.05);return l.sort((x,y)=>C.LIM[y][0]*C.LIM[y][1]-C.LIM[x][0]*C.LIM[x][1])[0]||""}
const limTxt=(m,L)=>C.LIM[m]?esc(T("Size with {0}: {1} to {2} cm")).replace("{0}",esc(T(C.M[m][0]))).replace("{1}",`<span data-noi18n>${ltr(String(C.LIM[m][2]))}</span>`).replace("{2}",`<span data-noi18n>${ltr(Math.min(C.LIM[m][0],L.w)+" × "+Math.min(C.LIM[m][1],Math.round(L.h)))}</span>`):"";
function frameMore(){const a=frameArea();if(!a||!C.LIM[methAt(a.id)])return "";const F=frame(a,sp0),L=frameLimits(a),k=biggerMeth(a);return `<p class="sm">${limTxt(methAt(a.id),L)}</p>${k&&(F.w>L.w-.6||F.h>L.h-.6)?`<button type="button" class="sv-btn ghost wide" data-bigm="${k}">${esc(T("Print bigger with {0}")).replace("{0}",esc(T(C.M[k][0])))}</button>`:""}`}
function frameStart(a){const F=frame(a,sp0),s0=under(a,stdFrame(a,sp0),sp0),std=s0.on;return {F,mid:s0.mid&&under(a,F,sp0).mid,last:F,need:Math.min(.92,std)-.02,L:frameLimits(a),art:artIn(a.id).map(o=>({o,x:o.left-F.x,y:o.top-F.y,sx:o.scaleX,sy:o.scaleY}))}}
/* the artwork travels with its frame, and grows or shrinks with it */
function frameTo(a,q,F,k){setFrame(a,F);q.last=F;if(!k){const kw=F.w/q.F.w,kh=F.h/q.F.h;k=Math.min(kw,kh);
    /* only one side was pulled in: the artwork stays as it is while it still fits */
    if(k<1&&Math.max(kw,kh)>.995){const t=-(F.ang||0)*Math.PI/180,byW=kw<kh,half=(byW?F.w:F.h)*F.u/2;k=Math.min(1,...q.art.map(m=>half/Math.max(1,byW?Math.abs(m.x*Math.cos(t)-m.y*Math.sin(t))+m.o.width*m.sx/2:Math.abs(m.x*Math.sin(t)+m.y*Math.cos(t))+m.o.height*m.sy/2)))}}
  q.art.forEach(m=>{m.o.set({left:F.x+m.x*k,top:F.y+m.y*k,scaleX:m.sx*k,scaleY:m.sy*k});m.o.setCoords()})}
function frameDrag(g,corner){const a=frameArea();if(!a)return;const q=frFrom||(frFrom=frameStart(a)),F0=q.F,u=F0.u,ok=F=>fits(a,F,q),old=q.last;let tries;
  if(!corner){let x=g.left,y=g.top;const cx=(sp0.ge.cx||.5)*LW;if(sp0.ge.b&&!isSleeve(a.id)&&Math.abs(x-cx)<.7*u)x=cx;
    tries=[{x,y},{x,y:old.y},{x:old.x,y}].map(p=>Object.assign({},F0,p))}
  else{const L=q.L,sx=/l$/.test(corner)?-1:/r$/.test(corner)?1:0,sy=/^t/.test(corner)?-1:/^b/.test(corner)?1:0,t=(F0.ang||0)*Math.PI/180;
    let w=sx?clamp(g.width*g.scaleX/u,L.mw,L.w):F0.w,h=sy?clamp(g.height*g.scaleY/u,L.mh,L.h):F0.h;
    const mk=(w,h)=>{const dx=(w-F0.w)/2*sx*u,dy=(h-F0.h)/2*sy*u;return Object.assign({},F0,{w,h,x:F0.x+dx*Math.cos(t)-dy*Math.sin(t),y:F0.y+dx*Math.sin(t)+dy*Math.cos(t)})};
    tries=[mk(w,h),mk(w,old.h),mk(old.w,h)]}
  const F=tries.find(ok)||old;frameTo(a,q,F);g.set({left:F.x,top:F.y,scaleX:F.w*u/g.width,scaleY:F.h*u/g.height});g.setCoords();frameNums();fc.requestRenderAll()}
/* typed sizes and the reset button */
function frameSize(w,h){const a=frameArea();if(!a)return;const q=frameStart(a),L=q.L;let W=clamp(w||q.F.w,L.mw,L.w),H=clamp(h||q.F.h,L.mh,L.h),F;const want=[W,H],t=(q.F.ang||0)*Math.PI/180,at=(w,h)=>{const d=(h-q.F.h)/2*q.F.u;return Object.assign({},q.F,{w,h,x:q.F.x-d*Math.sin(t),y:q.F.y+d*Math.cos(t)})};
  for(let i=0;i<60;i++){F=at(W,H);if(fits(a,F,q))break;if(w)W=q.F.w+(W-q.F.w)*.93;if(h)H=q.F.h+(H-q.F.h)*.93}
  if(!fits(a,F,q))F=q.F;frameTo(a,q,F);guides();commit();side();if(want[0]-F.w>.6||want[1]-F.h>.6||(w||0)>L.w||(h||0)>L.h)toast(T("This is the largest frame that fits here."))}
function frameReset(){const a=frameArea();if(!a)return;frameTo(a,frameStart(a),stdFrame(a,sp0));setMeth(a.id,methAt(a.id));guides();commit();side()}
function frameNote(){const a=frameArea();if(!a)return "";const F=frame(a,sp0),o=under(a,F,sp0),x=it(),cx=(sp0.ge.cx||.5)*LW;
  const m=a.v!=="back"&&sp0.ge.b&&!isSleeve(a.id)&&!/^(hm|o[lr])$/.test(a.id)&&openOf(sp0)&&Math.abs(F.x-cx)<F.w*F.u/2-.3*F.u?"The design is split at the opening: half on each side.":o.pocket>.04?"The print crosses the pocket. We will check it with you.":!isSleeve(a.id)&&o.sleeve>.08||o.hood>.08&&S.fr&&S.fr[a.id]||o.band>.05?"The print crosses a seam. We will check it with you.":C.LIM[methAt(a.id)]&&(F.w>41||F.h>54)?"This is a very large print. It can change the final price.":"";return m?esc(T(m)):""}
function frameNums(){const a=frameArea();if(!a)return;const F=frame(a,sp0),w=$("#sv-fw"),h=$("#sv-fh"),n=$("#sv-fn"),b=$("#sv-f0");if(w)w.value=Math.round(F.w*10)/10;if(h)h.value=Math.round(F.h*10)/10;if(n){n.innerHTML=frameNote();n.hidden=!n.innerHTML}if(b)b.disabled=!(S.fr&&S.fr[a.id]);const e=$("#sv-fm");if(e)e.innerHTML=frameMore()}
function frameBox(){const a=frameArea();if(!a)return "";const F=frame(a,sp0),L=frameLimits(a),n=frameNote(),v=x=>Math.round(x*10)/10,inp=(id,l,x,mn,mx)=>`<label class="sv-lab" for="${id}">${esc(T(l))}<input id="${id}" type="number" inputmode="decimal" min="${v(mn)}" max="${v(mx)}" step="0.5" value="${v(x)}"></label>`;
  return `<div class="ds-frm"><h3>${esc(T("Print frame"))}</h3><p class="sm">${esc(T("Drag the frame to move it. Pull a corner or a side to make it bigger or smaller."))}</p><div class="fr-n">${inp("sv-fw","Width (cm)",F.w,L.mw,L.w)}${inp("sv-fh","Height (cm)",F.h,L.mh,L.h)}</div>
   <div class="ds-act">${sel()?`<button type="button" data-fr="on">${esc(T("Move the frame"))}</button>`:""}<button type="button" id="sv-f0" data-fr="std"${S.fr&&S.fr[a.id]?"":" disabled"}>${esc(T("Standard position"))}</button></div><div id="sv-fm">${frameMore()}</div><p class="ok low" id="sv-fn"${n?"":" hidden"}>${n}</p></div>`}
/* one line for the order: size, and how far the frame was moved from its standard place */
function frameTxt(id){const a=areaById(id),sp=a&&specs[S.pid+"-"+a.v];if(!a||!sp)return "";const F=frame(a,sp),c=S.fr&&S.fr[id],n=x=>Math.round(Math.abs(x)*10)/10,l=[`<span data-noi18n>${n(F.w)} × ${n(F.h)}</span> ${esc(T("cm"))}`],mv=(x,p,m)=>{if(Math.abs(x)>=.5)l.push(esc(T(x>0?p:m)).replace("{0}",n(x)))};
  if(c){const S0=stdFrame(a,sp);mv(c.dx,"moved {0} cm to the right","moved {0} cm to the left");mv(c.dy,"moved {0} cm down","moved {0} cm up")}return l.join(document.documentElement.dir==="rtl"?"، ":", ")}
function setArea(id){const a=areaById(id);if(!a)return;S.area=id;save();if(isSleeve(id)){if(curView!==id)return openView(id)}else if(sideOf(curView)!==a.v||isSleeve(curView))return openView(a.v);guides();frameOn();side()}
/* the picture travels to a place and comes closer to it */
let glideN=0;
function near(id,m){const a=areaById(id);if(!a||!sp0||S.step!==1)return;const F=frame(a,sp0),H=LW*sp0.h/sp0.w;let c=[F.x/LW,F.y/H],z;if(m){const o=sel()||artIn(id)[0];if(o){const q=o.getCenterPoint();c=[q.x/LW,q.y/H]}z=m}else{const t=F.ang*Math.PI/180,w=(Math.abs(F.w*Math.cos(t))+Math.abs(F.h*Math.sin(t)))*F.u/LW,h=(Math.abs(F.w*Math.sin(t))+Math.abs(F.h*Math.cos(t)))*F.u/H,el=$("#sv-stage"),b=fitView(sp0,el.clientWidth,el.clientHeight,sp0.box,padv());z=clamp(Math.min(b[2]/(w*1.9),b[3]/(h*1.7)),1,2.3);if(z<1.2){z=1}}
  const z0=zoom,c0=zoom>1.001?cen.slice():[.5,.5],n=++glideN;if(z===1&&z0<=1.001)return;const D_=matchMedia("(prefers-reduced-motion:reduce)").matches?1:420,t0=performance.now();
  const step=()=>{if(n!==glideN||!fc||S.step!==1)return;const k=Math.min(1,(performance.now()-t0)/D_),e=1-Math.pow(1-k,3);zoom=k===1?z:z0+(z-z0)*e;cen=[c0[0]+(c[0]-c0[0])*e,c0[1]+(c[1]-c0[1])*e];place0();if(k<1)requestAnimationFrame(step)};step()}
/* put something in the chosen area */
async function place(o,kind,fill,x){if(setOnly()||!sp0||sp0.pid!==S.pid||(areaById(S.area)||{}).v!==sideOf(curView))await openView(isSleeve(S.area)?S.area:areaById(S.area).v);
  const a=areaById(S.area),F=frame(a,sp0);Object.assign(o,x||{});o.area=a.id;o.kind=kind;o.objectCaching=false;
  /* words on a long sleeve run down the arm */
  /* something is already in this place: use the empty part above or below it */
  const oth=(live[a.v]||[]).filter(q=>q!==o&&q.area===a.id),T0=F.ang*Math.PI/180;let FH=F.h*F.u,sh=0,squeezed=false;
  if(oth.length&&kind!=="patch"){let t=1e9,b=-1e9;oth.forEach(q=>{const c=q.getCenterPoint(),y=-(c.x-F.x)*Math.sin(T0)+(c.y-F.y)*Math.cos(T0),h=(turned(q,F)?q.getScaledWidth():q.getScaledHeight())/2;t=Math.min(t,y-h);b=Math.max(b,y+h)});const up=t+FH/2,dn=FH/2-b,g=Math.max(up,dn);
    if(g>FH*.12){sh=dn>=up?FH/2-dn/2:-FH/2+up/2;FH=g*.94;squeezed=true}else if(kind==="acc"){sh=F.h*F.u*.5;squeezed=true}else if(kind==="text"||kind==="name"){FH*=.2;sh=F.h*F.u*.4;squeezed=true}}
  const turn=(kind==="text"||kind==="name")&&FH>F.w*F.u*2&&o.width>o.height*1.6,ow=o.width*(o.scaleX||1),oh=o.height*(o.scaleY||1);
  const k=Math.min(F.w*F.u*(fill||.8)/(turn?oh:ow),FH*(fill||.8)/(turn?ow:oh));o.scaleX=(o.scaleX||1)*k;o.scaleY=(o.scaleY||1)*k;
  /* big pictures sit at the top of the frame, like a real chest print */
  const dy=squeezed?sh:F.ang||!sp0.ge.b?0:-Math.max(0,(F.h*F.u-o.getScaledHeight())/2)*(/ff|bf/.test(a.id)?.75:0);
  o.set({left:F.x-(squeezed?Math.sin(T0)*dy:0),top:F.y+(squeezed?Math.cos(T0):1)*dy,originX:"center",originY:"center",angle:F.ang+(turn?(a.id.endsWith("ls")?90:-90):0)});
  if(/^b?[lr]f$/.test(a.id)){if(!turn&&!squeezed)o.top-=F.h*F.u*.2;legFit(o,a,F)}
  o.setCoords();(live[a.v]=live[a.v]||[]).push(o);fc.add(o);fc.setActiveObject(o);guides();commit();side();if(!typing)toast(T("Added to")+" "+areaName(a))}
/* down the whole leg: the leg gets thinner, so the design is as wide as the leg where it lies, and nothing is cut off */
function legFit(o,a,F){const L=legsOf(sp0);if(!L)return;const u=LW/L.w,rt=a.id.slice(-2)[0]==="l",tn=turned(o,F),sw=tn?o.getScaledHeight():o.getScaledWidth(),hh=(tn?o.getScaledWidth():o.getScaledHeight())/2;let mn=1e9;[-1,-.5,0,.5,1].forEach(k=>{const r=L.row((o.top+k*hh)/u);mn=Math.min(mn,(rt?r.r-r.ir:r.il-r.l)*u)});const z=Math.min(1,mn*.86/sw),m=L.row(o.top/u);if(z<1){o.scaleX*=z;o.scaleY*=z}o.left=(rt?m.ir+m.r:m.l+m.il)/2*u}
const turned=(o,F)=>{const q=Math.abs(((o.angle-F.ang)%180+180)%180-90);return q<45};
const sel=()=>{const o=fc&&fc.getActiveObject();return o&&!o.guide?o:null};
function drop(o){const l=live[sideOf(curView)]||[],i=l.indexOf(o);if(i>=0)l.splice(i,1);fc.remove(o);fc.discardActiveObject();guides();frameOn();commit();side()}
/* move an item to another area, keeping it as large as fits */
async function moveTo(o,id){const a=areaById(id),from=areaById(o.area);if(!a)return;const vw=isSleeve(id)?id:a.v;if(id===o.area)return near(id);S.area=id;if(curView!==vw)await openView(vw);S.area=id;const l=live[from.v];l.splice(l.indexOf(o),1);swapping=true;fc.remove(o);swapping=false;const sm=S.meth[from.id];if(sm&&!S.meth[id])S.meth[id]=sm;S.area=id;const kd=o.kind,x={};o.scaleX=o.scaleY=1;await place(o,kd,.8,x);if(o.acc)accSize(o);movedFrom={o,from:from.id};near(id);side()}
let movedFrom=null;

/* ---------- left panel ---------- */
let tcol="",tfont="Instrument Sans",tsty=0,shown=60;
const FONTS=[["Instrument Sans","Clean"],["Bebas Neue","Bold block"],["Playfair Display","Elegant serif"],["Pacifico","Script"],["Permanent Marker","Marker"],["Space Mono","Tech mono"],["Cairo","Arabic modern"],["Amiri","Arabic classic"],["Reem Kufi","Arabic Kufi"],["Lalezar","Arabic display"]];
const TSTY=[["Classic",{}],["Outline",{fill:"rgba(0,0,0,0)",stroke:"#1C1B1A",strokeWidth:2}],["Shadow",{shadow:"3px 3px 0 rgba(0,0,0,0.35)"}],["Varsity",{stroke:"#FFFFFF",strokeWidth:3,paintFirst:"stroke",fontFamily:"Bebas Neue"}],["Neon",{fill:"#FF4D2E",shadow:"0 0 12px rgba(255,77,46,0.9)"}],["Stamp",{fontFamily:"Space Mono",fontWeight:"bold",charSpacing:200}],["Script",{fontFamily:"Pacifico"}],["Luxury",{fontFamily:"Playfair Display",charSpacing:300,fill:"#B8902F"}]];
const IDEAS=["Made in Egypt","Est. 2026","Team spirit","Good vibes only","Stay humble, hustle hard","Family reunion","Cairo nights","يلا بينا","أهل الخير","Dream big"];
const NST=[{n:"Classic",f:"Instrument Sans",c:"#1C1B1A",demo:"Laila",o:{fontWeight:"bold"}},{n:"Varsity",f:"Bebas Neue",c:"#C92A0F",demo:"LAILA",o:{stroke:"#1C1B1A",strokeWidth:3,paintFirst:"stroke"},up:1},{n:"Script",f:"Pacifico",c:"#1C1B1A",demo:"Laila"},{n:"Luxury",f:"Playfair Display",c:"#B8902F",demo:"LAILA",o:{charSpacing:400},up:1},{n:"Street",f:"Permanent Marker",c:"#1C1B1A",demo:"Laila"},{n:"Arabic Kufi",f:"Reem Kufi",c:"#1C1B1A",demo:"ليلى"},{n:"Arabic classic",f:"Amiri",c:"#1C1B1A",demo:"ليلى"},{n:"Cartouche",f:"Playfair Display",c:"#B8902F",demo:"LAILA",frame:"cartouche",up:1},{n:"Badge",f:"Bebas Neue",c:"#FFFFFF",demo:"LAILA",frame:"badge",up:1}];
const TPL=[{n:"Brand basic",d:"Logo text on the chest, big brand on the back",f:[["lc","BRAND",{fontFamily:"Bebas Neue",fontSize:60}],["bf","BRAND",{fontFamily:"Bebas Neue",fontSize:140}]]},
 {n:"Team kit",d:"Team name on the front, name and number on the back",f:[["ff","TEAM NAME",{fontFamily:"Bebas Neue",fontSize:110,stroke:"#fff",strokeWidth:3,paintFirst:"stroke",fill:"#C92A0F"}],["bu","PLAYER",{fontFamily:"Bebas Neue",fontSize:80}],["bf","10",{fontFamily:"Bebas Neue",fontSize:300}]]},
 {n:"Event",d:"Event name and date",f:[["ff","CAIRO RUN\n2026",{fontFamily:"Bebas Neue",fontSize:120,textAlign:"center"}]]},
 {n:"Staff",d:"Small logo and a role on the back",f:[["lc","LOGO",{fontFamily:"Instrument Sans",fontWeight:"bold",fontSize:50}],["bu","STAFF",{fontFamily:"Bebas Neue",fontSize:90}]]},
 {n:"Arabic quote",d:"A short Arabic phrase",f:[["ff","يلا بينا",{fontFamily:"Lalezar",fontSize:150}]]},
 {n:"Minimal",d:"One small word in the middle",f:[["cc","simple.",{fontFamily:"Playfair Display",fontSize:70}]]}];
/* average brightness of the all-over pattern, so new text is readable on it */
let aopLum={k:"",v:0};
function aopBright(){const K=(AI[S.aop.key]||{}).key;if(aopLum.k===K)return aopLum.v;const c=document.createElement("canvas");c.width=c.height=24;const g=c.getContext("2d");try{g.fillStyle="#fff";g.fillRect(0,0,24,24);g.drawImage(aopImg,0,0,24,24);const d=g.getImageData(0,0,24,24).data;let t=0;for(let i=0;i<d.length;i+=4)t+=d[i]*.3+d[i+1]*.59+d[i+2]*.11;aopLum={k:K,v:t/576};return aopLum.v}catch(e){return 255}}
function autoCol(){const x=it();if(!x)return "#1C1B1A";if(S.aop&&aopImg&&cutKey((areaById(S.area)||{}).v==="back"?"bk":isSleeve(S.area)?S.area.slice(-2):"fl")===S.aop.key)return aopBright()<120?"#FFFFFF":"#1C1B1A";const c=(canRecolour(x)?S.col:x.v.front[5])||"#FFFFFF";const v=c.match(/\w\w/g).map(h=>parseInt(h,16));return (v[0]*.3+v[1]*.59+v[2]*.11)<120?"#FFFFFF":"#1C1B1A"}
const TABS=[["g","Graphics"],["c","Countries"],["a","Art"]];
const RELIG=/^(d7_6[5-9]|d2_1[67])_/;
/* designs of the open tab. Religious words are offered for wall art and print, never for clothes */
function pool(){const wall=/^(print|flat)$/.test(it().t);return DES.list.filter(d=>(S.tab==="c"?d.cats.some(c=>c[0]==="@"):d.kind===S.tab)&&(wall||!RELIG.test(d.key)))}
const catsOf=l=>{const n={};l.forEach(d=>d.cats.forEach(c=>{if((c[0]==="@")===(S.tab==="c"))n[c]=(n[c]||0)+1}));return Object.keys(DES.cats).filter(c=>n[c])};
const fold=s=>String(s).toLowerCase().replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي");
let query="";
/* design names are English; in Arabic they read as "Animals, design 12", and common Arabic words find the English names */
let nameOf=d=>!ar()?d.n:T(d.cats[0]?DES.cats[d.cats[0]]:"Designs")+"، "+T("Design")+" "+(DES.list.indexOf(d)+1);
const words=w=>{const q=window.PT_ARQ||{},k=Object.keys(q).filter(x=>{const f=fold(x);return f===w||"ال"+f===w||(w.length>2&&f.startsWith(w))});return [w,...k.map(x=>q[x])]};
function found(){const l=pool(),q=fold(query.trim()),qs=q.split(/\s+/).map(words);return l.filter(d=>(!S.cat||d.cats.includes(S.cat))&&(!q||qs.every(ws=>{const h=fold(d.n+" "+d.cats.map(c=>DES.cats[c]+" "+T(DES.cats[c])).join(" "));return ws.some((w,i)=>i?(" "+h).includes(" "+w):h.includes(w))})))}
function gridHtml(){const l=found();return l.length?`<div class="ds-g">${l.slice(0,shown).map(d=>`<button type="button" data-des="${d.key}" class="${d.kind}${(beltPick&&beltOn()?S.belt.key:S.aop&&(cutsOn()?cutKey(cutOn):S.aop.key))===d.key?" on":""}" aria-label="${esc(nameOf(d))}" title="${esc(nameOf(d))}"><img alt="" data-dt="${d.key}" width="100" height="100"></button>`).join("")}</div>${l.length>shown?`<div id="sv-more" class="ds-more"></div>`:""}`:`<p class="sv-note">${esc(T("Nothing found. Try another word, or press All."))}</p>`}
let io=null;
function wireGrid(){const p=$("#sv-panel");$$("img[data-dt]",p).forEach(im=>{if(im.src)return;DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{})});if(io)io.disconnect();const m=$("#sv-more");if(m){io=new IntersectionObserver(e=>{if(e[0].isIntersecting){io.disconnect();const from=shown;shown+=60;const l=found().slice(from,shown),g=$(".ds-g",p),t=document.createElement("div");t.innerHTML=l.map(d=>`<button type="button" data-des="${d.key}" class="${d.kind}" aria-label="${esc(nameOf(d))}" title="${esc(nameOf(d))}"><img alt="" data-dt="${d.key}" width="100" height="100"></button>`).join("");while(t.firstChild)g.appendChild(t.firstChild);if(found().length<=shown)m.remove();wireGrid()}},{root:phone()?null:p,rootMargin:"400px"});io.observe(m)}}
function regrid(){shown=60;$("#sv-grid").innerHTML=gridHtml();wireGrid()}
const SWN={"#1C1B1A":"Black","#FFFFFF":"White","#C92A0F":"Red","#FF4D2E":"Orange","#B8902F":"Gold","#26345E":"Navy","#2F57B8":"Royal blue","#2F5240":"Bottle green","#7A2433":"Burgundy","#E9C3C0":"Blush","#D7A532":"Mustard","#6B7550":"Olive"};
const swatches=(name,cur)=>{const cs=["#1C1B1A","#FFFFFF","#C92A0F","#FF4D2E","#B8902F","#26345E","#2F57B8","#2F5240","#7A2433","#E9C3C0","#D7A532","#6B7550"];return `<div class="sv-sw">${cs.map(c=>`<button type="button" data-${name}="${c}" style="--c:${c}" class="${cur===c?"on":""}" aria-label="${esc(T(SWN[c]))}" title="${esc(T(SWN[c]))}"></button>`).join("")}<input type="color" data-${name}-own value="${/^#\w{6}$/.test(cur)?cur:"#1C1B1A"}" aria-label="${esc(T("Your own colour"))}"></div>`};
const colours=(cur=S.col)=>`<div class="sv-cols">${C.COL.map(([n,h])=>`<button type="button" class="sv-col${cur.toUpperCase()===h?" on":""}" data-col="${h}" data-coln="${esc(n)}" style="--c:${h}" aria-pressed="${cur.toUpperCase()===h}"><span></span><small>${esc(T(n))}</small></button>`).join("")}<label class="sv-own"><input type="color" id="sv-own" value="${esc(cur)}"><span>${esc(T("Your own colour"))}</span></label></div>`;
/* one colour, or a colour for each part of a hoodie */
const partNote=()=>`<div class="ok low">${esc(T("A hoodie with coloured parts is cut and sewn for you. The minimum quantity and the price are usually higher than for one colour. We confirm both with you before you pay."))}</div>`;
function colourBox(x){const L=partsOf(x);if(!L.length)return colours();const on=!!S.parts;if(!L.some(p=>p[0]===partOn))partOn="b";
  return `<div class="seg pt-seg"><button type="button" data-pm="0" class="${on?"":"on"}" aria-pressed="${!on}">${esc(T("One colour"))}</button><button type="button" data-pm="1" class="${on?"on":""}" aria-pressed="${on}">${esc(T("Colour by part"))}</button></div>`+(!on?colours():
   `<h3>${esc(T("1. Choose a part"))}</h3><div class="pt-l">${L.map(([k,l])=>`<button type="button" data-pt="${k}" class="${partOn===k?"on":""}" aria-pressed="${partOn===k}"><i style="--c:${partCol(k)[0]}"></i><span><b>${esc(T(l))}</b><small>${esc(T(partCol(k)[1]))}</small></span></button>`).join("")}</div>
    <h3>${esc(T("2. Choose its colour"))}</h3>${colours(partCol(partOn)[0])}${x.pcs?"":`<h3>${esc(T("Ready combinations"))}</h3><div class="pt-c">${combos().map(([n],i)=>`<button type="button" data-combo="${i}"><canvas width="220" height="220"></canvas><small>${esc(T(n))}</small></button>`).join("")}</div>${partNote()}`}`)}
async function comboPics(){const l=$$("[data-combo]");if(!l.length)return;const pid=S.pid,s=await spec("front");if(!s||S.pid!==pid)return;for(const b of l){if(!b.isConnected)return;const c=comboOf(combos()[+b.dataset.combo][1]),o={w:220,h:220,view:fitView(s,220,220,s.box,1.06),col:c.col,parts:partHex(c.parts)},g=$("canvas",b).getContext("2d");g.clearRect(0,0,220,220);g.drawImage(SVK.draw(s,o),0,0);await new Promise(r=>setTimeout(r))}}
function setCol(h,n){if(S.parts&&S.tool==="col"&&partOn!=="b")S.parts=Object.assign({},S.parts,{[partOn]:[h,n]});else{if(S.parts)partsOf(it()).forEach(([k])=>{if(k!=="b"&&!S.parts[k])S.parts=Object.assign({},S.parts,{[k]:[S.col,S.colN]})});S.col=h;S.colN=n}}
function partMode(on){if(on===!!S.parts)return;if(on){S.parts={};partsOf(it()).forEach(([k])=>{if(k!=="b")S.parts[k]=[S.col,S.colN]});partOn="s";if(it().pcs)partOn="b";else if(!partsOf(it()).some(p=>p[0]==="s"))partOn="h"}else S.parts=null;commit();panel();side();redraw()}
function panel(){const p=$("#sv-panel");if(!p)return;const x=it();if(S.tool==="des"&&S.tab==="p")S.tool="pat";if(S.tool==="pat")S.tab="p";if(!toolsOf(x).some(t=>t[0]===S.tool)){S.tool="des";if(S.tab==="p")S.tab="g"}const k=S.tool;$$(".ds-rail [data-tool]").forEach(b=>{const on=b.dataset.tool===k;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  if(k==="des"||k==="pat"){const cs=catsOf(pool());if(S.cat&&!cs.includes(S.cat))S.cat="";
    p.innerHTML=`<h2>${esc(T(k==="pat"?"All-over print":"Designs"))}</h2>${k==="pat"?"":`<div class="ds-tabs" role="tablist">${TABS.map(([t,l])=>`<button type="button" role="tab" data-tab="${t}" aria-selected="${S.tab===t}" class="${S.tab===t?"on":""}">${esc(T(l))}</button>`).join("")}</div>`}${S.tab==="p"&&canAop(x)?cutBox():""}
     <input type="search" id="sv-dq" class="ds-s" value="${esc(query)}" placeholder="${esc(T(S.tab==="p"?"Search patterns":"Search designs"))}" aria-label="${esc(T("Search designs"))}">
     <div class="ds-ch"><button type="button" data-cat="" class="${S.cat?"":"on"}">${esc(T("All"))}</button>${cs.map(c=>`<button type="button" data-cat="${esc(c)}" class="${S.cat===c?"on":""}">${esc(T(DES.cats[c]))}</button>`).join("")}</div>
     ${S.tab==="p"&&!canAop(x)?`<p class="sv-note">${esc(T("On this product a pattern fills the print area only."))}</p>`:""}<div id="sv-grid">${gridHtml()}</div>`;shown=60;wireGrid();const on=$(".ds-ch .on",p);if(on&&phone())on.scrollIntoView({block:"nearest",inline:"center"})}
  else if(k==="text")p.innerHTML=`<h2>${esc(T("Text"))}</h2><label class="sv-lab" for="sv-tx">${esc(T("Your text"))}</label><textarea id="sv-tx" rows="2" placeholder="${esc(T("Type any sentence, in English or Arabic"))}"></textarea>
    <p class="sv-lab">${esc(T("Font"))}</p><div class="sv-fonts">${FONTS.map(([f,l])=>`<button type="button" data-font="${f}" class="${tfont===f?"on":""}" style="font-family:'${f}'">${esc(T(l))}</button>`).join("")}</div>
    <p class="sv-lab">${esc(T("Style"))}</p><div class="sv-tsty">${TSTY.map(([n],i)=>`<button type="button" data-tsty="${i}" class="${tsty===i?"on":""}">${esc(T(n))}</button>`).join("")}</div>
    <p class="sv-lab">${esc(T("Colour"))}</p>${swatches("tcol",tcol||autoCol())}<button type="button" class="sv-btn wide" data-act="addtext">${esc(T("Add text"))}</button>
    <h3>${esc(T("Need an idea?"))}</h3><div class="ds-ch wrap">${IDEAS.map(i=>`<button type="button" data-idea="${esc(i)}">${esc(i)}</button>`).join("")}</div>
    ${x.t==="top"&&!isSet(x)?`<h3>${esc(T("Ready layouts"))}</h3><div class="sv-tpls">${TPL.map((t,i)=>`<button type="button" data-tpl="${i}"><b>${esc(T(t.n))}</b><small>${esc(T(t.d))}</small></button>`).join("")}</div>`:""}`;
  else if(k==="names"){const fr=DES.list.filter(d=>d.kind==="n");p.innerHTML=`<h2>${esc(T("Names"))}</h2><label class="sv-lab" for="sv-nm">${esc(T("Name"))}</label><input id="sv-nm" type="text" maxlength="24" value="${esc(nameTx)}" placeholder="${esc(T("e.g. Laila or ليلى"))}">
    <p class="sv-lab">${esc(T("Press a style to add the name"))}</p><div class="sv-nstyles">${NST.map((s,i)=>`<button type="button" data-nst="${i}"><span style="font-family:'${s.f}';color:${s.c==="#FFFFFF"?"#1C1B1A":s.c}">${esc(s.demo)}</span><small>${esc(T(s.n))}</small></button>`).join("")}</div>
    <h3>${esc(T("Name frames"))}</h3><p class="sv-note">${esc(T("Your name goes inside the frame."))}</p><div class="ds-g">${fr.map(d=>`<button type="button" data-frame="${d.key}" class="g" aria-label="${esc(nameOf(d))}"><img alt="" data-dt="${d.key}" width="100" height="100"></button>`).join("")}</div>
    <p class="sv-note">${esc(T("Team order? Add a list of names at the Sizes step. We print each name on its own piece."))}</p>`;wireGrid()}
  else if(k==="up")upPanel(p,x);
  else if(k==="emb")embPanel(p,x);
  else if(k==="acc")accPanel(p,x);
  else if(k==="belt")p.innerHTML=`<h2>${esc(T("Belt"))}</h2><p class="sv-note">${esc(T("A wide belt over the waist: plain, with a pattern or embroidered."))}</p>${beltBox()}`,$$("[data-bt=pick] img",p).forEach(im=>DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{}));
  else if(k==="col")p.innerHTML=`<h2>${esc(T("Colour"))}</h2>${colourBox(x)+(S.aop?`<p class="sv-note">${esc(T("The pattern covers the colour. The plain parts use this colour."))}</p>`:`<p class="sv-note">${esc(T("Colours are dyed to match. We send a colour swatch with your sample."))}</p>`)}`;
  else{const mats=matsFor(x,C.MAT[rules(x).mat]||[]);p.innerHTML=`<h2>${esc(T(isCloth(x)?"Fabric and material":"Material"))}</h2><p class="sv-note">${esc(T(isCloth(x)?"Press a fabric to see it on the product.":"Press a material to see it on the product."))}</p><div class="sv-mats">${mats.map(m=>`<button type="button" class="sv-mat${S.mat===m.id?" on":""}" data-mat="${m.id}" aria-pressed="${S.mat===m.id}">${photoKey(m.ph)?`<img alt="" src="${esc(photoKey(m.ph))}" width="64" height="64">`:`<span class="sv-noph"></span>`}<span><b>${esc(T(m.n))}</b><small>${esc(T(m.a))}</small></span></button>`).join("")}</div>`;comboPics();
    Promise.all(["Clothing",MATCAT[rules(x).mat]].filter(Boolean).map(loadThumbs)).then(()=>$$(".sv-mat",p).forEach(b=>{const m=mats.find(q=>q.id===b.dataset.mat),s=m&&photoKey(m.ph),e=$(".sv-noph",b);if(s&&e)e.outerHTML=`<img alt="" src="${esc(s)}" width="64" height="64">`}))}}

/* ---------- embroidery: ready stitched designs, letters and borders ---------- */
const EMBL=[["d2_02_arabian_horse","n"],["d2_01_falcon_head","n"],["d2_84_hummingbird","n"],["d2_82_owl_on_branch","n"],["d3_74_tiger_head","n"],["d2_88_spread_eagle_wings","n"],["d2_87_flamingo","n"],["d6_42_camel_babouche_pop","a"],["d3_73_hand_with_rose","f"],["d2_34_sakura_tree_moon","f"],["eg1_01_blue_lotus","f"],["eg1_39_egyptian_cotton_branch","f"],["d2_03_dallah_coffee_pot","a"],["d2_08_mabkhara","a"],["d2_15_geometric_hamsa_hand","a"],["d2_83_elephant_mandala","n"],["eg1_42_bedouin_tatreez_medallion","a"],["d2_11_moroccan_lantern","a"],["d6_61_karakou_embroidery_gold_badge","a"],["eg1_08_winged_sun_disc","a"],["d3_85_anchor_with_rope","c"],["d3_86_compass_rose","c"],["d1_badge_college_crest","c"],["d1_badge_laurel","c"],["y1_32_collegiate_laurel_crest_chest","c"],["d3_77_cherry_pair","n"],["d3_80_broken_heart","c"],["d2_85_vintage_octopus","n"]];
const EMBG=[["f","Flowers"],["a","Heritage"],["n","Nature"],["c","Crests"],["l","Letters"],["b","Borders"]];let embG="f",embTx="",accG="p";
const ELET=[["Gold serif","Playfair Display",METAL[0],700],["Varsity","Bebas Neue","#C92A0F",400,"#FFFFFF"],["Script","Pacifico","#26345E",400],["Arabic gold","Amiri",METAL[0],700],["Kufi","Reem Kufi","#2F5240",700],["Silver block","Bebas Neue",METAL[1],400],["Rose script","Pacifico",METAL[2],400],["Arabic modern","Cairo","#7A2433",800]];
const thumbKeep={};
async function embThumb(k,st){const id=k+(st||"");if(thumbKeep[id])return thumbKeep[id];const mo=MOT.by[k],im=await img(mo?MOT.svg(k):await DES.thumb(k));if(!im)return "";const N=208,c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d",{willReadFrequently:true}),q=Math.min(190/im.naturalWidth,190/im.naturalHeight),w=im.naturalWidth*q,h=im.naturalHeight*q;g.drawImage(im,(N-w)/2,(N-h)/2,w,h);const E=Stitch.run(c,0,0,N,N,{st:st||mo&&mo[3]||"satin",n:9,cm:30,metal:METAL});if(!E)return "";const o=document.createElement("canvas");o.width=o.height=N;const t=o.getContext("2d");t.shadowColor="rgba(0,0,0,.4)";t.shadowBlur=3;t.shadowOffsetY=2;t.drawImage(E.cv,0,0);return thumbKeep[id]=o.toDataURL("image/webp",.9)}
/* the borders are shown as they are sewn */
const EBC=["#C9A24B","#A82036","#1F6E54","#24407F","#B8763A","#8E2F4F","#2D8C8C"],ebPic={};
function borderPics(r){$$("[data-ebp]",r).forEach(async(e,n)=>{const k=e.dataset.ebp;if(!ebPic[k]){const m=await img(borderSvg(k,12,3));if(!m)return;const c=document.createElement("canvas");c.width=480;c.height=96;const g=c.getContext("2d",{willReadFrequently:true});const z=Math.min(480/(m.naturalWidth||480),96/(m.naturalHeight||96)),w=(m.naturalWidth||480)*z,h=(m.naturalHeight||96)*z;g.drawImage(m,(480-w)/2,(96-h)/2,w,h);g.globalCompositeOperation="source-in";g.fillStyle=EBC[n%EBC.length];g.fillRect(0,0,480,96);const E=Stitch.run(c,0,0,480,96,{st:"satin",n:2,cm:40,metal:METAL});ebPic[k]=E?E.cv.toDataURL():c.toDataURL()}e.src=ebPic[k]})}
const letterPic=(l,tx)=>{const c=document.createElement("canvas");c.width=300;c.height=130;const g=c.getContext("2d",{willReadFrequently:true});let z=92;g.textAlign="center";g.textBaseline="middle";const f=()=>{g.font=`${l[3]} ${z}px '${l[1]}'`};f();while(z>18&&g.measureText(tx).width>264){z-=4;f()}if(l[4]){g.strokeStyle=l[4];g.lineWidth=12;g.lineJoin="round";g.strokeText(tx,150,68)}g.fillStyle=l[2];g.fillText(tx,150,68);const E=Stitch.run(c,0,0,300,130,{st:"satin",n:4,cm:34,metal:METAL});if(!E)return "";const o=document.createElement("canvas");o.width=300;o.height=130;const t=o.getContext("2d");t.shadowColor="rgba(0,0,0,.4)";t.shadowBlur=3;t.shadowOffsetY=2;t.drawImage(E.cv,0,0);return o.toDataURL("image/webp",.9)};
const isAr=t=>/[\u0600-\u06FF]/.test(t);
function embPanel(p,x){const strips=areaList().filter(a=>/^[tb]?(ol|or|lk|rk|hm|bh|ls|rs|lo|ro|nk|wb)$/.test(a.id));if(embG==="b"&&!strips.length)embG="f";
  p.innerHTML=`<h2>${esc(T("Embroidery"))}</h2><p class="sv-note">${esc(T("Stitched with real thread. Choose a design, then change the stitch and every thread colour."))}</p>
   <div class="eg" role="tablist">${EMBG.filter(g=>g[0]!=="b"||strips.length).map(([k,l])=>`<button type="button" role="tab" data-eg="${k}" aria-selected="${embG===k}" class="${embG===k?"on":""}">${esc(T(l))}</button>`).join("")}</div>
   ${embG==="l"?`<label class="sv-lab" for="sv-etxt">${esc(T("Name, initials or a few words"))}</label><input id="sv-etxt" type="text" maxlength="28" value="${esc(embTx)}" placeholder="${esc(T("e.g. Laila or ليلى"))}"><p class="sv-lab">${esc(T("Press a style to stitch it"))}</p><div class="el" id="sv-el"></div>`
    :embG==="b"?`<div class="eb">${BORDERS.map(([k,l])=>`<button type="button" data-ebd="${k}"><img alt="" data-ebp="${k}"><span>${esc(T(l))}</span></button>`).join("")}</div>`
    :`<div class="ds-g emg">${MOT.list.filter(m=>m[2]===embG).map(m=>`<button type="button" class="g" data-mot="${m[0]}" aria-label="${esc(T(m[1]))}" title="${esc(T(m[1]))}"><img alt=""></button>`).join("")}${EMBL.filter(e=>e[1]===embG&&DES.by[e[0]]).map(([k])=>`<button type="button" class="g" data-emd="${k}" aria-label="${esc(nameOf(DES.by[k]))}"><img alt=""></button>`).join("")}</div><p class="sv-note">${esc(T("Any design or logo can become embroidery: add it, then press Turn it into embroidery."))}</p>`}`;
  if(embG==="l")embLetters();else if(embG==="b")borderPics(p);else(async()=>{for(const b of $$(".emg button",p)){if(!b.isConnected)return;const s=await embThumb(b.dataset.mot||b.dataset.emd).catch(()=>"");if(s)$("img",b).src=s;await new Promise(r=>setTimeout(r,0))}})()}
async function embLetters(){const e=$("#sv-el");if(!e)return;const tx=embTx.trim();await Promise.all(ELET.map(l=>fontReady(l[1])));if(!e.isConnected||tx!==embTx.trim())return;e.innerHTML=ELET.map((l,i)=>[l,i,tx||(/^(Amiri|Reem Kufi|Cairo)$/.test(l[1])?"ليلى":"Laila")]).map(([l,i,t])=>`<button type="button" data-elt="${i}"><img alt="" src="${letterPic(l,t)}"><small>${esc(T(l[0]))}</small></button>`).join("")}
const embPlace=()=>{const a=areaById(S.area);if(!a||a.full){const n=areaList().find(q=>!q.full);if(n)S.area=n.id}};
async function toEmb(st){embPlace();const id=S.area,a=areaById(id),vw=isSleeve(id)?id:a.v;if(curView!==vw&&sideOf(curView)!==a.v){await openView(vw);S.area=id}if(!isEmb(S.meth[id]))setMeth(id,"embroidery");S.emb=S.emb||{};if(!artIn(id).filter(o=>!o.acc).length)S.emb[id]=st?{st}:{};else if(embOf(id).col)S.emb[id]=Object.assign(embOf(id),{col:""})}
async function addMotif(k){const m=MOT.by[k];if(/^yoke/.test(k)){if(areaById("nk")&&!artIn("nk").length)S.area="nk";else if(C.OPENT[S.pid]&&areaById("ff"))S.area="ff"}await toEmb(m[3]);const o=await new Promise(r=>fabric.Image.fromURL(MOT.svg(k),r));await place(o,"gfx",.95,{mk:k,srcW:4096});if(/^yoke/.test(k)&&S.area==="nk"&&artIn("nk").length===1){const F=frame(areaById("nk"),sp0);o.top=F.y-F.h*F.u/2+o.getScaledHeight()/2;o.setCoords();commit();redraw()}}
async function addLetter(i){const t=embTx.trim();if(!t){$("#sv-etxt").focus();toast(T("Type a name first"));return}const l=ELET[i];await fontReady(l[1]);await toEmb();const o=new fabric.IText(t,Object.assign({fontFamily:l[1],fontSize:80,fontWeight:String(l[3]),fill:l[2],textAlign:"center"},l[4]?{stroke:l[4],strokeWidth:9,paintFirst:"stroke",strokeLineJoin:"round"}:{}));await place(o,"text",.85)}

/* ---------- accessories ---------- */
const accPic=q=>ACC.draw(q[0],q[1],q[2],q[3],q[4]).toDataURL("image/webp",.92);
/* the real size in cm: a line follows the whole edge, a single piece keeps its own size */
function accSize(o){const a=areaById(o.area),F=frame(a,sp0),q=o.acc,l=ACC.by[q[0]],w=(q[4]?q[3]:q[2]),k=l[2]==="row"?1:Math.min(1,F.w*1.1/q[2],F.h*1.25/q[3]);o.scaleX=o.scaleY=w*k*F.u/o.width;o.setCoords()}
async function addAcc(k){const l=ACC.by[k];embPlace();const id=S.area,a=areaById(id),vw=isSleeve(id)?id:a.v;if(curView!==vw&&sideOf(curView)!==a.v){await openView(vw);S.area=id}const F=frame(a,sp0),up=l[2]==="row"&&F.h>F.w*2,q=l[2]==="row"?[k,l[4],Math.round((up?F.h:F.w)*10)/10,l[3],up?1:0]:[k,l[4],l[3][0],l[3][1],0];
  const o=await new Promise(r=>fabric.Image.fromURL(accPic(q),r));await place(o,"acc",.6,{acc:q,srcW:4096});accSize(o);
  if(l[2]==="row"&&!artIn(id).some(b=>b!==o&&b.acc)&&artIn(id).length<2&&!up&&/^(ff|bf|cc)$/.test(id)){o.top=F.y-F.h*F.u*.42;o.left=F.x}o.setCoords();commit();redraw();side()}
async function accCol(c){const o=sel();if(!o||!o.acc)return;const q=o.acc.slice();q[1]=c;const im=await img(accPic(q)),w=o.getScaledWidth();o.setElement(im);o.scaleX=o.scaleY=w/o.width;o.acc=q;o.setCoords();commit();redraw();side()}
const accThumb={};
function accPanel(p,x){p.innerHTML=`<h2>${esc(T("Accessories"))}</h2><p class="sv-note">${esc(T("Sewn on by hand after printing or embroidery. Add as many as you like, then move each one."))}</p>
   <div class="eg" role="tablist">${ACC.groups.map(([k,l])=>`<button type="button" role="tab" data-ag="${k}" aria-selected="${accG===k}" class="${accG===k?"on":""}">${esc(T(l))}</button>`).join("")}</div>
   <div class="ac">${ACC.list.filter(l=>l[5]===accG).map(l=>`<button type="button" data-acc="${l[0]}" class="${l[2]}"><img alt="" src="${accThumb[l[0]]=accThumb[l[0]]||(()=>{const q=l[2]==="row"?[14,l[3]]:l[3];return ACC.draw(l[0],l[4],q[0],q[1]).toDataURL("image/webp",.9)})()}"><span><b>${esc(T(l[1]))}</b><small>${esc(T(l[2]==="row"?"Follows the edge":"Single piece"))}</small></span></button>`).join("")}</div>`}
const accOf=()=>allObjs().filter(o=>o.acc),accNames=()=>{const n={};accOf().forEach(o=>{n[o.acc[0]]=(n[o.acc[0]]||0)+1});return Object.entries(n).map(([k,c])=>esc(T(ACC.by[k][1]))+(c>1?` <span data-noi18n>× ${c}</span>`:"")).join(document.documentElement.dir==="rtl"?"، ":", ")};

/* ---------- adding things ---------- */
let fontReady=f=>document.fonts&&document.fonts.load?document.fonts.load("40px '"+f+"'").catch(()=>{}):Promise.resolve();
async function pick(key){const d=DES.by[key];if(!d)return;if(beltPick&&d.kind==="p"&&beltOn()){busy(key,true);await beltSet({mode:"pat",key});busy(key,false);$$(".ds-g button[data-des]").forEach(b=>b.classList.toggle("on",b.dataset.des===key));return}if(d.kind==="p"){if(canAop(it()))return setAop(key);return patch(key)}
  busy(key,true);let s="";try{s=await DES.full(key)}catch(e){}busy(key,false);if(!s){toast(T("This design did not load. Please try again."));return}
  fabric.Image.fromURL(s,o=>{if(o&&o.width)place(o,"gfx",/ff|bf/.test(S.area)?.92:.95,{dk:key,srcW:4096})})}
function busy(k,on){const b=$(`[data-des="${k}"],[data-frame="${k}"]`);if(b)b.classList.toggle("wait",on)}
let aopWhere="all",cutOn="fl"; /* where the next pattern goes: all, body, sleeves, or cuts (one cut at a time) */
const aopAt=()=>!S.aop?"":S.aop.cuts?"cuts":S.aop.sleeves===false?"body":S.aop.body===false?"sleeves":"all";
const cutsOn=()=>aopWhere==="cuts"&&cutsOf(it()).length>0;
const AOPL={all:"All-over print",body:"Pattern on the body only",sleeves:"Pattern on the sleeves only",cuts:"A different pattern on each part"};
const aopCuts=()=>it().pcs?"A different pattern on each piece":AOPL.cuts,aopTxt=()=>aopAt()==="cuts"?aopCuts():AOPL[aopAt()];
/* choose where the pattern goes, above the pattern library */
function cutBox(){if(beltPick&&beltOn())return `<div class="ct blt-t"><h3>${esc(T("Pattern for the belt"))}</h3><p class="sm">${esc(T("Press a pattern below. It goes on the belt only."))}</p><button type="button" class="sv-btn wide" data-bt="done">${esc(T("Done"))}</button></div>`;const L=cutsOf(it());if(L.length&&!L.some(c=>c[0]===cutOn))cutOn=L[0][0];const at=S.aop?aopAt():aopWhere,sl=L.some(c=>c[0]==="ls"||c[0]==="rs")||sleeves().length;if(!L.length&&!sl)return "";
  const m=[["all","Everywhere"]].concat(sl?[["body","Body only"],["sleeves","Sleeves only"]]:[],L.length?[["cuts",it().pcs?"Each piece":"Each part"]]:[]);
  return `<div class="ct"><h3>${esc(T("Where the pattern goes"))}</h3><div class="seg ct-m">${m.map(([w,l])=>`<button type="button" data-aopgo="${w}" class="${at===w?"on":""}" aria-pressed="${at===w}">${esc(T(l))}</button>`).join("")}</div>${at==="cuts"&&L.length?`<div class="ct-l">${L.map(([k,l])=>{const q=cutKey(k),d=DES.by[q];return `<button type="button" data-cut="${k}" class="${cutOn===k?"on":""}" aria-pressed="${cutOn===k}">${d?`<img alt="" data-dt="${q}" width="40" height="40">`:`<i style="--c:${esc(S.parts&&/^[hpr]$/.test(k)?partCol(k)[0]:S.parts&&/s$/.test(k)?partCol("s")[0]:S.col)}"></i>`}<span><b>${esc(T(l))}</b><small>${esc(T(d?"Pattern":"Plain"))}</small></span></button>`}).join("")}</div><p class="sv-note">${esc(T(it().pcs?"Choose a piece, then press a pattern below. Every piece can have its own pattern.":"Choose a part, then press a pattern below. The parts are printed one by one and sewn together."))}</p>${cutKey(cutOn)?`<button type="button" class="sv-btn ghost wide" data-act="cutoff">${esc(T("Make this part plain"))}</button>`:""}`:""}</div>`}
const allCuts=()=>Object.fromEntries(cutsOf(it()).map(([k])=>[k,cutKey(k)]));
function goAop(w){beltPick=0;aopWhere=w;if(S.aop){if(w==="cuts")S.aop.cuts=allCuts();else{S.aop.sleeves=w!=="body";S.aop.body=w!=="sleeves";delete S.aop.cuts}commit();readyAop().then(redraw)}if(w==="cuts"&&!cutsOf(it()).some(c=>c[0]===cutOn))cutOn=cutsOf(it())[0][0];if(fc)fc.discardActiveObject();S.tool="des";S.tab="p";S.cat="";save();document.body.dataset.toolFirst=1;panel();side();const p=$("#sv-panel");p.scrollTop=0;if(phone()){const st=$(".ds-st");scrollTo(0,Math.max(0,p.getBoundingClientRect().top+scrollY-56-(st?st.offsetHeight:0)))}if(!S.aop)toast(T(w==="sleeves"?"Now choose a pattern for the sleeves.":w==="cuts"?"Choose a part, then its pattern.":"Now choose a pattern."))}
async function setAop(key){busy(key,true);
  if(cutsOn()){const c=allCuts();c[cutOn]=key;S.aop={key:Object.values(c).includes(S.aop&&S.aop.key)?S.aop.key:key,cm:(S.aop&&S.aop.cm)||aopCm0(),cuts:c}}
  else S.aop={key,cm:(S.aop&&S.aop.cm)||aopCm0(),sleeves:S.aop?S.aop.sleeves:aopWhere!=="body",body:S.aop?S.aop.body:aopWhere!=="sleeves"};
  if(["tee","bottom"].includes(rules(it()).mat)&&matsFor(it(),C.MAT[rules(it()).mat]).some(m=>m.id==="polyester"))S.mat="polyester";if(fc)fc.discardActiveObject();try{await readyAop()}catch(e){}busy(key,false);commit();$$(".ds-g button").forEach(b=>b.classList.toggle("on",b.dataset.des===key));reCut();guides();side();redraw()}
function reCut(){const e=$(".ct");if(!e)return;e.outerHTML=cutBox();$$(".ct img[data-dt]").forEach(im=>DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{}))}
function patchObj(im,w,h,pcm){const p=new fabric.Pattern({source:im,repeat:"repeat"});const k=pcm/im.naturalWidth;p.patternTransform=[k,0,0,k,0,0];return new fabric.Rect({width:w,height:h,fill:p,objectCaching:false})}
async function patch(key){busy(key,true);const s=await DES.full(key).catch(()=>"");busy(key,false);const im=await img(s);if(!im)return;const a=areaById(S.area);if(!sp0)return;const F=frame(a,sp0);place(patchObj(im,F.w*F.u,F.h*F.u,F.w*F.u*.6),"patch",1,{dk:key,pcm:F.w*F.u*.6})}
const pFont=t=>TEE()?teeFont(t,tfont):tfont,pSty=t=>TEE()?teeSty(t):TSTY[tsty][1];
function addText(txt,opt){const o=new fabric.IText(txt,Object.assign({fontFamily:pFont(txt),fontSize:80,fill:tcol||autoCol(),textAlign:"center"},isEmb(S.meth[S.area])?{fontWeight:"700"}:{},pSty(txt),opt||{}));if(opt&&opt.fill==="#1C1B1A"&&autoCol()==="#FFFFFF")o.set("fill","#FFFFFF");if(TSTY[tsty][0]==="Outline"&&autoCol()==="#FFFFFF")o.set("stroke","#FFFFFF");if(!tcol&&!(pSty(txt).fill)&&!(opt&&opt.fill))o.au=1;return place(o,"text",.85)}
/* the words appear on the product while the person types. txNow = the text that the box is writing */
let txNow=null,typing=false,txWait=null;
const txLive=()=>txNow&&Object.values(live).some(l=>Array.isArray(l)&&l.includes(txNow))?txNow:txNow=null;
let txBtn=()=>{const b=$('[data-act="addtext"]');if(b)b.textContent=T(txLive()?"Add another text":"Add text")};
async function typeText(){const e=$("#sv-tx");if(!e||S.step!==1)return;if(typing){txWait=1;return}typing=true;
  try{do{txWait=null;const v=e.value.trimEnd(),o=txLive();
    if(!v){if(o){txNow=null;drop(o)}}
    else if(!o){await fontReady(pFont(v));await fontReady(pSty(v).fontFamily||"Cairo");await addText(v);const c=fc&&fc.getActiveObject();if(c&&c.kind==="text"&&c.text===v)txNow=c}
    else if(o.text!==v){const f=pSty(v).fontFamily||pFont(v);if(TEE()&&o.fontFamily!==f){await fontReady(f);o.set("fontFamily",f)}o.set("text",v);refit(o);redraw();const t=$("#sv-etx");if(t)t.value=v;clearTimeout(typeText.t);typeText.t=setTimeout(commit,400)}
  }while(txWait)}finally{typing=false}txBtn()}
/* keeps a text inside its place while it grows */
function refit(o){const a=areaById(o.area);if(!a||!sp0||a.v!==sideOf(curView))return;const F=frame(a,sp0),lg=/^b?[lr]f$/.test(a.id);if(lg&&o===txNow&&o.width>o.height*1.6&&!turned(o,F))o.set("angle",F.ang-90);const t=turned(o,F),w=o.getScaledWidth(),h=o.getScaledHeight();o.hMax=o.hMax||Math.max(h,1);const k=Math.min((t?F.h:F.w)*F.u*.92/w,Math.max(1,Math.min((t?F.w:F.h*.5)*F.u*.9,o.hMax)/h));o.scaleX*=k;o.scaleY*=k;if(lg)legFit(o,a,F);o.setCoords()}
/* font, style and colour chosen in the text panel change the text that was just typed */
async function reText(){const o=txLive()||(sel()&&sel().kind==="text"?sel():null);if(!o)return;const st=[TSTY[tsty][0],pSty(o.text)],s=Object.assign({stroke:null,strokeWidth:0,shadow:null,charSpacing:0,paintFirst:"fill",fontWeight:"normal",fontFamily:pFont(o.text),fill:tcol||autoCol()},st[1]);if(st[0]==="Outline")s.stroke=tcol||autoCol();else if(tcol)s.fill=tcol;if(typeof s.shadow==="string")s.shadow=new fabric.Shadow(s.shadow);await fontReady(s.fontFamily);o.au=!tcol&&!st[1].fill?1:0;o.styles={};o.set(s);if(o.initDimensions)o.initDimensions();refit(o);redraw();commit()}
let nameTx="";
async function addName(i){const nm=nameTx.trim();if(!nm){$("#sv-nm").focus();toast(T("Type a name first"));return}const s=NST[i];await fontReady(s.f);
  const t=new fabric.Text(s.up?nm.toUpperCase():nm,Object.assign({fontFamily:s.f,fontSize:90,fill:s.c==="#1C1B1A"?autoCol():s.c},s.o||{}));let o=t;
  if(s.frame){const w=t.width+80,h=t.height+50,fr=new fabric.Rect(Object.assign({width:w,height:h,rx:h/2,ry:h/2,originX:"center",originY:"center"},s.frame==="badge"?{fill:"#1C1B1A"}:{fill:"rgba(0,0,0,0)",stroke:"#B8902F",strokeWidth:6})),bar=s.frame==="cartouche"?new fabric.Rect({width:10,height:h,fill:"#B8902F",left:w/2+12,originX:"center",originY:"center"}):null;t.set({originX:"center",originY:"center"});o=new fabric.Group(bar?[fr,bar,t]:[fr,t])}
  place(o,"name",.8)}
/* a name inside one of the drawn frames: the text fills the empty middle */
async function addFrame(key){const nm=nameTx.trim();if(!nm){$("#sv-nm").focus();toast(T("Type a name first"));return}busy(key,true);const s=await DES.full(key).catch(()=>"");busy(key,false);const im=await img(s);if(!im)return;const arab=/[\u0600-\u06ff]/.test(nm),f=arab?"Amiri":/cart_|gold|floral|roses|deco/.test(key)?"Playfair Display":"Bebas Neue";await fontReady(f);
  const h=hole(im),light=(DES.by[key].fl||"").includes("d");const vert=/_v_/.test(key);const t=new fabric.Text(vert&&!arab?nm.toUpperCase().split("").join("\n"):nm,{fontFamily:f,fontSize:100,fontWeight:arab?"bold":"normal",fill:h.fill||(autoCol()),textAlign:"center",lineHeight:.95,originX:"center",originY:"center"});
  const k=Math.min(h.w/t.width,h.h/t.height)*.86;t.set({scaleX:k,scaleY:k,left:h.x-im.naturalWidth/2,top:h.y-im.naturalHeight/2});const pic=new fabric.Image(im,{originX:"center",originY:"center",left:0,top:0});
  const c=document.createElement("canvas"),z=2;c.width=im.naturalWidth*z;c.height=im.naturalHeight*z;const g=c.getContext("2d");g.scale(z,z);g.drawImage(im,0,0);g.translate(im.naturalWidth/2,im.naturalHeight/2);t.objectCaching=false;t.render(g);
  const id="f"+Date.now(),uri=c.toDataURL("image/webp",.92);await UP.put(id,uri);fabric.Image.fromURL(uri,o=>place(o,"name",.9,{up:id,srcW:4096}))}
/* biggest empty box around the middle of a frame drawing */
function hole(im){const W=im.naturalWidth,H=im.naturalHeight,c=document.createElement("canvas"),n=120;c.width=n;c.height=Math.round(n*H/W);const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(im,0,0,c.width,c.height);const h=c.height,d=g.getImageData(0,0,n,h).data,mid=((h>>1)*n+(n>>1))*4,A=[d[mid],d[mid+1],d[mid+2],d[mid+3]];
  const same=(x,y)=>{const i=(y*n+x)*4;return A[3]<60?d[i+3]<60:d[i+3]>60&&Math.abs(d[i]-A[0])+Math.abs(d[i+1]-A[1])+Math.abs(d[i+2]-A[2])<70};let x0=n>>1,x1=x0,y0=h>>1,y1=y0,go=true;const okc=(x,a,b)=>{if(x<1||x>n-2)return false;let k=0;for(let y=a;y<=b;y++)if(!same(x,y))k++;return k<=(b-a)*.04},okr=(y,a,b)=>{if(y<1||y>h-2)return false;let k=0;for(let x=a;x<=b;x++)if(!same(x,y))k++;return k<=(b-a)*.04};
  while(go){go=false;if(okc(x0-1,y0,y1)){x0--;go=true}if(okc(x1+1,y0,y1)){x1++;go=true}if(okr(y0-1,x0,x1)){y0--;go=true}if(okr(y1+1,x0,x1)){y1++;go=true}}
  let w=(x1-x0)/n*W,hh=(y1-y0)/h*H;if(w<W*.2||hh<H*.08){x0=n*.2;x1=n*.8;y0=h*.35;y1=h*.65;w=W*.6;hh=H*.3}
  return {x:(x0+x1)/2/n*W,y:(y0+y1)/2/h*H,w,h:hh,fill:A[3]<60?"":(A[0]*.3+A[1]*.59+A[2]*.11)<130?"#FFFFFF":"#1C1B1A"}}
/* ---- the client's own files: a logo, a finished print file, or a picture of a finished product ---- */
let upOk=0,upBusy="";
const UPK=[["logo","My logo","A logo or a small drawing. We take away the plain background and put it on the product.",'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500l1.400 3 3.300.400-2.400 2.200.600 3.300-2.900-1.600-2.900 1.600.600-3.300-2.400-2.200 3.300-.400z"/>'],["art","My finished design","A print file that is ready. It fills the whole print area. A PDF with two pages goes on the front and the back.",'<path d="M5 3h10l4 4v14H5zM15 3v4h4M8 17l3-4 2 2.500 1.500-2L17 17z"/>'],["ref","A photo of a design I like","A photo you took of a product or a person, or a mockup. Mark the design and see it on your product. Our team then redraws it clean for print.",'<path d="M8 4L3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 01-8 0z"/>']];
function upPanel(p){p.innerHTML=`<h2>${esc(T("Upload your design"))}</h2><p class="sv-note">${esc(T("Choose what you have. You see it on the product right away."))}</p><label class="sv-chk"><input type="checkbox" id="sv-rights"${upOk?" checked":""}> ${esc(T("I own this artwork or have the right to print it"))}</label>
  <div class="up-k">${UPK.map(([k,n,d,i])=>`<label data-upk="${k}" class="${upBusy===k?"busy":""}"><input type="file" data-upf="${k}" accept="${k==="ref"?"image/png,image/jpeg,image/webp,application/pdf":UPL.ACCEPT}"><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg><span><b>${esc(T(n))}</b><small>${esc(T(upBusy===k?"Opening your file…":d))}</small></span></label>`).join("")}</div>
  ${refs().length?`<h3>${esc(T("Pictures kept with your order"))}</h3><div class="up-r">${refs().map((q,i)=>`<div><img alt="" data-upi="${q.id}"><button type="button" class="sv-btn" data-upcut="${i}">${esc(T("Cut the design out and try it on"))}</button><button type="button" class="sv-link" data-updel="${i}">${esc(T("Remove"))}</button></div>`).join("")}</div>`:""}
  <p class="sv-note">${esc(T("PDF, AI, SVG, PNG, JPG or WebP. For a Photoshop file, save it as PNG first."))}</p><p class="sv-note">${esc(T("We do not copy famous brand logos or characters. We can make a new design in the same mood."))}</p><p class="sv-note">${esc(T("For a sharp print, use at least 300 dpi at print size. We check every file before printing."))}</p>
  ${S.pid&&usedAreas(1).length?`<button type="button" class="sv-btn ghost wide" data-act="next">${esc(T("See it on the finished product"))}</button>`:""}`;upPics(p)}
const refs=()=>S.refs||[];
const upPics=r=>$$("[data-upi]",r).forEach(i=>UP.get(i.dataset.upi).then(s=>{if(s)i.src=s}));
const upRight=()=>{if(upOk)return true;toast(T("Please tick the box to confirm you have the right to print this artwork"));const b=$("#sv-rights");if(b){b.focus();b.closest("label").classList.add("need")}return false};
let upN=0;const keepUp=async q=>{const id="u"+Date.now()+"_"+(++upN);await UP.put(id,q.src);return id};
const upObj=q=>new Promise(a=>fabric.Image.fromURL(q.src,a));
/* the big print area of a side */
const bigArea=v=>{const l=areaList().filter(a=>a.v===v&&!/^b?wl$/.test(a.id));return l.find(a=>a.id==="lp")||l.find(a=>/^t?(ff|bf)$/.test(a.id))||l.find(a=>/^b?lf$/.test(a.id))||l.slice().sort((a,b)=>(b.r[2]-b.r[0])*(b.r[3]-b.r[1])-(a.r[2]-a.r[0])*(a.r[3]-a.r[1]))[0]};
async function upload(file,k){if(!file||upBusy||!upRight())return;k=k||"logo";const pid=S.pid;upBusy=k;panel();let l=null;
  try{l=await UPL.read(file,k==="ref"?"":k==="logo"?"all":"edge")}catch(e){}
  upBusy="";if(S.pid!==pid||S.step!==1)return;if(!l||!l.length){panel();toast(T(/\.(psd|eps|cdr|tiff?|heic)$/i.test(file.name)?"We cannot open this kind of file here. Save it as PNG or PDF, then try again.":"We cannot open this file. Use PDF, PNG, JPG, WebP or SVG."));return}
  if(k==="ref"){S.refs=refs().concat({id:await keepUp(l[0]),n:file.name.slice(0,60)}).slice(-4);save();panel();toast(T("Picture kept with your order"));if(S.pid===pid)upCut(refs().length-1);return}
  const sides=k==="art"?[...new Set([sideOf(curView)].concat(l.length>1?viewsOf(it()).map(v=>v[0]).filter(v=>!isSleeve(v)&&v!==sideOf(curView)):[]))]:[""];
  for(let i=0;i<Math.min(l.length,sides.length);i++){if(sides[i]){const a=bigArea(sides[i]);if(!a)continue;S.area=a.id}await place(await upObj(l[i]),"image",sides[i]?.98:.8,{up:await keepUp(l[i]),srcW:l[i].w})}
  if(l.length>1&&sides.length>1){await openView(sides[0]);toast(T("Page 1 is on the front and page 2 is on the back"))}panel()}
/* takes the design out of a photo or a mockup and shows it on the real product */
async function upCut(i){const q=refs()[i],src=q&&await UP.get(q.id);if(!src)return;const c=await UPL.crop(src,T);if(!c||S.step!==1)return;const a=bigArea(sideOf(curView));if(a)S.area=a.id;await place(await upObj(c),"image",.9,{up:await keepUp(c),srcW:c.w,pv:1});panel()}
/* one clean picture for the box */
async function prep(file,rm,then){let l=null;try{l=await UPL.read(file,rm?"all":"")}catch(e){}if(!l||!l.length){toast(T("We cannot open this file. Use PDF, PNG, JPG, WebP or SVG."));return}then(await keepUp(l[0]),l[0].src,l[0].w)}
async function applyTpl(i){for(const [a0,txt,o] of TPL[i].f){const aid=/^(ff|cc)$/.test(a0)&&(C.OPENT[S.pid]||C.LAPEL.test(S.pid)||splitB(it()))?(["lp","lc","tlc"].find(k=>areaById(k)&&!artIn(k).length)||a0):a0;if(!areaById(aid))continue;S.area=aid;await fontReady(o.fontFamily);const q=tsty;tsty=0;await openView(areaById(aid).v);S.area=aid;await addText(txt,Object.assign({fill:"#1C1B1A"},o));tsty=q}
  await openView("front");toast(T("Layout added. Press any text to edit it."))}

/* ---------- right panel: only what matters for the thing you selected ---------- */
const methPhoto=m=>C.M[m][3]?"img/studio/"+m+".webp":photoKey(C.MPHOTO[m]);
function methBox(aid){const m=S.meth[aid]||defMeth(aid);return `<div><h3>${ico("meth")}${esc(T("Print method"))}</h3><div class="ds-m"><img alt="" src="${esc(methPhoto(m)||"")}" width="64" height="64"><div><b>${esc(T(C.M[m][0]))}</b><button type="button" class="sv-link" data-act="meth">${esc(T("Change method"))}</button></div></div></div>`}
function placeBox(cur){const o=sel(),mv=movedFrom&&o&&movedFrom.o===o&&movedFrom.from!==o.area&&areaById(movedFrom.from);
  return `<div class="pl-b"><h3>${ico("place")}${esc(T(o&&o.acc?"Where it goes":"Where to print"))}${manyPcs(it())?": "+esc(T((it().pcs.find(p=>p[0]===sideOf(curView))||[])[1]||"")):""}</h3><div class="pl">${areaList().filter(a=>!manyPcs(it())||a.v===sideOf(curView)).map(a=>`<button type="button" data-area="${a.id}" class="${cur===a.id?"on":""}" aria-pressed="${cur===a.id}"><canvas width="116" height="116" data-pp="${a.id}" aria-hidden="true"></canvas><span>${esc(manyPcs(it())?T(a.l):areaName(a))}</span></button>`).join("")}</div>${mv?`<button type="button" class="sv-btn ghost wide" data-act="keepold">${esc(T("Also keep it on:"))} ${esc(areaName(mv))}</button>`:""}</div>`}
/* the product with the place marked on it */
function placePics(r){$$("[data-pp]",r).forEach(async c=>{const a=areaById(c.dataset.pp);if(!a)return;const pid=S.pid,sp=a.v===sp0.side?sp0:await spec(a.v);if(!sp||pid!==S.pid||!c.isConnected)return;const g=c.getContext("2d"),v=fitView(sp,116,116,sp.box,1.12),F=frame(a,sp),H=LW*sp.h/sp.w,k=116/(v[2]*LW);
  g.drawImage(sp.img,-v[0]/v[2]*116,-v[1]/v[3]*116,116/v[2],116/v[3]);g.translate((F.x-v[0]*LW)*k,(F.y-v[1]*H)*k);g.rotate(F.ang*Math.PI/180);const w=Math.max(8,F.w*F.u*k),h=Math.max(8,F.h*F.u*k);g.fillStyle="rgba(201,42,15,.78)";g.strokeStyle="#fff";g.lineWidth=2;g.beginPath();g.rect(-w/2,-h/2,w,h);g.fill();g.stroke()})}
const priceBox=()=>`<div class="end"><div class="ds-pr" id="sv-price"></div><button type="button" class="sv-btn wide" data-act="next">${nextTo("Preview")}</button></div>`;
function price(){const e=$("#sv-price");if(e)e.innerHTML=`<span>${esc(T("From"))}</span> <b data-noi18n>${esc(money(unit(BR[BR.length-1])))}</b> <span>${esc(T("per piece"))}</span>`}
const maxW=(o,F)=>turned(o,F)?Math.min(F.h,F.w*o.width/o.height):Math.min(F.w,F.h*o.width/o.height);
const cmTxt=c=>`<span data-noi18n>${Math.round(c*10)/10}</span>`;
function sizeNote(c){const e=$("#sv-szn"),o=sel();if(!e||!o)return;const F=frame(areaById(o.area),sp0),big=c>=maxW(o,F)*.97;e.innerHTML=esc(T(big?"{0} cm wide, the largest size here.":"{0} cm wide on the real product.")).replace("{0}",cmTxt(c))}
function qual(o){if(o.type!=="image"&&o.kind!=="patch"||o.kind==="border"||o.acc||o.mk)return "";if(o.pv)return `<div class="ok low"><b>${esc(T("Preview only"))}</b><br>${esc(T("This is a first look, cut from your photo. Our team redraws it sharp and you approve it before printing."))}</div>`;if(o.dk||o.kind==="name")return `<div class="ok"><b>${esc(T("Print quality: sharp"))}</b><br>${esc(T("Our team prepares this design at full print size."))}</div>`;
  const F=frame(areaById(o.area),sp0),dpi=Math.round((o.srcW||o.width)/(o.getScaledWidth()/F.u/2.54));const l=dpi>=250?["","Print quality: sharp","{0} dpi at this size."]:dpi>=150?["","Print quality: good","{0} dpi at this size."]:["low","Print quality: low","{0} dpi at this size. Make it smaller or use a bigger file."];return `<div class="ok ${l[0]}"><b>${esc(T(l[1]))}</b><br>${esc(T(l[2])).replace("{0}",Math.min(dpi,1200))}</div>`}
const colRow=()=>S.parts&&partsOf(it()).length?`<div><h3>${esc(T(it().pcs?"A colour for each piece":"Colour by part"))}</h3><div class="pt-m">${partsOf(it()).map(([k,l])=>`<button type="button" data-pt="${k}" style="--c:${partCol(k)[0]}" aria-label="${esc(T(l))}" title="${esc(T(l))}"></button>`).join("")}<button type="button" class="sv-link" data-tool="col">${esc(T("Change"))}</button></div></div>`:canRecolour(it())&&(!S.aop||aopAt()!=="all")?`<div><h3>${esc(T("Product colour"))}</h3><div class="sv-sw">${[0,2,5,14,9,17].map(i=>C.COL[i]).map(([n,h])=>`<button type="button" data-col="${h}" data-coln="${esc(n)}" style="--c:${h}" class="${S.col.toUpperCase()===h?"on":""}" aria-label="${esc(T(n))}"></button>`).join("")}<button type="button" class="sv-link" data-tool="col">${esc(T("More"))}</button></div>${partsOf(it()).length?`<button type="button" class="sv-btn ghost wide pt-go" data-pm="1">${esc(T(it().pcs?"A colour for each piece":"Colour by part: hood, sleeves, pocket"))}</button>`:""}</div>`:"";
let methOpen=false;
function side(){const r=$("#sv-right");if(!r||!sp0)return;const x=it(),o=sel();
  if(methOpen){const aid=o?o.area:S.area,m=S.meth[aid]||defMeth(aid);r.innerHTML=`<div class="ds-hd"><h2>${esc(T("Print method"))}</h2><button type="button" class="sv-link" data-act="methx">${esc(T("Done"))}</button></div><button type="button" class="sv-link st" data-act="help">${esc(T("Help me choose"))}</button><div id="sv-help" class="sv-help" hidden></div><div class="sv-meths">${rules(x).meth.map(k=>`<button type="button" class="sv-meth${m===k?" on":""}" data-meth="${k}" aria-pressed="${m===k}"><img alt="" data-mp="${k}" src="${esc(methPhoto(k)||"")}" width="56" height="56"><span><b>${esc(T(C.M[k][0]))}</b><small>${esc(T(C.M[k][1]))}</small><em>${esc(T("Best for:"))} ${esc(T(C.M[k][2]))}</em>${C.LIM[k]?`<em class="lm">${esc(T("Size:"))} ${ltr(C.LIM[k][0]+" × "+C.LIM[k][1])} ${esc(T("cm at most"))}</em>`:""}</span></button>`).join("")}</div>${priceBox()}`;price();
    loadThumbs("Packaging & printing").then(()=>$$("img[data-mp]",r).forEach(i=>{const s=methPhoto(i.dataset.mp);if(s&&i.getAttribute("src")!==s)i.src=s}));return}
  if(o){const F=frame(areaById(o.area),sp0),txt=o.type==="i-text"||o.type==="text",cm=o.getScaledWidth()/F.u;
    r.innerHTML=`<h2>${esc(T(txt?"Text":o.acc?ACC.by[o.acc[0]][1]:o.mk?MOT.by[o.mk][1]:o.kind==="name"?"Name":o.kind==="border"?"Border":o.kind==="patch"?"Pattern":o.kind==="image"?"Your file":DES.by[o.dk]&&DES.by[o.dk].kind==="a"?"Art":"Graphic"))}</h2>
     ${txt?`<div><label class="sv-lab" for="sv-etx">${esc(T("Edit text"))}</label><input id="sv-etx" type="text" value="${esc(o.text)}">${textColours(o,isEmb(S.meth[o.area]||defMeth(o.area,[o])))}</div>`:""}
     <div><h3 id="sv-szl">${ico("size")}${esc(T(o.acc||o.mk?"Size":"Print size"))}</h3><input type="range" id="sv-sz" aria-labelledby="sv-szl" min="${Math.max(1,Math.round(F.w*.12))}" max="${Math.round(maxW(o,F)*10)/10}" step="0.5" value="${cm}"><p class="sm" id="sv-szn"></p></div>
     <div class="ds-act"><button type="button" data-o="center">${esc(T("Centre"))}</button><button type="button" data-o="dup">${esc(T("Copy"))}</button><button type="button" data-o="up">${esc(T("To front"))}</button><button type="button" data-o="del" class="del">${esc(T("Delete"))}</button></div>
     ${qual(o)}${DES.by[o.dk]&&DES.by[o.dk].fl.includes("d")&&autoCol()==="#FFFFFF"&&!S.aop?`<div class="ok low">${esc(T("This design is dark. It looks better on a light colour."))}</div>`:""}${o.acc?`<div class="emb"><h3>${esc(T("Colour"))}</h3><div class="sv-sw thr">${ACC.COL.map(([c,n])=>`<button type="button" data-accol="${c}" style="--c:${c}" class="${o.acc[1]===c?"on":""}" aria-label="${esc(T(n))}" title="${esc(T(n))}"></button>`).join("")}</div></div>${placeBox(o.area)}`:`${placeBox(o.area)}${embBox(o.area)}${frameBox()}${methBox(o.area)}`}${priceBox()}`;sizeNote(cm)}
  else if(S.aop){const sl=sleeves().length;r.innerHTML=`<h2>${esc(T("Pattern"))}</h2><div><h3 id="sv-psl">${esc(T("Pattern size"))}</h3><input type="range" id="sv-ps" aria-labelledby="sv-psl" min="${Math.max(1,Math.round(aopCm0()*.24))}" max="${Math.round(aopCm0()*2.1)}" step="${aopCm0()<12?.5:1}" value="${S.aop.cm}"><p class="sm" id="sv-psn">${psNote()}</p></div>
     ${sl?`<div><h3>${esc(T("Where the pattern goes"))}</h3><div class="seg">${[["all","Everywhere"],["body","Body only"],["sleeves","Sleeves only"]].map(([w,l])=>`<button type="button" data-sl="${w}" class="${aopAt()===w?"on":""}" aria-pressed="${aopAt()===w}">${esc(T(l))}</button>`).join("")}</div>${cutsOf(x).length?`<button type="button" class="sv-btn ghost wide pt-go" data-aopgo="cuts">${esc(T(aopCuts()))}</button>`:""}</div>`:""}
     <div class="ok"><b>${esc(T("Best method: all-over print"))}</b><br>${esc(T("Printed on the fabric before sewing."))}</div><button type="button" class="sv-btn ghost" data-act="aopoff">${esc(T("Remove the pattern"))}</button>${layersBox()}${placeBox("")}${priceBox()}`}
  else r.innerHTML=`<h2 data-noi18n>${esc(T(x.n))}</h2>${layersBox()}${placeBox(S.area)}${frameBox()}${S.area&&areaById(S.area)&&(isEmb(S.meth[S.area]||defMeth(S.area)))?embBox(S.area):""}${priceBox()}`;
  if(S.tool==="belt"){const b=$("#sv-panel .blt");if(b&&!b.contains(document.activeElement)||b&&document.activeElement.tagName==="BUTTON"){b.outerHTML=beltBox();$$("#sv-panel [data-bt=pick] img").forEach(im=>DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{}))}}
  $$("[data-bt=pick] img",r).forEach(im=>DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{}));placePics(r);price()}
const psNote=()=>esc(T("One repeat is {0} cm wide on the product.")).replace("{0}",cmTxt(S.aop.cm));
function layersBox(){const l=allObjs();return l.length?`<div><h3>${ico("layers")}${esc(T("On this product"))}</h3><div class="ds-l">${l.map((o,i)=>`<button type="button" data-layer="${i}"><b>${esc(/text/.test(o.type)?(o.text||"").replace(/\n/g," ").slice(0,22):o.dk?(DES.by[o.dk]?nameOf(DES.by[o.dk]):T("Graphic")):T(o.acc?ACC.by[o.acc[0]][1]:o.mk?MOT.by[o.mk][1]:o.kind==="name"?"Name":o.kind==="border"?"Border":"Your file"))}</b><small>${esc(areaName(areaById(o.area)))}</small></button>`).join("")}</div><button type="button" class="sv-link" data-act="clearall">${esc(T("Remove everything"))}</button></div>`:""}

function helpBox(){const h=$("#sv-help");if(!h.hidden){h.hidden=true;return}const r=rules(it());
  h.hidden=false;h.innerHTML=`<p><b>${esc(T("How many pieces?"))}</b></p><div class="sv-chips"><button type="button" data-hq="few">${esc(T("1 to 49"))}</button><button type="button" data-hq="many">${esc(T("50 or more"))}</button></div><p><b>${esc(T("What is your design?"))}</b></p><div class="sv-chips"><button type="button" data-hd="photo">${esc(T("Photo or many colours"))}</button><button type="button" data-hd="flat">${esc(T("1 to 3 flat colours"))}</button><button type="button" data-hd="logo">${esc(T("Small logo or text"))}</button></div><p class="sv-hres" id="sv-hres"></p>`;h.dataset.q="";h.dataset.d=""}
function helpPick(){const h=$("#sv-help"),q=h.dataset.q,d=h.dataset.d;if(!q||!d)return;const r=rules(it()).meth;
  const pref=d==="photo"?(q==="few"?["dtf","dtg","sublimation","uv-print","digital-print","giclee"]:["dtf","sublimation","dtg","uv-print","offset","digital-print"]):d==="flat"?(q==="few"?["dtf","vinyl","uv-print","screen-print-hard","label"]:["screen-print","flexo","offset","screen-print-hard","sublimation"]):["embroidery","knit-in","jacquard","laser","foil","debossing","woven-patch","uv-print"];
  const m=pref.find(p=>r.includes(p))||r[0];setMeth(S.area,m);save();redraw();$$(".sv-meth").forEach(b=>b.classList.toggle("on",b.dataset.meth===m));commit();$("#sv-hres").textContent=T("We suggest:")+" "+T(C.M[m][0])+". "+T(C.M[m][1]);toast(T("Print method:")+" "+T(C.M[m][0]))}

/* ---------- step 3: preview ---------- */
/* what kind of garment this is, to choose the worn photos that really show it */
function kindOf(x){const n=(x.n+" "+P[x.id].sub).toLowerCase();return x.wk||""}
/* photos on people: w.p = products of exactly this cut, w.q = products of a very similar cut */
/* the front, the back and the side are chosen one by one: a product can have its own front and the back of a very similar cut */
function wornOf(id){const kind=w=>w.sd?2:/back/i.test(w.l)?1:0,out=[];if(C.PARTN[id]&&id===S.pid&&(S.parts||S.aop&&S.aop.cuts))return out; /* the people wear a plain one, without the panels */[0,1,2].forEach(n=>{const all=WORN.filter(w=>kind(w)===n),has=(k,i)=>all.filter(w=>w[k]&&w[k].includes(i));let l=has("p",id),lk=false;if(!l.length){l=has("q",id);if(!l.length&&n<2&&C.LIKE[id])l=has("p",C.LIKE[id]);lk=!!l.length}l.forEach(w=>out.push({w,lk}))});return out}
/* a photo of a side is shown when that side has something on it: a sleeve, a leg or a cap side print, or an all-over pattern */
function sideShots(x){if(beltOn())return [];const us=usedAreas(1).map(handOf),out=[];wornOf(x.id).filter(q=>q.w.sd).forEach(({w,lk})=>{const cap=w.sa.sd;if(us.includes("L")||S.aop)out.push({id:"w-"+w.id,l:w.l,w,lk,sd:"L"});if(!cap&&(us.includes("R")||S.aop)){const m=mirrored(w);out.push({id:"w-"+m.id,l:m.l,w:m,lk,sd:"R"})}});return out}
function shotsOf(x){const out=(finOf(x)||[]).map((l,i)=>({id:"fin"+i,l:l.l||"Finished product",fin:i}));wornOf(x.id).filter(q=>!q.w.sd).forEach(({w,lk})=>out.push({id:"w-"+w.id,l:w.l,w,lk}));out.push(...sideShots(x));
  viewsOf(x).forEach(([k,l])=>{if(!isSleeve(k))out.push({id:k,l,view:k})});
  const us=usedAreas(1);sleeves().forEach(a=>{if(us.includes(a.id)||cutKey(a.id.slice(-2))&&(a.id.endsWith("ls")||cutKey("rs")!==cutKey("ls")))out.push({id:"z-"+a.id,l:a.id.endsWith("ls")?"Left sleeve":"Right sleeve",view:a.v,zoom:a.id})});
  const m=us.find(i=>!isSleeve(i))||(S.aop&&(areaList()[0]||{}).id);if(m)out.push({id:"z-"+m,l:"Close-up",view:areaById(m).v,zoom:m,close:1});return out}
let shot=null,shotSp=null,shotView=null,pz=1,pc_=null;
async function rPreview(){const x=it(),v=$("#sv-v2"),sh=shotsOf(x);/* open on a side that has the design */const on=new Set(usedAreas(1).map(a=>(areaById(a)||{}).v)),only=(l=>l.length&&!S.aop&&l.every(handOf)?l.map(handOf):null)(usedAreas(1)),sd=s=>s.sd?"side":s.w?/back/i.test(s.l)?"back":"front":s.view,ok=s=>s.fin!=null||!s.zoom&&(only&&sh.some(q=>q.sd)?only.includes(s.sd):!on.size&&!s.sd||!s.sd&&S.aop||on.has(sd(s))||s.w&&!s.sd&&!/back/i.test(s.l)&&(on.has("top")||on.has("bottom")));if(!sh.find(s=>s.id===S.shot&&(ok(s)||rPreview.k===S.cid+S.pid)))S.shot=(sh.find(ok)||sh[0]).id;rPreview.k=S.cid+S.pid;
  v.innerHTML=`<div class="pv"><div class="pv-t" role="group" aria-label="${esc(T("Views"))}">${sh.map(s=>`<button type="button" data-shot="${s.id}" class="${S.shot===s.id?"on":""}"><canvas width="248" height="196"></canvas><b>${esc(T(s.l))}</b></button>`).join("")}</div>
   <div class="pv-b" id="pv-b"><span class="pv-k" id="pv-k" hidden>${esc(T("The model wears a very similar cut"))}</span><canvas id="pv-c" role="img" aria-label="${esc(T("Your product with your design"))}"></canvas><span class="ds-load" id="pv-load"></span><div class="ds-v ds-z" dir="ltr"><button type="button" data-pz="-1" aria-label="${esc(T("Zoom out"))}">−</button><button type="button" data-pz="1" aria-label="${esc(T("Zoom in"))}">+</button></div></div>
   <aside class="pv-r"><canvas id="pv-z" width="720" height="720" aria-hidden="true"></canvas><h2>${esc(T(phone()?"Pinch or press + to zoom":"Move over the product to zoom"))}</h2><p class="sm">${esc(T(isCloth(it())?"See the fabric, the folds and the edges of the print.":"See the print and its edges closely."))}</p><div class="ok">${Object.values(S.design).flat().some(o=>o&&o.pv)?`<b>${esc(T("Preview only"))}</b><br>${esc(T("This is a first look, cut from your photo. Our team redraws it sharp and you approve it before printing."))}`:`<b>${esc(T("What you see is what we print"))}</b><br>${esc(T("The preview uses the same design and the same size in cm. Folds and colours can differ a little on the real product."))}`}</div>
   <div class="end"><div class="ds-pr" id="sv-price"></div><button type="button" class="sv-btn ghost wide" data-act="back1">${esc(T("Back to design"))}</button><button type="button" class="sv-btn wide" data-act="next">${nextTo("Order")}</button></div></aside></div>`;
  price();await wake();await readyAop();const step=S.step;await openShot(S.shot);
  for(const s of sh){if(S.step!==step)return;const c=$(`[data-shot="${s.id}"] canvas`);const q=await shotSpec(s);if(c&&q)paintOn(c,q,248,196,shotRect(s,q,248,196,1),{bg:"#EDF1F3"})}
  wirePv()}
const shotSpec=s=>s.fin!=null?finSpec(s.fin):s.w?wornSpec(s.w):spec(s.view);
function shotRect(s,q,W,H,small){if(s.zoom){const F=frame(areaById(s.zoom),q),LH=LW*q.h/q.w,m=s.close?TEE()?1.7:.8:2.3,w=Math.max(F.w,F.h*W/H*.9)*F.u*m;const cw=w/LW,ch=w*H/W/LH;return [F.x/LW-cw/2,(F.y-(s.close&&!TEE()?F.h*F.u*.12:0))/LH-ch/2,cw,ch]}
  if(s.w&&s.w.r){/* in use: product (and the whole head of the person) always inside; beside a tall picture the backdrop goes on */
    const R=W*q.h/(H*q.w),lo=Math.min(q.box[1],s.w.hd==null?1:s.w.hd),hi=q.box[3],h=Math.min(1,Math.max(1/R,hi-lo+.08)),w=h*R,cx=(q.box[0]+q.box[2])/2;return [w>=1?.5-w/2:clamp(cx-w/2,0,1-w),clamp((lo+hi-h)/2,0,1-h),w,h]}
  /* on a person: always the whole photo, from the head to the end of the product; the backdrop goes on beside it */
  if(s.w){const w=W*q.h/(H*q.w);return [w>=1?.5-w/2:clamp((q.ge.cx||.5)-w/2,0,1-w),0,w,1]}
  return fitView(q,W,H,q.box,1.12)}
async function openShot(id){const s=shotsOf(it()).find(q=>q.id===id);if(!s)return;S.shot=id;save();$$("[data-shot]").forEach(b=>b.classList.toggle("on",b.dataset.shot===id));$("#pv-load").hidden=false;const q=await shotSpec(s);if(S.step!==2||S.shot!==id||!q)return;$("#pv-load").hidden=true;$("#pv-k").hidden=!s.lk;shot=s;shotSp=q;pz=1;pc_=null;rShot();const F=!s.w&&!s.zoom&&areaById(usedAreas().find(i=>(areaById(i)||{}).v===s.view)||"")?null:null;{const b=s.w?q.box:0,m=s.w&&s.w.r?.5:q.h/q.w*(b[3]-b[1])>1.2?.2:.32;b&&shotView?lens(((b[0]+b[2])/2-shotView[0])/shotView[2],(b[1]+(b[3]-b[1])*m-shotView[1])/shotView[3]):lens(.5,.42)}}
function curRect(W,H){const b=shotRect(shot,shotSp,W,H);if(pz<=1.001){pc_=[b[0]+b[2]/2,b[1]+b[3]/2];return b}const w=b[2]/pz,h=b[3]/pz;pc_=[clamp(pc_[0],b[0]+w/2,b[0]+b[2]-w/2),clamp(pc_[1],b[1]+h/2,b[1]+b[3]-h/2)];return [pc_[0]-w/2,pc_[1]-h/2,w,h]}
function rShot(){const c=$("#pv-c");if(!c||!shotSp)return;const el=$("#pv-b"),d=Math.min(2,devicePixelRatio||1),W=Math.round(el.clientWidth*d),H=Math.round(el.clientHeight*d);if(W<10)return;shotView=curRect(W,H);paintOn(c,shotSp,W,H,shotView,{bg:"#EDF1F3"})}
let lensT=0;
function lens(fx,fy){const z=$("#pv-z");if(!z||!z.offsetParent||!shotSp||lensT)return;lensT=requestAnimationFrame(()=>{lensT=0;if(!shotView||!shotSp)return;const v=shotView,A=shotSp.w/shotSp.h,cm=shotSp.ge.k||1/70,w=clamp(16*cm,.06,v[2]*.45),h=w*A;paintOn(z,shotSp,720,720,[v[0]+fx*v[2]-w/2,v[1]+fy*v[3]-h/2,w,h],{bg:"#EDF1F3"})})}
function wirePv(){const el=$("#pv-b"),c=$("#pv-c");if(!el)return;let d=null,pin=null;const at=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]},pts=new Map();
  el.onpointerdown=e=>{if(e.target.closest("button"))return;pts.set(e.pointerId,e);if(pts.size===2){const [a,b]=[...pts.values()];pin=[Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),pz];d=null}else if(pz>1.01){d=[e.clientX,e.clientY,pc_[0],pc_[1]]}};
  el.onpointermove=e=>{if(pts.has(e.pointerId))pts.set(e.pointerId,e);if(pin&&pts.size===2){const [a,b]=[...pts.values()];pz=clamp(pin[1]*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/pin[0],1,6);rShot();return}
    if(d){const r=c.getBoundingClientRect();pc_=[d[2]-(e.clientX-d[0])/r.width*shotView[2],d[3]-(e.clientY-d[1])/r.height*shotView[3]];rShot()}else if(e.pointerType==="mouse"){const p=at(e);lens(p[0],p[1])}};
  el.onpointerup=el.onpointercancel=el.onpointerleave=e=>{pts.delete(e.pointerId);if(pts.size<2)pin=null;d=null};
  el.ondblclick=()=>{pz=pz>1?1:2.5;rShot()};el.style.touchAction="pan-y pinch-zoom".length?"none":""}
async function share(){const c=$("#pv-c");if(!c)return;const b=await new Promise(r=>c.toBlob(r,"image/jpeg",.92));const f=new File([b],"productory-design.jpg",{type:"image/jpeg"});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"Productory"});return}catch(e){if(e.name==="AbortError")return}}
  const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=f.name;a.click();toast(T("Picture saved. You can send it to anyone."))}

/* ---------- step 4: order (labels and packaging, sizes, sample or full order) ---------- */
const SUBN={lab:"Brand label",pack:"Packaging",size:"Sizes & quantity",order:"Your order"};
const subs=()=>rules(it()).lab?["lab","pack","size","order"]:["pack","size","order"];
function rOrderAll(){const v=$("#sv-v3"),l=subs();S.sub=clamp(S.sub,0,l.length-1);
  v.innerHTML=`<div class="or"><nav class="or-t" aria-label="${esc(T("Order steps"))}">${l.map((k,i)=>`<button type="button" data-sub="${i}" class="${S.sub===i?"on":i<S.sub?"done":""}" ${S.sub===i?'aria-current="step"':""}><i data-noi18n>${i<S.sub?"✓":i+1}</i>${esc(T(SUBN[k]))}</button>`).join("")}</nav><div class="or-k"${l[S.sub]==="order"?" hidden":""}><button type="button" class="sv-btn ghost" data-act="back1">${ico("des")}${esc(T("Back to my design"))}</button><button type="button" class="sv-btn ghost del" data-act="ask">${esc(T("Delete this design"))}</button></div><div id="or-b"></div></div>`;
  ({lab:rLabels,pack:rPack,size:rSizes,order:rOrder})[l[S.sub]]();foot();const on=$(".or-t .on",v);if(on&&phone())on.parentNode.scrollLeft=on.offsetLeft-on.parentNode.offsetLeft-16}
/* only the packaging that fits the product: its shape, its size and how easily it breaks (PACKS in sv2-config.js) */
const packsFor=x=>TSH()?teePacks():C.packIds(x,P[x.id].cat,P[x.id].sub).map(id=>{const d=C.PKD[id];return {id,n:d[0],a:d[1]}});
function rLabels(){const x=it(),r=rules(x),v=$("#or-b"),L=S.lab;
  const fab=(C.MAT[r.mat]||[]).find(m=>m.id===S.mat);
  v.innerHTML=`<div class="sv-lp">${r.lab?`<section><h2>${esc(T("Your brand label"))}</h2><div class="sv-cards">${C.LABELS.map(([k,n,a])=>`<button type="button" class="sv-card${L.type===k?" on":""}" data-lab="${k}" aria-pressed="${L.type===k}"><b>${esc(T(n))}</b><small>${esc(T(a))}</small></button>`).join("")}</div>
     ${L.type!=="none"?`<div class="sv-labed"><div class="sv-labform"><label class="sv-lab" for="sv-lb">${esc(T("Brand name"))}</label><input id="sv-lb" type="text" maxlength="22" value="${esc(L.brand)}" placeholder="${esc(T("Your brand"))}"><label class="sv-lab" for="sv-ll">${esc(T("Second line"))}</label><input id="sv-ll" type="text" maxlength="30" value="${esc(L.line)}">
       <p class="sv-lab">${esc(T("Label colour"))}</p>${swatches("lbg",L.bg)}<p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("lfg",L.fg)}</div>
       <div class="sv-labprev"><div class="lab lab-${L.type}" style="--bg:${L.bg};--fg:${L.fg}"><b data-noi18n>${esc(L.brand||T("Your brand"))}</b><small data-noi18n>${esc(L.line)}</small></div><p class="sv-note">${esc(T(L.type==="woven"?"Woven label, about 5 × 2 cm, sewn into the neck.":L.type==="satin"?"Satin label, about 5 × 2 cm, sewn into the neck.":"Printed inside the neck, about 6 × 4 cm."))}</p></div></div>`:""}
     <h2>${esc(T("Hang tag"))}</h2><label class="sv-chk"><input type="checkbox" id="sv-tag" ${L.tag?"checked":""}> ${esc(T("Add a hang tag"))}</label>
     ${L.tag?`<div class="sv-labed"><div class="sv-labform"><label class="sv-lab" for="sv-tt">${esc(T("Tag text"))}</label><input id="sv-tt" type="text" maxlength="40" value="${esc(L.tagText)}" placeholder="${esc(T("e.g. Thank you for choosing us"))}"><p class="sv-lab">${esc(T("Tag colour"))}</p>${swatches("tbg",L.tagBg)}<label class="sv-chk"><input type="checkbox" id="sv-qr" ${L.qr?"checked":""}> ${esc(T("Add a QR code to your shop"))}</label></div>
       <div class="sv-labprev"><div class="tag" style="--bg:${L.tagBg};--fg:${L.tagFg}"><i></i><b data-noi18n>${esc(L.brand||T("Your brand"))}</b><small data-noi18n>${esc(L.tagText)}</small>${L.qr?`<span class="qr" aria-label="QR"></span>`:""}</div></div></div>`:""}
     <h2>${esc(T("Care label"))}</h2><div class="sv-care"><div class="care"><b>${esc(T(fab?fab.c:""))}</b><span>${esc(T("Made in Egypt"))}</span>${["Machine wash at 30°C","Do not bleach","Tumble dry low","Iron on medium heat"].map(c=>`<span>${esc(T(c))}</span>`).join("")}</div><p class="sv-note">${esc(T("Made for you from the fabric you chose. Required by law, included free."))}</p></div></section>`:""}</div>`}

/* ---------- packaging: choose it, then design it on the real photo ---------- */
const fixPack=()=>{const l=packsFor(it());if(!l.find(q=>q.id===S.pack)&&l[0]){S.pack=l[0].id;save()}return l};
const BXF=["Instrument Sans","Playfair Display","Bebas Neue","Pacifico","Space Mono","Cairo","Amiri","Reem Kufi"];
let bxShown=11,bxTab="p",bxQ="",bxSub="";
const bxOwn=(free,k)=>{const b=S.box;return b.own?`<div class="bx-u bx-ou"><img alt="${esc(T("Your design"))}" id="bx-oi"><span><b>${esc(T("Your design is on the packaging"))}</b><button type="button" class="sv-link" data-bx="noown">${esc(T("Remove it"))}</button></span></div>
     <label class="sv-drop bx-d"><input type="file" id="bx-own" accept="${UPL.ACCEPT}"><b>${esc(T("Upload another file"))}</b></label>
     ${free?`<p class="sv-lab">${esc(T("How it sits on the front"))}</p><div class="ds-ch">${[["cover","Fill the front"],["fit","Show all of it"]].map(q=>`<button type="button" data-bxfit="${q[0]}" class="${b.fit===q[0]?"on":""}" aria-pressed="${b.fit===q[0]}">${esc(T(q[1]))}</button>`).join("")}</div>${k.faces&&k.faces.length>1&&!k.disc?`<label class="sv-chk"><input type="checkbox" id="bx-all" ${b.all?"checked":""}> ${esc(T("Repeat it on the other sides too"))}</label>`:""}<p class="sv-lab">${esc(T("Colour around the design"))}</p>${swatches("bbg",b.col)}`:""}`
  :`<label class="sv-chk"><input type="checkbox" id="bx-ok"> ${esc(T("I own this artwork or have the right to print it"))}</label><label class="sv-drop bx-d bx-od"><input type="file" id="bx-own" accept="${UPL.ACCEPT}"><b>${esc(T("Upload your packaging design"))}</b><small>${esc(T("PDF, PNG, JPG, WebP or SVG. It is shown on the packaging as it is, nothing is removed from it."))}</small></label>`};
const bxSubs=()=>typeof LIBT==="undefined"?[]:LIBT[bxTab==="p"?"p":"d"].map(m=>LIBG[m[0]]);
const bxText=()=>S.box.text==null?S.lab.brand:S.box.text;
const bxList=()=>{const q=fold(bxQ.trim()),qs=q?q.split(/\s+/).map(words):[];if(!qs.length&&bxSub&&LIBG[bxSub])return LIBG[bxSub].k.map(k=>DES.by[k]);return DES.list.filter(d=>(bxTab==="p"?d.kind==="p":d.kind!=="p")&&!RELIG.test(d.key)&&qs.every(ws=>{const h=fold(d.n+" "+d.cats.map(c=>DES.cats[c]+" "+T(DES.cats[c])).join(" "));return ws.some((w,i)=>i?(" "+h).includes(" "+w):h.includes(w))}))};
const bxUsed=()=>{const b=S.box;return !!(b.text||b.own||b.line||b.up||b.art||b.pat||String(b.col).toUpperCase()!=="#FFFFFF")};
function rPack(){const v=$("#or-b"),packs=fixPack(),b=S.box,k=SVX.K[S.pack]||{},p=packs.find(q=>q.id===S.pack)||{},free=k.col!==0;
  const own=S.aop&&DES.by[S.aop.key];
  v.innerHTML=`<div class="bx"><div class="bx-l"><h2>${esc(T("Choose the packaging"))}</h2><p class="sv-note">${esc(T("Only packaging that suits this product is shown."))}</p>${C.FRAGILE.test(it().n.toLowerCase())&&!/^Packaging/.test(P[S.pid].cat)?`<p class="sv-note fragile">${esc(T("This product can break, so every piece is wrapped and cushioned inside its box."))}</p>`:""}
     <div class="sv-packs">${packs.map(q=>`<button type="button" class="sv-pack${S.pack===q.id?" on":""}" data-pack="${q.id}" aria-pressed="${S.pack===q.id}"><canvas data-pk="${q.id}" width="220" height="220" aria-hidden="true"></canvas><span><b>${esc(T(q.n))}</b><small>${esc(T(q.a))}</small></span></button>`).join("")}</div></div>
   <div class="bx-p"><div class="bx-s"><canvas id="bx-c" role="img" aria-label="${esc(T("Your packaging with your design"))}"></canvas><span class="ds-load" id="bx-load"></span></div><p class="sv-note">${esc(T(k.disc?"Your sticker closes the tissue paper. A pattern is printed on the paper.":free?"This is how your packaging will look. Every change shows at once.":/^(polybag|clear-bag)$/.test(S.pack)?"Your logo and text are printed on the clear bag.":S.pack==="crate"?"Your logo and text are burned or printed on the wood.":S.pack==="white-carton"?"Your logo and text are printed on the white carton.":"Your logo and text are printed on natural brown board."))}${S.pack==="clear-bag"&&C.bagShot(it())?" "+esc(T("The photo shows the type and the colour of your product. Your print is not shown on the folded piece.")):""}</p></div>
   <div class="bx-r"><h2>${esc(T("Design it"))}</h2><p class="sv-lead2">${esc(T(p.n||""))}</p>
     <div class="bx-m" role="group" aria-label="${esc(T("Design it"))}">${[["","Design it here","Name, logo, colour and pattern"],["own","I have a ready design","Upload the finished design of your packaging"]].map(q=>`<button type="button" data-bxm="${q[0]}" class="${b.mode===q[0]?"on":""}" aria-pressed="${b.mode===q[0]}"><b>${esc(T(q[1]))}</b><small>${esc(T(q[2]))}</small></button>`).join("")}</div>${bxUsed()?`<button type="button" class="sv-btn ghost wide del" data-bx="reset">${esc(T("Clear this packaging design"))}</button>`:""}
     ${b.mode==="own"?bxOwn(free,k):`${own&&free?`<label class="bx-same"><input type="checkbox" id="bx-same" ${b.pat===S.aop.key?"checked":""}><img alt="" data-dt="${S.aop.key}" width="56" height="56"><span><b>${esc(T("Use the same pattern as my product"))}</b><small>${esc(T("The packaging matches the product."))}</small></span></label>`:""}
     <label class="sv-lab" for="bx-t">${esc(T("Brand name"))}</label><input id="bx-t" type="text" maxlength="24" value="${esc(bxText())}" placeholder="${esc(T("Your brand"))}">
     <label class="sv-lab" for="bx-n">${esc(T("Second line (optional)"))}</label><input id="bx-n" type="text" maxlength="40" value="${esc(b.line)}" placeholder="${esc(T("e.g. Thank you for choosing us"))}">
     <p class="sv-lab">${esc(T("Letter style"))}</p><div class="bx-f">${BXF.map(f=>`<button type="button" data-bxf="${f}" class="${b.font===f?"on":""}" style="font-family:'${f}'" aria-pressed="${b.font===f}" data-noi18n>${/Cairo|Amiri|Reem/.test(f)?"علامتك":"Brand"}</button>`).join("")}</div>
     <p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("bfg",b.fg)}
     ${free?`<p class="sv-lab">${esc(T(k.disc?"Sticker colour":"Packaging colour"))}</p>${swatches("bbg",b.col)}`:""}
     <h3>${esc(T("Your logo"))}</h3>${b.up?`<div class="bx-u"><img alt="" id="bx-ui"><button type="button" class="sv-link" data-bx="noup">${esc(T("Remove the logo"))}</button></div>`:`<label class="sv-chk"><input type="checkbox" id="bx-ok"> ${esc(T("I own this artwork or have the right to print it"))}</label><label class="sv-drop bx-d"><input type="file" id="bx-file" accept="${UPL.ACCEPT}"><b>${esc(T("Upload your logo"))}</b><small>${esc(T("A plain background is removed for you."))}</small></label>`}
     <h3>${esc(T("Add a design"))}</h3><div class="ds-tabs" role="tablist">${[["p","Patterns"],["g","Designs"]].filter(q=>q[0]!=="p"||free).map(([t,l])=>`<button type="button" role="tab" data-bxt="${t}" aria-selected="${bxTab===t}" class="${bxTab===t?"on":""}">${esc(T(l))}</button>`).join("")}</div>
     <input type="search" id="bx-q" class="ds-s" value="${esc(bxQ)}" placeholder="${esc(T("Search designs"))}" aria-label="${esc(T("Search designs"))}">
     <div class="lb-k bx-k" id="bx-k"></div><div id="bx-g"></div>
     ${free?`<div id="bx-sz" ${b.pat?"":"hidden"}><label class="sv-lab" for="bx-z">${esc(T("Pattern size"))}</label><input type="range" id="bx-z" min="15" max="100" value="${b.size}"></div>`:""}`}
     </div></div>`;
  if(!free&&bxTab==="p"){bxTab="g";bxSub="";return rPack()}$$(".bx-same img").forEach(i=>DES.thumb(i.dataset.dt).then(s=>{i.src=s}).catch(()=>{}));if(b.own)UP.get(b.own).then(s=>{const e=$("#bx-oi");if(e&&s)e.src=s});
  bxGrid();bxDraw();if(b.up)UP.get(b.up).then(s=>{const e=$("#bx-ui");if(e&&s)e.src=s});
packCards()}
/* the small pictures: the same photos as the large one, without a design */
async function packCards(){for(const c of $$("canvas[data-pk]")){const d=await bxLook(false,c.dataset.pk).catch(()=>null);if(!c.isConnected)return;if(d)SVX.draw(c,d,"#EDF1F3")}}
function bxGrid(){const e=$("#bx-g");if(!e)return;const ks=$("#bx-k");if(ks)ks.innerHTML=[["","All"]].concat(bxSubs().map(g=>[g.id,g.n])).map(([i,n])=>`<button type="button" data-bxs="${i}" class="${!bxQ&&bxSub===i?"on":""}" aria-pressed="${!bxQ&&bxSub===i}">${esc(i?two(n):T(n))}</button>`).join("");const b=S.box,cur=bxTab==="p"?b.pat:b.art,l=bxList();
  e.innerHTML=l.length?`<div class="ds-g bx-g"><button type="button" class="bx-no${cur?"":" on"}" data-bxd="">${esc(T("None"))}</button>${l.slice(0,bxShown).map(d=>`<button type="button" data-bxd="${d.key}" class="${d.kind}${cur===d.key?" on":""}" aria-label="${esc(nameOf(d))}" title="${esc(nameOf(d))}"><img alt="" data-dt="${d.key}" width="100" height="100"></button>`).join("")}</div>${l.length>bxShown?`<button type="button" class="sv-btn ghost wide" data-bx="more">${esc(T("Show more designs"))}</button>`:""}`:`<p class="sv-note">${esc(T("Nothing found. Try another word, or press All."))}</p>`;
  $$("img[data-dt]",e).forEach(im=>DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{}))}
/* everything the packaging picture needs; thumbnails first, the sharp design as soon as it is here */
/* what is seen inside a clear bag: the product as it is sold, only when our photo shows it lying flat, folded or rolled */
const INBAG=/pillow|cushion|yoga mat|pilates mat|foam roller|napkin|notebook|diary|hard cover|mouse pad|sticky notes|swaddle|puzzle|sticker|magnet|badge|coaster|laptop sleeve|cosmetic pouch|pencil case|document folder|tote|laundry bag|shoe bag|gym sack|jute bag/,NOTBAG=/curtain|robe|bed skirt|picnic|travel blanket|wearable|hooded|women's|leather/;
let inBag={k:""};
async function packInside(){const x=it(),n=x.n.toLowerCase();if(NOTBAG.test(n)||!(INBAG.test(n)||P[x.id].cat==="Home textiles"))return null;
  const lk=!!G.v[x.id+"-look"],key=[x.id,S.col,S.aop&&S.aop.key,JSON.stringify(S.design)].join("|");if(inBag.k===key)return inBag.c;
  const c=document.createElement("canvas");let g;
  if(lk){const im=await img(await photoOf(x.id,"look"));if(!im)return null;c.width=c.height=800;g=c.getContext("2d");g.drawImage(im,0,0,800,800);
    /* the folded photo takes the colour or the pattern of the design */
    if(canRecolour(x)&&(S.aop||String(S.col).toUpperCase()!=="#FFFFFF")){const t=document.createElement("canvas");t.width=t.height=800;const q=t.getContext("2d");q.fillStyle=S.col;const p=S.aop&&await img(await DES.thumb(S.aop.key).catch(()=>""));if(p){const m=document.createElement("canvas");m.width=200;m.height=Math.round(200*p.height/p.width);m.getContext("2d").drawImage(p,0,0,m.width,m.height);q.fillStyle=q.createPattern(m,"repeat")}q.fillRect(0,0,800,800);q.globalCompositeOperation="destination-in";q.drawImage(im,0,0,800,800);g.globalCompositeOperation="multiply";g.drawImage(t,0,0)}}
  else{const v=x.v.front?"front":Object.keys(x.v)[0],sp=await spec(v);if(!sp)return null;await readyAop();c.width=800;c.height=Math.round(800*sp.h/sp.w);paintOn(c,sp,c.width,c.height,[0,0,1,1],{});g=c.getContext("2d")}
  /* cut to the product */
  const m=g.getImageData(0,0,c.width,c.height).data;let a=c.width,b=c.height,e=0,f=0;for(let y=0;y<c.height;y+=2)for(let z=0;z<c.width;z+=2)if(m[(y*c.width+z)*4+3]>60){a=Math.min(a,z);e=Math.max(e,z);b=Math.min(b,y);f=Math.max(f,y)}
  if(e-a<20||f-b<20)return null;const o=document.createElement("canvas");o.width=e-a+2;o.height=f-b+2;o.getContext("2d").drawImage(c,-a,-b);inBag={k:key,c:o};return o}
async function bxLook(sharp,card){const b=card?bxNone():S.box,pk=card||S.pack,k=SVX.K[pk];if(!k)return null;const inside=k.bag?await packInside().catch(()=>null):null,shot=TSH()&&teeShot(pk,card)?teeShot(pk,card):k.bag&&!inside?C.bagShot(it(),P[S.pid].cat,P[S.pid].sub):"",ks=shot?SVX.K[shot]:k,src=ks.src||ks.img,cloth=ks.cloth?await clothNow().catch(()=>null):null;const pv=G.v[k.pid+"-look"]?"look":"front",g=src?null:G.v[k.pid+"-"+pv];
  const own=!card&&b.mode==="own",ow=own&&b.own?await img(await UP.get(b.own)):null;if(own){const o=!ow||k.disc?null:{img:ow,fit:b.fit,all:b.all};return bxFull(o)}return bxFull(null);async function bxFull(o){
  const flat=k.col===0||k.bag,B=own?Object.assign({},b,{pat:"",art:"",up:"",text:"",line:""}):b;const get=async key=>key?img(await (sharp?DES.full(key):DES.thumb(key)).catch(()=>"")):null;
  const [photo,pat,art]=await Promise.all([src?src.startsWith("tp:")?tpImg(src.slice(3)):img(src):g?photoOf(k.pid,pv).then(img):null,k.col===0?null:get(B.pat),own?(k.disc||flat?ow:null):B.up?UP.get(B.up).then(img):get(B.art),fontReady(b.font),fontReady("Cairo")]);
  return photo&&{pack:pk,shot,cloth,photo,inside,own:flat?null:o,col:b.col,pat:pat?{img:pat,ar:(DES.by[b.pat]||{ar:1}).ar}:null,size:b.size/100,art,text:card||own?"":bxText()||($("#bx-c")&&!b.up&&!b.art?T("Your brand"):""),line:B.line,fg:b.fg,font:/[\u0600-\u06ff]/.test(bxText()+b.line)&&!/Cairo|Amiri|Reem/.test(b.font)?"Cairo":b.font}}}
/* the colour of the product now: the one that was chosen, or the middle of its own photo when its colour is fixed */
let clNow={k:""};
async function clothNow(){const x=it(),key=x.id+S.col+(S.aop?S.aop.key:"");if(clNow.k===key)return clNow.v;let v={col:S.col||"#FFFFFF"};
  if(canRecolour(x)){if(S.aop)v.pat=await img(await DES.thumb(S.aop.key).catch(()=>""))}
  else{const sd=x.v.front?"front":Object.keys(x.v)[0],im=await img(await photoOf(x.id,sd));if(im){const c=document.createElement("canvas");c.width=c.height=40;const g=c.getContext("2d");g.drawImage(im,0,0,40,40);const m=g.getImageData(8,8,24,24).data,q=[[],[],[]];for(let i=0;i<m.length;i+=4)if(m[i+3]>240)for(let j=0;j<3;j++)q[j].push(m[i+j]);if(q[0].length){const p=q.map(a=>a.sort((a,b)=>a-b)[a.length*.6|0]);v.col=Math.min(...p)>205?"#FFFFFF":"#"+p.map(u=>u.toString(16).padStart(2,"0")).join("")}}}
  clNow={k:key,v};return v}
let bxN=0;
async function bxPaint(cv,w,h){const n=++bxN;for(const sharp of S.box.pat||S.box.art?[false,true]:[true]){const d=await bxLook(sharp);if(n!==bxN||!cv.isConnected)return;if(!d)continue;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}SVX.draw(cv,d,"#EDF1F3")}}
async function bxDraw(){const c=$("#bx-c");if(!c)return;const z=$("#bx-load"),zt=setTimeout(()=>{if(z)z.hidden=false},180);try{await bxDraw1(c)}finally{clearTimeout(zt)}}
async function bxDraw1(c){const el=c.parentNode,d=Math.min(2,devicePixelRatio||1);await bxPaint(c,Math.round(el.clientWidth*d),Math.round(el.clientHeight*d));const l=$("#bx-load");if(l)l.hidden=true}
const isDark=h=>{const v=h.match(/\w\w/g).map(q=>parseInt(q,16));return v[0]*.3+v[1]*.59+v[2]*.11<120};
/* the words stay readable when the pack changes from light to dark */
function bxInk(){const b=S.box,k=SVX.K[S.pack]||{},bg=k.col===0?"#FFFFFF":b.col;if(isDark(bg)===isDark(b.fg))b.fg=isDark(bg)?"#FFFFFF":"#1C1B1A"}
const bxNone=()=>blank().box;
const bxNew=()=>{const d=blank().box;S.box=d};
const packTxt=()=>{const p=packsFor(it()).find(q=>q.id===S.pack);return p?T(p.n):"-"};

/* words of the size screens live with the size advisor */
const FT=s=>SVF.T(s),FF=(s,...a)=>SVF.F(s,...a);
const LISTN={adult:"Adults",kid:"Children and teens",baby:"Babies"},REGS=[["eu","Europe"],["us","America"],["uk","UK"]];
const ltr=s=>`<bdi dir="ltr">${esc(s)}</bdi>`,yrs=k=>k.replace("-","–"),mos=k=>k.replace("-","–").replace(/m$/,"");
const listFor=k=>/m$/.test(k)&&/\d/.test(k)?"baby":/^\d+-\d+$/.test(k)?"kid":"adult";
const babyU=k=>ar()&&+mos(k).split("–")[1]<11?"أشهر":FT("months");
/* one size in plain text, for lists, menus and labels */
const sizeTxt=(k,x)=>{if(!fitOf(x||it()))return T(k);const l=listFor(k);return l==="kid"?yrs(k)+" "+FT("years"):l==="baby"?mos(k)+" "+babyU(k):k};
const rangeOf=x=>{const p=fitOf(x);return p.adult?(p.top===9?"XS to 6XL":"XS to 3XL"):p.kid?(p.baby?"Baby to 16 years":"2 to 16 years"):"0 to 24 months"};
const mineTxt=()=>S.mine.len?S.mine.len+" / "+S.mine.k:sizeTxt(S.mine.k);
function sizeGrid(){const x=it(),p=fitOf(x),ls=sizeLists(x);if(!ls.some(l=>l[0]===S.slist))S.slist=ls[0][0];const l=S.slist,sz=ls.find(q=>q[0]===l)[1];
  const sg=(at,opts,v)=>`<div class="sz-seg" role="group">${opts.map(([k,n])=>`<button type="button" data-${at}="${k}" aria-pressed="${k===v}">${n}</button>`).join("")}</div>`;
  const cnt=q=>q[1].reduce((n,k)=>n+(+S.sizes[k]||0),0);
  return `${ls.length>1?sg("sl2",ls.map(q=>[q[0],esc(FT(LISTN[q[0]]))+(cnt(q)?` <small>${cnt(q)}</small>`:"")]),l):""}
   ${l==="adult"?`<div class="sz-reg" data-noi18n><span><b>${esc(FT("Size labels for"))}</b><small>${esc(FT("An American L and a European L are not the same size."))}</small></span>${sg("rg",REGS.map(([k,n])=>[k,esc(FT(n))]),S.reg)}</div>`:l?`<p class="sv-note" data-noi18n>${esc(FT(l==="baby"?"Sizes in months. Length and weight decide, not the age.":"Sizes in years. Height and weight decide, not the age."))}</p>`:""}
   <div class="sv-szt" role="group" aria-label="${esc(T("Pieces per size"))}">${sz.map(s=>{const n=esc(p?sizeTxt(s,x):T(s));return `<div class="sv-szr${S.mine&&S.mine.k===s?" on":""}"><span class="sv-szn" data-noi18n>${l==="adult"?`${ltr(s)} <small>${ltr(SVF.numOf(p,S.reg,SVF.SIZES.indexOf(s)))}</small>`:l==="kid"?`${ltr(yrs(s))} <small>${esc(FT("years"))}</small>`:l==="baby"?`${ltr(mos(s))} <small>${esc(babyU(s))}</small>`:esc(T(s))}</span><button type="button" class="sv-step" data-qd="${esc(s)}" aria-label="${esc(T("Fewer"))} ${n}">−</button><input type="number" min="0" max="100000" inputmode="numeric" data-size="${esc(s)}" value="${S.sizes[s]||""}" placeholder="0" aria-label="${esc(T("Pieces in size"))} ${n}"><button type="button" class="sv-step" data-qu="${esc(s)}" aria-label="${esc(T("More"))} ${n}">+</button></div>`}).join("")}</div>
   <p class="sv-total">${esc(T("Total pieces"))}: <b class="sv-tq" data-noi18n>${totalQty()}</b></p>
   ${p&&p.ab?`<div class="sz-len" data-noi18n><h3>${esc(FT("Abaya length"))}</h3><div class="sz-pl" role="group" aria-label="${esc(FT("Abaya length"))}">${SVF.ALEN.map(n=>`<button type="button" data-al="${n}" aria-pressed="${+S.alen===n}"><b>${n}</b><small>${ltr(Math.round(n*2.54)+" cm")}</small></button>`).join("")}</div><p class="sv-note">${esc(FT("The number is the length from the shoulder to the hem, in inches."))} ${esc(FT("If you need more than one length, write it in the notes."))}</p></div>`:""}`}
/* the three doors to the size advisor */
function fitCards(p){const kids=!p.adult,ph=p.ph==="a"?"a_build_2":!p.adult&&!p.kid?"baby":kids?"g_age_09":p.sex==="m"?"m_polo":"w_wear_2",im=k=>`<img alt="" data-fk="${k}_c">`;
  return `<div class="ent" data-noi18n><button type="button" data-fit="find" class="e1">${im(ph)}<span><b>${esc(FT("Not sure about the size?"))}</b><small>${esc(FT(p.kid&&p.adult?"Enter height and weight, and we suggest the nearest size. For you, your team or your child.":"Enter height and weight, and we suggest the size."))}</small></span><span class="sv-btn">${esc(FT(S.mine?"Find another size":"Find my size"))}</span></button>
   ${p.team?`<button type="button" data-fit="team" class="e2">${im(kids?"b_age_09":ph==="m_polo"?"m_build_3":"m_polo")}<span><b>${esc(FT(kids?"School order":p.kid?"Team or school order":"Team order"))}</b><small>${esc(FT("Enter the total, get the sizes"))}</small></span></button>`:""}
   <button type="button" data-fit="chart" class="e3"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M4 20h52v20H4zM12 20v8M20 20v12M28 20v8M36 20v12M44 20v8M52 20v12" fill="none" stroke="currentColor" stroke-width="2.4"/></svg><span><b>${esc(FT("Size chart"))}</b><small>${esc(FT("All the measurements"))}</small></span></button></div>
   ${S.mine?`<p class="sz-mine" data-noi18n>${FF("Your choice: {0}",`<b>${esc(mineTxt())}</b>`)}. ${esc(FT("We added one piece."))}</p>`:""}`}
/* products with the same cut have the same size for the same body */
function sameSize(x,p){if(!S.mine||listFor(S.mine.k)!=="adult"||p.ab)return "";const s=D.cats[P[x.id].ci].subs[P[x.id].si].items.filter(i=>i.id!==x.id&&fitOf(i)).filter(i=>{const q=fitOf(i);return q.adult&&q.gar===p.gar&&q.top===p.top}).slice(0,2);
  return s.length?`<div class="sz-same" data-noi18n><h3>${esc(FT("Your size on other products"))}</h3>${s.map(i=>`<div><img alt="" data-th="${i.id}" width="64" height="64"><span><b>${esc(T(i.n))}</b><small>${FF("Your size: {0}",ltr(S.mine.k))}</small></span></div>`).join("")}</div>`:""}
function openFit(view){const x=it(),p=fitOf(x);if(!p)return;SVF.open(p,{name:T(x.n),view,reg:S.reg,use(r){S.reg=r.reg;S.slist=r.list;
    if(r.kind==="team"){Object.keys(S.sizes).forEach(k=>{if(listFor(k)===r.list)delete S.sizes[k]});Object.assign(S.sizes,r.sizes);S.mine=null;S.order.kind="order"}
    else{S.sizes[r.key]=(+S.sizes[r.key]||0)+1;S.mine={k:r.key,len:r.len};S.order.size=r.key;if(r.len)S.alen=r.len}
    save();if(S.step===0){rProduct();toast(FF("Your choice: {0}",mineTxt()))}else render();foot();priceChip()}})}
function rSizes(){const x=it(),v=$("#or-b"),p=fitOf(x);const top=rules(x).lab&&!!(p&&p.adult);const one=sizeSet(x).length===1;
  v.innerHTML=`<div class="sv-two sz"><div><h2>${esc(T(one?"How many pieces do you need?":"How many pieces in each size?"))}</h2>${p?fitCards(p):""}<p class="sv-note">${esc(T(one?"Type the number of pieces, or use the + and − buttons.":"Type the number of pieces for each size, or use the + and − buttons. Leave a size at 0 if you do not need it."))} ${esc(T("Order from 1 piece. The more you order, the lower the price per piece."))}</p>
   <div id="sz-g">${sizeGrid()}</div>
   ${top?`<h2>${esc(T("Team names (optional)"))}</h2><label class="sv-lab" for="sv-names">${esc(T("One per line: name, number, size"))}</label><textarea id="sv-names" rows="5" placeholder="Laila, 7, M&#10;Omar, 10, L">${esc(S.names)}</textarea>`:""}</div>
   <div class="sz-side"><div class="sv-pricecard" id="sv-pcard"></div>${p?sameSize(x,p):""}</div></div>`;pcardPrice();SVF.fill(v);if(p&&S.mine)loadThumbs(P[x.id].cat).then(paintThumbs)}
/* the grid is on the sizes screen and in the full order: draw it again where it is, keep the focus */
function regridSizes(sel){const b=$("#sz-g");if(!b)return;b.innerHTML=sizeGrid();const e=$(sel,b);if(e)e.focus({preventScroll:true})}
const alenTxt=()=>S.alen?ltr(S.alen+" ("+Math.round(S.alen*2.54)+" cm)"):esc(FT("Not chosen yet"));
/* the sizes as they go to the team, for example "M × 3, L × 2 (America)" */
function sizeSum(){const x=it(),q=S.order.kind==="sample"?[[S.order.size||sizeLists(x)[0][1][Math.min(2,sizeLists(x)[0][1].length-1)],1]]:sizeSet(x).filter(k=>+S.sizes[k]).map(k=>[k,S.sizes[k]]);if(!q.length)return esc(FT("Not chosen yet"));
  const reg=q.some(([k])=>listFor(k)==="adult")?" ("+esc(FT(REGS.find(r=>r[0]===S.reg)[1]))+")":"";return q.map(([k,n])=>`<bdi dir="${ar()&&listFor(k)!=="adult"?"rtl":"ltr"}">${esc(sizeTxt(k,x))} × ${n}</bdi>`).join(ar()?"، ":", ")+reg}
function bumpSize(s,d){S.sizes[s]=Math.max(0,(+S.sizes[s]||0)+d);save();$$("[data-size]").forEach(i=>{if(i.dataset.size===s)i.value=S.sizes[s]||""});qtyChanged()}
function qtyChanged(){const u=$("#sz-sum");if(u)u.innerHTML=sizeSum();$$(".sv-tq").forEach(e=>e.textContent=totalQty());pcardPrice();priceChip()}
function pcardPrice(){const el=$("#sv-pcard");if(!el)return;const q=totalQty();
  el.innerHTML=`<h3>${esc(T("Your price"))}</h3>${q?`<p class="big"><b data-noi18n>${esc(money(unit(q)))}</b> ${esc(T("per piece"))}</p><p>${esc(T("Total for {0} pieces").replace("{0}",q))}: <b data-noi18n>${esc(money(unit(q)*q))}</b></p>`:`<p class="sv-note">${esc(T("Enter quantities to see your price."))}</p>`}
   <table><caption>${esc(T("Price per piece by quantity"))}</caption><thead><tr><th>${esc(T("Pieces"))}</th><th>${esc(T("From"))}</th></tr></thead><tbody>${BR.map((b,i)=>`<tr class="${q&&bi(q)===i?"on":""}"><td data-noi18n>${b}+</td><td data-noi18n>${esc(money(unit(b)))}</td></tr>`).join("")}</tbody></table>
   <p class="sv-note">${esc(T("From prices. The final price depends on fabric, quantity and method, and on quotes from up to 5 production partners. You see the final price before you pay."))}</p>`}

/* CART: every product of this order, each one a full copy of its design with its own pictures */
const CK="pt_sv3_cart";let askDel="";
const cart=()=>{try{return JSON.parse(localStorage.getItem(CK)||"[]").filter(c=>P[c.pid])}catch(e){return []}};
const cartSave=l=>{try{localStorage.setItem(CK,JSON.stringify(l))}catch(e){toast(T("Your browser storage is full. Delete an old design first."))}};
function cartPut(pics){S.cid=S.cid||"c"+Date.now();const l=cart(),i=l.findIndex(c=>c.cid===S.cid),e=JSON.parse(JSON.stringify(S));e.pics=pics||(i>=0?l[i].pics:null)||[];if(i>=0)l[i]=e;else l.push(e);cartSave(l);save()}
/* run something as if another product of the order was open */
function asItem(c,fn){if(c.cid===S.cid)return fn();const k=S;S=Object.assign(blank(),c);S.order=Object.assign({},c.order,{kind:k.order.kind});try{return fn()}catch(e){return ""}finally{S=k}}
function cartOpen(c,step,sub){const o=S.order;const n=Object.assign(blank(),JSON.parse(JSON.stringify(c)));delete n.pics;delete n.pic;n.order=Object.assign({},n.order,{kind:o.kind,where:o.where,notes:o.notes});n.step=step;n.sub=sub||0;reset(n);if(step===3&&sub){S.sub=sub;save();render()}}
const sampleSize=x=>S.order.size||sizeLists(x)[0][1][Math.min(2,sizeLists(x)[0][1].length-1)];
function itemDl(){const x=it(),o=S.order;return `<dl class="sv-dl">${(m=>m?`<dt>${esc(T("Fabric"))}</dt><dd>${esc(T(m.n))}</dd>`:"")((C.MAT[rules(x).mat]||[]).find(m=>m.id===S.mat))}<dt>${esc(T("Colour"))}</dt><dd>${S.parts&&partsOf(x).length?partsOf(x).map(([k,l])=>`<span class="pt-o"><i style="--c:${partCol(k)[0]}"></i>${esc(T(l))}: ${esc(T(partCol(k)[1]))}</span>`).join("")+(x.pcs?"":`<small class="pt-n">${esc(T("Cut and sewn in parts. We confirm the minimum quantity and the price with you."))}</small>`):esc(T(S.colN))}${S.aop?`<span class="pt-o">${esc(T(aopTxt()))}</span>${S.aop.cuts?cutsOf(x).map(([k,l])=>`<span class="pt-o">${esc(T(l))}: ${esc(cutKey(k)&&DES.by[cutKey(k)]?nameOf(DES.by[cutKey(k)]):T("Plain"))}</span>`).join(""):""}`:""}</dd>
   ${beltOn()?`<dt>${esc(T("Belt"))}</dt><dd>${beltTxt()}</dd>`:""}<dt>${esc(T("Print areas"))}</dt><dd>${usedAreas().map(a=>`<span class="pt-o">${esc(areaName(areaById(a))||a)} (${esc(T(C.M[S.meth[a]||defMeth(a)][0]))})<small class="fr-t">${frameTxt(a)}</small></span>`).join("")||esc(T(S.aop?aopTxt():"No design yet"))}</dd>${accOf().length?`<dt>${esc(T("Accessories"))}</dt><dd>${accNames()}</dd>`:""}${rules(x).lab?`<dt>${esc(T("Brand label"))}</dt><dd data-noi18n>${esc(T(C.LABELS.find(l=>l[0]===S.lab.type)[1]))}${S.lab.type!=="none"&&S.lab.brand?" · "+esc(S.lab.brand):""}${S.lab.tag?" · "+esc(T("Hang tag")):""}</dd>`:""}${refs().length?`<dt>${esc(T("Your pictures"))}</dt><dd>${esc(T("Our team makes the print file from them and sends it to you to approve."))}</dd>`:""}<dt>${esc(T("Packaging"))}</dt><dd data-noi18n>${esc(packTxt()+(S.box.mode==="own"&&S.box.own?(ar()?"، ":", ")+T("with your own ready design"):""))}</dd>${fitOf(x)&&fitOf(x).ab?`<dt>${esc(FT("Abaya length"))}</dt><dd data-noi18n>${alenTxt()}</dd>`:""}</dl>`}
function itemRow(c,i,n){const me=c.cid===S.cid;return asItem(c,()=>{const x=it(),o=S.order,q=totalQty(),smp=o.kind==="sample",ls=sizeLists(x),vs=sumViews(x);
  return `<li class="oi${!smp&&!q?" need":""}" data-cid="${c.cid}"><div class="oi-h"><i data-noi18n>${i+1}</i><h3>${esc(T(x.n))}</h3><button type="button" class="sv-btn ghost" data-oi="edit">${esc(T("Edit"))}</button><button type="button" class="sv-btn ghost del" data-oi="ask">${esc(T("Delete"))}</button></div>
   ${askDel===c.cid?`<div class="oi-q" role="alert"><b>${esc(T("Delete this product from your order?"))}</b><button type="button" class="sv-btn del" data-oi="del">${esc(T("Yes, delete"))}</button><button type="button" class="sv-btn ghost" data-oi="no">${esc(T("Keep it"))}</button></div>`:""}
   <div class="oi-p">${me?vs.map(([k,l])=>`<figure><canvas data-sum="${k}" width="360" height="360"></canvas><figcaption>${esc(T(l))}</figcaption></figure>`).join("")+`<figure><canvas id="or-bx" width="360" height="360"></canvas><figcaption>${esc(T("Packaging"))}</figcaption></figure>`:(c.pics||[]).map(p=>`<figure><img alt="" src="${p[1]}" width="360" height="360"><figcaption>${esc(T(p[0]))}</figcaption></figure>`).join("")}${refs().map(q=>`<figure><img alt="" data-upi="${q.id}" width="360" height="360" class="rf"><figcaption>${esc(T("Your picture"))}</figcaption></figure>`).join("")}</div>
   <div class="oi-b">${smp?`<label for="ss-${c.cid}">${esc(T("Sample size"))}</label><select id="ss-${c.cid}" data-ssz="${c.cid}" data-noi18n>${ls.map(([l,zs])=>{const u=zs.map(z=>`<option value="${esc(z)}" ${sampleSize(x)===z?"selected":""}>${esc(sizeTxt(z,x))}</option>`).join("");return ls.length>1?`<optgroup label="${esc(FT(LISTN[l]))}">${u}</optgroup>`:u}).join("")}</select><span>${esc(T("1 sample piece"))}</span>`
     :`<div><b>${q?`<span data-noi18n>${q}</span> ${esc(T("pieces"))}`:esc(T("No quantity yet"))}</b>${q?`<small data-noi18n>${sizeSum()}</small>`:""}</div><button type="button" class="sv-btn ghost" data-oi="qty">${esc(T(q?"Change quantity":"Choose quantity"))}</button>${q?`<span class="oi-m" data-noi18n>${esc(money(unit(q)*q))}</span>`:""}`}</div>
   <details><summary>${esc(T("All the details"))}</summary>${itemDl()}</details></li>`})}
async function rOrder(){fixPack();const x=it(),v=$("#or-b"),o=S.order;cartPut();const l=cart(),n=l.length,tot=o.kind==="order"?l.reduce((a,c)=>{const r=asItem(c,()=>[totalQty(),totalQty()?unit(totalQty())*totalQty():0]);return [a[0]+r[0],a[1]+r[1]]},[0,0]):0;
  v.innerHTML=`<div class="sv-two oo"><div><h2>${esc(T("Products in your order"))} <span class="oo-n" data-noi18n>${n}</span></h2><ol class="ol">${l.map((c,i)=>itemRow(c,i,n)).join("")}</ol><button type="button" class="sv-btn ghost wide oo-a" data-act="addprod">+ ${esc(T("Add another product"))}</button></div>
   <div><h2>${esc(T("Sample or full order?"))}</h2><div class="sv-cards">
    <button type="button" class="sv-card${o.kind==="sample"?" on":""}" data-ok="sample" aria-pressed="${o.kind==="sample"}"><b>${esc(T("Order a sample first"))}</b><small>${esc(T("One finished piece to check fit, colour and print. Ready in 5 to 14 days. The sample fee is credited to your order."))}</small></button>
    <button type="button" class="sv-card${o.kind==="order"?" on":""}" data-ok="order" aria-pressed="${o.kind==="order"}"><b>${esc(T("Place the full order"))}</b><small>${esc(T("We confirm the final price and timeline with you before production starts."))}</small></button></div>
    ${o.kind==="order"&&tot[0]?`<div class="sv-obox oo-t"><span>${esc(T("Your whole order"))}</span><b><span data-noi18n>${tot[0]}</span> ${esc(T("pieces"))}</b><b data-noi18n>${esc(money(tot[1]))}</b></div>`:""}
    <h2>${esc(T("Delivery"))}</h2><div class="sv-cards"><button type="button" class="sv-card${o.where==="egypt"?" on":""}" data-ow="egypt" aria-pressed="${o.where==="egypt"}"><b>${esc(T("Inside Egypt"))}</b><small>${esc(T("1 to 2 days after it is ready."))}</small></button><button type="button" class="sv-card${o.where==="abroad"?" on":""}" data-ow="abroad" aria-pressed="${o.where==="abroad"}"><b>${esc(T("Outside Egypt"))}</b><small>${esc(T("3 to 5 days after it is ready."))}</small></button></div>
    <label class="sv-lab" for="sv-notes">${esc(T("Notes for our team (optional)"))}</label><textarea id="sv-notes" rows="3">${esc(o.notes)}</textarea>
    </div></div>`;
  upPics(v);bxPaint($("#or-bx"),360,360);await wake();await readyAop();
  const vs=sumViews(x);for(const [k] of vs){const c=$(`canvas[data-sum="${k}"]`),q=await(/^fin/.test(k)?finSpec(+k.slice(3)):spec(k));if(c&&q)paintOn(c,q,360,360,fitView(q,360,360,q.box,1.12),{bg:"#EDF1F3"})}
  /* keep small pictures of this product, for when another one is open */
  const id=S.cid;setTimeout(()=>{if(S.step!==3||S.cid!==id)return;const f=c=>{const m=document.createElement("canvas");m.width=m.height=280;m.getContext("2d").drawImage(c,0,0,280,280);return m.toDataURL("image/jpeg",.8)};try{cartPut(vs.map(([k,l])=>[l,$(`canvas[data-sum="${k}"]`)]).filter(q=>q[1]).map(q=>[q[0],f(q[1])]).concat($("#or-bx")?[["Packaging",f($("#or-bx"))]]:[]))}catch(e){}},1200)}
function cartDel(cid){askDel="";const l=cart().filter(c=>c.cid!==cid);cartSave(l);if(cid!==S.cid){rOrder();return}if(l.length)cartOpen(l[l.length-1],3,subs().length-1);else reset(blank());toast(T("Deleted"))}

/* ---------- My Designs ---------- */
function lib(){try{return JSON.parse(localStorage.getItem(LIB)||"[]")}catch(e){return []}}
function keep(){keepView();const l=lib();const i=l.findIndex(d=>d.id===S.id);S.id=S.id||("d"+Date.now());S.saved=new Date().toISOString().slice(0,10);const e=JSON.parse(JSON.stringify(S));if(i>=0)l[i]=e;else l.unshift(e);try{localStorage.setItem(LIB,JSON.stringify(l.slice(0,30)))}catch(err){toast(T("Your browser storage is full. Delete an old design first."));return}toast(T("Saved to My Designs"))}
/* start again: the design in work moves to My Designs and leaves the order */
function newStart(pid){keepView();const pic=picNow();toLib(S,pic);cartSave(cart().filter(c=>c.cid!==S.cid));try{localStorage.removeItem(THK)}catch(e){}const nav=S.nav,s=blank();if(pid){s.pid=pid;s.step=1;s.nav=nav}reset(s);if(pid){startCol();save();render()}top0();toast(T("New design. The one before is in My Designs."))}
function openNew(){const x=it();if(!x||!hasWork(S)){newStart(S.step>0?S.pid:"");return}const d=$("#sv-lib");d.innerHTML=`<div class="sv-libin"><h2>${esc(T("New design"))}</h2><p>${esc(T("The design you are working on stays safe in My Designs."))}</p><div class="sv-nw"><button type="button" data-nw="same"><canvas width="200" height="200"></canvas><b>${esc(T("Same product, from the beginning"))}</b><small>${esc(T(x.n))}</small></button><button type="button" data-nw="other"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.500 13.500v6M13.500 16.500h6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><b>${esc(T("Another product"))}</b><small>${esc(T("Choose from all the products"))}</small></button></div><div class="sv-row"><button type="button" class="sv-btn ghost" data-act="closelib">${esc(T("Cancel"))}</button></div></div>`;d.showModal();const v=viewsOf(x)[0][0];spec(sideOf(v)).then(q=>{const c=$("canvas",d);if(q&&c)c.getContext("2d").drawImage(SVK.draw(q,{w:200,h:200,view:fitView(q,200,200,q.box,1.06),col:"#FFFFFF"}),0,0)}).catch(()=>{})}
function openLib(){const d=$("#sv-lib"),l=lib();d.innerHTML=`<div class="sv-libin"><h2>${esc(T("My Designs"))}</h2>${l.length?`<p>${esc(T("Press a design to continue it."))}</p><ul>${l.map((x,i)=>`<li><button type="button" data-open="${i}">${x.pic?`<img alt="" src="${x.pic}" width="96" height="96">`:`<i class="ph" style="--c:${esc(x.col||"#fff")}"></i>`}<b data-noi18n>${esc(P[x.pid]?T(P[x.pid].it.n):"")}</b><small data-noi18n>${esc((x.saved||"").replace("T"," "))}</small></button><button type="button" data-ldelx="${i}" aria-label="${esc(T("Delete"))}">${esc(T("Delete"))}</button></li>`).join("")}</ul>`:`<p>${esc(T("No designs yet. Every design you start is kept here by itself."))}</p>`}<div class="sv-row"><button type="button" class="sv-btn ghost" data-act="newd">${esc(T("Start a new design"))}</button><button type="button" class="sv-btn" data-act="closelib">${esc(T("Close"))}</button></div></div>`;d.showModal()}

/* ---------- render ---------- */
/* a product is chosen in one place only: the page Design Your Own, in the order that was approved */
function toPick(){const n=cart().length;try{if(n)localStorage.setItem(ADK,JSON.stringify({t:Date.now(),n,order:{kind:S.order.kind,where:S.order.where,notes:S.order.notes},lab:S.lab}));else localStorage.removeItem(ADK)}catch(e){}
  const c=url.get("c"),to="design-your-own.html?"+(n?"add":"pick")+"=1"+(c&&!S.pid?"#c="+encodeURIComponent(c):"");stillHere.off=1;stillHere();if(S.pid){S.step=S.step||1;save();location.href=to}else{save();location.replace(to)}}
function render(){if(S.step===0){toPick();return}document.body.dataset.step=S.step;steps();if(S.step!==1)closeCanvas();$$(".sv-view").forEach(v=>{v.hidden=+v.dataset.v!==S.step;if(v.hidden)v.innerHTML=""});[rProduct,rDesign,rPreview,rOrderAll][S.step]();foot();syncHist()}

/* ---------- events ---------- */
document.addEventListener("click",e=>{const t=e.target.closest("button,[data-nav]");if(!t)return;const d=t.dataset;
  if(d.go!=null){go(+d.go);return}
  if(d.act){const a=d.act;
    if(a==="next"){if(S.step===0&&!S.pid)return;go(S.step+1)}
    else if(a==="back1")go(1);
    else if(a==="near")near((sel()||{}).area||S.area,5);
    else if(a==="keepold"){const o=sel(),m=movedFrom;if(o&&m)revive(pack(o)).then(c=>{if(!c)return;S.area=m.from;movedFrom=null;c.scaleX=c.scaleY=1;place(c,o.kind,.8).then(()=>{if(c.acc)accSize(c);near(m.from)})})}
    else if(a==="clearall"){Object.keys(live).forEach(k=>{if(Array.isArray(live[k]))live[k]=[]});S.aop=null;aopImg=null;aopWhere="all";S.belt=null;showObjs();commit();panel();side();redraw();toast(T("Removed. Press Undo to bring it back."))}
    else if(a==="ask"){const b=t.parentNode;b.innerHTML=`<b>${esc(T("Delete this design? You cannot bring it back."))}</b><button type="button" class="sv-btn del" data-act="deldes">${esc(T("Yes, delete"))}</button><button type="button" class="sv-btn ghost" data-act="noask">${esc(T("Keep it"))}</button>`;$("button",b).focus()}
    else if(a==="noask")render();
    else if(a==="deldes"){if(S.id){const l=lib().filter(q=>q.id!==S.id);try{localStorage.setItem(LIB,JSON.stringify(l))}catch(q){}}if(S.cid)cartDel(S.cid);else{reset(blank());toast(T("Deleted"))}}
    else if(a==="addprod"){cartPut();toPick()}
    else if(a==="seecart"){const l=cart();if(l.length){const c=l[l.length-1];cartOpen(c,3,asItem(c,()=>subs().length)-1)}}
    else if(a==="nextsub"){S.sub++;save();render();top0()}
    else if(a==="back")uiBack();
    else if(a==="meth"){methOpen=true;side();$("#sv-right").scrollTop=0}
    else if(a==="methx"){methOpen=false;side()}
    else if(a==="help")helpBox();
    else if(a==="addtext"){const v=($("#sv-tx").value||"").trim();if(!v){$("#sv-tx").focus();toast(T("Type your text first"));return}if(txLive()&&txNow.text.trim()===v){txNow=null;$("#sv-tx").value="";txBtn();$("#sv-tx").focus();toast(T("Type the next text"));return}typeText()}
    else if(a==="undo")travel(-1);
    else if(a==="redo")travel(1);
    else if(a==="cutoff"){const c=allCuts();c[cutOn]="";const l=Object.values(c).filter(Boolean);if(!l.length){S.aop=null;aopImg=null}else{S.aop.cuts=c;if(!l.includes(S.aop.key))S.aop.key=l[0]}readyAop().then(redraw);commit();$$(".ds-g button.on[data-des]").forEach(b=>b.classList.remove("on"));reCut();guides();side()}
    else if(a==="aopoff"){S.aop=null;aopWhere="all";aopImg=null;commit();reCut();$$(".ds-g .on").forEach(b=>b.classList.remove("on"));guides();side()}
    else if(a==="keep")keep();
    else if(a==="share")share();
    else if(a==="send")send();
    else if(a==="closelib")$("#sv-lib").close();
    else if(a==="newd"){$("#sv-lib").close();openNew()}
    return}
  if(d.nav){if(d.nav==="home"){S.nav={c:-1,s:-1,q:"",g:""}}else if(d.nav==="cat"){S.nav.s=-1;S.nav.g=""}save();rProduct();steps();return}
  if(d.c!=null&&t.classList.contains("sv-cat")){S.nav={c:+d.c,s:-1,q:"",g:""};save();rProduct();steps();top0();return}
  if(d.s!=null&&t.classList.contains("sv-sub")){S.nav.s=+d.s;S.nav.g="";save();rProduct();steps();top0();return}
  if(d.g!=null&&t.closest(".sv-gf")){S.nav.g=d.g;save();rProduct();return}
  if(d.id){if(S.pid!==d.id){const nav=S.nav,keepAop=S.aop;S=blank();S.nav=nav;S.pid=d.id;startCol();if(keepAop&&canAop(it())){S.aop=keepAop;delete S.aop.cuts}fresh()}save();rProduct();foot();steps();if(phone()){const el=$(".sv-pside");if(el)el.scrollIntoView({behavior:"smooth",block:"start"})}return}
  if(d.sub!=null){S.sub=+d.sub;save();render();top0();return}
  if(d.shot){openShot(d.shot);return}
  if(d.pz){pz=clamp(pz*(+d.pz>0?1.5:1/1.5),1,6);rShot();return}
  if(d.z!=null){const z=+d.z;if(z===0){zoom=1;place0()}else setZoom(z>0?zoom*1.35:zoom/1.35);return}
  if(d.mat){S.mat=d.mat;commit();panel();redraw();return}
  if(d.col){setCol(d.col,d.coln);commit();if(S.parts){panel();side()}else $$("[data-col]").forEach(b=>b.classList.toggle("on",b.dataset.col===d.col));guides();redraw();return}
  if(d.pm){if(d.pm==="1"&&S.tool!=="col"){S.tool="col";document.body.dataset.toolFirst=1;if(!S.parts)partMode(true);else panel();$("#sv-panel").scrollTop=0;if(phone())scrollTo(0,0)}else partMode(d.pm==="1");return}
  if(d.pt){partOn=d.pt;if(S.tool!=="col"){S.tool="col";document.body.dataset.toolFirst=1;$("#sv-panel").scrollTop=0;if(phone())scrollTo(0,0)}panel();return}
  if(d.combo){Object.assign(S,comboOf(combos()[+d.combo][1]));commit();panel();side();guides();redraw();return}
  if(d.bt){if(d.bt==="add")beltSet({});else if(d.bt==="off"){S.belt=null;beltPick=0;commit();panel();side();redraw()}else beltLib(d.bt==="pick");return}
  if(d.bst){beltSet({st:d.bst});return}if(d.bmo){beltSet({mode:d.bmo}).then(()=>{if(d.bmo==="pat"&&!S.belt.key)beltLib(1);else if(beltPick&&d.bmo!=="pat"){beltPick=0;panel()}});return}
  if(d.bbd){beltSet({bd:d.bbd});return}if(d.bth!=null){beltSet({th:d.bth});return}if(d.bcol){beltSet({col:d.bcol});return}if(d.bmet){beltSet({met:d.bmet});return}
  if(d.aopgo){goAop(d.aopgo);return}
  if(d.cut){cutOn=d.cut;const v=/^([lr]s|h|r)$/.test(cutOn)&&curView==="back"?"back":cutView(it(),cutOn);/* always the whole garment, never zoomed on one sleeve */S.area="";if(curView!==v)openView(v);reCut();$$(".ds-g button[data-des]").forEach(b=>b.classList.toggle("on",b.dataset.des===cutKey(cutOn)));return}
  if(d.upcut!=null){upCut(+d.upcut);return}
  if(d.updel!=null){S.refs=refs().filter((q,i)=>i!==+d.updel);save();panel();return}
  if(d.tool){if(d.tool==="pat"&&S.tool!=="pat"||d.tool==="des"&&S.tab==="p"){S.cat="";beltPick=0}S.tool=d.tool;S.tab=d.tool==="pat"?"p":d.tool==="des"&&S.tab==="p"?"g":S.tab;save();document.body.dataset.toolFirst=1;panel();$("#sv-panel").scrollTop=0;if(phone())scrollTo(0,0);return}
  if(d.tab){S.tab=d.tab;S.cat="";save();panel();return}
  if(d.cat!=null&&t.closest(".ds-ch")){S.cat=d.cat;save();$$(".ds-ch [data-cat]").forEach(b=>b.classList.toggle("on",b===t));regrid();return}
  if(d.des){pick(d.des);return}
  if(d.frame){addFrame(d.frame);return}
  if(d.view){const a=areaById(S.area);if(!isSleeve(d.view)&&a&&(isSleeve(a.id)||a.v!==d.view))S.area="";openView(d.view);return}
  if(d.area){const o=sel();if(o)moveTo(o,d.area);else Promise.resolve(setArea(d.area)).then(()=>near(d.area));return}
  if(d.sl){S.aop.sleeves=d.sl!=="body";S.aop.body=d.sl!=="sleeves";delete S.aop.cuts;aopWhere=d.sl;reCut();commit();side();redraw();return}
  if(d.meth){const o=sel();setMeth(o?o.area:S.area,d.meth);commit();$$(".sv-meth").forEach(b=>{const on=b===t;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});redraw();toast(T("Print method:")+" "+T(C.M[d.meth][0]));return}
  if(d.hq){$("#sv-help").dataset.q=d.hq;$$("[data-hq]").forEach(b=>b.classList.toggle("on",b===t));helpPick();return}
  if(d.hd){$("#sv-help").dataset.d=d.hd;$$("[data-hd]").forEach(b=>b.classList.toggle("on",b===t));helpPick();return}
  if(d.font){tfont=d.font;$$("[data-font]").forEach(b=>b.classList.toggle("on",b===t));reText();return}
  if(d.tsty){tsty=+d.tsty;$$("[data-tsty]").forEach(b=>b.classList.toggle("on",b===t));reText();return}
  if(d.tcol){tcol=d.tcol;$$("[data-tcol]").forEach(b=>b.classList.toggle("on",b===t));reText();return}
  if(d.idea){$("#sv-tx").value=d.idea;typeText();return}
  if(d.nst!=null){addName(+d.nst);return}
  if(d.tpl!=null){applyTpl(+d.tpl);return}
  if(d.layer!=null){const o=allObjs()[+d.layer];if(!o)return;const a=areaById(o.area),want=isSleeve(a.id)?a.id:a.v;(async()=>{if(curView!==want){S.area=a.id;await openView(want)}fc.setActiveObject(o);guides()})();return}
  if(d.o){const o=sel();if(!o)return;const F=frame(areaById(o.area),sp0);
    if(d.o==="del")drop(o);
    else if(d.o==="center"){o.set({left:F.x,top:F.y,angle:F.ang});o.setCoords();commit();redraw();if(TEE()){side();toast(T("It is in the middle now."))}}
    else if(d.o==="up"){const l=live[sideOf(curView)];l.push(l.splice(l.indexOf(o),1)[0]);commit();redraw();if(TEE()){side();toast(T("It is above the other design now."))}}
    else if(d.o==="dup")revive(pack(o)).then(c=>{if(!c)return;c.set({left:o.left+2*F.u,top:o.top+2*F.u});c.setCoords();live[sideOf(curView)].push(c);fc.add(c);fc.setActiveObject(c);commit();redraw()});
    return}
  if(d.ocol){const o=sel();if(o)textCol(o,d.ocol);return}
  if(d.let!=null){letOn=+d.let;side();return}
  if(d.mix){const o=sel();if(o)mixLetters(o,isEmb(S.meth[o.area]||defMeth(o.area,[o])));return}
  if(d.fr){if(d.fr==="std")frameReset();else frameOn(1),side();return}
  if(d.bigm){const a=frameArea();if(a){setMeth(a.id,d.bigm);commit();side();redraw();toast(T("Now pull the frame bigger."))}return}
  if(d.embOn){setMeth(d.embOn,"embroidery");commit();side();redraw();return}
  if(d.stitch){S.emb=S.emb||{};S.emb[d.aid]=Object.assign(embOf(d.aid),{st:d.stitch});commit();side();redraw();return}
  if(d.thr!=null){const id=(sel()||{}).area||S.area;S.emb=S.emb||{};[id,artIn(id).some(o=>o.kind==="border")?pairOf(id):""].filter(Boolean).forEach(q=>{const e=embOf(q);if(thOn){const m=Object.assign({},e.map);if(d.thr)m[thOn]=d.thr;else delete m[thOn];S.emb[q]=Object.assign(e,{map:m,col:""})}else S.emb[q]=Object.assign(e,{col:d.thr},d.thr?{}:{map:null,mood:""})});commit();side();redraw();return}
  if(d.border){addBorder(d.border);return}
  if(d.ebd){const L=areaList(),ok=/^[tb]?(ol|or|lk|rk|hm|bh|ls|rs|lo|ro|nk|wb)$/;if(!ok.test(S.area)){const n=["nk","hm","ol","lk","thm","ls","lo","wb"].map(areaById).find(Boolean)||L.find(a=>ok.test(a.id));if(!n)return;S.area=n.id}const at=S.area;addBorder(d.ebd).then(()=>near(at));return}
  if(d.eg){embG=d.eg;panel();return}
  if(d.ag){accG=d.ag;panel();return}
  if(d.mot){addMotif(d.mot);return}
  if(d.emd){t.classList.add("wait");toEmb().then(()=>pick(d.emd)).finally(()=>t.classList.remove("wait"));return}
  if(d.elt!=null){addLetter(+d.elt);return}
  if(d.acc){addAcc(d.acc);return}
  if(d.accol){accCol(d.accol);return}
  if(d.thm!=null){thOn=d.thm;side();return}
  if(d.mood!=null||d.thn){const id=(sel()||{}).area||S.area;S.emb=S.emb||{};[id,artIn(id).some(o=>o.kind==="border")?pairOf(id):""].filter(Boolean).forEach(q=>{S.emb[q]=Object.assign(embOf(q),d.thn?{n:+d.thn}:{mood:d.mood,col:"",map:null})});thOn="";commit();side();redraw();return}
  if(d.lab){S.lab.type=d.lab;save();rLabels();return}
  if(d.lbg){S.lab.bg=d.lbg;save();rLabels();return}
  if(d.lfg){S.lab.fg=d.lfg;save();rLabels();return}
  if(d.tbg){S.lab.tagBg=d.tbg;S.lab.tagFg=/^#(F|E|D)/i.test(d.tbg)?"#1C1B1A":"#FFFFFF";save();rLabels();return}
  if(d.pack){S.pack=d.pack;bxTab=(SVX.K[d.pack]||{}).col===0?"g":"p";bxShown=11;bxInk();save();rPack();foot();if(phone()){const e=$(".bx-p");if(e)e.scrollIntoView({behavior:"smooth",block:"start"})}return}
  if(d.bxf){S.box.font=d.bxf;save();$$("[data-bxf]").forEach(b=>{const on=b===t;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});bxDraw();return}
  if(d.bfg||d.bbg){if(d.bfg)S.box.fg=d.bfg;else{S.box.col=d.bbg;bxInk()}save();["bfg","bbg"].forEach(k=>$$("[data-"+k+"]").forEach(b=>b.classList.toggle("on",b.dataset[k]===(k==="bfg"?S.box.fg:S.box.col))));bxDraw();return}
  if(d.bxm!=null){S.box.mode=d.bxm;save();rPack();return}if(d.bxfit){S.box.fit=d.bxfit;save();$$("[data-bxfit]").forEach(b=>{const on=b===t;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});bxDraw();return}if(d.bxs!=null){bxSub=d.bxs;bxShown=11;bxQ="";$("#bx-q").value="";bxGrid();return}
  if(d.bxt){bxTab=d.bxt;bxSub="";bxShown=11;bxQ="";const q=$("#bx-q");q.value="";$$("[data-bxt]").forEach(b=>{const on=b===t;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});bxGrid();return}
  if(d.bxd!=null){const p=d.bxd?DES.by[d.bxd].kind==="p":bxTab==="p";if(p)S.box.pat=d.bxd;else{S.box.art=d.bxd;if(d.bxd&&S.box.up){S.box.up="";save();rPack();return}}save();$$(".bx-g [data-bxd]").forEach(b=>b.classList.toggle("on",b.dataset.bxd===d.bxd));const z=$("#bx-sz");if(z)z.hidden=!S.box.pat;const sm=$("#bx-same");if(sm)sm.checked=!!S.aop&&S.box.pat===S.aop.key;bxDraw();return}
  if(d.bx){if(d.bx==="more"){bxShown+=24;bxGrid()}else{if(d.bx==="noown")S.box.own="";else if(d.bx==="noup")S.box.up="";else bxNew();save();$("#bx-c")||!TEE()?rPack():rLabels()}return}
  if(d.qu!=null){bumpSize(d.qu,1);return}
  if(d.qd!=null){bumpSize(d.qd,-1);return}
  if(d.fit){openFit(d.fit);return}
  if(d.sl2){S.slist=d.sl2;save();regridSizes(`[data-sl2="${d.sl2}"]`);return}
  if(d.rg){S.reg=d.rg;save();regridSizes(`[data-rg="${d.rg}"]`);qtyChanged();return}
  if(d.al){S.alen=S.alen===d.al?"":d.al;save();regridSizes(`[data-al="${d.al}"]`);const u=$("#sz-al");if(u)u.innerHTML=alenTxt();return}
  if(d.oi){const cid=t.closest("[data-cid]").dataset.cid,c=cart().find(q=>q.cid===cid);if(!c)return;const me=cid===S.cid;
    if(d.oi==="edit"){if(me)go(1);else cartOpen(c,1)}
    else if(d.oi==="qty"){const i=asItem(c,()=>subs().indexOf("size"));if(me){S.sub=i;save();render();top0()}else cartOpen(c,3,i)}
    else if(d.oi==="ask"){askDel=cid;rOrder()}
    else if(d.oi==="no"){askDel="";rOrder()}
    else if(d.oi==="del")cartDel(cid);return}
  if(d.ok){S.order.kind=d.ok;save();rOrder();return}
  if(d.ow){S.order.where=d.ow;save();rOrder();return}
  if(d.open!=null){const x=lib()[+d.open];if(x&&P[x.pid]){$("#sv-lib").close();if(x.id!==S.id){toLib(S,picNow());cartSave(cart().filter(c=>c.cid!==S.cid))}const n=JSON.parse(JSON.stringify(x));delete n.pic;delete n.cid;n.step=1;n.sub=0;reset(Object.assign(blank(),n))}return}
  if(d.ldelx!=null){const l=lib();l.splice(+d.ldelx,1);localStorage.setItem(LIB,JSON.stringify(l));openLib();return}
  if(t.id==="sv-mine"){openLib();return}if(t.id==="sv-new"){openNew();return}if(d.nw){$("#sv-lib").close();newStart(d.nw==="same"?S.pid:"");return}
});
function fresh(){aopWhere=S.aop?aopAt():"all";cutOn="fl";partOn="b";live={};liveFor="";hist=[];hidx=-1;aopImg=null;sp0=null;shotSp=null;methOpen=false}
function reset(s){S=s;cleanSizes();fresh();save();render()}
document.addEventListener("input",e=>{const t=e.target;
  if(t.id==="sv-q"){S.nav.q=t.value.trim();clearTimeout(t._t);t._t=setTimeout(()=>{save();const pos=t.selectionStart;rProduct();steps();const n=$("#sv-q");n.focus();try{n.setSelectionRange(pos,pos)}catch(err){}},250);return}
  if(t.id==="sv-dq"){query=t.value;clearTimeout(t._t);t._t=setTimeout(regrid,200);return}
  if(t.id==="sv-own"){setCol(t.value.toUpperCase(),"Custom colour");if(S.parts){const b=$(`[data-pt="${partOn}"] i`);if(b)b.style.setProperty("--c",t.value)}$$("[data-col]").forEach(b=>b.classList.remove("on"));guides();redraw();clearTimeout(t._t);t._t=setTimeout(commit,300);return}
  if(/^bt-[wyc]$/.test(t.id)&&S.belt){S.belt[{w:"w",y:"y",c:"cm"}[t.id[3]]]=+t.value;const n=$("#bt-wn");if(n)n.innerHTML=ltr(S.belt.w+" cm");redraw();clearTimeout(t._t);t._t=setTimeout(commit,300);return}
  if(t.dataset&&"bcolOwn" in t.dataset&&S.belt){S.belt.col=t.value.toUpperCase();redraw();clearTimeout(t._t);t._t=setTimeout(commit,300);return}
  if(t.id==="sv-ps"&&S.aop){S.aop.cm=+t.value;$("#sv-psn").innerHTML=psNote();redraw();clearTimeout(t._t);t._t=setTimeout(commit,300);return}
  if(t.id==="sv-sz"){const o=sel();if(!o)return;const F=frame(areaById(o.area),sp0),k=+t.value*F.u/o.getScaledWidth();o.scaleX*=k;o.scaleY*=k;o.setCoords();sizeNote(+t.value);redraw();clearTimeout(t._t);t._t=setTimeout(commit,300);return}
  if(t.id==="sv-tx"){typeText();return}
  if(t.id==="sv-etxt"){embTx=t.value;clearTimeout(t._t);t._t=setTimeout(embLetters,180);return}
  if(t.id==="sv-nm"){nameTx=t.value;return}
  if(t.dataset&&t.dataset.size!=null){S.sizes[t.dataset.size]=Math.max(0,parseInt(t.value||"0",10)||0);save();$$("[data-size]").forEach(i=>{if(i!==t&&i.dataset.size===t.dataset.size)i.value=t.value});qtyChanged();return}
  if(t.id==="bx-t"||t.id==="bx-n"||t.id==="bx-z"){const b=S.box;if(t.id==="bx-t")b.text=t.value;else if(t.id==="bx-n")b.line=t.value;else b.size=+t.value;save();clearTimeout(t._t);t._t=setTimeout(bxDraw,60);return}
  if(t.id==="bx-q"){bxQ=t.value;bxShown=11;clearTimeout(t._t);t._t=setTimeout(bxGrid,200);return}
  if(t.dataset&&("bfgOwn" in t.dataset||"bbgOwn" in t.dataset)){if("bfgOwn" in t.dataset)S.box.fg=t.value.toUpperCase();else S.box.col=t.value.toUpperCase();save();clearTimeout(t._t);t._t=setTimeout(bxDraw,60);return}
  if(t.id==="sv-names"){S.names=t.value;save();return}
  if(t.id==="sv-notes"){S.order.notes=t.value;save();return}
  if(t.id==="sv-etx"){const o=sel();if(o){o.set("text",t.value);redraw();clearTimeout(t._t);t._t=setTimeout(commit,300)}return}
  if(!t.hasAttribute)return;
  if(t.hasAttribute("data-tcol-own")){tcol=t.value;reText();return}
  if(t.hasAttribute("data-ocol-own")){const o=sel();if(o){if(letOn>=0)letCol(o,letOn,t.value);else o.set("fill",t.value);redraw();clearTimeout(t._t);t._t=setTimeout(commit,300)}return}
  if(t.id==="sv-lb"||t.id==="sv-ll"||t.id==="sv-tt"){if(t.id==="sv-lb")S.lab.brand=t.value;if(t.id==="sv-ll")S.lab.line=t.value;if(t.id==="sv-tt")S.lab.tagText=t.value;save();
    const lp=$(".lab b");if(lp&&t.id==="sv-lb")lp.textContent=t.value||T("Your brand");const ls=$(".lab small");if(ls&&t.id==="sv-ll")ls.textContent=t.value;const tb=$(".tag b");if(tb&&t.id==="sv-lb")tb.textContent=t.value||T("Your brand");const ts=$(".tag small");if(ts&&t.id==="sv-tt")ts.textContent=t.value;return}
  if(t.hasAttribute("data-lbg-own")||t.hasAttribute("data-lfg-own")||t.hasAttribute("data-tbg-own")){if(t.hasAttribute("data-lbg-own"))S.lab.bg=t.value;if(t.hasAttribute("data-lfg-own"))S.lab.fg=t.value;if(t.hasAttribute("data-tbg-own"))S.lab.tagBg=t.value;save();const l=$(".lab");if(l){l.style.setProperty("--bg",S.lab.bg);l.style.setProperty("--fg",S.lab.fg)}const g=$(".tag");if(g)g.style.setProperty("--bg",S.lab.tagBg)}
});
document.addEventListener("change",e=>{const t=e.target;if(t.id==="sv-fw"||t.id==="sv-fh"){const v=parseFloat(t.value);if(v>0)frameSize(t.id==="sv-fw"?v:0,t.id==="sv-fh"?v:0);else side();return}
  if(t.dataset.ssz){const cid=t.dataset.ssz;if(cid===S.cid){S.order.size=t.value;save()}else{const l=cart(),c=l.find(q=>q.cid===cid);if(c){c.order=Object.assign({},c.order,{size:t.value});cartSave(l)}}return}
  if(t.dataset.upf){const f=t.files[0],k=t.dataset.upf;upload(f,k);t.value="";return}
  if(t.id==="sv-rights"){upOk=t.checked?1:0;t.closest("label").classList.remove("need");return}
  if(t.id==="bx-same"){S.box.pat=t.checked?S.aop.key:"";save();const z=$("#bx-sz");if(z)z.hidden=!S.box.pat;$$(".bx-g [data-bxd]").forEach(b=>b.classList.toggle("on",b.dataset.bxd===S.box.pat));bxDraw();toast(T(t.checked?"The pattern of your product is on the packaging":"The pattern is removed from the packaging"));return}
  if(t.id==="bx-all"){S.box.all=t.checked;save();bxDraw();return}
  if(t.id==="bx-own"){const f=t.files[0];t.value="";if(!f)return;const ok=$("#bx-ok");if(ok&&!ok.checked){toast(T("Please tick the box to confirm you have the right to print this artwork"));ok.focus();return}prep(f,false,id=>{S.box.own=id;S.box.mode="own";save();rPack();toast(T("Your design is on the packaging"))});return}
  if(t.id==="bx-file"){const f=t.files[0];t.value="";if(!f)return;if(!$("#bx-ok").checked){toast(T("Please tick the box to confirm you have the right to print this artwork"));$("#bx-ok").focus();return}prep(f,true,id=>{S.box.up=id;S.box.art="";save();if($("#bx-c"))rPack();else if(TEE()&&S.step===3)rLabels()});return}
  if(t.id==="sv-tag"){S.lab.tag=t.checked;save();rLabels();return}
  if(t.id==="sv-qr"){S.lab.qr=t.checked;save();rLabels();return}});
document.addEventListener("keydown",e=>{if(S.step!==1||!fc)return;if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;const o=sel();
  if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)){if(o&&o.isEditing)return;e.preventDefault();travel(e.key.toLowerCase()==="y"||e.shiftKey?1:-1);return}
  if(!o||o.isEditing)return;
  if(e.key==="Delete"||e.key==="Backspace"){drop(o);e.preventDefault()}
  const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(m){e.preventDefault();const k=e.shiftKey?6:1.5;o.set({left:o.left+m[0]*k,top:o.top+m[1]*k});o.setCoords();redraw();clearTimeout(sel._t);sel._t=setTimeout(commit,300)}});
function send(){cartPut();const l=cart();for(const c of l){const bad=asItem(c,()=>!usedAreas(1).length&&!S.aop&&!beltOn()&&!refs().length?"empty":S.order.kind==="order"&&!totalQty()?"qty":"");if(bad){toast((l.length>1?T(P[c.pid].it.n)+": ":"")+T(bad==="empty"?"Your design is empty. Add text, a name or a graphic first.":"Enter how many pieces you need in each size."));const e=$(`[data-cid="${c.cid}"] [data-oi="${bad==="empty"?"edit":"qty"}"]`);if(e){e.scrollIntoView({block:"center"});e.focus()}return}}
  keep();const d=$("#sign");$("#sg-form").hidden=false;$("#sg-done").hidden=true;d.showModal();$("#sg-mail").focus()}
document.addEventListener("submit",e=>{if(e.target.id!=="sg-form")return;e.preventDefault();const m=$("#sg-mail");if(!m.checkValidity()){m.reportValidity();return}$("#sg-form").hidden=true;$("#sg-done").hidden=false;sentNow=1;$("#sg-ok").focus()});
document.addEventListener("click",e=>{if(e.target.id==="sg-x"||e.target.id==="sg-ok")$("#sign").close();if(e.target.id==="sg-ok"&&sentNow){sentNow=0;cartSave([]);try{localStorage.removeItem(ADK)}catch(e){}S.cid="";reset(blank())}});let sentNow=0;
window.addEventListener("pt:lang",()=>{if(S.step===1)keepView();render()});
window.addEventListener("pt:cur",()=>{price();if(S.step===3){foot();pcardPrice()}});
/* no file window before the box about the rights is ticked */
document.addEventListener("click",e=>{const l=e.target.closest&&e.target.closest("[data-upk]");if(l&&!upOk&&!upRight())e.preventDefault()},true);
/* a file dropped on the page: the choice under it, or a finished design */
["dragover","drop"].forEach(n=>document.addEventListener(n,e=>{if(S.step!==1||!e.dataTransfer||![...e.dataTransfer.types].includes("Files"))return;e.preventDefault();if(n==="dragover")return;const f=e.dataTransfer.files[0],l=e.target.closest&&e.target.closest("[data-upk]");if(S.tool!=="up"){S.tool="up";panel()}upload(f,l?l.dataset.upk:"art")}));
let bxR;window.addEventListener("resize",()=>{clearTimeout(bxR);bxR=setTimeout(bxDraw,150)});
window.addEventListener("pt:cimg",paintThumbs);
/* made by teefirst.py */
const TF={"tee-m1-front":[0,30757],"tee-m1-back":[30757,31024],"wm_01f":[61781,75171],"wm_01f:m":[136952,6217],"wm_01b":[143169,81127],"wm_01b:m":[224296,6141],"wf_01f":[230437,48807],"wf_01f:m":[279244,4813],"wf_01b":[284057,50623],"wf_01b:m":[334680,4837]};
{const g=PACK.get;PACK.get=(u,k,o,l,z)=>TF[k]&&/^photos\/(p-0|w-m|w-f)\.txt$/.test(u)?g("photos/tee.txt",k,TF[k][0],TF[k][1]):g(u,k,o,l,z)}

/* ===================================================================================================
   THE FIXED LAYOUT of the Studio, first approved on the round neck T-shirt (31 Dec 2026), then given to every product.
   TEE() = the layout. TSH() = only the T-shirt itself.
   =================================================================================================== */
const TV={k:0,edit:0,drag:0,mode:"",keepAop:0,px:8};
const teeIcon=(d,s)=>`<svg viewBox="0 0 24 24" width="${s||20}" height="${s||20}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const TI={bin:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>',undo:'<path d="M9 7L4 12l5 5M4 12h10a6 6 0 010 12" transform="translate(0 -3)"/>',redo:'<path d="M15 7l5 5-5 5M20 12H10a6 6 0 000 12" transform="translate(0 -3)"/>',copy:'<path d="M8 8h12v12H8zM16 8V4H4v12h4"/>',move:'<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',cube:'<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>'};
/* the order of the work: what the T-shirt is, what goes on it, how it is made, extras */
const TTOOLS=[["col","Colour"],["mat","Fabric"],["des","Designs"],["pat","All-over"],["text","Text and names"],["emb","Embroidery"],["belt","Belt"],["meth","Print method"],["up","Upload"]];
const TGRP=[[["col","mat"],"The product"],[["des"],"Your design"],[["meth"],"How it is made"],[["up"],"Your own file"]];

/* ---------- fabrics: a real close photo of each cloth lies over the T-shirt ---------- */
const FS={"carded-cotton":["carded",.62,0,1],"combed-cotton":["combed",.5,.06,1],"egyptian-cotton":["egyptian",.46,.2,1],"cvc-heather":["heather",.95,0,1.5],"polyester":["dryfit",.66,.3,1.15],"cotton-stretch":["stretch",.6,.12,1],"bamboo-tee":["bamboo",.46,.32,1],"modal-tee":["modal",.42,.42,1]};
[["cotton-stretch","Stretch cotton","Cotton with a little elastane. Stretches and fits close.","95% cotton, 5% elastane"],["bamboo-tee","Bamboo blend","Very soft and cool on the skin, with a light shine.","Bamboo viscose and cotton"],["modal-tee","Modal blend","Silky, smooth and light. Falls softly.","Modal and cotton"]].forEach(([id,n,a,c])=>{if(!C.MAT.tee.some(m=>m.id===id))C.MAT.tee.push({id,n,a,c,ph:""})});
if(PR.fabric&&PR.fabric.modal)PR.fabric["modal-tee"]=PR.fabric.modal;
const fsUrl=id=>"img/studio/fs-"+FS[id][0]+".webp",FTX={};
/* red = dark threads, green = light threads, measured from the photo */
function fsTex(id){if(FTX[id])return FTX[id]===1?null:FTX[id];FTX[id]=1;img(fsUrl(id)).then(im=>{if(!im){FTX[id]=0;return}const N=512,c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(im,0,0,N,N);const d=g.getImageData(0,0,N,N),q=d.data;let m=0,s=0;for(let i=0;i<q.length;i+=4){m+=q[i];s+=q[i]*q[i]}m/=N*N;s=Math.max(4,Math.sqrt(s/N/N-m*m))*2.6;for(let i=0;i<q.length;i+=4){const v=(q[i]-m)/s;q[i]=Math.min(1,Math.max(0,-v))*255;q[i+1]=Math.min(1,Math.max(0,v))*255;q[i+2]=0;q[i+3]=255}g.putImageData(d,0,0);FTX[id]=c;redraw();tvDraw()});return null}
/* the cloth itself in the colour of the client */
async function cloth(cv,id,col){const im=await img(fsUrl(id));if(!im||!cv.isConnected)return;const W=cv.width,H=cv.height,g=cv.getContext("2d",{willReadFrequently:true}),z=Math.max(W,H)/im.naturalWidth*(W>300?1:1.35);g.setTransform(1,0,0,1,0,0);for(let y=0;y<H;y+=im.naturalHeight*z)for(let x=0;x<W;x+=im.naturalWidth*z)g.drawImage(im,x,y,im.naturalWidth*z+1,im.naturalHeight*z+1);
  const c=col.match(/\w\w/g).map(h=>parseInt(h,16)),d=g.getImageData(0,0,W,H),q=d.data;let m=0;for(let i=0;i<q.length;i+=4)m+=q[i];m/=W*H;const dark=1-(c[0]*.3+c[1]*.59+c[2]*.11)/255,sn=FS[id][2];for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){const r=q[i]/m,sh=1+sn*.35*Math.sin((x/W+y/H*.6)*4.2),k=(1+(r-1)*(1.15+dark*.5))*sh*.97;for(let j=0;j<3;j++)q[i+j]=c[j]*k+(r-.72)*46*dark}g.putImageData(d,0,0)}

/* ---------- the functions of the Studio, with the T-shirt's own way added ---------- */
const O_={panel,side,rDesign,render,matsFor,fabTile,paintOn,place,moveTo,near,guides,frameOn,setArea,undoState,rLabels,itemDl,openView,lens,drop,placeBox,layersBox,addName,addFrame,commit,embPanel,accPanel,shotsOf,rPreview,initCanvas,rPack,tag,methBox,travel,showObjs};
render=function(){document.body.classList.toggle("tee",TEE());return O_.render()};
matsFor=function(x,m){return x&&x.id==="tee-m1"?Object.keys(FS).map(i=>C.MAT.tee.find(q=>q.id===i)).filter(Boolean):O_.matsFor(x,m)};
fabTile=function(id){if(!TSH()||!FS[id])return O_.fabTile(id);const t=fsTex(id);return t?{key:"fs-"+id,img:t,a:FS[id][1]*(.3+.3*clamp((TV.px-9)/36,0,1)),sn:FS[id][2],sc:clamp(110/TV.px,3.6,12)*FS[id][3]}:null};
paintOn=function(cv,sp,W,H,view,opt){if(TEE())TV.px=W/view[2]*(sp.ge&&sp.ge.k||1/70);return O_.paintOn(cv,sp,W,H,view,opt)};
commit=function(){O_.commit();if(TEE())tvDraw()};
travel=async function(d){await O_.travel(d);if(TEE()){tvDraw();if(S.step===1)O_.showObjs()}};
undoState=function(){O_.undoState();$$(".t-ur [data-act]").forEach(b=>{b.disabled=b.dataset.act==="undo"?hidx<1:hidx>=hist.length-1})};

/* ---------- the screen: a bigger T-shirt, all sides in one corner, undo and zoom in the other ---------- */
rDesign=function(){if(!TEE())return O_.rDesign();
  if(!S.tt){S.tt=1;if(!usedAreas(1).length&&!S.aop)S.tool=toolsOf(it())[0][0]}TV.mode="";TV.edit=TV.drag=0;methOpen=false;
  O_.rDesign();const x=it(),b=$(".ds-bar"),n={front:"Front",back:"The back"};
  b.innerHTML=`<div class="ds-v t-v" role="group" aria-label="${esc(T("Turn it"))}"><b class="t-vh">${esc(T("Turn it"))}</b>${viewsOf(x).map(([k,l])=>`<button type="button" data-view="${k}"><canvas width="128" height="128" data-tv="${k}" aria-hidden="true"></canvas><span>${esc(T(x.pcs?String(l).split(",")[0]:n[k]||l))}</span></button>`).join("")}</div>
   <div class="t-c"><div class="ds-v ds-z" dir="ltr"><button type="button" data-z="-1" aria-label="${esc(T("Zoom out"))}">−</button><button type="button" data-z="0" id="sv-zl" aria-label="${esc(T("Whole product"))}">100%</button><button type="button" data-z="1" aria-label="${esc(T("Zoom in"))}">+</button></div></div>`;
  $("#sv-stage").insertAdjacentHTML("beforeend",`<div class="t-ur"><button type="button" data-act="undo">${teeIcon(TI.undo)}<span>${esc(T(phone()?"Undo":"Undo last step"))}</span></button><button type="button" data-act="redo" aria-label="${esc(T("Redo step"))}" title="${esc(T("Redo step"))}">${teeIcon(TI.redo)}</button></div>${TSH()?b3d():finOf(x)?`<button type="button" class="t-fin" data-tee="fin" aria-label="${esc(T("Your finished product"))}"><b>${esc(T("Your finished product"))}</b><canvas id="t-fin" width="380" height="380"></canvas></button>`:""}`);
  $$(".ds-v [data-view]").forEach(q=>q.classList.toggle("on",q.dataset.view===curView));undoState();tvDraw();if(TSH()&&!TV.pre)TV.pre=setTimeout(()=>{/* the packaging and size pictures come while the client is still designing */PACK.get('photos/tee-packs.txt','zip-clear').catch(()=>{});setTimeout(()=>PACK.get('photos/fit.txt','-').catch(()=>{}),4000)},6000);if(TSH()&&!TV.d3)TV.d3=setTimeout(pre3d,2500);TGRP.forEach(([l,n])=>{const b=l.map(k=>$(`.ds-rail [data-tool="${k}"]`)).find(Boolean);if(b)b.insertAdjacentHTML("beforebegin",`<b class="t-rg">${esc(T(n))}</b>`)})};
const b3d=()=>`<button type="button" class="t-3d" data-tee="3d" aria-label="${esc(T("See it in 3D"))}"><i dir="ltr">3D</i>${teeIcon(TI.cube,24)}<span>${esc(T("Turn it around"))}</span></button>`;
let tvT=0;
function tvDraw(){clearTimeout(tvT);tvT=setTimeout(async()=>{for(const c of $$("canvas[data-tv]")){const v=c.dataset.tv,q=await spec(sideOf(v));if(!q||!c.isConnected||!TEE())return;let r=fitView(q,128,128,q.box,1.06);if(isSleeve(v)){const F=frame(areaById(v),q),w=F.w*F.u*2.1/LW,H=LW*q.h/q.w;r=[F.x/LW-w/2,F.y/H-w*q.w/q.h/2,w,w*q.w/q.h]}const keep=live;if(isSleeve(v)){/* a sleeve's small picture shows only what is on that sleeve */live=Object.assign({},live);for(const k in live)if(Array.isArray(live[k]))live[k]=live[k].filter(o=>o.area===v)}try{paintOn(c,q,128,128,r,{})}finally{live=keep}}const fc_=$("#t-fin");if(fc_&&TEE()){await readyAop();const q=await finSpec(0);if(q&&fc_.isConnected)paintOn(fc_,q,380,380,fitView(q,380,380,q.box,1.08),{})}if(TEE()&&hasWork(S)){const u=usedAreas(1),v=u.length&&!u.some(i=>areaById(i)&&areaById(i).v==="front")&&!S.aop?"back":"front",c=fc_||$(`canvas[data-tv="${v}"]`);if(c)try{localStorage.setItem(THK,JSON.stringify({p:S.pid,s:c.toDataURL("image/webp",.8)}))}catch(e){}}},220)}
openView=async function(v){await O_.openView(v);if(TEE()){teeWatch();tvDraw()}};
const teeCtl=o=>{if(!o||o.guide)return;const st=o.kind==="text"||o.kind==="name";o.setControlsVisibility({mt:st,mb:st,ml:st,mr:st})};
/* a red cross on whatever is selected: one press removes it */
fabric.Object.prototype.controls.tdel=new fabric.Control({x:.5,y:-.5,offsetX:24,offsetY:-24,cursorStyle:"pointer",sizeX:34,sizeY:34,touchSizeX:44,touchSizeY:44,getVisibility:o=>TEE()&&!o.guide,mouseUpHandler:(e,t)=>{const o=t.target;setTimeout(()=>{if(o&&!o.guide)drop(o)});return true},
  render:(g,x,y)=>{g.save();g.translate(x,y);g.shadowColor="rgba(0,0,0,.3)";g.shadowBlur=5;g.beginPath();g.arc(0,0,14,0,7);g.fillStyle="#C92A0F";g.fill();g.shadowColor="transparent";g.strokeStyle="#fff";g.lineWidth=2.6;g.lineCap="round";g.beginPath();g.moveTo(-5,-5);g.lineTo(5,5);g.moveTo(5,-5);g.lineTo(-5,5);g.stroke();g.restore()}});
initCanvas=function(){O_.initCanvas();if(!TEE())return;const my=fc;
  const orig=fc._renderObjects;fc._renderObjects=(ctx,os)=>{orig(ctx,os);const g=os.find(o=>o&&o.tg);if(g&&!TV.drag)emptyTag(ctx,g)};
  fc.on("selection:created",e=>{teeCtl(fc.getActiveObject());if(!swapping){TV.mode="";guides()}});fc.on("selection:updated",()=>{teeCtl(fc.getActiveObject());if(!swapping)TV.mode=""});["created","updated","cleared"].forEach(n=>fc.on("selection:"+n,()=>{if(!swapping)setTimeout(()=>{if(S.tool==="text"&&$("#t-tx")){const o=sel(),i=$("#sv-tx");if(i&&i!==document.activeElement&&o&&(o.nm||o.kind==="text")){i.value=o.nm?o.nm.t:o.text;if(o.kind==="text")txNow=o}txMark()}},30)}));fc.on("selection:cleared",()=>{TV.mode="";if(!swapping&&fc===my)setTimeout(guides)});
  ["object:moving","object:scaling","object:rotating"].forEach(n=>fc.on(n,e=>{if(!TV.drag&&!e.target.guide){TV.drag=1;guides()}}));fc.on("mouse:up",()=>{if(TV.drag){TV.drag=0;guides()}})};
/* the dashed box is only a hint: it shows on an empty place, and while something is moved. It can never be picked up by mistake */
guides=function(){if(!TEE()||TV.edit||frameOnNow())return O_.guides();if(!fc||!sp0)return;const a=frameArea();swapping=true;fc.getObjects().filter(o=>o.guide).forEach(o=>fc.remove(o));
  if(a&&(TV.drag||!S.aop&&!sel()&&!artIn(a.id).length)){const F=frame(a,sp0),z=fc.viewportTransform[0],lt=!S.aop&&autoCol()==="#FFFFFF";const g=new fabric.Rect({left:F.x,top:F.y,width:F.w*F.u,height:F.h*F.u,originX:"center",originY:"center",angle:F.ang,fill:"rgba(0,0,0,0)",stroke:lt?"rgba(255,255,255,.75)":"rgba(28,27,26,.5)",strokeDashArray:[6/z,5/z],strokeWidth:1.3/z,strokeUniform:true,selectable:false,evented:false,excludeFromExport:true,objectCaching:false});g.guide=1;g.tg=1;fc.add(g);fc.sendToBack(g)}
  swapping=false;fc.requestRenderAll()};
frameOn=function(f){if(!TEE())return O_.frameOn(f);if(!f)return guides();TV.edit=1;swapping=true;fc.discardActiveObject();fc.getObjects().filter(o=>o.guide).forEach(o=>fc.remove(o));swapping=false;O_.frameOn(1);TV.edit=0};
function emptyTag(ctx,g){const a=frameArea();if(!a)return;const F=frame(a,sp0),z=fc.viewportTransform[0],L=[areaName(a),T("Your design goes here")],sm=Math.min(F.w,F.h)*F.u*z<130,px=sm?12:15;ctx.save();ctx.translate(F.x,F.y);ctx.rotate(F.ang*Math.PI/180);ctx.direction=document.documentElement.dir==="rtl"?"rtl":"ltr";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=g.stroke;ctx.font="700 "+px/z+"px Instrument Sans, Cairo, sans-serif";ctx.fillText(L[0],0,sm?0:-11/z);if(!sm){ctx.font="500 "+(px-1.5)/z+"px Instrument Sans, Cairo, sans-serif";ctx.fillText(L[1],0,11/z)}ctx.restore()}
near=function(id,m){if(!TEE())return O_.near(id,m)};
drop=function(o){O_.drop(o);if(TEE()&&!typing)toast(T("Deleted. Press Undo to bring it back."))};

let teeFont,teeSty;
/* ---------- putting things on the T-shirt ---------- */
place=async function(o,kind,fill,x){if(!TEE())return O_.place(o,kind,fill,x);
  const a0=areaById(S.area),vw=isSleeve(S.area)?S.area:a0.v;if(!sp0||sp0.pid!==S.pid||curView!==vw){const k=S.area;await openView(vw);S.area=k}
  const a=areaById(S.area),F=frame(a,sp0),W=F.w*F.u,H=F.h*F.u,t=F.ang*Math.PI/180,rt=o.scaleX/o.scaleY||1;Object.assign(o,x||{});o.area=a.id;o.kind=kind;o.objectCaching=false;fill=/^(ff|bf)$/.test(a.id)?Math.max(fill||0,.92):fill||.8;
  const ow=o.width*rt,oh=o.height,k=Math.min(W*fill/ow,H*fill/oh);let z=k,dy=F.ang||!/^(ff|bf)$/.test(a.id)?0:-Math.max(0,(H-oh*k)/2)*.75,over=0;
  /* something is here already: use the empty part when there is real room, otherwise lie on top at the normal size */
  const oth=artIn(a.id).filter(q=>q!==o);if(oth.length&&kind!=="patch"){let u=1e9,b=-1e9;oth.forEach(q=>{const c=q.getCenterPoint(),y=-(c.x-F.x)*Math.sin(t)+(c.y-F.y)*Math.cos(t),h=(turned(q,F)?q.getScaledWidth():q.getScaledHeight())/2;u=Math.min(u,y-h);b=Math.max(b,y+h)});const up=u+H/2,dn=H/2-b,g=Math.max(up,dn);
    if(oh*k<=g*.94||g*.9/oh>=k*.6||kind==="text"&&g>H*.16){const n=Math.min(k,g*.9/oh);z=n;const gap=Math.min(g/2,oh*n/2+H*.05);dy=dn>=up?b+gap:u-gap}else{over=1;dy=0}}
  o.set({scaleX:z*rt,scaleY:z,left:F.x-Math.sin(t)*dy,top:F.y+Math.cos(t)*dy,originX:"center",originY:"center",angle:F.ang});o.setCoords();(live[a.v]=live[a.v]||[]).push(o);TV.mode="";fc.add(o);fc.setActiveObject(o);teeCtl(o);guides();commit();side();
  if(!typing)toast(over?T("Added on top. Drag it to where you want it."):T("Added to")+" "+areaName(a))};
/* sends the selected thing to another place. A copy leaves the first one where it is; both stay free of each other */
async function teeSend(o,id,copy){const from=o.area,j=pack(o),kd=o.kind,m=S.meth[from],e=S.emb&&S.emb[from];TV.mode="";if(!copy){const l=live[areaById(from).v];l.splice(l.indexOf(o),1);swapping=true;fc.remove(o);swapping=false}const c=await revive(j);if(!c)return;if(m&&!artIn(id).length){S.meth[id]=m;if(e)S.emb[id]=JSON.parse(JSON.stringify(e))}S.area=id;await place(c,kd,.8);if(c.acc)accSize(c),commit();toast(T(copy?"Copied to":"Moved to")+" "+areaName(areaById(id)))}
/* pressing a place only goes there. It never moves the design */
setArea=function(id){if(TEE()&&fc){swapping=true;fc.discardActiveObject();swapping=false;TV.mode=""}return O_.setArea(id)};
/* wider or taller, without a jump back */
function teeScale(e){const o=e.target,a=areaById(o.area);if(!a||!sp0)return;const F=frame(a,sp0),tn=turned(o,F),mw=(tn?F.h:F.w)*F.u*1.2/o.width,mh=(tn?F.w:F.h)*F.u*1.2/o.height,c=e.transform.corner;
  if(c[0]==="m"){o.scaleX=Math.min(o.scaleX,mw);o.scaleY=Math.min(o.scaleY,mh)}else{const k=Math.min(1,mw/o.scaleX,mh/o.scaleY);o.scaleX*=k;o.scaleY*=k}teeNums()}
const teeCm=(o,F)=>[o.getScaledWidth()/F.u,o.getScaledHeight()/F.u];
function teeNums(){const o=sel();if(!o)return;const F=frame(areaById(o.area),sp0),[w,h]=teeCm(o,F),s=$("#sv-sz");if(s)s.value=w;sizeNote(w);[["#t-w",w],["#t-h",h]].forEach(([q,v])=>{const e=$(q);if(e){e.value=v;$(q+"n").innerHTML=ltr(Math.round(v*10)/10)+" "+esc(T("cm"))}})}

/* ---------- names ---------- */
/* the empty middle of each frame, in shares of the drawing: measured, or given here where the drawing has no plain middle */
const NHOLE={nf_2_:[.05,.5,.95,.93],nf_3_:[.17,.5,.83,.79],nf_5_:[.09,.4,.91,.77],nf_6_:[.09,.4,.91,.77],nf_7_:[.09,.8,.91,.93,"#1C1B1A"],nf_9_:[.05,.66,.95,.88],nf_12:[.12,.645,.88,.81],nf_14:[.1,.3,.95,.7],nf_15:[.05,.15,.95,.35],nf_17:[.24,.24,.76,.56],nf_18:[.14,.42,.86,.92],nf_25:[.05,.735,.95,.86]},NOFR=[];
const nfs=()=>DES.list.filter(d=>d.kind==="n"&&!NOFR.some(k=>d.key.startsWith(k))).sort((a,b)=>/_v_/.test(a.key)-/_v_/.test(b.key));
const nDemo=()=>txWords().split("\n")[0].slice(0,24)||(ar()?"ليلى":"Laila"),nmIn={};
async function nmDraw(nm,small){const im=await img(small?await DES.thumb(nm.k).catch(()=>""):await DES.full(nm.k).catch(()=>DES.thumb(nm.k)));if(!im)return null;const W=im.naturalWidth,H=im.naturalHeight;const nk=nm.k+(small?"s":"");let h=nmIn[nk];if(!h){const m=Object.keys(NHOLE).find(k=>nm.k.startsWith(k)),q=hole(im);h=nmIn[nk]=m?(q=>({x:(q[0]+q[2])/2,y:(q[1]+q[3])/2,w:q[2]-q[0],h:q[3]-q[1],fill:q[4]||""}))((z=>{const a=W>=H?1:H/W,b=W>=H?W/H:1,f=(v,k)=>(v-.5)*k+.5;return [f(z[0],a),f(z[1],b),f(z[2],a),f(z[3],b),z[4]]})(NHOLE[m])):{x:q.x/W,y:q.y/H,w:q.w/W,h:q.h/H,fill:q.fill}}
  const arab=isAr(nm.t),f=nm.f||(arab?"Amiri":/cart_|gold|floral|roses|deco|wreath/.test(nm.k)?"Playfair Display":"Bebas Neue"),up=/_v_/.test(nm.k)&&!arab;await fontReady(f);
  const c=document.createElement("canvas"),z=small?1:Math.min(2,1500/Math.max(W,H));c.width=Math.round(W*z);c.height=Math.round(H*z*(h.y+h.h/2>.86?1.09:1));/* room for letters that hang below the line */const g=c.getContext("2d");g.scale(z,z);g.drawImage(im,0,0);
  const t=new fabric.Text(up?nm.t.toUpperCase().split("").join("\n"):nm.t,{fontFamily:f,fontSize:100,fontWeight:arab?"bold":"normal",fill:nm.c||h.fill||autoCol(),textAlign:"center",lineHeight:.95,originX:"center",originY:"center",objectCaching:false}),k=Math.min(h.w*W/t.width,h.h*H/(t.height*.86))*.9;t.set({scaleX:k,scaleY:k,left:h.x*W,top:h.y*H});t.render(g);return c}
async function nmPut(nm){const c=await nmDraw(nm);if(!c)return null;const id="f"+Date.now()+Math.random().toString(36).slice(2,5),uri=c.toDataURL("image/webp",.92);await UP.put(id,uri);return {id,uri}}
addFrame=async function(key){if(!TEE())return O_.addFrame(key);const o=sel();if(o&&o.nm)return nmSet(o,{k:key});if(!nameTx.trim())nameTx=nDemo();busy(key,true);const nm={k:key,t:nameTx.trim(),c:tcol||"",f:""},c=await nmDraw(nm,1).catch(()=>null);busy(key,false);if(!c){toast(T("This design did not load. Please try again."));return}
  if(o&&o.kind==="name"){const l=live[sideOf(curView)];l.splice(l.indexOf(o),1);swapping=true;fc.remove(o);swapping=false}
  /* the small drawing is the real thing from the first moment; the sharp one replaces it in the same box */
  const p=new fabric.Image(c,{});await place(p,"name",.9,{up:"",srcW:4096,nm});const at=hidx;await nmSet(p,{});if(hidx===at+1){hist.splice(at,1);hidx--;undoState()}
  const now=(($("#sv-tx")||{}).value||"").trim().split("\n")[0].slice(0,24);if(now&&now!==nm.t&&sel()===p)await nmSet(p,{t:now})};
let nmN=0;async function nmSet(o,ch){Object.assign(o.nm,ch);const n=++nmN;["#sv-tx","#t-nm"].forEach(k=>{const e=$(k);if(e&&e!==document.activeElement&&ch.t)e.value=ch.t});if(ch.t&&ch.t!==nameTx){nameTx=ch.t;clearTimeout(nmPics.t);nmPics.t=setTimeout(nmPics,300)}
  /* the small picture first, at once; the sharp one for the print follows */
  const full=nmPut(o.nm),lo=await nmDraw(o.nm,1).catch(()=>null);if(n!==nmN)return;if(lo)nmFit(o,lo);const q=await full;if(!q||n!==nmN)return;nmFit(o,await img(q.uri));o.up=q.id;commit();redraw();if(ch.k||ch.c!=null)side()}
function nmFit(o,im){const w=o.getScaledWidth(),old=o.width/o.height,sx=o.scaleX/o.scaleY;o.setElement(im);const s=w/o.width;if(Math.abs(o.width/o.height-old)<.01){o.scaleX=s;o.scaleY=s/sx}else{const F=frame(areaById(o.area),sp0),k=Math.min(s,F.h*F.u*.95/o.height);o.scaleX=o.scaleY=k}o.setCoords();redraw()}
addName=async function(i){if(!TEE())return O_.addName(i);const s=Object.assign({},NST[i]),ty=nameTx.trim();if(!ty){nameTx=nDemo();$("#sv-nm").value=nameTx}const nm=nameTx.trim(),o=sel(),f=teeFont(nm,s.f);await fontReady(f);const p=Object.assign({stroke:null,strokeWidth:0,paintFirst:"fill",charSpacing:0,fontWeight:"normal"},s.o||{},{fontFamily:f,fill:s.c==="#1C1B1A"?autoCol():s.c});if(isAr(nm))p.charSpacing=0;
  if(o&&o.kind==="name"&&!o.nm&&/text/.test(o.type)){o.set(p);o.set("text",s.up?nm.toUpperCase():nm);refit(o);commit();redraw();side();return}
  if(o&&o.nm){const l=live[sideOf(curView)];l.splice(l.indexOf(o),1);swapping=true;fc.remove(o);swapping=false}
  await place(new fabric.IText(s.up?nm.toUpperCase():nm,Object.assign({fontSize:90,textAlign:"center"},p)),"name",.8)};
async function nmPics(){const e=$("#t-fr");if(!e)return;const run=nmPics.n=(nmPics.n||0)+1,t=nDemo();for(const b of $$("[data-frame]",e)){if(run!==nmPics.n||!b.isConnected)return;const c=await nmDraw({k:b.dataset.frame,t},1).catch(()=>null);if(run!==nmPics.n)return;if(c){const v=$("canvas",b),k=Math.min(300/c.width,220/c.height),g=v.getContext("2d");g.clearRect(0,0,320,240);g.imageSmoothingQuality="high";g.drawImage(c,(320-c.width*k)/2,(240-c.height*k)/2,c.width*k,c.height*k);b.classList.remove("wait")}}}
/* ---------- the panels on the side of the tools ---------- */
const teeNext=(k,l)=>`<button type="button" class="sv-btn wide t-nx" data-tee="tool" data-k="${k}">${nextTo(l)}</button>`;
const aopNote=()=>S.aop&&TV.keepAop!==S.aop.key?`<div class="t-warn" id="t-aop"><b>${esc(T("A pattern covers your product, so the colour does not show."))}</b><button type="button" class="sv-btn wide" data-tee="plain">${esc(T("Remove the pattern and show the colour"))}</button><button type="button" class="sv-btn ghost wide" data-tee="keepaop">${esc(T("Keep the pattern"))}</button></div>`:"";
panel=function(){if(!TEE())return O_.panel();const p=$("#sv-panel");if(!p)return;const x=it();if(S.tool==="des"&&S.tab==="p")S.tool="pat";if(S.tool==="names"){S.tool="text";TX.tab="f"}if(!toolsOf(x).some(t=>t[0]===S.tool))S.tool=toolsOf(x)[0][0];const k=S.tool,ts=toolsOf(x).map(t=>t[0]),nx=ts[ts.indexOf(k)+1],nl=nx?teeNext(nx,toolsOf(x).find(t=>t[0]===nx)[1]):"";
  if(!/^(col|mat|text|des|pat|meth)$/.test(k)||k==="mat"&&!TSH()){O_.panel();if(k==="mat")p.insertAdjacentHTML("beforeend",nl);return}if(k==="pat")S.tab="p";
  $$(".ds-rail [data-tool]").forEach(b=>{const on=b.dataset.tool===k;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
  if(k==="col"){p.innerHTML=`<h2>${esc(T("Choose the colour"))}</h2>${aopNote()}<div class="t-cols">${TSH()?colours():colourBox(x)}</div><p class="sv-note">${esc(T("Colours are dyed to match. We send a colour swatch with your sample."))}</p>${nl}`;if(!TSH())comboPics()}
  else if(k==="mat"){const l=matsFor(x),m=l.find(q=>q.id===S.mat)||l[0];p.innerHTML=`<h2>${esc(T(isCloth(x)?"Choose the fabric":"Choose the material"))}</h2>${aopNote()}<figure class="t-fab"><canvas id="t-fab" width="560" height="340" role="img" aria-label="${esc(T(m.n))}"></canvas><figcaption><b>${esc(T(m.n))}</b><span>${esc(T(m.a))}</span><small>${esc(T(m.c))}</small></figcaption></figure><p class="sm">${esc(T("Your colour on this fabric, seen from very close. Press + beside the T-shirt to see it there too."))}</p>
    <div class="t-mats">${l.map(q=>`<button type="button" class="sv-mat${S.mat===q.id?" on":""}" data-mat="${q.id}" aria-pressed="${S.mat===q.id}"><canvas width="260" height="170" data-fs="${q.id}"></canvas><b>${esc(T(q.n))}</b></button>`).join("")}</div>${S.aop&&S.mat!=="polyester"?`<p class="ok low">${esc(T("An all-over pattern needs polyester. On another fabric our team will check it with you first."))}</p>`:""}${teeNext("des","Designs")}`;cloth($("#t-fab"),m.id,S.col);$$("canvas[data-fs]",p).forEach(c=>cloth(c,c.dataset.fs,S.col))}
  else if(k==="text")textPanel(p);
  else if(k==="des"||k==="pat")desPanel(p,k);
  else methPanel(p,x)};
O_.embBox=embBox;embBox=function(a){return TEE()&&(!artIn(a).length||!isEmb(S.meth[a]||defMeth(a)))?"":O_.embBox(a)};
/* how it is printed: one large picture and one sentence for each method */
const MGR=[["Print",["screen-print","dtf","dtg","vinyl","puff-print","discharge","foil"]],["Embroidery",["embroidery","puff-embroidery","chenille-patch"]],["Sewn-on badge",["woven-patch","rubber-patch","leather-patch"]]];
const MTX={"screen-print":"Thick, strong ink in a few flat colours. The best price for large orders.","dtf":"A thin colour film pressed on the cloth. Any design, even one piece.","dtg":"Ink printed into the cotton. Very soft, good for photos and fine detail.","vinyl":"One solid colour, cut and pressed on. Good for names and numbers.","puff-print":"The ink rises, so you can feel the design.","discharge":"Takes the dye out of dark cotton. Very soft, with a vintage look.","foil":"A shiny gold or silver layer.","embroidery":"Your logo sewn with thread. It looks rich and lasts for years.","puff-embroidery":"Thread sewn over foam, so the logo stands up.","chenille-patch":"A fluffy letter or logo, as on college jackets.","woven-patch":"A small woven cloth badge, sewn on. Good for fine detail.","rubber-patch":"A soft rubber badge that stands up, sewn on.","leather-patch":"A small leather badge with your logo pressed in."};
const MZ={"screen-print":[2,45],dtf:[1,50],dtg:[1.55,55],vinyl:[1.3,55],"puff-print":[1.35,55],discharge:[1.45,58],foil:[2,52],embroidery:[1.12,50],"puff-embroidery":[1.75,50],"chenille-patch":[1.35,55],"woven-patch":[1.15,50],"rubber-patch":[1.2,50]};const mzS=k=>{const z=MZ[k]||[1,50];return `style="transform:scale(${z[0]});transform-origin:50% ${z[1]+(z[0]>1.6?8:0)}%"`};
const methArea=()=>(sel()||{}).area||S.area;let methAt_="";
function methPanel(p,x){const id=methArea(),m=S.meth[id]||defMeth(id),r=rules(x).meth,has=usedAreas().length;methAt_=id;const L=MGR.map(([n,l])=>[n,l.filter(k=>r.includes(k))]),rest=r.filter(k=>!MGR.some(g=>g[1].includes(k)));if(rest.length)L[0][1].push(...rest);
  p.innerHTML=`<h2>${esc(T("How should we print it?"))}</h2><div class="t-ma">${esc(T(has?"You are choosing for:":"Add a design first, then choose. Now you are choosing for:"))} <b>${esc(areaName(areaById(id)))}</b>${usedAreas().length>1?`<div class="ds-ch">${usedAreas().map(a=>`<button type="button" data-area="${a}" class="${a===id?"on":""}">${esc(areaName(areaById(a)))}</button>`).join("")}</div>`:""}</div>
   ${L.filter(g=>g[1].length).map(([n,l])=>`<h3>${esc(T(n))}</h3><div class="t-me">${l.map(k=>`<button type="button" class="sv-meth${m===k?" on":""}" data-meth="${k}" aria-pressed="${m===k}"><span class="im"><img alt="" loading="lazy" ${mzS(k)} src="${esc(methPhoto(k)||"")}"></span><b>${esc(T(C.M[k][0]))}</b><small>${esc(T(MTX[k]||C.M[k][1]))}</small>${C.LIM[k]?`<em>${esc(T("Largest size:"))} ${ltr(C.LIM[k][0]+" × "+C.LIM[k][1])} ${esc(T("cm"))}</em>`:""}</button>`).join("")}</div>`).join("")}`}
const placeChips=()=>`<div class="t-pl" id="t-pl"><p class="sv-lab">${esc(T("Where on the product?"))}</p><div class="pl">${areaList().map(a=>`<button type="button" data-area="${a.id}" class="${S.area===a.id?"on":""}" aria-pressed="${S.area===a.id}"><canvas width="116" height="116" data-pp="${a.id}" aria-hidden="true"></canvas><span>${esc(areaName(a))}</span></button>`).join("")}</div></div>`;
embPanel=function(p,x){O_.embPanel(p,x);if(!TEE())return;const h=$("h2",p);h.insertAdjacentHTML("afterend",placeChips());placePics($("#t-pl"));const n=$(".sv-note",p);if(n)n.insertAdjacentHTML("afterend",`${artIn(S.area).filter(o=>!o.acc).length&&!isEmb(S.meth[S.area]||defMeth(S.area))?`<button type="button" class="sv-btn ghost wide" data-emb-on="${S.area}">${esc(T("Turn the design that is there into embroidery"))}</button>`:""}<p class="sv-lab">${esc(T("Choose what to stitch there"))}</p>`)};
const TACC=["pearls","pscat","beadf","gems","gemband","burst","seqs","seqm","lace","lacem","satin","bow","studs","coins"];
accPanel=function(p,x){if(TEE()&&!ACC.list.some(l=>l[5]===accG&&TACC.includes(l[0])))accG="p";O_.accPanel(p,x);if(!TEE())return;$("h2",p).textContent=T("Extras (optional)");$(".sv-note",p).textContent=T("You do not need this step. These are small pieces sewn on by hand, such as pearls or crystals. Press one to add it, then drag it.");$$("[data-acc]",p).forEach(b=>{if(!TACC.includes(b.dataset.acc))b.remove()});$$("[data-ag]",p).forEach(b=>{if(!ACC.list.some(l=>l[5]===b.dataset.ag&&TACC.includes(l[0])))b.remove()})};

/* ---------- the side: what is selected, or everything on the T-shirt ---------- */
placeBox=function(cur){if(!TEE())return O_.placeBox(cur);const o=sel(),grid=(on,skip)=>`<div class="pl">${areaList().filter(a=>a.id!==skip).map(a=>{const n=artIn(a.id).length;return `<button type="button" data-area="${a.id}" class="${on===a.id?"on":""}" aria-pressed="${on===a.id}"><canvas width="116" height="116" data-pp="${a.id}" aria-hidden="true"></canvas><span>${esc(areaName(a))}${n?` <i class="t-dot" title="${esc(T("Has a design"))}"></i>`:""}</span></button>`}).join("")}</div>`;
  if(!o)return S.tool==="emb"?"":`<div class="pl-b"><h3>${ico("place")}${esc(T("Choose a place, then add your design"))}</h3>${grid(cur)}</div>`;
  const tw=isSleeve(o.area)?sleeves().find(a=>a.id!==o.area):null;return `<div class="pl-b"><h3>${ico("place")}${esc(T("Place:"))} ${esc(areaName(areaById(o.area)))}</h3><div class="t-mv">${tw?`<button type="button" data-tee="twin">${teeIcon(TI.copy)}<span>${esc(T("Copy to the other sleeve"))}</span></button>`:""}<button type="button" data-tee="copy">${teeIcon(TI.copy)}<span>${esc(T("Copy to another place"))}</span></button><button type="button" data-tee="move">${teeIcon(TI.move)}<span>${esc(T("Move to another place"))}</span></button><button type="button" data-tee="other">${ico("place")}<span>${esc(T("Add something else"))}</span></button></div></div>`};
/* copy or move: only the question "where to?", nothing else on this side */
const goBox=o=>{const cp=TV.mode==="copy";return `<div class="t-go"><h2>${esc(T(cp?"Copy it to which place?":"Move it to which place?"))}</h2><p class="sm">${esc(T(cp?"Press a place. The first one stays where it is.":"Press a place. The design leaves the place it is in now."))}</p><div class="pl">${areaList().filter(a=>a.id!==o.area).map(a=>`<button type="button" data-area="${a.id}"><canvas width="116" height="116" data-pp="${a.id}" aria-hidden="true"></canvas><span>${esc(areaName(a))}${artIn(a.id).length?` <i class="t-dot" title="${esc(T("Has a design"))}"></i>`:""}</span></button>`).join("")}</div><button type="button" class="sv-btn ghost wide" data-tee="nomode">${esc(T("Cancel"))}</button></div>`};
const objName=o=>/text/.test(o.type)?(o.text||"").replace(/\n/g," ").slice(0,22):o.nm?o.nm.t:o.dk?(DES.by[o.dk]?nameOf(DES.by[o.dk]):T("Graphic")):T(o.acc?ACC.by[o.acc[0]][1]:o.mk?MOT.by[o.mk][1]:o.kind==="name"?"Name":o.kind==="border"?"Border":"Your file");
layersBox=function(){if(!TEE())return O_.layersBox();const l=allObjs();return l.length?`<div><h3>${ico("layers")}${esc(T("On this product"))}</h3><div class="t-l">${l.map((o,i)=>`<div><button type="button" data-layer="${i}"><b>${esc(objName(o))}</b><small>${esc(areaName(areaById(o.area)))}</small></button><button type="button" class="t-x" data-ldel="${i}" aria-label="${esc(T("Delete"))}: ${esc(objName(o))}" title="${esc(T("Delete"))}">${teeIcon(TI.bin)}</button></div>`).join("")}</div><button type="button" class="sv-link" data-act="clearall">${esc(T("Remove everything"))}</button></div>`:""};
/* how it is printed is chosen in its own tool, never beside the place */
methBox=function(aid){return TEE()?"":O_.methBox(aid)};
side=function(){if(!TEE())return O_.side();methOpen=false;O_.side();const r=$("#sv-right"),o=sel();if(!r||!sp0)return;r.classList.toggle("t-only",!!(o&&TV.mode));if(o&&TV.mode){r.innerHTML=goBox(o);placePics(r);r.scrollTop=0;return}
  /* a button is there only when it can do something, and it says what it does */
  if(o){const F=frame(areaById(o.area),sp0),c=$('.ds-act [data-o="center"]',r),u=$('.ds-act [data-o="up"]',r),l=allObjs().filter(q=>q.area&&areaById(q.area).v===areaById(o.area).v),b=o.getBoundingRect(true,true),hit=q=>{const z=q.getBoundingRect(true,true);return b.left<z.left+z.width&&z.left<b.left+b.width&&b.top<z.top+z.height&&z.top<b.top+b.height};
    if(c){if(Math.hypot(o.getCenterPoint().x-F.x,o.getCenterPoint().y-F.y)<F.u*.4)c.remove();else c.textContent=T("Put it in the middle of the place")}if(u){if(!l.slice(l.indexOf(o)+1).some(hit))u.remove();else u.textContent=T("Show it above the other design")}const k=$(".ds-act",r);if(k){k.classList.add("t-a1");if(!$$('button:not([data-o="dup"]):not(.del)',k).length)k.hidden=true}}
  /* the pattern: its size here, its place and choice in the library */
  if(!o&&S.aop){const q=$("[data-sl]",r);if(q&&q.closest("div:not(.seg)"))q.closest("div:not(.seg)").outerHTML=`<button type="button" class="sv-btn ghost wide" data-tee="tool" data-k="pat">${esc(T("Change the pattern or its place"))}</button>`}
  if(o){const F=frame(areaById(o.area),sp0),[w,h]=teeCm(o,F),st=o.kind==="text"||o.kind==="name",tn=turned(o,F),d=$(".ds-act .del",r);if(d)d.remove();
    $("h2",r).insertAdjacentHTML("afterend",`<button type="button" class="t-del" data-o="del">${teeIcon(TI.bin)}${esc(T("Delete this"))}</button>${o.nm?`<div><label class="sv-lab" for="t-nm">${esc(T("Edit the name"))}</label><input id="t-nm" type="text" maxlength="24" value="${esc(o.nm.t)}"><p class="sv-lab">${esc(T("Colour of the name"))}</p>${swatches("nmc",o.nm.c||"")}<button type="button" class="sv-btn ghost wide" data-tee="tool" data-k="names">${esc(T("Change the frame or the font"))}</button></div>`:""}`);
    {const z=$("#sv-sz",r),q=$("#sv-szn",r);if(z){z.insertAdjacentHTML("beforebegin",`<div class="t-sz" dir="ltr"><button type="button" data-tsz="-1" aria-label="${esc(T("Smaller"))}">−</button><span></span><button type="button" data-tsz="1" aria-label="${esc(T("Bigger"))}">+</button></div><div class="t-szl" dir="ltr"><span>${esc(T("Smaller"))}</span><span>${esc(T("Bigger"))}</span></div>`);$(".t-sz span",r).append(z);$(".t-szl",r).children[0].after(q)}}
    if(st&&!TEE()){const z=$("#sv-sz",r),a=(id,l,v,mx)=>`<label class="sv-lab" for="${id}">${esc(T(l))} <span id="${id}n" class="t-n">${ltr(Math.round(v*10)/10)} ${esc(T("cm"))}</span></label><input type="range" id="${id}" min="1" max="${Math.round(mx*10)/10}" step="0.5" value="${v}">`;z.parentNode.insertAdjacentHTML("afterend",`<div>${a("t-w","Wider or narrower",w,tn?F.h:F.w)}${a("t-h","Taller or shorter",h,tn?F.w:F.h)}<button type="button" class="sv-link" data-tee="shape">${esc(T("Back to the normal shape"))}</button></div>`)}}
  if(o&&(o.kind==="text"||o.kind==="name")){const rt=clamp(o.scaleX/o.scaleY,.5,2),z=$(".t-szl",r);if(z)z.parentNode.insertAdjacentHTML("afterend",`<details class="t-det" id="t-shp"${TV.so?" open":""}><summary>${esc(T("Change the shape"))}</summary><input type="range" dir="ltr" id="t-r" min="-1" max="1" step="0.05" value="${Math.log2(rt)}" aria-label="${esc(T("Change the shape"))}"><div class="t-szl" dir="ltr"><span>${esc(T("Narrower"))}</span><span>${esc(T("Wider"))}</span></div><button type="button" class="sv-link" data-tee="shape">${esc(T("Back to the normal shape"))}</button></details>`);const d=$("#t-shp",r);if(d)d.ontoggle=()=>{TV.so=d.open}}
  if(o){const m=S.meth[o.area]||defMeth(o.area,[o]),D0={"woven-patch":"#F4F0E6","rubber-patch":"#2A2B2E","chenille-patch":"#F2EBDD","leather-patch":"#A0703F"}[m],b=$(".ds-act",r);if(D0&&b)b.insertAdjacentHTML("beforebegin",`<div class="t-pb"><h3>${esc(T("Colour of the badge"))}</h3>${swatches("pbg",S.pbg&&S.pbg[o.area]||D0)}</div>`)}
  const f=$(".ds-frm",r);if(f){const d=document.createElement("details");d.className="t-det";d.open=!!TV.fo;d.innerHTML=`<summary>${esc(T("Print area size"))}</summary>`;f.replaceWith(d);d.append(f);d.ontoggle=()=>{TV.fo=d.open;if(!d.open&&frameOnNow()){fc.discardActiveObject();guides()}}}
  $$("#t-pl [data-area]").forEach(b=>{const on=b.dataset.area===S.area;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});if(S.tool==="meth"&&methAt_!==methArea())panel()};
const teeWatch=()=>{if(S.tool==="meth"&&methAt_!==methArea())panel()};

/* ---------- presses ---------- */
document.addEventListener("click",e=>{if(!TEE())return;const t=e.target.closest("button");if(!t)return;const d=t.dataset,stop=()=>{e.stopPropagation();e.preventDefault()};
  if(d.act==="meth"&&S.step===1){stop();teeTool("meth");return}
  if(d.area&&S.step===1){stop();const o=sel(),m=TV.mode;if(o&&m)teeSend(o,d.area,m==="copy");else{Promise.resolve(setArea(d.area)).then(()=>{if(S.tool==="meth")panel()})}return}
  if(d.ldel!=null){stop();const o=allObjs()[+d.ldel];if(!o)return;const l=live[areaById(o.area).v];l.splice(l.indexOf(o),1);swapping=true;if(sel()===o)fc.discardActiveObject();fc.remove(o);swapping=false;if(o===txNow)txNow=null;guides();commit();side();redraw();toast(T("Deleted. Press Undo to bring it back."));return}
  if(d.tsz){stop();const o=sel(),z=$("#sv-sz");if(!o||!z)return;const F=frame(areaById(o.area),sp0),w=o.getScaledWidth()/F.u;z.value=clamp(w*(d.tsz>0?1.12:1/1.12),+z.min,+z.max);z.dispatchEvent(new Event("input",{bubbles:true}));return}
  if(d.pbg){stop();pbgSet(d.pbg);side();return}
  if(d.nmc!=null){stop();const o=sel();if(o&&o.nm)nmSet(o,{c:d.nmc});return}
  if(d.tee){stop();const k=d.tee,o=sel();
    if(k==="tool")teeTool(d.k);
    else if(k==="fin"){S.shot="fin0";go(2)}
    else if(k==="plain"){$("#sv-toast").classList.remove("on");S.aop=null;aopWhere="all";aopImg=null;commit();guides();panel();side();redraw()}
    else if(k==="keepaop"){TV.keepAop=S.aop&&S.aop.key;panel()}
    else if(k==="copy"||k==="move"){TV.mode=k;side();if(phone()){const b=$(".t-go");if(b)scrollTo({top:b.getBoundingClientRect().top+scrollY-Math.max(0,$(".ds-st").getBoundingClientRect().bottom)-8,behavior:"instant"})}}
    else if(k==="nomode"){TV.mode="";side()}
    else if(k==="twin"&&o)teeSend(o,sleeves().find(a=>a.id!==o.area).id,1);
    else if(k==="other"){fc.discardActiveObject();guides();side()}
    else if(k==="shape"&&o){const s=Math.sqrt(o.scaleX*o.scaleY);o.scaleX=o.scaleY=s;refitTee(o);o.setCoords();commit();redraw();side()}
    else if(k==="3d")tee3d()}
},true);
/* the colour under a sewn-on badge. The design turns light or dark by itself only when it is plain text */
function pbgSet(c){const o=sel();if(!o)return;S.pbg=Object.assign({},S.pbg,{[o.area]:c});if(/text/.test(o.type)&&!o.stroke&&isDark(c)===isDark(String(o.fill)[0]==="#"?o.fill:"#1C1B1A")){o.au=0;o.set("fill",isDark(c)?"#FFFFFF":"#1C1B1A")}commit();redraw()}
const refitTee=o=>{const F=frame(areaById(o.area),sp0),tn=turned(o,F),k=Math.min(1,(tn?F.h:F.w)*F.u/o.getScaledWidth(),(tn?F.w:F.h)*F.u/o.getScaledHeight());o.scaleX*=k;o.scaleY*=k};
function teeTool(k){if(k==="names"){k="text";TX.tab="f"}S.tool=k;S.tab=k==="pat"?"p":S.tab==="p"?"g":S.tab;save();document.body.dataset.toolFirst=1;panel();$("#sv-panel").scrollTop=0;if(phone())scrollTo(0,0)}
document.addEventListener("click",e=>{if(!TEE()||S.step!==1)return;const t=e.target.closest("button");if(!t)return;if(t.dataset.col&&S.aop&&aopAt()!=="cuts"){TV.keepAop=0;panel();toast(T("The pattern hides your colour. Remove the pattern to see it."))}});
document.addEventListener("input",e=>{if(!TEE())return;const t=e.target;  if(t.id==="t-nm"){const o=sel();if(o&&o.nm){clearTimeout(t._t);t._t=setTimeout(()=>{if(t.value.trim())nmSet(o,{t:t.value.trim()})},220)}return}
  if(t.hasAttribute&&t.hasAttribute("data-nmc-own")){const o=sel();if(o&&o.nm){clearTimeout(t._t);t._t=setTimeout(()=>nmSet(o,{c:t.value}),200)}return}
  if(t.id==="t-r"){const o=sel();if(!o)return;const F=frame(areaById(o.area),sp0),tn=turned(o,F);o.scaleX=Math.min(o.scaleY*Math.pow(2,+t.value),(tn?F.h:F.w)*F.u/o.width);o.setCoords();teeNums();redraw();clearTimeout(t._t);t._t=setTimeout(commit,300);return}
  if(t.hasAttribute&&t.hasAttribute("data-pbg-own")){clearTimeout(t._t);t._t=setTimeout(()=>pbgSet(t.value.toUpperCase()),150);return}
  if(t.id==="t-w"||t.id==="t-h"){const o=sel();if(!o)return;const F=frame(areaById(o.area),sp0);if(t.id==="t-w")o.scaleX=+t.value*F.u/o.width;else o.scaleY=+t.value*F.u/o.height;o.setCoords();teeNums();redraw();clearTimeout(t._t);t._t=setTimeout(commit,300);return}
  if(t.id==="sv-sz"){teeNums();return}
  if(/^sv-l[bl]$/.test(t.id)||t.hasAttribute&&(t.hasAttribute("data-lbg-own")||t.hasAttribute("data-lfg-own")))teeLab()});

/* ---------- preview ---------- */
/* half the body first: the design and the face are both large */
O_.openShot=openShot;openShot=async function(id){await O_.openShot(id);if(!TEE()||!shot||!shotSp||!shotView||shot.id!==id)return;const back=/back/i.test(shot.l)||shot.view==="back",a=usedAreas(1).map(areaById).find(a=>a&&!isSleeve(a.id)&&(a.v==="back")===back);if(!a)return;const F=frame(a,shotSp),LH=LW*shotSp.h/shotSp.w;cancelAnimationFrame(lensT);lensT=0;lens((F.x/LW-shotView[0])/shotView[2],(F.y/LH-shotView[1])/shotView[3])};
shotsOf=function(x){const l=O_.shotsOf(x);if(!TEE())return l;const v=s=>/^w-wm/.test(s.id)?0:s.w?2:1;return l.map((s,i)=>[s,i]).sort((a,b)=>v(a[0])-v(b[0])||a[1]-b[1]).map(q=>q[0])};
rPreview=async function(){const r=O_.rPreview();if(TSH()){const b=$("#pv-b");if(b)b.insertAdjacentHTML("beforeend",b3d());const l=$(".pv-t");if(l)l.insertAdjacentHTML("afterbegin",`<button type="button" class="t-3v" data-tee="3d"><i dir="ltr">3D</i><b>${esc(T("Turn the T-shirt"))}</b></button>`)}return r};
lens=function(fx,fy){if(!TEE())return O_.lens(fx,fy);const z=$("#pv-z");if(!z||!z.offsetParent||!shotSp||lensT)return;lensT=requestAnimationFrame(()=>{lensT=0;if(!shotView||!shotSp)return;const v=shotView,A=shotSp.w/shotSp.h,w=clamp(40*(shotSp.ge.k||1/70),.1,v[2]*.7),h=w*A;paintOn(z,shotSp,720,720,[v[0]+fx*v[2]-w/2,v[1]+fy*v[3]-h/2,w,h],{bg:"#EDF1F3"})})};

/* ---------- the label, inside the neck of the T-shirt itself ---------- */
/* the inside of the neck on the front photo: fabric that no pattern reaches */
const NECKIN=[[100,30],[180,44],[270,50],[365,44],[447,30],[440,60],[400,100],[340,133],[275,142],[215,138],[150,115],[106,75]].map(([x,y])=>[.345+x/552*.31,.04+y/552*.31]);
const NECK=/*NECK*/{view:[.345,.04,.31,.2],at:[.4983,.0948],k:.92};
rLabels=function(){O_.rLabels();if(!TEE())return;rTags();if(TSH()&&S.lab.type==="printed"){const o=$("[data-lbg]");if(o){const w=o.closest(".sv-sw");w.previousElementSibling.remove();w.remove()}}const l=$(".sv-labprev .lab");if(l&&TSH()){l.classList.add("t-hid");l.insertAdjacentHTML("beforebegin",`<canvas id="t-lab" width="900" height="480" role="img" aria-label="${esc(T("Your label inside the neck"))}"></canvas>`);teeLab()}};
async function teeLab(){const c=$("#t-lab");if(!c)return;const q=await spec("front");if(!q||!c.isConnected)return;const L=S.lab,W=900,H=480,v=[NECK.view[0],NECK.view[1],NECK.view[2],NECK.view[2]*H/W*q.w/q.h],keep=live;live={};try{paintOn(c,q,W,H,v,{bg:"#EDF1F3"})}finally{live=keep}
  const g=c.getContext("2d"),px=W/v[2]*q.ge.k,x=(NECK.at[0]-v[0])/v[2]*W,y=(NECK.at[1]-v[1])/v[3]*H,pr=L.type==="printed",w=(pr?6:5.6)*px*NECK.k,h=(pr?3.6:2.4)*px*NECK.k,ff=isAr(L.brand+L.line)?"Cairo":"Instrument Sans";await fontReady(ff);
  g.save();g.translate(x,y);if(!pr){g.shadowColor="rgba(0,0,0,.35)";g.shadowBlur=9;g.shadowOffsetY=4;g.fillStyle=L.bg;g.fillRect(-w/2,-h/2,w,h);g.shadowColor="transparent";if(L.type==="satin"){const s=g.createLinearGradient(-w/2,-h/2,w/2,h/2);[[0,.3],[.35,0],[.6,.28],[.8,0],[1,.2]].forEach(([k,a])=>s.addColorStop(k,`rgba(255,255,255,${a})`));g.fillStyle=s;g.fillRect(-w/2,-h/2,w,h)}else{g.fillStyle="rgba(255,255,255,.07)";for(let i=-h/2;i<h/2;i+=4)g.fillRect(-w/2,i,w,1.6);g.fillStyle="rgba(0,0,0,.08)";for(let i=-w/2;i<w/2;i+=4)g.fillRect(i,-h/2,1.6,h)}
    /* the stitches that hold it */g.strokeStyle=lumOf(L.bg)<.5?"rgba(255,255,255,.75)":"rgba(0,0,0,.5)";g.lineWidth=2.4;g.setLineDash([9,6]);[-1,1].forEach(s=>{g.beginPath();g.moveTo(s*(w/2-9),-h/2+6);g.lineTo(s*(w/2-9),h/2-6);g.stroke()});g.setLineDash([])}
  g.fillStyle=pr?(/^#(1C1B1A|FFFFFF)$/i.test(L.fg)?(autoLum()?"#FFFFFF":"#1C1B1A"):L.fg):L.fg;g.textAlign="center";g.textBaseline="middle";const fit=(s,z,wt)=>{g.font=`${wt} ${z}px "${ff}"`;const m=g.measureText(s).width,k=Math.min(1,w*.84/m);g.font=`${wt} ${z*k}px "${ff}"`};
  const a=L.brand||T("Your brand"),b=L.line;fit(a,h*.4,700);g.fillText(a,0,b?-h*.13:0);if(b){fit(b,h*.19,500);g.fillText(b,0,h*.24)}g.restore()}
const autoLum=()=>lumOf(S.col)<.47;

/* ---------- 3D: loaded only when it is asked for ---------- */
/* the prints of one side, drawn flat in real cm: 54 cm wide for the body, 40 for a sleeve */
/* the photo and the 3D panel are measured differently: one factor keeps each design as large, and as high, as the client placed it */
const F3=.68*TK;
async function flat3d(z,w,h,px){const back=z==="back",sl=z==="left"?"ls":z==="right"?"rs":"",sp=await spec(back?"back":"front"),c=document.createElement("canvas");c.width=Math.round(w*px);c.height=Math.round(h*px);const g=c.getContext("2d");if(!sp)return c;
  const cut=cutKey(sl||(back?"bk":"f"))||cutKey(sl||(back?"bk":"fr")),im=cut&&AI[cut]&&AI[cut].img;if(im){const s=S.aop.cm*F3*px/(im.naturalWidth||im.width),p=g.createPattern(im,"repeat");p.setTransform(new DOMMatrix().translate(c.width/2,0).scale(s));g.fillStyle=p;g.fillRect(0,0,c.width,c.height)}
  const v=back?"back":"front",base=stdFrame(areaById(sl||(back?"bf":"ff")),sp),top=sl?0:(base.y-base.h*base.u/2);
  for(const a of areaList().filter(a=>a.v===v&&(sl?a.id===sl:!isSleeve(a.id)))){const os=(live[v]||[]).filter(o=>o.area===a.id);if(!os.length)continue;const F=frame(a,sp),q=document.createElement("canvas");q.width=Math.round(F.w*px);q.height=Math.round(F.h*px);const t=q.getContext("2d"),dr=l=>{t.save();t.translate(q.width/2,q.height/2);t.scale(px/F.u,px/F.u);t.rotate(-F.ang*Math.PI/180);t.translate(-F.x,-F.y);l.forEach(o=>{const k=o.clipPath;o.clipPath=null;o.render(t);o.clipPath=k});t.restore()},ac=os.filter(o=>o.acc),pr=os.filter(o=>!o.acc);
    const E=pr.length&&isEmb(S.meth[a.id]||defMeth(a.id,pr))?embArt(a,pr,F,px):null;if(E){t.drawImage(E.cv,0,0,q.width,q.height)}else dr(pr);if(pr.length){const k=ltmp;ltmp=q;try{t.save();methodFx(t,a,pr,F,()=>{t.setTransform(1,0,0,1,0,0);t.translate(q.width/2,q.height/2);t.scale(px/F.u,px/F.u)},px,F,E?1:0);t.restore()}finally{ltmp=k}}dr(ac);
    g.save();if(sl){const r=-base.ang*Math.PI/180,dx=F.x-base.x,dy=F.y-base.y;g.translate(c.width/2+(dx*Math.cos(r)-dy*Math.sin(r))/F.u*px,h*px*.68+(dx*Math.sin(r)+dy*Math.cos(r))/F.u*px)}else{g.translate(c.width/2+(F.x-(sp.ge.cx||.5)*LW)/F.u*px*F3,(F.y-top)/F.u*px*F3+(back?8.6:13)*px);g.rotate(F.ang*Math.PI/180);g.scale(F3,F3)}g.imageSmoothingQuality="high";g.drawImage(q,-q.width/2,-q.height/2);g.restore()}
  return c}
/* the collar and the hems of a full pattern: one repeat of it */
function restArt(){const k=cutKey("r"),im=k&&AI[k]&&AI[k].img;if(!im)return {};const c=document.createElement("canvas"),w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,s=Math.min(1,512/w);c.width=Math.round(w*s);c.height=Math.round(h*s);const g=c.getContext("2d");g.fillStyle=S.col;g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);return {rest:c,restCm:S.aop.cm*F3}}
/* the 3D files come quietly while the client designs, so the button opens at once */
function pre3d(){if(window.TEE3D||(navigator.connection||{}).saveData)return;const idle=window.requestIdleCallback||(f=>setTimeout(f,300));idle(()=>loadScript("tee3d.js").then(()=>TEE3D.files()).then(()=>idle(()=>{if((navigator.deviceMemory||8)>=4)TEE3D.prep().catch(()=>{})},{timeout:3000})).catch(()=>{}),{timeout:3000})}
/* the flat T-shirt stands in the window until the 3D one is there */
async function flatNow(){const c=$("#t-d3f"),v=sideOf(curView)==="back"?"back":"front",q=await spec(v);if(!c||!q)return;const b=c.parentNode,w=b.clientWidth,h=b.clientHeight,k=Math.min(devicePixelRatio||1,2);if(!w)return;paintOn(c,q,w*k,h*k,fitView(q,w*k,h*k,q.box,1.12),{})}
async function tee3d(){let d=$("#t-d3");if(!d){d=document.createElement("dialog");d.id="t-d3";d.className="t-d3";document.body.append(d);d.addEventListener("close",()=>{if(window.TEE3D)TEE3D.stop()})}
  d.setAttribute("aria-label",T("Your T-shirt in 3D"));d.innerHTML=`<div class="t-d3h"><h2>${esc(T("Your T-shirt in 3D"))}</h2><button type="button" class="sv-btn ghost" data-t3="x">${esc(T("Close"))}</button></div><div class="t-d3s"><canvas id="t-d3f" aria-hidden="true"></canvas><p id="t-d3l" role="status"><span class="ds-load"></span>${esc(T("Loading the 3D T-shirt…"))}</p></div><div class="t-d3b"><div class="ds-v">${[["front","Front"],["left","Left sleeve"],["back","The back"],["right","Right sleeve"]].map(([k,l])=>`<button type="button" data-t3="${k}">${esc(T(l))}</button>`).join("")}</div><div class="ds-v" dir="ltr"><button type="button" data-t3="spin">${esc(T("Turn by itself"))}</button><button type="button" data-t3="out" aria-label="${esc(T("Zoom out"))}">−</button><button type="button" data-t3="in" aria-label="${esc(T("Zoom in"))}">+</button></div></div><p class="sm">${esc(T("Drag the T-shirt to turn it. Your own colour and designs are on it."))}</p>`;
  if(!d.open)d.showModal();const note=$("#t-d3l");flatNow();
  try{await wake();await readyAop();await Promise.all(aopKeys().map(k=>DES.full(k).then(img).then(f=>{if(f)AI[k]={img:f,key:k}}).catch(()=>{})));
    if(!window.TEE3D)await loadScript("tee3d.js");if(!window.TEE3D)throw 0;
    const Z=TEE3D.Z,px=26,art={};for(const k of Object.keys(Z)){const b=Z[k].box,w=(b[2]-b[0])*TEE3D.CM,h=(b[3]-b[1])*TEE3D.CM;art[k]=await flat3d(k,w,h,/left|right/.test(k)?34:px)}
    if(!d.open)return;await TEE3D.start($(".t-d3s"),{label:T("Your T-shirt in 3D"),col:S.col,art,...restArt(),sheen:(FS[S.mat]||[0,0,0])[2],view:sideOf(curView)==="back"?"back":isSleeve(curView)?curView==="ls"?"left":"right":"front"});note.hidden=true;$("#t-d3f").hidden=true}
  catch(x){console.warn("3D",x&&x.message||x);note.textContent=T("The 3D view could not open on this device. The photo view shows the same design.")}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-t3]");if(!b)return;const k=b.dataset.t3;if(k==="x")$("#t-d3").close();else if(window.TEE3D){TEE3D.act(k);const s=$('[data-t3="spin"]');if(s)s.classList.toggle("on",!!TEE3D.spinning())}});
const TEE_T={nmDraw,nfs};

/* "copy to which place?" is a question of its own: opening another tool closes it */
document.addEventListener("click",e=>{if(TEE()&&S.step===1&&TV.mode&&e.target.closest&&e.target.closest("[data-tool]")){TV.mode="";setTimeout(side,60)}});
document.addEventListener("click",e=>{if(TEE()&&S.step===1&&e.target.closest&&e.target.closest("[data-meth]"))setTimeout(side,60)});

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
async function txDemo(){const i=$("#sv-tx");if(!i)return;i.value=ar()?"علامتك":"Your brand";await typeText();i.focus();i.select()}
async function txPut(w){const i=$("#sv-tx");if(i)i.value=w;await typeText()}
async function txFrame(key){const o=sel(),w=(txWords()||nDemo()).split("\n")[0].slice(0,24);nameTx=w;const i=$("#sv-tx");if(i&&!i.value.trim())i.value=w;const l=txSel();if(l&&!(o&&o.nm)){S.area=l.area;txOut(l);guides()}await addFrame(key);txMark()}
const txMark=()=>{$$("[data-txs]").forEach(b=>b.classList.toggle("on",+b.dataset.txs===TX.st));const o=sel(),t=txWords(),f=o&&o.nm?o.nm.f:t||TX.fA||TX.fL?txOpts(t||(ar()?"ب":"b")).fontFamily:"";$$("[data-txf]").forEach(b=>b.classList.toggle("on",b.dataset.txf===f));$$("[data-frame]").forEach(b=>b.classList.toggle("on",!!(o&&o.nm&&o.nm.k===b.dataset.frame)))};
/* the little picture of a style is drawn with the same code as the print */
async function txTile(b,run_){const i=+b.dataset.txs,t=(txWords().split("\n")[0]||(ar()?"علامتك":"Brand")).slice(0,16),o=txOpts(t,i);await txReady(o.fontFamily);if(run_!==txPics.n||!b.isConnected)return;const c=$("canvas",b),g=c.getContext("2d"),W=c.width,H=c.height,x=new fabric.Text(t,Object.assign({fontSize:80,textAlign:"center",fill:tcol||autoCol(),originX:"center",originY:"center",left:W/2,top:H/2,objectCaching:false},o,tcol?{fill:tcol}:{})),k=Math.min(W*.86/x.width,H*.8/x.height,1.5);x.set({scaleX:k,scaleY:k});g.clearRect(0,0,W,H);x.render(g);b.classList.remove("wait")}
async function txPics(){const run_=txPics.n=(txPics.n||0)+1,e=$("#t-tx");if(!e)return;if(TX.tab==="f")return nmPics();if(TX.tab==="s"){for(const b of $$("[data-txs]",e)){if(run_!==txPics.n)return;txTile(b,run_);await new Promise(r=>setTimeout(r,8))}return}
  const t=(txWords().split("\n")[0]||"").slice(0,16),A=t?isAr(t):ar();$$("[data-txf] b",e).forEach(q=>{q.textContent=t||(A?"علامتك":"Brand");q.style.fontSize=""});const fit=()=>$$("[data-txf] b",e).forEach(q=>{if(q.scrollWidth>q.clientWidth+1){const z=parseFloat(getComputedStyle(q).fontSize);q.style.fontSize=Math.max(9,Math.floor(z*q.clientWidth/q.scrollWidth*.96))+"px"}});fit();txLink&&txLink.then(()=>document.fonts.ready).then(fit);[700,2000].forEach(ms=>setTimeout(()=>run_===txPics.n&&fit(),ms))}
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

/* ===================================================================================================
   THE DESIGN LIBRARY. The groups are made by shelves.py. Each group's small pictures sit in one small file.
   =================================================================================================== */
const SHV=((window.SVD||{}).shelves||[]).map(([t,n,l])=>({t,n,l:l.map(([id,m,c,k])=>({id,t,n:m,c,k:k.split(" ").map(i=>DES.list[parseInt(i,36)].key).filter(q=>!RELIG.test(q))}))})),SHB={},SHOF={};
SHV.forEach(s=>s.l.forEach(g=>{SHB[g.id]=g;g.k.forEach(k=>(SHOF[k]=SHOF[k]||[]).push(g))}));
/* ---------------------------------------------------------------------------------------------------
   HOW A CLIENT BROWSES. One library for designs and one for patterns, both with the same three parts:
   the subjects always stay in view on the side, the kinds of the open subject are pills on top, large pictures below.
   The product stays beside the library, so every press is seen on it at once. Nothing opens over anything, so there is no way to get lost.
   A kind = [English|Arabic, groups of shelves.py]. Extra designs of a kind: "+key start", designs to leave out: "-key start".
   --------------------------------------------------------------------------------------------------- */
const LIBT={d:[
 ["street","Street style|ستايل الشارع","tattoo",[["Skulls|جماجم","skull -y1_16 -y2_15 -y2_22 -y2_49 -y4_31 -d3_80"],["Tattoo|وشم","tattoo +y1_16 +y2_15 +y2_49 +d3_80"],["Chrome|كروم","y2k"],["Graffiti and pop art|جرافيتي وبوب آرت","pop"],["Skate and city|سكيت ومدينة","urban"],["Retro|ريترو","retro"]]],
 ["cars","Cars and motorbikes|سيارات ودراجات نارية","cars",[["Cars|سيارات","cars"],["Motorbikes|دراجات نارية","bikes +y4_31"],["Off-road|دفع رباعي","offroad"],["Engines and garage|محركات وورش","garage"]]],
 ["sport","Sport and gaming|رياضة وألعاب","ball",[["Football and basketball|كرة قدم وسلة","ball"],["Gym and fighting|جيم وملاكمة","gym"],["Padel, skate and outdoor|بادل وسكيت ورحلات","active"],["Team crests|شعارات فرق","teams"],["Video games|ألعاب فيديو","gaming"],["Music|موسيقى","music"]]],
 ["chars","Anime and characters|أنمي وشخصيات","samurai",[["Anime and manga|أنمي ومانجا","atown mecha"],["Samurai and dragons|ساموراي وتنانين","samurai spirits +y2_22"],["Kawaii|كاواي","kawaii"],["Cute animals|حيوانات لطيفة","cuteani silly"],["Food and coffee|أكل وقهوة","cutefood cutecup tough"],["Everyday life|يوميات","life"],["Monsters and space|وحوش وفضاء","weird"]]],
 ["nature","Animals and nature|حيوانات وطبيعة","wild",[["Wild animals|حيوانات برية","wild"],["Horses and camels|خيل وإبل","horses"],["Birds|طيور","birds"],["The sea|البحر","sea"],["Flowers and trees|زهور وأشجار","plants"],["Simple and calm|بسيط وهادئ","simple"]]],
 ["words","Words and badges|عبارات وشارات","arw",[["Arabic words|عبارات عربية","arw cityw"],["English words|عبارات إنجليزية","enw work"],["Badges for your name|شارات لاسمك","blank"]]],
 ["days","Occasions and family|مناسبات وعائلة","ramadan",[["Ramadan and Eid|رمضان والعيد","ramadan"],["Birthdays and weddings|أعياد ميلاد وأفراح","party"],["Family|العائلة","family"],["Children|للأطفال","kids"],["Star signs|الأبراج","zodiac"]]],
 ["egypt","Egypt|مصر","egmod",[["Pharaohs|فراعنة","egmod egsym"],["Pyramids and temples|أهرامات ومعابد","egmon"],["Cairo and Alexandria|القاهرة والإسكندرية","egcity"],["Nubia, Siwa and the Nile|النوبة وسيوة والنيل","egfolk"],["Coffee house and food|قهوة وأكل","egahwa egfood"],["Egyptian characters|شخصيات مصرية","egfun egchar"]]],
 ["gulf","The Gulf|الخليج","uaeani",[["Falcons and horses|صقور وخيل","uaeani"],["Coffee and hospitality|قهوة وضيافة","uaehome"],["Desert and sea|صحراء وبحر","uaeland"],["Cities and heritage|مدن وتراث","uaecity"],["Speed and flags|سرعة وأعلام","uaefast"]]],
 ["world","More countries|دول أخرى","jp",[["Morocco|المغرب","ma"],["Algeria|الجزائر","dz"],["Tunisia|تونس","tn"],["Libya|ليبيا","ly"],["Japan and world cities|اليابان ومدن العالم","jp world"],["|","lv"]]],
 ["art","Paintings|لوحات فنية","aleaf",[["Modern shapes|تجريدي","ashape abrush"],["Gold and marble|ذهب ورخام","agold"],["One line|رسم بخط واحد","aline"],["Flowers|زهور","aleaf"],["Desert, sea and sky|صحراء وبحر وسماء","adune asea amount"],["Animals|حيوانات","aanim"],["Places|أماكن","aplace"],["Dreams|خيال","adream akid"],["Islamic art|فن إسلامي","aislam"],["Food|أكل","afood"]]]],
p:[
 ["pflower","Flowers and leaves|زهور وأوراق","pbig",[["Large flowers|زهور كبيرة","pbig"],["Small flowers|زهور صغيرة","psmall"],["Leaves|أوراق وأغصان","pleaf"],["Tropical|استوائي","ptrop"]]],
 ["pshape","Lines and shapes|خطوط وأشكال","pgeo",[["Stripes|خطوط","pstripe"],["Checks|مربعات","pcheck"],["Dots|نقاط","pdot"],["Stars and hearts|نجوم وقلوب","pstar"],["Modern shapes|أشكال حديثة","pgeo pwave"]]],
 ["pwild","Animals and food|حيوانات وأكل","pskin",[["Leopard and zebra|نمر وزيبرا","pskin"],["Birds and butterflies|طيور وفراشات","pani"],["Fruit and food|فواكه وأكل","pfood"]]],
 ["pyoung","Street and sport|شبابي ورياضي","pgraf",[["Camouflage and flames|تمويه ولهب","pcamo"],["Graffiti|جرافيتي","pgraf"],["Racing and sport|سباق ورياضة","psport"],["Games and neon|ألعاب ونيون","pgame"],["Children|للأطفال","pkid"]]],
 ["plux","Luxury|فخامة","pbaro",[["Baroque|باروك","pbaro"],["Gold and pearls|ذهب ولؤلؤ","pgold"],["Marble|رخام","pmarb"],["Fabric looks|ملمس أقمشة","ptex"]]],
 ["parab","Arab heritage|تراث عربي","pisl",[["Islamic stars|زخارف إسلامية","pisl"],["Egypt|مصر","peg"],["The Gulf and Sadu|الخليج والسدو","pgulf"],["Morocco and the Levant|المغرب والشام","pmagh plev"]]],
 ["pworld","World heritage|تراث العالم","ptur",[["Ottoman and Persian|عثماني وفارسي","ptur"],["Africa|أفريقيا","paf"],["Japan, China and India|اليابان والصين والهند","pasia pind"],["Europe and the Americas|أوروبا والأمريكتان","peur"]]]]};
const LIBG={};
(()=>{const all=Object.values(SHB).flatMap(g=>g.k);Object.entries(LIBT).forEach(([q,l])=>l.forEach(m=>{const g=LIBG[m[0]]={id:m[0],q,n:m[1],c:(SHB[m[2]]||{}).c,s:m[3].map(([n,t],i)=>{const k=[],no=[];t.split(" ").forEach(w=>{if(w[0]==="+")k.push(...all.filter(x=>x===w.slice(1)||x.startsWith(w.slice(1)+"_")));else if(w[0]==="-")no.push(w.slice(1));else if(SHB[w])k.push(...SHB[w].k)});return {id:m[0]+"."+i,n,k:[...new Set(k)].filter(x=>!no.some(z=>x===z||x.startsWith(z+"_")))}})};g.s.forEach((s,i)=>{const c=(SHB[m[3][i][1].split(" ")[0]]||{}).c;if(s.k.includes(c))s.k=[c,...s.k.filter(k=>k!==c)]});g.k=[...new Set(g.s.map(s=>s.k[0]).concat(g.s.flatMap(s=>s.k)))].filter(Boolean);/* the first picture of every kind, for the opening page */g.f=[...new Set(m[3].map(([,t])=>(SHB[t.split(" ")[0]]||{}).c).filter(k=>k&&g.k.includes(k)))]}))})();
const LB={open:0,m:"",s:"",try:null,part:"all",at:{}},libQ=()=>S.tool==="pat"?"p":"d",libL=()=>LIBT[libQ()].map(m=>LIBG[m[0]]),libM=()=>{const g=LIBG[LB.m];return g&&g.q===libQ()?g:null},libS=()=>{const g=libM();return g&&g.s.find(s=>s.id===LB.s)||null};
O_.nameOf=nameOf;nameOf=d=>{const g=ar()&&SHOF[d.key];return g?two(g[0].n)+"، "+T("Design")+" "+(DES.list.indexOf(d)+1):O_.nameOf(d)};
O_.found=found;found=function(){if(!LIBON())return O_.found();const q=fold(query.trim()),t=libQ();if(!q){const g=libM(),s=libS();return (s?s.k:g?g.k:[]).map(k=>DES.by[k])}
  const qs=q.split(/\s+/).map(words);return DES.list.filter(d=>(t==="p"?d.kind==="p":d.kind==="g"||d.kind==="a")&&SHOF[d.key]).map(d=>{const n=fold(d.n),h=" "+n+" "+fold(SHOF[d.key].map(g=>g.n).join(" ")+" "+d.cats.map(c=>DES.cats[c]+" "+T(DES.cats[c])).join(" "));return [d,qs.every(ws=>ws.some((w,i)=>i?h.includes(" "+w):h.includes(w)))?(ws=>ws.some(w=>n.includes(w))?0:1)(qs[0]):9]}).filter(x=>x[1]<9).sort((a,b)=>a[1]-b[1]).map(x=>x[0])};
const LIBON=()=>TEE();
const libOn=()=>libQ()==="p"?new Set(aopKeys()):new Set(allObjs().map(o=>o.dk).filter(Boolean));
const libPic=(k,on)=>{const d=DES.by[k];return `<button type="button" data-des="${k}" class="${d.kind}${on.has(k)?" on":""}" aria-label="${esc(nameOf(d))}" title="${esc(nameOf(d))}"><img alt="" data-dt="${k}" width="160" height="160"></button>`};
/* the opening page: every subject with a few of its designs */
const libHome=()=>{const on=libOn();return libL().map(g=>`<section class="lb-r"><div class="lb-rh"><h3>${esc(two(g.n))}</h3><button type="button" data-lm="${g.id}">${esc(T("See all"))} <span dir="ltr">(${g.k.length})</span></button></div><div class="ds-g">${g.f.concat(g.k.filter(k=>!g.f.includes(k)&&DES.by[k].t[0]<3)).slice(0,LB.open?4:3).map(k=>libPic(k,on)).join("")}</div></section>`).join("")};
const libBar=g=>`<div class="lb-h"><button type="button" class="lb-b" data-lm="">${teeIcon('<path d="M15 5l-7 7 7 7"/>',18)}${esc(T(libQ()==="p"?"All patterns":"All designs"))}</button><h3>${esc(two(g.n))} <i>${ltr((libS()||g).k.length)}</i></h3><div class="lb-k">${[["","All|الكل"]].concat(g.s.filter(s=>two(s.n)).map(s=>[s.id,s.n])).map(([i,n])=>`<button type="button" data-ls="${i}" class="${LB.s===i?"on":""}" aria-pressed="${LB.s===i}">${esc(two(n))}</button>`).join("")}</div></div>`;
O_.regrid=regrid;regrid=function(){if(!LIBON())return O_.regrid();shown=60;const e=$("#sv-grid");if(!e)return;const q=query.trim(),g=libM();
  e.innerHTML=q?`<div class="lb-h"><button type="button" class="lb-b" data-lm="${LB.m}">${teeIcon('<path d="M6 6l12 12M18 6L6 18"/>',16)}${esc(T("Clear the search"))}</button><h3>${esc(T("Results for"))} “<bdi>${esc(q)}</bdi>” <i>${ltr(found().length)}</i></h3></div>${gridHtml()}`:g?libBar(g)+gridHtml():libHome();
  $$(".lb-c [data-lm]").forEach(b=>{const on=!q&&b.dataset.lm===LB.m;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);if(on&&phone())b.scrollIntoView({block:"nearest",inline:"center"})});wireGrid();shAhead()};
/* bring the small pictures before they are asked for: the subject under the finger at once, the others one by one while nothing else loads */
const shGet=g=>{const f=new Set();g.k.forEach(k=>{const d=DES.by[k];if(!f.has(d.t[0])){f.add(d.t[0]);DES.thumb(k).catch(()=>{})}})};
let shA="";async function shAhead(){const t=libQ();if(shA===t||phone()||(navigator.connection||{}).saveData)return;shA=t;const f={};libL().forEach(g=>g.k.forEach(k=>{f[DES.by[k].t[0]]=k}));await new Promise(r=>setTimeout(r,900));for(const k of Object.values(f)){if(libQ()!==t||!LIBON()){shA="";return}await DES.thumb(k).catch(()=>{});await new Promise(r=>setTimeout(r,60))}}
["pointerover","pointerdown"].forEach(n=>document.addEventListener(n,e=>{const b=LIBON()&&e.target.closest&&e.target.closest("[data-lm]"),g=b&&LIBG[b.dataset.lm];if(g)shGet(g)}));

/* where a pattern goes: a small picture of the product for each choice, always the same ones */
const PTL=()=>{const c=cutsOf(it()).map(q=>q[0]);return c.includes("f")&&c.includes("bk")&&c.includes("rs")&&c.includes("ls")?[["all","The whole product"],["f","Front"],["bk","The back"],["sl","Both sleeves"],["rs","Right sleeve"],["ls","Left sleeve"]].concat(cutsOf(it()).filter(q=>!/^(f|bk|rs|ls)$/.test(q[0]))):c.length>1?[["all","The whole product"]].concat(c.includes("rs")&&c.includes("ls")?[["sl","Both sleeves"]]:[],c.includes("rg")&&c.includes("lg")?[["lgs","Both legs"]]:[],c.includes("fr")&&c.includes("fl")?[["ff2","The whole front"]]:[],cutsOf(it()).map(q=>[q[0],q[0]==="bk"?"The back":q[1]])):[]};
const ptKeys=p=>p==="all"?cutsOf(it()).map(c=>c[0]):p==="sl"?["ls","rs"]:p==="lgs"?["rg","lg"]:p==="ff2"?["fr","fl"]:[p],ptNow=p=>{const l=[...new Set(ptKeys(p).map(cutKey))];return l.length===1?l[0]:""};
/* the product itself, small, with the chosen part in red and every pattern that is on it already */
const ptPic=p=>`<canvas width="150" height="150" data-pc="${p}" aria-hidden="true"></canvas>`;
let ptHi=null;const ptRed=()=>{if(!ptHi){ptHi=document.createElement("canvas");ptHi.width=ptHi.height=64;const g=ptHi.getContext("2d");g.fillStyle="#EF6A50";g.fillRect(0,0,64,64)}return ptHi};
const ptView=p=>{const x=it(),l=viewsOf(x).map(v=>v[0]);if(x.pcs)return l.includes(p)?p:l[0];return p==="bk"&&l.includes("back")?"back":l[0]};
async function ptWire(){const x=it(),pid=x.id;for(const c of $$("#lb-pt canvas[data-pc]")){const p=c.dataset.pc,q=await spec(sideOf(ptView(p)));if(!q||!c.isConnected||S.pid!==pid)continue;
  const was=S.aop,keep=live,me=ptKeys(p),cuts=allCuts();me.forEach(k=>{cuts[k]="!hi"});AI["!hi"]={img:ptRed(),key:"!hi"};S.aop={key:"!hi",cm:20,cuts};live={};try{paintOn(c,q,150,150,fitView(q,150,150,q.box,1.06),{})}catch(e){}finally{S.aop=was;live=keep}}}
const ptBox=()=>{const l=PTL();if(!l.length)return S.aop?`<div class="lb-pt" id="lb-pt"><button type="button" class="sv-link" data-lb="plain">${esc(T("Remove the pattern from the whole product"))}</button></div>`:`<div id="lb-pt"></div>`;if(!l.some(q=>q[0]===LB.part))LB.part="all";const has=ptKeys(LB.part).some(cutKey);return `<div class="lb-pt" id="lb-pt"><p class="sv-lab">${esc(T("1. Where do you want the pattern?"))}</p><div class="lb-ps">${l.map(([p,n])=>`<button type="button" data-lp="${p}" class="${LB.part===p?"on":""}" aria-pressed="${LB.part===p}">${ptPic(p)}<span>${esc(T(n))}</span></button>`).join("")}</div>${has?`<button type="button" class="sv-link" data-lb="plain">${esc(T(LB.part==="all"?"Remove the pattern from the whole product":"Make this part plain"))}</button>`:""}<p class="sv-lab">${esc(T("2. Choose the pattern"))}</p></div>`};
function ptDraw(){const e=$("#lb-pt");if(e){e.outerHTML=ptBox();ptWire()}const on=libOn();$$("#sv-grid [data-des]").forEach(b=>b.classList.toggle("on",on.has(b.dataset.des)))}
O_.reCut=reCut;reCut=function(){if(!LIBON())return O_.reCut();ptDraw()};
async function ptSet(key){const c=allCuts();ptKeys(LB.part).forEach(k=>c[k]=key);const v=Object.values(c),l=v.filter(Boolean),cm=(S.aop&&S.aop.cm)||aopCm0();
  if(!l.length){S.aop=null;aopImg=null;aopWhere="all"}else if(v.every(k=>k===v[0]))S.aop={key:v[0],cm,sleeves:true,body:true};else S.aop={key:l.includes(S.aop&&S.aop.key)?S.aop.key:l[0],cm,cuts:c};
  aopWhere=S.aop?aopAt():"all";if(key&&matsFor(it(),C.MAT[rules(it()).mat]).some(m=>m.id==="polyester"))S.mat="polyester";if(fc){swapping=true;fc.discardActiveObject();swapping=false}busy(key,true);try{await readyAop()}catch(e){}busy(key,false);commit();ptDraw();guides();side();redraw();libFoot()}
O_.setAop=setAop;setAop=async function(key){if(!canAop(it()))return O_.setAop(key);if(!PTL().length){await O_.setAop(key);ptDraw();libFoot();return}await ptSet(key);const n=(PTL().find(q=>q[0]===LB.part)||[])[1];toast(T("Pattern added:")+" "+T(n))};

/* the frame of the library: wide beside the product while it is open, narrow after "Done" */
function desPanel(p,k){const q=libQ(),pat=q==="p",a=areaById(S.area),W=esc(T(pat?"Search patterns":"Search designs"));if(LB.q!==q){LB.q=q;const m=LB.at[q]||["",""];LB.m=m[0];LB.s=m[1];query=""}const op=LB.open&&!phone();document.body.classList.toggle("lib",!!op);
  p.innerHTML=`<div class="lb${op?" op":""}"><div class="lb-top"><h2>${esc(T(pat?"All-over print":"Designs"))}</h2><input type="search" id="sv-dq" class="ds-s" value="${esc(query)}" placeholder="${W}" aria-label="${W}">${op?`<button type="button" class="sv-btn" data-lb="done">${esc(T("Done"))}</button>`:""}</div>
   ${op||phone()?`<div class="lb-c" role="group" aria-label="${esc(T("Subjects"))}"><button type="button" data-lm=""><span class="lb-i">${teeIcon('<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',20)}</span><b>${esc(T("All"))}</b></button>${libL().map(g=>`<button type="button" data-lm="${g.id}"><span class="lb-i ${q}"><img alt="" data-dt="${g.c}"></span><b>${esc(two(g.n))}</b></button>`).join("")}</div>`:`<button type="button" class="sv-btn wide" data-lb="open">${esc(T(pat?"Open the pattern library":"Open the design library"))}</button>`}
   <div class="lb-m">${pat?ptBox():op||phone()?`<label class="lb-w"><span>${esc(T("Your design goes on"))}</span><select id="lb-a">${areaList().map(x=>`<option value="${x.id}"${a&&a.id===x.id?" selected":""}>${esc(areaName(x))}</option>`).join("")}</select></label>`:""}<div id="sv-grid"></div></div>${op?`<div class="lb-f" id="lb-f"></div>`:""}</div>`;
  $$(".lb-c img[data-dt]",p).forEach(im=>DES.thumb(im.dataset.dt).then(s=>{im.src=s}).catch(()=>{}));if(pat)ptWire();regrid();libFoot()}
/* after a press: what happened, and what to do next */
function libFoot(){const e=$("#lb-f");if(!e)return;const o=LB.try&&allObjs().includes(LB.try)?LB.try:null,pat=libQ()==="p";e.className="lb-f"+(o||pat&&S.aop?" on":"");e.innerHTML=o?`<span><b>${esc(T("It is on your product"))}</b><small>${esc(T("Press another design to try it in its place."))}</small></span><button type="button" class="sv-btn ghost" data-lb="more">${esc(T("Add a second design"))}</button><button type="button" class="sv-btn" data-lb="done">${esc(T("Size and place"))}</button>`:pat&&S.aop?`<span><b>${esc(T("The pattern is on your product"))}</b><small>${esc(T("Press another one to change it, or choose another part."))}</small></span><button type="button" class="sv-btn" data-lb="done">${esc(T("Pattern size"))}</button>`:""}
function libOpen(on){const was=LB.open;LB.open=on?1:0;if(on)LB.try=null;document.body.classList.toggle("lib",!!on&&!phone()&&/^(des|pat)$/.test(S.tool)&&S.step===1);if(was!==LB.open){panel();libFit()}}
/* the room for the product changes: draw it again in its new size */
const libFit=()=>requestAnimationFrame(()=>{onResize();side()});
O_.panel1=panel;panel=function(){const w=document.body.classList.contains("lib");if(!(LIBON()&&/^(des|pat)$/.test(S.tool)))document.body.classList.remove("lib");O_.panel1();if(w!==document.body.classList.contains("lib"))libFit()};
document.addEventListener("click",e=>{if(!LIBON()||S.step!==1)return;const t=e.target.closest("button");if(!t)return;const d=t.dataset,stop=()=>{e.stopPropagation();e.preventDefault()};
  if(d.tool||d.tee==="tool"){const k=d.tool||d.k;LB.try=null;LB.open=/^(des|pat)$/.test(k)?1:0;return}
  if(d.lb){stop();if(d.lb==="done"){const o=LB.try;libOpen(0);if(o&&allObjs().includes(o)&&sel()!==o)fc.setActiveObject(o);side();if(phone())scrollTo(0,0)}else if(d.lb==="open")libOpen(1);else if(d.lb==="more"){LB.try=null;libFoot();toast(T("Choose the second design."))}else if(d.lb==="plain")ptSet("");return}
  if(d.lp){stop();LB.part=d.lp;const v=ptView(d.lp);ptDraw();if(curView!==v)openView(v);return}
  if(d.lm==null&&d.ls==null)return;stop();query="";const q=$("#sv-dq");if(q)q.value="";if(d.lm!=null){LB.m=d.lm;LB.s=""}else LB.s=d.ls;LB.at[libQ()]=[LB.m,LB.s];if(!LB.open&&!phone()&&d.lm){libOpen(1);return}regrid();const m=$(".lb.op .lb-m");if(m)m.scrollTop=0;else if(phone()){const g=$("#sv-grid").getBoundingClientRect().top+scrollY,st=$(".ds-st");scrollTo({top:Math.max(0,g-60-(st?st.offsetHeight:0)),behavior:"instant"})}},true);
document.addEventListener("change",e=>{if(e.target.id==="lb-a"&&LIBON()){LB.try=null;setArea(e.target.value);libFoot()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&LIBON()&&document.body.classList.contains("lib")){e.preventDefault();libOpen(0)}});

/* ---------- a design lands at its real place and size at once ---------- */
/* the small picture is the real object from the first moment; the sharp print file then takes its place without any move */
O_.pick=pick;pick=async function(key){const d=DES.by[key];if(!TEE()||!d||d.kind==="p")return O_.pick(key);busy(key,true);const full=DES.full(key).catch(()=>"");let s="";try{s=await DES.thumb(key)}catch(e){}const im=await img(s||await full);busy(key,false);if(!im){toast(T("This design did not load. Please try again."));return}
  const o=new fabric.Image(im,{}),was=LB.try;if(was&&LB.open&&allObjs().includes(was)&&was.area===S.area){const l=live[areaById(was.area).v];l.splice(l.indexOf(was),1);swapping=true;if(sel()===was)fc.discardActiveObject();fc.remove(was);swapping=false}LB.try=LB.open||phone()?o:null;await place(o,"gfx",/ff|bf/.test(S.area)?.92:.95,{dk:key,srcW:4096});ptDraw();libFoot();if(!s)return;const e=document.createElement("div");e.className="t-gh";e.innerHTML=`<p role="status"><span class="ds-load"></span>${esc(T("Making it sharp…"))}</p>`;const w=setTimeout(()=>{const st=$("#sv-stage");if(st)st.append(e)},500),f=await img(await full);clearTimeout(w);e.remove();if(!f)return;
  imSwap(o,f);if(!allObjs().includes(o))return;keepView();if(hist[hidx]){hist[hidx]=stateNow()}redraw();tvDraw()};
/* another picture in the same box: same place, same width */
function imSwap(o,f){const w=o.getScaledWidth(),h=o.getScaledHeight(),c=o.getCenterPoint();o.setElement(f);o.scaleX=w/o.width;o.scaleY=h/o.height;o.setPositionByOrigin(c,"center","center");o.setCoords()}
tag=function(o,j){O_.tag(o,j);/* saved while only the small picture was there */if(TEE()&&o.dk&&o._element&&o._element.naturalWidth&&Math.abs(o._element.naturalWidth-o.width)>2){const w=o.getScaledWidth(),h=o.getScaledHeight();o.width=o._element.naturalWidth;o.height=o._element.naturalHeight;o.scaleX=w/o.width;o.scaleY=h/o.height;o.setCoords()}return o};

const TP={"zip-clear":{"src":"tp:zip-clear","shot":1,"faces":[{"q":[260,580,750,580,750,850,260,850],"w":26,"h":14,"logo":[0.1,0.08,0.9,0.92]}],"col":0,"cloth":[[754,254,705,246,659,230,628,214,600,240,509,245,508,246,402,240,376,218,371,215,344,228,302,239,252,256,252,644,254,645,256,864,755,862]],"view":[124,163,748,748],"bd":"#8B9FAF"},"zip-black":{"src":"tp:zip-black","shot":1,"faces":[{"q":[230,570,770,570,770,850,230,850],"w":30,"h":15.5,"logo":[0.1,0.08,0.9,0.92]}],"col":0,"cloth":[[252,246,252,559,254,560,256,852,750,850,751,242,694,232,659,222,629,210,600,232,488,236,486,238,395,236,370,210,346,220,299,230]],"dark":1,"view":[66,70,871,871],"bd":"#90A6B5"},"zip-grey":{"src":"tp:zip-grey","shot":1,"faces":[{"q":[285,545,725,545,725,790,285,790],"w":26,"h":14.5,"logo":[0.1,0.08,0.9,0.92]}],"col":0,"cloth":[[288,262,290,805,714,802,716,265,609,232,590,250,504,262,416,250,395,234,391,232,341,250]],"veil":[[250,533,750,533,750,838,250,838],0.42],"view":[109,112,766,766],"bd":"#94A6B5"},"zip-white":{"src":"tp:zip-white","shot":1,"faces":[{"q":[230,240,768,240,772,900,232,900],"w":30,"h":37,"logo":[0.14,0.28,0.86,0.72]}],"only":[[765,238,751,238,746,235,735,235,734,238,270,238,266,240,240,240,235,238,228,239,229,296,230,298,230,355,231,356,231,422,232,424,232,752,231,754,231,859,229,875,230,901,231,902,261,906,286,905,288,904,311,904,312,902,374,902,375,904,381,902,492,902,494,904,515,902,516,904,638,902,639,904,739,904,740,905,758,905,768,902,768,868,765,860,766,800,765,799,765,684,764,682,764,374,765,372,765,304,766,302,766,239]],"cloth":[[271,125,270,132,271,205,272,206,271,239,736,239,736,235,724,235,722,234,724,129,721,124,716,120,714,111,684,110,648,96,635,95,619,86,611,88,592,101,576,105,572,108,518,106,516,112,512,118,494,118,489,114,488,106,468,106,466,108,419,106,402,100,381,86,372,86,369,90,360,94,344,96,329,104,306,109,288,109,285,110,285,115]],"view":[36,40,924,924],"bd":"#8FA4B6"},"zip-white-2":{"src":"tp:zip-white-2","shot":1,"faces":[{"q":[235,200,768,200,768,858,235,858],"w":30,"h":37,"logo":[0.14,0.25,0.86,0.75]}],"only":[[768,148,551,149,550,150,511,150,510,151,299,150,298,149,232,149,231,150,230,225,234,248,234,262,238,275,236,311,235,312,236,464,238,465,235,769,238,780,238,790,234,801,234,824,231,846,231,860,232,861,255,861,266,859,290,858,296,855,315,855,316,856,345,856,346,855,675,855,695,858,725,858,746,861,768,861,769,860,769,840,762,808,762,796,765,784,764,662,762,661,762,589,764,588,762,578,762,450,764,449,765,290,762,266,768,251,770,226,770,185,769,184,769,149]],"view":[93,96,813,813],"bd":"#889CAD"},"kraft-window":{"src":"tp:kraft-window","shot":1,"faces":[{"q":[288,328,712,328,712,880,288,880],"w":28,"h":36,"logo":[0.14,0.05,0.86,0.33]}],"col":0,"cloth":[[482,530,468,534,440,548,414,574,404,591,396,616,395,628,396,658,404,682,411,696,420,708,440,726,458,736,482,744,494,745,524,744,549,736,562,729,574,720,592,700,606,672,610,658,611,646,610,616,606,601,592,574,566,548,539,534,524,530,512,529],[304,169,302,174,304,181,302,239,304,240,305,281,302,284,295,284,295,324,705,324,705,286,701,282,695,282,692,280,692,225,694,224,692,172,689,168,684,165,646,154,634,152,618,145,609,145,591,159,572,166,536,174,490,176,455,172,431,168,408,159,388,144,380,144,362,151,351,151,326,160,309,164]],"view":[80,101,838,838],"bd":"#859BAB"},"kraft-window-2":{"src":"tp:kraft-window-2","shot":1,"faces":[{"q":[235,200,768,200,768,880,235,880],"w":28,"h":36,"logo":[0.18,0.79,0.82,0.96]}],"col":0,"cloth":[[494,342,469,345,462,348,451,349,424,359,392,378,365,401,349,421,324,471,316,500,315,548,316,549,316,564,322,589,332,614,349,642,371,669,392,686,414,700,441,712,469,719,509,721,545,716,560,712,581,704,610,686,636,664,654,642,665,624,679,592,685,565,688,525,686,524,685,499,682,492,681,481,671,454,654,421,630,394,610,378,589,364,560,351,534,345]],"view":[69,79,860,860],"bd":"#869DAD"},"drawer":{"src":"tp:drawer","shot":1,"faces":[{"q":[255,105,746,105,746,493,255,493],"w":28,"h":22,"logo":[0.16,0.2,0.84,0.8]}],"only":[[252,106,252,180,254,181,254,201,252,202,252,274,254,275,252,286,252,494,254,495,746,495,748,494,748,306,746,305,748,249,746,248,746,105,745,104,255,104]],"cloth":[[664,512,610,504,589,495,585,495,574,509,495,518,431,511,414,498,408,496,386,505,330,519,335,682,336,684,336,714,338,715,341,804,616,800,618,799,658,799,665,796]],"view":[52,44,896,896],"bd":"#98AAB8"},"drawer-2":{"src":"tp:drawer-2","shot":1,"faces":[{"q":[222,145,781,145,781,745,222,745],"w":28,"h":30,"logo":[0.16,0.25,0.84,0.75]}],"only":[[780,142,775,141,759,141,758,142,222,142,220,145,219,746,225,750,225,761,228,765,231,766,282,766,284,768,362,768,364,769,479,769,481,771,516,771,524,769,549,769,550,768,584,769,585,768,748,766,749,765,775,765,778,762,779,749,785,745,782,209,781,208,782,151]],"view":[131,94,741,741],"bd":"#8FA4B5"},"kraft-mailer":{"src":"tp:kraft-mailer","shot":1,"faces":[{"q":[224,412,776,412,776,780,224,780],"w":40,"h":27,"logo":[0.16,0.2,0.84,0.84]}],"col":0,"cloth":[[285,260,288,408,716,408,720,262,708,248,649,246,622,239,608,229,595,246,512,248,508,256,494,256,491,254,490,246,428,246,402,240,391,229,346,245,302,248]],"view":[153,143,695,695],"bd":"#849EB4"},"kraft-mailer-2":{"src":"tp:kraft-mailer-2","shot":1,"faces":[{"q":[145,312,857,312,860,775,148,780],"w":40,"h":26,"logo":[0.18,0.16,0.82,0.84]}],"col":0,"view":[85,83,829,829],"bd":"#96A8B7"},"card-env":{"src":"tp:card-env","shot":1,"faces":[{"q":[752,757,752,247,860,247,860,757],"w":35,"h":7.4,"logo":[0.08,0.1,0.92,0.9]}],"only":[[752,244,751,248,751,756,754,759,858,759,861,756,861,724,862,722,862,619,861,618,861,520,860,519,861,410,862,409,861,245,860,244],[131,240,128,246,128,259,126,260,126,419,125,420,125,434,126,435,126,458,125,459,126,469,126,522,125,524,126,531,126,578,125,579,126,754,129,759,134,762,166,762,184,760,269,758,272,761,274,815,275,816,276,844,281,850,288,852,295,851,322,851,324,852,356,851,358,852,368,851,398,851,399,852,419,851,420,852,426,851,435,852,444,851,472,852,474,851,650,851,659,849,664,841,666,760,669,758,704,758,710,751,710,250,708,245,704,242,669,242,666,240,665,200,664,199,661,156,655,151,285,151,280,154,276,166,272,239,270,242,221,242,220,241,186,241,162,239,134,239],[278,262,666,262,668,264,668,744,666,745,278,745,276,744,276,264]],"cloth":[[275,261,275,746,669,746,669,261]],"view":[70,78,847,847],"bd":"#8EA0AF"},"card-env-2":{"src":"tp:card-env-2","shot":1,"faces":[{"q":[140,428,864,428,864,566,140,566],"w":38,"h":7.2,"logo":[0.14,0.1,0.86,0.9]}],"only":[[862,224,861,222,756,222,755,224,604,224,602,225,160,225,159,224,141,225,140,228,141,429,139,432,139,522,140,524,140,568,142,571,142,764,141,765,142,779,146,780,248,780,249,779,408,778,409,776,498,778,499,779,540,778,541,776,569,776,570,778,578,776,862,778,866,775,866,716,865,715,864,570,866,566,866,432,864,429,864,370,862,369,862,232,864,231]],"view":[86,84,832,832],"bd":"#859AAC"},"paper-wrap":{"src":"tp:paper-wrap","shot":1,"faces":[{"q":[162,740,162,318,298,324,298,745],"w":24,"h":8,"logo":[0.08,0.16,0.92,0.84]}],"only":[[164,308,161,558,162,559,162,749,165,755,295,751,296,752,295,770,296,771,298,809,300,830,302,831,338,831,339,832,348,831,370,831,371,832,429,831,436,832,438,831,695,831,698,829,699,820,700,752,701,751,734,751,735,752,796,754,798,755,832,755,834,754,832,358,831,356,831,314,829,305,780,308,766,310,705,312,700,309,700,294,698,286,698,275,692,245,609,245,604,242,601,180,572,150,570,149,429,149,425,150,396,179,395,241,392,245,302,245,301,246,301,256,298,276,298,290,295,298,295,311,292,314,214,310,180,306,165,306],[311,312,689,312,690,314,690,746,689,748,311,748,310,746,310,314],[429,188,431,185,565,185,569,191,570,241,568,245,542,245,541,246,459,246,458,245,440,246,431,245,429,242]],"cloth":[[309,311,309,749,691,749,691,311]],"view":[108,103,779,779],"bd":"#90A6B4"},"paper-wrap-2":{"src":"tp:paper-wrap-2","shot":1,"faces":[{"q":[242,215,756,215,756,870,242,870],"w":26,"h":33,"logo":[0.14,0.26,0.86,0.74]}],"only":[[241,206,239,211,239,289,240,290,240,362,241,364,242,592,241,594,241,742,240,744,241,854,239,862,239,875,544,872,545,874,672,874,674,875,702,874,704,875,759,876,760,865,758,858,756,528,755,526,755,514,756,512,756,450,755,449,756,310,758,309,758,216,756,211,748,205,719,206,718,208,641,209,635,204,608,142,596,131,590,128,580,125,416,125,398,134,388,145,380,166,372,179,362,204,356,209],[411,196,419,181,419,178,426,169,431,166,472,166,474,168,562,166,570,169,575,174,585,196,585,208,584,209,521,209,520,208,414,209,411,206]],"view":[70,72,858,858],"bd":"#93A7B6"},"tube-tee":{"src":"tp:tube-tee","shot":1,"faces":[{"q":[391,350,609,350,609,420,391,420],"w":17,"h":5.5,"cyl":0.05,"tall":1,"logo":[0.06,0.1,0.94,0.9]},{"q":[391,830,609,830,609,890,391,890],"w":17,"h":4.7,"cyl":0.06,"ln":1,"logo":[0.12,0.1,0.88,0.9]}],"only":[[606,274,570,274,569,275,541,275,540,276,514,276,512,278,430,275,429,274,391,274,391,339,388,346,388,359,389,360,389,506,390,508,389,544,390,545,391,825,389,830,341,825,279,825,226,832,209,839,199,845,195,851,196,914,200,919,209,924,231,930,274,935,320,935,321,934,335,934,340,931,364,931,379,928,394,926,412,919,418,915,420,910,420,900,422,898,434,898,442,900,480,900,481,901,521,900,522,899,542,900,546,898,574,896,585,894,601,888,609,881,610,871,608,861,608,844,609,842,609,661,610,660,609,621,610,620,611,352,610,344,608,340,608,276],[445,425,556,425,558,426,558,821,556,822,445,822,444,821,444,426]],"cloth":[[442,424,442,824,559,824,559,424],[598,144,590,142,581,135,570,132,565,129,555,128,546,120,541,119,440,126,422,132,419,139,404,140,398,148,389,175,389,194,391,200,391,210,394,221,398,229,398,239,394,249,392,274,455,276,456,278,484,278,485,279,515,279,516,278,606,274,606,271,602,268,602,258,606,251,606,230,604,225,605,199,604,195,598,189,598,168,600,161,600,149]],"view":[0,65,928,928],"bd":"#92A5B4"},"tube-tee-2":{"src":"tp:tube-tee-2","shot":1,"faces":[{"q":[364,318,634,318,634,386,364,386],"w":17,"h":4.3,"cyl":0.05,"tall":1,"logo":[0.06,0.1,0.94,0.9]},{"q":[364,842,634,842,634,900,364,900],"w":17,"h":3.7,"cyl":0.06,"ln":1,"logo":[0.12,0.1,0.88,0.9]}],"only":[[376,136,361,142,358,148,364,876,366,882,376,892,395,901,412,906,451,912,468,912,469,914,519,912,530,910,542,910,546,908,555,906,582,906,585,902,614,899,629,890,634,884,636,876,635,755,636,754,638,629,639,628,638,575,639,574,639,476,640,475,641,164,642,162,642,150,639,144,634,140,619,135,550,128,449,128,434,130,404,131],[442,394,560,394,561,395,561,832,560,834,442,834,441,832,441,395]],"cloth":[[440,392,440,835,562,835,562,392]],"view":[51,71,898,898],"bd":"#93A6B4"},"silver":{"src":"tp:silver","shot":1,"faces":[{"q":[328,356,672,356,672,850,328,850],"w":28,"h":40,"logo":[0.12,0.28,0.88,0.68]}],"col":0,"cloth":[[686,208,676,200,675,190,624,190,601,180,590,191,409,190,389,181,366,192,328,192,316,205,318,349,685,349]],"view":[67,69,864,864],"bd":"#90A6B3"},"silver-2":{"src":"tp:silver-2","shot":1,"faces":[{"q":[255,265,745,265,745,840,255,840],"w":29,"h":34,"logo":[0.12,0.24,0.88,0.72]}],"col":0,"view":[85,83,829,829],"bd":"#92A6B6"},"poly-tee":{"src":"tp:poly-tee","shot":1,"faces":[{"q":[286,315,716,315,716,868,286,868],"w":30,"h":38,"logo":[0.12,0.28,0.88,0.7]}],"only":[[690,128,685,125,315,126,306,132,302,142,301,159,295,185,292,208,290,214,290,222,288,229,285,251,282,258,282,269,279,284,279,301,281,312,281,360,282,361,282,405,284,406,284,546,282,548,281,769,280,770,280,798,279,799,278,876,321,875,322,874,366,872,368,871,390,872,391,871,469,871,470,870,531,870,532,871,572,870,574,871,672,872,699,876,720,876,721,875,720,832,719,831,719,784,718,782,716,622,715,621,715,548,714,546,715,386,716,385,716,349,718,348,716,324,721,298,721,284,716,260,715,241,712,236,711,219,704,185,704,176,698,151,698,144,695,134],[318,164,321,161,396,142,419,158,581,158,601,142,640,150,680,164,684,166,685,310,684,311,319,311,318,310]],"cloth":[[316,161,316,312,686,312,685,164,642,149,604,141,599,141,579,156,421,156,401,142,394,141]],"view":[70,70,858,858],"bd":"#93A6B5"},"bag-tee":{"src":"tp:bag-tee","shot":1,"faces":[{"q":[255,292,744,292,744,895,255,895],"w":32,"h":39,"logo":[0.16,0.3,0.84,0.74]}],"only":[[255,290,255,319,254,320,252,479,251,480,252,488,251,499,251,644,250,645,250,890,251,899,254,900,742,900,746,899,748,896,748,880,746,879,746,818,748,816,746,505,745,504,742,290,739,288,700,288,699,290,301,290,300,288,259,288]],"cloth":[[299,226,299,291,701,291,704,234,656,220,589,212,569,236,431,236,411,212]],"view":[45,54,906,906],"bd":"#8EA0AE"},"tis-white":{"src":"tp:tis-white","shot":1,"faces":[],"col":0,"cloth":[[779,278,755,269,699,262,651,242,631,242,591,260,501,262,501,746,772,742,776,735,776,688,778,686,778,591,779,590,779,495,780,494,780,399,781,398,781,332,780,331]],"view":[53,0,884,884],"bd":"#8599AA"},"tis-thin":{"src":"tp:tis-thin","shot":1,"faces":[],"col":0,"cloth":[[231,252,230,815,245,828,749,828,761,825,762,252,689,235,631,212,628,215,616,231,612,234,562,246,439,246,385,232,359,212,298,236]],"veil":[[228,205,772,205,772,835,228,835],0.5],"view":[5,0,980,980],"bd":"#8B9FB1"},"tis-black":{"src":"tp:tis-black","shot":1,"faces":[],"col":0,"cloth":[[501,268,501,741,781,742,786,740,789,374,790,372,789,276,769,272,682,250,640,242,628,254,591,266]],"view":[54,0,883,883],"bd":"#889DAE"},"msg":{"src":"tp:msg","shot":1,"faces":[{"q":[318,418,684,420,687,694,322,692],"w":14.8,"h":10.5,"logo":[0.08,0.1,0.92,0.9]}],"only":[[315,414,316,695,691,698,688,416]],"cloth":[[749,174,734,168,685,156,659,146,642,144,628,136,620,136,605,150,576,161,552,166,540,166,528,169,471,169,432,164,399,152,376,138,368,138,348,148,336,148,328,151,318,152,308,158,249,172,241,178,240,180,240,316,241,318,241,362,242,364,242,579,241,580,242,584,242,721,244,722,242,838,245,840,262,842,285,842,286,844,352,842,354,841,454,841,455,842,526,844,544,841,751,842,756,839,758,834,755,828,755,768,754,766,755,666,756,665,755,660,756,648,755,496,754,495,756,231,755,230,755,189,752,178],[315,415,316,414,409,414,410,415,686,416,688,418,688,464,689,465,691,696,690,698,598,698,596,696,318,695,316,694]],"view":[99,96,799,799],"bd":"#8CA0B1"},"st-round":{"src":"tp:st-round","shot":1,"faces":[{"q":[208,208,790,208,790,790,208,790],"w":5,"h":5,"logo":[0.17,0.24,0.83,0.76]}],"only":[[494,208,450,212,439,216,408,222,375,236,329,262,290,295,262,329,242,362,222,408,212,450,208,504,212,548,216,559,222,590,238,626,262,669,295,708,329,735,362,755,408,776,450,786,506,790,508,789,548,786,590,776,636,755,669,735,708,702,731,674,755,636,776,590,786,548,790,491,789,490,786,450,776,408,755,362,735,329,702,290,669,262,636,242,590,222,548,212]],"view":[10,10,980,980],"bd":"#C5C8CA"},"st-square":{"src":"tp:st-square","shot":1,"faces":[{"q":[235,234,764,234,764,764,235,764],"w":5,"h":5,"logo":[0.12,0.14,0.88,0.86]}],"only":[[235,234,235,764,764,764,764,234]],"view":[10,10,980,980],"bd":"#D0D1D3"},"st-oval":{"src":"tp:st-oval","shot":1,"faces":[{"q":[172,276,828,276,828,724,172,724],"w":6,"h":4.1,"logo":[0.18,0.2,0.82,0.8]}],"only":[[188,434,178,464,172,496,178,536,191,574,208,601,230,628,266,656,312,684,355,701,402,714,424,716,446,721,512,724,514,722,554,721,576,718,584,715,598,714,645,701,698,679,734,656,764,634,792,601,812,566,822,536,828,504,822,464,812,434,792,399,764,366,730,341,685,315,645,299,598,286,554,279,514,278,512,276,446,279,424,284,402,286,351,300,302,321,270,341,236,366,208,399]],"view":[10,10,980,980],"bd":"#CACACA"},"ribbon":{"src":"tp:ribbon","shot":1,"faces":[{"q":[172,474,384,474,384,524,172,524],"w":12,"h":2.7,"logo":[0.06,0.12,0.94,0.88]},{"q":[618,474,830,474,830,524,618,524],"w":12,"h":2.7,"logo":[0.06,0.12,0.94,0.88]}],"only":[[172,469,175,491,172,529,409,529,410,530,389,559,399,614,405,611,502,532,569,596,572,596,641,576,640,571,614,530,615,529,830,529,829,521,830,469,624,469,621,465,616,439,572,424,569,424,511,469,486,468,431,424,428,424,384,439,382,468,381,469]],"view":[123,145,757,757],"bd":"#8A9EB0"},"tag-classic":{"src":"tp:tag-classic","shot":1,"faces":[{"q":[376,390,618,390,618,857,376,857],"w":5,"h":9,"logo":[0.1,0.26,0.9,0.8]}],"only":[[378,388,376,390,376,590,378,591,378,608,376,609,378,615,376,625,378,632,376,854,379,858,482,858,484,856,616,858,619,856,620,854,620,745,621,744,620,735,620,696,621,695,620,566,621,565,621,504,622,502,621,494,622,425,619,389,618,388,529,388,516,386,515,384,479,384,478,386,461,386,460,388],[494,430,496,428,505,428,506,438,504,440,496,440,494,438]],"view":[43,7,911,911],"bd":"#8D9FAE"},"tag-natural":{"src":"tp:tag-natural","shot":1,"faces":[{"q":[348,312,653,312,653,902,348,902],"w":5,"h":9,"logo":[0.1,0.26,0.9,0.84]}],"col":0,"view":[15,1,967,967],"bd":"#90A3B2"},"tag-elegant":{"src":"tp:tag-elegant","shot":1,"faces":[{"q":[426,912,426,374,577,374,577,912],"w":14,"h":3.9,"logo":[0.06,0.12,0.82,0.88]}],"col":0,"dark":1,"view":[18,17,966,966],"bd":"#92A7B8"},"tag-soft":{"src":"tp:tag-soft","shot":1,"faces":[{"q":[305,470,697,470,697,866,305,866],"w":7,"h":7,"logo":[0.16,0.28,0.84,0.76]}],"only":[[481,454,476,462,441,466,424,479,399,490,392,491,386,495,376,506,361,519,356,521,348,535,335,550,329,562,319,574,311,589,306,608,305,629,298,662,299,685,306,705,308,721,311,738,324,766,342,788,349,800,369,818,372,819,389,836,400,842,408,844,430,855,440,858,461,868,518,868,522,865,530,865,552,860,579,850,595,846,622,829,635,812,644,808,654,799,666,776,675,766,676,759,694,728,696,719,696,702,702,682,702,668,700,648,694,625,694,615,682,574,678,568,674,559,660,545,649,529,622,500,609,495,590,479,585,476,555,471,548,468,525,461,520,458,519,454],[489,510,498,508,511,508,512,516,505,525,496,525,490,520]],"view":[54,31,892,892],"bd":"#93A5B3"},"tag-street":{"src":"tp:tag-street","shot":1,"faces":[{"q":[336,278,634,278,634,850,336,850],"w":4.5,"h":9,"logo":[0.1,0.22,0.9,0.82]}],"only":[[349,275,341,280,335,291,335,365,336,366,336,641,335,642,336,649,335,658,336,669,336,691,335,692,336,792,335,794,335,830,336,839,342,848,352,851,362,851,369,855,378,854,526,854,528,852,616,854,625,851,634,844,638,832,638,810,636,809,636,781,638,780,636,771,636,751,638,750,636,742,636,659,638,658,638,641,636,640,636,624,638,622,636,465,638,464,639,299,636,286,625,276,621,275,524,275,522,271,509,271,505,275,490,275,489,271,475,271,474,275,371,275,370,274]],"view":[27,0,918,918],"bd":"#8DA0AF"},"tag-denim":{"src":"tp:tag-denim","shot":1,"faces":[{"q":[322,335,680,335,680,862,322,862],"w":6,"h":8.8,"logo":[0.13,0.22,0.87,0.86]}],"col":0,"view":[9,0,980,980],"bd":"#91A5B3"},"tag-luxury":{"src":"tp:tag-luxury","shot":1,"faces":[{"q":[320,390,684,390,684,910,320,910],"w":5,"h":7.1,"logo":[0.16,0.28,0.84,0.76]}],"only":[[495,385,471,388,440,400,420,412,391,439,371,462,351,500,340,526,328,570,321,604,320,669,321,670,321,692,326,720,339,766,359,811,375,838,400,866,420,884,440,896,471,909,510,911,532,909,564,896,584,884,611,859,632,832,652,796,664,770,674,736,682,692,684,628,682,626,682,604,676,576,676,570,665,530,652,500,632,462,604,430,584,412,564,400,532,388]],"view":[13,7,973,973],"bd":"#94A9B8"},"tag-sport":{"src":"tp:tag-sport","shot":1,"faces":[{"q":[374,336,627,336,627,868,374,868],"w":5,"h":10.5,"logo":[0.1,0.16,0.9,0.4]}],"only":[[378,334,372,336,370,342,371,558,374,561,382,562,391,566,405,581,410,594,411,609,408,620,400,631,386,642,374,645,371,649,372,864,388,871,421,871,422,872,446,870,471,872,480,871,529,872,554,870,556,872,564,871,578,872,580,870,611,871,616,868,621,868,626,865,628,862,628,649,626,645,615,642,608,639,596,628,589,612,588,599,590,588,594,580,608,566,616,561,621,561,626,558,628,548,626,339,624,335,618,332,526,334,524,331,475,331,474,334],[489,374,490,372,506,374,508,382,504,386,495,386,489,381]],"view":[35,3,929,929],"bd":"#8A9EAF"}},TPA={"zip-clear":[0,9258],"zip-black":[9258,10066],"zip-grey":[19324,6097],"zip-white":[25421,7158],"zip-white-2":[32579,5756],"kraft-window":[38335,9749],"kraft-window-2":[48084,12463],"drawer":[60547,7143],"drawer-2":[67690,4729],"kraft-mailer":[72419,8569],"kraft-mailer-2":[80988,8799],"card-env":[89787,7645],"card-env-2":[97432,5307],"paper-wrap":[102739,7451],"paper-wrap-2":[110190,5241],"tube-tee":[115431,6777],"tube-tee-2":[122208,5907],"silver":[128115,12639],"silver-2":[140754,12401],"poly-tee":[153155,6665],"bag-tee":[159820,7092],"tis-white":[166912,9074],"tis-thin":[175986,7689],"tis-black":[183675,9262],"msg":[192937,7552],"st-round":[200489,17717],"st-square":[218206,4814],"st-oval":[223020,9012],"ribbon":[232032,5543],"tag-classic":[237575,4964],"tag-natural":[242539,17996],"tag-elegant":[260535,5328],"tag-soft":[265863,8417],"tag-street":[274280,5899],"tag-denim":[280179,11914],"tag-luxury":[292093,12459],"tag-sport":[304552,7118],"ex-zip-black":[311670,98805],"ex-zip-grey":[410475,29876],"ex-zip-clear":[440351,21181],"ex-zip-white":[461532,42541],"ex-kraft-window":[504073,28312],"ex-drawer":[532385,36814],"ex-kraft-mailer":[569199,42976],"ex-card-env":[612175,32852],"ex-paper-wrap":[645027,18222],"ex-tube-tee":[663249,30588],"ex-silver":[693837,22818],"ex-msg":[716655,28471],"ex-st-matte":[745126,13644],"ex-st-clear":[758770,20936],"ex-st-gold":[779706,26971],"ex-ribbon":[806677,25546],"ex-tag-classic":[832223,95919],"ex-tag-natural":[928142,72791],"ex-tag-elegant":[1000933,6563],"ex-tag-soft":[1007496,47552],"ex-tag-street":[1055048,15922],"ex-tag-denim":[1070970,41061],"ex-tag-luxury":[1112031,19118],"ex-tag-sport":[1131149,37589]};


/* ---------- the T-shirt's packaging, paid extras and hang tags: photos of STUDIO 41 and 42 (teepacks.py) ---------- */
Object.keys(TP).forEach(k=>{TP[k].tp=1;SVX.K[k]=TP[k]});SVX.K["box-tee"].tp=1;
const tpImg=k=>TPA[k]?PACK.get("photos/tee-packs.txt",k,TPA[k][0],TPA[k][1]).then(img).catch(()=>null):Promise.resolve(null);
Object.assign(C.PKD,{"zip-clear":["Clear zip bag","See-through, with a slider that closes again."],"zip-black":["Smoky black zip bag","Dark see-through plastic, best with a large white logo."],"zip-grey":["Light grey zip bag","Soft frosted grey, with a slider that closes again."],"zip-white":["Matte zip bag","Not see-through. Takes your colour."],
 "kraft-mailer":["Kraft paper mailer","A strong brown paper envelope for sending by post."],"silver":["Silver foil mailer","A shiny silver bag for sending by post."],"drawer":["Drawer box with a ribbon","A strong box that slides open with a satin ribbon."],
 "card-env":["Card envelope with a band","A folded card with a paper band around it. Both take your colour."],"kraft-window":["Kraft bag with a window","Brown paper, with a round window that shows the T-shirt."],"paper-wrap":["Paper wrap with a handle","A folded paper cover the customer carries by the handle."],"tube-tee":["Round tube with a window","The T-shirt is rolled inside a strong round tube."]});
const TPG=[["bag","Packing bags",["polybag","zip-clear","zip-black","zip-grey","zip-white","gift-bag","kraft-window"]],["mail","Shipping envelopes",["poly-mailer","kraft-mailer","silver"]],["box","Boxes",["mailer-box","drawer","tube-tee"]],["pap","Paper and card",["card-env","paper-wrap","tissue"]]];
const TPIC={bag:'<path d="M5 8h14l1 13H4zM8.500 11V7a3.500 3.500 0 017 0v4"/>',mail:'<path d="M3 6h18v13H3zM3 7l9 7 9-7"/>',box:'<path d="M12 3l8.500 4.500v9L12 21l-8.500-4.500v-9zM3.500 7.500L12 12l8.500-4.500M12 12v9M7.700 5.300l8.500 4.500"/>',pap:'<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5"/>'},TPA_={bag:"Clear, matte or paper",mail:"To send by post",box:"Mailer box, drawer or tube",pap:"Card, paper wrap or tissue"};
const TPK={"mailer-box":"box-tee","polybag":"bag-round","poly-mailer":"poly-tee","gift-bag":"bag-tee"};
const teePacks=()=>TPG.flatMap(g=>g[2]).map(id=>({id,n:C.PKD[id][0],a:C.PKD[id][1]})),teeShot=(pk,card)=>{const k=TPK[pk]||(TP[pk]?pk:"");return !card&&tShut&&TP[k+"-2"]?k+"-2":k};
const packPriced=k=>(PR.pack2||{})[k]!=null;
/* finished examples: the one of this pack first */
const TEXN={"ex-bag":"Clear bag","ex-mailer":"Printed mailer bag","ex-tissue":"Tissue wrap and sticker","ex-box":"Printed mailer box","ex-paperbag":"Luxury paper bag","ex-zip-black":"Smoky black zip bag","ex-zip-grey":"Light grey zip bag","ex-zip-clear":"Clear zip bag","ex-zip-white":"Matte zip bag","ex-kraft-window":"Kraft bag with a window","ex-drawer":"Drawer box with a ribbon","ex-kraft-mailer":"Kraft paper mailer","ex-card-env":"Card envelope with a band","ex-paper-wrap":"Paper wrap with a handle","ex-tube-tee":"Round tube with a window","ex-silver":"Silver foil mailer"};
const TEXK={"polybag":"ex-bag","poly-mailer":"ex-mailer","tissue":"ex-tissue","mailer-box":"ex-box","gift-bag":"ex-paperbag"};
let tShut=false,tGrp="",tEx=false;const tLast={};
const exImg=(k,n,c)=>`<figure${c?` class="${c}"`:""}><img alt="${esc(T(n))}" ${TPA[k]?`data-tp="${k}"`:`loading="lazy" src="img/studio/${k}.webp"`} width="640" height="640"><figcaption>${esc(T(n))}</figcaption></figure>`;
const exLoad=e=>$$("img[data-tp]",e).forEach(i=>{const k=i.dataset.tp;i.removeAttribute("data-tp");tpImg(k).then(m=>{if(m)i.src=m.src})});
const grpOf=k=>(TPG.find(g=>g[2].includes(k))||TPG[0])[0];
rPack=function(){const h0=$("#or-b"),y0=scrollY;if(h0){h0.style.minHeight=h0.offsetHeight+"px";setTimeout(()=>{h0.style.minHeight=""},400)}O_.rPack();if(!TSH()||$("#t-x2"))return;const g=tGrp||grpOf(S.pack),L=$(".bx-l"),P_=$(".bx-p"),ids=TPG.find(q=>q[0]===g)[2],me=TEXK[S.pack]||"ex-"+S.pack;
  $$(".sv-pack",L).forEach(b=>{if(!ids.includes(b.dataset.pack))b.remove()});
  $("h2",L).textContent=T(TPG.find(q=>q[0]===g)[1]);$(".sv-note",L).remove();
  $(".bx").insertAdjacentHTML("beforebegin",`<h2 class="t-h2">${esc(T("Choose the packaging"))}</h2><div class="t-pg" role="tablist">${TPG.map(q=>`<button type="button" role="tab" data-tpg="${q[0]}" aria-selected="${q[0]===g}" class="${q[0]===g?"on":""}">${teeIcon(TPIC[q[0]],34)}<span><b>${esc(T(q[1]))}</b><small>${esc(T(TPA_[q[0]]))}</small></span></button>`).join("")}</div>`);
  const base=teeShot(S.pack,1),two=!!TP[base+"-2"],n=$(".sv-note",P_);
  /* what the client asked for: the finished pack stands beside the choice, not at the end of the page */
  const src=k=>TPA[k]?`data-tp="${k}"`:`src="${(SVX.K[k]||{}).src||"img/studio/"+k+".webp"}"`,V=[["",base,two?"Shown open":"Your pack"]].concat(two?[["1",base+"-2","Shown closed"]]:[],[["ex",me,"Finished example"]]);
  const bs=$(".bx-s",P_),w=document.createElement("div");w.className="t-bs";bs.replaceWith(w);w.innerHTML=`<div class="t-vs" role="group" aria-label="${esc(T("Views"))}">${V.map(q=>`<button type="button" data-tshut="${q[0]}"><img alt="" ${src(q[1])} width="160" height="160"><b>${esc(T(q[2]))}</b></button>`).join("")}</div>`;w.append(bs);bs.insertAdjacentHTML("beforeend",`<img class="t-xi" id="t-xi" alt="${esc(T("Finished example"))}" ${src(me)} hidden>`);exLoad(w);tSee();
  if(n){if(/^(zip|silver)/.test(S.pack)&&S.pack!=="zip-white")n.textContent=T("Your logo and text are printed on the bag.");if(/^kraft/.test(S.pack))n.textContent=T("Your logo and text are printed on natural brown paper.");if(!packPriced(S.pack))$(".bx-r .sv-lead2").insertAdjacentHTML("afterend",`<p class="t-pr">${esc(T("The price of this packaging is confirmed with your offer. It is not in the total yet."))}</p>`)}
  $(".bx").insertAdjacentHTML("afterend",`<section class="t-x2" id="t-x2"></section>`);
  packCards();rExtras();if(Math.abs(scrollY-y0)>2)scrollTo({top:y0,behavior:"instant"})};
function tSee(){const v=tEx?"ex":tShut?"1":"";$$("[data-tshut]").forEach(b=>{const on=b.dataset.tshut===v;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});const i=$("#t-xi");if(i)i.hidden=!tEx}

/* paid extras: tissue paper, message card, sticker, ribbon. Kept in S.ex, no price until a printer has quoted */
const EX0={tis:"",msg:{on:false,text:"",bg:"#FFFFFF",fg:"#1C1B1A",font:"Playfair Display"},st:{on:false,shape:"round",fin:"matte",bg:"#FFFFFF",fg:"#1C1B1A"},rib:{on:false,bg:"#7A2433",fg:"#FFFFFF"}};
const EX=()=>{const e=S.ex=S.ex||{};["msg","st","rib"].forEach(k=>e[k]=Object.assign({},EX0[k],e[k]));e.tis=e.tis||"";return e};
const TIS=[["","No tissue"],["white","White"],["thin","See-through white"],["black","Black"]],STS=[["round","Round"],["square","Square"],["oval","Oval"]],STF=[["matte","Matte"],["glossy","Glossy"],["clear","Clear"],["gold","Gold"]];
const MSGS=["Thank you for your order. We hope you love it.","Made with care, just for you.","Welcome to the family.","A small gift for you: 10% off your next order."];
const exBtn=(attr,v,l,on)=>`<button type="button" ${attr}="${v}" class="${on?"on":""}" aria-pressed="${on}">${esc(T(l))}</button>`;
const exOn=(k,l,a,on)=>`<label class="t-sw"><input type="checkbox" data-xon="${k}" ${on?"checked":""}><span><b>${esc(T(l))}</b><small>${esc(T(a))}</small></span></label>`;
const xEx=k=>{const a=`${TPA[k]?`data-tp="${k}"`:`src="img/studio/${k}.webp"`} width="640" height="640"`;return `<img class="t-xb" alt="${esc(T("Finished example"))}" ${a} hidden><button type="button" class="t-xs" data-xex aria-label="${esc(T("See a finished example"))}"><img alt="" ${a}><b>${esc(T("Example"))}</b></button>`};
function rExtras(){const v=$("#t-x2");if(!v)return;const e=EX(),tis=S.pack==="tissue";
  v.innerHTML=`<h2>${esc(T("Extras for your packaging"))} <small>${esc(T("optional"))}</small></h2><p class="sv-lead2">${esc(T("Add only what you want. Every picture shows your own logo, name and colours. The prices are confirmed with your offer and are not in the total yet."))}</p>
  <div class="t-xg">
  <article><canvas data-xc="tis" width="640" height="480"></canvas>${xEx("ex-tissue")}<div class="t-xt"><b>${esc(T("Tissue paper"))}</b><small>${esc(T(tis?"Your packaging already has tissue paper.":"Soft paper around the T-shirt, inside any bag or box."))}</small></div>${tis?"":`<div class="ds-ch">${TIS.map(q=>exBtn("data-xtis",q[0],q[1],e.tis===q[0])).join("")}</div>`}</article>
  <article><canvas data-xc="msg" width="640" height="480"></canvas>${xEx("ex-msg")}${exOn("msg","Message card","A small card with your own words to your customer.",e.msg.on)}${e.msg.on?`<label class="sv-lab" for="t-msg">${esc(T("Your message"))}</label><textarea id="t-msg" rows="3" maxlength="160">${esc(e.msg.text)}</textarea><p class="sv-lab">${esc(T("Or start with a ready message"))}</p><div class="t-ms">${MSGS.map((m,i)=>`<button type="button" data-xmsg="${i}">${esc(T(m))}</button>`).join("")}</div>
    <p class="sv-lab">${esc(T("Letter style"))}</p><div class="bx-f">${BXF.map(f=>`<button type="button" data-xfont="${f}" class="${e.msg.font===f?"on":""}" style="font-family:'${f}'" aria-pressed="${e.msg.font===f}" data-noi18n>${/Cairo|Amiri|Reem/.test(f)?"رسالتك":"Hello"}</button>`).join("")}</div><p class="sv-lab">${esc(T("Card colour"))}</p>${swatches("xmb",e.msg.bg)}<p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("xmf",e.msg.fg)}`:""}</article>
  <article><canvas data-xc="st" width="640" height="480"></canvas>${xEx("ex-st-matte")}${exOn("st","Logo sticker","Closes the tissue paper, the bag or the box.",e.st.on)}${e.st.on?`<p class="sv-lab">${esc(T("Shape"))}</p><div class="ds-ch">${STS.map(q=>exBtn("data-xshape",q[0],q[1],e.st.shape===q[0])).join("")}</div><p class="sv-lab">${esc(T("Finish"))}</p><div class="ds-ch">${STF.map(q=>exBtn("data-xfin",q[0],q[1],e.st.fin===q[0])).join("")}</div>${/clear|gold/.test(e.st.fin)?"":`<p class="sv-lab">${esc(T("Sticker colour"))}</p>${swatches("xsb",e.st.bg)}`}<p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("xsf",e.st.fg)}`:""}</article>
  <article><canvas data-xc="rib" width="640" height="480"></canvas>${xEx("ex-ribbon")}${exOn("rib","Satin ribbon","Your name again and again along the ribbon.",e.rib.on)}${e.rib.on?`<p class="sv-lab">${esc(T("Ribbon colour"))}</p>${swatches("xrb",e.rib.bg)}<p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("xrf",e.rib.fg)}`:""}</article></div>`;
  exLoad(v);xDraw()}
/* the message, set as large as the card allows */
function msgArt(m,brand,logo){const c=document.createElement("canvas");c.width=1240;c.height=840;const g=c.getContext("2d"),t=(m.text||T(MSGS[0])).trim(),rt=isAr(t),f=rt&&!/Cairo|Amiri|Reem/.test(m.font)?"Cairo":m.font;g.fillStyle=m.fg;g.textAlign="center";g.textBaseline="middle";try{g.direction=rt?"rtl":"ltr"}catch(e){}
  const foot=brand||logo?150:0;let s=132,l;for(;s>34;s-=4){g.font=`${s}px "${f}"`;l=[];t.split("\n").forEach(p=>{let q="";p.split(/\s+/).forEach(w=>{const n=q?q+" "+w:w;if(q&&g.measureText(n).width>1160){l.push(q);q=w}else q=n});l.push(q)});if(l.length*s*1.42<=800-foot&&l.every(q=>g.measureText(q).width<=1180))break}
  const H=l.length*s*1.42,y=(840-foot-H)/2+s*.71;l.forEach((q,i)=>g.fillText(q,620,y+i*s*1.42));
  if(logo){const k=Math.min(420/logo.width,120/logo.height);g.drawImage(logo,620-logo.width*k/2,840-logo.height*k,logo.width*k,logo.height*k)}else if(brand){let z=62;g.font=`700 ${z}px "${isAr(brand)?"Cairo":"Instrument Sans"}"`;const w=g.measureText(brand).width;if(w>1100)g.font=`700 ${z*1100/w}px "${isAr(brand)?"Cairo":"Instrument Sans"}"`;g.fillText(brand,620,790)}return c}
const boxLogo=async()=>{const b=S.box;return b.up?img(await UP.get(b.up)):b.art?img(await DES.thumb(b.art).catch(()=>"")):null};
const arFont=(f,t)=>isAr(t)&&!/Cairo|Amiri|Reem/.test(f)?"Cairo":f;
async function tpDraw(cv,key,o){const n=cv._n=(cv._n||0)+1,[photo,cloth]=await Promise.all([tpImg(key),TP[key].cloth?clothNow().catch(()=>null):null,fontReady(o.font||"Cairo"),fontReady("Cairo"),fontReady("Instrument Sans")]);if(!photo||!cv.isConnected||cv._n!==n)return;SVX.draw(cv,Object.assign({pack:key,shot:key,photo,cloth,col:"#FFFFFF",size:.5,text:"",line:"",fg:"#1C1B1A",font:"Cairo"},o),"#EDF1F3")}
async function xDraw(){const e=EX(),b=S.box,t=bxText()||T("Your brand"),logo=await boxLogo(),f=arFont(b.font,t),c=k=>$(`[data-xc="${k}"]`);if(!c("tis"))return;
  await Promise.all([fontReady(e.msg.font),fontReady(arFont(e.msg.font,e.msg.text||T(MSGS[0])))]);
  tpDraw(c("tis"),"tis-"+(e.tis||"white"),{});tpDraw(c("msg"),"msg",{col:e.msg.bg,art:msgArt(e.msg,bxText(),logo)});
  tpDraw(c("st"),"st-"+e.st.shape,{col:e.st.fin==="clear"?"#C3CFD8":e.st.fin==="gold"?"#E2BC62":e.st.bg,fin:e.st.fin,fg:e.st.fg,art:logo,text:t,font:f});
  tpDraw(c("rib"),"ribbon",{col:e.rib.bg,fg:e.rib.fg,art:logo,text:t,font:f,tall:1})}
const exTxt=()=>{const e=EX(),l=[],n=(a,v)=>(a.find(q=>q[0]===v)||a[0])[1];if(e.tis&&S.pack!=="tissue")l.push(T("Tissue paper")+": "+T(n(TIS,e.tis)));if(e.msg.on)l.push(T("Message card")+": "+(e.msg.text||T(MSGS[0])));if(e.st.on)l.push(T("Logo sticker")+": "+T(n(STS,e.st.shape))+(ar()?"، ":", ")+T(n(STF,e.st.fin)));if(e.rib.on)l.push(T("Satin ribbon"));return l};
itemDl=function(){let h=O_.itemDl();const l=TSH()?exTxt():[],np=TSH()&&!packPriced(S.pack);
  if(S.lab.tag)h=h.replace(" · "+esc(T("Hang tag")),"$& ("+esc(T(tagOf()[1]))+")");
  return h.replace(/<\/dl>$/,(l.length?`<dt>${esc(T("Packaging extras"))}</dt><dd>${l.map(q=>`<span class="pt-o">${esc(q)}</span>`).join("")}</dd>`:"")+(l.length||np?`<dt>${esc(T("Price"))}</dt><dd>${esc(T(l.length&&np?"The packaging and the extras are priced in your offer. They are not in the total yet.":np?"The packaging is priced in your offer. It is not in the total yet.":"The extras are priced in your offer. They are not in the total yet."))}</dd>`:"")+"</dl>")};

/* eight hang tags */
const TAGS=[["classic","Classic","White card, any colour"],["natural","Natural","Brown recycled card"],["elegant","Elegant","Long black card"],["soft","Soft round","Round card with a soft edge"],["street","Street","Two layers and a metal chain"],["denim","Denim","Leather look"],["luxury","Luxury","Oval card with a ribbon"],["sport","Sport","Ticket shape"]];
const tagOf=()=>TAGS.find(t=>t[0]===S.lab.tagSt)||TAGS[0];
async function tagDraw(cv,id){const L=S.lab,t=L.brand||T("Your brand"),f=arFont(S.box.font,t+L.tagText);tpDraw(cv,"tag-"+id,{col:L.tagBg,fg:L.tagFg,art:await boxLogo(),text:t,line:L.tagText,font:f})}
const tagAll=()=>{$$("canvas[data-tgc]").forEach(c=>tagDraw(c,c.dataset.tgc))};
function rTags(){const q=$("#sv-tag");if(!q)return;const L=S.lab,box=q.closest("label"),old=box.nextElementSibling;if(old&&old.classList.contains("sv-labed"))old.remove();if(!L.tag){box.insertAdjacentHTML("afterend",`<p class="sv-note">${esc(T("Eight tags to choose from, each with your own logo and colour."))}</p>`);return}
  const me=tagOf(),k=TP["tag-"+me[0]];
  box.insertAdjacentHTML("afterend",`<div class="t-tg"><div class="t-tp"><canvas data-tgc="${me[0]}" width="900" height="900" role="img" aria-label="${esc(T("Your hang tag"))}"></canvas>${exImg("ex-tag-"+me[0],"Finished example")}</div>
   <div class="t-tc">${TAGS.map(t=>`<button type="button" data-tgs="${t[0]}" class="${me===t?"on":""}" aria-pressed="${me===t}"><canvas data-tgc="${t[0]}" width="260" height="260" aria-hidden="true"></canvas><b>${esc(T(t[1]))}</b><small>${esc(T(t[2]))}</small></button>`).join("")}</div>
   <div class="t-tf sv-labform"><div><label class="sv-lab" for="t-tb">${esc(T("Brand name"))}</label><input id="t-tb" type="text" maxlength="22" value="${esc(L.brand)}" placeholder="${esc(T("Your brand"))}"><label class="sv-lab" for="sv-tt">${esc(T("Tag text"))}</label><input id="sv-tt" type="text" maxlength="40" value="${esc(L.tagText)}" placeholder="${esc(T("e.g. Thank you for choosing us"))}">
     <p class="sv-lab">${esc(T("Letter style"))}</p><div class="bx-f">${BXF.map(f=>`<button type="button" data-tgf="${f}" class="${S.box.font===f?"on":""}" style="font-family:'${f}'" aria-pressed="${S.box.font===f}" data-noi18n>${/Cairo|Amiri|Reem/.test(f)?"علامتك":"Brand"}</button>`).join("")}</div></div>
    <div>${k.col===0?`<p class="sv-note">${esc(T("This tag keeps its own colour. You choose the logo and the text colour."))}</p>`:`<p class="sv-lab">${esc(T("Tag colour"))}</p>${swatches("xtb",L.tagBg)}`}<p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("xtf",L.tagFg)}
     <p class="sv-lab">${esc(T("Your logo"))}</p>${S.box.up?`<div class="bx-u"><img alt="" id="t-tl"><button type="button" class="sv-link" data-bx="noup">${esc(T("Remove the logo"))}</button></div>`:`<label class="sv-chk"><input type="checkbox" id="bx-ok"> ${esc(T("I own this artwork or have the right to print it"))}</label><label class="sv-drop bx-d"><input type="file" id="bx-file" accept="${UPL.ACCEPT}"><b>${esc(T("Upload your logo"))}</b><small>${esc(T("The same logo is used on your packaging."))}</small></label>`}
     <label class="sv-chk"><input type="checkbox" id="sv-qr" ${L.qr?"checked":""}> ${esc(T("Add a QR code to your shop, on the back of the tag"))}</label></div></div></div>`);
  if(S.box.up)UP.get(S.box.up).then(s=>{const i=$("#t-tl");if(i&&s)i.src=s});exLoad($(".t-tg"));tagAll()}

/* presses and typing of the three places above */
const XSW={xmb:["msg","bg"],xmf:["msg","fg"],xsb:["st","bg"],xsf:["st","fg"],xrb:["rib","bg"],xrf:["rib","fg"],xtb:["tag","tagBg"],xtf:["tag","tagFg"]};
function xCol(k,c){const [w,p]=XSW[k],o=w==="tag"?S.lab:EX()[w],b=w==="tag"?["tagBg","tagFg"]:["bg","fg"];o[p]=c.toUpperCase();if(p===b[0]&&isDark(o[b[0]])===isDark(o[b[1]]))o[b[1]]=isDark(o[b[0]])?"#FFFFFF":"#1C1B1A";save();
  Object.keys(XSW).filter(q=>XSW[q][0]===w).forEach(q=>$$("button[data-"+q+"]").forEach(e=>e.classList.toggle("on",e.dataset[q]===o[XSW[q][1]])));w==="tag"?tagAll():xDraw()}
document.addEventListener("click",e=>{if(!TEE()||S.step!==3)return;const t=e.target.closest("button");if(!t)return;const d=t.dataset,ok=()=>{e.stopPropagation();e.preventDefault();save()},x=S.step===3?EX():0;
  if(d.pack!=null){tShut=tEx=false;tGrp="";return}
  if(d.tpg){tGrp=d.tpg;const l=TPG.find(q=>q[0]===tGrp)[2];if(!l.includes(S.pack)){tLast[grpOf(S.pack)]=S.pack;S.pack=tLast[tGrp]||l[0];tShut=tEx=false;bxTab=(SVX.K[S.pack]||{}).col===0?"g":"p";bxInk()}ok();rPack();foot();return}if(d.xex!=null){ok();const i=t.closest("article").querySelector(".t-xb");i.hidden=!i.hidden;t.classList.toggle("on",!i.hidden);return}if(d.tshut!=null){tEx=d.tshut==="ex";if(!tEx)tShut=d.tshut==="1";ok();tSee();if(!tEx)bxDraw();return}
  if(d.xtis!=null){x.tis=d.xtis;ok();rExtras();return}if(d.xmsg!=null){x.msg.text=T(MSGS[+d.xmsg]);ok();$("#t-msg").value=x.msg.text;xDraw();return}if(d.xfont){x.msg.font=d.xfont;ok();rExtras();return}
  if(d.xshape){x.st.shape=d.xshape;ok();rExtras();return}if(d.xfin){x.st.fin=d.xfin;if(d.xfin==="gold"||d.xfin==="clear")x.st.fg="#1C1B1A";ok();rExtras();return}
  if(d.tgs){const k=TP["tag-"+d.tgs],was=TP["tag-"+tagOf()[0]];S.lab.tagSt=d.tgs;if(k.dark)S.lab.tagFg="#FFFFFF";else if(was.dark||k.col===0)S.lab.tagFg=k.col!==0&&isDark(S.lab.tagBg)?"#FFFFFF":"#1C1B1A";ok();rLabels();return}if(d.tgf){S.box.font=d.tgf;ok();$$("[data-tgf]").forEach(b=>b.classList.toggle("on",b===t));tagAll();return}
  const k=Object.keys(XSW).find(q=>d[q]);if(k){ok();xCol(k,d[k])}
},true);
let xT=0;const later=f=>{clearTimeout(xT);xT=setTimeout(f,120)};
document.addEventListener("input",e=>{if(!TEE()||S.step!==3)return;const t=e.target;if(t.id==="t-msg"){EX().msg.text=t.value;save();later(xDraw)}else if(t.id==="t-tb"){S.lab.brand=t.value;const b=$("#sv-lb");if(b)b.value=t.value;save();later(()=>{tagAll();teeLab()})}else if(t.id==="sv-lb"){const b=$("#t-tb");if(b)b.value=t.value;later(tagAll)}else if(t.id==="sv-tt")later(tagAll);else if(/^bx-[tn]$/.test(t.id))later(xDraw);
  else{const k=Object.keys(XSW).find(q=>t.hasAttribute&&t.hasAttribute("data-"+q+"-own"));if(k){clearTimeout(xT);xT=setTimeout(()=>xCol(k,t.value),60)}}});
document.addEventListener("change",e=>{if(!TEE()||S.step!==3)return;const t=e.target,k=t.dataset&&t.dataset.xon;if(!k)return;EX()[k].on=t.checked;save();rExtras();const n=$(`[data-xon="${k}"]`);if(n)n.focus()});
TEE_T.tpDraw=tpDraw;

window.SV2_TEST={tpDraw:TEE_T.tpDraw,nmDraw:TEE_T.nmDraw,nfs:TEE_T.nfs,mirrored,openOf,opens,splitB,plk,beltSet,canBelt,setMeth,frameLimits:id=>frameLimits(areaById(id)),beltLib,waistOf,LW,addBorder,frameDrag,frameSize,frameReset,frameNote,stdFrame:id=>stdFrame(areaById(id),sp0),setCuts:c=>{const l=Object.values(c).filter(Boolean);S.aop={key:l[0],cm:26,cuts:c};return readyAop()},commit,mixLetters,legsIn,cutsOf,S:()=>S,go,bxLook,pick,openView,setArea,addText,sel,fc:()=>fc,live:()=>live,frame:id=>frame(areaById(id),sp0),spec:()=>sp0,openShot,DES,setAop,reset,blank,areas:()=>areaList().map(a=>a.id),addFrame,name:v=>{nameTx=v},paintOn,wornSpec,shotsOf:()=>shotsOf(it()),finSpec,finPanel,specs};
render();
})();
