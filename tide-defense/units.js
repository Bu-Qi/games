/* Original coastal units. The static hulls are cached, moving parts run on the scene clock. */
(() => {
  'use strict';
  const {PI,cos,sin,abs,max,min}=Math, tau=PI*2;
  const dim={boat:[200,110],tank:[200,112],soldier:[100,195],heli:[240,110],boss:[500,200]};
  const black='#10191e', dark='#243239', hot='#fc5b2c', pale='#e9dfba', glint='#fff0c5';
  const cache=Object.create(null);
  let g, flipped, detailStep;
  function poly(fill,...coords){
    g.beginPath(); g.moveTo(coords[0],coords[1]);
    for(let i=2;i<coords.length;i+=2) g.lineTo(coords[i],coords[i+1]);
    g.closePath(); g.fillStyle=fill; g.fill();
  }
  function line(color,w,...coords){
    g.beginPath(); g.moveTo(coords[0],coords[1]);
    for(let i=2;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1]);
    g.strokeStyle=color; g.lineWidth=w; g.stroke();
  }
  function rect(c,x,y,w,h){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function dot(c,x,y,rx,ry=rx,angle=0){
    g.beginPath();g.ellipse(x,y,rx,ry,angle,0,tau);g.fillStyle=c;g.fill();
  }
  function grad(y1,y2,...colors){
    const L=g.createLinearGradient(0,y1,0,y2);
    colors.forEach((c,i)=>L.addColorStop(i/(colors.length-1),c));return L;
  }
  function num(s,x,y,size,sk=0){
    g.save();g.translate(x,y);g.transform(1,sk,0,1,0,0);if(flipped)g.scale(-1,1);
    g.font='900 '+size+'px sans-serif';g.textAlign='center';g.textBaseline='alphabetic';
    g.fillStyle='#e9e4d4b8'; g.fillText(s,0,0);g.restore();
  }
  function chevron(x,y,k=1){
    g.save();g.translate(x,y);g.scale(k,k);
    poly('#2a2120',-9,-6,0,-2,9,-6,9,1,0,6,-9,1);
    poly(hot,-8,-5,0,-1,8,-5,8,0,0,5,-8,0);g.restore();
  }
  function rivets(x,y,dx,dy,n,r=.85){
    for(let i=0;i<n;i++,x+=dx,y+=dy){
      dot('#111e23ab',x,y+.6,r);dot('#f9eccaad',x,y-.3,r*.8);
    }
  }
  function flare(x,y,r,f){
    if(f<=0)return;
    g.save();g.translate(x,y);g.scale(r,r);g.globalAlpha*=min(1,f*2);
    const q=g.createRadialGradient(0,0,.4,0,0,2.5);
    q.addColorStop(0,'#fffbcb');q.addColorStop(.22,'#ffbe41da');q.addColorStop(.48,'#ff792768');q.addColorStop(1,'#ff601100');
    dot(q,0,0,2.5);poly('#fff8ba',-.5,-.25,.25,-.33,.56,-1.1,.6,-.3,2.1,-.1,.7,.21,1.1,1.05,.2,.37,-.5,.55);
    dot('#fff',.12,0,.56,.36);g.restore();
  }
  function wake(x,y,w,h,t,id,mv){
    const phase=t*4+id;
    dot('#152a348a',x,y,w*.5,h*.76);
    g.save();g.translate(x,y);g.scale(w,h);
    for(let i=0;i<3;i++){
      const z=((phase*.13+i*.33)%1+1)%1;
      line('rgba(222,250,249,'+(.45*(1-z))+')',.06,
        -.51,-.31+z,-.38,-.43+z,-.22,.05+z,.08,.33+z,.29,.12+z,.46,-.13+z,.52,-.14+z);
    }
    g.restore();
    for(let i=0;i<26;i+=detailStep){
      const a=i*.447,b=sin(a*11.9),q=(phase*.41+i*.619)%1;
      const dx=(i/26-.48), dy=.19-abs(dx)*.74+.19*b;
      const v=mv?1:.27;
      dot(i%3?'#f5fffdad':'#a3dbdce3',x+dx*w,y+h*(dy-v*q*(1-q)*3),
          w*(.013*detailStep+.012*(1+b)),h*(.09+.028*cos(a*3)));
      if(mv&&i%2===0)dot('#fdfaf6af',x+(dx+.04*q)*w,y+h*(dy-6*q*(1-q)),1.1-.4*b);
    }
  }
  function shadow(x,y,w,h){
    dot('#172a3080',x,y,w,h);dot('#16191066',x,y,w*.8,h*.73);
  }
  function boat(){
    // Rear bridge and antenna
    line(dark,1.5,26,31,25,3);line(black,1,52,33,55,7);
    line(dark,1.6,20,13,34,13);rect('#c5c7ae',21,11,12,1.5);
    rect('#10191e',35,17,4,10);rect('#f26137',35,15,4,3);
    poly(black,6,38,62,28,192,58,110,92,6,66);
    poly('#838e8e',40,31,67,26,193,54,185,64,56,39);
    line('#ebe0c4',2,42,32,68,27,193,54);
    poly('#354650',41,34,68,30,186,56,182,60);
    poly(grad(17,51,'#a2a497','#41545b','#25323a'),13,23,42,21,62,26,64,46,13,47);
    poly('#344751',41,22,62,26,63,45,42,41);
    poly('#b2b5a2',9,22,33,17,59,21,64,25,40,23,9,25);
    line(pale,1.4,9,22,33,17,58,21);
    poly('#0c202d',15,26,39,24,40,32,16,34);
    poly('#153644',43,25,59,28,60,35,43,32);
    line('#89bece',1.4,16,27,38,25);line('#587e8b',1.4,44,26,58,29);
    line('#b1a891',1.8,26,25,26,34);line('#72818a',1.6,51,26,51,35);
    for(let i=0;i<4;i++)line('#222f35',1.3,19,36+2*i,36,35+2*i);
    // Troops inside the boat
    for(let i=0;i<11;i++){
      const x=50+i*10.4,y=31+i*2.05+(i%2)*4;
      g.save();g.translate(x,y);
      line(black,1.7,5,10,8,-8);rect(black,6,-5,3,6);
      poly('#303931',-8,6,-3,3,5,4,8,8,9,18,-9,18);
      poly('#767360',-6,6,-3,4,4,5,2,8,-7,9);
      dot('#232926',0,1,4.4,5);rect('#955f43',0,1,3.7,3);
      dot('#42483b',0,-1,5.4,3.8);dot('#92907a',-1.5,-2.3,3,1.4);
      line(black,1.8,-5,0,5.5,0);g.restore();
    }
    // Hull and reinforced portside fenders
    poly(grad(40,101,'#62737a','#34464f','#17272e'),5,35,109,63,112,105,13,74);
    poly('#182328',13,68,111,98,112,106,14,75);
    poly('#932e1e',13,70,110,100,112,104,14,74);
    poly('#a4a896',4,34,18,32,118,59,108,66);
    line('#ecddb8',1.4,4,34,108,64);line('#273238',2,6,38,108,67);
    line('#82999c',1.3,12,65,108,94);
    for(let i=0;i<5;i++){
      const x=13+19*i,y=40+5.2*i;
      poly('#28373b',x-2,y,x+1,y+1,x+6,y+30,x+2,y+28);
      line('#93a095',1,x-2,y,x+2,y+27);
      rivets(x,y+4,1,8,3,.8);
    }
    for(let i=0;i<2;i++){
      const x=29+51*i,y=58+16*i;
      line('#11181c',2,x-5,y-21,x,y-11);
      dot('#162124',x,y,7,11,-.26);dot('#39474b',x,y-1,5.8,9,-.26);
      dot('#0c1518',x,y,3.2,5.7,-.26);
    }
    // Bow ramp
    poly('#0e181d',103,63,196,52,185,97,110,106);
    poly(grad(55,101,'#829198','#41525b','#263c45'),110,64,191,56,181,94,115,101);
    poly(grad(62,98,'#445863','#1d2c33'),119,67,184,61,177,91,121,98);
    for(let i=0;i<8;i++){
      const x=121+i*8.4;line('#65777c',1.4,x,68-i*.8,x+1.7-1.08*i,96-i*.85);
    }
    line('#a5aaa3',2,119,68,184,61);line('#a6b2ae',1.5,121,98,178,92);
    line('#cec3a4',2,105,63,194,53);line('#bcc0ad',1.5,105,64,111,101);
    line('#141b20',3,116,62,121,99);line('#141b20',3,186,57,178,95);
    rivets(124,64,10,-1,6);rivetLamps();
    chevron(150,78,1.4);
    function rivetLamps(){
      for(let i=0;i<2;i++){ const x=i?188:112,y=i?61:69;
        dot('#101f25',x,y,4,3);dot('#fb7636',x,y,2.9,2.2);dot('#fffbd1',x-.65,y-.5,1.45);
      }
    }
  }
  function tank(){
    line('#373c31',1,59,32,53,1.8);line('#373c31',1.2,71,32,67,5);
    // Rear tread train
    poly('#111612',6,66,38,60,169,68,182,80,178,101,162,106,113,110,27,91,9,83);
    for(let i=0;i<6;i++){
      const x=18+i*15,y=77+i*3.4;
      dot('#101916',x,y,10,13);dot('#545449',x,y,8,10);
      dot('#29302a',x,y,6.5,8);dot('#76745d',x,y,3,4);
      rivets(x-1,y-5,0,9,2);
    }
    line('#282c27',5,8,66,11,81,22,90,99,108,112,107);
    line('#77725b',1.5,9,65,12,81,22,89,98,107);
    for(const x of [94,158]){
      poly('#131918',x,73,x+27,71,x+24,102,x+21,107,x,109,x-4,95);
      for(let i=0;i<7;i++){
        const y=78+i*4.5;
        line('#55544a',2,x-2+i*.35,y,x+24-i*.42,y-2);
        line('#80775b',1,x+2,y-1,x+11,y-2);
      }
    }
    // Sloped glacis and lower skirt
    poly('#292f25',20,47,91,42,172,56,186,72,177,94,101,101,27,80);
    poly(grad(51,94,'#777860','#434737','#282e24'),78,57,161,51,184,71,177,91,98,98);
    poly('#8c8a68',17,47,91,39,164,51,79,61);
    poly('#1b2420',80,59,170,51,183,63,91,73);
    poly('#687055',80,59,166,52,178,60,93,68);
    poly('#343c30',109,65,149,60,161,69,123,75);
    poly('#50523e',16,48,82,60,96,77,91,94,11,72,6,63);
    for(let i=0;i<5;i++){
      const x=8+i*16,y=49+i*3.3;
      poly(i%2?'#555845':'#62654d',x+3,y,x+18,y+3,x+21,y+20,x,y+16);
      line('#aaa178',1,x,y+16,x+3,y,x+17,y+3);rivetCorner(x,y);
    }
    function rivetCorner(x,y){rivetPair(x+5,y+4);rivetPair(x+7,y+14)}
    function rivetPair(x,y){rivet(x,y);rivet(x+7,y+1.5)}
    function rivet(x,y){dot('#23261f',x,y,1.6);dot('#a89f78',x-.5,y-.5,.85)}
    line('#23251f',4,94,78,184,69);line('#9b956e',1.5,93,76,184,67);
    for(let i=0;i<2;i++){
      const x=102+i*66,y=69-6.5*i;
      poly('#262e28',x-13,y,x+11,y-2,x+16,y+7,x-11,y+10);
      dot('#0d1618',x,y+4,5.7,4.5);dot('#ffa34a',x,y+4,3.8,3);dot('#fff3b3',x-1,y+3,2.4,1.9);
      dot('#171f1c',x+2,y+17,5,4);dot('#716f58',x+2,y+17,3.2,2);
    }
    chevron(135,83,1.1);
    // Turret and optics
    dot('#1e241d',87,50,48,12);
    poly('#252b22',30,29,60,20,111,19,140,30,145,49,90,59,31,47);
    poly('#6d7357',32,28,62,20,111,20,139,30,91,36);
    poly('#4b513c',31,29,92,35,88,56,30,46);
    poly(grad(30,58,'#686e53','#31382b'),91,35,138,29,143,48,88,57);
    for(let i=0;i<4;i++){
      const x=31+i*14;
      poly(i%2?'#676b51':'#565e44',x,29+i*1.4,x+13,30.5+i*1.4,x+11,45+i*2.3,x-3,43+i*2.3);
      line('#aaa27e',1,x,29+i*1.4,x+13,30.5+i*1.4);
    }
    line('#bdb188',1.3,31,28,60,20,111,20);line('#8b9271',1.3,90,34,137,28);
    rect('#30392d',54,16,26,9);dot('#8e8e70',67,16,13,3.3);
    rect('#131c1d',57,17,17,4);rect('#774a2a',60,17,10,2);
    rect('#252e25',84,14,13,10);rect('#101914',78,10,36,4);rect('#111a1e',108,11,21,2.2);
    rect('#717458',82,8,19,3);rect('#161d18',125,10,6,4);
    poly('#303527',88,26,104,24,110,33,95,36);
    rect('#182224',93,27,11,5);rect('#bd4d2d',95,27,7,2);
    // Main barrel
    dot('#1b231e',121,41,16,12);dot('#5b604c',124,40,13,11);
    poly(grad(34,49,'#9c9678','#63674c','#34382a','#151c18'),122,34,193,39,193,49,122,48);
    for(const x of [128,134,140,172,186]){
      const y=34+(x-122)*.07;
      poly('#2e3228',x,y-1,x+4,y-1,x+3,50,x-1,50);line('#9d9a7a',1.2,x,y,x-1,47);
    }
    dot('#343b30',192,44,6,7);dot('#0d1510',193,44,4.4,5.2);
  }
  function torso() {
    // Rucksack, utility vest, scarf
    poly('#18251f',12,46,17,35,35,37,65,40,80,62,68,111,18,103);
    poly('#474b35',11,46,20,35,33,39,28,91,10,85);line('#8d885f',2,13,46,21,37,33,40);
    poly('#252921',18,44,39,37,59,37,73,45,68,108,21,105);
    poly(grad(39,100,'#848468','#4b5439','#2d3326'),19,49,32,39,58,41,69,49,62,101,24,101);
    poly('#2c3024',24,49,35,42,40,60,56,59,61,44,69,52,64,99,27,99);
    line('#786c46',5,32,44,38,60,55,59,62,46);
    poly('#5d6141',35,58,59,57,61,81,34,81);
    for(let i=0;i<3;i++){
      const x=26+13*i;
      rect('#222821',x,75,13,25);rect(i%2?'#7d754e':'#646340',x+1,75,11,21);
      rect('#4b4b30',x+1,80,11,4);rect('#a19568',x+2,76,10,1.5);
    }
    rect('#201e1d',20,98,46,9);rect('#827857',43,99,11,7);rect('#333627',45,100,7,4);
    poly('#3b4029',33,30,61,31,68,42,49,54,31,46);
    line('#a69c74',3,34,38,48,45,64,39);
    // Ballistic helmet, eye protection
    dot('#262622',48,24,17,20);
    poly('#a26a43',39,20,62,18,65,32,58,40,46,39);
    poly('#382e24',42,30,64,29,62,39,52,43,44,40);
    dot('#756547',35,24,6,9);rect('#222724',32,19,8,13);
    dot('#20281d',48,17,20,16);
    poly(grad(2,20,'#a7a17d','#5e6247','#3c4733'),28,19,30,10,36,4,48,1,59,3,66,9,69,18);
    poly('#3d4c36',34,8,43,4,50,9,47,15,37,16);rect('#272e27',49,7,10,12);
    rect('#747257',51,7,7,6);
    line('#141c19',4,28,19,53,16,70,18);
    poly('#141716',40,20,65,19,66,27,59,29,50,26,43,29);
    line('#7e9b9f',2,43,22,51,21);line('#dd9760',2,55,21,63,21);
    line('#1f241f',3,33,30,41,37,53,36);
  }
  function infantry(t,id,mv,f){
    g.lineJoin="round";g.lineCap="round";
    const phase=t*10+id*2.9, stride=mv?sin(phase):.37;
    shadow(47,186,40,7);
    const lift=mv?abs(cos(phase))*4:0;
    for(let i=-1;i<=1;i+=2){
      const s=stride*i, hip=45+i*11, knee=45+i*20+s*6, foot=45+i*24-s*8;
      const ky=143-max(0,s)*12-lift, fy=185-max(0,-s)*21;
      line('#1c231d',20,hip,102-lift,knee,ky,foot,fy-6);
      line('#50543d',15,hip-2,103-lift,knee-2,ky,foot-2,fy-8);
      poly('#756d4d',hip-6,108-lift,hip+4,110-lift,knee-4,ky-4,knee-10,ky-4);
      line('#353929',5,knee-5,ky+9,foot-3,fy-7);
      dot('#222820',knee,ky,10,11);dot('#716a4d',knee-1,ky-2,8,8);
      line('#343b2e',2,knee-8,ky-3,knee+6,ky-3);
      poly('#151a19',foot-10,fy-19,foot+8,fy-20,foot+9,fy-6,foot+16,fy-1,foot+15,fy+5,foot-10,fy+4);
      line('#494537',3,foot-8,fy-13,foot+6,fy-14);
    }
    g.save();g.translate(stride*1.5,1-lift);
    paint('torso',torso,100,110,0);
    // Arm and carbine
    line('#21271f',20,64,52,73,83,69,75);line('#626447',14,63,52,72,83,69,75);
    g.save();g.translate(44,65);g.rotate(.29-f*.27+.035*stride);
    rect(black,-19,-6,55,13);rect('#4b5247',-13,-5,47,4);rect('#121b18',25,-4,30,6);
    rect('#1e221c',48,-7,9,10);rect('#141918',1,-12,19,7);rect('#616458',3,-12,13,2);
    poly('#191e1b',11,4,20,5,23,22,12,24);rect('#1f251e',-2,5,6,14);
    dot('#454535',28,6,7,9);line('#88805e',2,25,5,29,1);flare(57,-2,9,f);g.restore();
    line('#20261e',20,24,53,17,81,43,72);line('#626344',14,24,53,17,81,43,72);
    dot('#3b432d',17,81,9,9);dot('#767456',17,81,7,6);
    dot('#262e23',42,72,10,8);dot('#554e3c',44,70,8,6);line('#948967',2,21,48,15,64);
    dot('#353d2d',22,55,9,9);chevron(22,55,.75);
    g.restore();
  }
  function helicopter(){
    // Tail boom, empennage
    poly('#192628',13,24,31,23,39,40,132,51,120,69,36,49,28,62,21,60,23,46);
    poly('#5b6552',14,26,28,25,38,41,114,50,102,57,26,44);
    poly('#8b9076',16,26,28,25,37,40,102,48,101,51,34,42);
    poly('#2e3429',30,42,51,43,60,50,36,48);poly('#292e26',77,47,90,48,95,57,81,55);
    poly(hot,18,31,32,30,34,34,20,35);
    poly('#222b28',54,43,65,43,56,53,32,54,32,51);
    line('#a49c83',1.2,34,51,61,44);
    // Rotor spindle
    rect('#1e2625',126,19,6,21);rect('#4d544c',128,17,2,15);
    line(black,2,119,39,128,19,139,37);rect('#202727',120,18,18,5);rect('#858773',122,17,13,2);
    // Fuselage and armoured belly
    poly('#182523',79,49,97,37,138,34,173,38,199,47,215,60,226,66,222,76,195,81,173,87,116,85,95,73);
    poly(grad(35,80,'#8d9077','#505b46','#29352c'),86,48,104,39,136,36,177,40,200,50,220,65,203,74,142,72,105,66);
    poly('#404736',88,50,102,42,119,44,117,53,99,57);
    poly('#333c31',131,38,150,38,163,51,156,68,137,59,144,55);
    poly('#747661',156,62,186,65,178,77,154,75);
    poly('#30372d',95,62,128,67,137,79,104,74);
    line('#9d9c81',1.6,94,42,113,37,144,35,176,39);
    // Turbine intakes, exhaust, canopy
    poly('#202c29',88,33,112,33,125,29,149,30,158,40,154,48,105,49,90,42);
    poly('#697563',92,34,112,34,124,31,146,32,151,36,113,39,94,39);
    dot('#20261e',91,38,5,5);dot('#161919',92,38,3.5,4.2);
    for(let i=0;i<10;i++)line('#1a2320',2,117+3*i,38,115+3*i,46);
    line('#a9a488',1,116,38,145,38);
    poly('#111d21',149,35,177,37,199,46,217,63,185,63,154,54);
    const glass=grad(37,62,'#90bccc','#365462','#13242d','#253b42');
    poly(glass,153,37,173,39,180,58,157,52);poly(glass,177,40,197,48,212,61,185,60);
    line('#b4d9db',1.2,154,38,171,39,176,50);line('#93b5bc',1.3,182,42,195,48,204,56);
    poly('#a5c3ca42',155,39,167,40,159,52,157,51);poly('#a5c3ca35',180,42,191,47,186,58);
    line('#8f917b',1.4,174,39,183,61,216,63);line('#1b2624',2,154,53,156,71);
    chevron(167,68,.95);
    // Stub wing, pods and landing gear
    poly(black,101,54,137,52,164,70,122,75,96,65);
    poly('#636d57',100,54,135,53,155,66,119,67);
    poly('#848875',101,54,135,53,143,58,110,58);
    rect('#1a2221',109,66,47,15);rect('#595e4d',111,66,45,7);
    dot('#323e38',156,73,7,8);dot('#152321',157,73,5.6,6);
    for(let i=0;i<6;i++)dot('#747564',157+cos(i*tau/6)*3.8,73+sin(i*tau/6)*4.4,1.15);
    rect('#1a2222',111,81,50,4);rect('#717261',123,80,37,2);
    for(const x of [105,184]){
      line('#141c1e',3,x,77,x-5,92);dot('#10181a',x-5,93,5.6,6);dot('#6f7260',x-5,93,2.5);
    }
    dot('#222824',210,80,7,6);rect('#121b1b',213,80,24,3);rect('#222823',230,79,7,5);
    dot('#be532d',222,69,2.5);dot('#fff3b6',221,68,1.3);
    line('#182623',1,142,82,148,102);
  }
  function rotors(t,id,mv) {
    const p=t*29+id;
    g.save();g.translate(128,18);g.rotate(mv?.039:.004);
    dot('#152a3445',0,0,110,7.8);dot('#d3dddb29',0,0,96,6);
    for(let i=0;i<4;i++){
      const a=p+PI*.5*i,x=cos(a)*110,y=sin(a)*7;
      line('#152426bd',2.6,0,0,.83*x,.83*y,x,y+1);line('#d5c7a7c7',2,.94*x,.94*y,x,y+1);
    }
    dot('#303633',0,0,9,3.4);line('#919789',1.5,-5,-2,6,-2);g.restore();
    g.save();g.translate(22,35);g.rotate(-1.5*p);
    dot('#22353161',0,0,19,19);
    for(let i=0;i<3;i++){
      g.rotate(tau/3);rect('#121f1fd9',-1.6,-19,3.2,18);rect('#dbc49e',-1.6,-19,3.2,3);
    }
    dot('#6f7465',0,0,4);g.restore();
  }
  function cruiser(){
    // Masts, radar, communications and exhaust stacks
    for(let j=0;j<2;j++){
      const x=125+j*91,y=j?8:39;
      line('#1b292c',3,x,y,x,105);line('#26383e',2,x-23,104,x,y+15,x+26,102);
      line('#233034',2,x-21,y+23,x+20,y+23);
      for(let i=0;i<3;i++){
        const h=y+26+i*15;
        line('#374442',2,x-10-i*4,h,x+15+i*3,h+16,x-13-i*4,h+16,x+9+i*4,h);
      }
      rect('#1d2c30',x-12,y+5,26,7);rect('#8c9589',x-13,y+4,26,3);
      rect('#445259',x-4,y-1,8,6);dot('#d5502e',x,y-2,2);
      rect('#37464e',x-19,y+35,38,5);rect('#a9b3a7',x-17,y+34,36,2);
      rect('#2d3b43',x-10,y+39,20,23);
      line('#25373e',1.3,x-20,y+23,x-20,y+9);line('#25373e',1.3,x+19,y+23,x+19,y+13);
    }
    for(let j=0;j<2;j++){
      const x=101+j*52,y=79-j*18;
      poly('#2e3d44',x,y,x+34,y,x+45,117,x+10,117);
      poly('#738182',x,y,x+21,y,x+31,110,x+10,110);
      poly('#192327',x-2,y,x+33,y-1,x+35,y+8,x,y+9);
      line('#adb5a8',1.5,x-2,y,x+33,y-1);
      for(let k=0;k<4;k++)line('#4a5352',2,x+6,y+12+k*4,x+22,y+12+k*4);
    }
    // Deck, aft cabin and missile launchers
    poly('#657572',5,107,43,101,382,114,496,109,413,139,30,138);
    poly('#27363f',57,90,213,92,323,107,334,126,61,119);
    poly('#637174',61,92,198,96,211,121,57,114);
    for(let k=0;k<4;k++){
      const x=23+k*15;
      poly('#28363b',x,86,x+11,83,x+29,108,x+15,111);
      line('#9fa496',2,x,86,x+13,107);line('#131f27',4,x,86,x+11,83);
      line('#b55027',2,x+2,90,x+13,87);
    }
    for(let j=0;j<2;j++){
      const x=138+j*140;
      for(let k=0;k<3;k++){
        const y=102-k*10;
        poly('#283841',x,y,x+48,y-7,x+48,y+5,x,y+10);
        poly('#65706c',x,y,x+40,y-8,x+48,y-7,x+3,y+2);
        dot('#17242a',x+47,y-1,4.8,5.8);dot('#8f3426',x+48,y-1,3,4);
      }
      rect('#39474b',x+10,108,33,10);
    }
    // Bridge with rangefinders
    poly('#33444e',182,72,200,61,266,63,289,85,296,124,183,118);
    poly(grad(67,121,'#8b918c','#647475','#465760'),185,72,205,65,247,67,251,119,177,118);
    poly('#374751',243,67,269,63,284,80,286,115,252,119);
    rect('#37464d',196,58,45,9);rect('#879396',200,56,40,4);
    rect('#394c54',248,53,17,17);dot(grad(36,59,'#f0eee0','#b4bdb8','#5a6e75'),256,46,12,13);
    line('#ced0bd',2.5,183,71,244,70,277,66);
    poly('#1b2c35',182,72,243,72,281,68,277,83,187,84);
    for(let i=0;i<12;i++){
      const x=186+i*7.7,y=74-max(0,i-7)*.6;
      poly(i<7?'#557883':'#334c59',x,y,x+5.6,y,x+5,y+6,x+1,y+6);
      line('#a5b9b0',1,x,y,x+5,y);
    }
    for(const y of [83,104]){
      line('#293b43',4,173,y+2,247,y+5,285,y+1);line('#b1b4a7',1.6,173,y,247,y+3,285,y-1);
    }
    for(let j=0;j<5;j++)rect('#132631',192+j*9,92,6,5);
    chevron(264,94,1.65);
    // Deck guns
    for(let j=0;j<2;j++){
      const x=333+j*65,y=106+j*5;
      rect('#263641',x-6,y+8,64,11);
      poly('#4c5e66',x,y+7,x+11,y-11,x+42,y-12,x+57,y+5,x+55,y+12,x+1,y+13);
      poly('#8c9792',x,y+7,x+11,y-11,x+27,y-9,x+35,y+10,x+1,y+12);
      poly('#33454e',x+27,y-9,x+42,y-12,x+57,y+5,x+34,y+7);
      line('#b7bcaa',2,x+10,y-11,x+42,y-12);
      line('#16262e',6,x+39,y-3,x+88,y-14);line('#647279',2.4,x+38,y-5,x+88,y-16);
      line('#283840',4,x+35,y+1,x+84,y-7);line('#a0a79a',1.4,x+33,y-1,x+84,y-9);
    }
    // Hull, dazzle paint, portholes and anchor
    poly(grad(109,186,'#435761','#2f4148','#17282e','#121e25'),4,108,355,126,425,125,497,108,455,170,388,186,58,170,22,154);
    poly('#50646b',4,108,118,114,153,162,47,153,16,135);
    poly('#334850',107,114,141,115,175,166,147,162);
    poly('#455963',221,118,296,122,264,174,193,167);
    poly('#5a6c71',301,123,323,124,312,143,325,150,302,171,272,172);
    poly('#142329',465,118,497,108,456,168,412,179,433,140);
    poly('#903d2d',33,152,388,174,465,155,454,170,391,185,54,169);
    poly('#1e2e2e',46,162,385,180,455,165,452,172,391,186,60,171);
    line('#b7b9a8',2.4,5,107,355,124,425,124,494,107);
    line('#172831',3,7,113,355,131,425,130,489,114);
    for(let i=0;i<26;i++){
      const x=27+i*12,y=122+i*.63;
      dot('#121c21',x,y,2.1);line('#939d95',.85,x-1,y+2,x+1,y+2);
    }
    for(let i=0;i<7;i++){
      const x=41+i*42;
      line('#19343a8c',1.2,x,118+i*2,x+10,155+i*2);
      rivets(x+4,124+i*2,2,8,4,.66);
    }
    for(let i=0;i<32;i++){
      const x=14+i*13,y=108+i*.54;
      line('#3b4849',1.3,x,y,x,y-7);
    }
    line('#344346',1,12,101,425,118);line('#344346',1,13,104,425,121);
    dot('#15252d',445,135,6,4.8);
    line('#101f25',3.6,445,134,438,152,431,145);line('#101f25',3.6,438,152,449,146);
    chevron(104,140,1.9);
  }
  function paint(key,draw,w,h,flash) {
    if(!cache[key]){
      let canvas;
      if(typeof document!=='undefined')canvas=document.createElement('canvas');
      else if(typeof OffscreenCanvas==='function')canvas=new OffscreenCanvas(w*2,h*2);
      if(!canvas){draw();return}
      const prev=g;
      try{
        canvas.width=w*2;canvas.height=h*2;
        g=canvas.getContext('2d');g.scale(2,2);draw();
        cache[key]=canvas;
      }finally{g=prev}
    }
    g.drawImage(cache[key],0,0,w,h);
    if(flash>0){
      const k=key+'Hit';
      if(!cache[k]){
        const s=cache[key];
        const c=typeof document==='undefined'?new OffscreenCanvas(s.width,s.height):document.createElement('canvas');
        c.width=s.width;c.height=s.height;
        const p=c.getContext('2d');p.drawImage(s,0,0);
        p.globalCompositeOperation='source-in';p.fillStyle='#fff1cd';p.fillRect(0,0,s.width,s.height);
        cache[k]=c;
      }
      g.save();g.globalAlpha*=min(.74,flash*.74);g.drawImage(cache[k],0,0,w,h);g.restore();
    }
  }
  window.drawUnit=function(ctx,type,x,y,w,t=0,opts={}){
    const size=dim[type];if(!size||!(w>0))return;
    const [W,H]=size,s=w/W;
    const {dir=1,flash=0,firing=0,hp=1,id=0,moving=true}=opts;
    const k=t*3.4+id*4.72;flipped=dir<0;detailStep=w<75?4:w<125?2:1;
    g=ctx; g.save();g.translate(x,y);g.scale(flipped?-s:s,s);g.translate(-W/2,-H/2);
    if(type==='boat'){
      g.translate(0,sin(k)*1.6);
      wake(99,88,183,12,t,id,moving);
      paint(type,boat,W,H,flash);num('04',55,72,13,.29);
      wake(147,101,83,7,t,id,moving);
      flare(114,38,7,firing);
    }else if(type==='tank'){
      shadow(101,97,85,13);
      if(moving)g.translate(0,sin(k*7)*.85);
      paint(type,tank,W,H,flash);num('27',43,70,11,.22);flare(194,44,15,firing);
    }else if(type==='soldier'){
      infantry(t,id,moving,firing);
      if(flash>0)flare(48,62,15,flash);
    }else if(type==='heli'){
      g.translate(0,sin(k)*2.6);g.translate(120,52);g.rotate(sin(k*.72)*.026);
      g.translate(-120,-52);rotors(t,id,moving);
      paint(type,helicopter,W,H,flash);num('09',73,53,8,.12);
      if(sin(k*2)>.73)dot('#ff4821',28,25,2.6);
      flare(235,82,10,firing);
    }else if(type==='boss'){
      g.translate(0,sin(k*.5)*1.6);
      wake(250,175,464,16,t,id,moving);
      paint(type,cruiser,W,H,flash);num('07',388,159,28,-.05);
      wake(377,182,155,10,t,id,moving);
      flare(486,97,17,firing);flare(421,92,12,firing);
    }
    if(hp<.38&&type!=='soldier'){
      const X=W*(type==='heli'?.45:.32),Y=H*.62;
      dot('#2018175e',X,Y,W*.06,H*.1);
      if(sin(k*4)>.1)dot('#ff8d45',X,Y,W*.014,H*.02);
    }
    g.restore();g=null;
  };
})();
