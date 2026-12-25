/* The shelves of this page. [name, group, line, types]; a type is [name, "Studio shelf|another one", words in the product name].
   The first type whose words fit takes the product; a type without words takes what is left of its Studio shelf.
   A new Studio product therefore finds its place by itself. */
var GROUPS=[["wear","Clothing"],["modest","Modest & Gulf wear"],["sport","Sport & swim"],["work","Uniforms"],["bags","Bags & accessories"],["home","Home & living"],["beauty","Beauty, food & hotel"],["gifts","Gifts & tech"],["pack","Packaging & print"]];
var A="T-shirts & polos",B="Shirts & blouses",H="Sweatshirts & hoodies",J="Jackets & coats",N="Jeans & denim",R="Dresses",L="Sleepwear & loungewear",Y="Kids & baby wear",M="Kaftans & modest wear",U="Gulf & traditional wear",C="Hijabs & scarves",G="Yoga, gym & fitness",P="Sportswear",W="Swimwear & burkinis",K="Caps & hats",E="Bedding & pillows",T1="Towels & bathrobes",X="Phone cases & tech accessories",S1="Notebooks & stationery",D1="Drinkware",G1="Gift sets & tech gifts",V="Event giveaways",O="Bottles, jars & tubes",F1="Food service",I="Printing",Z="Corporate & airline";
var TREE=[
["T-shirts","wear","Crew neck, oversized, long sleeve and tank tops.",[["Oversized and boxy T-shirts",A,/oversized|boxy|longline|heavyweight/i],["Henley T-shirts",A,/henley/i],["Raglan and ringer T-shirts",A,/raglan|ringer/i],["Long sleeve T-shirts",A,/long sleeve(?!.*polo)|3\/4|modest long/i],["V-neck and open neck T-shirts",A,/v-neck|scoop|boat/i],["Tank tops",A,/tank/i],["Fitted and cropped T-shirts",A,/fitted|muscle|cropped|cap sleeve/i],["Crew neck T-shirts",A]]],
["Polo shirts","wear","Short and long sleeve piqué polos.",[["Polo shirts",A,/polo/i]]],
["Shirts","wear","Formal, casual, linen and denim shirts.",[["Kids shirts",B,/^kids/i],["Linen shirts",B,/linen(?!.*blouse)|cuban|mandarin|grandad/i],["Formal shirts",B,/formal|cuff|oxford|tuxedo|spread|classic fitted|short sleeve fitted/i],["Casual shirts",B,/^(denim|over|half and half|work|flannel|short sleeve|western|oversized|wrap|cropped|sleeveless|safari|modest|chambray|tunic|peplum)/i]]],
["Blouses","wear","Satin, ruffle and puff sleeve blouses.",[["Blouses",B,/blouse/i]]],
["Hoodies","wear","Pullover, zip, oversized and cropped hoodies.",[["Kids hoodies",H,/kids.*hoodie/i],["Zip hoodies",H,/zip hoodie/i],["Oversized and heavyweight hoodies",H,/(oversized|heavyweight|boyfriend).*hoodie/i],["Fitted and cropped hoodies",H,/(cropped|fitted).*hoodie/i],["Sleeveless hoodies",H,/sleeveless.*hoodie/i],["Long hoodies and hoodie dresses",H,/(modest long hoodie|hoodie dress)/i],["Pullover hoodies",H,/hoodie/i]]],
["Sweatshirts","wear","Crewneck, quarter zip and half zip.",[["Zip sweatshirts",H,/quarter zip|half zip/i],["Knitted jumpers",H,/jumper/i],["Crewneck and collar sweatshirts",H]]],
["Jackets","wear","Bomber, varsity, puffer, windbreaker and softshell.",[["Bomber and varsity jackets",J,/bomber|varsity|coach/i],["Puffer jackets and vests",J,/puffer/i],["Windbreakers",J,/windbreaker/i],["Softshell and fleece jackets",J,/softshell|fleece/i],["Denim jackets",J+"|"+N,/(denim|jean).*jacket/i],["Casual jackets",J,/(hooded zip|patchwork|asymmetric).*jacket/i]]],
["Coats","wear","Overcoats, trench coats and blazers.",[["Coats and blazers",J,/coat$|overcoat|blazer|long open jacket/i]]],
["Jeans & denim","wear","Jeans, denim skirts, shorts and shirts.",[["Jeans",N,/jeans/i],["Denim skirts, shorts and shirts",N]]],
["Trousers & shorts","wear","Trousers, joggers, shorts and skirts.",[["Shorts","Trousers & shorts",/short/i],["Trousers and joggers","Trousers & shorts"]]],
["Dresses","wear","From T-shirt dresses to evening gowns.",[["Evening and party dresses",R,/evening|gown|cocktail|bridesmaid|party|corset/i],["Modest dresses",R,/modest/i],["T-shirt and sweatshirt dresses",R,/t-shirt|hoodie|sweat|polo|tank dress|sporty|tennis/i],["Maxi dresses",R,/maxi/i],["Mini dresses",R,/mini|babydoll|skater|girls/i],["Midi dresses",R,/midi|tea|wrap|slip|shirt dress|pinafore/i],["Casual dresses",R]]],
["Pyjamas & nightwear","wear","Pyjama sets, nightgowns, robes and lounge sets.",[["Kids pyjamas",L,/kids/i],["Nightgowns and robes",L,/nightgown|robe/i],["Eye masks",L,/eye mask/i],["Pyjama tops, shorts and trousers",L,/camisole|pyjama (shorts|trousers)/i],["Lounge sets",L,/lounge|jersey|hooded|fleece/i],["Pyjama sets",L]]],
["Baby wear","wear","Bodysuits, sleepsuits, sets and accessories.",[["Bodysuits and sleepsuits",Y,/bodysuit|sleepsuit|romper/i],["Baby sets and accessories",Y,/baby|swaddle/i]]],
["Kids wear","wear","Dresses, sets and leggings.",[["Girls dresses",Y,/dress/i],["Kids sets and bottoms",Y]]],
["Socks & slippers","wear","Ankle, crew, sport and winter socks.",[["Kids socks","Socks",/kids|baby|school/i],["Women's socks","Socks",/^women/i],["Sport and grip socks","Socks",/sport|grip|hiking|compression|tube|toe/i],["Slippers","Footwear"],["Everyday socks","Socks"]]],

["Abayas","modest","Open, closed, belted, butterfly and embroidered.",[["Closed abayas","Abayas",/closed|kaftan|pleated|plisse/i],["Belted and wrap abayas","Abayas",/belted|wrap|trench|blazer/i],["Butterfly and kimono abayas","Abayas",/butterfly|kimono|cape|oversized|wide/i],["Inner dresses and shaylas","Abayas|"+U,/inner dress|shayla/i],["Open abayas","Abayas"]]],
["Kaftans & jalabiyas","modest","Moroccan kaftans, takchitas, jalabiyas and tunics.",[["Moroccan kaftans and takchitas",M,/moroccan|takchita|ramadan/i],["Prayer dresses",M+"|"+U,/prayer/i],["Modest sets and tunics",M,/set|tunic|sarouel|maxi/i],["Girls abayas",U,/girls abaya/i],["Kaftans and jalabiyas",M]]],
["Thobes & men's wear","modest","Gulf thobes, kanduras, djellabas and galabeyas.",[["Gulf thobes",U,/thobe|kandura|dishdasha/i],["Djellabas and galabeyas",U]]],
["Hijabs & scarves","modest","Everyday, instant and sports hijabs, caps and scarves.",[["Under caps",C,/under cap/i],["Instant hijabs",C,/instant|amira|khimar|turban|sports|niqab|prayer|volumizing/i],["Scarves and wraps",C+"|"+K,/scarf|pashmina|^classic$/i],["Everyday hijabs",C]]],

["Gym & yoga wear","sport","Leggings, tops, shorts and training layers.",[["Leggings and yoga pants",G,/legging|pants|tights|jogger/i],["Gym shorts",G,/short(s)?$/i],["Gym jackets and hoodies",G,/jacket|hoodie|zip/i],["Gym tops",G]]],
["Team sportswear","sport","Football, basketball, tennis, running and cycling.",[["Football",P,/football|goalkeeper/i],["Basketball, volleyball and handball",P,/basketball|volleyball|handball/i],["Tennis and padel",P,/tennis|padel/i],["Tracksuits and joggers",P,/track|jogger/i],["Running, cycling and training",P]]],
["Swimwear","sport","Swimsuits, bikinis, swim shorts and rash guards.",[["Bikinis",W,/bikini(?!.*burkini)|tankini|2 piece swimsuit/i],["Men's swimwear",W,/^men's/i],["Swimsuits",W,/swimsuit|halter|rash guard|swim dress$|kids swim/i]]],
["Burkinis","sport","Printed, belted, sport and girls burkinis.",[["Swim hijabs and turbans",W,/^swim (hijab|turban)/i],["Printed burkinis",W,/marble|colour block|botanical|gradient|mosaic|piping/i],["Skirt and belted burkinis",W,/skirt|belt|wrap|dress|pleated|ruffle|kaftan|tunic|asymmetric/i],["Classic and sport burkinis",W]]],
["Fitness accessories","sport","Yoga mats, bands, rollers and headbands.",[["Mats and training gear","Fitness accessories"]]],

["Hotel uniforms","work","Reception, housekeeping, spa and concierge.",[["Reception and concierge","Hotel",/reception|waistcoat|bellboy|supervisor|spa/i],["Housekeeping","Hotel"]]],
["Restaurant & kitchen uniforms","work","Chef jackets, aprons, hats and waiters.",[["Chef wear","Restaurant & kitchen",/chef/i],["Aprons","Restaurant & kitchen",/apron/i],["Waiters","Restaurant & kitchen"]]],
["Corporate wear","work","Suits, blazers, shirts, ties and scarves.",[["Suits and blazers",Z,/suit|blazer|waistcoat|skirt set/i],["Work shirts",Z,/shirt|fitted/i],["Ties and scarves",Z]]],
["Medical uniforms","work","Scrubs, lab coats and patient gowns.",[["Scrubs","Healthcare",/scrub/i],["Lab coats, gowns and caps","Healthcare"]]],
["School uniforms","work","Shirts, blazers, vests and pinafores.",[["School uniforms","School"]]],
["Security & service uniforms","work","Security, drivers, shops and cleaning teams.",[["Security","Security, retail & service",/security/i],["Drivers, shops and cleaning","Security, retail & service"]]],
["Workwear & safety","work","Coveralls, work jackets and hi-vis.",[["Hi-vis and safety","Workwear & safety",/hi vis|safety/i],["Coveralls and workwear","Workwear & safety"]]],

["Caps","bags","Baseball, snapback, trucker, sport and kids caps.",[["Kids caps",K,/kids|toddler/i],["Snapback, trucker and camp caps",K,/snapback|trucker|five panel|rope|foldable/i],["Sport caps",K,/perforated|golf|sports|tennis|visor|fishing/i],["Baseball caps",K,/baseball|dad cap/i]]],
["Hats & beanies","bags","Beanies, bucket hats, sun hats and berets.",[["Beanies and winter hats",K,/beanie|trapper|gaiter/i],["Bucket and sun hats",K,/bucket|sun hat|straw|desert/i],["Berets, fedoras and flat caps",K]]],
["Bags","bags","Totes, handbags, laptop, sport and gift bags.",[["Tote bags","Bags",/tote/i],["Handbags","Bags",/clutch|hobo|women|handle|sling/i],["Laptop and work bags","Bags",/messenger|briefcase|laptop|document|conference|pencil/i],["Travel and sport bags","Bags",/duffel|weekender|shoe|garment|gym|lunch|belt/i],["Cosmetic pouches","Bags",/(cosmetic|zip).*pouch$/i],["Shopping and gift bags","Bags"]]],

["Bedding","home","Sheets, duvet covers, pillows and protectors.",[["Pillows and pillowcases",E,/pillow/i],["Duvets and duvet covers",E,/duvet/i],["Sheets and bedding sets",E,/sheet|set$/i],["Protectors, toppers and skirts",E],["Baby bedding","Baby bedding"]]],
["Towels","home","Bath, hand, beach and kitchen towels.",[["Beach and kitchen towels",T1,/beach|kitchen/i],["Bath towels",T1,/towel|mat/i]]],
["Bathrobes","home","Waffle and terry robes.",[["Bathrobes",T1,/robe/i]]],
["Blankets & throws","home","Fleece, sherpa, knit, quilt and travel blankets.",[["Fleece and sherpa blankets","Blankets & throws",/fleece|sherpa|raschel|hoodie|heated|weighted/i],["Knit and woven throws","Blankets & throws",/knit|throw|wool|waffle|muslin/i],["Quilts, travel and picnic","Blankets & throws"]]],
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
["Bags & pouches","pack","Paper bags, stand up pouches and mailers.",[["Paper bags","Paper bags"],["Mailers","Pouches & mailers",/mailer|courier/i],["Pouches and sachets","Pouches & mailers"]]],
["Bottles, jars & tubes","pack","Glass and plastic bottles, pumps, jars and tubes.",[["Jars and tins",O,/jar|tin/i],["Tubes and samples",O,/tube|sachet/i],["Pumps, sprays and droppers",O,/pump|spray|dropper|roll on/i],["Bottles",O]]],
["Cups & food packaging","pack","Cups, bowls, burger boxes and napkins.",[["Cups",F1,/cup/i],["Food boxes and bowls",F1,/bowl|box|fries|wedge|salad|deli|foil|plate/i],["Napkins, paper and cutlery",F1]]],
["Labels & stickers","pack","Roll labels, hang tags, woven labels and seals.",[["Labels and stickers","Labels & stickers"]]],
["Printed material","pack","Cards, flyers, menus, folders and posters.",[["Cards and vouchers",I,/card|voucher/i],["Flyers, menus and folders",I]]],
["Shipping supplies","pack","Tape, bulk bags and crates.",[["Shipping supplies","Shipping & protective"]]]
];
