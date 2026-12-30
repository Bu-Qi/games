'use strict';
// Rear-view cat courier. The fork, handlebars and insulated box share a
// sprung frame; the rider banks from the seat and the tyre stays grounded.
const drawRider=(()=>{
  const palettes=[
    // glint / sun / paint / half-tone / shade / deep / badge
    ['#fff5af','#ffe950','#ffcc18','#ff9a0d','#e8600b','#a53724','#f6680e'],
    ['#cffff4','#82fff0','#13dccf','#00b6c0','#087da0','#18528a','#036c96'],
    ['#ffedd2','#ffb080','#ff6850','#ef4143','#b62751','#781f4c','#d22636'],
    ['#f3e7ff','#d5b3ff','#a07bff','#8050e0','#592ebc','#3e237f','#56249e']
  ];
  const ink='#152039', tyre='#202641', black='#0d172b', blue='#3e587d', white='#fffefa';
  const cache=new Map();
  function path(d){
    let p=cache.get(d);
    if(!p){
      if(typeof Path2D!=='undefined')p=new Path2D(d);
      else p=d.match(/[MLCQZ][^MLCQZ]*/g).map(x=>[({M:'moveTo',L:'lineTo',C:'bezierCurveTo',Q:'quadraticCurveTo',Z:'closePath'})[x[0]],...x.slice(1).trim().split(/\s+/).filter(Boolean).map(Number)]);
      cache.set(d,p)
    }
    return p
  }
  return function drawRider(c,height,steer=0,clock=0,air=0,skin=0){
    const [glint,sun,paint,half,shade,deep,badge]=palettes[skin]||palettes[0];
    const sin=Math.sin,cos=Math.cos,t=clock,bank=Math.max(-1,Math.min(1,steer));
    const bob=(.93*sin(t*13)+.47*sin(t*27))*(1-air);
    const dpr=height/320;
    function finish(color,w,stroke=ink,p){
      if(color){c.fillStyle=color;p?c.fill(p):c.fill()}
      if(w){c.lineWidth=w;c.strokeStyle=stroke;p?c.stroke(p):c.stroke()}
    }
    function P(d,color,w,stroke){
      const p=path(d);
      if(Array.isArray(p)){
        c.beginPath();for(const [k,...v] of p)c[k](...v);
        finish(color,w,stroke)
      }else finish(color,w,stroke,p)
    }
    function E(x,y,r,h,color,w,stroke){
      c.beginPath();c.ellipse(x,y,r,h,0,0,Math.PI*2);finish(color,w,stroke)
    }
    function line(d,w,col){P(d,null,w,col)}
    function both(fn){
      for(const side of [-1,1]){
        c.save();c.scale(side,1);fn(side);c.restore()
      }
    }
    c.save();c.translate(0,-height);c.scale(dpr,dpr);
    c.lineCap='round';c.lineJoin='round';
    c.translate(0,315);c.rotate(bank*.16);c.translate(0,-315);

    // Rear tyre, rolling tread and swing arm.
    P('M-19 263 L19 263 L18 303 Q17 318 8 318 L-8 318 Q-17 318 -18 303 Z',black,3.5);
    P('M-13 276 L13 276 L12 306 Q12 315 6 316 L-7 316 Q-12 315 -12 307 Z','#36415c');
    P('M-12 279 L-7 279 L-7 313 L-11 310 Z','#516380');
    c.save();c.beginPath();c.rect(-16,278,32,35);c.clip();
    c.beginPath();
    for(let i=0;i<5;i++){
      const y=269+i*10+(clock*184)%10;
      c.moveTo(-15,y);c.lineTo(-2,y+5);c.moveTo(15,y);c.lineTo(2,y+5)
    }
    finish(null,3,ink);c.restore();
    both(side=>{
      P('M17 247 L32 239 L36 267 L29 289 L18 292 Z',blue,3.4);
      P('M19 280 L32 272 L30 286 L20 289 Z',tyre);
      E(24,282,3.6,4,'#9ab6ce',1.8);
      line('M23 271 L29 263',2.6,'#b6d4ef');
    });
    c.translate(0,bob+air*3);
    // Rounded side fairings, rider's legs, sneakers and footrests.
    both(side=>{
      P('M27 218 L57 201 Q71 197 68 213 L63 245 L74 261 Q74 268 66 270 L38 266 Z',tyre,4);
      P('M53 219 L65 211 L60 226 L52 235 Z',blue);
      P('M49 241 L65 238 Q74 239 73 247 L70 260 L48 263 Z','#e24332',3.4);
      P('M57 244 L68 242 L67 246 L58 249 Z','#fff5dc');
      P('M45 257 L72 254 L75 260 L69 265 L44 267 Z','#e7f4fc',2.4);
      P('M39 266 L71 264 L70 269 L47 273 Z',blue,3);
    });
    P('M-41 204 L41 204 C49 216 62 238 54 258 Q51 269 39 270 L-39 270 Q-51 269 -54 258 C-62 238 -49 216 -41 204 Z',paint,4);
    P('M-49 229 Q-21 240 31 225 L47 216 Q62 242 51 263 L41 269 L22 257 L-21 258 L-40 268 L-50 262 Q-56 257 -54 246 Z',half);
    P('M-51 259 Q-44 262 -37 258 L-21 247 L34 243 Q46 254 53 251 Q51 268 40 268 L-38 268 Q-49 268 -51 259',shade);
    P('M-52 247 Q-56 228 -39 217 L-24 235 Q-43 232 -52 247',sun);
    P('M-52 234 Q-50 224 -41 221 L-46 232 Z',white);
    P('M-25 253 Q1 243 25 253 L23 279 Q4 286 -23 279 Z',tyre,3.5);
    line('M-20 276 Q1 280 20 276',2.5,blue);
    both(()=>{
      P('M31 244 Q41 238 50 243 L48 250 L36 254 Z','#91332c',2.8);
      P('M34 245 Q41 241 48 244 L46 247 L36 250 Z','#ffb320');
      line('M37 245 L43 244',2,white);
    });
    // Chrome bezel, candy-red tail lamp and white enamel number plate.
    P('M-33 241 Q-25 232 0 233 Q25 232 33 241 L27 256 Q22 264 0 263 Q-22 264 -27 256 Z','#8ea9bd',3.6);
    P('M-29 241 Q-12 234 17 237 L0 241 L-24 249 Z',white);
    P('M-27 243 Q-20 238 0 238 Q20 238 27 243 L22 253 Q18 258 0 258 Q-18 258 -22 253 Z','#bd193e',2.3);
    P('M-23 244 Q-5 238 23 244 L17 251 Q-4 254 -20 249 Z','#ff4335');
    P('M-19 244 L12 243 Q-2 248 -18 247 Z','#ffede0');
    E(0,251,13,2,'#ff8666');
    P('M-19 264 L19 264 L17 278 Q0 281 -17 278 Z','#dcecf9',2.6);
    E(-13,268,1.4,1.4,blue);E(13,268,1.4,1.4,blue);
    line('M-9 270 L-6 270 L-7 275 M-2 270 L1 270 L0 275 M5 270 L8 270 L7 275',2.3,ink);

    // Handlebar: two polished mirrors, rubber grips, dark gloves.
    both(side=>{
      c.translate(0,side*bank*2.5);
      line('M45 145 L87 139',11,ink);
      line('M70 139 L88 140',3.1,blue);
      line('M77 140 L88 103 L98 95',6,ink);
      line('M76 140 L87 103 L97 95',2.1,'#bbd7ea');
      c.save();c.translate(94,92);c.rotate(.19+side*bank*.07);c.translate(-94,-92);
      P('M79 88 Q79 80 95 78 Q111 77 111 87 Q110 98 103 101 Q95 104 84 98 Z',side<0?'#516887':blue,3.5);
      P('M83 88 Q83 82 98 81 Q108 81 108 87 L104 96 Q93 100 86 95 Z','#74c9ee',1.7);
      P('M84 88 Q91 81 103 83 L92 95 L86 94 Z','#e4faff');
      P('M98 95 L107 85 L105 91 L101 95 Z',white);
      c.restore();
      P('M57 143 L63 132 Q65 124 70 128 Q72 121 77 125 L83 129 Q88 133 85 141 L76 150 Z',tyre,3.5);
      line('M70 129 L76 132 M74 126 L80 129',2.6,'#6786a6');
      line('M63 139 L74 147',4,sun);
    });

    // Torso moves with the chassis, the shoulders swivel toward a turn.
    c.save();c.translate(0,180);c.rotate(bank*.085);c.translate(0,-180+bob*.56-3*air);
    P('M-22 104 Q-53 106 -59 122 L-74 151 Q-78 164 -61 172 L-45 179 L-40 191 L40 191 L45 179 L61 172 Q78 164 74 151 L59 122 Q53 106 22 104 Z','#edf7ff',4);
    both(side=>{
      P('M50 126 L64 134 L70 128 L81 139 Q85 149 76 163 L66 169 L45 167 Z',side<0?white:'#b4cbeb',3);
      P('M52 140 L61 144 L72 139 L63 150 L75 152 L68 164 L49 166 Z',side<0?'#bcd4ed':'#748fb8');
      P('M63 132 L71 126 L83 138 L79 144 Z',sun,2.5);
      P('M17 109 Q46 105 57 118 L65 144 L54 159 L22 165 Z',side<0?white:'#dfedfa');
      P('M31 114 L46 118 L61 139 L56 148 L44 132 L32 129 Z',side<0?sun:paint);
      line('M61 137 L55 121 L47 115',2.5,ink);
      P('M39 136 L47 124 L46 140 L56 134 L51 146 L40 150 Z','#86a2c9');
      line('M25 113 L39 129 L41 147',12,ink);
      line('M25 113 L39 129 L41 147',5,blue)
    });
    // Animated scarf, trailing edge on the windward side.
    const wave=sin(11*t),curl=cos(8*t),tailwind=air*18;
    c.save();c.translate(-27,114);
    c.beginPath();c.moveTo(0,-5);
    c.bezierCurveTo(-31,-15,-48,9+wave*5,-81,11+curl*7);
    c.quadraticCurveTo(-99,12+curl*8,-113,-1+wave*8-tailwind);
    c.lineTo(-100,15+curl*6-tailwind*.5);
    c.lineTo(-113,20+curl*9-tailwind*.5);
    c.bezierCurveTo(-68,47+wave*8,-35,3+wave*7,-2,10);
    c.closePath();finish('#ff4323',3.2);
    c.beginPath();c.moveTo(-5,-4);
    c.bezierCurveTo(-49,-7+wave*4,-64,28+curl*9,-106,7+wave*8-tailwind*.62);
    c.bezierCurveTo(-71,36+curl*8,-42,-1+wave*4,-6,-1);finish('#ff9671');
    c.beginPath();c.moveTo(-3,3);
    c.bezierCurveTo(-51,-2+wave*6,-71,39+curl*7,-103,20+curl*8-tailwind*.5);
    c.bezierCurveTo(-66,41+wave*6,-32,3+wave*5,-5,8);finish('#ae1733');
    c.restore();
    P('M-43 104 L40 104 Q52 112 40 121 Q-12 151 -42 119 Q-50 109 -43 104 Z','#cd1534',3.6);
    P('M-44 107 Q-23 121 41 107 Q29 122 -28 122 L-41 117 Z','#ff4824');
    line('M-38 115 Q-30 119 -15 118',2.8,'#ffbc8e');

    // Furred cheeks, nape and tilted helmet.
    c.save();c.translate(0,108);c.rotate(bank*.06+.012*sin(4*t));c.translate(0,-108+1.2*sin(8*t)-3*air);
    P('M-61 72 L61 72 L64 93 L55 92 L62 100 L46 104 L48 110 L22 113 L0 118 L-22 113 L-48 110 L-46 104 L-62 100 L-55 92 L-64 93 Z','#ed751c',3.6);
    P('M-56 97 Q-17 115 55 97 L46 103 L47 108 L23 111 L1 116 L-25 111 L-44 108 L-43 102 Z','#ffe1a0');
    both(()=>{
      P('M27 98 L43 95 L32 109 Z M13 98 L24 98 L20 111 Z','#b74017');
    });
    // Ginger ears stand through the helmet shell, dark ear tufts and
    // characteristic tabby markings are visible from behind.
    both(side=>{
      P('M19 25 Q32 13 54 3 Q59 1 60 7 Q68 30 60 55 L30 47 Z','#f68823',4);
      P('M27 26 Q45 9 57 6 L56 29 L52 23 L44 33 Z',side<0?'#ffd874':'#ffab36');
      P('M57 6 Q63 24 59 47 L42 34 L57 26 L48 24 L56 20 Z','#c84719');
      line('M49 9 L55 6',2.6,'#fff2c0');
    });
    // Rubber rim.
    P('M-68 76 Q-68 96 -47 99 Q0 111 47 99 Q68 96 68 76 Z',black,3.3);
    // One-piece painted shell.
    P('M-69 73 C-69 33 -40 13 0 13 C39 13 69 34 69 73 Q69 92 50 96 Q0 105 -50 96 Q-69 92 -69 73 Z',paint,4.2);
    P('M-64 64 Q-58 19 -2 16 Q53 20 61 57 C30 35 -34 36 -64 64',sun);
    P('M26 19 Q62 31 66 66 Q68 85 53 91 L41 94 Q55 60 26 19',half);
    P('M-65 76 Q-50 93 1 90 Q53 87 65 62 Q70 89 48 94 Q0 103 -49 94 Q-65 90 -65 76',shade);
    P('M35 91 Q56 86 65 73 Q68 91 35 95 Z',deep);
    both(side=>{
      P('M6 15 L16 16 Q29 46 23 97 L10 98 Q14 52 6 15',side<0?white:'#fffee9');
      P('M11 88 L24 87 L23 97 L10 98 Z','#ffce94');
      P('M41 55 Q50 50 58 51 L43 60 Z M45 63 L58 58 L46 68 Z',side<0?half:shade);
      E(63,78,8.6,16,tyre,3.4);
      E(65,77,5,12,side<0?'#718eab':blue);
      E(66,77,3.2,7,ink);
      line('M63 68 L65 67',2.3,'#cde1ed');
    });
    P('M-60 54 Q-49 25 -21 23 Q-37 34 -42 41 Z',white);
    E(-56,61,3.6,4.6,white);
    P('M-37 45 Q-26 26 -16 28 L-21 39 Z',glint);
    line('M-48 91 Q-32 97 -13 96',2.1,glint);
    P('M-14 75 Q0 73 14 75 L13 84 Q0 87 -13 84 Z',tyre,2.4);
    line('M-9 79 L8 79',2.4,'#7f9fb2');
    c.restore();c.restore();

    // Tail is tapered with a fluffy tip. Bands are swept along a cubic
    // centreline and follow its moving normal so they stay attached.
    const bend=sin(t*7),flick=cos(t*6);
    const cx=[44,102+6*bend,84+12*bend+bank*5,105+8*flick+10*air],
          cy=[208,248,167+15*flick,151+10*bend-air*8];
    const bez=(a,v)=>a[0]*(1-v)**3+3*a[1]*v*(1-v)**2+3*a[2]*(1-v)*v*v+a[3]*v**3;
    const ends=[[],[]],segments=31;
    for(let j=0;j<=segments;j++){
      const v=j<=21?j/25:.84+.16*sin((j-21)*Math.PI/20), x=bez(cx,v),y=bez(cy,v);
      const dx=bez(cx,v+.001)-x,dy=bez(cy,v+.001)-y;
      const r=(9+3.2*v)*Math.sqrt(Math.max(0,1-Math.max(0,(v-.84)/.16)**2))/Math.hypot(dx,dy);
      ends[0].push([x+dy*r,y-dx*r]);ends[1].push([x-dy*r,y+dx*r])
    }
    function band(i,j,color,w){
      c.beginPath();c.moveTo(...ends[0][i]);
      for(let k=i+1;k<=j;k++)c.lineTo(...ends[0][k]);
      for(let k=j;k>=i;k--)c.lineTo(...ends[1][k]);
      c.closePath();finish(color,w)
    }
    band(0,segments,'#ff9622');
    band(7,10,'#be491b');band(13,16,'#c74a15');band(19,segments,'#fff0c3');
    band(0,segments,null,3.5);

    // Reinforced delivery box. Bright lid, tapered side panels, hard
    // plastic dark corners and embossed paw sign on the rear.
    P('M-66 164 L-64 148 L-51 137 Q0 130 51 137 L64 148 L66 164 L61 223 Q61 231 52 233 Q0 238 -52 233 Q-61 231 -61 223 Z',ink,4.5);
    P('M-62 161 L62 161 L58 222 Q58 228 52 229 Q0 233 -52 229 Q-58 228 -58 222 Z',paint);
    P('M-61 162 L60 162 L52 177 L-52 176 Z',half);
    P('M49 171 L61 167 L57 221 L50 228 L23 230 L46 222 Z',shade);
    P('M-57 174 L-48 175 L-45 217 L-56 222 Z',sun);
    P('M-55 226 L40 222 L53 215 L52 226 Q-15 233 -55 226',half);
    P('M-65 153 L-50 138 Q-6 133 50 138 L65 153 L63 167 Q0 173 -63 167 Z',sun,3);
    P('M-63 153 Q0 149 63 153 L62 165 Q0 171 -62 165 Z',paint);
    P('M45 138 L50 139 L63 153 L62 165 L49 166 Z',half);
    line('M-60 153 Q0 150 60 153',2,half);
    line('M-57 150 Q-26 148 8 149',2.8,glint);
    line('M-46 140 L-24 138',2.5,white);
    both(side=>{
      P('M36 136 L43 136 L50 152 L47 177 L37 177 L40 153 Z',tyre,1.5);
      P('M39 139 L42 139 L46 151 L43 151 Z',blue);
      P('M37 160 L51 160 L50 174 L36 174 Z',ink,1.4);
      line('M40 164 L47 164 L46 169 L40 169',2.5,'#94b4c9');
      P('M35 208 L44 204 L43 225 L33 226 Z',half);
      P('M39 224 L48 224 L50 213 L59 211 L58 228 L52 231 L40 231 Z',tyre,1.5);
      line('M53 217 L53 224',2.3,blue);
      P('M29 188 L54 185 L54 191 L29 194 Z M31 198 L52 196 L52 201 L31 204 Z',glint);
    });
    E(0,196,27,26,deep);
    E(0,194,27,26,badge,3,white);
    // Five-piece paw print.
    c.save();c.translate(0,194);c.rotate(-.12);
    P('M-13 6 C-5 -8 5 -8 13 6 C19 16 8 17 0 14 C-8 17 -19 16 -13 6 Z',white);
    both(()=>{
      c.save();c.translate(5.6,-11);c.rotate(.23);E(0,0,4.7,6.4,white);c.restore();
      c.save();c.translate(15.5,-4.8);c.rotate(.58);E(0,0,3.8,5.3,white);c.restore()
    });
    c.restore();
    c.restore()
  }
})();
