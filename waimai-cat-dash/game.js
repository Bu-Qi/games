'use strict';
(()=>{
 const $=id=>document.getElementById(id), all=q=>Array.from(document.querySelectorAll(q));
 const app=$('app'),road=$('street'),ctx=road.getContext('2d',{alpha:false});
 const pads=all('#pad button'),hearts=all('#hearts svg'),energy=all('.charge i');
 const sheets=all('.sheet'),toast=$('toast'),preview=$('preview').getContext('2d');
 const models=['日光黄','薄荷青','珊瑚红','星云紫'],colors=['#ffcb10','#12dfcf','#ff5648','#a17fff'];
 const prices=[0,70,165,300],key='waimai-cat-dash.v1';
 let scene='home',g=null,paid=0,priorBest=0,selected=0,swipe=null,width,height;
 let anim=0,last=0,notice=false,firstJump=false,firstTurn=false;
 let eco=false,frames=0,slow=0;
 let prefs={coins:0,best:0,owned:1,skin:0,sound:true};
 function storageWarning(){
   if(notice)return;
   notice=true;$('storage').hidden=false;setTimeout(()=>$('storage').hidden=true,4100)
 }
 try{
   const p=JSON.parse(localStorage.getItem(key));
   if(p){
    for(const k of ['coins','best','owned','skin'])if(Number.isSafeInteger(p[k])&&p[k]>=0)prefs[k]=p[k];
    prefs.owned=(prefs.owned&15)|1;
    if(prefs.skin>3||!(prefs.owned&(1<<prefs.skin)))prefs.skin=0;
    prefs.sound=p.sound!==false
   }
 }catch{storageWarning()}
 function save(){
   try{localStorage.setItem(key,JSON.stringify(prefs))}catch{storageWarning()}
 }
 function bank(){
   if(!g)return;
   prefs.coins+=g.coins-paid;paid=g.coins;
   prefs.best=Math.max(prefs.best,g.score);save();wallet()
 }
 function put(el,s){const str=String(s);if(el.textContent!==str)el.textContent=str}
 function wallet(){
   $('wallet').classList.toggle('compact',String(prefs.best).length+String(prefs.coins).length>=9);
   put($('money'),prefs.coins);put($('best'),prefs.best);
   $('garageOpen').classList.toggle('notify',prices.some((price,i)=>!(prefs.owned&(1<<i))&&prefs.coins>=price))
 }
 function updateSound(){
   $('sound').setAttribute('aria-label',prefs.sound?'关闭声音':'开启声音');
   $('sound').querySelector('use').setAttribute('href',prefs.sound?'#volume':'#muted')
 }
 function show(next){
   swipe=null;scene=next;app.dataset.scene=next;
   const atHome=['home','guide','garage'].includes(next);
   const overlay=next!=='home'&&next!=='play';
   $('home').hidden=!atHome;$('wallet').hidden=!atHome;
   $('hud').hidden=next!=='play';$('how').hidden=next!=='home';$('pause').hidden=next!=='play';
   $('modal').hidden=!overlay;
   $('home').inert=overlay;
   sheets.forEach(el=>{el.hidden=el.id!==next;if(!el.hidden)el.scrollTop=0});
   Sounds.run(next==='play');
   if(next==='play'||next==='garage'){last=performance.now();requestFrame()}
 }
 function home(){g=null;show('home');wallet()}
 function pop(text){
   toast.classList.remove('pop');put(toast,text);void toast.offsetWidth;toast.classList.add('pop')
 }
 function notify(name,obj){
   Street.event(name,obj,g);Sounds.play(name);
   if(name==='food')pop('已取餐，送到绿色标记');
   if(name==='miss')pop(g.carry?'错过送餐点，下一站补送':'错过餐袋，下一站补取');
   if(name==='drop')pop('送达！ 金币 +10');
   if(name==='turbo')pop('三连送！无敌冲刺');
   if(name==='bump'&&g.hp>0)pop(obj.type==='car'||obj.type==='van'?'撞车了，换道绕开！':'看到路障，提前跳！')
 }
 function hud(){
   put($('score'),g.score);put($('orders'),g.orders+' 单');put($('earned'),g.coins);
   put($('task'),g.carry?'送餐':'取餐');put($('remaining'),g.remaining+' m');
   $('taskbar').classList.toggle('green',g.carry);
   hearts.forEach((e,i)=>e.classList.toggle('down',g.hp<=i));
   energy.forEach((e,i)=>e.classList.toggle('full',i<(g.turbo?Math.ceil(g.turbo*.6):g.streak)))
 }
 function tally(parent){
   const el=$(parent);el.replaceChildren();
   for(const [label,value] of [['里程 (米)',Math.floor(g.distance)],['送达 (单)',g.orders],['获得金币',g.coins]]){
     const div=document.createElement('div'),b=document.createElement('b');
     b.textContent=value;div.append(label,b);el.append(div)
   }
 }
 function resize(){
   width=Math.max(1,app.clientWidth);height=Math.max(1,app.clientHeight);
   const scale=Math.min(eco?1.38:2,window.devicePixelRatio||1,Math.sqrt((eco?1230000:2100000)/(width*height)));
   road.width=Math.round(width*scale);road.height=Math.round(height*scale);
   ctx.setTransform(road.width/width,0,0,road.height/height,0,0);
   if(g&&scene!=='play')Street.render(ctx,width,height,g,prefs.skin,0,eco)
 }
 function start(){
   g=new Delivery(notify);paid=0;priorBest=prefs.best;firstJump=false;firstTurn=false;
   Street.reset();resize();show('play');hud();Sounds.play('start');pop('沿金币骑，碰橙色餐袋')
 }
 function pause(){
   if(scene!=='play')return;
   bank();tally('pauseData');show('rest')
 }
 function resume(){if(scene==='rest'){show('play');toast.classList.remove('pop')}}
 function finish(){
   bank();tally('receipt');put($('total'),g.score);
   put($('resultTag'),g.score>priorBest?'刷新最高分！':'本局得分');
   show('done')
 }
 function requestFrame(){if(!anim)anim=requestAnimationFrame(frame)}
 function frame(now){
   anim=0;
   const dt=Math.max(0,Math.min(.1,(now-last)/1000));last=now;
   if(scene==='garage'){
     preview.clearRect(0,0,500,420);preview.save();preview.translate(250,387);
     preview.beginPath();preview.ellipse(0,0,125,24,0,0,Math.PI*2);preview.fillStyle='#163b6a45';preview.fill();
     drawRider(preview,358,Math.sin(now*.003)*.21,now*.001,0,selected);
     preview.restore();requestFrame();return
   }
   if(scene!=='play')return;
   // Ignore a single stall. Reduce far scenery and pixel work only if
   // the browser repeatedly misses the 30 Hz frame budget.
   if(!eco){
     if(dt>.035)slow++;
     if(++frames===48){eco=slow>=16;frames=slow=0;if(eco)resize()}
   }
   // Resolve collisions in short steps even when a phone misses a frame.
   const n=Math.ceil(dt*90);
   for(let i=0;i<n&&!g.over;i++)g.step(dt/n);
   if(!firstTurn&&g.distance>46){firstTurn=true;if(g.lane===0)pop('向右换道，跟上金币')}
   const barrier=g.items.find(o=>o.type==='barrier'&&o.z<102);
   if(!firstJump&&barrier&&barrier.z-g.distance<11.5){
     firstJump=true;if(g.lane===1&&g.jumpTime<0)pop('跳跃！')
   }
   hud();Street.render(ctx,width,height,g,prefs.skin,dt,eco);
   if(g.over){finish();return}
   requestFrame()
 }
 const swatches=models.map((name,i)=>{
   const el=document.createElement('button');
   el.style.backgroundColor=colors[i];el.setAttribute('aria-label',name);
   el.onclick=()=>{Sounds.play('click');selected=i;paintGarage()};
   $('swatches').append(el);return el
 });
 function paintGarage(){
   const bought=prefs.owned&(1<<selected),price=prices[selected],current=selected===prefs.skin;
   const btn=$('selectBike'),short=price-prefs.coins;
   put($('bike'),models[selected]+(bought?'':' · '+price+' 金币'));
   put(btn.querySelector('span'),current?'使用中':bought?'使用这辆车':short>0?'还差 '+short+' 金币':'解锁并使用');
   btn.disabled=current||(!bought&&short>0);
   swatches.forEach((b,i)=>{
     b.setAttribute('aria-pressed',String(i===selected));b.classList.toggle('equipped',i===prefs.skin)
   })
 }
 function click(id,action,sound=true){
   $(id).addEventListener('click',()=>{
     Sounds.unlock();if(sound)Sounds.play('click');action()
   })
 }
 click('go',start,false);click('again',start,false);click('pause',pause);
 click('resume',resume);click('back',home);click('retire',home);
 click('how',()=>{
   show('guide');['itemGuide','dangerGuide','rushGuide'].forEach((id,i)=>Street.legend($(id),i))
 });
 click('sound',()=>{
   prefs.sound=!prefs.sound;Sounds.set(prefs.sound);updateSound();save();Sounds.play('click')
 },false);
 click('garageOpen',()=>{selected=prefs.skin;paintGarage();show('garage')});
 click('selectBike',()=>{
   if(!(prefs.owned&(1<<selected))){
     if(prices[selected]>prefs.coins)return;
     prefs.coins-=prices[selected];prefs.owned|=1<<selected;
   }
   prefs.skin=selected;Sounds.play('buy');save();wallet();paintGarage()
 },false);
 all('.close').forEach(el=>el.onclick=()=>{Sounds.play('click');home()});
 $('modal').addEventListener('click',e=>{
   if(e.target===$('modal')&&['garage','guide'].includes(scene))home()
 });
 function action(name){
   if(scene!=='play')return;
   g.action(name);
   const control=pads.find(e=>e.dataset.act===name);
   if(control){
     control.classList.add('on');clearTimeout(control.timeout);
     control.timeout=setTimeout(()=>control.classList.remove('on'),125)
   }
 }
 for(const btn of pads){
   btn.addEventListener('pointerdown',e=>{e.preventDefault();action(btn.dataset.act)});
   btn.addEventListener('click',e=>{if(e.detail===0)action(btn.dataset.act)})
 }
 road.addEventListener('pointerdown',e=>{
   if(scene!=='play'||!e.isPrimary||e.button!==0)return;
   e.preventDefault();swipe={id:e.pointerId,x:e.clientX,y:e.clientY};
   try{road.setPointerCapture(e.pointerId)}catch{}
 });
 function gesture(e,end){
   if(!swipe||swipe.id!==e.pointerId)return;
   const x=e.clientX-swipe.x,y=e.clientY-swipe.y;
   if(Math.max(Math.abs(x),Math.abs(y))>=Math.min(28,Math.max(15,Math.min(width,height)*.044))){
     swipe=null;action(Math.abs(x)>Math.abs(y)?x<0?'left':'right':y<0?'jump':'down')
   }else if(end){
     action(swipe.x<width*.33?'left':swipe.x>width*.67?'right':'jump');swipe=null
   }
 }
 road.addEventListener('pointermove',e=>gesture(e,false));
 road.addEventListener('pointerup',e=>gesture(e,true));
 road.addEventListener('pointercancel',()=>swipe=null);
 document.addEventListener('keydown',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
   const key=e.key.toLowerCase();
   if(key==='escape'||key==='p'){
     if(scene==='rest'){Sounds.unlock();resume()}
     else if(scene==='play')pause();
     else if(key==='escape'&&scene!=='home')home();
     return
   }
   if((key==='enter'||key===' ')&&scene!=='play'&&e.target.tagName!=='BUTTON'){
     e.preventDefault();Sounds.unlock();
     if(scene==='home'||scene==='done')start();else if(scene==='rest')resume();
     return
   }
   const move=({arrowleft:'left',a:'left',arrowright:'right',d:'right',arrowup:'jump',w:'jump',' ':'jump',arrowdown:'down',s:'down'})[key];
   if(move&&scene==='play'){e.preventDefault();action(move)}
 });
 window.addEventListener('blur',pause);
 window.addEventListener('pagehide',pause);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 window.addEventListener('resize',resize);
 Sounds.init(prefs.sound);updateSound();wallet();
 if(document.fonts)document.fonts.load('800 20px Dash','外卖快跑').then(()=>Street.ready()).catch(()=>{});
})();
