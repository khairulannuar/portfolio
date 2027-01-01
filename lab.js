// Lab: a small working piece of each tool
{const $=(s,r=document)=>[...r.querySelectorAll(s)],I=i=>document.getElementById(i),R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// leave: the planner's own maths, for Kuala Lumpur, from tomorrow on
const tl=I('tl'),mo=$('#tm span'),from=Math.max(0,Math.floor((Date.now()+288e5)/864e5)-Date.UTC(2027,0,1)/864e5+1),leave=()=>{const p=plan('kul',+tl.value,'mix',{from});tl.style.setProperty('--p',(tl.value-1)/29*100+'%');I('tv').textContent=tl.value;I('td').textContent=p.days;tl.setAttribute('aria-valuetext',`${tl.value} days of leave, ${p.days} days off`);const on=new Set(p.breaks.map(b=>dateOf(Math.min(b.s,364)).getUTCMonth()));mo.forEach((m,k)=>m.classList.toggle('on',on.has(k)))};tl.addEventListener('input',leave);leave();
// bill: the splitter's own maths
const who=$('.tr-who button'),bill=()=>{const on=who.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.textContent),r=billSplit({people:on,dishes:[{name:'Satay',price:3000,who:on}],service:10,tax:6,payer:on[0]});I('tp').textContent=on.length?billRm(Math.ceil(r.total/on.length)):'Tap a name'};
who.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');bill()}));bill();
// checker: the link goes along inside the browser, never in the address, like the box on Home
I('tf').addEventListener('submit',()=>{try{sessionStorage.kjl=I('tk').value.trim()}catch{}});
// colour: the same six colours as the dock. The small dock only opens on a first click, so it is opened for a moment
const pk=$('[data-pick]'),mark=()=>pk.forEach(b=>b.setAttribute('aria-pressed',b.dataset.pick===(R.dataset.c||'')));pk.forEach(b=>b.addEventListener('click',()=>{const n=document.querySelector('.dock nav'),m=n.classList.contains('min');n.classList.remove('min');n.querySelector(`.pal [data-set="${b.dataset.pick}"]`).click();if(m)n.classList.add('min')}));
// the page being checked, 36 by 18 squares: x, y, width, height. It is scanned once, then three things to fix get a number
const box=document.querySelector('.lab-chk'),cv=box.querySelector('canvas'),pins=$('i',box),P=[[0,0,6,2],[24,0,3,1],[28,0,3,1],[32,0,4,1],[0,4,36,6],[0,12,22,2],[0,15,30,1],[0,17,8,2]],pin=[[30,7],[22,13],[9,18]],END=1.6;let t=calm?END:0,id=0;
const draw=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;const d=Math.min(2,devicePixelRatio||1);cv.width=w*d;cv.height=h*d;const g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);const A=getComputedStyle(R).getPropertyValue('--acc').trim(),s=Math.min((w-32)/36,(h-20)/19),ox=(w-36*s)/2,oy=(h-19*s)/2,L=t>=END?99:t/1.5*20-.5;
for(const[x,y,W,H]of P)for(let j=y;j<y+H;j++)for(let i=x;i<x+W;i++){const hill=H===6&&(j-4)>=5-Math.max(0,4.4-Math.abs(i-11)*.55,3.2-Math.abs(i-24)*.5);g.fillStyle=j<L?(H===6&&!hill?A:'#0f0f10'):'rgb(0 0 0/.13)';g.fillRect(ox+i*s+s*.07,oy+j*s+s*.07,s*.86,s*.86)}
if(L<20){g.fillStyle='#0f0f10';g.fillRect(ox-12,oy+L*s-1,36*s+24,3)}pins.forEach((p,k)=>{p.style.left=ox+pin[k][0]*s+'px';p.style.top=oy+pin[k][1]*s+'px'})};
new ResizeObserver(draw).observe(cv);new MutationObserver(()=>{mark();draw()}).observe(R,{attributes:true,attributeFilter:['data-c']});mark();
if(!calm){box.classList.add('lab-an');new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting||id)return;o.disconnect();box.classList.add('lab-go');const a=performance.now(),f=n=>{t=Math.min(END,Math.max(0,n-a)/1000);draw();id=t<END?requestAnimationFrame(f):0};id=requestAnimationFrame(f)},{threshold:.5}).observe(box)}}
