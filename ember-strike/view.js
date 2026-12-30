(()=>{
'use strict';
const {round:R,sin,cos,PI}=Math, bg=new Image();
bg.src='stages.webp';
const canvas=document.querySelector('#screen'),c=canvas.getContext('2d',{alpha:false});
const ink='#09142b',snow='#fffde1';
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(R(x),R(y),R(w),R(h))}
function dot(x,y,r,col){
 r=R(r);for(let i=-r;i<=r;i++){let w=R(Math.sqrt(Math.max(0,r*r-i*i)));box(x-w,y+i,w*2+1,1,col)}
}
function ray(x,y,dx,dy,len,width,color){
 c.beginPath();c.strokeStyle=color;c.lineWidth=width;c.moveTo(R(x),R(y));c.lineTo(R(x-len*dx),R(y-len*dy));c.stroke();
}
function caption(t,x,y,col=snow,font='bold 10px monospace'){
 c.font=font;c.lineWidth=3;c.strokeStyle=ink;c.fillStyle=col;c.textAlign='center';c.strokeText(t,R(x),R(y));c.fillText(t,R(x),R(y))
}
const letters={S:[15,16,16,14,1,1,30],M:[17,27,31,21,17,17,17],R:[30,17,17,30,20,18,17],B:[30,17,17,30,17,17,30],H:[0,4,4,31,4,4,0],L:[16,16,16,16,16,16,31]};
const kits={R:'#ff6d22',S:'#ffb90a',L:'#09e9f5',B:'#9da2ff',H:'#43fc82'};
function item(a,t){
 let x=a.x,y=R(a.y+sin(t*4+a.x)*2),col=kits[a.k];
 c.globalAlpha=.32;dot(x,y,13+sin(t*5),col);c.globalAlpha=1;
 box(x-9,y-7,19,15,ink);box(x-7,y-9,15,19,ink);
 box(x-7,y-7,15,15,col);box(x-5,y-8,11,1,snow);box(x-8,y-5,1,11,col);box(x+8,y-5,1,11,col);
 box(x-5,y-5,11,11,ink);
 for(let j=0;j<7;j++)for(let i=0;i<5;i++)if(letters[a.k][j]&(16>>i))box(x-3+i*1.25,y-3+j,2,1,a.k==='H'?col:snow);
 const z=R(t*6+a.x)%8;
 if(z<4){box(x+7-z,y-10,1+z*2,1,snow);box(x+7,y-10-z,1,1+z*2,snow)}
}
function blast(b){
 let t=b.t/.42;
 for(let i=0;i<6;i++){
  let a=i*2.4, d=(7+i)*b.s*t, x=b.x+cos(a)*d, y=b.y+sin(a)*d-t*10,r=b.s*(.7+.3*sin(i*6.2))*Math.max(0,(1-t)*18);
  dot(x,y,r+1,t<.61?'#91222b':'#343444');dot(x,y,r,t<.55?'#ff6a17':'#6f6571');
  if(t<.7)dot(x,y-1,.75*r,t<.45?'#ffd32b':'#e86d25');
  if(t<.4)dot(x,y-1,.52*r,'#fffed5')
 }
}
function shadow(x,y,w){c.globalAlpha=.32;box(x-w/2,y-1,w,3,ink);box(x-w*.35,y-2,w*.7,1,ink);c.globalAlpha=1}
function effect(e){
 const {x,y,t,vertical:v,span:r}=e,charging=t>0;
 c.globalAlpha=charging?.2+.13*sin(t*40):.76;
 if(v)box(x-r,0,2*r,208,'#ff1e30');else box(x-900,y-r,900,2*r,'#ff1e30');
 c.globalAlpha=1;
 if(charging){
  if(v){box(x,0,1,208,'#ff222a');caption('!',x,80,'#ffec1c','1000 17px sans-serif')}
  else {box(x-900,y,900,1,'#ff3624');caption('!',x-112,y-10,'#ffe025','1000 16px sans-serif')}
 }else{
  let s=r*(.78+.2*sin(t*189));
  if(v)box(x-s,0,2*s,208,'#fff9a4');else box(x-900,y-s,900,2*s,'#ffffb9');
 }
}
function render(g,reduce){
 const {W,time:t,level:l,p}=g,cam=R(g.cam);
 if(canvas.width!==W){canvas.width=W;canvas.height=270}
 c.imageSmoothingEnabled=false;
 const jitter=g.shake&&!reduce?g.shake*10:0;
 c.save();c.translate(R((Math.random()-.5)*2*jitter),R((Math.random()-.5)*2*jitter));
 if(bg.naturalWidth){
  const top=[0,0,343,685][l],sw=Math.max(1,Math.floor((W+10)*1.23)),offset=R((1536-sw)*(.08+.9*cam/g.end));
  c.drawImage(bg,offset,top,sw,336,-5,-4,W+10,233);
  c.drawImage(bg,offset,top+300,sw,36,-5,229,W+10,48)
 }else box(-5,-5,W+10,280,['','#2798f0','#fb9474','#382949'][l]);
 c.globalAlpha=l===1?.105:.065;box(-5,-5,W+10,278,l===1?'#bef1f5':'#7775ae');c.globalAlpha=1;
 if(l===1){
  for(let i=0;i<8;i++){
   const x=(54+i*36+R(t*11)-R(cam*.32)+W*4)%(W+75)-45,y=R(37+sin(i*76)*9+sin(t*2+i)*3);
   box(x,y,1,1,'#14456d');let h=R(sin(t*6+i));box(x-2,y+h,2,1,'#16466a');box(x+1,y+h,2,1,'#16466a')
  }
 }else{
  for(let i=0;i<42;i++){
   let x=R((i*107+sin(i*t*.04)*12+t*7-cam*.68+W*8)%W), y=R(239-(i*77+t*(8+i%13))%214);
   box(x,y,1,1,i%3?'#ff9341':'#fffca4')
  }
 }
 drawTerrain(c,l,cam,W,270,g.platforms,t);
 c.translate(-cam,0);
 for(let a of g.items)if(!a.used&&a.x>cam-15&&a.x<cam+W+15)item(a,t);
 if(!g.boss){
  for(let s of g.platforms)if(s.ground&&s.x+s.w>=cam&&s.x+s.w<cam+W){
   let x=s.x+s.w-20,y=s.y-23;
   box(x-2,y,4,23,ink);box(x-8,y-3,16,15,ink);box(x-6,y-1,12,11,'#ffb117');box(x-1,y,2,5,ink);box(x-1,y+6,2,2,ink)
  }
 }
 for(let e of g.foes){
  if((e.hp<=0&&(!e.big||g.defeated<.76))||e.x<cam-70||e.x>cam+W+70)continue;
  if(e.type!=='drone'&&e.type!=='boss2')shadow(e.x,e.y,e.w);
  drawFoe(c,e.type,e.x,e.y,e.face,e.t+e.index,e.aim,e.act,e.hp<=0?.25+.2*sin(t*22):reduce?0:e.hit*(e.big?3:9));
  if(e.wind&&e.hp>0){
   let x=e.x+e.mx*e.face*cos(e.aim),y=e.y-e.my+(e.big?24:11)*sin(e.aim);
   dot(x,y,3+sin(t*85), '#ff4433');dot(x,y,2,'#fffcbf')
  }
  if(!e.big&&e.max>3&&e.hp<e.max){box(e.x-11,e.y-e.h-7,22,4,ink);box(e.x-10,e.y-e.h-6,20*e.hp/e.max,2,'#ff7251')}
 }
 if(p.ground)shadow(p.x,p.y,25);
 for(let w of g.warnings)effect(w);
 if(p.hp>0){
  if(p.inv>0&&R(t*16)%2===0)c.globalAlpha=.56;
  drawHero(c,p.x,p.y,p.face,p.aim,p.pose,p.anim,p.kick);c.globalAlpha=1;
  let dx=p.face*cos(p.aim),dy=sin(p.aim),x=p.x+dx*24,y=p.y-(p.pose==='crouch'?12:20)+dy*24;
  if(p.kick>.5){
   let k=(p.kick-.5)*2;
   c.save();c.translate(R(x),R(y));c.scale(p.face,1);c.rotate(p.aim);
   box(0,-2,8*k,5,'#ff8100');box(2,-4,3*k,9,'#ffae00');box(0,-1,11*k,3,'#fff975');box(0,0,14*k,1,'#fff');c.restore()
  }
 }
 for(let b of g.shots){
  let v=Math.hypot(b.vx,b.vy),dx=b.vx/v,dy=b.vy/v,y=b.y,x=b.x,laser=b.k==='L';
  ray(x,y,dx,dy,laser?24:8,laser?5:3,laser?'#008bff':'#f36b12');
  ray(x,y,dx,dy,laser?22:7,laser?3:2,laser?'#39ffff':'#ffe22c');
  ray(x,y,dx,dy,laser?20:4,1,'#ffffff');dot(x,y,1,'#fff')
 }
 for(let a of g.booms)blast(a);
 for(let a of g.particles){box(a.x,a.y,Math.max(1,a.size*a.ttl/a.life),a.size,a.color)}
 for(let b of g.hostile){
  dot(b.x,b.y,b.r+1,'#5d1130');dot(b.x,b.y,b.r,'#ff1f36');dot(b.x,b.y,b.r-1,'#ff6b19');dot(b.x,b.y,b.r-2,'#fff7ae')
 }
 for(let a of g.labels)caption(a.text,a.x,a.y,a.c);
 if(g.ring>0){
  c.globalAlpha=g.ring*1.8;
  c.lineWidth=6;c.strokeStyle='#56f7ff';c.beginPath();c.arc(p.x,p.y-16,(.48-g.ring)*970,0,PI*2);c.stroke();c.lineWidth=2;c.strokeStyle='#fff';c.stroke();c.globalAlpha=1
 }
 c.restore();
 if(g.flash>0&&!reduce){c.globalAlpha=g.flash*1.8;box(0,0,W,270,'#ffedd3');c.globalAlpha=1}
}
window.renderBattle=render;
})();
