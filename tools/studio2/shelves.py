"""The groups a client browses in the T-shirt's design library, and the small pictures, packed group by group.
Every design has ONE home group (its small picture is packed there) and may also show in others.
Input: sv-designs.js, /tmp/lib/f (made by library.py). Output: sv-designs.js (small-picture places + "shelves"), photos/dt-*.txt
python3 tools/studio2/shelves.py [check]      then teefirst.py and build.py"""
import json, re, sys, glob, os, base64, collections
R = '/home/user/productory-web/'; L = '/tmp/lib/'
# tab, section (English|Arabic), [ [id, English|Arabic, designs, cover] ]     designs: "batch:1,3,5-9" or "~regex"     "+" after an id = this group never owns a design, it only shows it again
G = [
('g', 'Street and speed|الشارع والسرعة', [
 ['skull', 'Skulls and rock|جماجم وروك', 'y1:16-18,23 y2:9,13,15,17,22,49 y4:12,29-31,46 d3:80'],
 ['tattoo', 'Tattoo style|رسوم الوشم', 'y1:19-22 y2:10-12,14 d3:73-74,76,85 y2:47'],
 ['y2k', 'Chrome and Y2K|كروم وستايل الألفية', 'y1:15,46,47 y2:25 ~^d1_y2k ~^d6_(02|37|57|72|87|96)_ ~^d6_(11|27|44|63|65)_'],
 ['pop', 'Graffiti and pop art|جرافيتي وبوب آرت', '~^d1_graffiti ~^d1_egypt_pop y2:2,3,16,21,43,45 y1:35 ~^d6_(09|26|42|52|78|82)_ d3:75,78,79,81,83,84'],
 ['urban', 'Street life|حياة الشارع', 'y1:9,13 y2:1,5,38,40,41,44,46,26 y1:18'],
 ['retro', 'Retro and 70s|ريترو والسبعينات', '~^d1_retro y1:39,40 y2:39 d3:82,87-89 ~^d6_(18|47|66|80|93)_ y2:8 d2:90'],
]),
('g', 'Cars and bikes|سيارات ودراجات', [
 ['cars', 'Sports and classic cars|سيارات رياضية وكلاسيكية', 'y4:1-4,6,8,10,11,13,14,19-22,40,46-49 y1:1,3,5 y2:27 d2:55,56,60 uae1:27'],
 ['bikes', 'Motorbikes|دراجات نارية', 'y4:7,23-25,27,28,32-37,45,50 y1:6,8 y2:28-31,50 d2:57'],
 ['offroad', 'Desert and 4x4|دفع رباعي وصحراء', 'y4:15-17 y2:36 d2:59 uae1:23,24 y1:33,34,45'],
 ['garage', 'Engines and garage|محركات وورش', 'y4:5,9,18,26,38,39,41-44 y1:2,4,7 y2:32 d2:58'],
]),
('g', 'Sport and gaming|رياضة وألعاب', [
 ['ball', 'Football and basketball|كرة قدم وسلة', 'y1:29 y2:6,33 y3:36,37 uae1:33 eg2:45 d3:52 ~^d6_25_ ~^d1_icon_football c1x:24,25 c2:42,45'],
 ['gym', 'Gym and fighting|جيم وقتال', 'y1:24-27 y2:7 d3:53,57 c1x:13,14,16,33 c2:17,19 eg2:9'],
 ['active', 'Padel, skate and outdoor|بادل وسكيت وهواء طلق', 'y1:30,31 y2:34 y3:38-40 d3:51,54-56,58-60 uae1:26,32 c1x:23,41,45 c2:41,44 y2:5,13,46'],
 ['teams', 'Team crests|شعارات فرق', '~^d1_varsity y1:28,32 y3:21-25'],
 ['gaming', 'Gaming|ألعاب فيديو', 'd2:41-48 y3:16-20,41-45 y1:14 y2:23,24 uae1:34 c1x:46,26'],
 ['music', 'Music|موسيقى', 'd2:49-54 y1:48 y2:3,4,8 ~^d1_icon_music c1x:15,43 c2:34 eg1:31 eg2:28,30'],
]),
('g', 'Anime and fantasy|أنمي وخيال', [
 ['mecha', 'Robots and mecha|روبوتات وميكا', 'y3:1-5 y1:12 y2:18,19'],
 ['samurai', 'Samurai and warriors|ساموراي ومحاربون', 'y3:6-10,46,47,49 y1:10,11 y2:20 d2:33,36,38'],
 ['atown', 'Anime city and manga|مدينة أنمي ومانجا', 'y3:26-30,48,50 d2:32,34,37,40 ~^d1_anime y1:13'],
 ['spirits', 'Spirits and dragons|أرواح وتنانين', 'y3:31-35 y1:49,50 y2:42,48 c2:28 y4:50'],
 ['kawaii', 'Kawaii|كاواي', 'y3:11-15 d2:31,35,39 c1:37-39'],
]),
('g', 'Cute and funny|لطيف ومضحك', [
 ['cuteani', 'Cute animals|حيوانات لطيفة', 'c1:1-3,35-37,39,40 c1x:9,12,27,28,31,34,35,38-40,42,44,47,50 y1:41-43 c1x:4,24,32,36 c2:43'],
 ['cutefood', 'Cute food|أكلات لطيفة', 'c1:14,15,17-19,25,28-34,9 d2:73-75,77-79 c2:25 y1:44 d3:77'],
 ['cutecup', 'Coffee and boba friends|أصحاب القهوة والبوبا', 'c1:4-8,10-13,16,20-24,26,27,38 d2:76,80 c1x:1,2,17,21,29,48 d3:90 ~^d1_icon_coffee'],
 ['tough', 'Food with attitude|أكل بشخصية قوية', 'c1x:13-16,18-20,22 eg2:9-16 uae1:31'],
 ['life', 'Work and lazy days|الشغل والكسل', 'c1x:3,6-11,26,30 c2:1-10 c1x:5'],
 ['silly', 'Silly animals|حيوانات مضحكة', 'c2:11-24,31,32,35,43,44 c1x:33,36,37,41,45,49'],
 ['weird', 'Monsters, space and tiny heroes|وحوش وفضاء وأبطال صغار', 'c2:26-30,33,34,36-42,45-50 y1:46'],
]),
('g', 'Animals and nature|حيوانات وطبيعة', [
 ['wild', 'Wild animals|حيوانات برية', 'd2:81,83,86 y2:47,10 d3:74 y1:21 eg1:43 uae1:11,12 y2:8'],
 ['birds', 'Falcons and birds|صقور وطيور', 'd2:1,82,84,87,88 y1:38 y2:11,14,35 uae1:1,2 eg1:7 y1:50 eg1:23'],
 ['horses', 'Horses and camels|خيل وإبل', 'd2:2,7 uae1:10,13 ~^d6_90_ d3:59 ~^d1_icon_camel ~^d6_42_ c1x:47'],
 ['sea', 'Sea life|البحر وكائناته', 'd2:85 eg1:32,44-46,48 ~^d6_76_ d3:55 uae1:20'],
 ['plants', 'Flowers and trees|زهور وأشجار', 'eg1:1,9,37,39 d2:9,6 ~^d6_(30|62|77|92)_ uae1:5,19,44,47 ~^d1_icon_palm d3:73'],
 ['simple', 'Simple and minimal|بسيط وهادئ', '~^d1_minimal d2:89,91-93 ~^d1_icon_(sun|moon|star|wave|mountain|heart|flame|lightning|crown) ~^d6_(97|99)_'],
]),
('g', 'Words and badges|كلمات وشارات', [
 ['arw', 'Arabic words|كلمات عربية', '~^d1_ar d2:16,17,20,26-30 ~^d6_(01|36|50|56|71|86)_ '],
 ['enw', 'English words|كلمات إنجليزية', '~^d1_en_ d3:75,78,81 ~^d6_17_'],
 ['cityw', 'City names|أسماء مدن', 'd2:21-25 ~^d1_en_cairo ~^d6_(45|46)_'],
 ['blank', 'Empty badges for your name|شارات فارغة لاسمك', '~^d1_badge d3:43-47 y1:32 eg2:47-50 uae1:36,37,40,41 eg1:6'],
 ['work', 'Work and teams|عمل وفرق', 'd3:48-50,86'],
]),
('g', 'Occasions and family|مناسبات وعائلة', [
 ['ramadan', 'Ramadan and Eid|رمضان والعيد', 'd2:18,19 d3:28-35'],
 ['party', 'Birthday, graduation and wedding|عيد ميلاد وتخرج وزفاف', 'd3:25-27,36-42'],
 ['family', 'Mum, dad and family|ماما وبابا والعائلة', 'd3:16-24,70-72'],
 ['kids', 'For children|للأطفال', 'd3:61-69'],
 ['zodiac', 'Star signs|الأبراج', 'd2:61-72'],
]),
('c', 'Egypt|مصر', [
 ['egmod', 'Pharaohs today|الفراعنة اليوم', 'eg1:17-22,50 ~^d6_(03|04|07|08|09|10|11|24|31)_ ~^d1_egypt_pop'],
 ['egsym', 'Pharaonic symbols|رموز فرعونية', 'eg1:1-10,23,25-27 ~^d6_(05|06|20|30)_ ~^d1_icon_pyramid'],
 ['egmon', 'Pyramids and temples|أهرامات ومعابد', 'eg1:11-16 d3:3 ~^d6_23_ eg1:49 d3:1,2 ~^d6_(05|20)_'],
 ['egcity', 'Cairo and Alexandria|القاهرة والإسكندرية', 'eg2:31-38 ~^d6_(02|12|14|15|17|18|19|21|25|26|27|29|01)_ eg1:47 ~^d1_en_(cairo|made) d2:21 y1:37'],
 ['egfolk', 'Nubia, Siwa and the Nile|النوبة وسيوة والنيل', 'eg1:24,28-46,48 d3:4 ~^d6_(13|22)_ eg2:37'],
 ['egahwa', 'Ahwa and tea|القهوة البلدي والشاي', 'eg2:1-8 ~^d6_28_'],
 ['egfood', 'Egyptian food|أكل مصري', 'eg2:9-20 ~^d6_16_ d2:73,74'],
 ['egfun', 'Egyptian humour|كوميديا مصرية', 'eg2:21-30 c1x:5'],
 ['egchar', 'Street characters|شخصيات الشارع', 'eg2:39-46'],
]),
('c', 'The Gulf|الخليج', [
 ['uaeani', 'Falcons, horses and oryx|صقور وخيل ومها', 'uae1:1,2,10-13,20 d2:1,2,7 y1:38'],
 ['uaehome', 'Coffee, oud and hospitality|قهوة وبخور وضيافة', 'uae1:3,4,9,29-31,35,38,39,42,48 d2:3,8 y2:37 y1:35'],
 ['uaeland', 'Dunes, sea and oases|كثبان وبحر وواحات', 'uae1:5,7,8,16-19,21,22,25,28,43,44,47,50 d2:4-6,9,10'],
 ['uaecity', 'Cities and heritage|مدن وتراث', 'uae1:6,14,15,40,41,49 d3:5-10 y1:36 d2:22,23 uae1:4'],
 ['uaefast', 'Flags, speed and sport|أعلام وسرعة ورياضة', 'uae1:23,24,26,27,32-34,36,37,45,46'],
]),
('c', 'North Africa and the Levant|شمال أفريقيا والشام', [
 ['ma', 'Morocco|المغرب', 'd2:11-15,25 d3:11 ~^d6_(3[6-9]|4\\d|5[0-2]|9[6-9])_'],
 ['dz', 'Algeria|الجزائر', '~^d6_(5[6-9]|6[0-7])_'],
 ['tn', 'Tunisia|تونس', '~^d6_(7\\d|8[0-2])_'],
 ['ly', 'Libya|ليبيا', '~^d6_(8[6-9]|9[0-3])_'],
 ['lv', 'Lebanon and Palestine|لبنان وفلسطين', 'd2:24 eg1:42'],
]),
('c', 'The world|العالم', [
 ['jp', 'Japan|اليابان', 'd2:34,93 y1:49,50 y3:6,7,34 y2:20,48 d2:33,36'],
 ['world', 'World cities|مدن العالم', 'd3:12-15'],
]),
('p', 'Flowers and leaves|زهور وأوراق', [
 ['pbig', 'Large flowers|زهور كبيرة', '~peon|magnolia|orchid|dreamy_blurred|blurred_dreamy|pop_florals|unikko|acid_abstract_flowers|retro_70s_flowers|groovy|wedding_florals|evening_gold|jacquard_roses|garden_trellis|heritage_trellis|gulf_rose|rose_and_oud|abaya_florals|delft_florals|arts_and_crafts|strawberry_thief|botanical_maximalism|lotus_flowers'],
 ['psmall', 'Small flowers|زهور صغيرة', '~wildflower|ditsy|pyjama_floral|lily_of|jasmine_scatter|cherry_blossom_branch|baby_s_breath|daisy_field|matured_cottage|sprigs|chantilly|bridal_white|embroidered_scatter|strawberries_daisies'],
 ['pleaf', 'Leaves and branches|أوراق وأغصان', '~olive_branch|eucalyptus|fern|willow|herbarium|botanical_plate|engraving_herbs|linocut|autumn_leaves|ginkgo|leaf_scroll|jacquard_leaves|mushrooms_ferns|ink_grass|bamboo'],
 ['ptrop', 'Tropical and palms|استوائي ونخيل', '~tropical_leaves|monstera|hibiscus|jungle|hothouse|palm_leaves|palm_fronds|desert_palm|palm_leaf|dates_and_palms|pyramids_palms|cacti|birds_jungle|matisse_jungle'],
]),
('p', 'Animals and food|حيوانات وأكل', [
 ['pskin', 'Leopard, zebra and snake|نمر وزيبرا وثعبان', '~leopard|zebra|tiger|snake|cheetah|cowhide|dalmatian'],
 ['pani', 'Birds, fish and butterflies|طيور وأسماك وفراشات', '~butterfl|koi|birds|cranes|wolves|eagle|feather'],
 ['pfood', 'Fruit and food|فواكه وأكل', '~lemon|strawberr|fruit|pizza|sushi|coffee_beans|cosy_hearts|watermelon|banana|cherries|gourmet|sardine|ice_cream|mushrooms_pop|coquette'],
]),
('p', 'Lines, checks and shapes|خطوط ومربعات وأشكال', [
 ['pstripe', 'Stripes|خطوط', '~strip'],
 ['pcheck', 'Checks and tartan|كاروهات', '~check|plaid|tartan|gingham|houndstooth|windowpane|glen|flannel|herringbone|foulard|grid_lines|fine_grid|imperfect_grid'],
 ['pdot', 'Dots and tiny prints|نقاط ونقوش صغيرة', '~dot|seed_scatter|dash_rain|tiny_|confetti|sequin|pebble_out|rust_dabs|enso|stone_garden'],
 ['pstar', 'Stars, moons and hearts|نجوم وأقمار وقلوب', '~(^|_)stars|moon|crescents|hearts|constell|celestial|star_scatter|sun_free|bows'],
 ['pwave', 'Waves and curves|أمواج ومنحنيات', '~wav|seigaiha|contour|topograph|swirl|dunes|marine|coastal|op_art|gradient_mesh|clouds'],
 ['pgeo', 'Modern shapes|أشكال حديثة', '~^d1_pat|bauhaus|geometry$|matisse_paper|rothko|mid_century|arches|arcs|mod_gallery|big_dots|abstract|triangles|stacked|acanthus|offset|brushstroke|quilt|memphis|zigzag'],
]),
('p', 'Street and youth|شبابي', [
 ['pcamo', 'Camouflage, flames and lightning|تمويه ولهب وبرق', '~camo|flame|lightning|barbed|chrome|tie_dye'],
 ['pgraf', 'Graffiti, tattoo and collage|جرافيتي ووشم وكولاج', '~graffiti|sticker|tattoo|splatter|collage|glitch|smiley|manga|skull|scattered_arabic|egyptian_pop|memphis_party'],
 ['psport', 'Racing and sport|سباق ورياضة', '~racing|motor|tyre|court|football|pitch|track|boxing|skate|athletic|speed_burst|flag'],
 ['pgame', 'Gaming, space and neon|ألعاب وفضاء ونيون', '~pixel|gam|cyber|synth|astronaut|grid_sunset'],
 ['pkid', 'For children|للأطفال', '~dino|rainbow|rocket|safari|sleepy|teddy|nursery|kids|cars_roads|snoring|balloon|clouds_moons'],
]),
('p', 'Luxury|فخامة', [
 ['pbaro', 'Baroque and damask|باروك ودمشقي', '~baroque|damask|brocade|cartouche|medallions_laurel|fleur|toile|chinoiserie|velvet|jacquard|ogee_silk|opera|pastoral|suzani|carpet_x|scarf|ropes|harness|chain_link|paisley_navy|arabesque_lace|palm_leaves_sage'],
 ['pgold', 'Gold, pearls and jewels|ذهب ولؤلؤ ومجوهرات', '~pearl|jewel|filigree|gold_|_gold|crystal|sea_shells|lace|deco'],
 ['pmarb', 'Marble and stone|رخام وأحجار', '~marble|onyx|travertine|terrazzo|quartz|malachite|lapis|sandstone|marbled'],
 ['ptex', 'Fabric looks|ملمس الأقمشة', '~linen|boucl|weave|texture|knit|rattan|moir|quilted|relief|slub|matelasse|emerald_silk'],
]),
('p', 'Arab and Islamic heritage|تراث عربي وإسلامي', [
 ['pisl', 'Islamic stars and lattices|نجوم إسلامية ومشربيات', '~^d10_([1-8]|9|1[0-4])_|islamic|mashrabiya|kufic|zellige|andalus|calligraphy|lantern|arabesque|ombr'],
 ['peg', 'Egypt|مصر', '~^d6_(32|33|34|35)_|egypt|mamluk|lotus|khayamiya|coptic|nubian|hieroglyph|nile'],
 ['pgulf', 'Gulf and sadu|الخليج والسدو', '~gulf|sadu|bedouin|r2_(3[1-9]|4\\d)_'],
 ['pmagh', 'Morocco and North Africa|المغرب وشمال أفريقيا', '~morocc|berber|^d6_(5|6|8|9|100)|pattern_(desert|kab|kar)'],
 ['plev', 'Palestine and Syria|فلسطين وسوريا', '~levant|tatreez'],
]),
('p', 'World heritage|تراث العالم', [
 ['ptur', 'Ottoman and Persian|عثماني وفارسي', '~ottoman|iznik|persian|paisley|suzani'],
 ['paf', 'Africa|أفريقيا', '~kente|bogolan|ndebele|ethiopian|ankara|shweshwe|adire|savannah'],
 ['pind', 'India|الهند', '~jaipur|mughal|ikat|kalamkari|bandhani|kashmir'],
 ['pasia', 'Japan, China and Asia|اليابان والصين وآسيا', '~japan|sashiko|shibori|asanoha|cherry_blossom_clouds|chinese|korean|chiyogami|batik|polynesian|seigaiha|chinoiserie|japandi|koi'],
 ['peur', 'Europe and the Americas|أوروبا والأمريكتان', '~azulejo|scandi|hungarian|greek|venetian|fair_isle|delft|toile_de|celtic|otomi|talavera|andean|navajo|guatemalan|brazilian|peruvian|unikko|riviera'],
]),
('a', 'Abstract|تجريدي', [
 ['agold', 'Gold, marble and stone|ذهب ورخام وأحجار', 'd7:3,4,12,17,19 w1:3,5,15,18,34,36,47 w2:46,48,50 w3:2,5,7,9,13 w4:13'],
 ['ashape', 'Bold shapes|أشكال جريئة', 'd7:2,7,10,11,13-15,18,20 w1:12,16,48 w2:12,15-18,23-26 w3:10,22,23,26 w4:40 d7:85'],
 ['abrush', 'Brush and calm colour|فرشاة وألوان هادئة', 'd7:1,5,6,8,9,16 w1:2,4,6-9,13,26,33 w2:3,13,14 w3:1,3,4,6,8,11,46,48 w4:36-39'],
 ['aline', 'Line art|رسم بخط واحد', 'd7:21-32 w2:1,2,4,5'],
]),
('a', 'Nature|طبيعة', [
 ['aleaf', 'Flowers and leaves|زهور وأوراق', 'd7:33-48 w1:37,40,41,43,45,50 w2:19,22,28,37,38,45,49 w1:17 w3:14-16,18,19,21,25,28,29,47,49 w4:26-30'],
 ['adune', 'Desert and dunes|صحراء وكثبان', 'd7:50 w1:11,27,28,30-32 w2:21 w3:12,35,37,24 w4:17,20'],
 ['asea', 'Sea and beach|بحر وشاطئ', 'd7:49,53,58,60,61 w1:46,49 w2:27,29-31,39 w3:31,38,43,50 w4:15,23-25'],
 ['amount', 'Mountains, sky and forests|جبال وسماء وغابات', 'd7:51,52,54-56,59,62-64 w1:35,38,39,42 w2:20,47 w3:17,20,32,36,44,45 w4:48,50'],
 ['aanim', 'Animals and birds|حيوانات وطيور', 'w1:44 w2:6-11,44 w3:33,34,39-42 w4:18,21,33,49 d7:74,78'],
]),
('a', 'Places and stories|أماكن وحكايات', [
 ['aplace', 'Cities and buildings|مدن ومبان', 'd7:57,94 w1:1,14,29 w2:32-36 w4:8,10,41-45'],
 ['adream', 'Dreams and surreal|أحلام وخيال', 'd7:86-93 w4:1,3,4,6,7,9,11,14,16,19,22,31,32,34,35,46,47'],
 ['aislam', 'Islamic art|فن إسلامي', 'd7:65-72 w1:19-25'],
 ['afood', 'Food and still life|أكل ولقطات هادئة', 'w1:10 w2:40-43 w3:27,30 w4:2,5,12'],
 ['akid', 'For children|للأطفال', 'd7:73-84'],
]),
]
COVER = {'skull': 'y4_12', 'tattoo': 'y1_19', 'y2k': 'y1_46', 'pop': 'y2_16', 'urban': 'y2_41', 'retro': 'd1_retro_01', 'cars': 'y4_01', 'bikes': 'y4_25', 'offroad': 'y4_16', 'garage': 'y4_18', 'ball': 'y2_06', 'gym': 'y1_24', 'active': 'y3_38', 'teams': 'y3_24', 'gaming': 'y3_41', 'music': 'y1_48', 'mecha': 'y1_12', 'samurai': 'y3_10', 'atown': 'y3_26', 'spirits': 'y3_32', 'kawaii': 'y3_13', 'cuteani': 'c1_35', 'cutefood': 'c1_31', 'cutecup': 'c1_21', 'tough': 'c1x_14', 'life': 'c2_01', 'silly': 'c2_12', 'weird': 'c2_26', 'wild': 'd2_81', 'birds': 'd2_88', 'horses': 'uae1_10', 'sea': 'eg1_46', 'plants': 'uae1_05', 'simple': 'd2_91', 'arw': 'd2_28', 'enw': 'd3_81', 'cityw': 'd2_22', 'blank': 'd3_43', 'work': 'd3_48', 'ramadan': 'd3_31', 'party': 'd3_38', 'family': 'd3_24', 'kids': 'd3_62', 'zodiac': 'd2_65', 'egmod': 'd6_03', 'egsym': 'eg1_02', 'egmon': 'd3_03', 'egcity': 'eg2_34', 'egfolk': 'eg1_30', 'egahwa': 'eg2_03', 'egfood': 'eg2_10', 'egfun': 'eg2_21', 'egchar': 'eg2_43', 'uaeani': 'uae1_02', 'uaehome': 'd2_03', 'uaeland': 'd2_04', 'uaecity': 'y1_36', 'uaefast': 'uae1_24', 'ma': 'd2_12', 'dz': 'd6_64', 'tn': 'd6_73', 'ly': 'd6_93', 'lv': 'eg1_42', 'jp': 'y1_49', 'world': 'd3_14', 'pbig': 'r3_2_', 'psmall': 'r1_27', 'pleaf': 'r1_33', 'ptrop': 'd9_66', 'pskin': 'd9_49', 'pani': 'r3_49', 'pfood': 'r3_41', 'pstripe': 'r1_13', 'pcheck': 'd9_47', 'pdot': 'r1_08', 'pstar': 'r3_28', 'pwave': 'd9_68', 'pgeo': 'd9_26', 'pcamo': 'r3_16', 'pgraf': 'r3_25', 'psport': 'r1_44', 'pgame': 'r3_40', 'pkid': 'd9_54', 'pbaro': 'r2_25', 'pgold': 'r1_03', 'pmarb': 'd9_94', 'ptex': 'r4_37', 'pisl': 'd10_9', 'peg': 'd6_35', 'pgulf': 'd10_36', 'pmagh': 'd10_33', 'plev': 'd10_44', 'ptur': 'r1_50', 'paf': 'h1_53', 'pind': 'h1_60', 'pasia': 'r3_15', 'peur': 'h1_85', 'agold': 'w3_13b', 'ashape': 'w1_48a', 'abrush': 'w1_09', 'aline': 'd7_31', 'aleaf': 'd7_46', 'adune': 'w1_27', 'asea': 'd7_58', 'amount': 'd7_55', 'aanim': 'w2_10', 'aplace': 'w2_36', 'adream': 'd7_88', 'aislam': 'w1_19', 'afood': 'w2_43', 'akid': 'd7_76'}
RELIG = r'^(d7_6[5-9]|d2_1[67])_'
LIM = 455000
def thumb(k, kind):
    import cv2
    im = cv2.imread(L + f'f/{k}.webp', -1); h, w = im.shape[:2]
    if kind == 'p': q = min(h, w); im = im[:q, :q]; h = w = q
    f = 172 / max(h, w); im = cv2.resize(im, (max(1, round(w * f)), max(1, round(h * f))), interpolation=cv2.INTER_AREA)
    return k, 'data:image/webp;base64,' + base64.b64encode(cv2.imencode('.webp', im, [cv2.IMWRITE_WEBP_QUALITY, 50])[1].tobytes()).decode()
def num(k):
    m = re.match(r'^[a-z]+\d*x?_(\d+)', k); return int(m[1]) if m else 0
def match(spec, keys):
    out = []
    for t in spec.split():
        if t[0] == '~': out += [k for k in keys if re.search(t[1:], k)]
        else:
            b, ns = t.split(':'); want = []
            for q in ns.split(','):
                a = q.split('-'); want += range(int(a[0]), int(a[-1]) + 1)
            for n in want:
                h = [k for k in keys if k.startswith(b + '_') and num(k) == n]
                if not h: print('no such design', b, n)
                out += h
    return list(dict.fromkeys(out))
if __name__ == '__main__':
    src = open(R + 'sv-designs.js', encoding='utf8').read(); D = json.loads(src[src.index('window.SVD=') + 11:].rstrip().rstrip(';'))
    rows = {q: [l.split('|') for l in s.split('\n')] for q, s in D['kinds'].items()}
    allk = {q: [r[0] for r in l] for q, l in rows.items()}
    home = {}; shelves = []
    for tab, sec, l in G:
        ks = allk['p' if tab == 'p' else 'a' if tab == 'a' else 'g']; secs = []
        for i, nm, spec in l:
            m = match(spec, ks); secs.append([i, nm, m])
        shelves.append([tab, sec, secs])
    # a pattern belongs to the most special group that names it
    order = {'p': ['ptur', 'pasia', 'paf', 'pind', 'peur', 'peg', 'plev', 'pgulf', 'pmagh', 'pisl', 'pkid', 'pskin', 'pfood', 'pani', 'pcamo', 'pgraf', 'psport', 'pgame', 'pmarb', 'pgold', 'ptex', 'pstripe', 'pcheck', 'pstar', 'ptrop', 'pleaf', 'pbig', 'psmall', 'pbaro', 'pdot', 'pwave', 'pgeo']}
    flat = [(tab, s) for tab, _, ss in shelves for s in ss]
    for tab, s in sorted(flat, key=lambda x: order['p'].index(x[1][0]) if x[0] == 'p' else (0 if x[0] == 'c' else 1)):
        for k in s[2]: home.setdefault(k, s[0])
    for tab, s in flat:
        if tab == 'p': s[2] = [k for k in s[2] if home[k] == s[0] or len(s[2]) < 25]
    miss = {q: [k for k in allk[q] if k not in home] for q in 'gpa'}
    for tab, sec, ss in shelves:
        print(tab, sec.split('|')[0], sum(len(s[2]) for s in ss), ' '.join(f'{s[0]}:{len(s[2])}/{sum(home[k]==s[0] for k in s[2])}' for s in ss))
    print('MISSING', {q: (len(v), v) for q, v in miss.items()})
    if len(sys.argv) > 1: json.dump([[t, a, [[i, n, m] for i, n, m in ss]] for t, a, ss in shelves], open('/tmp/w2/shelves.json', 'w')); sys.exit()
    assert not any(miss.values())
    import cv2, numpy as np
    from multiprocessing import Pool
    kind = {k: q for q in allk for k in allk[q]}
    with Pool(4) as p: B = dict(p.starmap(thumb, [(k, q) for k, q in kind.items()], 16))
    names = [r[0] for r in rows['n']]
    cover = {}
    for tab, s in flat:
        c = COVER[s[0]]; h = [k for k in s[2] if k.startswith(c + '_') or k == c or k.startswith(c)]
        assert h, (s[0], c); cover[s[0]] = h[0]
    # packs: the covers first, then group by group; small neighbours share a file
    packs = [[], []]; done = set()
    for tab, s in flat:
        k = cover[s[0]]
        if k not in done: packs[tab in 'pa'].append(k); done.add(k)
    size = lambda l: sum(len(B[k]) + len(k) + 4 for k in l)
    tail = []
    for tab, sec, ss in shelves:
        for s in ss:
            mine = [k for k in s[2] if home[k] == s[0] and k not in done]; done.update(mine)
            n = -(-size(mine) // int(LIM * 1.2))
            for j in range(n): tail.append((tab in 'pa', mine[len(mine) * j // n:len(mine) * (j + 1) // n]))
    bins = []   # biggest first, each into the fullest file that still has room
    for t, l in sorted(tail, key=lambda x: -size(x[1])):
        fit = [b for b in bins if b[0] == t and size(b[1]) + size(l) <= LIM]
        if fit: max(fit, key=lambda b: size(b[1]))[1].extend(l)
        else: bins.append([t, list(l)])
    packs += [b[1] for b in sorted(bins, key=lambda b: b[0])]
    packs.append(names); assert sum(map(len, packs)) == len(kind)
    for f in glob.glob(R + 'photos/dt-*.txt'): os.remove(f)
    at = {}
    for n, l in enumerate(packs, 1):
        off = 0
        with open(R + f'photos/dt-{n:02d}.txt', 'w') as fh:
            for k in l:
                line = f't:{k}\t{B[k]}\n'; fh.write(line); at[k] = (n, off, len(line) - 1); off += len(line)
    for q in rows:
        for r in rows[q]: r[8:11] = map(str, at[r[0]])
    D['kinds'] = {q: '\n'.join('|'.join(r) for r in l) for q, l in rows.items()}
    i = {k: n for n, k in enumerate(k for q in D['kinds'] for k in allk[q])}
    D['shelves'] = [[tab, sec, [[s[0], s[1], cover[s[0]], ' '.join(np.base_repr(i[k], 36).lower() for k in s[2])] for s in ss]] for tab, sec, ss in shelves]
    open(R + 'sv-designs.js', 'w', encoding='utf8').write(src[:src.index('window.SVD=')] + 'window.SVD=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('packs', len(packs), 'KB', [size(l) // 1024 for l in packs], 'total MB', sum(map(size, packs)) / 1e6)
