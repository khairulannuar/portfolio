// Malaysia public holidays 2027 and the maths that finds the best days to take off. No server, no library.
// Dates: Prime Minister's Department list for 2027 (kabinet.gov.my, HKA_2027.pdf), states checked against several other lists on 1 Jan 2027.
// Each line: date, name, states, flags. m = the date can still move. r = replacement day. u = replacement day the state has not confirmed, so it is NOT counted as a day off.
const STATES={jhr:'Johor',kdh:'Kedah',ktn:'Kelantan',kul:'Kuala Lumpur',lbn:'Labuan',mlk:'Melaka',nsn:'Negeri Sembilan',phg:'Pahang',png:'Penang',prk:'Perak',pls:'Perlis',pjy:'Putrajaya',sbh:'Sabah',swk:'Sarawak',sgr:'Selangor',trg:'Terengganu'};
const FRI=['kdh','ktn','trg']; // Friday and Saturday weekend. Johor went back to Saturday and Sunday in 2025
const HOL=`01-01|New Year|-jhr kdh ktn pls trg
01-06|Israk and Mikraj|kdh nsn pls trg
01-14|Birthday of the Yang di-Pertuan Besar|nsn
01-22|Thaipusam|jhr kul nsn png prk pjy sgr
02-01|Federal Territory Day|kul lbn pjy
02-06|Chinese New Year|
02-07|Chinese New Year, second day|
02-08|Awal Ramadan|jhr kdh|m
02-08|Chinese New Year|-jhr kdh ktn trg|r
02-08|Chinese New Year|ktn trg|ru
02-09|Chinese New Year|jhr|rm
02-20|Declaration of Independence Day|mlk
02-24|Nuzul Al-Quran|ktn phg png prk pls sgr trg kul lbn pjy
03-04|Sultan of Terengganu’s coronation day|trg
03-10|Hari Raya Aidilfitri||m
03-11|Hari Raya Aidilfitri, second day||m
03-12|Hari Raya Aidilfitri, third day|mlk|m
03-23|Sultan of Johor’s birthday|jhr
03-26|Good Friday|sbh swk
03-30|Governor of Sabah’s birthday|sbh
04-26|Sultan of Terengganu’s birthday|trg
05-01|Labour Day|
05-02|Labour Day|ktn trg|ru
05-16|Arafah Day|ktn trg|m
05-17|Hari Raya Haji||m
05-17|Raja of Perlis’s birthday|pls
05-18|Hari Raya Haji, second day|kdh ktn pls trg|m
05-19|Raja of Perlis’s birthday|pls|rum
05-20|Wesak Day|
05-22|Hari Hol of Pahang|phg
05-30|Kaamatan|sbh lbn
05-31|Kaamatan, second day|sbh lbn
06-01|Kaamatan|sbh lbn|r
06-01|Gawai Dayak|swk
06-02|Gawai Dayak, second day|swk
06-06|Awal Muharram|
06-07|Agong’s birthday|
06-08|Awal Muharram|-kdh ktn trg swk|r
06-08|Awal Muharram|swk|ru
06-20|Sultan of Kedah’s birthday|kdh
07-07|George Town World Heritage Day|png
07-10|Governor of Penang’s birthday|png
07-11|Hari Hol of Johor|jhr
07-12|Hari Hol of Johor|jhr|r
07-22|Sarawak Day|swk
07-30|Sultan of Pahang’s birthday|phg
08-15|Maulidur Rasul|
08-16|Maulidur Rasul|-kdh ktn trg|r
08-24|Governor of Melaka’s birthday|mlk
08-31|Merdeka Day|
09-16|Malaysia Day|
09-29|Sultan of Kelantan’s birthday|ktn
09-30|Sultan of Kelantan’s birthday, second day|ktn
10-09|Governor of Sarawak’s birthday|swk
10-28|Deepavali|-swk|m
11-05|Sultan of Perak’s birthday|prk
12-11|Sultan of Selangor’s birthday|sgr
12-24|Christmas Eve|sbh
12-25|Christmas|
12-26|Israk and Mikraj|kdh nsn pls trg
12-26|Christmas|ktn|ru
12-27|Israk and Mikraj|nsn pls|r
12-27|Christmas|trg|ru`.split('\n').map(l=>{const[d,name,s='',f='']=l.split('|'),k=s.replace('-','').split(' ').filter(Boolean),not=s[0]==='-';
return{i:dayOf(d),name,has:c=>!k.length||k.includes(c)!==not,moves:f.includes('m'),rep:f.includes('r'),maybe:f.includes('u')}});
function dayOf(d){const[m,n]=d.split('-');return Math.round((Date.UTC(2027,m-1,n)-Date.UTC(2027,0,1))/864e5)}
const dateOf=i=>new Date(Date.UTC(2027,0,1+i));
const N=367; // the year and the first weekend of 2028, so that a break in the last week is counted whole
// one state's year: for each day, whether it is a weekend, its holidays and whether it is off
function yearOf(state){const w=FRI.includes(state)?[5,6]:[6,0],hs=HOL.filter(h=>h.has(state));
return Array.from({length:N},(_,i)=>{const d=dateOf(i),h=hs.filter(x=>x.i===i),sure=h.filter(x=>!x.maybe),weekend=w.includes(d.getUTCDay());return{i,weekend,hol:sure,maybe:h.filter(x=>x.maybe),off:weekend||sure.length>0}})}
// how much a break is worth in each style. 0 = not wanted
const STYLE={short:(l,c)=>l>=4&&l<=6?l:l===3?1.2:0,mix:(l,c)=>l>=4&&l<=10?l+(l>=9?3:0):l===3?1:0,long:(l,c)=>l>=9&&l<=17?l*1.3+4:l>=4&&l<9?l*.55:l===3?.5:0};
// best set of breaks for the leave days there are: every possible break is tried, then the best mix is built up day by day
function plan(state,leave,style='mix',{from=0,skip=[]}={}){const y=yearOf(state),no=new Set(skip),work=i=>i<0||i>=N||!y[i].off,starts=Array.from({length:N},()=>[]);
for(let s=0;s<N;s++){if(!work(s-1))continue;const take=[];for(let e=s;e<Math.min(N,s+17);e++){if(!y[e].off){if(e<from||no.has(e)||e>364)break;take.push(e);if(take.length>leave)break}
if(take.length&&work(e+1)){const v=STYLE[style](e-s+1,take.length);if(v)starts[s].push({s,e,take:[...take],v:v-take.length*.01-s*1e-5})}}}
const GAP=6,best=Array.from({length:N+GAP+2},()=>new Float64Array(leave+1)),pick=Array.from({length:N},()=>Array(leave+1).fill(null));
for(let i=N-1;i>=0;i--)for(let n=0;n<=leave;n++){best[i][n]=best[i+1][n];for(const b of starts[i]){const c=b.take.length;if(c>n)continue;const v=b.v+best[Math.min(N,b.e+1+GAP)][n-c];if(v>best[i][n]+1e-9){best[i][n]=v;pick[i][n]=b}}}
const breaks=[];for(let i=0,n=leave;i<N;){const b=pick[i][n];if(b){breaks.push({s:b.s,e:b.e,take:b.take,len:b.e-b.s+1});n-=b.take.length;i=b.e+1+GAP}else i++}
const used=breaks.reduce((a,b)=>a+b.take.length,0),inB=i=>breaks.some(b=>i>=b.s&&i<=b.e),free=[];
for(let i=0;i<N;i++)if(y[i].off&&work(i-1)){let e=i;while(!work(e+1))e++;if(e-i>=2&&!inB(i)&&i<365&&e>=from)free.push({s:i,e,len:e-i+1});i=e}
return{y,breaks,used,left:leave-used,days:breaks.reduce((a,b)=>a+b.len,0),free}}
if(typeof module!=='undefined')module.exports={STATES,FRI,HOL,dayOf,dateOf,yearOf,plan,N};
