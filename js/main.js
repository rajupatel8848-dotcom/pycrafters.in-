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
const TERMS_HTML=`
<p>Welcome to <strong>Pycrafters</strong>. These Terms &amp; Conditions govern your access to and use of our website, services, and digital solutions. By accessing our website or purchasing our services, you agree to comply with these terms.</p>
<p>Please read them carefully before using our services.</p>
<h4>1. About Pycrafters</h4>
<p>Pycrafters is a digital solutions and technology service provider offering services such as:</p>
<ul>
<li>Website Design and Development</li>
<li>AI-Powered WhatsApp Automation</li>
<li>WhatsApp Chatbots and Business Automation</li>
<li>Digital Marketing and Meta Ads Management</li>
<li>Restaurant QR Code and Digital Menu Systems</li>
<li>Business Automation and Custom Software Solutions</li>
<li>Other IT and digital consulting services</li>
</ul>
<h4>2. Acceptance of Terms</h4>
<p>By accessing our website, submitting an enquiry, or engaging our services, you acknowledge that you have read, understood, and agreed to these Terms &amp; Conditions.</p>
<p>If you do not agree with any part of these terms, please discontinue using our website and services.</p>
<h4>3. Services and Deliverables</h4>
<p>Pycrafters aims to provide reliable and customized digital solutions according to each client's requirements.</p>
<ul>
<li>Project scope, features, timelines, and pricing will be discussed and agreed upon before starting work.</li>
<li>Any additional features or changes outside the agreed scope may involve additional charges.</li>
<li>Delivery timelines are estimates and may change due to technical issues, delayed client feedback, or third-party dependencies.</li>
<li>We reserve the right to improve, modify, or discontinue any service when necessary.</li>
</ul>
<h4>4. Payments and Refund Policy</h4>
<ul>
<li>Payment terms will be communicated and agreed upon before project commencement.</li>
<li>An advance payment may be required to begin a project.</li>
<li>Remaining payments must be made according to the agreed payment schedule.</li>
<li>Delayed payments may result in temporary suspension of services or project delivery.</li>
<li>Refund eligibility will depend on the nature of the service, work completed, and the agreed project terms.</li>
<li>Any applicable refund conditions will be communicated to the client before payment.</li>
</ul>
<h4>5. Client Responsibilities</h4>
<p>Clients are responsible for:</p>
<ul>
<li>Providing accurate information and project requirements.</li>
<li>Supplying necessary content, images, logos, and business details.</li>
<li>Providing timely feedback and approvals.</li>
<li>Ensuring that all supplied materials are legally authorized for use.</li>
<li>Maintaining access credentials and account security.</li>
<li>Following applicable laws and third-party platform policies.</li>
</ul>
<p>Pycrafters is not responsible for delays caused by incomplete information or delayed client responses.</p>
<h4>6. Website Development and Ownership</h4>
<ul>
<li>Website features and functionality will be based on the agreed project scope.</li>
<li>Ownership and transfer of source code, design files, and other deliverables will follow the terms agreed upon for the project.</li>
<li>Third-party themes, plugins, libraries, fonts, and licensed assets remain subject to their respective licenses.</li>
<li>Clients are responsible for renewing separately purchased domains, hosting, and other subscriptions unless otherwise agreed.</li>
<li>We are not responsible for unauthorized modifications made by clients or third parties after project delivery.</li>
</ul>
<h4>7. AI and WhatsApp Automation</h4>
<p>Our AI automation services may use third-party platforms, APIs, messaging services, and artificial intelligence technologies.</p>
<ul>
<li>AI-generated responses may occasionally contain inaccurate or incomplete information.</li>
<li>Clients should review important automated communications and business workflows.</li>
<li>Service availability may depend on third-party platforms and API providers.</li>
<li>WhatsApp automation is subject to Meta's applicable policies and terms.</li>
<li>Pycrafters does not guarantee uninterrupted availability of third-party services.</li>
<li>Clients must obtain appropriate consent before sending promotional or automated messages.</li>
</ul>
<h4>8. Digital Marketing and Meta Ads</h4>
<p>For advertising and digital marketing services:</p>
<ul>
<li>Advertising budgets are separate from Pycrafters' service charges unless otherwise agreed.</li>
<li>Advertising results depend on several factors, including audience, competition, market conditions, and platform algorithms.</li>
<li>We do not guarantee a specific number of leads, sales, conversions, or revenue.</li>
<li>Clients are responsible for the accuracy and legality of their advertising content.</li>
<li>Ad accounts remain subject to Meta's advertising policies and approval processes.</li>
</ul>
<h4>9. Third-Party Services</h4>
<p>Our services may integrate with external platforms, including WhatsApp, Meta, hosting providers, payment gateways, and other software services.</p>
<p>Pycrafters is not responsible for service interruptions, policy changes, account restrictions, or technical failures caused by these third-party providers.</p>
<p>Clients must comply with the respective terms and policies of these platforms.</p>
<h4>10. Intellectual Property</h4>
<p>All original content, branding, logos, designs, and materials displayed on the Pycrafters website are protected by applicable intellectual property laws.</p>
<p>You may not copy, reproduce, distribute, or commercially exploit our website content without prior written permission.</p>
<p>Ownership of custom-developed project deliverables will be determined by the individual project agreement.</p>
<h4>11. Limitation of Liability</h4>
<p>Pycrafters will make reasonable efforts to provide quality services. However, we shall not be responsible for:</p>
<ul>
<li>Indirect or consequential business losses.</li>
<li>Losses resulting from third-party service interruptions.</li>
<li>Unauthorized access caused by compromised client credentials.</li>
<li>Errors arising from inaccurate information supplied by clients.</li>
<li>Business decisions made solely on the basis of AI-generated information.</li>
</ul>
<p>Nothing in these terms excludes liability that cannot legally be excluded under applicable law.</p>
<h4>12. Confidentiality</h4>
<p>We respect the confidentiality of client information and business data.</p>
<p>We will take reasonable measures to protect information shared with us during projects. However, clients should avoid sharing unnecessary sensitive information and must use secure methods for sharing account credentials.</p>
<h4>13. Privacy Policy</h4>
<p>Your use of our website and services is also governed by our Privacy Policy, which explains how we collect, use, store, and protect personal information.</p>
<p>Please review our Privacy Policy for further details.</p>
<h4>14. Termination of Services</h4>
<p>Pycrafters reserves the right to suspend or terminate services if:</p>
<ul>
<li>A client violates these Terms &amp; Conditions.</li>
<li>A client engages in unlawful activities.</li>
<li>Payments remain outstanding.</li>
<li>A client misuses our services or third-party platforms.</li>
</ul>
<p>Any outstanding payments and applicable contractual obligations will remain enforceable after termination.</p>
<h4>15. Changes to These Terms</h4>
<p>Pycrafters may update these Terms &amp; Conditions from time to time.</p>
<p>Any updated version will be published on this page with a revised Last Updated date. Continued use of our website after changes take effect constitutes acceptance where legally applicable.</p>
<h4>16. Governing Law and Jurisdiction</h4>
<p>These Terms &amp; Conditions shall be governed by the laws of India.</p>
<p>Any disputes arising in connection with these terms shall be subject to the jurisdiction of the competent courts in Jabalpur, Madhya Pradesh, India, subject to applicable law.</p>
<h4>17. Contact Us</h4>
<p>If you have any questions regarding these Terms &amp; Conditions, please contact us.</p>
<p><strong>Company:</strong> Pycrafters<br><strong>Email:</strong> <a href="mailto:pycraftersofficial@gmail.com">pycraftersofficial@gmail.com</a><br><strong>Location:</strong> Jabalpur, Madhya Pradesh, India</p>
<p>Thank you for choosing Pycrafters.</p>
<p><strong>Let's Build Something Smarter Together.</strong></p>`;

const PRIVACY_HTML=`
<p>At <strong>Pycrafters</strong>, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and protect information when you visit our website, contact us, or use our digital services.</p>
<p>By accessing our website or using our services, you acknowledge the practices described in this Privacy Policy.</p>
<h4>1. Information We Collect</h4>
<p>We may collect the following types of information:</p>
<p><strong>Personal Information</strong></p>
<ul>
<li>Full name</li>
<li>Email address</li>
<li>Phone number</li>
<li>Business or company name</li>
<li>Contact details and enquiry information</li>
</ul>
<p><strong>Technical Information</strong></p>
<ul>
<li>IP address</li>
<li>Browser type and device information</li>
<li>Website usage and interaction data</li>
<li>Cookies and analytics information</li>
</ul>
<p><strong>Business Information</strong></p>
<ul>
<li>Project requirements</li>
<li>Website and automation preferences</li>
<li>Business details shared during consultations</li>
<li>Information necessary to deliver our services</li>
</ul>
<h4>2. How We Use Your Information</h4>
<p>Pycrafters may use collected information for the following purposes:</p>
<ul>
<li>To respond to enquiries and customer requests.</li>
<li>To provide website development and digital services.</li>
<li>To set up and manage AI-powered WhatsApp automation.</li>
<li>To communicate project updates and service information.</li>
<li>To improve our website, products, and customer experience.</li>
<li>To provide customer support and technical assistance.</li>
<li>To send promotional updates where permitted and with appropriate consent.</li>
<li>To maintain business records and meet legal obligations.</li>
</ul>
<h4>3. WhatsApp and AI Automation Privacy</h4>
<p>Pycrafters provides WhatsApp automation and AI chatbot solutions for businesses.</p>
<p>When customers interact with these systems:</p>
<ul>
<li>Messages and information may be processed to respond to customer enquiries.</li>
<li>Automated systems may process names, phone numbers, appointment details, and other information shared by users.</li>
<li>AI technologies may be used to generate automated responses.</li>
<li>Depending on the service configuration, information may be processed through third-party APIs and technology providers.</li>
<li>Clients using our automation services are responsible for providing appropriate privacy notices and obtaining necessary permissions from their customers.</li>
</ul>
<p>Pycrafters does not intentionally use customer conversations for unrelated purposes.</p>
<h4>4. Sharing of Information</h4>
<p>We do not sell personal information to third parties.</p>
<p>However, information may be shared with trusted service providers when necessary to operate our services, including:</p>
<ul>
<li>Website hosting providers.</li>
<li>WhatsApp and Meta platforms.</li>
<li>AI and API service providers.</li>
<li>Analytics and technical service providers.</li>
<li>Payment processing providers.</li>
</ul>
<p>Information may also be disclosed when required by applicable law or a valid legal request.</p>
<h4>5. Cookies and Tracking Technologies</h4>
<p>Our website may use cookies and similar technologies to:</p>
<ul>
<li>Improve website functionality.</li>
<li>Understand visitor behaviour.</li>
<li>Analyse website traffic.</li>
<li>Remember user preferences.</li>
<li>Improve marketing and website performance.</li>
</ul>
<p>You can manage or disable cookies through your browser settings. Some website features may not function properly if cookies are disabled.</p>
<h4>6. Data Security</h4>
<p>We take reasonable technical and organizational measures to protect personal information against unauthorized access, disclosure, alteration, or misuse.</p>
<p>However, no online system or electronic data transmission can be guaranteed to be completely secure.</p>
<h4>7. Data Retention</h4>
<p>We retain personal information only for as long as reasonably necessary to:</p>
<ul>
<li>Provide our services.</li>
<li>Maintain business and project records.</li>
<li>Resolve disputes.</li>
<li>Meet legal and regulatory requirements.</li>
</ul>
<p>When information is no longer required, we take reasonable steps to delete or securely dispose of it, subject to applicable legal obligations.</p>
<h4>8. Your Privacy Rights</h4>
<p>Subject to applicable laws, you may have the right to:</p>
<ul>
<li>Request access to your personal information.</li>
<li>Request correction of inaccurate information.</li>
<li>Request deletion of personal information where legally applicable.</li>
<li>Withdraw consent for certain data-processing activities.</li>
<li>Opt out of promotional communications.</li>
<li>Raise concerns about how your information is handled.</li>
</ul>
<p>To exercise these rights, contact us using the details provided below.</p>
<h4>9. Third-Party Websites and Services</h4>
<p>Our website and services may contain links or integrations with third-party platforms, including WhatsApp, Instagram, Facebook, and other external services.</p>
<p>These platforms operate under their own privacy policies and terms. Pycrafters is not responsible for the privacy practices of external websites or services.</p>
<p>We encourage users to review their respective privacy policies.</p>
<h4>10. Children's Privacy</h4>
<p>Our website and services are intended for general business and professional use. We do not knowingly collect personal information from children without appropriate authorization or consent where required by applicable law.</p>
<p>If you believe a child has provided personal information to us improperly, please contact us.</p>
<h4>11. Changes to This Privacy Policy</h4>
<p>Pycrafters may update this Privacy Policy from time to time to reflect changes in our services, technology, or legal requirements.</p>
<p>Any updates will be published on this page along with a revised Last Updated date.</p>
<h4>12. Contact Information</h4>
<p>If you have questions, concerns, or requests regarding this Privacy Policy, please contact us:</p>
<p><strong>Company:</strong> Pycrafters<br><strong>Email:</strong> <a href="mailto:pycraftersofficial@gmail.com">pycraftersofficial@gmail.com</a><br><strong>Location:</strong> Jabalpur, Madhya Pradesh, India</p>
<p>We value your trust and are committed to protecting your privacy.</p>
<p><strong>Pycrafters – Building Smarter Digital Experiences.</strong></p>`;

$$("[data-l]").forEach(b=>b.onclick=()=>{
 $("#dt").innerHTML=b.dataset.l;
 $("#db").innerHTML=b.dataset.l==="Terms & Conditions"
  ?TERMS_HTML
  :b.dataset.l==="Privacy Policy"
   ?PRIVACY_HTML
   :'<p class="mu">Placeholder — replace with your reviewed legal text before launch.</p>';
 $("#dl").showModal();
});
function closeDemo(){
 const dialog=$("#vd"),video=$("#demo-video");
 if(video){video.pause();video.currentTime=0}
 if(dialog?.open)dialog.close();
}
$$("[data-demo]").forEach(button=>button.addEventListener("click",()=>{
 const demoName=button.dataset.demo;
 const video=$("#demo-video");
 const source=video.querySelector("source");
 const demoSources={
  "Website Development":new URL("../assets/pycrafters_website_demo_25s.mp4",import.meta.url).href,
  "WhatsApp Automation":new URL("../assets/pycrafters_whatsapp_bot_demo_25s.mp4",import.meta.url).href,
  "WhatsApp Broadcasting":new URL("../assets/pycrafters_whatsapp_broadcast_demo_25s.mp4",import.meta.url).href,
  "Restaurant QR Menu System":new URL("../assets/restaurant-qr-menu-demo.mp4",import.meta.url).href
 };
 source.src=demoSources[demoName]||demoSources["Website Development"];
 video.load();
 $("#vd-title").textContent=demoName+" Demo";
 $("#vd").showModal();
 video.play().catch(()=>{});
}));
$("#vd")?.addEventListener("close",()=>{
 const video=$("#demo-video");
 if(video){video.pause();video.currentTime=0}
});
$(".video-close")?.addEventListener("click",closeDemo);
$("#vd")?.addEventListener("cancel",event=>{
 event.preventDefault();
 closeDemo();
});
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
