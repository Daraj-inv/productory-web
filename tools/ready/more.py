# Second set of finished products (2025-12-25), same line format as ITEMS in finished.py:
#   photo | English name | Arabic name | who
# The "# name" lines are price groups: an existing door of finished.py, or one of PRICE below.
SETS={ # two-letter sets: (zip name, may hold *; folder name patterns split by |)
 'fr':('furniture_catalog*|productory_furniture_catalog_photography','{:0>2}._'),
 'el':('productory_lighting_catalogue_photography|productory_electrical_catalogue_photography','{:0>2}_a_|{:0>2}a_'),
 'bm':('productory_materials_catalogue_generator|building_material_catalogue_generator','{:0>2}_a_|{:0>2}a_'),
 'mp':('productory_metal_plastic_catalogue_photography|productory_materials_catalogue_photography','{:0>2}_a_|mp_{:0>2}_a_'),
 'in':('industrial_product_catalogue_photography','{:0>2}_a_'),
 'hk':('home_goods_mockup_catalogue','hk_{:0>2}_a_'),
 'df':('dried_fruit_catalogue_photography','df_{:0>2}_a_'),
}
# None = "Price on request": made to order, a sample price would mislead
PRICE={'large_appliances':'from.LARGEAPP','cooling':'from.COOLING','hotel_appliances':'from.COOLING','air_conditioners':'from.LARGEAPP',
 'metal_parts':None,'machinery':None,'prefab':None,'dental_lab':'from.MED','technical_fabric':'from.FABRIC'}
ITEMS='''
# dining_chair
R2|Bouclé dining chair|كرسي سفرة بوكليه|
R4|Navy padded aluminium chair|كرسي ألومنيوم بتنجيد كحلي|
R5|Brushed aluminium slat chair|كرسي ألومنيوم بظهر شرائح|
fr5|Stackable aluminium chairs|كراسي ألومنيوم قابلة للتكديس|
R7|Natural rattan armchair|كرسي راتان طبيعي بذراعين|
R8|Dark bentwood café chair|كرسي كافيه خشب منحنٍ داكن|
R9|Stacking banquet chair, navy|كرسي قاعات كحلي قابل للتكديس|
R11|Oak folding chair|كرسي بلوط قابل للطي|
# armchair
R14|Cream cushioned rocking chair|كرسي هزاز بوسائد كريمية|
# stools_benches
fr15|Dark oak bar stool|كرسي بار بلوط داكن|
R18|Low oak stool|مقعد منخفض من البلوط|
fr19|Solid oak bench|بنش بلوط|
# sofa
R24|Navy corner sofa|كنبة زاوية كحلية|
R26|Cream floor majlis set|جلسة مجلس أرضية كريمية|
R27|Oak daybed|شيزلونج بلوط|
fr62|Charcoal three-seater office sofa|كنبة مكتب رمادية بثلاثة مقاعد|
# dining_table
R28|Walnut six-seater dining table|طاولة سفرة جوز لستة أشخاص|
R30|Glass and steel dining table|طاولة سفرة زجاج وستانلس|
R34|Marble top high table|طاولة مرتفعة بسطح رخام|
R35|Stainless steel bistro table|طاولة بيسترو ستانلس ستيل|
R36|White folding event table|طاولة مناسبات بيضاء قابلة للطي|
fr36|Oak top folding table|طاولة بسطح بلوط قابلة للطي|
fr38|Oval extendable oak table|طاولة بلوط بيضاوية قابلة للتمديد|
# bed_frame
fr39|Blue channelled velvet bed|سرير مخمل أزرق بخطوط طولية|
fr40|Walnut platform bed|سرير جوز منخفض|
fr41|Black arched metal bed|سرير معدن أسود بظهر مقوّس|
fr42|Oak bunk bed|سرير بلوط بطابقين|
fr43|Pocket-spring mattress|مرتبة سوست منفصلة|
fr64|Navy upholstered headboard|ظهر سرير منجّد كحلي|
# storage_furniture
fr44|Fluted oak wardrobe|دولاب بلوط بواجهة مضلّعة|
fr45|Smoked glass sliding wardrobe|دولاب جرّار بزجاج مدخّن|
fr46|Sage two-drawer nightstand|كومودينو أخضر بدرجين|
fr47|Walnut six-drawer chest|وحدة جوز بستة أدراج|
fr48|Cream dressing table with mirror|تسريحة كريمية بمرآة|
fr89|Walnut and steel open bookcase|مكتبة مفتوحة من الجوز والمعدن|
fr90|Oak wall shelves|رفوف حائط من البلوط|
fr91|Slatted walnut TV unit|وحدة تلفزيون جوز بشرائح|
fr92|White fluted shoe cabinet|جزامة بيضاء مضلّعة|
fr93|Sage kitchen cabinet with sink|وحدة مطبخ خضراء بحوض|
bm80|Sage modular kitchen cabinets|مطبخ كامل بوحدات خضراء|
fr94|Carved walnut sideboard|بوفيه جوز بواجهة محفورة|
fr95|Oak and white steel shelving|أرفف بلوط ومعدن أبيض|
fr96|Black framed display cabinet|فترينة عرض بإطار أسود|
fr97|Brass arched floor mirror|مرآة أرضية بإطار نحاسي|
fr98|Frameless round wall mirror|مرآة حائط مستديرة بدون إطار|
S98|Walnut framed round wall mirror|مرآة حائط مستديرة بإطار جوز|
# desk
R49|Oak and black steel office desk|مكتب بلوط بأرجل معدن سوداء|
fr49|Slim oak office desk|مكتب بلوط بتصميم رفيع|
fr50|Walnut executive desk with side unit|مكتب مدير جوز بوحدة جانبية|
fr51|Oak and white L-shaped desk|مكتب بلوط وأبيض على شكل L|
fr52|White electric standing desk|مكتب كهربائي أبيض بارتفاع متغيّر|
fr56|Round meeting table with chairs|طاولة اجتماعات مستديرة بكراسيها|
fr57|Walnut boardroom conference table|طاولة مجلس إدارة من الجوز|
fr58|White three-drawer desk pedestal|وحدة أدراج بيضاء أسفل المكتب|
fr59|Sage steel lockers|خزائن موظفين معدنية خضراء|
fr60|Curved fluted reception desk|مكتب استقبال منحنٍ بواجهة مضلّعة|
fr61|Two-person workstation|وحدة عمل لموظفين|
# office_chair
fr53|Grey mesh ergonomic chair|كرسي طبي رمادي بظهر شبكي|
fr54|Slim cognac executive chair|كرسي مدير جلد كونياك رفيع|
fr55|Navy visitor chair with arms|كرسي زوّار كحلي بذراعين|
# hotel_furniture
fr63|Walnut hotel room set|طقم غرفة فندق من الجوز|
fr65|Leather strap luggage rack|حامل حقائب بأحزمة جلدية|
fr66|Walnut minibar cabinet with shelves|وحدة ميني بار جوز بأرفف|
fr67|Curved lobby sofa set|جلسة لوبي منحنية|
fr68|Rust restaurant table set|طاولة مطعم بكراسي بلون الصدأ|
fr69|Champagne aluminium bistro set|طقم بيسترو ألومنيوم شامبين|
fr70|Long banquet table set|طاولة قاعات طويلة بكراسيها|
fr71|Sculpted oak spa treatment bed|سرير سبا من البلوط|
fr72|Brass luggage trolley|عربة حقائب نحاسية|
# outdoor_lounge
fr73|Black aluminium corner lounge set|جلسة زاوية ألومنيوم سوداء|
fr74|Round rattan lounge set|جلسة راتان مستديرة|
fr75|Teak dining set for eight|طقم سفرة تيك لثمانية أشخاص|
fr78|Teak outdoor sofa, green cushions|كنبة خارجية تيك بوسائد خضراء|
fr79|Teak arc hammock|أرجوحة بحامل خشبي مقوّس|
fr80|Cantilever parasol|شمسية بذراع جانبي|
fr81|Louvred aluminium pergola|برجولة ألومنيوم بشرائح متحركة|
# sun_lounger
fr76|Grey aluminium sun lounger|شيزلونج ألومنيوم رمادي|
fr77|Curved rattan sun lounger|شيزلونج راتان منحنٍ|
# kids_furniture
fr82|House-frame kids bed|سرير أطفال على شكل بيت|
fr83|Kids desk and chair, oak and cane|مكتب وكرسي أطفال بلوط وخيزران|
fr84|Natural oak baby crib|سرير مواليد من البلوط|
fr85|Sage classroom desk and chair|مقعد وطاولة فصل باللون الأخضر|
fr86|Oak and white teacher desk|مكتب معلّم بلوط وأبيض|
fr87|Curved oak library bookcase|مكتبة بلوط منحنية|
fr88|Oak nursery furniture set|طقم غرفة مواليد من البلوط|
# pendant_light
fr102|LED ring pendant|معلّقة ليد بحلقات|
el7|Brushed gold ring chandelier|نجفة دائرية ذهبية|
el11|Aluminium linear profile light|إضاءة خطية بقطاع ألومنيوم|
# table_floor_lamps
fr100|Brass arc floor lamp|لمبدير نحاسي مقوّس|
fr101|Opal mushroom table lamp|أباجورة أوبال على شكل فطر|
el10|White shade arc floor lamp|لمبدير مقوّس بغطاء أبيض|
# led_panel
el5|Flexible LED strip|شريط ليد مرن|
# large_appliances
I44|Stainless steel gas cooker|بوتاجاز ستانلس ستيل|
I45|Black built-in oven|فرن مدمج أسود|
I46|French-door refrigerator|ثلاجة بأبواب فرنسية|
I47|White upright freezer|فريزر رأسي أبيض|
I48|Front-load washing machine|غسالة بتحميل أمامي|
el50|White water dispenser|مبرّد مياه أبيض|
I50|Water dispenser with black panel|مبرّد مياه بواجهة سوداء|
# air_conditioners
I49|Split air conditioner|تكييف سبليت|
el49|Split air conditioner with outdoor unit|تكييف سبليت بالوحدة الخارجية|
# cooling
I39|Brushed steel tower fan|مروحة عمودية ستانلس|
el39|White tower fan|مروحة عمودية بيضاء|
I41|Louvred exhaust fan|شفاط هواء بشرائح|
el41|Flat front exhaust fan|شفاط هواء بواجهة مسطحة|
I42|Panel heater with oak legs|دفاية لوحية بأرجل بلوط|
el42|White panel heater|دفاية لوحية بيضاء|
I43|White wall water heater|سخان مياه حائطي أبيض|
# hotel_appliances
I51|Walnut minibar fridge|ثلاجة ميني بار بإطار جوز|
el51|Black minibar fridge|ثلاجة ميني بار سوداء|
I52|Black electronic room safe|خزنة غرف إلكترونية سوداء|
# small_appliances
el31|White electric kettle|غلاية كهربائية بيضاء|
el32|White two-slice toaster|محمصة خبز بيضاء|
el33|White jug blender|خلاط أبيض بدورق زجاجي|
el35|White air fryer|قلاية هوائية بيضاء|
el36|White hair dryer|مجفف شعر أبيض|
# cables_sockets
I25|Slim power strip|مشترك كهرباء رفيع|
el22|White socket with USB|مقبس أبيض بمنفذ USB|
I27|Clear-cover electrical enclosure|لوحة كهرباء بغطاء شفاف|
el27|Grey steel electrical enclosure|لوحة كهرباء معدنية رمادية|
in16|Fitted control panel|لوحة تحكم مجهزة|
I30|Video intercom|إنتركم فيديو|
# aluminium_profiles
N66|Flush aluminium skirting|وزرة ألومنيوم مدمجة|
N42|Slim aluminium sliding window|شباك ألومنيوم جرّار رفيع|
bm42|Black sliding window, two panels|شباك جرّار أسود بضلفتين|
bm40|Anthracite tilt and turn window|شباك رمادي داكن قلّاب ومفصلي|
N45|Bronze stick curtain wall|واجهة كرتن وول برونزية|
N46|Dark structural glazing curtain wall|واجهة كرتن وول داكنة بدون إطار ظاهر|
N48|Bronze diamond cladding panel|كسوة برونزية بنقشة ماسية|
N50|Ventilated façade cladding panel|كسوة واجهة مهوّاة|
N49|Backlit perforated panel|لوح مخرّم بإضاءة خلفية|
bm49|White perforated façade panel|لوح واجهة أبيض مخرّم|
bm48|Bronze aluminium composite panel|لوح كومبوزيت ألومنيوم برونزي|
mp22|White aluminium display wall|وحدة عرض ألومنيوم بيضاء|
# hardware
mp15|Bar handles and knobs in three finishes|مقابض دواليب بثلاثة تشطيبات|
mp14|Round rose lever door handles|مقابض أبواب بقاعدة دائرية|
mp16|Steel butt and concealed hinges|مفصلات أبواب ودواليب ستانلس|
mp17|Mortise lock and smart door lock|كالون أبواب وقفل ذكي|
mp6|Brushed steel bathroom fittings|إكسسوارات حمام ستانلس|
# metal_kitchenware
mp1|Stainless steel pot set|طقم أواني ستانلس ستيل|
mp2|Stainless steel frying pan|مقلاة ستانلس ستيل|
mp3|Stainless steel trays|صواني ستانلس ستيل|
mp7|Stainless steel mixing bowls|سلطانيات خلط ستانلس ستيل|
mp4|Stainless steel kitchen utensils|أدوات مطبخ ستانلس ستيل|
mp5|White metal storage canisters|علب حفظ معدنية بيضاء|
# shelving_racking
mp11|Red tool cabinet on wheels|دولاب عدة أحمر بعجل|
mp12|Grey steel cabinet|دولاب معدني رمادي|
mp10|Black clothes display rail|حامل ملابس أسود للعرض|
mp13|White tiered display stand|حامل عرض أبيض متدرج|
# metal_parts
in6|Bolts, nuts and washers|مسامير وصواميل وورد|
in7|Compression and torsion springs|زنبركات ضغط ولي|
in1|Stamped metal parts|قطع معدنية مكبوسة|
in2|CNC machined parts|قطع مشغّلة بماكينات CNC|
in10|Bearings and wear parts|رولمان بلي وقطع غيار|
in3|Sheet metal brackets|زوايا وحوامل من الصاج|
in4|Cast metal housings|أغلفة معدنية مسبوكة|
in5|Forged flanges and fittings|فلنشات ووصلات مطروقة|
in12|Welded stainless assembly|تجميعة ستانلس ملحومة|
in11|Steel frame structure|هيكل حديد|
N82|Steel portal frame|هيكل معدني لمبنى صناعي|
in13|Stainless steel storage tank|خزان ستانلس ستيل|
in14|White pressure vessel|خزان ضغط أبيض|
# household_plastics
mp23|Clear and white storage boxes|علب تخزين شفافة وبيضاء|
mp25|White laundry basket|سلة غسيل بيضاء|
mp29|White plastic drawer unit|وحدة أدراج بلاستيك بيضاء|
mp27|Kitchen organiser set|طقم منظمات مطبخ|
mp31|White plastic dinner set|طقم أطباق بلاستيك أبيض|
# containers_crates
mp43|Grey stackable crates|صناديق رمادية قابلة للتكديس|
mp56|White fibreglass water tank|خزان مياه فايبر جلاس أبيض|
# plastic_packaging
mp36|Clear PET bottles|زجاجات PET شفافة|
mp37|Clear plastic jars, white lids|برطمانات بلاستيك بأغطية بيضاء|
mp40|White caps and closures|أغطية وسدادات بيضاء|
in9|Injection moulded parts|قطع بلاستيك بالحقن|
M47|White uPVC pipes and fittings|مواسير ووصلات uPVC بيضاء|
N88|White PPR pipes and fittings|مواسير ووصلات PPR بيضاء|
mp48|White cable ducts|مجاري كابلات بيضاء|
mp49|Grey junction boxes|علب توصيل كهرباء رمادية|
# rubber_products
mp52|Green and black rubber hoses|خراطيم مطاط خضراء وسوداء|
in8|Rubber O-rings and seals|حلقات وجوانات مطاط|
# marble_granite
N2|Honed white marble tile|بلاط رخام أبيض مطفي|
N5|Floating marble stairs|درج رخام معلّق|
N11|Herringbone granite paving|رصف جرانيت بنقشة متعرجة|
bm11|Flamed grey granite pavers|بلاط أرصفة جرانيت رمادي|
bm9|Black galaxy granite slab|لوح جرانيت أسود لامع|
# sanitaryware
N21|White wall-hung bidet|بيديه معلّق أبيض|
N22|White wall-hung urinal|مبولة معلّقة بيضاء|
N26|LED mirrored bathroom cabinet|خزانة حمام بمرآة وإضاءة|
bm19|Round matte white basin|حوض دائري أبيض مطفي|
# doors_windows
N58|White uPVC glazed door|باب uPVC أبيض بزجاج|
M57|White fibreglass door|باب فايبر جلاس أبيض|
N34|Black glass partition with oak door|قاطع زجاج أسود بباب بلوط|
N35|Gold framed glass door|باب زجاج بإطار ذهبي|
N30|Clear tempered glass sheets|ألواح زجاج مقسّى شفاف|
bm31|Laminated glass panel|لوح زجاج مصفّح|
N32|Triple-glazed glass unit|وحدة زجاج ثلاثية|
bm32|Double-glazed glass unit|وحدة زجاج مزدوجة|
# flooring_panels
N64|White wall panel moulding|تجليد حائط أبيض بإطار|
N65|Shadow-gap cornice with light|كرنيش بإضاءة مخفية|
N67|Fluted white column|عمود أبيض مضلّع|
N73|Light concrete vinyl roll|رول فينيل بلون الخرسانة|
bm51|HPL and fibre cement boards|ألواح HPL وفايبر أسمنت|
M58|3D fibreglass wave panel|لوح فايبر جلاس بأمواج بارزة|
N87|White gypsum boards|ألواح جبس بيضاء|
# paints
N86|Insulation boards and roll|ألواح ورول عزل حراري|
bm86|Yellow insulation roll and board|رول ولوح عزل أصفر|
# prefab
N76|Modern prefab villa|فيلا جاهزة حديثة|
N77|Stacked modular building|مبنى جاهز من وحدات متراكبة|
N78|White glass office cabin|كابينة مكتب بيضاء بواجهة زجاج|
bm78|Portable office cabin|كابينة مكتب متنقلة|
N79|Marble and gold bathroom pod|حمام جاهز برخام وذهبي|
bm79|White modular bathroom pod|حمام جاهز أبيض|
bm81|Insulated sandwich wall panel|لوح ساندوتش بانل معزول|
# machinery
in18|Food processing machine|ماكينة تصنيع أغذية|
in19|Vertical packaging machine|ماكينة تعبئة رأسية|
in15|Belt conveyor|سير ناقل|
in21|Industrial mixer|خلاط صناعي|
in22|Centrifugal pump|طلمبة طرد مركزي|
in23|Silent generator set|مولّد كهرباء كاتم للصوت|
in20|Water treatment unit|وحدة معالجة مياه|
in17|Galvanised HVAC ducting|مجاري تكييف مجلفنة|
in24|Drip irrigation parts|مستلزمات ري بالتنقيط|
# dental_lab
H33|Sterile dental instrument kit|طقم أدوات أسنان معقّم|
H34|Dental consumables set|مستهلكات عيادات أسنان|
H35|Dental impression trays|أطباق طبعات أسنان|
H40|Laboratory plastic jugs|دوارق معمل بلاستيك|
H47|Urine and stool containers|عبوات عينات بول وبراز|
H52|Specimen bags|أكياس عينات|
H53|Laboratory wipes|مناديل معمل|
H61|Sterilisation pouches|أكياس تعقيم|
# orthopaedic
H25|IV stand on wheels|حامل محاليل بعجل|
# bed_linen
E1|White sateen sheet set|طقم ملايات ساتان أبيض|
E20|Quilted mattress protector|واقي مرتبة مبطّن|
# duvet_pillow
E5|Hotel standard pillow|مخدة فندقية|
E8|Feather pillow|مخدة ريش|
E14|Ribbed pillow protector|واقي مخدة مضلّع|
# blankets
E30|Grey electric blanket|بطانية كهربائية رمادية|
# table_linen
L19|Lemon and gingham kitchen towels|مناشف مطبخ بنقشة ليمون وكاروهات|
# technical_fabric
Q31|Non-woven fabric rolls|رولات قماش غير منسوج|
Q32|Medical SMS non-woven|قماش طبي SMS غير منسوج|
Q33|Industrial tarpaulin|مشمع صناعي|
Q34|Automotive upholstery fabric|قماش تنجيد سيارات|
Q35|Flame-retardant fabric|قماش مقاوم للاشتعال|
Q36|Geotextile roll|رول جيوتكستايل|
Q37|Filter felt|لباد فلاتر|
Q45|Interlining rolls|رولات فازلين حشو|
# cotton_fabric
Q17|Grey knitted jacquard|جاكار تريكو رمادي|
Q20|Poly-cotton twill|تويل قطن وبوليستر|
Q21|Champagne satin|ساتان شامبين|
# wall_art
A32|Panoramic ocean canvas|كانفاس بحر بانورامي|
A35|Birds in flight wood print|طباعة طيور على خشب|
A39|Cloud wooden wall sign|لوحة خشب على شكل سحابة|
# ceramics_vases
hk28|White ceramic vase|مزهرية سيراميك بيضاء|
hk29|White photo frame|إطار صور أبيض|
hk30|Round white marble decorative tray|صينية رخام أبيض دائرية|
hk32|Woven storage basket with handles|سلة خوص بمقابض|
hk33|White wall clock|ساعة حائط بيضاء|
S103|Artificial olive tree, white pot|شجرة زيتون صناعية بأصيص أبيض|
fr103|Artificial olive tree, stone pot|شجرة زيتون صناعية بأصيص حجري|
# dried_fruits_nuts
df5|Dried figs|تين مجفف|
df8|Freeze-dried strawberries|فراولة مجففة|
df9|Dried citrus slices|شرائح حمضيات مجففة|
df10|Dried fruit gift box|علبة هدايا فواكه مجففة|
# tote
K15|Navy print non-woven bag|حقيبة قماش غير منسوج بنقشة كحلية|
# takeaway_boxes
G5|Cup carrier with printed cups|حامل أكواب مطبوعة|
G16|Black wrapped cutlery kit|طقم أدوات مائدة بغلاف أسود|
G21|Kraft cutlery pouch|جراب كرافت لأدوات المائدة|
# rigid_gift_box
K41|Clear acrylic box, gold lid|علبة أكريليك شفافة بغطاء ذهبي|
'''
