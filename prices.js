/* Productory price table: SAMPLE numbers for design only.
   Every price here will be replaced from the admin portal / team system, and the site updates directly.
   All amounts are Egyptian pounds (EGP) per piece. The site always shows them as "From" prices,
   because each product can have several supplier quotations (up to 5) with different prices. */
window.PT_PRICES={
  sample:true,
  quotes:5,
  /* blank garment, per piece, by quantity break */
  breaks:[1,12,50,100,250,500,1000],
  base:{
    tee:[420,300,205,182,165,152,140],
    long:[520,380,260,232,210,195,182],
    polo:[590,430,300,268,245,228,214],
    tank:[380,270,185,165,150,138,128],
    kids:[360,255,175,155,140,130,122],
    baby:[340,240,165,148,134,124,116]
  },
  /* fabric upgrade, per piece */
  fabric:{"carded-cotton":0,"combed-cotton":15,"egyptian-cotton":45,"slub":20,"cvc-heather":10,"tri-blend":35,"modal":40,"polyester":0,"pique":0,"pique-blend":-5,"pique-poly":5},
  /* decoration, per print area, per piece at 100 pieces; small orders cost more (factor) */
  method:{"screen-print":28,"dtg":65,"dtf":48,"vinyl":38,"puff-print":45,"discharge":50,"foil":55,"all-over":130,"embroidery":60,"puff-embroidery":85,"woven-patch":45,"rubber-patch":55,"chenille-patch":75,"leather-patch":50},
  methodSmall:1.6,   /* under 50 pieces */
  setup:{"screen-print":450,"embroidery":350,"puff-embroidery":450},  /* one-time, per design */
  label:{"label-printed":6,"label-woven":9,"label-satin":12,"label-tagless":7,"label-none":0},
  hangtag:5, qr:1,
  pack:{"pack-polybag":3,"pack-printed-bag":9,"pack-tissue":12,"pack-kraft-mailer":28,"pack-printed-mailer":45,"pack-giftbox":95,"pack-magnetic":140},
  /* catalogue "From" prices by product group (EGP per unit, at the usual minimum order). SAMPLE numbers. */
  from:{APP_TOP:[160,"piece"],APP_BOTTOM:[210,"piece"],FOOTWEAR:[320,"pair"],UNIFORM:[280,"piece"],WORKWEAR:[340,"piece"],HOME_TEX:[95,"piece"],BAGS:[45,"piece"],ACCESS:[18,"piece"],
    FURN:[2400,"piece"],DECOR:[380,"piece"],AMENITY:[6,"piece"],FOOD:[35,"pack"],GIFT:[450,"box"],PROMO:[12,"piece"],PRINT_ITEM:[4,"piece"],SIGN:[650,"piece"],
    COSM:[38,"piece"],MED:[2.5,"piece"],MEDEQ:[4500,"piece"],FABRIC:[85,"metre"],SOAP:[14,"piece"],FRAG:[120,"piece"],KITCH:[55,"piece"],CLEAN:[28,"litre"],CANDLE:[85,"piece"],TILE:[260,"m²"],STONE:[900,"m²"],ALU:[3200,"m²"],
    SANIT:[1400,"piece"],PAINT:[75,"litre"],METAL_PART:[60,"piece"],BUILD_BASIC:[90,"piece"],PKG_BOX:[9,"piece"],PKG_LABEL:[0.4,"piece"],PKG_FLEX:[3,"piece"],PAPERBAG:[6,"piece"],
    PKG_CONT:[5,"piece"],ELEC:[45,"piece"],CABLE:[22,"metre"],APPLIANCE:[480,"piece"],COOLING:[2400,"piece"],LARGEAPP:[14500,"piece"],PLASTIC_PART:[8,"piece"]},
  /* Design Studio v2: blank product per piece by quantity break (1,12,50,100,250,500,1000). SAMPLE numbers. */
  sv2:{tee:[420,300,205,182,165,152,140],long:[520,380,260,232,210,195,182],polo:[590,430,300,268,245,228,214],
    top:[560,420,300,268,240,222,205],"long-garment":[1250,980,760,690,630,590,560],bottom:[620,470,340,300,272,250,232],apron:[380,280,190,168,150,140,130],
    cap:[300,220,150,132,118,108,100],bag:[260,190,120,104,92,84,78],socks:[120,90,55,48,42,38,35],scarf:[320,240,170,150,135,125,118],towel:[420,320,230,205,185,170,160],
    bedding:[1400,1100,850,780,720,680,650],pillow:[380,290,210,188,170,158,150],mat:[650,500,380,345,315,295,280],print:[480,360,260,230,205,190,178],"case":[280,200,120,100,85,76,70],
    mug:[220,160,95,82,72,65,60],cup:[6,5,3.2,2.6,2.1,1.8,1.6],bottle:[380,280,180,158,140,128,120],notebook:[260,190,120,104,92,84,78],small:[90,60,30,24,20,17,15],
    flat:[160,120,70,60,52,46,42],box:[95,70,32,26,21,18,16],amenity:[30,22,9,7,6,5,4.5]},
  method2:{"sublimation":60,"knit-in":12,"jacquard":40,"digital-print":55,"uv-print":35,"giclee":120,"laser":30,"pad-print":6,"screen-print-hard":5,"label":3,"offset":4,"flexo":1.2,"embossing":8,"debossing":8,"spot-uv":6},
  pack2:{"polybag":3,"zip-bag":9,"bubble-mailer":7,"bottle-box":14,"gift-bag":22,"art-box":40,"crate":160,"poly-mailer":9,"tissue":12,"mailer-box":45,"rigid-box":95,"magnetic-box":140,"garment-bag":38,"belly-band":6,"header-card":4,"window-box":28,"drawstring":22,"tube":30,"carton":8,"white-box":14,"gift-box":90,"pillow-box":9},
  sampleFee:250   /* added to the one-piece price; credited to your order */
};
