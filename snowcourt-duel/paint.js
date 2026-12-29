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
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
 heroCrop(c,id,x,y,w,h,.395,.218);c.restore()
}
const art={}, fx=[], flakes=Array.from({length:142},()=>[Math.random()*1440,Math.random()*810,Math.random()]);
const cv=document.querySelector('#arena'),c=cv.getContext('2d',{alpha:false,willReadFrequently:false});
// Keep gameplay and hit testing in 1440 × 810 world units. Scale the backing
// store in integral 16:9 steps, even on portrait devices with rotated controls.
let density=1;
function displaySize(){
 if(typeof window==='undefined'||!window.innerWidth)return;
 const w=Math.max(innerWidth,innerHeight),h=Math.min(innerWidth,innerHeight);
 const px=Math.min(w,h*16/9)*(window.devicePixelRatio||1);
 const n=Math.max(90,Math.min(135,Math.ceil(px/16)));
 if(cv.width===n*16&&cv.height===n*9&&density===n/90)return;
 cv.width=n*16;cv.height=n*9;density=n/90;
 c.setTransform(density,0,0,density,0,0);
 c.imageSmoothingQuality='high';
}
displaySize();
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('resize',displaySize);
let stageArt;
function stage(){
 if(stageArt)return stageArt;
 const far=document.createElement('canvas'),flat=document.createElement('canvas');
 flat.width=1440;flat.height=810;far.width=520;far.height=293;
 const deep=far.getContext('2d'),floor=flat.getContext('2d');
 // Resolve the architecture at a distance and feather the focus to the ground.
 deep.imageSmoothingQuality='high';deep.drawImage(art.court,0,0,520,293);
 floor.drawImage(art.court,0,0,1440,810);
 const layer=document.createElement('canvas');layer.width=1440;layer.height=540;
 const lens=layer.getContext('2d');lens.drawImage(far,0,0,1440,810);
 lens.globalCompositeOperation='destination-in';
 const mask=lens.createLinearGradient(0,305,0,515);
 mask.addColorStop(0,'#000f');mask.addColorStop(.5,'#000d');mask.addColorStop(1,'#0000');
 lens.fillStyle=mask;lens.fillRect(0,0,1440,540);floor.drawImage(layer,0,0);
 const grade=floor.createLinearGradient(0,0,0,810);
 for(const [at,v] of [[0,'#06173249'],[.38,'#0c193c46'],[.55,'#19345549'],[.695,'#071c421b'],[1,'#050f2b31']])grade.addColorStop(at,v);
 floor.fillStyle=grade;floor.fillRect(0,0,1440,810);
 const mist=floor.createLinearGradient(0,348,0,518);
 mist.addColorStop(0,'#76aeff00');mist.addColorStop(.62,'#a0cfff32');mist.addColorStop(1,'#8cbfff00');
 floor.fillStyle=mist;floor.fillRect(0,348,1440,170);
 return stageArt=flat
}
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
function modelScale(u){return 1.045+u.y*.00061}
function contactHeight(u){return inkMode?135:Forge.stature(u.id)*.535*modelScale(u)}
function spawn(type,u,life,props={}){
 fx.push({type,id:u.id,x:u.x,y:base(u)-u.h-contactHeight(u),dir:u.face,col:color(u),age:0,life,...props})
}
function onEvent(name,u,arg){
 const play=k=>FX.play(k,u,arg);
 switch(name){
  case 'slash':{
    const kind=u.mode==='special'?u.kind:arg;
    const heavy=kind!=='cut'&&kind!=='flurry';
    spawn('strike',u,heavy?.39:.255,{kind,isSkill:u.mode==='special',reach:u.reach,sign:(kind==='flurry'?u.pulses:u.chain)===2?-1:1});
    if(kind==='crush'||kind==='air'){
      spawn('debris',u,.57,{r:kind==='crush'?173:103,x:u.x+u.face*(u.reach-36),y:base(u)})
    }
    play('swing');break
  }
  case 'dash':case 'rise':spawn('dust',u,.35,{y:base(u)});if(name==='dash')play(name);break;
  case 'cast':spawn('cast',u,.34,{x:u.x+u.face*105});play('cast');break;
  case 'warn':spawn('banner',u,.53,{side:u.i,text:u.i!==(g.local||0)?'绝技来袭  ·  格挡或闪避':u.ult});play('warn');break;
  case 'guard':
    spawn('float',u,.66,{text:arg?'精准格挡':'格挡',y:base(u)-u.h-contactHeight(u)-72,x:u.x+u.face*87});
    spawn('impact',u,.37,{guard:true,force:arg?1:.7,x:u.x+u.face*91});
    play('guard');break;
  case 'hit':{
    const a=g.units[1-u.i],isUlt=arg.kind==='ult',small=arg.dmg<12;
    const force=small?.3:isUlt?2:arg.kind==='cut'?.7:arg.kind==='orb'?.97:1.08;
    rumble=small?2:arg.kind==='cut'?6:12;
    spawn('impact',u,isUlt?.71:small?.23:.414,{force,id:a.id,isSkill:!small&&(a.mode==='special'||arg.kind==='orb')});
    if(isUlt)spawn('debris',u,.76,{r:323,y:base(u),id:a.id});
    // Stagger successive damage numbers so all three slashes stay readable.
    for(const f of fx)if(f.power&&f.side===u.i){
      f.y-=35;f.x-=u.face*27
    }
    spawn('float',u,.62,{text:'−'+arg.dmg,y:base(u)-u.h-contactHeight(u)-96,x:u.x-u.face*129,col:'#ffeb9e',power:force,side:u.i});
    play(rumble>8?'heavy':'hit');break
  }
  case 'skill':
    spawn('banner',u,.82,{side:u.i,text:u.skill,skill:true});play(name);break;
  case 'ready':case 'short':case 'miss':
    if(name==='ready')play(name);
    spawn('float',u,.69,{text:({short:'气未满',ready:'绝技就绪',miss:'落空'})[name],y:base(u)-315,x:u.x-u.face*33,col:'#ffedba'});break;
  case 'cinema':fx.length=0;play(u.id?'thunder':'dragon');break;
  case 'impact':rumble=21;flash=.3;play('heavy');break;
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
function fighter(u,home,spacing){
 const p=pose(u),dir=u.face*(u.id===1?-1:1);
 const img=art[inkPacks[u.id]],scale=inkMode?(home?1.077:.87+u.y*.00084):(home?435/Forge.height(u.id):modelScale(u));
 const feet=home?609:base(u),pivot=Forge.stature(u.id)*.459;
 const stand=inkMode||u.hp<=0?1:clamp(((u.len||.76)-u.t)/.165,0,1);
 const bob=!inkMode?0:p===0?Math.sin(tick*2.9+u.i*2.3)*2.3:u.mode==='walk'?-Math.abs(Math.sin(u.walk*3.14))*9:0;
 let drawn=false;function draw(x,y){
  if(!inkMode||!img||!img.naturalWidth||!atlas[u.id]){
   c.save();c.translate(x,y);c.scale(u.face,1);
   if(u.mode==='fall'&&u.t>.075){
    let q=clamp((u.t-.075)*5,0,1)*stand;
    c.translate(0,-pivot*scale);c.rotate(-q*1.47);c.translate(0,pivot*scale)
   }
   Forge.draw(c,home?{...u,show:true}:u,0,0,scale,home?.64:.937,tick,drawn,spacing);drawn=true;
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
 let drop=u.mode==='fall'?clamp((u.t-.07)*5,0,1)*(inkMode?88:(pivot-29)*scale)*stand:0;
 if(u.flash>.03)c.filter='brightness(1.14)';
 draw(u.x,feet-u.h+bob+drop);c.filter='none';
 if(u.burn>0){c.save();c.globalCompositeOperation='lighter';for(let j=0;j<7;j++){let q=(tick*2+j*.31)%1;glow(u.x+54*Math.sin(j*2),feet-u.h-q*160,40,'#ff54157c','#ff5f0000')}c.restore()}
 if(u.mode==='block'||u.mode==='special'&&u.kind==='counter')BattleFX.shield(u);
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
 const y=home?609:base(u),x=u.x,w=home?144:128,clr=u.i?'#ff955d':'#69ffe7';
 c.save();c.translate(x,y);
 if(!inkMode&&!home){
   c.globalAlpha=Math.max(.27,1-u.h/178);
   c.save();c.transform(1,.026,-.53,.163,0,0);
   const pool=c.createRadialGradient(0,0,2,0,0,176);
   pool.addColorStop(0,'#060c24e3');pool.addColorStop(.47,'#06122e89');pool.addColorStop(1,'#14244400');
   ellipse(0,0,176,176,pool);c.restore()
 }
 c.scale(1,.215);
 let grad=c.createRadialGradient(0,0,1,0,0,w*1.25);
 grad.addColorStop(0,'#02071cdb');grad.addColorStop(.56,'#03051b88');grad.addColorStop(1,'#05061f00');
 ellipse(0,0,w*1.25,w*1.25,grad);
 c.shadowBlur=0;
 if(home||inkMode)ellipse(0,0,w,w,null,clr+'aa',2);
 if(home||u.qi===100){
   for(let i=0;i<3;i++){
    c.beginPath();c.arc(0,0,w+9,i*TAU/3+tick*.55,i*TAU/3+tick*.55+1.65);c.strokeStyle=clr;c.lineWidth=4;c.stroke()
   }
 }c.restore()
}
function effects(dt){
 // Keep the hit frame visible even when a slow device catches up several ticks at once.
 for(let i=fx.length-1;i>=0;i--){
   const f=fx[i];
   f.age+=f.age?dt:Math.min(dt,.046);
   if(f.age>=f.life)fx.splice(i,1)
 }
 // Text is always composed above particles and kept clear of the health bar.
 for(let layer=0;layer<3;layer++)for(const f of fx){
   const type=f.type;
   const z=type==='float'||type==='banner'?2:type==='impact'?1:0;
   if(layer!==z)continue;
   const t=f.age/f.life;
   c.save();c.globalAlpha=Math.min(1,2.35*(1-t));
   if(type==='banner'){
     // Stay with the casting player's HUD, clear of the pause button and ping.
     const size=f.text.length>6?30:36,w=Math.max(138,52+f.text.length*size/2);
     const slide=(f.side?1:-1)*23*Math.max(0,1-t*5)**2;
     c.setTransform(density,0,0,density,0,0);c.translate((f.side?1050:390)+slide,150);
     const tint=f.skill?(f.side?'#ff9872':'#6aeadf'):'#ffca69';
     const ribbon=c.createLinearGradient(-w,0,w,0);
     ribbon.addColorStop(0,'#03062100');ribbon.addColorStop(.3,'#060e21dc');
     ribbon.addColorStop(.7,'#060e21dc');ribbon.addColorStop(1,'#03062100');
     c.fillStyle=ribbon;c.fillRect(-w,-24,2*w,54);
     for(const d of [-1,1]){
       const x=d*(w-32);
       streak(x,1,d*(w+9),1,1.6,tint);
       c.save();c.translate(x,1);c.rotate(Math.PI/4);c.fillStyle=tint;c.fillRect(-4,-4,8,8);c.restore()
     }
     label(f.text,0,0,size,f.skill?'#fff0ca':'#ffd188')
   }else if(type==='float'){
     const middle=Math.abs(f.x-cam.x)*cam.zoom<148;
     let y=Math.max(f.y-58*t,cam.y-(middle?114:210)/cam.zoom);
     const safe=(720-(f.power?77:105))/cam.zoom;
     c.translate(clamp(f.x,cam.x-safe,cam.x+safe),y);
     if(f.power){
       const size=(f.power>1.5?54:f.power>1?43:f.power<.5?26:34)*(1+.19*Math.sin(Math.PI*Math.min(1,3*t)));
       c.transform(.89,-.035,-.15,.89,0,0);
       label(f.text,0,0,size,f.power>1?'#ffd594':'#fff2c3','#3e1014')
     }else label(f.text,0,0,27,f.col)
   }else{
     c.translate(f.x,f.y);BattleFX.effect(f,t)
   }
   c.restore()
 }
}
function snow(near){
 c.save();
 for(let i=near?112:0;i<(near?flakes.length:112);i++){
  let [x,y,z]=flakes[i],m=near?1.8:1;
  x=((x+tick*(18*z+8)*m+Math.sin(tick+z*67)*17+42)%1490)-26;y=(y+tick*(z*39+27)*m)%842-14;
  c.globalAlpha=(.18+.6*z)*(near?.57:1);ellipse(x,y,(.44+z*1.55)*m,(.68+z*1.65)*m,'#d7edff')
 }c.restore()
}
// The default duel has bespoke title art. Any change of lineup returns
// to the live 3D preview of the selected pair.
function opening(){
 c.drawImage(art.storm,0,0,1440,810);
 let grad=c.createLinearGradient(0,499,0,810);
 grad.addColorStop(0,'#05071200');grad.addColorStop(.6,'#04081984');grad.addColorStop(1,'#02030dcf');
 c.fillStyle=grad;c.fillRect(0,499,1440,311);
 c.save();c.globalCompositeOperation='lighter';
 for(let i=0;i<80;i++){
   const [x,y,z]=flakes[i];
   const t=(tick*(.04+.06*z)+y/843)%1,warm=i%2,X=(warm?930+x*.39:516-x*.39)+(warm?-1:1)*(113*t+16*Math.sin(t*4+i)),Y=807-712*t;
   c.globalAlpha=Math.sin(t*Math.PI)*.86;
   const r=.64+z*1.25,core=warm?'#ffba67':'#a9e8ff';
   if(i%3===0)glow(X,Y,r*9,warm?'#ff530856':'#2675ed77','#00000000');
   if(i%4===1)streak(X,Y,X+(warm?-1:1)*r*4,Y-r*6,r,core);
   else ellipse(X,Y,r,r*.87,core)
 }
 c.globalAlpha=.22+.07*Math.sin(tick*2);glow(720,300,234,'#745031','#25150700');
 c.restore();
}

function paint(game,phase,dt){
 tick+=dt;
 let home=phase==='home', [p,b]=game.units;
 if(home&&art.storm&&!inkMode){
   if(p.id===2&&b.id===36)opening();
   else duelPortraits(p,b,true);
   return
 }
 const gap=Math.abs(p.x-b.x),height=Math.abs(p.y-b.y)+Math.max(p.h,b.h);
 const zoom=home?1:inkMode?1+clamp((730-gap)*.00058,0,.305):
     1+clamp((1050-gap)*.000585,0,Math.max(.066,.473-height*.00176));
 cam.zoom=mix(cam.zoom,zoom,Math.min(1,dt*5.7));
 const edge=720/cam.zoom;
 cam.x=mix(cam.x,clamp((p.x+b.x)*.5,edge,1440-edge),Math.min(1,dt*9));
 cam.x=clamp(cam.x,edge,1440-edge);cam.y=mix(cam.y,home?405:clamp((inkMode?411:378)+(p.y+b.y)*.397-(p.h+b.h)*.39,405/cam.zoom,810-405/cam.zoom),Math.min(1,dt*7));
 cam.y=clamp(cam.y,405/cam.zoom,810-405/cam.zoom);
 c.save();c.translate(720+(Math.random()-.5)*rumble,405+(Math.random()-.5)*rumble);
 c.scale(cam.zoom,cam.zoom);c.translate(-cam.x,-cam.y);rumble*=Math.exp(-12*dt);
 c.drawImage(home?art.court:stage(),-5,-5,1450,820);
 c.fillStyle=home?'#00072533':'#03092125';c.fillRect(-5,-5,1450,820);
 if(!home){
   const power=Math.max(...game.units.map(u=>u.mode==='windup'?.39:u.mode==='special'?.19:0),rumble*.012);
   if(power>.01){c.fillStyle='rgba(3,5,27,'+power+')';c.fillRect(-5,-5,1450,820)}
 }
 snow(false);
 for(let u of game.units)shadow(u,home);
 // The active weapon hand leads the exchange on the same depth lane.
 const priority=u=>u.y+(['attack','special','pursue'].includes(u.mode)?31:u.mode==='hurt'?-14:0);
 let order=game.units.slice().sort((a,b)=>priority(a)-priority(b));
 if(!home)for(let u of order)BattleFX.field(u);
 const spacing=home?0:Math.round(12*clamp((253-gap)/119,0,1)*clamp((98-height)/59,0,1))/12;
 for(let u of order)fighter(u,home,spacing);
 for(let o of game.bullets)BattleFX.projectile(o);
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

// The line-up reveal uses the same portrait landmarks as the model textures.
// Its wipe is entirely visual. Network time and the simulation don't wait on it.
function duelPortraits(left,right,home,remaining=1){
 c.save();const alpha=home?1:clamp((remaining-.35)/.29,0,1);
 c.globalAlpha=alpha;
 c.fillStyle='#040817';c.fillRect(0,0,1440,810);
 for(const [i,u] of [left,right].entries()){
   const cool=!i,col=cool?'#5bcfff':'#ff8051',d=i?-1:1;
   const cx=i?1115:325;
   c.save();c.beginPath();c.moveTo(i?1440:0,0);c.lineTo(810,0);c.lineTo(630,810);c.lineTo(i?1440:0,810);c.closePath();c.clip();
   heroCrop(c,u.id,cx-482,0,964,810,.409,.215);
   const shade=c.createLinearGradient(0,0,0,810);
   shade.addColorStop(0,'#0207128a');shade.addColorStop(.22,'#01050d00');shade.addColorStop(.55,'#03050f0f');shade.addColorStop(1,'#03091af5');
   c.fillStyle=shade;c.fillRect(0,0,1440,810);
   const ink=c.createLinearGradient(720-d*260,0,720+d*40,0);
   ink.addColorStop(0,'#03091a00');ink.addColorStop(1,'#03091ae8');c.fillStyle=ink;c.fillRect(0,0,1440,810);
   c.globalCompositeOperation='lighter';
   glow(cx-d*399,382,363,col+'5f',col+'00');
   glow(720+d*16,225,350,col+'46',col+'00');
   for(let k=0;k<54;k++){
     const [x,y,z]=flakes[k+56*i],q=(y/868+tick*(.09+.17*z))%1;
     const X=cx+d*((k%2?1:-1)*(175+x*.17)-q*106),Y=805-q*810;
     c.globalAlpha=alpha*Math.sin(q*Math.PI);
     if(k%4===0)glow(X,Y,14,col+'86',col+'00');
     streak(X,Y,X-d*(1+z*4),Y-z*12,1+z,col)
   }c.restore();
   const y=home?537:624;
   label(u.name,cx,y,62,'#fff1c5');
   for(let e of [-1,1])streak(cx+e*114,y,cx+e*196,y,1.6,col);
   if(!home)label(u.weapon,cx,y+65,32,col)
 }
 streak(810,0,630,810,3,'#e4bf82');streak(802,0,622,810,1,'#e4bf8277');
 if(!home){
   c.translate(720,404);c.rotate(Math.PI/4);
   c.fillStyle='#050a19ed';c.fillRect(-80,-80,160,160);c.strokeStyle='#ffdb84';c.lineWidth=2;
   for(const v of [73,82])c.strokeRect(-v,-v,v*2,v*2);
   c.rotate(-Math.PI/4);glow(0,0,102,'#de912944','#ffaf2400');
   if(!room)label('战',0,1,96,'#fff0b8')
 }
 c.restore()
}
