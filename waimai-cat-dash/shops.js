// Street scenery. Coordinates follow the near corner of the building.
// The far wall projects toward an eye level one storey above the road.
function drawShop(c,id,side){
  id=(id%8+8)%8;
  const theme=[
    // shop, blade sign, storeys, canopy, shade, stucco, return wall, frame
    ['海风茶铺','茶',3,'#09bca7','#077087','#fff4d5','#72adbe','#248998'],
    ['小满水饺','饺子',2,'#ff5536','#b22d31','#ffdc99','#908eaa','#994333'],
    ['果园鲜果','鲜果',4,'#ffb925','#ee692c','#fff1bd','#7fbcca','#539e82'],
    ['湾岸咖啡','咖啡',2,'#20889c','#145676','#ffb579','#bb786d','#30557a'],
    ['鱼丸面馆','面',3,'#287fe0','#2349a7','#fff5e7','#88afd2','#1f699b'],
    ['夏日冰室','冰',2,'#fc6860','#bd3255','#b0f3e6','#669ec1','#1a99ac'],
    ['海湾公寓','公寓',5,'#ed783e','#b93b34','#ffe29e','#84a9bc','#236e90'],
    ['好邻便利','便利',5,'#1fc29f','#007c99','#d3eeee','#779fbe','#347cb7']
  ][id];
  const [name,vertical,floors,red,maroon,wall,shade,frame]=theme;
  const ink='#163354',line='#285475',cream='#fff9df',sun='#ffefa7';
  const tile=id===1||id===4, modern=id>=6, fruit=id===2, h=110+100*(floors-1);
  const angle=id*.673, wave=i=>Math.sin(i*35.46+angle*8.1);
  function finish(fill,stroke,width){
    if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width||1.6;c.stroke()}
  }
  function rect(x,y,w,h,fill,stroke,d){
    c.beginPath();c.rect(x,y,w,h);finish(fill,stroke,d)
  }
  function path(points,fill,stroke,d){
    c.beginPath();c.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    if(fill)c.closePath();
    finish(fill,stroke,d)
  }
  function wire(stroke,d,...pts){path(pts,null,stroke,d)}
  function oval(x,y,w,h,fill,stroke,d){
    c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);finish(fill,stroke,d);
  }
  function text(txt,x,y,size,color){
    c.save();c.translate(x,y);c.scale(side,1);
    c.font='900 '+size+'px "Dash","Noto Sans CJK SC","PingFang SC","Microsoft YaHei",sans-serif';
    c.textBaseline='middle';c.textAlign='center';c.fillStyle=color;
    c.fillText(txt,0,-.03*size);c.restore()
  }
  const patch=(l,t,r,b,col,border,d)=>{
    const p=(n,y)=>[-70*n,y-(34+y*.34)*n];
    path([...p(l,t),...p(r,t),...p(r,b),...p(l,b)],col,border,d);
  };
  function leaf(x,y,r,dir,fill){
    const dx=Math.sin(dir)*r,dy=-Math.cos(dir)*r;
    c.beginPath();c.moveTo(x,y);
    c.quadraticCurveTo(x+dx*.57+dy*.32,y+dy*.57-dx*.32,x+dx,y+dy);
    c.quadraticCurveTo(x+dx*.39-dy*.27,y+dy*.39+dx*.27,x,y);
    c.fillStyle=fill;c.fill()
  }
  function pot(x,y,s=1){
    c.save();c.translate(x,y);c.scale(s,s);
    for(let n=0;n<10;n++)leaf(wave(n)*4,-12,18+6*wave(x+n),-1.3+n*.26,['#147568','#10556a','#8bca38','#32ac4e','#b7ea49'][n%5]);
    path([-10,-14,11,-14,7,0,-7,0],'#e2603b',ink);
    rect(-10,-16,21,4,'#ffb05e',ink,1);rect(-7,-11,5,9,'#ff8f44');
    c.restore()
  }
  function planter(x,y,w,tint){
    rect(x,y-9,w,10,'#9e5441',ink);
    for(let i=0;i<w*.38;i++){
      let x1=x+i/.38,y1=y-11;
      oval(x1,y1+wave(i)*3,4.8,5+2*wave(i),i%3?'#168668':'#074a58');
      oval(x1-1,y1-4+wave(i)*3,4,4+wave(i+8),i%3?'#75ba38':'#b2de3e');
      if(i%3===1)oval(x1+1,y1-6,2.7,2.2,tint);
    }
    rect(x,y-7,w,2,'#fcad66')
  }
  function pane(x,y,w,b,sections=2,lit=false){
    const a=lit?'#623c45':'#215276',glass=lit?'#ffba62':'#61c3df';
    rect(x-2,y-2,w+4,b+5,frame,ink);
    rect(x,y,w,b,a);
    c.save();c.beginPath();c.rect(x+1,y+1,w-2,b-2);c.clip();
    if(!lit)rect(x+1,y+8,w-2,b-8,'#327caa');
    path([x,y+b*.5,x+w,y+b*.05,x+w,y+b,x,y+b],glass);
    path([x,y-6,x+w*.42,y-6,x-w*.18,y+b,x-w*.46,y+b],'#fffcec71');
    path([x+w*.71,y,x+w*.83,y,x+w*.3,y+b,x+w*.18,y+b],'#fff9e795');
    const roof=lit?'#ad503f88':'#2782bba6';
    for(let i=0;i<5;i++){const k=w/5;rect(x+i*k,y+b*.76+wave(i+x)*b*.11,k+1,b*.42,roof)}
    rect(x,y,w,5,'#12254177');
    rect(x,y,3,b,'#18395988');
    for(let n=1;n<sections;n++){
      const xx=x+w*n/sections;
      rect(xx-2,y,4,b,frame);rect(xx-1,y,1.4,b,cream);
    }
    if(tile){
      rect(x,y+b*.3,w,2,frame);
      for(let j=0;j<8;j++)rect(x+w*j/8,y,1.6,b*.3,frame)
    }
    c.restore();
    rect(x-3,y+b+1,w+6,4,cream,line,1.1)
  }
  function ac(x,y){
    rect(x+3,y+4,32,21,'#365c8a88');
    rect(x,y,32,21,'#d0e3dc',line);
    oval(x+11,y+11,8,8,'#498499',line,1);
    for(let i=0;i<6;i++){
      const a=i*1.047;
      wire('#a7c7c6',1.7,x+11,y+11,x+11+Math.sin(a)*6,y+11+Math.cos(a)*6)
    }
    rect(x+21,y+4,8,3,'#6399ac');rect(x+21,y+13,8,1.2,line);
    rect(x+21,y+16,8,1.2,line);rect(x+1,y,30,2,cream)
  }
  function lantern(x,y){
    wire(ink,1.6,x,y,x,y+10);
    rect(x-3,y+26,6,11,'#ed8d31');
    oval(x,y+18,10,12,'#bf2540',ink,1.3);
    oval(x-1.7,y+16.6,8,10,'#ff4728');
    oval(x-4,y+14,2,5,'#ffa64a');
    for(let e of [7,27])rect(x-5,y+e,10,3,ink)
  }
  function rail(x,y,w,slab){
    rect(x+3,y+1,w,7,'#14235947');
    rect(x,y-3,w,7,cream,line);
    rect(x,y-2,w,2,wall);
    if(slab){
      rect(x,y-22,w,19,'#87cbd1',line,1.2);
      rect(x+3,y-19,w-6,13,'#d1f0e9');
      rect(x+3,y-18,w-6,3,'#fffefa');
      for(let j=8;j<w;j+=35)rect(x+j,y-21,1.5,18,'#699aa7')
    }else{
      for(let j=2;j<w;j+=10)rect(x+j,y-22,2,20,ink);
      rect(x,y-24,w,4,frame,ink,1.1);rect(x,y-24,w,1.3,cream)
    }
  }
  c.save();c.scale(side,1);c.lineJoin='round';c.lineCap='round';
  // The roof has a second silhouette with vents, water tank and antenna.
  const ry=-h-5;
  if(id%3!==1){
    let tx=id===5?60:190;
    wire(line,2,tx,ry,tx,ry-59);wire(line,1.7,tx-20,ry-51,tx+18,ry-51);
    for(let m=0;m<3;m++)wire(line,1.7,tx-16+12*m,ry-45,tx-12+12*m,ry-57);
    wire(line,1.8,tx-10,ry-40,tx+15,ry-40)
  }
  if(id===0||fruit||modern){
    const x=modern?26:54;
    rect(x+8,ry-29,43,31,shade,line);
    rect(x,ry-46,60,38,'#71a5b5',ink);
    rect(x+18,ry-45,39,36,'#d5e7e5');rect(x+40,ry-45,10,37,cream);
    oval(x+30,ry-46,30,4,'#c6dce4',ink);
    for(let i=0;i<3;i++)rect(x,ry-38+11*i,60,2,line)
  }
  if(modern){
    rect(85,ry-35,88,42,shade,line);
    rect(102,ry-35,72,42,wall,line);
    for(let j=0;j<4;j++)rect(119,ry-26+5*j,39,2,frame)
  }
  // Shaded side of the block also carries the projecting restaurant sign.
  patch(0,-h,1,0,shade,ink,2.3);
  for(let n=1;n<floors;n++){
    const t=-(110+n*100);
    patch(0,t+.5,1,t+10,'#142e5b4d');
    for(let d of [.12,.58]){
      patch(d,t+19,d+.31,t+73,ink,line);
      patch(d+.025,t+23,d+.285,t+68,'#26638a');
      patch(d+.03,t+49,d+.285,t+66,'#408cab');
      patch(d+.13,t+22,d+.16,t+70,shade)
    }
    patch(0,t+85,1,t+90,'#46728c',line,1)
  }
  patch(.11,-85,.88,-7,'#162f54',ink);
  for(let i=0;i<4;i++)patch(.15+i*.18,-61,.31+i*.18,-20,'#398ca2');
  patch(.05,-112,.99,-81,maroon,line);patch(.05,-106,.99,-98,red);
  // Upper floors.
  rect(0,-h,280,h,wall,ink,2.3);
  for(let level=1;level<floors;level++){
    const y=-110-level*100, balcony=(level+id)%3!==0;
    rect(1,y+2,278,11,'#25548a25');
    if(!modern&&id!==1)rect(7,y+2,2,96,shade);
    if(id===3||id===1){
      for(let n=0;n<5;n++)rect(8+52*n+7*(n%2),y+9+((37*n)%69),14,5,'#ec9368');
    }
    if(modern){
      rect(16,y+12,247,73,shade);
      for(let i=0;i<3;i++)pane(24+i*80,y+18,62,57,3,i===1&&level===2);
      rect(94,y+12,6,71,cream);rect(174,y+12,6,71,cream);
      if(level%2===0)planter(34,y+70,50,'#ff8584');
      rail(4,y+86,272,level%2===1);
      rect(2,y+93,276,6,shade);
    }else{
      const wide=tile||fruit;
      pane(21,y+17,wide?91:72,60,wide?4:2,id===3);
      pane(wide?143:159,y+17,98,60,3);
      if((level+id)%2===0)ac(wide?111:117,y+48);
      else{
        wire(shade,3,122,y,122,y+83,133,y+91,133,y+100);
        rect(116,y+32,11,4,shade)
      }
      if(balcony){
        if((level+id)%2)planter(176,y+76,68,'#fa5965');
        else pot(31,y+76,.87);
        rail(10,y+81,260,false)
      }else{planter(20,y+86,66,'#fd695a');rect(5,y+90,270,3,shade)}
      if((fruit&&level===2||id===0&&level===1)){
        wire(line,1.5,12,y+17,74,y+26,154,y+22);
        for(let k=0;k<4;k++){
          const x=22+29*k,b=y+18+Math.min(k*4,7),col=[cream,'#ff805c','#9ee3da',sun][k];
          path([x,b,x+16,b+1,x+22,b+9,x+16,b+13,x+15,b+23,x-1,b+22,x,b+11,x-6,b+9],col,line,1.1);
          rect(x+2,b+19,11,2,'#21598c47')
        }
      }
      if(tile)rect(2,y+92,276,6,frame,line,1.2)
    }
  }
  // Eaves and cornice.
  if(tile){
    path([-10,-h-4,287,-h-4,294,-h+12,-14,-h+12],'#244975',ink,2);
    for(let n=-7;n<285;n+=10)wire('#508da8',3,n,-h-3,n-3,-h+6);
    rect(-13,-h+7,307,4,ink)
  }else{
    rect(-5,-h-9,291,13,wall,ink,2);rect(-4,-h-9,289,3,cream);
    rect(-2,-h+3,284,4,frame)
  }
  // Ground floor, shop windows, entrances and fixtures.
  rect(0,-112,280,112,'#214869',ink,2.3);rect(1,-6,278,5,'#8297a7');
  pane(8,-79,80,66,3,fruit||id===1);pane(188,-79,83,66,3,id===5);
  pane(107,-82,62,73,2,id===3||id===4);
  rect(102,-7,73,6,'#dedcd3',line,1.1);
  for(let n of [0,91,175,266]){
    rect(n,-89,12,84,wall,line);rect(n+1,-88,4,81,shade);rect(n,-12,12,10,frame)
  }
  rect(0,-79,280,25,'#15184259');rect(15,-47,20,12,cream,line,1.2);
  rect(18,-44,14,3,red);rect(18,-40,10,1,line);
  for(let n=0;n<4;n++)rect(195+16*n,-27,11,9,[sun,red,cream,wall][n],line,1);
  const paper=fruit||modern||id===5;
  const sign=paper?cream:red,letter=paper?maroon:cream;
  rect(-4,-128,288,42,sign,ink,2.7);
  rect(-3,-126,286,3,paper?red:sun);rect(-3,-92,286,5,maroon);
  for(let n=0;n<4;n++)text(name[side<0?3-n:n],80+40*n,-107,29,letter);
  for(let n of [32,248]){
    oval(n,-108,13,13,letter);oval(n,-108,11,11,sign);
    if(fruit){
      oval(n,-106,7,7,red);leaf(n,-111,7,.94,frame)
    }else if(tile){
      path([n-8,-109,n+8,-109,n+4,-103,n-4,-103],letter);
      wire(letter,1.7,n-4,-112,n+7,-115);
    }else{
      wire(letter,2.6,n-7,-109,n,-112,n+7,-109);wire(letter,2.6,n-7,-104,n,-107,n+7,-104)
    }
  }
  if(modern){
    rect(-6,-90,292,13,cream,ink);rect(-6,-89,292,4,red);rect(-6,-82,292,4,id===7?'#ff6739':maroon)
  }else{
    path([-3,-88,283,-88,293,-68,-14,-68],red,ink);
    for(let j=0;j<14;j++){
      const a=-3+j*286/14,b=-14+j*307/14;
      const light=j%2===0&&!tile;
      path([a,-86,a+20.8,-86,b+22.1,-68,b,-68],light?cream:tile&&j%2?maroon:red);
      rect(b,-68,22,7,light?'#cadad4':maroon);
      oval(b+11,-61,11,4,light?'#cadad4':maroon)
    }
    wire(ink,1.6,-14,-68,293,-68);
    wire('#fff0bf',1.5,-12,-70,290,-70)
  }
  if(tile){
    lantern(23,-64);lantern(252,-64);
    for(let j=0;j<4;j++)rect(106+16*j,-57,15,24,maroon,line,1.1);
    text(id===1?'福':'面',138,-44,14,cream)
  }
  if(fruit){
    for(let x of [6,184]){
      rect(x,-25,87,23,'#bb6131',ink);rect(x+2,-16,83,4,'#f79539');
      for(let j=0;j<15;j++){
        const u=x+5+j%8*10+(j>7?5:0),v=-24-(j>7?8:0);
        oval(u,v,6,6,j%2?'#9cc53b':'#ff7930','#9a4d2a',.8);oval(u-1,v-3,2,1.5,sun)
      }
    }
  }else{
    pot(12,-2,1.05);pot(254,-2,.95);
    if(id===0||id===3||id===5){
      path([51,-38,76,-38,81,-2,46,-2],ink,'#f9bd71',3);
      for(let j=0;j<4;j++)rect(55,-31+7*j,j===0?16:12,2,j?cream:red)
    }
  }
  // A blade sign is readable from the road at long distance.
  if(id!==6){
    const height=vertical.length>1?78:53,y=-175-height*.36;
    for(let k of [y+9,y+height-10])wire(ink,4,-23,k,5,k);
    rect(-58,y+3,43,height,maroon,ink,2.5);
    rect(-61,y,42,height,sign,ink,2.5);rect(-57,y+4,34,height-8,sign,letter,1.2);
    for(let j=0;j<vertical.length;j++)text(vertical[j],-40,y+height*.5+(j-(vertical.length-1)/2)*30,27,letter)
  }
  c.restore()
}

// A sunlit camphor and an arching date palm. Origin at trunk foot.
function drawTree(c,id){
  c.save();c.lineJoin='round';c.lineCap='round';
  const ink='#17445a',sea='#075968',dark='#057473',green='#12a078',mint='#53c65b',lime='#ade449',gold='#ddf77a';
  let seed=111+id;
  function random(){seed=Math.imul(1664525,seed)+1013904223|0;return (seed>>>0)/4294967296}
  function poly(p,col,outline,w){
    c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);
    if(col){c.closePath();c.fillStyle=col;c.fill()}
    if(outline){c.strokeStyle=outline;c.lineWidth=w||1.8;c.stroke()}
  }
  function stripe(col,w,...p){poly(p,null,col,w)}
  if(id%2){
    const x=t=>-12*Math.sin(3*t)-6*t,y=t=>-179*t;
    poly([-11,0,-19,-66,-24,-115,-14,-181,-2,-181,-9,-115,-3,-64,11,0],'#975a45',ink,2);
    for(let j=0;j<19;j++){
      const t=j/19,a=x(t),b=y(t),r=9-t*3;
      poly([a-r,b-9,a+r,b-12,a+r+1,b-3,a-r+1,b-1],j<14?'#c57a4e':'#7a6441');
      poly([a-r,b-8,a-r+4,b-9,a-r+6,b-3,a-r,b-1],'#ebb983');
      stripe('#6e4a44',1.6,a-r-1,b-1,a,b-2,a+r,b-5)
    }
    c.translate(-8,-177);
    function frond(dx,dy,arch,k,col,lit){
      const px=t=>dx*t,py=t=>dy*t-arch*t*(1-t)*4;
      const spine=[];
      for(let j=0;j<17;j++)spine.push(px(j/16),py(j/16));
      for(let j=0;j<16;j++){
        let t=j/16, a=px(t),b=py(t),x=px(t+.105),y=py(t+.105);
        for(let d of [1,-1]){
          const v=(.3+.7*Math.sin((.07+t*.93)*Math.PI))*(.8+.2*random())*k;
          const q=(.42+random()*.6)*v;
          const u=Math.sign(dx)*q*(d>0?.5:.67);
          poly([a,b,x,y,x+u*.6,y+d*v*.26,a+u,y+d*v*.94+q*.6],d===1?col:lit)
        }
      }
      poly(spine,null,lit,2.3);
    }
    for(let s of [-1,1]){
      frond(66*s,48,20,17,sea,dark);
      frond(95*s,14,25,18,dark,green);
      frond(85*s,-24,28,19,green,mint);
      frond(46*s,-35,33,15,mint,lime);
      frond(35*s,57,14,14,dark,green);
      frond(82*s,37,29,15,green,mint)
    }
    for(const [x,y] of [[-7,4],[6,5],[0,10]]){
      c.beginPath();c.ellipse(x,y,5.8,7,.35,0,2*Math.PI);c.fillStyle='#805036';c.fill();
      c.beginPath();c.ellipse(x-1,y-1,4,4.8,.35,0,2*Math.PI);c.fillStyle='#d5953d';c.fill()
    }
    frond(-22,56,9,15,sea,dark);frond(26,62,6,14,dark,green);
    for(let j=-2;j<=2;j++){
      let x=j*8,y=j*j*2-14;
      poly([0,1,x-4,y*.47,x,y,x+4,y*.5],j%2?mint:green)
    }
  }else{
    poly([-14,0,-8,-29,-6,-75,-21,-111,-49,-147,-39,-151,-11,-122,0,-124,1,-165,10,-161,7,-97,40,-141,47,-133,13,-79,7,-33,14,0],'#72493b',ink,2.2);
    poly([-10,-3,-5,-68,0,-78,-2,-41,-4,-12],'#ca885a');
    stripe('#a46247',2,3,-16,1,-57,6,-80);
    const clusters=[
      [-3,-119,43],[-43,-131,39],[39,-135,39],[-69,-158,34],[65,-164,35],
      [-35,-178,54],[18,-183,51],[-13,-209,33],[76,-138,24],
      [-64,-125,25],[8,-149,41],[34,-204,29],[-56,-186,31],[-19,-177,34]
    ];
    const clump=(x,y,r,col)=>{
      c.fillStyle=col;c.beginPath();
      for(let i=0;i<16;i++){
        const u=Math.PI*i/8,a=x+r*.69*Math.sin(u),b=y+r*.59*Math.cos(u),w=r*(.19+random()*.21);
        c.moveTo(a+w,b);c.arc(a,b,w,0,Math.PI*2)
      }
      c.moveTo(x+r*.68,y);c.arc(x,y,r*.68,0,Math.PI*2);c.fill()
    };
    for(const [x,y,r] of clusters)clump(x,y,r,sea);
    for(const [x,y,r] of clusters){
      const bright=y<-171||x<-40;
      clump(x-1,y-r*.12,r*.94,dark);
      clump(x-r*.09,y-r*.23,r*.83,green);
      clump(x-r*.12,y-r*.4,r*.64,bright?mint:'#42b760');
      if(bright)clump(x-r*.22,y-r*.5,r*.4,lime);
      for(let i=0;i<29;i++){
        const a=random()*Math.PI*2,u=x+r*.91*Math.cos(a)*random(),v=y+r*.87*Math.sin(a)*random(),l=2+random()*6;
        const col=(v<y-r*.3?(random()>.62&&bright?gold:lime):v>y+r*.14?dark:mint);
        poly([u-l*.4,v,u+l*.18,v-2,u+l,v-l*.86,u+l*.69,v,u,v+3],col)
      }
    }
  }
  c.restore()
}
