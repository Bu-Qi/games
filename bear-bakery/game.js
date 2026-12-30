'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const game=$('#game'), page=$('#page'), modal=$('#popup'), wall=$('.wall'), audio=$('#music');
const labels=['备料','搅拌','烘烤','抹面','装饰'], ingredients=['面粉','鸡蛋','牛奶','砂糖'], flavors=['草莓','巧克力','抹茶','香草'], treats=['草莓','蓝莓','巧克力','奶油花','爱心饼干','雏菊','樱桃','星星糖'];
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const button=(id,title,cls='primary',pic='')=>'<button id="'+id+'" class="'+cls+'">'+(pic?icon(pic):'')+'<span>'+title+'</span></button>';
const round=(id,label,pic)=>'<button id="'+id+'" class="round" aria-label="'+label+'">'+icon(pic)+'</button>';
const tap=(id,fn)=>{$('#'+id).onclick=fn};
const line=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const position=(event)=>{
 const r=$('#work').getBoundingClientRect();
 return {x:(event.clientX-r.left)*400/r.width,y:(event.clientY-r.top)*340/r.height};
};
function center(el){const r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}
const local={
 get(name,def){try{return JSON.parse(localStorage.getItem('bearbake.2.'+name))??def}catch{return def}},
 put(name,d){try{localStorage.setItem('bearbake.2.'+name,JSON.stringify(d));return true}catch{return false}}
};
let sound=local.get('audio',true),ctx,started=false,delay,frame,tipTimer,level=-1;
let flavor=0,medal=0,pieces=[],records=local.get('album',[]),num=local.get('n',0);
if(!Array.isArray(records))records=[];
records=records.filter(r=>r&&Number.isSafeInteger(r.n)&&[0,1,2,3].includes(r.flavor)&&[2,3].includes(r.stars)&&Array.isArray(r.pieces)&&r.pieces.length<=24&&r.pieces.every(p=>p&&Number.isInteger(p.k)&&p.k>=0&&p.k<8&&Number.isFinite(p.x)&&Number.isFinite(p.y))).slice(0,24);
if(!Number.isSafeInteger(num))num=records[0]?.n||0;
function nextAfter(fn,ms){
 const resume=()=>{if(modal.open){delay=setTimeout(resume,180);return}fn()};
 delay=setTimeout(resume,ms)
}
function paintSound(){const s=$('#sound');s.innerHTML=icon(sound?'music':'mute');s.setAttribute('aria-pressed',String(sound));s.setAttribute('aria-label',sound?'关闭声音':'开启声音')}
function startMusic(){
 if(!sound||document.hidden)return;
 if(audio.paused){audio.volume=.75;audio.play().catch(()=>{})}
 try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}
}
function pop(f=490,d=.12,vol=.05,ratio=1.55){
 if(!ctx||!sound||ctx.state!=='running')return;
 const t=ctx.currentTime,osc=ctx.createOscillator(),v=ctx.createGain();
 osc.type='sine';osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(f*ratio,t+d*.78);
 v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(vol,t+.008);v.gain.exponentialRampToValueAtTime(.0001,t+d);
 osc.connect(v).connect(ctx.destination);osc.start(t);osc.stop(t+d+.02);
}
paintSound();
document.addEventListener('click',e=>{if(e.target.closest('#sound'))return;started=true;startMusic();if(e.target.closest('button'))pop()},true);
tap('sound',()=>{sound=!sound;started=true;paintSound();local.put('audio',sound);if(sound){startMusic();pop(720)}else audio.pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause();else if(started)startMusic()});
function notice(s){const n=$('#notice');clearTimeout(tipTimer);n.textContent=s;n.className='show';tipTimer=setTimeout(()=>n.className='',1500)}
function burst(x,y,n=10,range=70){
 if(reduce)return;
 for(let i=0;i<n;i++){
 const a=Math.random()*Math.PI*2,dist=(.5+Math.random())*range;
 let p=document.createElement('div');p.className='spark';
 p.innerHTML=icon(i%3?'shine':'heart');p.style.cssText='left:'+x+'px;top:'+y+'px;color:'+['#ff6388','#ffccd5','#ffb752','#81c6b2'][i%4];
 $('#particles').append(p);
 p.animate([{transform:'translate(-50%,-50%) scale(.3)'},{offset:.28,transform:'translate(calc(-50% + '+Math.cos(a)*dist*.52+'px),calc(-50% + '+(Math.sin(a)*dist*.42-12)+'px)) scale(1)'},{opacity:0,transform:'translate(calc(-50% + '+Math.cos(a)*dist+'px),calc(-50% + '+(Math.sin(a)*dist+22)+'px)) scale(.5) rotate(45deg)'}],{duration:470+Math.random()*310}).onfinish=()=>p.remove();
 }
}
function celebrate(){pop(820,.46,.087,1.02);const p=center($('#work'));burst(...p,32,Math.min(270,innerWidth*.37))}
function change(scene,index=-1){
 clearTimeout(delay);cancelAnimationFrame(frame);clearTimeout(tipTimer);$('#notice').className='';
 if(modal.open)modal.close();game.dataset.scene=scene;level=index;
 for(const el of all('.ghost'))el.remove();
 $('#gleam').innerHTML=(scene==='home'?[[28,29],[67,41],[23,60],[77,70],[36,67],[62,28],[11,48],[82,19],[56,66]]:[[28,27],[69,39],[22,55],[76,56],[10,40],[88,32]]).map(([x,y],i)=>icon('shine').replace('<svg ','<svg style="top:'+y+'%;left:'+x+'%;animation-delay:-'+(i*.48)+'s" ')).join('');
 $('#left').innerHTML=scene==='home'?button('album','作品集','pill','book'):round('leave','返回首页','home');
 if(scene==='home')tap('album',openAlbum);else tap('leave',()=>index<0?home():askHome());
 $('#steps').innerHTML=index<0?'':labels.map((t,i)=>'<div class="step '+(i<level?'done':i===level?'now':'')+'"><i>'+(i<level?icon('check'):i+1)+'</i>'+t+'</div>').join('');
}
function home(){
 change('home');
 page.innerHTML='<h1 class="logoWrap" aria-label="小熊蛋糕店">'+shopSign()+ribbon()+'</h1><div class="launch">'+icon('shine')+button('start','开始制作','primary','heart')+icon('shine')+'</div>';
 tap('start',begin);
}
function askHome(){
 modal.className='confirm';modal.innerHTML='<h2>回到蛋糕店？</h2><p>这次还没做完的蛋糕不会保存。</p><div class="actions">'+button('quit','回首页','mini')+button('stay','继续制作')+'</div>';modal.showModal();
 tap('quit',home);tap('stay',()=>modal.close());
}
function stage(scene,index,title,tip,art,dock,interactive=false){
 change(scene,index);
 page.innerHTML='<section class="play"><div class="hint"><span id="task">'+title+'</span><em id="count">'+tip+'</em></div><div class="station"><div id="work" '+(interactive?'data-react role="button" tabindex="0" aria-label="'+title+'"':'')+'>'+svg(art)+'</div></div><div class="bottom">'+dock+'</div></section>';
}
function hint(txt,c=''){$('#task').textContent=txt;$('#count').textContent=c}
function pickList(items,art,cls=''){
 return '<div class="tray '+cls+'">'+items.map((t,i)=>'<button class="pick" data-k="'+i+'" aria-label="'+t+'">'+art(i)+(cls==='toppings'?'':'<span>'+t+'</span>')+'</button>').join('')+'</div>'
}
function asButton(node,fn){
 node.onkeydown=e=>{if(['Enter',' '].includes(e.key)&&!e.repeat){e.preventDefault();fn()}};
}
function thumb(el,draw,choose,drop){
 let pt=null,ghost,skipClick=false;
 el.onclick=e=>{if(!skipClick||e.detail===0)choose();skipClick=false};
 el.onpointerdown=e=>{
  if(pt||!e.isPrimary||e.button!==0)return;
  skipClick=false;pt={x:e.clientX,y:e.clientY};el.setPointerCapture(e.pointerId)
 };
 el.onpointermove=e=>{
  if(!pt||!e.isPrimary)return;
  if(!ghost&&Math.hypot(e.clientX-pt.x,e.clientY-pt.y)>8){
   ghost=document.createElement('div');ghost.className='ghost';ghost.innerHTML=draw();game.append(ghost)
  }
  if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'}
 };
 function release(e){
  if(!pt||!e.isPrimary)return;
  if(ghost){ghost.remove();ghost=null;if(e.type==='pointerup')drop(position(e));skipClick=true}
  pt=null
 }
 el.onpointerup=el.onpointercancel=release;
}
function begin(){
 flavor=0;medal=0;pieces=[];
 let mask=0,n=0;
 const ingredient=i=>svg(PrepArt.ingredient(i),'-40 -40 80 80');
 stage('prep',0,'把四种食材放进碗里','0 / 4',PrepArt.bowl(),pickList(ingredients,ingredient));
 all('.pick').forEach((b,i)=>{
  function add(){
   if(mask&(1<<i))return;
   b.disabled=true;b.classList.add('used');b.insertAdjacentHTML('beforeend','<i class="tick">'+icon('check')+'</i>');
   mask|=1<<i;const [x,y]=center(b),[ex,ey]=center($('#work'));
   let fly=document.createElement('div');fly.className='ghost';fly.innerHTML=ingredient(i);game.append(fly);
   const go=fly.animate([{left:x+'px',top:y+'px'},{offset:.55,left:(x+ex)*.5+'px',top:ey-80+'px',rotate:'25deg'},{left:ex+'px',top:ey+'px',rotate:'65deg',scale:.5}],{duration:reduce?1:415,easing:'ease-in-out',fill:'both'});
   go.onfinish=()=>{
    if(!fly.isConnected)return;fly.remove();n++;burst(ex,ey-15);pop(340+n*60,.15,.08,.42);
    bowlMask|=1<<i;$('#work').innerHTML=svg(PrepArt.bowl(bowlMask));
    $('#count').textContent=n+' / 4';
    if(n===4){hint('食材齐了，准备搅拌！');nextAfter(mixing,730)}
   };
  }
  thumb(b,()=>ingredient(i),add,p=>{if(p.x>0&&p.x<400&&p.y>40&&p.y<320)add();else notice('松手时对准大碗，或轻点食材')});
 });
 let bowlMask=0;
}
const tool=(item,x,y)=>'<g id="hand" transform="translate('+x+' '+y+')"><g id="tool" class="idle">'+item+'</g></g>';
function mixing(){
 let total=0,at=null,rendered=0,angle=0,done=false;
 const art='<g id="contents">'+PrepArt.bowl(15,.00001)+'</g>'+tool(PrepArt.whisk(),190,165);
 stage('mix',1,'在碗里画圈，搅匀面糊','0%',art,'<div class="metric"><div class="meter"><div class="fill"></div></div></div>'+button('stir','搅拌一下'),true);
 function stir(delta,p){
  if(done)return;
  total=Math.min(1,total+delta/1520);angle=total*1080;
  const pct=Math.floor(total*100);
  if(pct!==rendered){
   $('#swirls').parentElement.parentElement.setAttribute('opacity',Math.pow(total,.65));
   if(Math.floor(pct/13)>Math.floor(rendered/13)){pop(280,.11,.041,.63);burst(...center($('#work')),4,75)}
   rendered=pct;
  }
  $('#tool').classList.remove('idle');
  $('#hand').setAttribute('transform','translate('+p.x+' '+p.y+') rotate('+((p.x-200)*.13)+')');
  $('#swirls')?.setAttribute('transform','scale(1 .46) rotate('+angle+') scale(1 2.174)');
  $('.fill').style.width=pct+'%';$('#count').textContent=pct+'%';
  if(total===1){done=true;hint('面糊搅好了！');$('#stir').disabled=true;celebrate();nextAfter(baking,850)}
 }
 const w=$('#work');
 function constrain(p){let x=p.x-200,y=p.y-158,m=Math.max(1,Math.hypot(x/111,y/46));return {x:200+x/m,y:158+y/m}}
 w.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;w.setPointerCapture(e.pointerId);at=constrain(position(e));stir(72,at)};
 w.onpointermove=e=>{if(!at||!e.isPrimary)return;const p=constrain(position(e));stir(Math.min(65,line(p,at)),p);at=p};
 w.onpointerup=w.onpointercancel=()=>at=null;
 const manual=()=>{const t=total*21;stir(205,{x:200+97*Math.cos(t),y:159+44*Math.sin(t)})};
 asButton(w,manual);tap('stir',manual);
}
function baking(){
 let startedAt,elapsed=0,value=0,lastDraw=-1,running=false;
 const dock='<div class="metric"><div class="labels"><span>偏生</span><span>刚刚好</span><span>偏焦</span></div><div class="meter hot"><div id="needle"></div></div></div><div class="actions">'+button('bake','开始烘烤')+'</div>';
 stage('bake',2,'指针到绿色区域时出炉','',PrepArt.oven(0),dock,true);
 function tick(now){
  if(!running)return;
  if(!document.hidden&&!modal.open){elapsed+=startedAt?Math.min(65,now-startedAt):0}
  startedAt=now;
  value=1-Math.abs((elapsed/3650)%2-1);
  $('#needle').style.left=(value*100)+'%';
  const rise=Math.floor(Math.min(1,elapsed/2300)*40);
  if(rise!==lastDraw){$('#work').innerHTML=svg(PrepArt.oven(rise/40));lastDraw=rise}
  frame=requestAnimationFrame(tick)
 }
 function act(){
  if(!running){
   running=true;startedAt=0;elapsed=0;lastDraw=-1;
   $('#bake').textContent='出炉！';hint('指针到绿色区域时出炉');frame=requestAnimationFrame(tick);return
  }
  if(elapsed<350)return;
  running=false;cancelAnimationFrame(frame);
  const hit=value>=.53&&value<=.77;medal=hit?3:2;
  $('#work').innerHTML=svg(PrepArt.oven(1));
  $('#work').onclick=null;$('#work').onkeydown=null;$('#work').removeAttribute('data-react');$('#work').removeAttribute('role');$('#work').removeAttribute('tabindex');
  hint(hit?'火候正好，满屋都是香气！':value<.53?'提前了一点，小熊帮你补烤了':'稍微烤久了，边缘有点脆');
  if(hit)celebrate();else pop(370,.24,.055,.62);
  $('.actions').innerHTML=button('retry','再试一次','mini','undo')+button('frost','去抹奶油');
  tap('retry',baking);tap('frost',frosting);
 }
 tap('bake',act);$('#work').onclick=act;asButton($('#work'),act);
}

function frosting(){
 const colors=['#fe97b6','#8e513d','#abce68','#ffedb8'],colors2=['#e8567b','#5f2c20','#528249','#e6a66c'];
 const flavorArt=i=>svg('<circle cy="2" r="33" fill="'+colors[i]+'" stroke="#87442e" stroke-width="3"/><path d="M-27 6q21 27 54-1Q23 30 0 31T-27 6" fill="'+colors2[i]+'"/><path d="M-23-11q6-11 18-12" stroke="#fff" stroke-width="5"/><g transform="translate(4 -5) scale(.86)">'+CakeArt.topping([0,2,5,3][i])+'</g>','-40 -40 80 80');
 const art=CakeArt.cake(flavor,'sponge')+'<defs><clipPath id="spread"></clipPath></defs><g id="cream" clip-path="url(#spread)">'+CakeArt.cake(flavor)+'</g>'+tool(spatula,218,153);
 stage('frost',3,'选个口味，滑动抹上奶油','0%',art,pickList(flavors,flavorArt),true);
 let samples=[],covered=0,finished=false;
 for(let x=70;x<=330;x+=7)for(let y=71;y<=282;y+=7){
  if(Math.hypot((x-200)/134,(y-clamp(y,134,221))/63)<=1)samples.push({x,y})
 }
 const total=samples.length;
 function choose(i){
  flavor=i;$('#cream').innerHTML=CakeArt.cake(flavor);
  all('.pick').forEach((b,j)=>{b.classList.toggle('chosen',j===i);b.setAttribute('aria-pressed',String(j===i))})
 }
 all('.pick').forEach((b,i)=>b.onclick=()=>choose(i));choose(flavor);
 const w=$('#work');let last=null;
 function dab(p){
  if(finished)return;
  if(p.x<30||p.x>370||p.y<30||p.y>320)return;
  $('#tool').classList.remove('idle');$('#hand').setAttribute('transform','translate('+p.x+' '+p.y+')');
  if(last&&line(p,last)<7)return;
  last=p;
  let count=samples.length;
  samples=samples.filter(s=>line(p,s)>48);
  if(samples.length===count)return;
  const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
  dot.setAttribute('r',48);dot.setAttribute('cx',p.x);dot.setAttribute('cy',p.y);$('#spread').append(dot);
  const percent=clamp(Math.round(125*(1-samples.length/total)),0,100);
  if(Math.floor(percent/16)>Math.floor(covered/16))pop(400,.12,.04,.7);
  covered=percent;$('#count').textContent=percent+'%';
  if(percent===100){
   finished=true;$('#hand').remove();$('#cream').removeAttribute('clip-path');
   hint('奶油抹好啦，还能换口味');celebrate();
   $('.bottom').insertAdjacentHTML('beforeend',button('decorate','去装饰','primary','heart'));
   tap('decorate',()=>decorate());
  }
 }
 let dragging=false;
 w.onpointerdown=e=>{if(finished||!e.isPrimary||e.button!==0)return;dragging=true;last=null;w.setPointerCapture(e.pointerId);dab(position(e))};
 w.onpointermove=e=>{if(dragging&&e.isPrimary)dab(position(e))};
 w.onpointerup=w.onpointercancel=()=>dragging=false;
 asButton(w,()=>{if(!finished&&samples.length)dab(samples[Math.floor(samples.length*.48)])});
}
function itemsSvg(a){
 return a.map((p,j)=>({...p,j})).sort((a,b)=>a.y-b.y).map(({x,y,k,j})=>'<g data-item="'+j+'" transform="translate('+x+' '+y+')"><ellipse cy="15" rx="19" ry="6" fill="#7b321e" opacity=".19"/><g transform="translate(0 -3) scale(.85)">'+CakeArt.topping(k)+'</g></g>').join('')
}
function decorate(){
 let selected=0,history=[],moving=-1,initial=null,prev=null,grabbed=null;
 const thumbArt=i=>svg(CakeArt.topping(i),'-30 -30 60 60');
 const dock=pickList(treats,thumbArt,'toppings')+'<div class="actions">'+button('undo','撤销','mini','undo')+button('finish','完成蛋糕','primary','check')+'</div>';
 stage('decor',4,'选好装饰，点在蛋糕上','',CakeArt.cake(flavor)+'<g id="garnish"></g>',dock,true);
 const w=$('#work');
 const constrain=p=>{let x=p.x-200,y=p.y-127,m=Math.max(1,Math.hypot(x/111,y/49));return {x:Math.round(200+x/m),y:Math.round(127+y/m)}};
 function redraw(){
  $('#garnish').innerHTML=itemsSvg(pieces);
  $('#undo').disabled=!history.length;$('#finish').disabled=!pieces.length;
  hint(pieces.length?'再加点装饰，或拖动调整':'选好装饰，点在蛋糕上',pieces.length?pieces.length+' / 24':'')
 }
 function snapshot(p){history.push(p);if(history.length>60)history.shift()}
 function choose(i){selected=i;all('.pick').forEach((el,n)=>{el.classList.toggle('chosen',i===n);el.setAttribute('aria-pressed',String(i===n))})}
 function place(p,k=selected){
  if(pieces.length>=24)return notice('已经摆满啦，可以撤销或完成');
  if(p.x<22||p.x>378||p.y<22||p.y>300)return notice('试试放在蛋糕顶上');
  snapshot(pieces.slice());const pt=constrain(p);pieces.push({k,...pt});redraw();pop(520+k*35,.13,.062,1.35);
  const r=w.getBoundingClientRect();burst(r.left+r.width*pt.x/400,r.top+r.height*pt.y/340,6,44);
 }
 all('.pick').forEach((b,i)=>{thumb(b,()=>thumbArt(i),()=>choose(i),p=>{choose(i);place(p,i)})});
 choose(0);redraw();
 w.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||initial)return;
  initial=position(e);prev=pieces.slice();w.setPointerCapture(e.pointerId);
  const candidates=pieces.map((p,i)=>[i,line(p,initial)]).filter(x=>x[1]<22).sort((a,b)=>a[1]-b[1]);
  moving=candidates[0]?.[0]??-1;grabbed=moving<0?null:pieces[moving]
 };
 w.onpointermove=e=>{
  if(!initial||!e.isPrimary||moving<0)return;
  const p=position(e);if(line(initial,p)<4)return;
  pieces[moving]={...grabbed,...constrain({x:p.x+grabbed.x-initial.x,y:p.y+grabbed.y-initial.y})};
  const el=$('[data-item="'+moving+'"]');if(el){el.setAttribute('transform','translate('+pieces[moving].x+' '+pieces[moving].y+')');$('#garnish').append(el)}
 };
 function release(e){
  if(!initial||!e.isPrimary)return;
  if(e.type==='pointercancel'){pieces=prev;redraw()}
  else if(moving<0)place(position(e));
  else if(pieces[moving]!==grabbed){snapshot(prev);redraw();pop()}
  else if(grabbed.k!==selected){snapshot(prev);pieces[moving]={...grabbed,k:selected};redraw();pop()}
  else notice('按住装饰就能拖动');
  moving=-1;initial=prev=grabbed=null
 }
 w.onpointerup=w.onpointercancel=release;
 asButton(w,()=>{const n=pieces.length,a=n*2.4;place({x:200+(n%3===0?40:99)*Math.sin(a),y:127+(n%3===0?16:42)*Math.cos(a)})});
 tap('undo',()=>{if(!history.length||initial)return;pieces=history.pop();redraw()});
 tap('finish',()=>{if(!pieces.length||initial)return;const record={flavor,stars:medal,pieces:pieces.slice(),n:++num};
  records.unshift(record);records.length=Math.min(24,records.length);
  const saved=local.put('album',records);local.put('n',num);
  showCake(record,false,saved)
 });
}
const stars=n=>'<div class="stars" aria-label="'+n+' 星">'+[0,1,2].map(i=>'<span class="'+(i>=n?'off':'')+'">'+icon('star')+'</span>').join('')+'</div>';
const artOf=r=>CakeArt.cake(r.flavor)+itemsSvg(r.pieces);
const cakeName=r=>['草莓甜心','浓情可可','抹茶花园','香草云朵'][r.flavor]+'蛋糕';
function showCake(r,fromAlbum=false,saved=true){
 change('result');
 if(fromAlbum){$('#left').innerHTML=button('album','作品集','pill','book');tap('album',()=>{home();openAlbum()})}
 page.innerHTML='<section class="play result">'+stars(r.stars)+'<h2>'+cakeName(r)+'</h2><div class="station"><div id="work">'+svg(artOf(r))+'</div></div><div class="bottom"><div class="caption">'+(fromAlbum?'作品集 · 第 '+r.n+' 号':saved?'第 '+r.n+' 个蛋糕已收入作品集！':'作品暂存在本页，请保存图片')+'</div><div class="actions">'+button('photo','保存图片','mini','photo')+button('again','再做一个','primary','heart')+'</div></div></section>';
 tap('photo',()=>savePhoto(r));tap('again',begin);if(!fromAlbum)delay=setTimeout(celebrate,380);
}
function openAlbum(){
 modal.className='album';
 modal.innerHTML=round('close','关闭','close')+'<h2>'+icon('book')+'我的作品集</h2>'+
 (records.length?'<div class="collection">'+records.map((r,i)=>'<button class="card" data-view="'+i+'">'+svg(artOf(r))+'<span>'+cakeName(r)+'</span>'+stars(r.stars)+'</button>').join('')+'</div><div class="foot">本机浏览器保留最近 24 个蛋糕</div>':'<div class="empty">'+svg(CakeArt.cake(3)+itemsSvg([{x:200,y:124,k:0}]))+'<p>第一块蛋糕会是什么味道呢？</p>'+button('first','做第一个蛋糕')+'</div>');
 modal.showModal();tap('close',()=>modal.close());
 if(records.length)all('.card').forEach((b,i)=>b.onclick=()=>showCake(records[i],true));else tap('first',begin);
}
function savePhoto(r){
 const drawing=svg(artOf(r),'0 0 400 340','width="1200" height="1020"');
 const img=new Image();
 img.onload=()=>{
  const c=document.createElement('canvas');c.width=1200;c.height=1440;
  const g=c.getContext('2d');g.fillStyle='#fff5db';g.fillRect(0,0,1200,1440);
  g.fillStyle='#ff718e32';
  for(let i=0;i<1440;i+=92){g.fillRect(0,i,1200,46);g.fillRect(i,0,46,1440)}
  g.fillStyle='#fffcf0';g.strokeStyle='#a15b36';g.lineWidth=7;
  g.beginPath();if(g.roundRect)g.roundRect(55,55,1090,1330,72);else g.rect(55,55,1090,1330);g.fill();g.stroke();g.textAlign='center';g.fillStyle='#8c4431';
  g.font='bold 82px sans-serif';g.fillText(cakeName(r),600,247);g.drawImage(img,78,278,1044,887);
  g.font='bold 43px sans-serif';g.fillStyle='#c55466';g.fillText('小熊蛋糕店   ·   No. '+r.n+'   ·   '+'★'.repeat(r.stars),600,1261);
  c.toBlob(blob=>{
   if(!blob){notice('图片保存失败，请截屏收藏');return}
   const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='cake-'+r.n+'.png';
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
  },'image/png')
 };
 img.onerror=()=>notice('可截屏收藏你的蛋糕');
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(drawing)
}
home();

