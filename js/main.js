const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const WA="https://wa.me/918959277086?text=";
$("#yr").textContent=new Date().getFullYear();
const bg=$("#bg"),lk=$("#lk");function menu(o){lk.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);document.body.classList.toggle("mo",o)}
addEventListener("resize",()=>{if(innerWidth>900)menu(false)});
bg.onclick=()=>menu(!lk.classList.contains("open"));$$("#lk a").forEach(a=>a.onclick=()=>menu(false));addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});$$(".rv,#process").forEach(el=>io.observe(el));
const W=["Websites","Automation","Broadcasting","QR Menus"],cy=$("#cy");let wi=0;
if(!RM)setInterval(()=>{cy.classList.add("o");setTimeout(()=>{wi=(wi+1)%W.length;cy.textContent=W[wi];cy.classList.remove("o")},350)},2400);
const hero=$("#hero"),world=$("#world"),t1e=$("#t1"),t2e=$("#t2"),hint=$("#hint"),NC=36,COLS=4,ROWS=9;
/* ADD YOUR IMAGES HERE: e.g. const IMGS=[{src:"assets/images/card-1.jpg",alt:"Project one"}, ...]; empty = generated poster placeholders */
const IMGS=[];
const POS=[["Websites","Pycrafters · 01"],["WhatsApp","Automation"],["QR Menu","Restaurants"],["Broadcast","Campaigns"],["Custom","Solutions"],["Design","UI / UX"]];
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R=rng(7),cards=[];
for(let i=0;i<NC;i++){const el=document.createElement("div");el.className="cd";
 if(IMGS.length){const m=IMGS[i%IMGS.length];el.innerHTML=`<img src="${m.src}" alt="${m.alt||""}" loading="lazy" decoding="async">`}
 else{const q=POS[i%6];el.innerHTML=`<div class="pz q${i%6}"><b>${q[0]}</b><small>${q[1]}</small></div>`}
 world.appendChild(el);cards.push({el,ax:R()-.5,ay:R()-.5,az:R(),arx:(R()-.5)*100,ary:(R()-.5)*100,arz:(R()-.5)*90,as:.45+R()*.5,ab:R()*5,sp:.6+R()*.9,ph:R()*6.28,d1:R(),d2:R(),crz:(R()-.5)*8})}
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),L=(a,b,t)=>a+(b-a)*t,ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let Vw,Vh,u,flat=false,ps=0;
function measure(){Vw=innerWidth;Vh=innerHeight;flat=Vw<=760||RM;hero.classList.toggle("flat",flat);u=Math.max(.5,Math.min(Vw/1440,Vh/820));hero.style.setProperty("--cw",150*u+"px");hero.style.setProperty("--ch",210*u+"px")}
function target(){if(flat)return 1;return cl(-hero.getBoundingClientRect().top/(hero.offsetHeight-Vh))}
function draw(p,now){
 const wt1=ez(cl((p-.17)/.2)),wt2=ez(cl((p-.57)/.2)),sp=Math.max(0,Math.min(p,.62)-.12)*900;
 world.style.transform=`translate3d(${L(0,flat?0:-.38*Vw,wt2)}px,${L(0,flat?-.1*Vh:0,wt2)}px,${L(0,-150*u,wt1)*(1-wt2)-260*u*wt2}px) rotateX(${L(L(0,16,wt1),55,wt2)}deg) rotateZ(${L(0,-12,wt2)}deg) rotateY(${sp*(1-wt2)}deg)`;
 cards.forEach((c,i)=>{
  const a=ez(cl((p-(.12+c.d1*.1))/.18)),b=ez(cl((p-(.52+c.d2*.1))/.18)),dr=1-a;
  const th=i/NC*Math.PI*2,rr=(i%2?470:560)*u;
  const A={x:c.ax*1.7*Vw+Math.sin(now*.0006*c.sp+c.ph)*22*dr,y:c.ay*1.5*Vh+Math.cos(now*.0005*c.sp+c.ph*1.3)*18*dr,z:(c.az*700-350)*u,rx:c.arx,ry:c.ary,rz:c.arz+Math.sin(now*.0007*c.sp+c.ph)*6*dr,s:c.as};
  const B={x:Math.sin(th)*rr,y:(i%2?-60:60)*u,z:Math.cos(th)*rr,rx:0,ry:th*180/Math.PI,rz:0,s:1};
  const col=i%COLS,row=Math.floor(i/COLS),G={x:(col-(COLS-1)/2)*205*u,y:(row-(ROWS-1)/2)*268*u,z:0,rx:0,ry:0,rz:c.crz,s:1};
  const m=k=>L(L(A[k],B[k],a),G[k],b);
  const bl=c.ab*dr+Math.sin(a*Math.PI)*5+Math.sin(b*Math.PI)*4;
  c.el.style.transform=`translate3d(${m("x")}px,${m("y")}px,${m("z")}px) rotateY(${m("ry")}deg) rotateX(${m("rx")}deg) rotateZ(${m("rz")}deg) scale(${m("s")})`;
  c.el.style.filter=bl>.4?`blur(${bl.toFixed(1)}px)`:"none"});
 const o1=1-cl((p-.04)/.12);t1e.style.opacity=o1;t1e.style.transform=`translateY(${-(1-o1)*40}px)`;t1e.style.filter=`blur(${(1-o1)*8}px)`;t1e.style.visibility=o1<.01?"hidden":"visible";
 hint.style.opacity=Math.max(0,1-p*10);
 if(!flat){let any=0;[...t2e.children].forEach((e,i)=>{const o=cl((p-.78-i*.035)/.1);any=Math.max(any,o);e.style.opacity=o;e.style.transform=`translateY(${(1-o)*28}px)`});t2e.style.opacity=any>0?1:0;t2e.style.pointerEvents=any>.6?"auto":"none"}
 document.body.classList.toggle("intro-lock",!flat&&p<.9)}
let first=true;
function frame(now){requestAnimationFrame(frame);const r=hero.getBoundingClientRect();if(!first&&(r.bottom<-80||r.top>Vh+80))return;
 const t=target();ps=flat?t:ps+(t-ps)*.12;if(Math.abs(t-ps)<.0004)ps=t;draw(ps,now);first=false}
measure();addEventListener("resize",measure);requestAnimationFrame(frame);
$$("[data-svc]").forEach(a=>{a.href=WA+encodeURIComponent("Hi Pycrafters, I’m interested in "+a.dataset.svc+".");a.target="_blank";a.rel="noopener noreferrer"});
$$("[data-l]").forEach(b=>b.onclick=()=>{$("#dt").innerHTML=b.dataset.l;$("#dl").showModal()});
function stage(){
 const L=$$(".pj").filter(x=>!x.hidden),trk=$("#trk"),n=L.length;$("#cn").textContent=String(n).padStart(2,"0");
 if(!n)return;
 if(innerWidth<=900||RM){L.forEach(x=>{x.style.visibility="";x.querySelector(".pt").style.cssText="";x.querySelector(".pf").style.cssText=""});trk.style.height="";return}
 trk.style.height=`calc(${(n-1)*90}vh + 100vh - 72px)`;
 const r=trk.getBoundingClientRect(),tot=trk.offsetHeight-(innerHeight-72),s=n>1?Math.max(0,Math.min(1,(72-r.top)/tot)):0,p=s*(n-1);
 $("#ci").textContent=String(Math.round(p)+1).padStart(2,"0");
 L.forEach((x,i)=>{const d=i-p,a=Math.abs(d),t=x.querySelector(".pt"),f=x.querySelector(".pf");
  x.style.visibility=a<1.02?"visible":"hidden";
  t.style.opacity=Math.max(0,1-a*2.2);t.style.transform=`translateY(${d*60}px)`;t.style.filter=`blur(${Math.min(a*2,1)*8}px)`;
  f.style.opacity=d>0?Math.max(0,1-d*.85):Math.max(0,1+d*1.3);
  f.style.transform=d>0?`translateX(${d*70}%) rotateY(${-14-d*10}deg) scale(${1-d*.06})`:`translateX(${d*35}%) rotateY(${-14+d*10}deg) scale(${1+d*.05})`;
 })}
let tk=0;addEventListener("scroll",()=>{if(!tk)tk=requestAnimationFrame(()=>{tk=0;stage()})},{passive:true});addEventListener("resize",stage);
$$("[data-f]").forEach(b=>b.onclick=()=>{$$("[data-f]").forEach(x=>x.classList.toggle("on",x===b));$$(".pj").forEach(p=>p.hidden=b.dataset.f!=="all"&&p.dataset.c!==b.dataset.f);stage()});
stage();
