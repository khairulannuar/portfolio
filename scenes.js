// Selected work: every project moves in its own way. The parts are cut from the same 3D scenes and lie over the finished picture,
// which stays underneath: if a part is late, or somebody scrolls past, the scene is simply finished. Loaded only near the section, never with reduced motion
(()=>{const dk=document.querySelector('.deck'),$=(s,r=document)=>[...r.querySelectorAll(s)],size=matchMedia('(max-width:1099.98px)').matches?'phone':'wide',small=size==='phone';
const G={"sta-wide-dus":[35.0,18.05,18.99,58.39],"sta-wide-sta":[79.04,18.05,18.99,58.28],"sta-wide-grv":[45.0,17.59,19.85,60.46],"sta-wide-sat":[68.13,17.59,19.9,60.46],"sta-wide-suk":[56.06,17.01,20.86,62.87],"sta-phone-dus":[3.4,22.25,28.11,57.25],"sta-phone-sta":[68.49,22.25,28.03,57.12],"sta-phone-grv":[18.24,21.62,29.35,59.38],"sta-phone-sat":[52.4,21.62,29.35,59.38],"sta-phone-suk":[34.58,21.0,30.85,61.62],"tay-wide-ph":[85.96,31.72,13.48,59.08],"tay-phone-ph":[77.94,32.62,19.73,57.12],"adb-wide-b0":[50.56,50.69,6.82,28.97],"adb-wide-b1":[59.39,70.11,5.96,9.54],"adb-wide-b2":[67.63,52.99,6.21,26.67],"adb-wide-b3":[75.61,44.02,7.02,35.63],"adb-phone-b0":[27.03,52.88,9.87,27.75],"adb-phone-b1":[39.72,71.5,8.71,9.12],"adb-phone-b2":[51.58,55.12,9.04,25.5],"adb-phone-b3":[63.1,46.62,10.2,34.0],"tri-wide-aqe":[34.7,23.22,26.97,52.41],"tri-wide-aff":[71.36,23.22,26.92,52.41],"tri-wide-ver":[49.8,24.94,33.43,55.17],"tri-phone-aqe":[4.15,26.62,38.81,50.12],"tri-phone-aff":[56.97,26.62,38.89,50.12],"tri-phone-ver":[25.87,28.38,48.26,52.75]},Q={"tay-wide":{"pc":[[44.658,18.678],[81.38,18.475],[81.696,70.074],[44.965,71.681]],"ph":[[87.184,33.024],[98.957,33.505],[97.992,89.824],[86.446,88.166]]},"tay-phone":{"pc":[[17.71,20.074],[71.262,19.878],[71.734,69.748],[18.141,71.301]],"ph":[[79.731,33.934],[96.903,34.399],[95.52,88.849],[78.67,87.244]]},"i24-wide":{"tv":[[42.812,5.98],[91.588,5.98],[91.441,68.295],[42.959,68.295]]},"i24-phone":{"tv":[[12.103,10.696],[87.897,10.696],[87.957,75.028],[12.043,75.028]]}};
const W=1320,H=small?875.65:580,EASE='cubic-bezier(.2,.8,.25,1)',SOFT='cubic-bezier(.45,0,.25,1)',src=n=>`work/l/${n}.webp`;
const el=(t,c,css,p)=>{const e=document.createElement(t);if(c)e.className=c;if(css)e.style.cssText=css;p&&p.append(e);return e};
const img=(n,css,p)=>{const e=el('img','',css,p);e.alt='';e.decoding='async';e.src=src(n);return e};
const box=b=>`left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%;`;
// lays a flat rectangle of w by h onto the four corners of a screen in the picture
const onto=(q,w,h)=>{const P=q.map(([x,y])=>[x*W/100,y*H/100]),[a,b,c,d]=P,sx=a[0]-b[0]+c[0]-d[0],sy=a[1]-b[1]+c[1]-d[1],x1=b[0]-c[0],x2=d[0]-c[0],y1=b[1]-c[1],y2=d[1]-c[1],D=x1*y2-x2*y1,g=(sx*y2-x2*sy)/D,j=(x1*sy-sx*y1)/D;
return `matrix3d(${[(b[0]-a[0]+g*b[0])/w,(b[1]-a[1]+g*b[1])/w,0,g/w,(d[0]-a[0]+j*d[0])/h,(d[1]-a[1]+j*d[1])/h,0,j/h,0,0,1,0,a[0],a[1],0,1].join()})`};
const glass=(q,w,h,r,p)=>el('div','gls',`width:${w}px;height:${h}px;border-radius:${r}px;transform:${onto(q,w,h)}`,p);
const cx=b=>b[0]+b[2]/2,cy=b=>b[1]+b[3]/2;
// each scene builds its parts and returns the movements: [element, keyframes, start, length, easing]
const M={
// one screen opens out into five
sta(s){const suk=G[`sta-${size}-suk`],A=[];img(`sta-${size}-0`,'',s).className='pl';
for(const[n,t]of[['dus',420],['sta',520],['grv',200],['sat',300],['suk',0]]){const b=G[`sta-${size}-${n}`],e=img(`sta-${size}-${n}`,box(b),s);
if(n==='suk')A.push([e,[{transform:'scale(1.06)'},{transform:'none'}],0,900,EASE]);else{const dx=(cx(suk)-cx(b))/b[2]*100,dy=(cy(suk)-cy(b))/b[3]*100;A.push([e,[{transform:`translate(${dx}%,${dy}%) scale(.94)`},{transform:'none'}],t,1050,EASE])}}
return{A,settle:1100}},
// the phone slides in, then the laptop and the phone scroll the same website together
tay(s){const q=Q[`tay-${size}`],b=G[`tay-${size}-ph`],A=[];img(`tay-${size}-0`,'',s).className='pl';
const pc=glass(q.pc,900,563,10,s),a=img('tay-pc','width:900px;height:1438px',pc),m=el('div','all','',s);img(`tay-${size}-ph`,box(b),m);const ph=glass(q.ph,390,843,53,m),c=img('tay-ph','width:390px;height:2210px',ph);
A.push([m,[{transform:'translate(9%,62%) rotate(5deg)'},{transform:'none'}],150,1050,EASE]);
for(const[e,y]of[[a,-860],[c,-1330]])A.push([e,[{transform:'none',offset:0,easing:SOFT},{transform:`translateY(${y}px)`,offset:.47},{transform:`translateY(${y}px)`,offset:.6,easing:SOFT},{transform:'none',offset:1}],1250,3700,'linear']);
return{A,settle:950}},
// the TV changes channel through real pages of the website and lands on the home page
i24(s){const tv=glass(Q[`i24-${size}`].tv,1000,562,3,s),A=[];['p1','p2','p3','p0'].forEach((n,k)=>{const e=img('i24-'+n,'width:1000px;height:562px',tv);if(!k)return;const t=k*950-150;
A.push([e,[{clipPath:'inset(49.7% 0 49.7% 0)',filter:'brightness(3)',opacity:0,offset:0},{clipPath:'inset(49.4% 0 49.4% 0)',filter:'brightness(3)',opacity:1,offset:.02},{clipPath:'inset(0)',filter:'brightness(1.7)',opacity:1,offset:.55},{clipPath:'inset(0)',filter:'brightness(1)',opacity:1,offset:1}],t,420,'ease-out'])});return{A,settle:0}},
// the bars rise out of the tablet
adb(s){const A=[];img(`adb-${size}-0`,'',s).className='pl';for(let k=0;k<4;k++){const b=G[`adb-${size}-b${k}`],c=el('div','clp',box(b),s),e=img(`adb-${size}-b${k}`,'width:100%;height:100%',c);A.push([e,[{transform:'translateY(101%)'},{transform:'none'}],250+k*190,1000,'cubic-bezier(.25,.9,.3,1)'])}return{A,settle:1250}},
// three screens slide in one after the other
tri(s){const A=[];img(`tri-${size}-0`,'',s).className='pl';for(const[n,f,t]of[['aqe','translate(-42%,0)',100],['aff','translate(42%,0)',380],['ver','translate(0,34%) scale(1.05)',700]]){const e=img(`tri-${size}-${n}`,box(G[`tri-${size}-${n}`]),s);A.push([e,[{transform:f,opacity:0},{opacity:1,offset:.45},{transform:'none',opacity:1}],t,1000,EASE])}return{A,settle:1300}}};
$('.dv',dk).forEach(v=>{const pc=v.querySelector('picture'),im=pc.querySelector('img'),k=v.className.match(/v-(\w+)/)[1];if(k==='tri'&&!G['tri-'+size+'-ver'])return;let s,mv,run=[],live=0,shown=0,t0=-9e9;
const fit=()=>{const w=small?pc.offsetWidth:im.offsetHeight/H*W;if(w&&s)s.style.transform=`scale(${w/W})`};
const stop=()=>{run.forEach(a=>a.cancel());run=[]};
// everything waits at the first frame
const ready=()=>{stop();fit();s.style.opacity=1;run=mv.A.map(([e,f,t,d,g])=>{const a=e.animate(f,{duration:d,delay:t,easing:g,fill:'both'});a.pause();return a})};
const play=()=>{if(!live)return;t0=performance.now();const pl=s.querySelector('.pl');run.forEach(a=>a.play());const end=Math.max(...mv.A.map(a=>a[2]+a[3]));
// the finished picture, with its reflections and shadows, comes up behind the parts as they arrive
if(pl)run.push(pl.animate([{opacity:1},{opacity:0}],{duration:500,delay:mv.settle,fill:'both'}));const out=s.animate([{opacity:1},{opacity:0}],{duration:260,delay:end+40,fill:'forwards'});run.push(out);out.onfinish=()=>{s.style.opacity=0;stop()}};
new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting)return;o.disconnect();s=el('div','act',`width:${W}px;height:${H}px`);s.setAttribute('aria-hidden','true');mv=M[k](s);Promise.all($('img',s).map(i=>i.decode())).then(()=>{live=1;if(shown){s.style.opacity=0;pc.append(s)}else{pc.append(s);ready()}}).catch(()=>{})},{rootMargin:small?'900px':'600px'}).observe(small?v:dk);
addEventListener('resize',fit);
v.on=()=>{if(shown)return;fit();shown=1;play()};v.offf=()=>{if(small||!live)return;shown=0;ready()};
v.again=()=>{if(live&&shown&&performance.now()-t0>4200+(k==='tay'?1200:0)){ready();s.animate([{opacity:0},{opacity:1}],{duration:200});play()}};
v.seek=t=>{ready();play();run.forEach(a=>{a.pause();a.currentTime=t})};v.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&v.again())});
const is=v=>!dk.classList.contains('live')||v.classList.contains('on')||v.classList.contains('nx');
const see=new IntersectionObserver(l=>l.forEach(e=>{const v=e.target.closest('.dv');v.vis=e.isIntersecting;if(e.isIntersecting&&v.on&&is(v))v.on()}),{threshold:small?.6:.5,rootMargin:'0px 0px -12% 0px'});$('.dv picture>img',dk).forEach(e=>see.observe(e));
new MutationObserver(l=>l.forEach(m=>{const v=m.target;if(!v.on||!dk.classList.contains('live'))return;const s=is(v);if(s&&!v.sh){v.sh=1;v.on()}else if(!s&&v.sh){v.sh=0;v.offf()}})).observe(dk.querySelector('.dbx'),{subtree:true,attributes:true,attributeFilter:['class']})
})();
