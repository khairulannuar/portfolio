// Cuti planner page. The dates and the maths are in cuti-data.js
{const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const W=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],M='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const wd=i=>W[dateOf(i).getUTCDay()],dm=i=>dateOf(i).getUTCDate()+'\u00a0'+M[dateOf(i).getUTCMonth()],fd=i=>wd(i)+'\u00a0'+dm(i),days=n=>n+(n===1?' day':' days');
// "Mon 8, Tue 9 and Fri 12 Mar": the month is written once when it stays the same
const list=a=>{const p=a.map((i,k)=>{const n=a[k+1];return n!=null&&dateOf(n).getUTCMonth()===dateOf(i).getUTCMonth()?wd(i)+'\u00a0'+dateOf(i).getUTCDate():fd(i)});return p.length<2?p.join(''):p.slice(0,-1).join(', ')+' and '+p.at(-1)};
const names=a=>[...new Set(a.map(h=>h.name.replace(/, (second|third) day$/,'')))];
const st=$('st'),lv=$('lv'),radios=[...document.getElementsByName('sy')];
for(const[k,v]of Object.entries(STATES))st.add(new Option(v,k));st.value='kul';
let skip=[];try{const s=JSON.parse(localStorage.cuti||'{}');if(STATES[s.st])st.value=s.st;if(s.lv>=1&&s.lv<=30)lv.value=s.lv;const r=radios.find(r=>r.value===s.sy);if(r)r.checked=true;if(Array.isArray(s.skip))skip=s.skip.filter(Number.isInteger)}catch{}
// leave can only be taken from tomorrow on
const now=new Date(),from=now.getFullYear()<2027?0:Math.round((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.UTC(2027,0,1))/864e5)+1;
// one month as a normal calendar. The week starts so that the weekend sits together at the end
const FULL='January February March April May June July August September October November December'.split(' '),first=m=>dayOf(m+1+'-1'),size=m=>new Date(Date.UTC(2027,m+1,0)).getUTCDate();
const month=(m,p,sun,own)=>{const box=el('div'),g=el('div','wk'),a=first(m),z=a+size(m)-1,row=i=>(dateOf(i).getUTCDay()+(sun?0:6))%7,at=i=>p.breaks.find(b=>i>=b.s&&i<=b.e);
g.setAttribute('role','group');g.setAttribute('aria-label',FULL[m]+' 2027');for(let k=0;k<7;k++){const h=el('small','',W[(k+(sun?0:1))%7].slice(0,2));h.setAttribute('aria-hidden','true');g.append(h)}
let end=Math.max(z,...own.map(b=>b.e));end+=6-row(end);
for(let i=a-row(a);i<=end;i++){const b=at(i),d=p.y[i],out=i<a||i>z;if(!d||out&&!(b&&b.s<=z&&b.e>=a)){g.append(el('span','d'));continue}
const may=d.maybe.length&&!d.off,name=d.hol.length?names(d.hol).join(', '):may?names(d.maybe).join(', ')+', not confirmed':'',e=el(name?'button':'span','d'+(b?' br':'')+(b&&i===b.s?' a':'')+(b&&i===b.e?' z':'')+(d.hol.length?' h':b&&b.take.includes(i)?' t':d.weekend?' w':'')+(may?' m':''));
e.append(el('b','',dateOf(i).getUTCDate()));if(name){e.type='button';e.dataset.n=name;e.setAttribute('aria-label',fd(i)+', '+name)}else e.setAttribute('aria-hidden','true');g.append(e)}
box.append(el('h3','',FULL[m]),g);return box};
// a holiday tells its name when it is tapped, pointed at or reached with the keyboard
const tip=el('div','ctip');tip.setAttribute('aria-hidden','true');const hide=()=>tip.remove(),show=e=>{const c=e.closest('.mc>div'),r=e.getBoundingClientRect(),q=c.getBoundingClientRect();tip.textContent=e.dataset.n;c.append(tip);tip.style.left=Math.max(0,Math.min(q.width-tip.offsetWidth,r.left-q.left+r.width/2-tip.offsetWidth/2))+'px';tip.style.top=r.top-q.top-tip.offsetHeight-3+'px'};
const day=e=>e.target.closest?.('.d[data-n]');document.addEventListener('click',e=>{const d=day(e);d?show(d):hide()});document.addEventListener('focusin',e=>{const d=day(e);if(d)show(d)});document.addEventListener('focusout',hide);
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const d=day(e);d?show(d):hide()});
// the year at a glance: a month lights up when a break starts in it
const jump=m=>{const c=$('m'+m);if(c.closest('#om'))$('om').open=true;c.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})};
const go=M.map((n,m)=>{const b=el('button');b.type='button';b.append(n,el('span'));b.onclick=()=>jump(m);$('mo').append(b);return b});
let text='',fresh=null;const key=b=>b.s+'-'+b.e;
const draw=()=>{const s=st.value,n=+lv.value,style=radios.find(r=>r.checked).value,p=plan(s,n,style,{from,skip}),B=p.breaks,name=STATES[s];
try{localStorage.cuti=JSON.stringify({st:s,lv:n,sy:style,skip})}catch{}
$('lo').textContent=n;lv.style.setProperty('--p',(n-1)/29*100+'%');lv.setAttribute('aria-valuetext',days(n));$('mi').disabled=n<2;$('pl').disabled=n>29;
$('td').textContent=$('t2').textContent=p.days;$('tt').textContent=`days off in ${B.length===1?'1 break':B.length+' breaks'}. Weekends and public holidays are included.`;
// the best break: the one with the most days off that cost no leave
const free=b=>b.len-b.take.length,top=B.reduce((a,b)=>!a||free(b)>free(a)?b:a,null),bb=$('bb');bb.hidden=!top;if(top){bb.replaceChildren(el('span','','Your best break'),el('b','',days(top.len)+' off'),el('span','',`for ${days(top.take.length)} of leave`),el('span','',fd(top.s)+' to '+fd(top.e)),el('span','bd','See it in the calendar'));bb.onclick=()=>jump(dateOf(top.s).getUTCMonth())}

$('bh').textContent=B.length?B.length===1?'Your break':`Your ${B.length} breaks`:'No breaks found';
document.querySelector('.sh').hidden=!B.length;
const nt=$('nt');nt.replaceChildren();if(skip.length){const b=el('button','lk','Go back to the first plan');b.type='button';b.onclick=()=>{skip=[];draw();$('bh').focus()};nt.append('You changed some dates. ',b)}
const info=b=>{const li=el('div','br1'),ti=el('div','ti'),l=el('div'),ds=p.y.slice(b.s,b.e+1),hol=ds.flatMap(d=>d.hol),may=ds.concat(p.y[b.s-1]||[],p.y[b.e+1]||[]).filter(d=>d.maybe.length&&!d.off);
l.append(el('h4','',days(b.len)+' off'),el('p','',fd(b.s)+' to '+fd(b.e)));const x=el('button','btn soft','Try other dates');x.type='button';x.setAttribute('aria-label',`Try other dates instead of ${fd(b.s)} to ${fd(b.e)}`);
x.onclick=()=>{const was=skip.slice(),old=new Set(B.map(key));skip=[...skip,...b.take];fresh={old,was};draw();const n=document.querySelector('.new');if(n){n.focus({preventScroll:true});n.closest('.mc').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}else $('bh').focus();fresh=null};
ti.append(l);if(fresh&&!fresh.old.has(key(b))){const n=el('p','new','New dates. '),u=el('button','lk','Undo'),was=fresh.was;n.tabIndex=-1;u.type='button';u.onclick=()=>{skip=was;draw();const m=dateOf(b.s).getUTCMonth();$('bh').focus({preventScroll:true});jump(m)};n.append(u);li.append(n)}
const inf=el('div','in2'),dl=el('dl');dl.append(el('dt','','Take leave'),el('dd','',list(b.take)));if(hol.length)dl.append(el('dt','','Holiday'),el('dd','',names(hol).join(', ')));inf.append(dl);
const mv=names(hol.filter(h=>h.moves));if(mv.length)inf.append(el('p','',mv.join(' and ')+' can move by a day. Wait for the official date before you book.'));
for(const d of may)inf.append(el('p','',b.take.includes(d.i)?`${fd(d.i)} may become a replacement holiday. If ${name} confirms it, you keep that leave day.`:`${fd(d.i)} may become a replacement holiday too. ${name} hasn’t confirmed it.`));
li.append(ti,inf,x);return li};
hide();const sun=FRI.includes(s),yes=[],other=[];M.forEach((_,m)=>{const own=B.filter(b=>Math.min(b.s,364)>=first(m)&&b.s<first(m)+size(m)),sum=own.reduce((a,b)=>a+b.len,0),li=el('li','tile mc');li.id='m'+m;li.append(month(m,p,sun,own));if(own.length){const r=el('div','brs');r.append(...own.map(info));li.append(r)}(own.length?yes:other).push(li);
go[m].className=sum?'on':'';go[m].lastChild.textContent=sum?days(sum):'';go[m].setAttribute('aria-label',`${FULL[m]}, ${sum?days(sum)+' off':'no break'}`)});
$('bl').replaceChildren(...yes);$('ol').replaceChildren(...other);$('om').hidden=!other.length;$('os').textContent=other.length===1?'See the month without a break':`See the ${other.length} months without a break`;$('lm').hidden=!HOL.some(h=>h.maybe&&h.has(s));
$('lf').textContent=p.left?`You still have ${days(p.left)} of leave to keep for other plans.`:'';
$('fs').hidden=!p.free.length;$('fl').replaceChildren(...p.free.map(f=>{const li=el('li'),h=names(p.y.slice(f.s,f.e+1).flatMap(d=>d.hol));li.append(el('b','',fd(f.s)+' to '+fd(f.e)),el('span','',h.join(', ')));return li}));
$('wk').textContent=`The weekend in ${name} is counted as ${FRI.includes(s)?'Friday and Saturday':'Saturday and Sunday'}.`;
const un=HOL.filter(h=>h.maybe&&h.has(s));$('un').hidden=!un.length;$('un').textContent=un.length?`${list(un.map(h=>h.i))} may become ${un.length>1?'replacement holidays':'a replacement holiday'} in ${name}. The state hasn’t confirmed ${un.length>1?'them, so they are':'it, so it is'} not counted.`:'';
$('ds').textContent='All public holidays in '+name;$('al').replaceChildren(...HOL.filter(h=>h.has(s)).map(h=>{const li=el('li'),d=el('span','',h.name),t=[h.maybe?'Replacement day, not confirmed':h.rep?'Replacement day':'',h.moves?'Can move':''].filter(Boolean).join('. ');if(t)d.append(el('em','',t));li.append(el('b','',fd(h.i)),d);return li}));
text=`My cuti plan for 2027 (${name})\n${days(p.used)} of leave, ${p.days} days off\n\n`+B.map(b=>`*${fd(b.s)} to ${fd(b.e)}*: ${days(b.len)} off\nTake ${list(b.take)}`).join('\n\n')+(B.some(b=>p.y.slice(b.s,b.e+1).some(d=>d.hol.some(h=>h.moves)))?'\n\nRaya, Awal Ramadan and Deepavali dates can still move by a day.':'');text=text.replace(/\u00a0/g,' ')+'\n\nMake your own plan: https://khairuljoroji.com/cuti';
$('wa').href='https://wa.me/?text='+encodeURIComponent(text)};
$('cs').addEventListener('submit',e=>e.preventDefault());st.addEventListener('change',()=>{skip=[];draw()});lv.addEventListener('input',draw);radios.forEach(r=>r.addEventListener('change',draw));
$('mi').onclick=()=>{lv.value=+lv.value-1;draw()};$('pl').onclick=()=>{lv.value=+lv.value+1;draw()};
let ct;$('cp').onclick=async()=>{let ok=1;try{await navigator.clipboard.writeText(text.replace(/\*/g,''))}catch{ok=0}$('cp').textContent=ok?'Copied':'Can’t copy';clearTimeout(ct);ct=setTimeout(()=>$('cp').textContent='Copy plan',2000)};
draw()}
