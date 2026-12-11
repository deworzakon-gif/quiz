var CATS=[
{n:"Mantiqiy savollar",d:"Oʻrtacha qiyinlikdagi mantiqiy topshiriqlar: sonlar qatori, ortiqchasini topish, qiyosiy masalalar.",i:[
["2, 4, 8, 16, … qatorda keyingi son qaysi?",["24","32","30","64"],1],
["Qaysi son ortiqcha: 2, 4, 6, 9, 10?",["2","4","9","10"],2],
["3, 6, 11, 18, … qatorda keyingi son qaysi?",["25","26","27","28"],2],
["Ali Validan katta, Vali Soliqdan katta. Eng kichigi kim?",["Ali","Vali","Soliq","Aniqlab boʻlmaydi"],2],
["5 ta mushuk 5 ta sichqonni 5 daqiqada tutsa, 100 ta mushuk 100 ta sichqonni necha daqiqada tutadi?",["100","20","5","50"],2],
["1, 1, 2, 3, 5, 8, … qatorda keyingi son qaysi?",["11","12","13","14"],2],
["Bugun dushanba. 10 kundan keyin qaysi kun boʻladi?",["Chorshanba","Payshanba","Juma","Shanba"],1],
["Savatda 6 ta olma bor. Siz 4 tasini olib qoʻydingiz. Sizda nechta olma bor?",["2","6","4","10"],2],
["A, C, E, G, … qatorda keyingi harf qaysi?",["H","I","J","K"],1],
["Ota 40 yoshda, oʻgʻli 10 yoshda. Necha yildan keyin ota oʻgʻlidan 3 marta katta boʻladi?",["3","4","5","10"],2]]},
{n:"Qoʻshish, ayirish, boʻlish",d:"Qoʻshish, ayirish, koʻpaytirish va boʻlishga oid sodda misollar. Tezlik va aniqlik muhim.",i:[
["125 + 237 = ?",["352","362","372","362,5"],1],
["804 − 359 = ?",["445","455","545","435"],0],
["12 × 8 = ?",["86","94","96","108"],2],
["144 ÷ 12 = ?",["11","12","14","16"],1],
["56 + 78 = ?",["124","144","134","132"],2],
["1000 − 487 = ?",["523","513","413","563"],1],
["15 × 6 = ?",["80","85","96","90"],3],
["91 ÷ 7 = ?",["12","13","14","11"],1],
["249 + 358 = ?",["597","617","607","507"],2],
["(25 × 4) − 37 = ?",["63","73","53","67"],0]]},
{n:"Tarix, 5-sinf",d:"5-sinf Oʻzbekiston tarixi kursidan qadimgi davrga oid savollar: davlatlar, shaxslar va tushunchalar.",i:[
["Zardushtiylik dinining asoschisi kim?",["Spitamen","Zardusht","Kanishka","Tomiris"],1],
["Buyuk ipak yoʻli orqali Xitoydan qaysi mahsulot Gʻarbga olib borilgan?",["Ipak","Neft","Qogʻoz pul","Kofe"],0],
["Makedoniyalik Aleksandr Oʻrta Osiyoga qachon bostirib kirgan?",["Miloddan avvalgi IV asrda","Miloddan avvalgi I asrda","Milodiy X asrda","Milodiy XV asrda"],0],
["Spitamen kim boʻlgan?",["Kushon podshosi","Xorazm olimi","Aleksandrga qarshi kurashgan sugʻdiy sarkarda","Ipak savdogari"],2],
["Tomiris qaysi qabilalarning malikasi boʻlgan?",["Massagetlar","Kushonlar","Xorazmliklar","Baqtriyaliklar"],0],
["Oʻrta Osiyodagi qadimgi odam makoni topilgan Teshiktosh gʻori qaysi hududda?",["Boysun togʻlari","Orol boʻyi","Fargʻona vodiysi","Qizilqum"],0],
["Sugʻdiyonaning markaziy shahri Marokanda hozirgi qaysi shaharga toʻgʻri keladi?",["Toshkent","Samarqand","Termiz","Urganch"],1],
["Qadimgi Xorazm qaysi daryo quyi oqimidagi vohada joylashgan?",["Sirdaryo","Zarafshon","Amudaryo","Surxondaryo"],2],
["Kushonlar davlatining mashhur podshosi kim edi?",["Kanishka","Kir II","Doro I","Ulugʻbek"],0],
["Avesto qaysi dinning muqaddas kitobi?",["Islom","Buddaviylik","Zardushtiylik","Xristianlik"],2]]},
{n:"Davlatlar va poytaxtlar",d:"Dunyo davlatlari va ularning poytaxtlarini bilish. Ba’zi savollarda mashhur adashtiruvchi variantlar bor.",i:[
["Yaponiyaning poytaxti qaysi shahar?",["Osaka","Kioto","Tokio","Seul"],2],
["Fransiyaning poytaxti qaysi shahar?",["Parij","Liyon","Marsel","Nitsa"],0],
["Turkiyaning poytaxti qaysi shahar?",["Istanbul","Anqara","Izmir","Bursa"],1],
["Qozogʻistonning poytaxti qaysi shahar?",["Olmaota","Shimkent","Ostona","Qaraganda"],2],
["Germaniyaning poytaxti qaysi shahar?",["Myunxen","Gamburg","Frankfurt","Berlin"],3],
["Misrning poytaxti qaysi shahar?",["Qohira","Iskandariya","Luksor","Asvon"],0],
["Hindistonning poytaxti qaysi shahar?",["Mumbay","Kalkutta","Nyu-Deli","Bangalor"],2],
["Braziliyaning poytaxti qaysi shahar?",["Rio-de-Janeyro","San-Paulu","Braziliya","Salvador"],2],
["Avstraliyaning poytaxti qaysi shahar?",["Sidney","Melburn","Perth","Kanberra"],3],
["Qirgʻizistonning poytaxti qaysi shahar?",["Bishkek","Osh","Jalolobod","Qoraqol"],0]]}
];
var $=function(i){return document.getElementById(i)};
var S={t:20,sh:true},H=[],st=null,timer=null;
try{var s=JSON.parse(localStorage.getItem("qs"));if(s)S=s}catch(e){}
try{var h=JSON.parse(localStorage.getItem("qh"));if(h)H=h}catch(e){}
function save(){try{localStorage.setItem("qs",JSON.stringify(S));localStorage.setItem("qh",JSON.stringify(H))}catch(e){}}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function nav(cur){
  document.querySelectorAll(".nb").forEach(function(b){
    var on=(b.dataset.v===cur)||(b.dataset.c!==undefined&&b.dataset.c===String(cur));
    b.setAttribute("aria-current",on?"true":"false");
  });
}
function show(v,cur){
  clearInterval(timer);
  ["home","quiz","result","hist","set"].forEach(function(x){$(x).hidden=(x!==v)});
  nav(cur||v);
  if(v==="hist")drawHist();
  window.scrollTo(0,0);
}
CATS.forEach(function(c,k){
  var b=document.createElement("button");b.className="nb";b.dataset.c=k;
  b.innerHTML="<span>"+c.n+"</span><small>10</small>";
  b.onclick=function(){start(k)};
  $("cats").appendChild(b);
  var r=document.createElement("button");r.className="card";
  r.innerHTML="<h3>"+c.n+"</h3><p>"+c.d+"</p><span>Boshlash</span>";r.onclick=function(){start(k)};$("about").appendChild(r);
});
document.querySelectorAll(".nb[data-v]").forEach(function(b){b.onclick=function(){show(b.dataset.v)}});
$("toHome").onclick=function(){show("home")};
$("again").onclick=function(){start(st.c)};

function start(c){
  var qs=CATS[c].i.map(function(x){
    var o=x[1].map(function(t,k){return{t:t,r:k===x[2]}});
    return{q:x[0],o:S.sh?shuf(o):o};
  });
  st={c:c,qs:S.sh?shuf(qs):qs,i:0,ok:0,bad:0,to:0,lock:false,left:0};
  show("quiz",c);
  render();
}
function render(){
  var d=st.qs[st.i];st.lock=false;
  $("qcat").textContent=CATS[st.c].n;
  $("qn").textContent=(st.i+1)+" / "+st.qs.length;
  $("q").textContent=d.q;$("fb").textContent="";$("next").hidden=true;
  $("opts").innerHTML="";
  d.o.forEach(function(o,k){
    var b=document.createElement("button");b.className="opt";
    b.innerHTML="<span></span>";b.firstChild.textContent=o.t;
    b.onclick=function(){pick(k)};$("opts").appendChild(b);
  });
  clearInterval(timer);
  var f=$("fill");f.style.transition="none";f.style.width="100%";
  if(S.t>0){
    st.left=S.t;$("tm").textContent=st.left+" s";$("tm").className="tm";
    void f.offsetWidth;f.style.transition="";
    f.style.width=((st.left-1)/S.t*100)+"%";
    timer=setInterval(function(){
      st.left--;$("tm").textContent=st.left+" s";
      if(st.left<=5)$("tm").className="tm low";
      if(st.left<=0){reveal(-1)}
      else f.style.width=((st.left-1)/S.t*100)+"%";
    },1000);
  }else{$("tm").textContent="";f.style.width="0"}
}
function reveal(k){
  if(st.lock)return;st.lock=true;clearInterval(timer);
  var d=st.qs[st.i],bs=$("opts").children;
  for(var j=0;j<bs.length;j++){
    bs[j].disabled=true;
    if(d.o[j].r)bs[j].classList.add("ok");
    else if(j===k)bs[j].classList.add("bad");
    else bs[j].classList.add("dim");
  }
  if(k>=0&&d.o[k].r){st.ok++;$("fb").textContent="Toʻgʻri."}
  else if(k>=0){st.bad++;$("fb").textContent="Notoʻgʻri. Toʻgʻri javob belgilandi."}
  else{st.bad++;st.to++;$("fb").textContent="Vaqt tugadi. Toʻgʻri javob belgilandi."}
  $("next").textContent=(st.i===st.qs.length-1)?"Natijani koʻrish":"Keyingisi";
  $("next").hidden=false;$("next").focus();
}
function pick(k){reveal(k)}
$("next").onclick=function(){st.i++;if(st.i<st.qs.length)render();else finish()};
function finish(){
  var n=st.qs.length,p=Math.round(st.ok/n*100);
  $("rcat").textContent=CATS[st.c].n;
  $("rp").textContent=p;$("rbar").style.width=p+"%";
  $("rok").textContent=st.ok;$("rbad").textContent=st.bad;$("rto").textContent=st.to;
  $("rmsg").textContent=p>=90?"Ajoyib natija!":p>=70?"Yaxshi natija.":p>=50?"Oʻrtacha. Yana urinib koʻring.":"Mashq qilsangiz, natija yaxshilanadi.";
  var d=new Date(),z=function(x){return(x<10?"0":"")+x};
  H.unshift({c:CATS[st.c].n,ok:st.ok,n:n,p:p,d:z(d.getDate())+"."+z(d.getMonth()+1)+"."+d.getFullYear()+" "+z(d.getHours())+":"+z(d.getMinutes())});
  H=H.slice(0,20);save();
  show("result",st.c);
}
function drawHist(){
  var el=$("hlist");
  if(!H.length){el.innerHTML="<p class=\"lead\">Hozircha urinishlar yoʻq. Chapdan toifani tanlab, birinchi testni boshlang.</p>";return}
  var t="<div style=\"overflow-x:auto\"><table><tr><th>Sana</th><th>Toifa</th><th>Toʻgʻri</th><th>Foiz</th></tr>";
  H.forEach(function(r){t+="<tr><td>"+r.d+"</td><td>"+r.c+"</td><td>"+r.ok+" / "+r.n+"</td><td><b>"+r.p+"%</b></td></tr>"});
  el.innerHTML=t+"</table></div>";
}
$("sT").value=String(S.t);$("sS").checked=!!S.sh;
$("sT").onchange=function(){S.t=+this.value;save()};
$("sS").onchange=function(){S.sh=this.checked;save()};
$("sC").onclick=function(){H=[];save();this.textContent="Tozalandi"};
var m=location.search.match(/[?&]c=(\d)/);
if(m&&CATS[+m[1]])start(+m[1]);else show("home");
