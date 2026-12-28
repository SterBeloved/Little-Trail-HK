/* Local clock only. No location access, requests, or theme preference storage. */
(function(root){
 function phase(hour){
  if(hour>=5&&hour<9)return {id:'dawn',label:'清晨山色'};
  if(hour>=9&&hour<16)return {id:'day',label:'午间清风'};
  if(hour>=16&&hour<19)return {id:'dusk',label:'暮色将至'};
  if(hour>=19)return {id:'night',label:'夜色渐深'};
  return {id:'blue',label:'蓝调时刻'};
 }
 root.WenyeSky={phase};
 if(typeof document==='undefined')return;
 const clock=document.getElementById('wenye-clock');
 // Keep the local clock, but no atmospheric background or time-dependent UI palette.
 let timer;
 function tick(){
  const now=new Date(),p=phase(now.getHours());
  const time=[now.getHours(),now.getMinutes()].map(x=>String(x).padStart(2,'0')).join(':');
  if(clock)clock.textContent=time+' · '+p.label;
  clearTimeout(timer);
  timer=setTimeout(tick,60000-(now.getSeconds()*1000+now.getMilliseconds())+40);
 }
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
 window.addEventListener('pageshow',tick);
 tick();
})(typeof window==='undefined'?globalThis:window);

