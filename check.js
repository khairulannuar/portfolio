// Website checker. Sends the link to Google's PageSpeed service and explains the answer in plain words.
// The key is public on purpose: Google only accepts it from khairuljoroji.com and only for this service.
const KEY='AIzaSyAB73-geoqJVGtJHdCqnOJWrjLXVzMNIX8';
{const $=s=>document.querySelector(s),R=document.documentElement,main=$('main'),f=$('#cf'),u=$('#link'),err=$('#err'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,
API='https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed',LIMIT=120000;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const word=n=>n==null?'Not measured':n>=90?'Good':n>=50?'Could be better':'Needs work';
const secs=n=>{const s=(n/1000).toFixed(1).replace(/\.0$/,'');return s+(s==='1'?' second':' seconds')};
// 1. choose what to fix first
const strip=t=>String(t||'').replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/`/g,'').replace(/\s*Learn (more|how)[^.]*\.?\s*$/,'').trim();
const failed=a=>a&&typeof a.score==='number'&&a.score<.9&&!/informative|notApplicable|manual|error/i.test(a.scoreDisplayMode||'');
const proof=a=>{const l=Array.isArray(a.details?.items)?a.details.items:a.details?.items?.source?[a.details.items]:[];return l.map(i=>(i.node||i.source)?.snippet||i.url||i.href||(typeof i.source==='string'?i.source:'')).filter(Boolean).slice(0,3).map(s=>s.length>150?s.slice(0,150)+'…':s)};
const choose=r=>{const seen={},all=[];for(const [k,c] of Object.entries(r.categories||{})){if(k==='performance'&&c.score>=.9)continue;for(const ref of c.auditRefs||[]){const a=r.audits?.[ref.id];if(seen[ref.id]||!failed(a)||k==='performance'&&(ref.group==='metrics'||!FIX[ref.id]))continue;seen[ref.id]=1;
const x=FIX[ref.id],say=v=>typeof v==='function'?v(a):v,area=x?x[0]:k==='seo'?'SEO':'Accessibility';let p=x?x[1]:k==='seo'?25:10+(ref.weight||0);
// a speed problem counts for more when fixing it saves more time. Caching only helps on the next visit, so its savings are ignored
if(k==='performance'&&ref.id!=='cache-insight'){const m=a.metricSavings||{},ms=(m.LCP||0)+(m.FCP||0)+(m.TBT||0);p+=Math.min(25,ms/100);if(ref.id==='image-delivery-insight'&&(a.details?.debugData?.wastedBytes??1e9)<5e4)continue;if(!ms&&!(m.CLS>.05)&&/image-delivery|render-block|unused|document-lat/.test(ref.id))p-=35}
all.push({p,id:ref.id,area,title:x?x[2]:strip(a.title),plain:x?[['What is wrong',say(x[3])],['Why it matters',x[4]],['What to do',x[5]]]:[['What Google says',strip(a.description)]],dev:x?x[6]:strip(a.description),proof:proof(a)})}}
all.sort((a,b)=>b.p-a.p);// at most two from one area, and every area that scores below 90 gets a place, so the list matches the scores
const n={},out=[],low={performance:'Speed',seo:'SEO',accessibility:'Accessibility'};for(const [k,name] of Object.entries(low))if(r.categories?.[k]?.score<.9){const x=all.find(x=>x.area===name);if(x){out.push(x);n[name]=1}}
for(const x of all){if(out.length>=3)break;if(out.includes(x)||(n[x.area]||0)>=2)continue;n[x.area]=(n[x.area]||0)+1;out.push(x)}return out.sort((a,b)=>b.p-a.p)};
// 2. sum it up in one line
const verdict=(s,h,seo,a,lcp)=>{const t=lcp?`On a typical phone, the main content takes about ${secs(lcp)} to appear. `:'',g=n=>n>=90;
if(h)return[g(s)?'Fast, but hidden from Google':'Hidden from Google',t+'A setting asks search engines to leave this page out of their results.'];
if([s,seo,a].some(n=>n==null))return['Only part of it could be tested',t+'Google couldn’t measure everything this time. A second try often works.'];
if(g(s)&&g(seo)&&g(a))return['In great shape',t+'Google can read it, and the automatic accessibility checks went well.'];
if(s<50)return g(seo)?['Clear to Google, slow to open',t+'Google can read this page well, but people have to wait for it.']:['Slow to open, unclear to Google',t+'Google is also missing some basic information about the page.'];
if(!g(s))return g(seo)?['Good, but it could open faster',t+'Google can read this page well.']:['A fair start, with work to do',t+'Google is also missing some basic information about the page.'];
if(!g(seo))return['Fast, but unclear to Google',t+'Google is missing some basic information about the page.'];
return['Fast, but not easy for everyone',t+'Some visitors will find parts of it hard to read or use.']};
// 3. show it
let cur,plain=true,run=0,ctl,last='';
const fixes=()=>{$('#fixes').replaceChildren(...cur.fix.map(x=>{const li=el('li','tile'),a=el('div'),d=el('dl');a.append(el('p','ty',x.area),el('h3','h3',x.title));
(plain?x.plain:[['For your developer',x.dev],['Google’s name for it',x.id]]).forEach(([t,v])=>{const w=el('div');w.append(el('dt','',t),el('dd','',v));d.append(w)});
if(!plain&&x.proof.length){const w=el('div');w.append(el('dt','','Found on the page'),...x.proof.map(p=>{const q=el('dd');q.append(el('code','',p));return q}));d.append(w)}li.append(a,d);return li}));
document.querySelectorAll('.seg button').forEach((b,i)=>b.setAttribute('aria-pressed',i===(plain?0:1)))};
const show=(r,url)=>{const c=r.categories||{},n=['performance','seo','accessibility'].map(k=>typeof c[k]?.score==='number'?Math.round(c[k].score*100):null),lcp=r.audits?.['largest-contentful-paint']?.numericValue;
const v=verdict(n[0],failed(r.audits?.['is-crawlable']),n[1],n[2],lcp);cur={fix:choose(r),n,url};
let shown=url;try{const q=new URL(r.finalDisplayedUrl||url);shown=q.hostname.replace(/^www\./,'')+(q.pathname==='/'?'':q.pathname)}catch{}cur.name=shown;$('#who').textContent=shown;$('#vh').textContent=v[0];$('#vs').textContent=v[1];
n.forEach((x,i)=>{const b=$('#s'+i);b.querySelector('b').textContent=x??'–';b.querySelector('span').textContent=word(x);b.querySelector('.bl').replaceChildren(...Array.from({length:20},(_,k)=>el('i',k<Math.round((x||0)/5)?'on':'')))});
// Google's pictures come from its own fast connection, so they show the order and not the waiting time
let fr=(r.audits?.['screenshot-thumbnails']?.details?.items||[]).map(i=>i.data).filter((d,i,l)=>/^data:image\/(jpeg|png|webp);base64,/.test(d)&&d!==l[i-1]);if(fr.length>6)fr=Array.from({length:6},(_,i)=>fr[Math.round(i*(fr.length-1)/5)]);
$('.flm').hidden=fr.length<2;$('#frames').replaceChildren(...fr.map((d,i)=>{const li=el('li'),p=el('div','ph'),im=el('img');im.src=d;im.alt=`Step ${i+1} of ${fr.length} while the page loads`;p.append(im);li.append(p,el('span','',i?i===fr.length-1?'Finished':'':'First'));return li}));
const good=cur.fix.length;$('#fh').textContent=['Nothing urgent to fix','One thing to fix first','Two things to fix first','Three things to fix first'][good];$('.seg').hidden=$('#copy').hidden=!good;$('#none').hidden=!!good;
$('#full').href='https://pagespeed.web.dev/analysis?form_factor=mobile&url='+encodeURIComponent(url);plain=true;fixes();$('#copied').textContent='';main.className='done';scrollTo({top:0,behavior:'instant'});$('#vh').focus({preventScroll:true})};
const home=msg=>{run++;ctl?.abort();main.className='';err.textContent=msg||'';scrollTo({top:0,behavior:'instant'});u.focus({preventScroll:true})};
// 4. ask Google
const why=(st,b)=>{const m=JSON.stringify(b?.error||b||'');if(st===429||/RESOURCE_EXHAUSTED|rateLimit|quota/i.test(m))return'Too many checks right now. Please try again later.';
if(/API.?key|PERMISSION_DENIED|SERVICE_DISABLED|referer/i.test(m)||st===403)return'The checker isn’t working at the moment. Please try again another day.';
if(/DNS_FAILURE|ERR_NAME_NOT_RESOLVED/.test(m))return'Google couldn’t find that website. Check the spelling of the link.';
if(/NOT_HTML/.test(m))return'That link opens a file, not a web page. Try the page it is on.';
if(/INSECURE_DOCUMENT_REQUEST|CERT/.test(m))return'That website has a problem with its security certificate, so Google couldn’t open it.';
if(/DOCUMENT_REQUEST|INVALID_URL|unable to process/i.test(m))return'Google couldn’t open that page. Check the spelling. If it’s right, the page may be down or blocking the test.';
return'Google couldn’t finish the test. It often works on a second try.'};
const SAY=[[0,'Google is opening the page as if on a phone'],[8,'It measures the speed, then checks SEO and accessibility'],[22,'Larger pages take longer. Most checks finish within a minute'],[50,'Still going. This page is taking a while']];
const start=async url=>{last=url;main.className='busy';$('#wu').textContent=new URL(url).hostname;scrollTo({top:0,behavior:'instant'});const me=++run,t0=performance.now();let k=-1,late=0;ctl=new AbortController;const my=ctl;$('#stop').focus({preventScroll:true});
const tick=()=>{if(me!==run)return;const t=(performance.now()-t0)/1000|0;$('#sec').textContent=t+' s';const i=SAY.findLastIndex?SAY.findLastIndex(x=>x[0]<=t):SAY.filter(x=>x[0]<=t).length-1;if(i!==k){k=i;$('#now').textContent=SAY[i][1]}if(t*1000>=LIMIT){late=1;my.abort();return}setTimeout(tick,250)};tick();
try{if(!KEY||false)throw{say:'The checker isn’t switched on yet.'};
const q=new URLSearchParams({url,strategy:'MOBILE',locale:'en',key:KEY,fields:'lighthouseResult(finalDisplayedUrl,runtimeError,categories,audits)'});['PERFORMANCE','SEO','ACCESSIBILITY'].forEach(c=>q.append('category',c));
const res=await fetch(API+'?'+q,{signal:my.signal}),b=await res.json().catch(()=>null);if(me!==run)return;const lr=b?.lighthouseResult,re=lr?.runtimeError;
if(!res.ok||!lr||re?.code&&re.code!=='NO_ERROR')throw{say:why(res.status,re||b)};run++;show(lr,url)}
catch(e){if(me!==run)return;home(e.say||(late?'This page took too long to test. Please try again later.':navigator.onLine===false?'You seem to be offline. Check your connection and try again.':'The check didn’t go through. Please try again.'))}};
const read=v=>{v=v.trim();if(!v)return{e:'Paste a website link first, for example example.com'};let h;try{h=new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(v)?v:'https://'+v)}catch{}
if(!h||/\s/.test(v)||!/^https?:$/.test(h.protocol)||h.username||!/^[^.]+(\.[^.]+)+$/.test(h.hostname))return{e:'That doesn’t look like a website link. Try something like example.com'};
if(/^[\d.]+$/.test(h.hostname)||/\.(local|localhost|internal|test|example|invalid)$/i.test(h.hostname))return{e:'Google can only test public websites.'};h.hash='';return{url:h.href}};
f.addEventListener('submit',e=>{e.preventDefault();const r=read(u.value);if(r.e){err.textContent=r.e;u.setAttribute('aria-invalid','true');u.focus();return}err.textContent='';u.removeAttribute('aria-invalid');start(r.url)});
u.addEventListener('input',()=>{err.textContent='';u.removeAttribute('aria-invalid')});
document.querySelectorAll('[data-try]').forEach(b=>b.addEventListener('click',()=>{u.value=b.dataset.try;f.requestSubmit()}));$('#stop').addEventListener('click',()=>home());document.querySelectorAll('.again').forEach(b=>b.addEventListener('click',()=>{u.value='';home()}));
document.querySelectorAll('.seg button').forEach((b,i)=>b.addEventListener('click',()=>{plain=!i;fixes()}));
if(location.href.endsWith('?'))history.replaceState(null,'',location.pathname);
// a link handed over from the home page starts at once
try{const v=sessionStorage.kjl;sessionStorage.removeItem('kjl');if(v){u.value=v;f.requestSubmit()}}catch{}
$('#copy').addEventListener('click',async()=>{const t=`${cur.name}\nSpeed ${cur.n[0]??'not measured'}, SEO ${cur.n[1]??'not measured'}, Accessibility ${cur.n[2]??'not measured'}\n\n`+cur.fix.map((x,i)=>`${i+1}. ${x.title} (${x.area})\n${x.plain.map(p=>p[1]).join(' ')}\nDeveloper: ${x.id}. ${x.dev}${x.proof.length?'\nFound: '+x.proof.join('\n       '):''}`).join('\n\n');let ok=1;try{await navigator.clipboard.writeText(t)}catch{ok=0}$('#copied').textContent=ok?'Copied. Paste it into an email or chat.':'Your browser blocked copying here.'});
// the scanner: squares draw a simple web page, and a line passes over it and lights up what it reads
const c=$('.eye canvas'),g=c.getContext('2d'),P=(x,y)=>y<.07?(x<.24||x>.62&&(x*22|0)%3?1:0):y>.12&&y<.5?(((x-.72)**2+(y-.22)**2*1.6<.006)||y>.5-.26*Math.max(0,1-Math.abs(x-.34)*2.6)||y>.5-.17*Math.max(0,1-Math.abs(x-.74)*3.4)?1:.45):y>.55&&y<.62?(x<.82?1:0):y>.66&&y<.69?(x<.95?.6:0):y>.72&&y<.75?(x<.7?.6:0):y>.82&&y<.92?(x<.36?1:0):0;
let W,H,q=0,seen=1;const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);draw(performance.now())};
const draw=now=>{if(!W||!H)return;g.clearRect(0,0,W,H);const busy=main.className==='busy',sm=W>H*1.3,ph=H*(sm?.86:.84),pw=sm?Math.min(W-40,ph*2.2):Math.min(W*.8,ph*.66),n=sm?44:26,s=pw/n,rows=ph/s|0,x0=(W-pw)/2,y0=(H-rows*s)/2,p=calm?.55:(now/(busy?1700:5200))%1,L=p*1.3-.15,acc=getComputedStyle(R).getPropertyValue('--acc').trim();
for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const v=P((i+.5)/n,(j+.5)/rows);if(!v)continue;const d=L-(j+.5)/rows+((i*7+j*13)%5-2)*.012,hit=d>0&&d<.22;g.globalAlpha=busy?(hit?1:v*.28):(hit?1:v*.8);g.fillStyle=busy?acc:hit?'#fff':'#0f0f10';g.fillRect(x0+i*s+.75,y0+j*s+.75,s-1.5,s-1.5)}
g.globalAlpha=1;const y=y0+L*rows*s;if(y>y0-8&&y<y0+rows*s+8){g.fillStyle=busy?acc:'#0f0f10';g.fillRect(x0-14,y,pw+28,3)}};
const loop=now=>{draw(now);q=seen&&!calm?requestAnimationFrame(loop):0};new ResizeObserver(size).observe(c);new IntersectionObserver(l=>{seen=l.at(-1).isIntersecting;if(seen&&!q)q=requestAnimationFrame(loop)}).observe(c);new MutationObserver(()=>draw(performance.now())).observe(main,{attributes:true,attributeFilter:['class']});
}
