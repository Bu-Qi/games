'use strict';
const $=id=>document.getElementById(id),root=$('game');
let hero=2, opponent=36, level=1, g, mode='loading', prev=0, debt=0, resultDelay=0, intro=0, running=true;
let touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
let held=new Set(),pad={id:-1,x:0,y:0}, sound=true;
const commands={KeyJ:'atk',KeyK:'skill',KeyL:'dash',KeyU:'guard',KeyI:'ult',Space:'dash'};
function applyTouch(on){touch=on;root.classList.toggle('touch',touch)}
applyTouch(touch);
function padStop(){pad={id:-1,x:0,y:0};$('stick').lastElementChild.style.transform=''}
function release(){
 held.clear();padStop();document.querySelectorAll('.action').forEach(el=>el.classList.remove('active'))
}
function phase(s){
 mode=s;root.dataset.phase=s;release();
 $('shade').hidden=!['help','paused','over'].includes(s)
}
function reset(){
 g=new Duel(hero,level,onEvent,opponent);
 fx.length=0;cam={x:720,y:405,zoom:1};rumble=flash=0;debt=0;intro=0;
 $('skill').firstElementChild.textContent=$('skName').textContent=g.units[0].skill;
 $('level').textContent='难度 · '+['简单','普通','困难'][level]
}
function home(){reset();setDesign();g.units[0].x=301;g.units[1].x=1139;phase('home')}
function play(){reset();phase('play');FX.play('start');intro=.82}
function inspect(){
 phase('help');$('heading').textContent='招式说明';$('guide').hidden=false;
 $('guideSkill').textContent=guideText(hero);
 $('summary').hidden=true;$('mainBtn').textContent='开始对决';$('altBtn').hidden=true;$('exitBtn').hidden=false
}
function pause(){
 if(mode!=='play')return;
 phase('paused');$('guide').hidden=false;$('heading').textContent='对决暂停';
 $('guideSkill').textContent=guideText(hero);
 $('summary').hidden=true;$('mainBtn').textContent='继续对决';$('altBtn').hidden=false;
 $('altBtn').textContent='重新开局';$('exitBtn').hidden=false
}
function finish(){phase('finish');resultDelay=.91;FX.play('ko')}
function showScore(){
 phase('over');$('guide').hidden=true;
 const [u,v]=g.units;
 $('heading').textContent=u.hp===v.hp?'平 局':u.hp>v.hp?'胜 利':'惜 败';
 $('summary').hidden=false;$('summary').textContent=(g.time<=0?'时间到':'对决结束')+'　·　'+u.name+' '+u.hp+'　对　'+v.name+' '+v.hp;
 $('mainBtn').textContent='再战一局';$('altBtn').hidden=false;$('altBtn').textContent='交换武将再战';$('exitBtn').hidden=false
}
function go(){if(mode==='paused')phase('play');else if(['home','help','over'].includes(mode))play()}
const handlers={padbtn:()=>applyTouch(!touch),start:play,pause,help:inspect,swap:openSelect,design:toggleArt,
 level:()=>{level=(level+1)%3;home()},mainBtn:go,altBtn:()=>{if(mode==='over') [hero,opponent]=[opponent,hero];play()},
 exitBtn:home,audio:()=>{
   sound=!sound;FX.set(sound);
   $('audio').setAttribute('aria-label',sound?'关闭音效':'开启音效');
   $('waves').setAttribute('d',sound?'M16 8q4 4 0 8m3-11q7 7 0 14':'M17 9l6 6m0-6l-6 6')
 },full:async()=>{
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}
 }};
if(!document.fullscreenEnabled)$('full').hidden=true;
for(const [id,action] of Object.entries(handlers)){
 $(id).onclick=e=>{FX.unlock();FX.play('click');e.currentTarget.blur();action()}
}
function press(k){
 if(held.has(k)||mode!=='play')return;held.add(k);
 if(['atk','dash','skill','ult'].includes(k))g.act(k);
 $(k)?.classList.add('active')
}
function lift(k){held.delete(k);$(k)?.classList.remove('active')}
function controls(){
 const down=(a,b)=>Number(held.has(a)||held.has(b));
 return {x:pad.x||down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),
    y:pad.y||down('KeyS','ArrowDown')-down('KeyW','ArrowUp'),atk:held.has('atk'),guard:held.has('guard')}
}
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.code==='Enter'&&document.activeElement.tagName==='BUTTON')return;
 if(mode==='choose'){chooseKey(e);return}
 if(!['KeyW','KeyA','KeyS','KeyD','Escape','KeyP','Enter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight',...Object.keys(commands)].includes(e.code))return;
 e.preventDefault();if(e.repeat)return;FX.unlock();
 if(e.code==='Escape'||e.code==='KeyP'){if(mode==='paused')phase('play');else if(mode==='help')home();else pause();return}
 if(e.code==='Enter'||(mode==='home'&&e.code==='Space')){go();return}
 if(mode!=='play')return;
 applyTouch(false);press(commands[e.code]||e.code)
});
window.addEventListener('keyup',e=>lift(commands[e.code]||e.code));
root.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')applyTouch(true);FX.unlock()},{capture:true});
for(let btn of document.querySelectorAll('.action')){
 btn.onpointerdown=e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);press(btn.dataset.key)};
 btn.onpointerup=btn.onlostpointercapture=btn.onpointercancel=()=>lift(btn.dataset.key)
}
function steer(e){
 if(e.pointerId!==pad.id)return;
 const rect=$('stick').getBoundingClientRect();
 let x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2;
 if(innerHeight>innerWidth)[x,y]=[y,-x];
 let range=rect.width*.31,d=Math.max(Math.hypot(x,y),range);
 pad.x=Math.abs(x/d)>.155?x/d:0;pad.y=Math.abs(y/d)>.155?y/d:0;
 $('stick').lastElementChild.style.transform='translate('+(pad.x*range)+'px,'+(pad.y*range)+'px)'
}
$('stick').onpointerdown=e=>{e.preventDefault();if(pad.id!==-1)return;pad.id=e.pointerId;e.currentTarget.setPointerCapture(pad.id);steer(e)};
$('stick').onpointermove=steer;$('stick').onlostpointercapture=$('stick').onpointercancel=$('stick').onpointerup=e=>{if(e.pointerId===pad.id)padStop()};
window.addEventListener('blur',()=>{release();pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){release();pause()}prev=0});
window.addEventListener('contextmenu',e=>e.preventDefault());
function updateHUD(){
 let u=g.units[0];
 $('padbtn').style.visibility=g.cine?'hidden':'visible';
 $('ult').classList.toggle('ready',u.qi>=100);$('ultimateHint').classList.toggle('ready',u.qi>=100);
 $('controls').style.visibility=$('pause').style.visibility=g.cine?'hidden':'visible';
 if(touch){
  for(let [k,t,s] of [['skill',u.skillCD,u.skill],['dash',u.cd,'闪避'],['ult',0,u.qi===100?'绝技':'气'+u.qi]]){
   const el=$(k).firstElementChild,v=t>0?t.toFixed(1):s;if(el.textContent!==v)el.textContent=v
  }
 }
}
function loop(ms){
 const dt=prev?Math.min(.21,(ms-prev)*.001):.016;if(prev&&(['home','help','choose'].includes(mode))&&dt<.032){requestAnimationFrame(loop);return}prev=ms;
 if(mode==='play'){
  if(intro>.34)intro-=dt;
  else{
   intro=Math.max(0,intro-dt);debt+=dt;
   let input=controls();
   while(debt>=1/60&&mode==='play'){g.tick(1/60,input);debt-=1/60}
  }
  updateHUD()
 }
 if(mode==='finish'){
  for(let u of g.units){u.flash=Math.max(0,u.flash-dt);if(u.hp<=0){u.t+=dt;u.h=Math.max(0,u.h-dt*420);u.x=clamp(u.x+u.vx*dt,155,1285);u.vx*=Math.exp(-7*dt)}}
  resultDelay-=dt;
  if(resultDelay<0)showScore()
 }
 if(mode==='choose')renderSelect(dt);else if(!['paused','over'].includes(mode)){
   paint(g,mode==='help'?'home':mode,dt);
   if(mode==='play'&&intro>0){c.save();c.globalAlpha=Math.min(1,intro*4);
     label('开 战',720,348,96,'#ffdf8a');c.restore()}
   if(mode==='finish')label(g.time>0?'决 胜':'时 间 到',720,350,92,'#ffdf8a')
 }
 requestAnimationFrame(loop)
}
async function load(){
 const loading=['heroes','dragon','court','title',...packNames].map(async k=>{
   let img=art[k]=new Image();img.src=k+'.webp';await img.decode()
 });
 await Promise.all([...loading,document.fonts.load('bold 30px Court').catch(()=>{})]);
 initializePicker();home();paint(g,'home',0);requestAnimationFrame(loop)
}
load().catch(()=>{$('load').textContent='场景加载失败，点此重试';$('load').onclick=()=>location.reload()});
