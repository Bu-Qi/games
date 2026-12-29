'use strict';
const $=id=>document.getElementById(id),root=$('game');
let hero=2, opponent=36, level=1, g, mode='loading', prev=0, debt=0, resultDelay=0, intro=0, running=true;
let touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
let held=new Set(),pad={id:-1,x:0,y:0}, sound=true,music=true,waitingForAudio=true;
function revealSound(){
 if(!waitingForAudio)return;
 waitingForAudio=false;
 $('music').classList.remove('listen');
 $('music').setAttribute('aria-pressed',String(music));
 $('music').setAttribute('aria-label',$('music').title=music?'关闭配乐':'开启配乐')
}
const commands={KeyJ:'atk',KeyK:'skill',KeyL:'dash',KeyU:'guard',KeyI:'ult',Space:'dash'};
function applyTouch(on){touch=on;root.classList.toggle('touch',touch)}
applyTouch(touch);
function padStop(){pad={id:-1,x:0,y:0};$('stick').lastElementChild.style.transform=''}
function release(){
 held.clear();padStop();document.querySelectorAll('.action').forEach(el=>el.classList.remove('active'))
}
function phase(s){
 mode=s;root.dataset.phase=s;FX.update(s,g);release();
 $('shade').hidden=!['help','paused','over'].includes(s)
}
function reset(){
 g=new Duel(hero,level,room?room.emit.bind(room):onEvent,opponent,!!room);
 g.local=room?.side||0;hudKey='';
 $('exitBtn').textContent=room?'退出房间':'返回主界面';
 $('arena').setAttribute('aria-label',profiles[hero].name+' 对战 '+profiles[opponent].name);
 fx.length=0;cam={x:720,y:405,zoom:1};rumble=flash=0;debt=0;intro=0;
 $('skill').firstElementChild.textContent=$('skName').textContent=g.units[g.local].skill;
 $('level').textContent='难度 · '+['简单','普通','困难'][level]
}
function home(){reset();setDesign();g.units[0].x=301;g.units[1].x=1139;phase('home')}
function play(){reset();phase('play');FX.play('start');intro=1.59}
function inspect(){
 phase('help');$('heading').textContent='招式说明';$('guide').hidden=false;
 $('guideSkill').textContent=guideText(hero);
 $('summary').hidden=true;$('mainBtn').textContent='开始对决';$('altBtn').hidden=true;$('exitBtn').hidden=false
}
function pause(){
 if(mode!=='play')return;
 if(room){room.menu('pause');return}
 phase('paused');$('guide').hidden=false;$('heading').textContent='对决暂停';
 $('guideSkill').textContent=guideText(hero);
 $('summary').hidden=true;$('mainBtn').textContent='继续对决';$('altBtn').hidden=false;
 $('altBtn').textContent='重新开局';$('exitBtn').hidden=false
}
function finish(){phase('finish');resultDelay=.91;FX.play('ko')}
function showScore(){
 phase('over');$('guide').hidden=true;
 const u=g.units[g.local],v=g.units[1-g.local];
 $('heading').textContent=u.hp===v.hp?'平 局':u.hp>v.hp?'胜 利':'惜 败';
 $('summary').hidden=false;$('summary').textContent=(g.time<=0?'时间到':'对决结束')+'　·　'+u.name+' '+u.hp+'　对　'+v.name+' '+v.hp;
 $('mainBtn').textContent='再战一局';$('altBtn').hidden=false;$('altBtn').textContent='交换武将再战';$('exitBtn').hidden=false;
 if(room){room.score=u.name+' '+u.hp+' 对 '+v.name+' '+v.hp;room.ui()}
}
function go(){if(room){if(['paused','over'].includes(mode))room.toggle();return}if(mode==='paused')phase('play');else if(['home','help','over'].includes(mode))play()}
const handlers={createRoom:()=>enterRoom(),padbtn:()=>applyTouch(!touch),start:play,pause,help:inspect,swap:openSelect,design:toggleArt,
 level:()=>{level=(level+1)%3;home()},mainBtn:go,altBtn:()=>{if(room){room.menu('lobby');return}if(mode==='over') [hero,opponent]=[opponent,hero];play()},
 exitBtn:()=>room?leaveRoom():home(),music:()=>{
   if(waitingForAudio){revealSound();return}
   music=!music;FX.music(music);
   $('music').setAttribute('aria-pressed',String(music));
   $('music').setAttribute('aria-label',$('music').title=music?'关闭配乐':'开启配乐');
   $('muteBgm').style.display=music?'none':'block'
 },audio:()=>{
   sound=!sound;FX.set(sound);
   $('audio').setAttribute('aria-label',$('audio').title=sound?'关闭全部声音':'开启全部声音');
   $('waves').setAttribute('d',sound?'M16 8q4 4 0 8m3-11q7 7 0 14':'M17 9l6 6m0-6l-6 6')
 },full:async()=>{
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}
 }};
if(!document.fullscreenEnabled)$('full').hidden=true;
for(const [id,action] of Object.entries(handlers)){
 $(id).onclick=e=>{if(id!=='music')revealSound();FX.unlock();FX.play('click');e.currentTarget.blur();action()}
}
function press(k){
 if(held.has(k)||mode!=='play')return;held.add(k);
 if(!room&&intro>.34)intro=.33;
 if(room)room.input(netKeys.includes(k)?k:null);else if(['atk','dash','skill','ult'].includes(k))g.act(k);
 $(k)?.classList.add('active')
}
function lift(k){held.delete(k);if(room&&mode==='play')room.input();$(k)?.classList.remove('active')}
function controls(){
 const down=(a,b)=>Number(held.has(a)||held.has(b));
 return {x:pad.x||down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),
    y:pad.y||down('KeyS','ArrowDown')-down('KeyW','ArrowUp'),atk:held.has('atk'),guard:held.has('guard')}
}
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(!$('roomAlert').hidden){if(e.code==='Escape')leaveRoom();return}
 if(document.activeElement.tagName==='INPUT'&&e.key!=='Escape')return;
 if(e.code==='Enter'&&document.activeElement.tagName==='BUTTON')return;
 if(mode==='choose'){chooseKey(e);return}
 if(!['KeyW','KeyA','KeyS','KeyD','Escape','KeyP','Enter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight',...Object.keys(commands)].includes(e.code))return;
 e.preventDefault();if(e.repeat)return;FX.unlock();revealSound();
 if(e.code==='Escape'||e.code==='KeyP'){if(mode==='paused')go();else if(mode==='help')home();else pause();return}
 if(e.code==='Enter'||(mode==='home'&&e.code==='Space')){go();return}
 if(mode!=='play')return;
 applyTouch(false);press(commands[e.code]||e.code)
});
window.addEventListener('keyup',e=>lift(commands[e.code]||e.code));
root.addEventListener('pointerdown',e=>{
 if(e.pointerType==='touch')applyTouch(true);
 if(!e.target.closest('#music'))revealSound();
 FX.unlock()
},{capture:true});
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
function inactive(){release();if(room)room.input();else pause()}
window.addEventListener('blur',inactive);
document.addEventListener('visibilitychange',()=>{if(document.hidden)inactive();prev=0});
window.addEventListener('contextmenu',e=>e.preventDefault());
function updateHUD(){
 FX.update(mode,g);
 let u=g.units[g.local];
 const reveal=intro>.34&&!inkMode;
 $('padbtn').style.visibility=g.cine||reveal?'hidden':'visible';
 $('ult').classList.toggle('ready',u.qi>=100);$('ultimateHint').classList.toggle('ready',u.qi>=100);
 $('controls').style.visibility=g.cine||reveal?'hidden':'visible';
 $('pause').style.visibility=g.cine?'hidden':'visible';
 if(touch){
  for(let [k,t,s] of [['skill',u.skillCD,u.skill],['dash',u.cd,'闪避'],['ult',0,u.qi===100?'绝技':'气'+u.qi]]){
   const el=$(k).firstElementChild,v=t>0?t.toFixed(1):s;if(el.textContent!==v)el.textContent=v
  }
 }
}
function loop(ms){
 const dt=prev?Math.min(.21,(ms-prev)*.001):.016;if(prev&&(['home','help','choose'].includes(mode))&&dt<.032){requestAnimationFrame(loop);return}prev=ms;
 if(mode==='play'){
  if(room)room.pulse();
  else if(intro>.34)intro-=dt;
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
   if(mode==='play'&&intro>.34&&!inkMode)duelPortraits(g.units[0],g.units[1],false,intro);
   if(mode==='play'&&intro>0&&(room||inkMode||intro<=.34)){c.save();c.globalAlpha=Math.min(1,intro*4);
     label(room&&intro>.34?String(Math.ceil((intro-.34)/.78)):'开 战',720,room&&intro>.34?404:348,96,'#ffdf8a');c.restore()}
   if(mode==='finish')label(g.time>0?'决 胜':'时 间 到',720,350,92,'#ffdf8a')
 }
 requestAnimationFrame(loop)
}
async function load(){
 const loading=['heroes','dragon','court',...packNames].map(async k=>{
   let img=art[k]=new Image();img.src=k+'.webp'+(packNames.includes(k)?'?v=80':'');await img.decode()
 });
 loading.push((async()=>{
   const img=new Image();img.src='chasing.webp';
   try{await img.decode();art.chasing=img}catch{}
 })());
 // Retry a failed image once without making the title art a prerequisite for play.
 loading.push((async()=>{
   const img=$('title');art.title=img;
   if(img.naturalWidth)return;
   try{await img.decode()}catch{img.src='title.webp?v=80';await img.decode().catch(()=>{})}
 })());
 loading.push((async()=>{
   const cover=new Image();cover.src='storm.webp';
   try{await cover.decode();art.storm=cover}catch{}
 })());
 await Promise.all([...loading,document.fonts.load('bold 30px Court').catch(()=>{})]);
 initializePicker();home();paint(g,'home',0);openInvitation();requestAnimationFrame(loop)
}
load().catch(()=>{$('load').textContent='场景加载失败，点此重试';$('load').onclick=()=>location.reload()});
