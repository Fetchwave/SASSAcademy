/* Install, notifications, offline and live sync between open tabs */
const UA = navigator.userAgent;
const IS_IOS = /iPhone|iPad|iPod/.test(UA) || (!/Android/.test(UA)&&navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const IS_ANDROID = /Android/.test(UA);
const IS_APP = matchMedia('(display-mode: standalone)').matches || navigator.standalone===true;
let installEvt=null, swReg=null;
window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); installEvt=e; window.onInstallReady&&onInstallReady(); });
window.addEventListener('appinstalled',()=>{ installEvt=null; toast('Installed. Find SASS on your home screen.'); });
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('../sw.js',{scope:'../'}).then(r=>swReg=r).catch(()=>{});
const canNotify = () => 'Notification' in window && 'serviceWorker' in navigator && location.protocol.startsWith('http');
const notifyOn = () => canNotify() && Notification.permission==='granted';
async function askNotify(){
  if(!canNotify()){ toast(IS_IOS&&!IS_APP?'On iPhone, add the app to your home screen first':'This browser does not support notifications'); return false; }
  const p=await Notification.requestPermission();
  if(p!=='granted'){ toast('Notifications are blocked. Turn them on in your phone settings.'); return false; }
  return true;
}
async function notify(title,body,hash='#/today'){
  if(!notifyOn()) return;
  /* never wait forever if the browser blocked the offline worker */
  const r=swReg||await Promise.race([navigator.serviceWorker.ready,new Promise(k=>setTimeout(k,4000))]);
  if(!r){ toast(title); return; }
  r.showNotification(title,{body,icon:'../assets/icons/icon-192.png',badge:'../assets/icons/badge.png',data:{hash},tag:title});
}
/* shrink photos so they fit in browser storage */
function shrink(file,cb,max=1000){ const u=URL.createObjectURL(file), im=new Image(); im.onload=()=>{ const k=Math.min(1,max/Math.max(im.width,im.height)), c=document.createElement('canvas'); c.width=im.width*k; c.height=im.height*k; c.getContext('2d').drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); cb(c.toDataURL('image/jpeg',.78)); }; im.onerror=()=>toast('That file is not a photo we can read'); im.src=u; }
/* demo people have made up numbers, so never dial or message them */
const waTo = (m,text) => m&&!m.demo ? `https://wa.me/27${String(m.phone).replace(/\D/g,'').replace(/^(27|0)/,'')}?text=${encodeURIComponent(text)}` : `https://wa.me/?text=${encodeURIComponent(text)}`;
const telOf = (m,phone) => m&&m.demo ? `href="#" data-act="demoCall"` : `href="tel:${String(phone||'').replace(/[^\d+]/g,'')}"`;
ACT.demoCall = () => toast('Demo paddler, so this number is made up');
const digits = p => String(p||'').replace(/\D/g,'');
const mh = (t,s='') => `<div class="mh"><div><h2>${t}</h2>${s?`<p class="muted small">${s}</p>`:''}</div><button class="x" data-act="close" aria-label="Close">×</button></div>`;
const priceOf = p => p.price?R(p.price):'Price on request';
Object.assign(I,{ share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>', addbox:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>', bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 004 0"/></svg>', down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>' });
