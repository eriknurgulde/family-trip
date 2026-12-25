'use strict';
// Says «Готово» only after the worker has counted every file in this app's own storage.
(()=>{const el=document.createElement('div');el.id='off';el.className='gone';el.setAttribute('role','status');document.body.append(el);let t;
const say=(h,ms)=>{el.innerHTML=h;el.classList.remove('gone');clearTimeout(t);if(ms)t=setTimeout(()=>el.classList.add('gone'),ms)};el.onclick=()=>el.classList.add('gone');
const app=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches,iphone=/iPhone|iPad/.test(navigator.userAgent),KEY='family-trip-ready';
document.addEventListener('click',async e=>{const a=e.target.closest('#pdf');if(!a||!app||!navigator.canShare)return;e.preventDefault();try{const f=new File([await(await fetch('plan.pdf')).blob()],'plan.pdf',{type:'application/pdf'});if(navigator.canShare({files:[f]}))await navigator.share({files:[f]});else window.open('plan.pdf','_blank')}catch{}});
if(!('serviceWorker'in navigator))return;
const ready=v=>{let seen;try{seen=localStorage[KEY];localStorage[KEY]=v}catch{}if(seen===v)return;say('<b>Готово, работает без интернета</b>'+(iphone&&!app?'Добавьте на экран «Домой» и один раз откройте оттуда с интернетом.':''),iphone&&!app?0:7000)};
let first=!navigator.serviceWorker.controller;
navigator.serviceWorker.addEventListener('message',({data:m})=>{if(m.t==='part'&&first)say(`Сохраняем для поездки: ${Math.round(m.n/m.of*100)}%`);if(m.t==='fail'&&first)say('Не всё сохранилось. Откройте ещё раз с интернетом.');if(m.t==='state'){if(m.n===m.of)ready(m.ver);else say('Не всё сохранилось. Откройте ещё раз с интернетом.')}});
const ask=()=>navigator.serviceWorker.ready.then(r=>r.active.postMessage('state'));
let swapping=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(swapping)location.reload();else ask()});
(async()=>{try{navigator.storage?.persist?.().catch(()=>{})}catch{}
 // a new version that was fully saved earlier takes over when the page is opened, never in the middle of use
 const r=await navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'});if(r.waiting&&navigator.serviceWorker.controller){swapping=true;r.waiting.postMessage('use');return}
 if(r.active&&navigator.serviceWorker.controller)ask();r.update().catch(()=>{})})().catch(()=>{})})();
