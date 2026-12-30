'use strict';
// Art atlases. Sprites keep their proportions independently of the playfield.
const frames={
 bow:[45,4,253,316],ice:[357,6,226,315],bomb:[655,18,240,303],guard:[952,22,289,300],
 goblin:[30,354,274,254],wolf:[316,371,307,233],orc:[629,333,334,278],bat:[940,357,314,212],
 golem:[0,639,299,284],boss:[286,626,375,301],soldier:[665,638,273,282],reinforce:[976,646,278,277],
 fire:[15,944,281,298],shield:[332,956,274,276],gold:[639,978,290,259],heart:[960,972,279,267],
 pad:[6,72,390,292,1],skull:[430,37,380,327,1],horn:[857,26,371,371,1],
 star:[26,428,355,339,1],map:[414,422,404,353,1],book:[847,416,388,374,1],
 flag:[27,793,366,447,1],hammer:[426,802,389,436,1],purse:[824,833,406,397,1]
};
const artFiles=['sprites.webp','ui.webp'];
const sheets=artFiles.map(src=>{const image=new Image(); image.src=src;return image});
function icon(name){return '<i aria-hidden="true" data-art="'+name+'"></i>'}
function applyArt(el=document){
 for(const slot of el.querySelectorAll('i[data-art]:empty')){
  const [x,y,w,h,n=0]=frames[slot.dataset.art], size=Math.max(w,h), inner=document.createElement('i');
  Object.assign(inner.style,{width:100*w/size+'%',height:100*h/size+'%',
   backgroundImage:'url('+artFiles[n]+')',backgroundSize:(1254/w*100)+'% '+(1254/h*100)+'%',
   backgroundPosition:(x/(1254-w)*100)+'% '+(y/(1254-h)*100)+'%'});
  slot.append(inner)
 }
}
const PI=Math.PI, TAU=Math.PI*2, clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const colors={bow:'#fcaf23',ice:'#31dbff',bomb:'#ff8719',fire:'#ff430d',guard:'#88cfff',reinforce:'#ffda65'};
const unitSize={soldier:25,reinforce:27,goblin:28,wolf:35,orc:37,bat:35,golem:43,boss:67};
function Paint(canvas){
 const c=canvas.getContext('2d',{alpha:true});
 let rx=1,ry=1,fx=[],t=0,displayTime=0,flash=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const little=Array.from({length:55},(_,i)=>[Math.random()*450,Math.random()*790,Math.random()*TAU,Math.random()*1.4+.45]);
 this.reset=()=>{fx=[];t=0;flash=0};
 this.resize=(w,h)=>{
  const d=Math.min(3,Math.max(1.6,window.devicePixelRatio||1),1800/h,1600/w);
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
  const a=(w/450)/(h/800);
  rx=clamp(1/Math.sqrt(a),.82,1.15);
  ry=clamp(Math.sqrt(a),.87,1.18);
  c.setTransform(canvas.width/450,0,0,canvas.height/800,0,0);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 };
 function stamp(name,x,y,width,anchor=.5,flip=1,angle=0){
  const [sx,sy,w,h,n=0]=frames[name], W=width*rx,H=width*h/w*ry;
  c.save();c.translate(x,y);if(angle)c.rotate(angle);if(flip<0)c.scale(-1,1);
  c.drawImage(sheets[n],sx,sy,w,h,-W/2,-H*anchor,W,H);c.restore();
  return H;
 }
 function oval(x,y,rx,ry,color){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=color;c.fill()}
 function ring(x,y,r,color,lw=1.6,fill=''){
  c.beginPath();c.arc(x,y,Math.max(.02,r),0,TAU);
  if(fill){c.fillStyle=fill;c.fill()}c.lineWidth=lw;c.strokeStyle=color;c.stroke()
 }
 function glow(x,y,r,color){
  if(r<.1)return;const b=c.createRadialGradient(x,y,0,x,y,r);
  b.addColorStop(0,color);b.addColorStop(1,color.slice(0,7)+'00');oval(x,y,r,r,b)
 }
 function label(str,x,y,size,color='#ffed7b'){
  c.save();c.translate(x,y);c.scale(rx,ry);
  c.textBaseline='middle';c.textAlign='center';c.font='900 '+size+'px system-ui,sans-serif';
  c.lineJoin='round';c.strokeStyle='#422009';c.lineWidth=3.6;c.strokeText(str,0,0);c.fillStyle=color;c.fillText(str,0,0);c.restore()
 }
 function stroke(x1,y1,x2,y2,width,color){
  c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineWidth=width;c.strokeStyle=color;c.stroke()
 }
 function add(kind,x,y,life,rest){fx.push({...rest,kind,x,y,life,age:0})}
 function sparks(x,y,n,color,force=1){
  for(let i=0;i<n;i++){const a=Math.random()*TAU,b=(40+Math.random()*92)*force;
   add('spark',x,y,.18+Math.random()*.38,{dx:Math.cos(a)*b,dy:Math.sin(a)*b-27,color:i%3?color:'#fff7b6',size:1.5+Math.random()*2})
  }
 }
 this.event=e=>{
  const {x,y,type,kind}=e;
  switch(kind){
   case 'build':case 'upgrade':
    add('pulse',x,y,.48,{r:46,color:'#fff392'});sparks(x,y-15,17,'#ffe553');break;
   case 'sell':sparks(x,y-13,12,'#e4b37b');break;
   case 'shot':add(kind,x,y,e.time,e);break;
   case 'meteor':add(kind,x,y,e.time,e);break;
   case 'cast':add('pulse',x,y,.52,{r:TD.skills[type].radius,color:colors[type]});break;
   case 'wave':add('pulse',x,y,.72,{r:50,color:'#ff572c'});break;
   case 'slash':add(kind,x,y-9,.18,e);sparks(x,y-9,4,'#f6d399',.4);break;
   case 'death':
    if(e.gold)add('text',x,y-30,.76,{str:'+'+e.gold,color:'#ffe669'});
    sparks(x,y-7,e.gold?7:3,e.gold?'#ffbf27':'#95d7ff',.62);break;
   case 'impact':
    if(e.radius){
     add('blast',x,y,.44,{r:e.radius,color:colors[type]});sparks(x,y,16,'#ff9236',1.15);
    }else {sparks(x,y-10,5,colors[type],.46);if(type==='ice')add('pulse',x,y-10,.34,{r:19,color:'#adfaff'})}
    break;
   case 'leak':flash=.3;add('text',x,y-30,.92,{str:'-'+e.damage,color:'#ff6f4b'});break;
  }
 };
 function pad(p,i,highlight){
  const {x,y}=p;
  oval(x,y+6*ry,27*rx,8*ry,'#20321e45');
  if(highlight)glow(x,y-5,42,'#fff394da');
  stamp('pad',x,y+9*ry,highlight?58:54,.92);
  if(!reduced){
   const b=Math.sin(displayTime*1.8-i*3.1);
   if(b>.82){let r=(b-.82)*26,px=x+9*rx,py=y-22*ry;
    glow(px,py,9,'#fff296d0');stroke(px-r,py,px+r,py,1.7,'#fff7b5');stroke(px,py-r,px,py+r,1.5,'#fffef3')}
  }
 }
 function tower(a){
  const {x,y,type,lv}=a, def=TD.types[type];
  let w=({guard:70,ice:52,bow:55,bomb:58})[type]+(lv-1)*6;
  const fire=type==='guard'?0:clamp(1-(def.period[lv-1]-a.reload)*6,0,1);
  oval(x,y+1,rx*w*.55,ry*w*.15,'#111a1163');
  if(lv>1)glow(x,y-18,w*.72,colors[type]+(lv===3?'bd':'71'));
  const h=stamp(type,x,y+ry*5,w-fire*2,.938,type==='bomb'||type==='bow'?a.dir:1);
  if(type==='ice')glow(x,y-h*.74,14+Math.cos(t*6)*3,'#86faffa8');
  if(fire>0&&type!=='ice')glow(x+a.dir*w*rx*.36,y-h*.59,18*fire,'#ffe967f0');
  if(lv>1){
   oval(x,y+4*ry,8.4*lv*rx,7*ry,'#301505d6');
   for(let j=0;j<lv;j++)stamp('star',x+(j-(lv-1)/2)*13*rx,y+3*ry,15)
  }
 }
 function person(u){
  const {type,x,y,dir,slow,fighting,hp,maxHp,id}=u;
  const own=type==='soldier'||type==='reinforce',air=type==='bat',w=unitSize[type];
  const gait=(u.slow?u.d*.19:t*(type==='wolf'?19:13))+id*2;
  const stationary=own&&!fighting&&Math.hypot(u.home.x-x,u.home.y-y)<18;
  const bob=stationary?Math.sin(t*3+id)*.65:air?10+Math.sin(t*8+id)*3.4:Math.abs(Math.sin(gait))*2;
  const strike=fighting?Math.max(0,Math.sin(t*8+id))**5:0;
  const nudge=dir*strike*3.8;
  oval(x,y+2,w*.38*rx,w*.113*ry,'#2c180953');
  if(slow>0)oval(x,y,w*.42*rx,5,'#8befffac');
  const W=w*(air?1+.09*Math.sin(15*t+id):1);
  const h=stamp(type,x+nudge,y+3-bob,W,.94,own?-dir:dir,stationary||reduced?0:Math.sin(gait)*.052+dir*strike*.11);
  if(slow>0)glow(x,y-h*.4,16,'#41dffff0');
  if(hp<maxHp||type==='boss'){
   const W=type==='boss'?60:w*.83*rx,H=type==='boss'?6:3.4;
   const left=x-W/2,top=y-h-bob-3;
   c.fillStyle='#321c14';c.fillRect(left-1,top-1,W+2,H+2);
   c.fillStyle=own?'#67c8ff':slow>0?'#92f6ff':'#91ec47';c.fillRect(left,top,W*(hp/maxHp),H)
  }
 }
 function effect(f){
  c.save();
  const {x,y,type,age,kind,color}=f,s=age/f.life,r=1-s;
  if(kind==='spark'){
   c.globalAlpha=Math.min(1,r*2);
   oval(x+age*f.dx,y+age*f.dy+96*age*age,f.size*r,f.size*r,color);
  }else if(kind==='text'){
   c.globalAlpha=Math.min(1,r*2.9);label(f.str,x,y-s*29,16,color)
  }else if(kind==='pulse'||kind==='blast'){
   c.globalAlpha=r;const rad=f.r*(1-r*r);
   if(kind==='blast'){
    glow(x,y,rad*1.3,'#ff5009fd');glow(x,y,rad,'#ffcf33ed');
    for(let j=0;j<7;j++){
     const a=j*TAU/7+s;
     oval(x+rad*.52*Math.cos(a),y+rad*.52*Math.sin(a),rad*.43*r,rad*.43*r,j%2?'#ff9b25':'#ffda48')
    }
    glow(x,y,r*rad*.9,'#fffdf1ff')
   }
   ring(x,y,rad,color,3*r+.6,color+'33');
  }else if(kind==='slash'){
   c.translate(x,y);c.scale(f.dir,1);c.rotate(-1.25+2.8*s);
   c.globalAlpha=r;c.beginPath();c.arc(-8,0,13,-1.3,.35);c.strokeStyle=f.enemy?'#ffb597':'#f6fefb';c.lineWidth=3;c.stroke();
  }else if(kind==='meteor'){
   if(f.life-age<.42){const v=(f.life-age)/.42;
    glow(x,y,25,'#ff532995');glow(x+v*100,y-v*235,32,'#ff8527f0');stamp('fire',x+v*100+7,y-v*235-11,52,.52,1,-.31)}
  }else if(kind==='shot'){
   const tx=f.target.x,ty=f.target.y-(f.target.air?22:11);
   const h=type==='bomb'?42:12;
   const X=x+(tx-x)*s,Y=y+(ty-y)*s-4*h*s*r;
   c.translate(X,Y);c.rotate(Math.atan2(ty-y-4*h*(1-2*s),tx-x));
   if(type==='bow'){
    stroke(-15,0,4,0,3,'#422312');stroke(-14,0,3,0,1.1,'#ffe192');
    c.beginPath();c.moveTo(5,0);c.lineTo(-2,-3);c.lineTo(-2,3);c.fillStyle='#fffbcd';c.fill();
    stroke(-10,0,-15,-2,2,'#ffeed3');stroke(-10,0,-15,2,2,'#ffeed3');
   }else if(type==='ice'){
    stroke(-18,0,0,0,5,'#80e4ff9a');glow(0,0,15,'#31e0ffff');oval(0,0,7,4,'#e1ffff')
   }else{
    glow(-3,0,13,'#ffab26e1');ring(0,0,5,'#341614',1,'#423732');oval(1,-2,2,1,'#fff7ce')
   }
  }
  c.restore()
 }
 function target(g,o){
  if(o.select!=null){
   const a=g.towers[o.select],p=g.spots[o.select];
   const r=a?.range||o.preview||0;
   if(r){
    ring(p.x,p.y,r,'#1f352699',3,'#8dffda39');ring(p.x,p.y,r,'#f9ffe5',1.5);
    if(a?.rally)stamp('flag',a.rally.x+8,a.rally.y,28,1)
   }
  }
  if(o.aim){
   c.fillStyle='#07152236';c.fillRect(0,0,450,800);
   if(o.aim!=='fire'){
    c.lineWidth=16;c.lineCap='round';c.lineJoin='round';c.strokeStyle='#80ecff8a';c.beginPath();
    const a=g.towers[o.select];let begin=true;
    for(let i=0;i<g.path.length;i+=3){
     let p=g.path[i];if(o.aim==='rally'&&a&&Math.hypot(a.x-p.x,a.y-p.y)>a.range){begin=true;continue}
     if(begin)c.moveTo(p.x,p.y);else c.lineTo(p.x,p.y);begin=false
    }
    c.stroke();c.lineCap='butt'
   }
   if(o.cursor){
    const {x,y}=o.cursor,p=o.aim==='fire'?{x,y}:g.nearest(x,y);
    const r=TD.skills[o.aim]?.radius||23;
    ring(p.x,p.y,r,'#fff7c7',2,o.aim==='fire'?'#ff440c66':'#22cdff66');ring(p.x,p.y,6,'white');
   }
  }
 }
 this.draw=(g,o,dt)=>{
  t+=dt;displayTime+=dt/(o.speed||1);flash=Math.max(0,flash-dt);
  c.clearRect(0,0,450,800);
  if(!reduced){
   for(const [xx,yy,k,r] of little){
    let x=xx+Math.sin(displayTime*.55+k)*10,y=yy+Math.cos(displayTime*.36+k)*14;
    if(g.stage===2){y=(y+displayTime*29*r)%800;oval(x,y,r,r,'#fffdf4cc')}
    else if(Math.cos(displayTime*1.7+yy)>.55){
     glow(x,y,r*5,'#fff099b0');oval(x,y,r,r,'#ffffad')
    }
   }
   const [x,y]=MAPS[g.stage].points[0];glow(x,y-8,25+Math.sin(t*7)*2,'#ff822846');
  }
  target(g,o);
  g.spots.forEach((p,i)=>{if(!g.towers[i])pad(p,i,o.select===i)});
  const rows=[...g.towers.filter(Boolean),...g.soldiers,...g.enemies];
  rows.sort((a,b)=>a.y-b.y);
  for(const a of rows)a.range?tower(a):person(a);
  for(const f of fx){if((f.age+=dt)<f.life)effect(f)}
  if(fx.length)fx=fx.filter(f=>f.age<f.life);
  if(flash>0){c.fillStyle='rgba(235,28,4,'+flash*.7+')';c.fillRect(0,0,450,800)}
 }
}

