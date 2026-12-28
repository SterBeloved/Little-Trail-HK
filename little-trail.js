/* Shared brand, utility navigation, and offline resource verification. */
(()=>{
'use strict';
const RELEASE='hk-layout-20261228-1';
const svg=(paths,cls)=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.8');s.setAttribute('stroke-linecap','round');s.setAttribute('stroke-linejoin','round');s.setAttribute('aria-hidden','true');if(cls)s.classList.add(cls);for(const d of paths){const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',d);s.append(p);}return s;};
const url=(path)=>{const u=new URL(path,location.href);u.searchParams.set('v',RELEASE);return u.href;};
const brand=document.querySelector('body>header .brand');
if(brand){const name=document.createElement('span');name.className='lt-wordmark';name.textContent='Little Trail';brand.replaceChildren(svg(['M2 19 9 6l4 7 3-5 6 11H2','m7 14 2-2 2 2','M14 19l3-5'],'lt-brand-mark'),name);}
const header=document.querySelector('body>header');
if(header){const tools=document.createElement('div');tools.className='lt-header-tools';for(const [path,label,paths] of [['handbook.html','离线风险手册',['M4 19.5A2.5 2.5 0 0 1 6.5 17H20','M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z','M8 7h8M8 11h6']],['settings.html','设置',['M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8','M10 2h4l.7 3 2 .9 2.6-1.6 2.8 2.8-1.6 2.6.9 2 3 .7v4l-3 .7-.9 2 1.6 2.6-2.8 2.8-2.6-1.6-2 .9-.7 3h-4l-.7-3-2-.9-2.6 1.6-2.8-2.8 1.6-2.6-.9-2-3-.7v-4l3-.7.9-2-1.6-2.6 2.8-2.8 2.6 1.6 2-.9z'].map((x,i)=>i===1?'M9.5 3h5l.6 2.5 2 .8 2.2-1.4 3.5 3.5-1.4 2.2v2.8l1.4 2.2-3.5 3.5-2.2-1.4-2 .8-.6 2.5h-5l-.6-2.5-2-.8-2.2 1.4L1.2 15.6l1.4-2.2v-2.8L1.2 8.4l3.5-3.5 2.2 1.4 2-.8z':x)]]){const a=document.createElement('a');a.href=url(path);a.setAttribute('aria-label',label);a.title=label;a.append(svg(paths));if(location.pathname.endsWith(path))a.setAttribute('aria-current','page');tools.append(a);}header.append(tools);}
const locale=window.LittleTrailLocale;
const picker=document.querySelector('.lt-language-options');if(picker){const value=locale?.language||'zh-CN';picker.querySelectorAll('input').forEach(input=>{input.checked=input.value===value;input.addEventListener('change',()=>{if(input.checked){try{localStorage.setItem(locale?.KEY||'little-trail-language',input.value);location.reload();}catch{input.checked=false;picker.querySelector('input[value="'+value+'"]').checked=true;}}});});}
const status=document.querySelector('[data-lt-offline]');
const setStatus=(message)=>{if(status)status.textContent=message;};
async function checkOffline(){if(!('serviceWorker'in navigator)){setStatus('此浏览器不支持离线缓存。');return;}try{let reg=await navigator.serviceWorker.getRegistration();if(navigator.onLine){setStatus('正在准备离线资源…');reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});}if(!reg)throw Error('No service worker');const active=await Promise.race([navigator.serviceWorker.ready.then(r=>r.active),new Promise(resolve=>setTimeout(()=>resolve(null),15000))]);if(!active)throw Error('No active worker');const channel=new MessageChannel();const result=await new Promise(resolve=>{const timer=setTimeout(()=>resolve(null),5000);channel.port1.onmessage=e=>{clearTimeout(timer);resolve(e.data);};active.postMessage({type:'VERIFY_OFFLINE'},[channel.port2]);});setStatus(result?.ok&&result?.release===RELEASE?'离线资源已保存，可打开手册。':'尚未确认离线资源；请联网后重试。');}catch{setStatus('尚未确认离线资源；请联网后重试。');}}
document.querySelector('[data-lt-check]')?.addEventListener('click',checkOffline);
navigator.serviceWorker?.addEventListener('controllerchange',()=>{if(status)checkOffline();});
checkOffline();
})();
