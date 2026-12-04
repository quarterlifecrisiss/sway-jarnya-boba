/* Supabase: isi 2 nilai di bawah dari Supabase → Project Settings → API */
var SUPABASE_URL="https://cwdqlxgquwucyxjgpfxu.supabase.co", SUPABASE_KEY="sb_publishable_S2NsXNwTO7AZcPjxoz6Bew_2QlYzk7U";

var P=[
 {n:"Brown Sugar Boba",d:"Milk tea, brown sugar syrup, tapioca pearl.",c:"Signature",a:"#f1d9b0",b:"#c9801f"},
 {n:"Taro Milk Tea",d:"Taro creamy, fresh milk, tapioca pearl.",c:"Milk Tea",a:"#e3d4f0",b:"#8a63b8"},
 {n:"Matcha Latte",d:"Japanese matcha, fresh milk, boba.",c:"Signature",a:"#cfe3a5",b:"#6f9b2c"},
 {n:"Thai Tea Boba",d:"Thai tea, creamy milk, tapioca pearl.",c:"Milk Tea",a:"#f6b273",b:"#e0590f"},
 {n:"Original Milk Tea",d:"Classic black tea, milk, tapioca pearl.",c:"Milk Tea",a:"#e5c9a0",b:"#b07a45"},
 {n:"Strawberry Milk Boba",d:"Strawberry, fresh milk, tapioca pearl.",c:"Fruit Series",a:"#fbd3dc",b:"#d9304f"},
 {n:"Chocolatte Milk Boba",d:"Rich chocolate, fresh milk, tapioca pearl.",c:"Signature",a:"#c79a84",b:"#6b3a2a"},
 {n:"Mango Fruit Tea",d:"Mango, tea, fruit jelly, tapioca pearl.",c:"Fruit Series",a:"#ffe27a",b:"#f4a50c"}
];
var PRICE=10000, CATS=["All Menu","Milk Tea","Signature","Fruit Series"];
var $=function(s){return document.querySelector(s)};
var fmt=function(n){return n.toLocaleString("id-ID")};
var IMG=[
 "asset/transparent/brown%20sugar%20boba.png",
 "asset/transparent/Taro%20Milk%20Boba.png",
 "asset/transparent/Matcha%20Latte.png",
 "asset/transparent/Thai%20Tea%20Boba.png",
 "asset/transparent/Original%20Milk%20Boba.png",
 "asset/transparent/Strawberry%20Milk%20Boba.png",
 "asset/transparent/Chocolatte%20Milk%20Boba.png",
 "asset/transparent/Mango%20Fruit%20Tea.png"
];
function cup(p){return '<img src="'+IMG[P.indexOf(p)]+'" alt="'+p.n+'" draggable="false">'}
var fav={}, cart={}, cat="All Menu", onlyFav=false, orders=[];
try{orders=JSON.parse(localStorage.getItem("sjb_orders_v2")||"[]")}catch(e){orders=[]}
function save(){try{localStorage.setItem("sjb_orders_v2",JSON.stringify(orders))}catch(e){}}
var today=new Date().toLocaleDateString("id-ID",{weekday:"long",day:"2-digit",month:"short",year:"numeric"}).replace(/,/g,",");
$("#tgl").textContent=today;

function renderChips(){
 $("#chips").innerHTML=CATS.map(function(c){return '<button class="chip'+(c===cat?' on':'')+'" data-cat="'+c+'">'+c+'</button>'}).join("");
}
function renderGrid(){
 var q=$("#q").value.toLowerCase();
 var list=P.map(function(p,i){return {p:p,i:i}}).filter(function(o){
  return (cat==="All Menu"||o.p.c===cat)&&(!onlyFav||fav[o.i])&&o.p.n.toLowerCase().indexOf(q)>-1});
 $("#ttl").textContent=cat;
 $("#grid").innerHTML=list.length?list.map(function(o){
  return '<div class="item">'+cup(o.p)+'<b>'+o.p.n+'</b><p class="hand">'+o.p.d+'</p><div class="row"><span class="price">Rp. '+fmt(PRICE)+'</span><button class="add" data-add="'+o.i+'" aria-label="Tambah">+</button><button class="fav'+(fav[o.i]?' on':'')+'" data-fav="'+o.i+'" aria-label="Favorit">&#9829;</button></div></div>'
 }).join(""):'<p class="hand empty">Menu tidak ditemukan.</p>';
}
function renderCart(){
 var ids=Object.keys(cart),tot=0;
 $("#lines").innerHTML=ids.map(function(i){var q=cart[i];tot+=q*PRICE;
  return '<div class="line"><span>'+P[i].n+'</span><button data-dec="'+i+'">&minus;</button><b>'+q+'</b><button data-add="'+i+'">+</button></div>'}).join("");
 $("#tot").textContent=fmt(tot);
}
/* hero bergilir */
var cur=0,timer;
$("#hero").innerHTML=P.map(function(p,i){return '<div class="slide'+(i?'':' on')+'">'+cup(p)+'<span class="hand">'+p.n+'</span></div>'}).join("")+'<div class="dots">'+P.map(function(_,i){return '<i'+(i?'':' class="on"')+'></i>'}).join("")+'</div>';
function show(n){
 var s=document.querySelectorAll(".slide"),d=document.querySelectorAll(".dots i");
 s[cur].classList.remove("on");d[cur].classList.remove("on");
 cur=n%P.length;s[cur].classList.add("on");d[cur].classList.add("on");
}
timer=setInterval(function(){show(cur+1)},2500);

function renderOrders(){
 $("#orders").innerHTML=orders.length?orders.map(function(o,k){
  return '<div class="card ord"><h4>Sway-jarnya Boba</h4><div class="hand">'+o.nama+'</div><div>'+o.tgl+'</div><hr><div style="text-align:left;font-size:24px;font-weight:700">Order</div>'+
  o.items.map(function(it){return '<div class="l"><span style="flex:1">'+it.n+'</span><b>'+it.q+'</b><span>'+fmt(it.q*PRICE)+'</span></div>'}).join("")+
  '<hr><div class="t">Total<span><sup style="font-size:14px">Rp</sup>'+fmt(o.total)+'</span></div><button class="done hand'+(o.done?' selesai':'')+'" data-done="'+k+'">'+(o.done?'Selesai ✓':'Selesai')+'</button></div>'
 }).join(""):'<p class="hand empty">Belum ada pesanan masuk.</p>';
}
var going=false;
function go(p){
 var from=$("#pg-"+(p==="menu"?"kasir":"menu")),to=$("#pg-"+p);
 if(going||!to.hidden)return;
 if(p==="kasir")renderOrders();
 if(from.hidden){to.hidden=false;window.scrollTo(0,0);return}
 going=true;from.classList.add("page-leave");
 setTimeout(function(){
  from.hidden=true;from.classList.remove("page-leave");
  to.hidden=false;to.classList.add("page-enter");
  window.scrollTo(0,0);
  setTimeout(function(){to.classList.remove("page-enter");going=false},320);
 },150);
}
function esc(t){return t.replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var inv=$(".inv"),invBack=$("#invBack");
function syncInv(){
 var sheet=window.matchMedia("(max-width:1024px)").matches&&inv.classList.contains("open");
 invBack.classList.toggle("show",sheet);document.body.style.overflow=sheet?"hidden":"";
}
function openInv(){inv.classList.add("open");syncInv()}
function closeInv(){inv.classList.remove("open");syncInv()}
invBack.addEventListener("click",closeInv);
$("#invClose").addEventListener("click",closeInv);
window.addEventListener("resize",syncInv);

document.addEventListener("click",function(e){
 var t=e.target.closest("button");if(!t)return;
 if(t.dataset.go)go(t.dataset.go);
 else if(t.dataset.cat){cat=t.dataset.cat;renderChips();renderGrid()}
 else if(t.dataset.add!==undefined){var i=t.dataset.add;cart[i]=(cart[i]||0)+1;$("#msg").textContent="";renderCart();openInv()}
 else if(t.dataset.dec!==undefined){var j=t.dataset.dec;if(--cart[j]<=0)delete cart[j];renderCart()}
 else if(t.dataset.fav!==undefined){var f=t.dataset.fav;fav[f]=!fav[f];renderGrid()}
 else if(t.dataset.done!==undefined){
  var ord=orders[+t.dataset.done];ord.done=true;save();renderOrders();
  if(sb&&sbLogin&&ord.sbId)sbLogin.then(function(ok){if(ok)sb.from("orders").update({done:true}).eq("id",ord.sbId).then(function(r){if(r.error)console.warn("Supabase:",r.error.message)})});
  else pushOrder(ord);
 }
 else if(t.id==="bFav"){onlyFav=!onlyFav;t.classList.toggle("on",onlyFav);renderGrid()}
 else if(t.id==="bSearch"){var q=$("#q");q.style.display=q.style.display==="block"?"none":"block";if(q.style.display==="block")q.focus();else{q.value="";renderGrid()}}
 else if(t.id==="bayar"){
  var nama=$("#nama").value.trim(),ids=Object.keys(cart);
  if(!ids.length){$("#msg").textContent="Pilih menu dulu ya.";return}
  if(!nama){$("#msg").textContent="Isi nama kamu dulu ya.";$("#nama").focus();return}
  var items=ids.map(function(i){return {n:P[i].n,q:cart[i]}});
  var total=items.reduce(function(a,b){return a+b.q*PRICE},0);
  var ord={nama:esc(nama),tgl:today,items:items,total:total};
  orders.push(ord);save();pushOrder(ord);
  cart={};$("#nama").value="";renderCart();
  $("#msg").textContent="";$("#msg").style.color="";
  closeInv();
  go("kasir");
 }
});
$("#q").addEventListener("input",renderGrid);
renderChips();renderGrid();renderCart();

var bgm=document.getElementById("bgm"),music=document.getElementById("music");
bgm.volume=0.35;
function musicOn(on){
 music.classList.toggle("off",!on);
 music.querySelector("span").textContent=on?"Matikan musik":"Nyalakan musik";
 music.setAttribute("aria-pressed",on);
 music.setAttribute("aria-label",on?"Matikan musik":"Nyalakan musik");
}
function playMusic(){bgm.play().then(function(){musicOn(true)}).catch(function(){musicOn(false)})}
music.addEventListener("click",function(){
 if(bgm.paused)playMusic();else{bgm.pause();musicOn(false)}
});
musicOn(false);
playMusic();

/* Supabase: pesanan disimpan lokal per browser, cloud hanya salinan milik user anonim itu sendiri */
var sb=null,sbLogin=null;
function pushOrder(o){
 if(!sb||!sbLogin||o.sbId||o.syncing)return;
 o.syncing=true;
 sbLogin.then(function(ok){
  if(!ok||o.sbId){delete o.syncing;return}
  sb.from("orders").insert({nama:o.nama,tgl:o.tgl,items:o.items,total:o.total,done:!!o.done}).select().single().then(function(r){
   delete o.syncing;
   if(r.error||!r.data){if(r.error)console.warn("Supabase:",r.error.message);return}
   o.sbId=r.data.id;save();
  });
 });
}
if(SUPABASE_URL&&SUPABASE_KEY){
 var s=document.createElement("script");
 s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
 s.onload=function(){
  sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
  sbLogin=sb.auth.signInAnonymously().then(function(r){
   if(r.error){console.warn("Supabase: login anonim gagal, pesanan hanya tersimpan lokal:",r.error.message);return false}
   return true;
  });
  sbLogin.then(function(ok){if(ok)orders.slice().forEach(pushOrder)});
 };
 s.onerror=function(){console.warn("Supabase: gagal memuat library, data tetap tersimpan lokal")};
 document.head.appendChild(s);
}
