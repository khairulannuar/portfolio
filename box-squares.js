// Quiet squares behind the "Is your website healthy?" box, with a soft light that passes now and then. app.js loads this when the box comes near
{const box=document.querySelector('.hc'),c=document.createElement('canvas'),g=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;c.setAttribute('aria-hidden','true');
c.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';box.style.cssText+=';position:relative;isolation:isolate;overflow:hidden';box.prepend(c);
const SWEEP=2800,REST=3200,rnd=(i,j)=>{const x=Math.sin(i*127.1+j*311.7)*43758.5453;return x-Math.floor(x)};let W,H,S,Q=[],raf=0,seen=0,t0=0,timer=0;
const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);const ph=1;S=W<700?11:14;Q=[];const n=Math.ceil(W/S),m=Math.ceil(H/S),oy=(H-m*S)/2,
// phones: the free corner beside the heading. Computers: the space between the heading and the field, up to the right edge
far=(x,y)=>ph?Math.max(0,Math.min(1,(x-W*.42)/(W*.4)))*Math.max(0,Math.min(1,(H*(W<700?.37:.56)-y)/(H*.16))):Math.max(0,Math.min(1,(x-W*.4)/(W*.36)));
for(let j=0;j<m;j++)for(let i=0;i<n;i++){const x=W-(i+1)*S,y=oy+j*S,f=far(x+S/2,y+S/2),r=rnd(i,j);if(f<=0||r>.25+f*.75)continue;Q.push({x,y,f,r:rnd(j+9,i+3)})}draw(-1)};
// p: how far the light is, 0 to 1 from left to right. -1: no light
const draw=p=>{g.clearRect(0,0,W,H);const a=W*(W<700?.35:.34),L=a+(W*1.25-a)*p;for(const q of Q){const d=p<0?-1:L-(q.x+(q.y-H/2)*.28),k=d>0&&d<150?(1-d/150)**1.6*Math.min(1,d/14):0;g.fillStyle=`rgba(0,0,0,${(.045+q.r*.085)*q.f})`;g.fillRect(q.x+1.5,q.y+1.5,S-3,S-3);if(k>.02){g.fillStyle=`rgba(255,255,255,${k*(q.r>.72?.95:.42)*(.35+.65*q.f)})`;g.fillRect(q.x+1.5,q.y+1.5,S-3,S-3)}}};
const step=now=>{const p=(now-t0)/SWEEP;if(!seen)return raf=0;if(p>=1){raf=0;draw(-1);timer=setTimeout(go,REST);return}draw(p);raf=requestAnimationFrame(step)},go=()=>{clearTimeout(timer);if(!seen||raf)return;t0=performance.now();raf=requestAnimationFrame(step)};
new ResizeObserver(size).observe(box);if(!calm)new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen)timer=setTimeout(go,500);else clearTimeout(timer)},{threshold:.3}).observe(box)}
