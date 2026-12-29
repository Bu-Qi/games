function drawHUD(c,g,portraits,time){
  c.save();
  c.lineJoin='round'; c.lineCap='round'; c.textBaseline='middle';
  const path=(a,closed=true)=>{
    c.beginPath();c.moveTo(a[0],a[1]);
    for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);
    if(closed)c.closePath();
  };
  function paint(f,s,w=1){
    if(f){c.fillStyle=f;c.fill()}
    if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}
  }
  function poly(a,f,s,w){path(a);paint(f,s,w)}
  function line(a,s,w){path(a,false);paint(null,s,w)}
  function diamond(x,y,w,h,f,s,sw=1){poly([x-w,y,x,y-h,x+w,y,x,y+h],f,s,sw)}
  function disk(x,y,r,f,s,w){c.beginPath();c.arc(x,y,r,0,Math.PI*2);paint(f,s,w)}
  function grad(x,y,x2,y2,...cols){
    const r=c.createLinearGradient(x,y,x2,y2);
    cols.forEach((v,i)=>r.addColorStop(i/(cols.length-1),v));return r
  }
  const vert=(y,y2,...cols)=>grad(0,y,0,y2,...cols);
  const gilt=vert(15,115,'#fff6bc','#d89e53','#875125','#ffe6a2','#915e27','#ffe6a4','#a06735');
  const brass=vert(53,92,'#fff6c1','#c78c48','#693816','#b47431','#ffe5a0');
  const black='#10111e', gold='#f4d492';
  const pulse=(Math.sin((time||0)*5)+1)*.5;
  function shadow(blur,dy=0,col='#040817dd'){c.shadowBlur=blur;c.shadowColor=col;c.shadowOffsetY=dy}
  function text(s,x,y,font,fill,align='center',mirror=false){
    c.save();c.translate(x,y);if(mirror)c.scale(-1,1);
    c.font=font;c.textAlign=align;c.fillStyle=fill;
    c.strokeStyle='#090b19c9';c.lineWidth=3;c.strokeText(String(s),0,0);c.fillText(String(s),0,0);c.restore();
  }
  for(let i=0;i<2;i++){
    const u=g.units[i], col=i?'#ff9a64':'#6affdf';
    c.save();if(i){c.translate(1440,0);c.scale(-1,1)}
    // Lacquer, raised brass edges and two inset channels.
    shadow(8,4);
    poly([25,20,136,20,151,25,630,25,678,63,650,87,620,87,602,106,75,106,24,96],
      vert(19,104,'#080e2480','#0d162eea','#070c19fa','#152139f5','#101323'), '#090d1bd9',2);
    shadow(0);
    line([138,22,156,26,603,26,622,20,650,20],
      grad(130,0,654,0,'#fecb79','#cd976e66','#bca07000','#f3c97599'),1.25);
    poly([116,55,639,55,665,67,642,88,120,88],brass,'#261a1b',2);
    line([135,56,637,56,657,65], '#fff2be',1.5);
    poly([122,59,639,59,652,68,638,84,123,84],'#301d21','#160d11',2);
    c.save();path([123,60,637,60,651,68,637,83,123,83]);c.clip();
    c.fillStyle=vert(60,83,'#0b0a18','#371e24','#1b1021');c.fillRect(120,59,542,26);
    const hpX=142+509*u.hp/1000,echoX=142+509*u.echo/1000;
    if(echoX>hpX){
      c.fillStyle=vert(60,83,'#fff6cb','#ffaf5e','#c85836');
      c.fillRect(hpX,59,echoX-hpX,26)
    }
    if(u.hp>0){
      c.fillStyle=i?vert(60,83,'#ffa369','#f9723d','#ee4d28','#c32b23','#ec4c30','#ff9662')
        :vert(60,83,'#93fff1','#1ddab9','#0ac3ac','#029383','#0db698','#64f4cb');
      c.fillRect(120,59,hpX-120,26);
      c.fillStyle=grad(142,0,655,0,'#03142344','#02121f00','#fff2c01f');c.fillRect(120,60,hpX-120,23);
      c.fillStyle='#ffffff59';c.fillRect(120,61,hpX-120,1.6);
      c.fillStyle='#ffffff1c';c.fillRect(120,63,hpX-120,5);
      if(u.hp<1000){shadow(9,0,col);c.fillStyle='#fff9e6';c.fillRect(hpX-2,60,2,23);shadow(0)}
      if(u.flash>0){c.fillStyle='rgba(255,245,208,'+u.flash*3.2+')';c.fillRect(125,58,540,28)}
    }
    c.restore();
    line([137,87,641,87,661,70],'#ffe6a4',1.2);
    poly([123,91,618,91,605,105,116,105],'#0c0b17','#96704b',1.6);
    c.save();path([130,94,611,94,603,102,129,102]);c.clip();
    const qiX=133+478*u.qi/100;
    c.fillStyle=vert(94,102,'#ffe297','#fff1b7','#ffba4f','#cb7921');
    c.fillRect(125,93,qiX-125,10);
    if(u.qi>=100){c.fillStyle='rgba(255,255,216,'+(.24+pulse*.65)+')';c.fillRect(126,93,490,11)}
    for(let n=1;n<4;n++)line([133+119*n,93,126+119*n,104],'#331e12c9',2);
    c.restore();
    line([132,107,573,107,587,111,599,111,618,93,639,93],grad(130,0,640,0,'#eadaad99','#aa7c3b11','#ffd885'),1.4);
    diamond(628,98,11,5,gilt,'#352012',1.5);
    diamond(628,98,5,2.4,'#4a2719');
    // Text stays upright when the frame is reflected.
    const right=i?'right':'left',left=i?'left':'right';
    text(u.name,183,40,'bold 33px Court,serif','#fff5dd',right,i);
    const labelX=183+u.name.length*33+45;
    poly([labelX-25,30,labelX+31,30,labelX+25,50,labelX-31,50],
      i?'#50251f':'#063835',i?'#db8250':'#49c9b0',1.2);
    text(i?'CPU':'P1',labelX,41,'bold 18px Arial,sans-serif',col,'center',i);
    text(Math.ceil(u.hp),632,40,'bold 32px Georgia,serif',u.hp<=200?'#ffb48c':'#fff8e4',left,i);
    // Chamfered miniature with layered gilt frame and corner finials.
    shadow(6,3);
    poly([13,13,49,17,65,10,138,10,156,18,185,18,147,107,128,114,53,114,29,106,17,112,21,94,21,37],
      gilt,'#211611',2.3);
    shadow(0);
    poly([21,19,52,23,67,15,139,15,155,23,177,23,143,104,125,109,49,109,25,101,26,34],
      black,'#ffdfa4',1.2);
    const edge=[28,26,55,27,68,20,138,20,153,28,170,28,139,100,124,104,50,104,30,97,31,37];
    c.save();path(edge);c.clip();
    if(portraits&&portraits.width){
      const s=(portraits.naturalWidth||portraits.width)/2;
      if(u.id){c.translate(198,0);c.scale(-1,1)}
      c.drawImage(portraits,s*u.id,0,s,s,26,-5,146,146);
      c.fillStyle=vert(17,105,'#0909184c','#09091800','#09091800','#09091877');
      c.fillRect(20,15,160,92);
    }
    c.restore();
    poly(edge,null,'#f1c982',1.6);
    line([16,46,12,36,16,28,23,35,18,43,18,76,12,89,18,99],gilt,2.5);
    poly([19,58,33,76,28,84,46,105,76,111,44,113,23,100,10,105,17,92],gilt,'#412813',1.3);
    line([23,76,25,93,41,105,50,105],'#4a2c1e',2);
    diamond(28,96,11,14,gilt,'#382411',1.4);
    diamond(28,96,6,9,i?'#b73719':'#027f72','#543418',1.3);
    diamond(27,94,3,5,col);
    line([82,115,100,119,123,119,145,112,159,95,171,95,163,101,154,101],gilt,2);
    c.restore();
  }
  // Imperial dial.
  c.save();c.translate(720,70);
  shadow(8,3);
  for(let sign of [-1,1]){
    c.save();c.scale(sign,1);
    poly([39,-32,59,-16,88,-17,71,-5,88,0,65,8,56,23,39,31],
      '#121a29',gilt,2);
    line([47,-22,60,-10,74,-12,62,-3,75,0,61,4,51,18],gilt,2);
    diamond(59,-1,12,7,'#bb8648',black,1.7);
    diamond(59,-1,6,4,'#ffe3a0');
    c.restore();
  }
  disk(0,0,55,black,'#452c1c',3);
  shadow(0);
  const rim=vert(-57,57,'#fff6c5','#b37630','#f0cd7c','#784220','#ffdf97');
  disk(0,0,54,'#161525',rim,4);
  disk(0,0,48.5,vert(-48,48,'#132540','#101525','#060a14','#212339'),rim,1.4);
  for(let n=0;n<12;n++){
    c.save();c.rotate(n*Math.PI/6);
    diamond(0,-48,n%3?2.7:5,n%3?3.2:6,'#f3d494','#442713',.8);c.restore()
  }
  for(let sign of [-1,1]){
    c.save();c.scale(1,sign);
    poly([-26,-48,-9,-53,0,-67,9,-53,26,-48,8,-47,0,-39,-8,-47],rim,'#412712',1.6);
    diamond(0,-52,6,10,black,gold,1);
    diamond(0,-52,3.8,6.8,'#ffde8c');
    c.restore()
  }
  const sec=Math.ceil(g.time);
  shadow(5,2);
  text(String(sec).padStart(2,'0'),0,3,'bold 54px Georgia,serif',sec<=10?'#ff895b':'#fff5d4');
  c.restore();c.restore();
}
