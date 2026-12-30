// project pages: demos that follow the scroll, and "Look around"
(()=>{const $=(s,r=document)=>[...r.querySelectorAll(s)],cl=v=>v<0?0:v>1?1:v,part=(t,a,b)=>cl((t-a)/(b-a)),out=t=>1-(1-t)**3,io=t=>t<.5?2*t*t:1-2*(1-t)**2/1;
// holds the demo still on the screen while run() pixels are scrolled, and hands draw() a smooth 0 to 1
const hold=(run,draw,size)=>{const bx=document.querySelector('.mbx'),st=bx.firstElementChild;let h=0,len=1,t=0,q=0,last=0,top=0;
const fit=()=>{bx.classList.add('sk');size&&size();h=st.offsetHeight;len=run();top=Math.max(20,Math.min((innerHeight-h-84)/2,200));bx.style.setProperty('--fh',h+'px');bx.style.setProperty('--run',len+'px');bx.style.setProperty('--top',top+'px')};
const goal=()=>cl((top-bx.getBoundingClientRect().top)/len),tick=n=>{const d=Math.min(50,n-last||16),g=goal();last=n;t+=(g-t)*(1-Math.exp(-d/90));if(Math.abs(g-t)<.0006)t=g;draw(t);q=t===g?0:requestAnimationFrame(tick)},go=()=>{if(!q){last=performance.now();q=requestAnimationFrame(tick)}};
fit();t=goal();draw(t);addEventListener('scroll',go,{passive:true});let w=innerWidth;addEventListener('resize',()=>{if(innerWidth===w&&innerWidth<810)return;w=innerWidth;fit();draw(t);go()})};
const small=()=>innerWidth<810,D={
sta(){const L=$('.five li'),I=$('.cdx img'),B=$('.five b'),W=$('.wf'),mid=small()?1:2;let X=[];const order=[0,1,2,3,4].filter(i=>i!==mid).sort((a,b)=>Math.abs(a-mid)-Math.abs(b-mid));L[mid].style.zIndex=3;
hold(()=>small()?900:1150,t=>{L.forEach((l,i)=>{const o=order.indexOf(i),m=i===mid?0:1-out(part(t,.06+o*.05,.32+o*.05)),z=1+.12*(1-out(part(t,.02,.3)))*(i===mid);l.style.transform=m||z>1?`translate(${X[i][0]*m}px,${X[i][1]*m}px) scale(${i===mid?z:1-.06*m})`:'';
const f=io(part(t,.46+i*.07,.72+i*.07));I[i].style.clipPath=f<1?`inset(0 0 ${(100-f*100).toFixed(2)}% 0)`:'';B[i].style.opacity=part(t,.52+i*.07,.62+i*.07)})},()=>{L.forEach(l=>l.style.transform='');const c=L[mid].getBoundingClientRect();X=L.map(l=>{const r=l.getBoundingClientRect();return[c.left-r.left,c.top-r.top]})})},
adb(){const L=$('.chs li'),I=$('.chs img'),C=$('.chip'),H=document.querySelector('.hb'),txt=H.querySelector('span');let X=[];
hold(()=>small()?900:1100,t=>{L.forEach((l,i)=>{const m=io(part(t,.08+i*.025,.36+i*.025)),k=part(m,.8,1);C[i].style.transform=`translate(${X[i][0]*m}px,${X[i][1]*m}px) scale(${1-.25*m})`;C[i].style.opacity=1-k;const f=out(part(t,.68+i*.02,.8+i*.02));I[i].style.opacity=f;I[i].style.transform=f<1?`translateY(${14*(1-f)}px)`:''});
const b=part(t,.3,.42);H.style.opacity=.0+b;H.style.transform=`scale(${.8+.2*out(b)})`;H.style.setProperty('--l',part(t,.46,.66));H.lastElementChild.style.opacity=t>.9?0:1},()=>{C.forEach(c=>c.style.transform='');H.style.transform='';const h=H.getBoundingClientRect();X=C.map(c=>{const r=c.getBoundingClientRect();return[h.left+h.width/2-r.left-r.width/2,h.top+h.height/2-r.top-r.height/2]})})},
i24(){const fr=document.querySelector('.f24');let lay,pg,P,wire,full,menu,rows,z=1,K='';
const N={d:{w:1440,h:785,src:'i24-look',fh:3000,bw:1440,bg:'#2a0a69',go:620,
// x, y, width, height; o: only an outline; m: soft left edge
parts:[[0,0,98,785,'menu'],[98,0,1342,785,'bg'],[175,95,640,170],[175,278,640,92],[175,392,335,54],[560,0,838,576,'soft'],[450,625,640,48],[98,700,1342,85]],
boxes:[[0,0,98,785,'k'],[28,28,40,40],[34,220,28,20],[34,277,28,20],[34,335,28,20],[34,392,28,20],[34,450,28,20],[34,507,28,20],[138,8,1259,567,'o'],[180,112,330,50],[180,190,600,50],[180,284,560,16],[180,312,600,16],[180,340,520,16],[180,394,142,52],[336,394,170,52,'o'],[830,60,500,420,'o'],[470,634,590,28],[98,708,150,190,'o'],[268,708,332,190,'o'],[620,708,290,190,'o'],[930,708,290,190,'o'],[1240,708,290,190,'o']]},
p:{w:390,h:680,src:'i24-look-p',fh:2780,bw:390,bg:'#14192a',go:190,
parts:[[0,0,390,680,'bg'],[0,0,390,95],[20,118,350,225],[20,350,350,84],[80,440,220,66],[0,520,390,160]],
boxes:[[32,22,104,52],[276,34,28,28],[322,38,38,20],[145,124,100,14],[110,156,170,34],[96,203,200,34],[40,250,310,34],[56,297,278,34],[56,360,278,13],[42,384,306,13],[74,408,242,13],[94,450,190,46],[34,560,356,240,'o']]}};
const el=(c,b,css,p)=>{const e=document.createElement('i');e.className=c;e.style.cssText=`left:${b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[3]}px;${css}`;p.append(e);return e};
const build=()=>{const k=small()?'p':'d';if(k!==K){K=k;const n=N[k];lay&&lay.remove();lay=document.createElement('div');lay.className='lay';lay.setAttribute('aria-hidden','true');lay.style.cssText=`width:${n.w}px;height:${n.h}px`;pg=document.createElement('div');pg.className='pg3';pg.style.height=n.fh+'px';
wire=document.createElement('div');n.boxes.forEach(b=>el('wb'+(b[4]==='o'?' o':''),b,b[4]==='k'?'background:#24262a;border-radius:0':'',wire));
const shot=b=>`background-image:url(demo/${n.src}.webp);background-size:${n.bw}px auto;background-position:${-b[0]}px ${-b[1]}px;`;
P=[];full=null;menu=null;pg.append(wire);n.parts.forEach(b=>{if(b[4]==='menu')return;const e=b[4]==='bg'?el('',b,k==='d'?'background:url(demo/i24-bg.webp) 0 0/100% 700px no-repeat,#2a0a69':'background:'+n.bg,pg):el('',b,shot(b)+(b[4]==='soft'?'-webkit-mask:linear-gradient(90deg,transparent,#000 30%);mask:linear-gradient(90deg,transparent,#000 30%);':''),pg);if(b[4]==='bg'&&k==='d'){const q=el('',[40,0,1259,575],'background:linear-gradient(90deg,#020204 60%,#0a0f04);border-radius:0 0 14px 14px',e)}P.push(e)});
full=el('',[0,0,n.w,n.fh],shot([0,0]),pg);rows=[];
if(k==='d')rows=[['i24-r1',706.2,1591,1],['i24-r2',918.2,1901,0]].map(([s,y,per,l])=>{const r=document.createElement('div');r.className='rw'+(l?'':' bk');r.style.cssText=`left:98px;top:${y}px;width:1342px;height:190px`;const i=document.createElement('i');i.style.cssText=`width:${per*2}px;background-image:url(demo/${s}.webp);background-size:${per}px 100%;--per:${-per}px`;r.append(i);pg.append(r);return r});
lay.append(pg);if(k==='d')menu=el('',[0,0,98,785],'background:url(demo/i24-menu.webp) 0 0/98px 620px no-repeat,#161a35',lay);fr.append(lay);fr.classList.add('on')}
z=fr.clientWidth/N[K].w;lay.style.transform=`scale(${z})`};
hold(()=>small()?1100:1700,t=>{const n=N[K],a=.6,m=P.length;P.forEach((e,i)=>{const f=out(part(t,.05+i*.42/m,.05+(i+1.4)*.42/m));e.style.opacity=f;e.style.transform=f<1&&i?`translateY(${26*(1-f)}px)`:''});if(menu)menu.style.opacity=part(t,.04,.12);
const f=part(t,.54,.6);full.style.opacity=f;rows.forEach(r=>r.style.opacity=f);wire.style.visibility=t>.52?'hidden':'';pg.style.transform=`translate3d(0,${-n.go*io(part(t,.66,.97))}px,0)`},build)}};
const sec=document.querySelector('.mv[class*=d-]'),k=sec&&sec.className.match(/d-(\w+)/)[1];
if(k&&!matchMedia('(prefers-reduced-motion:reduce)').matches)new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting)return;o.disconnect();D[k]()},{rootMargin:'900px'}).observe(sec);
// computer or phone
const sg=document.querySelector('.sg');if(sg){sg.hidden=false;const sc=document.querySelector('.sc'),pg=sc.querySelector('.pg'),im=pg.querySelector('img');sg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.v===sc.dataset.v)return;const v=b.dataset.v;sg.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));sc.dataset.v=v;im.width=v==='phone'?390:1440;im.height=v==='phone'?+im.dataset.h:3000;im.src=im.dataset[v];pg.scrollTop=0})}
})();
