// Noir first-person viewmodels. Local coordinates start at the muzzle.
(() => {
  'use strict';
  const ink = '#090e12', glint = '#b6ced2', fire = '#ffc47a', amber = '#ad6338';
  const tiles = new Map();
  let c;

  function gradient(x,y,X,Y,...stops) {
    const g = c.createLinearGradient(x,y,X,Y);
    stops.forEach((s,i) => g.addColorStop(i/(stops.length-1),s));
    return g;
  }
  function paint(path, fill, edge, width=1.5) {
    if (fill) { c.fillStyle=fill; c.fill(path); }
    if (edge) { c.lineWidth=width; c.strokeStyle=edge; c.stroke(path); }
  }
  function path(s,f,e,w) { paint(new Path2D(s),f,e,w); }
  function poly(ps,fill,edge,width,closed=true) {
    const p=new Path2D();
    ps.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));
    if(closed) p.closePath();
    paint(p,fill,edge,width);
  }
  function line(ps,color,w=1.3) { poly(ps,null,color,w,false); }
  function ring(x,y,rx,ry,fill,edge,w,rot=-.29) {
    const p=new Path2D();
    p.ellipse(x,y,rx,ry,rot,0,Math.PI*2);
    paint(p,fill,edge,w);
  }
  // Local long axis, lateral offset and height project to the illustration plane.
  const pt=(t,u=0,v=0)=>[t+u*(.55+.0016*t), t*.51-u*(.21+.0004*t)+v*(.58+.0015*t)];
  const steel=['#0b1216','#548593','#345461','#213339','#142026','#0a1116','#151b1f','#6e4b32'];
  const dark=['#0b1013','#2c464d','#182329','#10151a','#0f1114','#42362c'];
  const wood=['#391d14','#bd7343','#8b4324','#4b2417','#311912','#1f1410','#9d5430'];
  const brass=['#311c15','#ffe6aa','#b9713c','#5c301e','#a85729','#ffca77'];
  function pipe(a,b,r,R,z=0,colors=steel) {
    const [x,y]=pt(a,0,z), [X,Y]=pt(b,0,z);
    const theta=Math.atan2(Y-y,X-x), s=Math.sin(theta), d=Math.cos(theta);
    const up=(x,y,r)=>[x+r*s,y-r*d];
    const shade=gradient(...up(x,y,r),...up(x,y,-r),...colors);
    ring(x,y,r*.88,r,shade,ink,1.5);
    poly([up(x,y,r),up(X,Y,R),up(X,Y,-R),up(x,y,-r)],shade);
    line([up(x,y,-r),up(X,Y,-R)],ink,1.6);
    line([up(x,y,r),up(X,Y,R)],ink,1.4);
    line([up(x,y,-r*.82),up(X,Y,-R*.82)],'#d48746',1);
    line([up(x,y,r*.77),up(X,Y,R*.77)],colors===wood?fire:glint,1);
    ring(X,Y,R*.89,R,gradient(X-R,Y-R,X+R,Y+R,colors[1],colors[3],ink),ink,2);
  }
  function slab(a,b,w,t,h,colors=steel) {
    const A=pt(a,-w,t), B=pt(a,w,t), C=pt(b,w,t), D=pt(b,-w,t);
    const E=pt(a,-w,h), F=pt(b,-w,h), G=pt(b,w,h);
    poly([A,D,F,E],gradient(...A,...E,...colors),ink,2);
    poly([A,B,C,D],gradient(...A,...B,colors[1],colors[2],colors[3],colors[1]),ink,2);
    poly([D,C,G,F],gradient(...D,...F,colors[2],colors[3],colors[0],ink),ink,2);
    line([A,D,C],glint,1.7);
    line([A,E,F],amber,1.2);
    line([B,C],colors===wood?fire:'#263c46',1);
    line([D,F],colors===wood?fire:amber,1.2);
  }
  function sight(t,w,tall) {
    slab(t-8,t,w,tall,tall+15,dark);
    slab(t-7,t+1,2.8,tall-13,tall,dark);
    line([pt(t-5,-3,tall-13),pt(t+1,-3,tall-13)],fire,2);
  }
  function tip(long) {
    pipe(0,long?122:118,9,long?18:14);
    pipe(1,9,10,11,0,dark);
    line([[-6,-4],[0,-10],[7,-7]],fire,1.3);
    pipe(11,20,11,11.5);
    sight(18,7,-25);
    if(long) {
      for(let i=0;i<10;i++) pipe(31+i*6,34+i*6,13+i*.62,13+i*.62,0,i===9?brass:dark);
    } else {
      pipe(83,90,15,16,0,dark);
      pipe(92,98,16,17,0,brass);
    }
  }
  function sleeve() {
    path('M221 276 Q247 207 329 215 L391 261 521 350 577 506 266 505 173 340Z',
      gradient(232,286,351,392,'#754534','#192933','#0d131b','#30434a','#0c171c'),ink,4);
    path('M201 305 Q224 225 308 209 L349 222 Q271 225 238 310 L232 356 200 331Z',
      gradient(245,251,306,324,'#dc6d36','#af2822','#8e1c1c','#4d1519','#a93926'),ink,2);
    path('M224 322 Q232 241 339 219 L376 237 Q272 264 276 367 L240 370Z',
      gradient(240,260,296,352,'#50717a','#122329','#121a1e','#050b10'),ink,2);
    path('M229 311 Q252 235 339 220 M294 339 Q302 282 356 254',null,'#668691',2);
  }
  // Glove wraps the grip. Broad, angular light planes carry the stitch marks.
  function hand() {
    sleeve();
    path('M131 137 L160 108 238 124 290 142 Q328 168 321 207 L316 231 Q252 247 236 310 L202 290 158 243 145 216 120 176Z',
      gradient(161,130,267,271,'#89523c','#363235','#141c21','#2c3336','#0e1115'),ink,3);
    path('M271 159 Q328 181 309 221 Q289 203 256 215 L217 202Z','#3b4140');
    for(let i=0;i<3;i++){
      c.save(); c.translate(i*14,i*25); c.rotate(i*.044);
      path('M139 152 Q121 151 112 170 Q109 188 128 195 L172 204 191 188 185 171 157 159Z',
        gradient(125,151,144,198,'#996247','#352c28','#131617','#292729','#0a0e11'),ink,2.5);
      path('M114 173 Q122 151 143 155 L164 164 136 162Z','#cd8250');
      path('M122 183 L144 190 163 184 150 195 131 192Z','#090d10');
      path('M144 161 L163 175 174 175 164 168Z','#51433b');
      path('M121 177 L127 180 M130 181 L135 183 M138 184 L144 185',null,'#b48761',1.3);
      c.restore();
    }
    path('M124 124 Q101 121 96 133 Q94 143 107 150 L152 166 173 158 168 135Z',
      gradient(103,123,111,152,'#9c795f','#4d3c33','#10181e','#202126'),ink,2.6);
    path('M100 131 L112 125 138 130 115 129 100 137Z',fire);
  }
  function thumb() {
    path('M277 253 Q244 255 228 230 L209 205 168 182 Q149 176 150 156 Q154 145 171 144 L197 152 238 168 268 181 Q294 186 303 210 L306 223',
      gradient(209,158,185,221,'#465560','#393e3e','#272323','#0e1216','#221f20'),ink,2.6);
    path('M155 163 L156 153 167 149 189 154 165 154Z','#f3ac64');
    path('M188 156 L222 166 239 178 219 172Z M241 177 Q264 178 286 196 L261 189Z','#7d8581');
    path('M158 171 L188 178 200 173 191 182 202 191 182 182Z M216 201 L239 207 252 202 238 212Z M240 218 L254 239 289 246 253 245Z','#070c11');
    path('M201 161 Q195 173 186 177 M209 166 L201 172 M253 191 Q268 206 252 219',null,'#171719',2);
    path('M253 200 L255 204 M255 207 L254 211 M253 214 L251 217 M188 169 L183 172',null,'#bf9162',1.4);
    path('M225 221 Q233 248 265 256 L245 258 218 242 202 215Z','#0c1014');
  }
  function support() {
    path('M77 68 L120 99 Q125 135 106 169 L98 198 -34 424 -220 379 -220 329 -21 184 10 140 17 94Z',
      gradient(27,164,90,254,'#675042','#23343b','#0c1218','#192529','#081013'),ink,3);
    path('M-165 315 L-13 181 29 134 17 182 -55 229Z','#375361');
    path('M-20 191 L-4 167 Q54 157 100 203 L87 223 Q45 183 -20 191Z',
      gradient(23,164,13,194,'#b13f28','#671c1c','#32161a'),ink,2);
    path('M-46 204 Q32 173 85 228 L72 259 Q30 205 -78 257Z',
      gradient(18,193,8,239,'#527482','#0d161c','#16212a'),ink,2);
    path('M-42 205 Q25 185 67 215',null,'#83a4a8',1.6);
    path('M-150 323 L-40 241 13 233 -37 252Z M-120 344 L-38 272 36 241 -23 283Z','#070c10');
    path('M13 152 L16 96 51 67 89 96 81 161 44 172Z','#191d1e',ink,2);
    for(let i=0;i<4;i++){
      c.save(); c.translate(i*16, i*9); c.rotate(i*.03);
      path('M19 128 L5 100 12 82 35 69 52 78 51 93 29 106 36 129 29 141Z',
        gradient(7,90,40,109,'#79513d','#3c3936','#0f191e','#263237','#0b1015'),ink,2.3);
      path('M9 94 L16 82 34 73 42 75 21 84Z','#ecaa66');
      path('M21 105 L36 95 26 106 29 123Z M12 103 L23 100 16 109Z','#070c10');
      path('M17 90 L23 86 M25 85 L30 83 M33 81 L37 80',null,'#a9956e',1.2);
      c.restore();
    }
  }
  function markings(x,y) {
    c.save(); c.translate(x,y); c.transform(1,.55,0,1,0,0);
    ring(0,0,7.5,9,ink,amber,1,0);
    poly([[-4,0],[0,-6],[4,0],[0,6]],'#c88742');
    line([[-25,0],[-11,0]],amber,1.5);
    line([[11,0],[25,0]],amber,1.5);
    c.restore();
  }
  function pistol() {
    tip(false);
    slab(100,147,21,-18,76,dark);
    slab(112,239,26,6,52,dark);
    slab(104,253,28,-25,16);
    slab(135,211,17,-31,-25,dark);
    slab(149,208,10,-35,-31);
    slab(204,226,20,-38,-27);
    for(const s of [-1,1]){
      const a=pt(208,s*18,-38);
      poly([a,pt(208,s*18,-50),pt(222,s*18,-50),pt(222,s*18,-38)],'#17252c',ink,2);
      line([pt(208,s*18,-50),pt(222,s*18,-50)],fire,2);
    }
    for(let i=0;i<8;i++){
      const t=222+i*3.6;
      line([pt(t,-28,-21),pt(t,-28,11)],ink,2);
      line([pt(t+1,-28,-22),pt(t+1,-28,0)],'#647c80',.8);
    }
    poly([pt(114,-29,-17),pt(198,-29,-17),pt(207,-29,-9),pt(206,-29,7),pt(114,-29,7)],'#111e23','#5d6d6e',1);
    markings(133,76);
    pipe(248,269,13,15,-2,dark);
    ring(268,132,9,12,ink,'#4b6063',2);
    line([pt(107,-28,-24),pt(141,-28,-24)],fire,2.2);
    line([pt(192,24,-25),pt(249,24,-25)],'#a0bdc2',1.2);
  }
  function drum() {
    const g=gradient(128,137,187,282,'#66828a','#15232a','#16272c','#080e12');
    ring(186,198,80,87,g,ink,3);
    ring(168,208,80,87,g,ink,3);
    ring(166,210,74,81,'#17232a','#647677',1.4);
    for(let i=0;i<20;i++){
      const a=i*Math.PI/10, x=Math.cos(a), y=Math.sin(a);
      line([[166+42*x,210+46*y],[166+67*x,210+72*y]],ink,4.5);
      line([[168+42*x,209+46*y],[168+67*x,209+72*y]],'#415258',1);
    }
    ring(166,210,39,44,g,ink,3);
    ring(166,210,31,36,'#151e21',amber,1.2);
    ring(166,210,16,19,ink,'#445861',2);
    ring(166,210,10,12,gradient(160,201,171,220,fire,'#76502b',ink),ink,2);
    path('M92 178 Q108 131 142 127 M90 222 Q92 250 117 270',null,'#d38345',2);
  }
  function smg(){
    tip(true);
    slab(50,127,22,14,73,wood);
    slab(108,345,36,-27,48,dark);
    slab(127,324,36,-23,12);
    slab(195,305,23,-34,-23,dark);
    slab(259,313,19,-45,-34);
    slab(288,314,18,-61,-48,dark);
    for(let i=0;i<6;i++){
      const t=145+i*7;
      line([pt(t,-36,-18),pt(t,-36,7)],ink,4);
    }
    for(let i=0;i<5;i++){
      const t=299+i*4;
      line([pt(t,-36,-18),pt(t,-36,10)],ink,2);
    }
    markings(193,119);
    slab(325,466,39,5,67,wood);
    line([pt(140,36,-26),pt(203,36,-26)],fire,2);
    drum();
  }
  function rifle() {
    tip(false);
    slab(55,432,35,9,58,wood);
    for(let i=0;i<7;i++){
      let x=73+13*i; const t=15+i*4;
      line([pt(x,-35,t),pt(x+42,-35,t+2),pt(x+114,-35,t-3)],i%2?'#482316':'#965331',1.3);
    }
    slab(115,130,37,3,60,dark);
    pipe(110,334,20,33,0,steel);
    slab(151,172,21,-47,-8,dark);
    slab(249,272,21,-47,-8,dark);
    pipe(119,165,23,27,-64);
    pipe(161,328,17,29,-64,dark);
    pipe(173,182,22,23,-64,brass);
    pipe(212,243,26,28,-64);
    pipe(264,274,30,31,-64,brass);
    pipe(273,302,30,42,-64);
    pipe(302,344,42,48,-64,dark);
    const [x,y]=pt(344,0,-64);
    ring(x,y,41,46,ink,'#2b3e46',4);
    ring(x,y,34,39,gradient(x-15,y-35,x+12,y+39,'#4c8993','#183b43','#0f171c','#1e363e','#782e1b'),'#080d11',4);
    ring(x-12,y-22,14,5,'#b6e6eeb0',null,0,-.6);
    ring(x-20,y-9,3.1,3.4,'#f6efcb');
    ring(x+18,y+22,7,2,'#ef9a51',null,0,-.85);
  }
  function build(kind,layer) {
    const width=805, height=535, scale=1.5;
    const canvas=document.createElement('canvas');
    canvas.width=Math.ceil(width*scale); canvas.height=Math.ceil(height*scale);
    c=canvas.getContext('2d');
    c.scale(scale,scale); c.translate(220,35);
    c.lineJoin='round'; c.lineCap='round';
    const grip=(front)=>{
      c.save();
      if(kind) c.translate(152,80);
      front?thumb():hand();
      c.restore();
    };
    if(layer===0) grip(false);
    else if(layer===1) [pistol,smg,rifle][kind]();
    else { if(kind) support(); grip(true); }
    c=null;
    return canvas;
  }
  window.drawHand=(ctx,kind=0,action={})=>{
    const kick=Math.max(0,Math.min(1,action.kick||0));
    ctx.save();
    try{
      for(let i=0;i<3;i++){
        const key=3*kind+i;
        if(!tiles.has(key)) tiles.set(key,build(kind,i));
        const tile=tiles.get(key), shift=i===1?kick*(kind===0?10:4):0;
        ctx.drawImage(tile,-220+shift,-35+shift*.45,tile.width/1.5,tile.height/1.5);
      }
    } finally { ctx.restore(); }
  };
})();
