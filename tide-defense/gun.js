/* Forward is +z. Model units are thousandths of the viewport height. */
(() => {
  'use strict';
  const TAU = Math.PI*2;
  const shell = [[0,'#090e11'],[.09,'#263136'],[.18,'#49555c'],[.23,'#899397'],[.28,'#5e6b6f'],[.44,'#354146'],[.63,'#202a2d'],[.8,'#11181d'],[.97,'#293337'],[1,'#0a0e0e']];
  const steel = [[0,'#070e12'],[.12,'#3b484d'],[.2,'#9badb5'],[.23,'#dcdbca'],[.27,'#6c7c82'],[.42,'#3b4b50'],[.72,'#141d22'],[.87,'#344044'],[1,'#12181e']];
  const dark = [[0,'#050909'],[.24,'#303a3e'],[.56,'#151d22'],[.9,'#080c0e'],[1,'#171f22']];
  const gold = [[0,'#593313'],[.15,'#e1a733'],[.35,'#ffdc74'],[.6,'#d3932a'],[.86,'#9c5413'],[1,'#593313']];
  const brass = [[0,'#4c351c'],[.16,'#ad7631'],[.27,'#ebbd66'],[.35,'#ffe4a0'],[.42,'#e3bc64'],[.66,'#a97532'],[.88,'#72411c'],[1,'#3e291b']];
  const amber='#e9ab36', highlight='#c1c7c1', edge='#77868a', black='#06090d';
  function drawGun(g,W,H,aimX,aimY,type,kick,t,heat) {
    kick=Math.min(1,Math.max(0,kick||0));
    heat=Math.min(1,Math.max(0,heat||0));
    const can = type==='cannon', u=H/1000;
    const across=Math.min(1,Math.abs(aimX-W*.5)/(.3*H)), low=(H-aimY)/u;
    const horizon = Math.min(605,Math.max(135+across*82,low*1.04+28));
    const yaw=Math.max(-.74, Math.min(.74, Math.atan((aimX-W*.5)/u/(horizon+190))));
    const sn=Math.sin(yaw), cs=Math.cos(yaw), pivot=110, f=1000;
    const recoil=(can?88:35)*kick, rise=122+recoil*.12+Math.sin(t*1.84)*1.25;
    const camX=sn*(pivot+f), camY=horizon+rise;
    const offset=W*.5 + Math.sin(t*1.5)*u*1.15, y0=H+u*Math.max(0,157-low)*(1-across);
    // Rotate around the trunnion, then project. The same geometry gives the muzzle and all seams.
    function p(x,y,z) {
      z-=pivot+recoil;
      const scale=f/(f+pivot+cs*z-sn*x);
      return [(x*cs+z*sn)*scale,(camY-y)*scale-horizon];
    }
    const poly=(a,fill,line,lw=1)=>{
      g.beginPath();g.moveTo(...a[0]);
      for(let i=1;i<a.length;i++)g.lineTo(...a[i]);
      if(fill){g.closePath();g.fillStyle=fill;g.fill()}
      if(line){g.strokeStyle=line;g.lineWidth=lw;g.stroke()}
    };
    const stroke=(a,b,c,w)=>poly([a,b],null,c,w);
    const grad=(a,b,stops)=>{
      const r=g.createLinearGradient(a[0],a[1],b[0],b[1]);
      for(const pair of stops) r.addColorStop(pair[0],pair[1]);
      return r;
    };
    const top=(x0,x1,y,z0,z1,c,l,w)=>poly([p(x0,y,z0),p(x1,y,z0),p(x1,y,z1),p(x0,y,z1)],c,l,w);
    const front=(x0,x1,y0,y1,z,c,l,w)=>poly([p(x0,y0,z),p(x1,y0,z),p(x1,y1,z),p(x0,y1,z)],c,l,w);
    const side=(x,y0,y1,z0,z1,c,l,w)=>poly([p(x,y0,z0),p(x,y0,z1),p(x,y1,z1),p(x,y1,z0)],c,l,w);
    function box(x0,x1,y0,y1,z0,z1,cTop='#465257',cFace='#20282e',cSide='#10181c',rim=edge) {
      if(camX>x1)side(x1,y0,y1,z0,z1,cSide);
      if(camX<x0)side(x0,y0,y1,z0,z1,cSide);
      front(x0,x1,y0,y1,z0,cFace);
      top(x0,x1,y1,z0,z1,cTop);
      if(rim)stroke(p(x0,y1,z0),p(x1,y1,z0),rim,1.5);
    }
    function bolt(x,y,z,r) {
      const v=p(x,y,z);
      g.beginPath();g.arc(v[0],v[1]+.7,r+.9,0,TAU);
      g.fillStyle=black;g.fill();
      g.beginPath();g.arc(...v,r,0,TAU);
      g.fillStyle='#546066';g.fill();
      g.beginPath();g.arc(...v,r,3.5,5.3);g.strokeStyle='#a4afb0';g.lineWidth=1;g.stroke();
      stroke([v[0]-r*.64,v[1]+r*.3],[v[0]+r*.64,v[1]-r*.3],black,Math.max(1,r*.4));
    }
    function cyl(x,y,z0,z1,r,colors,cap='#121a1c',r1=r) {
      // Project the two visible half-rings. Paint across the steel to give it a rounded profile.
      const a=Math.atan2(camY-y,camX-x), chord=Math.PI/2;
      const a0=a+chord, a1=a-chord;
      const ring=(d,z,R)=>p(x+R*Math.cos(d),y+R*Math.sin(d),z);
      const pts=[], near=[], mid=(z0+z1)/2, radius=(r+r1)/2;
      for(let i=0;i<=8;i++){
        const ang=a0-i*Math.PI/8;
        pts.push(ring(ang,z1,r1));near.push(ring(ang,z0,r));
      }
      const c=!Array.isArray(colors)?colors:grad(ring(a0,mid,radius),ring(a1,mid,radius),colors);
      poly(pts.concat(near.slice().reverse()),c);
      if(cap) {
        const end=near.slice();
        for(let i=1;i<8;i++)end.push(ring(a1-i*Math.PI/8,z0,r));
        poly(end,cap);
        poly(near,null,'#b6c5c754',.95);
      }
    }
    const muzzleZ=can?1550:1640;
    const tip=p(0,0,muzzleZ);
    g.save();g.translate(offset,y0);g.scale(u,u);g.lineJoin='round';g.lineCap='butt';
    if(kick>.45) {
      const strength=(kick-.45)/.55;
      const flicker=Math.sin(348.5*t),radius=(can?182:104)*(.65+.48*strength+.19*flicker);
      g.save();g.translate(...tip);
      const glow=g.createRadialGradient(0,0,0,0,0,radius*1.18);
      glow.addColorStop(0,'#ffffe6');glow.addColorStop(.25,'#ffdb69ec');glow.addColorStop(.52,'#ff852078');glow.addColorStop(1,'#ff5e0000');
      g.globalCompositeOperation='lighter';g.fillStyle=glow;
      g.fillRect(-radius*1.2,-radius*1.2,radius*2.4,radius*2.4);
      for(let j=0;j<2;j++){
        const spikes=[];
        for(let k=0;k<26;k++) {
          const a=k*TAU/26+.4*j+flicker*.3;
          const m=(j?.67:1)*radius*(k%2?.26:.81+.35*Math.cos(k*15.5+t*68));
          spikes.push([m*Math.cos(a),m*Math.sin(a)]);
        }
        poly(spikes,j?'#fff4adc0':'#ffb74a9a');
      }
      g.restore();
    }
    // Brake and ventilated barrel.
    const tubeR=can?73:45;
    cyl(0,0,can?1210:1360,muzzleZ,can?61:28,shell);
    cyl(0,0,muzzleZ-145,muzzleZ,can?87:34,steel);
    cyl(0,0,muzzleZ-20,muzzleZ,can?91:36,shell,null);
    cyl(0,0,muzzleZ-170,muzzleZ-137,can?80:33,dark);
    const ventAngle=Math.atan2(camY,camX);
    function slot(z,angle,r,span,dh,col) {
      const pt=(q,b)=>p(r*Math.cos(angle+q),r*Math.sin(angle+q),b);
      const pts=[pt(-dh,z-span),pt(-dh,z+span),pt(0,z+span+r*dh*.84),pt(dh,z+span),pt(dh,z-span),pt(0,z-span-r*dh*.84)];
      poly(pts,col);
      stroke(pts[0],pts[1],'#b2c7cd66',1);
    }
    for(let i=-1;i<=1;i++)slot(muzzleZ-78,ventAngle+i*.86,can?88:34,36,.21,black);
    cyl(0,0,400,can?1230:1370,tubeR,shell);
    if(can){
      for(let i=0;i<7;i++){
        const z=1155-i*83;
        cyl(0,0,z,z+48,86,steel,null);
        cyl(0,0,z-7,z+1,86,dark,null);
      }
      cyl(0,0,390,704,102,shell);
      cyl(0,0,622,680,104,gold,null);
      cyl(0,0,592,609,104,gold,null);
      for(let i=-2;i<=2;i++){
        slot(520,ventAngle+.52*i,103,48,.105,black);
      }
    } else {
      for(let j=0;j<4;j++) {
        for(let i=0;i<7;i++){
          const z=548+i*108+(j%2)*49;
          slot(z,ventAngle+(j-1.5)*.71,45,24,.195,heat<.55?black:('rgb('+Math.floor(370*(heat-.54))+',40,12)'));
        }
      }
      cyl(0,0,1307,1360,49,steel,null);
      cyl(0,0,1274,1302,48,dark,null);
      cyl(0,0,1212,1247,49,steel,null);
      cyl(0,0,1187,1203,46,gold,null);
      // Front sight with protective ears and narrow central post.
      box(-35,35,24,52,1221,1260);
      for(const s of [-1,1]) {
        const x=s*28;
        box(x-6,x+6,50,111,1220,1251,'#a9b0af','#172023','#293034');
      }
      box(-3,3,48,91,1220,1235,highlight,black,black);
      front(-3,3,84,92,1219,amber);
      cyl(0,0,426,516,54,steel);
      cyl(0,0,432,450,55,gold,null);
    }
    const collar=can?114:72;
    cyl(0,0,290,432,collar,dark);
    cyl(0,0,365,395,collar+2,steel,null);
    cyl(0,0,326,351,collar+2,shell,null);
    // Feed tray and exposed linked ammunition.
    box(-195,185,-130,-42,25,274,'#303b41',black,'#11191c');
    box(-211,-124,-45,43,55,256,'#586267','#192226',black);
    if(!can)box(-327,-149,-119,5,80,259,'#101719','#101617','#0e1114');
    function round(x,y) {
      const a=Math.atan2(camY-y,camX-x), dx=Math.sin(a),dy=-Math.cos(a);
      const point=(r,z)=>p(x+dx*r,y+dy*r,z);
      const strip=(r,R,z0,z1,c)=>poly([point(-r,z0),point(-R,z1),point(R,z1),point(r,z0)],c);
      const c=grad(point(-16,145),point(16,145),brass);
      strip(12,1,236,302,'#98522a');
      stroke(point(-5,236),point(-1,292),'#eca363',2);
      strip(13,10,227,253,c);
      strip(16,13,209,230,c);
      strip(16,16,58,210,c);
      stroke(point(-14,208),point(14,208),'#f3da8b',1.3);
      const link=grad(point(-17,105),point(17,105),shell);
      strip(17,17,136,170,link);
      strip(17,17,76,113,link);
      stroke(point(-16,113),point(16,113),'#161c21',1.8);
      stroke(point(-16,170),point(16,170),'#161c21',1.8);
      cyl(x,y,57,70,17,c,'#75491f');
    }
    if(!can){
      for(let j=0;j<6;j++) {
        const i=camX<0?j:5-j;
        const x=-136-36*i+kick*6;
        round(x,61-i*i*1.72);
      }
    } else {
      box(-247,-128,-82,65,0,290,'#525e5c','#1c2324','#0e1517');
      box(-236,-175,65,78,75,262,'#303937',black,'#161c1c');
      for(let i=0;i<5;i++)top(-228,-184,79,92+32*i,105+32*i,black);
      top(-174,-156,66,14,265,amber);
    }
    // Charging handle and right-hand mounting bracket.
    box(117,163,-58,46,55,281);
    box(145,182,2,24,130,202,steel[5][1],'#1a2227');
    box(171,203,-6,32,98,224,'#273236','#101719',black);
    for(let i=0;i<5;i++)top(173,201,33,109+23*i,116+23*i,black);
    box(119,147,35,68,87,231,'#323d41','#1a2022');
    // Ejection housing above the charging handle.
    box(103,190,-70,40,-27,262,'#30383b','#151b1f','#131a1c');
    box(108,186,33,56,-23,247,'#4a585c','#20282d','#131b1d');
    top(131,177,57,-8,204,'#070b0e');
    top(134,166,57,-5,186,'#182024');
    top(113,124,57,8,223,'#768688');
    box(129,178,55,64,196,230,'#2d3539','#1a2227','#0a1116');
    bolt(143,65,211,3.5);
    bolt(164,65,211,3.5);
    const R=can?153:125, roof=can?111:90;
    // Receiver casting, bevels, retaining pins, and painted stripe.
    box(-R,R,-127,roof-34,-72,322,'#30383b','#11171c','#121a1d');
    if(Math.abs(camX)>R){
      const s=Math.sign(camX),x=R*s;
      side(x,-16,roof-42,27,298,'#2b3437');
      side(x,4,roof-53,52,241,black);
      side(x,8,roof-56,75,233,'#353f42');
      side(x,4,roof-48,246,265,'#c18b32');
      side(x,0,roof-42,18,37,'#080f11');
      for (let z of [36,280])bolt(x,roof-49,z,3.8);
    }
    for(let s of [-1,1]){
      const x=R*s,b=(R-32)*s;
      poly([p(x,roof-34,-72),p(b,roof,-72),p(b,roof,322),p(x,roof-34,322)],
        grad(p(b,roof,146),p(x,roof-34,146),s===-1?[[0,'#65757b'],[.18,'#3d4a4d'],[1,'#192327']]:[[0,'#1f282a'],[1,'#0c1114']]));
      stroke(p(b,roof,-72),p(b,roof,322),s<0?'#a9b4af':'#657073',1.9);
      stroke(p(x,roof-34,-72),p(x,roof-34,322),'#626c70',2);
    }
    const R2=R-32;
    top(-R2,R2,roof,-72,322,grad(p(-R2,roof,0),p(R2,roof,0),[[0,'#4c595f'],[.22,'#36434a'],[.84,'#293438'],[1,'#20292d']]));
    const door=R2-13;
    box(-door,door,roof,roof+7,-20,248,'#121a1d',black,black);
    top(-door+4,door-4,roof+8,-16,244,grad(p(-door,roof,180),p(door,roof,180),[[0,'#627176'],[.06,'#414d51'],[.36,'#364246'],[1,'#253235']]));
    for(let s of [-1,1]){
      const x=(door-17)*s;
      box(x-10,x+10,roof+8,roof+15,0,231,'#3c494b','#161c1f','#172024','#758285');
      stroke(p(x-10,roof+15,12),p(x-10,roof+15,222),s<0?'#8d9b9c':'#5e6e73',1.4);
      for(let z of [29,198])bolt(x,roof+16,z,3.8);
    }
    // Top cover hinge.
    for(let s of [-1,1]){
      const x=(R2-15)*s;
      box(x-9,x+9,roof,roof+18,257,310,'#586264','#1a2226','#20282c');
      bolt(x,roof+8,256,4.1);
    }
    box(-R2+24,R2-24,roof,roof+11,262,302,'#344045','#222a2e','#141b1d');
    top(-R2+23,R2-23,roof+12,281,302,amber);
    for(let j=0;j<3;j++) {
      const x=-R2+28+13*j;
      poly([p(x,roof+12,281),p(x+6,roof+12,281),p(x+15,roof+12,302),p(x+9,roof+12,302)],'#303434');
    }
    stroke(p(-R2+24,roof+12,302),p(R2-24,roof+12,302),'#ffe497',1.1);
    // Rear notch, insulated mounting pad.
    box(-42,42,roof+8,roof+15,115,216,'#12191b','#101517',black);
    box(-33,33,roof+15,roof+23,125,194,'#343f42','#1a2326','#111719');
    for(let s of [-1,1]){
      const x=27*s;
      box(x-9,x+9,roof+20,roof+46,130,178,'#607176','#172125','#10161a');
      front(x-4,x+4,roof+33,roof+41,129,'#e6d694');
    }
    top(-31,31,roof+9,44,72,'#161d20');
    for(let i=0;i<7;i++){
      const x=-27+8*i;
      top(x,x+6,roof+10,50,65,i/7<heat?(heat>.8?'#ff7135':amber):'#485559');
    }
    for(let j=0;j<10;j++){
      const side=j%2?-1:1, x=side*(R2+1+Math.floor(j/2)*3),z=56+((j*257)%233);
      stroke(p(x,roof+R2-Math.abs(x),z),p(x-side*2,roof+R2-Math.abs(x)+2,z-6-j),'#cfdfda66',j%3===0?1.8:1.2);
    }
    // Small abrading marks along edges.
    stroke(p(-door+3,roof+8,88),p(-door+3,roof+8,133),'#c0c6be',1.2);
    stroke(p(-R,roof-34,44),p(-R,roof-34,98),'#bcc3bd',2);
    stroke(p(R2,roof,150),p(R2,roof,231),'#a1aaa9',1);
    g.restore();
    return {x:offset+u*tip[0],y:y0+u*tip[1]};
  }
  window.drawGun=drawGun;
})();
