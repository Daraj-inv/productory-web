"""One product tree for the Ready Catalogue and the Design Studio (approved by Mohamed 2026-12-10).
place(sub, name) -> (industry, subcategory) for every photographed product.
GROUPS puts the 18 industries into 4 groups for the first screen."""
import re

GROUPS = [
    ('Wear', ['Clothing', 'Modest & Gulf wear', 'Sport & fitness', 'Uniforms & workwear', 'Bags, caps & accessories']),
    ('Home', ['Home textiles', 'Furniture', 'Wall art & decor', 'Home & kitchen']),
    ('Business supplies', ['Beauty & personal care', 'Food & beverage', 'Hotel supplies', 'Corporate gifts & giveaways', 'Phone & tech accessories', 'Packaging & printing']),
    ('Industry', ['Building materials', 'Electrical & industrial parts', 'Medical & lab']),
]
INDUSTRIES = [i for g in GROUPS for i in g[1]]

# old subcategory -> (industry, new subcategory)
SUB = {
    'T-shirts & polos': ('Clothing', 'T-shirts & polos'), 'Shirts': ('Clothing', 'Shirts & blouses'),
    'Sweatshirts & hoodies': ('Clothing', 'Sweatshirts & hoodies'), 'Jackets & outerwear': ('Clothing', 'Jackets & coats'),
    'Pants & bottoms': ('Clothing', 'Pants & skirts'), 'Dresses': ('Clothing', 'Dresses'),
    'Sleepwear & loungewear': ('Clothing', 'Sleepwear & loungewear'), 'Kids & baby wear': ('Clothing', 'Kids & baby wear'),
    'Footwear': ('Clothing', 'Footwear'), 'Socks': ('Clothing', 'Socks'), 'Fabrics & trims': ('Clothing', 'Fabrics & trims'),
    'Abayas': ('Modest & Gulf wear', 'Abayas'), 'Modest wear': ('Modest & Gulf wear', 'Kaftans & modest wear'),
    'Gulf & traditional wear': ('Modest & Gulf wear', 'Gulf & traditional wear'), 'Hijabs & scarves': ('Modest & Gulf wear', 'Hijabs & scarves'),
    'Sportswear & activewear': ('Sport & fitness', 'Sportswear'), 'Swimwear & burkinis': ('Sport & fitness', 'Swimwear & burkinis'),
    'Fitness accessories': ('Sport & fitness', 'Fitness accessories'),
    'Hotel uniforms': ('Uniforms & workwear', 'Hotel'), 'Restaurant & kitchen uniforms': ('Uniforms & workwear', 'Restaurant & kitchen'),
    'Corporate & office uniforms': ('Uniforms & workwear', 'Corporate & airline'), 'Healthcare uniforms': ('Uniforms & workwear', 'Healthcare'),
    'School uniforms': ('Uniforms & workwear', 'School'), 'Security & service uniforms': ('Uniforms & workwear', 'Security, retail & service'),
    'Workwear & safety wear': ('Uniforms & workwear', 'Workwear & safety'), 'Industrial supplies': ('Uniforms & workwear', 'Safety gear'),
    'Headwear': ('Bags, caps & accessories', 'Caps & hats'), 'Bags': ('Bags, caps & accessories', 'Bags'), 'Accessories': ('Bags, caps & accessories', 'Ties, gloves & lanyards'),
    'Home textiles': ('Home textiles', 'Bedding & pillows'),
    'Chairs & seating': ('Furniture', 'Chairs & seating'), 'Sofas': ('Furniture', 'Sofas & poufs'), 'Tables': ('Furniture', 'Tables'),
    'Bedroom': ('Furniture', 'Bedroom'), 'Office furniture': ('Furniture', 'Office'), 'Hotel & contract furniture': ('Furniture', 'Hotel & restaurant'),
    'Outdoor furniture': ('Furniture', 'Outdoor'), 'Kids & school furniture': ('Furniture', 'Kids & school'), 'Storage & shelving': ('Furniture', 'Storage & shelving'),
    'Wall art & prints': ('Wall art & decor', 'Wall art & prints'), 'Decor & lighting fixtures': ('Wall art & decor', 'Mirrors, rugs & lamps'),
    'Home decor': ('Wall art & decor', 'Decor accessories'),
    'Tableware': ('Home & kitchen', 'Tableware'), 'Glassware': ('Home & kitchen', 'Glassware & jars'), 'Cookware & bakeware': ('Home & kitchen', 'Cookware'),
    'Kitchen tools & storage': ('Home & kitchen', 'Kitchen tools & food storage'), 'Household plastics': ('Home & kitchen', 'Storage & household'),
    'Bathroom accessories': ('Home & kitchen', 'Bathroom accessories'), 'Home fragrance': ('Home & kitchen', 'Candles & home fragrance'),
    'Cleaning products': ('Home & kitchen', 'Cleaning products'), 'Cleaning tools': ('Home & kitchen', 'Cleaning tools'),
    'Skincare - face': ('Beauty & personal care', 'Skincare'), 'Skincare - body': ('Beauty & personal care', 'Skincare'),
    'Haircare': ('Beauty & personal care', 'Haircare'), 'Bath & shower': ('Beauty & personal care', 'Bath & body'), 'Soap bars': ('Beauty & personal care', 'Bath & body'),
    'Personal care disposables': ('Beauty & personal care', 'Bath & body'), 'Fragrance': ('Beauty & personal care', 'Fragrance'),
    "Men's grooming": ('Beauty & personal care', "Men's grooming"), 'Baby care': ('Beauty & personal care', 'Baby care'), 'Oral care': ('Beauty & personal care', 'Oral care'),
    'Makeup': ('Beauty & personal care', 'Makeup'), 'Beauty tools & accessories': ('Beauty & personal care', 'Beauty tools'),
    'Oils & olives': ('Food & beverage', 'Oils & olives'), 'Dates': ('Food & beverage', 'Dates & dried fruits'), 'Dried fruits': ('Food & beverage', 'Dates & dried fruits'),
    'Coffee & tea': ('Food & beverage', 'Coffee & tea'), 'Spices & herbs': ('Food & beverage', 'Spices & herbs'), 'Sweet spreads & honey': ('Food & beverage', 'Honey & spreads'),
    'Snacks & confectionery': ('Food & beverage', 'Snacks & sweets'), 'Pantry & dry goods': ('Food & beverage', 'Pantry'), 'Canned & jarred food': ('Food & beverage', 'Canned & jarred'),
    'Frozen food': ('Food & beverage', 'Frozen'), 'Beverages': ('Food & beverage', 'Drinks'), 'Dairy & alternatives': ('Food & beverage', 'Dairy'),
    'Guest amenities': ('Hotel supplies', 'Guest amenities'), 'Room items': ('Hotel supplies', 'Room items'), 'Room food & drinks': ('Hotel supplies', 'Welcome & gift food packs'),
    'Hotel & gift food packs': ('Hotel supplies', 'Welcome & gift food packs'),
    'Corporate gifts': ('Corporate gifts & giveaways', 'Gift sets & tech gifts'), 'Ready packs': ('Corporate gifts & giveaways', 'Ready packs'),
    'Drinkware': ('Corporate gifts & giveaways', 'Drinkware'), 'Stationery & print': ('Corporate gifts & giveaways', 'Notebooks & stationery'),
    'Promotional items': ('Corporate gifts & giveaways', 'Event giveaways'), 'Signage & display': ('Corporate gifts & giveaways', 'Signs & displays'),
    'Phone cases & accessories': ('Phone & tech accessories', 'Phone cases & tech accessories'),
    'Boxes': ('Packaging & printing', 'Boxes'), 'Luxury rigid boxes': ('Packaging & printing', 'Luxury boxes'), 'Bags & pouches': ('Packaging & printing', 'Pouches & mailers'),
    'Paper bags': ('Packaging & printing', 'Paper bags'), 'Bottles, jars & containers': ('Packaging & printing', 'Bottles, jars & tubes'),
    'Labels & stickers': ('Packaging & printing', 'Labels & stickers'), 'Food service packaging': ('Packaging & printing', 'Food service'),
    'Protective & industrial packaging': ('Packaging & printing', 'Shipping & protective'), 'Commercial printing': ('Packaging & printing', 'Printing'),
    'Print finishes': ('Packaging & printing', 'Print finishes'),
    'Tiles': ('Building materials', 'Tiles'), 'Natural stone': ('Building materials', 'Marble & stone'), 'Aluminium & glass': ('Building materials', 'Aluminium, glass & doors'),
    'Doors & wood': ('Building materials', 'Aluminium, glass & doors'), 'Sanitary ware & fittings': ('Building materials', 'Bathroom & sanitary'),
    'Paints & chemicals': ('Building materials', 'Paints & chemicals'), 'Metal & structural': ('Building materials', 'Metal & structures'),
    'Construction basics': ('Building materials', 'Construction basics'), 'Flooring, walls & ceilings': ('Building materials', 'Flooring, walls & ceilings'),
    'Prefab & modular buildings': ('Building materials', 'Prefab buildings'), 'Hardware & fittings': ('Building materials', 'Hardware & fittings'),
    'Lighting': ('Electrical & industrial parts', 'Lighting'), 'Cables & wiring': ('Electrical & industrial parts', 'Switches, sockets & cables'),
    'Electrical accessories': ('Electrical & industrial parts', 'Switches, sockets & cables'), 'Small appliances': ('Electrical & industrial parts', 'Appliances'),
    'Metal parts & fabrication': ('Electrical & industrial parts', 'Metal parts'), 'Plastic & rubber parts': ('Electrical & industrial parts', 'Plastic & rubber parts'),
    'Spare parts & components': ('Electrical & industrial parts', 'Spare parts'),
    'Dental supplies': ('Medical & lab', 'Dental'), 'Laboratory consumables': ('Medical & lab', 'Lab consumables'), 'Medical disposables': ('Medical & lab', 'Medical disposables'),
    'Medical furniture & equipment': ('Medical & lab', 'Medical furniture & equipment'), 'Orthopaedic supports': ('Medical & lab', 'Orthopaedic supports'),
}

# single products that sit in the wrong place: (old sub, product name) -> (industry, subcategory)
M = {}
def mv(old, names, ind, sub):
    for n in names: M[(old, n)] = (ind, sub)
mv('Shirts', ['Kids school short sleeve', 'Kids school long sleeve'], 'Uniforms & workwear', 'School')
mv('Shirts', ['Corporate uniform shirt', 'Corporate fitted', 'Short sleeve staff shirt'], 'Uniforms & workwear', 'Corporate & airline')
mv('Shirts', ['Waiter service shirt'], 'Uniforms & workwear', 'Restaurant & kitchen')
mv('Jackets & outerwear', ['Kids school zip jacket'], 'Uniforms & workwear', 'School')
mv('Sportswear & activewear', ['Tennis headband wristband set'], 'Sport & fitness', 'Fitness accessories')
mv('Sportswear & activewear', ['Tennis cap'], 'Bags, caps & accessories', 'Caps & hats')
mv('Sleepwear & loungewear', ['Hotel waffle bathrobe'], 'Home textiles', 'Towels & bathrobes')
mv('Sleepwear & loungewear', ['Baby sleepsuit'], 'Clothing', 'Kids & baby wear')
mv('Modest wear', ['Babouche slippers'], 'Clothing', 'Footwear')
mv('Modest wear', ["Men's djellaba", 'Burnous', 'Jabador', "Men's gandoura"], 'Modest & Gulf wear', 'Gulf & traditional wear')
mv('Corporate & office uniforms', ['Retail staff vest', 'Shop apron'], 'Uniforms & workwear', 'Security, retail & service')
mv('Workwear & safety wear', ['Cleaning staff set'], 'Uniforms & workwear', 'Security, retail & service')
mv('Footwear', ['Safety work boots'], 'Uniforms & workwear', 'Safety gear')
mv('Bags', ['Hotel laundry bag'], 'Hotel supplies', 'Room items')
mv('Dresses', ['Classic open abaya', 'Closed abaya', 'Kimono abaya', 'Butterfly abaya', 'Winter abaya'], 'Modest & Gulf wear', 'Abayas')
mv('Dresses', ['Gulf jalabiya', 'Daraa', 'Egyptian galabeya', 'Levant thobe'], 'Modest & Gulf wear', 'Gulf & traditional wear')
mv('Dresses', ['Ramadan kaftan', 'Moroccan kaftan', 'Takchita set'], 'Modest & Gulf wear', 'Kaftans & modest wear')
mv('Tables', ['Dressing table'], 'Furniture', 'Bedroom')
mv('Tables', ['Table lamp'], 'Wall art & decor', 'Mirrors, rugs & lamps')
mv('Office furniture', ["Teacher s desk", 'Classroom desk and chair'], 'Furniture', 'Kids & school')
mv('Hotel & contract furniture', ['Wooden bar stool', 'Aluminium bar stool'], 'Furniture', 'Chairs & seating')
mv('Storage & shelving', ['Console table'], 'Furniture', 'Tables')
mv('Sofas', ['Outdoor sofa'], 'Furniture', 'Outdoor')
mv('Sofas', ['Two seat office sofa'], 'Furniture', 'Office')
mv('Guest amenities', ['Door hanger card', 'Key card holder', 'Non woven laundry bag', 'Tea coffee tray set', 'A6 notepad and pen'], 'Hotel supplies', 'Room items')
mv('Corporate gifts', ['Ceramic'], 'Corporate gifts & giveaways', 'Drinkware')
mv('Corporate gifts', ['Sticky notes', 'A5 hard cover'], 'Corporate gifts & giveaways', 'Notebooks & stationery')
mv('Corporate gifts', ['Stickers die cut', 'Fridge magnets', 'Wristbands', 'A4 jigsaw puzzle in box'], 'Corporate gifts & giveaways', 'Event giveaways')
mv('Corporate gifts', ['Square cushion cover'], 'Home textiles', 'Cushions & curtains')
mv('Corporate gifts', ['Earbuds case cover'], 'Phone & tech accessories', 'Phone cases & tech accessories')
mv('Promotional items', ['Power bank', 'Bluetooth speaker'], 'Corporate gifts & giveaways', 'Gift sets & tech gifts')
mv('Promotional items', ['Cotton tote bag'], 'Bags, caps & accessories', 'Bags')
mv('Promotional items', ['Lanyard white woven'], 'Bags, caps & accessories', 'Ties, gloves & lanyards')
mv('Hotel & gift food packs', ['Coffee capsule box', 'Specialty coffee bag', 'Tea bag box', 'Ground coffee bag', 'Instant coffee sachets', 'Arabic coffee pack', 'Loose tea tin', 'Herbal tea box'], 'Food & beverage', 'Coffee & tea')
mv('Hotel & gift food packs', ['Honey jar', 'Jam jar', 'Tahini spread jar'], 'Food & beverage', 'Honey & spreads')
mv('Hotel & gift food packs', ['Spice jar'], 'Food & beverage', 'Spices & herbs')
mv('Hotel & gift food packs', ['Nuts pouch', 'Chocolate bar', 'Chocolate box', 'Arabic sweets tray box'], 'Food & beverage', 'Snacks & sweets')
mv('Hotel & gift food packs', ['Dried fruit pouch'], 'Food & beverage', 'Dates & dried fruits')
mv('Hotel & gift food packs', ['Clear plastic water bottle', 'Glass water bottle', 'Juice bottle', 'Soft drink can', 'Energy drink can', 'Syrup bottle'], 'Food & beverage', 'Drinks')
mv('Dried fruits', ['Mixed fruit gift box'], 'Hotel supplies', 'Welcome & gift food packs')
mv('Tiles', ['Tile adhesive grout set'], 'Building materials', 'Paints & chemicals')
mv('Natural stone', ['Polished marble look porcelain', 'Dark travertine porcelain'], 'Building materials', 'Tiles')
mv('Flooring, walls & ceilings', ['Four panel glass folding door', 'Two panel aluminium sliding door', 'Clear tempered glass panel', 'Laminated glass panel'], 'Building materials', 'Aluminium, glass & doors')
mv('Flooring, walls & ceilings', ['Slate shower tray'], 'Building materials', 'Bathroom & sanitary')
mv('Hardware & fittings', ['Plastic drawers unit'], 'Home & kitchen', 'Storage & household')
mv('Boxes', ['Paper bag twisted', 'Paper bag rope', 'Paper bag', 'Food sos bag'], 'Packaging & printing', 'Paper bags')
mv('Boxes', ['Non woven bag', 'Poly mailer', 'Bubble mailer', 'Stand up pouch', 'Flat bottom pouch', 'Coffee bag', 'Three side seal sachet', 'Spout pouch'], 'Packaging & printing', 'Pouches & mailers')
mv('Boxes', ['Roll labels', 'Hang tags', 'Woven labels', 'Stickers seals'], 'Packaging & printing', 'Labels & stickers')
mv('Boxes', ['Packing tape roll'], 'Packaging & printing', 'Shipping & protective')
mv('Bottles, jars & containers', ['Lipstick bullet metal case', 'Lip liner pencil', 'Foundation glass pump bottle', 'Concealer wand tube', 'Mascara tube', 'Liquid eyeliner pen', 'Eyeliner pencil', 'Eyeshadow palette 4', 'Blush compact', 'Highlighter compact', 'Setting spray', 'Nail polish bottle 5 ml', 'Liquid lipstick doe footed', 'Lip gloss tube', 'Compact powder'], 'Beauty & personal care', 'Makeup')
mv('Bottles, jars & containers', ['Makeup brush set 5'], 'Beauty & personal care', 'Beauty tools')
mv('Bottles, jars & containers', ['Perfume bottle round', 'Oud oil roller', 'Bakhoor wooden box', 'Body mist spray'], 'Beauty & personal care', 'Fragrance')
mv('Bottles, jars & containers', ['Beard oil dropper amber', 'Aftershave glass bottle', 'Deodorant stick'], 'Beauty & personal care', "Men's grooming")
mv('Bottles, jars & containers', ['Hair wax tin'], 'Beauty & personal care', 'Haircare')
mv('Bottles, jars & containers', ['Bar soap oval'], 'Beauty & personal care', 'Bath & body')
mv('Bottles, jars & containers', ['Lip balm stick', 'Sheet mask sachet'], 'Beauty & personal care', 'Skincare')
mv('Food service packaging', ['Clear zip lock bag', 'Clear vacuum bag', 'Security courier bag'], 'Packaging & printing', 'Pouches & mailers')
mv('Food service packaging', ['Tamper evident label'], 'Packaging & printing', 'Labels & stickers')
mv('Protective & industrial packaging', ['Letterhead envelope', 'Presentation folder', 'Table tent', 'Door hanger', 'Gift voucher'], 'Packaging & printing', 'Printing')
mv('Protective & industrial packaging', ['Roll up banner'], 'Corporate gifts & giveaways', 'Signs & displays')
mv('Lighting', ['Light switches', 'Usb a c ports', 'Smart touch switch', 'Extension socket', 'Power strip with usb', 'Distribution board'], 'Electrical & industrial parts', 'Switches, sockets & cables')
mv('Metal parts & fabrication', ['Rubber seals o rings gaskets', 'Plastic injection moulded parts'], 'Electrical & industrial parts', 'Plastic & rubber parts')
mv('Metal parts & fabrication', ['Pressure vessel', 'Belt conveyor', 'Food processing machine', 'Packaging machine', 'Water treatment unit', 'Industrial mixer', 'Centrifugal pump', 'Generator set', 'Stainless steel storage tank', 'Hvac ducting', 'Control panel enclosure'], 'Electrical & industrial parts', 'Machinery & equipment')
mv('Metal parts & fabrication', ['Retail gondola shelving', 'Clothing display rack', 'Metal display stand', 'Aluminium display frame'], 'Corporate gifts & giveaways', 'Signs & displays')
mv('Metal parts & fabrication', ['Cabinet handles and knobs'], 'Building materials', 'Hardware & fittings')
mv('Metal parts & fabrication', ['Spare wear parts'], 'Electrical & industrial parts', 'Spare parts')
mv('Plastic & rubber parts', ['PET bottles clear', 'Plastic jars clear PET', 'Plastic caps and closures', 'Cosmetic bottles pumps', 'Cosmetic tubes'], 'Packaging & printing', 'Bottles, jars & tubes')
mv('Plastic & rubber parts', ['Upvc pipes fittings'], 'Building materials', 'Construction basics')
mv('Plastic & rubber parts', ['Cable ducts white', 'Electrical junction boxes'], 'Electrical & industrial parts', 'Switches, sockets & cables')
mv('Plastic & rubber parts', ['Fiberglass door white panel'], 'Building materials', 'Aluminium, glass & doors')
mv('Medical disposables', ['Diagnostic kit box', 'Cryovials', 'Culture plates'], 'Medical & lab', 'Lab consumables')
mv('Medical disposables', ['Scrubs set'], 'Uniforms & workwear', 'Healthcare')
mv('Medical disposables', ['Examination couch'], 'Medical & lab', 'Medical furniture & equipment')
mv('Medical disposables', ['Arm sling', 'Orthotic insoles'], 'Medical & lab', 'Orthopaedic supports')
mv('Medical furniture & equipment', ['Bed sheet roll'], 'Medical & lab', 'Medical disposables')
mv('Laboratory consumables', ['Laboratory coat'], 'Uniforms & workwear', 'Healthcare')
# Home & kitchen clean-up (Mohamed: candles under cleaning tools, kitchen towels under plastics...)
mv('Cookware & bakeware', ['Stainless steel serving tray', 'Metal serving bowls'], 'Home & kitchen', 'Tableware')
mv('Cookware & bakeware', ['Metal bathroom accessories', 'Bathroom organiser'], 'Home & kitchen', 'Bathroom accessories')
mv('Cookware & bakeware', ['Stainless steel kitchen utensils', 'Metal storage canisters', 'Storage boxes with clip', 'Kitchen organiser'], 'Home & kitchen', 'Kitchen tools & food storage')
mv('Cookware & bakeware', ['Woven look storage baskets', 'Laundry basket', 'Pedal waste bin'], 'Home & kitchen', 'Storage & household')
mv('Cookware & bakeware', ['Oven mitt pot holder'], 'Home textiles', 'Table & kitchen linen')
mv('Kitchen tools & storage', ['Apron', 'Placemat set 4 flat', 'Table runner macro'], 'Home textiles', 'Table & kitchen linen')
mv('Bathroom accessories', ['Dish soap bottle'], 'Home & kitchen', 'Cleaning products')
mv('Bathroom accessories', ['Kitchen towel set 3'], 'Home textiles', 'Table & kitchen linen')
mv('Household plastics', ['Plant pots matte', 'Watering can', 'Large planters matte grey'], 'Wall art & decor', 'Planters & pots')
mv('Household plastics', ['Plastic packaging parts'], 'Electrical & industrial parts', 'Plastic & rubber parts')
mv('Household plastics', ['Plastic tableware set'], 'Home & kitchen', 'Tableware')
mv('Home decor', ['Filled cushion'], 'Home textiles', 'Cushions & curtains')
mv('Home decor', ['Storage basket'], 'Home & kitchen', 'Storage & household')

def home_textile(n):
    l = n.lower()
    if re.search(r'baby|crib|receiving|muslin swaddle', l): return 'Baby bedding'
    if re.search(r'towel|bath mat|bathrobe|robe', l): return 'Towels & bathrobes'
    if re.search(r'napkin|kitchen towel|placemat|runner|apron|mitt|table ?cloth', l): return 'Table & kitchen linen'
    if re.search(r'curtain|cushion', l): return 'Cushions & curtains'
    if re.search(r'blanket|throw|bedspread|quilt|coverlet', l): return 'Blankets & throws'
    return 'Bedding & pillows'

# small groups merged so no subcategory shows only one product
MERGE = {('Uniforms & workwear', 'Safety gear'): ('Uniforms & workwear', 'Workwear & safety'),
         ('Beauty & personal care', 'Haircare'): ('Beauty & personal care', 'Skin, hair & body care'),
         ('Beauty & personal care', 'Bath & body'): ('Beauty & personal care', 'Skin, hair & body care'),
         ('Beauty & personal care', 'Skincare'): ('Beauty & personal care', 'Skin, hair & body care'),
         ('Beauty & personal care', 'Beauty tools'): ('Beauty & personal care', 'Makeup'),
         ('Wall art & decor', 'Mirrors, rugs & lamps'): ('Wall art & decor', 'Decor accessories'),
         ('Electrical & industrial parts', 'Spare parts'): ('Electrical & industrial parts', 'Metal parts'),
         ('Food & beverage', 'Spices & herbs'): ('Food & beverage', 'Honey, spreads & spices'),
         ('Food & beverage', 'Honey & spreads'): ('Food & beverage', 'Honey, spreads & spices')}
def _place(sub, name):
    if (sub, name) in M: return M[(sub, name)]
    if sub == 'Home textiles': return ('Home textiles', home_textile(name))
    return SUB.get(sub, (None, None))
def place(sub, name):
    r = _place(sub, name)
    return MERGE.get(r, r)

# price/request template per new subcategory when the old one is not known
TPL = {'Home textiles': 'HOME_TEX', 'Wall art & decor': 'DECOR', 'Machinery & equipment': 'METAL_PART', 'Planters & pots': 'DECOR', 'Safety gear': 'ACCESS'}
