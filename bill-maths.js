// Split the bill: all the maths, in whole sen so nothing gets lost.
(function(g){
// "12", "12.5", "RM 1,234.50" or "12,50" to sen. null when it isn't a price
const sen=t=>{t=String(t).replace(/rm|\s/gi,'');if(/^\d+,\d{1,2}$/.test(t))t=t.replace(',','.');t=t.replace(/,(?=\d{3})/g,'');if(!/^(\d+\.?\d*|\.\d+)$/.test(t))return null;return Math.round(parseFloat(t+'e2'))};
const rm=s=>(s<0?'-':'')+'RM\u00a0'+(Math.abs(s)/100).toFixed(2).replace(/\B(?=(\d{3})+\.)/g,',');
// shares a whole number of sen by weight. Left-over sen go to the largest remainders, then to `first`
const share=(total,w,first=0)=>{const sum=w.reduce((a,b)=>a+b,0);if(!sum)return w.map(()=>0);const ex=w.map(x=>total*x/sum),out=ex.map(x=>Math.floor(x+1e-7));let left=total-out.reduce((a,b)=>a+b,0);
const o=ex.map((x,i)=>[x-out[i],i]).sort((a,b)=>Math.abs(b[0]-a[0])>1e-6?b[0]-a[0]:(b[1]===first)-(a[1]===first)||a[1]-b[1]);for(let k=0;k<left;k++)out[o[k%o.length][1]]++;return out};
// people: [id], dishes: [{name,price (sen),who:[id], empty = everyone}], service and tax in %, receipt: sen or null
const split=({people,dishes,service,tax,receipt,payer})=>{const D=dishes.filter(d=>d.price>0),food=D.reduce((a,d)=>a+d.price,0),sc=Math.round(food*service/100),st=Math.round(food*tax/100),ours=food+sc+st,total=receipt>0&&food?receipt:ours;
const P=people.map(id=>({id,food:0,lines:[]}));for(const d of D){const w=d.who.filter(i=>people.includes(i)),W=w.length?w:people;for(const p of P)if(W.includes(p.id)){const a=d.price/W.length;p.food+=a;p.lines.push({name:d.name,of:W.length,amount:Math.round(a)})}}
const due=share(total,P.map(p=>p.food),people.indexOf(payer));P.forEach((p,i)=>{p.due=due[i];p.extra=p.due-p.lines.reduce((a,l)=>a+l.amount,0)});
return{food,service:sc,tax:st,ours,total,diff:total-ours,people:P}};
Object.assign(g,{billSen:sen,billRm:rm,billShare:share,billSplit:split});if(typeof module!=='undefined')module.exports={sen,rm,share,split}})(globalThis);
