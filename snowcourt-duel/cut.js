// Full-screen finisher. All motions are sampled from the match clock.
function drawUltimate(c, s, art) {
  const id=s.a.id, alt=id>1, tint=alt?Forge.styles[id]:null;
  const t=s.t, mage=id===1, flip=s.a.face<0;
  if(t<=0 || t>=1.84)return;
  const sat=v=>Math.min(1,Math.max(0,v)), step=(a,b)=>sat((t-a)/(b-a)),
        ease=(a,b)=>1-(1-step(a,b))**3, ramp=(a,b)=>step(a,b)**2*(3-2*step(a,b)),
        rand=n=>{let x=Math.sin(n*27.671+3.5)*12436.7;return x-Math.floor(x)},
        pi=Math.PI,tau=2*pi,gold='#ffdb87',pale='#fff9da',ice=alt?tint.gem:mage?'#7cddff':'#68ffdd',
        light=alt?tint.gem:mage?'#3879ff':'#00c593',night=alt?'#080d21':mage?'#070c25':'#021d21';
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
    // Near-eye anchors in each 362px portrait, indexed by roster position.
    const pupils=[
      [222,110],[208,123],[224,132],[211,110],[240,111],[214,118],[207,109],[231,112],[219,125],[216,123],[214,112],[235,123],
      [193,128],[199,135],[220,119],[216,106],[204,94],[198,115],[208,107],[214,104],[232,135],[203,114],[200,115],[216,128],
      [214,122],[240,138],[227,137],[202,131],[236,105],[224,106],[239,122],[243,133],[223,104],[242,103],[228,100],[239,114],
      [208,139],[221,153],[196,115],[215,127],[227,102],[217,102],[201,103],[206,77],[221,108],[214,108],[215,121],[226,109]
    ][id];
    const size=2210-d*640, x=-(size-1440)*.73-105*(1-k)+285*exit,
          ex=x+size*(alt?pupils[0]/362:mage?.626:.714),ey=392-d*56-48*exit,
          y=ey-size*(alt?pupils[1]/362:mage?.444:.384);
    c.save();c.translate(x+(mage?size:0),y);if(mage)c.scale(-1,1);
    if(alt)drawFace(c,id,0,0,size,size);else c.drawImage(art.heroes,mage?887:0,0,887,887,0,0,size,size);c.restore();
    fill(gradient(0,605,1250,20,[night,night+'55',night+'00',night+'00']),0,0,1440,810);
    fill(gradient(0,424,0,735,['#03091600','#03091666','#030916dd']),0,400,1440,410);
    let shine=ease(.09,.25)*(1-ramp(.25,.56));
    if(shine>0)spark(ex,ey,shine*94,(alt||mage)?ice:'#ffae3c');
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
  function signature(){
    const hero=s.a, k=hero.kind, style=Forge.styles[id], r=id%7,
          charge=ease(.51,1), strike=ramp(1.12,1.47), launch=ease(1.29,1.65),
          wind=ramp(.63,1.13), drive=step(1.09,1.7)**2,
          bow=hero.type==='bow', whirl=k==='spin', crush=k==='crush', rush=k==='rush',
          far=bow||['orb','fire','bolt','drain'].includes(k), thrust=k==='pull'||rush,
          leap=crush?-126*Math.sin(pi*ramp(.68,1.42)):k==='launch'?-137*strike:0,
          x=730-172*wind+(far?32:thrust?610:260)*drive-164*(1-charge),
          y=720+leap+18*Math.sin(5*t), scale=2.08-.16*wind+.31*drive,
          main=style.main, trim=style.trim, gem=style.gem;
    function ring(x,y,rx,ry,col,w,ang=0,start=0,span=tau){
      c.beginPath();c.ellipse(x,y,rx,ry,ang,start,start+span);
      c.strokeStyle=col;c.lineWidth=w;c.stroke()
    }
    function shape(points,col){c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i]);c.closePath();c.fillStyle=col;c.fill()}
    function arc(x,y,rad,angle,width,sweep=.89){
      c.save();c.translate(x,y);c.rotate(angle);c.scale(rad,rad*sweep);
      // Tapered, curved blade with a thin gold rim.
      c.beginPath();c.moveTo(-1,.18);c.bezierCurveTo(-.43,-1.15,.8,-1.02,1,.14);
      c.bezierCurveTo(.68,-.86+width,.01,-1.13+width,-1,.18);
      c.fillStyle=gradient(-1,0,1,0,[gem+'00',gem+'de',pale,gem+'55']);c.fill();
      c.beginPath();c.moveTo(-1,.18);c.bezierCurveTo(-.43,-1.15,.8,-1.02,1,.14);c.strokeStyle=trim;c.lineWidth=.005;c.stroke();
      c.restore()
    }
    function arrow(X,Y,size,rot){
      c.save();c.translate(X,Y);c.rotate(rot);c.scale(size,size);
      shape([[-680,-4],[-40,-16],[-35,16],[-680,4]],gradient(-650,0,0,0,[gem+'00',gem+'ab',pale]));
      line([-368,0,0,0],pale,3);
      shape([[0,0],[-110,-33],[-80,0],[-110,33]],trim);
      shape([[0,0],[-81,0],[-110,-33]],'#fffff6');
      shape([[-14,0],[-101,24],[-78,0]],style.metal);
      for(let i=0;i<3;i++)line([-103-i*14,-17,-88-i*14,0,-103-i*14,17],gem,4);
      glow(-30,0,55,gem,.6);c.restore()
    }
    function lightning(X,Y,Z,W,n){
      let p=[X,Y];
      for(let i=1;i<19;i++){
        let q=i/19,noise=rand(i*3+n)*76-38+Math.sin(t*20+i*5)*16;
        p.push(X+(Z-X)*q+noise,Y+(W-Y)*q+noise*.6)
      }
      p.push(Z,W);line(p,gem+'35',28);line(p,gem+'99',10);line(p,pale,3)
    }
    c.save();
    const haloX=x-64,haloY=y-286;
    // Layered ornament behind the moving figure.
    c.save();c.translate(haloX,haloY);c.rotate(id*.37+wind*.35+t*.16);
    let radius=234+125*charge+82*drive;
    glow(0,0,radius*1.7,main,.38);
    for(let i=0;i<4;i++)ring(0,0,radius-i*14,radius-i*14,i%2?trim+'b6':gem+'77',i%2?1:3);
    for(let i=0;i<16;i++){
      c.rotate(tau/16);let h=radius-19;
      line([-17,h,0,h+21,17,h,0,h-21,-17,h],trim+'c7',2);
      shape([[-7,h],[0,h+10],[7,h],[0,h-10]],gem+'ab');
      line([18,h,53,h,62,h-8,72,h-8],trim+'aa',2)
    }
    c.restore();
    for(let i=0;i<4;i++){
      const rx=340+i*46+112*drive;
      ring(x,746,rx,rx*.118,gem+'70',1+i*.35,0,i*2+t*4,pi*1.4)
    }
    if(bow||rush){
      c.save();c.globalCompositeOperation='lighter';
      for(let i=0;i<7+(id%4);i++){
        const p=(t*1.65+rand(i+id))%1;
        c.globalAlpha=.36*charge;
        arrow(-340+p*2340,86+rand(i*31+id)*657,.42+rand(i+81)*.56,bow?.13:-.13)
      }c.restore()
    }
    if(k==='fire'){
      // A pair of flame wings fans open before the final charge.
      for(let j of [-1,1])for(let i=0;i<15;i++){
        let m=i/15, w=(790-m*270)*(charge+.13*strike), n=342+m*453-280*charge, sx=x+40,sy=533;
        c.beginPath();c.moveTo(sx,sy);
        c.bezierCurveTo(sx+j*201,380,sx+j*w*.8,n+186,sx+j*w,n-88+Math.sin(t*7+i)*19);
        c.quadraticCurveTo(sx+j*.76*w,n+260,sx,sy+29);
        c.fillStyle=gradient(sx,590,sx+j*w,n,[gem+'00','#ff5525bd',i%3?'#ffcb41':'#fffac4']);c.fill()
      }
    }
    const move=whirl?wind*1.06+strike*tau:crush?wind*.55:wind*.82;
    const model={...hero,mode:(bow||far||k==='launch')?'special':'attack',chain:3,t:.024+.087*wind+.206*strike,walk:0,h:0,face:1};
    function fighter(){c.save();c.globalCompositeOperation='source-over';Forge.draw(c,model,x,y,scale,.12+move+.12*strike,t);c.restore()}
    // Let the striker cross the bright rim during windup, then cut behind the impact.
    const inFront=t<1.34;
    if(!inFront)fighter();
    c.save();c.globalCompositeOperation='lighter';c.lineJoin='round';
    if(bow){
      for(let j=-1;j<=1;j++){
        if(k==='bolt'&&j)continue;
        let a=j*.22-.11-.015*r;
        arrow(1000+j*68+870*launch,342+j*62+Math.sin(a)*620*launch,j?.62:1.19,a)
      }
      for(let i=0;i<3;i++)ring(961,340,62+i*19,157+31*i,gem+'9c',3,.21,2*t+i,pi*1.63);
      spark(1000+731*launch,340-98*launch,66+43*strike,trim)
    }else if(k==='bolt'||k==='counter'){
      const X=925+60*strike;
      for(let i=0;i<5;i++)lightning(610+i*158,-70,X+Math.cos(i*9)*115,422+246*strike,i+id);
      for(let i=0;i<5;i++)ring(X,444,170+i*28,177+i*28,gem+'a8',i%2?4:2,0,t*4+i,3.25);
      spark(X,434,94+45*strike,gem);
      if(k==='counter')arc(839,480,421,1.08-.75*strike,.28)
    }else if(k==='orb'||k==='drain'){
      const X=948+395*drive,R=71+83*wind+270*drive;
      glow(X,382,347+182*drive,gem,.78);
      c.save();c.globalCompositeOperation='source-over';
      c.beginPath();c.arc(X,382,R,0,tau);c.fillStyle=gradient(X,382-R,X,382+R,[main,night,'#04061b']);c.fill();c.restore();
      for(let i=0;i<7;i++){
        const a=i*.87+t*(k==='drain'?-2:2);
        ring(X,382,R*(1+i*.227),R*(1-i*.09),i%2?trim:gem,3,a*.68,a,tau*.77);
        let v=322-i*21;
        spark(X+v*Math.cos(a),382+v*Math.sin(a),19,trim)
      }
      ring(X,382,R,R,pale,4);spark(X-56,384-R,66,trim)
    }else if(crush){
      let X=941,Y=622-430*(1-wind),z=ease(1.05,1.51);
      for(let i=0;i<4;i++)lightning(782+i*98,-56,X+(i-1)*41,Y,i+id);
      for(let i=0;i<7;i++)ring(X,Y,11+z*(258+73*i),10+z*(53+i*12),i%2?gem:trim,4-i*.44);
      for(let i=0;i<31;i++){
        let a=rand(id+i)*pi,L=(120+rand(21+i)*530)*z,xx=X+Math.cos(a)*L,yy=Y-Math.sin(a)*L;
        shape([[xx,yy],[xx+18,yy+9],[xx+16,yy+26],[xx-13,yy+41]],i%3?gem+'71':trim)
      }
      spark(X,Y,54+163*z,gem)
    }else if(k==='fire'){
      let X=883+604*launch,Y=392-70*drive;
      for(let i=0;i<7;i++)arc(X,Y,119+27*i,t*5+i*.83,.39,.85);
      glow(X,Y,319,'#ff480c',.88);spark(X,Y,109,'#ffdf68')
    }else if(thrust){
      if(k==='pull'){
        for(let i=0;i<6;i++){
          let a=3.3*t+i*.49;
          ring(913-131*strike,373,247+i*30,95+i*11,i%2?trim:gem,3,a,a,pi*1.45)
        }
      }else for(let i=-2;i<=2;i++)arrow(1132+540*launch-Math.abs(i)*93,367+i*91,i?.81:1.4,i*.09-.10);
      spark(1068+477*launch,355,78+35*wind,gem)
    }else{
      let n=whirl?6:k==='flurry'?5:3;
      for(let i=0;i<n;i++){
        const a=whirl?-.22+i*.09:((i&1)?1:-1)*(.83+.06*r)+i*.54+strike*2;
        arc(917+65*Math.sin(i*7),413+Math.cos(i*4)*64,362+i*39+72*strike,a,.12+.021*i,whirl?.31+.03*i:.77)
      }
      if(id===36){
        for(let i=-1;i<=1;i++)lightning(1047+i*147,-30,970+i*107,622,i+18)
      }
      spark(1032,431-148*strike,70+42*strike,gem)
    }
    if(inFront)fighter();
    if(launch>0){
      const X=1052,Y=405;
      for(let i=0;i<46;i++){
        let a=rand(i+128)*tau,p=58+launch*rand(38+i)*645;
        line([X+Math.cos(a)*p,Y+Math.sin(a)*p,X+Math.cos(a)*p*1.62,Y+Math.sin(a)*p*1.62],i%3?gem+'ac':trim,1+rand(i+99)*3)
      }
      glow(X,Y,396,gem,.48*launch);
    }
    c.restore();c.restore()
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
    c.font='bold 31px Court, serif';c.textAlign='left';c.fillStyle=gold;c.fillText(alt?s.a.name.split('').join(' '):mage?'诸 葛 亮':'关 羽',111,-1);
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
    if(alt)signature();else if(mage)bagua();else dragon();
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
