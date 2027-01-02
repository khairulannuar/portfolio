// Good eye: the little websites, and the one thing that goes wrong on each. Every mistake is on something that has
// at least two identical neighbours, so the player can always work it out by comparing.
{const G={cup:'<path d="M14 24h32v16a14 14 0 0 1-14 14h-4a14 14 0 0 1-14-14z"/><path d="M46 28h4a7 7 0 0 1 0 14h-5" fill="none" stroke="currentColor" stroke-width="5"/><path d="M24 8v9M35 8v9" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
bike:'<g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="42" r="10"/><circle cx="49" cy="42" r="10"/><path d="M15 42 25 23h18l6 19M25 23l8 19 10-19M33 42H15M43 23l-2-8h8M20 17h9"/></g>',
book:'<path d="M14 10a4 4 0 0 1 4-4h32v44H19a3 3 0 0 0 0 6h31v4H18a6 6 0 0 1-4-6z"/>',
tooth:'<path d="M20 8c6 0 8 3 12 3s6-3 12-3c8 0 11 7 10 15-1 9-5 11-6 20-1 7-2 13-6 13-5 0-4-16-10-16s-5 16-10 16c-4 0-5-6-6-13-1-9-5-11-6-20C9 15 12 8 20 8z"/>',
leaf:'<path d="M54 8C26 8 10 20 10 38c0 4 1 7 3 10C20 34 30 27 42 22 30 31 20 41 14 56l5 2c2-4 4-7 6-9 20 4 30-14 29-41z"/>',
bed:'<path d="M6 14h6v20h46a0 0 0 0 1 0 0v18h-6v-8H12v8H6z"/><circle cx="21" cy="26" r="6"/><path d="M30 20h18a10 10 0 0 1 10 10v2H30z"/>',
film:'<path d="M8 26h48v26a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z"/><path d="m8 22-2-9 47-8 2 9z"/>',
cloud:'<path d="M20 50a13 13 0 0 1-2-26 17 17 0 0 1 32-2 14 14 0 0 1-2 28z"/>',
bell:'<path d="M6 22h6v20H6zM14 16h7v32h-7zM43 16h7v32h-7zM52 22h6v20h-6zM21 29h22v6H21z"/>',
mat:'<path d="M32 6a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM27 21h10l3 15 14 9-3 5-15-6h-8l-15 6-3-5 14-9z"/>'};
// ly: layout. c: page, card, picture, button, button text, words
const W=[
{n:'Kopi Corner',ly:'cards',ic:'cup',f:'d',c:['#f6e7cf','#fffaf1','#e8b04b','#5a2a17','#fff','#2c150b'],m:['Menu','Orders','Find us'],h:'Kopi, kaya and a good chair',p:'Open every morning from seven.',b:'Order',i:[['Kopi O','RM 2.80'],['Teh tarik','RM 3.20'],['Limau ais','RM 3.50'],['Kaya toast','RM 4.90']]},
{n:'Pedal',ly:'cards',ic:'bike',f:'t',c:['#dff0ff','#ffffff','#ffd23d','#0b3bd6','#fff','#071b4d'],m:['Bikes','Repairs','Rentals'],h:'Ride one home today',p:'Helmet and bell included.',b:'Reserve',i:[['City bike','RM 890'],['Road bike','RM 2,450'],['Trail bike','RM 1,980'],['Kids bike','RM 420']]},
{n:'Paper Street',ly:'grid',ic:'book',f:'s',c:['#f3d9d3','#fff7f4','#c8402f','#2a1512','#fff','#2a1512'],m:['Books','Events','Gifts'],h:'New on the shelf',p:'Six good reads, picked by our staff.',k:['All','Fiction','Travel','Cooking'],i:[['Slow boats'],['Night market'],['Salt and lime'],['The long way'],['Rain season'],['Small rooms']]},
{n:'Bright Dental',ly:'list',ic:'tooth',f:'t',c:['#d9f3ee','#ffffff','#8fdccd','#075e54','#fff','#06302b'],m:['Services','Dentists','Contact'],h:'Book your visit',p:'Pick a time that suits you.',b:'Book',i:[['Check-up','30 minutes'],['Cleaning','45 minutes'],['Whitening','60 minutes'],['Braces advice','20 minutes']]},
{n:'Leaf and Pot',ly:'grid',ic:'leaf',f:'d',c:['#1f3d2b','#2c5440','#a6d86a','#f2f7d9','#1f3d2b','#f2f7d9'],m:['Plants','Pots','Care'],h:'Hard to kill, easy to love',p:'Plants for dark corners and busy people.',k:['All','Small','Tall','Hanging'],i:[['Pothos'],['Snake plant'],['Monstera'],['Peace lily'],['Rubber fig'],['Aloe vera']]},
{n:'Hotel Selat',ly:'cards',ic:'bed',f:'s',c:['#12314a','#f7efe2','#e98a5b','#12314a','#fff','#f7efe2','#12314a'],m:['Rooms','Dining','Spa'],h:'Wake up by the sea',p:'Breakfast is on us.',b:'See room',i:[['Garden room','RM 320'],['Sea view','RM 480'],['Family room','RM 560'],['Top floor','RM 790']]},
{n:'Wayang',ly:'list',ic:'film',f:'d',c:['#2a0f3d','#40195b','#ff6b9d','#ffd94a','#2a0f3d','#fff'],m:['Films','Snacks','Tickets'],h:'Showing tonight',p:'Two halls and very fresh popcorn.',b:'Tickets',i:[['Lost in Ipoh','7:10 PM'],['Quiet boat','7:45 PM'],['Robot uncle','8:30 PM'],['Last bus','9:15 PM']]},
{n:'Nimbus',ly:'plans',ic:'cloud',f:'t',c:['#e7e3ff','#ffffff','#b9adff','#3a1fd1','#fff','#170a57'],m:['Product','Pricing','Help'],h:'Room for every file',p:'Change or cancel whenever you like.',b:'Choose',i:[['Small','RM 9'],['Medium','RM 19'],['Large','RM 39']],q:['Photos','Music','Videos','Notes']},
{n:'Iron Yard',ly:'plans',ic:'bell',f:'d',c:['#ffdd33','#16161a','#e8452c','#ffffff','#16161a','#16161a','#fff'],m:['Gym','Coaches','Classes'],h:'Lift something heavy',p:'First visit free. Bring a towel.',b:'Join',i:[['Day','RM 25'],['Month','RM 140'],['Year','RM 990']],q:['Weights','Boxing','Rowing','Sauna']},
{n:'Still',ly:'list',ic:'mat',f:'s',c:['#ffd9c2','#fff4ec','#ff9a6b','#a3321b','#fff','#43160b'],m:['Classes','Teachers','Prices'],h:'Breathe out',p:'Classes for stiff backs, all week.',b:'Join',i:[['Morning flow','8:00 AM'],['Slow stretch','12:30 PM'],['Strong core','6:15 PM'],['Evening rest','8:00 PM']]}];
const pic=(w,g='pic')=>`<span class="y-pic" data-g="${g}"><svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">${G[w.ic]}</svg></span>`,a=(t,c,g,x)=>`<${t} class="${c}" data-g="${g}">${x}</${t}>`;
const draw=w=>{const t=x=>a('b','y-t','title',x),s=x=>a('span','y-s',w.ly==='list'?'time':'price',x),b=w.b?a('span','y-b','btn',w.b):'';
const body=w.ly==='cards'?`<div class="y-cards">${w.i.map(([x,y])=>`<div class="y-c" data-g="card">${pic(w)}${t(x)}${s(y)}${b}</div>`).join('')}</div>`
:w.ly==='list'?`<div class="y-list">${w.i.map(([x,y])=>`<div class="y-c" data-g="card">${pic(w)}<div>${t(x)}${s(y)}</div>${b}</div>`).join('')}</div>`
:w.ly==='grid'?`<div class="y-chips">${w.k.map(x=>a('span','y-k','chip',x)).join('')}</div><div class="y-grid">${w.i.map(([x])=>`<div class="y-i">${pic(w)}${t(x)}</div>`).join('')}</div>`
:`<div class="y-plans">${w.i.map(([x,y])=>`<div class="y-c" data-g="card">${pic(w)}${t(x)}${s(y)}${b}</div>`).join('')}</div><div class="y-chips">${w.q.map(x=>a('span','y-k','chip',x)).join('')}</div>`;
const v=w.c;return`<div class="y y-l${w.ly} y-f${w.f}" style="--b:${v[0]};--c:${v[1]};--p:${v[2]};--a:${v[3]};--o:${v[4]};--t:${v[5]};--u:${v[6]||v[5]}"><div class="y-nav">${a('b','y-lo','x',w.n)}<div>${w.m.map(x=>a('span','y-n','nav',x)).join('')}</div></div><div class="y-he">${a('b','y-h','x',w.h)}${a('span','y-p','x',w.p)}</div>${body}</div>`};
// what can go wrong with each thing
const K={card:['low','side','tint','round','tilt'],btn:['low','side','tint','round','tilt','big','thin','word','case'],title:['side','thin','big','word','faint'],price:['side','thin','big','faint'],time:['side','thin','big','faint'],nav:['low','thin','big','word','faint'],pic:['tint','round','tilt','flip','icon'],chip:['low','tint','round','tilt','big','word']};
const N={card:'card',btn:'button',title:'name',price:'price',time:'time',nav:'menu link',pic:'picture',chip:'label'};
const R=n=>Math.random()*n|0,any=l=>l[R(l.length)],mix=(a,b,t)=>a+(b-a)*t;
// how different two colours look (OKLab distance), so that a wrong colour is as easy to see on a pale card as on a dark button
const lab=c=>{const[r,g,b]=c.map(v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4),l=Math.cbrt(.4122*r+.5363*g+.0515*b),m=Math.cbrt(.2119*r+.6807*g+.1074*b),s=Math.cbrt(.0883*r+.2817*g+.63*b);return[.2105*l+.7936*m-.0041*s,1.978*l-2.4286*m+.4506*s,.0259*l+.7828*m-.8087*s]},gap=(a,b)=>Math.hypot(...lab(a).map((v,i)=>v-lab(b)[i]));
// t runs from 0 (easy to see) to 1 (hard) and a little past it in the last stages; colours stop at 1 so that they can always be seen
const B={low:(e,t)=>{const n=Math.round(mix(10,5,t)),up=R(2);e.style.translate=`0 ${up?-n:n}px`;return`${n}px too ${up?'high':'low'}`},
side:(e,t,g)=>{const n=Math.round(mix(g==='btn'||g==='card'?11:14,g==='card'?5:6,t)),l=g==='btn'&&R(2);e.style.translate=`${l?-n:n}px 0`;return`${n}px too far ${l?'left':'right'}`},
tint:(e,t)=>{const a=getComputedStyle(e).backgroundColor.match(/[\d.]+/g).slice(0,3).map(Number),d=a[0]*.3+a[1]*.59+a[2]*.11>105,far=mix(.24,.13,Math.min(1,t));let n=0,c=a;while(n<.8&&gap(a,c)<far){n+=.01;c=a.map(v=>Math.round(mix(v,d?0:255,n)))}e.style.backgroundColor=`rgb(${c})`;return d?'A darker colour':'A lighter colour'},
round:(e,t)=>{const c=parseFloat(getComputedStyle(e).borderTopLeftRadius),n=Math.round(mix(0,c*.2,t));e.style.borderRadius=n+'px';return n?'Sharper corners':'Square corners'},
tilt:(e,t,g)=>{const s=g==='card'?.55:1,n=mix(6,2.6,t)*s*(R(2)?1:-1);e.style.rotate=n.toFixed(1)+'deg';return`Tilted by ${Math.abs(n).toFixed(1)} degrees`},
big:(e,t)=>{const n=1+mix(.32,.18,t),s=parseFloat(getComputedStyle(e).fontSize);e.style.fontSize=(s*n).toFixed(1)+'px';e.style.lineHeight=getComputedStyle(e.parentElement.querySelector(`[data-g=${e.dataset.g}]`)).lineHeight;return`Words ${Math.round(n*100-100)}% too big`},
thin:(e,t)=>{const h=+getComputedStyle(e).fontWeight>=600;e.style.fontWeight=h?Math.round(400):650;return h?'Thinner words':'Bolder words'},
faint:(e,t)=>{e.style.opacity=mix(.28,.45,Math.min(1,t)).toFixed(2);return'Paler words'},
flip:e=>{e.firstChild.style.scale='-1 1';return'The picture faces the wrong way'},
icon:(e,t)=>{const n=mix(.36,.22,t);e.firstChild.style.scale=(1-n).toFixed(2);return'The picture is too small'},
case:e=>{e.textContent=e.textContent[0].toLowerCase()+e.textContent.slice(1);return'No capital letter'},
word:e=>{const s=e.textContent,o=[];for(let i=1;i<s.length-1;i++)if(/[a-z]/.test(s[i])&&/[a-z]/.test(s[i+1])&&s[i]!==s[i+1])o.push(i);const i=any(o);e.textContent=s.slice(0,i)+s[i+1]+s[i]+s.slice(i+2);return`Should be “${s}”`}};
const can=(w,g,k)=>!(k==='flip'&&/tooth|cloud|bell|mat/.test(w.ic))&&!(k==='side'&&w.ly!=='list'&&/title|price/.test(g)&&w.ly==='plans')&&!(k==='side'&&g==='card'&&w.ly!=='list');
// every possible mistake on one website
window.eyeAll=s=>{const w=W[s],d=document.createElement('div');d.innerHTML=draw(w);return[...new Set([...d.querySelectorAll('[data-g]')].map(e=>e.dataset.g))].filter(g=>K[g]).flatMap(g=>K[g].filter(k=>can(w,g,k)).map(k=>[g,k]))};
window.eyeCount=W.length;
// draws website s in box with one mistake; returns the wrong element, what it is, and a way to put it right
window.eyeMake=(box,s,[g,k],t)=>{const w=W[s];box.innerHTML=draw(w);const l=[...box.querySelectorAll(`[data-g=${g}]`)],e=any(l),was=e.textContent;for(const x of box.querySelectorAll('[data-g]')){x.tabIndex=0;x.setAttribute('role','button')}
const why=B[k](e,t,g);return{el:e,why,what:N[g],site:w.n,g,k,fix(){e.style.cssText='';if(e.firstElementChild)e.firstElementChild.style.cssText='';if(k==='word'||k==='case')e.textContent=was}}}}
