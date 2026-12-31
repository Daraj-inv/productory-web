/* the small pictures of the furniture page: NODE_PATH=... node tools/furn-white/thumbs.js [port], then pack.py */
const {chromium}=require("playwright"),fs=require("fs"),P=process.argv[2]||8123,R=__dirname+"/../../";
(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto(`http://localhost:${P}/design-furniture.html`);const D=JSON.parse(fs.readFileSync(R+"img/furn-white/furniture.json"));
for(const k in D.pieces){const u=await p.evaluate(async k=>{await FW.load("img/furn-white/");const q=await FW.piece(k),c=document.createElement("canvas"),t=document.createElement("canvas");FW.paint(t,q,{fabric:"#F6F6F4",wood:"oak",bg:"#EDF1F3"});c.width=360;c.height=269;const g=c.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(t,0,0,360,269);return c.toDataURL("image/webp",.88)},k);fs.writeFileSync(R+`tools/furn-white/data/${k}-thumb.webp`,Buffer.from(u.split(",")[1],"base64"))}
await b.close()})();
