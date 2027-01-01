// Split the bill page. The sums are in bill-maths.js
{const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const sen=billSen,rm=billRm,MAX=12,blank=()=>({id:S.n++,name:'',price:'',who:[]});
let S={n:2,people:[{id:1,name:'Me'}],dishes:[],sv:10,tx:6,rt:'',payer:1,pay:{},me:'',ex:false},text='';
try{const s=JSON.parse(localStorage.bill||'null');if(s&&Array.isArray(s.people)&&s.people.length&&Array.isArray(s.dishes))S={...S,...s}}catch{}
if(!S.dishes.length)S.dishes.push(blank());
const save=()=>{try{localStorage.bill=JSON.stringify(S)}catch{}},nm=id=>S.people.find(p=>p.id===id)?.name||'',join=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
const called=(d,i)=>d.name.trim()||'Dish '+(i+1),calm=matchMedia('(prefers-reduced-motion:reduce)');
// a removal can always be undone
const says=[$('pn'),$('dn'),$('nn2')],quiet=()=>says.forEach(e=>e.replaceChildren());
const undo=(where,msg,was,back)=>{quiet();const b=el('button','lk','Undo');b.type='button';b.onclick=()=>{S=JSON.parse(was);quiet();all();(back?.()||$('dh')).focus?.()};where.append(msg+' ',b)};
// names
const people=()=>{$('ps').replaceChildren(...S.people.map(p=>{const li=el('li','',p.name);if(p.id!==1){const x=el('button','x');x.type='button';x.setAttribute('aria-label','Remove '+p.name);x.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>';x.onclick=()=>{const was=JSON.stringify(S);S.people=S.people.filter(q=>q.id!==p.id);
// a dish only they had goes back to everyone
for(const d of S.dishes)d.who=d.who.filter(i=>i!==p.id);if(S.payer===p.id)S.payer=1;delete S.pay[p.id];undo($('pn'),p.name+' removed.',was,()=>$('nn'));all();$('pn').querySelector('button').focus()};li.append(x)}return li}));
$('dt').textContent=S.people.length>1?'Shared by everyone? Leave it. If not, tap who had it.':'Add your friends above first, then tap who had each dish.'};
const addName=()=>{const i=$('nn'),a=i.value.split(',').map(s=>s.trim().slice(0,20)).filter(Boolean);quiet();if(!a.length){i.focus();return}
for(const n of a){if(S.people.some(p=>p.name.toLowerCase()===n.toLowerCase())){$('pn').textContent=n+' is already here. Add a letter to tell them apart.';continue}if(S.people.length>=MAX){$('pn').textContent='That’s the limit, '+MAX+' people.';break}S.people.push({id:S.n++,name:n})}
if(!$('pn').textContent)i.value='';people();S.dishes.forEach(chips);payer();calc();i.focus()};
$('na').onclick=addName;$('nn').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();addName()}});
// dishes. The rows stay in place while typing; only the names under them are redrawn
const rows=new Map();
const chip=(t,on,f)=>{const b=el('button','c',t);b.type='button';b.setAttribute('aria-pressed',on);b.onclick=f;return b};
const chips=d=>{const g=rows.get(d.id).lastChild;g.hidden=S.people.length<2;const at=[...g.children].indexOf(document.activeElement);
const pick=id=>{d.who=id==null?[]:d.who.includes(id)?d.who.filter(i=>i!==id):[...d.who,id];if(d.who.length===S.people.length)d.who=[];chips(d);calc()};
g.replaceChildren(chip('Everyone',!d.who.length,()=>pick(null)),...S.people.map(p=>chip(p.name,d.who.includes(p.id),()=>pick(p.id))));if(at>=0)g.children[at]?.focus()};
const row=(d,i)=>{const li=el('li'),l=el('div','ln'),n=el('input'),w=el('div','rm'),p=el('input'),x=el('button','x'),g=el('div','ch');
n.type=p.type='text';n.value=d.name;n.maxLength=40;n.placeholder='Dish name';n.autocomplete=p.autocomplete='off';n.autocapitalize='sentences';n.enterKeyHint='next';n.setAttribute('aria-label','Name of dish '+(i+1)+', optional');
p.value=d.price;p.inputMode='decimal';p.maxLength=9;p.placeholder='0.00';p.enterKeyHint='next';p.setAttribute('aria-label','Price of dish '+(i+1)+' in ringgit');const r=el('span','','RM');r.setAttribute('aria-hidden','true');w.append(r,p);w.onclick=()=>p.focus();
n.oninput=()=>{d.name=n.value;calc()};p.oninput=()=>{d.price=p.value;p.removeAttribute('aria-invalid');calc()};p.onblur=()=>{const v=sen(p.value);if(v!=null){d.price=p.value=(v/100).toFixed(2);save()}else if(p.value.trim())p.setAttribute('aria-invalid','true')};
n.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();p.focus()}};p.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const k=S.dishes.indexOf(d);k===S.dishes.length-1?addDish():rows.get(S.dishes[k+1].id).querySelector('input').focus()}};
x.type='button';x.setAttribute('aria-label','Remove dish '+(i+1));x.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>';x.hidden=S.dishes.length<2;
x.onclick=()=>{const was=JSON.stringify(S),k=S.dishes.indexOf(d),empty=!d.name.trim()&&!d.price.trim();S.dishes.splice(k,1);quiet();if(!empty)undo($('dn'),called(d,k)+' removed.',was,()=>$('da'));dishes();calc();($('dn').querySelector('button')||$('da')).focus()};
g.setAttribute('role','group');g.setAttribute('aria-label','Who had dish '+(i+1));l.append(n,w,x);li.append(l,g);rows.set(d.id,li);return li};
const dishes=()=>{rows.clear();$('dl').replaceChildren(...S.dishes.map(row));S.dishes.forEach(chips)};
const addDish=()=>{quiet();const last=S.dishes.at(-1);if(last&&!last.name.trim()&&!last.price.trim()){rows.get(last.id).querySelector('input').focus();return}S.dishes.push(blank());dishes();calc();const r=rows.get(S.dishes.at(-1).id);r.classList.add('nw');r.querySelector('input').focus()};
$('da').onclick=addDish;
$('ex').onclick=()=>{S={...S,ex:true,n:Math.max(S.n,20),people:[{id:1,name:'Me'},{id:2,name:'Fatin'},{id:3,name:'Isa'},{id:4,name:'Elyas'}],dishes:[{id:5,name:'Nasi lemak',price:'18.90',who:[2]},{id:6,name:'Chicken chop',price:'24.90',who:[3]},{id:7,name:'Satay',price:'32.00',who:[]},{id:8,name:'Butter prawns',price:'36.00',who:[1,3,4]},{id:9,name:'Jug of teh ais',price:'15.00',who:[1,2,4]}],sv:10,tx:6,rt:'',payer:1};quiet();all();$('dh').scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'})};
// receipt and payer
const sv=[...document.getElementsByName('sv')],tx=[...document.getElementsByName('tx')];for(const r of[...sv,...tx])r.onchange=()=>{S[r.name]=+r.value;calc()};
$('rt').oninput=()=>{S.rt=$('rt').value;calc()};$('rt').onblur=()=>{const v=sen($('rt').value);if(v!=null){S.rt=$('rt').value=(v/100).toFixed(2);save()}};
const payer=()=>{const g=$('pc'),at=[...g.children].indexOf(document.activeElement);g.replaceChildren(...S.people.map(p=>chip(p.name,S.payer===p.id,()=>{S.payer=p.id;payer();calc()})));if(at>=0)g.children[at]?.focus();$('pl').textContent=S.payer===1?'Where should they pay you?':`Where should you all pay ${nm(S.payer)}?`;$('pd').value=S.pay[S.payer]||'';$('mw').hidden=S.payer===1;$('mn').value=S.me};
$('mn').oninput=()=>{S.me=$('mn').value;calc()};
$('pd').oninput=()=>{S.pay[S.payer]=$('pd').value;calc()};
// the result
const part=l=>l.of>1?`${l.name} (1/${l.of})`:l.name;let open=new Set(),shown=false;
const calc=()=>{save();const D=S.dishes.map((d,i)=>({name:called(d,i),price:sen(d.price)||0,who:d.who})),miss=S.dishes.filter((d,i)=>!D[i].price&&(d.name.trim()||d.price.trim())).length,rt=sen(S.rt);
const r=billSplit({people:S.people.map(p=>p.id),dishes:D,service:S.sv,tax:S.tx,receipt:rt,payer:S.payer}),ok=r.food>0&&S.people.length>1;
$('sf').textContent=r.food?rm(r.food):'';$('ex').hidden=r.food>0||S.people.length>1;
$('rt').placeholder=r.food?(r.ours/100).toFixed(2):'0.00';const big=Math.abs(r.diff)>r.ours*.02;
$('rn').textContent=!r.food?'Type it if it’s different from our total, for example after a discount.':S.rt.trim()&&!rt?'Type a number, like 83.45.':!rt?`We get ${rm(r.ours)}. Type your receipt’s total if it’s different, for example after a discount.`:!r.diff?'It matches our total.':r.diff<0?`${rm(-r.diff)} less than our total. ${big?'If that’s a discount, it’s shared fairly. If not, check your dishes.':'The difference is shared fairly.'}`:`${rm(r.diff)} more than our total. ${big?'Did you miss a dish?':'The difference is shared fairly.'}`;
$('pp').classList.toggle('no',!ok);$('rs').hidden=$('sh').hidden=$('nb').hidden=!ok;$('em').hidden=ok&&!miss;$('em').textContent=ok?(miss===1?'1 dish has no price yet, so it isn’t counted.':`${miss} dishes have no price yet, so they aren’t counted.`):S.people.length<2?(r.food?'Add the friends you’re eating with to see each share.':'Add your friends and the first dish. The receipt prints here.'):'Add a dish with its price. The receipt prints here.';
if(ok&&!shown&&!calm.matches)$('pp').animate([{transform:'translateY(-101%)'},{transform:'none'}],{duration:900,easing:'steps(14)'});shown=ok;if(!ok){text='';live();return}
$('tt').textContent=rm(r.total);$('tt').className=r.total>99999?'lg':'';const parts=t=>r.people.filter(p=>p.due).map(p=>{const s=el('i','',t(p));s.style.flexGrow=p.due;if(p.id===S.payer)s.className='p';return s});$('br').replaceChildren(...parts(p=>nm(p.id)));$('la').textContent='Total '+rm(r.total);$('lc').replaceChildren(...r.people.slice(0,4).map(p=>{const s=el('span');s.append(el('small','',nm(p.id)),el('b','',(p.due/100).toFixed(2)));return s}),...(r.people.length>4?[el('span','mo2','+'+(r.people.length-4))]:[]));live();
const names=[S.sv&&r.service?'service charge':'',S.tx&&r.tax?'SST':'',r.diff?(r.diff<0&&big?'discount':'receipt difference'):''].filter(Boolean);let ex=join(names);ex=ex?ex[0].toUpperCase()+ex.slice(1):'Rounding';
$('pe').replaceChildren(...r.people.map(p=>{const d=el('details'),s=el('summary'),l=el('div'),pays=p.id===S.payer;l.append(el('b','',nm(p.id)+(pays?' (paid)':'')),el('span','',p.lines.length?p.lines.map(part).join(', '):'Nothing yet'));const a=el('div','am'),why=el('span','',open.has(p.id)?'Hide':'See why');a.append(el('b','',rm(p.due)),why);s.append(l,a);
const dl=el('dl');for(const x of p.lines){dl.append(el('dt','',part(x)),el('dd','',rm(x.amount)))}if(p.extra)dl.append(el('dt','',ex),el('dd','',rm(p.extra)));d.append(s,dl);d.open=open.has(p.id);d.ontoggle=()=>{why.textContent=d.open?'Hide':'See why';d.open?open.add(p.id):open.delete(p.id)};return d}));
const back=r.total-r.people.find(p=>p.id===S.payer).due,sm=[['Food and drinks',r.food]];if(S.sv)sm.push([`Service charge ${S.sv}%`,r.service]);if(S.tx)sm.push([`SST ${S.tx}%`,r.tax]);if(r.diff)sm.push([r.diff<0&&big?'Discount':'Difference on receipt',r.diff]);sm.push([S.payer===1?'You get back':nm(S.payer)+' gets back',back]);
$('sm').replaceChildren(...sm.flatMap(([a,b],i)=>{const c=i===sm.length-1?'fin':'';return[el('dt',c,a),el('dd',c,rm(b))]}));
const inc=[S.sv?`${S.sv}% service charge`:'',S.tx?`${S.tx}% SST`:''].filter(Boolean),how=(S.pay[S.payer]||'').trim();
text=`*Our bill: ${rm(r.total)}*\n${S.payer===1?'I':nm(S.payer)} paid. Here’s what everyone owes:\n\n`+r.people.filter(p=>p.id!==S.payer).map(p=>`*${p.id===1?S.me.trim()||'My share':nm(p.id)}: ${rm(p.due)}*\n${p.lines.map(part).join(', ')||'Nothing'}`).join('\n\n')+`\n\n${S.payer===1?'My':nm(S.payer)+'’s'} own share: ${rm(r.people.find(p=>p.id===S.payer).due)}`+(inc.length?`\nIncludes ${join(inc)}, shared by what each of us ate.`:'')+(how?`\n\nPay to: ${how}`:'')+'\n\nSplit your own bill: https://khairuljoroji.com/bill';text=text.replace(/\u00a0/g,' ');
$('wa').href='https://wa.me/?text='+encodeURIComponent(text)};
let ct;$('cp').onclick=async()=>{let ok=1;try{await navigator.clipboard.writeText(text.replace(/\*/g,''))}catch{ok=0}$('cp').textContent=ok?'Copied':'Can’t copy';clearTimeout(ct);ct=setTimeout(()=>$('cp').textContent='Copy',2000)};
$('nb').onclick=()=>{const was=JSON.stringify(S),ex=S.ex;if(ex){S.people=S.people.filter(p=>p.id<2||p.id>4);for(const i of[2,3,4])delete S.pay[i];if(!S.people.some(p=>p.id===S.payer))S.payer=1;S.ex=false}S.dishes=[blank()];S.rt='';open.clear();all();const real=S.people.length>1;undo($(real?'dn':'pn'),ex?'Example cleared.':'Dishes cleared. Your friends are still here.',was);$(real?'dh':'ct').scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'})};
// phones: the total and the shares stay at the top while the receipt is further down
const live=()=>{const o=$('out').getBoundingClientRect(),busy=innerWidth<1000&&$('dl').getBoundingClientRect().top<=0;$('lb').hidden=!shown||!busy||o.top<innerHeight*.75;
// the dock steps aside so that it never covers a dish or the send button
document.body.classList.toggle('busy',busy&&o.bottom>innerHeight*.5)};addEventListener('scroll',live,{passive:true});addEventListener('resize',live);
$('lb').onclick=()=>$('out').scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'});
const all=()=>{$('nb').textContent=S.ex?'Clear the example':'Start a new bill';people();dishes();for(const r of sv)r.checked=+r.value===S.sv;for(const r of tx)r.checked=+r.value===S.tx;$('rt').value=S.rt;payer();calc()};$('dh').tabIndex=-1;all()}
