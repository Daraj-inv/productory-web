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
add("productory-pack-beauty-",{"46":["tin",5,M([0,44,100,98,3,3],[20,54,80,90],{aop:0,l:"Front of the tin",me:["label","offset"]})],"41":bt("gbottle",12,26,93),"42":bt("gbottle",9,37,90),"44":bt("bottle",18,31,98),"21":bt("stick",13,28,92),"45":bt("gbottle",11,46,97),"47":bt("gbottle",14,31,95),"24":bt("metal",7.5,55,97,{l:"On the base",t:"On the metal base. Never over the joint"}),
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
/* STUDIO 44: real photos took the place of the flat drawings */
R["productory-blan-29"]=Q("leather",15.3,M([0,28,100,100],[16,48,84,88],{x:[[36,28,60,35.5,20]],l:"Front of the tag",t:"On the tag, below the strap. The strap stays plain"}));
R["blank-product-c-pr-17"]=Q("leather",7.2,M([0,0,100,100],[22,26,78,74],{l:"Front of the card holder"}));
R["fitness-accesso-fa-03"]=Q("lid",5.5,M([0,0,100,100],[28,18,72,82],{l:"Along the band",t:"In the middle of the band",me:["screen-print-hard","pad-print"]}));
R["fitness-accesso-fa-07"]=Q("lid",8,{p:[21,11,73,11,100,55,76,99.5,22,99.5,0,55],m:[24,36,76,76],l:"End of the dumbbell",t:"On the flat end",me:["screen-print-hard","pad-print"]});
R["pan-eye-mask"]={b:[13,0,87,100],keep:1};
/* wall art: the frame, the rope and the wooden parts keep their own colour */
Object.entries({"pan-large-canvas":[3.5,2.8,96.5,97],"productory-wall-02":[4.5,3.5,95.5,96.5],"productory-wall-15":[9,6.5,93,94],"productory-wall-11":[8,24,92,100],"productory-wall-12":[0,12.5,100,100],"productory-wall-04":[4.5,3.5,95,96],"productory-wall-17":[8,10,92,97],"packaging-comme-pk-45":[0,3,100,93]}).forEach(([i,b])=>{R[i]={b,c:1,keep:1}});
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
