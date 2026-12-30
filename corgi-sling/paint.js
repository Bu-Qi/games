/* Game art is drawn in world coordinates. All artwork is served locally. */
(() => {
'use strict';
const PI = Math.PI, sin = Math.sin, cos = Math.cos;
const cream='#fffad6', brown='#662d18';
const field=document.querySelector('#field'), g=field.getContext('2d');
const art={};
for(const name of ['land','imp','dog','air']){
  const img=art[name]=new Image();
  img.src=name+'.webp';
}
function picture(name,x,y,w,h){
  const img=art[name];
  if(img.naturalWidth)g.drawImage(img,x,y,w,h);
}
function line(d,col,width){
  g.strokeStyle=col;g.lineWidth=width;
  g.stroke(typeof d==='string'?new Path2D(d):d);
}
function fill(d,col){
  g.fillStyle=col;g.fill(typeof d==='string'?new Path2D(d):d);
}
function oval(x,y,w,h,c,a=0){
  g.beginPath();g.ellipse(x,y,w,h,a,0,PI*2);g.fillStyle=c;g.fill();
}
function box(x,y,w,h,r,c,sc=null,lw=1){
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();
  if(sc){g.strokeStyle=sc;g.lineWidth=lw;g.stroke()}
}
function gradient(x0,y0,x1,y1,...colors) {
  const gr=g.createLinearGradient(x0,y0,x1,y1);
  colors.forEach((c,i)=>gr.addColorStop(i/(colors.length-1),c));return gr;
}
function segment(x,y,x1,y1,col,w){
  g.beginPath();g.moveTo(x,y);g.lineTo(x1,y1);g.strokeStyle=col;g.lineWidth=w;g.stroke();
}
function sparkle(x,y,r,color){
  g.save();g.translate(x,y);g.scale(r,r);
  fill('M0 -1 Q.12 -.1 .86 0 Q.13 .09 0 1 Q-.1 .09 -.86 0 Q-.1 -.12 0 -1',color);
  g.restore();
}
function imp(x,y,a,t,id,live){
  g.save();g.translate(x,y);g.rotate(a);
  const bob=live?sin(t*3.2+id*7.23)*1.8:0;
  oval(0,25,25,4,'#47294c38');
  picture('imp',-41,-34-bob,82,61+bob);
  g.restore();
}
function dog(x,y,a,r=30,flip=false){
  g.save();g.translate(x,y);g.rotate(a);
  g.scale((flip?-1:1)*r/30,r/30);
  picture('dog',-48,-47,81,80);
  g.restore();
}
function nail(x,y){
  oval(x,y+1.4,3.3,3.3,'#fbd179');oval(x,y,3.4,3.4,'#733914');
  oval(x,y-.2,2.15,2.15,'#596880');oval(x-.5,y-1,1.25,.9,'#fff6de');
}
function beam(b){
  const {kind,w,h,hp}=b;
  const glass=kind==='glass';
  if(h>w)g.rotate(PI/2);
  const L=Math.max(w,h),D=Math.min(w,h),x=-L/2,y=-D/2;
  if(glass){
    box(x+.4,y+.4,L-.8,D-.8,3,gradient(0,y,0,-y,'#c7ffff','#62efffc9','#49dff6d9','#10a8ee','#2c7cca'),'#14496a',2.8);
    box(x+3,y+3,L-6,D-6,2,'#baf9ff22','#e4ffff',1.35);
    g.save();g.clip();g.globalAlpha=.65;
    for(let i=x+2;i<-x;i+=62){
      fill('M'+i+' '+(-y)+' l17 -'+D+'h13 l-17 '+D+'Z M'+(i+19)+' '+(-y)+' l17 -'+D+'h4 l-17 '+D+'Z','#fff');
    }
    g.restore();
    segment(x+4,y+3,-x-4,y+3,'#fff',2.2);
    segment(x+4,-y-3,x+7,-y-6,'#2bbadd',1.7);
    segment(-x-4,y+3,-x-7,y+6,'#2bbadd',1.7);
  }else{
    box(x+.3,y+.3,L-.6,D-.6,3.6,gradient(0,y,0,-y,'#ffde7c','#ffb743','#ee8a27','#c15d1e'),brown,3.1);
    segment(x+3,y+2.9,-x-3,y+2.9,'#ffe391',2.6);
    segment(x+4,-y-3,-x-4,-y-3,'#a54816',2.3);
    for(let i=0;i<L/49;i++){
      let mx=x+16+i*48;
      if(mx>-x-25)break;
      g.save();g.translate(mx,(i%2===0?-2:3));g.scale(.82,1);
      line('M0 1 C12 1 18 -5 35 -3 Q43 -1 49 -2','#c3722585',1.75);
      line('M10 5 Q30 -2 38 2','#ffcd62b0',1.8);
      if(i%3===1)oval(27,-.6,4.2,1.3,'#ba5017a8',-.07);
      g.restore();
    }
    for(const px of [x+9,-x-9])nail(px,0);
  }
  if(hp<98){
    line('M0 '+y+'l-6 8 10 4-9 5 3 6',glass?'#0f638c':brown,2);
    if(hp<50)line('M3 0l9 -4 6 -7',glass?'#0f638c':brown,1.5);
  }
}
function crate({w,h,kind,hp}){
  g.scale(w/64,h/64);const boom=kind==='tnt';
  box(-31,-31,62,62,5,boom?'#f94323':'#b95d28',brown,3);
  for(let i=-15;i<=15;i+=15)segment(i,-25,i,25,boom?'#b5211d':'#823811',2);
  for(const s of [-1,1]){
    segment(s*24,-23,-s*24,23,brown,12);
    segment(s*24,-23,-s*24,23,boom?'#fc7b43':'#f6a040',7);
    segment(s*23,-25,-s*25,22,boom?'#ffb865':'#ffd278',2);
  }
  box(-27,-27,54,54,3,'#0000',boom?'#ec2a1a':'#f4a140',7);
  for(const i of [-25,25])for(const j of [-25,25])nail(i,j);
  if(boom){
    box(-29,-11,58,22,3,'#fff7c8','#bb3616',2);
    g.font='1000 19px Arial,sans-serif';g.textAlign='center';g.fillStyle='#c91f13';g.fillText('TNT',0,7);
  }
  if(hp<90)line('M-30 3L-17 9 -21 14 -13 26 -15 31',brown,2.6);
}
function floor(x,y,w,h){
  // Anchor the grass plane at the physical colliders' top surface.
  picture('land',x,y-h*.267,w,h);
}
function base(){
  g.save();g.translate(0,158);
  oval(-3,0,46,7,'#3e46144a');
  for(const side of [-1,1]){
    g.save();g.scale(side,1);
    for (let i=0;i<4;i++){
      g.save();g.translate(8+5*i,1);g.rotate(.21*i);
      fill('M0 0 Q-5 -9 0 -22 Q9 -18 8 -3Z',i%2?'#1a8c47':'#50ae20');
      fill('M1 -2 Q-4 -9 0 -21 Q5 -14 1 -2','#bcdc25');
      g.restore();
    }g.restore();
  }g.restore();
}
function slingshot(){
  g.save();
  // One contoured fork, smoothly curved and highlighted.
  const shape='M-16 153 Q-11 121 -16 90 C-22 65 -57 67 -64 -7 Q-65 -21 -50 -21 Q-33 -23 -33 -8 C-31 31 -13 44 0 44 C16 44 31 23 32 -9 Q35 -22 50 -21 Q67 -18 63 -3 C59 40 42 58 24 76 Q11 91 16 153 Q1 160 -16 153Z';
  fill(shape,gradient(-66,0,64,0,'#a14315','#e77a29','#ffbd54','#b45a1e','#f4a043','#ffd066','#c66618'));
  line(shape,'#562711',4.8);
  line('M-55 1C-49 57 -17 54 -10 83Q-4 111 -10 146','#ffda81',4.2);
  line('M-45 6Q-41 39 -15 55M-11 59Q2 73 -1 105M0 110Q-2 124 1 135M3 78Q2 68 26 51M55 -4C52 51 9 60 9 96L10 143','#a6451899',2.8);
  line('M40 2 Q36 39 10 49','#ffda81',5);
  for(const s of [-1,1]){
    g.save();g.scale(s,1);g.translate(48,0);g.rotate(.14);
    oval(0,-16,13,4,'#ffe28d');oval(0,-16,8,2,'#c57427');
    for(let j=0;j<3;j++){
      const y=-8+j*7;
      box(-17,y,34,8,3,gradient(-17,y,17,y,'#af1b18','#ff5830','#ff9d5f','#da2516','#941213'),'#6e2014',2);
      segment(-13,y+1.7,-6,y+1.7,'#ffbd84',1.8);
    }g.restore();
  }
  for(let j=0;j<5;j++){
    let y=89+j*8;
    box(-17,y,34,10,4,gradient(-16,0,16,0,'#c36817','#ffe18a','#ffb224','#d4791c'),'#733011',2.2);
    segment(-11,y+2,-2,y+2,'#fff1ac',2);
  }
  oval(0,67,15,15,'#713219');oval(0,67,12.8,12.8,'#ffbc22');
  oval(0,66,11.2,11.2,'#fee78a');oval(0,69,5,4,'#a64e21');
  for(const i of [-1,0,1])oval(i*5.5,62+2*Math.abs(i),2.1,2.5,'#a64e21',i*.4);
  base();g.restore();
}
function rubber(x,y,toX,toY){
  segment(x,y,toX,toY,'#30172c',10.5);
  segment(x,y-1,toX,toY-1,'#8e4034',5.5);
  segment(x,y-2.7,toX,toY-2.7,'#f2ad62',1.6);
}
function launcher(sim,aim,t,stock,compact){
  const {x,y}=sim.origin;
  const loaded=sim.ready && stock>0 && sim.remaining>0;
  const reserve=stock-(loaded?1:0);
  if(reserve>0){
    const gap=Math.min(57,(x-60)/reserve);
    for(let i=0;i<reserve;i++){
      const px=x-62-i*gap, r=compact?Math.min(21,gap*.42):Math.min(22,gap*.42);
      oval(px,-1,r*.97,r*.18,'#32460f55');
      dog(px,-r*1.06-1.6*Math.max(0,sin(t*3.4-i)),sin(t*2.9+i)*.033,r);
    }
  }
  g.save();g.translate(x,y);slingshot();
  const tx=aim?-aim.dx*(compact?110:125):0;
  const ty=aim?-aim.dy*(compact?110:125):loaded?sin(t*3)*2-5:7;
  rubber(48,0,tx,ty+7);
  if(loaded){
    const a=aim?Math.atan2(aim.dy,aim.dx)*.34:sin(t*2.7)*.025;
    dog(tx,ty,a,aim?34:35);
  }
  rubber(-48,0,tx-(loaded?20:0),ty+(loaded?18:7));
  if(loaded){
    line('M'+(tx-28)+' '+(ty+16)+'q11 16 37 16','#452118',9);
    line('M'+(tx-28)+' '+(ty+15)+'q11 16 37 16','#b66630',4);
  }
  g.restore();
}
function arc(path,t,help){
  if(!path)return;
  g.save();let spacing=help?70:49;
  g.shadowColor='#16569e88';g.shadowBlur=3;g.shadowOffsetY=1.4;
  for(let i=1;i<path.length;i++){
    const p=path[i],p0=path[i-1];
    spacing-=Math.hypot(p.x-p0.x,p.y-p0.y);
    if(spacing>0)continue;
    spacing+=help?28:21;
    const frac=i/path.length;
    const lit=sin(t*4-frac*6.28);
    g.globalAlpha=help?(.86-frac*.26+lit*.10):.96;
    const r=help?6.5-2.9*frac+.65*lit:6-2.3*frac;
    oval(p.x,p.y,r,r,'white');
  }
  if(!help){
    const p=path.at(-1);
    g.globalAlpha=.94;g.beginPath();g.arc(p.x,p.y,12,0,PI*2);
    g.strokeStyle='white';g.lineWidth=3.6;g.stroke();oval(p.x,p.y,6,6,'#ffb600');
  }
  g.restore();
}
const fx=[],trail=[];
let tremor=0,screen={};
const calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
function removeExpired(list,dt){
  for(let i=list.length-1;i>=0;i--){
    const a=list[i];a.life-=dt;
    if(a.life<=0){list.splice(i,1);continue}
    a.x+=a.vx*dt;a.y+=a.vy*dt;a.vy+=a.grav*dt;
  }
}
const shades={
  wood:['#ffcd68','#ff8f24','#cf6828','#ffeaa2'],
  glass:['#61e4ff','#ffffff','#9ceeff','#15bafa'],
  enemy:['#c05dff','#7950ef','#ffc825','#fff898'],
  burst:['#ffda27','#ff7422','#fff998','#ffffff']
};
function addFx(e,score){
  const {type,kind,x,y,power}=e;
  const blast=type==='burst', broken=type==='break', dead=broken&&kind==='enemy';
  if(!calm)tremor=Math.max(tremor,blast?9:broken?2:power*2);
  const n=(blast?36:dead?14:broken?11:3)*(calm?.4:1);
  const palette=blast?shades.burst:(shades[kind]||shades.wood);
  for(let i=0;i<n && fx.length<230;i++){
    const a=Math.random()*2*PI;
    const v=(blast?120:50)+Math.random()*(blast?380:200),size=3+Math.random()*(blast?12:6);
    const life=(.25+Math.random()*.3)*(blast?1.35:1);
    fx.push({x,y,vx:v*cos(a),vy:v*sin(a)-95,grav:580,life,total:life,size,style:(dead||blast)?'star':'chip',col:palette[i%4],a});
  }
  if(blast||dead){
    fx.push({x,y,vx:0,vy:0,grav:0,life:.34,total:.34,style:'ring',size:blast?166:50,col:blast?'#fffbd3':'#fff'});
  }
  if(score && (dead||kind==='tnt')){
    fx.push({x,y:y-12,vx:0,vy:-103,grav:36,life:.77,total:.77,style:'value',size:dead?32:25,col:'#ffef68',score});
  }
}
function renderFx(){
  for(const a of fx){
    const ratio=a.life/a.total,r=a.size*ratio;
    g.save();g.translate(a.x,a.y);g.globalAlpha=Math.min(1,ratio*3);
    if(a.style==='ring'){
      const radius=a.size*(1-ratio*ratio*.95);
      g.globalAlpha=ratio;
      oval(0,0,radius,radius,'#ffba165c');
      g.beginPath();g.arc(0,0,radius,0,PI*2);g.lineWidth=10*ratio;g.strokeStyle=a.col;g.stroke();
    }else if(a.style==='value'){
      g.textAlign='center';g.font='1000 '+a.size+'px Arial,sans-serif';
      g.strokeStyle='#693211';g.fillStyle=a.col;g.lineWidth=6;g.strokeText('+'+a.score,0,0);g.fillText('+'+a.score,0,0);
    }else{
      g.rotate(ratio*a.a*2.6);
      if(a.style==='star')sparkle(0,0,r*1.66,a.col);
      else box(-r,-r*.5,2*r,r,1,a.col,'#764a3d70',1);
    }g.restore();
  }
}
function dust(t,W,H){
  if(calm)return;
  for(let i=1;i<=24;i++){
    const f=(i*.461+t*.012)%1,y=H*(.98-f*.8);
    const x=W*((i*.831+sin(t*.45+i)*.024+t*.007)%1);
    const r=1.65+1.54*cos(i*4+t*1.6);
    g.globalAlpha=.63*sin(PI*f);
    oval(x,y,r,r,'white');
  }
  for(let i=1;i<=19;i++){
    const a=Math.max(0,sin(i*7.9+t*1.7));
    if(a<.1)continue;
    const x=W*((i*.618)%1),y=H*(.777+(i*.43)%1*.21);
    g.globalAlpha=a*.9;
    sparkle(x,y,a*(3+(i%4)*2.2),'#fff');
  }
  g.globalAlpha=1;
}
function resize(sim){
  const w=field.clientWidth,h=field.clientHeight;
  const dpr=Math.min(2.5,window.devicePixelRatio||1,Math.sqrt(4600000/(w*h)));
  field.width=Math.round(w*dpr);field.height=Math.round(h*dpr);
  const portrait=sim.width===834;
  const scale=Math.min(w/sim.width,h/(portrait?815:535));
  const left=(w-sim.width*scale)*.5;
  const base=Math.round(h*(portrait?Math.max(.69,Math.min(.755,.63+.125*w/h)):.756));
  screen={w,h,dpr,scale,left,base,portrait};
  return screen;
}
function render(game,t,dt){
  const {sim,aim,stock,guide}=game,{w,h,dpr,scale,left,base,portrait}=screen;
  g.setTransform(dpr,0,0,dpr,0,0);
  g.clearRect(0,0,w,h);
  g.lineJoin='round';g.lineCap='round';
  if(portrait && w/h<.70 && game.day){
    const size=Math.min(w*.246,h*.14);
    const x=w*(.083+(calm?0:.045*sin(.21*t)));
    const y=h*(.323+(calm?0:.016*cos(.45*t)));
    g.globalAlpha=.95;
    picture('air',x,y,size,size*.936);
    g.globalAlpha=1;
  }
  dust(t,w,h);
  g.translate(left,base);
  g.scale(scale,scale);
  if(tremor>.1){
    g.translate((Math.random()-.5)*tremor*2,(Math.random()-.5)*tremor*2);
    tremor*=Math.exp(-dt*13);
  }
  removeExpired(trail,dt);removeExpired(fx,dt);
  const fullLeft=left/scale;
  const x2=portrait?595:967,y2=portrait?-130:0;
  const wL=Math.max(665,fullLeft+(portrait?300:405));
  const wR=portrait?482:500;
  floor((portrait?253:385)-wL,0,wL,308);
  floor(x2-wR*.5,y2,wR,279);
  if(aim)arc(aim.path,t,false);
  else if(sim.ready && stock && guide)arc(guide,t,true);
  if(sim.ball){
    const {x,y}=sim.ball.position,a=trail[trail.length-1];
    if(!a||Math.hypot(x-a.x,y-a.y)>12)trail.push({x,y,vx:0,vy:0,grav:0,life:.36});
  }
  for(const a of trail){
    const k=a.life/.36;
    g.globalAlpha=k*.66;oval(a.x,a.y,3+13*k,3+13*k,'#fffdea');
    g.globalAlpha=1;
  }
  launcher(sim,aim,calm?0:t,stock,portrait);
  for(const body of sim.bodies){
    const {kind,angle,position:{x,y}}=body;
    if(kind==='dog')dog(x,y,angle,30);
    else if(kind==='enemy')imp(x,y,angle,t,body.id,sim.ready&&!calm);
    else{
      g.save();g.translate(x,y);g.rotate(angle);
      if(kind==='wood'||kind==='glass')beam(body);else crate(body);
      g.restore();
    }
  }
  renderFx();
}
window.Painter={resize,render,addFx,reset(){tremor=fx.length=trail.length=0}};
})();
