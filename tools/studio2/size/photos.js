/* node photos.js <photos.js of imgs.py>: writes photos/fit.txt, one photo per line, first screens first */
const vm=require("vm"),fs=require("fs");global.window={};vm.runInThisContext(fs.readFileSync(process.argv[2],"utf8"));
const P=window.PHOTO,first=["w_wear_2_c","m_polo_c","a_build_2_c","g_age_09_c","b_age_09_c","baby_c","m_build_3","m_build_3_c","w_build_3_c","tg_age_14_c","w_build_3","a_build_2"];
const gone=/^([mw]_build_[14567]|a_build_[1345]|[mw]_wear_1)(_c)?$|^[mw]_wear_[23]$/; /* bodies that changed with the weight: rejected by Mohamed */
const all=[...first.filter(k=>P[k]),...Object.keys(P).filter(k=>!first.includes(k)&&!gone.test(k))];
fs.writeFileSync(__dirname+"/../../../photos/fit.txt",all.map(k=>k+"\t"+P[k]).join("\n")+"\n");console.log(all.length,"photos")
