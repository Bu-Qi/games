// Full-screen finisher. All motions are sampled from the match clock.
function drawUltimate(c, s, art) {
  const t=s.t, mage=s.a.id===1, flip=s.a.face<0;
  if(t<=0 || t>=1.84)return;
  const sat=v=>Math.min(1,Math.max(0,v)), step=(a,b)=>sat((t-a)/(b-a)),
        ease=(a,b)=>1-(1-step(a,b))**3, ramp=(a,b)=>step(a,b)**2*(3-2*step(a,b)),
        rand=n=>{let x=Math.sin(n*27.671+3.5)*12436.7;return x-Math.floor(x)},
        pi=Math.PI,tau=2*pi,gold='#ffdb87',pale='#fff9da',ice=mage?'#7cddff':'#68ffdd',
        light=mage?'#3879ff':'#00c593',night=mage?'#070c25':'#021d21';
  const line=(pts,color,w=1)=>{c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.lineWidth=w;c.strokeStyle=color;c.stroke()},
        fill=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)},
        gradient=(x,y,X,Y,colors)=>{let g=c.createLinearGradient(x,y,X,Y);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g},
        glow=(x,y,r,color,a=1)=>{if(a<=0)return;c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(.4,color+'66');g.addColorStop(1,color+'00');fill(g,x-r,y-r,r*2,r*2);c.restore()},
        spark=(x,y,r,color)=>{
          glow(x,y,r,color,.7);c.save();c.translate(x,y);c.globalCompositeOperation='lighter';
          for(let i=0;i<2;i++){c.rotate(i?pi/2:-.08);let w=r*(i?.6:2.9);c.beginPath();c.moveTo(-w,0);c.lineTo(0,-.04*r);c.lineTo(w,0);c.lineTo(0,.04*r);c.fillStyle=color;c.fill()}c.restore()
        };
  function rush(x,y,power){
    c.save();c.translate(x,y);c.globalCompositeOperation='lighter';
    for(let i=0;i<106;i++){
      let angle=rand(i)*tau,l=rand(i+345),p=(rand(i+6)+t*(1.6+l*1.8))%1,
          r=65+540*p,w=.35+rand(i+85)**4*4;
      c.save();c.rotate(angle);c.globalAlpha*=power*p*(.24+.5*l);
      c.beginPath();c.moveTo(r,0);c.lineTo(r+270+l*380,-w);c.lineTo(r+420+l*380,w*1.6);
      c.fillStyle=i%5?ice:gold;c.fill();c.restore();
    }c.restore()
  }
  function eye(){
    const k=ease(0,.17), exit=ramp(.51,.77), d=ease(.05,.61);
    const half=(85+245*k+65*d)*(1-exit);
    c.save();c.beginPath();c.moveTo(0,495-half);c.lineTo(1440,315-half);
    c.lineTo(1440,315+half);c.lineTo(0,495+half);c.closePath();c.clip();
    const size=2210-d*640, x=-(size-1440)*.73-105*(1-k)+285*exit,
          ex=x+size*(mage?.626:.714),ey=392-d*56-48*exit,
          y=ey-size*(mage?.444:.384);
    c.save();c.translate(x+(mage?size:0),y);if(mage)c.scale(-1,1);
    c.drawImage(art.heroes,mage?887:0,0,887,887,0,0,size,size);c.restore();
    fill(gradient(0,605,1250,20,[night,night+'55',night+'00',night+'00']),0,0,1440,810);
    fill(gradient(0,424,0,735,['#03091600','#03091666','#030916dd']),0,400,1440,410);
    let shine=ease(.09,.25)*(1-ramp(.25,.56));
    if(shine>0)spark(ex,ey,shine*94,mage?ice:'#ffae3c');
    c.restore();
    let band=gradient(0,0,1440,0,[gold,ice,pale,ice,gold]);
    for(let side of [-1,1]){
      let h=side*half;
      line([0,495+h,1440,315+h],band,4);
      line([0,495+h+side*8,1440,315+h+side*8],gold,1);
    }
  }
  function bagua(){
    const z=ease(.56,1.1),strike=step(1.26,1.75)**2;
    c.save();c.translate(826-74*strike,398);
    c.scale(.37+.61*z+strike*1.29,.37+.61*z+strike*1.29);
    c.rotate(2.4*z+t*.38+strike*.97);
    const circle=(r,col,w)=>{c.beginPath();c.arc(0,0,r,0,tau);c.lineWidth=w;c.strokeStyle=col;c.stroke()};
    let sigils=[7,3,5,1,0,4,2,6];
    glow(0,0,396,light,.44);circle(331,ice,4);circle(320,gold,1.8);circle(223,gold,2);circle(211,ice,4);
    for(let i=0;i<8;i++){
      c.save();c.rotate(i*pi/4);
      for(let j=0;j<3;j++){
        let y=-297+j*21;
        if(sigils[i]&(1<<j))fill(pale,-58,y,116,12);
        else {fill(pale,-58,y,49,12);fill(pale,9,y,49,12)}
      }
      c.rotate(pi/8);line([0,-234,0,-316],ice,3);line([-7,-337,0,-357,7,-337,0,-331,-7,-337],gold,2);
      c.restore()
    }
    c.rotate(-3.8*t);
    for(let i=0;i<96;i++){
      c.rotate(tau/96);fill(i%4?ice:gold,-1.5,342,3,i%4?7:18);
    }
    for(let n=0;n<2;n++){
      let pts=[];for(let j=0;j<=8;j++)pts.push(199*Math.cos(j*pi/4),199*Math.sin(j*pi/4));
      line(pts,n?gold:ice,2.5);c.rotate(pi/8)
    }
    circle(143,ice,1.8);circle(130,pale,3);
    c.beginPath();c.arc(0,0,120,-pi/2,pi/2);c.arc(0,60,60,pi/2,pi*1.5);
    c.arc(0,-60,60,pi/2,-pi/2,true);c.fillStyle='#c7f4ff';c.fill();
    for(let sign of [-1,1]){
      c.beginPath();c.arc(0,sign*60,16,0,tau);c.fillStyle=sign===1?'#c7f4ff':night;c.fill()
    }
    c.restore();
    // A continuous electric field with smoothly drifting irregular branches.
    c.save();c.globalCompositeOperation='lighter';c.lineJoin='round';
    const bolt=(x,y,X,Y,seed,w)=>{
      let pts=[x,y],dx=X-x,dy=Y-y;
      for(let i=1;i<17;i++){
        let p=i/17,amp=(rand(seed+i)-.5)*.17+Math.sin(i*9.62+t*22+seed)*.025;
        pts.push(x+p*dx+dy*amp,y+p*dy-dx*amp)
      }
      pts.push(X,Y);
      line(pts,'#2d5eff4d',w*5);line(pts,'#5eacff88',w*2.1);line(pts,'#e9ffff',w)
    };
    let rise=ramp(.6,1.12);
    for(let i=0;i<7;i++){
      let a=i*tau/7+t*.58;
      bolt(820+Math.cos(a)*770,402+Math.sin(a)*770,820+Math.cos(a)*(390-rise*265),402+Math.sin(a)*(390-rise*265),i*17,1.3+rise*1.8);
    }
    let power=ease(1.12,1.38),end=405+power*534;
    if(power){
      bolt(935,-75,711,end,9,6+10*power);
      bolt(702,-104,850,end,96,4+4*power);
      bolt(801,345,1320,800,37,3+power);
    }
    spark(816,403,58*rise+power*195,ice);
    c.restore()
  }
  function dragon(){
    const charge=ease(.48,1.02), lunge=step(1.10,1.78)**2.6;
    let w=654+668*charge+3230*lunge, ex=80+1134*charge-405*lunge,
        ey=459-charge*153+180*lunge-92*Math.sin(2.9*lunge);
    glow(ex-190,ey+105,685,light,.52);
    c.save();c.translate(ex,ey);c.rotate(-.24+.20*charge+.28*lunge);
    c.drawImage(art.dragon,-.87*w,-.175*w,w,.5*w);
    spark(0,0,32+17*charge+95*lunge,'#ffae33');c.restore();
    c.save();c.globalCompositeOperation='lighter';c.translate(693,451);c.scale(1.78,.68);
    for(let i=0;i<7;i++){
      let a=t*(3.5+i*.19)-i*.28;
      c.beginPath();c.arc(0,0,340+13*i+100*lunge,a,a+2.02);c.strokeStyle=i%3?'#beffdf6b':'#ffe198b5';c.lineWidth=i%3?1.8:4;c.stroke()
    }c.restore()
  }
  function title(){
    const f=ease(.095,.30),end=ramp(1.26,1.51),k=ramp(.55,.83);
    c.save();c.globalAlpha*=f*(1-end);c.translate(86-315*(1-f)-180*end,594+k*48);
    c.scale(1-.26*k,1-.26*k);
    if(flip){c.translate(587,0);c.scale(-1,1)}
    fill(gradient(-120,-20,697,-20,['#01081600','#010816db','#010816b8','#01081600']),-120,-123,815,217);
    c.save();c.transform(1,-.045,-.105,1,0,0);
    let shine=gradient(0,-93,0,68,['#ffde80','#fffde0','#ffcf60','#be6a1a','#ffde86']);
    c.font='bold 136px Court, serif';c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';
    c.strokeStyle='#0a1019';c.lineWidth=11;c.strokeText(s.a.ult,0,3);
    c.lineWidth=2;c.strokeStyle='#fff4c5';c.strokeText(s.a.ult,0,0);
    c.fillStyle=shine;c.fillText(s.a.ult,0,0);
    let grad=gradient(-20,0,650,0,[gold,pale,gold,'#ffda8500']);
    line([-20,81,650,81],grad,3);line([0,88,450,88],grad,1);
    c.restore();
    c.save();c.translate(10,-101);fill('#a22218',0,-24,87,43);c.strokeStyle='#f9c06b';c.lineWidth=1.6;c.strokeRect(3,-21,81,37);
    c.font='bold 28px Court, serif';c.fillStyle=pale;c.textAlign='center';c.textBaseline='middle';c.fillText('奥 义',44,-1);
    c.font='bold 31px Court, serif';c.textAlign='left';c.fillStyle=gold;c.fillText(mage?'诸 葛 亮':'关 羽',111,-1);
    c.restore();c.restore()
  }
  c.save();
  if(flip){c.translate(1440,0);c.scale(-1,1)}
  const open=ease(0,.11),reveal=ease(.47,.76),out=ramp(1.655,1.84);
  c.globalAlpha*=open*(1-out);
  fill(gradient(0,0,0,810,['#02050e',night,'#02050e']),0,0,1440,810);
  if(reveal>0){
    c.save();c.globalAlpha*=reveal;
    const x=mage?820:529, y=mage?405:465;
    glow(x,y,740,light,.48);
    rush(x,y,.83);
    if(mage)bagua();else dragon();
    c.restore()
  }
  if(t<.77)eye();
  c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<78;i++){
    let v=rand(20+i),p=(rand(93+i)+t*(.6+v)+.75*step(1.21,1.78)**2)%1,
        x=p*2260-400,y=rand(7+i)*1000-100-p*93;
    let w=15+v**4*373;
    line([x-w,y+w*.123,x,y],i%3?'#ffdd9677':ice+'66',.5+v**2*2);
    if(i%5===0)fill(pale,x,y-1,6,3)
  }
  c.restore();
  const bars=55*open*(1-out);
  fill('#03050a',0,0,1440,bars);fill('#03050a',0,810-bars,1440,bars);
  if(t>.095&&t<1.51)title();
  c.restore();
  if(t>1.53){
    c.save();let e=ease(1.53,1.76),a=(1-ramp(1.713,1.84))*e;
    c.globalAlpha*=a;c.globalCompositeOperation='lighter';
    let x=flip?1440-1560*e:1560*e, y=750-690*e;
    let shaft=flip?[1550,780,x,y]:[-110,780,x,y];
    line(shaft,light+'59',95);line(shaft,ice+'ba',22);line(shaft,pale,7);spark(x,y,168,ice);
    glow(760,413,820,ice,.39);c.restore()
  }
}
