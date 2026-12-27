// Made from weather.html by _dev/wxlive.js: do not edit here. Weather: Open-Meteo.com, CC BY 4.0
const LW=(()=>{'use strict';
const LOC={paris:[48.8566,2.3522],mrs:[43.2965,5.3698],bcn:[41.3851,2.1734],pmi:[39.5696,2.6502],sea:[38.5,8],pmo:[38.1157,13.3615],rom:[41.9028,12.4964],svn:[44.309,8.4772],ala:[43.2389,76.8897]};
// out: hours spent outside, local time (24+ is after midnight). t: usual low and high for the date, 2017–2026, shown only without a forecast.
// x: one more place that matters that day. fix: things the plan needs whatever the weather, as [drawing, name].
const SHOES=['shoes','Удобная обувь'],CHURCH=['shirt','Закрытые плечи'],VATICAN=['shirt','Закрытые плечи и колени'];
const D=[
{d:'2026-12-31',w:'чт',c:'Париж',s:'Новый год у башни',l:'paris',img:'d31',out:[[15,17],[20,25]],t:[3.3,8.5],x:['ala','2026-12-31',2,'Алматы перед вылетом','в 02:00 ощущается как'],fix:[['socks','Тёплые носки']],stand:1},
{d:'2027-01-01',w:'пт',c:'Париж',s:'Орсе, Эйфелева башня, Сена',l:'paris',img:'d1',out:[[10,19]],t:[3.1,8.1],fix:[SHOES]},
{d:'2027-01-02',w:'сб',c:'Париж',s:'Лувр, Нотр-Дам, Марэ',l:'paris',img:'louvre',out:[[8,20]],t:[3.2,9],fix:[SHOES]},
{d:'2027-01-03',w:'вс',c:'Марсель',s:'Поезд и посадка на лайнер',l:'mrs',img:'d3',out:[[11,14],[17,19]],t:[5.9,12],x:['paris','2027-01-03',6,'Париж утром','в 06:00 ощущается как'],fix:[['swim','Купальник в ручной клади']],deck:1},
{d:'2027-01-04',w:'пн',c:'Барселона',s:'Саграда Фамилия, Готический квартал',l:'bcn',img:'d4',out:[[9,18]],t:[5.4,14.4],fix:[SHOES,CHURCH]},
{d:'2027-01-05',w:'вт',c:'Пальма',s:'Собор и замок Бельвер',l:'pmi',img:'d5',out:[[9,16]],t:[7.4,14.1],fix:[SHOES,CHURCH]},
{d:'2027-01-06',w:'ср',c:'День в море',s:'Бассейны, спа, шоу',l:'sea',img:'ship2',out:[[10,17]],t:[12.9,14.9],fix:[['swim','Купальник и шлёпанцы'],['dress','Нарядное на ужин']],deck:1},
{d:'2027-01-07',w:'чт',c:'Палермо',s:'Рынок, собор, мозаики',l:'pmo',img:'d7',out:[[8,15]],t:[9.1,14.3],fix:[SHOES,VATICAN]},
{d:'2027-01-08',w:'пт',c:'Рим',s:'Ватикан и собор Святого Петра',l:'rom',img:'d8',out:[[9,17]],t:[3.3,11.9],fix:[SHOES,VATICAN]},
{d:'2027-01-09',w:'сб',c:'Савона',s:'Старый город и крепость',l:'svn',img:'d9',out:[[10,16]],t:[4,10.8],fix:[['shoes','Нескользкая обувь']]},
{d:'2027-01-10',w:'вс',c:'Марсель',s:'Дорога домой',l:'mrs',img:'d10',out:[[9,12]],t:[5.4,10.4],fix:[['puffer','Зимняя куртка в руки, не в чемодан']]},
{d:'2027-01-11',w:'пн',c:'Алматы',s:'Прилёт в 04:40',l:'ala',out:[[4,7]],t:[-8.2,1.4],fix:[]}];
const $=q=>document.querySelector(q),deg=x=>`${Math.round(x)}°`.replace(/^-0°/,'0°').replace('-','−'),pad=n=>String(n).padStart(2,'0');
const iso=t=>`${t.getFullYear()}-${pad(t.getMonth()+1)}-${pad(t.getDate())}`,gap=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5);
const KEY='family-trip-weather-3',KEYS=Object.keys(LOC),MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
let store=null;try{store=JSON.parse(localStorage[KEY])}catch{}

const S=p=>`<svg viewBox="0 0 30 30" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const sun=(x,y,r)=>`<g stroke="var(--sun)"><circle cx="${x}" cy="${y}" r="${r}" fill="var(--sun)"/>${[0,45,90,135,180,225,270,315].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return`<path d="M${(x+c*(r+3)).toFixed(1)} ${(y+s*(r+3)).toFixed(1)}L${(x+c*(r+5)).toFixed(1)} ${(y+s*(r+5)).toFixed(1)}"/>`}).join('')}</g>`;
const cloud=y=>`<path transform="translate(0 ${y})" d="M9 21h12a5 5 0 0 0 .6-9.96A7 7 0 0 0 8.2 12.1 4.5 4.5 0 0 0 9 21z" stroke="var(--dim)" fill="var(--bg)"/>`;
const IC={sun:S(sun(15,15,5)),moon:S('<path d="M20.5 18A8.5 8.5 0 0 1 12 6.5a8.5 8.5 0 1 0 8.5 11.5z" stroke="var(--dim)"/>'),part:S(sun(19,10,3.6)+cloud(3)),cloud:S(cloud(0)),fog:S(cloud(-4)+'<path d="M7 22h16M10 26h10" stroke="var(--dim)"/>'),rain:S(cloud(-4)+'<path d="M11 21l-1.5 4M16 21l-1.5 4M21 21l-1.5 4" stroke="var(--drop)"/>'),snow:S(cloud(-4)+'<path d="M10 22v0M15 25v0M20 22v0M12 27v0M18 28v0" stroke="var(--drop)" stroke-width="3"/>'),storm:S(cloud(-4)+'<path d="M16 19l-3 4h4l-3 4" stroke="var(--sun)"/>')};
const isSnow=c=>c>=71&&c<=77||c===85||c===86,wet=c=>c>=51;
const icon=(c,night)=>c>=95?'storm':isSnow(c)?'snow':wet(c)?'rain':c>=45?'fog':c===3?'cloud':night?'moon':c===2?'part':'sun';
// one hour at a place; null when the forecast doesn't reach that far
function hour(l,date,h){const f=store&&store.data[l];if(!f)return null;const x=new Date(Date.parse(date+'T00:00Z')+h*36e5).toISOString().slice(0,13)+':00',i=f.time.indexOf(x);if(i<0||f.temperature_2m[i]==null||f.apparent_temperature[i]==null)return null;const H=h%24;
 return{h:H,k:x,t:f.temperature_2m[i],a:f.apparent_temperature[i],p:f.precipitation_probability[i]||0,mm:f.precipitation[i]||0,c:f.weather_code[i]||0,g:f.wind_gusts_10m[i]||0,night:f.is_day[i]===0,m:f.models?f.models[i]:[]}}
// date and hour right now at a place, e.g. 2027-01-01T14:00
const nowAt=l=>{const o=store&&store.off&&store.off[l];return o==null?'':new Date(Date.now()+o*1000).toISOString().slice(0,13)+':00'};
// One model's run can swing by ten degrees a week ahead. So the next two days use the detailed local forecast, and later hours the average of the separate forecasts.
const MODELS=['best_match','ecmwf_ifs025','gfs_seamless','icon_seamless'];
function blend(h,off){const o={time:h.time,temperature_2m:[],apparent_temperature:[],precipitation_probability:[],precipitation:[],weather_code:[],wind_gusts_10m:[],is_day:[],models:[]},soon=Date.now()+48*36e5,at=(k,m,i)=>{const v=h[k+'_'+m];return v?v[i]:null};
 h.time.forEach((t,i)=>{let ms=MODELS.filter(m=>at('temperature_2m',m,i)!=null&&at('apparent_temperature',m,i)!=null);
  // best_match is often a copy of one of the others: count it once
  if(ms.slice(1).some(m=>at('temperature_2m',m,i)===at('temperature_2m','best_match',i)&&at('apparent_temperature',m,i)===at('apparent_temperature','best_match',i)))ms=ms.filter(m=>m!=='best_match');
  const near=Date.parse(t+':00Z')-off*1000<soon&&at('temperature_2m','best_match',i)!=null;o.models.push(near?[]:MODELS.map(m=>ms.includes(m)?at('apparent_temperature',m,i):null));if(near)ms=['best_match'];
  const avg=k=>{const v=ms.map(m=>at(k,m,i)).filter(x=>x!=null);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length*10)/10:null};
  for(const k of['temperature_2m','apparent_temperature','precipitation','wind_gusts_10m'])o[k].push(avg(k));o.precipitation_probability.push(Math.round(avg('precipitation_probability')||0));
  // the sky: rain or snow only if at least half of the forecasts say so, then the middle one
  const c=ms.map(m=>at('weather_code',m,i)).filter(x=>x!=null).sort((a,b)=>a-b),w=c.filter(wet),pick=w.length&&w.length*2>=c.length?w:c.filter(x=>!wet(x));o.weather_code.push(pick.length?pick[Math.floor((pick.length-1)/2)]:0);
  o.is_day.push(MODELS.map(m=>at('is_day',m,i)).find(x=>x!=null)??1)});return o}
// how far the separate forecasts are apart for these hours: [lowest, highest], or null when they agree
function apart(hs){const R=MODELS.map((_,k)=>hs.map(x=>x.m[k])).filter(v=>v.length&&v.every(x=>x!=null)).map(v=>[Math.min(...v),Math.max(...v),v.reduce((a,b)=>a+b,0)/v.length]);if(R.length<2)return null;const av=R.map(x=>x[2]);return Math.max(...av)-Math.min(...av)>=5?[Math.min(...R.map(x=>x[0])),Math.max(...R.map(x=>x[1]))]:null}
function look(d){let hs=[];for(const[a,b]of d.out)for(let h=a;h<b;h++){const x=hour(d.l,d.d,h);if(x)hs.push(x)}
 const need=d.out.reduce((n,[a,b])=>n+b-a,0);
 if(hs.length<need)return{usual:1,lo:d.t[0],hi:d.t[1],fl:d.t[0]-2,fh:d.t[1]-2,p:0,mm:0,g:0,hs:[]};
 // today only the hours that are left count, so the evening advice isn't about the morning
 const n0=nowAt(d.l),left=n0.slice(0,10)===d.d?hs.filter(x=>x.k>=n0):[];if(left.length)hs=left;
 const mx=k=>Math.max(...hs.map(x=>x[k])),mn=k=>Math.min(...hs.map(x=>x[k])),mm=hs.reduce((s,x)=>s+x.mm,0),p=mx('p');
 // a wet icon only when rain is likely or clearly forecast, otherwise the most common sky
 const w=hs.filter(x=>wet(x.c)),cnt={};let ic;if(w.length&&(p>=50||mm>=1))ic=icon(Math.max(...w.map(x=>isSnow(x.c)?90:x.c))===90?75:Math.max(...w.map(x=>x.c)),0);
 else{for(const x of hs){const k=icon(wet(x.c)?3:x.c,x.night);cnt[k]=(cnt[k]||0)+1}ic=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0]}
 return{lo:mn('t'),hi:mx('t'),fl:mn('a'),fh:mx('a'),apart:apart(hs),p,mm,g:mx('g'),ic,snow:ic==='snow',sunny:(ic==='sun'||ic==='part')&&hs.filter(x=>!x.night&&x.c<=2).length>=3,hs}}
// ---- drawings of clothes, 64 by 64
const K=p=>`<svg viewBox="0 0 64 64" fill="none" stroke="#1c2227" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ARMS=c=>`<path d="M20 14L9 22 5 47l8 2 5-17M44 14l11 8 4 25-8 2-5-17" fill="${c}"/>`;
const jacket=(c,x,hem=52)=>ARMS(c)+`<path d="M20 14c3-3 7-4 12-4s9 1 12 4l2 18v${hem-32}H18V32z" fill="${c}"/>`+x;
const DR={
puffer:K(jacket('#a9c0d2','<path d="M24 12c0-7 16-7 16 0l-3 6H27z" fill="#8aa6bc"/><path d="M32 18v36M18 28h28M18 37h28M18 46h28M8 30l7 2M7 39l8 2M56 30l-7 2M57 39l-8 2"/>',54)),
coat:K(jacket('#c9b79f','<path d="M25 11l7 13 7-13M32 24v34"/><path d="M36 32v0M36 40v0M36 48v0" stroke-width="3.4"/><path d="M22 44h6"/>',58)),
warm:K(jacket('#a9c0d2','<path d="M24 12c0-7 16-7 16 0l-3 6H27z" fill="#8aa6bc"/><path d="M32 18v34M22 41h6M36 41h6"/>')),
light:K(jacket('#bcd0c3','<path d="M26 10l6 6 6-6M32 16v34M18 45h28M22 36l5-3M42 36l-5-3"/>',50)),
wind:K(jacket('#bcd0c3','<path d="M24 12c0-7 16-7 16 0l-3 6H27z" fill="#9dbbaa"/><path d="M32 18v34"/><path d="M22 34c3-3 5 3 8 0M36 34c3-3 5 3 6 0M22 42c3-3 5 3 8 0M36 42c3-3 5 3 6 0" stroke-width="1.8"/>')),
sweater:K(jacket('#e3c9a4','<path d="M25 11c2 5 12 5 14 0"/><path d="M18 47h28M24 47v5M29 47v5M35 47v5M40 47v5M6 43l8 2M58 43l-8 2"/><path d="M19 27l4 4 4.500-4 4.500 4 4.500-4 4.500 4 4-4"/>')),
hat:K('<path d="M11 33C11 17 20 11 28 11s17 6 17 22z" fill="#d9a49c"/><rect x="8" y="31" width="40" height="10" rx="4" fill="#eac5bf"/><circle cx="28" cy="8" r="4" fill="#eac5bf"/><path d="M38 60V49c0-4 3-6 6-6h4c4 0 7 3 7 7v10z" fill="#d9a49c"/><path d="M38 52c-4-3-7 0-5 3l5 5M38 56h17"/>'),
scarf:K('<path d="M14 18c4 10 32 10 36 0 4 4 3 11-2 14-9 5-23 5-32 0-5-3-6-10-2-14z" fill="#d9a49c"/><path d="M36 34l3 23h11l-4-26" fill="#eac5bf"/><path d="M39 51h10M42 57v3M46 57v3"/>'),
umbrella:K('<path d="M6 32C8 17 19 9 32 9s24 8 26 23c-4-4-9-4-13 0-4-4-9-4-13 0-4-4-9-4-13 0-4-4-9-4-13 0z" fill="#a9c0d2"/><path d="M32 5v4M32 32v20c0 7-9 7-9 1"/>'),
rain:K(jacket('#ecd38b','<path d="M24 12c0-7 16-7 16 0l-3 6H27z" fill="#dcbf6c"/><path d="M32 18v38"/><path d="M36 28v0M36 36v0M36 44v0" stroke-width="3.4"/>',56)),
boots:K('<path d="M20 8h18v28c0 4 16 4 18 14v5H20z" fill="#c9b79f"/><path d="M20 49h36M20 16h18M38 26h-6M38 32h-6"/>'),
shoes:K('<path d="M6 26c5 4 12 3 16-3 6 8 14 12 26 14 7 1 10 4 10 11H6z" fill="#dfe5e8"/><path d="M6 43h52M27 28l-4 4M33 32l-4 4M39 35l-3 4"/>'),
glasses:K('<circle cx="18" cy="34" r="11" fill="#7f8c97"/><circle cx="46" cy="34" r="11" fill="#7f8c97"/><path d="M29 32c2-2 4-2 6 0M7 32L4 24M57 32l3-8"/><path d="M13 32l5-5M41 32l5-5" stroke="#fff"/>'),
swim:K('<path d="M18 6v10c0 6-2 8-2 14 6 0 12 8 13 26h6c1-18 7-26 13-26 0-6-2-8-2-14V6M18 16c5 8 23 8 28 0" fill="#9fc6cf"/>'),
socks:K('<path d="M24 7h16v26c0 4-2 6-5 9L23 54c-8 7-17-2-11-9l12-13z" fill="#d9a49c"/><path d="M24 15h16M13 44l10 10"/>'),
thermo:K(jacket('#dfe5e8','<path d="M25 11c2 5 12 5 14 0M26 42c-3-4 3-6 0-10M32 42c-3-4 3-6 0-10M38 42c-3-4 3-6 0-10"/>')),
shirt:K(jacket('#e6e0ee','<path d="M26 10l6 7 6-7M32 17v35"/><path d="M36 26v0M36 34v0M36 42v0" stroke-width="3.4"/>')),
dress:K('<path d="M23 6v8l3 12L13 56h38L38 26l3-12V6l-9 8z" fill="#d3b7cf"/><path d="M26 26h12M26 56l3-18M38 56l-3-18"/>'),
tee:K('<path d="M22 12L7 22l6 11 6-4v25h26V29l6 4 6-11-15-10c-4 6-16 6-20 0z" fill="#dfe5e8"/>')};
// what to wear, worked out from the forecast: [drawing, name], most important first
function advice(d,w){const o=[],f=w.fl+(w.fh-w.fl)*.3-(d.stand?2:0),windy=!w.usual&&w.g>=45,gale=windy||!w.usual&&d.deck&&w.g>=30,wet=!w.usual&&(w.p>=60||w.mm>=2),maybe=!w.usual&&(w.p>=30||w.mm>=.5);
 o.push(f<-8?['puffer','Тёплый пуховик']:f<3?['puffer','Пуховик или пальто']:f<8?[gale?'wind':'warm',gale?'Тёплая куртка от ветра':'Тёплая куртка']:f<13?[gale?'wind':'light',gale?'Куртка от ветра':'Лёгкая куртка']:f<18?['light','Лёгкая кофта']:['tee','Футболка']);
 if(w.snow)o.push(['boots','Зимняя обувь']);else if(maybe)o.push(windy?['rain','Дождевик вместо зонта']:['umbrella',wet?'Зонт':'Зонт с собой']);
 if(f<-8)o.push(['thermo','Термобельё']);
 if(f<13)o.push(['sweater',f<3?'Тёплый свитер':'Свитер']);
 if(f<3)o.push(['hat','Шапка и перчатки']);
 if(f<8)o.push(['scarf','Шарф']);
 if(w.sunny)o.push(['glasses','Солнечные очки']);
 return o.concat(d.fix.map(i=>i===SHOES&&(wet||w.snow)?['boots','Обувь, которая не промокнет']:i))}
const span=(a,b)=>Math.round(a)===Math.round(b)?deg(a):`${deg(a).slice(0,-1)}…${deg(b)}`,key=a=>a.map(x=>x[1]).join(', '),kit=a=>`<ul class="kit">${a.map(x=>`<li>${DR[x[0]]}${x[1]}</li>`).join('')}</ul>`;
const when=s=>`${+s.slice(8,10)} ${MON[+s.slice(5,7)-1]}`,NIGHT='<svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h200v120H0z" fill="#3c4f63"/><circle cx="150" cy="26" r="9" fill="#f3e9cf"/><path d="M0 92l28-34 18 18 30-46 26 38 18-20 34 42 18-16 28 30v16H0z" fill="#6f8599"/><path d="M76 30l-13 20 9 3 6-5 7 7 5-5zM28 58L18 70l8-1 4 4 7-6zM120 48l-9 10 8 5 9-4z" fill="#fff"/><path d="M0 104l40-10 50 8 60-10 50 10v18H0z" fill="#e6ecf0"/></svg>';

let told=()=>{},failed=false;const render=()=>{},stamp=s=>{if(s!=='load'){failed=s==='fail';told()}};
let busy=false;
async function load(){if(busy)return;busy=true;stamp('load');const stop=new AbortController,tm=setTimeout(()=>stop.abort(),15000);
 try{const u='https://api.open-meteo.com/v1/forecast?latitude='+KEYS.map(k=>LOC[k][0])+'&longitude='+KEYS.map(k=>LOC[k][1])+'&hourly=temperature_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_gusts_10m,is_day&timezone=auto&start_date=2026-12-31&end_date=2027-01-11&models='+MODELS;
  const r=await fetch(u,{signal:stop.signal,cache:'no-store'});if(!r.ok)throw Error(r.status);const j=await r.json();if(!Array.isArray(j)||j.length!==KEYS.length)throw Error('shape');
  const data={},off={};j.forEach((x,i)=>{off[KEYS[i]]=x.utc_offset_seconds;data[KEYS[i]]=blend(x.hourly,x.utc_offset_seconds)});
  // what the forecast said the last time it was loaded on an earlier day
  let prev=store&&store.prev;if(store&&iso(new Date(store.at))!==iso(new Date())){const W=D.map(look);prev={date:iso(new Date(store.at)),days:W.map((w,i)=>w.usual?null:[w.fl,w.fh,key(advice(D[i],w))])}}
  store={at:Date.now(),data,off,prev};try{localStorage[KEY]=JSON.stringify(store)}catch{}render();stamp()}
 catch{render();stamp('fail')}finally{clearTimeout(tm);busy=false}}

const stale=()=>!store||Date.now()-store.at>18e5;
const dayText=t=>`${t.getDate()} ${MON[t.getMonth()]}`,at_=()=>{const t=new Date(store.at);return(iso(t)===iso(new Date())?'сегодня':dayText(t))+` в ${pad(t.getHours())}:${pad(t.getMinutes())}`};
// weather.html may have saved a newer forecast in the meantime
const again=()=>{try{const s=JSON.parse(localStorage[KEY]);if(s&&(!store||s.at>store.at)){store=s;failed=false;told()}}catch{}if(!document.hidden&&stale())load()};
return{LOC,IC,deg,span,hour,look,advice,nowAt,when:at_,DR,made:()=>dayText(new Date(store.at)),day:n=>D[n===31?0:n],
note:()=>failed?`Нет связи. Показан прогноз, загруженный ${at_()}.`:`Прогноз обновлён ${at_()}.`,
start(f){told=f;load();document.addEventListener('visibilitychange',()=>{if(!document.hidden)again()});addEventListener('pageshow',e=>{if(e.persisted)again()});addEventListener('online',load);setInterval(again,6e5)}}})();
