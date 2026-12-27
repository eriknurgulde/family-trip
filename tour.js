'use strict';
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=()=>innerWidth<1000;
const mins=t=>+t.slice(0,2)*60+ +t.slice(3),dayOf=n=>DAYS.find(d=>d.n===+n),short=d=>(d.s1||d.c);
// photos that show an event exactly but were only used as the day photo
const ALSO={'1-5':'d1','8-4':'d8','9-0':'d9','31-6':'d31'};
const photo=(d,k)=>ALSO[d.n+'-'+k]||d.s[k][6]||0;
const I=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={plane:I('<path d="M10.5 13.5 3 11l1.5-1.5 7 .5L16 5.300c1-1 2.600-1.400 3.300-.8.6.7.2 2.300-.8 3.300L14 12.500l.5 7L13 21z"/><path d="m8 16-3.500.500M8 16l-.5 3.500"/>'),
ship:I('<path d="M3 14h18l-2.500 5h-13z"/><path d="M6 14v-3.500h11.500V14M8.500 10.500V7.500H15v3M11 7.500V4h2.500v3.500"/><path d="M2 22c1.700 0 1.700-1 3.300-1s1.700 1 3.400 1 1.600-1 3.300-1 1.700 1 3.300 1 1.700-1 3.400-1 1.600 1 3.300 1"/>'),
train:I('<path d="M7 3h10a2 2 0 0 1 2 2v9a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V5a2 2 0 0 1 2-2zM5 11h14M8 21l1.500-3M16 21l-1.500-3"/><path d="M8.500 14.500h.01M15.500 14.500h.01"/>'),
bus:I('<rect x="4" y="4" width="16" height="14" rx="2.500"/><path d="M4 11h16M7 18v2.500M17 18v2.500M8 14.500h.01M16 14.500h.01"/>'),
car:I('<path d="M4 17v-4.500L6 7h12l2 5.500V17zM4 12.500h16M6 17v2.500M18 17v2.500"/><path d="M7.500 14.800h.01M16.500 14.800h.01"/>'),
food:I('<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-7M17 14c-2.500 0-3-2-3-5s1.500-6 3-6z"/>'),
bed:I('<path d="M3 19V6M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-8v6"/><circle cx="6.500" cy="12" r="1.800"/>'),
church:I('<path d="M12 2v5M10 4h4M12 7l-5 5v9h10v-9zM7 14l-4 2.500V21h4M17 14l4 2.500V21h-4M10.500 21v-3.500a1.500 1.500 0 0 1 3 0V21"/>'),
pool:I('<path d="M8 15V6a2.500 2.500 0 0 1 5 0M15 15V6a2.500 2.500 0 0 1 5 0M8 9h7M8 12h7"/><path d="M2 19c1.700 0 1.700-1 3.300-1s1.700 1 3.400 1 1.600-1 3.300-1 1.700 1 3.300 1 1.700-1 3.400-1 1.600 1 3.300 1"/>'),
show:I('<path d="M4 4h16v3c-4 0-5 5-5 9M4 4v3c4 0 5 5 5 9M4 7v13h3M20 7v13h-3M10 20h4"/>'),
shop:I('<path d="M5 8h14l1 13H4zM9 10V6a3 3 0 0 1 6 0v4"/>'),
museum:I('<path d="M3 9l9-5 9 5zM5 9v9M9.500 9v9M14.500 9v9M19 9v9M3 21h18M4 18h16"/>'),
castle:I('<path d="M4 21V5h3v3h3V5h4v3h3V5h3v16zM10 21v-4a2 2 0 0 1 4 0v4"/>'),
star:I('<path d="M12 3c-.5 7-2.500 13-6 18M12 3c.5 7 2.500 13 6 18M8.600 15h6.800M10.300 9.500h3.400"/>'),
walk:I('<circle cx="13" cy="4" r="1.700"/><path d="M9 21l2.500-6L9.500 12.500 11 8l3 1 2 3 2.500 1M11 8 8 9.500 7 13M11.500 15l3 2 1 4"/>'),
metro:I('<circle cx="12" cy="12" r="9"/><path d="M8 16V8.500l4 5 4-5V16"/>'),
sun:I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M19 5l-1.700 1.700M6.700 17.300 5 19"/>'),
x:I('<path d="M5 5l14 14M19 5 5 19"/>'),l:I('<path d="M15 4l-8 8 8 8"/>'),r:I('<path d="M9 4l8 8-8 8"/>'),plus:I('<path d="M12 5v14M5 12h14"/>'),minus:I('<path d="M5 12h14"/>'),rl:I('<path d="M4 5v5h5"/><path d="M4.600 10A8 8 0 1 1 4 14"/>'),rr:I('<path d="M20 5v5h-5"/><path d="M19.400 10A8 8 0 1 0 20 14"/>'),home:I('<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.500" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>')};
const icon=s=>IC[s[10]]||IC.walk,byTr=t=>/Пешком|пешком|Рядом/.test(t)?IC.walk:/Метро/.test(t)?IC.metro:/Такси|Машина/.test(t)?IC.car:/автобус|Автобус/.test(t)?IC.bus:/Поезд/.test(t)?IC.train:IC.plane;
const plural=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c;
// ---- real time of each event, in its own time zone
const off=s=>s[7]===ALA[0]?5:s[7]===SAW[0]?3:1;
const when=(d,s)=>Date.UTC(d.n===31?2026:2027,d.n===31?11:0,d.n+(s[0]==='04:40'?1:0),0,mins(s[0])-off(s)*60);
const flat=DAYS.flatMap(d=>d.s.map((s,k)=>({d,s,k,t:when(d,s)})));
const nowAt=()=>flat.findLastIndex(f=>f.t<=Date.now());
function count(){const left=Math.ceil((flat[0].t-Date.now())/864e5);if(left>0)return`До вылета ${left} ${plural(left,'день','дня','дней')}`;const i=nowAt(),n=flat[i+1];return n?`Дальше в ${n.s[0]}: ${n.s[2]}`:'Мы уже дома'}
// ---- the strip of days
const strip=$('strip');
const chip=(h,a,b,label)=>`<button class="chip" data-go="${h}" aria-label="${label}"><small>${a}</small><b>${b}</b></button>`;
strip.innerHTML=chip('trip','31.12 – 11.01','Вся поездка','Вся поездка')+DAYS.map(d=>chip(d.n,`${d.ws}, ${d.n} ${d.n===31?'дек':'янв'}`,short(d),`${d.w}, ${d.n} ${d.m}, ${d.c}`)).join('')+chip('cruise','7 ночей','Круиз','Круиз')+chip('info','список дел','Перед вылетом','Перед вылетом: список дел, интернет, багаж и деньги');
// ---- pieces of the panel
const PORTS=DAYS.filter(d=>d.ch==='cruise'),sheet=$('sheet'),top_=$('top'),scroll=$('scroll'),cards=$('cards'),body=$('body');
const TAG={b:'<span class="tag b">Забронировано</span>',s:'<span class="tag">По расписанию лайнера</span>','':'<span class="tag">Предложение</span>'};
const thumb=(p,s)=>p?`<img class="th" src="img/${p}-s.webp" alt="" loading="lazy">`:s?`<span class="th ic">${icon(s)}</span>`:'';
const steps=(d,k)=>`<ol class="steps" style="--n:${d.s.length}">${d.s.map((s,i)=>`<li class="${k===undefined?'':i<k?'done':i===k?'on':''}"><button data-go="${d.n}-${i}" aria-label="${i+1}. ${s[0]}, ${s[2]}" ${i===k?'aria-current="step"':''}><i>${i+1}</i></button></li>`).join('')}</ol>`;
const head=(t,s,extra='')=>`<div class="hd"><div class="ttl"><h2>${t}</h2><p>${s}</p></div>${extra}</div>`;
const wxBtn=d=>{const w=LW.look(LW.day(d.n));return`<button class="wxb" data-go="${d.n}-w" aria-label="Погода и одежда, ${wxWords(w)}">${w.usual?IC.sun:LW.IC[w.ic]}<b>${LW.deg(w.hi)}</b></button>`};
const topHtml=(a,d,k)=>d?head(k!==undefined&&k!=='w'?`<button data-go="${d.n}">${d.n===31&&k<3?'Летим в Париж':d.c}</button>`:d.c,`${d.ws}, ${d.n} ${d.m}`,wxBtn(d))+steps(d,k==='w'?undefined:k):a==='trip'?head('Наше семейное путешествие',`Париж и круиз. ${count()}`):a==='cruise'?head('Круиз на Costa Toscana','3–10 января, Средиземное море'):head('Перед вылетом','Отметки видны только на этом устройстве');
const card=(go,img,num,t,name,foot,cls='')=>`<button class="card ${cls}" data-go="${go}"><span class="ct"><span class="c1">${num?`<i>${num}</i>`:''}<b>${t}</b></span><strong>${name}</strong><small class="${/^</.test(foot)?'':'two'}">${foot}</small></span>${img}</button>`;
function cardsHtml(a,d){
 if(d)return card(d.n,thumb(d.img),'',`${d.s[0][0]} – ${d.s.at(-1)[0]}`,d.g,`${d.s.length} ${plural(d.s.length,'остановка','остановки','остановок')} за день`,'sum')+d.s.map((s,k)=>{const p=photo(d,k);return card(`${d.n}-${k}`,thumb(p,s),k+1,s[0],s[2],s[11]?byTr(s[11])+`<span>${s[11]}</span>`:s[5]||(s[1]==='b'?'Забронировано':s[1]==='s'?'По расписанию лайнера':d.city==='sea'?'На лайнере':''))}).join('');
 if(a==='trip')return DAYS.map(d=>card(d.n,thumb(d.img),'',`${d.ws}, ${d.n} ${d.m}`,d.c,d.g)).join('');
 if(a==='cruise')return PORTS.map(d=>card(d.n,thumb(d.img),'',`${d.ws}, ${d.n} ${d.m}`,d.c,d.city==='sea'?'Весь день на лайнере':d.n===3?'Посадка в 13:30, отплытие в 18:00':`Стоянка ${d.h}`)).join('')+card(10,thumb('d10'),'','вс, 10 января','Марсель','Приходим в 09:00 и сходим на берег');
 return''}
const portHtml=d=>d.port?`<dl class="port">${d.port.map(p=>`<div><dt>${p[1]}</dt><dd>${p[0]}</dd></div>`).join('')}</dl>`:'';
const wxWords=w=>w.usual?`обычно ${LW.span(w.lo,w.hi)}`:`${LW.span(w.lo,w.hi)}, ощущается как ${LW.span(w.fl,w.fh)}`;
const airAt=(d,s)=>{const l=d.city==='sea'?'sea':Object.keys(LW.LOC).find(k=>k!=='sea'&&Math.abs(LW.LOC[k][0]-s[8])<=.7&&Math.abs(LW.LOC[k][1]-s[7])<=1),i=d.s.indexOf(s),x=l&&LW.hour(l,LW.day(d.n).d,Math.round(mins(s[0])/60)+(s[0]==='04:40'?24:0));return x?`<div data-air="${i}"><dt>На улице</dt><dd>${LW.deg(x.t)}, ощущается как ${LW.deg(x.a)} <small>(прогноз, обновлён ${LW.when()})</small></dd></div>`:l?`<div data-air="${i}" hidden></div>`:''};
function detail(d,k){const s=d.s[k],[,b,n,w,how,cost,,x,y]=s,p=photo(d,k),air=airAt(d,s),facts=(how?`<div><dt>${/^Адрес/.test(how)?'Адрес':'Как добраться'}</dt><dd>${how.replace(/^Адрес: /,'')}</dd></div>`:'')+(cost?`<div><dt>Цена</dt><dd>${cost}</dd></div>`:'')+air;
 return`<article class="det">${p?`<button class="pic" data-photo="${p}" aria-label="Открыть фото: ${n}"><img src="img/${p}.webp" alt="${n}"></button>`:''}<div class="dt"><p class="when"><b>${s[0]}</b>${TAG[b]}</p><h3>${n}</h3>${w?`<p>${w}</p>`:''}${facts?`<dl class="facts">${facts}</dl>`:''}${d.port&&(b==='s'||/борт|Посадка/.test(n))?portHtml(d):''}${d.city==='sea'||b==='s'?'':`<a class="btn" href="https://www.google.com/maps/search/?api=1&query=${y},${x}" target="_blank" rel="noopener">Открыть в Google Картах</a>`}</div></article>`}
const listHtml=(d,k)=>`<ol class="list">${d.s.map((s,i)=>`<li class="${k===undefined?'':i<k?'done':i===k?'on':''}">${s[11]?`<p class="tr">${byTr(s[11])}${s[11]}</p>`:''}<button class="ev" data-go="${d.n}-${i}" ${i===k?'aria-current="true"':''}><i>${i+1}</i><span><b>${s[0]}</b><strong>${s[2]}</strong></span>${thumb(photo(d,i),s)}</button></li>`).join('')}</ol>`;
const wear=d=>`<button class="row wxrow" data-go="${d.n}-w">${IC.sun}<span><strong>Погода и что надеть</strong><small>${wxWords(LW.look(LW.day(d.n)))}</small></span>${IC.r}</button>`;
const credBtn='<a class="link" id="pdf" href="plan.pdf" target="_blank" rel="noopener">План в PDF</a><button class="link" data-cred type="button">Авторы фото, карты и погоды</button>';
const dayHtml=(d,k)=>(k===undefined?`<p class="lead">${d.p}</p>${portHtml(d)}`:'')+(k!==undefined?detail(d,k)+'<h3 class="sec">Весь день</h3>':'')+listHtml(d,k)+wear(d)+credBtn;
const DN={paris:'Париж',mrs:'Марсель',bcn:'Барселона',pmi:'Пальма',pmo:'Палермо',rom:'Рим',svn:'Савона',ala:'Алматы'};
// ---- clothes as pictures: [word in the advice, drawing, one or two words]
const G={coat:'<path d="M9 3h6l5 3.500 1.500 11H18V21H6v-3.500H2.500L4 6.500z"/><path d="M12 5v16M6 10v7.500M18 10v7.500M6 13h12M6 17h12M9 3l3 2.500L15 3"/>',
jacket:'<path d="M9 3h6l5 3.500 1.500 11H18V21H6v-3.500H2.500L4 6.500z"/><path d="M12 6v15M6 10v7.500M18 10v7.500M9 3l3 3 3-3M8.500 15.500v2M15.500 15.500v2"/>',
hood:'<path d="M8.500 8C7.500 3.500 10 2 12 2s4.500 1.500 3.500 6"/><path d="M8.500 7 4 9.500 2.500 18H6v3h12v-3h3.500L20 9.500 15.500 7c-1 2.500-6 2.500-7 0zM12 9v12M6 12v6M18 12v6"/>',
sweater:'<path d="M8.500 3.500 4 6 2.500 18H6v3h12v-3h3.500L20 6l-4.500-2.500c-1 2-6 2-7 0zM6 10v8M18 10v8M6 18.500h12"/><path d="m7.500 12 1.500 1.500 1.500-1.500 1.500 1.500 1.500-1.500 1.500 1.500 1.500-1.500"/>',
tee:'<path d="M8.500 4 3 7l2 4.500L7 11v9h10v-9l2 .5L21 7l-5.500-3c-1 2.500-6 2.500-7 0z"/>',
hat:'<path d="M5 15v-2a7 7 0 0 1 14 0v2"/><rect x="3.500" y="15" width="17" height="5" rx="2"/><circle cx="12" cy="4" r="1.800"/><path d="M8 15v5M12 15v5M16 15v5"/>',
scarf:'<path d="M6 5c3-2 9-2 12 0 1.500 2 .5 4.500-1 5.500-3 1.500-7 1.500-10 0C5.500 9.500 4.500 7 6 5zM7 5.500c3 2 7 2 10 0M13 11.500l-1 9.500h5l.5-11M13 18h4"/>',
sock:'<path d="M8 3h7v9l-1.500 6a4 4 0 0 1-4 3H6.500a2.500 2.500 0 0 1-1-4.700L8 14.500zM8 6.500h7"/>',
thermo:'<path d="M7 3h10l1.500 18H14l-2-11-2 11H5.500zM7 6h10"/>',
umb:'<path d="M12 2.500V4M3 13a9 9 0 0 1 18 0c-1-1.300-3-1.300-4.500 0-1-1.300-3.500-1.300-4.500 0-1-1.300-3.500-1.300-4.500 0-1.500-1.300-3.500-1.300-4.500 0zM12 13v6a2 2 0 0 0 4 0"/>',
shoe:'<path d="M3 8v8.500h18V15c0-2-2-2.500-4-3-2.500-.7-4-2-5-4.500-2 1.800-5 2-9 .5zM3 16.500V19h18v-2.500M12.500 11l2-1M15 12.500l1.500-1.200"/>',
boot:'<path d="M7 3h7v9c1 1.500 6 1 6 5v1H7zM5.500 18H20v3H5.500zM7 7h7"/>',
glass:'<path d="M2.500 9h19"/><path d="M4 9v3a3.500 3.500 0 0 0 7 0V9M13 9v3a3.500 3.500 0 0 0 7 0V9"/>',
swim:'<path d="M5 5h14l1.500 13-6 .5L12 11l-2.500 7.500-6-.5zM5 8.500h14M11 8.500v2.500M13 8.500v2.500"/>',
dress:'<path d="M9 2.500 8.500 7 9.500 11 5 21h14l-4.500-10 1-4L15 2.500M8.500 7c2 1.500 5 1.500 7 0M9.500 11h5"/>',
long:'<path d="M9 3 5 5.500 3.500 14H7v7h10v-7h3.500L19 5.500 15 3c-1 1.500-5 1.500-6 0zM7 9v5M17 9v5"/>',
bag:'<rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V4h6v3M9 11v5M15 11v5M8 20v1.500M16 20v1.500"/>'};
const WORDS=[[/^Пуховик/,'coat','Пуховик'],[/^Тёплая куртка/,'coat','Тёплая куртка'],[/^Лёгкая куртка/,'jacket','Лёгкая куртка'],[/^Кофта/,'jacket','Кофта'],[/^Футболка/,'tee','Футболка'],[/^Термобельё/,'thermo','Термобельё'],[/^Тёплый свитер/,'sweater','Тёплый свитер'],[/^Свитер/,'sweater','Свитер'],[/^Ещё один тёплый/,'sweater','Ещё один слой'],[/^Шапка/,'hat','Шапка, перчатки'],[/^Шарф/,'scarf','Шарф, шапка'],[/^Дождевик/,'hood','Дождевик'],[/^Куртка с капюшоном/,'hood','Капюшон'],[/онт/,'umb','Зонт'],[/^Непромокаемая/,'boot','Тёплая обувь'],[/не промокнешь/,'boot','Сухая обувь'],[/не скользит/,'boot','Обувь не скользкая'],[/^Удобная обувь/,'shoe','Удобная обувь'],[/^Солнечные/,'glass','Очки от солнца'],[/^Тёплые носки/,'sock','Тёплые носки'],[/^Купальник/,'swim','Купальник'],[/^Нарядная/,'dress','Нарядное'],[/^Плечи и колени/,'long','Закрыть колени'],[/^Плечи/,'long','Закрыть плечи'],[/^Зимняя куртка/,'coat','Куртку в руки'],[/^Одежда на завтра/,'bag','Одежда на завтра']];
const wearing=(D,w)=>LW.advice(D,w).map(x=>{const m=WORDS.find(y=>y[0].test(x[0]));return`<li>${I(G[m?m[1]:'bag'])}<b>${m?m[2]:x[0]}</b></li>`}).join('');
function wxHtml(d){const n=d.n,D=LW.day(n),w=LW.look(D),u=WX[n];let chart='';
 if(!w.usual){const SH=[7,9,11,13,15,17,19,21,23],H=SH.map(h=>LW.hour(D.l,D.d,h));if(H.every(Boolean)){const T=H.map(h=>h.t),a=Math.min(...T),z=Math.max(...T),X=i=>24+i*37.7,Y=t=>58-(t-a)/((z-a)||1)*28;chart=`<svg class="c" viewBox="0 0 350 96" role="img" aria-label="Температура в течение дня"><path d="M${SH.map((h,i)=>X(i).toFixed(1)+' '+Y(T[i]).toFixed(1)).join('L')}" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linejoin="round"/>${SH.map((h,i)=>i%2?'':`<circle cx="${X(i)}" cy="${Y(T[i])}" r="4" fill="currentColor"/><text x="${X(i)}" y="${Y(T[i])-11}" text-anchor="middle">${LW.deg(T[i])}</text><text class="h" x="${X(i)}" y="90" text-anchor="middle">${String(h).padStart(2,'0')}:00</text>`).join('')}</svg>`}}
 const now=LW.nowAt(D.l),c=now.slice(0,10)===D.d?LW.hour(D.l,D.d,+now.slice(11,13)):null,e=D.x&&LW.hour(D.x[0],D.x[1],D.x[2]),soon=Math.round((Date.parse(D.d)-Date.now())/864e5);
 const li=(a,b)=>`<div><dt>${a}</dt><dd>${b}</dd></div>`;let home='';if(n===10){const A=LW.day(11),v=LW.look(A);home=`<h3 class="sec">Прилёт в Алматы</h3><div class="wxh">${v.usual?IC.sun:LW.IC[v.ic]}<p><b>${LW.span(v.lo,v.hi)}</b>${v.usual?'обычно':`ощущается как <strong>${LW.span(v.fl,v.fh)}</strong>`}</p></div><ul class="kit">${wearing(A,v)}</ul>`}
 const rows=(c?li('Сейчас',`${LW.deg(c.t)}, ощущается как ${LW.deg(c.a)}`):'')+(e?li(D.x[3],`${LW.deg(e.t)}, ощущается как ${LW.deg(e.a)}`):'')+(w.usual?li('Дождь',`был ${u.wet} ${plural(u.wet,'раз','раза','раз')} за ${u.years} ${plural(u.years,'год','года','лет')}`):li(w.snow?'Снег':'Дождь',`вероятность ${w.p}%`)+li('Порывы ветра',`до ${Math.round(w.g)} км/ч`))+li('Закат',u.set);
 return`<div class="wth"><button class="link up" data-go="${n}">${IC.l}План дня</button>
 <div class="wxh">${w.usual?IC.sun:LW.IC[w.ic]}<p><b>${LW.span(w.lo,w.hi)}</b>${w.usual?'обычно в этот день':`ощущается как <strong>${LW.span(w.fl,w.fh)}</strong>`}</p>${!w.usual&&w.p>=30?`<span class="rain">${I(G.umb)}${w.p}%</span>`:''}</div>
 <h3 class="sec">Что надеть</h3><ul class="kit">${wearing(D,w)}</ul>${home}
 <details class="wxd"${wxOpen?' open':''}><summary>Подробнее${IC.r}</summary>${chart}<dl class="facts">${rows}</dl><ul class="wear">${LW.advice(D,w).map(x=>`<li><strong>${x[0]}</strong><span>${x[1]}</span></li>`).join('')}</ul></details>
 <p class="note" role="status">${w.usual?'Свежего прогноза пока нет.':LW.note()+(soon>7?' До этого дня больше недели, он ещё изменится.':'')}</p></div>`}
let wxOpen=false;document.addEventListener('toggle',e=>{if(e.target.className==='wxd')wxOpen=e.target.open},true);
// a new forecast changes the open page without moving it
function newWx(){const[a,k]=view.split('-'),d=dayOf(a);if(!d)return;const y=scroll.scrollTop,x=top_.querySelector('.wxb');if(x)x.outerHTML=wxBtn(d);if(k==='w')body.innerHTML=wxHtml(d);else{const r=body.querySelector('.wxrow');if(r)r.outerHTML=wear(d);body.querySelectorAll('[data-air]').forEach(e=>{e.outerHTML=airAt(d,d.s[e.dataset.air])})}scroll.scrollTop=y}

const dayRow=(d,x)=>`<button class="row day" data-go="${d.n}"><b>${d.n}<small>${d.ws}</small></b><span><strong>${d.c}</strong><small>${x}</small></span>${IC.r}</button>`;
const tripHtml=()=>`<p class="lead">Мы летим всей семьёй с 31 декабря по 11 января: сначала три дня в Париже, потом семь ночей на лайнере по Средиземному морю.</p>${DAYS.map(d=>dayRow(d,d.g)).join('')}<button class="row" data-go="cruise">${IC.ship}<span><strong>Круиз</strong><small>Жизнь на лайнере и стоянки</small></span>${IC.r}</button><button class="row" data-go="info">${IC.bed}<span><strong>Перед вылетом</strong><small>Список дел, интернет, багаж, деньги</small></span>${IC.r}</button>
<p class="note"><strong>Забронировано</strong> — время из ваших билетов. <strong>По расписанию лайнера</strong> — проверьте в приложении Costa App. <strong>Предложение</strong> — время можно менять как удобно.</p>${credBtn}`;
const ul=a=>`<ul class="ul">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const cruiseHtml=()=>`<p class="lead">Садимся на лайнер в Марселе в воскресенье, 3 января, в 13:30. Там же сходим в воскресенье, 10 января. По пути пять городов и один день в море.</p>${PORTS.map(d=>dayRow(d,d.city==='sea'?'Весь день на лайнере':d.n===3?'Посадка в 13:30, отплытие в 18:00':`Стоянка ${d.h}`)).join('')}${dayRow({...dayOf(10),c:'Марсель'},'Приходим в 09:00, сходим на берег')}
<p class="note">Это время из открытого расписания круиза. Проверьте его в приложении Costa App.</p>
<button class="pic" data-photo="ship" aria-label="Открыть фото лайнера"><img src="img/ship.webp" alt="Лайнер Costa вечером в огнях"></button><p class="note">На фото Costa Deliziosa, другой лайнер этой же компании.</p>
<h3 class="sec">Что включено</h3>${ul(['Основные рестораны и буфет','Четыре бассейна, джакузи и водные горки','Шоу в театре Colosseo каждый вечер','Спортзал на палубе 16','Вода, чай и кофе в буфете'])}
<h3 class="sec">За отдельную плату</h3>${ul(['Пиццерия Pummid’Oro, теппаньяки, суши, мороженое','Спа Solemio','Напитки в барах. Пакет напитков стоит около €35 в день','Wi-Fi','Сервисный сбор: по отзывам, около €12 за ночь со взрослого'])}
<h3 class="sec">В первый вечер</h3>${ul(['Забронируйте особые рестораны и шоу','Пройдите учебную тревогу','Установите приложение Costa App на каждый телефон'])}
<h3 class="sec">Не берите с собой</h3>${ul(['Утюг и кипятильник','Свою еду и напитки'])}<p class="note">Длина Costa Toscana — 337 м, на ней 20 палуб. Это больше, чем высота Эйфелевой башни.</p>${credBtn}`;
const FACTS=[['Интернет на берегу','Купите eSIM для Европы на каждый телефон. 10 ГБ на 30 дней стоят около $20, в Турции тоже работает. Установите её дома, через Wi-Fi.'],['Интернет на лайнере','Wi-Fi оплачивается за каждый телефон и каждый день. Цены по отзывам: только WhatsApp — от €5 до €6, соцсети — от €9 до €12, весь интернет — от €15 до €19. Точная цена указана в MyCosta.'],['Авиарежим в море','Включите авиарежим сразу после отплытия, а потом Wi-Fi. Мобильная связь самого лайнера может обойтись очень дорого.'],['Багаж','В билет Pegasus входит только одна маленькая сумка на человека: 40 × 30 × 15 см, до 3 кг. Чемоданы дешевле добавить на сайте, а не в аэропорту.'],['Деньги','Везде по маршруту платят в евро. Карты принимают почти везде. Немного наличных пригодится на рынках и в маленьких кафе.'],['Одежда','Советы по одежде на каждый день обновляются вместе с прогнозом, они в разделе «Погода и что надеть». Ещё понадобятся купальник, куртка для открытой палубы и один нарядный комплект для гала-вечера.']];
const infoHtml=()=>`<div class="todos">${TODO.map(t=>`<label class="todo"><input type="checkbox" id="t-${t[0]}"><span><strong>${t[1]}</strong><small>${t[2]}</small></span></label>`).join('')}</div>${FACTS.map(f=>`<h3 class="sec">${f[0]}</h3><p class="txt">${f[1]}</p>`).join('')}${credBtn}`;
// ---- views: trip, cruise, info, a day (7), an event (7-4) or the weather (7-w)
let view='',shownDay='',onView=()=>{},onMark=()=>{},onSheet=()=>{},onTurn=()=>{};
const parse=h=>{h=h.replace(/^#/,'').replace(/^[ds](?=\d)/,'');if(['trip','cruise','info'].includes(h))return h;const[n,k]=h.split('-'),d=dayOf(n);return d?(k==='w'?`${d.n}-w`:d.s[k]?`${d.n}-${+k}`:`${d.n}`):''};
let opening=null;const once=n=>{try{const k='open-'+n;if(sessionStorage[k])return false;sessionStorage[k]='1'}catch{if(once[n])return false;once[n]=1}return true};
const slide=(el,x,smooth)=>el.scrollTo({left:x,behavior:smooth&&!still?'smooth':'instant'});
let cardGoal=-1,cardT;
function toCard(i,smooth){const c=cards.children[i];if(!c)return;cardGoal=i;slide(cards,c.offsetLeft-16,smooth);clearTimeout(cardT);cardT=setTimeout(()=>cardGoal=-1,smooth?700:120)}
function show(v,how){const[a,kk]=v.split('-'),d=dayOf(a),k=kk===undefined||kk==='w'?kk:+kk,phone=small(),old=view,newDay=shownDay!==a;view=v;endOpening();
 document.documentElement.dataset.look=night(d,k==='w'?undefined:k)?'night':'day';
 top_.innerHTML=topHtml(a,d,k);document.body.classList.toggle('nocards',a==='info'||k==='w');
 if(newDay){shownDay=a;cards.innerHTML=cardsHtml(a,d)}
 const y=scroll.scrollTop;body.innerHTML=d?(k==='w'?wxHtml(d):phone?dayHtml(d,k):dayHtml(d)):a==='trip'?tripHtml():a==='cruise'?cruiseHtml():infoHtml();
 if(d&&!phone&&typeof k==='number'){const li=body.querySelectorAll('.list>li')[k];body.querySelectorAll('.list>li').forEach((e,i)=>e.className=i<k?'done':i===k?'on':'');li.querySelector('.ev').hidden=true;li.insertAdjacentHTML('beforeend',`<i class="num">${k+1}</i>`+detail(d,k))}
 if(phone||k==='w'||newDay&&typeof k!=='number')scroll.scrollTop=0;else{scroll.scrollTop=newDay?0:y;if(typeof k==='number'){const li=body.querySelector('.list>.on'),r=li.getBoundingClientRect(),s=scroll.getBoundingClientRect();if(r.top<s.top||r.bottom>s.bottom)scroll.scrollTop+=r.top-s.top-8}}
 if(a==='info')for(const t of TODO){const e=$('t-'+t[0]);try{e.checked=localStorage['t-'+t[0]]==='1'}catch{}e.onchange=()=>{try{localStorage['t-'+t[0]]=e.checked?'1':'0'}catch{}}}
 strip.querySelectorAll('.chip').forEach(e=>{const on=e.dataset.go===a;if(on)e.setAttribute('aria-current','true');else e.removeAttribute('aria-current');if(on&&(newDay||!old))slide(strip,Math.max(0,e.offsetLeft-(a==='trip'?0:Math.min(64,innerWidth*.16))),!!old)});
 const i=d?(typeof k==='number'?k+1:0):0;[...cards.children].forEach((c,j)=>c.classList.toggle('on',!!d&&j===i));if(how!=='swipe')toCard(i,!newDay);
 document.title=(d?(k==='w'?`Погода, ${d.n} ${d.m}`:typeof k==='number'?d.s[k][2]:`${d.c}, ${d.n} ${d.m}`):a==='cruise'?'Круиз':a==='info'?'Перед вылетом':'Париж и круиз: наше семейное путешествие');
 measure();if(phone){if(a==='info'||k==='w')snap('full');else if(how!=='swipe'&&(newDay||state==='full')||!old)snap(newDay||!old?'peek':'half')}
 if(d&&k===undefined&&OPENING[a]&&!still&&how!=='swipe'&&newDay&&once(a))startOpening(OPENING[a]);onView(v)}
// swiping the cards moves the map
let sw;cards.addEventListener('scroll',()=>{clearTimeout(sw);sw=setTimeout(()=>{if(cardGoal>=0){cardGoal=-1;return}const c=[...cards.children];if(!c.length)return;const w=c[1]?c[1].offsetLeft-c[0].offsetLeft:1,i=Math.max(0,Math.min(c.length-1,Math.round(cards.scrollLeft/w))),v=c[i].dataset.go;if(!dayOf(view.split('-')[0]))return onMark(v);if(v!==view){try{history.replaceState(null,'','#'+v)}catch{}show(v,'swipe')}},110)},{passive:true});
// ---- the sheet: peek, half, full. It follows the finger and settles by speed
let state='peek',SH={peek:250,half:450,full:700},h=250;
function measure(){if(!small()){sheet.style.transform='';return}const full=innerHeight-strip.offsetHeight-6;sheet.style.height=full+'px';const base=scroll.offsetTop,c=cards.offsetHeight;SH={full,peek:Math.min(full*.6,base+c+(c?6:60)+parseFloat(getComputedStyle(sheet).paddingBottom||0))};SH.half=Math.min(full-60,Math.max(SH.peek+150,innerHeight*.6))}
const place_=x=>{h=x;sheet.style.transform=`translate3d(0,${(SH.full-x).toFixed(1)}px,0)`;document.documentElement.style.setProperty('--sheet',Math.min(x,SH.half)+'px')};
function snap(s,quiet){const was=state;state=s;sheet.dataset.state=s;$('grab').setAttribute('aria-label',s==='full'?'Свернуть план':'Развернуть план');if(!small())return;place_(SH[s]);if(s!=='full'&&was==='full')scroll.scrollTop=0;if(!quiet&&was!==s)onSheet()}
const mapSheet=()=>Math.min(SH[state],SH.half);
{let g=null;sheet.addEventListener('touchstart',e=>{if(!small()||e.touches.length>1){g=null;return}const t=e.touches[0];g={x:t.clientX,y:t.clientY,h,mode:'',log:[[e.timeStamp,t.clientY]],inside:scroll.contains(e.target)}},{passive:true});
 sheet.addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;if(!g.mode){if(Math.hypot(dx,dy)<5)return;if(Math.abs(dx)>Math.abs(dy))g.mode='x';else if(state==='full'&&g.inside&&(scroll.scrollTop>0||dy<0))g.mode='y';else{g.mode='drag';g.y+=Math.sign(dy)*5;sheet.classList.add('drag')}}
  if(g.mode!=='drag')return;if(e.cancelable)e.preventDefault();g.log.push([e.timeStamp,t.clientY]);if(g.log.length>6)g.log.shift();const x=g.h-(t.clientY-g.y),lo=SH.peek,hi=SH.full;place_(x>hi?hi:x<lo?lo-(lo-x)*.3:x)},{passive:false});
 const end=()=>{if(!g)return;if(g.mode==='drag'){sheet.classList.remove('drag');const a=g.log[0],b=g.log.at(-1),v=(a[1]-b[1])/Math.max(16,b[0]-a[0]),goal=h+v*220;let s=Object.keys(SH).sort((p,q)=>Math.abs(SH[p]-goal)-Math.abs(SH[q]-goal))[0];const o=['peek','half','full'];if(Math.abs(v)>.45&&s===state)s=o[Math.max(0,Math.min(2,o.indexOf(state)+(v>0?1:-1)))];snap(s);if(g.mode==='drag')dragged=performance.now()}g=null};let dragged=0;
 sheet.addEventListener('touchend',end);sheet.addEventListener('touchcancel',end);sheet.addEventListener('click',e=>{if(performance.now()-dragged<120){e.stopPropagation();e.preventDefault()}},true);
 $('grab').onclick=()=>snap(state==='peek'?'half':state==='half'?'full':'peek')}
// ---- the opening: a few seconds, any touch goes straight through it
function startOpening(o){const e=document.createElement('div');e.id='open';e.innerHTML=`<h2>${o.title}</h2><p>${o.line}</p>`;document.body.append(e);let pic;if(o.pic){pic=document.createElement('div');pic.id='openpic';pic.innerHTML=`<i style="background-image:url(img/${o.pic}-s.webp)"></i><i style="background-image:url(img/${o.pic}.webp)"></i>`;$('stage').append(pic);const h=pic;setTimeout(()=>{h.classList.add('gone');e.classList.add('map')},1900);setTimeout(()=>h.remove(),2700)}else if(o!==OPENING[31])setTimeout(()=>e.classList.add('map'),1000);if(o.low)e.classList.add('low');setTimeout(()=>e.classList.add('out'),3350);document.body.classList.add('opening');opening={e,pic,t:setTimeout(()=>leaveOpening(),o.pic?3900:3600)}}
let onOpenEnd=()=>{};
function leaveOpening(cutShort){if(!opening)return;const{e,t,pic}=opening;clearTimeout(t);pic?.classList.add('gone');setTimeout(()=>pic?.remove(),600);opening=null;document.body.classList.remove('opening');e.classList.add('bye');setTimeout(()=>e.remove(),500);onOpenEnd(cutShort)}
function endOpening(){if(!opening)return;clearTimeout(opening.t);opening.e.remove();opening.pic?.remove();opening=null;document.body.classList.remove('opening')}
addEventListener('pointerdown',()=>{if(opening)leaveOpening(true)},true);
function go(v,push=true,how){v=parse(String(v))||'trip';if(push&&v!==view)try{history.pushState(null,'','#'+v)}catch{}show(v,how)}
addEventListener('popstate',()=>go(location.hash,false));
document.addEventListener('click',e=>{const c=e.target.closest('.card');if(c&&c.dataset.go===view&&small())return snap(state==='peek'?'half':'full');const g=e.target.closest('[data-go]');if(g)return go(g.dataset.go);
 if(e.target.closest('[data-cred]'))return $('cred').showModal();const p=e.target.closest('[data-photo]');if(p)openPhoto(p.dataset.photo)});
// ---- photos, full size
const box=$('box');let set_=[],at=0;
function openPhoto(p){const dd=dayOf(view.split('-')[0]);
 set_=dd?[[dd.img,dd.alt],...dd.s.map((s,k)=>[photo(dd,k),s[2]]).filter(x=>x[0]&&x[0]!==dd.img)]:[['ship','Costa Deliziosa, другой лайнер этой же компании'],...PORTS.map(d=>[d.img,d.alt])];
 at=Math.max(0,set_.findIndex(x=>x[0]===p));draw_();box.showModal()}
function draw_(){const[p,n]=set_[at],c=CRED.find(c=>c[0]===p);box.querySelector('img').src=`img/${p}.webp`;box.querySelector('img').alt=n;$('bt').textContent=n;const l=$('bl');l.textContent=c?`Фото: ${c[1]}, ${c[2]}`:'';l.href=c?c[5]:'#';l.hidden=!c;box.querySelectorAll('.l,.r').forEach(b=>b.hidden=set_.length<2)}
const step=i=>{at=(at+i+set_.length)%set_.length;draw_()};
for(const[q,i]of[['.l','l'],['.r','r'],['.c','x']])box.querySelector(q).innerHTML=IC[i];
box.querySelector('.l').onclick=()=>step(-1);box.querySelector('.r').onclick=()=>step(1);box.querySelector('.c').onclick=()=>box.close();
box.addEventListener('click',e=>{if(e.target.tagName==='FIGURE')box.close()});
let tx=0;box.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});box.addEventListener('touchend',e=>{const m=e.changedTouches[0].clientX-tx;if(Math.abs(m)>45)step(m<0?1:-1)});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||$('cred').open)return;const m=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(box.open){if(m){e.preventDefault();step(m)}return}
 if(opening)leaveOpening(true);
 if(e.shiftKey&&e.key.startsWith('Arrow')){e.preventDefault();return onTurn(e.key==='ArrowLeft'?-20:e.key==='ArrowRight'?20:0,e.key==='ArrowUp'?12:e.key==='ArrowDown'?-12:0)}
 if(e.key==='Escape'&&view.includes('-'))return go(view.split('-')[0]);
 if(m&&dayOf(view.split('-')[0])&&!/INPUT/.test(e.target.tagName)){const[n,k]=view.split('-'),i=flat.findIndex(f=>f.d.n===+n&&f.k===(+k||0)),f=flat[isNaN(+k)?(m>0?i:i-1):i+m];if(f){e.preventDefault();go(f.d.n+'-'+f.k)}}});
// ---- credits
for(const c of CRED){const l=document.createElement('li'),a=document.createElement('a');a.href=c[5];a.textContent=c[4];l.append(a,', автор '+c[1]+', ');if(c[3]){const b=document.createElement('a');b.href=c[3].replace('http:','https:');b.textContent=c[2];l.append(b)}else l.append(c[2]);$('cl').append(l)}
$('cred').querySelector('.x').innerHTML=IC.x;$('cred').querySelector('.x').onclick=()=>$('cred').close();
let was=small(),iw=innerWidth;addEventListener('resize',()=>{if(small()!==was){was=small();shownDay='';show(view)}else{measure();snap(state,true);if(innerWidth!==iw){iw=innerWidth;toCard([...cards.children].findIndex(c=>c.classList.contains('on')),false)}}});
document.fonts?.ready.then(()=>{measure();snap(state,true)});
// ---- if the map can't load, the route drawing takes its place
function noMap(){const T={mrs:['Марсель',14,-16,'start'],bcn:['Барселона',20,52,'start'],pmi:['Пальма',20,44,'start'],pmo:['Палермо',-14,52,'middle'],civ:['Рим',18,-10,'start'],svn:['Савона',14,-26,'start']};
 $('nomap').innerHTML=`<svg viewBox="0 0 1000 ${SVG.H}" role="img" aria-label="Маршрут круиза"><path class="l" d="${SVG.land}"/>${Object.values(SVG.rt).map(p=>`<path class="r" d="${p}"/>`).join('')}${Object.entries(SVG.pt).map(([k,[x,y]])=>`<circle cx="${x}" cy="${y}" r="11"/><text x="${x+T[k][1]}" y="${y+T[k][2]}" text-anchor="${T[k][3]}">${T[k][0]}</text>`).join('')}</svg><p>Карта не загрузилась. Проверьте интернет и обновите страницу. План, фото и погода работают и без карты.</p>`;$('nomap').hidden=false;$('ctl').hidden=true;endOpening();onView=()=>endOpening()}
for(const[i,c]of[['left','rl'],['right','rr'],['zin','plus'],['zout','minus'],['back','home']])$(i).innerHTML=IC[c];
{const i=nowAt();go(location.hash||(i>=0&&i<flat.length-1?`${flat[i].d.n}-${flat[i].k}`:'trip'),false)}
LW.start(newWx);
