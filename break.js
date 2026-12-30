// "Go on, break it.": words made of small squares. The pointer or a finger knocks them apart, then every square flies home.
{const c=document.querySelector('[data-brk]'),g=document.createElement('canvas'),x=g.getContext('2d'),box=c.closest('.city'),root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// the squares are drawn on a much larger sheet behind the footer, so they never meet an edge
g.className='fly';g.setAttribute('aria-hidden','true');box.prepend(g);
const UP=300;let P=[],W=0,H=0,G=0,S=6,d=1,id=0,last=0,seen=false,came=false,mx=0,my=0,px=0,py=0,hit=0,big=0,broke=false,acc='#00ffde',ink='#f5f5f3';
const colour=()=>{const s=getComputedStyle(root);acc=s.getPropertyValue('--acc').trim();ink=s.getPropertyValue('--ink').trim()||ink};
const make=()=>{W=c.clientWidth;H=c.clientHeight;if(!W)return;d=Math.min(devicePixelRatio||1,2);G=box.offsetHeight+UP;g.width=W*d;g.height=G*d;g.style.height=G+'px';
const L=c.dataset.brk?[c.dataset.brk]:W<810?['Go on,','break it.']:['Go on, break it.'],o=document.createElement('canvas'),q=o.getContext('2d',{willReadFrequently:true});o.width=W;o.height=H;
const f0=200,room=Math.min(W-(W<810?32:40),1320);q.font=`400 ${f0}px Display`;const f=Math.min(f0*room/Math.max(...L.map(t=>q.measureText(t).width)),H*(L.length>1?.46:c.dataset.brk?1.05:.8));
S=W<810?4:Math.max(5,Math.round(f/42));q.font=`400 ${f}px Display`;q.textBaseline='alphabetic';const lh=f*.92,x0=(W-room)/2,y0=(H-lh*L.length)/2+f*.78;L.forEach((t,k)=>q.fillText(t,x0,y0+lh*k));
const a=q.getImageData(0,0,W,H).data,A=[];for(let j=0;j<H-S;j+=S)for(let i=0;i<W-S;i+=S)if(a[((j+(S>>1))*W+i+(S>>1))*4+3]>120)A.push({a:i,b:j,x:i,y:j,u:0,v:0,t:0});
P=A;if(!came&&!still)P.forEach(p=>{p.x=p.a+(Math.random()-.5)*W*.5;p.y=H+20+Math.random()*H*.9;p.t=0});draw()};
// home squares in the chosen colour; loose ones are light, and shrink and fade the further they fly
const N=6,draw=()=>{x.setTransform(d,0,0,d,0,UP*d);x.clearRect(0,-UP,W,G);x.globalAlpha=1;x.fillStyle=acc;x.beginPath();const B=[];for(let i=0;i<N;i++)B.push([]);const reach=W<810?230:430;
for(const p of P){const l=Math.hypot(p.x-p.a,p.y-p.b);if(l<=S*3){x.rect(p.x,p.y,S-1,S-1);continue}const e=Math.min(p.x,W-S-p.x,p.y+UP,G-UP-S-p.y)/110,q=Math.min(1,e,1.25-l/reach);if(q>.04)B[Math.min(N-1,q*N|0)].push(p,q)}x.fill();
x.fillStyle=ink;B.forEach((b,i)=>{if(!b.length)return;x.globalAlpha=Math.min(1,(i+.7)/N);x.beginPath();for(let k=0;k<b.length;k+=2){const p=b[k],z=(S-1)*(.35+.65*b[k+1]),o=(S-1-z)/2;x.rect(p.x+o,p.y+o,z,z)}x.fill()});x.globalAlpha=1};
// one step of time: loose squares drift for a moment, then a spring pulls them home
const step=(now,k)=>{let moving=0,off=0;const r=W<810?58:92;
if(hit>0){const dx0=mx-px,dy0=my-py,n=Math.max(1,Math.min(12,Math.ceil(Math.hypot(dx0,dy0)/(r*.5)))),sp=Math.min(26,Math.hypot(dx0,dy0));
for(let s=1;s<=n;s++){const cx=px+dx0*s/n,cy=py+dy0*s/n;for(const p of P){const ex=p.x-cx,ey=p.y-cy,q=ex*ex+ey*ey;if(q<r*r){const l=Math.sqrt(q)||1,w=(1-l/r)*(5+sp*.45)/Math.sqrt(n);p.u+=ex/l*w+dx0*.05/n+(Math.random()-.5)*w*.8;p.v+=ey/l*w+dy0*.05/n+(Math.random()-.5)*w*.8;p.t=now+380+Math.random()*420}}}px=mx;py=my;hit--}
if(big){for(const p of P){const ex=p.x-mx,ey=p.y-my,l=Math.hypot(ex,ey)||1,R=r*2.6;if(l<R){const w=(1-l/R)*(W<810?17:30);p.u+=ex/l*w+(Math.random()-.5)*7;p.v+=ey/l*w+(Math.random()-.5)*7;p.t=now+450+Math.random()*450}}big=0}
for(const p of P){if(now<p.t){p.u*=1-.055*k;p.v*=1-.055*k}else{const dx=p.a-p.x,dy=p.b-p.y;p.u=(p.u+dx*.03*k)*(1-.2*k);p.v=(p.v+dy*.03*k)*(1-.2*k);if(Math.abs(dx)+Math.abs(dy)<.6&&Math.abs(p.u)+Math.abs(p.v)<.3){p.x=p.a;p.y=p.b;p.u=p.v=0;continue}}
p.x+=p.u*k;p.y+=p.v*k;moving++;if(Math.abs(p.x-p.a)+Math.abs(p.y-p.b)>S*3)off++}
if(came&&off>P.length*.05)broke=true;if(!came&&!moving)came=true;if(broke&&off<P.length*.01){box.classList.add('fixed')}return moving};
const tick=now=>{id=0;if(!seen)return;const k=Math.min(2.2,(now-last)/16.7||1);last=now;const m=step(now,k);draw();if(m||hit>0)go()},go=()=>{if(!id&&seen&&!still){id=requestAnimationFrame(tick)}},wake=()=>{if(!id)last=performance.now()-16;go()};
const at=(X,Y,first)=>{const b=c.getBoundingClientRect(),nx=X-b.left,ny=Y-b.top;if(first||hit<=0&&Math.hypot(nx-mx,ny-my)>160){px=nx;py=ny}mx=nx;my=ny;came=true;hit=2;wake()};
if(!still){c.addEventListener('pointermove',e=>e.pointerType==='mouse'&&at(e.clientX,e.clientY));c.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&at(e.clientX,e.clientY,1));
c.addEventListener('click',e=>{at(e.clientX,e.clientY,1);big=1;wake()});
// passive: the finger breaks the words and the page still scrolls
c.addEventListener('touchstart',e=>at(e.touches[0].clientX,e.touches[0].clientY,1),{passive:true});c.addEventListener('touchmove',e=>at(e.touches[0].clientX,e.touches[0].clientY),{passive:true})}else box.classList.add('fixed');
colour();document.fonts.load('400 100px Display').catch(()=>0).then(()=>{make();new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen)wake()},{threshold:.12}).observe(c);
let w=W;new ResizeObserver(()=>{if(c.clientWidth!==w||Math.abs(box.offsetHeight+UP-G)>2){w=c.clientWidth;came=true;make()}}).observe(box)});
new MutationObserver(()=>{colour();draw()}).observe(root,{attributes:true,attributeFilter:['data-c']})}
