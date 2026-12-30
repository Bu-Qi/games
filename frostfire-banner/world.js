/* World coordinates are independent of both device pixel ratio and HUD layout. */
(() => {
'use strict';
const TAU=Math.PI*2, W=2400,H=1350,lim=(x,a,b)=>Math.max(a,Math.min(b,x));
const art={};
const village={
 keep:[12,1,349,353,205],barracks:[369,55,362,292,157],farm:[739,58,357,285,126],tower:[1155,0,233,355,98],
 redkeep:[8,355,352,364,205],redbarracks:[368,395,357,314,157],redfarm:[738,436,362,274,126],redtower:[1153,356,237,364,98],
 gold:[0,735,361,335,135],wood:[372,720,338,352,144],site:[728,765,357,295,128],ruin:[1090,722,357,341,123]
};
const army={
 hero:[6,5,414,381,85],guard:[466,1,321,375,52],archer:[830,15,366,365,52],worker:[1221,42,348,335,48],knight:[1591,0,355,380,72],
 redhero:[0,390,419,382,85],redguard:[420,386,348,386,52],redarcher:[810,411,366,354,52],redworker:[1196,432,351,337,48],redknight:[1570,383,413,400,78]
};
const raised={
 hero:[7,0,367,373,82],guard:[434,0,313,371,55],archer:[796,0,396,378,59],worker:[1206,0,333,375,48],knight:[1591,0,357,378,72],
 redhero:[28,381,348,407,78],redguard:[438,381,298,407,54],redarcher:[777,400,412,388,60],redworker:[1218,400,314,388,48],redknight:[1613,382,369,407,74]
};
const tag=e=>(e.team===1?'red':'')+e.type;
const box=(e)=>e.kind==='unit'?army[tag(e)]:village[tag(e)];
function picture(c,key,x,y,w,flip=false,pose=false){
 const trooper=army[key],d=pose?raised[key]:trooper||village[key],im=pose?art.strike:trooper?art.army:art.village;
 const scale=im.width/(trooper?1983:1448);
 const h=w*d[3]/d[2];
 if(flip){c.save();c.translate(x,0);c.scale(-1,1);x=0}
 c.drawImage(im,d[0]*scale,d[1]*scale,d[2]*scale,d[3]*scale,-w*.5+x,y-h,w,h);
 if(flip)c.restore()
}
function ellipse(c,x,y,w,h,color,stroke=0){
 c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);
 if(stroke){c.lineWidth=stroke;c.strokeStyle=color;c.stroke()}else{c.fillStyle=color;c.fill()}
}
function glow(c,x,y,r,col){
 let m=c.createRadialGradient(x,y,0,x,y,r);m.addColorStop(0,col);m.addColorStop(1,'rgba(255,191,36,0)');c.fillStyle=m;c.fillRect(x-r,y-r,r*2,r*2)
}
function caption(c,x,y,s,col,size){
 c.font='bold '+size+'px "Noto Sans CJK SC",sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=size*.2;c.strokeStyle='#091016de';c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)
}
function bar(c,x,y,w,h,p,color){
 c.fillStyle='#121a20ed';c.fillRect(x-w/2-1.6,y-1.6,w+3.2,h+3.2);
 c.fillStyle='#3c2020';c.fillRect(x-w/2,y,w,h);
 c.fillStyle=color;c.fillRect(x-w/2,y,w*p,h);
 c.fillStyle='#ffffff66';c.fillRect(x-w/2,y,w*p,h*.32)
}
class World {
 static async load(){
  await Promise.all(['valley','army','village','icons','strike'].map(k=>new Promise((ok,no)=>{
    const im=art[k]=new Image();im.onload=ok;im.onerror=no;im.src=k+'.webp'
  })))
 }
 constructor(b){
  this.b=b;this.canvas=document.querySelector('#field');this.c=this.canvas.getContext('2d',{alpha:false});
  this.map=document.querySelector('#mini').getContext('2d',{alpha:false});this.zoom=1;this.x=524;this.y=736;
  this.t=0;this.magic=new Magic();this.floats=[];this.burn=[];this.mark=null;this.flash=new Map();
  this.sel=[b.hero];this.list=[];this.lastMap=-1;this.resize();this.home()
 }
 resize(){
  const w=this.w=innerWidth,h=this.h=innerHeight;
  const compact=this.compact=w/h<=1.2;
  const safe=this.ui=compact?Math.min(w/403,h/557):Math.min(w/775,h/412);
  document.documentElement.style.fontSize=safe+'px';
  const d=this.dpr=Math.min(devicePixelRatio||1,2,Math.sqrt(2850000/(w*h)));
  this.canvas.width=Math.round(w*d);this.canvas.height=Math.round(h*d);
  this.base=compact?Math.min(w/832,h/655):Math.min(w/986,h/585);
  this.bounds()
 }
 bounds(){
  const minZoom=Math.max(this.w/W,this.h/(this.compact?Math.max(1350,Math.min(2000,this.h*832/this.w)):H))/this.base;
  this.zoom=lim(this.zoom,minZoom,Math.max(minZoom,2.3));
  this.z=this.base*this.zoom;this.hw=this.w/(2*this.z);this.hh=this.h/(2*this.z);
  this.x=lim(this.x,this.hw,W-this.hw);this.y=this.hh>H/2?H/2:lim(this.y,this.hh,H-this.hh)
 }
 home(){this.x=this.compact?510:524;this.y=736;this.zoom=1;this.bounds()}
 point(x,y){return {x:this.x+(x-this.w/2)/this.z,y:this.y+(y-this.h/2)/this.z}}
 isVisible(e,margin=200){return Math.abs(e.x-this.x)<this.hw+margin&&Math.abs(e.y-this.y)<this.hh+margin}
 pan(x,y){this.x=x;this.y=y;this.bounds()}
 zoomAt(scale,x,y,origin=this.point(x,y)){
  this.zoom=scale;this.bounds();let d=this.point(x,y);this.pan(this.x+origin.x-d.x,this.y+origin.y-d.y)
 }
 icon(canvas,type){
  const c=canvas.getContext('2d'),d=village[type],w=88*Math.min(1,d[2]/d[3]);picture(c,type,48,48+w*d[3]/d[2]/2,w)
 }
 pick(p){
  let best=null,score=Infinity;
  for(const e of this.list){
   const dim=box(e),unit=e.kind==='unit',w=dim[4],h=w*dim[3]/dim[2],cy=e.y-h*(unit?.4:.28);
   const dx=Math.abs(e.x-p.x),dy=Math.abs(cy-p.y),X=Math.max(w*.49,17/this.z),Y=Math.max(h*.52,18/this.z);
   if(dx>X||dy>Y)continue;
   const factor=(dx/X)**2+(dy/Y)**2+(unit?0:1.1);
   if(factor<score){best=e;score=factor}
  }
  return best
 }
 event(e){
  if(e.type==='hit')this.flash.set(e.id,.12);
  else if(e.type==='collapse')this.burn.push({...e,life:13});
  else if(e.type==='gather'||e.type==='level'&&e.team===0)this.floats.push({...e,life:1.35});
  if(!['gather','alert'].includes(e.type))this.magic.push(e)
 }
 ping(p,red=false){this.mark={...p,red,t:1}}
 step(dt){
  this.t+=dt;this.magic.step(dt);
  this.burn=this.burn.filter(e=>(e.life-=dt)>0);this.floats=this.floats.filter(e=>(e.life-=dt)>0);
  if(this.mark&&(this.mark.t-=dt*1.25)<0)this.mark=null;
  for(let [k,v] of this.flash){if(v<=dt)this.flash.delete(k);else this.flash.set(k,v-dt)}
 }
 ground(c){
  if(this.hh>H/2){
   c.save();c.scale(1,-1);
   c.drawImage(art.valley,0,0,W,H);c.drawImage(art.valley,0,-H*2,W,H);
   for(const y of [0,-H]){
    const g=c.createLinearGradient(0,y,0,y+(y?-1:1)*(this.hh-H/2));
    g.addColorStop(0,'#12293600');g.addColorStop(.33,'#12293677');g.addColorStop(1,'#0b1a2eef');
    c.fillStyle=g;c.fillRect(0,y,W,y?-H:H)
   }c.restore()
  }
  c.drawImage(art.valley,0,0,W,H);
  for(const e of this.burn){c.globalAlpha=Math.min(.92,e.life);picture(c,'ruin',e.x,e.y+18,110)}c.globalAlpha=1;
  const t=this.t;
  // Ripples and sunlit flecks in the current.
  if(Math.abs(this.x-1195)<this.hw+100)for(let j=0;j<72;j++){
   let x=1180+Math.sin(17*j)*66,y=(j*187+22*t)%H;
   if(Math.abs(y-365)<80||Math.abs(y-905)<80)continue;
   let a=Math.sin(j*5+t*2.1);if(a>0)ellipse(c,x,y,6*a,1.4,'rgba(210,255,255,'+a*.58+')')
  }
  this.magic.shrine(c,this.b.shrine,t);
  const p=this.mark;
  if(p){
   const r=(1-p.t)*37+13;c.globalAlpha=Math.min(1,p.t*2.5);let col=p.red?'#ff6042':'#aeff7e';
   ellipse(c,p.x,p.y,r,r*.58,col,3);ellipse(c,p.x,p.y,r*.7,r*.4,col,1.5);
   c.fillStyle=col;c.beginPath();c.moveTo(p.x-9,p.y-20);c.lineTo(p.x,p.y-8);c.lineTo(p.x+9,p.y-20);c.fill();c.globalAlpha=1
  }
 }
 shadow(c,e){
  const w=box(e)[4],x=e.x,y=e.y,u=e.kind==='unit',r=w*(u?.39:.51);
  ellipse(c,x+r*.25,y+1,r,r*.36,'#1b240e3d');
  ellipse(c,x,y,r*.91,r*.31,'#1d1b0d60');
  if(e.type==='hero'||this.sel.includes(e)){
   const sel=this.sel.includes(e),red=e.team===1;
   const R=Math.max(e.r*1.32,r*1.12),color=red?'#ff6345':sel?'#bdff72':'#70d8ff';
   ellipse(c,x,y,R+1,R*.51+1,red?'#e121282e':'#4ccfff35');
   ellipse(c,x,y,R,R*.51,'#192b27ad',5);
   ellipse(c,x,y,R,R*.51,color,2.7);
   if(e.type==='hero'){
    ellipse(c,x,y,R*1.22,R*.62,red?'#ff8b60':'#fff699',1.7);
    for(let j=0;j<6;j++){
     const a=j*TAU/6+this.t*.8;
     ellipse(c,x+Math.cos(a)*R*1.22,y+Math.sin(a)*R*.62,3.4,2.2,'#fff5aa')
    }
   }
  }
 }
 entity(c,e){
  const k=tag(e),d=box(e),u=e.kind==='unit',x=e.x,y=e.y,w=d[4],h=w*d[3]/d[2],t=this.t;
  if(u){
   let dir=e.face,flip=e.team===1?dir>0:dir<0;
   const walk=e.moving?Math.sin(t*(e.type==='knight'?17:13)+e.id*4):0;
   const strike=e.attack>0?Math.sin(e.attack/.34*Math.PI):0;
   let yy=y+h*.08-4*Math.abs(walk)+Math.sin(t*2.9+e.id)*.78;
   if(e.moving&&walk>.65)ellipse(c,x-dir*w*.3,y-1,7,3,'#ffe8ad63');
   const windup=!e.moving&&e.target&&e.wait>0&&e.wait<.29;
   const action=windup||e.attack>.275||(e.moving&&e.type==='knight'&&walk>.16);
   const advance=strike*(e.type==='archer'?2:6)-(windup?2:0);
   picture(c,k,x+dir*advance,yy,action?raised[k][4]:w,flip,action);
   if(e.cargo){const index=e.cargo==='gold'?0:1;c.drawImage(art.icons,index*176+25,553,126,126,x-dir*16-7,yy-h*.58,13,13)}
   if(e.slow>0){ellipse(c,x,y,20,8,'#88eeff',2);glow(c,x,y-14,28,'#89eaff94')}
  }else{
   const build=e.progress<1;
   if(build)picture(c,'site',x,y+16,e.r*2.2);
   else picture(c,k,x,y+h*.2,w);
   if(!build&&(e.type==='barracks'||e.type==='farm')){
    const sign=e.team===1?-1:1;
    for(let i=0;i<4;i++){let f=(t*.37+i*.25)%1;ellipse(c,x+(e.type==='barracks'?.25:.16)*w+sign*(Math.sin(t+i)*2+f*16),y-h*.75-44*f,3+7*f,4+9*f,'rgba(229,225,208,'+.38*(1-f)+')')}
   }
   if(e.type==='gold'){
    for(let j=0;j<3;j++){const a=Math.max(0,Math.sin(t*2.6+j*2.1)),gx=x-31+19*j,gy=y-41-12*j;
     glow(c,gx,gy,16,'rgba(255,207,17,'+a*.85+')');
     if(a>.24){ellipse(c,gx,gy,1.1,a*7,'#fffeca');ellipse(c,gx,gy,a*5,1.1,'#fffeca')}
    }
   }
   if(e.hp<e.maxHp*.5&&!build){
    for(let j=0;j<3;j++){const xx=x+(j-1)*w*.22,yy=y-12-h*(.18+.09*j);glow(c,xx,yy,29,'#ff6718ec');ellipse(c,xx,yy,5,8+Math.sin(t*17+j)*4,'#ffc52a')}
   }
  }
  if(this.flash.has(e.id))glow(c,x,y-h*.32,h*.55,'#ffd8a7b5')
 }
 bars(c,e){
  if(e.kind==='node')return;
  const d=box(e),u=e.kind==='unit',hero=e.type==='hero',sel=this.sel.includes(e);
  const hp=e.hp/e.maxHp,show=hero||hp<.997||sel||e.team===1&&u||e.type==='keep'||(u&&e.type!=='worker'&&this.z>.52);
  const sw=lim(this.ui/this.z,.8,1.55),barW=(hero?53:u?29:74)*sw;
  const y=e.y-d[4]*d[3]/d[2]*(u?.94:.8)-8*sw;
  if(show){
   bar(c,e.x,y,barW,(hero||!u?5:3.5)*sw,Math.min(1,hp),e.team?'#fe5c42':hp<.24?'#ff9329':'#61e756');
   if(hero){
    const bx=e.x-barW/2-8*sw;
    ellipse(c,bx,y+2*sw,8.5*sw,8.5*sw,e.team?'#822122':'#163760');ellipse(c,bx,y+2*sw,8.5*sw,8.5*sw,'#f9d588',1.7*sw);
    caption(c,bx,y+6*sw,String(this.b.sides[e.team].level),'#fff4b9',10.5*sw)
   }
  }
  if(!u&&!e.team&&(e.queue.length||e.progress<1)){
   const q=e.queue[0], yy=y+(show?10*sw:0);
   bar(c,e.x,yy,barW,4*sw,q?q.progress:e.progress,'#ffd675');
   if(q)caption(c,e.x,yy-5*sw,'训练 ×'+e.queue.length,'#fff4bc',12*sw)
  }
 }
 draw(mode,hover,rect){
  const c=this.c,z=this.z*this.dpr;
  c.setTransform(z,0,0,z,(this.hw-this.x)*z,(this.hh-this.y)*z);
  this.ground(c);
  this.list=[...this.b.buildings,...this.b.nodes,...this.b.units].filter(e=>this.isVisible(e)).sort((a,b)=>a.y-b.y);
  for(const e of this.list)this.shadow(c,e);
  for(const e of this.list)this.entity(c,e);
  this.magic.draw(c);
  for(const e of this.list)this.bars(c,e);
  for(const e of this.floats){
   c.globalAlpha=Math.min(1,e.life*2.4);
   caption(c,e.x,e.y-94+e.life*30,e.text||'升级',e.resource==='wood'?'#ffe5c4':'#ffea7e',17*lim(this.ui/this.z,1,1.6))
  }
  c.globalAlpha=1;
  if(mode&&hover){
   const x=hover.x,y=hover.y,r=mode==='frost'?this.b.radii.frost:village[mode][4]*.58;
   const col=mode==='frost'?'#a3faff':this.b.canBuild(mode,x,y)?'#ff6949':'#a1ff78';
   ellipse(c,x,y,r,r,col+'36');ellipse(c,x,y,r,r,col,2.8);
   if(mode!=='frost'){c.globalAlpha=.67;picture(c,mode,x,y+20,village[mode][4]);c.globalAlpha=1}
  }
  if(rect){
   let {x,y,w,h}=rect;c.fillStyle='#60cde632';c.fillRect(x,y,w,h);c.strokeStyle='#bdfaff';c.lineWidth=2/this.z;c.strokeRect(x,y,w,h)
  }
  if(this.t-this.lastMap>.075||this.mx!==this.x||this.my!==this.y||this.mz!==this.z)this.minimap()
 }
 minimap(){
  this.mx=this.x;this.my=this.y;this.mz=this.z;this.lastMap=this.t;
  const c=this.map,s=416/W;
  c.setTransform(s,0,0,s,0,0);c.drawImage(art.valley,0,0,W,H);
  c.fillStyle='#031c2e60';c.fillRect(0,0,W,H);
  for(const e of [...this.b.buildings,...this.b.units]){
   const unit=e.kind==='unit',keep=e.type==='keep',r=keep?69:e.type==='hero'?52:unit?23:35;
   c.fillStyle=e.team?'#ff3a29':'#19bcff';c.strokeStyle='#151923';c.lineWidth=12;
   if(unit){ellipse(c,e.x,e.y,r,r,'#15232a',12);ellipse(c,e.x,e.y,r,r,e.team?'#ff4d2d':e.type==='hero'?'#ffeb74':'#43daff')}
   else{c.strokeRect(e.x-r,e.y-r,2*r,2*r);c.fillRect(e.x-r,e.y-r,r*2,r*2);if(keep){c.fillStyle='white';c.fillRect(e.x-23,e.y-23,46,46)}}
  }
  const p=this.b.shrine;
  ellipse(c,p.x,p.y,43,43,p.team<0?'#ffcd4b':p.team?'#ff3b27':'#00dfff');ellipse(c,p.x,p.y,43,43,'#291947',11);
  c.strokeStyle='#fff6d7';c.lineWidth=17;c.strokeRect(this.x-this.hw,Math.max(8,this.y-this.hh),this.hw*2,Math.min(H-16,this.hh*2))
 }
}
window.World=World
})();
