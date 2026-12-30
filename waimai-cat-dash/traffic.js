// Traffic sprites are in road space, with bottom contact at (0,0).
// All four fit in a transparent 170 x 162 tile with origin (85,160).
function drawTraffic(c,type,colorIndex=0) {
  c.save();
  c.lineCap=c.lineJoin='round';
  const ink='#142747',night='#22395a',ice='#ddfcff',white='#fffef1';
  const shell=(fill,stroke,w)=>{
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}
  };
  // Pairs are lines, four and six position arrays are quadratic and cubic curves.
  const path=(f,pts,s,w=2.4)=>{
    c.beginPath();c.moveTo(pts[0],pts[1]);
    for(let i=2;i<pts.length;){
      const q=pts[i++];
      if(typeof q==='number')c.lineTo(q,pts[i++]);
      else if(q.length===4)c.quadraticCurveTo(...q);
      else c.bezierCurveTo(...q)
    }
    if(f)c.closePath();
    shell(f,s,w)
  };
  const line=(s,w,...pts)=>path(null,pts,s,w);
  const box=(f,x,y,b,h,r=0,s,w=2)=>{
    r=Math.min(r,b*.5,h*.5);
    c.beginPath();c.moveTo(x+r,y);c.lineTo(x+b-r,y);c.quadraticCurveTo(x+b,y,x+b,y+r);
    c.lineTo(x+b,y+h-r);c.quadraticCurveTo(x+b,y+h,x+b-r,y+h);
    c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);
    c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath();shell(f,s,w)
  };
  const oval=(f,x,y,rx,ry,s,w=2)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);shell(f,s,w)};
  const grad=(a,b,...colors)=>{
    const g=c.createLinearGradient(0,a,0,b);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
  };
  const pair=fn=>{
    for(const d of [-1,1]){c.save();c.scale(d,1);fn(d);c.restore()}
  };
  function tires(centre) {
    box('#101833',-59,-23,118,16,4,ink,1.6);
    pair(()=>{
      box('#101730',centre-11,-29,22,28,4,'#0b1631',2);
      line('#354364',2.1,centre+5,-3,centre+7,-6,centre+7,-17);
      for(const y of [-6,-11])line('#283455',1.5,centre-8,y,centre-5,y-1,centre+4,y);
    })
  }
  function mirrors(y,paint,gilt) {
    pair(()=>{
      path(ink,[57,y+5,73,y-2,75,y+1,61,y+10]);
      path(paint,[65,y+2,66,y-5,[69,y-8,77,y-7],[80,y-5,78,y+1],73,y+3],ink,2.4);
      line(gilt,1.75,68,y-4,75,y-5);
      line(ink,1.5,68,y+1,77,y)
    })
  }
  function plate(x,y) {
    box(ink,x-17,y-6.5,34,13,2);
    box('#c7edff',x-15.7,y-5.1,31.4,10.1,1.7);
    box(white,x-15.7,y-5,31.4,7.6,1.7);
    box('#3679d5',x-15,y-4.8,5,9.1,1.1);
    for(const [a,b] of [[-7,2],[-3,3],[2,2],[6,3],[11,1.9]])box('#364969',x+a,y-2.8,b,4.7,.65);
    line('#9db5d3',.85,x-6,y+3,x+11,y+3)
  }
  // Tall buildings and two luminous diagonal cloud streaks in the glass.
  function glass(top,h,w,seat=true) {
    c.save();c.clip();
    box(grad(top,top+h,'#182743','#315583','#4a95bd','#89d6e2'),-w,top,w*2,h+1);
    const base=top+h;
    for(let j=0,x=-w;x<w;j++){
      const b=5+(j*13)%9,ht=h*(.21+.025*((j*j*3+j+4)%9));
      box('#213e63',x,base-ht,b,ht+3);
      if(j%2)box('#5288ad',x+1,base-ht+1,b*.4,1.3);
      x+=b
    }
    if(seat){
      pair(()=>{
        box('#162744',20,base-12,19,13,5);
        line('#324d73',1.3,24,base-10,35,base-10)
      })
    }
    path('#83e2ed59',[-w-2,base-5,-w+20,top,-w+43,top,-w+18,base,-w-2,base]);
    path('#a7f4ff71',[-w+23,base,-w+48,top,-w+54,top,-w+29,base]);
    path('#91efff2d',[w-33,base,w-8,top,w+5,top,w+4,top+7,w-14,base]);
    path('#1126498c',[-w,top,w,top,w,top+8,-w,top+4]);
    line('#91dae5',1.5,-w+7,base-9,-w+15,base-19);
    c.restore()
  }
  function car() {
    const paints=[
      ['#ff6548','#ffad6d','#fff0b1','#e92935','#992145','#71284b'],
      ['#409efd','#82d9ff','#d2faff','#216cdb','#254499','#27357b'],
      ['#2ad2b7','#90f3c1','#eaffd5','#0cab9d','#147792','#1d5478'],
      ['#ffb325','#ffdc54','#fff7a0','#f28214','#b94623','#80393a']
    ];
    const [body,roof,shine,shade,deep,edge]=paints[colorIndex]||paints[0];
    tires(58);mirrors(-68,body,shine);
    // Smooth shoulder and broad wheel arches in one continuous body panel.
    path(body,[-67,-15,[-75,-16,-75,-23],-73,-57,[-72,-62,-64,-66],-52,-95,
      [-47,-107,-39,-107],[0,-112,39,-107],[47,-107,52,-95],64,-66,
      [72,-62,73,-57],75,-23,[75,-16,67,-15],39,-12,-39,-12],ink,3.2);
    path(roof,[-52,-92,-48,-100,[-44,-107,-34,-106],[0,-110,37,-105],
      [46,-105,50,-96],51,-92,[3,-96,-52,-92]]);
    path(shine,[-44,-101,[-41,-104,-36,-104],[-14,-107,25,-105],-27,-101,-47,-95]);
    path(shade,[33,-105,[47,-107,51,-94],64,-65,[73,-60,72,-55],73,-20,57,-20,54,-59,46,-88]);
    // Rear glass.
    path('#234667',[-60,-63,-48,-89,[-47,-93,-41,-93],[0,-97,41,-93],
      [47,-93,48,-89],60,-63,[0,-58,-60,-63]],ink,3);
    glass(-96,37,61);
    line('#101e3d',2.1,-57,-63,[-20,-61,55,-63]);
    line('#102545',2.4,0,-63,28,-68);oval(ink,1,-63,3,2);
    line('#4484ad',1.15,31,-70,13,-67);
    path(body,[-49,-91,-46,-96,[0,-101,46,-96],49,-91,[0,-94,-49,-91]],ink,1.9);
    box('#a91c35',-17,-94,34,4.4,1.6,ink,1.25);
    line('#ff7655',1.65,-13,-92.4,13,-92.4);
    // Wide wrap-around belt line below the glass.
    path(roof,[-70,-57,-61,-64,[0,-61,61,-64],69,-58,41,-53,-41,-53]);
    path(shine,[-68,-57,-61,-62,[0,-59,30,-61],-11,-57,-47,-57]);
    path(shade,[-70,-39,-31,-42,[-15,-39,14,-40],70,-44,71,-27,
      [25,-22,-71,-27]]);
    line(deep,1.6,-42,-46,-39,-33,[-39,-30,-33,-30],32,-30,[39,-30,39,-33],42,-46);
    path(deep,[-27,-44,-20,-47,20,-47,27,-44,20,-34,-20,-34]);
    line(roof,1.35,-20,-47,20,-47);
    plate(0,-39.6);
    pair(d=>{
      // Red and amber lens stacks edged with dark housings.
      path('#751d45',[24,-54,[46,-57,67,-57],[72,-57,71,-49],69,-42,
        40,-40,31,-43],ink,2.4);
      path('#f43837',[28,-53,65,-55,[70,-56,69,-50],67,-46,42,-45,33,-48]);
      path('#ffb44e',[59,-54,66,-54,67,-50,55,-50]);
      path('#fffad5',[31,-52,52,-53,48,-50,34,-50]);
      line('#ffa097',1.6,41,-44,61,-45);
      line(shine,1.3,43,-39,57,-40);
      line(d===1?deep:shine,1.5,62,-65,54,-85);
    });
    oval(ink,0,-52,7,3.9);path(ice,[-5,-53,0,-52,5,-53,0,-49]);
    // Bumper, rubber valance and exhaust.
    path(shade,[-71,-29,[-48,-25,0,-26],[49,-25,71,-29],74,-31,75,-20,
        [75,-13,65,-13],39,-11,-39,-11,-65,-13,[-75,-13,-75,-20],-74,-30],ink,2.5);
    line(roof,2.4,-70,-27,[-23,-22,48,-26]);
    path(edge,[-71,-20,[-34,-14,69,-19],69,-15,42,-13,-50,-13,-70,-15]);
    path(night,[-50,-11,-40,-20,40,-20,50,-11],ink,2);
    line('#7993af',1.7,-38,-17,36,-17);
    pair(()=>{
      box('#ff4130',52,-23,15,4,1.8,ink,1.15);
      box('#aee1f5',39,-14,14,6,2.5,ink,1.8);
      box(ink,42,-12,8,3,1.4)
    });
    line(white,2.3,-66,-57,-60,-60,-51,-61);
    if(colorIndex===3) {
      path('#ffc32a',[-21,-105,-18,-117,[-18,-121,-13,-121],13,-121,
        [18,-121,18,-117],21,-105],ink,2.5);
      box('#fff2a3',-16,-119,32,8,3);
      for(let i=-3;i<=3;i++)box(ink,i*4-2,-117+(i%2===0?0:4),4,4);
      line(ink,2.8,-24,-105,24,-105)
    }
  }
  function van(){
    const mint=colorIndex%2;
    const body=mint?'#83edd0':'#f7f8f4',shade=mint?'#43c0ad':'#c6e0f0',edge=mint?'#299a9d':'#91b5d2',
      badge=mint?'#f45f46':'#2577df',tint=mint?'#ffb629':'#39c4e8',band=mint?'#13847c':'#315eab';
    tires(57);mirrors(-85,shade,white);
    path(body,[-69,-20,-67,-125,[-67,-130,-63,-135],-57,-143,[-55,-146,-47,-146],
      47,-146,[55,-146,57,-143],63,-135,[67,-130,67,-125],69,-20],ink,3.1);
    path(shade,[-64,-129,-56,-142,[-53,-145,-46,-145],46,-145,[53,-145,56,-142],64,-129]);
    for(let i=-3;i<=3;i++)line(white,2,i*14,-142,i*15.4,-134);
    path(edge,[54,-141,64,-129,67,-28,54,-29]);
    path(shade,[-69,-95,[-6,-101,63,-126],67,-23,-69,-23]);
    path(body,[-67,-29,-65,-124,[-65,-131,-58,-131],57,-131,[65,-131,65,-124],66,-29]);
    line(white,2.5,-65,-96,-63,-124,[-63,-128,-57,-128],44,-128);
    path(shade,[-64,-36,64,-97,66,-29,-64,-29]);
    path(edge,[57,-129,[65,-129,65,-122],67,-30,57,-30]);
    path(shade,[-67,-62,65,-62,65,-24,-67,-24]);
    path(band,[-67,-55,66,-55,67,-24,-67,-24]);
    path(tint,[-67,-61,66,-61,66,-52,0,-50,-67,-52]);
    pair(()=>{
      box(null,2,-121,53,93,4,night,1.9);
      path('#356291',[8,-86,8,-109,[8,-115,13,-115],42,-115,
        [48,-115,48,-109],48,-86,[48,-81,43,-81],13,-81,[8,-81,8,-86]],ink,2.9);
      c.translate(28,0);glass(-116,36,21,false);c.translate(-28,0);
      line(white,1.5,9,-79,45,-79);
      for(const y of [-107,-45]){
        box(edge,49,y,11,6,1.7,ink,1.4);
        line(ice,1.3,50,y+1.9,58,y+1.9)
      }
      box('#812445',57,-70,9,35,3,ink,2.1);
      box('#ff323a',58,-68,7,15,2);
      box('#ffc132',58,-51,7,7,1);
      box(white,58,-43,7,4,.8);
      line('#ffe6a5',1.8,59,-65,59,-60);
      line(edge,1.4,59,-116,60,-79);
    });
    box(ink,-16,-129,32,5,2);
    box('#ff483c',-14,-128,28,2.7,1.35);
    box(ink,8,-72,18,6,2.3);line(ice,1.2,10,-71,22,-71);
    box(ink,8,-64,5,4,2);
    plate(22,-39);
    // Fish-market express. A flying fish with a swept-back tail.
    oval(white,-25,-60,17,17,ink,1.6);
    oval(badge,-25,-60,14.5,14.5);
    c.save();c.translate(-25,-60);c.rotate(-.33);
    path(white,[-6,0,[-1,-9,8,-8,12,0],[8,6,-1,8,-6,0],-12,5,-12,-5]);
    path(tint,[-5,.5,[0,4,6,3,11,1],[4,8,-1,6,-5,.5]]);
    oval(ink,6,-1.5,1.55,1.55);c.restore();
    line(white,1.8,-43,-66,-48,-66);
    line(white,2.4,-44,-60,-51,-60);
    line(white,1.6,-43,-54,-47,-54);
    box(night,-71,-27,142,15,5,ink,2.8);
    line('#779ab7',2.3,-66,-24,65,-24);
    box(ink,-38,-20,76,7,2);
    line('#496581',1.5,-33,-18,32,-18);
    pair(()=>{
      box('#fa3e41',48,-21,15,4,2,ink,1);
      line('#ffe8a6',1.4,51,-20,57,-20)
    })
  }
  function barrier(){
    pair(()=>{
      box('#df7428',49,-58,11,53,2,ink,2.7);
      line('#fff192',2,52,-17,52,-7);
      line('#ffb62c',2.4,56,-17,56,-7);
      path(night,[36,-6,42,-12,68,-12,74,-6,74,-2,36,-2],ink,2.4);
      path('#5783a2',[39,-6,44,-11,67,-11,71,-6]);
      line(ink,2,38,-6,72,-6);
      line('#9ab6cf',1.3,39,-4,65,-4);
      box(ink,49,-69,12,19,3);
      oval('#ea7731',55,-67,12,12,ink,2.6);
      oval('#ffbf1e',55,-67.8,9,9);
      oval('#fff784',54,-68.5,6.2,6.2);
      oval(white,52,-71,2.2,2.2)
    });
    path('#b54223',[-79,-52,-74,-56,74,-56,79,-52,79,-20,76,-17,-76,-17,-79,-20],ink,2.6);
    box('#ffdf9f',-75,-55,150,8,2);
    box(white,-78,-52,156,32,3,ink,2.2);
    c.save();c.clip();
    for(let x=-103;x<80;x+=36) {
      path('#ff4734',[x,-19,x+19,-52,x+37,-52,x+18,-19]);
      path('#d6242a',[x+12,-19,x+31,-52,x+37,-52,x+18,-19])
    }
    box('#4823462b',-78,-26,156,6);
    line('#fff5bdc7',2.1,-76,-49,76,-49);
    c.restore();
    pair(()=>{
      for(const y of [-45,-27]){
        oval('#cbdae7',69,y,2.4,2.4,ink,1.2);
        oval(white,68.4,y-.7,1,1)
      }
    });
  }
  function cone(x){
    c.save();c.translate(x,0);
    path('#223252',[-35,-5,-29,-15,26,-15,35,-6,35,-2,[0,0,-35,-2]],ink,2.5);
    path('#596381',[-33,-6,-27,-15,24,-15,33,-6,[0,-4,-33,-6]]);
    line('#ffa734',1.7,-30,-4,0,-3,30,-4);
    oval('#ef3b1a',0,-12,26,6,ink,2.1);
    path('#fa4925',[-23,-12,-6,-70,[-5,-76,5,-76,6,-70],23,-12,[12,-5,-14,-5,-23,-12]],ink,2.5);
    c.save();c.clip();
    path('#ff8a27',[-23,-10,-7,-75,3,-75,-4,-5]);
    for(const [y,b,depth] of [[-58,14,10],[-37,22,13]]){
      path(white,[-b,y,[0,y+4,b,y],b,y+depth,[0,y+depth+5,-b,y+depth]])
    }
    path('#85173852',[0,-74,10,-68,26,-12,[15,-6,0,-7],[8,-30,0,-74]]);
    line('#fff7b0',2.5,-4,-67,-15,-23);
    line('#ff6b2d',1.6,8,-10,19,-12);
    c.restore();
    oval('#ce4424',0,-71,4.7,1.8,ink,1.3);
    c.restore()
  }
  if(type==='van')van();
  else if(type==='barrier')barrier();
  else if(type==='cones'){cone(-37);cone(37)}
  else car();
  c.restore()
}
