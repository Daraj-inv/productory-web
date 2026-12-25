"""Main material of a finished product, for the Material filter. Order: SET (by photo code), the words of the product name,
then the words of its type. A product without a known material simply has none; nothing is guessed."""
import re
AR={'Wood':'خشب','Aluminium':'ألومنيوم','Stainless steel':'ستانلس ستيل','Metal':'معدن','Rattan':'راتان','Plastic':'بلاستيك','Leather':'جلد','Fabric':'قماش','Velvet':'مخمل',
 'Glass':'زجاج','Marble and stone':'رخام وحجر','Ceramic':'سيراميك وبورسلين','Cast iron':'حديد زهر','Cotton':'قطن','Linen':'كتان','Wool':'صوف','Silk and satin':'حرير وساتان','Denim':'دنيم',
 'Fleece':'فليس','Paper and card':'ورق وكرتون','Mesh':'شبك','Brass and gold finish':'نحاسي وذهبي','Fibreglass':'فايبر جلاس','Vinyl and SPC':'فينيل وSPC','Canvas':'كانفاس','Rubber':'مطاط','Jute':'جوت','Knit':'تريكو','Vegetable fibre':'ألياف نباتية','uPVC':'uPVC','Granite':'جرانيت','Bouclé':'بوكليه','Chiffon':'شيفون'}
W=[('Fibreglass','fibreglass'),('uPVC','upvc|ppr'),('Cast iron','cast iron'),('Stainless steel','stainless|frying pan|pot set|cookware set'),('Rattan','rattan'),('Bouclé','bouclé'),('Velvet','velvet'),('Leather','leather|leatherette'),
 ('Marble and stone','marble|travertine|onyx|stone stool|terrazzo'),('Granite','granite|paving'),('Glass','glass|crystal|glazed|glazing'),('Aluminium','aluminium|foil'),('Mesh','mesh'),
 ('Wood','walnut|oak|teak|wood|wooden|bentwood|cane|bamboo'),('Brass and gold finish','brass|brushed gold|hammered gold|gold cutlery'),('Metal','steel|metal'),('Ceramic','ceramic|porcelain|stoneware'),
 ('Rubber','rubber'),('Vinyl and SPC','vinyl|spc|pvc'),('Plastic','plastic|acrylic|pet|shell chair|pedal bin'),('Jute','jute'),('Paper and card','kraft|paper|carton'),('Denim','denim|jeans'),('Linen','linen'),
 ('Fleece','fleece|sherpa'),('Wool','wool|woolen'),('Silk and satin','silk|satin'),('Chiffon','chiffon'),('Knit','knit|knitted|ribbed|cable-knit|jersey'),('Canvas','canvas'),('Cotton','cotton|muslin|waffle|twill|poplin|oxford|flannel|towels?|terry')]
SET={'Wood':'V1 rp:59 R1 V11 R52 S52 R20x V33 R31 rp:62 R33 R50 S51 fr51 fr36 S61 S57 fr47 S63 fr63 fr88 S88 fr86 S86 S84 S82 S79 S80 fr78 S68 S60 S69x S93 bm80 fr93 S90 fr48 S91 S89 S92 fr92 S66 fr66 fr58 fr87 S87 fr38 R38 R44 R45 R46 S71 L11 L12 S47 R47 R42 rp:64 rp:65 S75 R14 R27 R19 R28 R15',
 'Fabric':'R12x V2 V9 R9 V16x V17 R16 R20 V21 R21 R23 V23 V24 V25 V26 R24 R26 fr62 V20x R13 V22 rp:55 S67 fr67 fr64 fr55 S55 fr68 fr70 S70 fr82x',
 'Velvet':'V20 R22 S64 R39 fr39 rp:56','Bouclé':'R12 V13 R2 V22','Metal':'S69 fr36 R36 V31 R32x fr61 S58 fr59 S59 M12 S72 fr72 V34 fr52 S52 fr85 S85 mp5','Aluminium':'V4 R4 R5 fr5 fr69 fr73 S73 S76 fr76 S78 S81 fr81 N53',
 'Mesh':'rp:63 S53 fr53','Plastic':'V6 V10','Leather':'V3 R3 R17 V16 S62 V27 S54 fr54 fr65','Rattan':'V7 R7 S74 fr74 S77 fr77','Glass':'V30 R30 N39 S96 fr96 fr45',
 'Marble and stone':'V29 R29 rp:57 R34 R32 V18','Ceramic':'L1 L3 L4 L5 L6 cg:x_espresso_cups rp:69 L28 rp:66 M31','Stainless steel':'M1 M2 rp:116 M4 M5x R35','Brass and gold finish':'M3 M7 L10','Wood ':'S65','Glass ':'S102 I6 fr101 N36 L7','Ceramic ':'rp:108 I9 S101 rp:120 N19 bm19 N20 N21 N22','Metal ':'I10 el10 fr102 N56 N57 M6 M8 M9 M10 M11 mp10 mp11 mp12 mp13','Fabric ':'fr80'}
SET={p.rstrip():m.strip() for m,v in SET.items() for p in v.split() if not p.endswith('x')}
# subcategories where the choice depends on the material: the Material filter shows only there
SHOW={'furniture':'','kitchen':'cookware|knives|dinnerware|serving|cups|storage','metal':'stainless|storage','lighting':'indoor','building':'marble|doors|floors|bathroom'}
def of(photo,name,kind):
    if photo in SET: return SET[photo]
    for t in (name,kind):
        for m,w in W:
            if re.search(r'(?<![\w-])(?:'+w+r')(?![\w])',t.lower()): return m
    return ''
def shown(cat,sub,mats):
    """materials of a subcategory, or [] when the filter would not help"""
    if cat not in SHOW or not re.search(SHOW[cat],sub.lower()): return []
    known=[m for m in mats if m];kinds=sorted(set(known),key=lambda m:-known.count(m))
    return kinds if len(kinds)>1 and len(known)>=.55*len(mats) else []
