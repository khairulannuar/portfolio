// Good eye: the game. The little websites and their mistakes are in eye-sites.js
{const $=i=>document.getElementById(i),LINK='khairuljoroji.com/eye',calm=matchMedia('(prefers-reduced-motion:reduce)');
// five finds a stage: how small the mistakes are (see eye-sites.js), the seconds, and what the player is told
const PER=5,STAGES=[[0,26,''],[.45,22,'Smaller mistakes, and now the words can be wrong too.'],[.8,18,'Smaller again, with less time.'],[1,15,'Tiny mistakes. Look at the edges.'],[1.2,13,'The smallest mistakes, and a faster clock.']],WORDS=['word','case','thin','faint'];
const stage=()=>n/PER|0,rule=()=>{const s=stage(),r=STAGES[Math.min(s,STAGES.length-1)];return s<STAGES.length?r:[r[0],Math.max(8,r[1]-(s-STAGES.length+1)),s<11?'Same tiny mistakes. One second less.':'You’re still here? Carry on.']};
let state='idle',n,lives,now,left,total,last,raf,seen=[],bag=[],missed,timer,best=0,since=0,mark;
try{best=+localStorage.eyeBest||0}catch{}
const eye='<svg viewBox="0 0 32 24"><g class="o"><path d="M2 12C6 5 11 2 16 2s10 3 14 10c-4 7-9 10-14 10S6 19 2 12z" fill="#fff"/><circle cx="16" cy="12" r="6" fill="#0a0a0b"/></g><path class="s" d="M3 10c4 5 8 7 13 7s9-2 13-7M8 15l-2 4M16 17v5M24 15l2 4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>';
$('gl').innerHTML=eye.repeat(3);
const hud=()=>{$('gn').textContent=n;[...$('gl').children].forEach((e,i)=>e.classList.toggle('shut',i<3-lives));$('gl').setAttribute('aria-label',lives+(lives===1?' miss':' misses')+' left')};
const say=(t,c='')=>{$('gy').textContent=t;$('gy').className='ge-say '+c};
const show=i=>{for(const s of['gi','gp','gd'])$(s).hidden=s!==i;document.body.classList.toggle('busy',i==='gp')};
const top=()=>{const r=$('gp').getBoundingClientRect();scrollTo({top:scrollY+r.top-8,behavior:'instant'})};
// the next website: never the same one or the same kind of mistake twice in a row
const choose=()=>{if(!bag.length){bag=[...Array(eyeCount).keys()].sort(()=>Math.random()-.5);if(bag.at(-1)===now?.s)bag.unshift(bag.pop())}const s=bag.pop(),all=eyeAll(s).filter(([g,k])=>(stage()||!WORDS.includes(k))&&!seen.includes(k)&&seen.g!==g),g=[...new Set(all.map(x=>x[0]))],h=g[Math.random()*g.length|0],o=all.filter(x=>x[0]===h),p=o[Math.random()*o.length|0];
seen=Object.assign([p[1],...seen].slice(0,3),{g:p[0]});return[s,p]};
const round=()=>{clearTimeout(timer);const k=n+3-lives,[t,secs]=rule(),[s,p]=choose();$('gk').hidden=true;$('gw').inert=false;$('gt2').textContent='Stage '+(stage()+1);$('go').replaceChildren();$('gx').hidden=true;now={s,...eyeMake($('gw'),s,p,t)};if(!calm.matches)$('gw').firstChild.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'});
total=left=k?secs:30;last=performance.now();state='play';say(k?'Find the one thing that’s wrong.':'One thing doesn’t match. Tap it.');cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)};
const tick=t=>{if(state!=='play')return;left-=Math.max(0,t-last)/1000;last=t;$('gr').style.transform=`scaleX(${Math.max(0,left/total)})`;$('gr').classList.toggle('hurry',left<5);if(left<=0)return lose(true);raf=requestAnimationFrame(tick)};
// the measuring frame around the mistake
const point=good=>{const o=$('go').getBoundingClientRect(),r=now.el.getBoundingClientRect(),b=document.createElement('div'),l=document.createElement('p');b.className='ge-bx'+(good?'':' bad');l.className='ge-lb'+(good?'':' bad');l.textContent=now.why;
b.style.cssText=`left:${r.left-o.left-7}px;top:${r.top-o.top-7}px;width:${r.width+14}px;height:${r.height+14}px`;$('go').append(b,l);const w=l.offsetWidth,h=l.offsetHeight,x=Math.min(Math.max(6,r.left-o.left+r.width/2-w/2),o.width-w-6);let y=r.top-o.top-h-13;if(y<6)y=r.bottom-o.top+13;if(y+h>o.height-6)y=o.height-h-6;l.style.left=x+'px';l.style.top=y+'px'};
const heal=()=>setTimeout(((m)=>()=>{if(m===now){m.el.classList.add('y-fix');m.fix()}})(now),700);
// a short break before each new stage; the clock waits
const next=()=>{if(n%PER)return round();clearTimeout(timer);state='break';$('go').replaceChildren();$('gw').inert=true;$('gt2').textContent='';$('gr').style.transform='none';$('gr').classList.remove('hurry');say(`${n} spotted. Take a breath.`);$('gkh').textContent='Stage '+(stage()+1);$('gkp').textContent=rule()[2]+` You get ${rule()[1]} seconds.`;$('gk').hidden=false;since=performance.now();$('gk').focus({preventScroll:true})};
$('gk').onclick=()=>{if(performance.now()-since>350)round()};
const win=()=>{state='found';since=performance.now();n++;hud();say('Good eye.','yes');point(true);heal();timer=setTimeout(next,1900)};
const lose=late=>{lives--;hud();if(late||!lives){missed.push(now);state='shown';point(false);heal();say(late?'Time’s up. It was this one.':'Last miss. It was this one.','no');$('gq').textContent=lives?'Next':'See my score';$('gx').classList.toggle('ge-up',now.el.getBoundingClientRect().bottom>innerHeight-120);$('gx').hidden=false;since=performance.now();$('gq').focus({preventScroll:true})}else say('Not that one. Keep looking.','no')};
const cross=(x,y)=>{const o=$('go').getBoundingClientRect(),c=document.createElement('i');c.className='ge-no';c.style.left=x-o.left+'px';c.style.top=y-o.top+'px';$('go').append(c);setTimeout(()=>c.remove(),900)};
const pick=(x,y,t)=>{const r=now.el.getBoundingClientRect(),m=12;if(t===now.el||x>=r.left-m&&x<=r.right+m&&y>=r.top-m&&y<=r.bottom+m)return win();
if(!t){let d=18;for(const e of $('gw').querySelectorAll('[data-g]')){const q=e.getBoundingClientRect(),v=Math.hypot(Math.max(q.left-x,0,x-q.right),Math.max(q.top-y,0,y-q.bottom));if(v<d){d=v;t=e}}}
if(!t)return;if(t.contains(now.el))return say('Very close. Tap the exact part.');if(t.dataset.no)return say('You already tried that one.');t.dataset.no=1;cross(x,y);lose(false)};
$('gst').addEventListener('click',e=>{if(e.target.closest('.ge-pz,.ge-sg'))return;if(state==='found'&&performance.now()-since>450)return next();if(state==='play'&&e.detail)pick(e.clientX,e.clientY,e.target.closest('[data-g]'))});
$('gw').addEventListener('keydown',e=>{const t=e.target.closest('[data-g]');if(state!=='play'||!t||e.repeat||e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();e.stopPropagation();if(t===now.el)return win();const r=t.getBoundingClientRect();if(t.contains(now.el))return say('Very close. Choose the exact part.');if(t.dataset.no)return say('You already tried that one.');t.dataset.no=1;cross(r.left+r.width/2,r.top+r.height/2);lose(false)});
$('gq').onclick=()=>{if(performance.now()-since>350)lives?round():end()};
const start=()=>{n=0;lives=3;missed=[];seen=[];bag=[];now=null;hud();show('gp');top();round()};
$('gs').onclick=$('ga').onclick=start;
// leaving the tab stops the clock, and the website is covered so that nobody can look for free
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play'){state='paused';$('gz').hidden=false;$('gw').inert=true}});
$('gz').onclick=()=>{$('gz').hidden=true;$('gw').inert=false;state='play';last=performance.now();raf=requestAnimationFrame(tick)};
const LINES=[[0,'It’s harder than it looks. Have another go.'],[3,'Not bad. The early ones were the easy ones.'],[7,'Sharp. Most people would have walked past those.'],[12,'Very sharp. Designers will be nervous around you.'],[18,'That’s remarkable. You see single pixels.']];
const end=()=>{state='over';const was=best;if(n>best){best=n;try{localStorage.eyeBest=n}catch{}}show('gd');$('gh').textContent=`You spotted ${n}`;
$('gm').textContent=(mark&&n>mark?`You beat the ${mark} you were sent. `:'')+LINES.filter(l=>n>=l[0]).at(-1)[1]+(was&&n>was?` Your best so far, up from ${was}.`:was?` Your best is ${best}.`:'');if(stage())$('gm').textContent=`You reached stage ${stage()+1}. `+$('gm').textContent;
$('gu').replaceChildren(...missed.map(m=>{const l=document.createElement('li'),b=document.createElement('b');b.textContent=m.site;l.append(b,`${m.what[0].toUpperCase()+m.what.slice(1)}: ${m.why[0].toLowerCase()+m.why.slice(1)}.`);return l}));$('gu').parentElement.hidden=!missed.length;
$('gcs').textContent='';$('gwa').href='https://wa.me/?text='+encodeURIComponent(words());scrollTo({top:0,behavior:'instant'});$('gd').focus({preventScroll:true})};
const words=()=>`I spotted ${n}${stage()?' and reached stage '+(stage()+1):''} in Good eye. Can you beat it? https://${LINK}${n?'#beat-'+n:''}`;
$('gcp').onclick=()=>navigator.clipboard.writeText(words()).then(()=>$('gcs').textContent='Copied. Paste it to a friend.').catch(()=>$('gcs').textContent=words());
// a link from a friend carries their score
mark=+(location.hash.match(/^#beat-(\d{1,3})$/)||[])[1]||0;if(mark){$('gc').hidden=false;$('gc').textContent=`A friend spotted ${mark}. Can you beat it?`}
if(best)$('gb').textContent=`Your best is ${best}. Three misses and it’s over.`;
// the big eyes follow the pointer, and look around by themselves on a phone
const E=$('ge'),P=[...E.querySelectorAll('b')];let free=0;const look=(x,y)=>P.forEach(p=>{const r=p.parentElement.getBoundingClientRect(),a=x-r.left-r.width/2,b=y-r.top-r.height/2,d=Math.hypot(a,b)||1,m=r.width*.24*Math.min(1,d/(r.width*.8));p.style.transform=`translate(${a/d*m}px,${b/d*m}px)`});
addEventListener('pointermove',e=>{if($('gi').hidden)return;free=performance.now()+2500;look(e.clientX,e.clientY)},{passive:true});
setInterval(()=>{if($('gi').hidden||document.hidden||calm.matches)return;if(performance.now()>free){const r=E.getBoundingClientRect();look(r.left+r.width*(Math.random()*1.6-.3),r.top+r.height*(Math.random()*1.8-.2))}if(Math.random()<.4){E.classList.add('bl');setTimeout(()=>E.classList.remove('bl'),150)}},1700);}
