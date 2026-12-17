/* Set these when ready. Leave empty to hide the feature. */
const CFG={WHATSAPP:"",SURVEY:""};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const N=n=>"₦"+Number(n).toLocaleString("en-NG");
const norm=v=>v.toUpperCase().replace(/[^A-Z0-9]/g,"");
const show=p=>{const x=norm(p);return x.length>=8?x.slice(0,3)+" "+x.slice(3,6)+" "+x.slice(6):x.length>=6?x.slice(0,3)+" "+x.slice(3):x};
const tm=d=>d.toLocaleTimeString("en-NG",{hour:"numeric",minute:"2-digit"});
const day=new Date().toLocaleDateString("en-NG",{weekday:"short",day:"numeric",month:"short"});
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),2600)};
function copy(t,msg){
  const ok=()=>toast(msg||"Copied");
  const fb=()=>{const a=document.createElement("textarea");a.value=t;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy");ok()}catch(_){toast("Could not copy. Please copy by hand.")}a.remove()};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();
}
function qr(seed){
  let h=7;for(const c of seed)h=(h*31+c.charCodeAt(0))>>>0;
  let r=h||1;const rnd=()=>{r^=r<<13;r>>>=0;r^=r>>>17;r^=r<<5;r>>>=0;return r/4294967296};
  const n=21,f=(x,y)=>x==0||y==0||x==6||y==6||(x>=2&&x<=4&&y>=2&&y<=4);let d="";
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    let on;
    if(x<8&&y<8)on=x<7&&y<7&&f(x,y);else if(x>12&&y<8)on=x>13&&y<7&&f(x-14,y);else if(x<8&&y>12)on=x<7&&y>13&&f(x,y-14);else on=rnd()>.5;
    if(on)d+=`M${x} ${y}h1v1h-1z`;
  }
  return `<svg viewBox="0 0 21 21" shape-rendering="crispEdges" role="img" aria-label="Pass QR code"><path d="${d}" fill="#111"/></svg>`;
}
$("#heroQr").innerHTML=qr("LGA412KQ");

/* menu */
const mb=$("#menuBtn"),lk=$("#links");
mb.onclick=()=>{const o=lk.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
$$("#links a").forEach(a=>a.addEventListener("click",()=>{lk.classList.remove("open");mb.setAttribute("aria-expanded",false)}));

/* tabs: any element with data-tab switches the demo */
function goTab(t){
  $$(".tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===t));
  $$(".pane").forEach(p=>p.classList.toggle("on",p.id==="pane-"+t));
  if(t==="union")renderUnion();
  if(t==="commuter")calc();
}
$$("[data-tab]").forEach(e=>e.addEventListener("click",()=>goTab(e.dataset.tab)));

/* data */
const now=new Date();
const passes=[
 {name:"Bala Ibrahim",plate:"KTU88BJ",type:"Okada",levy:200,method:"USSD",t:new Date(now-180*6e4),sample:1},
 {name:"Chinedu Okafor",plate:"APP204XY",type:"Korope",levy:500,method:"WhatsApp",t:new Date(now-70*6e4),sample:1}
];
let checks=0;

/* driver */
const upd=()=>{const l=+$("#dLevy").value;$("#sLevy").textContent=N(l);$("#sTotal").textContent=N(l+30);$("#payBtn").textContent="Pay "+N(l+30)+" and get my pass"};
$("#dLevy").onchange=upd;upd();
$$("input[name=pm]").forEach(r=>r.onchange=()=>$("#ussd").classList.toggle("on",r.value==="USSD"&&r.checked));
$("#payBtn").onclick=()=>{
  const name=$("#dName").value.trim(),p=norm($("#dPlate").value),err=$("#payErr");
  if(!name||p.length<5){err.textContent="Please type your name and full plate number.";return}
  err.textContent="";
  const b=$("#payBtn");b.disabled=true;b.textContent="Processing…";
  setTimeout(()=>{
    const x={name,plate:p,type:$("#dType").value,levy:+$("#dLevy").value,method:$("input[name=pm]:checked").value,t:new Date()};
    const i=passes.findIndex(q=>q.plate===p);if(i>-1)passes.splice(i,1);passes.push(x);
    b.disabled=false;upd();
    const txt=`LevyPass receipt\n${show(p)} · ${x.type}\nLevy ${N(x.levy)} + LevyPass fee ₦30 = ${N(x.levy+30)}\nPaid via ${x.method} at ${tm(x.t)}, ${day}\nValid till midnight`;
    $("#passSlot").innerHTML=`<div class="rcpt"><div class="ptop"><span>● Valid today</span><span>${day}</span></div>
      <div class="pplate" style="font-size:1.7rem">${show(p)}</div><div class="psub">${name} · ${x.type}</div>
      <div class="pqr">${qr(p)}</div>
      <div class="rows"><div><span>Park levy</span><b>${N(x.levy)}</b></div><div><span>LevyPass fee</span><b>₦30</b></div><div><span>Total paid</span><b>${N(x.levy+30)}</b></div><div><span>Via</span><b>${x.method}, ${tm(x.t)}</b></div></div></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:14px">
      <a class="btn sm ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}">Share on WhatsApp</a>
      <button class="btn sm ghost" id="cpyR">Copy receipt</button></div>`;
    $("#cpyR").onclick=()=>copy(txt,"Receipt copied");
    toast("Payment received. Your pass dey ready.");
    renderUnion();
  },900);
};

/* collector */
function check(){
  const raw=$("#cPlate").value,p=norm(raw),o=$("#chkOut");
  if(p.length<5){o.innerHTML=`<div class="res idle"><p>Type the full plate number first.</p></div>`;return}
  o.innerHTML=`<div class="res idle"><p>Checking…</p></div>`;
  setTimeout(()=>{
    checks++;const x=passes.find(q=>q.plate===p);
    o.innerHTML=x
     ?`<div class="res ok"><div style="font-size:2.6rem">✅</div><div class="big">PAID</div><p><b>${show(p)}</b> · ${x.type}</p><p>${x.name} paid at ${tm(x.t)}. No second payment.</p></div>`
     :`<div class="res no"><div style="font-size:2.6rem">⛔</div><div class="big">NOT PAID</div><p><b>${show(p)}</b> has no pass today.</p><p>Ask the driver to buy today’s pass.</p></div>`;
    renderUnion();
  },600);
}
$("#chkBtn").onclick=check;
$("#cPlate").addEventListener("keydown",e=>{if(e.key==="Enter")check()});
$$("[data-fill]").forEach(b=>b.onclick=()=>{$("#cPlate").value=b.dataset.fill;check()});

/* union */
function renderUnion(){
  $("#kPass").textContent=passes.length;
  $("#kLevy").textContent=N(passes.reduce((a,x)=>a+x.levy,0));
  $("#kFee").textContent=N(passes.length*30);
  $("#kChk").textContent=checks;
  $("#uBody").innerHTML=[...passes].sort((a,b)=>b.t-a.t).map(x=>`<tr><td>${tm(x.t)}</td><td><b>${x.name}</b>${x.sample?'<span class="pill">sample</span>':''}</td><td>${show(x.plate)}</td><td>${N(x.levy)}</td><td>₦30</td><td>${x.method}</td></tr>`).join("");
}
$("#csvBtn").onclick=()=>copy("Time,Driver,Plate,Levy,Fee,Method\n"+passes.map(x=>[tm(x.t),x.name,show(x.plate),x.levy,30,x.method].join(",")).join("\n"),"CSV copied. Paste it into Excel or Sheets.");
renderUnion();

/* commuter */
function calc(){
  const m=+$("#mStops").value*+$("#mMin").value*+$("#mTrips").value,hrs=(m*26/60).toFixed(1);
  $("#mOut").innerHTML=`<p>On the ${$("#mArea").value} route you may lose about</p><div class="big2">${m} minutes a day</div><p>That is about <b>${hrs} hours</b> in a month of 26 working days.</p>`;
}
["mArea","mStops","mMin","mTrips"].forEach(i=>$("#"+i).onchange=calc);calc();

/* join */
$("#joinForm").onsubmit=e=>{
  e.preventDefault();
  const ph=$("#jPh").value.replace(/\D/g,""),m=$("#jMsg");
  if(ph.length<10){m.textContent="Please type a correct phone number.";return}
  const role=$("input[name=role]:checked").value,area=$("#jArea").value;
  try{const l=JSON.parse(localStorage.getItem("lp_interest")||"[]");l.push({ph,role,area});localStorage.setItem("lp_interest",JSON.stringify(l))}catch(_){}
  m.innerHTML="Thank you. You are on the list for the Lagos pilot ("+area+").";
  if(CFG.WHATSAPP){m.innerHTML+=` <a href="https://wa.me/${CFG.WHATSAPP}?text=${encodeURIComponent("Hello LevyPass, I am a "+role+" in "+area+" and I want to join the pilot.")}" target="_blank" rel="noopener"><b>Message us on WhatsApp</b></a>`}
  $("#joinForm").reset();toast("You are on the list");
};
if(CFG.SURVEY){$("#surveyLink").href=CFG.SURVEY;$("#surveyNote").hidden=false}
