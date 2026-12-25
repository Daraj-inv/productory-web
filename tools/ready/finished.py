# Finished products shown on each Ready Products page. One line per product:
#   photo | English name | Arabic name | who (M W K B U) or empty
# photo = <set letter><number>[/word] (see SETS) or rp:<code> (img/rp) . Only finished, designed products: no blank mockups.
S='stitch_'
SETS={ # letter: (zip, file name pattern)
 'T':('productory_apparel_studio_photography','{}_'),
 'P':('productory_apparel_catalogue_photography','{:0>2}._'),
 'D':('productory_dresses_hero_campaign','h{}_'),
 'W':('workwear_hero_lookbook_generator','h13_{:0>2}_'),
 'F':('commercial_fashion_product_photography','h11_{:0>2}_'),
 'X':('commercial_accessories_product_photography','h12_{:0>2}_'),
 'U':('workwear_product_photography_catalog','{:0>2}_'),
 'B':('luxury_home_textiles_catalog','h7_{:0>2}_'),
 'E':('luxury_bedding_commercial_photography','{:0>2}_'),
 'C':('luxury_beauty_product_catalog_photos','{:0>2}_'),
 'A':('luxury_hotel_amenity_catalogue','{:0>2}_'),
 'K':('luxury_packaging_photography_suite','{:0>2}._'),
 'L':('productory_lifestyle_hero_photography','h16_{:0>2}_'),
 'O':('premium_f_b_catalogue_photography','h17_{:0>2}_'),
 'G':('productory_packaging_hero_photography','{:0>2}_'),
 'R':('furniture_hero_product_photography','h18_{}_'),
 'S':('furniture_hero_catalogue_part_2','h18_{}_'),
 'V':('furniture_catalog_hero_renders','{:0>2}._'),
 'N':('architectural_products_hero_photography','{:0>2}._'),
 'M':('productory_hero_photography_campaign','{:0>2}._'),
 'I':('productory_hero_photography_suite','{:0>2}._'),
 'H':('medical_supply_hero_catalog','hmd_{:0>2}_'),
 'Q':('productory_textile_photography_campaign','{:0>2}._'),
 'Y':('footwear_*','fw_{:0>2}_h_'),
 'Z':('work_footwear_hero_photography','h3_{}_'),
 'J':('modest_swimwear_product_catalog','bk_{:0>2}_'),
 'j':('luxury_burkini_design_studio','b{:0>2}_hero'),
 'g':('fitness_accessories_hero_photography','h24_{:0>2}_'),
}
# New doors (same tuple as data.py, plus the photo used as the door): added because finished products exist for them
NEW=[
(201,"knitwear","Knitwear","Jumpers, cardigans, knitted polos and vests","fashion","Tops & Outerwear",'F1'),
(202,"scarves_ties_gloves","Scarves, ties & gloves","Silk scarves, shawls, ties, bow ties and gloves","fashion","Essentials",'X23'),
(203,"shoes_boots","Shoes & boots","Loafers, oxfords, boots, heels and safety shoes","fashion","Footwear",'Y18'),
(204,"security_retail_uniform","Security & retail uniforms","Security, driver, shop and cabin crew uniforms","fashion","Uniforms & Workwear",'W1'),
(205,"blankets","Blankets & throws","Wool, waffle, fleece, sherpa and baby blankets","hometex","Bedroom",'E17'),
(206,"storage_furniture","Shelves & cabinets","Bookcases, sideboards, TV units and wardrobes","furniture","Living",'S94'),
(207,"stools_benches","Stools & benches","Bar stools, benches and poufs","furniture","Dining",'R15'),
(208,"hotel_furniture","Hotel & event furniture","Room sets, lobby, restaurant and banquet","furniture","Hotel",'S63'),
(209,"kids_furniture","Kids & school furniture","Beds, cribs, desks and classroom sets","furniture","Kids",'S84'),
(210,"wall_art","Wall art","Posters, framed prints, canvas and wallpaper","tableware","Décor & Home care",'A25'),
(211,"medical_furniture","Medical furniture","Beds, trolleys, wheelchairs and cabinets","medical","Clinic",'H16'),
(212,"orthopaedic","Orthopaedic supports","Braces, belts, collars and insoles","medical","Clinic",'H26'),
(213,"chocolate_sweets","Chocolate & sweets","Chocolate boxes, bars and Arabic sweets","food","Sweets & Drinks",'O13'),
(214,"drinks","Drinks","Water, juice, soft drinks and syrups","food","Sweets & Drinks",'O27'),
(215,"shipping_packaging","Shipping & protective packaging","Cartons, mailers, tape and pallets","packaging","Shipping",'K1'),
(216,"printed_materials","Printed materials","Business cards, brochures, menus and banners","promo","Office & Stationery",'G33'),
(217,"phone_tech","Phone & tech accessories","Phone cases, power banks, sleeves and pads","promo","Tech",'X36'),
(218,"outdoor_lighting","Outdoor lighting","Garden, street, flood and festoon lights","lighting","Lighting",'I14'),
(219,"small_appliances","Small appliances","Kettles, toasters, blenders and air fryers","lighting","Appliances",'I31'),
(220,"planters_garden","Planters & garden","Pots, planters, hoses and storage boxes","plastics","Plastics",'M33'),
(221,"shelving_racking","Shelving & racking","Shop shelves, pallet racks and cabinets","metal","Metal parts",'M9'),
(222,"doors_windows","Doors, windows & partitions","Aluminium, wood, glass and steel","building","Doors & Glass",'N41'),
(223,"flooring_panels","Flooring & wall panels","Wood, SPC, vinyl, slat panels and terrazzo","building","Finishes",'N62'),
]
# Doors with too few finished products of their own: folded into another door (old links still work)
FOLD={'jeans':'trousers','skirt':'dress','underwear':'socks','kids_pyjama':'pyjama_set','lounge_set':'pyjama_set','robe':'pyjama_set',
 'bath_mat':'towel','rug':'cushions_throws','olive_oil':'honey','pens':'notebooks','denim':'cotton_fabric','wardrobe_nightstand':'storage_furniture'}
RENAME={ # slug: (name, what is inside)
 'trousers':("Trousers & jeans","Tailored, chinos, denim and work trousers"),
 'dress':("Dresses & skirts","Midi, maxi, wrap, shirt and evening dresses"),
 'socks':("Socks & underwear","Crew, ankle and sport socks, boxers and briefs"),
 'pyjama_set':("Pyjamas & loungewear","Pyjamas, lounge sets and robes"),
 'towel':("Towels & bath mats","Bath, hand, beach and pool towels"),
 'cushions_throws':("Cushions & rugs","Printed cushions, throws and rugs"),
 'honey':("Olive oil, honey & spreads","Olive oil, honey, jam and tahini"),
 'notebooks':("Notebooks & pens","Notebooks, planners and metal pens"),
 'cotton_fabric':("Cotton & denim fabrics","Poplin, twill, canvas, sateen and denim"),
}
AR={ # Arabic: name, what is inside, extra search words. Used by ar-ready.js through ar-items.js
 'trousers':("بناطيل وجينز","بناطيل رسمية وتشينو وجينز وبناطيل عمل","بنطلون بنطال سراويل دنيم"),
 'dress':("فساتين وتنانير","فساتين ميدي وماكسي وملفوفة وسهرة، وتنانير","فستان تنورة جيبة جيب"),
 'socks':("جوارب وملابس داخلية","جوارب طويلة وقصيرة ورياضية، وبوكسر","جورب شراب شرابات بوكسرات داخلي"),
 'pyjama_set':("بيجامات وملابس منزلية","بيجامات وأطقم منزلية وأرواب","بيجاما بجامة روب نوم"),
 'towel':("مناشف وسجاد حمام","مناشف حمام ويد وبحر ومسبح","منشفة فوطة فوط بشكير دواسة"),
 'cushions_throws':("مخدات زينة وسجاد","مخدات مطبوعة وبطانيات خفيفة وسجاد","خدادية كوشن سجادة موكيت"),
 'honey':("زيت زيتون وعسل","زيت زيتون وعسل ومربى وطحينة","زيوت مربات"),
 'notebooks':("دفاتر وأقلام","دفاتر ومفكرات وأقلام معدنية","دفتر نوت بوك قلم اجندة"),
 'cotton_fabric':("أقمشة قطن ودنيم","بوبلين وتويل وساتين ودنيم","قماش جينز"),
 'knitwear':("ملابس تريكو","بلوفرات وكارديجان وبولو وفيست تريكو","بلوفر سويتر صوف كنزة"),
 'scarves_ties_gloves':("أوشحة وربطات عنق وقفازات","أوشحة حرير وشالات وربطات عنق وقفازات","وشاح إيشارب شال كرافتة كرافتات جوانتي"),
 'shoes_boots':("أحذية وبوت","لوفر وأكسفورد وبوت وكعب وأحذية سلامة","حذاء جزمة جزم بوتات"),
 'security_retail_uniform':("زي الأمن والمتاجر","زي الأمن والسائقين والمتاجر وأطقم الطيران","يونيفورم حراسة سائق"),
 'blankets':("بطانيات ومفارش","بطانيات صوف ووافل وفليس وشيربا ومواليد","بطانية لحاف حرام"),
 'storage_furniture':("خزائن ومكتبات","مكتبات وبوفيهات ووحدات تلفزيون ودواليب","خزانة دولاب كومودينو رف أرفف"),
 'stools_benches':("كراسي بار وبنشات","كراسي بار وبنشات وبوفات","ستول كرسي مقعد"),
 'hotel_furniture':("أثاث الفنادق والقاعات","أطقم غرف ولوبي ومطاعم وقاعات","فندق مطعم"),
 'kids_furniture':("أثاث الأطفال والمدارس","أسرّة ومكاتب وأثاث فصول","سرير طفل مدرسة"),
 'wall_art':("لوحات وديكور الحائط","بوسترات ولوحات وكانفس وورق حائط","لوحة صورة برواز كانفاس"),
 'medical_furniture':("أثاث طبي","أسرّة وعربات وكراسي متحركة وخزائن","سرير مستشفى كرسي"),
 'orthopaedic':("دعامات طبية","دعامات ركبة وكاحل ومعصم وأحزمة ظهر","دعامة حزام مشد ركبة"),
 'chocolate_sweets':("شوكولاتة وحلويات","علب شوكولاتة وألواح وحلويات شرقية","شيكولاتة شوكولا حلوى"),
 'drinks':("مشروبات","مياه وعصائر ومشروبات غازية وشراب مركّز","مشروب عصير ماء"),
 'shipping_packaging':("تغليف الشحن والحماية","كراتين وأكياس شحن وشرائط وباليتات","كرتونة شحن بالتات تيب"),
 'printed_materials':("مطبوعات","كروت شخصية وبروشورات وقوائم طعام وبانرات","كارت فلاير بروشور منيو طباعة"),
 'phone_tech':("إكسسوارات الهاتف والتقنية","كفرات وباور بانك وحافظات","موبايل جوال جراب كفر شاحن"),
 'outdoor_lighting':("إضاءة خارجية","إضاءة حدائق وشوارع وكشافات","كشاف لمبة عمود انارة"),
 'small_appliances':("أجهزة منزلية صغيرة","غلايات ومحامص وخلاطات وقلايات هوائية","غلاية كاتل خلاط قلاية"),
 'planters_garden':("أحواض زرع وحدائق","أصص وأحواض وخراطيم وصناديق تخزين","اصيص حوض خرطوم حديقة"),
 'shelving_racking':("أرفف وتخزين معدني","أرفف متاجر ومستودعات وخزائن","رف رفوف استاند"),
 'doors_windows':("أبواب ونوافذ وفواصل","ألومنيوم وخشب وزجاج وفولاذ","باب شباك شبابيك نافذة"),
 'flooring_panels':("أرضيات وألواح حائط","خشب وSPC وفينيل وألواح شرائح","باركيه ارضية الواح"),
}
AR_SUB={"Clinic":"العيادات","Storage":"التخزين","Hotel":"الفنادق","Kids":"الأطفال","Sweets & Drinks":"الحلويات والمشروبات","Shipping":"الشحن","Tech":"التقنية","Appliances":"الأجهزة المنزلية","Doors & Glass":"الأبواب والزجاج"}
# where a product opens in the Studio: door -> (studio category, subcategory names). Doors not listed have no design step.
STUDIO={
 'tshirt':("Clothing",["T-shirts & polos"]),'polo':("Clothing",["T-shirts & polos"]),'shirt':("Clothing",["Shirts & blouses"]),'hoodie':("Clothing",["Sweatshirts & hoodies"]),
 'sweatshirt':("Clothing",["Sweatshirts & hoodies"]),'knitwear':("Clothing",["Sweatshirts & hoodies"]),'jacket':("Clothing",["Jackets & coats"]),'dress':("Clothing",["Dresses"]),
 'abaya':("Modest & Gulf wear",["Abayas"]),'jalabiya':("Modest & Gulf wear",["Kaftans & modest wear","Gulf & traditional wear"]),'hijab':("Modest & Gulf wear",["Hijabs & scarves"]),
 'burkini':("Sport & fitness",["Swimwear & burkinis"]),'sports_top':("Sport & fitness",["Sportswear"]),'leggings':("Sport & fitness",["Sportswear"]),'yoga_set':("Sport & fitness",["Sportswear"]),
 'tracksuit':("Sport & fitness",["Sportswear"]),'shorts':("Sport & fitness",["Sportswear","Swimwear & burkinis"]),'joggers':("Sport & fitness",["Sportswear"]),'gym_accessories':("Sport & fitness",["Fitness accessories"]),
 'hotel_uniform':("Uniforms & workwear",["Hotel"]),'medical_scrubs':("Uniforms & workwear",["Healthcare"]),'chef_jacket_apron':("Uniforms & workwear",["Restaurant & kitchen"]),
 'coverall':("Uniforms & workwear",["Workwear & safety"]),'corporate_shirt':("Uniforms & workwear",["Corporate & airline"]),'security_retail_uniform':("Uniforms & workwear",["Security, retail & service","Corporate & airline"]),
 'school_uniform':("Uniforms & workwear",["School"]),'baby_bodysuit':("Clothing",["Kids & baby wear"]),'kids_tshirt':("Clothing",["Kids & baby wear","T-shirts & polos"]),'kids_set':("Clothing",["Kids & baby wear"]),
 'pyjama_set':("Clothing",["Sleepwear & loungewear"]),'socks':("Clothing",["Socks"]),'cap':("Bags, caps & accessories",["Caps & hats"]),'beanie':("Bags, caps & accessories",["Caps & hats"]),
 'scarves_ties_gloves':("Modest & Gulf wear",["Hijabs & scarves"]),'tote':("Bags, caps & accessories",["Bags"]),'handbag':("Bags, caps & accessories",["Bags"]),'duffel':("Bags, caps & accessories",["Bags"]),'pouch':("Bags, caps & accessories",["Bags"]),
 'towel':("Home textiles",["Towels & bathrobes"]),'bathrobe':("Home textiles",["Towels & bathrobes"]),'bed_linen':("Home textiles",["Bedding & pillows"]),'duvet_pillow':("Home textiles",["Bedding & pillows"]),
 'blankets':("Home textiles",["Blankets & throws","Baby bedding"]),'cushions_throws':("Home textiles",["Cushions & curtains"]),'curtains':("Home textiles",["Cushions & curtains"]),'table_linen':("Home textiles",["Table & kitchen linen"]),
 'wall_art':("Wall art & decor",["Wall art & prints"]),'skincare':("Packaging & printing",["Bottles, jars & tubes"]),'haircare':("Packaging & printing",["Bottles, jars & tubes"]),'body_care':("Packaging & printing",["Bottles, jars & tubes"]),
 'soap':("Beauty & personal care",["Skin, hair & body care"]),'fragrance':("Beauty & personal care",["Fragrance"]),'makeup':("Beauty & personal care",["Makeup"]),'hotel_amenities':("Hotel supplies",["Guest amenities","Room items"]),
 'dates':("Food & beverage",["Dates & dried fruits"]),'dried_fruits_nuts':("Food & beverage",["Dates & dried fruits","Snacks & sweets"]),'coffee':("Food & beverage",["Coffee & tea"]),'tea_herbs':("Food & beverage",["Coffee & tea"]),
 'honey':("Food & beverage",["Honey, spreads & spices"]),'spices':("Food & beverage",["Honey, spreads & spices"]),'chocolate_sweets':("Food & beverage",["Snacks & sweets"]),'drinks':("Food & beverage",["Drinks"]),
 'mailer_box':("Packaging & printing",["Boxes"]),'rigid_gift_box':("Packaging & printing",["Luxury boxes"]),'folding_carton':("Packaging & printing",["Boxes"]),'paper_shopping_bag':("Packaging & printing",["Paper bags"]),
 'standup_pouch':("Packaging & printing",["Pouches & mailers"]),'cups':("Packaging & printing",["Food service"]),'takeaway_boxes':("Packaging & printing",["Food service"]),'food_bags':("Packaging & printing",["Paper bags","Food service"]),
 'cosmetic_bottles':("Packaging & printing",["Bottles, jars & tubes"]),'glass_jars':("Packaging & printing",["Bottles, jars & tubes"]),'labels_stickers':("Packaging & printing",["Labels & stickers"]),
 'hang_tags':("Packaging & printing",["Labels & stickers"]),'woven_labels':("Packaging & printing",["Labels & stickers"]),'shipping_packaging':("Packaging & printing",["Shipping & protective","Boxes","Pouches & mailers"]),
 'notebooks':("Corporate gifts & giveaways",["Notebooks & stationery"]),'mugs_bottles':("Corporate gifts & giveaways",["Drinkware"]),'corporate_gift_set':("Corporate gifts & giveaways",["Gift sets & tech gifts"]),
 'printed_materials':("Packaging & printing",["Printing"]),'phone_tech':("Phone & tech accessories",["Phone cases & tech accessories"]),
}
# sample "From" price of each door: a key of PT_PRICES (from.X, sv2.X or base.X; the last number of a list)
PRICE={'tshirt':'base.tee','polo':'base.polo','shirt':'sv2.top','hoodie':'sv2.top','sweatshirt':'sv2.top','knitwear':'sv2.top','jacket':'from.WORKWEAR','trousers':'sv2.bottom','shorts':'from.APP_BOTTOM','joggers':'sv2.bottom',
 'dress':'from.WORKWEAR','abaya':'sv2.long-garment','jalabiya':'sv2.long-garment','hijab':'sv2.scarf','burkini':'from.WORKWEAR','sports_top':'from.APP_TOP','leggings':'from.APP_BOTTOM','yoga_set':'from.UNIFORM','tracksuit':'from.WORKWEAR',
 'gym_accessories':'from.KITCH','hotel_uniform':'from.UNIFORM','medical_scrubs':'from.UNIFORM','chef_jacket_apron':'sv2.apron','coverall':'from.WORKWEAR','corporate_shirt':'sv2.top','security_retail_uniform':'from.UNIFORM',
 'baby_bodysuit':'base.baby','kids_tshirt':'base.kids','kids_set':'sv2.top','school_uniform':'sv2.top','pyjama_set':'from.APP_BOTTOM','socks':'sv2.socks','cap':'sv2.cap','beanie':'sv2.cap','scarves_ties_gloves':'sv2.scarf',
 'tote':'sv2.bag','handbag':'from.APP_BOTTOM','duffel':'from.APP_BOTTOM','pouch':'from.BAGS','sneakers':'from.FOOTWEAR','slippers':'from.PROMO','sandals':'from.FOOTWEAR','shoes_boots':'from.FOOTWEAR',
 'towel':'from.HOME_TEX','bathrobe':'from.UNIFORM','bed_linen':'sv2.bedding','duvet_pillow':'sv2.pillow','curtains':'sv2.mat','cushions_throws':'from.HOME_TEX','table_linen':'from.HOME_TEX','blankets':'sv2.towel',
 'tableware':'from.KITCH','glassware':'from.KITCH','cookware':'from.KITCH','ceramics_vases':'from.CANDLE','candles':'from.CANDLE','cleaning_products':'from.COSM','wall_art':'from.DECOR',
 'skincare':'from.COSM','haircare':'from.COSM','body_care':'from.COSM','soap':'from.SOAP','fragrance':'from.FRAG','makeup':'from.COSM','hotel_amenities':'from.AMENITY',
 'medical_disposables':'from.MED','lab_consumables':'from.MED','first_aid_kit':'from.MED','medical_textiles':'from.HOME_TEX','medical_furniture':'from.MEDEQ','orthopaedic':'from.HOME_TEX',
 'mailer_box':'from.PKG_BOX','rigid_gift_box':'sv2.box','folding_carton':'from.PKG_BOX','paper_shopping_bag':'from.PAPERBAG','standup_pouch':'from.PKG_FLEX','cups':'sv2.cup','takeaway_boxes':'from.PKG_CONT','food_bags':'from.PAPERBAG',
 'cosmetic_bottles':'from.PKG_CONT','glass_jars':'from.PKG_CONT','labels_stickers':'from.PKG_LABEL','hang_tags':'from.PKG_LABEL','woven_labels':'from.PKG_LABEL','shipping_packaging':'from.PKG_BOX',
 'notebooks':'sv2.notebook','mugs_bottles':'sv2.mug','corporate_gift_set':'from.GIFT','printed_materials':'from.PRINT_ITEM','phone_tech':'sv2.case',
 'pendant_light':'from.DECOR','table_floor_lamps':'from.DECOR','led_panel':'from.ELEC','outdoor_lighting':'from.DECOR','cables_sockets':'from.ELEC','small_appliances':'from.APPLIANCE',
 'household_plastics':'from.PLASTIC_PART','containers_crates':'from.PLASTIC_PART','rubber_products':'from.PLASTIC_PART','planters_garden':'from.KITCH','aluminium_profiles':'from.ALU','metal_furniture_parts':'from.METAL_PART',
 'metal_kitchenware':'from.KITCH','hardware':'from.METAL_PART','shelving_racking':'from.FURN','tiles_ceramics':'from.TILE','marble_granite':'from.STONE','sanitaryware':'from.SANIT','paints':'from.PAINT','doors_windows':'from.ALU','flooring_panels':'from.TILE',
 'cotton_fabric':'from.FABRIC','linen':'from.FABRIC','knits':'from.FABRIC','trims':'from.ACCESS'}
# products whose price is far from the rest of their door
PRICE_ITEM={'dental_lab/H33':'from.COSM','dental_lab/H34':'from.COSM','dental_lab/H40':'from.KITCH','dental_lab/H53':'from.COSM','orthopaedic/H25':'from.SANIT','aluminium_profiles/N66':'from.FABRIC','paints/N86':'from.BUILD_BASIC','paints/bm86':'from.BUILD_BASIC',
 'flooring_panels/N65':'from.FABRIC','flooring_panels/N67':'from.SANIT','containers_crates/mp56':'from.SANIT','rubber_products/mp52':'from.CABLE','cables_sockets/I27':'from.APPLIANCE','cables_sockets/el27':'from.APPLIANCE','cables_sockets/in16':'from.APPLIANCE','cables_sockets/I30':'from.APPLIANCE',
 'blankets/E30':'from.APPLIANCE','ceramics_vases/S103':'from.DECOR','ceramics_vases/fr103':'from.DECOR','household_plastics/mp29':'from.KITCH','household_plastics/mp31':'from.KITCH','metal_kitchenware/mp1':'from.APPLIANCE',
 'containers_crates/M46':'from.SANIT','containers_crates/M44':'from.DECOR','containers_crates/M45':'from.DECOR','lab_consumables/H39':'from.KITCH','lab_consumables/H42':'from.UNIFORM','lab_consumables/H41':'from.ELEC',
 'hotel_amenities/A20':'from.KITCH','hotel_amenities/A5':'from.KITCH','hotel_amenities/A15':'from.BAGS','hotel_amenities/A18':'from.KITCH','aluminium_profiles/M20':'from.APPLIANCE','planters_garden/M34':'from.APPLIANCE',
 'household_plastics/L17':'from.KITCH','household_plastics/M26':'from.KITCH','cables_sockets/I26':'from.APPLIANCE','cables_sockets/I28':'from.CABLE','printed_materials/G45':'from.SIGN','sanitaryware/N29':'from.DECOR',
 'medical_furniture/H22':'from.SANIT','medical_furniture/H24':'from.SANIT','notebooks/rp:105':'from.PROMO','cookware/M1':'from.APPLIANCE','cookware/rp:68':'from.APPLIANCE','metal_kitchenware/rp:116':'from.APPLIANCE','metal_kitchenware/M1':'from.APPLIANCE',
 'shipping_packaging/G30':'from.DECOR','shipping_packaging/G31':'from.HOME_TEX','shipping_packaging/G32':'from.HOME_TEX','paints/N84':'from.BUILD_BASIC','paints/N85':'from.BUILD_BASIC','marble_granite/N8':'from.DECOR','marble_granite/N3':'from.MEDEQ'}
CATPRICE={'furniture':'from.FURN','food':'from.FOOD'}
ITEMS='''
# tshirt
rp:1|Kairo oversized T-shirt|تيشيرت أوفرسايز «كايرو»|M
Tu1|Gold brushstroke T-shirt|تيشيرت بضربات فرشاة ذهبية|U
Tu7|Astronaut boxy T-shirt|تيشيرت واسع برسمة رائد فضاء|U
Tm4|Line-art portrait T-shirt|تيشيرت أوفرسايز برسمة وجه خطّية|M
Tm12|Desert dunes longline T-shirt|تيشيرت طويل برسمة كثبان|M
Tw5|Sunset arch oversized T-shirt|تيشيرت أوفرسايز برسمة غروب|W
P15|Emerald marble all-over T-shirt|تيشيرت مطبوع بالكامل برخام زمردي|U
P16|Mosaic all-over T-shirt|تيشيرت مطبوع بالكامل بنقشة موزاييك|U
Tw6|Red heart cropped T-shirt|تيشيرت قصير بقلب أحمر|W
Tm11|Chrome wave fitted T-shirt|تيشيرت ضيق بموجة معدنية|M
Tu6|Retro sun ringer T-shirt|تيشيرت رينجر بشمس ريترو|U
Tu5|Navy raglan T-shirt with badge|تيشيرت راجلان كحلي بشارة|U
Tw11|Mandala 3/4 sleeve T-shirt|تيشيرت بأكمام ثلاثة أرباع ونقشة ماندالا|W
Tw12|Olive branch cap-sleeve T-shirt|تيشيرت بأكمام قصيرة وغصن زيتون|W
Tw10|Striped boat-neck T-shirt|تيشيرت مقلّم بياقة قارب|W
Tw1|Moon embroidered T-shirt|تيشيرت وردي بهلال مطرّز|W
Tw2|Flower embroidered V-neck|تيشيرت بياقة V وزهرة مطرّزة|W
Tm6|Printed pocket T-shirt|تيشيرت بجيب مطبوع|M
Tm1|Palm embroidered T-shirt|تيشيرت بتطريز نخلة صغير|M
Tm3|Olive long sleeve with sleeve print|تيشيرت زيتي بأكمام طويلة مطبوعة|M
Tw4|Long sleeve with star cuffs|تيشيرت بأكمام طويلة ونجوم عند الأساور|W
Tu4|Mountain line mock neck|تيشيرت بياقة عالية وخط جبال|U
Tm7|Green arches tank top|توب بدون أكمام بأقواس خضراء|M
Tw7|Terracotta ribbed tank top|توب مضلّع بلون الطوب|W
Tw9|Modest long T-shirt with border|تيشيرت طويل محتشم بحافة مزخرفة|W
# polo
rp:2|Navy piqué polo|بولو بيكيه كحلي|M
Tm8|Forest green crest polo|بولو أخضر بشعار مطرّز|M
Tm9|Camel long sleeve polo|بولو جملي بأكمام طويلة|M
Tu3|White staff polo with badge|بولو أبيض لفرق العمل بشارة|U
Tw8|Navy tipped fitted polo|بولو نسائي كحلي بحواف ملوّنة|W
Tk3|Kids navy crest polo|بولو أطفال كحلي بشعار|K
F4|Camel knitted polo|بولو تريكو جملي|M
W33|Teal tipped staff polo|بولو عمل أخضر مزرقّ بحواف|U
# shirt
rp:3|Sky blue poplin shirt|قميص بوبلين أزرق سماوي|W
P19|Botanical camp-collar shirt|قميص بياقة مفتوحة ونقشة نباتية|M
Ts11|Palm leaf resort shirt|قميص صيفي بأوراق النخيل|M
P20|Constellation print shirt|قميص بنقشة نجوم|M
Ts10|Flannel check shirt|قميص فلانيل كاروهات|M
Ts5|Embroidered denim shirt|قميص دنيم مطرّز|M
Ts6|Olive overshirt with sun embroidery|قميص خارجي زيتي بشمس مطرّزة|U
Ts9|Black mandarin collar shirt|قميص أسود بياقة ماندارين|M
Ts7|Ivory embroidered blouse|بلوزة عاجية مطرّزة|W
Ts4|Natural linen shirt|قميص كتان طبيعي|M
Ts3|Blue oxford shirt|قميص أكسفورد أزرق|M
Ts13|Kids formal shirt with bow tie|قميص أطفال رسمي ببيونة|K
# hoodie
rp:4|Terracotta knot hoodie|هودي بلون الطوب بنقشة عقدة|M
P1|Birds in flight heavyweight hoodie|هودي ثقيل برسمة طيور محلّقة|U
P2|Cream embossed hoodie|هودي كريمي بنقشة بارزة|U
P3|Forest green zip hoodie|هودي أخضر بسحّاب|U
P18|Pastel gradient hoodie|هودي بألوان باستيل متدرّجة|U
P17|Chrome wave hoodie|هودي بموجات معدنية|U
P6|Kids lion hoodie|هودي أطفال برسمة أسد|K
F22|Kids mustard lion hoodie|هودي أطفال خردلي بأسد مطرّز|K
# sweatshirt
rp:5|Varsity letter sweatshirt|سويت شيرت بحرف جامعي|W
P4|Dusty pink oversized sweatshirt|سويت شيرت وردي أوفرسايز|W
P7|Sherpa half-zip with pocket|سويت شيرت شيربا بنصف سحّاب وجيب|U
F23|Kids rainbow sweatshirt|سويت شيرت أطفال بقوس قزح|K
D8|Embossed sweatshirt dress|فستان سويت شيرت بنقشة بارزة|W
# knitwear
F1|Cream cable-knit jumper|بلوفر كريمي بضفائر|U
F2|Navy fine-knit V-neck|بلوفر كحلي ناعم بياقة V|M
F3|Charcoal ribbed turtleneck|بلوفر رمادي داكن بياقة عالية|U
F4|Camel knitted polo|بولو تريكو جملي|M
F5|Sage cardigan|كارديجان نسائي أخضر هادئ|W
F6|Grey shawl-collar cardigan|كارديجان رجالي رمادي بياقة شال|M
F7|Oatmeal knitted vest|فيست تريكو بلون الشوفان|U
# jacket
rp:6|Olive utility jacket|جاكيت عملي زيتي|M
P9|Star varsity jacket|جاكيت جامعي بنجمة|U
P12|Koi embroidered satin bomber|بومبر ساتان بتطريز سمكة كوي|U
P10|Sunset back denim jacket|جاكيت دنيم برسمة غروب على الظهر|U
F10|Wave patch denim jacket|جاكيت دنيم برقعة أمواج|U
P27|Woven pattern bomber|بومبر بنقشة منسوجة|U
P11|Olive puffer jacket|جاكيت منفوخ زيتي|M
F14|Cream long puffer coat|معطف منفوخ طويل كريمي|W
F15|Forest green fleece jacket|جاكيت فليس أخضر|U
F16|Navy quilted gilet|صديري مبطّن كحلي|M
F17|Yellow rain jacket|جاكيت مطر أصفر|W
F19|Grey trench coat|معطف ترنش رمادي|W
F20|Charcoal wool overcoat|معطف صوف رمادي داكن|M
P14|Globe coach jacket|جاكيت خفيف برسمة كرة أرضية|U
F12|Black softshell jacket|جاكيت سوفت شل أسود|M
F27|Kids red puffer jacket|جاكيت أطفال أحمر منفوخ|K
F28|Kids denim jacket with star|جاكيت دنيم أطفال بنجمة|K
# trousers
rp:8|Grey tailored trousers|بنطلون رمادي رسمي|M
rp:7|Straight blue jeans|بنطلون جينز أزرق مستقيم|W
W54|Navy formal trousers|بنطلون رسمي كحلي|M
W10|Grey and orange work trousers|بنطلون عمل رمادي وبرتقالي|M
U12|Cargo work trousers|بنطلون عمل كارجو|M
# shorts
rp:9|Teal twill shorts|شورت قطن أخضر مزرقّ|M
P24|Retro wave shorts|شورت بأمواج ريترو|U
P26|Tropical swim shorts|شورت سباحة بأوراق استوائية|M
P34|Olive training shorts|شورت تمرين زيتي|M
# joggers
rp:10|Charcoal fleece joggers|جوجر فليس رمادي داكن|M
P23|Tie-dye joggers|جوجر بصباغة تاي داي|U
F24|Kids star jogger set|طقم جوجر أطفال بنجوم|K
P45|Grey flared yoga pants|بنطلون يوغا رمادي واسع الساق|W
# dress
rp:11|Emerald wrap dress|فستان زمردي ملفوف|W
rp:12|Burgundy pleated skirt|تنورة بليسيه عنابي|W
D11|Green jacquard wrap midi|فستان ميدي أخضر جاكار|W
D22|Emerald satin maxi|فستان ماكسي ساتان زمردي|W
D18|Cobalt one-shoulder midi|فستان أزرق بكتف واحد|W
D40|Fuchsia satin party dress|فستان سهرة ساتان فوشيا|W
D21|Tiered boho maxi|فستان بوهو بطبقات|W
D23|Blue ombré halter maxi|فستان ماكسي بأزرق متدرّج|W
D14|Navy floral tea dress|فستان كحلي مزهّر|W
D10|Coral tiered mini dress|فستان قصير مرجاني بطبقات|W
D20|Terracotta linen dress|فستان كتان بلون الطوب|W
D13|Belted shirt dress|فستان قميص بحزام|W
D16|Ivory corset midi|فستان عاجي بصدر كورسيه|W
D15|Champagne pleated midi|فستان ميدي بليسيه بلون الشمبانيا|W
D24|Black column evening gown|فستان سهرة أسود مستقيم|W
D39|Sage bridesmaid dress|فستان وصيفات أخضر هادئ|W
D5|Yellow puff-sleeve mini|فستان أصفر بأكمام منفوشة|W
D4|Black floral wrap mini|فستان قصير أسود مزهّر|W
D1|Brushstroke T-shirt dress|فستان تيشيرت بضربات فرشاة|W
P21|Rose print T-shirt dress|فستان تيشيرت بنقشة ورود|W
D25|Striped linen beach maxi|فستان بحر كتان مقلّم|W
D9|Pleated tennis dress|فستان تنس بليسيه|W
F25|Girls pink skirt set|طقم بناتي وردي بتنورة|K
# abaya
rp:13|Black embroidered abaya|عباية سوداء مطرّزة|W
D27|Classic open abaya|عباية كلاسيكية مفتوحة|W
D28|Charcoal flared abaya|عباية رمادية واسعة|W
D29|Mocha kimono abaya with belt|عباية كيمونو موكا بحزام|W
D30|Sheer butterfly abaya|عباية فراشة شفافة الطبقة|W
D34|Camel winter abaya|عباية شتوية جملية|W
# jalabiya
rp:14|Teal embroidered jalabiya|جلابية بلون أخضر مزرقّ مطرّزة|W
D33|Peacock embroidered kaftan|قفطان مطرّز بلون الطاووس|W
D35|Emerald Moroccan kaftan|قفطان مغربي زمردي|W
D36|Gold brocade takchita|تكشيطة بروكار ذهبية|W
D31|Pink Gulf jalabiya|جلابية خليجية وردية|W
D32|Sky blue daraa|دراعة بلون السماء|W
D38|Levant embroidered thobe|ثوب شامي مطرّز|W
D37|White Egyptian galabeya|جلابية مصرية بيضاء|U
P22|Art deco kaftan|قفطان بنقشة آرت ديكو|W
# hijab
rp:15|Rose chiffon hijab|حجاب شيفون وردي|W
X23|Gold and black silk scarf|وشاح حرير ذهبي وأسود|W
P28|Baroque silk square|إيشارب حرير بنقشة باروك|W
X24|Floral chiffon scarf|وشاح شيفون مزهّر|W
X25|Cream fringed shawl|شال كريمي بشراشيب|W
J8|Two-tone swim hijab|حجاب سباحة بلونين|W
# burkini
rp:16|Teal two-piece burkini|بوركيني قطعتان بلون أخضر مزرقّ|W
j2|Marble print burkini|بوركيني بنقشة رخام|W
j5|Navy floral burkini|بوركيني كحلي مزهّر|W
j7|Teal ombré burkini|بوركيني بتدرّج أخضر مزرقّ|W
j8|Navy burkini with coral border|بوركيني كحلي بحافة مرجانية|W
J4|Palm skirt burkini|بوركيني بتنورة أوراق نخيل|W
J5|Terracotta swim dress|فستان سباحة بلون الطوب|W
J6|Sport burkini|بوركيني رياضي|W
J7|Sage loose burkini|بوركيني واسع أخضر هادئ|W
J10|Olive belted burkini|بوركيني زيتي بحزام|W
J11|Burgundy wrap burkini|بوركيني عنابي ملفوف|W
J12|Blue asymmetric burkini|بوركيني أزرق بحافة مائلة|W
J18|Blue bloom relaxed burkini|بوركيني واسع بأزهار زرقاء|W
J9|Girls yellow burkini|بوركيني بناتي أصفر|K
# sports_top
rp:17|Coral training top|توب تمرين مرجاني|W
P31|Black performance T-shirt|تيشيرت رياضي أسود|M
P32|Navy compression top|توب ضاغط كحلي|M
P33|Lightning gym tank|توب جيم برسمة برق|M
P44|Cross-back sports bra|صدرية رياضية بظهر متقاطع|W
P47|Modest training top with hood|توب تمرين محتشم بغطاء رأس|W
P38|Coral running jacket|جاكيت جري مرجاني|W
P49|Ivory fitted zip jacket|جاكيت رياضي عاجي بسحّاب|W
# leggings
rp:18|Navy pocket leggings|ليجنز كحلي بجيب|W
P41|Sage high-waist leggings|ليجنز أخضر هادئ بخصر عالٍ|W
P43|Marble print leggings|ليجنز بنقشة رخام|W
P45|Grey flared leggings|ليجنز رمادي واسع الساق|W
# yoga_set
rp:19|Olive yoga set|طقم يوغا زيتي|W
P42|Mocha seamless set|طقم موكا بدون خياطة|W
P48|Terracotta biker set|طقم بايكر بلون الطوب|W
P46|Blue modest activewear set|طقم رياضي محتشم أزرق|W
# tracksuit
rp:20|Black and gold tracksuit|بدلة رياضية سوداء وذهبية|M
P35|Retro cream track jacket|جاكيت رياضي كريمي ريترو|U
P36|Green football kit|طقم كرة قدم أخضر|U
P37|Terracotta basketball kit|طقم كرة سلة بلون الطوب|U
P40|Kids lightning sports set|طقم رياضي للأطفال برسمة برق|K
F11|Colour-block windbreaker|جاكيت واقٍ من الهواء بألوان متعددة|U
# gym_accessories
rp:21|Gym duffel, mat and bottle set|طقم حقيبة وسجادة وزجاجة للجيم|
g5|Patterned foam roller|رول فوم بنقشة هندسية|
g2|Pilates mat with leather strap|سجادة بيلاتس بحزام جلد|
g3|Resistance band set|طقم أحزمة مقاومة|
g4|Cork yoga block and strap|مكعب يوغا من الفلين مع حزام|
g6|Skipping rope|حبل قفز|
g8|Gym gloves|قفازات جيم|
X9|Running cap|كاب للجري|
# hotel_uniform
rp:22|Navy front desk uniform|زي استقبال كحلي|W
W20|Bellboy and doorman coat|معطف حامل الحقائب والبواب|M
W15|Burgundy reception blazer|بليزر استقبال عنابي نسائي|W
W16|Green reception blazer|بليزر استقبال أخضر رجالي|M
W39|Supervisor blazer with piping|بليزر مشرفة بحواف بارزة|W
W19|Housekeeping tunic set|طقم تونيك للإشراف الداخلي|U
W28|Housekeeping dress and apron|فستان ومريلة للإشراف الداخلي|W
W29|Sage housekeeping set|طقم إشراف داخلي أخضر هادئ|W
W30|Modest housekeeping set|طقم إشراف داخلي محتشم|W
W31|Men's housekeeping set|طقم إشراف داخلي رجالي|M
W21|Spa wrap tunic set|طقم سبا بتونيك ملفوف|W
W17|Waiter waistcoat, men|صديري نادل رجالي|M
W44|Waiter waistcoat, women|صديري نادلة نسائي|W
# medical_scrubs
rp:23|Light blue scrubs|سكراب أزرق فاتح|M
H15|Premium navy scrubs|سكراب كحلي فاخر|W
W23|Burgundy fitted scrubs|سكراب عنابي بقصّة ضيقة|W
U2|Teal scrubs set|طقم سكراب أخضر مزرقّ|U
W26|Modest scrub set|طقم سكراب محتشم|W
W25|Nurse tunic|تونيك تمريض|W
W24|Doctor's lab coat|بالطو طبيب|U
W27|Patient gown|رداء مريض|U
# chef_jacket_apron
rp:24|Chef jacket with navy apron|جاكيت شيف مع مريلة كحلية|M
W40|White chef jacket|جاكيت شيف أبيض|U
W41|Black short-sleeve chef jacket|جاكيت شيف أسود بأكمام قصيرة|U
W42|Blue bib apron with leather straps|مريلة زرقاء بأحزمة جلد|U
W45|Olive barista apron|مريلة باريستا زيتية|U
W43|Long bistro apron|مريلة مطعم طويلة|U
W47|Mustard shop apron|مريلة متجر خردلية|U
U14|Denim apron|مريلة دنيم|U
L13|Navy kitchen apron|مريلة مطبخ كحلية|U
# coverall
rp:25|Blue safety coverall|أفرول سلامة أزرق|M
W8|Royal blue coverall|أفرول أزرق ملكي|M
W7|Facility coverall|أفرول صيانة|M
W9|Grey and orange work jacket|جاكيت عمل رمادي وبرتقالي|M
W10|Reinforced work trousers|بنطلون عمل مقوّى|M
W11|Hi-vis vest|صديري عاكس|U
W12|Hi-vis long sleeve polo|بولو عاكس بأكمام طويلة|U
W13|Hi-vis winter jacket|جاكيت شتوي عاكس|U
W14|Canvas bib overalls|أفرول قماش بحمالات|M
U11|Canvas work jacket|جاكيت عمل من القماش السميك|M
Z21|Safety work boots|حذاء سلامة برقبة|U
X32|Work gloves|قفازات عمل|U
# corporate_shirt
rp:26|White shirt with company logo|قميص أبيض بشعار الشركة|W
Ts12|Blue corporate shirt|قميص شركات أزرق|M
W5|Navy trouser suit|بدلة نسائية كحلية ببنطلون|W
W4|Camel skirt suit|بدلة نسائية جملية بتنورة|W
W3|Charcoal two-piece suit|بدلة رجالية رمادية داكنة|M
U8|Navy corporate dress with scarf|فستان شركات كحلي مع وشاح|W
Ts14|Khaki work shirt|قميص عمل كاكي|M
# security_retail_uniform
W1|Cabin crew blazer and skirt|بليزر وتنورة لطاقم الطيران|W
W2|Pilot shirt|قميص طيار|M
W51|Security tactical set|طقم أمن تكتيكي|M
W52|Security jacket|جاكيت أمن|M
W53|Security shirt|قميص أمن|M
W55|Driver and chauffeur jacket|جاكيت سائق|M
W46|Coral retail vest|صديري متجر مرجاني|U
W38|Public area cleaner set|طقم عمال نظافة|U
W37|Laundry attendant vest|صديري عامل مغسلة|U
W6|Sage cleaning staff set|طقم نظافة أخضر هادئ|W
# baby_bodysuit
rp:27|Sage bodysuit and hat|بودي وقبعة بلون أخضر هادئ|B
F31|Moon embroidered bodysuit|بودي بهلال مطرّز|B
F34|Sage muslin romper|رومبر موسلين أخضر هادئ|B
F35|Bear print sleepsuit|سليب سوت بنقشة دببة|B
F36|Three printed bibs|ثلاث مرايل مطبوعة|B
F40|Cloud baby gift set|طقم هدية للمواليد بنقشة سحاب|B
F39|Quilted baby jacket|جاكيت أطفال مبطّن|B
E37|Bunny muslin swaddle|لفّة موسلين بنقشة أرانب|B
# kids_tshirt
rp:28|Rocket T-shirt|تيشيرت برسمة صاروخ|K
Tk1|Fox T-shirt|تيشيرت برسمة ثعلب|K
Tk2|Mint dotted long sleeve|تيشيرت نعناعي منقّط بأكمام طويلة|K
F21|Sunshine fox T-shirt|تيشيرت ثعلب رائد فضاء|K
# kids_set
rp:29|Sky blue jogger set|طقم جوجر أزرق سماوي|K
F24|Star jogger set|طقم جوجر بنجوم|K
F26|Boys shirt and shorts set|طقم أولاد قميص وشورت|K
F29|Polo and chino set|طقم بولو وتشينو|K
F25|Girls pink skirt set|طقم بناتي وردي بتنورة|K
F30|Denim dungarees with sun|سالوبيت دنيم بشمس مطرّزة|K
P40|Lightning sports set|طقم رياضي برسمة برق|K
# school_uniform
rp:30|Polo and trousers with crest|بولو وبنطلون بشعار المدرسة|K
W48|Green school blazer|بليزر مدرسي أخضر|K
W49|School knitted vest|فيست تريكو مدرسي|K
W50|Navy pinafore dress|مريول كحلي|K
U6|White polo school set|طقم مدرسي ببولو أبيض|K
Y24|Black school shoes|حذاء مدرسي أسود|K
# pyjama_set
rp:32|White pyjamas with piping|بيجامة بيضاء بحواف بارزة|W
rp:33|Terracotta lounge set|طقم منزلي بلون الطوب|M
rp:31|Kids printed pyjamas|بيجامة أطفال مطبوعة|K
P25|Kids space pyjamas|بيجامة أطفال بنقشة فضاء|K
rp:34|Cream waffle robe|روب وافل كريمي|U
B30|Navy terry robe|روب قطن كحلي|U
F35|Bear print sleepsuit|سليب سوت بنقشة دببة|B
# socks
rp:35|Ribbed sport socks, three colours|جوارب رياضية مضلّعة بثلاثة ألوان|U
P29|Patterned crew socks|جوارب طويلة بنقشات|U
X18|Marble, stripe and dot socks|جوارب رخام وخطوط ونقاط|U
X19|Striped sport socks|جوارب رياضية بخطوط|U
X20|Navy dress socks|جوارب رسمية كحلية|M
X22|Kids animal socks|جوارب أطفال بوجوه حيوانات|K
rp:36|Boxer briefs set|طقم بوكسر|M
# cap
rp:37|Olive embroidered cap|كاب زيتي مطرّز|U
X1|Wave embroidered cap|كاب بموجة مطرّزة|U
X4|Mountain trucker cap|كاب تراكر برسمة جبال|U
X3|Navy snapback|سناب باك كحلي|U
X5|Olive camper cap|كاب كامبر زيتي|U
X7|Brown corduroy cap|كاب كوردروي بني|U
U19|Star trucker cap|كاب تراكر بنجمة|U
X6|Charcoal fitted cap|كاب رمادي داكن محدد المقاس|U
X9|Black running cap|كاب جري أسود|U
X10|Kids fox cap|كاب أطفال بثعلب|K
X11|Sage bucket hat|قبعة باكيت خضراء|U
X12|Reversible bucket hat|قبعة باكيت بوجهين|U
X13|Wide-brim sun hat|قبعة شمس بحافة عريضة|W
# beanie
rp:38|Cobalt ribbed beanie|طاقية صوف زرقاء مضلّعة|U
X14|Charcoal cuffed beanie|طاقية رمادية بثنية|U
X15|Rust fisherman beanie|طاقية صياد بلون الصدأ|U
X16|Cream pom-pom beanie|طاقية كريمية ببومبون|U
X17|Kids bear beanie|طاقية أطفال بأذني دب|K
F37|Baby hat and mittens|قبعة وقفازات مواليد|B
# scarves_ties_gloves
X23|Gold and black silk scarf|وشاح حرير ذهبي وأسود|W
X26|Striped knitted scarf|وشاح تريكو مقلّم|U
X25|Cream fringed shawl|شال كريمي بشراشيب|W
X27|Navy striped tie|ربطة عنق كحلية مقلّمة|M
X28|Burgundy tie|ربطة عنق عنابية|M
X29|Black velvet bow tie|بيونة مخمل سوداء|M
X30|Cable-knit gloves|قفازات تريكو|U
X31|Black leather gloves|قفازات جلد سوداء|U
# tote
rp:39|Bold print canvas tote|حقيبة قماش بطبعة جريئة|
B1|Abstract print cotton tote|حقيبة قطن بنقشة تجريدية|
B2|Line-art face tote|حقيبة سوداء برسمة وجه|
B3|Canvas tote with leather handles|حقيبة قماش بمقابض جلد|
B4|Jute market bag|حقيبة تسوق من الجوت|
B5|Wave print shopping bag|حقيبة تسوق بنقشة أمواج|
B6|Sage drawstring bag|حقيبة برباط خضراء|
# handbag
rp:40|Tan top-handle handbag|حقيبة يد جلد بلون العسل|W
B12|Cognac leather tote|حقيبة جلد كونياك|W
B13|Black crossbody bag|حقيبة كروس سوداء|W
B14|Cream mini sling bag|حقيبة صغيرة كريمية بحزام|U
# duffel
rp:41|Navy and leather weekender|حقيبة سفر كحلية بالجلد|
B9|Olive canvas duffel|حقيبة سفر قماش زيتية|
B8|Black laptop bag|حقيبة لابتوب سوداء|
rp:21|Gym duffel set|طقم حقيبة رياضية|
# pouch
rp:42|Green wash bag|حقيبة عناية خضراء|
B10|Rose print cosmetic pouch|حقيبة مكياج بنقشة ورود|
A15|Navy drawstring laundry bag|حقيبة غسيل كحلية برباط|
# sneakers
rp:43|White leather sneaker|حذاء رياضي جلد أبيض|U
Y1|Court sneaker, green heel|حذاء كورت بكعب أخضر|U
Y2|Sage canvas low-top|حذاء قماش منخفض أخضر|U
Y3|Navy canvas high-top|حذاء قماش كحلي برقبة|U
Y4|Knit running shoe|حذاء جري منسوج|U
Y5|Chunky retro trainer|حذاء ريترو بنعل سميك|U
Y6|Slip-on canvas shoe|حذاء قماش بدون رباط|U
Y7|Kids hook-and-loop sneaker|حذاء أطفال بشريط لاصق|K
# slippers
rp:44|Crest embroidered slippers|شباشب بشعار مطرّز|
U24|Monogram hotel slippers|شباشب فندقية بحرف مطرّز|
Y15|Plush closed-toe slipper|شبشب مغلق ناعم|
Y17|Felt clog slipper|شبشب لباد|
# sandals
rp:45|Woven leather sandal|صندل جلد مضفور|W
Y8|Terracotta moulded slide|شبشب مصبوب بلون الطوب|U
Y9|Printed strap slide|شبشب بشريط مطبوع|U
Y10|Blue flip-flop|شبشب إصبع أزرق|U
Y11|Men's leather strap sandal|صندل رجالي بأشرطة جلد|M
Y12|Women's two-strap sandal|صندل نسائي بشريطين|W
Y13|Sport sandal|صندل رياضي|U
Y14|Kids mint clog|كلوج أطفال نعناعي|K
# shoes_boots
Y18|Brown penny loafer|لوفر بني|M
Y19|Burgundy oxford shoe|حذاء أكسفورد عنابي|M
Y20|Pink ballet flat|باليرينا وردية|W
Y21|Teal block heel|كعب عريض أخضر مزرقّ|W
Y16|Burgundy leather mule|ميول جلد عنابي|W
Y22|Olive suede chukka boot|بوت شمواه زيتي|M
Y23|Tan Chelsea boot|بوت تشيلسي بلون العسل|W
Z21|Safety work boots|حذاء سلامة برقبة|U
Z22|Kitchen clogs|كلوج مطبخ|U
Z23|Medical clogs|كلوج طبي|U
Z25|Formal service shoes|حذاء خدمة رسمي|M
# towel
rp:46|Hotel towels with navy border|مناشف فندقية بحافة كحلية|
B20|Retro wave beach towel|منشفة بحر بأمواج ريترو|
B21|Navy stripe pool towel|منشفة مسبح بخطوط كحلية|
B18|Sage bath towels|مناشف حمام خضراء|
B17|White towels with wave band|مناشف بيضاء بشريط أمواج|
B19|Blush hand and face towels|مناشف يد ووجه وردية|
E39|Hooded baby towel|منشفة أطفال بغطاء رأس|
rp:48|Sage bath mat|سجادة حمام خضراء|
B22|White embossed bath mat|سجادة حمام بيضاء بنقشة بارزة|
# bathrobe
rp:47|White hotel bathrobe|روب فندقي أبيض|
B29|White waffle bathrobe|روب وافل أبيض|
B30|Navy terry bathrobe|روب قطن كحلي|
rp:34|Cream bathrobe|روب كريمي|
# bed_linen
rp:49|Hotel bed set with navy line|طقم سرير فندقي بخط كحلي|
E4|Sage botanical bed set|طقم سرير بنقشة نباتية|
B25|Botanical duvet cover|غطاء لحاف بنقشة نباتية|
E17|Navy jacquard bedspread|مفرش سرير جاكار كحلي|
E16|Sage geometric quilt|لحاف هندسي أخضر|
B23|White sheets with navy piping|ملايات بيضاء بحافة كحلية|
E22|Dove grey bed skirt|تنورة سرير رمادية|
E35|Star crib sheet|ملاءة سرير أطفال بنجوم|
# duvet_pillow
rp:50|Duvet and pillow set|طقم لحاف ومخدات|
E15|Diamond quilted duvet|لحاف مبطّن بنقشة معيّنات|
E21|Mattress topper|طبقة علوية للمرتبة|
E6|Contour memory foam pillow|مخدة ميموري فوم|
E7|Pillow with navy piping|مخدة بحافة كحلية|
E10|Star print body pillow|مخدة جسم بنقشة نجوم|
E11|Kids cloud pillow|مخدة أطفال بنقشة سحاب|
E9|Travel neck pillow|مخدة رقبة للسفر|
# blankets
E17|Navy jacquard bedspread|مفرش جاكار كحلي|
E19|Sunset fleece blanket|بطانية فليس بألوان الغروب|
E18|Fringed cotton throw|بطانية قطن بشراشيب|
E23|Cream and grey sherpa|بطانية شيربا كريمي ورمادي|
E26|Pink waffle blanket|بطانية وافل وردية|
E27|Cream chunky knit|بطانية تريكو سميك كريمية|
E28|Sage stripe muslin blanket|بطانية موسلين مقلّمة|
E25|Charcoal wool blanket|بطانية صوف رمادية داكنة|
E29|Navy weighted blanket|بطانية ثقيلة كحلية|
E32|Checked picnic blanket|مفرش نزهات كاروهات|
E34|Pale blue gauze blanket|بطانية صيفية زرقاء خفيفة|
B32|Sunset print fleece|بطانية فليس برسمة غروب|
B33|Tiger mink blanket|بطانية مينك برسمة نمر|
E36|Mint baby blanket|بطانية مواليد نعناعية|
E38|Cloud receiving blanket|لفّة مواليد بنقشة سحاب|
# curtains
rp:51|Sage linen curtains|ستائر كتان خضراء|
B37|Sage linen curtain panel|ستارة كتان خضراء|
B38|Navy blackout curtain|ستارة كحلية معتمة|
Q29|Grey blackout curtain fabric|قماش ستائر معتم رمادي|
Q30|Sheer curtain fabric|قماش ستائر شفاف|
# cushions_throws
rp:52|Woven cushions and throw|مخدات منسوجة وبطانية|
L31|Marble print cushion|مخدة بنقشة رخام|
B31|Oatmeal chunky knit throw|بطانية تريكو بلون الشوفان|
E18|Fringed cotton throw|بطانية قطن بشراشيب|
rp:53|Geometric woven rug|سجادة منسوجة بنقشة هندسية|
S99|Textured area rug|سجادة بملمس بارز|
R21|Knitted round pouf|بوف دائري منسوج|
# table_linen
rp:54|Olive tablecloth and napkins|مفرش زيتي ومناديل|
B35|Navy and gold tablecloth|مفرش كحلي وذهبي|
B39|Lemon kitchen towels|فوط مطبخ بنقشة ليمون|
L21|Linen table runner|رانر طاولة كتان|
L20|Navy placemats|مفارش أطباق كحلية|
L14|Sage oven mitt set|طقم قفاز فرن أخضر|
# sofa
rp:55|Green curved sofa|كنبة خضراء منحنية|
V22|Ivory curved two-seater|كنبة عاجية بمقعدين|
V20|Pink channelled settee|كنبة وردية بخطوط طولية|
R22|Green velvet two-seater|كنبة مخمل خضراء بمقعدين|
R23|Cream deep three-seater|كنبة كريمية عميقة بثلاثة مقاعد|
V23|Sage three-seater|كنبة خضراء بثلاثة مقاعد|
V24|Corner sofa|كنبة زاوية|
V25|Navy sofa bed|كنبة سرير كحلية|
V26|Majlis seating set|طقم جلسة مجلس|
S62|Cognac leather sofa|كنبة جلد كونياك|
V27|Cognac leather daybed|سرير نهاري جلد كونياك|
# armchair
rp:56|Rust velvet swivel chair|كرسي مخمل دوّار بلون الصدأ|
V12|Emerald velvet armchair|كرسي مخمل زمردي|
V13|Ivory swivel lounge chair|كرسي استرخاء عاجي دوّار|
R12|Bouclé armchair|كرسي بوكليه|
R13|Sage lounge chair|كرسي استرخاء أخضر|
V14|Walnut and cane rocking chair|كرسي هزاز جوز وخيزران|
V3|Steel and leather chair|كرسي فولاذ وجلد|
V7|Rattan tub chair|كرسي راتان دائري|
# coffee_table
rp:57|Travertine drum table|طاولة ترافرتين دائرية|
V31|Nesting coffee tables|طاولتان متداخلتان|
R31|Round oak coffee table|طاولة بلوط دائرية|
R32|Marble and brass side table|طاولة جانبية رخام ونحاس|
V33|Arched console table|كونسول بأقواس|
R33|Walnut console table|كونسول جوز|
# dining_table
rp:58|Solid oak dining table|طاولة طعام بلوط|
V28|Sculpted walnut table|طاولة جوز منحوتة|
V29|Fluted marble table|طاولة رخام بقاعدة مضلّعة|
V30|Glass and brass table|طاولة زجاج ونحاس|
R29|Marble and gold table|طاولة رخام وذهبي|
R38|Extendable oak table|طاولة بلوط قابلة للتمديد|
N39|Smoked glass and travertine table|طاولة زجاج داكن وترافرتين|
V34|Tulip high table|طاولة عالية بقاعدة توليب|
# dining_chair
rp:59|Walnut and cane chair|كرسي جوز وخيزران|
V1|Walnut chair, green seat|كرسي جوز بمقعد أخضر|
V2|Cream upholstered chair|كرسي منجّد كريمي|
R1|Spindle-back walnut chair|كرسي جوز بظهر أعمدة|
R3|Leather and steel chair|كرسي جلد وفولاذ|
V8|Bentwood café chair|كرسي مقهى من الخشب المنحني|
V6|Blue shell chair|كرسي أزرق بمقعد قوقعي|
V4|Aluminium armchair|كرسي ألومنيوم بذراعين|
V11|Folding canvas chair|كرسي قماش قابل للطي|
V9|Banquet chair|كرسي قاعات|
# stools_benches
R15|Walnut bar stool|كرسي بار جوز|
V16|Steel and leather bar stool|كرسي بار فولاذ وجلد|
V17|Grey counter stool|كرسي كاونتر رمادي|
R17|Leather counter stool|كرسي كاونتر جلد|
R16|Swivel bar stool|كرسي بار دوّار|
V18|Sculpted stone stool|كرسي حجري منحوت|
R20|Green upholstered bench|بنش منجّد أخضر|
R19|Walnut bench|بنش جوز|
V21|Knitted poufs|بوفات منسوجة|
# bed_frame
rp:60|Oak bed, blue headboard|سرير بلوط بظهر أزرق|
R39|Sage velvet bed|سرير مخمل أخضر|
R40|Walnut bed|سرير جوز|
R41|Steel frame bed|سرير بهيكل فولاذ|
R42|Bunk bed|سرير بطابقين|
S64|Channelled green headboard|ظهر سرير أخضر مبطّن|
R43|Mattress|مرتبة|
# storage_furniture
S94|Walnut sideboard|بوفيه جوز|
rp:61|Walnut nightstand|كومودينو جوز|
R46|Open-shelf nightstand|كومودينو برف مفتوح|
R47|Five-drawer chest|وحدة بخمسة أدراج|
R45|Sliding wardrobe|دولاب بأبواب منزلقة|
R44|Three-door wardrobe|دولاب بثلاثة أبواب|
S91|Low TV unit|وحدة تلفزيون منخفضة|
S89|Five-shelf bookcase|مكتبة بخمسة أرفف|
S90|Floating wall shelves|أرفف حائط|
S92|Sage shoe cabinet|خزانة أحذية خضراء|
S96|Glass display cabinet|خزانة عرض زجاجية|
S93|Kitchen cabinet modules|وحدات خزائن مطبخ|
S97|Arched floor mirror|مرآة أرضية مقوّسة|
# desk
rp:62|Walnut writing desk|مكتب جوز|
R50|Executive desk|مكتب تنفيذي|
S52|Electric standing desk|مكتب كهربائي متغير الارتفاع|
S51|L-shaped desk|مكتب على شكل حرف L|
S61|Four-desk workstation|محطة عمل لأربعة أشخاص|
S57|Conference table|طاولة اجتماعات|
S56|Oval meeting table|طاولة اجتماعات بيضاوية|
S60|Reception desk|كاونتر استقبال|
S58|Three-drawer filing cabinet|خزانة ملفات بثلاثة أدراج|
# office_chair
rp:63|Mesh task chair|كرسي مكتب شبكي|
S53|Ergonomic chair with headrest|كرسي مريح بمسند رأس|
S54|Cognac executive chair|كرسي تنفيذي كونياك|
S55|Navy visitor chair|كرسي زوار كحلي|
# hotel_furniture
S63|Complete hotel room set|طقم غرفة فندقية كامل|
S67|Lobby sofa set|طقم صالون للّوبي|
S68|Restaurant table and chairs|طاولة وكراسي مطعم|
S69|Café bistro set|طقم بيسترو للمقاهي|
S70|Banquet table set|طقم طاولة قاعات|
S71|Spa treatment bed|سرير سبا|
S72|Housekeeping trolley|عربة إشراف داخلي|
S65|Luggage rack|حامل حقائب|
S66|Minibar cabinet|خزانة ميني بار|
V10|Clear event chair|كرسي مناسبات شفاف|
# outdoor_lounge
rp:64|Teak lounge set|طقم جلسة خارجية من خشب التيك|
S74|Rattan lounge set|طقم جلسة راتان|
S78|Navy outdoor sofa|كنبة خارجية كحلية|
S75|Teak dining set with benches|طقم طعام تيك مع بنشات|
S73|Aluminium garden dining set|طقم طعام حديقة ألومنيوم|
S79|Hammock with stand|أرجوحة شبكية بحامل|
S80|Wooden parasol|مظلة خشبية|
S81|Aluminium pergola|برجولة ألومنيوم|
# sun_lounger
rp:65|Teak sun lounger|شيزلونج تيك|
S77|Rattan sun lounger|شيزلونج راتان|
S76|Adjustable aluminium lounger|شيزلونج ألومنيوم قابل للتعديل|
# kids_furniture
S84|White baby crib|سرير مواليد أبيض|
S88|Nursery furniture set|طقم غرفة مواليد|
S82|Children's low bed|سرير أطفال منخفض|
R42|Bunk bed|سرير بطابقين|
S85|Classroom desk and chair|مكتب وكرسي للفصل|
S86|Teacher desk|مكتب معلّم|
S87|Library bookcase|مكتبة مدرسية بوجهين|
# tableware
rp:66|Teal stoneware set|طقم أطباق ستون وير أخضر مزرقّ|
L1|Navy rim dinner plate|طبق طعام بحافة كحلية|
L4|Gold deco platter|طبق تقديم بنقشة ذهبية|
L3|Speckled bowl|وعاء منقّط|
L5|Gold rim cup and saucer|فنجان وصحن بحافة ذهبية|
L6|Black and white espresso cups|فناجين إسبريسو أبيض وأسود|
L10|Gold cutlery set|طقم أدوات مائدة ذهبي|
M31|Sage and stone dinner set|طقم مائدة أخضر وحجري|
# glassware
rp:67|Crystal glass set|طقم كؤوس كريستال|
L7|Gold rim tea glasses|كاسات شاي بحافة ذهبية|
L9|Glass carafe|دورق زجاج|
L15|Glass storage jars|برطمانات زجاج للتخزين|
# cookware
rp:68|Red cast iron pot|قدر حديد زهر أحمر|
M1|Steel cookware set|طقم حلل فولاذ|
M2|Frying pan with wood handle|مقلاة بمقبض خشب|
M4|Kitchen utensils with holder|أدوات مطبخ مع حامل|
L11|Engraved cutting board|لوح تقطيع محفور|
L12|Oak serving board|لوح تقديم بلوط|
L16|Spice jar set|طقم برطمانات توابل|
M5|Pastel storage canisters|علب تخزين بألوان هادئة|
# ceramics_vases
rp:69|Three ceramic vases|ثلاث مزهريات سيراميك|
L28|Sage ribbed vase|مزهرية مضلّعة خضراء|
L30|Marble decorative tray|صينية رخام للديكور|
L33|Navy wall clock|ساعة حائط كحلية|
L32|Woven storage basket|سلة تخزين منسوجة|
L29|Framed art print|لوحة مطبوعة بإطار|
# candles
rp:70|Amber jar candle|شمعة في برطمان كهرماني|
L22|Pink glass candle|شمعة في كأس وردي|
L23|Sage tin candle|شمعة في علبة معدنية خضراء|
L24|Pillar candle set|طقم شموع أسطوانية|
L25|Black and gold reed diffuser|معطّر بالأعواد أسود وذهبي|
L27|Black incense holder|حامل بخور أسود|
# cleaning_products
rp:71|Home cleaning range|مجموعة منظفات منزلية|
L37|Laundry detergent|منظف غسيل|
L38|Fabric softener|منعّم أقمشة|
L34|Dish soap|صابون أطباق|
L39|Floor cleaner|منظف أرضيات|
L40|Glass cleaner|منظف زجاج|
L36|Multi-surface spray|بخاخ متعدد الأسطح|
L41|Bathroom cleaner|منظف حمامات|
L42|Dishwasher tablets|أقراص غسالة أطباق|
L44|Refill pouch|عبوة إعادة تعبئة|
L45|Wet wipes|مناديل مبللة|
# wall_art
A25|Blue and gold abstract canvas|كانفس تجريدي أزرق وذهبي|
A26|Emerald marble framed canvas|كانفس رخام زمردي بإطار|
A37|Gold brushstroke framed print|لوحة بضربات فرشاة ذهبية|
A22|Bold abstract poster|بوستر تجريدي جريء|
A23|Line-art portrait print|لوحة وجه خطّية|
A24|Sunrise print in oak frame|لوحة شروق بإطار بلوط|
A30|Three-piece mountain canvas|كانفس جبال من ثلاث قطع|
A27|Neon geometric acrylic print|طباعة أكريليك هندسية نيون|
A29|Botanical wood print|طباعة نباتية على الخشب|
A33|Art deco wall tapestry|معلّقة حائط آرت ديكو|
A34|Sun wall banner|معلّقة قماش برسمة شمس|
A36|Botanical wallpaper|ورق حائط نباتي|
A38|Gold arched mirror|مرآة ذهبية مقوّسة|
# skincare
rp:72|Glass serum and cream|سيروم وكريم في عبوات زجاج|
C7|Gold dropper serum|سيروم بقطّارة ذهبية|
C15|Gold lid face cream|كريم وجه بغطاء ذهبي|
C11|Rose gold face mist|بخاخ وجه روز جولد|
C9|Mint foaming cleanser|غسول رغوي نعناعي|
C20|Mint day cream tube|كريم نهاري في أنبوب نعناعي|
C5|Gradient pump lotion|لوشن بمضخة وألوان متدرّجة|
C2|Clean white toner|تونر في عبوة بيضاء بسيطة|
# haircare
rp:73|Teal shampoo and conditioner|شامبو وبلسم بلون أخضر مزرقّ|
C3|Sage botanical shampoo|شامبو بالأعشاب|
C12|Black and gold shampoo|شامبو أسود وذهبي|
C10|Striped hair spray|بخاخ شعر مقلّم|
C46|Hair wax tin|شمع شعر في علبة معدنية|
C45|Beard oil|زيت لحية|
# body_care
rp:74|Coral body care duo|ثنائي عناية بالجسم مرجاني|
C18|Blush hand cream|كريم يد وردي|
C44|Blush body mist|بخاخ جسم وردي|
C6|Botanical body oil|زيت جسم بالأعشاب|
C21|White deodorant stick|مزيل عرق أبيض|
L35|Hand soap|صابون يد سائل|
# soap
rp:75|Olive oil soap bars|صابون زيت زيتون|
C48|Pastel soap bars|صابون بألوان هادئة|
A6|Gold seal round soap|صابونة دائرية بختم ذهبي|
A7|Boxed soap bar|صابونة في علبة|
# fragrance
rp:76|Oud perfume with box|عطر عود مع علبة|
C41|Three-bottle perfume collection|مجموعة من ثلاثة عطور|
C47|Black cap aftershave|عطر بعد الحلاقة بغطاء أسود|
C42|Amber oil roller|رول زيت عطري|
C14|Gold cap roll-on|رول عطري بغطاء ذهبي|
C43|Bakhoor gift box|علبة بخور فاخرة|
C4|Frosted square perfume|عطر في زجاجة مربعة|
# makeup
rp:77|Green and gold makeup set|طقم مكياج أخضر وذهبي|
C24|Gold bullet lipstick|أحمر شفاه بعلبة ذهبية|
C25|Nude liquid lipstick|أحمر شفاه سائل|
C26|Pink shimmer gloss|ملمّع شفاه وردي|
C34|Twelve-shade palette|باليت من 12 لونًا|
C36|Coral blush compact|أحمر خدود مرجاني|
C35|Compact powder|بودرة مضغوطة|
C37|Champagne highlighter|هايلايتر شمبانيا|
C29|Foundation bottle|كريم أساس|
C30|Concealer wand|كونسيلر|
C31|Black and gold mascara|ماسكارا سوداء وذهبية|
C32|Liquid eyeliner|آيلاينر سائل|
C39|Nail polish trio|ثلاثة ألوان طلاء أظافر|
C40|Seven-piece brush set|طقم فرش من سبع قطع|
# hotel_amenities
rp:78|Navy and gold amenity set|طقم مستلزمات كحلي وذهبي|
A20|Amenity tray|صينية مستلزمات الضيوف|
A1|Shampoo bottle|شامبو|
A5|Refillable wall dispenser|موزّع حائط قابل لإعادة التعبئة|
A8|Dental kit|طقم أسنان|
A9|Shaving kit|طقم حلاقة|
A10|Vanity kit|طقم عناية|
A11|Sewing kit|طقم خياطة|
A12|Shoe shine kit|طقم تلميع أحذية|
A13|Shower cap|غطاء شعر للاستحمام|
A15|Laundry bag|حقيبة غسيل|
A17|Key card holder|حافظة بطاقة الغرفة|
A18|Tea and coffee tray|صينية شاي وقهوة|
A19|Notepad and pen|دفتر وقلم|
# medical_disposables
rp:79|Mask and wipes range|مجموعة كمامات ومناديل|
H1|Nitrile gloves|قفازات نيتريل|
H2|Sterile surgical gloves|قفازات جراحية معقّمة|
H3|Surgical masks|كمامات جراحية|
H7|Bouffant caps|أغطية رأس طبية|
H8|Shoe covers|أغطية أحذية|
H9|Examination couch roll|رول سرير الكشف|
H10|Underpads|مفارش امتصاص|
H54|Syringes|محاقن|
H55|Needles|إبر|
H56|IV cannulas|كانيولا وريدية|
H57|IV infusion sets|أطقم محاليل وريدية|
H58|Alcohol swabs|مسحات كحول|
H62|Face shields|واقيات وجه|
H64|Disposable aprons|مرايل أحادية الاستخدام|
H63|Adult diapers|حفاضات كبار|
# lab_consumables
rp:80|Lab bench set|مجموعة مستلزمات معمل|
H46|Blood collection tubes|أنابيب سحب الدم|
H43|Pipette tips|رؤوس ماصّات|
H44|Microcentrifuge tubes|أنابيب طرد مركزي دقيقة|
H45|Cryovials|أنابيب تبريد|
H38|Test tubes|أنابيب اختبار|
H50|Culture plates|أطباق زراعة|
H37|Sample containers|عبوات عينات|
H48|Swabs and transport tubes|مسحات وأنابيب نقل|
H49|Microscope slides|شرائح مجهر|
H51|Serological pipettes|ماصّات مدرّجة|
H39|Laboratory glassware|زجاجيات معمل|
H41|Diagnostic test kit|طقم اختبار تشخيصي|
H42|Laboratory coat|بالطو معمل|
# first_aid_kit
rp:81|First-aid case|حقيبة إسعافات أولية|
H60|Plasters|لاصقات جروح|
H12|Bandages|أربطة طبية|
H14|Wound dressings|ضمادات جروح|
H11|Gauze swabs|شاش طبي|
H13|Cotton roll|رول قطن طبي|
H59|Medical adhesive tape|شريط طبي لاصق|
# medical_textiles
rp:82|Clinic sheets and covers|ملايات وأغطية للعيادات|
H6|Surgical drape|غطاء جراحي|
H4|Isolation gown|رداء عزل|
H5|Reinforced surgical gown|رداء جراحي مقوّى|
W27|Patient gown|رداء مريض|
# medical_furniture
H16|Electric hospital bed|سرير مستشفى كهربائي|
H17|Examination couch|سرير كشف|
H18|Medical trolley|عربة طبية|
H19|Medicine cabinet|خزانة أدوية|
H20|Patient recliner|كرسي مريض قابل للإمالة|
H21|Wheelchair|كرسي متحرك|
H22|Walker|مشّاية|
H24|Bedside cabinet|خزانة بجانب السرير|
H36|Dental chair|كرسي أسنان|
# orthopaedic
H26|Hinged knee brace|دعامة ركبة بمفصل|
H27|Ankle brace|دعامة كاحل|
H28|Wrist support|دعامة معصم|
H29|Lumbar support belt|حزام دعم الظهر|
H30|Cervical collar|دعامة رقبة|
H31|Arm sling|حمّالة ذراع|
H32|Orthotic insoles|فرش أحذية طبي|
H23|Forearm crutches|عكازات|
# dates
rp:83|Dates gift box, black and gold|علبة تمر سوداء وذهبية|
O10|Ivory dates box|علبة تمر عاجية|
O8|Green welcome dates box|علبة تمر ترحيبية خضراء|
O11|Stuffed dates tray|صينية تمر محشي|
# dried_fruits_nuts
rp:84|Dried fruit and nut jars|برطمانات فواكه مجففة ومكسرات|
O22|Mixed nuts pouch|كيس مكسرات مشكلة|
O23|Dried fruit pouch|كيس فواكه مجففة|
# coffee
rp:85|Burgundy coffee bag|كيس قهوة عنابي|
O16|Terracotta specialty coffee bag|كيس قهوة مختصة بلون الطوب|
O3|Navy ground coffee|قهوة مطحونة في كيس كحلي|
O17|Arabic coffee pack|عبوة قهوة عربية|
O2|Coffee capsule box|علبة كبسولات قهوة|
O4|Instant coffee sachets|أكياس قهوة سريعة التحضير|
# tea_herbs
rp:86|Floral tea tin|علبة شاي معدنية مزهّرة|
O18|Sage loose tea tin|علبة شاي سائب خضراء|
O1|Tea bag gift box|علبة هدايا أكياس شاي|
O19|Herbal tea box|علبة شاي أعشاب|
# honey
rp:88|Honey jar|برطمان عسل|
rp:87|Extra virgin olive oil|زيت زيتون بكر ممتاز|
O20|Olive oil, botanical label|زيت زيتون بملصق نباتي|
O15|Honey with vintage label|عسل بملصق كلاسيكي|
O24|Red berry jam|مربى توت أحمر|
O25|Tahini spread|طحينة|
# spices
rp:89|Coloured spice tins|علب توابل ملوّنة|
O21|Spice jar trio|ثلاثة برطمانات توابل|
L16|Six-jar spice set|طقم من ستة برطمانات توابل|
# chocolate_sweets
O13|Black and gold chocolate box|علبة شوكولاتة سوداء وذهبية|
O12|Art deco chocolate bar|لوح شوكولاتة بغلاف آرت ديكو|
O14|Arabic sweets tray|صينية حلويات شرقية|
O9|Snack pack|كيس سناكس|
# drinks
O27|Wave soft drink can|علبة مشروب غازي بنقشة أمواج|
O26|Fresh orange juice|عصير برتقال|
O7|Frosted glass water bottle|زجاجة مياه مصنفرة|
O29|Syrup bottle|زجاجة شراب مركّز|
O28|Energy drink can|علبة مشروب طاقة|
# mailer_box
rp:90|White mailer, coral inside|علبة شحن بيضاء من الداخل مرجانية|
G28|Navy mailer with paper fill|علبة شحن كحلية بحشو ورقي|
K1|Wave print shipping carton|كرتونة شحن بنقشة أمواج|
G24|Navy box with security seal|علبة كحلية بختم أمان|
# rigid_gift_box
rp:91|Black rigid box|علبة صلبة سوداء|
K30|Navy magnetic box|علبة مغناطيسية كحلية|
K33|Emerald book box|علبة كتاب زمردية|
K31|Ivory box with ribbon|علبة عاجية بشريط|
K32|Black drawer box|علبة بدرج سوداء|
K35|Marble hexagon box|علبة سداسية بنقشة رخام|
K38|Navy watch box|علبة ساعات كحلية|
K37|Black perfume box|علبة عطر سوداء|
K39|Oak wooden box|علبة خشب بلوط|
K40|Cream leatherette box|علبة كريمية بملمس الجلد|
K44|Gold chocolate box|علبة شوكولاتة ذهبية|
K34|Blush tube box|علبة أسطوانية وردية|
# folding_carton
rp:92|Green cosmetic carton|علبة مستحضرات خضراء|
K3|White botanical carton|علبة بيضاء بنقشة نباتية|
K9|Navy bottle carton|علبة زجاجة كحلية|
K7|Striped food carton|علبة طعام مقلّمة|
K6|Dotted gable box|علبة بمقبض منقّطة|
K4|Window carton|علبة بنافذة شفافة|
K5|Kraft pillow box|علبة وسادة كرافت|
K43|Navy and white shoe box|علبة أحذية كحلية وبيضاء|
# paper_shopping_bag
rp:93|Blue lattice shopping bag|شنطة تسوق بنقشة زرقاء|
K12|Deco print rope-handle bag|شنطة بنقشة ديكو ومقبض حبل|
K42|Black and gold luxury bag|شنطة فاخرة سوداء وذهبية|
B15|Navy and gold leaf bag|شنطة كحلية بأوراق ذهبية|
K13|Botanical kraft bag|شنطة كرافت بنقشة نباتية|
K11|Kraft bag with emblem|شنطة كرافت بشعار|
# standup_pouch
rp:94|Red pouch with window|كيس أحمر بنافذة|
K18|Sage pouch, foil leaves|كيس أخضر بأوراق لامعة|
K20|Matte black coffee bag|كيس قهوة أسود مطفي|
K19|Kraft pouch with window|كيس كرافت بنافذة|
# cups
rp:95|Printed cups in carrier|أكواب مطبوعة مع حامل|
G1|Wave print hot cup|كوب ساخن بنقشة أمواج|
G2|Double-wall kraft cup|كوب كرافت بطبقتين|
G4|Embossed cup sleeve|غلاف كوب بنقشة بارزة|
G3|Clear cold cup|كوب بارد شفاف|
# takeaway_boxes
rp:96|White boxes, green band|علب بيضاء بشريط أخضر|
G8|Black burger box|علبة برجر سوداء|
G9|Striped fries scoop|علبة بطاطس مقلّمة|
G10|Sandwich wedge|علبة ساندويتش|
G11|Salad container|علبة سلطة|
G6|Brushstroke food bowl|وعاء طعام بضربات فرشاة|
G12|Terrazzo deli container|علبة أطعمة بنقشة تيرازو|
G13|Foil container with lid|علبة ألومنيوم بغطاء|
G14|Bagasse plates|أطباق من ألياف القصب|
G15|Wooden cutlery set|أدوات مائدة خشبية|
G17|Paper straws|شفاطات ورقية|
G18|Emerald printed napkins|مناديل مطبوعة زمردية|
# food_bags
rp:97|Bakery bags with window|أكياس مخبوزات بنافذة|
K14|Kraft food bag with sun|كيس طعام كرافت بشمس|
G7|Printed fold-top box|علبة مطبوعة بغطاء مطوي|
G19|Printed greaseproof paper|ورق مقاوم للدهون مطبوع|
# cosmetic_bottles
rp:98|Glass bottle range|مجموعة عبوات زجاج|
C6|Amber bottle, botanical label|زجاجة كهرمانية بملصق نباتي|
C7|Gold dropper bottle|زجاجة بقطّارة ذهبية|
C3|Sage embossed bottle|عبوة خضراء بنقشة بارزة|
C12|Black and gold bottle|عبوة سوداء وذهبية|
C19|Navy airless bottle|عبوة كحلية مفرغة من الهواء|
C18|Blush squeeze tube|أنبوب وردي|
M41|Pump bottle range|مجموعة عبوات بمضخة|
M42|Cosmetic tube range|مجموعة أنابيب مستحضرات|
# glass_jars
rp:99|Labelled jar range|برطمانات بملصقات|
C15|Gold lid cosmetic jar|برطمان مستحضرات بغطاء ذهبي|
L15|Jars with wood lids|برطمانات بأغطية خشب|
M37|Clear jars, gold lids|برطمانات شفافة بأغطية ذهبية|
# labels_stickers
rp:100|Red sticker sheet|ورقة ملصقات حمراء|
K23|Navy roll labels|رول ملصقات كحلي|
K27|Gold foil seals|أختام ذهبية لامعة|
G24|Security label|ملصق أمان|
# hang_tags
rp:101|Green foil hang tags|بطاقات تعليق خضراء|
K24|Navy and kraft tags|بطاقات كحلية وكرافت|
Q50|Mixed hang tag set|مجموعة بطاقات تعليق|
# woven_labels
rp:102|Navy woven labels|ليبلات منسوجة كحلية|
K25|Tonal navy labels|ليبلات كحلية بنفس الدرجة|
Q40|Black and white labels|ليبلات سوداء وبيضاء|
Q41|Satin care labels|ليبلات عناية ساتان|
# shipping_packaging
K1|Wave print carton|كرتونة بنقشة أمواج|
G25|Coral courier bag|كيس شحن مرجاني|
K17|Black bubble mailer|ظرف فقاعات أسود|
K29|Printed packing tape|شريط تغليف مطبوع|
G27|Stretch film|فيلم تغليف|
G29|Corner protectors|واقيات زوايا|
G30|Wooden pallet|باليت خشب|
G31|Bulk bag (FIBC)|كيس جامبو|
G32|Wooden crate|صندوق خشب|
# notebooks
rp:103|Navy embossed notebooks|دفاتر كحلية بنقشة بارزة|
cg:x_softcover_notebooks|Printed softcover notebooks|دفاتر مطبوعة بغلاف مرن|
cg:x_weekly_planner|Coral print weekly planner|مفكرة أسبوعية بنقشة مرجانية|
A19|Gradient notepad and pen|دفتر متدرّج وقلم|
rp:105|Engraved metal pens|أقلام معدنية محفورة|
# mugs_bottles
rp:104|Navy mug and steel bottle|كوب وزجاجة فولاذ كحليان|
cg:x_sports_bottles|Coral sport bottles|زجاجات رياضية مرجانية|
cg:x_shaker_bottles|Printed shakers|شيكر مطبوع|
cg:x_espresso_cups|Patterned espresso cups|فناجين إسبريسو بنقشات|
cg:x_mug_gift_box|Mug gift box|علبة هدايا أكواب|
# corporate_gift_set
rp:106|Welcome gift box|علبة هدية ترحيبية|
cg:set_vip|VIP leather gift box|علبة هدايا جلد لكبار الشخصيات|
cg:set_welcome|New employee welcome box|علبة ترحيب بالموظف الجديد|
cg:set_ramadan_eid|Ramadan and Eid gift box|علبة هدايا رمضان والعيد|
cg:x_bakhoor_box|Bakhoor gift box|علبة هدايا بخور|
cg:x_award_box|Award box|علبة جوائز|
cg:x_leather_desk_tray|Green leather desk tray|صينية مكتب جلد خضراء|
cg:x_coin_pouches|Embossed coin pouches|محافظ عملات بنقشة بارزة|
# printed_materials
G33|Gold edge business cards|كروت شخصية بحافة ذهبية|
G42|Embossed presentation folder|فولدر عروض بنقشة بارزة|
G36|Booklet and catalogue|كتيّب وكتالوج|
G35|Tri-fold brochure|بروشور ثلاثي الطي|
G34|Overprint flyer|فلاير بألوان متداخلة|
G38|Abstract poster|بوستر تجريدي|
G37|Restaurant menu cover|غلاف قائمة طعام|
G43|Table tent card|بطاقة طاولة|
G41|Letterhead set|طقم أوراق رسمية|
G39|Embossed thank-you card|بطاقة شكر بنقشة بارزة|
G44|Door hanger|علّاقة باب|
G46|Gift voucher|قسيمة هدية|
G45|Roll-up banner|رول أب|
# phone_tech
X36|Black marble phone case|كفر هاتف بنقشة رخام أسود|
X35|Clear floral phone case|كفر شفاف مزهّر|
X39|Leather-look wallet case|كفر محفظة بملمس الجلد|
X40|Marble tablet folio|حافظة تابلت بنقشة رخام|
X42|Mint earbuds case|كفر سماعات نعناعي|
X43|Marble phone grip|مقبض هاتف بنقشة رخام|
X46|Navy power bank|باور بانك كحلي|
X47|Gradient mouse pad|لوحة ماوس متدرّجة|
X48|Leather cable roll|منظم كابلات جلد|
cg:x_usb_drives|USB drives|فلاشات USB|
cg:x_travel_adapter|Travel adapters|محوّلات سفر|
# pendant_light
rp:107|Amber ribbed glass pendant|معلّقة زجاج كهرماني مضلّع|
I6|Three opal globes|ثلاث كرات أوبال معلّقة|
I7|Brass globe chandelier|ثريا نحاسية بكرات|
I11|Brushed brass linear light|إضاءة خطّية نحاسية|
S102|Single globe pendant|معلّقة كروية|
I1|Amber filament bulbs|لمبات فتيل كهرمانية|
# table_floor_lamps
rp:108|Terracotta table lamp|أباجورة بلون الطوب|
I9|Sage ceramic lamp|أباجورة سيراميك خضراء|
S101|Green table lamp, linen shade|أباجورة خضراء بغطاء كتان|
I10|Black arc floor lamp|مصباح أرضي أسود مقوّس|
S100|Walnut floor lamp|مصباح أرضي جوز|
# led_panel
rp:109|LED panel and downlight|لوحة LED وسبوت|
I2|Frameless LED panel|لوحة LED بدون إطار|
I3|Gold trim downlights|سبوتات بإطار ذهبي|
I4|Black track lights|إضاءة تراك سوداء|
I5|Curved LED profile|بروفايل LED منحنٍ|
I8|Half-moon wall light|إضاءة حائط نصف دائرية|
I12|Smart colour bulbs|لمبات ذكية ملوّنة|
# outdoor_lighting
I14|Landscape spike light|سبوت حدائق|
I13|Garden bollard|عمود إضاءة حدائق|
I15|Outdoor wall light|إضاءة حائط خارجية|
I18|Solar garden lights|إضاءة حدائق شمسية|
I20|Festoon lights|حبل إضاءة|
I17|LED floodlight|كشاف LED|
I16|Street light|عمود إنارة شوارع|
I19|Solar street light|عمود إنارة شمسي|
# cables_sockets
rp:110|Sockets, switches and cables|مقابس ومفاتيح وكابلات|
I22|Brushed brass socket|مقبس نحاسي|
I21|Switches in four finishes|مفاتيح بأربعة تشطيبات|
I23|Black glass smart switch|مفتاح ذكي زجاج أسود|
I24|Cube extension socket|مشترك كهرباء مكعّب|
I28|Coloured cables|كابلات ملوّنة|
I29|Circuit breakers|قواطع كهربائية|
I26|Distribution board|لوحة توزيع|
# small_appliances
I31|Sage gooseneck kettle|غلاية خضراء بعنق طويل|
I32|Blush toaster|محمصة خبز وردية|
I33|Glass blender|خلاط زجاج|
I34|White coffee machine|ماكينة قهوة بيضاء|
I35|Black air fryer|قلاية هوائية سوداء|
I37|Garment steamer|مكواة بخار عمودية|
I38|Hotel kettle tray|طقم غلاية فندقي|
I40|Ceiling fan with oak blades|مروحة سقف بريش بلوط|
# household_plastics
rp:111|Food container set|طقم علب حفظ طعام|
L17|Glass containers, sage lids|علب زجاج بأغطية خضراء|
M23|Pastel storage boxes|صناديق تخزين بألوان هادئة|
M24|Storage baskets|سلال تخزين|
M26|Sage pedal bin|سلة مهملات بدواسة خضراء|
M28|Bathroom organiser|منظم حمام|
M27|Drawer organiser|منظم أدراج|
M30|Black clothes hangers|شماعات ملابس سوداء|
# containers_crates
rp:112|Stackable blue crates|صناديق زرقاء قابلة للتكديس|
M43|Sage folding crates|صناديق خضراء قابلة للطي|
M38|Buckets with lids|دلاء بأغطية|
M44|Blue plastic pallet|باليت بلاستيك أزرق|
M45|Blue drum|برميل أزرق|
M46|Vertical water tank|خزان مياه رأسي|
M39|Meal tray|صينية وجبات|
# rubber_products
rp:113|Mats, seals and rings|دواسات وحلقات وموانع تسرب|
M50|Patterned rubber mats|دواسات مطاط بنقشات|
M51|Gym floor tiles|بلاط مطاط للجيم|
M53|Seals and gaskets|موانع تسرب وجوانات|
M52|Green garden hose|خرطوم حديقة أخضر|
M54|Door stops|مصدّات أبواب|
# planters_garden
M33|Charcoal tall planters|أحواض زرع طويلة داكنة|
M55|White fibreglass planters|أحواض فايبر جلاس بيضاء|
M32|Terracotta and sage pots|أصص بلون الطوب والأخضر|
M35|Sage watering can|إبريق ري أخضر|
M34|Outdoor storage bench|صندوق تخزين خارجي بمقعد|
M52|Garden hose with brass nozzle|خرطوم حديقة برأس نحاسي|
# aluminium_profiles
rp:114|Colour-coated profiles|قطاعات بألوان متعددة|
M21|Raw aluminium profiles|قطاعات ألومنيوم خام|
N40|Anthracite window|نافذة ألومنيوم رمادية داكنة|
N52|Wood-look louvres|كاسرات شمس بمظهر الخشب|
N53|White pergola|برجولة بيضاء|
N54|Black railing|درابزين أسود|
N44|Curtain wall unit|وحدة واجهة زجاجية|
N47|Champagne cladding panel|لوح تكسية بلون الشمبانيا|
M20|Aluminium step ladder|سلم ألومنيوم|
# metal_furniture_parts
rp:115|Furniture legs and brackets|أرجل وزوايا أثاث|
M18|Soft-close drawer slides|مجاري أدراج بإغلاق هادئ|
M16|Concealed hinges|مفصلات مخفية|
M19|Brass corner fittings|زوايا نحاسية للأثاث|
# metal_kitchenware
rp:116|Steel pot set|طقم قدور فولاذ|
M1|Cookware set, gold handles|طقم حلل بمقابض ذهبية|
M3|Brushed gold trays|صواني ذهبية|
M7|Hammered gold bowls|أوعية ذهبية مطروقة|
M2|Steel frying pan|مقلاة فولاذ|
L10|Gold cutlery set|طقم أدوات مائدة ذهبي|
# hardware
rp:117|Handles and knobs range|مجموعة مقابض|
M14|Lever door handles|مقابض أبواب|
M15|Cabinet handles|مقابض خزائن|
M17|Smart door lock|قفل باب ذكي|
M6|Black bathroom fittings|إكسسوارات حمام سوداء|
M16|Cabinet hinges|مفصلات خزائن|
# shelving_racking
M9|Warehouse pallet racking|أرفف باليتات للمستودعات|
M8|Shop gondola shelving|أرفف عرض للمتاجر|
S95|Five-shelf metal rack|رف معدني بخمسة مستويات|
M10|Clothing display rail|ستاند عرض ملابس|
M12|Sage steel cabinet|خزانة فولاذ خضراء|
S59|Navy metal lockers|خزائن معدنية كحلية|
M11|Navy tool cabinet|خزانة عدد كحلية|
# tiles_ceramics
rp:118|Tile colour range|مجموعة ألوان بلاط|
N14|Sage glossy wall tile|بلاط حائط أخضر لامع|
N18|White 3D wave tile|بلاط أبيض بأمواج بارزة|
N17|Blush hexagon mosaic|موزاييك سداسي وردي|
N15|Polished marble porcelain|بورسلين بمظهر الرخام|
N16|Dark travertine porcelain|بورسلين ترافرتين داكن|
N13|Concrete-look floor tile|بلاط أرضيات بمظهر الخرسانة|
N70|Green and blush terrazzo|تيرازو أخضر ووردي|
# marble_granite
rp:119|Marble and granite samples|عينات رخام وجرانيت|
N1|Calacatta Viola slabs|ألواح رخام كالاكاتا فيولا|
N6|Green onyx wall|حائط أونيكس أخضر|
N9|Deep blue granite|جرانيت أزرق داكن|
N7|Marble herringbone mosaic|موزاييك رخام متعرّج|
N3|Marble kitchen island|جزيرة مطبخ رخام|
N10|Black leathered granite|جرانيت أسود بملمس الجلد|
N12|Granite stairs|درج جرانيت|
N8|Marble home accessories|إكسسوارات منزلية رخام|
# sanitaryware
rp:120|Wall-hung basin, brass tap|حوض معلّق بخلاط نحاسي|
N4|Green marble basin|حوض رخام أخضر|
N19|Terracotta vessel basin|حوض بلون الطوب|
N23|Oval freestanding bath|حوض استحمام بيضاوي|
N20|Matte white wall-hung WC|مرحاض معلّق أبيض مطفي|
N28|Brushed gold shower set|طقم دش ذهبي|
N25|Fluted oak vanity|وحدة حوض بلوط مضلّعة|
N24|Slate shower tray|قاعدة دش داكنة|
N36|Walk-in shower screen|حاجز دش زجاجي|
N27|Backlit pebble mirror|مرآة مضيئة بشكل حصاة|
N29|White and gold accessories|إكسسوارات حمام أبيض وذهبي|
# paints
rp:121|Interior paint range|مجموعة دهانات داخلية|
N84|Tile adhesive and grout|لاصق بلاط وروبة|
N85|Waterproofing membrane|عازل مياه|
# doors_windows
N41|Bronze pivot door|باب برونزي محوري|
N55|Walnut door|باب جوز|
N59|Oak sliding barn door|باب بلوط منزلق|
N56|Grey security door|باب أمان رمادي|
N57|Fire-rated door|باب مقاوم للحريق|
N60|Black folding glass door|باب زجاج أسود قابل للطي|
N43|Black grid partition|فاصل زجاجي بشبكة سوداء|
N61|Oak and glass partition|فاصل زجاج وبلوط|
N40|Anthracite window|نافذة رمادية داكنة|
N33|Bronze fluted glass|زجاج برونزي مضلّع|
N37|Glass stair railing|درابزين زجاج للسلالم|
# flooring_panels
N62|Light oak slat panel|لوح شرائح بلوط فاتح|
N63|Charcoal slat panel|لوح شرائح داكن|
N74|Engineered oak floor|أرضية بلوط|
N71|Oak SPC flooring|أرضية SPC بلون البلوط|
N72|Herringbone vinyl|فينيل بنقشة متعرّجة|
N75|Ash laminate|باركيه لون الدردار|
N51|Wood-look cladding|تكسية بمظهر الخشب|
N68|Oak slat ceiling|سقف شرائح بلوط|
N69|Wave wall panel|لوح حائط بأمواج|
# cotton_fabric
rp:122|Poplin and twill rolls|رولات بوبلين وتويل|
rp:123|Raw denim rolls|رولات دنيم خام|
Q5|Deep indigo denim|دنيم نيلي داكن|
Q1|Sky blue poplin|بوبلين أزرق سماوي|
Q2|Olive twill|تويل زيتي|
Q3|Teal canvas|قماش سميك أخضر مزرقّ|
Q4|Blush sateen|ساتين قطني وردي|
Q8|Pale blue oxford|أكسفورد أزرق فاتح|
Q6|Cream muslin|موسلين كريمي|
Q22|Navy and silver jacquard|جاكار كحلي وفضي|
Q24|Emerald crêpe|كريب زمردي|
Q26|Sapphire velvet|مخمل أزرق ياقوتي|
Q28|Terracotta upholstery fabric|قماش تنجيد بلون الطوب|
# linen
rp:124|Sage washed linen|كتان مغسول أخضر|
Q9|Sage linen|كتان أخضر هادئ|
Q10|Cotton-linen blend|خليط قطن وكتان|
# knits
rp:125|Jersey and rib rolls|رولات جيرسيه وريب|
Q11|Heather grey jersey|جيرسيه رمادي|
Q12|Coral rib knit|ريب مرجاني|
Q14|Navy piqué|بيكيه كحلي|
Q15|Charcoal and oatmeal fleece|فليس رمادي وشوفاني|
Q16|Dusty pink French terry|تيري فرنسي وردي|
Q18|Waffle knit|نسيج وافل|
Q19|Terry towelling|قماش مناشف|
Q27|Ivory bouclé|بوكليه عاجي|
# trims
rp:126|Zips, buttons and cords|سحّابات وأزرار وحبال|
Q46|Metal zips|سحّابات معدنية|
Q47|Horn, pearl and metal buttons|أزرار قرن ولؤلؤ ومعدن|
Q39|Embroidery thread|خيوط تطريز|
Q38|Sewing thread cones|بكرات خيوط خياطة|
Q43|Satin ribbons|شرائط ساتان|
Q44|Geometric lace|دانتيل بنقشة هندسية|
Q42|Elastic bands|أشرطة مطاطية|
Q48|Drawcords|حبال شد|
Q49|Webbing|أشرطة منسوجة|
Q41|Care labels|ليبلات عناية|
'''
import more
def items():
    out={};d=None
    for l in (ITEMS+more.ITEMS).strip().splitlines():
        if not l: continue
        if l.startswith('# '): d=l[2:].strip();out.setdefault(d,[]);continue
        p,n,a,g=(l.split('|')+[''])[:4];out[d].append((p,n,a,g))
    return out
