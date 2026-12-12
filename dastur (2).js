const $=s=>document.querySelector(s);
const V=["home","quiz","result","history","settings"];
let S=null,tick=null;
function h(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function fmt(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function hist(){try{return JSON.parse(localStorage.getItem("jv_hist"))||[]}catch(e){return[]}}
function show(v){clearInterval(tick);V.forEach(x=>$("#v-"+x).classList.toggle("hide",x!==v));
 document.querySelectorAll("nav .nv").forEach(b=>b.classList.toggle("on",b.dataset.v===v));
 if(v==="home")home();if(v==="history")history();if(v==="settings")settings();window.scrollTo(0,0)}
document.querySelectorAll("nav .nv").forEach(b=>b.onclick=()=>show(b.dataset.v));
const CLOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
function chip(t,clock){const c=h("span","chip");if(clock)c.innerHTML=CLOCK;c.append(t);return c}
function count(b){return b.ch.reduce((n,c)=>n+c.q.length,0)}
function home(){const box=$("#cats");box.replaceChildren();
 BOOKS.forEach(b=>{const n=count(b),best=Math.max(0,...hist().filter(x=>x.id===b.id).map(x=>x.pct));
  const c=h("button","glass cat");const ic=h("div","ic",b.name[0]);ic.style.background=b.color;
  const m=h("div","meta");m.append(chip(n+" savol"),chip(b.ch.length+" bob"),chip(n+" daqiqa",1));if(best)m.append(chip("Eng yaxshi: "+best+"%"));
  c.append(ic,h("h3","",b.name),m);c.onclick=()=>start(b);box.append(c)})}
function start(b){const st=getSettings(),qs=[];
 b.ch.forEach(c=>c.q.forEach(q=>{let o=q[1].map((t,i)=>({t,ok:i===q[2]}));if(st.shuffle)o=shuf(o);qs.push({q:q[0],o,ch:c.t})}));
 S={b,qs,i:0,ok:0,t0:Date.now(),wrong:[]};show("quiz");ask()}
function ask(){const st=getSettings(),box=$("#v-quiz"),q=S.qs[S.i];box.replaceChildren();
 const top=h("div","qtop"),info=h("div","meta");info.append(chip(S.b.name),chip("Savol "+(S.i+1)+"/"+S.qs.length));
 const right=h("div","meta"),stop=h("button","btn ghost","Toʻxtatish");stop.style.padding="10px 20px";stop.onclick=()=>show("home");
 if(st.showTimer){const t=chip("00:00",1);t.id="tm";right.append(t)}right.append(stop);top.append(info,right);
 const pr=h("div","prog");pr.append(h("i"));pr.firstChild.style.width=(S.i/S.qs.length*100)+"%";
 const card=h("div","glass qbox");card.append(chip(q.ch),h("h2","",q.q));const ops=h("div","opts"),next=h("button","btn","");
 next.textContent=S.i===S.qs.length-1?"Natijani koʻrish":"Keyingi savol";next.classList.add("hide");next.style.marginTop="22px";
 q.o.forEach(o=>{const b=h("button","opt",o.t);b.onclick=()=>{
  ops.querySelectorAll("button").forEach(x=>x.disabled=true);
  if(o.ok)S.ok++;else S.wrong.push({q:q.q,a:q.o.find(x=>x.ok).t});
  if(st.instant){b.classList.add(o.ok?"right":"wrong");if(!o.ok)ops.querySelectorAll("button").forEach((x,k)=>{if(q.o[k].ok)x.classList.add("right")})}else b.classList.add("pick");
  next.classList.remove("hide");next.focus()};ops.append(b)});
 next.onclick=()=>{S.i++;S.i<S.qs.length?ask():finish()};
 card.append(ops,next);box.append(top,pr,card);
 const upd=()=>{const t=$("#tm");if(t)t.lastChild.textContent=" "+fmt(Math.floor((Date.now()-S.t0)/1000))};
 clearInterval(tick);tick=setInterval(upd,1000);upd()}
function finish(){clearInterval(tick);const n=S.qs.length,sec=Math.round((Date.now()-S.t0)/1000),pct=Math.round(S.ok/n*100);
 const a=hist();a.unshift({id:S.b.id,name:S.b.name,pct,ok:S.ok,n,sec,d:new Date().toISOString()});localStorage.setItem("jv_hist",JSON.stringify(a.slice(0,50)));
 const box=$("#v-result");box.replaceChildren();const r=h("div","glass res"),ring=h("div","ring");ring.style.setProperty("--v",pct);ring.append(h("b","",pct+"%"));
 const msg=pct>=86?"Ajoyib natija!":pct>=60?"Yaxshi, davom eting!":"Yana bir bor mashq qiling";
 const st=h("div","stats");st.append(chip(S.ok+" / "+n+" toʻgʻri"),chip(fmt(sec),1));
 const row=h("div","row");row.style.justifyContent="center";const again=h("button","btn","Qayta ishlash"),back=h("button","btn ghost","Testlarga qaytish");
 again.onclick=()=>start(S.b);back.onclick=()=>show("home");row.append(again,back);r.append(ring,h("h2","",msg),st,row);
 if(S.wrong.length){const rv=h("div","rev");rv.append(h("h3","","Xatolar tahlili"));S.wrong.forEach(w=>{const d=h("div","",w.q+" ");d.append(h("em","","Toʻgʻri javob: "+w.a));rv.append(d)});r.append(rv)}
 box.append(r);show("result")}
function history(){const box=$("#hist"),a=hist();box.replaceChildren();
 if(!a.length){box.append(h("div","glass empty","Hali test ishlanmagan. Testlar boʻlimidan kitobni tanlang."));return}
 a.forEach(x=>{const d=h("div","glass hi"),l=h("div");l.append(h("b","",x.name),h("div","sub",new Date(x.d).toLocaleString("uz-UZ")));l.lastChild.style.margin="0";
  const m=h("div","meta");m.append(chip(x.ok+"/"+x.n),chip(fmt(x.sec),1),h("span","pc",x.pct+"%"));d.append(l,m);box.append(d)});
 const c=h("button","btn ghost","Tarixni tozalash");c.onclick=()=>{if(confirm("Barcha tarix oʻchirilsinmi?")){localStorage.removeItem("jv_hist");history()}};box.append(c)}
function settings(){const box=$("#set"),st=getSettings();box.replaceChildren();
 [["theme","Tungi rejim","Oʻchirilsa, kunduzgi rejim yoqiladi"],["showTimer","Taymerni koʻrsatish","Test paytida oʻtgan vaqt koʻrinadi"],["shuffle","Variantlarni aralashtirish","Har safar javoblar tartibi oʻzgaradi"],["instant","Javobni darhol koʻrsatish","Tanlagandan keyin toʻgʻri/xato belgilanadi"]].forEach(([k,t,d])=>{
  const l=h("label","glass"),w=h("div");w.append(h("b","",t),h("small","",d));const i=h("input","sw");i.type="checkbox";
  i.checked=k==="theme"?st.theme==="dark":st[k];
  i.onchange=()=>{const s=getSettings();if(k==="theme")s.theme=i.checked?"dark":"light";else s[k]=i.checked;saveSettings(s);applyTheme()};
  l.append(w,i);box.append(l)})}
home();
