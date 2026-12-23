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
 A("ll","Left leg","On the upper left thigh","front",[.55,.10,.80,.30],[10,25]),
 A("rl","Right leg","On the upper right thigh","front",[.20,.10,.45,.30],[10,25]),
 A("wb","Waistband","Across the front waistband","front",[.25,.01,.75,.07],[25,4]),
 A("bp","Back pocket","Over the back pocket","back",[.55,.12,.75,.26],[8,8])];
const CAP=[A("ff","Front panel","The front of the crown","front",[.28,.22,.72,.60],[12,6]),A("sd","Side","The left side panel","front",[.70,.40,.88,.62],[6,4]),A("bk","Back side","Above the strap","back",[.35,.45,.65,.65],[8,3])];
const BAG=[A("ff","Front","The front of the bag","front",[.18,.30,.82,.85],[35,35]),A("bf","Back side","The back of the bag","back",[.18,.30,.82,.85],[35,35])];
const FLAT=(cm)=>[A("ff","Main face","The whole visible face","front",[.08,.08,.92,.92],cm||[40,40]),A("lg","Corner logo","A small logo in the corner","front",[.70,.74,.90,.92],[8,8])];
const T={
 top:{areas:TOP,meth:["screen-print","dtf","dtg","embroidery","puff-embroidery","vinyl","puff-print","discharge","foil","woven-patch","rubber-patch","chenille-patch"],aop:1,lab:1,mat:"tee",size:"adult",pack:"apparel"},
 long:{areas:LONG,meth:["embroidery","dtf","screen-print","foil","woven-patch","dtg"],aop:1,lab:1,mat:"dress",size:"adult",pack:"apparel-premium"},
 bottom:{areas:BOTTOM,meth:["dtf","embroidery","screen-print","vinyl","woven-patch","rubber-patch"],aop:1,lab:1,mat:"bottom",size:"adult",pack:"apparel"},
 apron:{areas:[A("ff","Chest","On the bib","front",[.30,.16,.70,.38],[22,12]),A("pk","Pocket","Above the front pocket","front",[.30,.55,.70,.72],[22,10])],meth:["embroidery","screen-print","dtf","woven-patch"],lab:1,mat:"twill",size:"one",pack:"apparel"},
 cap:{areas:CAP,meth:["embroidery","puff-embroidery","woven-patch","rubber-patch","leather-patch","dtf"],lab:1,mat:"cap",size:"cap",pack:"cap"},
 bag:{areas:BAG,meth:["screen-print","dtf","embroidery","woven-patch"],lab:1,mat:"bag",size:"one",pack:"bag"},
 socks:{areas:[A("ff","Leg","The outside of the leg","front",[.22,.04,.78,.55],[8,15])],meth:["knit-in","sublimation"],aop:1,lab:0,mat:"socks",size:"socks",pack:"socks"},
 scarf:{areas:FLAT([60,60]),meth:["sublimation","embroidery"],aop:1,lab:1,mat:"scarf",size:"one",pack:"textile"},
 towel:{areas:[A("bd","Border","A band near the end","front",[.06,.78,.94,.90],[40,8]),A("lg","Corner logo","A small logo in the corner","front",[.66,.62,.90,.76],[10,8])],meth:["embroidery","jacquard","sublimation"],lab:1,mat:"towel",size:"towel",pack:"textile"},
 bedding:{areas:FLAT([50,50]),meth:["embroidery","digital-print","jacquard"],aop:1,lab:1,mat:"bedding",size:"bed",pack:"textile"},
 pillow:{areas:FLAT([40,40]),meth:["digital-print","embroidery","sublimation"],aop:1,lab:1,mat:"bedding",size:"pillow",pack:"textile"},
 mat:{areas:FLAT([60,170]),meth:["uv-print","sublimation"],aop:1,lab:0,mat:"mat",size:"one",pack:"bag"},
 print:{areas:[A("ff","Artwork","The full printed face","front",[.06,.06,.94,.94],[30,42])],meth:["giclee","uv-print"],aop:0,lab:0,mat:"print",size:"print",pack:"print"},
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
/* method photos we have for non-apparel methods: catalogue "Print finishes" photos */
const MPHOTO={"digital-print":"ph:img/studio/digital-print.webp","uv-print":"ph:img/studio/uv-print.webp","giclee":"ph:img/studio/giclee.webp","laser":"ph:img/studio/laser.webp","pad-print":"ph:img/studio/pad-print.webp","knit-in":"ph:img/studio/knit-in.webp","jacquard":"ph:img/studio/jacquard.webp","screen-print-hard":"ph:img/studio/screen-print-hard.webp","label":"ph:img/studio/label.webp","offset":"ph:img/studio/offset.webp","flexo":"ph:img/studio/flexo.webp","sublimation":"img:img/studio/all-over.webp","foil":"Print finishes|Gold hot foil","embossing":"Print finishes|Blind embossing","debossing":"Print finishes|Debossing","spot-uv":"Print finishes|Spot UV gloss"};
/* materials: [id, name, about, composition, swatch photo key (catalogue Fabrics & trims) ] */
const F=(id,n,a,c,ph)=>({id,n,a,c,ph});
const MAT={
 tee:[F("carded-cotton","Standard cotton","Soft everyday cotton at a good price.","100% cotton","Fabrics & trims|Single jersey"),F("combed-cotton","Combed ring-spun cotton","Smoother and softer, with a premium feel.","100% combed cotton","img:img/studio/combed-cotton.webp"),F("egyptian-cotton","Egyptian cotton","Long, fine fibres. Very soft and strong.","100% Egyptian cotton","img:img/studio/egyptian-cotton.webp"),F("cvc-heather","Cotton-rich blend (CVC)","Mostly cotton with some polyester. Keeps its shape.","60% cotton, 40% polyester","img:img/studio/cvc-heather.webp"),F("pique","Cotton pique","Honeycomb texture, the classic polo fabric.","100% cotton","Fabrics & trims|Pique"),F("polyester","Polyester (sports)","Light and quick-drying. Needed for all-over print.","100% polyester","img:img/studio/polyester.webp"),F("french-terry","French terry","Loops inside, smooth outside. For sweatshirts.","100% cotton","Fabrics & trims|French terry"),F("fleece","Brushed fleece","Warm and fluffy inside. For hoodies.","80% cotton, 20% polyester","Fabrics & trims|Fleece"),F("poplin","Cotton poplin","Crisp and smooth. For shirts.","100% cotton","Fabrics & trims|Cotton poplin"),F("oxford","Oxford cloth","Soft basket weave. For casual shirts.","100% cotton","Fabrics & trims|Oxford cloth"),F("twill","Poly-cotton twill","Strong and easy care. For uniforms and jackets.","65% polyester, 35% cotton","Fabrics & trims|Cotton twill")],
 dress:[F("crepe","Crepe","Light, flowing and does not crease easily.","100% polyester","Fabrics & trims|Crepe"),F("nida","Nida","The classic abaya fabric: matte, soft and light.","100% polyester","Fabrics & trims|Crepe"),F("chiffon","Chiffon","Sheer and airy, for layers.","100% polyester","Fabrics & trims|Chiffon"),F("linen","Linen","Natural, breathable, for summer.","100% linen","Fabrics & trims|Linen"),F("satin","Satin","Smooth with a soft shine.","100% polyester","Fabrics & trims|Polyester satin"),F("jersey","Cotton jersey","Stretchy and comfortable.","95% cotton, 5% elastane","Fabrics & trims|Single jersey")],
 bottom:[F("fleece","Brushed fleece","Warm joggers and track pants.","80% cotton, 20% polyester","Fabrics & trims|Fleece"),F("twill","Cotton twill","Strong trousers and uniforms.","100% cotton","Fabrics & trims|Cotton twill"),F("polyester","Polyester (sports)","Light and quick-drying.","100% polyester","img:img/studio/polyester.webp"),F("denim","Denim","Classic jeans fabric.","100% cotton","Fabrics & trims|Denim")],
 twill:[F("twill","Poly-cotton twill","Strong, easy to wash.","65% polyester, 35% cotton","Fabrics & trims|Cotton twill"),F("canvas","Cotton canvas","Heavy and durable.","100% cotton","Fabrics & trims|Cotton canvas")],
 cap:[F("twill","Cotton twill","The classic cap fabric.","100% cotton","Fabrics & trims|Cotton twill"),F("mesh","Twill with mesh back","Cool and breathable trucker style.","Cotton front, polyester mesh","Fabrics & trims|Industrial fabric"),F("polyester","Performance polyester","Light, for running and sport.","100% polyester","img:img/studio/polyester.webp")],
 bag:[F("canvas","Cotton canvas","Thick and strong.","100% cotton, 10 to 12 oz","Fabrics & trims|Cotton canvas"),F("jute","Jute","Natural and eco-friendly.","100% jute","Bags|Jute tote"),F("non-woven","Non-woven","Light and low cost.","Polypropylene","Bags|Non-woven shopping bag"),F("polyester","Polyester","Light and water resistant.","100% polyester","img:img/studio/polyester.webp")],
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
/* packaging per product family: [id, name, about, photo key] */
const P=(id,n,a,ph)=>({id,n,a,ph});
const PK={
 "apparel":[P("polybag","Clear polybag","Folded in a clear recyclable bag.","img:img/studio/pack-polybag.webp"),P("poly-mailer","Printed mailer bag","Your logo on a strong postal bag.","Boxes|Poly mailer"),P("tissue","Tissue wrap and sticker","Wrapped in tissue with your sticker seal.","img:img/studio/pack-tissue.webp"),P("mailer-box","Printed mailer box","For online shops: your colours and logo, inside and out.","Boxes|Mailer box")],
 "apparel-premium":[P("garment-bag","Garment bag","Hung and covered, ready for the shop.","Bags|Garment bag"),P("tissue","Tissue wrap and sticker","Wrapped in tissue with your sticker seal.","img:img/studio/pack-tissue.webp"),P("rigid-box","Rigid gift box","A premium box for gifts and launches.","Luxury rigid boxes|Lid and base rigid box"),P("magnetic-box","Magnetic gift box","Luxury box with a magnetic lid.","Luxury rigid boxes|Magnetic closure rigid box"),P("polybag","Clear polybag","Folded in a clear recyclable bag.","img:img/studio/pack-polybag.webp")],
 "uniform":[P("polybag","Clear polybag","Each piece folded in a clear bag, with its size sticker.","img:img/studio/pack-polybag.webp"),P("carton","Shipping carton by size","Packed in cartons sorted by size or by staff name.","Boxes|Shipping carton")],
 "cap":[P("polybag","Clear polybag","Each cap in its own bag.","img:img/studio/pack-polybag.webp"),P("mailer-box","Printed mailer box","Keeps the shape of the cap.","Boxes|Mailer box")],
 "bag":[P("polybag","Clear polybag","Folded flat in a clear bag.","img:img/studio/pack-polybag.webp"),P("belly-band","Paper belly band","A printed paper band with your brand.","Boxes|Belly band sleeve")],
 "socks":[P("header-card","Header card","A printed card on top, ready to hang.","Boxes|Hang tags"),P("belly-band","Paper belly band","A printed paper band around the pair.","Boxes|Belly band sleeve"),P("window-box","Window box","A gift box with a clear window.","Boxes|Window box")],
 "textile":[P("belly-band","Paper belly band","A printed band around the folded item.","Boxes|Belly band sleeve"),P("drawstring","Fabric drawstring bag","A reusable cloth bag.","Bags|Fabric drawstring gift bag"),P("window-box","Window box","A gift box with a clear window.","Boxes|Window box"),P("polybag","Clear polybag","Folded in a clear recyclable bag.","img:img/studio/pack-polybag.webp")],
 "print":[P("tube","Postal tube","Rolled for posters.","Luxury rigid boxes|Round tube box"),P("carton","Shipping carton with corners","Framed art, protected.","Boxes|Shipping carton")],
 "mug":[P("white-box","White printed box","A simple box with your logo.","Boxes|Folding carton"),P("window-box","Window box","Shows the product inside.","Boxes|Window box"),P("gift-box","Rigid gift box","For gifts and VIP kits.","Luxury rigid boxes|Lid and base rigid box")],
 "small":[P("pillow-box","Pillow box","A small curved box.","Boxes|Pillow box"),P("white-box","White printed box","A simple box with your logo.","Boxes|Folding carton")],
 "carton":[P("carton","Shipping carton","Packed in bulk, ready to ship.","Boxes|Shipping carton")]};
/* colours for white templates */
const COL=[["White","#FFFFFF"],["Off white","#F3EEE3"],["Black","#25252A"],["Charcoal","#4A4B50"],["Heather grey","#B6B8BD"],["Navy","#26345E"],["Royal blue","#2F57B8"],["Sky blue","#A9C8E8"],["Bottle green","#2F5240"],["Olive","#6B7550"],["Sage","#B9C4A8"],["Sand","#D9CBB0"],["Camel","#B58A5A"],["Burgundy","#7A2433"],["Red","#C8322F"],["Coral","#E8674F"],["Blush","#E9C3C0"],["Mustard","#D7A532"]];
const LABELS=[["printed","Printed neck label","Printed inside the neck, nothing to scratch."],["woven","Woven label","A sewn-in label woven with your brand."],["satin","Satin label","Smooth and soft, with a premium shine."],["none","No brand label","Only the care label required by law."]];
return {T,M,MPHOTO,MAT,SZ,PK,COL,LABELS};
})();

/* Productory Design Studio v2: product-first journey + per-area editor (Fabric.js 5). */
(function(){
"use strict";
const T=s=>window.PT?PT(s):s;
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const C=window.SVC, D=window.SV2, PR=window.PT_PRICES||{};
const LS="pt_sv2_cur", LIB="pt_sv2_lib";
const STEPS=["Product","Fabric & colour","Design","Labels & packaging","Sizes & quantity","Sample or order"];
const SZ=600; /* logical stage size */

/* ---------- product index ---------- */
const P={}; D.cats.forEach((c,ci)=>c.subs.forEach((s,si)=>s.items.forEach(it=>{P[it.id]={it,cat:c.n,sub:s.n,b:s.b,ci,si}})));
const CIF=D.ci||{};
function loadScript(src){return new Promise(res=>{if(document.querySelector('script[data-src="'+src+'"]'))return res();const s=document.createElement("script");s.src=src;s.dataset.src=src;s.onload=res;s.onerror=res;document.body.appendChild(s)})}
const loadThumbs=cat=>CIF[cat]?loadScript(CIF[cat]):Promise.resolve();
const loadImgs=id=>loadScript("svb-"+P[id].b+".js");
function thumb(id){const p=P[id];if(p.it.tee)return "img/ts/"+p.it.tee+".webp";return (window.PT_CIMG||{})[p.it.k||(p.sub+"|"+p.it.n)]||""}
/* material and method photos (key "ph:..."): one file, loaded after the studio opens */
addEventListener("load",()=>PTP.load("photos/studio.txt").catch(()=>{}));
function photoKey(k){if(!k)return "";if(k.startsWith("img:"))return k.slice(4);if(k.startsWith("ph:"))return PTP.src(k.slice(3));return (window.PT_CIMG||{})[k]||""}
const isLong=it=>{const b=it.v.front;return it.t==="top"&&(b[3]-b[1])/(b[2]-b[0])>1.55};
function rules(it){const t=isLong(it)?"long":it.t;return C.T[t]||C.T.flat}
function sizeSet(it){const r=rules(it),n=(it.n+" "+(it.g||"")).toLowerCase();if(r.size==="adult"){if(/baby|toddler|sleepsuit|bodysuit|romper/.test(n))return C.SZ.baby;if(/kids|girls|boys|kid\b|school/.test(n)||it.g==="Kids")return C.SZ.kids}return C.SZ[r.size]||C.SZ.one}
function areasOf(it){
  const r=rules(it),out=[];
  if(it.v.top||it.v.bottom){
    if(it.v.top)C.T.top.areas.filter(a=>a.v==="front").forEach(a=>out.push(Object.assign({},a,{id:"t"+a.id,v:"top",l:a.l,piece:"Top"})));
    if(it.v.bottom)C.T.bottom.areas.filter(a=>a.v==="front").forEach(a=>out.push(Object.assign({},a,{id:"b"+a.id,v:"bottom",piece:"Bottom"})));
    if(it.v.back)C.T.top.areas.filter(a=>a.v==="back").forEach(a=>out.push(Object.assign({},a)));
    return fitAreas(it,out)}
  r.areas.forEach(a=>{if(a.v==="back"&&!it.v.back)return;out.push(Object.assign({},a))});return fitAreas(it,out)}
/* frames fitted to this product's real shape (sleeves on the sleeves; none when the garment has no sleeves) */
function fitAreas(it,out){if(/sleeveless|tank|camisole|singlet|vest\b|gilet|strapless|tube top|bandeau/i.test(it.n||""))out=out.filter(a=>!/^[tb]?[lr]s$/.test(a.id));if(!it.ar)return out;return out.filter(a=>it.ar[a.id]!==null).map(a=>it.ar[a.id]?Object.assign(a,{r:it.ar[a.id]}):a)}
/* the Back side button shows only when the product has a real back photo */
function viewsOf(it){const v=[];if(it.v.top||it.v.bottom){v.push(["front","Full set",1]);if(it.v.top)v.push(["top","Top",0]);if(it.v.bottom)v.push(["bottom","Bottom",0]);if(it.v.back)v.push(["back","Back side",0])}
  else{v.push(["front","Front",0]);if(it.v.back)v.push(["back","Back side",0])}
  if(it.tee&&window.PT_VW&&PT_VW[it.tee]){if(PT_VW[it.tee].s)v.push(["side","Side",1]);if(PT_VW[it.tee].m)v.push(["model","On model",1])}
  return v}
const canRecolour=it=>!!it.v.front[4];

/* ---------- state ---------- */
const blank=()=>({step:0,pid:"",mat:"",col:"#FFFFFF",colN:"White",aop:null,design:{},meth:{},area:"",view:"front",lab:{type:"printed",brand:"",line:"Made in Egypt",bg:"#1C1B1A",fg:"#FFFFFF",tag:false,tagBg:"#FFFFFF",tagFg:"#1C1B1A",tagText:"",qr:true,care:true},pack:"",sizes:{},names:"",order:{kind:"sample",where:"egypt",notes:""},nav:{c:-1,s:-1,q:"",g:""},name:"My design"});
let S=blank();
try{const j=JSON.parse(localStorage.getItem(LS)||"null");if(j&&j.pid&&P[j.pid])S=Object.assign(blank(),j)}catch(e){}
const url=new URLSearchParams(location.search);
if(url.get("p")){const q=url.get("p");const id=P[q]?q:P["tee-"+q]?"tee-"+q:"";if(id&&id!==S.pid){S=blank();S.pid=id;S.step=1;const p=P[id];S.nav={c:p.ci,s:p.si,q:"",g:""}}}
if(url.get("c")){const c=D.cats.findIndex(x=>x.n===url.get("c"));if(c>=0){S.nav.c=c;S.step=0}}
/* name passed from the homepage preview (?n=): goes on the label and is ready in the name and text tools */
const preName=(url.get("n")||"").trim().slice(0,24);if(preName&&S.pid){S.lab.brand=preName;S.name=preName}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}const el=$("#sv-saved");if(el){el.textContent=T("Saved");clearTimeout(save.t);save.t=setTimeout(()=>el.textContent="",1500)}}
const it=()=>S.pid?P[S.pid].it:null;
let toastT;function toast(m){const t=$("#sv-toast");t.textContent=m;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),2600)}

/* ---------- prices (sample numbers from prices.js; the admin portal replaces them) ---------- */
const BR=PR.breaks||[1,12,50,100,250,500,1000];
const bi=q=>{let i=0;BR.forEach((b,k)=>{if(q>=b)i=k});return i};
const money=v=>window.PTC?PTC.money(v):("EGP "+Math.round(v).toLocaleString());
function baseFor(x){const t=rules(x),b=PR.sv2||{};const k=x.tee?(x.pq?"polo":/long/i.test(x.n)?"long":"tee"):(isLong(x)?"long-garment":x.t);return b[k]||b.top||[400,300,220,190,170,155,145]}
function usedAreas(){const out=new Set();Object.values(S.design).forEach(arr=>(arr||[]).forEach(o=>out.add(o.area)));return [...out]}
function unit(q){const x=it();if(!x)return 0;const i=bi(q);let p=baseFor(x)[i];const fd=(PR.fabric||{})[S.mat];if(fd)p+=fd;
  const small=q<50?(PR.methodSmall||1.6):1;usedAreas().forEach(a=>{const m=S.meth[a]||defMeth(a);p+=((PR.method||{})[m]||(PR.method2||{})[m]||35)*small*(a==="ff"||a==="bf"?1:.6)});
  if(S.aop)p+=((PR.method||{})["all-over"]||130)*small;
  if(rules(x).lab&&S.lab.type!=="none")p+=(PR.label||{})["label-"+S.lab.type]||6;if(S.lab.tag)p+=(PR.hangtag||5)+(S.lab.qr?(PR.qr||1):0);
  if(S.pack)p+=(PR.pack2||{})[S.pack]||8;return p}
const totalQty=()=>Object.values(S.sizes).reduce((a,b)=>a+(+b||0),0);
function priceChip(){const el=$("#sv-price");if(!el)return;const x=it();if(!x||S.step<1){el.innerHTML="";return}const q=Math.max(1,totalQty()||1);
  el.innerHTML=`<span>${esc(T("From"))}</span> <b data-noi18n>${esc(money(unit(Math.max(q,BR[BR.length-1]))))}</b><small>${esc(T("per piece"))}</small>`}

/* ---------- header steps ---------- */
function steps(){const n=$("#sv-steps");n.innerHTML=STEPS.map((s,i)=>{const lab=i===3&&it()&&!rules(it()).lab?"Packaging":s;return `<button type="button" class="${i===S.step?"on":""}${i<S.step?" done":""}" data-go="${i}" ${i>0&&!S.pid?"disabled":""} aria-current="${i===S.step?"step":"false"}"><i>${i+1}</i><span>${esc(T(lab))}</span></button>`}).join("")}
function foot(){const f=$("#sv-foot");const x=it();
  const nextL=S.step===0?(x?"Continue with this product":"Choose a product"):S.step===5?"Send my design":"Next: "+STEPS[S.step+1];
  const sum=x?`<b data-noi18n>${esc(T(x.n))}</b><small>${esc(T(P[S.pid].sub))}${S.step>=2?" · "+esc(T(S.colN))+"":""}</small>`:`<small>${esc(T("Pick a product to start. You can change it later."))}</small>`;
  f.innerHTML=`<button type="button" class="sv-btn ghost" data-act="back" ${depth()<1?"hidden":""}>${esc(T("Back"))}</button><div class="sv-fsum">${sum}</div><button type="button" class="sv-btn" data-act="next" ${!x?"disabled":""}>${esc(T(nextL))}</button>`}
/* one-step-back navigation: product > subcategory > category, and browser/phone back does the same */
function depth(){return S.step>0?2+S.step:(S.nav.q?1:0)+(S.nav.c>=0?1:0)+(S.nav.s>=0?1:0)}
let popping=false;
function syncHist(){if(popping)return;const cur=(history.state&&history.state.sv)||0,t=depth();
  if(t>cur){for(let i=cur+1;i<=t;i++)history.pushState({sv:i},"")}else if(t<cur)history.replaceState({sv:t},"")}
function backOne(){if(S.step>0){go(S.step-1);return true}
  const n=S.nav;if(n.q)n.q="";else if(n.s>=0){n.s=-1;n.g=""}else if(n.c>=0){n.c=-1}else return false;
  save();rProduct();foot();window.scrollTo({top:0,behavior:"instant"in window?"instant":"auto"});return true}
function uiBack(){if(history.state&&history.state.sv>0)history.back();else backOne()}
window.addEventListener("popstate",()=>{popping=true;const moved=backOne();popping=false;if(!moved){history.back();return}history.replaceState({sv:depth()},"")});
function go(n){if(n>0&&!S.pid)return;if(S.step===2)saveView();S.step=Math.max(0,Math.min(5,n));save();render();window.scrollTo({top:0,behavior:"instant"in window?"instant":"auto"})}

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
  else if(n.c<0){body=`<div class="sv-cats">${D.cats.map((c,i)=>{const cnt=c.subs.reduce((a,s)=>a+s.items.length,0);const ids=c.subs.slice(0,4).map(s=>s.items[0].id);
      return `<button type="button" class="sv-cat" data-c="${i}"><span class="sv-mos">${ids.map(id=>`<img alt="" data-th="${id}" width="140" height="140">`).join("")}</span><b>${esc(T(c.n))}</b><small>${esc(T("{0} subcategories · {1} products").replace("{0}",c.subs.length).replace("{1}",cnt))}</small></button>`}).join("")}</div>`;
    D.cats.forEach(c=>loadThumbs(c.n).then(paintThumbs))}
  else if(n.s<0){const c=D.cats[n.c];body=`<div class="sv-subs">${c.subs.map((s,i)=>`<button type="button" class="sv-sub" data-s="${i}"><img alt="" data-th="${s.items[0].id}" width="200" height="200"><b>${esc(T(s.n))}</b><small>${esc(T("{0} products").replace("{0}",s.items.length))}</small></button>`).join("")}</div>`;loadThumbs(c.n).then(paintThumbs)}
  else{const s=D.cats[n.c].subs[n.s];const gs=[...new Set(s.items.map(x=>x.g).filter(Boolean))];
    const ids=s.items.filter(x=>!n.g||x.g===n.g).map(x=>x.id);
    body=(gs.length>1?`<div class="sv-gf" role="group" aria-label="${esc(T("Filter"))}">${["",...gs].map(g=>`<button type="button" data-g="${g}" class="${n.g===g?"on":""}">${esc(T(g||"All"))}</button>`).join("")}</div>`:"")+grid(ids);loadThumbs(D.cats[n.c].n).then(paintThumbs)}
  const sel=it();
  v.innerHTML=`<div class="sv-pick"><div class="sv-pmain"><h1>${esc(T("What do you want to make?"))}</h1><p class="sv-lead">${esc(T("Pick a category, then a product. Next you choose the fabric and colour, then you design every side."))}</p>
    <div class="sv-search"><input type="search" id="sv-q" value="${esc(n.q)}" placeholder="${esc(T("Search all products, e.g. hoodie, abaya, mug"))}" aria-label="${esc(T("Search all products"))}"></div>
    <nav class="sv-crumbs" aria-label="${esc(T("Where you are"))}">${crumbs.join('<span aria-hidden="true">/</span>')}</nav>${body}</div>
    <aside class="sv-pside" aria-live="polite">${sel?pcard(sel):`<div class="sv-pempty"><b>${esc(T("How it works"))}</b><ol><li>${esc(T("Choose the product"))}</li><li>${esc(T("Choose fabric and colour"))}</li><li>${esc(T("Design the front, back, sleeves and more"))}</li><li>${esc(T("Add your labels and packaging"))}</li><li>${esc(T("Pick sizes, then order a sample or the full run"))}</li></ol><p>${esc(T("Order from 1 piece. Samples in 5 to 14 days."))}</p></div>`}</aside></div>`;
  paintThumbs();if(sel)loadImgs(S.pid).then(()=>paintSide());foot();syncHist();
}
function grid(ids){return `<div class="sv-grid">${ids.map(id=>{const p=P[id],x=p.it,ar=areasOf(x).length;return `<button type="button" class="sv-it${id===S.pid?" on":""}" data-id="${id}" aria-pressed="${id===S.pid}"><img alt="" data-th="${id}" width="220" height="220" loading="lazy"><b>${esc(T(x.n))}</b><small>${x.g?esc(T(x.g))+" · ":""}${esc(T(x.v.back?"Front and back":"Front · no back photo yet"))} · ${esc(T("{0} print areas").replace("{0}",ar))}</small></button>`}).join("")}</div>`}
function paintThumbs(){$$("img[data-th]").forEach(im=>{const s=thumb(im.dataset.th);if(s&&im.getAttribute("src")!==s)im.src=s})}
function pcard(x){const p=P[S.pid],ar=areasOf(x),r=rules(x);
  return `<div class="sv-pcard"><div class="sv-pviews">${viewsOf(x).filter(q=>q[0]!=="side"&&q[0]!=="model").map(([k,l,m])=>m===2?`<figure class="sv-nob"><div class="sv-nobx"><b>${esc(T("No back photo yet"))}</b><small>${esc(T("Need a back print? Tell us in the notes at the last step."))}</small></div><figcaption>${esc(T(l))}</figcaption></figure>`:`<figure><img alt="${esc(T(x.n))}" data-sv="${S.pid}-${k}" width="300" height="300"><figcaption>${esc(T(l))}</figcaption></figure>`).join("")}</div>
   <h2 data-noi18n>${esc(T(x.n))}</h2><p class="sv-meta">${esc(T(p.cat))} · ${esc(T(p.sub))}${x.g?" · "+esc(T(x.g)):""}</p>
   <dl><dt>${esc(T("Print areas"))}</dt><dd>${ar.map(a=>esc(T(a.l))).join(window.PT_lang&&PT_lang()==="ar"?"، ":", ")}</dd><dt>${esc(T("Decoration"))}</dt><dd>${r.meth.slice(0,5).map(m=>esc(T(C.M[m][0]))).join(window.PT_lang&&PT_lang()==="ar"?"، ":", ")}</dd><dt>${esc(T("Colours"))}</dt><dd>${esc(T(canRecolour(x)?"Any colour (white template)":"As shown in the photo"))}</dd></dl>
   <button type="button" class="sv-btn wide" data-act="next">${esc(T("Design this product"))}</button></div>`}
function paintSide(){$$("img[data-sv]").forEach(im=>{const s=(window.SVB||{})[im.dataset.sv];if(s)im.src=s})}

/* ---------- product renderer (cut-out + colour + all-over pattern) ---------- */
const imgCache={};
function img(src){if(!src)return Promise.resolve(null);if(imgCache[src])return imgCache[src];imgCache[src]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});return imgCache[src]}
/* tight garment mask: hard alpha (no soft halo), eroded 1px, so colour and fabric never bleed outside the cut-out */
const maskCache={};
function hardMask(im,size){const k=im.src.length+":"+im.src.slice(-40)+":"+size;if(maskCache[k])return maskCache[k];
  if(size>700){const c=document.createElement("canvas");c.width=c.height=size;const g=c.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(im,0,0,size,size);maskCache[k]=c;return c}
  const c=document.createElement("canvas");c.width=c.height=size;const g=c.getContext("2d");g.drawImage(im,0,0,size,size);
  const d=g.getImageData(0,0,size,size),px=d.data,n=size*size,a=new Uint8Array(n);
  for(let i=0;i<n;i++)a[i]=px[i*4+3]>=150?1:0;
  let e=a;const it_=Math.max(1,Math.round(size/200));
  for(let k=0;k<it_;k++){const o=new Uint8Array(n);for(let y=1;y<size-1;y++)for(let x=1;x<size-1;x++){const i=y*size+x;o[i]=e[i]&e[i-1]&e[i+1]&e[i-size]&e[i+size]}e=o}
  for(let i=0;i<n;i++){px[i*4]=px[i*4+1]=px[i*4+2]=0;px[i*4+3]=e[i]?255:0}
  /* 1px soft rim inside the edge for a clean, non-jagged line */
  for(let y=1;y<size-1;y++)for(let x=1;x<size-1;x++){const i=y*size+x;if(e[i]&&!(e[i-1]&e[i+1]&e[i-size]&e[i+size]))px[i*4+3]=170}
  g.putImageData(d,0,0);maskCache[k]=c;return c}
/* fabric textures: one tile per fabric, values around 0 (dark lines < 0 < light threads) */
const texCache={};
function texKind(id){const m={"carded-cotton":"noise2","combed-cotton":"noise1","egyptian-cotton":"sheen1","cvc-heather":"heather","pique":"pique","polyester":"mesh","french-terry":"rib","fleece":"fleece","poplin":"poplin","oxford":"oxford","twill":"twill","crepe":"crepe","nida":"noise1","chiffon":"chiffon","linen":"linen","satin":"satin","jersey":"rib","denim":"denim","canvas":"canvas","mesh":"meshbig","jute":"jute","non-woven":"nonwoven","terry":"terry","waffle":"waffle","percale":"poplin","sateen":"satin","microfibre":"sheen1","combed":"rib","bamboo":"sheen1","poly":"mesh","pu":"leather","linen-cover":"linen","kraft":"kraft","tpe":"noise2","rubber":"noise2","canvas-print":"canvas","hard":"sheen1","acrylic":"satin","glass":"sheen1","tough":"noise2","silicone":"noise1"};return m[id]||""}
function rnd(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
const TEXA=16;
function texTile(kind){if(texCache[kind])return texCache[kind];const N=96,c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d"),d=g.createImageData(N,N),r=rnd(7);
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
  /* two tiles: dark (multiply) and light (screen) */
  const dk=document.createElement("canvas"),lt=document.createElement("canvas");dk.width=dk.height=lt.width=lt.height=N;const dg=dk.getContext("2d"),lg=lt.getContext("2d"),dd=dg.createImageData(N,N),ld=lg.createImageData(N,N);
  for(let i=0;i<N*N;i++){const t=v[i];const dv=255-Math.round(Math.max(0,-t)*TEXA);dd.data[i*4]=dd.data[i*4+1]=dd.data[i*4+2]=dv;dd.data[i*4+3]=255;const lv=Math.round(Math.max(0,t)*TEXA*.7);ld.data[i*4]=ld.data[i*4+1]=ld.data[i*4+2]=lv;ld.data[i*4+3]=255}
  dg.putImageData(dd,0,0);lg.putImageData(ld,0,0);texCache[kind]={dk,lt};return texCache[kind]}
function curMat(){const x=it();return ((C.MAT[rules(x).mat]||[]).find(m=>m.id===S.mat)||{}).id||""}
async function productCanvas(view,size){
  const x=it(),cv=document.createElement("canvas");cv.width=cv.height=size;const g=cv.getContext("2d");
  const src=(window.SVB||{})[S.pid+"-"+view];const im=await img(src);if(!im)return cv;
  const mk=hardMask(im,size);g.imageSmoothingQuality="high";
  g.drawImage(im,0,0,size,size);g.globalCompositeOperation="destination-in";g.drawImage(mk,0,0);g.globalCompositeOperation="source-over";
  const col=canRecolour(x)&&S.col&&S.col.toUpperCase()!=="#FFFFFF";
  const layer=(paint,op,alpha)=>{const o=document.createElement("canvas");o.width=o.height=size;const og=o.getContext("2d");paint(og);og.globalCompositeOperation="destination-in";og.drawImage(mk,0,0);g.globalAlpha=alpha||1;g.globalCompositeOperation=op;g.drawImage(o,0,0);g.globalAlpha=1;g.globalCompositeOperation="source-over"};
  if(S.aop){const pi=await img(S.aop.src);if(pi){const t=document.createElement("canvas");const ts=Math.max(24,size*S.aop.scale);t.width=t.height=ts;t.getContext("2d").drawImage(pi,0,0,ts,ts);layer(og=>{og.fillStyle=og.createPattern(t,"repeat");og.fillRect(0,0,size,size)},"multiply")}}
  else if(col)layer(og=>{og.fillStyle=S.col;og.fillRect(0,0,size,size)},"multiply");
  /* fabric texture, clipped to the garment */
  const kind=texKind(curMat());
  if(kind&&rules(x).mat!=="none"){const tt=texTile(kind);const sc=Math.min(size,1100)/600*(/jute|canvas|terry|waffle|oxford|meshbig|denim/.test(kind)?.8:.55);
    const pat=(og,tile)=>{const m=new DOMMatrix().scale(sc,sc);const p=og.createPattern(tile,"repeat");p.setTransform(m);og.fillStyle=p;og.fillRect(0,0,size,size)};
    layer(og=>pat(og,tt.dk),"multiply");layer(og=>pat(og,tt.lt),"screen");
    if(kind==="satin"||kind==="sheen1"){layer(og=>{const gr=og.createLinearGradient(0,0,size,size);gr.addColorStop(0,"rgba(255,255,255,0)");gr.addColorStop(.42,"rgba(255,255,255,"+(kind==="satin"?.3:.12)+")");gr.addColorStop(.5,"rgba(255,255,255,0)");gr.addColorStop(.62,"rgba(255,255,255,"+(kind==="satin"?.18:.07)+")");gr.addColorStop(1,"rgba(255,255,255,0)");og.fillStyle=gr;og.fillRect(0,0,size,size)},"screen")}
    if(kind==="kraft")layer(og=>{og.fillStyle="#C9A27A";og.fillRect(0,0,size,size)},"multiply")}
  return cv}

/* ---------- step 2: fabric & colour ---------- */
function matsFor(x,mats){if(rules(x).mat!=="tee")return mats;const n=(x.n+" "+P[S.pid].sub).toLowerCase();const pick=ids=>ids.map(i=>mats.find(m=>m.id===i)).filter(Boolean);
  if(x.pq||/polo/.test(n))return pick(["pique","polyester","combed-cotton"]);
  if(/hoodie|sweatshirt|pullover|fleece|tracksuit|jogger/.test(n))return pick(["fleece","french-terry","cvc-heather","polyester"]);
  if(/jacket|coat|blazer|vest|gilet|waistcoat|overall|coverall|suit|uniform|chef|scrub|tunic|smock|security|workwear/.test(n))return pick(["twill","polyester","poplin","combed-cotton"]);
  if(/shirt|blouse/.test(n)&&!/t-shirt|tee/.test(n))return pick(["poplin","oxford","twill","combed-cotton"]);
  if(/sport|jersey|training|running|tennis|yoga|compression|swim|burkini/.test(n))return pick(["polyester","cvc-heather","combed-cotton"]);
  if(/pajama|lounge|robe|nightgown|sleep/.test(n))return pick(["combed-cotton","modal","polyester","poplin"]).concat((C.MAT.dress||[]).filter(m=>m.id==="satin"));
  return pick(["carded-cotton","combed-cotton","egyptian-cotton","cvc-heather","polyester"])}
/* catalogue photo bundle that holds the photos of each material group (fabrics are in Clothing) */
const MATCAT={mat:"Sport & fitness",print:"Wall art & decor","case":"Phone & tech accessories",mug:"Corporate gifts & giveaways",bottle:"Corporate gifts & giveaways",notebook:"Corporate gifts & giveaways",paper:"Packaging & printing",board:"Packaging & printing"};
function rFabric(){const x=it(),r=rules(x),v=$("#sv-v1");const mats=C.MAT[r.mat]||[];if(!S.mat&&mats[0])S.mat=(mats.find(m=>m.ph&&m.ph===x.k)||mats[0]).id;
  const pq=matsFor(x,mats);if(pq.length&&!pq.find(m=>m.id===S.mat)){S.mat=pq[0].id;save()}
  v.innerHTML=`<div class="sv-two"><div class="sv-prev"><canvas id="sv-fc" width="600" height="600" aria-label="${esc(T("Product preview"))}"></canvas></div><div class="sv-opts">
   <h2>${esc(T(r.mat==="none"?"Colour":"Fabric and material"))}</h2>${pq.length?`<div class="sv-mats">${pq.map(m=>`<button type="button" class="sv-mat${S.mat===m.id?" on":""}" data-mat="${m.id}" aria-pressed="${S.mat===m.id}">${photoKey(m.ph)?`<img alt="" src="${esc(photoKey(m.ph))}" width="96" height="96">`:`<span class="sv-noph" aria-hidden="true"></span>`}<b>${esc(T(m.n))}</b><small>${esc(T(m.a))}</small><em>${esc(T(m.c))}</em></button>`).join("")}</div>`:""}
   <h2>${esc(T("Colour"))}</h2>${canRecolour(x)?`<div class="sv-cols">${C.COL.map(([n,h])=>`<button type="button" class="sv-col${S.col.toUpperCase()===h?" on":""}" data-col="${h}" data-coln="${esc(n)}" style="--c:${h}" aria-label="${esc(T(n))}" aria-pressed="${S.col.toUpperCase()===h}"><span></span><small>${esc(T(n))}</small></button>`).join("")}<label class="sv-own"><input type="color" id="sv-own" value="${esc(S.col)}"><span>${esc(T("Your own colour"))}</span></label></div><p class="sv-note">${esc(T("Colours are dyed to match. We send a colour swatch with your sample."))}</p>`:`<p class="sv-note">${esc(T("This product is made in the colour shown. Ask us for other colours in the notes at the last step."))}</p>`}
  </div></div>`;
  Promise.all(["Clothing",MATCAT[r.mat]].filter(Boolean).map(loadThumbs)).then(()=>{$$(".sv-mat").forEach(b=>{const m=pq.find(q=>q.id===b.dataset.mat),s=m&&photoKey(m.ph),e=b.querySelector(".sv-noph");if(s&&e)e.outerHTML=`<img alt="" src="${esc(s)}" width="96" height="96">`})});
  loadImgs(S.pid).then(drawFabric)}
async function drawFabric(){const c=$("#sv-fc");if(!c)return;const dpr=Math.min(2,window.devicePixelRatio||1);const W=Math.max(600,Math.min(1400,Math.round((c.clientWidth||600)*dpr)));if(c.width!==W){c.width=c.height=W}const pc=await productCanvas("front",W);const g=c.getContext("2d");g.clearRect(0,0,W,W);g.drawImage(pc,0,0)}

/* ---------- step 3: design editor ---------- */
let fc=null,curView="front",hist=[],hidx=-1,resizeT;
function areaList(){return areasOf(it())}
function areaById(id){return areaList().find(a=>a.id===id)}
function areaRect(a){const b=it().v[a.v];const bw=b[2]-b[0],bh=b[3]-b[1];return {left:(b[0]+a.r[0]*bw)*SZ,top:(b[1]+a.r[1]*bh)*SZ,width:(a.r[2]-a.r[0])*bw*SZ,height:(a.r[3]-a.r[1])*bh*SZ}}
function defMeth(aid){const r=rules(it()).meth;const a=areaById(aid);if(!a)return r[0];if(/lc|rc|bn|lg|sd|bk/.test(a.id.slice(-2))&&r.includes("embroidery"))return "embroidery";return r.includes("dtf")?"dtf":r[0]}
function rDesign(){
  const x=it(),v=$("#sv-v2"),vs=viewsOf(x),ar=areaList();
  if(!S.area||!areaById(S.area))S.area=ar[0].id;
  if(!vs.find(q=>q[0]===S.view))S.view=areaById(S.area).v;
  v.innerHTML=`<div class="sv-ed">
   <nav class="sv-rail" aria-label="${esc(T("Design tools"))}">${[["text","Text"],["names","Names"],["gfx","Graphics"],["pat","All-over print"],["up","Upload"],["tpl","Templates"],["layers","Layers"]].map(([k,l])=>`<button type="button" data-tool="${k}" class="${(S.tool||"text")===k?"on":""}" aria-pressed="${(S.tool||"text")===k}"><span class="ico ico-${k}" aria-hidden="true"></span>${esc(T(l))}</button>`).join("")}</nav>
   <section class="sv-panel" id="sv-panel" aria-live="polite"></section>
   <div class="sv-stagewrap">
     <div class="sv-vtabs" role="tablist" aria-label="${esc(T("Views"))}">${vs.map(([k,l,pv])=>`<button type="button" role="tab" data-view="${k}" aria-selected="${S.view===k}" class="${S.view===k?"on":""}${pv===2?" nob":""}">${esc(T(l))}${pv?`<small>${esc(T(pv===2?"no photo yet":"preview"))}</small>`:""}</button>`).join("")}</div>
     <div class="sv-stage" id="sv-stage"><div class="sv-mchip" id="sv-mchip" aria-live="polite"></div><canvas id="sv-pc" aria-hidden="true"></canvas><div class="sv-fwrap"><canvas id="sv-cv"></canvas></div><img id="sv-pv" alt="" hidden><button type="button" class="sv-zoom" id="sv-zoom" hidden aria-pressed="true"></button><div class="sv-pvnote" id="sv-pvnote" hidden></div></div>
     <div class="sv-undo"><button type="button" data-act="undo" aria-label="${esc(T("Undo"))}">${esc(T("Undo"))}</button><button type="button" data-act="redo" aria-label="${esc(T("Redo"))}">${esc(T("Redo"))}</button><span id="sv-qt" class="sv-qual" aria-live="polite"></span></div>
   </div>
   <aside class="sv-right">
     <h3>${esc(T("Where to print"))}</h3>
     <div class="sv-areas" id="sv-areas">${ar.map(a=>areaBtn(a)).join("")}</div>
     <div id="sv-ainfo" class="sv-ainfo"></div>
     <h3 class="sv-mh">${esc(T("Decoration for this area"))} <button type="button" class="sv-link" data-act="help">${esc(T("Help me choose"))}</button></h3>
     <div id="sv-help" class="sv-help" hidden></div>
     <div class="sv-meths" id="sv-meths"></div>
     <div id="sv-sel" class="sv-selp"></div>
   </aside></div>`;
  loadImgs(S.pid).then(()=>{initCanvas();setView(S.view,true);panel();methods();ainfo()});
}
function areaBtn(a){const r=a.r;return `<button type="button" class="sv-area${S.area===a.id?" on":""}" data-area="${a.id}" aria-pressed="${S.area===a.id}"><svg viewBox="0 0 40 48" width="34" height="40" aria-hidden="true"><rect x="2" y="2" width="36" height="44" rx="6" class="bx"/><rect x="${2+r[0]*36}" y="${2+r[1]*44}" width="${Math.max(2,(r[2]-r[0])*36)}" height="${Math.max(2,(r[3]-r[1])*44)}" rx="1.5" class="ar"/></svg><span><b>${esc(T(a.l))}</b><small>${esc(T(a.piece||(a.v==="back"?"Back":"Front")))} · <span data-noi18n>${a.cm[0]} × ${a.cm[1]}</span> ${esc(T("cm"))}</small></span><em class="cnt" data-cnt="${a.id}"></em></button>`}
function ainfo(){const a=areaById(S.area);if(!a)return;const ad=$("#sv-panel .sv-into b");if(ad)ad.textContent=T(a.l);const el=$("#sv-ainfo");const ar_=a.cm[0]*a.cm[1];const A4=ar_>=900?T("about the size of an A3 sheet"):ar_>=300?T("about the size of an A4 sheet"):ar_>=100?T("about the size of a postcard"):ar_>=30?T("about the size of a credit card or a little bigger"):T("a small mark");
  el.innerHTML=`<p><b>${esc(T(a.l))}</b>: ${esc(T(a.h))}. ${esc(T("Up to"))} <span data-noi18n>${a.cm[0]} × ${a.cm[1]}</span> ${esc(T("cm"))}, ${esc(A4)}.</p>`;
  $$(".sv-area").forEach(b=>{const on=b.dataset.area===S.area;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});counts()}
function counts(){const n={};Object.values(S.design).forEach(arr=>(arr||[]).forEach(o=>n[o.area]=(n[o.area]||0)+1));if(fc)fc.getObjects().filter(o=>!o.guide).forEach(o=>{});$$("[data-cnt]").forEach(e=>{const c=n[e.dataset.cnt]||0;e.textContent=c?c:"";e.title=c?T("{0} items").replace("{0}",c):""})}
function methods(){const r=rules(it()),cur=S.meth[S.area]||defMeth(S.area);const ch=$("#sv-mchip");if(ch){const a=areaById(S.area);ch.textContent=a?T("Preview")+": "+T(a.l)+" · "+T(C.M[cur][0]):""}shadowFx();if(fc)fc.requestRenderAll();
  $("#sv-meths").innerHTML=r.meth.map(m=>{const d=C.M[m];if(!d)return "";const ph=d[3]?"img/studio/"+m+".webp":photoKey(C.MPHOTO[m]);
   return `<button type="button" class="sv-meth${cur===m?" on":""}" data-meth="${m}" aria-pressed="${cur===m}">${ph?`<img alt="" src="${esc(ph)}" width="64" height="64" loading="lazy">`:`<span class="sv-noph" aria-hidden="true"></span>`}<span><b>${esc(T(d[0]))}</b><small>${esc(T(d[1]))}</small><em>${esc(T("Best for:"))} ${esc(T(d[2]))}</em></span></button>`}).join("");
  if(!C.MPHOTO.foil||!(window.PT_CIMG||{})["Print finishes|Gold hot foil"])loadThumbs("Packaging & printing").then(()=>{$$(".sv-meth").forEach(b=>{const im=b.querySelector("img");const m=b.dataset.meth;if(!C.M[m][3]&&C.MPHOTO[m]&&!im){const s=photoKey(C.MPHOTO[m]);if(s){b.querySelector(".sv-noph").outerHTML=`<img alt="" src="${esc(s)}" width="64" height="64">`}}})})}
function helpBox(){const h=$("#sv-help");if(!h.hidden){h.hidden=true;return}const r=rules(it());
  h.hidden=false;h.innerHTML=`<p><b>${esc(T("How many pieces?"))}</b></p><div class="sv-chips"><button type="button" data-hq="few">${esc(T("1 to 49"))}</button><button type="button" data-hq="many">${esc(T("50 or more"))}</button></div><p><b>${esc(T("What is your design?"))}</b></p><div class="sv-chips"><button type="button" data-hd="photo">${esc(T("Photo or many colours"))}</button><button type="button" data-hd="flat">${esc(T("1 to 3 flat colours"))}</button><button type="button" data-hd="logo">${esc(T("Small logo or text"))}</button></div><p class="sv-hres" id="sv-hres"></p>`;h.dataset.q="";h.dataset.d=""}
function helpPick(){const h=$("#sv-help"),q=h.dataset.q,d=h.dataset.d;if(!q||!d)return;const r=rules(it()).meth;
  const pref=d==="photo"?(q==="few"?["dtf","dtg","sublimation","uv-print","digital-print","giclee"]:["dtf","sublimation","dtg","uv-print","offset","digital-print"]):d==="flat"?(q==="few"?["dtf","vinyl","uv-print","screen-print-hard","label"]:["screen-print","flexo","offset","screen-print-hard","sublimation"]):["embroidery","knit-in","jacquard","laser","foil","debossing","woven-patch","uv-print"];
  const m=pref.find(p=>r.includes(p))||r[0];S.meth[S.area]=m;save();methods();priceChip();$("#sv-hres").textContent=T("We suggest:")+" "+T(C.M[m][0])+". "+T(C.M[m][1]);toast(T("Decoration set:")+" "+T(C.M[m][0]))}

/* canvas */
function initCanvas(){
  const el=$("#sv-cv");if(fc){try{fc.dispose()}catch(e){}}
  fc=new fabric.Canvas(el,{preserveObjectStacking:true,selection:true,controlsAboveOverlay:true});
  fabric.Object.prototype.set({cornerColor:"#C92A0F",cornerStrokeColor:"#fff",borderColor:"#C92A0F",cornerSize:12,transparentCorners:false,cornerStyle:"circle",borderScaleFactor:1.5});
  fit();
  fc.on("mouse:down",e=>{if(e.target&&e.target.guide){setArea(e.target.aid,false)}});
  const zb=$("#sv-zoom");if(zb)zb.onclick=()=>{zoomOn=!zoomOn;rezoom()};
  fc.on("object:modified",()=>{commit()});
  fc.on("after:render",methodFx);
  fc.on("selection:created",selPanel);fc.on("selection:updated",selPanel);fc.on("selection:cleared",selPanel);
  fc.on("object:moving",e=>{const o=e.target;if(o.guide)return});
  window.removeEventListener("resize",onResize);window.addEventListener("resize",onResize)}
function onResize(){clearTimeout(resizeT);resizeT=setTimeout(()=>{if(fc&&S.step===2){fit();paintProduct()}},120)}
function stageSize(){const w=$("#sv-stage");return Math.max(260,Math.min(640,w?w.clientWidth:600))}
/* zoom: small areas (sleeves) are shown close up so they can be designed */
const ZOOMA={ls:1,rs:1,tls:1,trs:1};let zoomOn=true;
function zoomNow(){const a=areaById(S.area);if(!a||!ZOOMA[a.id]||!zoomOn||a.v!==curView||curView==="side"||curView==="model")return null;const r=areaRect(a);const z=Math.min(2.2,SZ*.34/Math.max(r.width,r.height));if(z<1.2)return null;return {z,cx:r.left+r.width/2,cy:r.top+r.height/2}}
function fit(){const s=stageSize();fc.setDimensions({width:s,height:s});const k=s/SZ,Z=zoomNow();
  if(Z){const zz=k*Z.z;let tx=s/2-zz*Z.cx,ty=s/2-zz*Z.cy;tx=Math.min(0,Math.max(s-SZ*zz,tx));ty=Math.min(0,Math.max(s-SZ*zz,ty));fc.setViewportTransform([zz,0,0,zz,tx,ty])}else fc.setViewportTransform([k,0,0,k,0,0]);
  const pc=$("#sv-pc");const dpr=Math.min(2,window.devicePixelRatio||1);pc.width=pc.height=s*dpr;pc.style.width=pc.style.height=s+"px";zoomBtn();fc.requestRenderAll()}
function zoomBtn(){const b=$("#sv-zoom");if(!b)return;const a=areaById(S.area);const can=a&&ZOOMA[a.id]&&a.v===curView&&curView!=="side"&&curView!=="model";b.hidden=!can;b.textContent=T(zoomOn?"Show whole product":"Zoom to the sleeve");b.setAttribute("aria-pressed",zoomOn)}
let paintSeq=0;
async function paintProduct(){const pc=$("#sv-pc");if(!pc)return;const g=pc.getContext("2d");const v=curView;if(v==="side"||v==="model")return;const my=++paintSeq;
  const vt=fc.viewportTransform,f=pc.width/fc.getWidth(),zz=vt[0]*f;const size=Math.min(3000,Math.round(SZ*zz));const c=await productCanvas(v,size);if(my!==paintSeq)return;
  const q=SZ*zz/size;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,pc.width,pc.height);g.imageSmoothingQuality="high";g.setTransform(q,0,0,q,vt[4]*f,vt[5]*f);g.drawImage(c,0,0);g.setTransform(1,0,0,1,0,0)}
function rezoom(){if(!fc)return;fit();paintProduct();guides()}
function clipFor(a){const r=areaRect(a);return new fabric.Rect({left:r.left,top:r.top,width:r.width,height:r.height,absolutePositioned:true})}
function guides(){fc.getObjects().filter(o=>o.guide).forEach(o=>fc.remove(o));
  areaList().filter(a=>a.v===curView).forEach(a=>{const r=areaRect(a),on=a.id===S.area;
    const g=new fabric.Rect({left:r.left,top:r.top,width:r.width,height:r.height,fill:"rgba(0,0,0,0)",stroke:on?"#E8432A":"rgba(28,27,26,0.35)",strokeDashArray:on?[6,4]:[3,4],strokeWidth:(on?1.6:1)/(fc.viewportTransform[0]/(fc.getWidth()/SZ)),selectable:false,evented:true,hoverCursor:"pointer",excludeFromExport:true,objectCaching:false});g.guide=1;g.aid=a.id;fc.add(g);fc.sendToBack(g);
    if(on){const zf=fc.viewportTransform[0]/(fc.getWidth()/SZ);const t=new fabric.Text(T(a.l),{left:r.left,top:Math.max(2,r.top-18/zf),fontSize:12/zf,fontFamily:"Instrument Sans, Cairo, sans-serif",fill:"#C92A0F",selectable:false,evented:false,excludeFromExport:true});t.guide=1;fc.add(t)}});fc.requestRenderAll()}
function saveView(){if(!fc||isNob()||curView==="side"||curView==="model"||curView==="front"&&isSetView())return;
  S.design[curView]=fc.getObjects().filter(o=>!o.guide).map(o=>{const j=o.toObject(["area","kind"]);delete j.clipPath;return j});save()}
const isNob=()=>curView==="back"&&!it().v.back;
const isSetView=()=>{const x=it();return !!(x.v.top||x.v.bottom)};
function setView(v,first){
  if(!first)saveView();curView=v;S.view=v;save();
  $$(".sv-vtabs [data-view]").forEach(b=>{const on=b.dataset.view===v;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
  const pv=$("#sv-pv"),note=$("#sv-pvnote"),fw=$(".sv-fwrap"),pc=$("#sv-pc");
  const nob=v==="back"&&!it().v.back;
  const preview=nob||v==="side"||v==="model"||(v==="front"&&isSetView());
  fc.clear();fit();
  if(nob){fw.style.visibility="hidden";pc.style.visibility="hidden";pv.hidden=true;note.hidden=false;note.classList.add("big");note.textContent=T("No back photo yet for this product. Need a back print? Tell us in the notes at the last step and we will add it.");return}
  note.classList.remove("big");
  if(preview){fw.style.visibility="hidden";pc.style.visibility=v==="front"?"visible":"hidden";pv.hidden=v==="front";note.hidden=false;
    if(v==="front"){paintProduct();note.textContent=T("This photo shows the full set. Design each piece in the Top and Bottom tabs.")}
    else if(v==="side"){pv.src=PT_VW[it().tee].s;note.textContent=T("Side preview. To design a sleeve, choose Left sleeve or Right sleeve: the Studio zooms in on it.")}
    else{renderModel();note.textContent=T("On-model preview of your front design.")}
    return}
  fw.style.visibility="visible";pc.style.visibility="visible";pv.hidden=true;note.hidden=true;
  if(areaById(S.area).v!==v){const a=areaList().find(q=>q.v===v&&!ZOOMA[q.id])||areaList().find(q=>q.v===v);if(a)S.area=a.id}
  fit();paintProduct();
  const arr=S.design[v]||[];
  fabric.util.enlivenObjects(arr,objs=>{objs.forEach(o=>{const a=areaById(o.area);if(a)o.clipPath=clipFor(a);fc.add(o)});guides();shadowFx();fc.requestRenderAll();if(first){hist=[];hidx=-1;snap()}counts()});
  ainfo();methods()}
async function renderModel(){const pv=$("#sv-pv");const x=it();const src=PT_VW[x.tee].m;const mi=await img(src);if(!mi)return;
  const cv=document.createElement("canvas");cv.width=mi.width;cv.height=mi.height;const g=cv.getContext("2d");g.drawImage(mi,0,0);
  const md=(window.SV_MD||{})[x.tee];let bb=md?md.bb:[.25,.15,.75,.7];
  if(md&&canRecolour(x)&&S.col.toUpperCase()!=="#FFFFFF"){const mk=await img(md.k);if(mk){const o=document.createElement("canvas");o.width=cv.width;o.height=cv.height;const og=o.getContext("2d");og.fillStyle=S.col;og.fillRect(0,0,o.width,o.height);og.globalCompositeOperation="destination-in";og.drawImage(mk,0,0,o.width,o.height);g.globalCompositeOperation="multiply";g.drawImage(o,0,0);g.globalCompositeOperation="source-over"}}
  const arr=S.design.front||[];if(arr.length){const b=x.v.front;const off=new fabric.StaticCanvas(null,{width:SZ,height:SZ});
    await new Promise(r=>fabric.util.enlivenObjects(arr,objs=>{objs.forEach(o=>{const a=areaById(o.area);if(a)o.clipPath=clipFor(a);off.add(o)});off.renderAll();r()}));
    const sx=b[0]*SZ,sy=b[1]*SZ,sw=(b[2]-b[0])*SZ,sh=(b[3]-b[1])*SZ;const X0=bb[0]*cv.width,Y0=bb[1]*cv.height,W=(bb[2]-bb[0])*cv.width;g.drawImage(off.lowerCanvasEl,sx,sy,sw,sh,X0,Y0,W,W*sh/sw)}
  pv.src=cv.toDataURL("image/jpeg",.9)}
function setArea(id,switchView){const a=areaById(id);if(!a)return;const was=zoomNow();S.area=id;save();if(ZOOMA[id])zoomOn=true;if(a.v!==curView){setView(a.v)}else{const now=zoomNow();if(!!was!==!!now||now)rezoom();else guides();ainfo();methods()}}
function snap(){const st=JSON.stringify({v:curView,o:fc.getObjects().filter(o=>!o.guide).map(o=>{const j=o.toObject(["area","kind"]);delete j.clipPath;return j})});hist=hist.slice(0,hidx+1);hist.push(st);if(hist.length>40)hist.shift();hidx=hist.length-1}
function commit(){saveView();snap();counts();priceChip();quality()}
function restore(st){const j=JSON.parse(st);if(j.v!==curView)return;fc.getObjects().filter(o=>!o.guide).forEach(o=>fc.remove(o));fabric.util.enlivenObjects(j.o,objs=>{objs.forEach(o=>{const a=areaById(o.area);if(a)o.clipPath=clipFor(a);fc.add(o)});fc.requestRenderAll();saveView();counts()})}
/* add any object into the active area */
function ensureEditable(){if(isNob()||curView==="side"||curView==="model"||(curView==="front"&&isSetView())){const a=areaById(S.area);setView(a.v)}}
function place(o,kind,fill){ensureEditable();const a=areaById(S.area);const r=areaRect(a);o.area=a.id;o.kind=kind;
  const w=o.width*(o.scaleX||1),h=o.height*(o.scaleY||1);const k=Math.min(r.width*(fill||.8)/w,r.height*(fill||.8)/h);o.scaleX=(o.scaleX||1)*k;o.scaleY=(o.scaleY||1)*k;
  o.set({left:r.left+r.width/2,top:r.top+r.height/2,originX:"center",originY:"center"});o.clipPath=clipFor(a);fc.add(o);fc.setActiveObject(o);fc.requestRenderAll();commit();
  if(!S.meth[a.id]){S.meth[a.id]=defMeth(a.id);methods()}shadowFx();fc.requestRenderAll();
  toast(T("Added to")+" "+T(a.l))}

/* ---------- tool panels ---------- */
const FONTS=[["Instrument Sans","Clean"],["Bebas Neue","Bold block"],["Playfair Display","Elegant serif"],["Pacifico","Script"],["Permanent Marker","Marker"],["Space Mono","Tech mono"],["Cairo","Arabic modern"],["Amiri","Arabic classic"],["Reem Kufi","Arabic Kufi"],["Lalezar","Arabic display"]];
const TSTY=[["Classic",{}],["Outline",{fill:"rgba(0,0,0,0)",stroke:"#1C1B1A",strokeWidth:2}],["Shadow",{shadow:"3px 3px 0 rgba(0,0,0,0.35)"}],["Varsity",{stroke:"#FFFFFF",strokeWidth:3,paintFirst:"stroke",fontFamily:"Bebas Neue"}],["Neon",{fill:"#FF4D2E",shadow:"0 0 12px rgba(255,77,46,0.9)"}],["Stamp",{fontFamily:"Space Mono",fontWeight:"bold",charSpacing:200}],["Script",{fontFamily:"Pacifico"}],["Luxury",{fontFamily:"Playfair Display",charSpacing:300,fill:"#B8902F"}]];
const IDEAS=["Made in Egypt","Est. 2026","Team spirit","Good vibes only","Stay humble, hustle hard","Family reunion","Cairo nights","يلا بينا","أهل الخير","Dream big"];
let tcol="",tfont="Instrument Sans",tsty=0;
function autoCol(){const x=it();if(!x)return "#1C1B1A";const c=(canRecolour(x)?S.col:x.v.front[5])||"#FFFFFF";const v=c.match(/\w\w/g).map(h=>parseInt(h,16));return (v[0]*.3+v[1]*.59+v[2]*.11)<120?"#FFFFFF":"#1C1B1A"}
function panel(){const k=S.tool||"text",p=$("#sv-panel");const a=areaById(S.area);
  const head=(t,s)=>`<h2>${esc(T(t))}</h2><p class="sv-into">${esc(T("Adds to:"))} <b>${esc(T(a.l))}</b>${s?" · "+esc(T(s)):""}</p>`;
  if(k==="text"){p.innerHTML=head("Text")+`<label class="sv-lab" for="sv-tx">${esc(T("Your text"))}</label><textarea id="sv-tx" rows="2" placeholder="${esc(T("Type any sentence, in English or Arabic"))}"></textarea>
    <p class="sv-lab">${esc(T("Font"))}</p><div class="sv-fonts">${FONTS.map(([f,l])=>`<button type="button" data-font="${f}" class="${tfont===f?"on":""}" style="font-family:'${f}'" aria-pressed="${tfont===f}">${esc(T(l))}</button>`).join("")}</div>
    <p class="sv-lab">${esc(T("Style"))}</p><div class="sv-tsty">${TSTY.map(([n],i)=>`<button type="button" data-tsty="${i}" class="${tsty===i?"on":""}" aria-pressed="${tsty===i}">${esc(T(n))}</button>`).join("")}</div>
    <p class="sv-lab">${esc(T("Colour"))}</p>${swatches("tcol",tcol||autoCol())}
    <button type="button" class="sv-btn wide" data-act="addtext">${esc(T("Add text"))}</button>
    <p class="sv-lab">${esc(T("Need an idea?"))}</p><div class="sv-chips">${IDEAS.map(i=>`<button type="button" data-idea="${esc(i)}">${esc(i)}</button>`).join("")}</div>`}
  else if(k==="names"){p.innerHTML=head("Names","A personal name in a ready style")+`<label class="sv-lab" for="sv-nm">${esc(T("Name"))}</label><input id="sv-nm" type="text" maxlength="24" placeholder="${esc(T("e.g. Laila or ليلى"))}">
    <p class="sv-lab">${esc(T("Click a style to add the name"))}</p><div class="sv-nstyles">${NST.map((s,i)=>`<button type="button" data-nst="${i}"><span style="font-family:'${s.f}';color:${s.c}">${esc(s.demo)}</span><small>${esc(T(s.n))}</small></button>`).join("")}</div>
    <p class="sv-note">${esc(T("Team order? Add a list of names at the Sizes step. We print each name on its own piece."))}</p>`}
  else if(k==="gfx"){const cats=[...new Set((window.PT_GFX||[]).map(g=>g[1]))];const cur=S.gcat&&cats.includes(S.gcat)?S.gcat:cats[0];
    p.innerHTML=head("Graphics","Click a graphic to add it")+`<div class="sv-chips sv-gcats">${cats.map(c=>`<button type="button" data-gcat="${esc(c)}" class="${c===cur?"on":""}" aria-pressed="${c===cur}">${esc(T(c))}</button>`).join("")}</div><div class="sv-gfx">${(window.PT_GFX||[]).filter(g=>g[1]===cur).map(g=>`<button type="button" data-gfx="${g[0]}" aria-label="${esc(T(g[1]))}"><img alt="" src="${(window.PT_GT||{})[g[0]]||""}" width="88" height="88" loading="lazy"></button>`).join("")}</div>`}
  else if(k==="pat"){const r=rules(it());const pats=(window.PT_GFX||[]).filter(g=>/pattern/i.test(g[1]));
    p.innerHTML=head("All-over print","A pattern over the whole product")+(r.aop&&canRecolour(it())?`<div class="sv-gfx">${pats.map(g=>`<button type="button" data-pat="${g[0]}" class="${S.aop&&S.aop.id===g[0]?"on":""}" aria-pressed="${!!(S.aop&&S.aop.id===g[0])}"><img alt="" src="${(window.PT_GT||{})[g[0]]||""}" width="88" height="88" loading="lazy"></button>`).join("")}</div>
     <label class="sv-lab" for="sv-ps">${esc(T("Pattern size"))}</label><input type="range" id="sv-ps" min="0.08" max="0.6" step="0.02" value="${S.aop?S.aop.scale:.22}">
     <div class="sv-row"><button type="button" class="sv-btn ghost" data-act="aopoff" ${S.aop?"":"disabled"}>${esc(T("Remove all-over print"))}</button><button type="button" class="sv-btn ghost" data-act="patarea">${esc(T("Use as a patch in this area"))}</button></div>
     <p class="sv-note">${esc(T("All-over print is made by sublimation on white polyester. We switch the fabric for you."))}</p>`:`<p class="sv-note">${esc(T(r.aop?"All-over print needs a white template of this product. Choose a white product, or use a pattern as a patch:":"All-over print is not possible on this product. You can still use a pattern inside a print area:"))}</p><div class="sv-gfx">${pats.map(g=>`<button type="button" data-patch="${g[0]}"><img alt="" src="${(window.PT_GT||{})[g[0]]||""}" width="88" height="88" loading="lazy"></button>`).join("")}</div>`)}
  else if(k==="up"){p.innerHTML=head("Upload","Your logo or artwork")+`<label class="sv-drop"><input type="file" id="sv-file" accept="image/png,image/jpeg,image/webp,image/svg+xml"><b>${esc(T("Choose a file"))}</b><small>${esc(T("PNG with a clear background is best. JPG, WebP and SVG work too."))}</small></label>
    <label class="sv-chk"><input type="checkbox" id="sv-rmbg" checked> ${esc(T("Remove a plain background"))}</label><label class="sv-chk"><input type="checkbox" id="sv-rights"> ${esc(T("I own this artwork or have the right to print it"))}</label>
    <p class="sv-note">${esc(T("For a sharp print, use at least 300 dpi at print size. We check every file before printing."))}</p>`}
  else if(k==="tpl"){p.innerHTML=head("Templates","Ready layouts you can edit")+`<div class="sv-tpls">${TPL.map((t,i)=>`<button type="button" data-tpl="${i}"><b>${esc(T(t.n))}</b><small>${esc(T(t.d))}</small></button>`).join("")}</div>`}
  else if(k==="layers"){const objs=fc?fc.getObjects().filter(o=>!o.guide):[];p.innerHTML=head("Layers","On this view")+(objs.length?`<ol class="sv-layers">${objs.map((o,i)=>`<li><button type="button" data-layer="${i}">${esc(o.kind==="text"||o.type==="i-text"?(o.text||"").slice(0,24):T(o.kind==="name"?"Name":o.kind==="gfx"?"Graphic":o.kind==="patch"?"Pattern patch":"Image"))} <small>${esc(T((areaById(o.area)||{}).l||""))}</small></button><button type="button" data-ldel="${i}" aria-label="${esc(T("Delete"))}">×</button></li>`).reverse().join("")}</ol>`:`<p class="sv-note">${esc(T("Nothing on this view yet. Add text, a name or a graphic."))}</p>`)}
  $$(".sv-rail [data-tool]").forEach(b=>{const on=b.dataset.tool===k;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)})}
function swatches(name,cur){const cs=["#1C1B1A","#FFFFFF","#C92A0F","#FF4D2E","#B8902F","#26345E","#2F57B8","#2F5240","#7A2433","#E9C3C0","#D7A532","#6B7550"];return `<div class="sv-sw">${cs.map(c=>`<button type="button" data-${name}="${c}" style="--c:${c}" class="${cur===c?"on":""}" aria-label="${c}" aria-pressed="${cur===c}"></button>`).join("")}<input type="color" data-${name}-own value="${cur}" aria-label="${esc(T("Your own colour"))}"></div>`}
const NST=[{n:"Classic",f:"Instrument Sans",c:"#1C1B1A",demo:"Laila",o:{fontWeight:"bold"}},{n:"Varsity",f:"Bebas Neue",c:"#C92A0F",demo:"LAILA",o:{stroke:"#1C1B1A",strokeWidth:3,paintFirst:"stroke"},up:1},{n:"Script",f:"Pacifico",c:"#1C1B1A",demo:"Laila"},{n:"Luxury",f:"Playfair Display",c:"#B8902F",demo:"LAILA",o:{charSpacing:400},up:1},{n:"Street",f:"Permanent Marker",c:"#1C1B1A",demo:"Laila"},{n:"Arabic Kufi",f:"Reem Kufi",c:"#1C1B1A",demo:"ليلى"},{n:"Arabic classic",f:"Amiri",c:"#1C1B1A",demo:"ليلى"},{n:"Cartouche",f:"Playfair Display",c:"#B8902F",demo:"LAILA",frame:"cartouche",up:1},{n:"Badge",f:"Bebas Neue",c:"#FFFFFF",demo:"LAILA",frame:"badge",up:1}];
const TPL=[{n:"Brand basic",d:"Logo text on the chest, big brand on the back",f:[["lc","BRAND",{fontFamily:"Bebas Neue",fontSize:60}],["bf","BRAND",{fontFamily:"Bebas Neue",fontSize:140}]]},
 {n:"Team kit",d:"Team name on the front, name and number on the back",f:[["ff","TEAM NAME",{fontFamily:"Bebas Neue",fontSize:110,stroke:"#fff",strokeWidth:3,paintFirst:"stroke",fill:"#C92A0F"}],["bu","PLAYER",{fontFamily:"Bebas Neue",fontSize:80}],["bf","10",{fontFamily:"Bebas Neue",fontSize:300}]]},
 {n:"Event",d:"Event name and date",f:[["ff","CAIRO RUN\n2026",{fontFamily:"Bebas Neue",fontSize:120,textAlign:"center"}]]},
 {n:"Staff",d:"Small logo and a role on the back",f:[["lc","LOGO",{fontFamily:"Instrument Sans",fontWeight:"bold",fontSize:50}],["bu","STAFF",{fontFamily:"Bebas Neue",fontSize:90}]]},
 {n:"Arabic quote",d:"A short Arabic phrase",f:[["ff","يلا بينا",{fontFamily:"Lalezar",fontSize:150}]]},
 {n:"Minimal",d:"One small word in the middle",f:[["cc","simple.",{fontFamily:"Playfair Display",fontSize:70}]]}];
function addText(txt,opt){const o=new fabric.IText(txt,Object.assign({fontFamily:tfont,fontSize:80,fill:tcol||autoCol(),textAlign:"center"},TSTY[tsty][1],opt||{}));if(opt&&opt.fill==="#1C1B1A"&&autoCol()==="#FFFFFF")o.set("fill","#FFFFFF");place(o,"text",.85)}
async function addName(i){const nm=($("#sv-nm").value||"").trim();if(!nm){$("#sv-nm").focus();toast(T("Type a name first"));return}const s=NST[i];await fontReady(s.f);
  const t=new fabric.Text(s.up?nm.toUpperCase():nm,Object.assign({fontFamily:s.f,fontSize:90,fill:s.c==='#1C1B1A'?autoCol():s.c},s.o||{}));let o=t;
  if(s.frame){const w=t.width+80,h=t.height+50;const fr=s.frame==="badge"?new fabric.Rect({width:w,height:h,rx:h/2,ry:h/2,fill:"#1C1B1A",originX:"center",originY:"center"}):new fabric.Rect({width:w,height:h,rx:h/2,ry:h/2,fill:"rgba(0,0,0,0)",stroke:"#B8902F",strokeWidth:6,originX:"center",originY:"center"});
    const bar=s.frame==="cartouche"?new fabric.Rect({width:10,height:h,fill:"#B8902F",left:w/2+12,originX:"center",originY:"center"}):null;t.set({originX:"center",originY:"center"});o=new fabric.Group(bar?[fr,bar,t]:[fr,t])}
  place(o,"name",.8)}
function fontReady(f){return document.fonts&&document.fonts.load?document.fonts.load("40px '"+f+"'").catch(()=>{}):Promise.resolve()}
async function addGfx(id){let src=(window.PT_GF||{})[id];if(!src){const g=(window.PT_GFX||[]).find(x=>x[0]===id);if(g){await loadScript("gfx/"+gfxFile(g[1])+".js");src=(window.PT_GF||{})[id]}}if(!src)src=(window.PT_GT||{})[id];if(!src)return;
  fabric.Image.fromURL(src,o=>{if(!o)return;o.srcW=o.width;place(o,"gfx",.75)},{crossOrigin:"anonymous"})}
function gfxFile(cat){return ({"Anime":"anime","Arabic words":"arabic-words","Badges":"badges","Egypt pop":"egypt-pop","English words":"english-words","Graffiti":"graffiti","Icons":"icons","Minimal":"minimal","Patterns":"patterns","Retro":"retro","Varsity":"varsity","Y2K":"y2k"})[cat]||cat.toLowerCase().replace(/\s+/g,"-")}
async function patSrc(id){let s=(window.PT_GF||{})[id];if(!s){await loadScript("gfx/patterns.js");s=(window.PT_GF||{})[id]}return s||(window.PT_GT||{})[id]}
async function setAop(id){const src=await patSrc(id);S.aop={id,src,scale:+(($("#sv-ps")||{}).value||.22)};if(rules(it()).mat==="tee")S.mat="polyester";save();paintProduct();panel();priceChip();toast(T("All-over print applied"))}
async function patch(id){const src=await patSrc(id);const a=areaById(S.area),r=areaRect(a);fabric.Image.fromURL(src,pi=>{const rect=new fabric.Rect({width:r.width/ (fc.getZoom()?1:1),height:r.height,fill:new fabric.Pattern({source:pi.getElement(),repeat:"repeat"})});place(rect,"patch",1)})}
function upload(file){if(!file)return;if(!$("#sv-rights").checked){toast(T("Please tick the box to confirm you have the right to print this artwork"));$("#sv-rights").focus();return}
  const rd=new FileReader();rd.onload=()=>{const src=rd.result;const im=new Image();im.onload=()=>{let out=src;if($("#sv-rmbg").checked&&!/svg/.test(file.type)){const c=document.createElement("canvas");c.width=im.width;c.height=im.height;const g=c.getContext("2d");g.drawImage(im,0,0);const d=g.getImageData(0,0,c.width,c.height),p=d.data;const k=[p[0],p[1],p[2]];
      if(p[3]>250){for(let i=0;i<p.length;i+=4){const dd=Math.abs(p[i]-k[0])+Math.abs(p[i+1]-k[1])+Math.abs(p[i+2]-k[2]);if(dd<36)p[i+3]=0;else if(dd<70)p[i+3]=Math.round(255*(dd-36)/34)}g.putImageData(d,0,0);out=c.toDataURL("image/png")}}
    fabric.Image.fromURL(out,o=>{o.srcW=im.width;place(o,"image",.8)})};im.src=src};rd.readAsDataURL(file)}
function applyTpl(i){const t=TPL[i];const keep=S.area;t.f.forEach(([aid,txt,o])=>{const a=areaList().find(q=>q.id===aid||q.id==="t"+aid);if(!a)return;S.area=a.id;if(a.v!==curView)setView(a.v);addText(txt,Object.assign({fill:"#1C1B1A"},o))});
  S.area=areaById(keep)?keep:S.area;guides();ainfo();toast(T("Template added. Click any text to edit it."))}
/* selected object panel */
function selPanel(){const el=$("#sv-sel");if(!el)return;const o=fc&&fc.getActiveObject();if(!o||o.guide){el.innerHTML="";quality();return}
  const txt=o.type==="i-text"||o.type==="text";
  el.innerHTML=`<h3>${esc(T("Selected"))}</h3>${txt?`<label class="sv-lab" for="sv-etx">${esc(T("Edit text"))}</label><input id="sv-etx" type="text" value="${esc(o.text)}">${swatches("ocol",o.fill)}`:""}
   <div class="sv-row sm"><button type="button" data-o="center">${esc(T("Centre"))}</button><button type="button" data-o="dup">${esc(T("Duplicate"))}</button><button type="button" data-o="up">${esc(T("Bring forward"))}</button><button type="button" data-o="del" class="danger">${esc(T("Delete"))}</button></div>`;quality()}
function quality(){const el=$("#sv-qt");if(!el||!fc)return;const o=fc.getActiveObject();const a=o&&areaById(o.area);if(!o||!a||!(o.type==="image")){el.textContent="";el.className="sv-qual";return}
  const r=areaRect(a);const wcm=o.getScaledWidth()/r.width*a.cm[0];const px=o.srcW||o.width;const dpi=Math.round(px/(wcm/2.54));
  el.className="sv-qual "+(dpi>=250?"ok":dpi>=150?"mid":"low");el.textContent=(dpi>=250?T("Print quality: sharp"):dpi>=150?T("Print quality: good"):T("Print quality: low, use a bigger file"))+" · "+dpi+" dpi"}



const RAISED={"embroidery":[.4,2,1],"puff-embroidery":[.5,5,3],"puff-print":[.4,4,2],"rubber-patch":[.35,3,2],"chenille-patch":[.35,4,2],"woven-patch":[.25,2,1]};
function shadowFx(){if(!fc)return;fc.getObjects().forEach(o=>{if(o.guide||!o.area)return;const m=S.meth[o.area]||defMeth(o.area),r=RAISED[m];o.set("shadow",r?new fabric.Shadow({color:"rgba(0,0,0,"+r[0]+")",blur:r[1],offsetX:r[2],offsetY:r[2]}):null)})}
/* ---------- decoration preview: each area shows its method (stitches, puff, foil, patch...) ---------- */
const fxCache={};
function fxTile(k){if(fxCache[k])return fxCache[k];const c=document.createElement("canvas"),N=k==="noise"?64:8;c.width=c.height=N;const g=c.getContext("2d");
  if(k==="stitch"){g.fillStyle="rgba(0,0,0,.42)";g.fillRect(0,0,N,N);g.strokeStyle="rgba(255,255,255,.75)";g.lineWidth=2.4;g.beginPath();for(let i=-N;i<=N*2;i+=4){g.moveTo(i,0);g.lineTo(i+N,N)}g.stroke()}
  else if(k==="weave"){g.fillStyle="rgba(255,255,255,.18)";for(let y=0;y<N;y+=2)g.fillRect(0,y,N,1)}
  else if(k==="rib"){g.fillStyle="rgba(0,0,0,.25)";for(let x=0;x<N;x+=3)g.fillRect(x,0,1,N)}
  else if(k==="noise"){const d=g.createImageData(N,N),r=rnd(3);for(let i=0;i<N*N;i++){const v=r()*255;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=60}g.putImageData(d,0,0)}
  fxCache[k]=c;return c}
function methodFx(){if(!fc||isNob())return;const ctx=fc.contextContainer,rs=fc.getRetinaScaling?fc.getRetinaScaling():1,vt=fc.viewportTransform;
  const by={};fc.getObjects().forEach(o=>{if(o.guide||!o.area)return;(by[o.area]=by[o.area]||[]).push(o)});
  Object.keys(by).forEach(aid=>{const a=areaById(aid);if(!a||a.v!==curView)return;const m=S.meth[aid]||defMeth(aid);
    const r=areaRect(a),z=vt[0]*rs,X=(r.left*vt[0]+vt[4])*rs,Y=(r.top*vt[3]+vt[5])*rs,W=r.width*z,H=r.height*z;
    let bx=null;by[aid].forEach(o=>{const b=o.getBoundingRect();const q=[b.left*rs,b.top*rs,(b.left+b.width)*rs,(b.top+b.height)*rs];bx=bx?[Math.min(bx[0],q[0]),Math.min(bx[1],q[1]),Math.max(bx[2],q[2]),Math.max(bx[3],q[3])]:q});
    bx=[Math.max(X,bx[0]),Math.max(Y,bx[1]),Math.min(X+W,bx[2]),Math.min(Y+H,bx[3])];
    ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.beginPath();ctx.rect(X,Y,W,H);ctx.clip();
    const atop=(fill,alpha)=>{ctx.globalCompositeOperation="source-atop";ctx.globalAlpha=alpha==null?1:alpha;ctx.fillStyle=fill;ctx.fillRect(X,Y,W,H);ctx.globalAlpha=1};
    const pat=k=>ctx.createPattern(fxTile(k),"repeat");
    const lin=(stops)=>{const gr=ctx.createLinearGradient(bx[0],bx[1],bx[2],bx[3]);stops.forEach(([o,c])=>gr.addColorStop(o,c));return gr};
    const badge=(fill,stroke,dash,rad)=>{const p=Math.max(6,(bx[3]-bx[1])*.12);ctx.globalCompositeOperation="destination-over";ctx.beginPath();const x0=bx[0]-p,y0=bx[1]-p,w=bx[2]-bx[0]+2*p,h=bx[3]-bx[1]+2*p,rr=rad*Math.min(w,h);
      ctx.moveTo(x0+rr,y0);ctx.arcTo(x0+w,y0,x0+w,y0+h,rr);ctx.arcTo(x0+w,y0+h,x0,y0+h,rr);ctx.arcTo(x0,y0+h,x0,y0,rr);ctx.arcTo(x0,y0,x0+w,y0,rr);ctx.closePath();
      ctx.shadowColor="rgba(0,0,0,.28)";ctx.shadowBlur=6*rs;ctx.shadowOffsetY=2*rs;ctx.fillStyle=fill;ctx.fill();ctx.shadowColor="transparent";
      ctx.globalCompositeOperation="source-over";ctx.lineWidth=Math.max(2,p*.25);ctx.strokeStyle=stroke;ctx.setLineDash(dash?[p*.5,p*.35]:[]);ctx.beginPath();const i=p*.35;ctx.rect(x0+i,y0+i,w-2*i,h-2*i);if(rad<.2)ctx.stroke();else{ctx.beginPath();ctx.moveTo(x0+i+rr,y0+i);ctx.arcTo(x0+w-i,y0+i,x0+w-i,y0+h-i,rr);ctx.arcTo(x0+w-i,y0+h-i,x0+i,y0+h-i,rr);ctx.arcTo(x0+i,y0+h-i,x0+i,y0+i,rr);ctx.arcTo(x0+i,y0+i,x0+w-i,y0+i,rr);ctx.closePath();ctx.stroke()}ctx.setLineDash([])};
    switch(m){
      case"embroidery":atop(pat("stitch"));break;
      case"puff-embroidery":atop(pat("stitch"));atop(lin([[0,"rgba(255,255,255,.45)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(0,0,0,.35)"]]));break;
      case"puff-print":atop(lin([[0,"rgba(255,255,255,.5)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(0,0,0,.3)"]]));atop(pat("noise"),.6);break;
      case"foil":atop(lin([[0,"#8A6A1F"],[.3,"#F6E3A1"],[.5,"#B8902F"],[.72,"#FFF3C4"],[1,"#8A6A1F"]]));break;
      case"discharge":atop("rgba(255,255,255,.38)");atop(pat("noise"));break;
      case"dtg":atop(pat("noise"),.9);break;
      case"dtf":case"vinyl":case"spot-uv":atop(lin([[0,"rgba(255,255,255,0)"],[.45,"rgba(255,255,255,.4)"],[.55,"rgba(255,255,255,0)"],[1,"rgba(255,255,255,0)"]]));break;
      case"woven-patch":atop(pat("weave"));badge("#F4F0E6","#5B5650",true,.12);break;
      case"rubber-patch":atop(lin([[0,"rgba(255,255,255,.3)"],[1,"rgba(0,0,0,.25)"]]));badge("#2A2B2E","#121314",false,.3);break;
      case"chenille-patch":atop(pat("noise"));atop(pat("stitch"),.5);badge("#F2EBDD","#B8902F",true,.3);break;
      case"leather-patch":atop("rgba(60,34,16,.85)");badge("#A0703F","#6E4A27",true,.18);break;
      case"laser":atop("rgba(58,58,58,.88)");break;
      case"debossing":atop("rgba(0,0,0,.45)");break;
      case"embossing":atop(lin([[0,"rgba(255,255,255,.55)"],[1,"rgba(0,0,0,.25)"]]));break;
      case"knit-in":case"jacquard":atop(pat("rib"));break}
    ctx.restore()})}
/* ---------- step 4: labels & packaging ---------- */
/* packaging that really fits the product: luxury boxes only for gift-type garments, bulk packing for uniforms */
function packsFor(x){const r=rules(x),n=(x.n+" "+P[S.pid].sub).toLowerCase();let k=r.pack;
  if(P[S.pid].cat==="Uniforms & workwear"||/uniform|workwear|scrub|coverall|overall|lab coat|chef|security|hi-vis|safety/.test(n))return C.PK.uniform;
  if(k==="apparel-premium"&&!/abaya|kaftan|caftan|jalabiya|jellaba|djellaba|bisht|thobe|kandura|dishdasha|evening|dress|takchita|gown/.test(n))k="apparel";
  return C.PK[k]||C.PK.carton}
function rLabels(){const x=it(),r=rules(x),v=$("#sv-v3"),L=S.lab,packs=packsFor(x);if(!packs.find(q=>q.id===S.pack)&&packs[0]){S.pack=packs[0].id;save()}
  const fab=(C.MAT[r.mat]||[]).find(m=>m.id===S.mat);
  v.innerHTML=`<div class="sv-lp">${r.lab?`<section><h2>${esc(T("Your brand label"))}</h2><div class="sv-cards">${C.LABELS.map(([k,n,a])=>`<button type="button" class="sv-card${L.type===k?" on":""}" data-lab="${k}" aria-pressed="${L.type===k}"><b>${esc(T(n))}</b><small>${esc(T(a))}</small></button>`).join("")}</div>
     ${L.type!=="none"?`<div class="sv-labed"><div class="sv-labform"><label class="sv-lab" for="sv-lb">${esc(T("Brand name"))}</label><input id="sv-lb" type="text" maxlength="22" value="${esc(L.brand)}" placeholder="${esc(T("Your brand"))}"><label class="sv-lab" for="sv-ll">${esc(T("Second line"))}</label><input id="sv-ll" type="text" maxlength="30" value="${esc(L.line)}">
       <p class="sv-lab">${esc(T("Label colour"))}</p>${swatches("lbg",L.bg)}<p class="sv-lab">${esc(T("Text colour"))}</p>${swatches("lfg",L.fg)}</div>
       <div class="sv-labprev"><div class="lab lab-${L.type}" style="--bg:${L.bg};--fg:${L.fg}"><b data-noi18n>${esc(L.brand||T("Your brand"))}</b><small data-noi18n>${esc(L.line)}</small></div><p class="sv-note">${esc(T(L.type==="woven"?"Woven label, about 5 × 2 cm, sewn into the neck.":L.type==="satin"?"Satin label, about 5 × 2 cm, sewn into the neck.":"Printed inside the neck, about 6 × 4 cm."))}</p></div></div>`:""}
     <h2>${esc(T("Hang tag"))}</h2><label class="sv-chk"><input type="checkbox" id="sv-tag" ${L.tag?"checked":""}> ${esc(T("Add a hang tag"))}</label>
     ${L.tag?`<div class="sv-labed"><div class="sv-labform"><label class="sv-lab" for="sv-tt">${esc(T("Tag text"))}</label><input id="sv-tt" type="text" maxlength="40" value="${esc(L.tagText)}" placeholder="${esc(T("e.g. Thank you for choosing us"))}"><p class="sv-lab">${esc(T("Tag colour"))}</p>${swatches("tbg",L.tagBg)}<label class="sv-chk"><input type="checkbox" id="sv-qr" ${L.qr?"checked":""}> ${esc(T("Add a QR code to your shop"))}</label></div>
       <div class="sv-labprev"><div class="tag" style="--bg:${L.tagBg};--fg:${L.tagFg}"><i></i><b data-noi18n>${esc(L.brand||T("Your brand"))}</b><small data-noi18n>${esc(L.tagText)}</small>${L.qr?`<span class="qr" aria-label="QR"></span>`:""}</div></div></div>`:""}
     <h2>${esc(T("Care label"))}</h2><div class="sv-care"><div class="care"><b>${esc(T(fab?fab.c:""))}</b><span>${esc(T("Made in Egypt"))}</span>${["Machine wash at 30°C","Do not bleach","Tumble dry low","Iron on medium heat"].map(c=>`<span>${esc(T(c))}</span>`).join("")}</div><p class="sv-note">${esc(T("Made for you from the fabric you chose. Required by law, included free."))}</p></div></section>`:""}
    <section><h2>${esc(T("Packaging"))}</h2><p class="sv-note">${esc(T("Only packaging that suits this product is shown."))}</p><div class="sv-packs">${packs.map(p=>`<button type="button" class="sv-pack${S.pack===p.id?" on":""}" data-pack="${p.id}" aria-pressed="${S.pack===p.id}"><img alt="" data-pk="${esc(p.ph)}" width="160" height="160"><b>${esc(T(p.n))}</b><small>${esc(T(p.a))}</small></button>`).join("")}</div></section></div>`;
  Promise.all(["Packaging & printing","Clothing","Bags, caps & accessories"].map(loadThumbs)).then(()=>$$("img[data-pk]").forEach(im=>{const s=photoKey(im.dataset.pk);if(s)im.src=s}))}

/* ---------- step 5: sizes & quantity ---------- */
function sizeGrid(){const sz=sizeSet(it());return `<div class="sv-szt" role="group" aria-label="${esc(T("Pieces per size"))}">${sz.map(s=>`<div class="sv-szr"><span class="sv-szn" data-noi18n>${esc(T(s))}</span><button type="button" class="sv-step" data-qd="${esc(s)}" aria-label="${esc(T("Fewer"))} ${esc(T(s))}">−</button><input type="number" min="0" max="100000" inputmode="numeric" data-size="${esc(s)}" value="${S.sizes[s]||""}" placeholder="0" aria-label="${esc(T("Pieces in size"))} ${esc(T(s))}"><button type="button" class="sv-step" data-qu="${esc(s)}" aria-label="${esc(T("More"))} ${esc(T(s))}">+</button></div>`).join("")}</div>
   <p class="sv-total">${esc(T("Total pieces"))}: <b class="sv-tq" data-noi18n>${totalQty()}</b></p>`}
function rSizes(){const x=it(),v=$("#sv-v4");const top=rules(x).lab&&rules(x).size==="adult";const one=sizeSet(x).length===1;
  v.innerHTML=`<div class="sv-two"><div><h2>${esc(T(one?"How many pieces do you need?":"How many pieces in each size?"))}</h2><p class="sv-note">${esc(T(one?"Type the number of pieces, or use the + and − buttons.":"Type the number of pieces for each size, or use the + and − buttons. Leave a size at 0 if you do not need it."))} ${esc(T("Order from 1 piece. The more you order, the lower the price per piece."))}</p>
   ${sizeGrid()}
   ${top?`<h2>${esc(T("Team names (optional)"))}</h2><label class="sv-lab" for="sv-names">${esc(T("One per line: name, number, size"))}</label><textarea id="sv-names" rows="5" placeholder="Laila, 7, M&#10;Omar, 10, L">${esc(S.names)}</textarea>`:""}</div>
   <div class="sv-pricecard" id="sv-pcard"></div></div>`;pcardPrice()}
function bumpSize(s,d){S.sizes[s]=Math.max(0,(+S.sizes[s]||0)+d);save();$$("[data-size]").forEach(i=>{if(i.dataset.size===s)i.value=S.sizes[s]||""});qtyChanged()}
function qtyChanged(){$$(".sv-tq").forEach(e=>e.textContent=totalQty());pcardPrice();priceChip()}
function pcardPrice(){const el=$("#sv-pcard");if(!el)return;const q=totalQty();
  el.innerHTML=`<h3>${esc(T("Your price"))}</h3>${q?`<p class="big"><b data-noi18n>${esc(money(unit(q)))}</b> ${esc(T("per piece"))}</p><p>${esc(T("Total for {0} pieces").replace("{0}",q))}: <b data-noi18n>${esc(money(unit(q)*q))}</b></p>`:`<p class="sv-note">${esc(T("Enter quantities to see your price."))}</p>`}
   <table><caption>${esc(T("Price per piece by quantity"))}</caption><thead><tr><th>${esc(T("Pieces"))}</th><th>${esc(T("From"))}</th></tr></thead><tbody>${BR.map((b,i)=>`<tr class="${q&&bi(q)===i?"on":""}"><td data-noi18n>${b}+</td><td data-noi18n>${esc(money(unit(b)))}</td></tr>`).join("")}</tbody></table>
   <p class="sv-note">${esc(T("From prices. The final price depends on fabric, quantity and method, and on quotes from up to 5 production partners. You see the final price before you pay."))}</p>`}

/* ---------- step 6: sample or order ---------- */
async function rOrder(){const x=it(),v=$("#sv-v5"),o=S.order,q=totalQty();
  const vs=viewsOf(x).filter(q=>!q[2]);
  v.innerHTML=`<div class="sv-two"><div><h2>${esc(T("Your design"))}</h2><div class="sv-sum">${vs.map(([k,l])=>`<figure><canvas data-sum="${k}" width="300" height="300"></canvas><figcaption>${esc(T(l))}</figcaption></figure>`).join("")}</div>
   <dl class="sv-dl"><dt>${esc(T("Product"))}</dt><dd data-noi18n>${esc(T(x.n))}</dd><dt>${esc(T("Fabric"))}</dt><dd>${esc(T(((C.MAT[rules(x).mat]||[]).find(m=>m.id===S.mat)||{n:"-"}).n))}</dd><dt>${esc(T("Colour"))}</dt><dd>${esc(T(S.colN))}${S.aop?" · "+esc(T("All-over print")):""}</dd>
   <dt>${esc(T("Print areas"))}</dt><dd>${usedAreas().map(a=>esc(T((areaById(a)||{}).l||a))+" ("+esc(T(C.M[S.meth[a]||defMeth(a)][0]))+")").join(window.PT_lang&&PT_lang()==="ar"?"، ":", ")||esc(T("No design yet"))}</dd><dt>${esc(T("Pieces"))}</dt><dd data-noi18n>${o.kind==="sample"?"1":`<span class="sv-tq">${q}</span>`}</dd></dl></div>
   <div><h2>${esc(T("Sample or full order?"))}</h2><div class="sv-cards">
    <button type="button" class="sv-card${o.kind==="sample"?" on":""}" data-ok="sample" aria-pressed="${o.kind==="sample"}"><b>${esc(T("Order a sample first"))}</b><small>${esc(T("One finished piece to check fit, colour and print. Ready in 5 to 14 days. The sample fee is credited to your order."))}</small></button>
    <button type="button" class="sv-card${o.kind==="order"?" on":""}" data-ok="order" aria-pressed="${o.kind==="order"}"><b>${esc(T("Place the full order"))}</b><small>${esc(T("We confirm the final price and timeline with you before production starts."))}</small></button></div>
    ${o.kind==="sample"?`<div class="sv-obox"><label class="sv-lab" for="sv-ssz">${esc(T("Size of your sample piece"))}</label><select id="sv-ssz">${sizeSet(x).map(z=>`<option value="${esc(z)}" ${(o.size||sizeSet(x)[Math.min(2,sizeSet(x).length-1)])===z?"selected":""}>${esc(T(z))}</option>`).join("")}</select><p class="sv-note">${esc(T("One piece, made exactly like your design. After you approve it, you place the full order."))}</p></div>`:`<div class="sv-obox"><h3>${esc(T("How many pieces in each size?"))}</h3>${sizeGrid()}<p class="sv-note">${esc(T("You can change the quantities until we confirm your order."))}</p></div>`}
    <h2>${esc(T("Delivery"))}</h2><div class="sv-cards"><button type="button" class="sv-card${o.where==="egypt"?" on":""}" data-ow="egypt" aria-pressed="${o.where==="egypt"}"><b>${esc(T("Inside Egypt"))}</b><small>${esc(T("1 to 2 days after it is ready."))}</small></button><button type="button" class="sv-card${o.where==="abroad"?" on":""}" data-ow="abroad" aria-pressed="${o.where==="abroad"}"><b>${esc(T("Outside Egypt"))}</b><small>${esc(T("3 to 5 days after it is ready."))}</small></button></div>
    <label class="sv-lab" for="sv-notes">${esc(T("Notes for our team (optional)"))}</label><textarea id="sv-notes" rows="3">${esc(o.notes)}</textarea>
    <div class="sv-row"><button type="button" class="sv-btn ghost" data-act="keep">${esc(T("Save to My Designs"))}</button><button type="button" class="sv-btn" data-act="send">${esc(T("Send my design"))}</button></div></div></div>`;
  await loadImgs(S.pid);
  for(const [k] of vs){const c=$(`canvas[data-sum="${k}"]`);if(!c)continue;const g=c.getContext("2d");const pc=await productCanvas(k,300);g.drawImage(pc,0,0);
    const arr=S.design[k]||[];if(arr.length){const off=new fabric.StaticCanvas(null,{width:SZ,height:SZ});await new Promise(r=>fabric.util.enlivenObjects(arr,objs=>{objs.forEach(o=>{const a=areaById(o.area);if(a)o.clipPath=clipFor(a);off.add(o)});off.renderAll();r()}));g.drawImage(off.lowerCanvasEl,0,0,300,300)}}}

/* ---------- My Designs ---------- */
function lib(){try{return JSON.parse(localStorage.getItem(LIB)||"[]")}catch(e){return []}}
function keep(){const l=lib();const i=l.findIndex(d=>d.id===S.id);S.id=S.id||("d"+Date.now());S.saved=new Date().toISOString().slice(0,10);const e=JSON.parse(JSON.stringify(S));if(i>=0)l[i]=e;else l.unshift(e);try{localStorage.setItem(LIB,JSON.stringify(l.slice(0,30)))}catch(err){toast(T("Your browser storage is full. Delete an old design first."));return}toast(T("Saved to My Designs"))}
function openLib(){const d=$("#sv-lib"),l=lib();d.innerHTML=`<div class="sv-libin"><h2>${esc(T("My Designs"))}</h2>${l.length?`<ul>${l.map((x,i)=>`<li><button type="button" data-open="${i}"><b data-noi18n>${esc(P[x.pid]?T(P[x.pid].it.n):"")}</b><small data-noi18n>${esc(x.saved||"")}</small></button><button type="button" data-ldelx="${i}" aria-label="${esc(T("Delete"))}">×</button></li>`).join("")}</ul>`:`<p>${esc(T("No saved designs yet. Use Save to My Designs at the last step."))}</p>`}<div class="sv-row"><button type="button" class="sv-btn ghost" data-act="newd">${esc(T("Start a new design"))}</button><button type="button" class="sv-btn" data-act="closelib">${esc(T("Close"))}</button></div></div>`;d.showModal()}

/* ---------- render ---------- */
function render(){steps();foot();priceChip();document.body.classList.toggle("sv-in",S.step>0);
  $$(".sv-view").forEach(v=>v.hidden=+v.dataset.v!==S.step);
  [rProduct,rFabric,rDesign,rLabels,rSizes,rOrder][S.step]();syncHist();if(preName){const a=$("#sv-nm");if(a&&!a.value)a.value=preName;const t=$("#sv-tx");if(t&&!t.value)t.value=preName}}

/* ---------- events ---------- */
document.addEventListener("click",e=>{const t=e.target.closest("button,[data-nav]");if(!t)return;const d=t.dataset;
  if(d.go!=null){go(+d.go);return}
  if(d.act){const a=d.act;
    if(a==="next"){if(S.step===5){send();return}if(S.step===0&&!S.pid)return;go(S.step+1)}
    else if(a==="back")uiBack();
    else if(a==="help")helpBox();
    else if(a==="addtext"){const v=($("#sv-tx").value||"").trim();if(!v){$("#sv-tx").focus();toast(T("Type your text first"));return}fontReady(tfont).then(()=>addText(v))}
    else if(a==="undo"){if(hidx>0){hidx--;restore(hist[hidx])}}
    else if(a==="redo"){if(hidx<hist.length-1){hidx++;restore(hist[hidx])}}
    else if(a==="aopoff"){S.aop=null;save();paintProduct();panel();priceChip()}
    else if(a==="patarea"){if(S.aop)patch(S.aop.id)}
    else if(a==="keep")keep();
    else if(a==="send")send();
    else if(a==="closelib")$("#sv-lib").close();
    else if(a==="newd"){$("#sv-lib").close();S=blank();save();render()}
    return}
  if(d.nav){if(d.nav==="home"){S.nav={c:-1,s:-1,q:"",g:""}}else if(d.nav==="cat"){S.nav.s=-1;S.nav.g=""}save();rProduct();return}
  if(d.c!=null&&t.classList.contains("sv-cat")){S.nav={c:+d.c,s:-1,q:"",g:""};save();rProduct();$(".sv-pmain h1").scrollIntoView({block:"start"});return}
  if(d.s!=null&&t.classList.contains("sv-sub")){S.nav.s=+d.s;S.nav.g="";save();rProduct();$(".sv-crumbs").scrollIntoView({block:"start"});return}
  if(d.g!=null&&t.closest(".sv-gf")){S.nav.g=d.g;save();rProduct();return}
  if(d.id){if(S.pid!==d.id){const keepNav=S.nav;S=blank();S.nav=keepNav;S.pid=d.id}save();rProduct();foot();priceChip();steps();if(innerWidth<980)$(".sv-pside").scrollIntoView({behavior:"smooth",block:"start"});return}
  if(d.mat){S.mat=d.mat;save();rFabric();priceChip();return}
  if(d.col){S.col=d.col;S.colN=d.coln;save();$$(".sv-col").forEach(b=>{const on=b.dataset.col===d.col;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});drawFabric();foot();return}
  if(d.tool){S.tool=d.tool;save();panel();return}
  if(d.view){setView(d.view);return}
  if(d.area){setArea(d.area);return}
  if(d.meth){S.meth[S.area]=d.meth;save();methods();priceChip();toast(T("Decoration set:")+" "+T(C.M[d.meth][0]));return}
  if(d.hq){$("#sv-help").dataset.q=d.hq;$$("[data-hq]").forEach(b=>b.classList.toggle("on",b===t));helpPick();return}
  if(d.hd){$("#sv-help").dataset.d=d.hd;$$("[data-hd]").forEach(b=>b.classList.toggle("on",b===t));helpPick();return}
  if(d.font){tfont=d.font;$$("[data-font]").forEach(b=>{b.classList.toggle("on",b===t);b.setAttribute("aria-pressed",b===t)});return}
  if(d.tsty){tsty=+d.tsty;$$("[data-tsty]").forEach(b=>{b.classList.toggle("on",b===t);b.setAttribute("aria-pressed",b===t)});return}
  if(d.tcol){tcol=d.tcol;$$("[data-tcol]").forEach(b=>b.classList.toggle("on",b===t));return}
  if(d.idea){$("#sv-tx").value=d.idea;fontReady(tfont).then(()=>addText(d.idea));return}
  if(d.nst!=null){addName(+d.nst);return}
  if(d.gcat){S.gcat=d.gcat;panel();return}
  if(d.gfx){addGfx(d.gfx);return}
  if(d.pat){setAop(d.pat);return}
  if(d.patch){patch(d.patch);return}
  if(d.tpl!=null){applyTpl(+d.tpl);return}
  if(d.layer!=null){const objs=fc.getObjects().filter(o=>!o.guide);fc.setActiveObject(objs[+d.layer]);fc.requestRenderAll();return}
  if(d.ldel!=null){const objs=fc.getObjects().filter(o=>!o.guide);fc.remove(objs[+d.ldel]);commit();panel();return}
  if(d.o){const o=fc.getActiveObject();if(!o)return;const a=areaById(o.area),r=areaRect(a);
    if(d.o==="del"){fc.remove(o);fc.discardActiveObject();commit()}
    else if(d.o==="center"){o.set({left:r.left+r.width/2,top:r.top+r.height/2,originX:"center",originY:"center"});o.setCoords();commit()}
    else if(d.o==="up"){fc.bringForward(o);commit()}
    else if(d.o==="dup"){o.clone(c=>{c.area=o.area;c.kind=o.kind;c.srcW=o.srcW;c.set({left:o.left+16,top:o.top+16});c.clipPath=clipFor(a);fc.add(c);fc.setActiveObject(c);commit()},["area","kind"])}
    fc.requestRenderAll();selPanel();return}
  if(d.ocol){const o=fc.getActiveObject();if(o){o.set("fill",d.ocol);fc.requestRenderAll();commit();selPanel()}return}
  if(d.lab){S.lab.type=d.lab;save();rLabels();priceChip();return}
  if(d.lbg){S.lab.bg=d.lbg;save();rLabels();return}
  if(d.lfg){S.lab.fg=d.lfg;save();rLabels();return}
  if(d.tbg){S.lab.tagBg=d.tbg;S.lab.tagFg=/^#(F|E|D)/i.test(d.tbg)?"#1C1B1A":"#FFFFFF";save();rLabels();return}
  if(d.pack){S.pack=d.pack;save();$$(".sv-pack").forEach(b=>{const on=b.dataset.pack===d.pack;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});priceChip();return}
  if(d.qu!=null){bumpSize(d.qu,1);return}
  if(d.qd!=null){bumpSize(d.qd,-1);return}
  if(d.ok){S.order.kind=d.ok;save();rOrder();return}
  if(d.ow){S.order.where=d.ow;save();rOrder();return}
  if(d.open!=null){const x=lib()[+d.open];if(x&&P[x.pid]){S=Object.assign(blank(),x);save();$("#sv-lib").close();render()}return}
  if(d.ldelx!=null){const l=lib();l.splice(+d.ldelx,1);localStorage.setItem(LIB,JSON.stringify(l));openLib();return}
  if(t.id==="sv-mine"){openLib();return}
});
document.addEventListener("input",e=>{const t=e.target;
  if(t.id==="sv-q"){S.nav.q=t.value.trim();clearTimeout(t._t);t._t=setTimeout(()=>{save();const pos=t.selectionStart;rProduct();const n=$("#sv-q");n.focus();try{n.setSelectionRange(pos,pos)}catch(err){}},250);return}
  if(t.id==="sv-own"){S.col=t.value.toUpperCase();S.colN="Custom colour";save();drawFabric();return}
  if(t.id==="sv-ps"&&S.aop){S.aop.scale=+t.value;save();paintProduct();return}
  if(t.dataset&&t.dataset.size!=null){S.sizes[t.dataset.size]=Math.max(0,parseInt(t.value||"0",10)||0);save();$$("[data-size]").forEach(i=>{if(i!==t&&i.dataset.size===t.dataset.size)i.value=t.value});qtyChanged();return}
  if(t.id==="sv-names"){S.names=t.value;save();return}
  if(t.id==="sv-notes"){S.order.notes=t.value;save();return}
  if(t.id==="sv-etx"){const o=fc.getActiveObject();if(o){o.set("text",t.value);fc.requestRenderAll();clearTimeout(t._t);t._t=setTimeout(commit,300)}return}
  if(t.hasAttribute&&t.hasAttribute("data-tcol-own")){tcol=t.value;return}
  if(t.hasAttribute&&t.hasAttribute("data-ocol-own")){const o=fc.getActiveObject();if(o){o.set("fill",t.value);fc.requestRenderAll();commit()}return}
  if(t.id==="sv-lb"||t.id==="sv-ll"||t.id==="sv-tt"){if(t.id==="sv-lb")S.lab.brand=t.value;if(t.id==="sv-ll")S.lab.line=t.value;if(t.id==="sv-tt")S.lab.tagText=t.value;save();
    const lp=$(".lab b");if(lp&&t.id==="sv-lb")lp.textContent=t.value||T("Your brand");const ls=$(".lab small");if(ls&&t.id==="sv-ll")ls.textContent=t.value;const tb=$(".tag b");if(tb&&t.id==="sv-lb")tb.textContent=t.value||T("Your brand");const ts=$(".tag small");if(ts&&t.id==="sv-tt")ts.textContent=t.value;return}
  if(t.hasAttribute&&(t.hasAttribute("data-lbg-own")||t.hasAttribute("data-lfg-own")||t.hasAttribute("data-tbg-own"))){if(t.hasAttribute("data-lbg-own"))S.lab.bg=t.value;if(t.hasAttribute("data-lfg-own"))S.lab.fg=t.value;if(t.hasAttribute("data-tbg-own"))S.lab.tagBg=t.value;save();const l=$(".lab");if(l){l.style.setProperty("--bg",S.lab.bg);l.style.setProperty("--fg",S.lab.fg)}const g=$(".tag");if(g)g.style.setProperty("--bg",S.lab.tagBg);return}
});
document.addEventListener("change",e=>{const t=e.target;
  if(t.id==="sv-ssz"){S.order.size=t.value;save();return}
  if(t.id==="sv-file"){upload(t.files[0]);t.value="";return}
  if(t.id==="sv-tag"){S.lab.tag=t.checked;save();rLabels();priceChip();return}
  if(t.id==="sv-qr"){S.lab.qr=t.checked;save();rLabels();return}});
document.addEventListener("keydown",e=>{if(S.step!==2||!fc)return;const o=fc.getActiveObject();if(!o||o.isEditing)return;if(/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;
  if(e.key==="Delete"||e.key==="Backspace"){fc.remove(o);fc.discardActiveObject();commit();e.preventDefault()}
  if((e.ctrlKey||e.metaKey)&&e.key==="z"){e.preventDefault();if(hidx>0){hidx--;restore(hist[hidx])}}});
function send(){if(S.step===2)saveView();if(!usedAreas().length&&!S.aop){toast(T("Your design is empty. Add text, a name or a graphic first."));return}if(S.order.kind==="order"&&!totalQty()){toast(T("Enter how many pieces you need in each size."));const f=$(".sv-obox input");if(f)f.focus();return}if(S.order.kind==="sample"&&!S.order.size){S.order.size=($("#sv-ssz")||{}).value||sizeSet(it())[0];save()}keep();const d=$("#sign");$("#sg-form").hidden=false;$("#sg-done").hidden=true;d.showModal();$("#sg-mail").focus()}
document.addEventListener("submit",e=>{if(e.target.id!=="sg-form")return;e.preventDefault();const m=$("#sg-mail");if(!m.checkValidity()){m.reportValidity();return}$("#sg-form").hidden=true;$("#sg-done").hidden=false;$("#sg-ok").focus()});
document.addEventListener("click",e=>{if(e.target.id==="sg-x")$("#sign").close();if(e.target.id==="sg-ok")$("#sign").close()});
window.addEventListener("pt:lang",()=>{render()});
window.addEventListener("pt:cur",()=>{priceChip();if(S.step===4)pcardPrice()});
window.addEventListener("pt:cimg",paintThumbs);
window.addEventListener("sv:img",()=>{paintSide()});
window.SV2_TEST={S:()=>S,go,count:()=>fc?fc.getObjects().filter(o=>!o.guide).length:0,design:()=>S.design,view:()=>curView,area:()=>S.area};
render();
})();
