// Visual events use the simulation ID as a stable particle seed.
const tau = Math.PI * 2;
const radius = {hq:55, power:36, barracks:37, refinery:45, factory:45, turret:23,
  miner:17, jeep:14, rifle:9, rocket:10, tank:18, arty:18};
const barrels = {rifle:14, jeep:13, rocket:17, turret:26, tank:26, arty:31};
function circle(c,x,y,r,color) {
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
}
function stroke(c,x,y,u,v,width,color) {
  c.strokeStyle=color;c.lineWidth=width;
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
}
function glow(c,x,y,r,core,edge) {
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,core);g.addColorStop(1,edge);
  circle(c,x,y,r,g);
}
function sparks(c,x,y,r,p,id,count) {
  if(p>=1)return;
  c.save();c.globalAlpha*=1-p*p;
  for(let i=0;i<count;i++){
    const a=id*1.86+i*2.4, d=r*(.8+.67*Math.sin(i*5.3+id));
    const dx=Math.cos(a)*d, dy=Math.sin(a)*d*.92, z=1-(1-p)**2;
    const xx=x+dx*z, yy=y+dy*z-r*p*(1-p)*.86;
    const len=.22*(1-p);
    stroke(c,xx-dx*len,yy-(dy+r*(p-.5))*len,xx,yy,Math.min(2,r*.07),i%3?'#ffca54':'#fffdda');
  }
  c.restore();
}
function blast(c,x,y,r,p,id,large=false) {
  if(p<0||p>=1)return;
  const fade=c.globalAlpha;
  const hot=Math.max(0,1-p*2.2), lift=r*p;
  // Smoke expands and drifts as the incandescent core cools.
  c.globalAlpha=fade*Math.min(1,p*9)*(1-p)*.66;
  const n=large?7:3;
  for(let i=0;i<n;i++){
    const a=id*.37+i*2.4, k=(i%3)*.19;
    const xx=x+Math.sin(a)*r*(.44+p*.55)+lift*.48;
    const yy=y+Math.cos(a)*r*.43-lift*(.7+2*k);
    const size=r*(.15+k*.6+p*.49);
    circle(c,xx,yy,size,i%2?'#57504a':'#373837');
    circle(c,xx-size*.18,yy-size*.3,size*.65,'#9c978956');
  }
  if(hot>0){
    const f=Math.min(1,.18+p*9);
    c.globalAlpha=fade*hot;
    c.strokeStyle='#ffdc89';c.lineWidth=1+r*.06*hot;
    c.beginPath();c.ellipse(x,y,r*(1.6-hot)*1.28,r*(1.6-hot),0,0,tau);c.stroke();
    glow(c,x,y,r*1.88,'#ffbe35f7','#ff5d0700');
    for(let j=0;j<n;j++){
      const a=j*2.4+id, pulse=.88+.31*Math.sin(id*.7+4.7*j);
      const dx=Math.cos(a),dy=Math.sin(a),reach=r*f*(1.38-pulse);
      const xx=x+dx*reach,yy=y+dy*reach-lift*(.7+1.6*(1.15-pulse));
      const sz=r*f*pulse;
      c.beginPath();c.moveTo(xx-sz*.2*dy,yy+sz*.2*dx);
      c.lineTo(xx+dx*reach*.74,yy+dy*reach*.74);
      c.lineTo(xx+sz*.2*dy,yy-sz*.2*dx);c.fillStyle='#ffba2c';c.fill();
      circle(c,xx,yy,sz*(.24+.28*hot),'#ef5715');
      circle(c,xx,yy,sz*(.18+.24*hot),'#ffb428');
    }
    glow(c,x,y-lift*.7,r*f,'#fffde7','#ffaf0700');
    circle(c,x,y-lift*.7,r*hot*.54,'#fffbd7');
  }
  c.globalAlpha=fade;
  sparks(c,x,y,r*2.05,p*1.68,id,large?15:7);
}
function shot(c,e,t,zoom) {
  const {x,y,u,v,type,id}=e;
  const small=type==='rifle'||type==='jeep', arc=type==='arty', missile=type==='rocket';
  const distance=Math.hypot(u-x,v-y)||.001, dx=(u-x)/distance, dy=(v-y)/distance;
  const d=Math.min(barrels[type]||14,distance*.72);
  const sx=x+d*dx, sy=y+d*dy-(type==='turret'?7:2);
  const flight=small?.08:arc?.18+distance*.00054:missile?.22:.14;
  if(t>=flight) {
    const dt=t-flight;
    if(small) {
      if(dt<.16) {
        c.globalAlpha*=1-dt/.16;
        circle(c,u,v,3.2,'#ffdc70');sparks(c,u,v,13,dt/.16,id,5);
      }
    } else blast(c,u,v,arc?24:missile?15:12,dt/(arc?.72:.48),id);
    return;
  }
  const p=t/flight, boost=Math.min(1.5,1/Math.sqrt(zoom));
  const height=arc?Math.min(distance*.18,46):missile?5:0;
  const px=sx+(u-sx)*p,py=sy+(v-sy)*p-height*4*p*(1-p);
  if(t<.095){
    c.save();c.globalAlpha*=1-t/.095;
    const r=small?7:16;
    glow(c,sx,sy,r,'#fff9a4','#ff980000');
    stroke(c,sx-dy*r*.4,sy+dx*r*.4,sx+dy*r*.4,sy-dx*r*.4,1.7,'#ffdf89');
    circle(c,sx,sy,r*.2,'#ffffe1');c.restore();
  }
  if(arc||missile){
    const dots=arc?8:5;
    for(let j=1;j<=dots;j++){
      const f=p-j*.055;
      if(f<0)break;
      circle(c,sx+(u-sx)*f,sy+(v-sy)*f-height*4*f*(1-f),1.9+j*.38,'#fff2cb4b');
    }
    if(arc)circle(c,px,sy+(v-sy)*p,3.6,'#29180261');
  }
  const q=Math.max(0,p-(small?.46:.14));
  const tx=sx+(u-sx)*q,ty=sy+(v-sy)*q-height*4*q*(1-q);
  stroke(c,tx,ty,px,py,boost*(small?3.5:6),'#ff8d285f');
  stroke(c,tx,ty,px,py,boost*(small?1.55:2.6),'#ffc24a');
  stroke(c,(tx+px)*.5,(ty+py)*.5,px,py,boost*(small?1:1.75),'#fffddb');
  if(!small){
    glow(c,px,py,9,'#ffde78','#ff9b1400');
    circle(c,px,py,2.65,'#fff9c4');
  }
}
function award(c,e,age,zoom) {
  const income=e.k==='income', p=age/(income?1.22:.82);
  if(p>=1)return;
  const s=Math.max(.68,Math.min(1.85,1/zoom));
  c.translate(e.x,e.y-(radius[e.type]||16)-(13+(1-(1-p)**2)*(income?24:14))*s);
  c.scale(s,s);c.globalAlpha*=Math.min(1,(1-p)*3);
  if(income){
    c.font='900 17px system-ui, sans-serif';
    c.textAlign='center';c.textBaseline='middle';
    c.lineWidth=3.8;c.strokeStyle='#352816';c.strokeText('+245',0,0);
    c.fillStyle='#ffe478';c.fillText('+245',0,0);
  }else{
    for(let i=0;i<2;i++) {
      c.beginPath();c.moveTo(-6,i*5);c.lineTo(0,i*5-3);c.lineTo(6,i*5);
      c.lineWidth=4.5;c.strokeStyle='#193726';c.stroke();
      c.lineWidth=2.2;c.strokeStyle='#a5ff97';c.stroke();
    }
  }
}
export function drawFX(ctx,event,age,zoom=1) {
  if(age<0||age>=1.35)return;
  ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
  if(event.k==='shot')shot(ctx,event,age,zoom);
  else if(event.k==='boom'){
    const r=radius[event.type]||16;
    blast(ctx,event.x,event.y,Math.max(10,r*1.15),age/(r>20?1.34:.9),event.id,true);
  }else if(event.k==='income'||event.k==='ready')award(ctx,event,age,zoom);
  ctx.restore();
}
