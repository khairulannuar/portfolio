// The checker's animations: the scan while people wait, the scores built from squares and the slow replay
let FX;
{const $=s=>document.querySelector(s),R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms)),css=v=>getComputedStyle(R).getPropertyValue(v).trim(),load=u=>{if(!u)return null;const i=new Image;i.src=u;return i.decode().then(()=>i,()=>null)};
const fit=c=>{const d=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=c.clientHeight,g=c.getContext('2d');c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);return[g,W,H]};
// 1. scan. A small website, 20 by 40 squares
const N=20,M=40,T=[['Header',0,0,20,3],['Photo size',0,4,20,18],['Headline',0,20,17,24],['Text contrast',0,25,20,29],['Button name',0,31,9,35],['Links',0,36,20,40]],
P=(i,j)=>{if(j<3)return i<5||i>9&&i%4>0?1:0;if(j>3&&j<18){const x=i/19,y=(j-4)/14,sun=(x-.76)**2+((y-.25)*.7)**2<.012;return sun||y>1-.75*Math.max(0,1-Math.abs(x-.33)*2.4)||y>1-.48*Math.max(0,1-Math.abs(x-.8)*3)?1:.4}if(j>19&&j<24)return j<22?i<17?1:0:i<11?1:0;if(j===25||j===28)return .55*(i<(j===25?20:14));if(j>30&&j<35)return i<9?1:0;if(j>35)return i<9.5&&i!==9||i>10?.4:0;return 0};
const scan=(cv,on)=>{let img,done=0,ok,p=[-1,-1,21,41],k=-1,tk=0,end=0;const fin=new Promise(r=>ok=r),[g,W,H]=fit(cv),x0=70,y0=30,w=W-140,h=H-60,sx=w/N,sy=h/M,acc=css('--acc');let lab='',lt=0;
const f=now=>{if(!on())return ok(0);g.clearRect(0,0,W,H);const L=calm?.5:end?Math.min(1.12,(now-end)/1500*1.12):(now/1900%1)*1.3-.15,q=L*M;
for(let j=0;j<M;j++)for(let i=0;i<N;i++){const X=x0+i*sx,Y=y0+j*sy,jt=((i*7+j*13)%5)*.35,d=q-j-jt;
if(end&&d>0){const z=Math.min(1,d/3.2),e=1-(1-z)**3,a=sx*e,b=sy*e;g.globalAlpha=1;g.drawImage(img,i/N*img.width,j/M*img.height,img.width/N,img.height/M,X+(sx-a)/2,Y+(sy-b)/2,a+(z===1?.6:0),b+(z===1?.6:0));if(z<1){g.globalAlpha=(1-z)*.85;g.fillStyle='#fff';g.fillRect(X,Y,sx-1,sy-1)}continue}
const v=P(i,j);if(!v)continue;const hit=!end&&d>0&&d<8;g.globalAlpha=hit?.35+.65*(1-d/8)*v+.1:v*.3;g.fillStyle=acc;g.fillRect(X+.6,Y+.6,sx-1.2,sy-1.2)}
g.globalAlpha=1;const y=y0+L*h;if(y>y0-4&&y<y0+h+4){const s=g.createLinearGradient(0,y-46,0,y);s.addColorStop(0,'transparent');s.addColorStop(1,acc);g.globalAlpha=.22;g.fillStyle=s;g.fillRect(x0-14,Math.max(y0,y-46),w+28,y-Math.max(y0,y-46));g.globalAlpha=1;g.fillStyle=acc;g.fillRect(x0-14,y-1,w+28,2.5)}
// the target moves from part to part, then frames the finished picture
if(!end&&now-tk>1150){tk=now;k=(k+1)%T.length;lab=T[k][0];lt=now}const t=end?[0,0,N,M]:T[Math.max(0,k)].slice(1),o=end?8:5;const G=[x0+t[0]*sx-o,y0+t[1]*sy-o,x0+t[2]*sx+o,y0+t[3]*sy+o];p=p[0]===-1?G.slice():p.map((v,i)=>v+(G[i]-v)*.17);
g.strokeStyle='#fff';g.lineWidth=2.5;g.lineCap='round';g.beginPath();const c=11,[a,b,e,z]=p;g.moveTo(a,b+c);g.lineTo(a,b);g.lineTo(a+c,b);g.moveTo(e-c,b);g.lineTo(e,b);g.lineTo(e,b+c);g.moveTo(a,z-c);g.lineTo(a,z);g.lineTo(a+c,z);g.moveTo(e-c,z);g.lineTo(e,z);g.lineTo(e,z-c);g.stroke();
if(!end&&lab){const n=Math.min(lab.length,(now-lt)/32|0),s=[...lab].map((ch,i)=>i<n||ch===' '?ch:'01<>/#=+'[Math.random()*8|0]).join('');g.font='600 13px ui-monospace,Menlo,Consolas,monospace';const tw=g.measureText(lab).width+16,ly=b-26<2?z+4:b-26;g.fillStyle='#fff';g.beginPath();g.roundRect?g.roundRect(a,ly,tw,22,5):g.rect(a,ly,tw,22);g.fill();g.fillStyle='#0b0d0e';g.textBaseline='middle';g.fillText(s,a+8,ly+11.5)}
if(end&&L>=1.12&&!done){done=1;setTimeout(()=>ok(1),350)}if(!calm&&(!done||now-end<2600))requestAnimationFrame(f)};requestAnimationFrame(f);
return i=>{if(!i||calm||document.hidden)return;img=i;end=performance.now();return fin}};
// 2. the score. Squares fly in and build the number; the lower the score, the more of them fall off
const all=new Map;
const score=(box,n,delay,still)=>{const old=box.querySelector('canvas'),c=old.cloneNode();old.replaceWith(c);const[g,W,H]=fit(c);let A=[],id=0,last=0,t0=0;const o=document.createElement('canvas'),q=o.getContext('2d',{willReadFrequently:true});o.width=W;o.height=H;const s=W<330?5:6,txt=n??'–',low=n!=null&&n<90,fs=H*(low?.66:.78);q.font=`400 ${fs}px Display`;const x0=24-fs*.03,base=H-(low?50:28);q.fillText(txt,x0,base);
const D=q.getImageData(0,0,W,H).data;for(let y=base%s;y<H-s;y+=s)for(let x=24%s;x<W-s;x+=s)if(D[((y+s/2|0)*W+(x+s/2|0))*4+3]>120)A.push({a:x,b:y,x:Math.random()*W,y:H+20+Math.random()*H*1.4,u:0,v:0,w:Math.random()*380+(x-24)*1.1,z:0});
const lose=!low?0:Math.min(.24,.05+(90-n)/90*.33);A.forEach(p=>{const e=Math.sin(p.a*.055+2)+Math.sin(p.b*.075+p.a*.03);p.r=Math.random()+e*.35});const L=[...A].sort((a,b)=>b.r-a.r).slice(0,A.length*lose|0);L.forEach(p=>p.f=1250+Math.random()*1300);const pile={};
const draw=()=>{g.clearRect(0,0,W,H);g.fillStyle=css('--acc');g.beginPath();for(const p of A)if(!p.z)g.rect(p.x,p.y,s-1,s-1);g.fill();if(lose){g.globalAlpha=.16;g.beginPath();for(const p of L)if(p.z)g.rect(p.a,p.b,s-1,s-1);g.fill();g.globalAlpha=1;g.fillStyle='#8b8e95';g.beginPath();for(const p of L)if(p.z)g.rect(p.x,p.y,s-1,s-1);g.fill()}};
const f=now=>{id=0;if(!c.isConnected)return;const k=Math.min(2,(now-last)/16.7||1),t=now-t0;last=now;let on=0;for(const p of A){if(t<p.w){on=1;continue}
if(p.f&&!p.z&&t>p.f){p.z=1;p.u=(Math.random()-.28)*7;p.v=-1.5-Math.random()*2.5}
if(p.z===1){on=1;p.v+=.42*k;p.x+=p.u*k;p.y+=p.v*k;if(p.x<4||p.x>W-s-4){p.u*=-.6;p.x=Math.max(4,Math.min(W-s-4,p.x))}const cl=Math.round(p.x/s),fl=H-8-s-(pile[cl]||0)*s;if(p.y>=fl){if(p.v>2.4){p.v*=-.32;p.y=fl;p.u*=.7}else{let q=cl;for(let m=0;m<60;m++){const h=pile[q]||0,l=q>1?pile[q-1]||0:99,e=q<W/s-3?pile[q+1]||0:99;if(Math.min(l,e)>=h)break;q+=l<e||l===e&&Math.random()<.5?-1:1}p.x=q*s;p.z=2;pile[q]=(pile[q]||0)+1;p.y=H-8-pile[q]*s}}continue}if(p.z===2)continue;
if(p.h&&now<p.h){p.u*=1-.05*k;p.v*=1-.05*k}else{p.u=(p.u+(p.a-p.x)*.045*k)*(1-.23*k);p.v=(p.v+(p.b-p.y)*.045*k)*(1-.23*k)}p.x+=p.u*k;p.y+=p.v*k;if(Math.abs(p.a-p.x)+Math.abs(p.b-p.y)<.5&&Math.abs(p.u)+Math.abs(p.v)<.2){p.x=p.a;p.y=p.b;p.u=p.v=0;if(p.f&&t<p.f)on=1}else on=1}
draw();if(on)id=requestAnimationFrame(f)};
all.set(box,{n,draw});if(calm||still){t0=1;A.forEach(p=>{p.x=p.a;p.y=p.b});L.forEach(p=>{p.z=2;p.y=-99});draw()}else{
const io=new IntersectionObserver(e=>{if(!e.at(-1).isIntersecting)return;io.disconnect();t0=last=performance.now()+delay;setTimeout(()=>{t0=last=performance.now();id=requestAnimationFrame(f)},delay)},{threshold:.45});io.observe(box)}
// a tap knocks the number apart, and it repairs itself
box.onclick=e=>{if(!t0||calm)return;const b=c.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top,now=performance.now();for(const p of A)if(!p.z){const dx=p.x-X,dy=p.y-Y,l=Math.hypot(dx,dy)||1;if(l<120){const w=(1-l/120)*15;p.u+=dx/l*w+(Math.random()-.5)*5;p.v+=dy/l*w+(Math.random()-.5)*5;p.h=now+300+Math.random()*350}}if(!id){last=now;id=requestAnimationFrame(f)}}};
// 3. the replay: each new picture comes in as squares
let rp=0,F=[],seen;const replay=async()=>{const me=++rp,c=$('#rp'),N=F.length;const[g,W,H]=fit(c),tl=[...$('.tl').children],nw=$('.now2');const put=(k,o)=>g.drawImage(F[k],0,0,W,H);
if(calm){put(N-1);tl.forEach(i=>i.className='on');nw.textContent='Finished';return}tl.forEach(i=>i.className='');put(0);
for(let k=0;k<N;k++){if(me!==rp)return;tl[k].className='on';nw.textContent=k===0?'It starts empty':k===N-1?'Finished':'Loading, slowed down';if(k){const n=16,m=32,w=W/n,h=H/m,C=[];for(let j=0;j<m;j++)for(let i=0;i<n;i++)C.push([j/m*.55+Math.random()*.45,i,j]);C.sort((a,b)=>a[0]-b[0]);let q=0;const s=performance.now();await new Promise(r=>{const f=now=>{if(me!==rp)return r();const t=(now-s)/420;while(q<C.length&&C[q][0]<=t){const[,i,j]=C[q++];g.drawImage(F[k],i/n*F[k].width,j/m*F[k].height,F[k].width/n,F[k].height/m,i*w,j*h,w+.6,h+.6)}t<1||q<C.length?requestAnimationFrame(f):r()};requestAnimationFrame(f)});put(k)}await wait(k?330:600)}};
const film=async list=>{const me=++rp;seen?.disconnect();F=[];const l=(await Promise.all(list.map(load))).filter(Boolean);if(me!==rp)return;F=l;const b=$('.rp');b.hidden=F.length<2;if(b.hidden)return;
$('.tl').replaceChildren(...F.map(()=>document.createElement('i')));$('.now2').textContent='';const[g,W,H]=fit($('#rp'));g.drawImage(F[0],0,0,W,H);
seen=new IntersectionObserver(l=>{if(l.at(-1).isIntersecting){seen.disconnect();replay()}},{threshold:.55});seen.observe($('.scn'))};
// the chosen colour or the size of the window can change while the numbers stand there
new MutationObserver(()=>all.forEach(s=>s.draw())).observe(R,{attributes:true});let w0=innerWidth,rz;addEventListener('resize',()=>{if(innerWidth===w0)return;w0=innerWidth;clearTimeout(rz);rz=setTimeout(()=>{if($('main').className==='done')all.forEach((s,b)=>score(b,s.n,0,1))},150)});
// the result page grows out of the scan
const change=async go=>{if(!document.startViewTransition||calm)return go();const v=document.startViewTransition(go);v.finished.catch(()=>{});v.ready.then(()=>{const y=innerWidth>809?380:260;R.animate({clipPath:[`circle(0 at 50% ${y}px)`,`circle(${Math.hypot(innerWidth,innerHeight)}px at 50% ${y}px)`]},{duration:800,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'})}).catch(()=>{});return v.updateCallbackDone};
$('#again').addEventListener('click',replay);document.fonts.load('400 100px Display').catch(()=>{});
FX={scan,score,film,load,change,stop(){rp++;seen?.disconnect()}}}
