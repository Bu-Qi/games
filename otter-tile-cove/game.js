'use strict';
(()=>{
const $=id=>document.getElementById(id);
const board=$('board'),rack=$('rack'),dialog=$('modal'),effects=$('effects');
const labels=['螃蟹','海星','贝壳','小鲸鱼','小丑鱼','海龟','章鱼','海螺','船锚','水母','珍珠','救生圈'];
const controls=[$('undo'),$('mix'),$('magnet')];
const tools=['撤回','洗牌','磁铁'];
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const key='buqi:otter-tile-cove:v1';
let state,shape,profile,slotList=[],cards=[],timers=[],tipTimer,audio,storage=true,settling=false;
try{
 const data=JSON.parse(localStorage.getItem(key));
 if(data&&data.stars.length===Cove.levels&&data.state.board.length===Cove.layout(data.state.level).length){
  profile=data;state=data.state;
 }
}catch{}
if(!state){
 let seed=1976;
 state=Cove.start(0,()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296));
 profile={sound:true,stars:Array(Cove.levels).fill(0)};
}
function save(){
 try{profile.state=state;localStorage.setItem(key,JSON.stringify(profile));}
 catch{storage=false;}
}
const create=(tag,cls)=>{const e=document.createElement(tag);e.className=cls;return e;};
const symbol=(name,cls='')=>'<svg aria-hidden="true" class="'+cls+'"><use href="#'+name+'"/></svg>';
const piece=k=>'<span class="face">'+symbol('kind'+k,'art')+'</span>';
$('defs').insertAdjacentHTML('beforeend',seaSprites.map((s,k)=>'<symbol id="kind'+k+'" viewBox="0 0 100 100">'+s+'</symbol>').join(''));
for(let i=0;i<7;i++){
 const well=create('div','well');rack.append(well);slotList.push(well);
}
for(let i=0;i<20;i++){
 const bub=create('i','');
 const size=(.3+Math.random()*1.35).toFixed(2)+'vmin';
 bub.style.cssText='width:'+size+';height:'+size+';left:'+(i%2?Math.random()*33:67+Math.random()*33)+'%;animation-delay:-'+(Math.random()*23)+'s;animation-duration:'+(Math.random()*11+11)+'s';
 $('water').append(bub);
}
function sound(kind){
 if(!profile.sound)return;
 try{
  audio??=new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume().catch(()=>{});
  const pop=(start,end,d,v,delay=0,type='sine')=>{
   const osc=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+delay;
   osc.type=type;osc.frequency.setValueAtTime(start,t);osc.frequency.exponentialRampToValueAtTime(end,t+d*.87);
   g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+d);
   osc.connect(g).connect(audio.destination);osc.start(t);osc.stop(t+d+.01);
  };
  if(kind==='clear'||kind==='win'){
   pop(550,1560,.17,.095);pop(890,2010,.29,.084,.054);if(kind==='win')pop(1300,2670,.38,.07,.16);
  }else if(kind==='thud')pop(220,85,.18,.08,0,'triangle');
  else if(kind==='mix'){for(let i=0;i<5;i++)pop(210+i*28,850,.13,.08,.04*i);}
  else if(kind==='undo')pop(840,280,.13,.1);
  else pop(360+Math.random()*40,800,.108,.11);
 }catch{}
}
function schedule(fn,ms){timers.push(setTimeout(fn,ms));}
function stop(){
 timers.forEach(clearTimeout);timers=[];settling=false;
 clearTimeout(tipTimer);effects.replaceChildren();
}
function anim(e,frames,dur=200,opts={}){
 if(!e.animate||reduced.matches)return;
 return e.animate(frames,{duration:dur,easing:'ease-out',...opts});
}
function party(r,large=false){
 if(reduced.matches)return;
 const count=large?44:11;
 for(let j=0;j<count;j++){
  let p=create('span','spark'),a=2*Math.PI*j/count+Math.random()*.28;
  let spread=(large?2:1)*r.width*(.52+Math.random()*.67),x=Math.sin(a)*spread,y=Math.cos(a)*spread;
  const color=['#fff','#ffe454','#ff996d','#89ffed','#ffc4ef'][j%5];
  p.style.cssText='left:'+(r.left+r.width*.5)+'px;top:'+(r.top+r.height*.45)+'px;font-size:'+Math.max(.49,r.width/58)+'px;background:'+color;
  if(j%3!==1)p.style.clipPath='polygon(50% 0%,67% 33%,100% 50%,67% 67%,50% 100%,33% 67%,0 50%,33% 33%)';
  effects.append(p);
  const f=anim(p,[{transform:'scale(.4)'},{transform:'translate('+x*.72+'px,'+y*.72+'px) scale(1.2)',offset:.55},{transform:'translate('+x+'px,'+y+'px) scale(0)'}],large?690:390);
  if(f)f.onfinish=()=>p.remove();else p.remove();
 }
}
function fly(k,from,to,vanish=false){
 if(reduced.matches||!from.width)return;
 const p=create('span','tile');
 p.style.cssText='left:'+from.left+'px;top:'+from.top+'px;width:'+from.width+'px;height:'+from.height+'px;font-size:'+from.width+'px';
 p.innerHTML=piece(k);effects.append(p);
 const dx=to.left-from.left+(to.width-from.width)*.5,dy=to.top-from.top+(to.height-from.height)*.5;
 const f=anim(p,[{transform:'scale(1.05)'},{transform:'translate('+dx*.4+'px,'+(dy*.4-16)+'px) scale(1.08)',offset:.38},{transform:'translate('+dx+'px,'+dy+'px) scale('+(vanish?.05:to.width/from.width)+')'}],170,{easing:'cubic-bezier(.3,.04,.36,1)'});
 if(f)f.onfinish=()=>p.remove();else p.remove();
}
function tip(text,warn=false,time=1700){
 clearTimeout(tipTimer);$('message').textContent=text;$('tip').classList.toggle('warn',warn);
 if(time){tipTimer=setTimeout(normalTip,time);anim($('tip'),[{scale:.91},{scale:1.06},{scale:1}]);}
}
function normalTip(){
 let n=state.tray.length;
 if(n===6)tip('只剩 1 格，先凑一组或使用道具',true,0);
 else if(n===5)tip('还剩 2 格，优先找能消除的牌',true,0);
 else if(Cove.progress(state)===0)tip(n?'凑齐 3 张相同的牌即可消除':'点选亮牌，3 张相同就能消除',false,0);
 else tip('凑齐 3 张相同的牌，别让 7 格装满',false,0);
}
function updateTools(){
 document.querySelector('#audio .off').style.display=profile.sound?'none':'block';
 document.querySelector('#audio .on').style.display=profile.sound?'block':'none';
 $('sound').setAttribute('aria-label',profile.sound?'关闭音效':'开启音效');
 controls.forEach((b,i)=>{
  b.querySelector('span').textContent=state.uses[i];b.classList.toggle('spent',!state.uses[i]);
  b.setAttribute('aria-label',tools[i]+'，剩余 '+state.uses[i]+' 次');
 });
}
function meter(){
 const n=Cove.progress(state),max=state.board.length/3;
 $('stage').textContent='第 '+(state.level+1)+' 关';
 $('stage').setAttribute('aria-label','第 '+(state.level+1)+' 关，选择关卡');
 $('meter').setAttribute('aria-valuenow',n);$('meter').setAttribute('aria-valuemax',max);
 $('value').textContent=n+' / '+max;
 $('fill').style.width=(n*100/max)+'%';
 updateTools();normalTip();
}
function drawTray(tray=state.tray,arrived=-1){
 rack.classList.toggle('danger',tray.length===6);
 slotList.forEach((el,i)=>{
  const t=tray[i];
  if(t){
   if(el.dataset.id!==String(t.id)){
    el.dataset.id=t.id;
    el.innerHTML='<span class="tile">'+piece(t.k)+'</span>';
    if(i===arrived)anim(el.firstChild,[{opacity:0},{opacity:0,offset:.71},{opacity:1,scale:1.06,offset:.88},{opacity:1,scale:1}],210);
    else anim(el.firstChild,[{scale:.88},{scale:1}],125);
   }
   el.setAttribute('aria-label',labels[t.k]);
  }else{el.replaceChildren();delete el.dataset.id;el.removeAttribute('aria-label');}
 });
}
function drawBoard(mode=''){
 for(const p of shape){
  const id=p.id,k=state.board[id],el=cards[id];
  if(k==null){el.hidden=true;el.style.display='none';continue;}
  el.hidden=false;el.style.display='';
  const open=Cove.available(state.board,p),unlocked=el.classList.contains('locked')&&open;
  if(el.dataset.k!==String(k)){el.innerHTML=piece(k);el.dataset.k=k;}
  el.classList.toggle('locked',!open);
  el.tabIndex=open?0:-1;
  el.setAttribute('aria-disabled',String(!open));
  el.setAttribute('aria-label',labels[k]+(open?'':'，被遮挡'));
  if(mode==='mix')anim(el,[{scale:.98},{scale:.42,rotate:'-9deg'},{scale:1}],265,{delay:Math.random()*75});
  else if(mode==='start')anim(el,[{translate:'0 -10%',opacity:.25,scale:.76},{scale:1.032,offset:.8},{translate:'0 0',scale:1,opacity:1}],240,{delay:17*(p.y/2+3)+p.z*18,fill:'backwards'});
  else if(unlocked)anim(el.firstChild,[{filter:'brightness(.76)'},{filter:'brightness(1.18)',scale:1.04},{filter:'none',scale:1}],175);
 }
}
function loadStage(next){
 stop();dialog.close();state=next;shape=Cove.layout(state.level);board.replaceChildren();
 const maxX=Math.max(...shape.map(p=>Math.abs(p.x)))+1;
 const unit=372/maxX;
 cards=shape.map(p=>{
  const el=create('button','tile');
  // The button uses board units while its dimensional face scales to tile size.
  const offsetX=187+(p.x-1)*unit/2,offsetY=189+(p.y-1)*unit/2-p.z*1.45;
  Object.assign(el.style,{fontSize:unit+'em',left:offsetX/unit+'em',top:offsetY/unit+'em',zIndex:p.z*2+1});
  el.dataset.id=p.id;board.append(el);return el;
 });
 drawBoard('start');drawTray();meter();save();settle();
}
function settle(){
 settling=false;
 const condition=Cove.status(state);
 if(condition==='won'){
  const used=6-state.uses.reduce((n,x)=>n+x,0);
  const stars=used===0?3:used<=2?2:1;
  profile.stars[state.level]=Math.max(stars,profile.stars[state.level]);
  save();sound('win');result(true,stars);
 }else if(condition==='lost'){
  sound('thud');result(false);
 }
}
function refresh(){
 drawBoard();drawTray();meter();save();settle();
}
function pick(id){
 if(settling||dialog.open)return;
 const el=cards[id];
 if(!Cove.available(state.board,shape[id])){
  sound('thud');tip('先移走压在它上面的牌');
  shape[id].over.forEach(i=>{if(!cards[i].hidden&&!cards[i].classList.contains('locked'))anim(cards[i],[{translate:'0 0'},{translate:'0 -6%'},{translate:'0 0'}],240);});
  return;
 }
 const before=el.getBoundingClientRect(),move=Cove.play(state,shape,id);
 if(!move)return;
 sound('tap');save();
 const {interim,matched,at,k}=move;
 drawBoard();drawTray(interim,at);
 fly(k,before,slotList[at].getBoundingClientRect());
 normalTip();
 if(matched){
  settling=true;
  schedule(()=>{
   sound('clear');
   interim.forEach((t,i)=>{
    if(t.k===k){
     party(slotList[i].getBoundingClientRect());
     anim(slotList[i].firstChild,[{scale:1},{scale:1.17,offset:.35},{scale:.15,opacity:0}],145,{fill:'forwards'});
    }
   });
  },reduced.matches?0:144);
  schedule(()=>{
   drawTray();meter();anim($('meter').querySelector('.star'),[{scale:1},{scale:1.22},{scale:1}]);
   settle();
  },reduced.matches?35:280);
 }else if(state.tray.length===7){
  settling=true;tip('暂存区满了',true,0);
  schedule(settle,reduced.matches?10:300);
 }
}
board.addEventListener('click',e=>{
 const el=e.target.closest('[data-id]');if(el)pick(Number(el.dataset.id));
});
function use(i){
 if(settling)return;
 if(!state.uses[i]){sound('thud');tip('本关的'+tools[i]+'已用完');return;}
 if(i===0){
  const u=Cove.undo(state);
  if(!u){tip('点选一张牌后可以撤回');return;}
  dialog.close();sound('undo');refresh();
  anim(cards[u.id],[{scale:.5},{scale:1.13},{scale:1}],240);
 }else if(i===1){
  dialog.close();sound('mix');Cove.shuffle(state,shape);
  drawBoard('mix');drawTray();meter();save();tip('余牌已重排，暂存区已清空');
 }else{
  const result=Cove.magnet(state,shape);
  if(!result){tip('先选一张牌，磁铁会帮你凑齐一组');return;}
  dialog.close();sound('mix');
  const {k,picked}=result;
  const target=slotList.find(e=>e.getAttribute('aria-label')===labels[k]).getBoundingClientRect();
  picked.forEach(p=>fly(k,cards[p.id].getBoundingClientRect(),target,true));
  drawBoard();save();settling=true;
  schedule(()=>{sound('clear');party(target);refresh();tip('磁铁消除了 3 张'+labels[k]);},160);
 }
}
controls.forEach((b,i)=>b.onclick=()=>use(i));
$('sound').onclick=()=>{profile.sound=!profile.sound;sound('tap');updateTools();save();};
function starRow(stars){
 return '<div class="stars" aria-label="'+stars+' 颗星">'+[1,2,3].map(n=>symbol('award',n>stars?'dim':'')).join('')+'</div>';
}
function modal(title,content,actions,close){
 dialog.innerHTML='<h2 id="heading">'+title+'</h2>'+content;
 dialog.oncancel=e=>{e.preventDefault();if(close)close();};
 if(close){
  const x=create('button','close');x.innerHTML='×';x.setAttribute('aria-label','关闭');x.onclick=close;dialog.append(x);
 }
 actions.forEach(([label,fn],i)=>{
  const btn=create('button','action'+(i?' sub':''));
  btn.textContent=label;btn.onclick=()=>{sound('tap');fn();};dialog.append(btn);
 });
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
const closeModal=()=>dialog.close();
const restart=()=>loadStage(Cove.retry(state));
const redeal=()=>loadStage(Cove.start(state.level));
function leave(fn){
 if(Cove.status(state)!=='playing'||(state.tray.length===0&&Cove.progress(state)===0&&state.uses[1]===2))return fn();
 modal('结束这局？','<div class="helper">当前牌局会被替换，已获得的星星会保留。</div>',[['确认',fn],['继续游戏',closeModal]],closeModal);
}
function settings(){
 const storageNote=storage?'进度保存在当前浏览器':'浏览器未允许存档，本次进度仅在页面内保留';
 modal('游戏暂停','<div class="helper">第 '+(state.level+1)+' 关 · '+Cove.titles[state.level]+'<br>'+storageNote+'</div>',
  [['继续游戏',closeModal],['玩法与道具',rules],['选择关卡',()=>levels(settings)],['重玩本局',()=>leave(restart)],['换一副牌',()=>leave(redeal)]],closeModal);
}
function rules(){
 modal('玩法与道具','<div class="helper rules"><p>点选亮色牌放入下方的 7 格。被遮住的牌要等上层移开后才能选。</p><p>凑齐 3 张相同的牌会自动消除。清空全部牌就过关。7 格占满且没凑成一组时，需要使用道具或重试。</p><p><b>撤回</b>　还原上一次点选，包括刚消掉的牌。</p><p><b>洗牌</b>　放回暂存的牌，重新排列余牌。</p><p><b>磁铁</b>　补齐并消除一组，优先选暂存区已成对的牌，否则选第一张。</p><p>洗牌和磁铁会清空撤回记录。每关不使用道具可得 3 星，用 1 至 2 次得 2 星，其余通关得 1 星。</p></div>',[['知道了',settings]],settings);
}
function levels(back){
 let html='<div id="levels">';
 Cove.titles.forEach((title,i)=>{
  const locked=i>0&&!profile.stars[i-1];
  html+='<button data-lvl="'+i+'" class="'+(state.level===i?'here':'')+'" '+(locked?'disabled':'')+'>'+(i+1)+'<small>'+title+'</small>'+(locked?'<small>未解锁</small>':starRow(profile.stars[i]))+'</button>';
 });
 modal('选择关卡',html+'</div>',[['返回',back]],back);
 for(let el of dialog.querySelectorAll('[data-lvl]')){
  el.onclick=()=>{
   const level=+el.dataset.lvl;
   if(state.level===level&&Cove.status(state)==='playing')return closeModal();
   leave(()=>loadStage(Cove.start(level)));
  };
 }
}
function result(won,stars){
 const last=state.level===Cove.levels-1;
 const here=()=>result(won,stars);
 if(won){
  const best=profile.stars.reduce((a,b)=>a+b,0);
  const text=last?'九片海域全部探索完毕，累计获得 '+best+' / 27 颗星！':'已清空 '+state.board.length+' 张牌，下一站是'+Cove.titles[state.level+1]+'。';
  modal(last?'全部通关！':'闯关成功！',starRow(stars)+'<div class="helper">'+text+'</div>',
    [...(last?[]:[['下一关',()=>loadStage(Cove.start(state.level+1))]]),['选择关卡',()=>levels(here)],['再玩一次',redeal]]);
 }else{
  const actions=[];
  if(state.uses[0]&&state.undo.length)actions.push(['撤回一步（剩 '+state.uses[0]+' 次）',()=>use(0)]);
  if(state.uses[1])actions.push(['洗牌继续（剩 '+state.uses[1]+' 次）',()=>use(1)]);
  if(state.uses[2])actions.push(['磁铁消除一组',()=>use(2)]);
  actions.push(['重玩本局',restart],['选择关卡',()=>levels(here)]);
  modal('暂存区已满','<div class="helper">本局消除了 '+Cove.progress(state)+' / '+(state.board.length/3)+' 组。<br>下次试试先配对，再翻开底下的牌。</div>',actions);
 }
}
$('settings').onclick=()=>{if(!settling){sound('tap');settings();}};
$('stage').onclick=()=>{if(!settling){sound('tap');levels(closeModal);}};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open&&!settling){e.preventDefault();settings();}});
loadStage(state);
})();
