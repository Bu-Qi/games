'use strict';
(()=>{
const get=id=>document.getElementById(id);
const board=get('board'), pieces=get('pieces'), fx=get('effects'), shade=get('shade'), dialog=get('dialog');
const key='forest-pals-match-v1', names=['小黄鸡','粉兔','蓝猫','青蛙','紫鸮','小狐狸','彩虹球','冰层'];
const color=['#ffe348','#ff80b2','#4ccdff','#acfa28','#da91ff','#ff8b38','#fff'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const col=i=>i%7,row=i=>Math.floor(i/7),near=(a,b)=>a>=0&&b>=0&&a<49&&b<49&&Math.abs(row(a)-row(b))+Math.abs(col(a)-col(b))===1;
const wait=ms=>new Promise(r=>setTimeout(r,reduced?16:ms));
function animate(el,frames,duration,easing='ease-out',opts={}){
 if(!el?.animate||reduced)return null;
 return el.animate(frames,{duration,easing,...opts});
}
let prefs={};
try{prefs=JSON.parse(localStorage.getItem(key))||{}}catch{}
let stars=Array.from({length:30},(_,i)=>[1,2,3].includes(prefs.stars?.[i])?prefs.stars[i]:0);
let best=stars.map((_,i)=>Math.max(0,Number(prefs.best?.[i])||0));
function unlocked(){let i=stars.indexOf(0);return i===-1?30:i+1}
let game,smashes,mixes,soundOn=prefs.sound!==false,audio=null,locked=false,mode='',selected=-1,drag=null,cursor=-1;
let idleTimer,toastTimer,returnTo='',lastFocus,queued='',away=false;
function store(){
 if(game.status==='won'){
  stars[game.level-1]=Math.max(stars[game.level-1],game.stars());
  best[game.level-1]=Math.max(best[game.level-1],game.score);
 }
 try{localStorage.setItem(key,JSON.stringify({stars,best,sound:soundOn,game:game.save(),smashes,mixes}))}catch{}
}
document.addEventListener('visibilitychange',()=>{
 away=document.hidden;
 if(away){drag=null;clearTimeout(idleTimer)}else idle();
});
// Short, gesture-activated sound effects. No recordings or network requests.
function unlock(){
 if(!soundOn)return;
 try{
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!audio&&Context)audio=new Context();
  if(audio?.state==='suspended')audio.resume().catch(()=>{});
 }catch{}
}
document.addEventListener('pointerdown',unlock,{capture:true,passive:true});
function chirp(a,b,d=.13,v=.075,type='sine',delay=0){
 if(!soundOn||!audio||away)return;
 const t=audio.currentTime+delay;
 const tone=audio.createOscillator(),gain=audio.createGain();
 tone.type=type;tone.frequency.setValueAtTime(a,t);tone.frequency.exponentialRampToValueAtTime(b,t+d);
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(v,t+.008);gain.gain.exponentialRampToValueAtTime(.0001,t+d);
 tone.connect(gain);gain.connect(audio.destination);tone.start(t);tone.stop(t+d+.02);
}
function tick(){chirp(475,720,.1,.04)}
function soundIcon(){
 const b=get('audio');b.innerHTML=icon(soundOn?'sound':'mute');b.title=soundOn?'关闭音效':'开启音效';b.setAttribute('aria-label',b.title);
}
get('audio').onclick=()=>{soundOn=!soundOn;soundIcon();store();unlock();tick()};
function toast(str,ms=1500){
 clearTimeout(toastTimer);
 const t=get('toast'); t.textContent=str;t.classList.toggle('shown',!!str);
 if(str)toastTimer=setTimeout(()=>t.classList.remove('shown'),ms);
}
function cheer(str){
 const box=get('callout');
 box.innerHTML='<span>'+str+'</span>';
 animate(box.firstChild,[{transform:'scale(.25) rotate(-14deg)',opacity:0},{transform:'scale(1.15) rotate(-7deg)',opacity:1,offset:.25},{transform:'scale(1) translateY(-10%) rotate(-6deg)',opacity:1,offset:.72},{transform:'scale(.88) translateY(-74%) rotate(-3deg)',opacity:0}],690);
 const el=box.firstChild;setTimeout(()=>el.remove(),680);
}
function face(t,s=''){
 return '<i class="face t'+t+'">'+(t===6?icon('star'):t===7?icon('ice'):'')+'</i>'+(s&&s!=='rainbow'?'<i class="power '+s+'">'+(s==='bomb'?icon('star'):'')+'</i>':'');
}
function jump(el){
 animate(el,[{transform:'scale(1)'},{transform:'scale(1.24)'},{transform:'scale(1)'}],250);
}
function hud(f,first=false){
 get('levelname').textContent='第 '+game.level+' 关';
 if(!first&&+get('moves').textContent!==f.moves)jump(get('moves'));
 get('moves').textContent=f.moves;
 get('moves').parentElement.classList.toggle('low',f.moves<=4);
 if(!first&&+get('score').textContent!==f.score)jump(get('score'));
 get('score').textContent=f.score;
 const goals=get('goals');
 f.goals.forEach(({t,left},i)=>{
  const el=goals.children[i]||goals.appendChild(document.createElement('div'));
  if(!first&&+el.dataset.left!==left)jump(el);
  if(first||+el.dataset.left!==left){
   el.innerHTML=face(t)+'<b>'+(left||'✓')+'</b>';
   el.classList.toggle('complete',!left);el.dataset.left=left;
   el.setAttribute('aria-label',names[t]+(left?'还需 '+left:'已完成'));
  }
 });
 get('smashes').textContent=smashes;get('mixes').textContent=mixes;
 get('smash').disabled=!smashes;get('remix').disabled=!mixes;
}
const squares=Array.from({length:49},()=>get('squares').appendChild(document.createElement('div')));
function place(el,i){el.style.left=col(i)*100/7+'%';el.style.top=row(i)*100/7+'%'}
function setBoard(f,kind='start',duration=0){
 const old=new Map([...pieces.children].map(p=>[+p.dataset.id,p]));
 f.board.forEach((t,i)=>{
  squares[i].className='sq'+(f.ice[i]?' frozen':'')+(f.ice[i]===2?' double':'');
  if(!t)return;
  let p=old.get(t.id);
  const fresh=!p,from=fresh?i:+p.dataset.pos;
  if(!p){
   p=document.createElement('div');p.dataset.id=t.id;pieces.appendChild(p);
  }
  old.delete(t.id);
  p.dataset.pos=i;
  p.className='piece'+(t.s?' '+t.s:'');
  if(fresh||+p.dataset.t!==t.t||p.dataset.s!==t.s){
   p.dataset.s=t.s;p.dataset.t=t.t;p.innerHTML=face(t.t,t.s);
  }
  p.setAttribute('aria-label',(row(i)+1)+'行'+(col(i)+1)+'列 '+names[t.t]+({row:' 横向',col:' 纵向',bomb:' 炸弹',rainbow:'彩虹'}[t.s]||''));
  place(p,i);
  if(kind==='start'){
   animate(p,[{transform:'translateY(-21%) scale(.55)',opacity:.3},{transform:'scale(1.05)',opacity:1,offset:.72},{transform:'none',opacity:1}],230,'ease-out',{delay:14*(row(i)+col(i)),fill:'backwards'});
  }else if(kind==='clear'&&fresh){
   animate(p,[{transform:'scale(0)'},{transform:'scale(1.25)'},{transform:'none'}],260);
  }else if(from!==i||fresh){
   const x=(col(from)-col(i))*100,y=(row(from)-row(i))*100;
   if(kind==='drop'){
    const distance=fresh?f.board.filter((k,j)=>col(i)===col(j)&&j>=i&&!pieces.querySelector('[data-id="'+k.id+'"]')).length:0;
    const start=fresh?-(row(i)+distance+1)*100:y;
    animate(p,[{transform:'translateY('+start+'%)',easing:'cubic-bezier(.38,.02,.86,.62)'},{transform:'translateY(6%) scale(1.04,.94)',offset:.8},{transform:'translateY(-3%)',offset:.93},{transform:'none'}],duration);
   }else if(kind==='shuffle'){
    animate(p,[{transform:'translate('+x+'%,'+y+'%)'},{transform:'translate('+(3-col(i))*100+'%,'+(3-row(i))*100+'%) scale(.52) rotate(55deg)',opacity:.64},{transform:'none',opacity:1}],duration,'ease-in-out');
   }else animate(p,[{transform:'translate('+x+'%,'+y+'%)'},{transform:'none'}],duration,'cubic-bezier(.19,.6,.32,1)');
  }
 });
 old.forEach(p=>p.remove());
 hud(f,kind==='start');
}
const at=i=>pieces.querySelector('[data-pos="'+i+'"]');
function effect(cls,x,y,w,h,frames,ms,extra={}){
 if(reduced)return;
 const e=document.createElement('i');e.className=cls;
 Object.assign(e.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'},extra);fx.appendChild(e);
 animate(e,frames,ms);setTimeout(()=>e.remove(),ms);
 return e;
}
const center=i=>[(col(i)+.5)*100/7,(row(i)+.5)*100/7];
function burst(i,t,n){
 const [x,y]=center(i);
 for(let k=0;k<n;k++){
  const a=(Math.random()*.42+k)*Math.PI*2/n,r=4+Math.random()*6;
  const size=Math.random()*1.44+1.1;
  effect(k%2?'spark':'spark star',x-size/2,y-size/2,size,size,[
   {transform:'scale(.28)',opacity:.96},{opacity:1,offset:.3},{transform:'translate('+Math.cos(a)*r+'em,'+Math.sin(a)*r+'em) scale(.46) rotate(140deg)',opacity:0}
  ],320+Math.random()*150,{background:k%2?color[t]:'#ffffc6'});
 }
}
function specialFx({i,s}){
 const [x,y]=center(i),size=s==='rainbow'?94:39;
 const frames=[{opacity:1,transform:'scale(.1)'},{opacity:1,offset:.42},{opacity:0,transform:'scale(1.28)'}];
 if(s==='row')effect('ray',0,y-3,100,6,frames,370);
 else if(s==='col')effect('ray v',x-3,0,6,100,frames,370);
 else effect('ripple',x-size/2,y-size/2,size,size,frames,440);
}
function collect(f,old){
 if(reduced)return;
 const rect=board.getBoundingClientRect();
 f.goals.forEach((g,idx)=>{
  if(old.goals[idx].left===g.left)return;
  const i=f.hits.find(j=>g.t===7?old.ice[j]>0:old.board[j]?.t===g.t);
  if(i==null)return;
  const [x,y]=center(i),target=get('goals').children[idx].firstChild.getBoundingClientRect();
  const dx=target.left+target.width/2-rect.left-x*rect.width/100,dy=target.top+target.height/2-rect.top-y*rect.height/100;
  const el=document.createElement('div');el.className='flying';el.innerHTML=face(g.t);
  Object.assign(el.style,{pointerEvents:'none',position:'fixed',width:rect.width*.115+'px',left:rect.left+(x*.01-.0575)*rect.width+'px',top:rect.top+(y*.01-.0575)*rect.height+'px',zIndex:8,fontSize:'var(--u)'});
  document.body.appendChild(el);
  animate(el,[{transform:'scale(.85)'},{transform:'translate('+(dx*.42+20)+'px,'+(dy*.42-30)+'px) scale(.87)',offset:.48},{transform:'translate('+dx+'px,'+dy+'px) scale(.44)',opacity:.1}],375,'ease-in');
  setTimeout(()=>el.remove(),375);
 });
}
function clearFx(f,old){
 const pitch=Math.min(920,345+f.chain*85);
 chirp(pitch,pitch*1.88,.155,.09);chirp(pitch*1.23,pitch*2.22,.112,.048,'sine',.055);
 if(f.specials.length){
  chirp(180,48,.38,.15,'triangle');f.specials.slice(0,8).forEach(specialFx);
  animate(get('well'),[{transform:'translateX(-.55%)'},{transform:'translateX(.64%)'},{transform:'translateY(-.32%)'},{transform:'none'}],145);
 }
 f.hits.forEach(i=>{
  const p=at(i);
  animate(p,[{transform:'scale(1)',opacity:1},{transform:'scale(1.15)',offset:.25,filter:'brightness(1.45)'},{transform:'scale(.06)',opacity:0}],161,'ease-in',{fill:'forwards'});
  burst(i,old.board[i].t,f.hits.length>16?3:6);
 });
 collect(f,old);
 const made=f.hits.find(i=>f.board[i]);
 if(f.chain>=2)cheer(f.chain+' 连消！');
 else if(made!==undefined)cheer({row:'横向特效！',col:'纵向特效！',bomb:'爆破特效！',rainbow:'彩虹球！'}[f.board[made].s]);
 else if(f.specials.length>=2)cheer('超强组合！');
 else{
  const [x,y]=center(f.hits[Math.floor(f.hits.length/2)]);
  const p=effect('points',Math.min(76,Math.max(1,x-6)),Math.max(10,y-6),16,8,[{opacity:.4,transform:'scale(.6)'},{opacity:1,transform:'translateY(-24%) scale(1.12)',offset:.4},{opacity:0,transform:'translateY(-130%)'}],550);
  if(p)p.textContent='+'+(f.score-old.score);
 }
}
function clearChoice(){
 selected=-1;cursor=-1;
 pieces.querySelectorAll('.selected,.hinted').forEach(el=>el.classList.remove('selected','hinted'));
 get('squares').querySelectorAll('.cursor').forEach(el=>el.classList.remove('cursor'));
}
function hammerMode(on){
 mode=on?'hammer':'';get('smash').setAttribute('aria-pressed',String(on));clearChoice();
 toast(on?'点一下要敲掉的格子':'',3200);idle();
}
async function action(kind,a,b){
 if(locked||!shade.hidden||game.status!=='playing')return;
 if(kind==='hammer'&&!smashes||kind==='shuffle'&&!mixes)return;
 const original=game.save();
 locked=true;drag=null;hammerMode(false);
 try{
  const frames=game[kind](a,b);
  if(!frames.length){
   if(kind==='swap'&&near(a,b)){
    const dx=(col(b)-col(a))*86,dy=(row(b)-row(a))*86;
    for(const [i,s] of [[a,1],[b,-1]])animate(at(i),[{transform:'none'},{transform:'translate('+dx*s+'%,'+dy*s+'%) scale(.93)'},{transform:'none'}],254,'ease-in-out');
    chirp(320,146,.2,.046);await wait(260);
   }
   return;
  }
  if(kind==='hammer')smashes--;
  if(kind==='shuffle')mixes--;
  store();
  if(kind==='hammer'){
   const [x,y]=center(a);let h=effect('strike',x-9,y-12,19,19,[{transform:'rotate(58deg) translateY(-48%)'},{transform:'rotate(-21deg)',offset:.7},{transform:'rotate(4deg)',opacity:0}],210);
   if(h)h.innerHTML=icon('mallet');
   chirp(108,54,.15,.12,'triangle',.1);await wait(116);
  }
  let prev=original;
  for(const f of frames){
   if(f.kind==='clear'){
    clearFx(f,prev);await wait(160);setBoard(f,f.kind);await wait(22);
   }else{
    const time=f.kind==='swap'?142:f.kind==='drop'?246:453;
    if(f.kind==='swap')chirp(310,540,.085,.048);
    if(f.kind==='shuffle'){chirp(169,734,.33,.07,'triangle');if(f.auto)toast('没有可走的步，已自动洗牌')}
    setBoard(f,f.kind,time);await wait(time);
   }
   prev=f;
  }
  if(game.status!=='playing')await wait(310);
 }catch(error){console.error(error);setBoard(game);store()}
 finally{
  locked=false;
  if(game.status!=='playing'){queued='';finish()}
  else if(queued){const q=queued;queued='';open(q)}
  else idle();
 }
}
function suggest(){
 if(locked||!shade.hidden||game.status!=='playing')return;
 hammerMode(false);const pair=game.hint();if(!pair)return;
 pair.forEach((i,k)=>{
  const p=at(i);const j=pair[1-k];p.classList.add('hinted');
  p.style.setProperty('--dx',(col(j)-col(i))*18+'%');p.style.setProperty('--dy',(row(j)-row(i))*18+'%');
 });
}
function idle(){
 clearTimeout(idleTimer);
 if(locked||!shade.hidden||mode||away)return;
 idleTimer=setTimeout(()=>{if(!locked&&!drag&&selected<0&&!mode&&!away&&shade.hidden&&game.status==='playing')suggest()},game.level===1&&game.moves===game.maxMoves?6300:11500);
}
function tap(i){
 if(mode){action('hammer',i);return}
 if(near(i,selected)){action('swap',selected,i);return}
 const pick=selected!==i;clearChoice();
 if(pick){selected=i;at(i).classList.add('selected');tick()}
 idle();
}
function locate(e){
 const r=board.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)*7/r.width),y=Math.floor((e.clientY-r.top)*7/r.height);
 return x<0||x>=7||y<0||y>=7?-1:7*y+x;
}
board.addEventListener('pointerdown',e=>{
 if(locked||!shade.hidden||drag||!e.isPrimary||e.button!==0||game.status!=='playing')return;
 e.preventDefault();const i=locate(e);if(i<0)return;
 clearTimeout(idleTimer);
 pieces.querySelectorAll('.hinted').forEach(el=>el.classList.remove('hinted'));
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,i,threshold:Math.max(8,board.clientWidth*.039)};
 if(board.setPointerCapture)board.setPointerCapture(e.pointerId);
 animate(at(i),[{transform:'scale(1)'},{transform:'scale(.88)'},{transform:'none'}],140);
});
function tryDrag(e){
 if(!drag||drag.id!==e.pointerId||mode)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(Math.max(Math.abs(dx),Math.abs(dy))<drag.threshold)return;
 let i=drag.i,j=i+(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):7*Math.sign(dy));drag=null;
 if(near(i,j))action('swap',i,j);else idle();
}
board.addEventListener('pointermove',tryDrag);
board.addEventListener('pointerup',e=>{
 tryDrag(e);if(!drag||e.pointerId!==drag.id)return;
 const i=drag.i;drag=null;
 if(locate(e)===i)tap(i);else idle();
});
for(const eventName of ['pointercancel','lostpointercapture'])board.addEventListener(eventName,e=>{if(drag?.id===e.pointerId){drag=null;idle()}});
get('suggest').onclick=()=>{if(!locked){tick();suggest()}};
get('smash').onclick=()=>{if(!locked&&smashes){tick();hammerMode(!mode)}};
get('remix').onclick=()=>action('shuffle');
board.addEventListener('keydown',e=>{
 if(locked||!shade.hidden)return;
 unlock();const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
 let i=cursor>=0?cursor:(selected>=0?selected:24);
 if(step){e.preventDefault();if(near(i,i+step))i+=step}
 else if(e.key===' '||e.key==='Enter'){e.preventDefault();tap(i);if(locked)return}
 else return;
 if(cursor>=0)squares[cursor].classList.remove('cursor');
 cursor=i;squares[i].classList.add('cursor');
});
board.addEventListener('blur',()=>{if(cursor>=0)squares[cursor].classList.remove('cursor');cursor=-1});
function begin(l,saved){
 drag=null;queued='';game=new ForestMatch(l,saved);
 smashes=saved&&Number.isInteger(prefs.smashes)?Math.min(3,Math.max(0,prefs.smashes)):3;
 mixes=saved&&Number.isInteger(prefs.mixes)?Math.min(2,Math.max(0,prefs.mixes)):2;
 shade.hidden=true;get('stage').inert=false;pieces.replaceChildren();fx.replaceChildren();get('callout').replaceChildren();
 hammerMode(false);setBoard(game);store();
 if(game.status!=='playing')finish(false);
 else if(!saved&&game.level===5)toast('在冰块上消除，就能敲碎冰层',2800);
 else if(!saved&&game.level===14)toast('深色双层冰需要消除两次',2500);
 else if(!saved&&game.level===9)toast('新伙伴小狐狸加入了！',2400);
}
function finish(play=true){
 if(play&&game.status==='won'){
  chirp(375,1200,.29,.08);chirp(1120,1680,.4,.04,'sine',.095);
 }else if(play)chirp(295,93,.34,.06,'triangle');
 open('result');
}
function summary(goals){
 return '<div class="summary">'+goals.map(g=>face(g.t)+'<span class="small">'+(g.total-g.left)+' / '+g.total+'</span>').join('')+'</div>';
}
const btn=(label,act,prime=false)=>'<button class="'+(prime?'primary':'ghost')+'" data-action="'+act+'"><span>'+label+'</span></button>';
const actions=(...bs)=>'<div class="actions">'+bs.join('')+'</div>';
const small=str=>'<p class="small">'+str+'</p>';
let view='',chosen=0;
function open(page){
 if(locked){queued=page;return}
 if(shade.hidden)lastFocus=document.activeElement;
 view=page;clearTimeout(idleTimer);clearChoice();drag=null;mode='';get('smash').setAttribute('aria-pressed','false');toast('');
 let title='',html='',canClose=true;
 const n=game.level;
 if(page==='pause'){
  title='休息一下';
  html=small('第 '+n+' 关　·　得分 '+game.score)+summary(game.goals)+actions(btn('继续游戏','resume',true),btn('重新开始','restart'),btn('选择关卡','map'),btn('玩法说明','help'));
 }else if(page==='help'){
  title='玩法说明';
  html='<div class="rules">'+[
   [face(1),'滑动交换相邻小动物，或依次点选两个。横向或纵向连成 <b>3 个</b>就能消除。'],
   ['<div class="piece row">'+face(0,'row')+'</div>','连成 <b>4 个</b>可生成条纹，再次消除时清掉整行或整列。'],
   ['<div class="piece bomb">'+face(4,'bomb')+'</div>','拼出 <b>T 形或 L 形</b>生成爆破棋子，能消除周围九格。'],
   [face(6),'<b>5 个</b>连成一线生成彩虹球，与它交换就能消除同色棋子。两个特效也能组合。'],
   [face(7),'在冰格上消除就能破冰。目标显示剩余冰层数，双层冰需要消除两次。'],
   ['<i>'+icon('mallet')+'</i>','木槌敲掉一格，洗牌打乱棋盘，提示可无限用。道具不扣步数，每关重置。'],
   ['<i>'+icon('star')+'</i>','在步数用完前完成全部目标。剩余步数越多，星星越多。']
  ].map(([a,b])=>'<section>'+a+'<p>'+b+'</p></section>').join('')+'</div>'+actions(btn('继续游戏','resume',true));
 }else if(page==='map'){
  title='选择关卡';
  html=small('已通关 '+stars.filter(Boolean).length+' / 30　·　共 '+stars.reduce((a,b)=>a+b,0)+' 颗星')+
  '<div class="lvgrid">'+stars.map((count,k)=>{
   const locked=k>=unlocked();
   return '<button data-action="level-'+(k+1)+'" class="lv '+(k===n-1?'here':'')+'" aria-label="第 '+(k+1)+' 关'+(locked?'，未解锁':'，'+count+' 星')+'" '+(locked?'disabled':'')+'><b>'+(k+1)+'</b>'+(locked?'<i class="lock"></i>':count?'<small>'+'★'.repeat(count)+'</small>':'')+'</button>';
  }).join('')+'</div>';
 }else if(page==='confirm'){
  title='前往第 '+chosen+' 关';
  html=small('当前棋局会结束，已获得的星星和最高分会保留。')+actions(btn('开始挑战','start',true),btn('回到棋局','resume'));
 }else if(page==='result'){
  canClose=false;const win=game.status==='won';
  title=win?(n===30?'森林大通关！':'闯关成功！'):'差一点点！';
  html=win?
   '<div class="stars">'+[1,2,3].map(i=>icon('star',i>game.stars()?'empty':'')).join('')+'</div><div class="result">'+game.score+' 分</div>'+small('第 '+n+' 关　·　最高分 '+best[n-1])+
   actions(n<30?btn('下一关','next',true):btn('查看全部关卡','map',true),btn('再玩一次','restart'),n<30?btn('选择关卡','map'):'')
   :small('第 '+n+' 关　·　步数用完了')+summary(game.goals)+actions(btn('再试一次','restart',true),btn('选择关卡','map'));
 }
 dialog.innerHTML='<div class="paper"><h2 id="heading">'+title+'</h2>'+html+'</div>'+(canClose?'<button class="close" aria-label="关闭" data-action="back"><span>×</span></button>':'');
 shade.hidden=false;get('stage').inert=true;
 dialog.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
}
function resume(){
 if(game.status!=='playing'){open('result');return}
 shade.hidden=true;get('stage').inert=false;view='';idle();
 if(lastFocus&&document.contains(lastFocus))lastFocus.focus({preventScroll:true});
}
function back(){
 if(view==='help')open('pause');
 else if(view==='map'&&returnTo==='pause')open('pause');
 else if(view==='confirm')open('map');
 else resume();
}
dialog.addEventListener('click',e=>{
 const action=e.target.closest('button')?.dataset.action;if(!action)return;
 tick();
 if(action==='back')back();
 else if(action==='resume')resume();
 else if(action==='restart')begin(game.level);
 else if(action==='next')begin(game.level+1);
 else if(action==='map'){returnTo=view;open('map')}
 else if(action==='help')open('help');
 else if(action==='start')begin(chosen);
 else if(action.startsWith('level-')){
  const n=Number(action.split('-')[1]);if(n>unlocked())return;
  if(n===game.level&&game.status==='playing')resume();
  else if(game.status==='playing'&&(game.score||mixes<2)){chosen=n;open('confirm')}
  else begin(n);
 }
});
shade.addEventListener('click',e=>{if(e.target===shade&&view!=='result')back()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(shade.hidden){if(mode||selected>=0)hammerMode(false);else open('pause')}
  else if(view!=='result')back();
 }
 if(e.key==='Tab'&&!shade.hidden){
  const opts=dialog.querySelectorAll('button:not(:disabled)');
  if(e.shiftKey&&document.activeElement===opts[0]){opts[opts.length-1].focus();e.preventDefault()}
  else if(!e.shiftKey&&document.activeElement===opts[opts.length-1]){opts[0].focus();e.preventDefault()}
 }
});
get('level').onclick=()=>{tick();returnTo='';open('map')};
get('menu').onclick=()=>{tick();open('pause')};
for(let i=0;i<26;i++){
 const p=document.createElement('i');p.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*8+'s;animation-duration:'+(4+Math.random()*6)+'s';
 get('pollen').appendChild(p);
}
soundIcon();
const saved=Number.isInteger(prefs.game?.level)&&prefs.game.level>=1&&prefs.game.level<=unlocked()?prefs.game:null;
begin(saved?.level||1,saved);
})();
