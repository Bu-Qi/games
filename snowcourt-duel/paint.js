'use strict';
const TAU=Math.PI*2;
const atlas=[
 [[20,0,440,340,220,332],[510,0,525,330,744,318],[1045,0,490,314,1260,313],
 [10,342,440,340,220,676],[450,343,605,340,676,669],[1060,314,475,369,1283,670],
 [14,683,421,341,227,1018],[484,690,530,334,733,1016],[1030,683,506,341,1270,1008]],
 [[100,0,304,328,251,320],[535,0,442,328,710,312],[1074,0,404,328,1222,305],
 [80,328,345,347,246,665],[450,328,580,347,778,665],[1052,328,424,347,1308,665],
 [70,677,355,347,237,1012],[540,677,480,347,746,1014],[1040,677,492,347,1293,970]]
];
atlas[2]=[[20,0,438,343,222,332],[506,0,503,330,727,318],[1040,0,495,326,1247,312],[25,344,424,334,220,675],[450,344,565,334,664,670],[1050,329,470,349,1281,669],[23,679,383,345,221,1017],[446,679,556,345,711,1018],[1034,679,494,345,1261,1009]];
atlas[26]=[[10,0,420,336,225,331],[480,0,510,332,746,322],[1030,0,490,323,1265,322],[5,336,440,350,218,676],[455,333,550,351,700,669],[1030,323,504,355,1278,670],[8,687,427,337,216,1017],[474,690,515,334,725,1017],[1010,680,526,344,1270,1016]];
atlas[36]=[[0,0,467,332,218,329],[483,0,520,326,706,318],[1025,0,511,326,1243,313],[0,332,446,344,222,675],[447,334,581,345,649,671],[1031,326,505,353,1275,671],[0,676,423,348,216,1018],[435,692,573,332,710,1017],[1020,681,516,343,1263,1016]];
const packNames=['shu','wei','wu','qun'];
function drawFace(c,id,x,y,w,h){
 let image=art[packNames[Math.floor(id/12)]],pw=image.width/4,ph=image.height/3;
 c.drawImage(image,id%4*pw+4,Math.floor(id%12/4)*ph+4,pw-8,ph-8,x,y,w,h)
}
const art={}, fx=[], flakes=Array.from({length:142},()=>[Math.random()*1440,Math.random()*810,Math.random()]);
const cv=document.querySelector('#arena'),c=cv.getContext('2d',{alpha:false,willReadFrequently:false});
let tick=0,rumble=0,flash=0,cam={x:720,y:405,zoom:1};
const head=document.createElement('canvas');head.width=1440;head.height=145;
const hctx=head.getContext('2d');let hudKey='';
function bars(g){
 const k=String(g.online)+':'+g.local+':'+g.units.map(u=>[u.id,u.hp,Math.round(u.echo/24),u.qi,u.flash>0]).flat().join('.')+':'+Math.ceil(g.time);
 if(k!==hudKey){
   hctx.clearRect(0,0,1440,145);drawHUD(hctx,g,art.heroes,tick);hudKey=k
 }
 c.drawImage(head,0,0);
}
const base=(u)=>574+u.y, color=u=>Forge.styles[u.id].gem;
function ellipse(x,y,rx,ry,fill,s,l=1){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);if(fill){c.fillStyle=fill;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke()}
}
function label(str,x,y,size,col='#fff6c9',border='#100d1b',align='center'){
 c.save();c.font='bold '+size+'px Court,serif';c.textAlign=align;c.textBaseline='middle';c.lineJoin='round';c.lineWidth=Math.ceil(size*.14);c.strokeStyle=border;c.strokeText(str,x,y);c.fillStyle=col;c.fillText(str,x,y);c.restore()
}
function glow(x,y,r,inside,edge){
 let paint=c.createRadialGradient(x,y,0,x,y,r);paint.addColorStop(0,inside);paint.addColorStop(1,edge||'#479eff00');c.fillStyle=paint;c.fillRect(x-r,y-r,2*r,2*r)
}
function streak(x,y,x2,y2,width,col){
 c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.strokeStyle=col;c.lineWidth=width;c.stroke()
}
function spawn(type,u,life,props={}){
 fx.push({type,x:u.x,y:base(u)-u.h-135,dir:u.face,col:color(u),age:0,life,...props})
}
function burst(u,n,col){
 for(let i=0;i<n;i++){
  let a=Math.random()*TAU,d=140+Math.random()*670;
  spawn('spark',u,.25+Math.random()*.36,{vx:d*Math.cos(a),vy:d*Math.sin(a),col:i%2?col:'#ffe9a0'})
 }
}
function onEvent(name,u,arg){
 const play=k=>FX.play(k);
 switch(name){
  case 'slash':spawn('sweep',u,.245,{kind:arg,sign:u.chain===2?-1:1});play('swing');break;
  case 'dash':case 'rise':spawn('dust',u,.35,{y:base(u)});if(name==='dash')play(name);break;
  case 'cast':play('cast');break;
  case 'warn':spawn('banner',u,.53,{text:u.i!==(g.local||0)?'绝技来袭  ·  格挡或闪避':u.ult});play('cast');break;
  case 'guard':spawn('float',u,.66,{text:arg?'精准格挡':'格挡',y:base(u)-307});burst(u,12,'#afeaff');play('guard');break;
  case 'hit':
    rumble=['cut','orb'].includes(arg.kind)?6:12;burst(u,22,'#fff8d5');
    spawn('float',u,.66,{text:'−'+arg.dmg,y:Math.max(180,base(u)-u.h-274),col:'#ffeb9e'});
    play(rumble>8?'heavy':'hit');break;
  case 'ready':case 'short':case 'miss':case 'skill':
    spawn('float',u,.69,{text:({short:'气未满',ready:'绝技就绪',miss:'落空',skill:u.skill})[name],y:base(u)-315,col:'#ffedba'});break;
  case 'cinema':fx.length=0;play(u.id?'thunder':'dragon');break;
  case 'impact':rumble=21;flash=.55;play('heavy');break;
  case 'end':finish();break
 }
}
function pose(u){
 const t=u.t;
 switch(u.mode){
  case 'walk':return (Math.floor(u.walk)%2)+1;
  case 'dash':return 2;
  case 'attack':return t<(u.chain===3?.16:.095)?u.chain===2?6:3:u.chain===2?5:4;
  case 'special':return t<.19?3:u.kind==='launch'?5:4;
  case 'windup':return t<.36?3:5;
  case 'pursue':return t<.2?8:4;
  case 'block':return 6;
  case 'fall':case 'hurt':return 7;
  default:return 0
 }
}
function fighter(u,home){
 const p=pose(u),dir=u.face*(u.id===1?-1:1);
 const img=art[inkPacks[u.id]],scale=inkMode?(home?1.077:.87+u.y*.00084):(home?435/Forge.height(u.id):.96+u.y*.00074);
 const feet=home?609:base(u);
 const bob=p===0?Math.sin(tick*2.9+u.i*2.3)*2.3:u.mode==='walk'?-Math.abs(Math.sin(u.walk*3.14))*9:0;
 let drawn=false;function draw(x,y){
  if(!inkMode||!img||!img.naturalWidth||!atlas[u.id]){
   c.save();c.translate(x,y);c.scale(u.face,1);
   if(u.mode==='fall'&&u.t>.075){
    let q=clamp((u.t-.075)*5,0,1);
    c.translate(0,-133*scale);c.rotate(-q*1.47);c.translate(0,133*scale)
   }
   Forge.draw(c,home?{...u,show:true}:u,0,0,scale,home?.64:.975,tick,drawn);drawn=true;
   c.restore();return
  }
  const [sx,sy,w,h,ax,ay]=atlas[u.id][p];
  c.save();c.translate(x,y);c.scale(dir*scale,scale);
  if(u.mode==='fall'&&u.t>.075){
   let rot=clamp((u.t-.075)*5,0,1);
   c.translate(0,-133);c.rotate((u.id?1:-1)*rot*1.4);c.translate(0,133)
  }else if(u.mode==='hurt')c.rotate((u.id?1:-1)*.04);
  c.drawImage(img,sx,sy,w,h,sx-ax,sy-ay,w,h);c.restore()
 }
 if(u.mode==='dash'||u.mode==='windup'){
   for(let i=2;i>0;i-=2){c.save();c.globalAlpha=.38-i*.095;draw(u.x-(u.mode==='dash'?u.dx:u.face)*i*47,feet-u.h);c.restore()}
 }
 let drop=u.mode==='fall'?clamp((u.t-.07)*5,0,1)*88:0;
 if(u.flash>.03)c.filter='brightness(1.8)';
 draw(u.x,feet-u.h+bob+drop);c.filter='none';
 if(u.burn>0){c.save();c.globalCompositeOperation='lighter';for(let j=0;j<7;j++){let q=(tick*2+j*.31)%1;glow(u.x+54*Math.sin(j*2),feet-u.h-q*160,40,'#ff54157c','#ff5f0000')}c.restore()}
 if(u.mode==='block'||u.mode==='special'&&u.kind==='counter'){
  c.save();c.translate(u.x+u.face*84,feet-109);c.scale(u.face,1);
  c.shadowColor=color(u);c.shadowBlur=16;ellipse(0,0,39,111,'#53c1ff3b',color(u),3);
  c.beginPath();c.ellipse(0,0,55,116,0,-1.35,1.35);c.lineWidth=5;c.strokeStyle='#d8fff8';c.stroke();c.restore()
 }
 if(u.mode==='windup'||u.qi===100){
   c.save();c.globalCompositeOperation='lighter';
   for(let i=0;i<16;i++){
    let a=i*40+tick*2,t=(tick*1.45+i*.27)%1;
    c.globalAlpha=Math.sin(t*Math.PI)*.78;
    let X=u.x+Math.sin(a)*94,Y=feet-t*226-u.h;
    streak(X,Y,X+2,Y-13,1.8,color(u))
   }c.restore()
 }
}
function shadow(u,home){
 const y=home?609:base(u),x=u.x,w=home?144:111,clr=u.i?'#ff955d':'#69ffe7';
 c.save();c.translate(x,y);c.scale(1,.215);
 let grad=c.createRadialGradient(0,0,1,0,0,w*1.25);
 grad.addColorStop(0,'#02071cdb');grad.addColorStop(.56,'#03051b88');grad.addColorStop(1,'#05061f00');
 ellipse(0,0,w*1.25,w*1.25,grad);
 c.shadowBlur=0;
 ellipse(0,0,w,w,null,clr+'aa',2);
 if(home||u.qi===100){
   for(let i=0;i<3;i++){
    c.beginPath();c.arc(0,0,w+9,i*TAU/3+tick*.55,i*TAU/3+tick*.55+1.65);c.strokeStyle=clr;c.lineWidth=4;c.stroke()
   }
 }c.restore()
}
function effects(dt){
 for(let i=fx.length-1;i>=0;i--){
  let f=fx[i];f.age+=dt;
  if(f.age>f.life){fx.splice(i,1);continue}
  let t=f.age/f.life,a=f.age;
  c.save();c.globalAlpha=Math.min(1,2.5*(1-t));c.translate(f.x,f.y);
  switch(f.type){
   case 'spark':
    c.translate(a*f.vx,a*f.vy+400*a*a);c.globalCompositeOperation='lighter';
    streak(0,0,f.vx*.052*(1-t),f.vy*.052*(1-t),3*(1-t),f.col);break;
   case 'dust':ellipse(0,0,20+133*t,6+19*t,null,'#eafaff9a',3);break;
   case 'float':label(f.text,0,-68*t,f.text.startsWith('−')?38:29,f.col);break;
   case 'banner':c.setTransform(1,0,0,1,0,0);label(f.text,720,237,34,'#ffe3a3');break;
   case 'sweep':{
    const vert=f.kind==='launch'||f.kind==='air';
    c.globalCompositeOperation='lighter';c.scale(f.dir,vert?(f.kind==='launch'?-1:1):f.sign*.55);
    c.translate(35,0);c.rotate(-.44+t*1.12);
    let scale=1+t*.15;
    c.scale(scale,scale*.78);
    for(let j=0;j<3;j++){
     c.save();c.rotate(j*-.12);
     let r=237-j*19;c.beginPath();c.moveTo(-90,-119);
     c.bezierCurveTo(r*.87,-207,r*1.87,48,-112,127);
     c.bezierCurveTo(r*1.64,35,r*.86,-170,-90,-119);
     c.fillStyle=j===0?'#dbfff5':f.col+(j===1?'c0':'62');c.fill();c.restore()
    }break
   }
  }
  c.restore()
 }
}
function snow(near){
 c.save();
 for(let i=near?112:0;i<(near?flakes.length:112);i++){
  let [x,y,z]=flakes[i],m=near?1.8:1;
  x=((x+tick*(18*z+8)*m+Math.sin(tick+z*67)*17+42)%1490)-26;y=(y+tick*(z*39+27)*m)%842-14;
  c.globalAlpha=(.26+.56*z)*(near?.74:1);ellipse(x,y,(.8+z*1.7)*m,(.8+z*1.7)*m,'white')
 }c.restore()
}
function paint(game,phase,dt){
 tick+=dt;
 let home=phase==='home', [p,b]=game.units;
 const zoom=home?1:1+clamp((730-Math.abs(p.x-b.x))*.00052,0,.29);
 cam.zoom=mix(cam.zoom,zoom,Math.min(1,dt*5.7));
 const edge=720/cam.zoom;
 cam.x=mix(cam.x,clamp((p.x+b.x)*.5,edge,1440-edge),Math.min(1,dt*9));
 cam.x=clamp(cam.x,edge,1440-edge);cam.y=mix(cam.y,home?405:clamp(439+(p.y+b.y)*.25-(p.h+b.h)*.2,405/cam.zoom,810-405/cam.zoom),Math.min(1,dt*7));
 cam.y=clamp(cam.y,405/cam.zoom,810-405/cam.zoom);
 c.save();c.translate(720+(Math.random()-.5)*rumble,405+(Math.random()-.5)*rumble);
 c.scale(cam.zoom,cam.zoom);c.translate(-cam.x,-cam.y);rumble*=Math.exp(-12*dt);
 c.drawImage(art.court,-5,-5,1450,820);
 c.fillStyle=home?'#00072533':'#040b2327';c.fillRect(-5,-5,1450,820);
 snow(false);
 for(let u of game.units)shadow(u,home);
 let order=game.units.slice().sort((a,b)=>a.y-b.y+(a.mode==='attack'?20:0)-(b.mode==='attack'?20:0));
 for(let u of order)fighter(u,home);
 for(let o of game.bullets){
  c.save();c.translate(o.x,base(o)-131);c.scale(o.dir,1);c.globalCompositeOperation='lighter';
  const hue=o.kind==='fire'?'#ff6a18':color(o.owner);
  if(o.kind==='spread'||o.kind==='bolt'){
    c.rotate(Math.atan2(o.vy||0,o.speed));glow(0,0,55,hue+'cc',hue+'00');
    streak(-99,0,9,0,7,hue);streak(-93,0,12,0,2,'#ffffff');
    for(let d of [-1,1])streak(17,0,-15,11*d,4,'#ffe49f');
    c.restore();continue
  }
  for(let i=0;i<7;i++)glow(-i*18,0,72-i*6,hue+'86',hue+'00');
  c.rotate(tick*13);ellipse(0,0,23,23,'#d1ffff','#fff',4);
  for(let i=0;i<3;i++){c.rotate(TAU/3);ellipse(0,0,44,21,null,hue,3)}c.restore()
 }
 effects(dt);c.restore();
 snow(true);
 let v=c.createLinearGradient(0,0,0,810);
 v.addColorStop(0,'#010718cb');v.addColorStop(.22,'#07153800');v.addColorStop(.68,'#00091b00');v.addColorStop(1,home?'#030b25dc':'#030b2558');
 c.fillStyle=v;c.fillRect(0,0,1440,810);
 if(flash>.005){c.fillStyle='rgba(206,255,248,'+flash+')';c.fillRect(0,0,1440,810);flash*=Math.exp(-8*dt)}
 bars(game);
 for(let u of game.units)if(u.comboTime>0&&u.combo>1){
  let x=u.i?1320:120;c.save();c.globalAlpha=Math.min(1,u.comboTime*3);
  label(u.combo+' 连击',x,201,46,'#ffe89b');label('伤害 '+u.damage,x,246,25);c.restore()
 }
 if(game.cine)drawUltimate(c,game.cine,art)
 
}
