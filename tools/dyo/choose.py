"""Hand choices for the cards of Design Your Own. PHOTO: product id -> another finished photo ("rf/N4").
DRAW: product id -> {} (draw it, the finished photo does not fit) or its own recipe (p, g, a, c, cm, shot; none = the product as it is)."""
PHOTO={"uniform-catalog-ww5":"rf/W10","abaya-product-c-ab-14":"rf/X25","hotel-amenities-03":"rf/A1","hotel-amenities-06":"rf/A6","hotel-amenities-07":"rf/A7","hotel-amenities-15":"rf/A15",
"hotel-amenities-16":"rf/G44","productory-pack-beauty-19":"rf/C19","productory-pack-beauty-38":"rf/C11","packaging-produ-pk-20":"rf/L20","productory-pack-beauty-17":"rf/C46","packaging-mocku-fb-06":"rf/O7"}
none=dict(none=1)
DRAW={**{i:none for i in "gym-burkini-marble gym-burkini-blocks gym-burkini-botanical gym-burkini-gradient gym-burkini-mosaic modest-swimwear-bk-04 modest-swimwear-bk-16 modest-swimwear-bk-02 productory-blan-33".split()},
**{i:dict(g=g,a='') for i,g in dict(zip("""hotel-amenities-02 hotel-amenities-04 hotel-amenities-14 hotel-amenities-21 packaging-mocku-fb-05
 productory-pack-beauty-27 productory-pack-beauty-22 productory-pack-beauty-16 productory-pack-beauty-20 productory-pack-beauty-23 productory-pack-beauty-05 productory-pack-beauty-01 productory-pack-beauty-04 productory-pack-beauty-12 productory-pack-beauty-13
 socks-collectio-11 moroccan-modest-mr13 fitness-accesso-fa-07 headwear-catalo-25 headwear-catalo-26 headwear-catalo-31 headwear-catalo-14
 bags-catalogue-bags-03 bags-catalogue-bags-02 bags-catalogue-bags-01 bags-catalogue-bags-09 luxury-home-tex-h7-07 luxury-home-tex-h7-11 bags-catalogue-bags-29 bags-catalogue-bags-30 luxury-home-tex-h7-16
 productory-wall-09 productory-wall-06 productory-wall-13 productory-wall-08
 blank-product-c-pr-17 blank-product-c-pr-18 blank-product-c-pr-20 blank-product-c-pr-22 blank-product-c-pr-23 productory-blan-41 productory-blan-42 productory-blan-26 productory-blan-29 productory-blan-31 productory-blan-28 productory-blan-36 productory-drin-drink-17 productory-drin-drink-18 blank-product-c-pr-24
 blank-packaging-pk-07 blank-packaging-pk-08 blank-packaging-pk-10 luxury-packagin-pl-36 blank-packaging-pk-13""".split(),
"""y1_38 y1_38 y1_38 y1_38 y1_38
 d3_77 w3_15 w3_18 d3_73 w2_09 d7_36 w3_18 w1_45 w3_15 d7_47
 d3_77 d2_14 y1_25 d3_84 c1_30 d2_14 d3_86
 d2_14 d3_73 d7_43 d3_83 d3_86 d3_77 d3_87 w1_45 d3_73
 d3_55 w2_21 w2_26b w1_46b
 y1_38 d3_86 y1_38 d3_85 y1_50 y1_38 y1_25 d3_86 d3_02 d3_83 d3_86 d3_84 d2_14 c1_02 y1_50
 d3_83 c1_24 d3_90 y1_38 w2_21""".split())).items()}}
DRAW["productory-wall-17"]=dict(p="d9_53")
DRAW["hotel-amenities-21"]["c"]="#1F4D3A"
DRAW["uniform-catalog-r3"]=dict(g="d3_90",a="",c="#FFFFFF")
for i in "bedding-product-05 bedding-product-08 bedding-product-12 bedding-product-15 bedding-product-35 luxury-home-tex-h7-23".split(): DRAW[i]={}
DRAW["apparel-photogr-jackets-m4"]=dict(p="d9_26",cm=46)
