'use strict';
const $=id=>document.getElementById(id), el=(node,selector)=>node.querySelector(selector);
const paint=new Paint($('world')),audio=$('music');
const o={select:null,aim:null,cursor:null,speed:1,preview:null};
let g,paused=false,activeModal='',musicOn=true,soundOn=true,hasGesture=false;
let last=performance.now(),hasArt=false,stars=[0,0,0],feedbackTimer,prevHud='',prevGold=-1,landReady=false;
const storage='evwatch-progress-1';
const write=()=>{try{localStorage.setItem(storage,JSON.stringify({stars,musicOn,soundOn}))}catch{}};
try{
 const p=JSON.parse(localStorage.getItem(storage));
 if(Array.isArray(p?.stars)&&p.stars.length===3)stars=p.stars.map(s=>clamp(Number(s)||0,0,3));
 musicOn=p?.musicOn!==false;soundOn=p?.soundOn!==false
}catch{}
SFX.mute(!soundOn);
function syncMusic(){
 const allowed=hasGesture&&musicOn&&!document.hidden&&g?.state==='running'&&!paused;
 audio.volume=.24;
 if(allowed&&audio.paused)audio.play().catch(()=>{});
 if(!allowed&&!audio.paused)audio.pause()
}
function unlock(){hasGesture=true;SFX.unlock();syncMusic()}
window.addEventListener('pointerdown',unlock,{passive:true});
window.addEventListener('keydown',unlock);
const setText=(id,t)=>{const n=$(id);if(n.textContent!==String(t))n.textContent=t};
function say(msg,ms=1400){
 const a=$('feedback');clearTimeout(feedbackTimer);a.className='on';a.textContent=msg;
 feedbackTimer=setTimeout(clearSay,ms)
}
function clearSay(){$('feedback').className='';clearTimeout(feedbackTimer)}
function event(e){
 paint.event(e);
 const sound={build:'build',sell:'sell',upgrade:'upgrade',leak:'leak',wave:'horn',slash:'slash',
  shot:e.type,impact:e.type==='bomb'||e.type==='fire'?'explode':null,death:e.gold?'coin':null,
  cast:e.type==='fire'?'meteor':'reinforce'};
 if(sound[e.kind])SFX.play(sound[e.kind]);
 if(e.kind==='wave'){
  const note=e.wave===g.total?'最终波 · 荒野领主':('第 '+e.wave+' 波来袭');
  say(note+(e.bonus?'  ＋'+e.bonus+' 金币':''),1300);
 }else if(e.kind==='spawn'&&e.type==='boss')say('荒野领主出现了，别让它进城！',2000)
}
function resize(){
 const ww=$('viewport').clientWidth,hh=$('viewport').clientHeight;
 const h=Math.min(hh,ww*2.22),w=Math.min(ww,h*(ww/hh>1.22?.964:.848));
 const field=$('field');field.style.width=w+'px';field.style.height=h+'px';
 const edge=ww>w+2,extra=hh>h+2,land=$('land');
 land.style.maskImage=land.style.webkitMaskImage=edge?'linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)':extra?'linear-gradient(0deg,transparent,#000 7%,#000 93%,transparent)':'none';
 $('surround').style.display=edge||extra?'block':'none';
 paint.resize(w,h)
}
window.addEventListener('resize',resize);
window.visualViewport?.addEventListener('resize',resize);
function spots(){
 $('spots').innerHTML=g.spots.map((p,i)=>'<button class="spot" data-i="'+i+'" style="width:13.5%;height:7.4%;left:'+p.x/4.5+'%;top:'+(p.y-(g.towers[i]?23:10))/8+'%" aria-label="'+(g.towers[i]?TD.types[g.towers[i].type].name+' '+g.towers[i].lv+' 级':'建造防御塔 '+(i+1))+'"></button>').join('')
}
function start(stage){
 const m=MAPS[stage];
 cancel();clearSay();closeModal();paused=false;
 paint.reset();g=new TD.Game(stage,m.points,m.spots);
 if(!stage){g.build(1,'bow');g.build(5,'guard');g.step(1.3)}
 g.emit=event;
 $('region').textContent=m.name;
 $('surround').style.backgroundImage='url('+(stage?'back-'+m.art:'back')+'.webp)';
 landReady=false;
 const land=$('land');land.src=m.art+'.webp';
 const current=g;
 land.decode().then(()=>{if(current===g){landReady=true;cover(false)}}).catch(()=>{
  if(current===g&&land.complete&&land.naturalWidth){landReady=true;cover(false)}
  else if(current===g)loadError()
 });
 if(!land.complete)cover(true);
 prevHud='';spots();resize();hud();syncMusic()
}
function cover(on){
 if(!on&&(!hasArt||!landReady))return;
 const loading=$('loading');loading.style.opacity=on?'1':'0';loading.style.pointerEvents=on?'auto':'none';
 if(!on)loading.hidden=true;else loading.hidden=false
}
function loadError(){
 $('loading').hidden=false;$('loading').style='';$('loading').innerHTML='<div><p>地图加载失败，请检查网络。</p><button class="green" id="retry">重新加载</button></div>';
 $('retry').onclick=()=>location.reload()
}
function hud(){
 const key=[g.hp,g.gold,g.wave,g.canCall,g.bonus,Math.ceil(g.timer),Math.ceil(g.cd.fire),Math.ceil(g.cd.reinforce),o.speed].join('-');
 if(key===prevHud)return;
 prevHud=key;
 setText('lives',g.hp);setText('money',g.gold);setText('wave',g.wave+'/'+g.total);
 setText('speed',o.speed+'×');$('speed').classList.toggle('fast',o.speed===2);
 for(const a of ['fire','reinforce']){
  $(a).classList.toggle('cool',g.cd[a]>0);
  el($(a),'span').textContent=g.cd[a]>0?Math.ceil(g.cd[a]):'';
 }
 const ready=g.state==='ready', btn=$('call'),src=el(btn,'i[data-art]');
 btn.className='red '+(g.canCall?'ready':'resting');
 const id=g.canCall?'horn':'skull';
 if(src.dataset.art!==id){src.dataset.art=id;src.innerHTML='';applyArt(btn)}
 const title=ready?'开始战斗':g.canCall?'提前迎敌':g.wave===g.total?'最终波':'查看敌情';
 el(btn,'span').innerHTML=title+(!ready&&g.canCall?'<small>'+Math.ceil(g.timer)+' 秒  ＋'+g.bonus+' 金币</small>':'');
 if(!$('panel').hidden&&prevGold!==g.gold){
  for(const b of $('panel').querySelectorAll('[data-cost]'))b.classList.toggle('poor',+b.dataset.cost>g.gold)
 }
 if(!$("panel").hidden&&$("balance"))setText("balance",g.gold);prevGold=g.gold
}
function cancel(){
 $('status').style.visibility='';
 Object.assign(o,{select:null,aim:null,cursor:null,preview:null});
 $('panel').hidden=true;$('tip').hidden=true;
 $('controls').style.visibility='';$('viewport').classList.remove('aim');
 $('fire').classList.remove('armed');$('reinforce').classList.remove('armed')
}
function price(n){return '<span class="price">'+icon('gold')+n+'</span>'}
function card(key,image,name,desc,n){
 return '<button class="card '+(n>g.gold?'poor':'')+'" data-action="'+key+'" '+(n?'data-cost="'+n+'"':'')+'>'+icon(image)+'<b>'+name+'</b>'+(desc?'<small>'+desc+'</small>':'')+(n?price(n):'')+'</button>'
}
const close='<button data-action="close" class="round close" aria-label="关闭">×</button>';
function choose(i){
 if(paused||g.ended||o.aim)return;
 if(o.select===i){cancel();return}
 cancel();clearSay();o.select=i;SFX.play('tap');
 const p=$('panel'),t=g.towers[i],place=g.spots[i];
 p.classList.toggle('high',place.y>508);
 let html=close;
 if(!t){
  const names={bow:'速射对空',ice:'穿甲减速',bomb:'地面群伤',guard:'驻军拦截'};
  html+='<h3>建造防御塔 <span class="fund">'+icon('gold')+'<b id="balance">'+g.gold+'</b></span></h3><div class="choices">'+Object.keys(names).map(k=>card(k,k,TD.types[k].name,names[k],TD.types[k].cost)).join('')+'</div>'
 }else{
  const a=TD.types[t.type],k=t.lv-1;
  html+='<h3>'+a.name+' · '+['Ⅰ','Ⅱ','Ⅲ'][k]+' 级</h3><div class="desc">'+a.desc+'</div>';
  const details=['攻击 '+a.damage[k],t.type==='guard'?a.count[k]+' 名骑士':'间隔 '+a.period[k]+' 秒','范围 '+t.range];
  html+='<div class="facts">'+details.map(n=>'<span>'+n+'</span>').join('')+'</div><div class="choices single">';
  if(k<2)html+=card('upgrade','hammer','升级','攻击 ＋'+(a.damage[k+1]-a.damage[k]),a.up[k]);
  else html+='<div class="card">'+icon('star')+'已满级</div>';
  if(t.type==='guard')html+=card('rally','flag','集结','调整位置');
  html+='<button class="card" data-action="sell">'+icon('purse')+'出售<small>返还金币</small>'+price(g.refund(i))+'</button></div>'
 }
 p.innerHTML=html;applyArt(p);p.hidden=false;
 if(p.classList.contains('high')&&innerWidth<750&&innerHeight>innerWidth)$('status').style.visibility='hidden';
 $('controls').style.visibility=p.classList.contains('high')?'':'hidden';
}
$('spots').onclick=e=>{const b=e.target.closest('button');if(b)choose(+b.dataset.i)};
const panel=$('panel');
panel.onpointerover=e=>{
 const a=e.target.closest('button')?.dataset.action;
 if(TD.types[a])o.preview=TD.types[a].range
};
panel.onpointerleave=()=>o.preview=null;
panel.onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 const a=b.dataset.action,i=o.select;
 if(a==='close')return cancel();
 if(a==='rally')return aim(a);
 if(a==='sell'){
  if(g.state==='running'&&!b.dataset.armed){b.dataset.armed='1';b.innerHTML=icon('purse')+'确认出售'+price(g.refund(i));applyArt(b);return}
  const n=g.refund(i);g.sell(i);say('已返还 '+n+' 金币')
 }else if(a==='upgrade'||TD.types[a]){
  const done=a==='upgrade'?g.upgrade(i):g.build(i,a);
  if(!done){
   SFX.play('error');say('还差 '+Math.max(0,Number(b.dataset.cost)-g.gold)+' 金币',1100);return
  }
 }else return;
 cancel();spots();hud()
};
function aim(a){
 if(paused||g.ended)return;
 if(o.aim===a){cancel();return}
 const i=o.select;cancel();clearSay();
 if(a==='rally')o.select=i;
 else if(g.state==='ready'){say(a==='fire'?'开战后点选落点，召唤四颗火球':'开战后点选道路，召唤三名援军',2100);return}
 else if(g.cd[a]>0){say('冷却还剩 '+Math.ceil(g.cd[a])+' 秒',900);return}
 o.aim=a;$('viewport').classList.add('aim');SFX.play('tap');
 if(a!=='rally')$(a).classList.add('armed');
 el($('tip'),'span').textContent={rally:'点击圈内道路，设置集结点',fire:'点击战场，释放流星火雨',reinforce:'点击道路，派出援军'}[a];
 $('tip').hidden=false
}
el($('tip'),'button').onclick=cancel;
const pos=e=>{const r=$('world').getBoundingClientRect();return {x:(e.clientX-r.left)*450/r.width,y:(e.clientY-r.top)*800/r.height}};
$('world').onpointerdown=e=>{if(o.aim){o.cursor=pos(e);$('world').setPointerCapture(e.pointerId)}};
$('world').onpointermove=e=>{if(o.aim)o.cursor=pos(e)};
$('world').onpointerleave=()=>o.cursor=null;
$('world').onpointercancel=()=>o.cursor=null;
$('world').onpointerup=e=>{
 if(g.ended||paused)return;
 if(!o.aim){cancel();return}
 const a=o.aim,{x,y}=pos(e);o.cursor=null;
 if(x<0||y<0||x>450||y>800)return;
 if(a==='rally'){
  if(!g.rally(o.select,x,y)){say('请点选蓝色高亮路段',1000);return}
  SFX.play('tap')
 }else{
  if(a==='reinforce'&&g.nearest(x,y).dist>54){say('请点选道路',950);return}
  if(!g.cast(a,x,y))return;
 }
 cancel();hud()
};
$('surround').onclick=cancel;
$('fire').onclick=()=>aim('fire');
$('reinforce').onclick=()=>aim('reinforce');
$('speed').onclick=()=>{o.speed=o.speed===1?2:1;SFX.play('tap');hud()};
$('call').onclick=()=>{
 if(g.canCall){cancel();g.call();syncMusic();hud()}
 else intel()
};
$('inventory').onclick=()=>intel();
$('book').onclick=()=>book();
$('pause').onclick=()=>menu();
$('chapter').onclick=()=>levels();
const modal=$('modal'),box=el(modal,'section');
function show(mode,title,html,dismiss=true){
 cancel();clearSay();activeModal=mode;paused=true;modal.hidden=false;
 box.innerHTML=(dismiss?close:'')+'<h2 id="modalTitle">'+title+'</h2>'+html;
 box.scrollTop=0;applyArt(box);syncMusic();
 for(const n of ['status','controls','field'])$(n).inert=true
}
function closeModal(){
 activeModal='';modal.hidden=true;paused=false;last=performance.now();
 for(const n of ['status','controls','field'])$(n).inert=false;
 syncMusic()
}
const btn=(task,title,c='small')=>'<button class="'+c+'" data-action="'+task+'">'+title+'</button>';
function menu(){
 show('menu','战斗暂停','<p>'+MAPS[g.stage].name+' · '+(g.wave?'第 '+g.wave+' / '+g.total+' 波':'准备布防')+'</p><div class="tiles">'+btn('close','继续游戏','green')+
 '<div class="row">'+btn('again','重新开始')+btn('levels','选择关卡')+'</div>'+btn('guide','战斗手册')+
 '</div><div class="row toggles">'+btn('music','音乐 · '+(musicOn?'开':'关'))+btn('sfx','音效 · '+(soundOn?'开':'关'))+'</div>')
}
const entry=(id,title,desc)=>'<div class="entry">'+icon(id)+'<div><b>'+title+'</b><small>'+desc+'</small></div></div>';
const tabs=(cur,items)=>'<div class="tabs">'+items.map(([k,v])=>btn(k,v,'tab'+(k===cur?' active':''))).join('')+'</div>';
function book(cur='guide'){
 let content=tabs(cur,[['guide','玩法'],['towers','防御塔'],['foes','敌人']]);
 if(cur==='guide'){
  content+=entry('pad','布置防线','点击金色加号建塔。点塔升级或出售，开战前全额返还，开战后返还 75%。')+
  entry('horn','守住城堡','点号角开战。下一波倒计时内提前迎敌可得额外金币。首领进城会直接失败。')+
  entry('fire','流星火雨 · 冷却 31 秒','点击火雨，再点战场，让四颗火球轰炸附近的所有敌人。')+
  entry('shield','援军 · 冷却 21 秒','在路上召唤三名骑士，最多驻守 14 秒。常驻骑士可从骑士营重新集结。')+
  entry('star','通关评星','剩余 18 点生命得三星，12 点得两星。每次通关解锁下一关，星级保存在当前浏览器。')
 }else if(cur==='foes'){
  for(const [k,v] of Object.entries(TD.foes))content+=entry(k,v.name+' · 扣 '+v.leak+' 生命',v.desc)
 }else{
  for(const [k,v] of Object.entries(TD.types))content+=entry(k,v.name+' · '+v.cost+' 金币',v.desc+'。三级攻击力分别为 '+v.damage.join(' / ')+'。')
 }
 show('book','战斗手册',content+'<div class="row">'+btn('menu','暂停菜单')+btn('close','返回战场','green')+'</div>')
}
function intel(){
 const next=g.nextWave(),isLast=g.wave>=g.total;
 let items='';
 if(!isLast){
  for(const [k,n] of Object.entries(next))items+=entry(k,TD.foes[k].name+' × '+n,TD.foes[k].desc)
 }else items+=entry('boss','最后一波','击退全部敌人，守住城门。');
 const text='<div class="facts"><b>击败 '+g.kills+'</b><b>场上 '+g.enemies.length+'</b><b>生命 '+g.hp+'</b></div>';
 show('intel',isLast?'决战':('第 '+(g.wave+1)+' 波敌情'),items+text+'<div class="row">'+btn('guide','战斗手册')+btn('close','返回战场','green')+'</div>')
}
const marks=(n,kind='')=>'<div class="stars '+kind+'">'+[1,2,3].map(i=>'<i data-art="star" class="'+(i>n?'empty':'')+'"></i>').join('')+'</div>';
function levels(){
 const rows=MAPS.map((a,i)=>{
  const open=i===0||stars[i-1]>0;
  return '<button class="small level '+(open?'':'locked')+'" data-action="map'+i+'" style="background-image:linear-gradient(90deg,#22160ee6, #38251b59 62%,#180f08bd),url('+a.art+'.webp)"><span><small>第 '+(i+1)+' 关 · '+TD.levels[i].waves.length+' 波</small>'+a.name+'</span>'+(open?marks(stars[i]):'通关前一关解锁')+'</button>'
 }).join('');
 show('levels','森境守卫','<div class="tiles">'+rows+'</div><div class="row">'+btn('guide','战斗手册')+btn('close',g.ended?'战斗结果':'返回战场','green')+'</div>')
}
function resetCheck(i){
 if(i>0&&!stars[i-1]){SFX.play('error');say('先通关'+MAPS[i-1].name);return}
 if(g.state==='running'||(g.state==='ready'&&g.gold!==(g.stage===0?165:g.level.gold))){
  show('confirm',i===g.stage?'重新开始？':'切换关卡？','<p>当前布防将清空，已获得的星星会保留。</p><div class="row">'+btn('close','取消')+btn('confirm'+i,'确定','red')+'</div>')
 }else start(i)
}
function finish(){
 const won=g.state==='won',n=g.hp>=18?3:g.hp>=12?2:1;
 if(won){stars[g.stage]=Math.max(n,stars[g.stage]);write()}
 const summary=won?marks(n,'results'):'<p>'+MAPS[g.stage].note+'</p>';
 const action=g.stage<2?btn('next','下一关','green'):btn('levels','关卡地图','green');
 show('done',won?(g.stage===2?'全境守护成功':'守卫成功'):'城堡失守',summary+
  '<div class="facts"><span>'+MAPS[g.stage].name+'</span><span>击败 '+g.kills+'</span><span>生命 '+g.hp+'/20</span></div>'+
  '<div class="row">'+(won?btn('again','再战一次')+action:btn('levels','选择关卡')+btn('again','重新挑战','red'))+'</div>',false)
}
function dismiss(){if(g.ended){finish();return}closeModal()}
modal.onclick=e=>{
 const b=e.target.closest('button');
 if(!b){if(e.target===modal&&activeModal!=='done')dismiss();return}
 const a=b.dataset.action;SFX.play('tap');
 if(a==='close')dismiss();
 else if(a==='menu')menu();
 else if(a==='music'){musicOn=!musicOn;write();menu()}
 else if(a==='sfx'){soundOn=!soundOn;SFX.mute(!soundOn);SFX.unlock();SFX.play('tap');write();menu()}
 else if(['guide','towers','foes'].includes(a))book(a);
 else if(a==='again')resetCheck(g.stage);
 else if(a==='next')start(g.stage+1);
 else if(a==='levels')levels();
 else if(a.startsWith('map')){
  const i=+a.slice(-1);
  if(i===g.stage&&!g.ended)dismiss();else resetCheck(i)
 }else if(a.startsWith('confirm'))start(+a.slice(-1))
};
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&g?.state==='running'&&!paused)menu();last=performance.now();syncMusic()
});
document.addEventListener('keydown',e=>{
 if(!g||e.repeat)return;
 if(e.code==='Escape'){if(paused)dismiss();else if(o.select!=null||o.aim)cancel();else menu()}
 if(paused||g.ended||e.target.closest('button'))return;
 if(e.code==='Space'){e.preventDefault();$('call').click()}
 if(e.code==='Digit1')aim('fire');
 if(e.code==='Digit2')aim('reinforce')
});
function loop(now){
 const dt=Math.min(.075,Math.max(0,(now-last)*.001))*o.speed;last=now;
 if(!paused&&hasArt&&landReady){
  g.step(dt);paint.draw(g,o,dt);hud();
  if(g.ended){SFX.play(g.state==='won'?'win':'lose');finish()}
 }
 requestAnimationFrame(loop)
}
applyArt();start(0);
Promise.all(sheets.map(s=>s.decode())).then(()=>{
 hasArt=true;cover(false);requestAnimationFrame(loop)
}).catch(loadError);
