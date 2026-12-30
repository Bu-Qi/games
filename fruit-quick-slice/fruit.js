// Original fruit & fuse art. Paint once per variant, then rotate cached sprites.
const FruitArt = (() => {
  const cache = new Map(), extent = 166, TAU = 2 * Math.PI;
  const {cos,sin} = Math;
  function paint(kind, half) {
    const img = document.createElement('canvas');
    img.width = img.height = extent * 2;
    const g = img.getContext('2d');
    g.translate(extent,extent);
    g.lineJoin = g.lineCap = 'round';
    let seed = 227 + kind.charCodeAt(1);
    function rand() { seed = (Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; }
    function grad(v,colors) {
      colors.forEach((s,i)=>v.addColorStop(i/(colors.length-1),s));
      return v;
    }
    const lin=(x,y,u,v,...colors)=>grad(g.createLinearGradient(x,y,u,v),colors);
    const radial=(x,y,r,...colors)=>grad(g.createRadialGradient(x,y,0,x,y,r),colors);
    function path(p,c,stroke,w=1) {
      if (typeof p==='string') p = new Path2D(p);
      if(c) {g.fillStyle=c;g.fill(p);}
      if(stroke) {g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p);}
      return p;
    }
    const line=(p,s,w)=>path(p,null,s,w);
    function oval(x,y,rx,ry,c,a=0,edge,w) {
      const p = new Path2D();
      p.ellipse(x,y,rx,ry,a,0,TAU);
      return path(p,c,edge,w);
    }
    const dot=(x,y,r,c)=>oval(x,y,r,r,c);
    function at(x,y,a,sx,sy,fn){
      g.save();g.translate(x,y);g.rotate(a);g.scale(sx,sy);fn();g.restore();
    }
    function glitter(x,y,r) {
      at(x,y,0,r,r,()=>path('M0 -1 Q.08 -.08 .82 0 Q.08 .08 0 1 Q-.08 .08 -.82 0 Q-.08 -.08 0 -1Z','#fff'));
    }
    function gloss(x,y,size=1) {
      at(x,y,-.76,size,size,()=>{
        oval(0,0,41,18,radial(0,0,40,'#fff9','#fff0'));
        path('M-25 2 C-18 -15 18 -12 25 -4 Q28 1 18 2 Q-1 -1 -19 6 Q-26 8 -25 2','#ffffe7d6');
        oval(-34,4,5,4,'#fff9');
        oval(32,-1,3,2,'#fffc');
      });
    }
    function leaf(x,y,a,s) {
      at(x,y,a,s,s,()=>{
        const p = 'M0 0 C11 -28 42 -37 72 -27 C56 -18 51 11 0 0Z';
        path(p,lin(25,-31,33,5,'#d4ff37','#6ad606','#078739'),'#065829',3);
        path('M2 0 Q29 -21 70 -27 Q44 6 2 0','#0e8a3966');
        line('M1 0 Q33 -22 64 -25','#edff88',2.5);
        line('M16 -20 Q33 -34 60 -28','#ffff9cbb',3);
      });
    }
    const skin = {
      melon:['#c9ff58','#8ee736','#47bc25','#189d40','#056c3f','#003f38'],
      orange:['#fff37a','#ffc52d','#ff9306','#ff6704','#e03b03','#a82502'],
      kiwi:['#ffe4a0','#e9b565','#bb792e','#8c4c16','#622b0e','#411909'],
      apple:['#ffad83','#ff5d42','#ff2326','#ee032c','#af0634','#770529'],
      lemon:['#fffda7','#ffef39','#ffd600','#ffb007','#ed7900','#b74605'],
      dragon:['#ffc4cc','#ff7c9b','#ff3080','#ef0561','#c00357','#67064a'],
      bomb:['#7c91ae','#455273','#25365a','#142042','#0d1228','#060819']
    }[kind];
    function rind(p,details) {
      path(p,radial(-41,-53,174,...skin),skin[5],5);
      g.save();g.clip(p);
      if(details) details();
      path(p,radial(-18,-25,138,'#fff0','#fff0','#fff0','#14032340'));
      path(p,null,lin(-48,-84,34,94,'#fffbc2bc','#fff0','#ffe691a0'),7);
      g.restore();
    }
    function speckles(n,texture=false) {
      for(let i=0;i<n;i++){
        const a=rand()*TAU,d=Math.sqrt(rand())*100;
        const x=d*cos(a),y=d*sin(a),r=.4+rand()*1.8;
        oval(x,y,r,texture?r*1.8:r*.85,i%3?'#69140433':'#ffffb861',texture?-.17:a);
        if(i%3) oval(x+.5,y+r,r,.55,'#fff7af5a');
      }
    }
    function melon() {
      rind(oval(0,0,100,98),()=>{
        const color=radial(-40,-58,158,'#7abd22','#289721','#07883c','#02563d','#072e33');
        const stripe=(a,sign)=>{
          let p='';
          for(let i=0;i<=42;i++) {
            const t=i/42, b=-1.50+t*3.04;
            const w=Math.pow(Math.max(0,cos(b)),.68);
            const x=-20+26*t + w*(sin(a+sign*(.162+.028*sin(28*t))) * 100 + (rand()-.5)*5);
            const y=96*sin(b)-5*w;
            p+=(i?' L':'M')+x+' '+y;
          }
          return p;
        };
        at(0,0,-.08,1,1,()=>{
          for(let a of [-1.36,-.86,-.24,.39,.97,1.48]){
            const p = new Path2D(stripe(a,-1));
            for(let i=42;i>=0;i--){
              const t=i/42,b=-1.5+t*3.04,w=Math.pow(Math.max(0,cos(b)),.68);
              p.lineTo(-20+26*t+w*(sin(a+.155+.026*cos(32*t))*100+(rand()-.5)*5),96*sin(b)-5*w);
            }
            p.closePath();
            path(p,color);
            line(stripe(a,1),'#d3ff443a',2.8);
          }
          oval(-17,-94,22,6,'#184e20');
          path('M-104 -37 Q-95 -96 -18 -98 L-46 -63 L-79 -17Z',color);
        });
        speckles(146);
        oval(-37,-55,52,30,radial(-35,-55,54,'#fffccb40','#ffff9200'),-.68);
      });
      gloss(-56,-54);
    }
    function citrus(lemon) {
      if(lemon) {
        const p='M-91 -23 Q-84 -75 -25 -87 C34 -100 76 -69 89 -33 Q93 -21 105 -16 C119 -13 117 9 104 12 Q95 13 88 31 C59 107 -58 111 -90 30 Q-93 17 -104 15 C-118 11 -119 -11 -104 -14 Q-93 -15 -91 -23Z';
        rind(p,()=>speckles(365));
        line('M-104 -11 Q-92 -10 -85 -22','#fff781',4);
        path('M104 -7 Q107 0 102 7 Q110 3 104 -7','#965301');
        leaf(100,-5,-1.39,1.04);
      } else {
        rind(oval(0,1,98,95),()=>speckles(425));
        oval(17,-82,31,7,'#de540457',.2);
        path('M14 -83 L-10 -84 L7 -90 L1 -96 L18 -94 L26 -101 L28 -91 L41 -86 L26 -85 L27 -75Z','#497923');
        line('M17 -87 Q20 -102 29 -105','#65491d',7);
        leaf(19,-92,.09,1.08);
      }
      gloss(-53,-49,.91);
    }
    function apple() {
      const p='M-3 -76 C-73 -117 -121 -42 -89 33 C-79 66 -53 111 -15 93 Q0 86 15 93 C60 111 89 54 98 11 C116 -59 63 -111 6 -76 Q0 -73 -3 -76Z';
      rind(p,()=>{
        for(let i=0;i<85;i++){
          const x=rand()*180-90,y=rand()*160-75;
          dot(x,y,rand()*1.5+.3,'#ffda745c');
        }
        path('M37 -77 Q103 -51 76 28 Q83 -48 37 -77','#fff5a134');
        path('M-86 22 Q-44 102 -20 79 Q-49 114 -86 22','#ff996582');
        oval(-1,-64,35,11,lin(0,-73,0,-53,'#ff493b52','#8d022e','#580220'));
      });
      line('M-1 -61 Q-6 -99 19 -116','#491120',12);
      line('M-3 -64 Q-7 -101 18 -114','#ac5527',6);
      line('M-5 -70 Q-6 -90 2 -100','#ffc65e',3);
      leaf(6,-93,.12,1.02);
      gloss(-56,-47,.95); glitter(-65,-27,8);
    }
    function kiwi() {
      for(let i=0;i<180;i++){
        const a=rand()*TAU,r=1.02+rand()*.055;
        line('M'+(88*cos(a))+' '+(99*sin(a))+' l'+(6*r*cos(a+.5))+' '+(6*r*sin(a+.5)),i%2?'#8f5019':'#e1ae64',1.6);
      }
      rind(oval(0,0,91,101),()=>{
        speckles(650,true);
        for(let i=0;i<350;i++) {
          const x=rand()*190-95,y=rand()*200-100;
          line('M'+x+' '+y+' l'+(x/28+1)+' '+(rand()*4+4),i%2?'#64280238':'#fff7b759',1.2);
        }
      });
      at(25,-66,.29,1,.66,()=>{
        oval(0,0,30,26,'#67391353');
        const tuft = 'M-24 -5 L-17 -11 L-15 -22 L-4 -19 L3 -25 L12 -17 L24 -15 L22 -6 L29 5 L17 10 L11 22 L-1 19 L-12 24 L-16 13 L-25 9Z';
        path(tuft,lin(0,-24,0,24,'#6d3d14','#4e240b','#aa6019'),'#713710',3);
        oval(0,-2,12,11,'#2a130a');
        line('M-11 6 Q-1 13 9 6','#efbb6e',3);
      });
      gloss(-52,-48,.68);
    }
    function dragon(){
      function scale(x,y,a,s){
        at(x,y,a,s,s,()=>{
          const p='M-25 15 Q-14 11 12 -47 C5 -25 35 -1 19 22 Q7 37 -25 35Z';
          path(p,lin(0,-44,0,33,'#68c909','#c4e928','#ff9562','#f62276','#f5186800'));
          line('M-19 12 Q-4 -10 11 -43 Q7 -23 8 -15','#fff59898',3);
          line('M15 -18 Q33 19 6 28','#b008684b',3);
        });
      }
      scale(4,-78,.67,1.27);scale(-22,-79,-.74,1.17);
      const p='M-94 14 C-94 -43 -60 -93 1 -93 C66 -93 99 -30 95 23 C86 119 -73 142 -94 14Z';
      rind(p,()=>{
        speckles(120);
      });
      scale(-3,-63,-.32,1.27);
      scale(-64,-29,-.87,1.13);scale(68,-35,.84,1.18);
      scale(40,7,.61,.99);scale(-29,6,-.5,1.04);
      scale(83,34,1.36,1.05);scale(-75,43,-1.23,1.04);
      scale(9,70,.08,.84);scale(59,72,1.36,.89);scale(-43,83,-1.38,.78);
      gloss(-49,-45,.74);
    }
    function bomb(){
      const cord='M14 -98 Q16 -122 41 -119 Q68 -116 72 -134';
      line(cord,'#280f15',16); line(cord,'#cd7523',10);
      for(let i=0;i<2;i++) for(let j=1;j<6;j++){
        const t=j/6,q=1-t;
        const x=i?41*q*q+136*t*q+72*t*t:14*q*q+32*t*q+41*t*t;
        const y=i?-119*q*q-232*q*t-134*t*t:-98*q*q-244*q*t-119*t*t;
        line('M'+(x-3)+' '+(y-3)+' l6 6','#ffdc79',4);
      }
      at(12,-94,.15,1,1,()=>{
        path('M-28 13 L-26 -12 Q-21 -25 25 -15 L27 12Z', lin(-26,0,25,0,'#1a2038','#bec9ed','#636e9e','#182240'),'#070d23',5);
        oval(-1,-14,25,6,'#232c48',0,'#7793c7',3);
      });
      const ball=oval(0,2,99,97);
      rind(ball,()=>{
        const band='M-115 -15 Q-1 8 115 -15 L115 26 Q2 69 -115 26Z';
        path(band,lin(-104,0,103,0,'#740517','#ff390c','#d50515','#710521'),'#240d22',5);
        line('M-105 -11 Q-1 12 105 -11','#ff9e55',4);
        line('M-105 22 Q2 63 105 22','#fa2829',3);
        path('M-43 -80 C-19 -93 33 -94 57 -68 C17 -79 -1 -78 -35 -59Z','#bad8ff2d');
        line('M94 -11 Q98 23 77 47','#fe931d6f',5);
      });
      gloss(-58,-56,.86);
      oval(0,11,54,54,'#20223f',0,'#100e22',6);
      oval(0,11,51,51,lin(0,-38,0,62,'#551225','#200921'),0,'#ff5d23',5);
      at(0,10,0,.95,.95,()=>{
        path('M-33 1 C-40 -46 40 -46 33 1 Q32 14 21 14 L19 30 L10 33 L8 23 L5 23 L4 34 L-5 34 L-6 23 L-9 23 L-10 33 L-20 30 L-21 14 Q-32 13 -33 1Z',lin(0,-30,0,36,'#fff','#ffefd3','#e6bd8c'));
        path('M-26 -11 Q-23 11 -5 1Z M26 -11 Q23 11 5 1Z M0 6 L-4 14 L4 14Z','#251126');
      });
      dot(72,-134,31,radial(72,-134,31,'#fff9b6','#ff9818b3','#ff3d0900'));
      glitter(72,-134,21);
    }
    function melonFace(){
      dot(0,0,98,lin(-84,-54,82,72,'#73d02f','#96eb3c','#449c1b'));
      dot(0,0,94,'#f7ff9c');
      dot(0,0,89,'#ffc395');
      dot(0,0,85,radial(-28,-42,132,'#ff7062','#ff3548','#eb002a','#fb3e3d'));
      for(let i=0;i<110;i++){
        const a=TAU*rand(),d=Math.sqrt(rand())*80;
        oval(d*cos(a),d*sin(a),rand()*3+1,rand()*2,i%3?'#ffbbb030':'#d1002b43',a);
      }
      for(let i=0;i<14;i++){
        const a=i*TAU/14+.15,d=i%2?53:66;
        at(cos(a)*d,sin(a)*d,a,1,1,()=>{
          oval(1,1,10,5,'#ff7475',0);
          path('M-10 0Q-1 -7 6 -5C13 -3 13 4 6 5Q0 7 -10 0',lin(-4,-5,6,6,'#5d1e23','#29081f'));
          oval(4,-2,3,1.4,'#fff9c98a');
        });
      }
      line('M-73 -18 Q-65 -57 -32 -68','#fff7c8b5',4);
    }
    function citrusFace(lemon){
      dot(0,0,98,lemon?'#ffc403':'#ff8e00');
      dot(0,0,92,lemon?'#fffdd3':'#ffefaf');
      const count=lemon?8:10;
      for(let i=0;i<count;i++){
        const a=TAU/count/2-.025;
        at(0,0,i*TAU/count-.14,1,i%2?-1:1,()=>{
          const x=83*cos(a), y=83*sin(a);
          const p=new Path2D();
          p.moveTo(12,0);p.quadraticCurveTo(11,-3,x-5,-y);
          p.quadraticCurveTo(83,-y,83,-y+7);
          p.quadraticCurveTo(88,0,83,y-7);
          p.quadraticCurveTo(83,y,x-5,y);
          p.quadraticCurveTo(12,4,12,0);
          path(p,radial(0,0,86,...(lemon?['#ffee69','#fff677','#ffdd0e','#ffb403']:['#ffb620','#ffd73c','#ff9a03','#ff6203'])));
          g.save();g.clip(p);
          for(let j=0;j<20;j++){
            const t=(rand()-.5)*a*1.95,d=24+rand()*56;
            oval(d*cos(t),d*sin(t),3+rand()*8,1.7,j%3?'#ffffc160':'#f77e164d',t);
          }
          line('M24 -2 Q54 -11 73 -16','#fffca096',2);
          g.restore();
        });
      }
      dot(0,0,9,'#fffec8');
      for(let i=0;i<3;i++){
        const a=-2.6+i*.25; glitter(70*cos(a),70*sin(a),i===1?9:4);
      }
    }
    function kiwiFace(){
      dot(0,0,97,radial(0,0,98,'#fcff9b','#e9fc44','#a4de0b','#69bf12','#579104'));
      for(let i=0;i<46;i++){
        const a=i*TAU/46;
        at(0,0,a,1,1,()=>{
          const d=70+rand()*18;
          path('M24 -5 Q54 -3 '+d+' 0 Q53 3 24 5',i%2?'#fdff8b9c':'#0d96034b');
          const r=i%2?48:40;
          oval(r,0,rand()*4+5,2.4,'#3e2010',-.15);
          dot(r+2,-1,1,'#fff2b5');
        });
      }
      oval(0,0,29,34,radial(-12,-18,50,'#ffffeb','#feffb4','#e9f349'),.38);
      line('M-83 -7 Q-82 -45 -54 -62','#ffffbeaa',5);
    }
    function appleFace(){
      dot(0,0,97,'#fb1230');
      dot(0,0,92,radial(-34,-31,145,'#fffcec','#fff3c0','#ffe69e','#ffc448'));
      for(let i=0;i<5;i++) at(0,0,i*TAU/5,1,1,()=>{
        path('M-8 2 Q22 -22 50 0 Q21 23 -8 2','#e0963344');
        oval(28,1,12,6,'#5d240e',-.29);
        oval(32,-2,4,1.2,'#fff19b');
      });
      line('M-80 -14 Q-75 -53 -38 -69','#fff',5);
    }
    function dragonFace(){
      dot(0,0,98,'#ff1978');
      dot(0,0,90,radial(-28,-39,148,'#fff','#fff9f5','#ffdcdd','#ff9ebd'));
      for(let i=0;i<108;i++){
        const a=2.4*i,d=Math.sqrt(i)*8;
        oval(d*cos(a),d*sin(a),3,1.85,'#37152a',a+.7*rand());
      }
    }
    function cut(){
      const y=-half*22;
      // The body keeps its peel, while the cut plane tilts toward the viewer.
      at(0,y,0,1,1,()=>{
        g.save();
        g.beginPath();g.rect(-140,-2*half,280,142*half);g.clip();
        if(kind==='melon') melon();
        else if(kind==='dragon') dragon();
        else {
          rind(oval(0,0,100,97),()=>speckles(225,kind==='kiwi'));
          if(half===1) line('M-79 39 Q-63 72 -31 78','#ffffd688',5);
          else gloss(-59,-56,.75);
        }
        g.restore();
      });
      if(half<0 && (kind==='apple'||kind==='orange')){
        line('M0 -71 Q-2 -90 13 -99','#683218',7);
        leaf(4,-90,.12,.78);
      }
      at(0,y,0,1,.55,()=>{
        dot(0,0,100,skin[4]);
        if(kind==='melon') melonFace();
        if(kind==='apple') appleFace();
        if(kind==='kiwi') kiwiFace();
        if(kind==='dragon') dragonFace();
        if(kind==='lemon'||kind==='orange') citrusFace(kind==='lemon');
        line('M-91 -32 Q-69 -95 3 -96','#fffdd8b7',3);
      });
    }
    if(kind==='bomb') bomb();
    else if(half) cut();
    else if(kind==='melon') melon();
    else if(kind==='apple') apple();
    else if(kind==='kiwi') kiwi();
    else if(kind==='dragon') dragon();
    else citrus(kind==='lemon');
    return img;
  }
  function prepare(kind,half=0) {
    const key=kind+half;
    let sprite=cache.get(key);
    if(!sprite){ sprite=paint(kind,half); cache.set(key,sprite); }
    return sprite;
  }
  function draw(ctx,kind,x,y,radius,angleRadians=0,half=0) {
    const sprite=prepare(kind,half);
    const s=radius*extent/100;
    ctx.save();
    ctx.translate(x,y); ctx.rotate(angleRadians);
    ctx.drawImage(sprite,-s,-s,s*2,s*2);
    ctx.restore();
  }
  return {draw,prepare};
})();
