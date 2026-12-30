(() => {
'use strict';
const $=id=>document.getElementById(id), stage=$('stage'), view=$('world'), g=view.getContext('2d'),
  home=$('home'),hud=$('hud'),overlay=$('overlay'),music=$('music'),fx=window.FX;
const {min,max,abs,hypot,PI,cos,sin,random,round,pow}=Math;
const tau=2*PI, clamp=(n,a=0,b=1)=>min(b,max(a,n)), rand=(a,b)=>a+(b-a)*random();
const fmt=n=>String(n).padStart(6,'0');
const read=(k,v=0)=>{try{return Number(localStorage.getItem('tide1.'+k))||v}catch{return v}};
const write=(k,v)=>{try{localStorage.setItem('tide1.'+k,v)}catch{}};
const svg=name=>'<svg><use href="#i-'+name+'"/></svg>';
const ranks=[...document.querySelectorAll('[data-rank]')], steps=[...$('steps').children],
      names=['新兵','老兵','精英'], captions=['先遣登陆队','低空突袭','装甲推进','海空合围','决战旗舰'];
let level=clamp(read('rank'),0,2),muted=!!read('mute'),state='home',W,H,S,D,rotate=false,game=null;
const keys=new Set(), touches=new Map();
let ax=.5,ay=.455, last=0,liveRAF=0;
const text=(el,v)=>{if(el.textContent!==String(v))el.textContent=v};
function size(){
  const w=window.innerWidth,h=window.innerHeight;
  rotate=w<h && !['home','guide'].includes(state);
  W=rotate?h:w; H=rotate?w:h;
  S=min(H,W/1.56);if(state==='home'||state==='guide')S=w/h<=1.2?min(h/1.4,w/.99):min(H,W/1.92);
  D=min(2,window.devicePixelRatio||1,Math.sqrt(3100000/(W*H)));
  stage.style.width=W+'px';stage.style.height=H+'px';stage.style.setProperty('--s',S*.01+'px');
  stage.classList.toggle('rotated',rotate);
  view.width=round(W*D);view.height=round(H*D);
  g.setTransform(D,0,0,D,0,0);
  resetHands();
  if(game && !['home','guide'].includes(state)) {game.foes.forEach(place);render()}
}
function select(n){
  level=n;write('rank',n);
  ranks.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===level)));
  text($('best'),fmt(read('best'+level)));
}
ranks.forEach((el,i)=>{
  el.querySelector('i').innerHTML=svg('rank').repeat(i+1);
  el.onclick=()=>{click();select(i)};
});
for(let i=0;i<32;i++){
  const spark=document.createElement('i');
  spark.style.cssText='left:'+random()*95+'%;animation-duration:'+rand(3.7,7.5)+'s;animation-delay:-'+random()*9+'s';
  $('embers').append(spark)
}
music.volume=.255;
function audioState(){
  fx.mute(muted);
  $('sound').innerHTML=svg(muted?'mute':'sound');
  $('sound').setAttribute('aria-label',muted?'开启声音':'静音');
  if(!muted && state==='play' && !document.hidden)music.play().catch(()=>{});
  else music.pause();
}
function click(){fx.init();fx.play('click')}
$('sound').onclick=()=>{fx.init();muted=!muted;write('mute',+muted);audioState();fx.play('click')};
const full=$('full'), doc=document.documentElement;
if(!doc.requestFullscreen && !doc.webkitRequestFullscreen)full.hidden=true;
function fullIcon(){full.innerHTML=svg((document.fullscreenElement||document.webkitFullscreenElement)?'collapse':'expand')}
document.addEventListener('fullscreenchange',fullIcon);
document.addEventListener('webkitfullscreenchange',fullIcon);
full.onclick=async()=>{
  click();
  try{
    if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
    else await (doc.requestFullscreen||doc.webkitRequestFullscreen).call(doc);
  }catch{full.hidden=true}
};
function dialog(title,html,actions,close,perks=false){
  text($('panelTitle'),title);$('body').innerHTML=html;
  $('actions').className=perks?'perks':'';
  $('actions').replaceChildren();
  for(const [label,handler,style='gold',disabled=false] of actions){
    const b=document.createElement('button');
    b.innerHTML=label;b.className=style;b.disabled=disabled;
    b.onclick=()=>{click();handler()};
    $('actions').append(b);
  }
  $('close').hidden=!close;$('close').onclick=()=>{click();close?.()};
  overlay.hidden=false;resetHands();audioState();
}
function main(){
  if(game)record();
  game=null;state='home';hud.hidden=true;home.hidden=false;overlay.hidden=true;
  $('options').hidden=false;audioState();select(level);size();
}
function guide(){
  state='guide';$('options').hidden=true;
  let rows=[
    ['aim','瞄准射击','按住目标扫射，拖动转火。也可左侧滑动瞄准，右侧按住开火。'],
    ['shot','重机枪','松开即可散热。优先拦截登陆艇，防止步兵上岸。'],
    ['shell','重炮','点右下角切换武器。炮弹能炸伤附近目标，弹药自动补充。'],
    ['plane','空袭','点左下角轰炸全场，冷却 24 秒。守住五波并击沉旗舰。']
  ];
  if(matchMedia('(pointer:fine)').matches) rows[0][2]='鼠标按住扫射，Q 切换武器，E 呼叫空袭，Esc 暂停。';
  dialog('作战指南',rows.map(([icon,label,s])=>'<div class="help">'+svg(icon)+'<span><b>'+label+'</b>'+s+'</span></div>').join(''),[['开始战斗',start]],main);
}
$('guide').onclick=()=>{click();guide()};
$('start').onclick=()=>{click();start()};
function start(){
  ax=.5;ay=.46;
  game={t:0,wave:0,score:0,hp:100,kills:0,streak:0,bestStreak:0,combo:0,
    damage:1,type:'mg',shells:5,loading:0,heat:0,overheat:false,cool:0,air:0,kick:0,
    shake:0,hurt:0,hit:0,kill:0,uid:0,prior:read('best'+level),shots:0,landed:0,
    foes:[],shellFX:[],particles:[],marks:[],trails:[],bombs:[],jet:0,hint:0,call:0};
  home.hidden=true;overlay.hidden=true;hud.hidden=false;$('options').hidden=true;
  state='play';size();music.currentTime=0;nextWave();
}
function resume(){
  state='play';overlay.hidden=true;$('options').hidden=true;last=performance.now();
  resetHands();refresh();audioState();animate();
}
function stats(){
  return '<div class="figs">'+[['得分',fmt(game.score)],['击毁',game.kills],['最高连击',game.bestStreak]].map(([k,v])=>'<div><span>'+k+'</span><b>'+v+'</b></div>').join('')+'</div>'
}
function pause(){
  if(state!=='play')return;
  state='pause';$('options').hidden=false;
  dialog('战斗暂停',stats()+'<p>'+names[level]+'　·　第 '+game.wave+' / 5 波</p>',[['返回主界面',main,'steel'],['继续战斗',resume]],resume);
}
$('pause').onclick=()=>{click();pause()};
function record(){if(game && game.score>read('best'+level))write('best'+level,game.score)}
function end(won){
  if(state!=='play')return;
  state='end';game.hp=max(0,game.hp);
  if(won)game.score+=round(game.hp)*20;
  record();refresh();render();
  let line=won?'五波攻势已击退，阵地耐久奖励 +'+round(game.hp)*20:'防线在第 '+game.wave+' 波失守';
  if(game.score>game.prior)line+='　·　<strong>新纪录</strong>';
  dialog(won?'海岸守住了':'阵地失守',stats()+'<p>'+line+'</p>',[['返回主界面',main,'steel'],['再战一次',start]]);
}
function supply(){
  if(game.wave===5){end(true);return}
  state='supply';record();
  const label=(icon,k,v)=>svg(icon)+k+'<small>'+v+'</small>';
  const carry=f=>()=>{f();nextWave()};
  dialog('第 '+game.wave+' 波守住了','<p>阵地耐久 <strong>'+Math.ceil(game.hp)+'</strong> / 100　·　选择一项补给</p><p>下一波　'+captions[game.wave]+'</p>',[
    [label('shield','抢修阵地','恢复 40 耐久'),carry(()=>game.hp=min(100,game.hp+40)),'',game.hp>=100],
    [label('shot','强化火力','武器伤害 +20%'),carry(()=>game.damage+=.2),''],
    [label('plane','空中支援','空袭与炮弹补满'),carry(()=>{game.shells=5;game.air=0;game.loading=0}),'',game.air<=0&&game.shells===5]
  ],null,true);
}
// Spawn times, type and beach lane. The first patrol starts within firing range.
const waves=[
  [[0,'boat',.51,3.6],[0,'boat',.24,1.4],[0,'boat',.79,.4],[3,'soldier',.69],[4.1,'boat',.34],[5,'soldier',.31],[6.4,'boat',.7],[8.2,'boat',.48]],
  [[0,'heli',.22],[0,'boat',.65,3],[1.5,'boat',.31],[3.3,'soldier',.62],[4.6,'heli',.8],[5.5,'boat',.55],[6.3,'boat',.19],[8,'soldier',.25],[9.1,'heli',.16],[10.6,'boat',.77],[12,'boat',.4]],
  [[0,'tank',.28],[0,'boat',.74,2],[1.5,'soldier',.57],[2.8,'tank',.8],[4,'heli',.18],[5,'boat',.38],[6,'soldier',.7],[7,'tank',.46],[8.3,'boat',.84],[9.4,'boat',.2],[11,'heli',.84],[12.2,'tank',.66],[14,'boat',.53]],
  [[0,'boat',.25,3],[0,'boat',.8,4],[0,'heli',.67],[1.9,'tank',.45],[3,'soldier',.23],[4,'boat',.48],[5,'heli',.15],[6,'tank',.8],[7,'boat',.36],[8,'boat',.74],[9,'tank',.21],[10.1,'soldier',.58],[11,'heli',.82],[12.6,'boat',.48],[13.7,'tank',.61],[14.4,'boat',.87],[15.2,'heli',.16]],
  [[0,'boss',.54],[0,'boat',.18,2],[1,'boat',.83,1],[2.1,'heli',.71],[3,'tank',.32],[4.3,'boat',.47],[6,'heli',.16],[7.4,'tank',.77],[8,'boat',.23],[9,'soldier',.44],[10.4,'heli',.89],[11,'boat',.67],[12,'tank',.23],[13.5,'boat',.33],[14.2,'boat',.84],[15.6,'heli',.14],[17,'tank',.66]]
];
function announce(msg,seconds=1.8){text($('callout'),msg);game.call=seconds}
function nextWave(){
  let m=game;
  m.wave++;m.elapsed=0;m.queue=waves[m.wave-1].map(a=>a.slice());m.clear=0;
  m.kick=m.hit=m.hurt=m.shake=m.combo=m.jet=m.streak=m.heat=m.cool=0;
  m.foes=[];m.shellFX=[];m.bombs=[];m.trails=[];m.particles=[];m.marks=[];m.overheat=false;
  m.hint=m.wave===1?4.8:0;
  if(m.wave>1)m.shells=min(5,m.shells+1);
  if(m.shells===5)m.loading=0;
  m.air=max(0,m.air-4);
  announce('第 '+m.wave+' 波　'+captions[m.wave-1],1.9);
  spawnDue();resume();render();
}
// HP, score, damage per hit, interval between salvos, first attack, artwork aspect
const traits={boat:[64,140,5,4.6,5,.55],soldier:[23,65,3,2.35,2.5,1.95],tank:[133,260,10,4.1,3.85,.56],heli:[78,215,6,3.2,2.9,.46],boss:[890,2400,13,3.45,3.6,.4]};
function spawnDue(){
  while(game.queue.length && game.queue[0][0]<=game.elapsed){
    const [,type,x,age]=game.queue.shift();spawn(type,x,age);
  }
}
function spawn(type,x,age=0){
  const a=traits[type],hp=a[0]*[1,1.2,1.44][level];
  let e={type,lane:x,age,id:++game.uid,hp,max:hp,fire:a[4]+rand(-.25,.2),flash:0,firing:0,
    dir:x>.5?-1:1,moving:true,phase:rand(0,6),dead:false,smoke:0};
  place(e);game.foes.push(e);return e;
}
function place(e){
  const a=e.age,k=e.phase,l=e.lane;
  let x=l,y,w,dir=e.dir,p;
  switch(e.type){
    case 'boat':
      p=min(1,a/10.6);w=.184+.175*p;
      x=l+sin(a*.66+k)*.028 + (.5-l)*.095*(1-p);
      y=.423+.177*p-.19*w;
      break;
    case 'tank':
      p=min(1,a/8.4);w=.197+.115*p;
      x=l+dir*p*.105;y=.638+.126*p-.194*w;e.moving=p<1;
      break;
    case 'soldier':
      p=min(1,a/6.8);w=.054+.034*p;
      x=l+(.5-l)*p*.38+.015*sin(a*2.2+k);y=.643+.149*p-.9*w;e.moving=p<1;break;
    case 'heli':
      p=(l>.5?PI:0)+a*.58;
      x=.5-.35*cos(p);e.dir=sin(p)>=0?1:-1;
      w=.258+.046*sin(a*1.12+k);y=.278+.049*sin(a*1.71+k);break;
    case 'boss':
      x=.5+.206*sin(a*.32);e.dir=cos(a*.32)>=0?1:-1;
      w=.59+.055*min(1,a/6);y=.445-w*.142;break;
  }
  e.x=x;e.y=y;e.w=w*S/H;e.h=e.w*traits[e.type][5];
}
function particle(x,y,kind,vx,vy,life,r){
  const list=game.particles;if(list.length>=220)list.shift();
  list.push({x,y,kind,vx,vy,life,initial:life,r});
}
function plume(x,y,scale){
  particle(x,y,'smoke',rand(.004,.036),rand(-.132,-.063),rand(.55,1.36),rand(.029,.065)*scale);
}
function spark(x,y,kind,amount,spread){
  for(let i=0;i<amount;i++)
    particle(x,y,kind,rand(-spread,spread),rand(-spread*1.3,spread*.32),rand(.14,.47),rand(.0013,.0042))
}
function blast(x,y,r=.1,big=false){
  const m=game;
  m.shellFX.push({x,y,r,life:.49});
  spark(x,y,'spark',big?28:14,r*3.6);
  for(let i=0;i<(big?11:5);i++)plume(x+rand(-.4,.4)*r*H/W,y+rand(-.3,.24)*r,r*9);
  m.shake=max(m.shake,big?.019:.009);
  fx.play('blast',x*2-1);
}
function harm(e,damage){
  if(e.dead)return;
  const m=game;
  e.hp-=damage;e.flash=.12;m.hit=.115;
  if(e.hp<=0){
    e.dead=true;m.kills++;m.kill=.22;
    m.streak=m.combo>0?m.streak+1:1;m.combo=2.35;m.bestStreak=max(m.streak,m.bestStreak);
    let points=round(traits[e.type][1]*(1+min(m.streak-1,8)*.12)*[1,1.35,1.85][level]);
    m.score+=points;
    m.marks.push({x:e.x,y:e.y-e.h*.58,life:.86,txt:'+'+points,combo:m.streak});
    if(e.type==='soldier')spark(e.x,e.y,'dust',10,.19);
    else blast(e.x,e.y,min(.19,e.w*.54),e.type==='boss'||e.type==='tank');
    if(e.type==='boss'){
      for(let n=-1;n<2;n+=2)blast(e.x+n*.16*H/W,e.y+.015,.125,true);
    }
  }
}
function pick(){
  let best,closest=1;
  const leniency=max(13/H,.027);
  for(const e of game.foes){
    if(e.dead)continue;
    const d=max(abs(e.x-ax)*W/H/(e.w*.5+leniency),abs(e.y-ay)/(e.h*.47+leniency));
    if(d<closest){best=e;closest=d}
  }
  return best;
}
function fire(){
  const m=game,can=m.type==='cannon';
  if(m.cool>0 || (!can && m.overheat))return;
  if(can && m.shells<=0){if(m.call<=0)announce('炮弹补充中，可切回机枪',1.25);return}
  m.hint=0;m.kick=1;m.cool=can?.72:.087;m.shots++;
  const target=pick(),tx=target?target.x:ax,ty=target?target.y:ay;
  const x=target?clamp(ax,tx-target.w*.32*H/W,tx+target.w*.32*H/W):ax;
  const y=target?clamp(ay,ty-target.h*.29,ty+target.h*.29):ay;
  m.trails.push({x:x+rand(-.004,.004)*H/W,y:y+rand(-.004,.004),life:can?.102:.063,can});
  if(target)m.landed++;
  if(can){
    m.shells--;fx.play('cannon');m.shake=.016;
    blast(x,y,.127,true);
    for(const e of m.foes){
      const d=hypot((x-e.x)*W/H,y-e.y);
      if(e===target||d<.208)harm(e,(e===target?154:136*(1-d*3))*m.damage);
    }
    if(!m.shells)announce('炮弹补充中，可切回机枪',1.25);
  }else{
    m.heat=clamp(m.heat+.028);m.shake=max(m.shake,.0036);
    fx.play('mg');particle(.55,.865,'brass',rand(.38,.67),rand(-.66,-.25),.71,.022);
    if(target){
      harm(target,11*m.damage);spark(x,y,'spark',4,.18);fx.play('hit',target.x*2-1);
    }else if(ay>.39){spark(ax,ay,ay>.604?'dust':'water',5,.155)}
    if(m.heat>=.999){m.overheat=true;announce('机枪过热，稍等或切换重炮',1.3);fx.play('warn')}
  }
}
function swap(){
  if(state!=='play')return;
  const m=game;fx.play('swap');m.type=m.type==='mg'?'cannon':'mg';m.kick=0;
  m.cool=max(m.cool,.12);m.hint=0;refresh();
}
function strike(){
  if(state!=='play')return;
  if(game.air>0){announce('空袭准备中，剩余 '+Math.ceil(game.air)+' 秒',1);return}
  const m=game;
  m.air=24;m.jet=1.68;m.hint=0;fx.play('air',1);announce('空袭支援抵达',1.4);
  for(let i=0;i<10;i++)m.bombs.push({x:.05+i*.1,y:rand(.445,.71),life:.42+i*.115});
  for(const e of m.foes)if(!e.dead)e.strike=.34+e.x*1.18;
}
function hurt(d){
  const m=game;
  m.hp=max(0,m.hp-d*[.82,1,1.28][level]);m.hurt=.4;m.shake=max(m.shake,.016);
  fx.play('hurt');
  if(m.hp<=0)end(false);
}
function tick(dt){
  let m=game;
  m.t+=dt;m.elapsed+=dt*[1,1.08,1.17][level];
  for(const key of ['cool','combo','hurt','call','hint','air','hit','kill','jet'])m[key]=max(0,m[key]-dt);
  m.kick=max(0,m.kick-dt*(m.type==='mg'?11.3:4.6));m.shake=max(0,m.shake-dt*.085);
  if(m.shells<5){
    m.loading+=dt;
    if(m.loading>=3.7){m.shells++;m.loading=0}
  }
  if(m.overheat || (m.cool<=0 && !keys.has('Space') && !held('aim') && !held('fire')) || m.type!=='mg'){
    m.heat=max(0,m.heat-dt*(m.overheat?.64:.42));
    if(!m.heat)m.overheat=false;
  }
  spawnDue();
  for(const e of m.foes){
    if(e.dead)continue;
    e.age+=dt*(1+level*.095);e.fire-=dt*(1+level*.08);
    e.flash=max(0,e.flash-dt);e.firing=max(0,e.firing-dt);
    place(e);
    if(e.strike>0 && (e.strike-=dt)<=0){
      blast(e.x,e.y,.112);harm(e,e.type==='boss'?235:205);
      if(e.dead)continue;
    }
    if(e.type==='boat'&&e.age>10.6){
      e.dead=true;
      for(const side of [-1,1])spawn('soldier',clamp(e.x+side*.049,.124,.876));
      if(!m.call)announce('敌军已登陆',1.1);
      continue
    }
    if(e.fire<=0){
      e.firing=.22;e.fire=traits[e.type][3]+rand(-.35,.4);
      m.trails.push({x:e.x,y:e.y,dx:rand(.35,.65),dy:rand(.79,1.02),enemy:true,dmg:traits[e.type][2],life:.52});
    }
    if(e.hp/e.max<.42 && e.type!=='soldier'&&(e.smoke-=dt)<=0){
      plume(e.x,e.y-.026,e.type==='boss'?1.6:.74);e.smoke=.118;
    }
  }
  for(const tr of m.trails){
    tr.life-=dt;
    if(tr.enemy && tr.life<=0){hurt(tr.dmg);if(state!=='play')return}
  }
  m.trails=m.trails.filter(o=>o.life>0);
  for(const b of m.bombs)if((b.life-=dt)<=0)blast(b.x,b.y,.085);
  m.bombs=m.bombs.filter(o=>o.life>0);
  if(keys.has('ArrowLeft'))ax-=dt*.64;
  if(keys.has('ArrowRight'))ax+=dt*.64;
  if(keys.has('ArrowUp'))ay-=dt*1.04;
  if(keys.has('ArrowDown'))ay+=dt*1.04;
  constrain();
  if(keys.has('Space') || held('aim') || held('fire'))fire();
  for(const p of m.particles){
    p.x+=p.vx*dt*H/W;p.y+=p.vy*dt;
    if(p.kind!=='smoke')p.vy+=dt*(p.kind==='brass'?2.9:1.03);
  }
  for(const list of ['particles','marks','shellFX'])m[list]=m[list].filter(p=>(p.life-=dt)>0);
  m.foes=m.foes.filter(e=>!e.dead);
  if(m.foes.length===0 && !m.queue.length && !m.trails.some(o=>o.enemy)){
    m.clear+=dt;
    if(m.clear>1.18){supply();return}
  }
}
function refresh(){
  const m=game,can=m.type==='cannon';
  text($('hp'),Math.ceil(m.hp));$('hpbar').firstElementChild.style.width=m.hp+'%';
  $('vital').classList.toggle('low',m.hp<30);
  text($('wave'),m.wave);steps.forEach((v,i)=>v.classList.toggle('on',i<m.wave));
  text($('score'),fmt(m.score));
  text($('weapon'),can?'重炮':m.overheat?'冷却中':'重机枪');
  text($('ammo'),can?(m.shells?m.shells+'/5':(3.7-m.loading).toFixed(1)+'s'):'∞');
  const meter=$('meter').firstElementChild;
  meter.style.width=(can?(m.shells+(m.shells<5?m.loading/3.7:0))*20:m.heat*100)+'%';
  meter.style.backgroundColor=!can&&m.heat>.76?'#ff6944':'#ffbe34';
  $('air').classList.toggle('wait',m.air>0);
  text($('air').lastElementChild,m.air>0?Math.ceil(m.air)+'s':'空袭');
  const desired=can?'切机枪':'切重炮';
  if($('swap').lastElementChild.textContent!==desired){
    $('swap').innerHTML=svg(can?'shot':'shell')+'<span>'+desired+'</span>';
    $('fire').innerHTML=svg(can?'shell':'shot');
  }
  $('callout').classList.toggle('show',m.call>0);
  $('hint').classList.toggle('show',m.hint>0);
}
const arc=(x,y,r,a=0,b=tau)=>{g.beginPath();g.arc(x,y,max(0,r),a,b)};
function line(x,y,u,v,c,w=1){
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=w;g.stroke();
}
function glow(x,y,r,stops){
  const f=g.createRadialGradient(x,y,0,x,y,r);
  for(const [a,c] of stops)f.addColorStop(a,c);
  g.fillStyle=f;g.fillRect(x-r,y-r,2*r,2*r);
}
function print(str,x,y,px,color){
  g.save();g.font='bold '+max(11,px)+'px Arial,sans-serif';
  g.textAlign='center';g.strokeStyle='#101d27cf';g.lineWidth=max(2,S*.006);g.lineJoin='round';
  g.strokeText(str,x,y);g.fillStyle=color;g.fillText(str,x,y);g.restore();
}
function ocean(t){
  g.save();
  for(let i=0;i<132;i++){
    let d=(i*.38196+t*.046)%1;
    let x=((i*137.017)%100)*W*.01+sin(t*1.5+i*.27)*S*.012;
    let y=H*(.4+.198*d*d),w=S*(.002+d*d*.022)*(.94+.42*sin(i+t*3));
    g.fillStyle='rgba(235,251,255,'+(.36*pow(max(0,sin(i*28+t*3)),3))+')';
    g.fillRect(x,y,w,max(.5,.002*S))
  }
  g.restore()
}
function unit(e){
  const x=e.x*W,y=e.y*H,w=e.w*H,h=e.h*H,alarm=e.fire<.78;
  drawUnit(g,e.type,x,y,w,game.t,{id:e.id,dir:e.dir,flash:e.flash/.12,moving:e.moving,hp:e.hp/e.max,firing:e.firing/.22});
  const top=y-.56*h-max(6,S*.013),boss=e.type==='boss';
  const bw=boss?w*.67:max(.062*S,w*.46),bh=max(3,S*(boss?.011:.008));
  g.fillStyle='#171f26df';g.fillRect(x-bw*.5-1,top-1,bw+2,bh+2);
  g.fillStyle=alarm?'#ffbf43':'#ff634b';g.fillRect(x-bw*.5,top,bw*e.hp/e.max,bh);
  if(boss){print('旗舰',x,top-.011*S,.03*S,'#ffdf8f')}
  else{
    const u=max(3,.0105*S);
    g.beginPath();g.moveTo(x-u*1.12,top-u*1.63);g.lineTo(x+u*1.12,top-u*1.63);g.lineTo(x,top-u*.42);
    g.closePath();g.fillStyle=alarm?'#ffcc4c':'#ff5539';g.strokeStyle='#411f15c0';g.lineWidth=1;g.stroke();g.fill();
  }
  if(alarm){
    const r=max(S*.055,w*.58);
    g.strokeStyle='rgba(255,84,37,'+(.72+.25*sin(game.t*18))+')';g.lineWidth=max(1,S*.004);
    for(let i=0;i<4;i++){arc(x,y,r,i*PI/2+.33,i*PI/2+1.23);g.stroke()}
  }
}
const fireStops=[[0,'#ffffe8'],[.29,'#fff79b'],[.55,'#ff9a16eb'],[.76,'#ff5711bb'],[1,'#be310000']];
function effects(){
  const m=game;
  g.save();
  for(const p of m.particles){
    const a=p.life/p.initial,x=p.x*W,y=p.y*H,r=p.r*H;
    if(p.kind!=='smoke')continue;
    g.globalAlpha=a*.66;
    glow(x,y,r*(1.65-a),[[0,'#292826f2'],[.49,'#3d3d3bd9'],[1,'#4b4c4a00']]);
  }
  g.restore();g.save();
  for(const p of m.shellFX){
    const a=p.life/.49,x=p.x*W,y=p.y*H,r=p.r*H;
    g.globalAlpha=min(1,a*1.8);g.globalCompositeOperation='lighter';
    arc(x,y,r*1.6*(1-a*a));g.lineWidth=.012*S*a;g.strokeStyle='#ffd86875';g.stroke();
    g.globalCompositeOperation='source-over';
    for(let i=0;i<8;i++){
      const angle=2.4*i;
      glow(x+cos(angle)*r*(1-a)*.94,y+sin(angle)*r*(1-a)*.79-r*(1-a)*.65,r*(.28+.36*a),fireStops);
    }
    glow(x,y,r*.94*a,fireStops);
  }
  g.restore();g.save();
  for(const p of m.particles){
    if(p.kind==='smoke'||p.kind==='brass')continue;
    let x=p.x*W,y=p.y*H;
    g.globalAlpha=p.life/p.initial;
    line(x,y,x-p.vx*H*.052,y-p.vy*H*.052,p.kind==='dust'?'#e1b583':p.kind==='water'?'#f7ffff':'#ffde6a',p.r*H);
  }
  g.restore();
  for(const p of m.trails)if(p.enemy){
    const f=1-p.life/.52,h=f*f;
    const x=(p.x+(p.dx-p.x)*h)*W,y=(p.y+(p.dy-p.y)*h-.125*sin(f*PI))*H;
    line(x,y,x-(p.dx-p.x)*f*W*.1,y-((p.dy-p.y)*h+.03)*H*.166,'#ff6507',max(1,.0045*S));
    glow(x,y,S*(.016+.034*h),fireStops);
  }
  if(m.jet>0){
    let a=1-m.jet/1.68;
    const x=(a*1.55-.22)*W,y=(.26-.135*a)*H;
    g.save();g.translate(x,y);g.rotate(-.075);g.scale(S*.003,S*.003);
    for(const i of [-1,1]){
      const grad=g.createLinearGradient(-120,0,-23,0);grad.addColorStop(0,'#ffffff00');grad.addColorStop(1,'#e3efffce');
      line(-128,7*i,-19,7*i,grad,1.6);
      line(-95,20*i,-10,20*i,grad,.7);
    }
    const jet=[[-28,-4],[-34,-15],[-30,-15],[-17,-8],[-5,-9],[-17,-31],[-11,-31],[10,-9],[31,-3],[38,0],[19,4],[13,5],[-10,28],[-16,28],[-6,7],[-23,7],[-33,12],[-29,4]];
    g.beginPath();jet.forEach(([u,v])=>g.lineTo(u,v));g.closePath();g.fillStyle='#25333e';g.fill();g.strokeStyle='#899699';g.lineWidth=1;g.stroke();
    line(-17,0,20,0,'#566875',3);glow(-29,0,8,fireStops);g.restore()
  }
}
function reticle(){
  const m=game,x=ax*W,y=ay*H,r=(.031+m.kick*.012+(m.type==='cannon'?.018:0))*S;
  const lock=pick();g.save();g.translate(x,y);
  for(const c of [0,1]){
    g.strokeStyle=c?(lock?'#ffdd5c':'#fff'):'#0c1823cc';g.lineWidth=max(1.4,S*.0037)*(c?1:2.7);
    g.beginPath();
    for(let i=0;i<4;i++){
      g.moveTo(.68*r,0);g.lineTo(1.43*r,0);g.moveTo(cos(.17)*r,sin(.17)*r);g.arc(0,0,r,.17,PI/2-.17);
      g.rotate(PI/2)
    }
    g.stroke();arc(0,0,max(1.45,S*.004));g.fillStyle=g.strokeStyle;g.fill();if(!c)g.stroke();
  }
  if(m.hit>0||m.kill>0){
    for(let i=0;i<4;i++){
      line(r*.36,r*.36,r*.77,r*.77,m.kill?'#ff5128':'#fcfffd',max(2,S*.005));g.rotate(PI/2)
    }
  }
  if(m.type==='cannon'&&m.cool>0){arc(0,0,r*1.34,-PI/2,tau*(1-m.cool/.72)-PI/2);g.strokeStyle='#ffa82f';g.stroke()}
  g.restore()
}
function render(){
  const m=game;if(!m)return;
  g.clearRect(0,0,W,H);g.save();
  const j=m.shake*S;g.translate(rand(-j,j),rand(-j*.72,j*.72));
  ocean(m.t);
  m.foes.sort((a,b)=>a.y-b.y);
  for(const e of m.foes)if(!e.dead)unit(e);
  effects();
  for(const p of m.marks){
    const x=p.x*W,y=p.y*H-(.86-p.life)*.105*S;
    g.globalAlpha=clamp(p.life*3);
    print(p.txt,x,y,.045*S,'#ffe69a');
    if(p.combo>1)print(p.combo+' 连击',x,y+.039*S,.029*S,'#fff');
  }
  g.globalAlpha=1;
  const gun=drawGun(g,W,H,ax*W,ay*H,m.type,m.kick,m.t,m.heat);
  for(const p of m.trails)if(!p.enemy){
    const x=p.x*W,y=p.y*H,s=clamp(p.life/(p.can?.102:.063)),end=pow(s,1.8)*.8;
    const x1=x+(gun.x-x)*end,y1=y+(gun.y-y)*end,x2=x+(gun.x-x)*min(1,end+.53),y2=y+(gun.y-y)*min(1,end+.53);
    line(x1,y1,x2,y2,'#ffa42e88',S*(p.can?.017:.009));
    line(x1,y1,x2,y2,'#fffdc1',max(1,S*.003));
  }
  for(const p of m.particles)if(p.kind==='brass'){
    g.save();g.translate(p.x*W,p.y*H);g.rotate(p.life*30);
    g.fillStyle='#744115';g.fillRect(-p.r,0,p.r*1.9,p.r*.8);
    g.fillStyle='#e4ab47';g.fillRect(-p.r,0,p.r*1.9,p.r*.54);
    g.fillStyle='#fff0ac';g.fillRect(-p.r,0,p.r*1.9,p.r*.19);g.restore()
  }
  g.restore();reticle();
  if(m.hurt>0 || m.hp<25){
    const f=g.createRadialGradient(W/2,H/2,H*.24,W/2,H/2,W*.56);
    f.addColorStop(0,'#fb260000');f.addColorStop(1,'rgba(231,38,5,'+max(m.hurt*1.73,.17+.07*sin(m.t*5))+')');
    g.fillStyle=f;g.fillRect(0,0,W,H);
  }
}
function frame(time){
  liveRAF=0;
  if(state!=='play')return;
  let dt=clamp((time-last)/1000,0,.075);last=time;
  while(dt>.0001&&state==='play'){
    const sub=min(dt,.025);tick(sub);dt-=sub;
  }
  if(state==='play'){refresh();render();animate()}
}
function animate(){if(!liveRAF)liveRAF=requestAnimationFrame(frame)}
function held(type){for(const p of touches.values())if(p.kind===type)return true;return false}
function constrain(){ax=clamp(ax,.016,.984);ay=clamp(ay,.065,.87)}
function loc(e){return rotate?[e.clientY,H-e.clientX]:[e.clientX,e.clientY]}
function aim(x,y){ax=x/W;ay=y/H;constrain()}
function restPad(){$('pad').querySelector('b').style.transform='translate(0,0)'}
function resetHands(){
  touches.clear();keys.clear();restPad();$('fire').classList.remove('down')
}
function down(event,kind){
  if(state!=='play'||event.button!==0)return;
  const [x,y]=loc(event);
  if(held(kind))return;
  event.preventDefault();
  event.currentTarget.setPointerCapture?.(event.pointerId);
  touches.set(event.pointerId,{kind,x,y,x0:x,y0:y});
  if(kind==='aim')aim(x,y);
  if(kind==='fire')$('fire').classList.add('down');
  if(kind!=='pad')fire();
}
function move(event){
  if(state!=='play')return;
  const p=touches.get(event.pointerId),[x,y]=loc(event);
  if(!p){
    if(event.pointerType==='mouse'&&event.target===view)aim(x,y);
    return
  }
  if(p.kind==='aim')aim(x,y);
  else if(p.kind==='pad' || !held('pad')){
    const scale=p.kind==='pad'?2.65:1.55;
    ax+=(x-p.x)/W*scale;ay+=(y-p.y)/H*scale;constrain();
    if(p.kind==='pad'){
      const a=x-p.x0,b=y-p.y0,c=min(1,S*.06/max(1,hypot(a,b)));
      $('pad').querySelector('b').style.transform='translate('+a*c+'px,'+b*c+'px)';
    }
  }
  p.x=x;p.y=y;
}
function up(event){
  const p=touches.get(event.pointerId);
  if(p?.kind==='pad')restPad();
  if(p?.kind==='fire')$('fire').classList.remove('down');
  touches.delete(event.pointerId)
}
view.onpointerdown=e=>down(e,'aim');
$('pad').onpointerdown=e=>down(e,'pad');
$('fire').onpointerdown=e=>down(e,'fire');
$('swap').onclick=swap;$('air').onclick=strike;
window.addEventListener('pointermove',move);
for(const name of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(name,up);
window.oncontextmenu=e=>e.preventDefault();
window.onkeydown=e=>{
  if(e.code==='Escape'||e.code==='KeyP'){
    if(!e.repeat){
      if(state==='play')pause();else if(state==='pause')resume();else if(state==='guide')main();
    }
    return
  }
  if(state!=='play')return;
  if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();
  keys.add(e.code);
  if(!e.repeat){
    if(e.code==='Space')fire();
    if(['KeyQ','KeyR'].includes(e.code))swap();
    if(e.code==='KeyE')strike();
  }
};
window.onkeyup=e=>keys.delete(e.code);
window.onblur=pause;
window.onpagehide=()=>{pause();record()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();record()}});
window.addEventListener('resize',size);
main();
})();
