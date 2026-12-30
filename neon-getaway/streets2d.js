// Rotating, metre-scale plan of the bay for phones without WebGL.
// The textured street, foliage, water and rooftops are all drawn just once.
export function makeStreets(blocks){
  const {PI,sin,cos,abs,max,min,floor,hypot}=Math;
  const tau=PI*2;
  let seed=2609;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function tile(w,h,k=10){
    const c=document.createElement('canvas');c.width=w*k;c.height=h*k;
    const g=c.getContext('2d');g.scale(k,k);return g;
  }
  function box(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function disk(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
  function line(g,x1,y1,x2,y2,w,c){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
  function poly(g,c,...p){g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()}
  function gradient(g,x,y,X,Y,...colors){
    const a=g.createLinearGradient(x,y,X,Y);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a
  }
  function bloom(g,x,y,r,color){
    const a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,color);a.addColorStop(1,color.slice(0,7)+'00');
    box(g,x-r,y-r,2*r,2*r,a);
  }
  const road=tile(80,80,12);
  box(road,0,0,80,80,'#44405d');
  for(let i=0;i<20000;i++)box(road,rnd()*80,rnd()*80,rnd()*.29,.09,rnd()<.5?'#bbb1f819':'#1715342e');
  road.translate(40,40);
  for(let i=0;i<4;i++){
    road.rotate(PI/2);
    for(let x of [-9.5,-4.85,0,4.85,9.5]){
      const c=gradient(road,x-2,0,x+2,0,'#1c123600','#17153058','#1c123600');
      box(road,x-2,10,4,30,c);
    }
    for(let x of [-9.12,9.12])box(road,x,10,.13,30,'#ece0d9ae');
    for(let x of [-.25,.085])box(road,x,14,.165,26,'#ffbd59');
    for(let z=16;z<40;z+=6)for(let x of [-4.83,4.63])box(road,x,z,.18,3.18,'#e6dcdfd9');
    for(let x=-8.57;x<8.5;x+=1.16)box(road,x,10.55,.71,2.51,'#fbe7ded8');
    box(road,.24,13.67,8.77,.22,'#fff1ded8');
    for(let x of [2.47,6.98]){
      box(road,x-.13,20,.26,2.25,'#fbeaddb8');
      poly(road,'#fbeaddb8',x,18.53,x+.75,20,x-.75,20);
    }
    for(let z of [16,34]){
      box(road,9.41,z,.41,1.18,'#181934');
      for(let j=0;j<8;j++)box(road,9.43,z+j*.15,.37,.048,'#a994aa');
    }
    // Sidewalk slabs and softly illuminated corner curbs.
    box(road,10,10,30,30,'#eed2c1');
    box(road,10.28,10.28,29.72,29.72,'#725977');
    box(road,10.43,10.43,29.57,29.57,gradient(road,10,10,24,23,'#eab4af','#b59ab0','#876f91'));
    for(let z=12.25;z<40;z+=2.45){
      box(road,10.49,z,29.51,.065,'#6446676b');box(road,z,10.49,.065,29.51,'#6446676b');
    }
    for(let z=12;z<20;z+=1.3)box(road,10,z,.24,.73,'#fa647b');
    for(let z of [15.55,33.42]){
      bloom(road,9.5,z,7.2,'#ff9a665e');
      line(road,11.35,z,9.36,z,.176,'#372546');
      disk(road,11.35,z,.28,'#4f3460');
      bloom(road,9.36,z,2.12,'#ffde82bc');
      disk(road,9.36,z,.29,'#fff3c6');
    }
    box(road,10.68,10.64,.52,1.38,'#24233f');
    disk(road,10.945,10.91,.186,i%2?'#ff3965':'#45ffd7');
    bloom(road,10.945,10.91,1.86,i%2?'#ff397490':'#51ffc990');
  }
  const water=tile(80,80,6);
  box(water,0,0,80,80,'#246692');
  for(let j=0;j<1400;j++){
    let x=rnd()*80,y=rnd()*80;
    line(water,x,y,x+.53+3*rnd(),y-.22,.09+rnd()*.12,rnd()>.5?'#8de7e559':'#172d741f');
  }
  const beach=tile(48,80,9);
  box(beach,0,0,48,80,gradient(beach,0,0,48,0,'#b691a2','#f4c4a2','#ffd7ab','#f1ab92','#68d7cf','#276d94'));
  for(let j=0;j<1700;j++)box(beach,rnd()*34,rnd()*80,.09+rnd()*.35,.083,'#91525e39');
  for(let i=0;i<4;i++)for(let j=0;j<400;j++){
    const a=t=>37+i*2.44+.77*cos(t*.15708+i)+.28*sin(t*.7854);
    line(beach,a(j*.2),j*.2,a(j*.2+.2),j*.2+.2,.085+rnd()*.21,'#fffcda90');
  }
  for(let y=8;y<80;y+=16){
    const x=16+rnd()*9;
    disk(beach,x-.86,y+1.12,2.5,'#89445f61');
    for(let z of [-1.64,1.64]){
      box(beach,x+1.68,y+z-.48,2.63,.96,'#fff0cd');box(beach,x+1.84,y+z-.37,2.33,.74,'#399895')
    }
    for(let j=0;j<12;j++){
      const a=j*PI/6,b=a+PI/6;
      poly(beach,j%2?'#fff8cc':y%32===8?'#f55382':'#319bbb',x,y,x+2.41*cos(a),y+2.41*sin(a),x+2.41*cos(b),y+2.41*sin(b));
    }
    disk(beach,x,y,.24,'#ffce83')
  }
  const palm=tile(10,10,16);palm.translate(5,5);
  for(let i=0;i<13;i++){
    palm.rotate(2.4);
    const r=2.48+rnd()*1.83;
    for(let k=0;k<16;k++){
      const t=k/16,x=t*r,y=t*t*.6,b=.64*sin(PI*t)**.7;
      line(palm,x,y,x+.65,y+b,.17,'#0a4c5a');
      line(palm,x,y,x+.52,y-b,.18,i%2?'#12887e':'#0e706a');
    }
    line(palm,0,0,r,.57,.068,'#69bca1');
  }
  disk(palm,0,0,.36,'#267661');disk(palm,.06,-.04,.2,'#9dcb88');
  const shade=tile(10,10,12);
  shade.drawImage(palm.canvas,0,0,10,10);shade.globalCompositeOperation='source-in';box(shade,0,0,10,10,'#170d325c');
  const palette=[
    ['#f2b697','#ac5472','#ff669c'],['#68d8cf','#39608b','#68fcfa'],
    ['#cfa8ee','#5d4b92','#c18fff'],['#fc9872','#a94363','#ffda71'],
    ['#a997c9','#454379','#5df8ff'],['#7a446e','#332040','#ff539d']
  ];
  const roofs=palette.map(([top,side,accent],i)=>{
    const g=tile(32,32,12);
    box(g,0,0,32,32,top);box(g,.42,.42,31.16,31.16,side);
    box(g,.68,.68,30.64,30.64,gradient(g,2,1,24,31,top,side));
    for(let j=1;j<32;j+=3.5){box(g,j,.7,.054,30.6,'#45255233');box(g,.7,j,30.6,.054,'#45255233')}
    box(g,2.3,3.2,21,17,'#26173e57');box(g,3.2,2.4,21,17,side);
    box(g,3.2,2.4,21,15.5,top);box(g,3.5,2.7,20.4,14.9,gradient(g,3.5,2.7,23.9,17.6,top,'#ac769c'));
    for(let n=0;n<9;n++)box(g,4.2+n*2.14,3.1,.06,14,'#48335424');
    for(let n=0;n<3;n++){
      let y=4.2+5.3*n;
      box(g,25.2,y+1.05,4.16,4.05,'#341d4377');box(g,25.67,y,4.16,4.05,'#cfbace');
      disk(g,27.74,y+2,1.56,'#3e3a60');disk(g,27.74,y+2,1.19,'#786c8c');
      for(let a=0;a<tau;a+=PI/3)line(g,27.74,y+2,27.74+1.13*cos(a),y+2+1.13*sin(a),.29,'#302b49');
    }
    if(i===1||i===0){
      box(g,5.1,4.6,16.72,9.54,'#ffe4c3');box(g,5.55,5.05,15.82,8.64,gradient(g,6,4,12,13,'#207da3','#58e3db'));
      for(let j=0;j<115;j++)box(g,6+rnd()*14,5.5+rnd()*7.9,.72,.081,'#edffff89');
      for(let j=0;j<6;j++)box(g,6.45+j*2.58,14.62,1.28,2.26,'#ffe8c6');
    }else{
      for(let j=0;j<5;j++)for(let k=0;k<3;k++){
        let x=4.33+j*3.84,y=4.45+k*4.23;
        box(g,x,y,3.4,3.73,'#43355e');box(g,x+.08,y+.12,3.22,1.55,'#464e84');
        line(g,x+.1,y+.21,x+3.1,y+.21,.12,'#949bd5');
      }
    }
    box(g,3,23.2,25,5.52,'#4426474a');
    box(g,3.4,22.75,25,5.52,'#2e244d');
    box(g,3.4,22.75,25,.17,accent);box(g,3.4,28.19,25,.15,accent);
    for(let j of [1.36,30.6]){box(g,.53,j,30.96,.08,accent);box(g,j,.53,.08,30.96,accent)}
    return g.canvas;
  });
  const names=['MOONRISE','LAGUNA','ARCADE','ECHO','ORBIT','VELVET','NOVA','AZURE','MARINA','PARADISE','PALMS','TROPIC'];
  const lots=blocks.map((b,i)=>{
    const {x,z,w,d}=b;
    let type=(i*17+floor(rnd()*6))%5,name=names[(i*13+2)%12];
    const contains=(X,Z)=>abs(X-x)<=w*.5+1&&abs(Z-z)<=d*.5+1;
    if(contains(-184,140)){name='VELVET';type=5}
    else if(contains(55,180)){name='DRIFT';type=1}
    else if(contains(-40,-30)){name='CASINO';type=3}
    else if(contains(215,40)){name='MOONRISE';type=0}
    else if(x>190){name=z>80?'PALMS':'LAGUNA';type=1}
    else if(x<-150&&z<-115){name='MARINA';type=4}
    else if(name==='VELVET')name='PARADISE';
    return {x,z,w,d,name,type,factor:(abs(x)+abs(z)<210?.36:.20)+rnd()*.08};
  });
  function tower(g,b,x,z,yaw){
    const {w,d,type,name}=b, [top,side,neon]=palette[type];
    const X=b.x-w/2,Z=b.z-d/2;
    const m=b.factor/max(1,hypot(b.x-x,b.z-z)/46),ox=(b.x-x)*m,oz=(b.z-z)*m;
    // The two camera-facing walls rise away from the viewer.
    function facade(a,h,A,H,n){
      const q=gradient(g,a,h,a+ox,h+oz,'#39294a',side,top);
      poly(g,q,a,h,A,H,A+ox,H+oz,a+ox,h+oz);
      const rows=min(6,max(1,floor(hypot(ox,oz)/1.68))),cols=max(2,floor(n/2.94));
      for(let j=0;j<rows;j++){
        const t=(j+.17)/rows,u=(j+.74)/rows;
        const xx=a+ox*t,zz=h+oz*t,X2=a+ox*u,Z2=h+oz*u;
        const dx=(A-a)/cols,dz=(H-h)/cols;
        for(let k=0;k<cols;k++){
          const x1=dx*(k+.08),x2=dx*(k+.88),z1=dz*(k+.08),z2=dz*(k+.88);
          poly(g,(k*3+j*7+type)%9===0?'#ffd994':'#473f69',xx+x1,zz+z1,xx+x2,zz+z2,X2+x2,Z2+z2,X2+x1,Z2+z1);
        }
      }
      line(g,a,h,A,H,.32,'#483252');line(g,a+ox*.18,h+oz*.18,A+ox*.18,H+oz*.18,.203,neon);
      line(g,a+ox*.94,h+oz*.94,A+ox*.94,H+oz*.94,.164,neon);
    }
    const xx=ox>=0?X:X+w,zz=oz>=0?Z:Z+d;
    if(abs(ox)>.1)facade(xx,Z,xx,Z+d,d);
    if(abs(oz)>.1)facade(X,zz,X+w,zz,w);
    g.drawImage(roofs[type],X+ox,Z+oz,w,d);
    g.save();g.translate(b.x+ox,b.z+oz+d*.296);
    if(cos(yaw)<0)g.rotate(PI);
    const size=min(3.26,d*.108,w*.93/name.length);
    g.font='900 '+size+'px sans-serif';g.textAlign='center';g.textBaseline='middle';
    g.fillStyle=neon;g.fillText(name,0,.123,w*.68);g.fillStyle='#fff3df';g.fillText(name,0,-.023,w*.68);
    g.restore();
  }
  function tree(g,a,b,r){
    g.drawImage(shade.canvas,a-r*.69,b-r*.25,r,r);
    g.drawImage(palm.canvas,a-r*.5,b-r*.5,r,r)
  }
  return function draw(g,x,z,yaw,scale,time){
    g.save();
    const m=g.getTransform(),k=max(.1,hypot(m.a,m.b)||scale);
    const cx=m.a*x+m.c*z+m.e,cy=m.b*x+m.d*z+m.f;
    const halfW=max(cx,g.canvas.width-cx)/k,halfH=max(cy,g.canvas.height-cy)/k;
    const u=abs(cos(yaw)),v=abs(sin(yaw));
    const rx=halfW*u+halfH*v+6,rz=halfW*v+halfH*u+6;
    const l=x-rx,R=x+rx,t=z-rz,B=z+rz;
    box(g,l,t,2*rx,2*rz,'#246692');
    if(l< -257||R>288||t< -257||B>257){
      for(let a=floor(l/80)*80;a<R;a+=80)for(let b=floor(t/80)*80;b<B;b+=80)
        g.drawImage(water.canvas,a,b,80.1,80.1);
      for(let j=0;j<18;j++){
        const b=z-72+8*j;
        line(g,296+5*sin(j*4+time*.41),b,299+6*sin(j*4+time*.41),b-.4,.122,'#fff4df98');
      }
    }
    const I=max(-3,floor((l+40)/80)),J=max(-3,floor((t+40)/80));
    const M=min(3,floor((R+40)/80)),N=min(3,floor((B+40)/80));
    g.save();g.beginPath();g.rect(-258,-258,516,516);g.clip();
    for(let i=I;i<=M;i++)for(let j=J;j<=N;j++)g.drawImage(road.canvas,i*80-40,j*80-40,80.048,80.048);
    for(let i of [-258,250]){
      box(g,i,-258,8,516,'#bb93a7');box(g,-258,i,516,8,'#bb93a7');
      box(g,i+.3,-258,.23,516,'#ffd4bb');box(g,-258,i+.3,516,.23,'#ffd4bb');
    }
    g.restore();
    if(R>=256){
      g.save();g.beginPath();g.rect(257,-258,49,516);g.clip();
      for(let j=J;j<=N;j++)g.drawImage(beach.canvas,257,j*80-40,48,80.09);
      g.restore();
    }
    const visible=[];
    for(const b of lots){
      const dx=b.x-x,dz=b.z-z;
      if(abs(dx)>rx+b.w*.5+6||abs(dz)>rz+b.d*.5+6)continue;
      b.distance=dx*dx+dz*dz;visible.push(b);
      box(g,b.x-b.w*.5-3.85,b.z-b.d*.5+4.4,b.w,b.d,'#170b3556');
      box(g,b.x-b.w*.5-1.64,b.z-b.d*.5+1.8,b.w,b.d,'#220f3c57');
    }
    visible.sort((a,b)=>b.distance-a.distance);
    for(const b of visible)tower(g,b,x,z,yaw);
    for(let i=I;i<=M;i++)for(let j=J;j<=N;j++){
      const a=i*80,b=j*80;
      for(let s of [-1,1]){
        if(abs(b+24*s)<256){
          tree(g,a-12.42,b+24*s,7.24);
          tree(g,a+12.31,b+24*s,6.8);
        }
        if(abs(a+25*s)<250){
          if(a===-160&&b===160&&s===-1){
            box(g,-186.1,145,4.2,5,'#a81459');
            for(let e of [-186.07,-182.02])line(g,e,145,e,150,.16,'#ffd77e');
          }else if(a!==80||b!==160||s!==-1)tree(g,a+25*s,b-12.38,6.68);
          if(a!==80||b!==160||s!==-1)tree(g,a+25*s,b+12.38,7.14);
        }
      }
      if(i===3&&abs(b)<250){
        tree(g,253.4,b,8.12);tree(g,262.5,b+14,9.1);tree(g,261,b-8,7.16);
        for(let off of [-36,35])if(abs(off+b)<256)tree(g,252.71,b+off,7.65);
      }
    }
    g.restore();
  };
}
