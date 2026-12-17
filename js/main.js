const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const TEAM=[
 {id:"nishant",name:"Nishant Barman",role:"Full Stack Developer",bio:"Builds complete digital experiences by connecting thoughtful interfaces with reliable back-end systems.",image:new URL("../assets/images/team/nishant-barman.png",import.meta.url).href},
 {id:"vedant",name:"Vedant Yadav",role:"Full Stack Developer",bio:"Develops scalable web solutions with a focus on clean architecture, performance, and practical usability.",image:new URL("../assets/images/team/vedant-yadav.png",import.meta.url).href},
 {id:"madhur",name:"Madhur Patel",role:"Backend Developer",bio:"Creates secure, dependable server-side systems and integrations that keep business applications running smoothly.",image:new URL("../assets/images/team/madhur-patel.png",import.meta.url).href},
 {id:"aditya",name:"Aditya Patel",role:"Frontend Developer",bio:"Transforms ideas into polished, responsive interfaces with an emphasis on speed and refined interaction.",image:new URL("../assets/images/team/aditya-patel.png",import.meta.url).href},
 {id:"anurag",name:"Anurag Yadav",role:"UI/UX Designer",bio:"Shapes clear, intuitive product experiences through purposeful layouts, visual systems, and user-centered design.",image:new URL("../assets/images/team/anurag-yadav.png",import.meta.url).href}
];
function initPixelGame(){
 const game=$("#pixel-game"),arena=$("#pixel-arena"),basket=$("#pixel-basket"),status=$("#pixel-status"),scoreEl=$("#pixel-score"),livesEl=$("#pixel-lives");
 if(!game||!arena||!basket||!status||!scoreEl||!livesEl)return;
 let score=0,lives=3,running=false,raf=0,lastTime=0,spawnAt=0,basketX=0,pixels=[],keys=new Set(),controlTimer=0;
 const cl=(n,a,b)=>Math.max(a,Math.min(b,n));
 function measure(){const rect=arena.getBoundingClientRect(),half=basket.offsetWidth/2;basketX=cl(basketX,half,rect.width-half);basket.style.left=basketX+"px"}
 function setLives(){[...livesEl.children].forEach((heart,i)=>heart.classList.toggle("lost",i>=lives))}
 function resetArena(){pixels.forEach(pixel=>pixel.el.remove());pixels=[];$$(".pixel-particle").forEach(el=>el.remove())}
 function spawn(){
  const el=document.createElement("span");el.className="pixel";arena.appendChild(el);
  pixels.push({el,x:12+Math.random()*Math.max(12,arena.clientWidth-24),y:-14,vy:150+Math.random()*75+Math.min(score*3,90)});
 }
 function particles(x,y){
  for(let i=0;i<7;i++){const el=document.createElement("i");el.className="pixel-particle";el.style.left=x+"px";el.style.top=y+"px";arena.appendChild(el);
   const angle=(Math.PI*2*i)/7,speed=18+Math.random()*28;
   let life=1;const particleRaf=requestAnimationFrame(function move(){life-=.06;el.style.transform=`translate(${Math.cos(angle)*speed*(1-life)}px,${Math.sin(angle)*speed*(1-life)+18*(1-life)}px) scale(${life})`;el.style.opacity=life;if(life>0)requestAnimationFrame(move);else el.remove()})}
 }
 function endGame(){
  running=false;cancelAnimationFrame(raf);resetArena();status.classList.remove("hidden");
  status.innerHTML=`<b>Game Over</b><span>You scored ${score} ${score===1?"pixel":"pixels"}.</span><button type="button" id="pixel-replay">Play Again</button>`;
  status.querySelector("#pixel-replay").addEventListener("click",startGame);
 }
 function tick(time){
  if(!running)return;
  const dt=Math.min((time-lastTime)/1000||0,.032);lastTime=time;
  const rect=arena.getBoundingClientRect(),half=basket.offsetWidth/2;
  const direction=(keys.has("ArrowRight")||keys.has("d")?1:0)-(keys.has("ArrowLeft")||keys.has("a")?1:0);
  basketX=cl(basketX+direction*330*dt,half,rect.width-half);basket.style.left=basketX+"px";
  spawnAt-=dt*1000;if(spawnAt<=0){spawn();spawnAt=Math.max(430,1250-score*18)}
  for(let i=pixels.length-1;i>=0;i--){
   const pixel=pixels[i];pixel.y+=pixel.vy*dt;pixel.el.style.transform=`translate(${pixel.x}px,${pixel.y}px)`;
   const basketTop=arena.clientHeight-basket.offsetHeight-10;
   if(pixel.y+12>=basketTop&&pixel.y<=basketTop+basket.offsetHeight&&pixel.x+12>=basketX-half&&pixel.x<=basketX+half){
    particles(pixel.x+6,pixel.y+6);pixel.el.remove();pixels.splice(i,1);score++;scoreEl.textContent=String(score).padStart(2,"0");continue;
   }
   if(pixel.y>arena.clientHeight){
    pixel.el.remove();pixels.splice(i,1);lives--;setLives();if(lives<=0){endGame();return}
   }
  }
  raf=requestAnimationFrame(tick);
 }
 function startGame(){
  cancelAnimationFrame(raf);resetArena();score=0;lives=3;scoreEl.textContent="00";setLives();running=true;lastTime=performance.now();spawnAt=500;status.classList.add("hidden");measure();raf=requestAnimationFrame(tick);
 }
 const keyDownHandler=(event)=>{if(["ArrowLeft","ArrowRight","a","A","d","D"].includes(event.key)){event.preventDefault();keys.add(event.key.length===1?event.key.toLowerCase():event.key)}};
 const keyUpHandler=(event)=>keys.delete(event.key.length===1?event.key.toLowerCase():event.key);
 const moveControl=(direction)=>{
  const rect=arena.getBoundingClientRect(),half=basket.offsetWidth/2;basketX=cl(basketX+direction*24,half,rect.width-half);basket.style.left=basketX+"px";
 };
 $("[data-pixel-control='-1']")?.addEventListener("pointerdown",()=>{clearInterval(controlTimer);controlTimer=setInterval(()=>moveControl(-1),30)});
 $("[data-pixel-control='1']")?.addEventListener("pointerdown",()=>{clearInterval(controlTimer);controlTimer=setInterval(()=>moveControl(1),30)});
 $$(".pixel-controls button").forEach(button=>{["pointerup","pointerleave","pointercancel"].forEach(type=>button.addEventListener(type,()=>clearInterval(controlTimer)))});
 arena.addEventListener("pointermove",event=>{if(!running||event.pointerType==="mouse"&&event.buttons!==1)return;const rect=arena.getBoundingClientRect(),half=basket.offsetWidth/2;basketX=cl(event.clientX-rect.left,half,rect.width-half);basket.style.left=basketX+"px"});
 status.querySelector("#pixel-start")?.addEventListener("click",startGame);
 addEventListener("keydown",keyDownHandler);addEventListener("keyup",keyUpHandler);addEventListener("resize",measure);
 measure();
 addEventListener("pagehide",()=>{running=false;cancelAnimationFrame(raf);clearInterval(controlTimer);removeEventListener("keydown",keyDownHandler);removeEventListener("keyup",keyUpHandler);removeEventListener("resize",measure)});
}
initPixelGame();
const teamSection=$("#meet-team"),teamCards=$$("[data-team-card]");
if(teamSection&&teamCards.length){
 let teamTick=0;
 const teamProgress=teamSection.querySelector(".team-progress span");
 const teamCount=teamSection.querySelector(".team-progress b");
 function teamStage(){
  if(RM){
   teamCards.forEach((card,i)=>{card.style.transform="";card.style.opacity="1";card.style.visibility="visible";card.style.position="relative";card.style.pointerEvents="auto";card.style.zIndex="";});
   teamSection.classList.add("team-flat");
   teamSection.style.height="auto";
   teamProgress?.setAttribute("hidden","");return;
  }
  const rect=teamSection.getBoundingClientRect();
  if(rect.bottom<0||rect.top>innerHeight){teamTick=0;return}
  const travel=Math.max(1,teamSection.offsetHeight-innerHeight);
  const progress=Math.max(0,Math.min(1,-rect.top/travel));
  const position=progress*(teamCards.length-1);
  const active=Math.round(position);
  teamCards.forEach((card,i)=>{
   const distance=i-position;
   const behind=Math.max(0,distance);
   const passed=Math.max(0,-distance);
   const opacity=Math.max(0,Math.min(1,distance<0?1+distance:1-distance));
   const y=distance*48-passed*18;
   const scale=1-passed*.08-behind*.035;
   const rotation=distance*2-passed*5;
   card.style.opacity=opacity.toFixed(3);
   card.style.visibility=opacity<.01?"hidden":"visible";
   card.style.transform=`translate3d(0,${y}px,0) scale(${scale}) rotate(${rotation}deg)`;
   card.style.zIndex=String(i===active?100:50-i);
   card.style.pointerEvents=i===active?"auto":"none";
  });
  if(teamProgress)teamProgress.style.transform=`scaleY(${progress})`;
  if(teamCount)teamCount.textContent=String(active+1).padStart(2,"0");
 }
 addEventListener("scroll",()=>{if(!teamTick)teamTick=requestAnimationFrame(()=>{teamTick=0;teamStage()})},{passive:true});
 addEventListener("resize",teamStage);
 teamStage();
}
const WA="https://wa.me/918959277086?text=";
$("#yr").textContent=new Date().getFullYear();
const bg=$("#bg"),lk=$("#lk");function menu(o){lk.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);document.body.classList.toggle("mo",o)}
addEventListener("resize",()=>{if(innerWidth>900)menu(false)});
bg.onclick=()=>menu(!lk.classList.contains("open"));$$("#lk a").forEach(a=>a.onclick=()=>menu(false));addEventListener("keydown",e=>{if(e.key==="Escape")menu(false)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});$$(".rv,#process").forEach(el=>io.observe(el));
const W=["Websites","Automation","Broadcasting","QR Menus"],cy=$("#cy");let wi=0;
if(cy&&!RM)setInterval(()=>{
 cy.classList.add("o");
 setTimeout(()=>{
  wi=(wi+1)%W.length;
  cy.textContent=W[wi];
  cy.classList.remove("o");
 },350);
},2400);
const hero=$("#hero"),world=$("#world"),t1e=$("#t1"),t2e=$("#t2"),hint=$("#hint"),NC=36,COLS=4,ROWS=9;
const IMGS=[
 {src:new URL("../assets/images/project-1.jpg",import.meta.url).href,alt:"Dashboard interface on a tablet"},
 {src:new URL("../assets/images/project-2.jpg",import.meta.url).href,alt:"Connected apps and single-login workflow"},
 {src:new URL("../assets/images/project-3.jpg",import.meta.url).href,alt:"WhatsApp automation workflow"},
 {src:new URL("../assets/images/project-4.jpg",import.meta.url).href,alt:"Custom business application interface"}
];
const STOCK_IMG={src:new URL("../assets/images/hero-stock.jpg",import.meta.url).href,alt:"Website design and creative work"};
const GOOGLE_IMGS=[
 {src:new URL("../assets/images/hero-google-1.jpg",import.meta.url).href,alt:"WhatsApp logo against a leafy background"},
 {src:new URL("../assets/images/hero-google-2.jpg",import.meta.url).href,alt:"Meta logo displayed on a smartphone"},
 {src:new URL("../assets/images/hero-google-3.jpg",import.meta.url).href,alt:"Messaging app on a phone beside a shopping cart and clock"}
];
const PINTEREST_IMGS=[
 {src:new URL("../assets/images/hero-pinterest-1.jpg",import.meta.url).href,alt:"Hand using a tablet with digital marketing and analytics graphics"},
 {src:new URL("../assets/images/hero-pinterest-2.jpg",import.meta.url).href,alt:"AI assistant working at a laptop"},
 {src:new URL("../assets/images/hero-pinterest-3.jpg",import.meta.url).href,alt:"AI robot using a laptop surrounded by digital interfaces"}
];
const SPECIAL_CARDS=new Map([
 [2,STOCK_IMG],[17,STOCK_IMG],[35,STOCK_IMG],
 [4,GOOGLE_IMGS[0]],[15,GOOGLE_IMGS[1]],[28,GOOGLE_IMGS[2]],
 [0,PINTEREST_IMGS[0]],[9,PINTEREST_IMGS[0]],[18,PINTEREST_IMGS[0]],[27,PINTEREST_IMGS[0]],
 [3,PINTEREST_IMGS[1]],[12,PINTEREST_IMGS[1]],[21,PINTEREST_IMGS[1]],[30,PINTEREST_IMGS[1]],
 [6,PINTEREST_IMGS[2]],[13,PINTEREST_IMGS[2]],[22,PINTEREST_IMGS[2]],[31,PINTEREST_IMGS[2]]
]);
const POS=[["Websites","Pycrafters · 01"],["WhatsApp","Automation"],["QR Menu","Restaurants"],["Broadcast","Campaigns"],["Custom","Solutions"],["Design","UI / UX"]];
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R=rng(7),cards=[];
for(let i=0;i<NC;i++){const el=document.createElement("div");el.className="cd";
 if(IMGS.length){const m=SPECIAL_CARDS.get(i)||IMGS[i%IMGS.length];el.innerHTML=`<img src="${m.src}" alt="${m.alt||""}" loading="lazy" decoding="async">`}
 else{const q=POS[i%6];el.innerHTML=`<div class="pz q${i%6}"><b>${q[0]}</b><small>${q[1]}</small></div>`}
 world.appendChild(el);cards.push({el,ax:R()-.5,ay:R()-.5,az:R(),arx:(R()-.5)*100,ary:(R()-.5)*100,arz:(R()-.5)*90,as:.45+R()*.5,ab:R()*5,sp:.6+R()*.9,ph:R()*6.28,d1:R(),d2:R(),crz:(R()-.5)*8})}
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),L=(a,b,t)=>a+(b-a)*t,ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let Vw,Vh,u,mobile=false,flat=false,ps=0,lastFrame=0;
function measure(){Vw=innerWidth;Vh=innerHeight;mobile=Vw<=760;flat=RM;hero.classList.toggle("flat",flat);u=Math.max(.5,Math.min(Vw/1440,Vh/820));hero.style.setProperty("--cw",150*u+"px");hero.style.setProperty("--ch",210*u+"px")}
function target(){if(flat)return 1;return cl(-hero.getBoundingClientRect().top/(hero.offsetHeight-Vh))}
function draw(p,now){
 const wt1=ez(cl((p-.17)/.2)),wt2=ez(cl((p-.57)/.2)),sp=Math.max(0,Math.min(p,.62)-.12)*900;
 const wx=mobile?0:-.38*Vw,wy=mobile?-.1*Vh:0;
 world.style.transform=`translate3d(${L(0,flat?0:wx,wt2)}px,${L(0,flat?-.1*Vh:wy,wt2)}px,${L(0,-150*u,wt1)*(1-wt2)-260*u*wt2}px) rotateX(${L(L(0,16,wt1),mobile?34:55,wt2)}deg) rotateZ(${L(0,mobile?-6:-12,wt2)}deg) rotateY(${sp*(1-wt2)}deg)`;
 if(mobile&&!flat){
  const opening=ez(cl((.18-p)/.18))*2;
  const ending=ez(cl((p-.72)/.16))*2;
  const wb=Math.max(opening,ending);
  world.style.filter=`blur(${wb.toFixed(1)}px)`;
  world.style.opacity=(1-wb*.012).toFixed(3);
 }else if(!mobile){
  world.style.filter="";
  world.style.opacity="";
 }
 cards.forEach((c,i)=>{
  const a=ez(cl((p-(.12+c.d1*.1))/.18)),b=ez(cl((p-(.52+c.d2*.1))/.18)),dr=1-a;
  const th=i/NC*Math.PI*2,rr=mobile?Math.min((i%2?470:560)*u,Vw*.78):(i%2?470:560)*u;
  const A={x:c.ax*1.7*Vw+Math.sin(now*.0006*c.sp+c.ph)*22*dr,y:c.ay*1.5*Vh+Math.cos(now*.0005*c.sp+c.ph*1.3)*18*dr,z:(c.az*700-350)*u,rx:c.arx,ry:c.ary,rz:c.arz+Math.sin(now*.0007*c.sp+c.ph)*6*dr,s:c.as};
  const B={x:Math.sin(th)*rr,y:(i%2?-60:60)*u,z:Math.cos(th)*rr,rx:0,ry:th*180/Math.PI,rz:0,s:1};
  const col=i%COLS,row=Math.floor(i/COLS),gx=mobile?Math.min(205*u,(Vw-24-150*u)/(COLS-1)):205*u,gy=mobile?185*u:268*u,G={x:(col-(COLS-1)/2)*gx,y:(row-(ROWS-1)/2)*gy,z:0,rx:0,ry:0,rz:c.crz,s:1};
  const m=k=>L(L(A[k],B[k],a),G[k],b);
  const bl=mobile?0:c.ab*dr+Math.sin(a*Math.PI)*5+Math.sin(b*Math.PI)*4;
  c.el.style.transform=`translate3d(${m("x")}px,${m("y")}px,${m("z")}px) rotateY(${m("ry")}deg) rotateX(${m("rx")}deg) rotateZ(${m("rz")}deg) scale(${m("s")})`;
  c.el.style.filter=bl>.4?`blur(${bl.toFixed(1)}px)`:"none"});
 const o1=1-cl((p-.04)/.12);t1e.style.opacity=o1;t1e.style.transform=`translateY(${-(1-o1)*40}px)`;t1e.style.filter=`blur(${(1-o1)*8}px)`;t1e.style.visibility=o1<.01?"hidden":"visible";
 hint.style.opacity=Math.max(0,1-p*10);
 if(!flat){let any=0;[...t2e.children].forEach((e,i)=>{const o=cl((p-.78-i*.035)/.1);any=Math.max(any,o);e.style.opacity=o;e.style.transform=`translateY(${(1-o)*28}px)`});t2e.style.opacity=any>0?1:0;t2e.style.pointerEvents=any>.6?"auto":"none"}
 document.body.classList.toggle("intro-lock",!flat&&p<.9)}
let first=true;
function frame(now){requestAnimationFrame(frame);const dt=lastFrame?Math.min(now-lastFrame,48):16;lastFrame=now;
 const heroRect=hero.getBoundingClientRect();
 if(heroRect.bottom<0||heroRect.top>innerHeight){first=false;return}
 const t=target(),ease=1-Math.exp(-dt/(mobile?70:85));ps=flat?t:ps+(t-ps)*ease;if(Math.abs(t-ps)<.0004)ps=t;draw(ps,now);first=false}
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
