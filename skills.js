// "What I work with": pick a skill and this small website, drawn in code, shows what it does. Loaded only near the section
(()=>{
const box=document.querySelector('.ms');if(!box)return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mouse=matchMedia('(hover:hover)').matches;
const css=document.createElement('style');css.textContent=`
.mw{color:#121315;font-weight:500;line-height:1.4;font-family:Text,Arial,sans-serif}
.mw *{box-sizing:border-box}
.br{position:relative;z-index:3;display:flex;align-items:center;gap:.5em;height:2.7em;padding:0 .9em;background:#2b2d31;color:#e4e5e7}
.br>i{flex:none;width:.65em;height:.65em;border-radius:50%;background:#5a5d63}
.ad{display:flex;align-items:center;gap:.45em;margin-left:.4em;padding:.15em .9em;border-radius:.5em;background:#191a1c;white-space:nowrap;overflow:hidden}
.ad u{display:none;width:.55em;height:.55em;border-radius:50%;background:var(--acc)}.live .ad u{display:block}
.mv{position:absolute;inset:2.7em 0 0;overflow:hidden;background:#f5f5f2;transition:background .5s}
.pg{position:absolute;inset:0;padding:1em 1.3em;display:grid;gap:1em;align-content:start;transition:transform .6s var(--e)}
.pg>*,.pg .cd,.pg .im,.mt,.ct{transition:opacity .4s,transform .5s var(--e),background .5s,border-color .5s,border-radius .5s,color .5s}
.nv{position:relative;display:flex;align-items:center;gap:.8em}.nv i{width:2.4em;height:.45em;border-radius:1em;background:#c9cac6}.nv i:first-child{width:1.5em;height:1.5em;margin-right:auto;border-radius:.4em;background:#121315}
.hr{display:flex;flex-wrap:wrap;gap:1em 1.4em;align-items:center}.mx{position:relative;flex:1 1 13em;display:grid;gap:.55em;justify-items:start}
.mt{position:relative;font:400 2.1em/1 Display,Impact,sans-serif;min-height:1em;letter-spacing:-.01em}
.ml{width:92%;height:.45em;border-radius:1em;background:#c9cac6}.ml+.ml{width:66%}
.ct{margin-top:.3em;padding:.3em .9em;border-radius:.5em;background:#121315;color:#fff}
.im{position:relative;flex:1 1 11em;height:8.4em;border-radius:1em;background:radial-gradient(circle at 70% 30%,var(--g1),var(--acc) 45%,var(--g3))}
.im::before{content:"";position:absolute;left:50%;top:50%;width:3.6em;height:3.6em;margin:-1.8em;border-radius:50%;background:#121315;transition:inherit}
.cs{position:relative;display:grid;grid-template-columns:repeat(auto-fit,minmax(8.4em,1fr));gap:.8em}
.cd{height:var(--ch);padding:.6em;border-radius:.8em;background:#fff;box-shadow:0 0 0 1px #0000001a}.cd::before{content:"";display:block;height:calc(var(--ch) - 3.4em);border-radius:.45em;background:var(--acc);transition:inherit}.cd::after{content:"";display:block;width:70%;height:.45em;margin-top:.8em;border-radius:1em;background:#c9cac6}
.cd.x{display:none}
[data-l]{outline:.12em dashed #121315;outline-offset:.25em}[data-l]::before{z-index:1}
.pg [data-l]>s{position:absolute;z-index:2;left:-.3em;top:-.75em;padding:0 .5em;border-radius:.35em;background:#121315;color:var(--acc);font:600 1rem/1.5 ui-monospace,Menlo,monospace;font-size:12px;text-decoration:none;white-space:nowrap;letter-spacing:0;animation:pop .35s both}.pg .nv>s{left:4em;top:0}.pg .mt>s,.pg .mx>s{top:calc(100% + .25rem)}.pg .mx>s{left:auto;right:0;top:auto;bottom:.3rem}
/* no styles yet */
.raw .mv{background:#fff}.raw .mt{font:700 1.7em/1.1 Times,serif;letter-spacing:0}.raw .nv i,.raw .nv i:first-child,.raw .ml{border-radius:0;background:#bbb}.raw .ct{border-radius:0;background:#ddd;color:#121315}.raw .im,.raw .cd::before{border-radius:0;background:#ddd}.raw .im::before{border-radius:0;background:#bbb}.raw .cd{border-radius:0;background:#fff}
/* a design, not a website yet */
.wire .mv{background:#26282b}.wire .mt{color:#f5f5f3}.wire .nv i,.wire .nv i:first-child,.wire .ml{background:#5a5d63}.wire .im,.wire .cd,.wire .cd::before,.wire .ct{background:#0000;color:#f5f5f3;box-shadow:inset 0 0 0 .13em #8b8e94}.wire .im::before{background:#5a5d63}
.fr{position:absolute;inset:.45em;border:.14em solid var(--acc);pointer-events:none}.fr i{position:absolute;width:.7em;height:.7em;margin:-.42em;background:#f5f5f3;border:.14em solid #121315}.fr i:nth-child(1){left:0;top:0}.fr i:nth-child(2){left:100%;top:0}.fr i:nth-child(3){left:0;top:100%}.fr i:nth-child(4){left:100%;top:100%}
/* sizes */
.phone .mw{width:17.5em;border-radius:1.5em}.phone .br>i{display:none}.phone .im{height:6.6em}.phone .cs{--ch:6em}.phone .cs{grid-template-columns:1fr 1fr}.phone .cd:nth-child(3){display:none}
.sl .pg{transform:translateX(9.4em) scale(.74);transform-origin:0 0}.mr .pg{transform:scale(.74);transform-origin:0 0}
.sl .pg,.mr .pg{bottom:auto}.sl .cd.x,.mr .cd.x{display:block}
/* panels */
.pn{position:absolute;padding:.8em;background:#1b1c1f;color:#f5f5f3;animation:up .45s var(--e) both}
.pn.pa{left:0;top:0;bottom:0;width:9.2em;display:grid;grid-template-columns:1fr 1fr;gap:.6em;align-content:start;animation-name:fl}.pn.pa i{height:2.9em;border-radius:.5em;background:#34373d}
.pn.pb{right:0;top:0;bottom:0;width:9.2em;animation-name:fr}.pn.pb p{margin-bottom:.35em;font-size:max(11px,.95em);color:#c9cbd0}.pn.pb div{position:relative;height:.35em;margin:.5em 0 1.1em;border-radius:1em;background:#44474d}.pn.pb div::after{content:"";position:absolute;top:-.35em;left:15%;width:1.05em;height:1.05em;border-radius:50%;background:var(--acc);animation:knob 1.5s .5s var(--e) both}
.pn.pc{left:1.2em;right:1.2em;bottom:1em;border-radius:.9em;box-shadow:0 .8em 2.4em #0006}
.pn.pf{inset:-1px 0 0;display:grid;place-content:center;justify-items:center;text-align:center;animation:show .3s both}
.dg{position:absolute;left:.8em;top:.8em;width:3.5em;height:2.9em;border-radius:.5em;background:var(--acc);box-shadow:0 .6em 1.4em #0006;animation:drag 1.1s .45s var(--e) both}
.sc{inset:0;position:absolute;padding:1.2em 1.4em;background:#fff;animation:show .3s both}.sc .q{padding:.45em 1em;border-radius:2em;box-shadow:0 0 0 1px #0003;min-height:2.3em}.sc .rs{margin-top:1.2em;padding:.9em 1em;border-radius:.8em;animation:hit .6s .95s both}.sc .rs p:first-child{font-size:.95em;color:#54575c}.sc .rs b{display:block;font-size:1.45em;line-height:1.3;color:#1a36b8}.sc .rs p:last-child{color:#3b3d41}
.mg{--v:0;display:grid;place-items:center;width:9.5em;height:9.5em;border-radius:50%;background:radial-gradient(#1b1c1f 57%,#0000 58%),conic-gradient(var(--acc) calc(var(--v)*1%),#3a3d42 0)}.mg b{font:400 3.6em/1 Display,Impact,sans-serif}
.tk{display:grid;gap:.45em}.tk p{display:flex;align-items:center;gap:.6em;transition:color .3s;color:#9a9da3}.tk p::before{content:"";flex:none;width:1.1em;height:1.1em;border-radius:.3em;box-shadow:inset 0 0 0 .13em #6a6d73;transition:background .2s}.tk .ok{color:#f5f5f3}.tk .ok::before{background:var(--acc);box-shadow:none;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,0 0,20% 52%,42% 76%,82% 28%,72% 20%,41% 58%,29% 43%,20% 52%)}
.nd{display:flex;align-items:center;gap:.7em;font-weight:600}.nd b{padding:.5em .8em;border-radius:.6em;background:#34373d;color:#c9cbd0;transition:background .3s,color .3s}.nd b.lit{background:var(--acc);color:#121315}.nd i{width:2em;height:.2em;background:#5a5d63;transition:background .3s}.nd i.lit{background:var(--acc)}
.bu{display:table;margin:0 0 0 auto;padding:.45em .9em;border-radius:1em 1em .2em 1em;background:var(--acc);color:#121315;min-height:2.3em}
.tm{font:500 1em/1.5 ui-monospace,Menlo,monospace}.tm p{min-height:1.5em}.tm p+p{color:var(--acc)}.pf.tm{font-size:1.25em;justify-items:start;text-align:left}
.cf{position:absolute;left:50%;top:52%;width:.9em;height:.9em;background:var(--acc);animation:burst 1s cubic-bezier(.1,.8,.4,1) both}.cf:nth-child(3n){background:#121315}.cf:nth-child(3n+1){background:var(--g3)}
.bye{opacity:0;transition:opacity .35s}
/* one template, four websites */
.tpl{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:1em;padding:1.2em;background:#e4e4df;animation:show .3s both}.tpl>i{position:relative;display:block;border-radius:.7em;background:#fff;overflow:hidden;box-shadow:0 .3em 1em #0002;transition:opacity .4s,transform .5s var(--e)}.tpl>i.w0{opacity:0;transform:translate(var(--a,0),var(--b,0)) scale(.7)}.tpl i i{position:absolute;left:8%;width:38%;height:.45em;top:32%;border-radius:1em;background:#c9cac6}.tpl i i+i{top:44%;width:28%}.tpl i i:first-child{left:0;top:0;width:100%;height:14%;border-radius:0;background:var(--k)}.tpl i i:last-child{left:auto;right:8%;top:26%;width:40%;height:58%;border-radius:.5em;background:var(--k)}
.brs{display:grid;gap:.75em}.brs p{display:grid;grid-template-columns:7em 1fr 3.6em;align-items:center;gap:.8em}.brs p i{height:.5em;border-radius:1em;background:#44474d;overflow:hidden}.brs p i::after{content:"";display:block;height:100%;width:0;border-radius:1em;background:var(--acc)}.brs .ok i::after{width:100%;transition:width .5s var(--e)}.brs b{text-align:right;color:var(--acc);opacity:0;transition:opacity .2s .4s}.brs .ok b{opacity:1}
.shd{position:absolute;right:9%;top:1em;width:7.6em;filter:drop-shadow(0 .6em 1.2em #0005);animation:pop .5s var(--e) both}.shd path{fill:#121315}.shd path+path{fill:none;stroke:var(--acc);stroke-width:7;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:80;animation:chk .5s .45s both}
.pg{filter:none;transition:transform .6s var(--e),filter .5s}.old .pg{filter:grayscale(1) contrast(.8) opacity(.75)}.ms.bad .ct:not(.x){transform:rotate(-9deg) translate(.5em,.35em)}.ms.b2 .ct{transform:none!important}.ms .ct{position:relative}.pg .ct>s{left:calc(100% + .5em);top:.35em}.bad .nv i:last-child{background:#d8432f}.im{transition:filter .5s,transform .5s var(--e),background .5s,border-radius .5s}
/* how parts arrive */
.pop .nv,.pop .mx>*,.pop .im,.pop .cd{animation:pop .5s var(--e) both;animation-delay:calc(var(--n)*.09s + .1s)}
.mo .nv,.mo .mx>*,.mo .im,.mo .cd{opacity:0}
.out .nv,.out .hr,.out .cs{animation:out .5s cubic-bezier(.6,0,.9,.4) both;animation-delay:calc(var(--n)*.05s)}.inn .nv,.inn .hr,.inn .cs{animation:inn .6s var(--e) both;animation-delay:calc(var(--n)*.05s)}
.last .cd:nth-child(6){opacity:0;transform:scale(.7)}
.flow .im{animation:flow 1.5s .5s var(--e) both}
.type::after{content:"";display:inline-block;width:.1em;height:.95em;margin-left:.08em;vertical-align:-.12em;background:currentColor}
@keyframes chk{from{stroke-dashoffset:80}}@keyframes pop{from{opacity:0;transform:translateY(1.4em)}}@keyframes up{from{opacity:0;transform:translateY(3em)}}@keyframes fl{from{transform:translateX(-100%)}}@keyframes fr{from{transform:translateX(100%)}}@keyframes show{from{opacity:0}}
@keyframes knob{to{left:70%}}@keyframes flow{to{border-radius:50% 1em 50% 1em;transform:rotate(-6deg) scale(.94)}}
@keyframes drag{70%{transform:translate(27em,calc(9em + .74*var(--ch))) scale(1.25);opacity:1}to{transform:translate(27em,calc(9em + .74*var(--ch))) scale(1.7);opacity:0}}
@keyframes hit{0%{opacity:0;transform:translateY(1em)}60%{opacity:1;transform:none;background:#fff}to{background:color-mix(in srgb,var(--acc) 24%,#fff)}}
@keyframes out{to{transform:translateX(-110%)}}@keyframes inn{from{transform:translateX(110%)}}
@keyframes burst{to{transform:translate(var(--x),var(--y)) rotate(200deg) scale(.4);opacity:0}}`;
document.head.append(css);
const win=box.querySelector('.mw'),cap=box.querySelector('[role=status]');
win.innerHTML='<div class="br"><i></i><i></i><i></i><span class="ad"><u></u><span></span></span></div><div class="mv"><div class="pg"><div class="nv"><i></i><i></i><i></i><i></i></div><div class="hr"><div class="mx"><p class="mt"></p><p class="ml"></p><p class="ml"></p><p class="ct">Say hello</p></div><div class="im"></div></div><div class="cs">'+'<div class="cd"></div>'.repeat(3)+'<div class="cd x"></div>'.repeat(3)+'</div></div><div class="fx"></div></div>';
const q=s=>win.querySelector(s),all=s=>[...win.querySelectorAll(s)],pg=q('.pg'),fx=q('.fx'),t=q('.mt'),ad=q('.ad>span');
q('.nv').style.setProperty('--n',0);q('.hr').style.setProperty('--n',1);q('.cs').style.setProperty('--n',2);all('.mx>*,.im,.cd').forEach((e,k)=>e.style.setProperty('--n',k+1));
let jobs=[];
const at=(ms,f)=>{if(calm)f();else jobs.push(setTimeout(f,ms))},on=(...c)=>box.classList.add(...c),no=(...c)=>box.classList.remove(...c),put=h=>{fx.innerHTML=h};
const type=(e,s,d=32)=>{if(calm){e.textContent=s;return}let n=0;e.textContent='';e.classList.add('type');const f=()=>{e.textContent=s.slice(0,++n);if(n<s.length)jobs.push(setTimeout(f,d));else jobs.push(setTimeout(()=>e.classList.remove('type'),500))};f()};
const label=o=>{for(const s in o){const e=q(s),l=document.createElement('s');e.dataset.l='';l.textContent=o[s];e.append(l)}};
const tick=(first,gap)=>all('.tk p').forEach((e,k)=>at(first+k*gap,()=>e.classList.add('ok')));
const reset=()=>{jobs.forEach(clearTimeout);jobs=[];box.className='ms';fx.innerHTML='';q('.im').style.background='';all('[data-l]').forEach(e=>{delete e.dataset.l;e.querySelectorAll('s').forEach(x=>x.remove())});all('.type').forEach(e=>e.classList.remove('type'));t.textContent='Hello, world';ad.textContent='yourwebsite.com';box.offsetWidth};
// each skill: one line about it, and what happens on the small website
const S={
'WordPress':['Pages built from blocks your team can edit.',()=>{on('pop');at(1250,()=>{type(t,'Easy to edit',45);});at(1900,()=>label({'.mx':'Edit'}))}],
'Elementor Pro':['Drag, drop and style, so a design becomes a page.',()=>{on('sl','last');put('<div class="pn pa">'+'<i></i>'.repeat(8)+'</div><div class="dg"></div>');at(1250,()=>no('last'))}],
'Webflow':['Custom layouts and smooth animation.',()=>{on('mr','flow');put('<div class="pn pb"><p>Round</p><div></div><p>Turn</p><div></div><p>Scale</p><div></div></div>')}],
'HTML':['The clean structure under every page.',()=>{on('raw');label({'.nv':'<nav>','.mt':'<h1>','.im':'<img>','.cs':'<section>'})}],
'CSS':['Colour, spacing and type turn structure into style.',()=>{on('raw');at(750,()=>no('raw'))}],
'Responsive design':['The same website, fitted to every screen.',()=>at(450,()=>on('phone'))],
'Figma to web':['A finished design becomes a real website.',()=>{on('wire');ad.textContent='Design file';put('<div class="fr"><i></i><i></i><i></i><i></i></div>');at(1100,()=>{no('wire');fx.innerHTML='';type(ad,'yourwebsite.com')})}],
'Reusable templates':['One template, built once, becomes many websites.',()=>{ad.textContent='Template';const K=['var(--acc)','#2f4bd8','#d8432f','#1f8a4c'];put('<div class="tpl">'+K.map((c,k)=>`<i class="${k?'w0':''}" style="--k:${c};--a:${k%2?'-100%':'0'};--b:${k>1?'-100%':'0'}"><i></i><i></i><i></i><i></i></i>`).join('')+'</div>');all('.tpl>i').forEach((e,k)=>k&&at(500+k*350,()=>e.classList.remove('w0')));at(1700,()=>ad.textContent='Four websites')}],
'Technical SEO':['Built so Google can find, read and list it.',()=>{ad.textContent='Search';put('<div class="sc"><p class="q"></p><div class="rs"><p>yourwebsite.com</p><b>Your website</b><p>Found, read and listed.</p></div></div>');type(q('.q'),'your business',38)}],
'On-page SEO':['Clear headings, titles and image descriptions.',()=>{at(250,()=>label({'.mt':'One clear heading'}));at(850,()=>label({'.im':'Image described'}));at(1450,()=>label({'.cs':'Links that make sense'}))}],
'Page speed':['Small files and fewer scripts, so pages open fast.',()=>{put('<div class="pn pf"><div class="mg"><b>0</b></div></div>');const r=q('.mg'),b=r.firstChild,s=v=>{r.style.setProperty('--v',v);b.textContent=v};if(calm)return s(100);let v=0;const f=()=>{v=Math.min(100,v+Math.max(1,(100-v)*.09));s(Math.round(v));v<100&&jobs.push(setTimeout(f,28))};f()}],
'Caching':['When an update doesn’t show, I know where to look.',()=>{on('old');t.textContent='Last year’s offer';label({'.mt':'Old version'});put('<div class="pn pc brs"><p>Clear cache<i></i><b>Done</b></p></div>');at(1000,()=>q('.brs p').classList.add('ok'));at(1750,()=>{no('old');t.textContent='This week’s offer';q('.mt').dataset.l='';const l=document.createElement('s');l.textContent='New version';q('.mt').append(l)});at(2700,()=>q('.pn').classList.add('bye'))}],
'Image optimisation':['Smaller pictures, so pages load faster.',()=>{label({'.im':'2,400 KB'});const l=q('.im>s');if(calm){l.textContent='180 KB';return}let v=2400;at(600,()=>{const f=()=>{v=Math.max(180,v-Math.max(8,(v-180)*.1));l.textContent=Math.round(v).toLocaleString('en')+' KB';v>180&&jobs.push(setTimeout(f,28))};f()})}],
'301 redirects':['Old links lead to the new page, so nobody gets lost.',()=>{ad.textContent='yourwebsite.com/old-page';put('<div class="pn pf"><div class="nd"><b>/old-page</b><i></i><b>/new-page</b></div></div>');const[a,i,b]=q('.nd').children;at(250,()=>a.classList.add('lit'));at(750,()=>i.classList.add('lit'));at(1050,()=>{a.classList.remove('lit');b.classList.add('lit');type(ad,'yourwebsite.com/new-page',24)});at(2300,()=>{q('.pn').classList.add('bye');t.textContent='You found it'})}],
'Site migration':['Moved to a new home with nothing left behind.',()=>{ad.textContent='old-website.com';at(500,()=>on('out'));at(1150,()=>{no('out');on('inn');type(ad,'new-website.com')})}],
'Staging to live releases':['Always staging first. Live only after it’s checked.',()=>{ad.textContent='staging.yourwebsite.com';put('<div class="pn pc tk"><p>Changed on staging</p><p>Checked on staging</p><p>Released to live</p></div>');at(300,()=>type(t,'A new headline',40));tick(950,520);at(2100,()=>{on('live');type(ad,'yourwebsite.com')})}],
'Server debugging':['When something breaks on the server, I find out why.',()=>{put('<div class="pn pf tm"><p></p><p></p></div>');const[a,b]=all('.tm p');a.textContent='Server error 500';at(500,()=>type(b,'> reading the server log',30));at(1500,()=>type(a,'Cause found',30));at(2050,()=>type(b,'> fixed and tested',30));at(2900,()=>{q('.pn').classList.add('bye');on('live')})}],
'Website QA':['I check the small things before anyone else sees them.',()=>{on('bad');t.textContent='Helo, world';const say=(e,x)=>{label({[e]:x})},fix=(e,x)=>{q(e+'>s').textContent=x};
at(500,()=>say('.mt','Typo'));at(1000,()=>{t.firstChild.textContent='Hello, world';fix('.mt','Fixed')});at(1500,()=>say('.ct','Crooked'));at(2000,()=>{on('b2');fix('.ct','Fixed')});at(2500,()=>say('.nv','Broken link'));at(3000,()=>{no('bad');fix('.nv','Fixed')})}],
'Plugin and theme updates':['Kept up to date, then checked that nothing broke.',()=>{put('<div class="pn pc brs"><p>Plugins<i></i><b>Done</b></p><p>Theme<i></i><b>Done</b></p><p>Page check<i></i><b>Done</b></p></div>');all('.brs p').forEach((e,k)=>at(400+k*600,()=>e.classList.add('ok')))}],
'Website security':['Kept updated and protected, with a backup ready.',()=>{put('<svg class="shd" viewBox="0 0 80 92"><path d="M40 2 76 14V44C76 66 60 82 40 90 20 82 4 66 4 44V14Z"/><path d="M24 45 36 57 58 33"/></svg><div class="pn pc tm"><p></p><p></p></div>');const[a,b]=all('.tm p');at(500,()=>type(a,'Unknown login attempt',28));at(1400,()=>type(b,'> blocked',40))}],
'Content updates':['New text, pictures and pages when you need them.',()=>{on('last');at(500,()=>type(t,'New this week',45));at(1300,()=>{const c=q('.im');c.style.background='radial-gradient(circle at 30% 70%,#fff,var(--g2) 40%,var(--g3))'});at(1750,()=>label({'.cs':'New section'}))}],
'Project handover and launch':['Checked, launched and explained to your team.',()=>{put('<div class="pn pc tk"><p>Checked on phones</p><p>Notes for your team</p><p>Launched</p></div>');tick(500,420);at(1400,()=>{on('live');if(!calm)for(let k=0;k<22;k++){const e=document.createElement('i'),a=k/22*6.283;e.className='cf';e.style.setProperty('--x',Math.cos(a)*(9+k%4*3)+'em');e.style.setProperty('--y',Math.sin(a)*(6+k%3*3)+'em');fx.append(e)}})}],
'Claude':['Helps me draft and compare ideas. I choose and check.',()=>{put('<div class="pn pc"><p class="bu"></p></div>');type(q('.bu'),'Make the headline clearer',30);at(1300,()=>type(t,'We fix bikes fast',45))}],
'Claude Code':['I describe it, it helps build it, then I test it.',()=>{on('mo');put('<div class="pn pc tm"><p></p><p></p></div>');const[a,b]=all('.tm p');type(a,'> add a hero and 3 cards',30);at(1050,()=>{no('mo');on('pop')});at(2100,()=>type(b,'Done. Ready to test.',28))}]};
let cur,wait;const chips=[];
const play=(b,force)=>{if(b===cur&&!force)return;cur=b;chips.forEach(c=>c.setAttribute('aria-pressed',c===b));reset();const[c,f]=S[b.textContent];cap.textContent=c;f()};
document.querySelectorAll('.gs li').forEach(l=>{if(!S[l.textContent])return;const b=document.createElement('button');b.type='button';b.textContent=l.textContent;b.setAttribute('aria-pressed',false);l.replaceChildren(b);chips.push(b);
b.addEventListener('click',()=>{clearTimeout(wait);play(b,true)});if(mouse){b.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;clearTimeout(wait);wait=setTimeout(()=>play(b),110)});b.addEventListener('pointerleave',()=>clearTimeout(wait))}});
reset();new IntersectionObserver((e,o)=>{if(e.at(-1).isIntersecting){o.disconnect();cur||play(chips[0])}},{threshold:.6}).observe(win)
})();
