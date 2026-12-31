// How I built this site: the before and after slider, and the line through the process
{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ba=document.querySelector('.ba');if(ba){let x=50,id=0,down=false,used=false;
const r=document.createElement('input');r.type='range';r.min=0;r.max=100;r.value=50;r.setAttribute('aria-label','Compare the first version with the live site');ba.append(r);
const set=v=>{x=cl(v,0,100);ba.style.setProperty('--x',x+'%');r.value=x;r.setAttribute('aria-valuetext',Math.round(x)+'% first version')};
const stop=()=>{used=true;cancelAnimationFrame(id);id=0};
const glide=(to,ms,then)=>{cancelAnimationFrame(id);const a=x,t0=performance.now(),f=t=>{const k=cl((t-t0)/ms,0,1),e=k<.5?2*k*k:1-(2-2*k)**2/2;set(a+(to-a)*e);if(k<1)id=requestAnimationFrame(f);else then&&then()};id=requestAnimationFrame(f)};
const at=e=>{const b=ba.getBoundingClientRect();return(e.clientX-b.left)/b.width*100};
ba.addEventListener('pointerdown',e=>{if(e.button)return;stop();down=true;ba.classList.add('drag');ba.setPointerCapture(e.pointerId);if(e.pointerType==='mouse')e.preventDefault();const v=at(e);if(calm||Math.abs(v-x)<6)set(v);else glide(v,180)});
ba.addEventListener('pointermove',e=>{if(down){cancelAnimationFrame(id);set(at(e))}});
for(const n of['pointerup','pointercancel'])ba.addEventListener(n,()=>{down=false;ba.classList.remove('drag')});
r.addEventListener('input',()=>{stop();set(+r.value)});
// one small move the first time it is seen, so people notice it can be dragged
if(!calm)new IntersectionObserver((e,o)=>{if(!e.at(-1).isIntersecting)return;o.disconnect();setTimeout(()=>{if(!used)glide(68,700,()=>glide(34,1000,()=>glide(50,700)))},500)},{threshold:.55}).observe(ba)}
const s=document.querySelector('.hw-steps');if(s){const ol=s.querySelector('ol'),L=[...ol.children],ln=document.createElement('div');ln.className='ln';ln.innerHTML='<i></i><b></b>';ln.setAttribute('aria-hidden','true');s.append(ln);
// the line sits beside the list, not inside it, because a list may only hold its items
s.style.position='relative';let row=true;
const size=()=>{const a=L[0],z=L.at(-1);row=a.offsetTop===z.offsetTop;ln.style.cssText=row?`top:${ol.offsetTop+6}px;width:${z.offsetLeft-a.offsetLeft}px`:`top:${ol.offsetTop+a.offsetTop+30}px;height:${z.offsetTop-a.offsetTop}px`;read()};
let q=0;const read=()=>{q=0;if(calm)return;const b=ln.getBoundingClientRect(),h=innerHeight,p=row?cl((h*.82-b.top)/(h*.42),0,1):cl((h*.62-b.top)/b.height,0,1);ln.style.setProperty('--p',p);L.forEach((l,k)=>l.classList.toggle('on',p>0&&p>=k/(L.length-1)-.015))};
if(!calm)s.classList.add('go');new ResizeObserver(size).observe(ol);addEventListener('scroll',()=>q||(q=requestAnimationFrame(read)),{passive:true})}}
