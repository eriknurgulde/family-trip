'use strict';
(async()=>{
const stage=$('stage'),sleep=ms=>new Promise(r=>setTimeout(r,ms));
let world,LEGS;
if(!window.maplibregl)return noMap();
try{[world,LEGS]=await Promise.all(['world.json','legs.json'].map(async f=>{const r=await fetch(f);if(!r.ok)throw 0;return r.json()}))}catch{return noMap()}
const FC=f=>({type:'FeatureCollection',features:f}),F=(type,coordinates,properties={})=>({type:'Feature',properties,geometry:{type,coordinates}}),EMPTY=FC([]);
const dec=e=>{let x=0,y=0;const o=[];for(let i=0;i<e.length;i+=2)o.push([(x+=e[i])/1e5,(y+=e[i+1])/1e5]);return o};
const p=NEUTRAL.day,src=['next','city','roads','parks','water','rail','bld','hot','sea','day','leg','done','veh','shadow','dock','walk','fix'];
const W=(a,b)=>['interpolate',['linear'],['zoom'],4,a,15,b],rnd={'line-cap':'round','line-join':'round'},ln=(id,source,color,width,o={})=>({id,type:'line',source,layout:rnd,paint:{'line-color':color,'line-width':width,...o}});
const bcol=q=>['case',['==',['get','lm'],1],q.lm,['==',['get','lm'],2],q.lm2,['==',['get','v'],0],q.w0||q.b0,['==',['get','v'],1],q.w1||q.b0,['interpolate',['linear'],['get','h'],8,q.b0,60,q.b1]];
let map;try{map=new maplibregl.Map({container:'map',attributionControl:false,center:[10,42],zoom:4.4,pitch:30,maxPitch:80,dragRotate:false,bearingSnap:0,boxZoom:false,renderWorldCopies:false,canvasContextAttributes:{antialias:true},fadeDuration:0,
style:{version:8,transition:{duration:still?0:900,delay:0},light:{anchor:'viewport',position:[1.3,210,38],color:'#ffffff',intensity:p.li},sources:Object.fromEntries([['world',{type:'geojson',data:world}],['edge',{type:'geojson',data:edges(world)}],...src.map(s=>[s,{type:'geojson',data:EMPTY}])]),
layers:[{id:'bg',type:'background',paint:{'background-color':p.sea}},
{id:'coast2',type:'line',source:'edge',maxzoom:11,layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':p.band,'line-width':['interpolate',['linear'],['zoom'],3,9,6,30,9,62],'line-opacity':['interpolate',['linear'],['zoom'],9,1,11,0]}},
{id:'coast',type:'line',source:'edge',maxzoom:11,layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':p.shoal,'line-width':['interpolate',['linear'],['zoom'],3,4,6,13,9,26],'line-opacity':['interpolate',['linear'],['zoom'],9,1,11,0]}},
{id:'world',type:'fill',source:'world',paint:{'fill-color':p.land,'fill-antialias':false}},{id:'fix',type:'fill',source:'fix',minzoom:11,paint:{'fill-color':p.sea}},{id:'city',type:'fill',source:'city',paint:{'fill-color':p.land,'fill-antialias':false}},{id:'parks',type:'fill',source:'parks',paint:{'fill-color':p.park}},{id:'water',type:'fill',source:'water',paint:{'fill-color':p.sea}},
{id:'shore',type:'line',source:'water',minzoom:11.5,layout:{'line-join':'round'},paint:{'line-color':p.shoal,'line-width':['interpolate',['linear'],['zoom'],12,3,16,22],'line-blur':['interpolate',['linear'],['zoom'],12,2,16,18]}},
{id:'rail',type:'line',source:'rail',minzoom:12,paint:{'line-color':p.rail,'line-width':1.4}},
{id:'r1',type:'line',source:'roads',minzoom:12.5,filter:['<',['get','k'],3],layout:rnd,paint:{'line-color':p.r1,'line-width':['interpolate',['exponential',1.6],['zoom'],12.5,['*',.5,['get','k']],16,['*',3.4,['get','k']]]}},
{id:'r3g',type:'line',source:'roads',minzoom:11,filter:['==',['get','k'],3],layout:rnd,paint:{'line-color':p.r3,'line-opacity':0,'line-width':['interpolate',['exponential',1.5],['zoom'],12,7,16,46],'line-blur':['interpolate',['exponential',1.5],['zoom'],12,6,16,38]}},
{id:'r3',type:'line',source:'roads',minzoom:10,filter:['==',['get','k'],3],layout:rnd,paint:{'line-color':p.r3,'line-width':['interpolate',['exponential',1.5],['zoom'],11,1,16,11]}},
ln('sea0','sea','#ffffff',W(1.6,3),{'line-opacity':.75,'line-dasharray':[1.5,2.2]}),
{id:'shadow',type:'fill',source:'shadow',paint:{'fill-color':'#03103a','fill-opacity':.3,'fill-antialias':false}},
{id:'bld',type:'fill-extrusion',source:'bld',minzoom:12,paint:{'fill-extrusion-color':bcol(p),'fill-extrusion-height':['get','h'],'fill-extrusion-base':['coalesce',['get','b'],0],'fill-extrusion-opacity':1}},
{id:'hot',type:'fill-extrusion',source:'hot',minzoom:12,paint:{'fill-extrusion-color':p.hot,'fill-extrusion-height':['get','h']}},
ln('next','next',p.next,W(2.6,4.5),{'line-dasharray':[.1,2]}),ln('dayc','day',p.cas,W(4.5,8)),ln('day','day',p.line,W(2.4,4),{'line-opacity':.6}),
ln('legc','leg',p.cas,W(7,14)),ln('leg0','leg',p.line,W(4,8)),ln('done','done',p.line,W(4.5,8.5)),
{id:'walk0',type:'circle',source:'walk',paint:{'circle-radius':18,'circle-color':p.line,'circle-opacity':.3,'circle-pitch-alignment':'map'}},{id:'walk',type:'circle',source:'walk',paint:{'circle-radius':9,'circle-color':p.line,'circle-stroke-color':'#fff','circle-stroke-width':3}},
...['dock','veh'].map(s=>({id:s,type:'fill-extrusion',source:s,paint:{'fill-extrusion-color':['get','c'],'fill-extrusion-height':['get','h'],'fill-extrusion-base':['get','b'],'fill-extrusion-vertical-gradient':false}}))]}})}catch{return noMap()}
const set=(s,d)=>map.getSource(s).setData(d);
await new Promise(r=>map.once('load',r));
let phase='',now=p;
function light(d,k){const n=night(d,k)?'night':'day',q=NEUTRAL[n];if(n===phase)return;phase=n;now=q;const s=(l,a,v)=>map.setPaintProperty(l,a,v);
 for(const l of['water','fix'])s(l,'fill-color',q.sea);s('bg','background-color',q.sea);for(const l of['world','city'])s(l,'fill-color',q.land);s('parks','fill-color',q.park);for(const l of['coast','shore'])s(l,'line-color',q.shoal);s('coast2','line-color',q.band);s('rail','line-color',q.rail);s('r1','line-color',q.r1);for(const l of['r3','r3g'])s(l,'line-color',q.r3);s('r3g','line-opacity',q.glow);for(const l of['day','leg0','done'])s(l,'line-color',q.line);for(const l of['dayc','legc'])s(l,'line-color',q.cas);for(const l of['walk0','walk'])s(l,'circle-color',q.line);s('next','line-color',q.next);
 s('hot','fill-extrusion-color',q.hot);s('bld','fill-extrusion-color',bcol(q));map.setLight({anchor:'viewport',position:[1.3,210,38],color:q.lt,intensity:q.li});
 map.setSky({'sky-color':q.sky,'horizon-color':`rgb(${q.haze})`,'fog-color':`rgb(${q.haze})`,'fog-ground-blend':.8,'horizon-fog-blend':.6,'sky-horizon-blend':.3});
 $('haze').style.background=`linear-gradient(180deg,rgba(${q.haze},0) 30%,rgba(${q.haze},${q.hz}) 49%,rgba(${q.haze},${q.hz*.75}) 56%,rgba(${q.haze},0))`;air()}
// ---- haze on the horizon, and the glow and sparkle of the Eiffel Tower
const tw=$('tower');tw.innerHTML=Array.from({length:64},(_,i)=>{const h=Math.random()**1.25,a=.5*Math.exp(-h*3.300)+.012;return`<i style="left:${(50+(Math.random()*2-1)*a*100).toFixed(1)}%;bottom:${(h*100).toFixed(1)}%;animation-delay:${(-Math.random()*1.1).toFixed(2)}s;animation-duration:${(.28+Math.random()*.5).toFixed(2)}s"></i>`}).join('');
function air(){const f={w:stage.clientWidth,h:stage.clientHeight},P=map.getPitch()*Math.PI/180,D=1.5*f.h,y=f.h/2-.85*D/Math.tan(Math.max(.02,P)),hz=$('haze');hz.style.opacity=map.getPitch()>58?1:0;hz.style.transform=`translateY(${Math.max(-460,y-230).toFixed(0)}px)`;
 const z=map.getZoom(),on=now.halo&&z>12.2&&(shown==='paris');tw.style.opacity=on?now.halo:0;if(on){const c=cur(),m=mx(EIF),b=proj(m,c,f),px=512*2**z/(40075017*Math.cos(EIF[1]*Math.PI/180)),t=proj(m,c,f,330*px),h=Math.max(8,b[1]-t[1]);tw.style.setProperty('--h',h+'px');tw.style.height=h+'px';tw.style.width=h*.38+'px';tw.style.transformOrigin='50% 100%';tw.style.transform=`translate(${(b[0]-h*.19).toFixed(1)}px,${t[1].toFixed(1)}px) skewX(${(-Math.atan((t[0]-b[0])/h)/RAD).toFixed(2)}deg)`}}
let spT;const sparkle=ms=>{if(still)return;clearTimeout(spT);tw.classList.add('sparkle');spT=setTimeout(()=>tw.classList.remove('sparkle'),ms)};
// open sea just outside a detailed town, where the coarse world map puts land
set('fix',FC([[[13.3705,38.1318],[13.3745,38.14],[13.378,38.152],[13.42,38.165],[13.47,38.12],[13.425,38.098],[13.395,38.106],[13.3778,38.1145],[13.3778,38.1318],[13.3705,38.1318]]].map(r=>F('Polygon',[r]))));
// ---- shapes: local units, x right, y forward, one unit = whole length
const R=(w,a,b)=>[[-w,a],[w,a],[w,b],[-w,b]],mir=q=>q.map(([x,y])=>[-x,y]);
const wing=[[.04,.12],[.5,-.13],[.5,-.2],[.04,-.08]],tail=[[.03,-.36],[.19,-.46],[.19,-.5],[.03,-.45]],eng=[[.15,.1],[.2,.1],[.2,-.02],[.15,-.02]];
const PLANE=[[[[0,.5],[.03,.46],[.05,.38],[.05,-.3],[.02,-.5],[-.02,-.5],[-.05,-.3],[-.05,.38],[-.03,.46]],.05,.15,'#ffffff'],[wing,.07,.09,'#8ea4b3'],[mir(wing),.07,.09,'#8ea4b3'],[tail,.12,.135,'#8ea4b3'],[mir(tail),.12,.135,'#8ea4b3'],[eng,.02,.07,'#c9352b'],[mir(eng),.02,.07,'#c9352b'],[[[-.012,-.32],[.012,-.32],[.012,-.5],[-.012,-.5]],.15,.24,'#c9352b'],[[[-.012,-.4],[.012,-.4],[.012,-.5],[-.012,-.5]],.24,.31,'#c9352b']];
const hull=[[0,.5],[.035,.42],[.062,.3],[.062,-.48],[-.062,-.48],[-.062,.3],[-.035,.42]];
const SHIP=[[hull,0,.03,'#c9352b'],[hull,.03,.07,'#ffffff'],[R(.06,-.46,.33),.07,.12,'#f2f5f7'],[R(.055,-.44,.3),.12,.15,'#ffffff'],[R(.05,-.38,.24),.15,.17,'#7fc6da'],[R(.03,-.05,.2),.17,.185,'#ffffff'],[R(.025,-.32,-.22),.17,.25,'#e9c23a'],[R(.025,-.32,-.22),.25,.262,'#1d4f91']];
const TRAIN=[[[[-.045,-.5],[.045,-.5],[.045,.4],[.02,.5],[-.02,.5],[-.045,.4]],0,.1,'#ffffff'],[[[-.048,-.49],[.048,-.49],[.048,.38],[-.048,.38]],.025,.055,'#a1006b'],[R(.03,-.48,.36),.1,.115,'#b9c3c9']];
const CAR=[[R(.23,-.5,.5),.05,.24,'#c9352b'],[R(.2,-.36,.2),.24,.42,'#2b343c'],[R(.19,-.32,.14),.42,.45,'#c9352b']];
const place=(parts,[x,y],brg,m,alt=0)=>{const a=brg*Math.PI/180,c=Math.cos(a),s=Math.sin(a),ky=1/111320,kx=ky/Math.cos(y*Math.PI/180);return parts.map(([q,b,h,col])=>{const r=q.map(([u,v])=>[x+(u*c+v*s)*m*kx,y+(-u*s+v*c)*m*ky]);r.push(r[0]);return F('Polygon',[r],{b:alt+b*m,h:alt+h*m,c:col})})};
const mpp=lat=>78271.5*Math.cos(lat*Math.PI/180)/2**map.getZoom();
// ---- routes
const gc=(a,b,n=70)=>{const r=Math.PI/180,v=([l,t])=>[Math.cos(t*r)*Math.cos(l*r),Math.cos(t*r)*Math.sin(l*r),Math.sin(t*r)],A=v(a),B=v(b),w=Math.acos(A[0]*B[0]+A[1]*B[1]+A[2]*B[2]);return Array.from({length:n+1},(_,i)=>{const f=i/n,p=Math.sin((1-f)*w)/Math.sin(w),q=Math.sin(f*w)/Math.sin(w),z=A.map((c,j)=>c*p+B[j]*q);return[Math.atan2(z[1],z[0])/r,Math.atan2(z[2],Math.hypot(z[0],z[1]))/r]})};
const MRS=[5.2145,43.4365],FIX={air1:gc(ALA,SAW),air2:gc(SAW,ORY),air3:gc(MRS,SAW),air4:gc(SAW,ALA),orly:[ORY,[2.345,48.755],[2.325,48.79],[2.32,48.82],[2.28,48.828],H],train:[GDL,[2.45,48.75],[2.9,48.35],[3.5,47.8],[4.2,46.9],[4.75,46.2],[5.05,45.7],[4.95,45],[4.85,44.4],[4.8,43.95],[5.1,43.6],[5.35,43.42],[5.3806,43.3027]],
metro:[[2.2570,48.8381],[2.2598,48.8426],[2.2615,48.8449],[2.2640,48.8480],[2.2679,48.8524],[2.2700,48.8555],[2.2741,48.8581],[2.2779,48.8640],[2.2872,48.8632]],apt:[[5.334,43.3428],[5.318,43.357],[5.29,43.375],[5.25,43.405],MRS]};
const len=q=>{const o=[0];for(let i=1;i<q.length;i++)o.push(o[i-1]+Math.hypot((q[i][0]-q[i-1][0])*Math.cos(q[i][1]*Math.PI/180),q[i][1]-q[i-1][1]));return o};
const cut=(q,a,b)=>{const L=len(q),T=L.at(-1),at=f=>{let i=L.findIndex(v=>v>=f*T);if(i<1)i=1;const t=(f*T-L[i-1])/((L[i]-L[i-1])||1);return[q[i-1][0]+(q[i][0]-q[i-1][0])*t,q[i-1][1]+(q[i][1]-q[i-1][1])*t]};return[at(a),...q.filter((_,i)=>L[i]>a*T&&L[i]<b*T),at(b)]};
function route(k){if(!k)return null;const[t,a,b,c]=k.split(':');
 if(t==='arr')return{q:cut(SEA[a],+b||.6,+c||1),m:'ship'};if(t==='dep')return{q:cut(SEA[a],+b||0,+c||.6),m:'ship'};if(t==='sea')return{q:cut(SEA[7],+a,+b),m:'ship',wide:1};
 if(FIX[t])return{q:FIX[t],m:t.startsWith('air')?'plane':t==='train'?'train':'car'};
 return LEGS[t]&&{q:dec(LEGS[t].c),m:/^(1-0|1-6|2-0|2-5|2-6|3-|4-1|5-1|5-4|5-5|8-6)/.test(t)?'car':'walk'}}
const SIZE={plane:120,ship:104,train:96,car:34};
function pose(m,q,L,f){const T=L.at(-1),d=f*T;let i=L.findIndex(v=>v>=d);if(i<1)i=1;const t=(d-L[i-1])/((L[i]-L[i-1])||1),a=q[i-1],b=q[i],c=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const back=q[Math.max(0,i-2)],fwd=q[Math.min(q.length-1,i+1)],k=Math.cos(c[1]*Math.PI/180),brg=Math.atan2((fwd[0]-back[0])*k,fwd[1]-back[1])*180/Math.PI;
 if(m==='walk')return{c,i};const s=mpp(c[1]),size=Math.max(SIZE[m]*(small()?.65:1)*s,m==='ship'?337:m==='car'?14:0),alt=m==='plane'?Math.sin(Math.PI*Math.min(1,Math.max(0,f)))**.6*70*s:0;return{c,i,brg,size,alt,m}}
const parts=p=>[...place({plane:PLANE,ship:SHIP,train:TRAIN,car:CAR}[p.m],p.c,p.brg,p.size,p.alt),...(p.m==='plane'?place(PLANE.slice(0,3),p.c,p.brg,p.size):[])];
function outline(p){const f=free(),c=cur(),s=mpp(p.c[1]),b=[1e9,1e9,-1e9,-1e9];for(const t of parts(p))for(const g of t.geometry.coordinates[0])for(const H of[t.properties.b,t.properties.h]){const[x,y]=proj(mx(g),c,f,H/s);b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y)}return b}
// whatever a vehicle is about to pass steps back, and returns once it has gone by
function clearWay(boxes){let fresh=false;const hit=(r,m)=>!!r&&boxes.some(b=>r[0]-m<b[2]&&r[2]+m>b[0]&&r[1]-m<b[3]&&r[3]+m>b[1]);for(const q of pins){const d=hit(q.r,q.cls==='stop'?12:10);if(d!==!!q.dim){q.dim=d;fresh||=d;q.e.classList.toggle('dim',d);q.g.classList.toggle('dim',d)}}for(const n of names){const d=!!n.on&&hit(n.r,8);if(d!==!!n.dim){n.dim=d;fresh||=d;n.e.classList.toggle('dim',d)}}return fresh}
let drawn=null;
function draw(m,q,L,f){const P=pose(m,q,L,f),{c,i}=P;drawn=m==='walk'?null:P;
 set('done',F('LineString',[...q.slice(0,i),c]));if(m==='walk'){set('walk',F('Point',c));set('veh',EMPTY);set('shadow',EMPTY);return}
 const{brg,size,alt}=P;set('walk',EMPTY);
 set('veh',FC(place({plane:PLANE,ship:SHIP,train:TRAIN,car:CAR}[m],c,brg,size,alt)));set('shadow',m==='plane'?FC(place(PLANE.slice(0,3),c,brg,size)):EMPTY)}
const clear=()=>{drawn=null;clearWay([]);for(const s of['veh','shadow','walk','leg','done'])set(s,EMPTY)};
// ---- cities
const BB={paris:[2.236,48.822,2.385,48.884],marseille:[5.315,43.285,5.4,43.355],barcelona:[2.15,41.345,2.196,41.412],palma:[2.605,39.54,2.665,39.58],palermo:[13.345,38.103,13.378,38.132],rome:[12.44,41.888,12.48,41.915],civita:[11.765,42.08,11.81,42.11],savona:[8.465,44.297,8.497,44.318]};
const cityAt=(x,y)=>Object.keys(BB).find(k=>x>=BB[k][0]&&x<=BB[k][2]&&y>=BB[k][1]&&y<=BB[k][3]),cache={};let shown='';
const near=(q,[x,y],m)=>Math.hypot((q[0]-x)*Math.cos(y*Math.PI/180),q[1]-y)*111320<m;
const sq=([x,y],half,rot,b,h,dx=0,dy=0)=>({...place([[[[dx-half,dy-half],[dx+half,dy-half],[dx+half,dy+half],[dx-half,dy+half]],0,1,'']],[x,y],rot,1)[0],properties:{b,h,lm:1}});
const EIF=[2.2945,48.8584],SAG=[2.1744,41.4036];
function eiffel(){const o=[],w=h=>56*Math.exp(-h/92)+1.2,put=(half,b,h,l,x=0,y=0)=>{const q=sq(EIF,half,45,b,h,x,y);q.properties.lm=l;o.push(q)};let n=0;for(let z=0;z<150;z+=4){const a=w(z+2),t=Math.max(2.2,11-z*.055);n++;if(z===56||z===116){put(a+t+3,z,z+5,1);continue}for(const[i,j]of[[1,1],[1,-1],[-1,1],[-1,-1]])put(t,z,z+4,n%2+1,i*Math.max(0,a-t*.6),j*Math.max(0,a-t*.6))}for(let z=150;z<276;z+=6)put(w(z)+2.6,z,z+6,++n%2+1);put(7,276,283,1);put(3.500,283,300,2);put(1.500,300,330,1);return o}
function sagrada(){const o=[],t=(dx,dy,h,r)=>{for(let z=0;z<6;z++)o.push(sq(SAG,r*(1-z*.16),45,h*z/6,h*(z+1)/6,dx,dy))};t(0,0,172,11);for(const[i,j]of[[17,17],[-17,17],[17,-17],[-17,-17]])t(i,j,135,6);for(const x of[-21,-7,7,21]){t(x,44,107,5);t(x,-44,112,5)}o.push(sq(SAG,24,45,0,45));return o}
function build(k,d){const[a,b,c,e]=d.bb,poly=q=>{q=dec(q);q.push(q[0]);return q};
  let bl=d.b.map(([h,r])=>F('Polygon',[poly(r)],{h,v:Math.round(Math.abs(r[0]*7+r[1]*13))%9}));if(k==='paris')bl=bl.filter(f=>!near(f.geometry.coordinates[0][0],EIF,95)).concat(eiffel());if(k==='barcelona')bl=bl.filter(f=>!near(f.geometry.coordinates[0][0],SAG,70)).concat(sagrada());
  return{city:F('Polygon',[[[a,b],[c,b],[c,e],[a,e],[a,b]]]),water:FC(d.w.map(w=>F('Polygon',w.map(poly)))),parks:FC(d.p.map(w=>F('Polygon',(Array.isArray(w[0])?w:[w]).map(poly)))),roads:FC(d.r.flatMap((g,i)=>g.map(l=>F('LineString',dec(l),{k:i})))),rail:FC(d.l.map(l=>F('LineString',dec(l)))),bld:FC(bl)}}
// ---- cities: the newest request wins, and the old town stays until the flight is under way
let want='';const data={};
function load(k){return cache[k]||(cache[k]=fetch(`city-${k}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>data[k]=build(k,d)).catch(e=>{delete cache[k];throw e}))}
async function city(k,wait){if(!k)return;want=k;if(shown===k)return;try{const[d]=await Promise.all([load(k),sleep(wait)]);if(want!==k||shown===k)return;shown=k;for(const s in d)set(s,d[s])}catch{}}
// the building at the chosen place, painted lemon
const inside=([x,y],r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[a,b]=r[i],[e,f]=r[j];if(b>y!==f>y&&x<(e-a)*(y-b)/(f-b)+a)c=!c}return c};
const area=r=>{let a=0;const k=Math.cos(r[0][1]*Math.PI/180)*111320;for(let i=1;i<r.length;i++)a+=(r[i-1][0]-r[0][0])*k*(r[i][1]-r[0][1])*111320-(r[i][0]-r[0][0])*k*(r[i-1][1]-r[0][1])*111320;return Math.abs(a/2)};
function hot(at,k){const b=data[k];if(!b)return EMPTY;let best=null,v=0;for(const f of b.bld.features){if(f.properties.lm)continue;const r=f.geometry.coordinates[0];if(Math.abs(r[0][1]-at[1])>.0025||Math.abs(r[0][0]-at[0])>.0035)continue;const a=area(r);if(a<300)continue;const s=inside(at,r)?1e9:r.some(q=>near(q,at,26))?a:0;if(s>v){v=s;best=f}}
 if(!best)return EMPTY;const r=best.geometry.coordinates[0],c=[r.reduce((s,q)=>s+q[0],0)/r.length,r.reduce((s,q)=>s+q[1],0)/r.length];return F('Polygon',[r.map(([x,y])=>[c[0]+(x-c[0])*1.012,c[1]+(y-c[1])*1.012])],{h:best.properties.h+1.5})}
// ---- the free part of the window, between the panels
function free(){const w=stage.clientWidth,h=stage.clientHeight,t=strip.offsetHeight+8;return small()?{w,h,l:8,r:w-8,t,b:h-mapSheet()-10}:{w,h,l:sheet.offsetWidth+14,r:w-14,t,b:h-14}}
// ---- camera: flat map, so the picture at the end of a flight can be worked out before it starts
const RAD=Math.PI/180,mx=([x,y])=>[(180+x)/360,(1-Math.log(Math.tan(Math.PI/4+y*RAD/2))/Math.PI)/2],un=([x,y])=>[x*360-180,Math.atan(Math.sinh(Math.PI*(1-2*y)))/RAD];
const cur=()=>{const c=map.getCenter();return{z:map.getZoom(),p:map.getPitch(),b:map.getBearing(),m:mx([c.lng,c.lat])}};
const proj=(m,c,f,H=0)=>{const S=512*2**c.z,D=1.5*f.h,b=c.b*RAD,P=c.p*RAD,dx=(m[0]-c.m[0])*S,dy=(m[1]-c.m[1])*S,x=dx*Math.cos(b)+dy*Math.sin(b),u=dx*Math.sin(b)-dy*Math.cos(b),k=D/(D+u*Math.sin(P)-H*Math.cos(P));return[f.w/2+x*k,f.h/2-(u*Math.cos(P)+H*Math.sin(P))*k,k]};
const shift=(c,f,from,to)=>{const S=512*2**c.z,D=1.5*f.h,b=c.b*RAD,P=c.p*RAD,g=([sx,sy])=>{const v=f.h/2-sy,u=v*D/Math.max(80,D*Math.cos(P)-v*Math.sin(P)),x=(sx-f.w/2)*(D+u*Math.sin(P))/D;return[x*Math.cos(b)+u*Math.sin(b),x*Math.sin(b)-u*Math.cos(b)]},A=g(from),B=g(to);c.m=[c.m[0]+(A[0]-B[0])/S,c.m[1]+(A[1]-B[1])/S]};
function cam(pts,{pitch=50,bearing=0,max=15.8,top=small()?64:96,side=small()?34:70,low=small()?26:60}={}){const f=free(),R={l:f.l+side,r:f.r-side,t:f.t+top,b:f.b-low};if(R.b-R.t<40)R.t=R.b-40;const M=pts.map(mx),to=[(R.l+R.r)/2,(R.t+R.b)/2],mid=a=>{const q=M.map(m=>m[a]);return(Math.min(...q)+Math.max(...q))/2};
 let out;for(let z=max;z>.8;z-=.12){const c={z,p:pitch,b:bearing,m:[mid(0),mid(1)]};let x,ok=true;for(let i=0;i<9;i++){const q=M.map(m=>proj(m,c,f));if(q.some(v=>!(v[2]>.12&&v[2]<6))){ok=false;break}x=[Math.min(...q.map(v=>v[0])),Math.max(...q.map(v=>v[0])),Math.min(...q.map(v=>v[1])),Math.max(...q.map(v=>v[1]))];shift(c,f,[(x[0]+x[1])/2,(x[2]+x[3])/2],to)}if(!ok)continue;out=c;if(x[1]-x[0]<=R.r-R.l+1&&x[3]-x[2]<=R.b-R.t+1)break}return out}
let target=null,first=true;
let quick=false;
function fly(c){anim++;const f=free(),to={center:un(c.m),zoom:c.z,pitch:c.p,bearing:c.b},cc=map.getCenter(),a=mx([cc.lng,cc.lat]),far=Math.hypot(a[0]-c.m[0],a[1]-c.m[1])*512*2**Math.min(map.getZoom(),c.z)>f.w*2.2||Math.abs(map.getZoom()-c.z)>3,dur=still?0:quick?320:far?2100:1100;target=c;$('back').hidden=true;if(!first&&dur>900)nameBox.classList.add('fly');layout(c,dur||1);const jump=!dur||first;first=false;
 if(jump){layout(c,1);map.jumpTo(to);return 0};if(far)map.flyTo({...to,duration:dur,curve:1.35,essential:true});else map.easeTo({...to,duration:dur,easing:t=>1-(1-t)**3,essential:true});return dur}
// ---- pins: one per event, spread so none covers another, each tied to its place by a line
const pinBox=$('pins'),lines=$('lines');let pins=[];
function setPins(list){pinBox.textContent='';lines.textContent='';pins=list.map(q=>{const e=document.createElement('button');e.type='button';e.className='pin '+(q.cls||'');e.dataset.go=q.go;e.setAttribute('aria-label',q.label);e.innerHTML=q.html;pinBox.append(e);const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML='<path class="k"/><path/><circle r="5"/>';lines.append(g);return{...q,e,g,w:e.offsetWidth,h:e.offsetHeight,o:[0,0],a:[0,0],z:[0,0]}})}
const clampIn=(q,f)=>q.edge?s=>[Math.min(f.r-6,Math.max(f.l+6,s[0])),Math.min(f.b-6,Math.max(f.t+6,s[1]))]:s=>s;
let track=[];
// city labels: beside their dot, on the side that is free of the route, of other labels and of other dots
function layoutStops(c,dur){const f=free(),cam=c||cur(),pr=q=>{const p=proj(mx(q),cam,f);return[p[0],p[1]]},line=[];for(const q of track){let a;for(const g of q){const b=pr(g);if(a){const n=Math.min(400,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/5));for(let i=1;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;if(x>f.l-9&&x<f.r+9&&y>f.t-9&&y<f.b+9)line.push([x,y])}}a=b}}
 const at=pins.map(q=>pr(q.at)),on=at.map(([x,y])=>x>f.l&&x<f.r&&y>f.t&&y<f.b),dots=at.filter((_,i)=>on[i]),idx=pins.map((_,i)=>i).filter(i=>on[i]);
 const opts=idx.map(i=>{const q=pins[i],[x,y]=at[i],o=[];for(let a=0;a<360;a+=15)for(const g of[8,13,19,27,37,49,63]){const cx=x+Math.cos(a*RAD)*(q.w/2+g),cy=y+Math.sin(a*RAD)*(q.h/2+g),r=[cx-q.w/2,cy-q.h/2,cx+q.w/2,cy+q.h/2],n=line.filter(p=>p[0]>r[0]-6&&p[0]<r[2]+6&&p[1]>r[1]-5&&p[1]<r[3]+5).length,m=dots.filter((p,j)=>p[0]>r[0]-8&&p[0]<r[2]+8&&p[1]>r[1]-8&&p[1]<r[3]+8).length,out=Math.max(0,f.l+2-r[0],r[2]-f.r+2,f.t+2-r[1],r[3]-f.b+2),d=Math.abs(((a-q.side)%360+540)%360-180);o.push({cx,cy,r,g,v:n*40+m*400+out*60+g*1.1+d*.35})}return o.sort((a,b)=>a.v-b.v).slice(0,26)});
 const touch=(a,b)=>a[0]-7<b[2]&&a[2]+7>b[0]&&a[1]-5<b[3]&&a[3]+5>b[1];let best=null,bv=1e9,left=60000;const pick=[],go=(k,v)=>{if(v>=bv||left--<0)return;if(k===idx.length){bv=v;best=[...pick];return}for(const o of opts[k]){let w=v+o.v;for(let j=0;j<k;j++)if(touch(o.r,pick[j].r))w+=600;pick[k]=o;go(k+1,w)}};go(0,0);
 pins.forEach((q,i)=>{q.e.classList.toggle('off',!on[i]);q.g.style.display=on[i]?'':'none';q.a=[...q.o];if(on[i]){const o=best[idx.indexOf(i)];q.z=[o.cx-at[i][0],o.cy-at[i][1]];q.g.classList.toggle('near',o.g<24)}});span=still?1:dur;t0=performance.now()-(span>1?0:2);step();
 naming(c,f,[...idx.map((_,k)=>best[k].r).map(r=>[r[0]-5,r[1]-4,r[2]+5,r[3]+4]),...line.map(([x,y])=>[x-3,y-3,x+3,y+3])])}
function layout(c,dur=260){if(pins[0]?.cls==='stop')return layoutStops(c,dur);const f=free(),at=pins.map(q=>clampIn(q,f)(c?proj(mx(q.at),c,f):(s=>[s.x,s.y])(map.project(q.at))));const on=pins.map((q,i)=>at[i][0]>f.l-16&&at[i][0]<f.r+16&&at[i][1]>f.t-16&&at[i][1]<f.b+16);
 const same={},sel=q=>q.e.classList.contains('on')||q.cls;const its=pins.map((q,i)=>{const k=Math.round(at[i][0]/12)+','+Math.round(at[i][1]/12),n=same[k]=(same[k]||0)+1,y=sel(q)&&!q.edge?at[i][1]-q.h/2-12:at[i][1];return{i,w:q.w,h:q.h,x:at[i][0]+(n-1)*(n%2?1:-1)*q.w*.6,y,px:at[i][0]+(q.dx||0),py:y,m:q.e.classList.contains('on')?.1:1,on:on[i]}}),act=its.filter(t=>t.on);
 // on the day at sea the ship itself stands at the chosen stop: the numbers keep clear of it
 if(/^6-\d/.test(view)){const i=pins.findIndex(q=>q.e.classList.contains('on'));if(i>=0){const[x,y]=at[i],k=small()?.65:1;act.push({w:SIZE.ship*k+30,h:40*k+26,x,y,px:x,py:y,m:0,on:true})}}
 const G=6,keep=t=>{if(!t.m)return;t.x=Math.min(f.r-t.w/2,Math.max(f.l+t.w/2,t.x));t.y=Math.min(f.b-t.h/2,Math.max(f.t+t.h/2,t.y))};
 for(let n=0;n<700;n++){let hit=0;if(n<420)for(const t of act){t.x+=(t.px-t.x)*.05*t.m;t.y+=(t.py-t.y)*.05*t.m}
  for(let i=0;i<act.length;i++)for(let j=i+1;j<act.length;j++){const a=act[i],b=act[j],dx=b.x-a.x,dy=b.y-a.y,ox=(a.w+b.w)/2+G-Math.abs(dx),oy=(a.h+b.h)/2+G-Math.abs(dy);if(ox>0&&oy>0){hit++;const s=a.m+b.m,k=n%50===49;if((ox<oy)!==k){const v=(dx<0?-1:1)*ox*.52;a.x-=v*2*a.m/s;b.x+=v*2*b.m/s}else{const v=(dy<0?-1:1)*oy*.52;a.y-=v*2*a.m/s;b.y+=v*2*b.m/s}}}
  act.forEach(keep);if(n>=420&&!hit)break}
 its.forEach(t=>{const q=pins[t.i];q.e.classList.toggle('off',!t.on);q.a=[...q.o];q.z=t.on?[t.x-at[t.i][0],t.y-at[t.i][1]]:[0,0];q.g.style.display=t.on&&!q.edge&&Math.hypot(...q.z)>12?'':'none'});span=still?1:dur;t0=performance.now()-(span>1?0:2);step();
 naming(c,f,act.map(t=>[t.x-t.w/2-3,t.y-t.h/2-3,t.x+t.w/2+3,t.y+t.h/2+3]))}
// ---- names of places, laid out so that none covers a pin or another name
const nameBox=$('names'),names=NAMES.map(([t,x,y,k,lo,hi=30])=>{const e=document.createElement('span');e.className='nm '+k;e.textContent=t;nameBox.append(e);return{e,at:[x,y],k,lo,hi,w:0,on:false}});
const measureNames=()=>names.forEach(n=>{n.w=n.e.offsetWidth;n.h=n.e.offsetHeight});measureNames();
function naming(c,f,boxes){const z=c?c.z:map.getZoom(),used=[...boxes],stops=pins.filter(q=>q.cls==='stop');for(const n of names){n.on=false;if(z<n.lo||z>n.hi||n.k==='c'&&stops.length)continue;const[x,y]=c?proj(mx(n.at),c,f):(s=>[s.x,s.y])(map.project(n.at));if(!(x>f.l-20&&x<f.r+20&&y>f.t&&y<f.b))continue;
  const dot=n.k==='s'||n.k==='t',tries=dot?[...(n.e.textContent==='Эйфелева башня'?[[-n.w/2,14]]:[]),[-4,-n.h/2],[17,-n.h/2],[-n.w-17,-n.h/2],[-n.w/2,18],[-n.w/2,-n.h-18],[-n.w-6,10],[6,10]]:[[-n.w/2,-n.h/2],[-n.w/2,16],[-n.w/2,-n.h-16],...(n.k==='c'?[[-n.w/2,27],[-n.w+20,27],[-20,27],[-n.w-30,-n.h/2],[30,-n.h/2],[-n.w/2,-n.h-27],[-n.w/2,38],[-n.w+22,38],[-n.w+34,38],[-22,38]]:[])];
  for(const[i,[a,b]]of tries.entries()){const r=[x+a-4,y+b-3,x+a+n.w+4,y+b+n.h+3];if(r[0]<f.l-4||r[2]>f.r+4||r[1]<f.t||r[3]>f.b)continue;if(used.some(u=>r[0]<u[2]&&r[2]>u[0]&&r[1]<u[3]&&r[3]>u[1]))continue;used.push(r);n.on=true;n.o=[a,b];n.e.classList.toggle('far',i>0||n.e.textContent==='Эйфелева башня');break}}
 names.forEach(n=>n.e.classList.toggle('in',n.on));put()}
let t0=0,span=1,raf=0;const step=()=>{const k=Math.min(1,(performance.now()-t0)/span),e=1-(1-k)**3;for(const q of pins)q.o=[q.a[0]+(q.z[0]-q.a[0])*e,q.a[1]+(q.z[1]-q.a[1])*e];put();if(k<1&&!raf)raf=requestAnimationFrame(()=>{raf=0;step()})};
function put(){const f=free();for(const n of names)if(n.on){const m=map.project(n.at);n.r=[m.x+n.o[0],m.y+n.o[1],m.x+n.o[0]+n.w,m.y+n.o[1]+n.h];n.e.style.transform=`translate(${(m.x+n.o[0]).toFixed(1)}px,${(m.y+n.o[1]).toFixed(1)}px)`}for(const q of pins){const m=map.project(q.at),[x,y]=clampIn(q,f)([m.x,m.y]),cx=x+q.o[0],cy=y+q.o[1];q.r=[cx-q.w/2,cy-q.h/2,cx+q.w/2,cy+q.h/2];q.e.style.transform=`translate(${(cx-q.w/2).toFixed(1)}px,${(cy-q.h/2).toFixed(1)}px)`;const ex=Math.max(cx-q.w/2+4,Math.min(cx+q.w/2-4,x)),ey=Math.max(cy-q.h/2+4,Math.min(cy+q.h/2-4,y));const dd=`M${x.toFixed(1)} ${y.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`;q.g.children[0].setAttribute('d',dd);q.g.children[1].setAttribute('d',dd);q.g.lastChild.setAttribute('cx',x.toFixed(1));q.g.lastChild.setAttribute('cy',y.toFixed(1))}}
map.on('move',()=>{put();air()});map.on('moveend',()=>{nameBox.classList.remove('fly');if(!opening)layout()});
let pinned='';
function dayPins(d,all){const key=d.n+(all?'a':'');if(pinned===key)return;pinned=key;const home=d.n===31&&all;setPins([...d.s.map((s,k)=>{const p=photo(d,k);return{at:d.city==='sea'?route(s[9]).q.at(-1):[s[7],s[8]],dx:near([s[7],s[8]],EIF,60)||near([s[7],s[8]],SAG,60)?(small()?52:80):0,go:`${d.n}-${k}`,label:`${k+1}. ${s[0]}, ${s[2]}`,html:`${p?`<img src="img/${p}-s.webp" alt="">`:`<span class="ic">${icon(s)}</span>`}<i>${k+1}</i><em>${s[0]} ${s[2]}</em>`}}).filter((q,k)=>!home||k>3),...(home?[{at:[2.36,48.80],edge:1,cls:'edge',go:'31-0',label:'Остановки 1–4: дорога из Алматы',html:`<span>${IC.plane}1–4 перелёт</span>`}]:[])])}
const pl=(b,...s)=>`<span><b>${b}</b>${s.map(t=>`<small>${t}</small>`).join('')}</span>`;
// side of the dot to try first, in degrees clockwise from the right
const SIDE={31:215,3:190,4:180,5:0,6:90,7:90,8:0,9:270};
const STOP={3:[5.334,43.3428],4:[2.1795,41.359],5:[2.6305,39.5541],6:[8,38.5],7:[13.369,38.1247],8:[11.7786,42.0965],9:[8.4876,44.3098],10:[5.334,43.3428]};
function stopPins(trip){const k=(trip?'trip':'cruise')+small();if(pinned===k)return;pinned=k;const full=!trip&&!small(),L=DAYS.filter(d=>STOP[d.n]&&d.n!==10).map(d=>({at:STOP[d.n],go:''+d.n,side:SIDE[d.n],cls:'stop',label:d.n===3?'Марсель, 3 и 10 января':`${d.c}, ${d.w}, ${d.n} января`,html:d.n===3?full?pl('Марсель','3 января, до 18:00','10 января, с 09:00'):pl('Марсель','3 и 10 января'):pl(short(d),`${d.n} января`+(full&&d.n!==6?`, ${d.h}`:''))}));L.find(q=>q.go==='3').also='10';
 track=trip?[...Object.values(SEA),FIX.air2,FIX.air3,FIX.train]:Object.values(SEA);
 setPins(trip?[{side:SIDE[31],at:[2.35,48.86],go:'31',cls:'stop',label:'Париж, 31 декабря – 3 января',html:pl('Париж','31 дек. – 3 янв.')},...L]:L)}
const mark=v=>{pins.forEach(q=>{const on=q.go===v||q.also===v,was=q.e.classList.contains('on');q.e.classList.toggle('on',on);q.g.classList.toggle('on',on);if(!q.cls&&on!==was){q.w=q.h=on?68:36}if(on)lines.append(q.g)});const[a,k]=v.split('-');pins.forEach(q=>q.e.classList.toggle('done',k!==undefined&&!q.cls&&+q.go.split('-')[1]<+k))};
onMark=v=>{mark(v);layout()};
// ---- vehicles run on their own and never touch the camera
let tok=0;const alive=t=>t===tok,ease=t=>t<.5?2*t*t:1-(-2*t+2)**2/2;
async function run(r,ms,t){const L=len(r.q);set('leg',F('LineString',r.q));if(still){draw(r.m,r.q,L,1);return}const E=x=>r.m==='walk'||r.m==='car'?x:ease(x),way=e=>r.m!=='walk'&&clearWay([0,.5,1].map(k=>outline(pose(r.m,r.q,L,E(Math.max(0,Math.min(1,(e+k*300)/ms)))))));if(way(0)){await sleep(190);if(!alive(t))return}let last=0,prev=0,el=0;await new Promise(res=>{const f=n=>{if(!alive(t))return res();el+=prev?Math.min(50,n-prev):0;prev=n;const x=Math.min(1,el/ms);if(n-last>30||x===1){last=n;draw(r.m,r.q,L,E(x));way(el)}x<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)})}
const km=(q,n,end)=>{const L=len(q),T=L.at(-1)*111.32,f=Math.min(1,n/T);return end?cut(q,1-f,1):cut(q,0,f)};
const inPort=d=>{const k=d.k&&DOCK[d.k];set('dock',k?FC(place(SHIP,[k[0],k[1]],k[2],337)):EMPTY)};
const far=r=>r&&['plane','train'].includes(r.m);
const legs=d=>d.s.map(s=>route(s[9])).filter(r=>r&&r.m!=='ship').map(r=>r.q);
const BEAR={31:0,1:-14,2:-14,3:0,4:-20,5:-12,7:55,8:-10,9:-16,10:0};
// long flights sit high in the window: the world map has gaps in the far north
const south=on=>on?{pitch:14,low:(free().b-free().t)*(small()?.34:.5)}:{};
const wide=d=>[31,3,10].includes(d.n)||d.city==='sea';
// one clear picture of the evening: hotel, dinner, the square and the tower
const nyeRest=()=>cam([H,[2.2872,48.8632],EIF],{pitch:small()?46:50,bearing:28,max:14.6,top:small()?92:130,side:small()?52:120,low:small()?36:70});
const kmTo=(a,b)=>Math.hypot((a[0]-b[0])*Math.cos(a[1]*RAD),a[1]-b[1])*111.32;
// a tall phone window: turn the map so that a long walk runs up the screen and fills it
const tall=(d,pts)=>{let best;for(let b=-90;b<=90;b+=10){const c=cam(pts,{pitch:32,bearing:b,max:15.6,top:small()?44:96,side:30,low:26}),v=c.z-Math.abs(b)*.002;if(!best||v>best.v)best={...c,v}}return best};
function showDay(d,t){dayPins(d,true);mark('');light(d);clear();set('next',EMPTY);set('hot',EMPTY);inPort(d);const sea=d.city==='sea';set('day',sea?F('LineString',SEA[7]):F('MultiLineString',legs(d)));
 if(opening)return playOpening(d,t);if(d.n===31){const ms=fly(nyeRest());city('paris',ms*.35).then(air);return}
 const c=dayCam(d);const ms=fly(c);if(c.z>9)city(d.city,ms*.35)}
function dayCam(d){if(d.n===31)return nyeRest();const sea=d.city==='sea';return small()&&[1,2].includes(d.n)?tall(d,d.s.map(s=>[s[7],s[8]])):cam(sea?SEA[7]:d.s.map(s=>[s[7],s[8]]),{pitch:wide(d)?(sea?30:26):45,bearing:wide(d)?0:(BEAR[d.n]||0),max:15.6,...south([10].includes(d.n)),...(d.n===10&&small()?{low:(free().b-free().t)*.52}:{})})}
// the chosen stop with the one before and the one after, whenever they are close enough to share a picture
function showEvent(d,k,t){const s=d.s[k],r=route(s[9]),at=[s[7],s[8]],ck=cityAt(...at)||(near(at,[11.7984,42.0882],3000)?'civita':''),ship=r&&r.m==='ship',ny=d.n===31&&k===6,eif=near(at,EIF,60),sag=near(at,SAG,60);dayPins(d);mark(`${d.n}-${k}`);clear();light(d,k);
 const past=d.s.slice(0,k).map(q=>route(q[9])).filter(q=>q&&q.m!=='ship').map(q=>q.q);set('day',past.length?F('MultiLineString',past):EMPTY);const nx=d.s[k+1]&&route(d.s[k+1][9]);set('next',nx?F('LineString',nx.q):d.n===31&&k<2?F('LineString',FIX.air1):EMPTY);
 const b=BEAR[d.n]||0,around=[k-1,k+1].map(i=>d.s[i]).filter(Boolean).map(q=>[q[7],q[8]]).filter(q=>kmTo(q,at)<5&&(!ck||cityAt(...q)===ck));let c;
 if(ship&&r.wide)c=cam(SEA[7],{pitch:30});else if(far(r))c=cam(r.q,{pitch:r.m==='plane'?14:24,...(r.m==='plane'?{side:small()?48:k===3?150:80}:{}),...south(r.m==='plane')});else if(d.n===31&&k<2||d.n===10&&k===2){const q=d.n===31?FIX.air1:FIX.air3;c=cam(q,{pitch:14,side:small()?48:80,...south(true)})}
 else if(ny)c=nyeRest();
 else if(ship){const arr=s[9][0]==='a';c=cam([at,...km(SEA[s[9].split(':')[1]],small()?2.2:3.2,arr)],{pitch:45,bearing:b,max:small()?13.2:14,top:small()?100:130,side:small()?48:80,low:small()?48:70})}
 else c=cam([at,...around,...(r&&r.m==='car'?r.q:[])],{pitch:50,bearing:b,max:ck?15.6:9.5,top:small()?100:130,...(eif||sag?{top:small()?150:230}:{})});
 const ms=fly(c);if(ny)setTimeout(()=>alive(t)&&sparkle(9000),ms);inPort(d);set('hot',EMPTY);if(ck&&c.z>11)city(ck,ms*.35).then(()=>{air();if(alive(t)&&photo(d,k)&&!ship&&!s[1])set('hot',hot(at,ck))});
 if(!r||quick)return r&&!ship&&set('done',F('LineString',r.q));(async()=>{if(!still)await sleep(ms*.55);if(!alive(t))return;if(ship&&!r.wide){set('dock',EMPTY);const arr=s[9][0]==='a',path=SEA[s[9].split(':')[1]];await run({q:km(path,small()?2.2:3.2,arr),m:'ship'},4600,t);if(!alive(t))return;if(arr){clear();inPort(d)}return}
  await run(r,r.m==='plane'?4200:r.m==='train'||r.wide?3600:2400,t);if(alive(t)&&r.m!=='walk'&&!r.wide){if(r.m!=='car')await sleep(700);if(!alive(t))return;set('veh',EMPTY);set('shadow',EMPTY);drawn=null;clearWay([])}else if(alive(t))clearWay([])})()}
const FL=[FIX.air1,FIX.air2,FIX.air3],seas=[4,5,7,8,9,10].map(n=>[{q:SEA[n],m:'ship'},n===7?4200:2600]);
const REEL=[[{q:FIX.air2,m:'plane'},3600],[{q:FIX.train,m:'train'},2800],...seas,[{q:FIX.air3,m:'plane'},3600]];
function showAll(trip,t){stopPins(trip);mark('');light();clear();set('next',EMPTY);set('dock',EMPTY);set('hot',EMPTY);const S=Object.values(SEA);set('day',F('MultiLineString',trip?[...S,...FL,FIX.train]:S));
 fly(cam(trip?[[1,38],[1,48.9],[13.5,48.9],[13.5,38]]:S.flat(),{pitch:trip?16:24,max:7,side:small()?44:90,top:small()?56:90}));
 (async()=>{if(!still)await sleep(900);while(alive(t)){for(const[r,ms]of trip?REEL:seas){if(!alive(t))return;await run(r,ms,t);if(!alive(t))return;if(still)return clear();await sleep(350)}}})()}
function showView(v){const t=++tok;let[a,k]=v.split('-');const d=dayOf(a);if(k==='w')k=undefined;if(!d)showAll(a!=='cruise',t);else if(k===undefined)showDay(d,t);else showEvent(d,+k,t)}
onView=showView;
// ---- opening: hold on the lit tower, drift round it, then settle on the evening's places
async function playOpening(d,t){if(d.n!==31)return playScene(d,t);first=false;clear();const f={w:stage.clientWidth,h:stage.clientHeight},ph=small();map.stop();const c={z:ph?14.5:15.3,p:66,b:70,m:mx(EIF)};shift(c,f,proj(c.m,c,f),[ph?f.w/2:(free().l+f.w)/2,f.h*(ph?.62:.72)]);
 light(null,undefined);light(dayOf(31));map.jumpTo({center:un(c.m),zoom:c.z,pitch:c.p,bearing:c.b});air();city('paris',0).then(()=>{air();sparkle(3200)});await sleep(1500);if(!alive(t)||!opening)return;const o=nyeRest();target=o;map.easeTo({center:un(o.m),zoom:o.z,pitch:o.p,bearing:o.b,duration:2100,easing:x=>x<.5?2*x*x:1-(-2*x+2)**2/2,essential:true})}
// ---- the other days: a photograph, then one camera move of its own that ends on the whole day
// at: what the camera looks at first; z, p, b: how close, how low, from which side; y: height of that place in the window
const SCENE={
 1:{at:[2.2915,48.8601],z:15.4,p:68,b:128,y:.6},          // low over the Seine beside the tower
 2:{at:[2.3499,48.8530],z:16.1,p:62,b:-105,y:.56},        // a slow turn round Notre-Dame
 3:{at:[3.4,47.3],z:6.7,p:52,b:-24,y:.6,yd:.8,dawn:1,ride:t=>run({q:FIX.train,m:'train'},2300,t)},      // the train leaves at dawn and runs south
 4:{at:[2.1795,41.359],z:14.7,p:60,b:-64,y:.56,yd:.46,ride:t=>run({q:km(SEA[4],small()?1.5:.85,true),m:'ship'},2000,t)}, // the ship sails into the harbour
 5:{at:[2.6482,39.5674],z:16.2,p:64,b:75,y:.58},                                            // round the cathedral from the sea
 6:{at:[5.9,38.62],z:7.3,p:60,b:-48,y:.62,dawn:1,ride:t=>run({q:cut(SEA[7],.3,.52),m:'ship'},3400,t)}, // the ship alone at sunrise
 7:{at:[13.3625,38.1190],z:15.1,p:66,b:-30,y:.6},                                           // from the hills over the roofs to the harbour
 8:{at:[12.4555,41.9022],z:15.9,p:62,b:-100,y:.58},                                         // along the square to Saint Peter's
 9:{at:[8.4866,44.3092],z:15.9,p:66,b:62,y:.58},                                            // past the ship at the quay
 10:{at:[9,43],z:5.9,p:50,b:32,y:.36,ride:t=>run({q:FIX.air3,m:'plane'},2700,t)}             // take-off to the east
};
async function playScene(d,t){const q=SCENE[d.n];first=false;const f={w:stage.clientWidth,h:stage.clientHeight},ph=small();map.stop();const c={z:q.z-(ph?.7:0),p:q.p,b:q.b,m:mx(q.at)};shift(c,f,proj(c.m,c,f),[ph?f.w/2:(free().l+f.w)/2,f.h*(ph?q.y:q.yd||q.y)]);map.jumpTo({center:un(c.m),zoom:c.z,pitch:c.p,bearing:c.b});air();if(c.z>9)city(cityAt(...q.at)||d.city,0).then(air);
 const pic=!!OPENING[d.n].pic;if(q.dawn){light(dayOf(31));setTimeout(()=>alive(t)&&light(d),pic?1650:700)}if(q.ride){set('dock',EMPTY);setTimeout(()=>alive(t)&&opening&&q.ride(t),pic?1450:0)}await sleep(pic?1600:1200);if(!alive(t)||!opening)return;const o=dayCam(d);target=o;const db=((o.b-c.b)%360+540)%360-180,at=mx(q.at),s0=proj(at,c,f),s1=proj(at,o,f);
 // the place it starts from stays in the picture all the way out
 let el=0,prev=0;const go=n=>{if(!alive(t)||!opening)return;el+=prev?Math.min(60,n-prev):0;prev=n;const x=Math.min(1,el/2150),e=x<.5?2*x*x:1-(-2*x+2)**2/2,g={z:c.z+(o.z-c.z)*e,p:c.p+(o.p-c.p)*e,b:c.b+db*e,m:[...at]};shift(g,f,proj(at,g,f),[s0[0]+(s1[0]-s0[0])*e,s0[1]+(s1[1]-s0[1])*e]);setCam(g);if(x<1)requestAnimationFrame(go)};requestAnimationFrame(go);if(o.z>9&&cityAt(...q.at)!==d.city&&d.city!=='sea')city(d.city,500)}
onOpenEnd=cut=>{if(!cut||view==='31')showView(view)};
// ---- turning, tilting and zooming, always around the chosen place
function pivot(){const f=free(),sel=pins.find(q=>q.e.classList.contains('on')&&!q.edge),c=cur();if(sel){const m=mx(sel.at),s=proj(m,c,f);if(s[2]>0&&s[0]>f.l&&s[0]<f.r&&s[1]>f.t&&s[1]<f.b)return{m,s}}const s=[(f.l+f.r)/2,(f.t+f.b)*.55],g={...c};shift(g,f,s,[f.w/2,f.h/2]);return{m:g.m,s}}
function aim(v,b,p,z){const f=free(),c={b,p:Math.max(0,Math.min(78,p)),z:Math.max(2,Math.min(18,z)),m:[...v.m]};shift(c,f,proj(v.m,c,f),v.s);return c}
const setCam=c=>map.jumpTo({center:un(c.m),zoom:c.z,pitch:c.p,bearing:c.b});
let anim=0;function glide(db,dp,dz=0,ms=380){map.stop();target=null;const id=++anim,v=pivot(),c=cur(),t0=performance.now();if(still){setCam(aim(v,c.b+db,c.p+dp,c.z+dz));return layout()}const f=n=>{if(id!==anim)return;const k=Math.min(1,Math.max(0,(n-t0)/ms)),e=1-(1-k)**3;setCam(aim(v,c.b+db*e,c.p+dp*e,c.z+dz*e));k<1?requestAnimationFrame(f):layout()};requestAnimationFrame(f)}
onTurn=(b,p)=>{moved();glide(b,p)};
for(const[i,dir]of[['left',-1],['right',1]]){const b=$(i);let on=false,held=false,tm;b.onpointerdown=e=>{if(e.button)return;b.setPointerCapture(e.pointerId);on=true;held=false;tm=setTimeout(()=>{if(!on)return;held=true;moved();map.stop();target=null;const id=++anim,v=pivot(),c=cur(),t0=performance.now();const f=n=>{if(id!==anim)return;if(!on)return layout();setCam(aim(v,c.b+dir*Math.max(0,n-t0)*.055,c.p,c.z));requestAnimationFrame(f)};requestAnimationFrame(f)},230)};
 b.onpointerup=b.onpointercancel=()=>{if(!on)return;on=false;clearTimeout(tm);if(!held)(moved(),glide(dir*30,0))};b.onclick=e=>{if(!e.detail)(moved(),glide(dir*30,0))}}
$('zin').onclick=()=>{moved();glide(0,0,.8)};$('zout').onclick=()=>{moved();glide(0,0,-.8)};
const moved=()=>{$('back').hidden=false};
{const el=map.getCanvasContainer(),fing=new Set();let g=null;el.addEventListener('contextmenu',e=>e.preventDefault());
 el.addEventListener('pointerdown',e=>{fing.add(e.pointerId);if(fing.size>1){g=null;return}const m=e.pointerType!=='touch'&&(e.button===2||e.button===0&&e.ctrlKey);if(!m)return;moved();map.stop();anim++;target=null;const c=cur();g={id:e.pointerId,x:e.clientX,y:e.clientY,v:pivot(),b:c.b,p:c.p,z:c.z}});
 addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;setCam(aim(g.v,g.b+(e.clientX-g.x)*.42,g.p-(e.clientY-g.y)*.28,g.z))});
 const up=e=>{fing.delete(e.pointerId);if(g&&e.pointerId===g.id){g=null;layout()}};addEventListener('pointerup',up);addEventListener('pointercancel',up)}
map.keyboard.disable();
// pins live inside the map, so a drag or pinch that starts on a pin still moves the map; only a real click opens it
{const box=map.getCanvasContainer();box.append($('haze'),$('tower'),nameBox,lines,pinBox);let x=0,y=0,far=false;box.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY;far=false},true);addEventListener('pointermove',e=>{if(e.buttons&&Math.hypot(e.clientX-x,e.clientY-y)>6)far=true},true);pinBox.addEventListener('click',e=>{if(far&&e.detail){e.stopPropagation();e.preventDefault()}far=false},true);pinBox.addEventListener('dragstart',e=>e.preventDefault())}
map.on('wheel',()=>{anim++;target=null;moved()});
map.on('movestart',e=>{if(e.originalEvent){target=null;moved()}});map.on('dblclick',()=>{target=null;moved()});
onSheet=()=>{if(!opening&&$('back').hidden){quick=true;showView(view);quick=false}};
$('back').onclick=()=>showView(view);
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(!opening)showView(view)},180)});
document.fonts?.ready.then(()=>{measureNames();pins.forEach(q=>{if(q.e.offsetWidth){q.w=q.e.offsetWidth;q.h=q.e.offsetHeight}});if(pins.length)layout(target,1)});
window.tourMap=map;window.tourCheck=()=>({veh:drawn&&outline(drawn),m:drawn?.m,free:free(),pins:pins.filter(q=>!q.e.classList.contains('off')).map(q=>({go:q.go,r:q.r,o:+getComputedStyle(q.e).opacity})),names:names.filter(n=>n.on).map(n=>({go:n.e.textContent,r:n.r,o:+getComputedStyle(n.e).opacity}))});showView(view);
// the other towns load quietly so later clicks feel instant
setTimeout(async()=>{for(const k of['palermo','paris','barcelona','palma','rome','savona','marseille','civita']){try{await load(k)}catch{}await sleep(250)}},2500);
})();

// coast lines without the straight seams where pieces of the world map meet
function edges(w){const o=[],walk=a=>{if(typeof a[0][0]!=='number')return a.forEach(walk);let l=[a[0]];for(let i=1;i<a.length;i++){const p=a[i-1],q=a[i],dx=Math.abs(p[0]-q[0]),dy=Math.abs(p[1]-q[1]);if(dx<.03&&dy>.25||dy<.03&&dx>.25){if(l.length>1)o.push(l);l=[q]}else l.push(q)}if(l.length>1)o.push(l)};(w.features||[w]).forEach(f=>walk((f.geometry||f).coordinates));return{type:'Feature',properties:{},geometry:{type:'MultiLineString',coordinates:o}}}
