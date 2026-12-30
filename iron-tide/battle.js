import {colors,ores,bases,spec,blueprints,recruits,command,economy,placement,producer,step,clamp,LIMIT} from './sim.js'
import {makeTerrain} from './terrain.js'
import {drawEntity} from './art.js'
import {drawFX} from './fx.js'
import {icon as I} from './icons.js'
import {sound} from './audio.js'

const unit=e=>e&&!spec[e.type].building&&e.type!=='miner'
const ring=(ctx,x,y,r,c,w=1.5,fill='')=>{
 ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2)
 if(fill){ctx.fillStyle=fill;ctx.fill()}
 if(w>0){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
}
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const clock=t=>String(Math.floor(t/600)).padStart(2,'0')+':'+String(Math.floor(t/10)%60).padStart(2,'0')
const chip=(k,i,text,extra='')=>`<button class="hudbtn ${extra}" data-act="${k}" title="${text}">${I(i)}<span>${text}</span></button>`
const money=v=>Math.floor(v).toLocaleString('en-US')
const $=id=>document.getElementById(id)
const portraits=new Map()
function sprite(type,color){
 const key=type+color;if(portraits.has(key))return portraits.get(key)
 const cv=document.createElement('canvas');cv.width=144;cv.height=110
 const ctx=cv.getContext('2d'),cfg=spec[type],scale=104/(cfg.r*2.7)
 ctx.translate(69,cfg.building?64:57);ctx.scale(scale,scale)
 drawEntity(ctx,{type,angle:-.4,aim:-.4,progress:1,hp:1,maxHp:1,id:1},0,color)
 const url=cv.toDataURL();portraits.set(key,url);return url
}
export function battle({root,state,me,net,send,notice,finish,iconBtn}){
 let s=state,paused=false,ended=false,dead=false
 let selected=[],tab='',build='',mark=null,frame,prev=performance.now(),timer=0,elapsed=0,prevUI='',prevHud='',lastSelect=null
 let zoom=1,W=0,H=0,dpr=1,hover=null,box=null,pinch=null,holdID,lastFX=0,anim=[],feedback='',lastWarn=-300
 const base=bases[me],color=colors[me],cam={},points=new Map(),visual=new Map()
 const abort=new AbortController(),listen=(obj,key,cb,opts={})=>obj.addEventListener(key,cb,{...opts,signal:abort.signal})
 const terrain=makeTerrain(2200,ores)
 root.innerHTML=`<div id="battle" style="--team:${color}">
 <canvas id="field" aria-label="战场，拖动移动视野，双指缩放"></canvas>
 <div class="topHud"><div id="resources">
 <span class="goldtext">${I('Coins')}<b id="money"></b></span><span id="electric">${I('Zap')}<b id="power"></b></span><span>${I('UsersRound')}<b id="pop"></b></span>
 </div><div class="time"><i></i><b id="time"></b></div>${iconBtn('pause','Menu','战场菜单')}</div>
 <div id="radar"><canvas id="mini" width="340" height="340" aria-label="小地图"></canvas><button data-act="home">${I('Home')}基地</button></div>
 <div id="network"></div>
 <div class="zoom"><button data-act="plus" aria-label="放大">${I('Plus')}</button><button data-act="minus" aria-label="缩小">${I('Minus')}</button></div>
 <div id="dock"><div id="tray"></div><div id="commands">
 ${chip('build','Hammer','建造')}${chip('train','Factory','训练')}${chip('all','Scan','全军')}${chip('push','Crosshair','进攻','gold')}
 </div></div></div>`
 const field=$('field'),ctx=field.getContext('2d',{alpha:false}),mini=$('mini'),mc=mini.getContext('2d'),tray=$('tray')
 const toWorld=p=>({x:cam.x+(p.x-W/2)/zoom,y:cam.y+(p.y-H/2)/zoom})
 const screen=e=>({x:(e.x-cam.x)*zoom+W/2,y:(e.y-cam.y)*zoom+H/2})
 const army=()=>s.entities.filter(e=>e.team===me&&unit(e))
 const mine=()=>s.entities.filter(e=>e.team===me&&selected.includes(e.id))
 const group=()=>mine().filter(unit)
 function bound(){
  const dx=Math.min(1000,W*.5/zoom),dy=Math.min(1000,H*.5/zoom)
  cam.x=clamp(cam.x,dx,2000-dx);cam.y=clamp(cam.y,dy,2000-dy)
 }
 function center(){
  cam.x=base.x+(base.x<1000?47:-47)-(W<600?0:40/zoom)
  cam.y=base.y+(base.y<1000?40:-40)+10/zoom
  bound()
 }
 function resize(){
  W=field.clientWidth;H=field.clientHeight;dpr=Math.min(2,devicePixelRatio||1)
  field.width=W*dpr;field.height=H*dpr
  zoom=clamp(Math.min(W/450,H/410),.78,1.5)
  if(!cam.x)center();else bound()
 }
 function changeZoom(z,p={x:W/2,y:H/2},target=toWorld(p)){
  zoom=clamp(z,Math.max(.38,W/2000,H/2000),2.45)
  cam.x=target.x-(p.x-W/2)/zoom;cam.y=target.y-(p.y-H/2)/zoom;bound()
 }
 function setTab(key){
  build='';hover=null;tab=tab===key?'':key;prevUI='';renderUI()
 }
 function choose(entries){
  selected=entries.map(e=>e.id);tab='';build='';hover=null
  if(selected.length)sound('select')
  prevUI='';renderUI()
 }
 function issue(c,fx='order'){
  const reason=net?null:command(s,me,c)
  if(reason){sound('fail');notice(reason,true);return false}
  if(net)send(c)
  sound(fx);return true
 }
 function go(target,op='march',list=group()){
  if(!list.length){notice('暂无可出动的部队');return}
  const c={op,ids:list.map(e=>e.id)}
  if(op==='attack')c.target=target.id
  else if(op!=='stop'){c.x=target.x;c.y=target.y}
  if(issue(c,op==='attack'?'attack':'order')){
   if(target)mark={...target,attack:op==='attack',time:elapsed}
   tab=''
  }
 }
 function push(){
  let list=group()
  if(!list.length){list=army();choose(list)}
  if(!list.length){notice('请先训练作战部队');return}
  const avg={x:0,y:0}
  list.forEach(e=>{avg.x+=e.x/list.length;avg.y+=e.y/list.length})
  const target=s.entities.filter(e=>e.type==='hq'&&e.team!==me).sort((a,b)=>distance(a,avg)-distance(b,avg))[0]
  if(target){
   go(target,'march',list)
   notice('向 '+s.players[target.team].name+' 的基地推进')
  }
 }
 function tap(p,right=false){
  const dest=toWorld(p)
  if(build){
   const reason=placement(s,me,build,dest.x,dest.y)
   if(reason){hover=dest;notice(reason,true);sound('fail');return}
   if(issue({op:'build',type:build,...dest},'place')){
    mark={...dest,time:elapsed};build='';tab='';hover=null
   }else {build='';hover=null}
   return
  }
  let target=null,score=Infinity
  for(let e of s.entities){
   const radius=spec[e.type].r
   const dd=distance(visual.get(e.id)||e,dest)*zoom,limit=Math.max(19,radius*zoom+5)
   if(dd<limit&&dd/limit<score){target=e;score=dd/limit}
  }
  if(target&&target.team===me&&!right){
   if(lastSelect&&lastSelect.type===target.type&&elapsed-lastSelect.time<.36&&unit(target)){
    choose(army().filter(e=>e.type===target.type&&distance(target,e)<420))
   }else choose([target])
   lastSelect={time:elapsed,type:target.type}
  }else if(group().length){
   if(target&&target.team!==me)go(target,'attack')
   else go(dest,'march')
  }else if(target&&target.team!==me)notice(s.players[target.team].name+' · '+spec[target.type].name+' '+Math.ceil(target.hp)+' / '+target.maxHp)
  else choose([])
 }
 function action(key){
  if(ended||paused)return
  const e=mine()[0]
  if(key==='home'){center();sound('tap');return}
  if(key==='plus'||key==='minus'){changeZoom(zoom*(key==='plus'?1.22:1/1.22));return}
  if(key==='build'||key==='train'){sound('tap');setTab(key);return}
  if(key==='clear'){choose([]);return}
  if(key==='all'){choose(army());if(!selected.length)notice('请先训练部队');return}
  if(key==='push'){build='';push();return}
  if(key==='stop'){go(null,'stop');return}
  if(key==='focus'){
   const a=group()[0]||e
   if(a){cam.x=a.x;cam.y=a.y;bound()}return
  }
  if(['cancel','repair','sell'].includes(key)&&e){
   if(key==='sell'&&(!feedback||feedback.id!==e.id||elapsed-feedback.at>3)){feedback={id:e.id,at:elapsed};notice('再点一次确认出售');return}
   issue({op:key,id:e.id});return
  }
  if(blueprints.includes(key)){
   if(s.players[me].cash<spec[key].cost){notice('资金不足',true);sound('fail');return}
   sound('select');build=key;tab='';selected=[];hover=null
   if(!s.entities.some(o=>o.team===me&&spec[o.type].building&&distance(o,cam)<Math.min(W,H)/zoom*.4))center()
  }
  if(recruits.includes(key)){
   const source=producer(s,me,key,e?.id)
   if(!source){
    const from=spec[key].from
    notice(s.entities.some(o=>o.type===from&&o.team===me&&o.progress===1)?'生产队列已满':'请先建成'+spec[from].name,true);sound('fail');return
   }
   if(s.players[me].cash<spec[key].cost){notice('资金不足',true);sound('fail');return}
   if(issue({op:'train',type:key,source:source.id},'place'))notice(spec[key].name+' 已加入生产队列')
  }
  renderUI()
 }
 listen(root,'click',e=>{
  const k=e.target.closest('[data-act]')?.dataset.act;if(k)action(k)
 })
 listen(window,'resize',resize)
 listen(field,'contextmenu',e=>e.preventDefault())
 listen(field,'wheel',e=>{e.preventDefault();changeZoom(zoom*Math.exp(-e.deltaY*.001),{x:e.clientX,y:e.clientY})},{passive:false})
 listen(window,'keydown',e=>{
  if($('overlay'))return
  if(e.code==='Space'){e.preventDefault();center()}
  if(e.key==='a')action('all')
 })
 function mapJump(e){
  const r=mini.getBoundingClientRect();cam.x=2000*(e.clientX-r.left)/r.width;cam.y=2000*(e.clientY-r.top)/r.height;bound()
 }
 listen(mini,'pointerdown',e=>{mini.setPointerCapture(e.pointerId);mapJump(e)})
 listen(mini,'pointermove',e=>{if(mini.hasPointerCapture(e.pointerId))mapJump(e)})
 const xy=e=>({x:e.clientX,y:e.clientY})
 const pair=()=>{const [a,b]=[...points.values()].map(p=>p.cur);return {p:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},d:Math.max(1,distance(a,b))}}
 listen(field,'pointerdown',e=>{
  if(ended||paused)return
  e.preventDefault();field.setPointerCapture(e.pointerId)
  const p=xy(e),v={start:p,cur:p,drag:false,right:e.button===2}
  points.set(e.pointerId,v)
  clearTimeout(holdID)
  if(points.size>1){
   box=null
   for(const a of points.values())a.drag=true
   const {p:center,d}=pair();pinch={zoom,d,world:toWorld(center)}
  }else if(build){hover=toWorld(p)}
  else if(!v.right){
   if(e.shiftKey)box={a:p,b:p}
   else holdID=setTimeout(()=>{if(!v.drag){box={a:p,b:p};sound('select')}},300)
  }
 })
 listen(field,'pointermove',e=>{
  const p=xy(e),v=points.get(e.pointerId)
  if(build)hover=toWorld(p)
  if(!v)return
  const old=v.cur;v.cur=p
  if(points.size>1&&pinch){
   const {p:center,d}=pair();changeZoom(pinch.zoom*d/pinch.d,center,pinch.world);return
  }
  if(box){box.b=p;return}
  if(distance(v.start,p)>6){v.drag=true;clearTimeout(holdID)}
  if(v.drag){cam.x-=(p.x-old.x)/zoom;cam.y-=(p.y-old.y)/zoom;bound()}
 })
 const lift=e=>{
  const v=points.get(e.pointerId);if(!v)return
  points.delete(e.pointerId);clearTimeout(holdID);pinch=null
  if(e.type==='pointercancel'){box=null;hover=null;return}
  if(box&&distance(box.a,box.b)>10){
   const {a,b}=box
   choose(army().filter(e=>{const p=screen(visual.get(e.id)||e);return (p.x-a.x)*(p.x-b.x)<=0&&(p.y-a.y)*(p.y-b.y)<=0}))
  }else if(!v.drag)tap(xy(e),v.right)
  box=null
 }
 listen(field,'pointerup',lift);listen(field,'pointercancel',lift)
 function renderUI(){
  const eco=economy(s,me),p=s.players[me],set=mine(),first=set[0]
  if(selected.length!==set.length)selected=set.map(e=>e.id)
  const hud=[p.cash,eco.demand,eco.supply,eco.count,clock(s.tick),s.point].join('/')
  if(hud!==prevHud){
   $('money').textContent=money(p.cash);$('power').textContent=eco.demand+'/'+eco.supply
   $('electric').className=eco.low?'low':''
   $('pop').textContent=eco.count+'/'+LIMIT
   $('time').textContent=clock(s.tick)
   if(eco.low&&prevHud&&$('electric').title!=='电力不足')notice('电力不足，建造发电站恢复生产',true)
   $('electric').title=eco.low?'电力不足':'用电量 / 总供电'
   prevHud=hud
  }
  const chosen=selected.join(','),pending=s.entities.filter(e=>e.team===me&&e.q?.length).flatMap(e=>e.q)
  const signature=[tab,chosen,build,first?.hp|0,Math.floor(first?.progress*100),first?.q?.length,first?.q?.[0]?.type,Math.ceil(first?.q?.[0]?.remaining||0),Math.ceil((first?.repairUntil-s.tick)/10),pending.map(j=>j.type).join(','),s.entities.filter(e=>e.team===me&&spec[e.type].building&&e.progress===1).map(e=>e.id).join(','),[...recruits,...blueprints].map(k=>+(p.cash>=spec[k].cost)).join('')].join('/')
  if(signature===prevUI)return
  prevUI=signature
  $('commands').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.act===tab||b.dataset.act==='build'&&build!==''))
  let html=''
  const close=`<button class="clear" data-act="clear" aria-label="取消">${I('X')}</button>`
  if(tab){
   const list=tab==='build'?blueprints:recruits
   html=`<div class="catalog">${list.map(type=>{
    const cfg=spec[type],needed=cfg.from&&!s.entities.some(e=>e.team===me&&e.type===cfg.from&&e.progress===1)
    const n=pending.filter(j=>j.type===type).length
    return `<button data-act="${type}" class="tile ${needed?'locked':''}" title="${cfg.desc} · ${cfg.secs} 秒">
      <img alt="" src="${sprite(type,color)}"><strong>${cfg.name}</strong><small class="${p.cash<cfg.cost?'short':''}">${needed?I('LockKeyhole')+spec[cfg.from].name:I('Coins')+cfg.cost}</small>${n?`<em>${n}</em>`:''}</button>`
   }).join('')}</div>${close}`
  }else if(build)html=`<span class="hint">${I('Hammer')}${spec[build].name} · 点绿色范围内的空地</span>${close}`
  else if(first){
   const cfg=spec[first.type],j=first.q?.[0],combat=unit(first)
   const heading=combat&&set.length>1?set.length+' 支部队':cfg.name
   const sub=first.progress<1?'施工 '+Math.floor(first.progress*100)+'%':j?spec[j.type].name+' '+Math.ceil(j.remaining)+' 秒 ×'+first.q.length:combat?'点地移动 · 点敌攻击':first.type==='miner'?'自动采矿':Math.ceil(first.hp)+' / '+first.maxHp
   const cd=Math.ceil((first.repairUntil-s.tick)/10)
   html=`<div class="info"><img src="${sprite(first.type,color)}" alt=""><div><strong>${heading}</strong><small>${sub}</small></div></div>`
   if(combat)html+=chip('focus','LocateFixed','定位')+chip('stop','OctagonX','停止')
   else if(cfg.building){
    if(j)html+=chip('cancel','Undo2','退订')
    if(first.hp<first.maxHp&&first.progress===1)html+=chip('repair','Wrench',cd>0?cd+'秒':'维修')
    if(first.type!=='hq')html+=chip('sell','Trash2','出售')
   }
   html+=close
  }
  const scroll=tray.querySelector('.catalog')?.scrollLeft||0
  tray.innerHTML=html;tray.hidden=!html
  if(tab)tray.querySelector('.catalog').scrollLeft=scroll
 }


 function paintMap(){
  const m=.17
  mc.save();mc.setTransform(m,0,0,m,0,0);mc.drawImage(terrain,0,0,2000,2000)
  mc.fillStyle='#07171a8f';mc.fillRect(0,0,2000,2000)
  for(const o of ores)ring(mc,o.x,o.y,33,'',0,'#ffd444')
  ring(mc,1000,1000,90,colors[s.point]||'#ffebbd',17)
  for(const e of s.entities){
   const {x,y}=e,big=e.type==='hq',size=big?132:spec[e.type].building?72:42
   mc.fillStyle=colors[e.team];mc.fillRect(x-size/2,y-size/2,size,size)
   if(big){mc.lineWidth=15;mc.strokeStyle='white';mc.strokeRect(x-66,y-66,132,132)}
  }
  mc.strokeStyle='#fff';mc.lineWidth=15
  mc.strokeRect(cam.x-W/zoom/2,cam.y-H/zoom/2,W/zoom,H/zoom)
  mc.restore()
 }
 const textAt=(label,x,y,c='#fff')=>{
  ctx.save();ctx.translate(x,y);ctx.scale(1/zoom,1/zoom)
  ctx.font='bold 13px sans-serif';ctx.textAlign='center'
  const width=ctx.measureText(label).width+16
  ctx.fillStyle='#10191fce';ctx.fillRect(-width/2,-15,width,21)
  ctx.fillStyle=c;ctx.fillText(label,0,0);ctx.restore()
 }
 function paint(dt){
  const l=cam.x-W/zoom/2,t=cam.y-H/zoom/2
  ctx.setTransform(dpr,0,0,dpr,0,0)
  ctx.fillStyle='#101d21';ctx.fillRect(0,0,W,H)
  ctx.save();ctx.scale(zoom,zoom);ctx.translate(-l,-t)
  ctx.drawImage(terrain,0,0,2000,2000)
  ctx.setLineDash([12,8]);ring(ctx,1000,1000,120,colors[s.point]||'#fff1a7',2.5/zoom,(colors[s.point]||'#fff1a7')+'23')
  ctx.setLineDash([])
  textAt(s.point===me?'已占领  +18/秒':s.point===-1?'补给点  +18/秒':'敌方占领',1000,955,colors[s.point]||'#ffde82')
  if(build){
   ctx.fillStyle='#11242a63';ctx.fillRect(0,0,2000,2000)
   ctx.beginPath()
   for(const e of s.entities)if(e.team===me&&spec[e.type].building&&e.progress===1){
    ctx.moveTo(e.x+255,e.y);ctx.arc(e.x,e.y,255,0,Math.PI*2)
   }
   ctx.fillStyle='#71ff8570';ctx.fill()
   const radius=spec[build].r
   for(const e of s.entities)ring(ctx,e.x,e.y,spec[e.type].r+radius+(spec[e.type].building?14:2),'',0,'#b5423880')
   for(const o of ores)ring(ctx,o.x,o.y,58+radius,'',0,'#b5423880')
   ring(ctx,1000,1000,100+radius,'',0,'#b5423880')
  }
  const ents=[],active=new Set()
  for(const e of s.entities){
   active.add(e.id)
   let pos=visual.get(e.id)
   if(!pos){pos={x:e.x,y:e.y};visual.set(e.id,pos)}
   const mix=1-Math.exp(-dt*(net?7:24))
   pos.x+=(e.x-pos.x)*mix;pos.y+=(e.y-pos.y)*mix
   const {x,y}=pos
   if(x<l-125||x>l+W/zoom+125||y<t-140||y>t+H/zoom+135)continue
   const sel=selected.includes(e.id),cfg=spec[e.type]
   if(sel){
    ring(ctx,x,y,cfg.r+6,'#c0ff75',2/zoom,'#96f95c2a')
    if(e.type==='turret')ring(ctx,x,y,cfg.range,'#89dbffb0',1/zoom,'#50c6ff16')
    if(e.to){ctx.save();ctx.beginPath();ctx.setLineDash([5/zoom,7/zoom]);ctx.moveTo(x,y);ctx.lineTo(e.to.x,e.to.y);ctx.strokeStyle='#daffa58f';ctx.lineWidth=1.3/zoom;ctx.stroke();ctx.restore()}
   }
   ents.push({e,x,y,cfg,sel})
  }
  for(const id of visual.keys())if(!active.has(id))visual.delete(id)
  ents.sort((a,b)=>a.y-b.y)
  for(const {e,x,y} of ents){
   ctx.save();ctx.translate(x,y);drawEntity(ctx,e,elapsed,colors[e.team]);ctx.restore()
  }
  for(const {e,x,y,cfg,sel} of ents){
   const hq=e.type==='hq',construct=e.progress<1,prod=e.q?.[0],job=construct?e.progress:prod?1-prod.remaining/spec[prod.type].secs:0
   const w=Math.max(zoom*cfg.r*1.35,hq?62:cfg.building?40:19),hp=e.hp/e.maxHp
   const by=y-(cfg.building?cfg.r*1.32:cfg.r*1.23)-6/zoom
   if(hq||sel||hp<1||construct||prod||zoom>.71&&unit(e)){
    ctx.save();ctx.translate(x,by);ctx.scale(1/zoom,1/zoom)
    ctx.fillStyle='#0c191ee8';ctx.fillRect(-w/2-1,-1,w+2,hq?7:5)
    ctx.fillStyle=hp<.32?'#ff6638':colors[e.team];ctx.fillRect(-w/2,0,w*hp,hq?5:3)
    if(construct||prod){ctx.fillStyle='#14242c';ctx.fillRect(-w/2-1,5,w+2,5);ctx.fillStyle='#ffbe27';ctx.fillRect(-w/2,6,w*job,3)}
    ctx.restore()
   }
   if(hq)textAt(e.team===me?'我方基地':s.players[e.team].name,x,by-9/zoom,e.team===me?'#fff':colors[e.team])
  }
  if(hover&&build){
   const {x,y}=hover,valid=!placement(s,me,build,x,y)
   ctx.save();ctx.translate(x,y);ctx.globalAlpha=.76
   drawEntity(ctx,{type:build,id:0,progress:1,hp:1,maxHp:1,angle:0,aim:0},elapsed,color)
   ring(ctx,0,0,spec[build].r+6,valid?'#b6ff7b':'#ff533e',3/zoom)
   ctx.restore()
  }
  if(mark&&elapsed-mark.time<.9){
   ctx.save();ctx.globalAlpha=1-(elapsed-mark.time)/.9;ctx.setLineDash([10,4])
   ring(ctx,mark.x,mark.y,(17+23*(elapsed-mark.time))/zoom,mark.attack?'#ff4e38':'#bdff85',3/zoom);ctx.restore()
  }
  for(const fx of s.effects)if(fx.id>lastFX){
   lastFX=fx.id
   if((fx.k==='income'||fx.k==='ready')&&fx.team!==me)continue
   anim.push({fx,at:elapsed-(s.tick-fx.t)*.065})
   const close=Math.abs(fx.x-cam.x)<W*.7/zoom&&Math.abs(fx.y-cam.y)<H*.7/zoom
   if(close||fx.team===me)sound(fx.k==='shot'?fx.type:fx.k,close?.63:.26)
   if(fx.k==='shot'&&s.tick-lastWarn>175&&s.entities.some(e=>e.team===me&&e.type==='hq'&&distance(e,{x:fx.u,y:fx.v})<7)){
    lastWarn=s.tick;notice('指挥中心遭到攻击！',true)
   }
  }
  anim=anim.filter(a=>elapsed-a.at<1.35)
  for(const a of anim)drawFX(ctx,a.fx,elapsed-a.at,zoom)
  ctx.restore()
  if(box){const {a,b}=box;ctx.lineWidth=1.5;ctx.fillStyle='#9cff5336';ctx.fillRect(a.x,a.y,b.x-a.x,b.y-a.y);ctx.strokeStyle='#c5ff87';ctx.strokeRect(a.x,a.y,b.x-a.x,b.y-a.y)}
  paintMap()
 }
 let lastDraw=0
 function loop(now){
  if(dead||ended)return
  frame=requestAnimationFrame(loop)
  if(now-lastDraw<15||paused)return
  lastDraw=now
  const dt=clamp((now-prev)/1000,0,.28);prev=now;elapsed+=dt
  if(!net){timer+=dt;while(timer>=.1){step(s);timer-=.1}}
  paint(dt);renderUI()
  if(s.winner!==-1||s.players[me].out){ended=true;setTimeout(()=>{if(!dead)finish(s,me)},700)}
 }
 resize();renderUI();frame=requestAnimationFrame(loop)
 if(!net)notice('先建发电站，再建战车厂')
 else notice('摧毁敌方指挥中心')
 return {
  destroy(){dead=true;cancelAnimationFrame(frame);clearTimeout(holdID);abort.abort()},
  sync(state){s=state},
  connection(message){if($('network'))$('network').textContent=message},
  pause(value){if(!net){paused=value;prev=performance.now()}}
 }
}

