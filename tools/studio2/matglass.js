/* ---------- the chosen cloth, seen from close ----------
   a round glass over the product shows the fabric, so the change is seen at once with every colour */
const sideArt=()=>(live[sideOf(curView)]||[]).length>0;
function matGlass(id){const st=$("#sv-stage"),old=$("#t-lp");
  if(!st||!id){if(old)old.hidden=true;return}
  let g=old;
  if(!g||!g.isConnected){g=document.createElement("figure");g.id="t-lp";g.innerHTML='<canvas width="420" height="420"></canvas><figcaption></figcaption>';st.append(g)}
  const key=id+S.col,m=FBM[id]||C.MAT.tee.find(q=>q.id===id)||{};
  g.hidden=false;g.className="t-lp"+(sideArt()?" lo":"");
  if(g.dataset.k===key)return;
  g.dataset.k=key;$("figcaption",g).textContent=T(m.n||"");
  g.style.animation="none";void g.offsetWidth;g.style.animation="";
  cloth($("canvas",g),id,S.col)}
