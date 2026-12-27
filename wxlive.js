// Made from _dev/weather-rules.html by _dev/wxlive.js: do not edit here. Weather: Open-Meteo.com, CC BY 4.0
const LW=(()=>{'use strict';
const LOC={paris:[48.8566,2.3522],mrs:[43.2965,5.3698],bcn:[41.3851,2.1734],pmi:[39.5696,2.6502],sea:[38.5,8],pmo:[38.1157,13.3615],rom:[41.9028,12.4964],svn:[44.309,8.4772],ala:[43.2389,76.8897]};
// out: hours spent outside, local time (24+ is after midnight). t: usual low and high for the date, 2017–2026, shown only without a forecast.
const SHOES=['Удобная обувь','Сегодня много ходим пешком.'],SHOULDERS='Плечи закрыты';
const D=[
{d:'2026-12-31',w:'чт',c:'Париж',s:'Прилёт и Новый год у башни',l:'paris',out:[[15,17],[20,25]],t:[3.3,8.5],x:['ala','2026-12-31',2,'В Алматы перед вылетом, в 02:00'],fix:[['Тёплые носки','Около полуночи долго стоим на площади Трокадеро.']],stand:1},
{d:'2027-01-01',w:'пт',c:'Париж',s:'Орсе, Эйфелева башня, Сена',l:'paris',out:[[10,19]],t:[3.1,8.1],fix:[SHOES,['Ещё один тёплый слой','Вечером на кораблике холоднее, чем в городе.']]},
{d:'2027-01-02',w:'сб',c:'Париж',s:'Лувр, Нотр-Дам, Марэ',l:'paris',out:[[8,20]],t:[3.2,9],fix:[SHOES]},
{d:'2027-01-03',w:'вс',c:'Марсель',s:'Поезд и посадка на лайнер',l:'mrs',out:[[11,14],[17,19]],t:[5.9,12],x:['paris','2027-01-03',6,'В Париже утром, в 06:00'],fix:[['Купальник в ручной клади','Чемоданы могут принести в каюту позже вас.']],deck:1},
{d:'2027-01-04',w:'пн',c:'Барселона',s:'Саграда Фамилия, Готический квартал',l:'bcn',out:[[9,18]],t:[5.4,14.4],fix:[SHOES,[SHOULDERS,'Саграда Фамилия — действующий храм.','закрытые плечи']]},
{d:'2027-01-05',w:'вт',c:'Пальма',s:'Собор и замок Бельвер',l:'pmi',out:[[9,16]],t:[7.4,14.1],fix:[SHOES,[SHOULDERS,'Заходим в собор.','закрытые плечи']]},
{d:'2027-01-06',w:'ср',c:'День в море',s:'Бассейны, спа, шоу',l:'sea',out:[[10,17]],t:[12.9,14.9],fix:[['Купальник и шлёпанцы','Для бассейнов и джакузи.','купальник'],['Нарядная одежда','Для ужина, если вечер торжественный.']],deck:1},
{d:'2027-01-07',w:'чт',c:'Палермо',s:'Рынок, собор, мозаики',l:'pmo',out:[[8,15]],t:[9.1,14.3],fix:[SHOES,['Плечи и колени закрыты','Заходим в собор и Палатинскую капеллу.','закрытые плечи и колени']]},
{d:'2027-01-08',w:'пт',c:'Рим',s:'Ватикан и собор Святого Петра',l:'rom',out:[[9,17]],t:[3.3,11.9],fix:[SHOES,['Плечи и колени закрыты','Иначе в Ватикан могут не пустить.','закрытые плечи и колени']]},
{d:'2027-01-09',w:'сб',c:'Савона',s:'Старый город и крепость',l:'svn',out:[[10,16]],t:[4,10.8],fix:[['Обувь, которая не скользит','Гуляем по стенам крепости.'],['Одежда на завтра','Оставьте её в каюте, когда выставите чемоданы.']]},
{d:'2027-01-10',w:'вс',c:'Марсель',s:'Дорога домой',l:'mrs',out:[[9,12]],t:[5.4,10.4],fix:[['Зимняя куртка в руках, не в чемодане','Она понадобится сразу после прилёта в Алматы.']]},
{d:'2027-01-11',w:'пн',c:'Алматы',s:'Прилёт в 04:40',l:'ala',out:[[4,7]],t:[-8.2,1.4],fix:[]}];
const $=q=>document.querySelector(q),deg=x=>`${Math.round(x)}°`.replace(/^-0°/,'0°').replace('-','−'),pad=n=>String(n).padStart(2,'0');
const iso=t=>`${t.getFullYear()}-${pad(t.getMonth()+1)}-${pad(t.getDate())}`,gap=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
const KEY='family-trip-weather-1',KEYS=Object.keys(LOC),MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
let store=null,open=null;try{store=JSON.parse(localStorage[KEY])}catch{}

const S=p=>`<svg viewBox="0 0 30 30" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const sun=(x,y,r)=>`<g stroke="var(--sun)"><circle cx="${x}" cy="${y}" r="${r}" fill="var(--sun)"/>${[0,45,90,135,180,225,270,315].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return`<path d="M${(x+c*(r+3)).toFixed(1)} ${(y+s*(r+3)).toFixed(1)}L${(x+c*(r+5)).toFixed(1)} ${(y+s*(r+5)).toFixed(1)}"/>`}).join('')}</g>`;
const cloud=y=>`<path transform="translate(0 ${y})" d="M9 21h12a5 5 0 0 0 .6-9.96A7 7 0 0 0 8.2 12.1 4.5 4.5 0 0 0 9 21z" stroke="var(--dim)" fill="var(--bg)"/>`;
const IC={sun:S(sun(15,15,5)),moon:S('<path d="M20.5 18A8.5 8.5 0 0 1 12 6.5a8.5 8.5 0 1 0 8.5 11.5z" stroke="var(--dim)"/>'),part:S(sun(19,10,3.6)+cloud(3)),cloud:S(cloud(0)),fog:S(cloud(-4)+'<path d="M7 22h16M10 26h10" stroke="var(--dim)"/>'),rain:S(cloud(-4)+'<path d="M11 21l-1.5 4M16 21l-1.5 4M21 21l-1.5 4" stroke="var(--drop)"/>'),snow:S(cloud(-4)+'<path d="M10 22v0M15 25v0M20 22v0M12 27v0M18 28v0" stroke="var(--drop)" stroke-width="3"/>'),storm:S(cloud(-4)+'<path d="M16 19l-3 4h4l-3 4" stroke="var(--sun)"/>')};
const isSnow=c=>c>=71&&c<=77||c===85||c===86,wet=c=>c>=51;
const icon=(c,night)=>c>=95?'storm':isSnow(c)?'snow':wet(c)?'rain':c>=45?'fog':c===3?'cloud':night?'moon':c===2?'part':'sun';
const WORD={sun:'ясно',moon:'ясно',part:'переменная облачность',cloud:'облачно',fog:'туман',rain:'дождь',snow:'снег',storm:'гроза'};

// one hour at a place; null when the forecast doesn't reach that far
function hour(l,date,h){const f=store&&store.data[l];if(!f)return null;const x=new Date(Date.parse(date+'T00:00Z')+h*36e5).toISOString().slice(0,13)+':00',i=f.time.indexOf(x);if(i<0||f.temperature_2m[i]==null||f.apparent_temperature[i]==null)return null;const H=h%24;
 return{h:H,k:x,t:f.temperature_2m[i],a:f.apparent_temperature[i],p:f.precipitation_probability[i]||0,mm:f.precipitation[i]||0,c:f.weather_code[i]||0,g:f.wind_gusts_10m[i]||0,night:f.is_day[i]===0}}
// date and hour right now at a place, e.g. 2027-01-01T14:00
const nowAt=l=>{const o=store&&store.off&&store.off[l];return o==null?'':new Date(Date.now()+o*1000).toISOString().slice(0,13)+':00'};
function look(d){let hs=[];for(const[a,b]of d.out)for(let h=a;h<b;h++){const x=hour(d.l,d.d,h);if(x)hs.push(x)}
 const need=d.out.reduce((n,[a,b])=>n+b-a,0);
 if(hs.length<need)return{usual:1,lo:d.t[0],hi:d.t[1],fl:d.t[0]-2,fh:d.t[1]-2,p:0,mm:0,g:0,hs:[]};
 // today only the hours that are left count, so the evening advice isn't about the morning
 const n0=nowAt(d.l),left=n0.slice(0,10)===d.d?hs.filter(x=>x.k>=n0):[];if(left.length)hs=left;
 const mx=k=>Math.max(...hs.map(x=>x[k])),mn=k=>Math.min(...hs.map(x=>x[k])),mm=hs.reduce((s,x)=>s+x.mm,0),p=mx('p');
 // a wet icon only when rain is likely or clearly forecast, otherwise the most common sky
 const w=hs.filter(x=>wet(x.c)),cnt={};let ic;if(w.length&&(p>=50||mm>=1))ic=icon(Math.max(...w.map(x=>isSnow(x.c)?90:x.c))===90?75:Math.max(...w.map(x=>x.c)),0);
 else{for(const x of hs){const k=icon(wet(x.c)?3:x.c,x.night);cnt[k]=(cnt[k]||0)+1}ic=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0]}
 return{lo:mn('t'),hi:mx('t'),fl:mn('a'),fh:mx('a'),p,mm,g:mx('g'),ic,snow:ic==='snow',sunny:(ic==='sun'||ic==='part')&&hs.filter(x=>!x.night&&x.c<=2).length>=3,hs}}
// items: [name, reason, short name for the one-line summary if it belongs there]
function advice(d,w){const o=[],why=w.usual?`Обычно в эти дни от ${deg(w.lo)} до ${deg(w.hi)}.`:Math.round(w.fl)===Math.round(w.fh)?`Ощущается как ${deg(w.fl)}.`:`Ощущается как ${deg(w.fl)}…${deg(w.fh)}.`,f=w.fl+(w.fh-w.fl)*.3-(d.stand?2:0),windy=!w.usual&&w.g>=45,gale=windy||!w.usual&&d.deck&&w.g>=30;
 const coat=f<-8?'Пуховик':f<3?'Пуховик или тёплое пальто':f<8?'Тёплая куртка':f<13?'Лёгкая куртка':f<18?'Кофта или ветровка':'Футболка, лёгкая кофта с собой';
 o.push([gale&&f<18?coat+' от ветра':coat,why+(gale?` Порывы ветра до ${Math.round(w.g)} км/ч${d.deck?', на палубе ещё сильнее':''}.`:''),f<-8?'Пуховик':f<3?'Пуховик или пальто':coat]);
 if(f<-8)o.push(['Термобельё','На улице мороз.','термобельё']);
 if(f<13)o.push([f<3?'Тёплый свитер':'Свитер',w.fh-w.fl>=6?'Днём заметно теплее, его можно будет снять.':'Надевайте под куртку.','свитер']);
 if(f<3)o.push(['Шапка, перчатки, шарф',d.stand?'Стоять холоднее, чем идти.':'Холодно, особенно на ветру.','шапка и перчатки']);else if(f<8)o.push(['Шарф и шапка',w.g>=35?'Будет ветрено.':'Утром и вечером прохладно.','шарф']);
 if(!w.usual){if(w.snow)o.push(['Непромокаемая тёплая обувь','Ожидается снег.','тёплая непромокаемая обувь']);
  else if(w.p>=60||w.mm>=2)o.push([windy?'Дождевик с капюшоном':'Зонт и непромокаемая обувь',`Вероятность дождя ${w.p}%.${windy?' Зонт может сломать ветром.':''}`,windy?'дождевик':'зонт']);
  else if(w.p>=30||w.mm>=.5)o.push([windy?'Куртка с капюшоном':'Небольшой зонт с собой',`Вероятность дождя ${w.p}%.`,windy?'капюшон':'зонт']);
  if(w.sunny)o.push(['Солнечные очки','Будет солнечно.','солнечные очки'])}
 let fix=d.fix;if(w.snow||w.p>=60||w.mm>=2)fix=fix.map(i=>i===SHOES?['Удобная обувь, в которой не промокнешь',SHOES[1]]:i);
 return o.concat(fix)}
const span=(a,b)=>Math.round(a)===Math.round(b)?deg(a):`${deg(a)}…${deg(b)}`,sum=a=>a.filter(x=>x[2]).map(x=>x[2]).join(', ');

let told=()=>{},failed=false;const render=()=>{},stamp=s=>{if(s!=='load'){failed=s==='fail';told()}};
let busy=false;
async function load(){if(busy)return;busy=true;stamp('load');const stop=new AbortController,tm=setTimeout(()=>stop.abort(),15000);
 try{const u='https://api.open-meteo.com/v1/forecast?latitude='+KEYS.map(k=>LOC[k][0])+'&longitude='+KEYS.map(k=>LOC[k][1])+'&hourly=temperature_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_gusts_10m,is_day&timezone=auto&forecast_days=16&past_days=14';
  const r=await fetch(u,{signal:stop.signal,cache:'no-store'});if(!r.ok)throw Error(r.status);const j=await r.json();if(!Array.isArray(j)||j.length!==KEYS.length)throw Error('shape');
  const data={};j.forEach((x,i)=>{const from=x.hourly.time.findIndex(t=>t>='2026-12-31'),end=x.hourly.time.findIndex(t=>t>='2027-01-12');data[KEYS[i]]=Object.fromEntries(Object.entries(x.hourly).map(([k,v])=>[k,from<0?[]:v.slice(from,end<0?undefined:end)]))});
  const off={};j.forEach((x,i)=>off[KEYS[i]]=x.utc_offset_seconds);
  // what the forecast said the last time it was loaded on an earlier day
  let prev=store&&store.prev;if(store&&iso(new Date(store.at))!==iso(new Date())){const W=D.map(look);prev={date:iso(new Date(store.at)),days:W.map((w,i)=>w.usual?null:[w.fl,w.fh,sum(advice(D[i],w))])}}
  store={at:Date.now(),data,off,prev};try{localStorage[KEY]=JSON.stringify(store)}catch{}render();stamp()}
 catch{render();stamp('fail')}finally{clearTimeout(tm);busy=false}}

const stale=()=>!store||Date.now()-store.at>18e5;
const date=t=>`${t.getDate()} ${MON[t.getMonth()]}`,when=()=>{const t=new Date(store.at);return(iso(t)===iso(new Date())?'сегодня':date(t))+` в ${pad(t.getHours())}:${pad(t.getMinutes())}`};
// weather.html may have saved a newer forecast in the meantime
const again=()=>{try{const s=JSON.parse(localStorage[KEY]);if(s&&(!store||s.at>store.at)){store=s;failed=false;told()}}catch{}if(!document.hidden&&stale())load()};
return{LOC,IC,WORD,deg,span,sum,hour,look,advice,nowAt,when,made:()=>date(new Date(store.at)),day:n=>D[n===31?0:n],
note:()=>failed?`Нет связи. Показан прогноз, загруженный ${when()}.`:`Прогноз обновлён ${when()}.`,
start(f){told=f;load();document.addEventListener('visibilitychange',()=>{if(!document.hidden)again()});addEventListener('pageshow',e=>{if(e.persisted)again()});addEventListener('online',load);setInterval(again,6e5)}}})();
