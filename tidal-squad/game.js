(() => {
'use strict';
const $=id=>document.getElementById(id), home=$('home'), game=$('game'), music=$('music');
const shapes={
 sound:'<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8q4 4 0 8M19 4q8 8 0 16"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
 question:'<path stroke-width="3.8" d="M6.4 7c.5-6.6 11.8-6.2 11.2.6-.3 3.2-5.6 3.7-5.6 6.4M12 20v.2"/>',
 map:'<path d="m2 6 6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15M16 6v15"/>',
 duo:'<g fill="currentColor" stroke="none"><circle cx="9" cy="8" r="4.6"/><path d="M1 21v-2c0-7 16-7 16 0v2zM15 4a4.5 4.5 0 0 1 0 9q2.7-5.3 0-9M16 14q7-.3 7 5v2h-4q.3-4-3-7"/></g>',
 play:'<path d="M5 4Q5 1 8 3L21 11Q23 12 21 14L8 22Q5 23 5 20Z" fill="currentColor"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="5"/>',
 flag:'<path d="M4 22V3m0 1c7-5 10 5 17 0v11c-7 5-10-5-17 0" fill="currentColor"/>',
 plus:'<path d="M4 12h16M12 4v16" stroke-width="4.8"/>',
 undo:'<path stroke-width="3.2" d="M9 4 3 10l6 6M4 10h11a6 6 0 0 1 0 12h-3"/>',
 next:'<path d="m4 5 7 7-7 7m10-14 7 7-7 7" stroke-width="3.8"/>',
 end:'<path d="m3.5 12 6 6L21 5.5" stroke-width="4"/>',
 close:'<path d="m5 5 14 14M5 19 19 5" stroke-width="4"/>',
 star:'<path d="M12 2l3.2 6.2 6.8 1-5 5 .9 6.8-5.9-3.3L5.8 21 7 14.2l-5-5 6.8-1z" fill="currentColor" stroke-width="1.1"/>'
};
const icon=k=>'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">'+shapes[k]+'</svg>';
for(const b of document.querySelectorAll('[data-icon]'))b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon));
for(let i=0;i<24;i++){
  let star=document.createElement('i');
  star.style.cssText='left:'+Math.random()*100+'%;bottom:'+Math.random()*31+'%;--r:'+(2+Math.random()*4)+'px;--dur:'+(2+Math.random()*3)+'s;animation-delay:-'+Math.random()*6+'s';
  document.querySelector('.shine').append(star)
}
const key='tidal-squad.v1.',saved={};
function read(field,def){try{return JSON.parse(localStorage.getItem(key+field))??saved[field]??def}catch{return saved[field]??def}}
function write(field,val){
  saved[field]=val;
  try{if(val===null)localStorage.removeItem(key+field);else localStorage.setItem(key+field,JSON.stringify(val))}catch{}
}
let sound=read('sound',true),speed=read('speed',1),stars=read('stars',[0,0,0]),interacted=false;
const sideName=['蓝方','红方'];
const coin='<span class="coin">★</span>';
function audioState(){
  let b=document.querySelector('#top [data-do=sound]');
  b.innerHTML=icon(sound?'sound':'mute');b.setAttribute('aria-label',sound?'关闭声音':'开启声音');
  if(!interacted)return;
  const on=sound&&!document.hidden;
  FX.enable(on);music.volume=home.hidden?.17:.23;
  if(on&&music.paused)music.play().catch(()=>{});else if(!on)music.pause();
}
document.addEventListener('visibilitychange',audioState);
function unlock(){if(!interacted){interacted=true;audioState()}}
const btn=(cmd,name,cls='',symbol='')=>'<button data-do="'+cmd+'" class="btn '+cls+'">'+(symbol?icon(symbol):'')+name+'</button>';
const pair=(a,b)=>'<div class="pair">'+a+b+'</div>';
const art=(name,cls='')=>'<img class="'+cls+'" src="art/'+name+'.webp" alt="">';
let s=null,mode='solo',view={},history=[],busy=false,bot=false,dialog='',backFn=null,token=0,toastId,bannerId;
let pickedMode='solo',pending=0;
const remaining=()=>s.units.filter(u=>u.side===s.side&&!u.acted&&u.type!=='hq');
const byId=id=>s.units.find(v=>v.id===id);
const getSave=which=>read(which,null);
function save(){write(mode,s.winner===null?s:null)}
function updateHome(){
  const a=getSave('solo');
  $('play').innerHTML=icon('play')+(a?'继续战役':'开始战役');
  audioState();
}
function toast(text,dur=1550){
  clearTimeout(toastId);$('toast').textContent=text;$('toast').hidden=false;
  toastId=setTimeout(()=>$('toast').hidden=true,dur)
}
function banner(){
  const b=$('banner');clearTimeout(bannerId);
  b.textContent=(bot?'电脑':sideName[s.side])+'回合';
  b.hidden=false;bannerId=setTimeout(()=>b.hidden=true,bot?490:670);
}
function close(){
  dialog='';backFn=null;$('shade').hidden=true;$('toast').hidden=true;
}
function modal(title,html,back=close,id='other'){
  dialog=id;backFn=back;$('shade').hidden=false;$('heading').textContent=title;
  $('modalHead').querySelector('button').hidden=!back;$('content').innerHTML=html;$('content').scrollTop=0;
  $('toast').hidden=true;
}
function help(){
  const rows=[
    ['hq1','摧毁对方总部','蓝方先手。先把对方总部的生命降到 0 即获胜。'],
    ['rifle0','移动与攻击','点己方部队，再点蓝格移动。红色准星表示可攻击，点目标开火。每队可先走再打，开火就结束行动。'],
    ['forest','利用地形','林地每次减伤 1 点。水面和山地不可走，桥梁连接两岸。点击敌兵能查看原地射程。'],
    ['hq0','抢旗与增援','每方初始有 180 金币。从第 2 回合起每回合收入 40，走上旗点即可占领，每面旗再加 20。点招募，在总部旁放置新兵，下回合可行动。'],
    ['arty0','兵种配合','步枪兵擅长抢点，火箭兵克坦克。坦克冲锋，榴弹炮能隔 2 至 4 格轰击，贴身时无法开火。'],
    ['tank0','回合与存档','打勾的部队已行动。结束回合之前可撤销指令。战役和双人模式各自动保存一局到当前浏览器。']
  ];
  modal('作战手册',rows.map(([im,t,p])=>'<div class="help">'+art(im)+'<div><b>'+t+'</b>'+p+'</div></div>').join('')+btn('back','知道了','gold'),s?pause:close,'help');
}
function maps(which){
  pickedMode=which;
  const duo=which==='duo',old=getSave(which);
  const note=duo?'两人共用一部手机，蓝方先手，轮流操作。':'选择战场，带领蓝方击破红方总部。';
  const desc=['双桥抢滩，适合初次指挥','穿过峡谷，用炮火封锁桥头','四面补给旗，分兵抢占环礁'];
  let list='<p>'+note+'</p>';
  if(old)list+=btn('resume','继续 · '+T.names[old.level]+' 第 '+old.round+' 回合','green','play');
  T.names.forEach((n,i)=>{
    const count=stars[i];
    const medals='<span class="rank"><span>'+'★'.repeat(count)+'</span>'+'★'.repeat(3-count)+'</span>';
    list+='<button class="card mapcard" data-do="level" data-level="'+i+'"><canvas></canvas><div><em>0'+(i+1)+'　'+(duo?'同屏对战':['新兵','进阶','挑战'][i])+'</em><strong>'+n+'</strong><small>'+desc[i]+'</small></div><span style="margin-left:auto">'+(duo?icon('next'):medals)+'</span></button>';
  });
  if(!duo)list+='<p style="font-size:12px">胜利得一星，10 回合内取胜、总部完好各加一星。</p>';
  modal(duo?'同屏双人':'选择关卡',list,close,'levels');
  document.querySelectorAll('.mapcard canvas').forEach((c,i)=>Scene.preview(c,T.create(i)));
}
function newGame(which,i){
  pickedMode=which;pending=i;
  const old=getSave(which);
  if(old)modal('开始新战局','<p>将替换「'+T.names[old.level]+'」第 '+old.round+' 回合的存档。</p>'+pair(btn('back','返回'),btn('new','新开一局','gold')),()=>maps(which));
  else start(which,T.create(i))
}
function pause(){
  if(!s||busy||bot||s.winner!==null)return;
  const tiles='<div class="settings"><button data-do="sound">'+icon(sound?'sound':'mute')+(sound?'声音开':'声音关')+'</button><button data-do="speed">'+icon('next')+'动画 ×'+speed+'</button><button data-do="help">'+icon('question')+'怎么玩</button></div>';
  modal(T.names[s.level],'<p>'+(mode==='solo'?'单人战役':'同屏双人')+'　·　第 '+s.round+' 回合</p>'+tiles+btn('back','继续战斗','gold','play')+pair(btn('restart','重新开局'),btn('home','返回主界面')),close,'pause')
}
function restart(){
  modal('重新开局','<p>重新开始「'+T.names[s.level]+'」将清除本局进度。</p>'+pair(btn('back','取消'),btn('retry','重新开局','gold')),pause)
}
function shop(){
  if(bot||busy||!s)return;
  const total=s.units.filter(u=>u.side===s.side&&u.type!=='hq').length;
  let info='<div class="tier"><b>可用金币　'+s.gold[s.side]+'</b><b>部队　'+total+' / '+T.limit+'</b></div>';
  for(let type of T.roster){
    const a=T.types[type];
    info+='<button class="card" data-do="choose" data-type="'+type+'">'+art((type==='gun'?'arty':type)+s.side)+'<div><strong>'+a.name+'</strong><small>'+a.desc+'</small><small>生命 '+a.hp+'　移动 '+a.move+'　射程 '+a.min+'–'+a.max+'</small></div><span class="tag '+(a.cost>s.gold[s.side]?'low':'')+'">'+coin+a.cost+'</span></button>';
  }
  modal('招募援军',info+'<p style="font-size:13px">选好兵种后，点总部旁的绿色加号部署。</p>',close,'shop')
}
function choose(type){
  if(s.gold[s.side]<T.types[type].cost)return toast('还差 '+(T.types[type].cost-s.gold[s.side])+' 金币');
  const cells=T.spawns(s);
  if(!cells.length)return toast(s.units.filter(u=>u.side===s.side).length>T.limit?'已达 7 队上限':'总部旁没有空位，请先移开部队');
  close();select();view.buy=type;view.moves=cells;refresh()
}
function finish(){
  const win=s.winner===0||mode==='duo',hq=s.units.find(u=>u.type==='hq'&&u.side===s.winner);
  const rank=1+(hq.hp===T.types.hq.hp)+(s.round<=10);
  if(win&&mode==='solo'){stars[s.level]=Math.max(stars[s.level],rank);write('stars',stars)}
  FX.play(win?'victory':'defeat');
  let body=mode==='solo'&&win?'<div class="starbox">'+[1,2,3].map(i=>i>rank?'<span style="color:#cbd9e0;display:contents">'+icon('star')+'</span>':icon('star')).join('')+'</div>':'';
  body+='<p>'+T.names[s.level]+' · '+sideName[s.winner]+'攻破了对方总部</p><div class="stat"><div><b>'+s.round+'</b>战斗回合</div><div><b>'+hq.hp+'/'+T.types.hq.hp+'</b>胜方总部生命</div><div><b>'+s.flags.filter(f=>f.side===s.winner).length+'</b>胜方占旗</div></div>';
  if(win&&mode==='solo'&&s.level<2)body+=btn('advance','下一关 · '+T.names[s.level+1],'gold','next');
  else body+=btn('retry',win?'再战一局':'重新挑战','gold');
  body+=pair(btn('change','选择地图'),btn('home','返回主界面'));
  modal(mode==='duo'?sideName[s.winner]+'胜利':win?(s.level===2?'环礁大捷':'战役胜利'):'总部失守',body,null,'results')
}
function select(u=null){
  view.sel=u||null;view.buy=null;view.moves=u?T.moves(s,u):[];view.targets=u?T.targets(s,u):[];
  refresh()
}
function refresh(){
  if(!s)return;
  const u=view.sel,side=s.side,n=remaining().length;
  game.classList.toggle('enemy',!!side);
  $('turn').innerHTML=icon('flag')+'<div>'+(bot?'电脑行动':sideName[side]+'回合')+'<small>'+T.names[s.level]+' · 第'+s.round+'轮</small></div>';
  $('fund').innerHTML=coin+'<div>'+s.gold[side]+'<small>+'+T.income(s)+'/轮</small></div>';
  const locked=bot||busy;
  $('shop').disabled=locked;
  $('hud').querySelector('button').disabled=locked;
  $('undo').disabled=locked||(!history.length&&!view.buy);
  $('next').disabled=locked||(!n&&!view.buy);
  $('end').disabled=busy&&!bot;
  $('end').innerHTML=bot?icon('next')+'速度 ×'+speed:icon('end')+'结束回合';
  let title='',sub='',src='',extra='';
  if(bot){
    title='红方正在行动';sub='观察对方走位，准备下一回合';src='tank1'
  }else if(view.buy){
    title='部署'+T.types[view.buy].name;sub='点总部旁的绿色加号';src=(view.buy==='gun'?'arty':view.buy)+side;
    extra=btn('clear','取消','mini')
  }else if(u){
    const a=T.types[u.type],own=u.side===side;
    src=Scene.url(u).split('/')[1].slice(0,-5);
    title=(own?'':sideName[u.side])+a.name+'<span class="hp">♥ '+u.hp+'/'+a.hp+'</span>';
    const stats='移动 '+a.move+'　射程 '+a.min+'–'+a.max;
    if(!own)sub=u.type==='hq'?'摧毁这座总部即可获胜':stats+' · 红格为射程';
    else if(u.acted)sub='已行动，下回合可继续指挥';
    else if(view.targets.length)sub=u.moved?'点红色准星攻击，或选择待命':'点准星攻击，或点蓝格移动';
    else sub=stats+' · 点蓝格移动';
    extra=own&&!u.acted?btn('wait','待命','mini'):btn('clear','关闭','mini')
  }else{
    src='rifle'+side;
    title=n?'攻破'+sideName[1-side]+'总部':'部队行动完毕';
    sub=n?(s.round===1?'点选'+sideName[side]+'部队，走到黄旗抢补给':'点选部队移动，点红色准星开火'):(T.spawns(s).length&&s.gold[side]>=100?'可招募援军，或结束回合':'点击结束回合，交给对方行动');
    if(n)extra='<span class="counter">'+n+' 队可动</span>'
  }
  $('guide').innerHTML=art(src,'portrait')+'<div><b>'+title+'</b><small>'+sub+'</small></div>'+extra;
}
let last=0,frame=0;
function loop(ms){
  if(!s)return;
  if(ms-last>=(view.anim?13:32)){
    Scene.draw(view,ms);last=ms
  }
  frame=requestAnimationFrame(loop)
}
function start(which,data){
  cancelAnimationFrame(frame);token++;s=data;view={s};mode=which;history=[];busy=false;bot=mode==='solo'&&s.side===1;
  close();home.hidden=true;game.hidden=false;audioState();select();save();Scene.layout(s);
  Scene.ready.then(()=>{if(s)Scene.layout(s)});
  frame=requestAnimationFrame(loop);banner();if(bot)computer()
}
function toHome(){
  cancelAnimationFrame(frame);token++;s=null;bot=busy=false;
  close();game.hidden=true;home.hidden=false;updateHome()
}
const timer=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function animate(kind,dur,props){
  dur/=speed;
  view.anim={kind,dur,...props,start:performance.now()};
  await timer(dur);view.anim=null
}
async function command(a){
  if(busy||!s||s.winner!==null)return;
  const u=byId(a.id),b=byId(a.target),old=JSON.stringify(s);
  busy=true;
  select();
  let capture=false;
  if(a.kind==='move'){
    const p=T.moves(s,u).find(m=>m.x===a.x&&m.y===a.y);
    if(!p){busy=false;refresh();return}
    const f=T.flagAt(s,a.x,a.y);capture=f&&f.side!==s.side;
    FX.play(['tank','gun'].includes(u.type)?'tread':'walk');
    await animate('move',p.path.length*145+55,{id:u.id,path:[{x:u.x,y:u.y},...p.path]})
  }else if(a.kind==='attack'){
    FX.play(u.type);
    await animate('attack',190+T.dist(u,b)*55,{from:u,to:b})
  }
  const hit=b?Math.min(T.damage(s,u,b),b.hp):0;
  if(T.apply(s,a)){
    if(!bot)history.push(old);
    save();
    if(a.kind==='attack'){
      FX.play(b.hp?'hit':'boom');
      await animate('hit',380,{to:b,hit})
    }else if(a.kind==='buy'){
      FX.play('recruit');await animate('buy',260,{id:s.nextId-1,x:a.x,y:a.y})
    }else if(capture){
      FX.play('flag');toast(sideName[s.side]+'占领补给旗，每轮 +20',1050)
    }
  }
  busy=false;select(!bot&&a.kind==='move'&&!u.acted?u:null);
  if(s.winner!==null)finish()
}
function askEnd(){
  if(bot){setSpeed();return}
  if(busy)return;
  let n=remaining().length;
  if(n)modal('结束回合','<p>还有 '+n+' 支部队可以行动。现在交给'+(mode==='duo'?sideName[1-s.side]:'电脑')+'吗？</p>'+pair(btn('back','继续指挥'),btn('proceed','结束回合','gold')));
  else endTurn()
}
function endTurn(){
  close();T.apply(s,{kind:'end'});save();history=[];
  bot=mode==='solo'&&s.side===1;
  select();
  if(mode==='duo'){
    modal('轮到'+sideName[s.side],'<p>请把手机交给'+sideName[s.side]+'指挥官。</p>'+btn('back','开始行动','gold','play'),close,'pass');
    $('modalHead').querySelector('button').hidden=true
  }else{
    banner();if(bot)computer()
  }
}
async function computer(){
  const stamp=token;await timer(500/speed);
  while(stamp===token&&s&&s.winner===null&&bot){
    const a=T.ai(s);
    if(!a||a.kind==='end'){endTurn();return}
    await command(a);if(s.winner!==null)return;
    await timer(185/speed)
  }
}
function undo(){
  if(view.buy){select();return}
  if(!busy&&!bot&&history.length){
    s=JSON.parse(history.pop());view.s=s;save();FX.play('undo');select()
  }
}
function next(){
  const list=remaining();let i=list.indexOf(view.sel);
  select(list[(i+1)%list.length]||null)
}
function setSpeed(){speed=speed===1?2:1;write('speed',speed);refresh();if(dialog==='pause')pause()}
function tap(p){
  if(!p){select();return}
  const {x,y}=p,u=T.at(s,x,y),sel=view.sel,canMove=view.moves.some(m=>m.x===x&&m.y===y);
  if(view.buy){
    if(canMove)command({kind:'buy',type:view.buy,x,y});
    else toast('请点总部旁的绿色加号');
  }else if(sel&&view.targets.includes(u)){
    command({kind:'attack',id:sel.id,target:u.id})
  }else if(sel&&canMove){
    command({kind:'move',id:sel.id,x,y})
  }else if(u){
    if(u.side===s.side&&u.type==='hq')shop();
    else if(u.side!==s.side&&sel?.side===s.side&&!sel.acted){
      const range=T.types[sel.type];toast(T.dist(sel,u)<range.min?'距离太近，请先拉开距离':'目标超出射程，请先靠近')
    }else select(sel===u?null:u)
  }else {
    const f=T.flagAt(s,x,y);
    if(f)toast((f.side===null?'中立':sideName[f.side])+'补给旗 · 占领后每轮 +20');
    else if(s.map[y][x]==='#')toast('山地无法通过');
    else if(s.map[y][x]==='f')toast('林地掩护 · 受到伤害 −1');
    else if(sel?.side===s.side&&!sel.acted){toast(sel.moved?'本回合已移动':'请点高亮格移动');return}
    select()
  }
}
$('board').addEventListener('click',ev=>{
  if(busy||bot||dialog||!s||s.winner!==null)return;
  unlock();FX.play('click');
  const box=$('board').getBoundingClientRect();tap(Scene.hit(ev.clientX-box.left,ev.clientY-box.top,s))
});
document.addEventListener('click',ev=>{
  const b=ev.target.closest('button[data-do]');
  if(!b||b.disabled||dialog&&!b.closest('#shade'))return;
  const act=b.dataset.do;
  if(act==='sound'){
    sound=!sound;write('sound',sound);interacted=true;audioState();
    if(dialog==='pause')pause();FX.play('click');return
  }
  unlock();FX.play('click');
  if((busy||bot)&&!dialog&&act!=='end')return;
  switch(act){
    case 'back':backFn?.();break;
    case 'play':{
      const old=getSave('solo');
      start('solo',old||T.create(Math.max(0,stars.findIndex(n=>!n))));break
    }
    case 'maps':maps('solo');break;
    case 'duo':maps('duo');break;
    case 'level':newGame(pickedMode,+b.dataset.level);break;
    case 'resume':start(pickedMode,getSave(pickedMode));break;
    case 'new':start(pickedMode,T.create(pending));break;
    case 'retry':start(mode,T.create(s.level));break;
    case 'change':toHome();maps(mode);break;
    case 'advance':start('solo',T.create(s.level+1));break;
    case 'help':help();break;
    case 'pause':pause();break;
    case 'speed':setSpeed();break;
    case 'restart':restart();break;
    case 'home':toHome();break;
    case 'shop':shop();break;
    case 'choose':choose(b.dataset.type);break;
    case 'clear':select();break;
    case 'undo':undo();break;
    case 'next':next();break;
    case 'wait':if(view.sel)command({kind:'wait',id:view.sel.id});break;
    case 'end':askEnd();break;
    case 'proceed':endTurn();break
  }
});
$('shade').addEventListener('click',ev=>{if(ev.target===$('shade')&&dialog!=='pass')backFn?.()});
document.addEventListener('keydown',ev=>{
  if(ev.key==='Escape'){
    if(dialog)backFn?.();else if(s&&!busy&&!bot){if(view.sel||view.buy)select();else pause()}
  }
});
new ResizeObserver(()=>{if(s)Scene.layout(s)}).observe($('board'));
updateHome();
})();
