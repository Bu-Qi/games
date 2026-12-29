'use strict';
let modelsVisible=[false,false];
const inkPacks={0:'guan',1:'zhu',2:'zhao',26:'sun',36:'lu'};
let inkMode=false,pickSide=0,campIndex=0,look=[.64,.64],turning=null,lastTouch=[0,0],pickTime=0;
const pair=()=>[hero,opponent], campList=['蜀','魏','吴','群'];
const guideText=id=>{let p=profiles[id];return p.name+' · '+p.skill+'，'+p.tip+'。气满后近身释放「'+p.ult+'」。'};
function setDesign(){
 root.classList.toggle('cover',!!art.storm&&!inkMode);
 const capable=pair().every(i=>!!inkPacks[i]);
 if(!capable)inkMode=false;
 $('design').hidden=!capable;
 $('design').textContent=inkMode?'切换立体':'切换手绘';
}
async function toggleArt(){
 if(inkMode){inkMode=false;setDesign();return}
 const ids=pair();$('design').textContent='准备中';
 try{
  await Promise.all(ids.map(async id=>{
    let path=inkPacks[id],img=art[path]||(art[path]=new Image());
    if(!img.src)img.src=path+'.webp';await img.decode()
  }));
  if(hero===ids[0]&&opponent===ids[1])inkMode=true
 }catch{}
 setDesign()
}
function selectSide(index,changeCamp=true){
 if(room)index=room.side;
 pickSide=index;
 if(changeCamp)campIndex=Math.floor(pair()[index]/12);
 refreshPick()
}
function openSelect(){
 modelsVisible=[false,false];
 look=[.64,.64];turning=null;pickTime=0;lastTouch=[0,0];phase('choose');selectSide(room?.side||0)
}
function refreshPick(){
 for(let i=0;i<2;i++){
  const p=profiles[pair()[i]],btn=$('choose'+i),detail=$('detail'+i);
  btn.querySelector('span').textContent=p.name;
  btn.setAttribute('aria-pressed',String(i===pickSide));
  btn.parentElement.classList.toggle('editing',i===pickSide);
  detail.innerHTML='<div class="armTitle">'+p.weapon+'</div><div class="special"><b>'+p.skill+'</b> · '+p.tip+'</div><div class="secret">绝技　'+p.ult+'</div>';
 }
 for(let i=0;i<4;i++)$('camp'+i).setAttribute('aria-pressed',String(campIndex===i));
 const idList=pair();
 for(let n=0;n<12;n++){
   let b=$('hero'+n),id=12*campIndex+n,pr=profiles[id];
   b.style.backgroundImage='url('+packNames[campIndex]+'.webp?v=80)';
   b.querySelector('span').textContent=pr.name;b.setAttribute('aria-label',pr.name);
   b.classList.toggle('one',id===idList[0]&&(!room||room.host||room.link.paired));b.classList.toggle('two',id===idList[1]&&(!room||!room.host||room.link.paired));
   b.setAttribute('aria-pressed',String(id===idList[pickSide]));
 }
 $('selection').dataset.side=pickSide;
 $('selectDifficulty').textContent='难度 · '+['简单','普通','困难'][level];
 $('arena').setAttribute('aria-label',room&&!room.link.paired?'等待好友加入':profiles[hero].name+' 对战 '+profiles[opponent].name);
 if(room)room.ui();
 syncViews()
}
function pick(id){
 if(room){room.choose(id);return}
 const other=pair()[1-pickSide],old=pair()[pickSide];
 if(other===id)[hero,opponent]=[opponent,hero];
 else if(pickSide)opponent=id;else hero=id;
 if(old!==id){look[pickSide]=.64;lastTouch[pickSide]=0;inkMode=false}
 FX.play('click');refreshPick()
}
function chooseKey(e){
 if(room&&['Escape','Enter',' '].includes(e.key)){
   e.preventDefault();if(e.repeat)return;
   if(e.key==='Escape')leaveRoom();else room.toggle();return
 }
 if(e.key==='Escape'){home();return}
 if(e.key==='Enter'){play();return}
 if(e.key==='Tab')return;
 if(e.key===' '){e.preventDefault();selectSide(1-pickSide);return}
 let dirs={ArrowLeft:-1,ArrowRight:1,ArrowDown:4,ArrowUp:-4,KeyA:-1,KeyD:1,KeyS:4,KeyW:-4};
 if(e.code in dirs){
   e.preventDefault();const next=(pair()[pickSide]+dirs[e.code]+48)%48;
   campIndex=Math.floor(next/12);pick(next)
 }
}
function initializePicker(){
 const attach=(b,fn)=>{b.onclick=()=>{b.blur();FX.unlock();FX.play('click');fn()}};
 for(let i=0;i<4;i++){
  let b=document.createElement('button');b.id='camp'+i;b.textContent=campList[i];$('camps').append(b);
  attach(b,()=>{campIndex=i;refreshPick()})
 }
 for(let i=0;i<12;i++){
  let b=document.createElement('button');b.id='hero'+i;b.className='face';
  b.innerHTML='<span></span>';b.style.backgroundPosition=(i%4*100/3)+'% '+(Math.floor(i/4)*50)+'%';$('portraits').append(b);
  b.onclick=()=>{b.blur();FX.unlock();pick(i+campIndex*12)}
 }
 for(let i=0;i<2;i++){
  attach($('choose'+i),()=>selectSide(i));
  attach($('view'+i),()=>{modelsVisible[i]=!modelsVisible[i];look[i]=.64;lastTouch[i]=0;syncViews()});
  const area=$('rotate'+i);
  area.onpointerdown=e=>{
   if(turning)return;
   if(!room&&pickSide!==i)selectSide(i);
   turning={id:e.pointerId,i,start:innerHeight>innerWidth?e.clientY:e.clientX,angle:look[i]};
   area.setPointerCapture(e.pointerId);lastTouch[i]=pickTime;
  };
  area.onpointermove=e=>{
   if(turning?.id!==e.pointerId)return;
   const pos=innerHeight>innerWidth?e.clientY:e.clientX;
   if(!modelsVisible[i]&&Math.abs(pos-turning.start)>4){modelsVisible[i]=true;syncViews()}
   look[i]=turning.angle+(pos-turning.start)*(i?-1:1)*TAU/area.clientWidth;
   lastTouch[i]=pickTime
  };
  area.onlostpointercapture=area.onpointercancel=area.onpointerup=e=>{if(turning?.id===e.pointerId)turning=null}
 }
 attach($('backPick'),()=>room?leaveRoom():home());
 attach($('flip'),()=>{[hero,opponent]=[opponent,hero];selectSide(pickSide)});
 attach($('duelStart'),()=>{if(room){room.toggle();return}inkMode=false;play()});
 attach($('selectDifficulty'),()=>{level=(level+1)%3;refreshPick()});
 attach($('shuffle'),()=>{
   hero=Math.floor(Math.random()*48);opponent=(hero+1+Math.floor(Math.random()*47))%48;
   inkMode=false;selectSide(0)
 })
}
function renderSelect(dt){
 tick+=dt;pickTime+=dt;
 c.drawImage(art.court,0,0,1440,810);c.fillStyle='#061225a9';c.fillRect(0,0,1440,810);
 const bg=c.createLinearGradient(0,0,0,810);
 bg.addColorStop(0,'#020819ed');bg.addColorStop(.28,'#02081933');bg.addColorStop(.63,'#02081911');bg.addColorStop(.84,'#050d21e8');bg.addColorStop(1,'#050d21ff');
 c.fillStyle=bg;c.fillRect(0,0,1440,810);snow(false);
 for(let i=0;i<2;i++){
  if(room&&!room.link.paired&&room.side!==i)continue;
  let x=i?1230:210,p=profiles[pair()[i]],active=pickSide===i,clr=i?'#ff905d':'#57ffde';
  let a=look[i]+(lastTouch[i]?0:Math.sin(tick*.95+i)*.12);
  if(!modelsVisible[i]){closeUp(x,i,p,clr,active);continue}
  c.save();c.translate(x,520);
  c.scale(i?-1:1,1);glow(0,-132,264,clr+(active?'5a':'24'),clr+'00');
  ellipse(0,0,142,29,'#000817af',clr+'88',1.7);ellipse(0,0,131,26,null,'#ffedc388',1.2);
  c.save();c.scale(1,.2);c.rotate(tick*.46);
  for(let k=0;k<4;k++){c.rotate(Math.PI/2);c.beginPath();c.arc(0,0,149,0,1.2);c.strokeStyle=clr;c.lineWidth=active?4:2;c.stroke()}
  c.restore();
  Forge.draw(c,{...p,mode:'idle',t:0,walk:0,h:0,i,show:true},0,-1,326/Forge.height(p.id),a,tick);
  c.restore()
 }
 snow(true)
}

function syncViews(){
 for(let i=0;i<2;i++){
   const btn=$('view'+i);
   btn.hidden=!!(room&&!room.link.paired&&room.side!==i);
   const model=modelsVisible[i],name=profiles[pair()[i]].name;
   const icon=model?'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>':'<path d="M12 2 22 7.5v10L12 23 2 17.5v-10ZM2 7.5l10 5.5 10-5.5M12 13v10"/>';
   btn.innerHTML='<svg viewBox="0 0 24 24">'+icon+'</svg>'+(model?'特写':'立体');
   btn.setAttribute('aria-label',name+(model?'面部特写':'立体模型'));
   btn.title=model?'查看面部特写':'查看立体模型，拖动旋转'
 }
}
function closeUp(x,i,p,tint,active){
 c.save();c.translate(x,182);
 const w=192,h=355;
 c.beginPath();c.moveTo(-w,0);c.lineTo(w,0);c.lineTo(w,h-20);
 c.lineTo(0,h+4);c.lineTo(-w,h-20);c.closePath();c.clip();
 c.fillStyle='#070e20';c.fillRect(-w,0,2*w,h+5);
 // Keep a fixed lens and let the ember light move across the frame.
 heroCrop(c,p.id,-w,0,w*2,h,.418,.259);
 const shade=c.createLinearGradient(0,0,0,h);
 shade.addColorStop(0,'#030c216b');shade.addColorStop(.18,'#050a1700');
 shade.addColorStop(.66,'#02091c00');shade.addColorStop(1,'#03091bde');
 c.fillStyle=shade;c.fillRect(-w,0,2*w,h+4);
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=active?.88:.5;
 for(const d of [-1,1])glow(d*218,191+36*Math.sin(tick*1.8+i),147,tint+'4d',tint+'00');
 for(let k=0;k<21;k++){
   const r=flakes[k+i*23],u=(r[1]/852+tick*(.1+.15*r[2]))%1;
   const dx=(k%2?1:-1)*(94+r[0]/15+Math.sin(k+u*4)*16),dy=347-u*327;
   c.globalAlpha=Math.sin(u*Math.PI)*.86;
   glow(dx,dy,6+r[2]*5,k%3?tint+'60':'#ff9f2899','#fff00000');
   streak(dx,dy,dx+1,dy-2-r[2]*3,1.8,k%3?tint:'#ffd697')
 }
 c.restore();c.restore();
 c.save();c.translate(x,182);
 for(const e of [-1,1]){
   streak(0,h+4,e*w,h-20,1.4,active?tint:'#a88960');
   streak(e*w,h-20,e*w,0,1,'#ffda916b');
   streak(e*w,0,e*(w-39),0,2,'#ffe0a1');
   streak(e*w,0,e*w,34,2,'#ffe0a1')
 }
 c.restore()
}
