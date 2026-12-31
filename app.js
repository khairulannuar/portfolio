const DIR=document.currentScript.src.replace(/[^/]*$/,''),VER=document.currentScript.src.match(/\?.*$/)?.[0]||'';
(()=>{
const $=(s,r=document)=>[...r.querySelectorAll(s)],R=document.documentElement;
// tiles fade up as they come into view
const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);x.target.classList.add('in')}}),{rootMargin:'0px 0px -6% 0px'});
$('.r').forEach(e=>io.observe(e));
// intro: counts to 100 while the first tile gets ready, then shows the real loading time. It never waits for a slow page
const ld=R.classList.contains('intro')&&document.querySelector('.load');
if(ld){const num=ld.querySelector('b'),txt=ld.querySelector('p'),t0=performance.now(),im=document.querySelector('.hero .cut');let ready=im?0:1,over=0,read=0;
if(im)Promise.all([im.decode(),document.fonts.ready]).then(()=>ready=1,()=>ready=1);
const EV=['pointerdown','wheel','touchmove','keydown'],out=q=>{if(over)return;over=1;EV.forEach(e=>removeEventListener(e,skip));ld.style.setProperty('--t',q?'.25s':'.5s');ld.classList.add('out');setTimeout(()=>{ld.remove();R.classList.remove('intro')},q?270:520)},skip=()=>out(1);
EV.forEach(e=>addEventListener(e,skip,{passive:true}));
const count=now=>{if(over)return;const t=now-t0,late=t>1000,p=Math.min(1,Math.max(0,t)/420),v=Math.round(100*(1-(1-p)**2));num.textContent=ready||late?v:Math.min(v,92);
if(p<1||!ready&&!late)return requestAnimationFrame(count);
const n=performance.getEntriesByType('navigation')[0],s=(n&&n.loadEventEnd||(ready?performance.now():0))/1000;num.textContent=100;
setTimeout(()=>{if(over)return;const ok=s>0&&s<=2;txt.textContent=ok?'Ready in':'';num.textContent=ok?Math.max(.1,s).toFixed(1)+' s':'Ready';if(ok){const d=document.querySelector('[data-rdy]');d.textContent=num.textContent;d.dataset.rdy=1}setTimeout(out,480)},90)};
// on a slow connection the wait has been long enough: go straight to the page
t0>1500?out(1):requestAnimationFrame(count)}
// going home from another page of the site: leave a mark, so the intro doesn't play again
if(!document.querySelector('.hero'))addEventListener('click',e=>{const a=e.target.closest('a');if(a&&!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&/^(index\.html|\/(#|$))/.test(a.getAttribute('href')||''))try{sessionStorage.kji=1}catch{name+=';kji'}});
// dock: opens on hover, keyboard focus, tap or scrolling up; shrinks to a pill on the way down
const nav=document.querySelector('.dock nav'),it=$('a,button',nav),touch=matchMedia('(hover:none)');
let y=scrollY,inside=0,t;const small=matchMedia('(max-width:809.98px)'),far=()=>small.matches||scrollY>160,min=b=>{if(b!==nav.classList.contains('min')){nav.classList.toggle('min',b);form()}if(b)shut()};let shut=()=>{},form=()=>{},flow=()=>{};
const S=$('[data-nav]');let q=0;
const mark=()=>{if(S.length<3)return;let k='home';S.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=s.dataset.nav});if(innerHeight+scrollY>R.scrollHeight-60)k=S[S.length-1].dataset.nav;it.forEach(a=>a.dataset.k===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));flow()};
// while the projects change in place, small corrections of the scroll would open and close the dock, so it stays small there
const sd=document.querySelector('.deck'),over=()=>{if(!sd||!sd.classList.contains('live'))return false;const r=sd.getBoundingClientRect();return r.top<innerHeight*.9&&r.bottom>innerHeight*.1};
const move=()=>{q=0;mark();const d=scrollY-y;if(Math.abs(d)>6){y=scrollY;if(!inside)min(over()||d>0&&far())}};
addEventListener('scroll',()=>q||(q=requestAnimationFrame(move)),{passive:true});mark();min(far());
nav.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;inside=1;clearTimeout(t);min(false)});
nav.addEventListener('pointerleave',e=>{if(e.pointerType==='touch')return;inside=0;t=setTimeout(()=>!inside&&min(far()),500)});
nav.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){inside=1;min(false)}});
nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget)){inside=!touch.matches&&nav.matches(':hover')?1:0}});
// on touch, the first tap on the pill only opens it
nav.addEventListener('click',e=>{if(nav.classList.contains('min')){e.preventDefault();e.stopImmediatePropagation();min(false);y=scrollY}},true);
document.addEventListener('click',e=>{if(touch.matches&&!nav.contains(e.target))min(far())});
const cp=nav.querySelector('[data-copy]'),b=cp.querySelector('b');let ti;
cp.addEventListener('click',async()=>{let ok=1;try{await navigator.clipboard.writeText(cp.dataset.copy)}catch{ok=0}b.textContent=ok?'Email copied':cp.dataset.copy;shut();cp.classList.add('on');flow();clearTimeout(ti);ti=setTimeout(()=>{cp.classList.remove('on');b.textContent='Copy email';flow()},ok?1600:5000)});
// colour: six accents, remembered on every page; the new one spreads out from the dot
const sw=nav.querySelector('.sw'),pal=nav.querySelector('.pal'),ic=document.querySelector('link[rel=icon][href^=data]');
const tint=()=>{const c=R.dataset.c||'';$('button',pal).forEach(b=>{const o=b.dataset.set===c;b.setAttribute('aria-pressed',o);if(o){const p=b.style.getPropertyValue('--p').trim().slice(1);R.style.setProperty('--dot',`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20'%3E%3Ccircle cx='10' cy='10' r='5' fill='%23${p}' stroke='%230b0d0e' stroke-width='2'/%3E%3C/svg%3E") 10 10,default`);ic.href=ic.href.replace(/fill='%23[0-9a-f]{6}'/i,"fill='%23"+p+"'")}})};
if(R.dataset.c&&!pal.querySelector(`[data-set="${R.dataset.c}"]`))delete R.dataset.c;
let tp;const open=()=>nav.classList.contains('pick'),pick=o=>{clearTimeout(tp);if(o===open())return;nav.classList.toggle('pick',o);sw.setAttribute('aria-expanded',o);if(!o&&pal.contains(document.activeElement))sw.focus({preventScroll:true});flow()};
pal.hidden=false;[$('.dock nav>a,.dock nav>button:not(.sw)'),$('button',pal)].forEach((l,k)=>l.forEach((e,i)=>e.style.setProperty('--d',k*50+i*22+'ms')));shut=()=>pick(false);tint();
sw.addEventListener('click',e=>{pick(!open());if(open()&&!e.detail)setTimeout(()=>open()&&pal.querySelector('[aria-pressed=true]').focus(),300)});
pal.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;clearTimeout(tp);tp=setTimeout(shut,1100);if(b.dataset.set===(R.dataset.c||''))return;const c=b.dataset.set,set=()=>{c?R.dataset.c=c:delete R.dataset.c;tint();flow()};
try{c?localStorage.kjc=c:localStorage.removeItem('kjc')}catch{}name=(c?'kjc:'+c:'')+(/;kji/.test(name)?';kji':'');
if(!document.startViewTransition||matchMedia('(prefers-reduced-motion:reduce)').matches)return set();
const r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,v=document.startViewTransition(set);
v.ready.then(()=>R.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))}px at ${x}px ${y}px)`]},{duration:750,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})});
document.addEventListener('click',e=>{if(!nav.contains(e.target))shut()});
nav.addEventListener('keydown',e=>{if(e.key==='Escape'&&open()){shut();sw.focus()}});
// open dock: a block of colour flows to the icon being pointed at, its front edge ahead of its back edge, and one label above decodes the name
{const blob=document.createElement('span'),tip=document.createElement('span'),row=$('.dock nav>a,.dock nav>button'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,G='01<>/{}[]#+=*';let aim=null,was=null,word='',id=0,tm=0,ta=0;
blob.className='blob';tip.className='tip';tip.setAttribute('aria-hidden','true');nav.prepend(blob);nav.append(tip);nav.classList.add('tp');
const say=w=>{if(w===word)return;word=w;cancelAnimationFrame(id);if(!w)return;if(still){tip.textContent=w;return}const t0=performance.now();let k=-1;const tick=now=>{const t=Math.max(0,(now-t0)/300),n=Math.floor(t*8);if(n!==k||t>=1){k=n;tip.textContent=[...w].map((c,i)=>c===' '||t>=1||t>.15+.8*i/w.length?c:G[Math.random()*G.length|0]).join('')}if(t<1)id=requestAnimationFrame(tick)};tip.textContent=w;tick(t0)};
const X=e=>e.offsetLeft+(e.parentNode===pal?pal.offsetLeft:0);
flow=()=>{if(!nav.classList.contains('lq'))return;const pk=open(),ip=!!aim&&aim.parentNode===pal,cur=nav.querySelector('[aria-current]'),to=pk?pal.querySelector('[aria-pressed=true]'):ip?cur:aim||cur;row.forEach(e=>e.classList.toggle('lit',e===to));
if(to){const l=X(to),e=nav.clientWidth-l-to.offsetWidth;if(to!==was){const right=was&&l>X(was);blob.style.transition=was&&!still?`left ${right?.42:.2}s var(--e),right ${right?.2:.42}s var(--e),opacity .2s`:'none'}blob.style.left=l+'px';blob.style.right=e+'px'}
blob.style.opacity=to?1:0;was=to;
const on=cp.classList.contains('on')?cp:aim,show=on&&pk===ip;if(show){const old=tip.classList.contains('up');say(ip?on.getAttribute('aria-label'):on.querySelector('b').textContent);tip.style.transition=old?'':'none';const n=nav.getBoundingClientRect().left,h=(word.length*8.5+22)/2,c=n+X(on)+on.offsetWidth/2;tip.style.left=Math.max(h+6,Math.min(c,R.clientWidth-h-6))-n+'px';if(!old)tip.getBoundingClientRect();tip.style.transition=''}else word='';tip.classList.toggle('up',!!show)};
form=()=>{clearTimeout(tm);nav.classList.remove('lq');tip.classList.remove('up');word='';was=null;row.forEach(e=>e.classList.remove('lit'));if(nav.classList.contains('min')){aim=null;return}
tm=setTimeout(()=>{const a=aim;aim=null;nav.classList.add('lq');flow();blob.getBoundingClientRect();aim=a;flow()},still?0:410)};
const at=t=>{const e=t.closest('.pal button')||t.closest('.dock nav>a,.dock nav>button');if(e&&e!==aim){aim=e;flow()}};
nav.addEventListener('pointerover',e=>e.pointerType!=='touch'&&at(e.target));nav.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'){aim=null;flow()}});
nav.addEventListener('focusin',e=>e.target.matches(':focus-visible')&&at(e.target));nav.addEventListener('focusout',e=>{if(!nav.contains(e.relatedTarget)){aim=null;flow()}});
nav.addEventListener('click',e=>{if(!touch.matches)return;at(e.target);clearTimeout(ta);ta=setTimeout(()=>{aim=null;flow()},900)});
addEventListener('resize',()=>{was=null;flow()});if(!nav.classList.contains('min')){nav.classList.add('lq');flow()}}
// scrolling name: a pause button, and it rests while it is off screen
const h=document.querySelector('.hero');
if(h){const p=h.querySelector('.pp');p.addEventListener('click',()=>p.setAttribute('aria-label',h.classList.toggle('off')?'Play the moving text':'Pause the moving text'));
new IntersectionObserver(l=>h.classList.toggle('away',!l[0].isIntersecting)).observe(h.querySelector('.loop'))}
// hero effects
if(h){const fx=n=>(h.dataset.fx||'').split(' ').includes(n),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const runs=()=>$('.loop div',h).map(d=>d.getAnimations()[0]).filter(Boolean);
const same=()=>{const l=runs();l.slice(1).forEach(a=>{a.currentTime=l[0].currentTime;a.playbackRate=l[0].playbackRate})};
// lens: drawn only when first needed, from the real sizes on the page
if(fx('lens')){let X,Rg;const code=h.outerHTML.replace(/\s*style="[^"]*"/g,'').replace(/></g,'>\n<');const see=h.querySelector('.see'),px=n=>Math.round(n)+'px';
const draw=lens=>{X&&X.remove();X=document.createElement('div');X.className=lens?'scan lens':'scan';const N=document.createElement('div');N.className='in';X.append(N);const P=document.createElement('div');P.className='xray';X.setAttribute('aria-hidden','true');const src=document.createElement('pre');src.textContent=code.repeat(3);P.append(src);const L=h.querySelector('.loop').cloneNode(true);P.append(L);
N.append(P);h.append(X);const o=h.querySelector('.loop').getBoundingClientRect(),put=(e,t,c='')=>{const b=e.getBoundingClientRect();if(b.top>o.bottom-8||!b.width)return;const d=document.createElement('div');d.className='bx '+c;d.style.cssText=`left:${b.left-o.left}px;top:${b.top-o.top}px;width:${b.width}px;height:${b.height}px`;const l=document.createElement('b');l.textContent=t;d.append(l);P.append(d);return b};
const nm=h.querySelector('.loop span'),f=getComputedStyle(nm);const n=document.createElement('div');n.className='bx in';n.style.cssText=`left:0;right:0;top:0;height:${nm.getBoundingClientRect().height}px`;const nl=document.createElement('b');nl.textContent=`.name ${px(parseFloat(f.fontSize))}${o.width<600?'':' Big Shoulders'}`;n.append(nl);P.append(n);
const im=h.querySelector('.cut'),ib=im.getBoundingClientRect(),g=im.cloneNode();g.removeAttribute('fetchpriority');g.alt='';g.className='';g.style.cssText=`left:${ib.left-o.left}px;top:${ib.top-o.top}px;width:${ib.width}px;height:${ib.height}px`;P.append(g);
// the scanned photo: the same picture in colour, loaded only now
const col=g.cloneNode();col.srcset='khairul-cs.webp 680w, khairul-c.webp 1000w';col.src='khairul-c.webp';col.className='col';col.onload=()=>col.classList.add('on');col.style.top=ib.top-o.top+60+'px';const K=document.createElement('div');K.className='xcol';K.append(col);N.append(K);if(lens){N.style.width=o.width+'px';N.style.height=o.height+'px'}
const tg=h.querySelector('.tag'),tf=getComputedStyle(tg);const t=document.createElement('p');t.innerHTML=tg.innerHTML;$('.sr',t).forEach(e=>e.remove());const tb=tg.getBoundingClientRect();t.style.cssText=`left:${tb.left-o.left}px;top:${tb.top-o.top}px;width:${tb.width+1}px;font:${tf.font}`;tb.top<o.bottom-8&&P.append(t);put(tg,`h1 ${px(parseFloat(tf.fontSize))} / ${px(parseFloat(tf.lineHeight))}`);
$('.bs .btn',h).forEach((b,k)=>put(b,k?'<'+b.tagName.toLowerCase()+'>':`a.btn ${px(b.offsetHeight)}, radius ${getComputedStyle(b).borderRadius}`,k===1?'end':''));
same()};
if(matchMedia('(hover:hover)').matches){let tx=0,ty=0,x=0,y=0,r=0,tr=0,on=0;
const paint=()=>{const k=calm?1:.2;x+=(tx-x)*k;y+=(ty-y)*k;r+=(tr-r)*(calm?1:.16);const s=h.style;s.setProperty('--lx',x+'px');s.setProperty('--ly',y+'px');s.setProperty('--rad',r+'px');s.setProperty('--sc',r/72);
if(tr||r>.5)on=requestAnimationFrame(paint);else{on=0;s.setProperty('--rad','0px');s.setProperty('--sc',0);X&&X.remove();X=0}};
h.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const b=h.getBoundingClientRect();tx=e.clientX-b.left;ty=e.clientY-b.top;const free=ty>0&&!e.target.closest('.btn,.see');if(free&&!X){draw(1);if(!Rg){Rg=document.createElement('div');Rg.className='ring';h.append(Rg)}}if(!on&&free){x=tx;y=ty}tr=free&&!see.matches('[aria-pressed=true]')?72:0;if(!on&&tr)on=requestAnimationFrame(paint)});
h.addEventListener('pointerleave',()=>tr=0)}
// the button: small squares sweep across and leave the colour photo and the code behind, while the code and the label decode. Another tap plays it backwards
let at=0,to=0,rf=0,job=0,lt=0,cells,cols,cw,ch,txt,late,layers;
const any=(a,k)=>a[(k*7+Math.random()*a.length|0)%a.length],say=(t,q)=>{clearInterval(lt);see.setAttribute('aria-label',t);if(q){see.textContent=t;return}const w=see.offsetWidth;see.style.width='';see.textContent=t;const n=see.offsetWidth;see.style.width=w+'px';see.offsetWidth;see.style.width=n+'px';let k=0;
const st=()=>{see.textContent=[...t].map((c,i)=>i<k||c===' '?c:any('aceonusrvz',i)).join('');if(k>=t.length){clearInterval(lt);see.style.width=''}k+=1.5};st();lt=setInterval(st,40)};
const show=v=>{const q=Math.min(1,v/.8),a=v>=1;for(const[e,dy]of layers){let d='';if(!a)cells.forEach((c,k)=>{if(c<q)d+=`M${k%cols*cw} ${(k/cols|0)*ch-60+dy}h${cw}v${ch}h-${cw}z`});e.style.clipPath=a?'none':d?`path("${d}")`:'inset(100%)'}
txt.data=a?code.slice(0,1600):code.slice(0,1600).replace(/\S/g,(c,k)=>late[k]<v?c:any('<>/{}=;01#',k))};
const go=()=>{cancelAnimationFrame(rf);let was=0,last=-1;rf=requestAnimationFrame(function f(now){at=was?at+(to?1:-1)*Math.min(50,now-was)/850:at;was=now;at=Math.min(1,Math.max(0,at));const k=Math.round(at*24);if(k!==last){last=k;show(k/24)}
if(at!==to)return rf=requestAnimationFrame(f);if(!to){X.remove();X=0}})};
see.addEventListener('pointerdown',()=>{const i=new Image,c=h.querySelector('.cut');i.sizes=c.sizes;i.srcset='khairul-cs.webp 680w, khairul-c.webp 1000w'},{once:true});
see.addEventListener('click',async()=>{const o=see.getAttribute('aria-pressed')!=='true',me=++job;see.setAttribute('aria-pressed',o);to=+o;say(o?'Back to normal':'See how it’s built',calm);
if(o&&!at){draw();const a=X.querySelector('.xray'),b=X.querySelector('.xcol'),col=X.querySelector('.col'),pre=X.querySelector('pre'),W=a.offsetWidth,H=a.offsetHeight+60;layers=[[a,0],[b,60]];
if(calm){a.style.clipPath=b.style.clipPath='none';at=1;return}
cols=Math.max(16,Math.round(W/(W>700?40:22)));cw=Math.ceil(W/cols);const rows=Math.max(1,Math.round(H/cw));ch=Math.ceil(H/rows);cells=Array.from({length:cols*rows},(_,k)=>.6*(k%cols)/cols+.4*Math.random());
txt=document.createTextNode('');pre.textContent=code.repeat(3).slice(1600);pre.prepend(txt);late=Array.from({length:1600},(_,k)=>.25+.25*k/900+.45*Math.random());show(0);col.style.transition='none';
// the colour photo is ready before the first square; a very slow connection gets the black and white one first
await Promise.race([col.decode().catch(()=>0),new Promise(r=>setTimeout(r,2500))]);if(me!==job){if(!at&&!to&&X&&!see.matches('[aria-pressed=true]')){X.remove();X=0}return}if(!col.complete)col.style.transition=''}
if(calm){at=0;X&&X.remove();X=0;return}if(X)go()})}}
// cursor: the pointer is a dot with a ring that follows it; the ring closes into brackets that frame what it points at and say what a click does
if(R.dataset.cursor==='on'&&matchMedia('(hover:hover) and (pointer:fine)').matches){const still=matchMedia('(prefers-reduced-motion:reduce)').matches,C=document.createElement('div');C.className='cur';C.setAttribute('aria-hidden','true');C.innerHTML='<i></i><i></i><i></i><i></i><b></b><u><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" pathLength="100" stroke-dasharray="16 9" stroke-dashoffset="8"/></svg></u>';
const [c1,c2,c3,c4,lab,ring]=C.children,at=(e,x,y)=>e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;let mx=0,my=0,el=null,fr=null,big=0,on=0,pt=0,down=0,seen=0,lw=0,p=null,tall=false,off=0;
const says=(a,f)=>{if(a.closest('.dock,.gs'))return'';const u=a.getAttribute('href')||'',txt=a.textContent.trim();if(f!==a&&/^https?:/.test(u))return'Visit website';if(f!==a||a.matches('.next'))return'View project';if(a.hasAttribute('download'))return'Saves a PDF';if(u.startsWith('mailto:'))return'Opens your email';if(u.includes('linkedin.com'))return'Open LinkedIn';if(/^https?:/.test(u))return'Visit website';if(u==='index.html'||u==='/')return'Go to home page';if(u.endsWith('#work'))return a.matches('.back')?'Back to projects':'Jump to projects';if(a.closest('form[data-to]'))return'Opens your email';return txt?'':a.getAttribute('aria-label')||''};
const light=e=>{for(;e;e=e.parentElement){const m=getComputedStyle(e).backgroundColor.match(/[\d.]+/g);if(m&&(m[3]===undefined||+m[3]>.5))return .2126*m[0]+.7152*m[1]+.0722*m[2]>110}return false};
// a small target gets its label where no other text sits: above, below, right or left of it
const free=(x,y)=>{if(x<4||y<4||x+lw>R.clientWidth-4||y+24>innerHeight-4)return 0;for(const u of[.03,.27,.5,.73,.97])for(const v of[3,12,21]){const e=document.elementFromPoint(x+lw*u,y+v);if(e&&(e.closest('a,button,input,textarea,.dock')||[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())))return 0}return 1};
const spot=f=>{const r=f.getBoundingClientRect(),w=r.width+12,H=r.height+12,x=r.left-6,y=r.top-6;return[[0,-27],[0,H+3],[w-lw,-27],[w-lw,H+3],[w+4,H/2-12],[-lw-4,H/2-12]].find(([a,b])=>free(x+a,y+b))};
const look=e=>{if(e===el)return;el=e;const a=e&&e.closest('a,button'),f=a&&(a.matches('.tabs button,.scr a,.mr a')?a:a.closest('.w')||a);const lens=!a&&e&&e.closest('.hero[data-fx~=lens]'),hide=!e||e.closest('.dock')||lens&&my>lens.getBoundingClientRect().top||e.matches('input,textarea,select');
big=!!lens;fr=f;C.classList.toggle('lock',!!f);C.classList.toggle('big',big);const t=a?says(a,f):'';if(t){lab.textContent=t;lw=lab.offsetWidth}tall=!!f&&f.offsetHeight>=100;off=t&&!tall?spot(f):0;C.classList.toggle('tag-on',!!t&&(tall||!!off));C.classList.toggle('show',!hide);const w=!a&&e&&e.matches('.cut');C.classList.toggle('white',!!w);C.classList.toggle('dark',!w&&!!e&&light(f?f.parentElement:e))};
const step=now=>{const dt=Math.min(50,now-pt||16),k=still?1:1-Math.exp(-dt/(fr?55:70));pt=now;let g;if(fr){const r=fr.getBoundingClientRect(),o=down?2:6;g=[r.left-o,r.top-o,r.right+o,r.bottom+o]}else{const o=down?16:20;g=[mx-o,my-o,mx+o,my+o]}
if(!p)p=g.slice();let d=0;g.forEach((v,i)=>{d=Math.max(d,Math.abs(v-p[i]));p[i]+=(v-p[i])*k});if(d<.2)p=g;const[l,t,r,b]=p;at(ring,(l+r)/2,(t+b)/2);at(c1,l,t);at(c2,r-9,t);at(c3,l,b-9);at(c4,r-9,b-9);
if(fr&&tall){let y=t-11;if(y<4)y=b-13;at(lab,Math.max(4,Math.min(l+22,R.clientWidth-lw-4)),y)}else if(fr&&off)at(lab,l+off[0],t+off[1]);
on=d>=.2?requestAnimationFrame(step):0};
const go=()=>{if(!on){pt=performance.now();on=requestAnimationFrame(step)}};
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(!seen){seen=1;document.body.append(C)}mx=e.clientX;my=e.clientY;if(!C.classList.contains('show')&&!big)p=null;look(e.target);go()},{passive:true});
addEventListener('scroll',()=>{if(seen&&el){look(document.elementFromPoint(mx,my));go()}},{passive:true});
R.addEventListener('pointerleave',()=>{look(null)});addEventListener('click',()=>seen&&setTimeout(()=>{const e=el;el=null;if(e&&e.isConnected){look(e);go()}}));addEventListener('pointerdown',()=>{down=1;seen&&go()});addEventListener('pointerup',()=>{down=0;seen&&go()})}
// the checker's box on Home hands the link over inside the browser, so it never becomes part of an address
const hc=document.querySelector('.hc form');if(hc)hc.addEventListener('submit',()=>{try{sessionStorage.kjl=hc.querySelector('input').value.trim()}catch{}});
// the squares behind that box
if(hc)new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting)return;o.disconnect();const s=document.createElement('script');s.src=DIR+'box-squares.js'+VER;document.head.append(s)},{rootMargin:'600px'}).observe(hc);
// "Try mine" starts a check of this website at once
document.querySelector('[data-mine]')?.addEventListener('click',()=>{try{sessionStorage.kjl='khairuljoroji.com'}catch{}});
// the time in Kuala Lumpur, and how far that is from the visitor
const tm=document.querySelector('[data-time]');
if(tm){const df=document.querySelector('[data-diff]'),D=$('.day i'),tick=()=>{const u=new Date(),k=new Date(+u+288e5),h=k.getUTCHours(),z=(480+u.getTimezoneOffset())/60,a=Math.abs(z);
tm.textContent=String(h).padStart(2,'0')+':'+String(k.getUTCMinutes()).padStart(2,'0');df.textContent=a?(a%1?a.toFixed(a*2%1?2:1):a)+(a===1?' hour ':' hours ')+(z>0?'ahead of you':'behind you'):'same time zone as you';D.forEach((e,n)=>e.classList.toggle('on',n===h));setTimeout(tick,6e4-u%6e4)};tick()}
// closing section: the clock, and the words to break once they are near
const kl=document.querySelector('[data-kl]');
if(kl){const tick=()=>{const u=new Date(),k=new Date(+u+288e5),h=k.getUTCHours();kl.textContent=`${h%12||12}:${String(k.getUTCMinutes()).padStart(2,'0')} ${h<12?'AM':'PM'}`;setTimeout(tick,6e4-u%6e4)};tick();
// the visit receipt: everything is worked out here in the browser, nothing is sent anywhere
const rd=document.querySelector('[data-rdy]'),st=document.querySelector('[data-stay]'),co=document.querySelector('[data-col]'),rw=document.querySelector('[data-rw]');
const ready=()=>setTimeout(()=>{if(rd.dataset.rdy)return;const s=(performance.getEntriesByType('navigation')[0]?.loadEventEnd||0)/1000;rd.textContent=s>0?Math.max(.1,s).toFixed(1)+' s':'a moment'},60);document.readyState==='complete'?ready():addEventListener('load',ready);
let t0=Date.now()-performance.now();try{t0=+sessionStorage.kjv||t0;sessionStorage.kjv=t0}catch{}
const stay=v=>{const s=v>=0?v:Math.max(0,(Date.now()-t0)/1000|0),p=n=>String(n).padStart(2,'0'),m=s/60|0;st.textContent=rw.textContent=m<60?m+':'+p(s%60):(m/60|0)+':'+p(m%60)+':'+p(s%60)};stay();let sid=0;new IntersectionObserver(e=>{clearInterval(sid);if(e.at(-1).isIntersecting){stay();sid=setInterval(()=>rid||stay(),1000)}}).observe(st.closest('footer'));
// Rewind: the visit timer runs back to 0:00, the page follows it up, then the visit starts again. The page can be stopped at any time
let rid=0;const rb=rw.parentElement,stop=()=>{if(!rid)return;cancelAnimationFrame(rid);rid=0;rb.classList.remove('go');['wheel','touchstart','keydown'].forEach(k=>removeEventListener(k,stop))};
rb.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||matchMedia('(prefers-reduced-motion:reduce)').matches)return;e.preventDefault();if(rid)return;const y=scrollY,s=(Date.now()-t0)/1000,a=performance.now(),D=Math.min(1500,800+y/12),key=!e.detail;rb.classList.add('go');
const f=n=>{const t=Math.min(1,Math.max(0,(n-a-450)/D)),u=t<.5?4*t*t*t:1-(2-2*t)**3/2;scrollTo({top:y*(1-u),behavior:'instant'});stay(Math.round(s*(1-Math.min(1,Math.max(0,(n-a)/750)))));if(t<1)rid=requestAnimationFrame(f);else{stop();t0=Date.now();try{sessionStorage.kjv=t0}catch{}stay();if(key)document.querySelector('.bar a').focus({preventScroll:true})}};rid=requestAnimationFrame(f);
['wheel','touchstart','keydown'].forEach(k=>addEventListener(k,stop,{passive:true}))});
let own=0;try{own=sessionStorage.kjo}catch{}
const nm=()=>{co.textContent=document.querySelector('.pal [aria-pressed=true]')?.getAttribute('aria-label')||'Turquoise';co.previousElementSibling.textContent=own||R.dataset.c?'You picked':'Your colour'};nm();new MutationObserver(()=>setTimeout(nm)).observe(R,{attributes:true,attributeFilter:['data-c']});
document.querySelector('.pal').addEventListener('click',e=>{if(e.target.closest('button')){own=1;try{sessionStorage.kjo=1}catch{}nm()}});}
{const c=document.querySelector('[data-brk]'),o=new IntersectionObserver(e=>{if(!e.at(-1).isIntersecting)return;o.disconnect();const s=document.createElement('script');s.src=DIR+'break.js'+VER;document.head.append(s)},{rootMargin:'500px'});o.observe(c)}
// years and websites: blocks light up while the number counts, once, when the tile comes into view
$('.yrs,.cnt').forEach(w=>{const B=[...w.children],b=w.parentElement.querySelector('.v b'),end=b.textContent,step=w.matches('.yrs')?100:30;
if(w.matches('.yrs')){const h=w.parentElement.querySelector('[data-yr]'),t=h.textContent;B.forEach((e,k)=>e.addEventListener('pointerenter',()=>h.textContent=`Year ${k+1} of ${B.length}`));w.addEventListener('pointerleave',()=>h.textContent=t)}
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
B.forEach(e=>e.classList.add('off'));const run=()=>{const t0=performance.now()+150;b.style.minWidth=b.offsetWidth+'px';const tick=now=>{const n=Math.max(0,Math.min(B.length,Math.floor((now-t0)/step)+1));B.forEach((e,k)=>k<n&&e.classList.remove('off'));b.textContent=n===B.length?end:n;if(n<B.length)requestAnimationFrame(tick);else b.style.minWidth=''};requestAnimationFrame(tick)};
const io=new IntersectionObserver(l=>{if(!l.at(-1).isIntersecting)return;io.disconnect();if(!R.classList.contains('intro'))return run();const m=new MutationObserver(()=>{if(!R.classList.contains('intro')){m.disconnect();run()}});m.observe(R,{attributes:true})},{threshold:.6});io.observe(w)});
// headline: "I build websites" stays, the words after it change like code being typed. Screen readers and search engines keep the first line
const tn=document.querySelector('.turn');if(tn&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const L=[tn.textContent,'that open fast.','that Google can find.','that work on any phone.'],s=document.createElement('span'),d=document.createElement('span');s.className='sr';s.textContent=L[0];d.className='dec';d.setAttribute('aria-hidden','true');d.textContent=L[0];tn.replaceChildren(s,d);let n=0,rest=0;
const type=w=>{d.textContent=w;const g=document.createRange(),f=d.firstChild,I=[];let c=0;const W=w.split(' ').map(x=>{const e=document.createElement('span');e.className='w';for(const ch of x){g.setStart(f,c);g.setEnd(f,++c);const i=document.createElement('i'),z=g.getBoundingClientRect().width;i.style.width=z+'px';I.push([i,ch,z<9?'1/[]{}':'01<>/{}[]#+=*']);e.append(i)}c++;return e});
d.replaceChildren(...W.flatMap((e,k)=>k?[' ',e]:[e]));const t0=performance.now();let was=-1;const step=now=>{const k=Math.floor((now-t0)/42);if(k*.8>=I.length){d.textContent=w;return}if(k!==was){was=k;I.forEach(([i,ch,G],m)=>i.textContent=m<k*.8?ch:m<k*.8+7?G[Math.random()*G.length|0]:'\u00a0')}requestAnimationFrame(step)};step(t0)};
setInterval(()=>{if(document.hidden||h.matches('.off,.away')||h.querySelector('.scan:not(.lens)')||document.documentElement.classList.contains('intro')){rest=0;return}if(++rest<(n?9:6))return;rest=0;n=(n+1)%L.length;type(L[n]);const c=h.querySelector('.lens .dec');if(c)c.textContent=L[n]},500)}
// buttons: small squares fill the main ones from left to right, uncovering a second label in its own colours; smaller ones decode their words
const calmB=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pixels=e=>{let f,Q,t=0,to=0,id=0,last;
const paint=now=>{t=Math.max(0,Math.min(1,t+(to?1:-1)*Math.min(50,now-last)/(to?420:300)));last=now;f.style.clipPath=t===1?'none':`path("M0 0${Q.map(q=>q[0]<t?q[1]:'').join('')}")`;id=t===to?0:requestAnimationFrame(paint)};
return v=>{if(!f){f=document.createElement('span');f.className='fill';f.setAttribute('aria-hidden','true');f.append(...[...e.childNodes].map(c=>c.cloneNode(true)));e.append(f)}to=v?1:0;
if(calmB){f.style.clipPath=v?'none':'';return}
if(!t&&v){const W=e.offsetWidth,H=e.offsetHeight,n=Math.round(W/9),m=Math.round(H/9),w=W/n,h=H/m;Q=[];for(let x=0;x<n;x++)for(let y=0;y<m;y++)Q.push([x/n*.62+Math.random()*.36,`M${(x*w).toFixed(1)} ${(y*h).toFixed(1)}h${(w+.4).toFixed(1)}v${(h+.4).toFixed(1)}h-${(w+.4).toFixed(1)}z`])}
if(!id){last=performance.now();id=requestAnimationFrame(paint)}}};
const decode=(e,tx)=>{const w=tx.data.trim(),s=document.createElement('span'),r=document.createElement('span');s.className='sr';s.textContent=w;r.className='dec';r.setAttribute('aria-hidden','true');r.textContent=w;tx.replaceWith(s,r);let busy=0;
return v=>{if(!v||busy||calmB)return;busy=1;const g=document.createRange(),n=r.firstChild,L=[...w].map((c,k)=>{g.setStart(n,k);g.setEnd(n,k+1);const i=document.createElement('i'),z=g.getBoundingClientRect().width;i.style.width=z+'px';i.textContent=c;return[i,c,z<7?'1/[]{}':'01<>/{}[]#+=*']});r.replaceChildren(...L.map(l=>l[0]));
const t0=performance.now();let was=-1;const tick=now=>{const t=(now-t0)/500,k=Math.floor((now-t0)/45);if(t>=1){r.textContent=w;busy=0;return}if(k!==was){was=k;L.forEach(([i,c,G],n)=>i.textContent=c===' '||t>.2+.8*n/L.length?c:G[Math.random()*G.length|0])}requestAnimationFrame(tick)};requestAnimationFrame(tick)}};
$('.btn:not(.pp)').forEach(e=>{const tx=[...e.childNodes].find(c=>c.nodeType===3&&c.data.trim());if(!tx)return;const run=e.matches('.ghost,.line,.soft')?decode(e,tx):pixels(e),hot=v=>{if(e.classList.contains('hot')===v)return;e.classList.toggle('hot',v);run(v)};
e.addEventListener('pointerenter',p=>p.pointerType!=='touch'&&hot(true));e.addEventListener('pointerleave',p=>p.pointerType!=='touch'&&!e.matches(':focus-visible')&&hot(false));
e.addEventListener('focus',()=>e.matches(':focus-visible')&&hot(true));e.addEventListener('blur',()=>hot(false))});
// the four projects on computers: the place stays still, the scroll position says which one is shown, and small squares bring the new one in. The page itself scrolls normally
const dk=document.querySelector('.deck');if(dk){const V=$('.dv',dk),K=$('.pks button',dk),bx=dk.querySelector('.dbx'),pin=dk.querySelector('.dpin'),mq=matchMedia('(min-width:1100px) and (min-height:600px) and (prefers-reduced-motion:no-preference)');let at=0,to=0,id=0,job=0,want=0,next=0,wt=0,jump=-1;const STAY=900;
// the distance from the top is the same sum as in style.css; Safari does not give the computed value
const len=()=>(dk.offsetHeight-pin.offsetHeight)/V.length,start=()=>dk.getBoundingClientRect().top+scrollY-Math.max(16,(innerHeight-pin.offsetHeight-78)/2);
const near=i=>[i-1,i+1].forEach(k=>V[k]&&V[k].classList.add('pre'));
const done=()=>{cancelAnimationFrame(id);id=0;V.forEach((v,k)=>{v.classList.toggle('on',k===to);v.classList.remove('nx');v.style.clipPath=''});at=to};
const show=async i=>{if(i===to)return;if(id)done();const back=i<to,me=++job;to=i;K.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));const v=V[i];v.classList.add('pre');near(i);
await Promise.race([v.querySelector('img').decode().catch(()=>0),new Promise(r=>setTimeout(r,600))]);if(me!==job)return;if(i===at)return done();
const w=bx.offsetWidth,h=bx.offsetHeight,s=h/Math.round(h/48),C=[];for(let x=0;x<w;x+=s)for(let y=0;y<h-1;y+=s){const p=x/w;C.push([(back?1-p:p)*.62+Math.random()*.38,`M${x} ${y}h${s+.6}v${s+.6}h${-s-.6}z`])}
v.style.clipPath='inset(100%)';v.classList.add('nx');let t0=0;const f=n=>{t0=t0||n;const t=(n-t0)/520;if(t>=1)return done();v.style.clipPath=`path("M0 0${C.map(c=>c[0]<t?c[1]:'').join('')}")`;id=requestAnimationFrame(f)};id=requestAnimationFrame(f)};
// a fast scroll still passes the projects one by one, each of them stays for a moment; a click on a name goes straight there
const step=()=>{clearTimeout(wt);if(want===to)return;const b=bx.getBoundingClientRect(),w=next-performance.now();if(b.bottom<0||b.top>innerHeight){show(want);return}if(w>0){wt=setTimeout(step,w+10);return}next=performance.now()+STAY;show(to+Math.sign(want-to));if(want!==to)wt=setTimeout(step,STAY+10)};
// the name of the current project fills up with the scroll; when it is full, the next project comes in
const fill=x=>K.forEach((b,k)=>b.style.setProperty('--p',k<want?1:k>want?0:Math.max(0,Math.min(1,(x-k)/(k<K.length-1?1.08:1))).toFixed(3)));
const read=()=>{if(!dk.classList.contains('live')){was=scrollY;return}hold();const x=(scrollY-start())/len();fill(x);const i=Math.max(0,Math.min(V.length-1,Math.floor(x)));if(jump>=0){if(i===jump)jump=-1;return}
// a small margin at each border, so that a tiny movement back and forth does not flip the picture
if(i!==want&&Math.abs(x-(want+.5))<.58)return;want=i;step();fill(x)};
const go=(i,b)=>{jump=want=i;fill(i+.25);clearTimeout(wt);next=0;show(i);clearTimeout(jt);jt=setTimeout(()=>jump=-1,1500);scrollTo({top:start()+len()*(i+.25),behavior:b})};let jt=0;
// a fast swipe or trackpad throw cannot pass a project: until each one has had its moment, the page holds inside its part of the scroll. The picture is still there anyway, so nothing jumps
let wh=0,gs=0,was=scrollY;let ws=0,wa=0,wl=1e9;
// a throw only gets slower, so when the wheel speeds up again it is a new push and may go on to the next project
addEventListener('wheel',e=>{const n=performance.now();if(n-wh>140){gs=ws=n;wa=0;wl=1e9}wh=n;if(n-ws>100){if(wa>wl*1.5+40&&n-gs>300)gs=n;wl=wa;wa=0;ws=n}wa+=Math.abs(e.deltaY)},{passive:true});addEventListener('pointerdown',()=>{wh=0});addEventListener('keydown',()=>{wh=0});
const hold=()=>{const y=scrollY,n=performance.now(),p=was;was=y;if(jump>=0||n-wh>600)return;const a=start(),l=len(),z=a+l*V.length,m=V.length-1;
if(p<a&&y>=a||p>z&&y<=z)next=Math.max(next,n+STAY);const busy=n<next||id||want!==to||gs<next-STAY&&n<next+900,mv=id||want!==to,hi=(to<m?busy:mv)?a+l*(to+1)-2:to<m?a+l*(to+1.3):1e9,lo=(to?busy:mv)?a+l*to+2:to?a+l*(to-.3):-1e9;
const t=y>p&&p<=hi+1&&y>hi?hi:y<p&&p>=lo-1&&y<lo?lo:y;if(t!==y){scrollTo({top:t,behavior:'instant'});was=t}};
const set=()=>{dk.classList.toggle('live',mq.matches);if(mq.matches){job++;to=Math.max(0,Math.min(V.length-1,Math.floor((scrollY-start())/len())));want=to;done();K.forEach((b,k)=>b.setAttribute('aria-pressed',k===to));fill((scrollY-start())/len());new IntersectionObserver((e,o)=>{if(e.at(-1).isIntersecting){o.disconnect();near(to)}},{rootMargin:'200px'}).observe(dk)}else{job++;done()}};
set();mq.addEventListener('change',set);let q=0;addEventListener('scroll',()=>q||(q=requestAnimationFrame(()=>{q=0;read()})),{passive:true});
K.forEach((b,i)=>b.addEventListener('click',()=>go(i,'smooth')));V.forEach((v,i)=>v.addEventListener('focusin',e=>{if(dk.classList.contains('live')&&i!==to&&e.target.matches(':focus-visible'))go(i,'instant')}))}
// the scenes: each project has its own movement (scenes.js), loaded shortly before the section
if(dk&&!matchMedia('(prefers-reduced-motion:reduce)').matches)new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting)return;o.disconnect();const s=document.createElement('script');s.src=DIR+'scenes.js'+VER;document.head.append(s)},{rootMargin:'1100px'}).observe(dk);
// what I can do: each picture plays once as it comes into view, and again when pointed at or tapped
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const ob=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){ob.unobserve(x.target);Promise.all($('img',x.target).map(i=>i.decode().catch(()=>0))).then(()=>x.target.parentNode.play())}}),{threshold:.5});
$('.jobs li').forEach(e=>{let t0=0;e.play=()=>{if(Date.now()-t0<3500)return;t0=Date.now();e.classList.remove('go');e.offsetWidth;e.classList.add('go');const a=e.querySelector('[data-n]'),b=e.querySelector('[data-s]');if(a){const s=performance.now()+800,f=n=>{const t=Math.max(0,Math.min(1,(n-s)/1700)),k=1-(1-t)**3;a.textContent=Math.round(34+64*k);b.textContent=(4.8-3.9*k).toFixed(1);if(t<1)requestAnimationFrame(f)};f(s)}};const again=()=>e.classList.contains('go')&&e.play();ob.observe(e.firstElementChild);e.addEventListener('pointerenter',p=>p.pointerType==='mouse'&&again());e.addEventListener('click',again)})}
// skills: the small website is loaded just before it is needed
const ms=document.querySelector('.ms');if(ms){const o=new IntersectionObserver(e=>{if(!e.at(-1).isIntersecting)return;o.disconnect();const s=document.createElement('script');s.src=DIR+'skills.js'+VER;document.head.append(s)},{rootMargin:'600px'});o.observe(ms)}
// contact form opens the visitor's email app with the message filled in
const f=document.querySelector('form[data-to]');
f&&f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);location.href='mailto:'+f.dataset.to+'?subject='+encodeURIComponent('Website message from '+d.get('name'))+'&body='+encodeURIComponent([d.get('message'),'',d.get('name'),d.get('email')].join('\n'))});
})();

// the year in the footer
document.querySelectorAll('[data-y]').forEach(e=>e.textContent=Math.max(+e.textContent,new Date().getFullYear()));
// visitor counter (GoatCounter: free, no cookies). GC is the account's code; empty means off. Only counts on the real domain, after the page has loaded
const GC='khairuljoroji';if(GC&&/(^|\.)khairuljoroji\.com$/.test(location.hostname))addEventListener('load',()=>{const s=document.createElement('script');s.dataset.goatcounter=`https://${GC}.goatcounter.com/count`;s.src='https://gc.zgo.at/count.js';s.async=true;document.head.append(s)});
