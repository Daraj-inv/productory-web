/* Design Your Own: categories first, then types, then the products, each shown with a finished design. Products come from the Studio's own list
   (sv2-data.js), so both always show the same. Address: design-your-own.html#c=Clothing&s=Dresses */
(function(){
var S=window.SV2,$=function(s){return document.querySelector(s)},T=function(s){s=AS[s]||s;return window.PT?PT(s):s},AS=window.PT_AS||{},isAr=function(){return !!(window.PT_lang&&PT_lang()==="ar")};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
/* shelves: tools/dyo/tree.js */
/* The shelves of this page. [name, group, line, types]; a type is [name, "Studio shelf|another one", words in the product name, family].
   A fifth entry names products that live on another shelf and show here too, so each category holds every kind of its product.
   Types of one family show as one card in the category, and the card opens to them (T-shirts > Polo shirts > Long polos).
   The first type whose words fit takes the product; a type without words takes what is left of its Studio shelf.
   A new Studio product therefore finds its place by itself. */
var GROUPS=[["wear","Clothing"],["modest","Modest & Gulf wear"],["sport","Sport & swim"],["work","Uniforms"],["bags","Bags & accessories"],["home","Home & living"],["beauty","Beauty, food & hotel"],["gifts","Gifts & tech"],["pack","Packaging & print"]];
var A="T-shirts & polos",B="Shirts & blouses",H="Sweatshirts & hoodies",J="Jackets & coats",N="Jeans & denim",R="Dresses",L="Sleepwear & loungewear",Y="Kids & baby wear",M="Kaftans & modest wear",U="Gulf & traditional wear",C="Hijabs & scarves",G="Yoga, gym & fitness",P="Sportswear",W="Swimwear & burkinis",K="Caps & hats",E="Bedding & pillows",T1="Towels & bathrobes",X="Phone cases & tech accessories",S1="Notebooks & stationery",D1="Drinkware",G1="Gift sets & tech gifts",V="Event giveaways",O="Bottles, jars & tubes",F1="Food service",I="Printing",Z="Corporate & airline";
var TREE=[
["T-shirts","wear","Every T-shirt, with polos, sweatshirts and pullovers.",[["Crew neck T-shirts",A],["V-neck and open neck T-shirts",A,/v-neck|scoop|boat/i],["Long sleeve T-shirts",A,/long sleeve(?!.*(polo|henley))|3\/4/i],["Oversized and boxy T-shirts",A,/oversized|boxy|heavyweight/i],["Long T-shirts",A+"|"+R,/longline|modest long|^(?!skater|polo).*t-shirt dress/i],["Fitted and cropped T-shirts",A,/(fitted|muscle|cropped t|cap sleeve)(?!.*polo)/i],["Sleeveless T-shirts",A,/tank|sleeveless/i],["Henley T-shirts",A,/henley/i],["Raglan and ringer T-shirts",A,/raglan|ringer/i],["Sport T-shirts","",/(?!)/,"",/^(gym t-shirt|quick-dry fitted t-shirt|running t-shirt|kids training t-shirt|long sleeve compression)$/i],["Short sleeve polos",A,/^(?!.*(long sleeve|knit)).*polo/i,"Polo shirts",/^(men's tennis polo|housekeeping polo shirt)$/i],["Long sleeve polos",A,/long sleeve.*polo/i,"Polo shirts"],["Knitted polos",A,/knit.*polo/i,"Polo shirts"],["Long polos",R,/polo/i,"Polo shirts"],["Crewneck sweatshirts",H,null,"Sweatshirts"],["Zip neck and collar sweatshirts",H,/quarter zip|half zip sweat|rugby/i,"Sweatshirts"],["Long sweatshirts",R,/sweatshirt/i,"Sweatshirts"],["Pullovers",H,/jumper|pullover(?! hoodie)/i]]],
["Shirts","wear","Formal, casual, linen and denim shirts.",[["Kids shirts",B,/^kids/i],["Denim shirts",B+"|"+N,/denim shirt|chambray/i],["Linen shirts",B,/linen(?!.*blouse)|cuban|mandarin|grandad/i],["Formal shirts",B,/formal|cuff|oxford|tuxedo|spread|classic fitted|short sleeve fitted/i],["Casual shirts",B,/^(over|half and half|work|flannel|short sleeve|western|oversized|wrap|cropped|sleeveless|safari|modest|tunic|peplum)/i],["Work and uniform shirts","",/(?!)/,"",/^(corporate fitted|women's 3\/4 sleeve work shirt|corporate uniform shirt|short sleeve staff shirt|pilot shirt|waiter service shirt|security shirt|kids school (short|long) sleeve|long sleeve safety shirt|hi vis long sleeve shirt)$/i]]],
["Blouses","wear","Satin, ruffle and puff sleeve blouses.",[["Blouses",B,/blouse/i]]],
["Hoodies","wear","Pullover, zip, oversized and cropped hoodies.",[["Kids hoodies",H,/kids.*hoodie/i],["Zip hoodies",H,/zip hoodie/i],["Oversized and heavyweight hoodies",H,/(oversized|heavyweight|boyfriend).*hoodie/i],["Fitted and cropped hoodies",H,/(cropped|fitted).*hoodie/i],["Sleeveless hoodies",H,/sleeveless.*hoodie/i],["Long hoodies",H+"|"+R,/(modest long hoodie|hoodie dress)/i],["Pullover hoodies",H,/hoodie/i,"",/^performance gym hoodie$/i]]],
["Jackets","wear","Bomber, varsity, puffer, windbreaker and softshell.",[["Bomber and varsity jackets",J,/bomber|varsity|coach/i],["Puffer jackets and vests",J,/puffer/i],["Windbreakers",J,/windbreaker/i],["Softshell and fleece jackets",J,/softshell|fleece/i],["Denim jackets",J+"|"+N,/(denim|jean).*jacket/i],["Casual jackets",J,/(hooded zip|patchwork|asymmetric).*jacket/i],["Sport jackets","",/(?!)/,"",/^(fitted zip gym jacket|light running jacket|track jacket)$/i],["Work jackets","",/(?!)/,"",/^(work jacket|zip work jacket|winter safety jacket|hi vis winter jacket|security jacket|driver jacket|driver chauffeur jacket)$/i]]],
["Coats","wear","Overcoats, trench coats and blazers.",[["Coats and blazers",J,/coat$|overcoat|blazer|long open jacket/i]]],
["Jeans","wear","Straight, slim, relaxed and wide leg jeans.",[["Jeans",N]]],
["Trousers and joggers","wear","Straight and wide leg trousers, and joggers.",[["Straight and wide leg trousers","Trousers & shorts"],["Joggers and track pants","Trousers & shorts",/jogger/i,"",/^(joggers track pants|yoga joggers|lounge pants)$/i],["Work trousers","",/(?!)/,"",/^(work|security) trousers$/i]]],
["Shorts","wear","Casual and sport shorts.",[["Casual shorts","Trousers & shorts|"+N,/shorts/i],["Sport shorts","",/(?!)/,"",/^(training shorts|biker shorts|men's tennis shorts)$/i]]],
["Skirts","wear","Denim and tennis skirts.",[["Skirts","Trousers & shorts|"+N,/skirt/i,"",/^women's tennis skirt$/i]]],
["Dresses","wear","From casual dresses to evening gowns.",[["Evening and party dresses",R,/evening|gown|cocktail|bridesmaid|party|corset/i],["Modest dresses",R,/modest/i,"",/^long maxi dress$/i],["Maxi dresses",R,/maxi/i],["Mini dresses",R,/mini|babydoll|skater/i],["Midi dresses",R,/midi|tea|wrap|slip|shirt dress|pinafore/i],["Casual dresses",R],["Girls dresses",R,/^girls/i,"",/^girls (cotton|smocked|long modest|occasion) dress$/i]]],
["Pyjamas & nightwear","wear","Pyjama sets, nightgowns, robes and lounge sets.",[["Kids pyjamas",L,/kids/i],["Nightgowns and robes",L,/nightgown|robe/i],["Eye masks",L,/eye mask/i],["Pyjama tops, shorts and trousers",L,/camisole|pyjama (shorts|trousers)/i],["Lounge sets",L,/lounge|jersey|hooded|fleece/i],["Pyjama sets",L]]],
["Baby wear","wear","Bodysuits, sleepsuits, sets and accessories.",[["Bodysuits and sleepsuits",Y,/bodysuit|sleepsuit|romper/i],["Baby sets and accessories",Y,/baby|swaddle/i]]],
["Kids wear","wear","Dresses, sets and leggings.",[["Girls dresses",Y,/dress/i],["Kids sets and bottoms",Y]]],
["Socks & slippers","wear","Ankle, crew, sport and winter socks.",[["Kids socks","Socks",/kids|baby|school/i],["Women's socks","Socks",/^women/i],["Sport and grip socks","Socks",/sport|grip|hiking|compression|tube|toe/i],["Slippers","Footwear"],["Everyday socks","Socks"]]],

["Abayas","modest","Open, closed, belted, butterfly and embroidered.",[["Closed abayas","Abayas",/closed|kaftan|pleated|plisse/i],["Belted and wrap abayas","Abayas",/belted|wrap|trench|blazer/i],["Butterfly and kimono abayas","Abayas",/butterfly|kimono|cape|oversized|wide/i],["Inner dresses and shaylas","Abayas|"+U,/inner dress|shayla/i],["Open abayas","Abayas"],["Girls abayas",U,/girls abaya/i]]],
["Kaftans & jalabiyas","modest","Moroccan kaftans, takchitas, jalabiyas and tunics.",[["Moroccan kaftans and takchitas",M,/moroccan|takchita|ramadan/i],["Prayer dresses",M+"|"+U,/prayer/i],["Modest sets and tunics",M,/set|tunic|sarouel|maxi/i],["Kaftans and jalabiyas",M]]],
["Thobes & men's wear","modest","Gulf thobes, kanduras, djellabas and galabeyas.",[["Gulf thobes",U,/thobe|kandura|dishdasha/i],["Djellabas and galabeyas",U]]],
["Hijabs & scarves","modest","Everyday, instant and sports hijabs, caps and scarves.",[["Under caps",C,/under cap/i],["Instant hijabs",C,/instant|amira|khimar|turban|sports|niqab|prayer|volumizing/i],["Scarves and wraps",C+"|"+K,/scarf|pashmina|^bandana$/i],["Everyday hijabs",C],["Swim hijabs and shaylas","",/(?!)/,"",/^(swim (hijab|turban)|sheer shayla)$/i]]],

["Gym & yoga wear","sport","Leggings, tops, shorts and training layers.",[["Leggings and yoga pants",G,/legging|pants|tights|jogger/i],["Gym shorts",G,/short(s)?$/i],["Gym jackets and hoodies",G,/jacket|hoodie|zip/i],["Gym tops",G]]],
["Team sportswear","sport","Football, basketball, tennis, running and cycling.",[["Football",P,/football|goalkeeper/i],["Basketball, volleyball and handball",P,/basketball|volleyball|handball/i],["Tennis and padel",P+"|"+R,/tennis|padel/i],["Tracksuits and joggers",P,/track|jogger/i],["Running, cycling and training",P]]],
["Swimwear","sport","Swimsuits, bikinis, burkinis and swim shorts.",[["Swimsuits",W,/^(?!.*2 piece).*swimsuit|halter|rash guard|swim dress$|kids swim/i],["Bikinis",W,/bikini(?!.*burkini)|tankini|2 piece swimsuit/i],["Classic and sport burkinis",W,null,"Burkinis"],["Printed burkinis",W,/marble|colour block|botanical|gradient|mosaic|piping/i,"Burkinis"],["Skirt and belted burkinis",W,/burkini.*(skirt|belt)|(belt|wrap|pleated|ruffle|kaftan|tunic|asymmetric|swim dress).*burkini|long swim skirt/i,"Burkinis"],["Swim hijabs and turbans",W,/^swim (hijab|turban)/i,"Burkinis"],["Men's swimwear",W,/^men's/i]]],
["Fitness accessories","sport","Yoga mats, bands, rollers and headbands.",[["Mats and training gear","Fitness accessories"]]],

["Hotel uniforms","work","Reception, housekeeping, spa and concierge.",[["Reception and concierge","Hotel",/reception|waistcoat|bellboy|supervisor|spa/i],["Housekeeping","Hotel"]]],
["Restaurant & kitchen uniforms","work","Chef jackets, aprons, hats and waiters.",[["Chef wear","Restaurant & kitchen",/chef/i],["Aprons","Restaurant & kitchen",/apron/i,"",/^(housekeeping (waist|bib) apron|shop apron)$/i],["Waiters","Restaurant & kitchen"]]],
["Corporate wear","work","Suits, blazers, shirts, ties and scarves.",[["Suits and blazers",Z,/suit|blazer|waistcoat|skirt set/i],["Work shirts",Z,/shirt|fitted/i],["Ties and scarves",Z]]],
["Medical uniforms","work","Scrubs, lab coats and patient gowns.",[["Scrubs","Healthcare",/scrub/i],["Lab coats, gowns and caps","Healthcare"]]],
["School uniforms","work","Shirts, blazers, vests and pinafores.",[["School uniforms","School"]]],
["Security & service uniforms","work","Security, drivers, shops and cleaning teams.",[["Security","Security, retail & service",/security/i],["Drivers, shops and cleaning","Security, retail & service"]]],
["Workwear & safety","work","Coveralls, work jackets and hi-vis.",[["Hi-vis and safety","Workwear & safety",/hi vis|safety/i],["Coveralls and workwear","Workwear & safety"]]],

["Caps","bags","Baseball, snapback, trucker, sport and kids caps.",[["Kids caps",K,/kids|toddler/i],["Snapback, trucker and camp caps",K,/snapback|trucker|five panel|rope|foldable/i],["Sport caps",K,/perforated|golf|sports|tennis|visor|fishing/i],["Baseball caps",K,/baseball|dad cap/i]]],
["Hats & beanies","bags","Beanies, bucket hats, sun hats and berets.",[["Beanies and winter hats",K,/beanie|trapper|gaiter/i],["Bucket and sun hats",K,/bucket|sun hat|straw|desert/i],["Berets, fedoras and flat caps",K]]],
["Bags","bags","Totes, handbags, laptop, sport and gift bags.",[["Tote bags","Bags",/tote/i],["Handbags","Bags",/clutch|hobo|women|handle|sling/i],["Laptop and work bags","Bags",/messenger|briefcase|laptop|document|conference|pencil/i],["Travel and sport bags","Bags",/duffel|weekender|shoe|garment|gym|lunch|belt/i],["Cosmetic pouches","Bags",/(cosmetic|zip).*pouch$/i],["Shopping and gift bags","Bags"]]],

["Bedding","home","Sheets, duvet covers, pillows and protectors.",[["Pillows and pillowcases",E,/pillow/i],["Duvets and duvet covers",E,/duvet/i],["Sheets and bedding sets",E,/sheet|set$/i],["Protectors, toppers and skirts",E+"|Blankets & throws",/protector|topper|bed skirt/i],["Baby bedding","Baby bedding"]]],
["Towels","home","Bath, hand, beach and kitchen towels.",[["Beach and kitchen towels",T1,/beach|kitchen/i],["Bath towels",T1,/towel|mat/i]]],
["Bathrobes","home","Waffle and terry robes.",[["Bathrobes",T1,/robe/i,"",/^(bathrobe|kids hooded bathrobe)$/i]]],
["Blankets & throws","home","Fleece, sherpa, knit, quilt and travel blankets.",[["Fleece and sherpa blankets","Blankets & throws",/fleece|sherpa|raschel|hoodie|heated|weighted/i],["Knit and woven throws","Blankets & throws",/knit|throw|wool|waffle|muslin/i],["Quilts, travel and picnic","Blankets & throws"],["Baby blankets","",/(?!)/,"",/^(baby knit blanket|muslin swaddle blanket|flannel receiving blanket|swaddle blanket|hooded baby towel blanket)$/i]]],
["Cushions, curtains & table linen","home","Cushion covers, curtains and napkins.",[["Cushions and curtains","Cushions & curtains"],["Table linen","Table & kitchen linen"]]],
["Wall art","home","Canvas, posters, framed prints and wall decor.",[["Canvas",    "Wall art & prints",/canvas/i],["Posters and framed prints","Wall art & prints",/poster|gallery|acrylic|aluminium|birch/i],["Tapestries, stickers and signs","Wall art & prints"]]],

["Skincare, haircare & grooming","beauty","Soap, wax, beard oil and masks.",[["Skin and hair care","Skin, hair & body care"],["Men's grooming","Men's grooming"]]],
["Perfume & oud","beauty","Perfume, oud oil, bakhoor and mists.",[["Perfume and oud","Fragrance"]]],
["Makeup","beauty","Lips, eyes, face and nails.",[["Lips","Makeup",/lip/i],["Eyes","Makeup",/eye|mascara/i],["Face, nails and brushes","Makeup"]]],
["Food & drinks","beauty","Coffee, tea, sweets, honey, spices and drinks.",[["Coffee and tea","Coffee & tea"],["Sweets, dates and nuts","Snacks & sweets|Dates & dried fruits"],["Honey, spreads and spices","Honey, spreads & spices"],["Water, juice and soft drinks","Drinks"]]],
["Hotel supplies","beauty","Guest amenities, room items and welcome packs.",[["Shampoo, lotion and soap","Guest amenities",/bottle|soap/i],["Guest kits","Guest amenities"],["Room items","Room items"],["Welcome packs","Welcome & gift food packs"]]],

["Mugs","gifts","Ceramic, enamel and colour change mugs.",[["Mugs",D1,/mug|^ceramic$/i]]],
["Bottles, tumblers & glasses","gifts","Water bottles, travel tumblers and glass cups.",[["Water bottles",D1,/bottle/i],["Tumblers",D1,/tumbler/i],["Glasses",D1]]],
["Notebooks & stationery","gifts","Notebooks, pens, calendars and desk items.",[["Notebooks and diaries",S1,/notebook|diary|planner|a5 hard/i],["Pens",S1,/pen( |$)/i],["Calendars",S1,/calendar/i],["Desk items and covers",S1]]],
["Corporate gifts","gifts","Gift sets, tech gifts and leather items.",[["Tech gifts",G1,/power|usb|wireless|speaker|cable/i],["Gift sets and boxes",G1]]],
["Event giveaways","gifts","Badges, keychains, umbrellas, lanyards and banners.",[["Giveaways",V],["Lanyards and banners","Ties, gloves & lanyards|Signs & displays"]]],
["Phone cases","gifts","iPhone, Samsung, Google, Oppo and Huawei.",[["iPhone cases",X,/iphone/i],["Samsung, Google, Oppo and Huawei cases",X,/galaxy|pixel|oppo|huawei/i],["Cases by style",X,/magsafe|slim matte|silicone|pocket|tough|wallet|crossbody/i]]],
["Tech accessories","gifts","Earbuds, tablet, laptop and charging.",[["Tech accessories",X]]],

["Boxes","pack","Shipping, mailer, retail and food boxes.",[["Food boxes","Boxes",/pizza|cake|gable/i],["Shipping and mailer boxes","Boxes",/shipping|mailer/i],["Retail boxes","Boxes"]]],
["Luxury boxes","pack","Rigid, magnetic, drawer and jewellery boxes.",[["Jewellery, watch and perfume boxes","Luxury boxes",/jewel|watch|perfume/i],["Wood, leather and acrylic boxes","Luxury boxes",/wooden|leather|acrylic/i],["Rigid gift boxes","Luxury boxes"]]],
["Bags & pouches","pack","Paper bags, stand up pouches and mailers.",[["Paper bags","Paper bags|Luxury boxes",/bag/i],["Mailers","Pouches & mailers",/mailer|courier/i],["Pouches and sachets","Pouches & mailers"]]],
["Bottles, jars & tubes","pack","Glass and plastic bottles, pumps, jars and tubes.",[["Jars and tins",O,/jar|tin/i],["Tubes and samples",O,/tube|sachet/i],["Pumps, sprays and droppers",O,/pump|spray|dropper|roll on/i],["Bottles",O]]],
["Cups & food packaging","pack","Cups, bowls, burger boxes and napkins.",[["Cups",F1,/cup/i],["Food boxes and bowls",F1,/bowl|box|fries|wedge|salad|deli|foil|plate/i],["Napkins, paper and cutlery",F1]]],
["Labels & stickers","pack","Roll labels, hang tags, woven labels and seals.",[["Labels and stickers","Labels & stickers"]]],
["Printed material","pack","Cards, flyers, menus, folders and posters.",[["Cards and vouchers",I,/card|voucher/i],["Flyers, menus and folders",I]]],
["Shipping supplies","pack","Tape, bulk bags and crates.",[["Shipping supplies","Shipping & protective"]]]
];
var PACK={"T-shirts":1,"Shirts":1,"Blouses":1,"Hoodies":1,"Jackets":1,"Coats":1,"Jeans":1,"Trousers and joggers":1,"Shorts":1,"Skirts":1,"Dresses":1,"Pyjamas & nightwear":1,"Baby wear":1,"Kids wear":1,"Socks & slippers":1,"Abayas":2,"Kaftans & jalabiyas":2,"Thobes & men's wear":2,"Hijabs & scarves":2,"Gym & yoga wear":2,"Team sportswear":2,"Swimwear":2,"Fitness accessories":2,"Hotel uniforms":2,"Restaurant & kitchen uniforms":2,"Corporate wear":2,"Medical uniforms":2,"School uniforms":2,"Security & service uniforms":2,"Workwear & safety":2,"Caps":2,"Hats & beanies":2,"Bags":3,"Bedding":3,"Towels":3,"Bathrobes":3,"Blankets & throws":3,"Cushions, curtains & table linen":3,"Wall art":3,"Skincare, haircare & grooming":3,"Perfume & oud":3,"Makeup":3,"Food & drinks":3,"Hotel supplies":3,"Mugs":3,"Bottles, tumblers & glasses":3,"Notebooks & stationery":3,"Corporate gifts":3,"Event giveaways":3,"Phone cases":3,"Tech accessories":3,"Boxes":3,"Luxury boxes":3,"Bags & pouches":3,"Bottles, jars & tubes":4,"Cups & food packaging":4,"Labels & stickers":4,"Printed material":4,"Shipping supplies":4};
var COVER={"T-shirts":"tee-u2","Shirts":"e-commerce-appa-shirts-m16","Blouses":"e-commerce-appa-shirts-w4","Hoodies":"apparel-photogr-w3","Jackets":"apparel-photogr-jackets-m1","Coats":"apparel-photogr-jackets-m9","Jeans":"denim-womens-wide","Trousers and joggers":"pan-side-trousers","Shorts":"pan-linen-shorts","Skirts":"denim-long-skirt","Dresses":"blank-dress-pro-dr-28","Pyjamas & nightwear":"sportswear-prod-pajamas-k1","Baby wear":"moroccan-modest-b1","Kids wear":"moroccan-modest-k4","Socks & slippers":"socks-collectio-12","Abayas":"abaya-product-c-ab-06","Kaftans & jalabiyas":"moroccan-modest-mr2","Thobes & men's wear":"modest-fashion-m1b","Hijabs & scarves":"hijab-e-commerc-24","Gym & yoga wear":"gym-yoga-leggings","Team sportswear":"new-crew-football","Swimwear":"sportswear-prod-w9","Fitness accessories":"fitness-accesso-fa-05","Hotel uniforms":"uniform-catalog-h3","Restaurant & kitchen uniforms":"uniform-catalog-r1","Corporate wear":"uniform-catalog-wt2","Medical uniforms":"uniform-catalog-hc1","School uniforms":"uniform-catalog-s1","Security & service uniforms":"uniform-catalog-ww1","Workwear & safety":"uniform-catalog-cn4","Caps":"headwear-catalo-16","Hats & beanies":"headwear-catalo-27","Bags":"bags-catalogue-bags-04","Bedding":"bedding-product-08","Towels":"new-plain-beach-towel","Bathrobes":"luxury-home-tex-h7-29","Blankets & throws":"bedding-product-24","Cushions, curtains & table linen":"bedding-product-13","Wall art":"productory-wall-03","Skincare, haircare & grooming":"productory-pack-beauty-48","Perfume & oud":"productory-pack-beauty-42","Makeup":"productory-pack-beauty-24","Food & drinks":"packaging-mocku-fb-16","Hotel supplies":"hotel-amenities-20","Mugs":"blank-product-c-pr-01","Bottles, tumblers & glasses":"blank-product-c-pr-06","Notebooks & stationery":"blank-product-c-pr-09","Corporate gifts":"productory-blan-26","Event giveaways":"packaging-comme-pk-45","Phone cases":"new-slim-matte-case","Tech accessories":"productory-mobi-mobile-28","Boxes":"blank-packaging-pk-02","Luxury boxes":"luxury-packagin-pl-35","Bags & pouches":"luxury-packagin-pl-42","Bottles, jars & tubes":"productory-pack-beauty-07","Cups & food packaging":"packaging-produ-pk-03","Labels & stickers":"blank-packaging-pk-23","Printed material":"packaging-comme-pk-33","Shipping supplies":"blank-packaging-pk-29"};
/* end of shelves */

/* every card shows a finished design (img/dc, made by tools/dyo/build.py); the blank product appears only in the Studio */
var pic=function(id){return PTP.src("img/dc/"+id+".webp")},pack=function(c){PTP.load("photos/dc-"+PACK[c.n]+".txt").catch(function(){})};
var CATS=TREE.map(function(c){return {n:c[0],g:c[1],d:c[2],subs:c[3].map(function(t){return {n:t[0],from:t[1].split("|"),re:t[2],fam:t[3]||"",also:t[4],items:[]}})}});
var ALL={},LIST=[];
function shelf(n,from){for(var words=1;words>=0;words--)for(var i=0;i<CATS.length;i++)for(var k=0;k<CATS[i].subs.length;k++){var t=CATS[i].subs[k];
  if(!!t.re===!!words&&t.from.indexOf(from)>=0&&(!words||t.re.test(n)))return [CATS[i],t]}return null}
S.cats.forEach(function(c){c.subs.forEach(function(s){s.items.forEach(function(p){if(p.id==="productory-mobi-mobile-31")return;/* no blank photo yet; the rope phone strap is an accessory, nothing is printed on it */if(p.id==="productory-mobi-mobile-31")return;/* hidden in the Studio too (NOPHOTO in sv2.js) */var x=shelf(p.n,s.n);if(!x)return;var o={id:p.id,n:p.n,g:p.g,sub:x[1],cat:x[0],old:s.n};ALL[p.id]=o;x[1].items.push(o)})})});
CATS.forEach(function(c){c.subs.forEach(function(t){LIST=LIST.concat(t.items)})});
/* a product that lives on another shelf and belongs here too (a gym T-shirt is also a T-shirt) */
CATS.forEach(function(c){c.subs.forEach(function(t){if(t.also)t.items=t.items.concat(LIST.filter(function(p){return p.cat!==c&&t.also.test(p.n)}))});c.subs=c.subs.filter(function(t){return t.items.length})});CATS=CATS.filter(function(c){return c.subs.length});

/* where we are */
var cat=null,sub=null,fam="",grp="",g="All",q="";
/* categories that moved on 31 Dec 2026: their old addresses open the new place */
var MOVED={"Polo shirts":["T-shirts","Polo shirts"],"Sweatshirts":["T-shirts","Sweatshirts"],"Jeans & denim":["Jeans"],"Trousers & shorts":["Trousers and joggers"],"Burkinis":["Swimwear","Burkinis"]};
/* the kinds of a category as its page shows them: a type, or one card for a whole family */
function kinds(c){var seen={},o=[];c.subs.forEach(function(t){if(!t.fam)o.push({n:t.n,items:t.items});else if(seen[t.fam])seen[t.fam].items=seen[t.fam].items.concat(t.items);else o.push(seen[t.fam]={n:t.fam,items:t.items})});return o}
function family(c,f){return c.subs.filter(function(t){return t.fam===f})}
/* addresses made before the shelves were split: a Studio shelf opens the category that took most of it, a Studio category its group */
function old(c,s){var n={},L=LIST.filter(function(p){return p.old===s});L.forEach(function(p){n[p.cat.n]=(n[p.cat.n]||0)+1});var b=Object.keys(n).sort(function(x,y){return n[y]-n[x]})[0];if(b){cat=CATS.filter(function(x){return x.n===b})[0];return}
  var o=S.cats.filter(function(x){return x.n===c})[0];if(o){var p=LIST.filter(function(p){return o.subs.some(function(t){return t.n===p.old})})[0];grp=p?p.cat.g:""}}
function read(){var h=new URLSearchParams(location.hash.slice(1)),c=h.get("c"),s=h.get("s");sub=null;fam="";grp="";if(MOVED[c]){var to=MOVED[c],was=s;c=to[0];s=to[1]||null;if(was==="Shorts")c="Shorts";else if(TREE.some(function(x){return x[0]===c&&x[3].some(function(t){return t[0]===was})}))s=was}cat=CATS.filter(function(x){return x.n===c})[0]||null;
  if(cat)sub=cat.subs.filter(function(t){return t.n===s})[0]||null;if(cat&&s&&!sub&&family(cat,s).length)fam=s;if(sub)fam=sub.fam;if(c&&!cat||cat&&s&&!sub&&!fam){var keep=cat;cat=null;old(c,s);cat=cat||keep}
  if(cat&&!sub&&cat.subs.length===1)sub=cat.subs[0];g="All";q="";$("#q").value=""}
var link=function(c,s){return "#c="+encodeURIComponent(c)+(s?"&s="+encodeURIComponent(s):"")};
/* Arabic counting takes a different form for 1, 2, 3-10 and 11+ */
var count=function(n){if(!isAr())return n+(n===1?" product":" products");var r=n%100;return n===1?"منتج واحد":n===2?"منتجان":r>=3&&r<=10?n+" منتجات":r>=11?n+" منتجًا":n+" منتج"};
var size=function(c){return c.subs.reduce(function(a,s){return a+s.items.length},0)};

function tile(href,name,n,id,small){return '<a class="ptile" href="'+href+'"><img src="'+pic(id)+'" alt="" width="360" height="450"><span class="tx"><b>'+esc(T(name))+'</b><small>'+count(n)+'</small>'+(small?'<span class="in">'+esc(small)+'</span>':'')+'</span></a>'}
function cards(l){return '<div class="dgrid">'+l.map(function(p){var many=p.g&&l.some(function(x){return x.g!==p.g});
  return '<a class="dcard" href="studio.html?p='+encodeURIComponent(p.id)+'"><span class="ph"><img src="'+pic(p.id)+'" alt="" width="360" height="450"></span><span class="tx">'+(many?'<small>'+esc(T(p.g))+'</small>':'')+'<b>'+esc(T(p.n))+'</b><span class="btn btn-ghost">'+esc(T("Design this"))+'</span></span></a>'}).join("")+'</div>'}

/* search: English names, and the Arabic ones once Arabic is on */
var fold=function(s){return String(s).toLowerCase().replace(/[\u064B-\u0652\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[’']/g,"")};
var stem=function(w){w=w.replace(/^ال(?=.{3})/,"");return w.length>4?w.replace(/(ات|ين|ies|es|s)$/,""):w.length>3?w.replace(/(s|ه)$/,""):w};
function found(){var w=fold(q).split(/[\s\-]+/).filter(Boolean).map(stem);
  return LIST.filter(function(p){var h=fold(p.n+" "+(AS[p.n]||"")+" "+p.sub.n+" "+p.sub.fam+" "+p.cat.n+" "+p.old+" "+p.g+" "+(isAr()?T(p.n)+" "+T(p.sub.n)+" "+(p.sub.fam?T(p.sub.fam):"")+" "+T(p.cat.n)+" "+T(p.g):""));return w.every(function(x){return h.indexOf(x)>=0})})}

/* the Studio sends the client here to choose a product: first one (?pick=1), or one more for the same order (?add=1) */
var MODE=(function(){var u=new URLSearchParams(location.search),n=0,l=0;try{n=JSON.parse(localStorage.getItem("pt_sv3_cart")||"[]").length;l=!!JSON.parse(localStorage.getItem("pt_sv3_cur")||"{}").pid||JSON.parse(localStorage.getItem("pt_sv3_lib")||"[]").length}catch(e){}return u.get("add")&&n?{add:n}:u.get("pick")||u.get("add")?{pick:1,last:l}:null})();
if(MODE)document.body.classList.add("picking");
function modeBar(){if(!MODE)return;var e=$("#mode");if(!e){e=document.createElement("div");e.id="mode";e.className="wrap";$(".dfind").insertAdjacentElement("beforebegin",e)}
  e.innerHTML='<div class="mode"><div><h1>'+esc(T(MODE.add?"Choose the next product":"Choose a product"))+'</h1><p>'+esc(T(MODE.add?"It is added to the same order. The products you finished are kept.":"Press a product and it opens in the Studio, ready to design."))+(MODE.add?' <b>'+esc(T("In your order now:"))+' '+count(MODE.add)+'</b>':'')+'</p></div>'+(MODE.add||MODE.last?'<a class="btn btn-ghost" href="studio.html?back=1'+(MODE.add?"&order=1":"")+'">'+esc(T(MODE.add?"Back to my order":"Continue my last design"))+'</a>':'')+'</div>'}
/* furniture has its own page: colours of fabric and wood, nothing is printed on it */
function FTILE(){return '<a class="ptile" href="design-furniture.html"><img src="img/furniture-card.webp" alt="" width="720" height="900"><span class="tx"><b>'+esc(T("Furniture"))+'</b><small>'+count(19)+'</small><span class="in">'+esc(T("Sofas, chairs, tables and cabinets in your own fabric and wood colours."))+'</span></span></a>'}
var FURNQ=/furnit|sofa|couch|chair|table$|pouf|bench|stool|headboard|console|desk$|nightstand|drawers|sideboard|cabinet|tv unit|بوف|مكتب|كونسول|كومود|خزان|دولاب|بوفيه|اثاث|كنب|كرسي|كراسي|فوتيه|طاول|ترابيز|انتريه|موبيليا/;
function draw(){modeBar();
  var H="",crumb="",title;
  if(q){var l=found();title=l.length||FURNQ.test(fold(q))?T("Search results"):T("No product found");
    H='<div class="ptop"><div><h2>'+title+'</h2><p>'+(l.length?count(l.length):FURNQ.test(fold(q))?"":esc(T("Try another word, or tell us what you need and we will find it.")))+'</p></div><button type="button" class="btn btn-ghost" data-all>'+esc(T("All categories"))+'</button></div>'+(FURNQ.test(fold(q))?'<div class="ptiles">'+FTILE()+'</div>':'')+(l.length?cards(l.slice(0,120)):'');
    l.slice(0,120).forEach(function(p){pack(p.cat)})}
  else if(!cat){
    PTP.load("photos/dyo.txt").catch(function(){});
    H='<div class="ptop"><div><h2>'+esc(T("Choose a category"))+'</h2></div></div><nav class="pchips" aria-label="'+esc(T("All categories"))+'">'+GROUPS.map(function(x){return '<button type="button" class="chip" data-grp="'+x[0]+'">'+esc(T(x[1]))+'</button>'}).join("")+'</nav>'+
      GROUPS.map(function(x){return '<section class="pgroup" id="g-'+x[0]+'"><h3>'+esc(T(x[1]))+'</h3><div class="ptiles">'+(x[0]==="home"?FTILE():"")+CATS.filter(function(c){return c.g===x[0]}).map(function(c){return tile(link(c.n),c.n,size(c),COVER[c.n],T(c.d))}).join("")+'</div></section>'}).join("")}
  else{
    var path=[["#",T("All categories")],[link(cat.n),T(cat.n)]];if(fam)path.push([link(cat.n,fam),T(fam)]);if(sub&&cat.subs.length>1)path.push([link(cat.n,sub.n),T(sub.n)]);
    crumb='<nav class="pcrumb" aria-label="'+esc(T("You are here"))+'">'+path.map(function(x,i){return i===path.length-1?'<b>'+esc(x[1])+'</b>':'<a href="'+x[0]+'">'+esc(x[1])+'</a>'}).join("<span>/</span>")+'</nav>';
    var row=fam?family(cat,fam):kinds(cat);
    var need=[cat];(sub?sub.items:row.map(function(s){return s.items[0]})).forEach(function(p){if(need.every(function(c){return PACK[c.n]!==PACK[p.cat.n]}))need.push(p.cat)});need.forEach(pack);
    if(!sub)H=crumb+'<div class="ptop"><div><h2>'+esc(T(fam||cat.n))+'</h2><p>'+count(size({subs:row}))+'</p></div></div><div class="ptiles">'+row.map(function(s){return tile(link(cat.n,s.n),s.n,s.items.length,s.items[0].id)}).join("")+'</div>';
    else{var a=sub.items,gs=["Men","Women","Kids","Unisex"].filter(function(x){return a.some(function(p){return p.g===x})});
      var chips=row.length>1?'<nav class="pchips" aria-label="'+esc(T(fam||cat.n))+'">'+row.map(function(s){return '<a class="chip'+(s.n===sub.n?' on" aria-current="page':'')+'" href="'+link(cat.n,s.n)+'">'+esc(T(s.n))+'</a>'}).join("")+'</nav>':'';
      var l2=a.filter(function(p){return g==="All"||p.g===g});
      H=crumb+'<div class="ptop"><div><h2>'+esc(T(sub.n))+'</h2><p>'+count(l2.length)+'</p></div>'+(gs.length>1?'<div class="gfil" role="group" aria-label="'+esc(T("Who it is for"))+'">'+["All"].concat(gs).map(function(x){return '<button type="button" data-g="'+x+'" aria-pressed="'+(x===g)+'">'+esc(T(x))+'</button>'}).join("")+'</div>':'')+'</div>'+chips+cards(l2)}}
  $("#pick").innerHTML=H;document.body.classList.toggle("incat",!!cat&&!q);
  var on=$(".pchips .on"),rw=$(".pchips");if(on&&rw.scrollWidth>rw.clientWidth){var a=on.getBoundingClientRect(),b=rw.getBoundingClientRect();rw.scrollLeft+=a.left+a.width/2-b.left-b.width/2}}

var jump=function(id,how){var x=document.getElementById("g-"+id);if(x)scrollTo({top:x.getBoundingClientRect().top+scrollY-90,behavior:how==="smooth"&&!matchMedia("(prefers-reduced-motion: reduce)").matches?"smooth":"instant"})};
/* the hash moves the page: land at the top of the products, with working Back */
var pos={},here=location.hash;
/* the place is noted at the click itself: by the time the address has changed, the phone may have moved the page */
var noted=null;
function go(){pos[here]=noted==null?scrollY:noted;noted=null;here=location.hash;read();draw();
  var back=popped;popped=false;
  var y=back&&pos[here]!=null?pos[here]:0;scrollTo({top:y,behavior:"instant"});if(back)setTimeout(function(){scrollTo({top:y,behavior:"instant"})},0);if(grp&&!back)jump(grp)}
var popped=false,clicked=false;
document.addEventListener("click",function(e){var a=e.target.closest("#pick a[href^='#']");
  if(a){clicked=true;noted=scrollY;if(a.getAttribute("href")==="#"){e.preventDefault();clicked=false;history.pushState(null,"",location.pathname+location.search);go()}return}
  var j=e.target.closest("#pick [data-grp]");if(j){jump(j.dataset.grp,"smooth");return}
  var b=e.target.closest("#pick [data-g]");if(b){g=b.dataset.g;draw();return}
  if(e.target.closest("#pick [data-all]")){q="";$("#q").value="";if(location.hash)history.pushState(null,"",location.pathname+location.search);go()}});
window.addEventListener("popstate",function(){if(!clicked){popped=true;if(location.hash===here){popped=false;return}go();done=true}clicked=false});
var done=false;window.addEventListener("hashchange",function(){if(done){done=false;return}go()});
if("scrollRestoration" in history)history.scrollRestoration="manual";
var t;$("#q").addEventListener("input",function(e){clearTimeout(t);t=setTimeout(function(){q=e.target.value.trim();draw()},180)});
$("#q").addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();clearTimeout(t);q=e.target.value.trim();draw();$("#products").scrollIntoView({block:"start"})}});
window.addEventListener("pt:lang",draw);
read();draw();if(grp&&(window.PT_land=true))addEventListener("load",function(){jump(grp)});
})();
