// Top-down illustrated sprites. Bake the paint and trim once per model.
const cache=new Map();
const colors={sport:0xff3044,sedan:0x63bad1,muscle:0xaa5dc4,taxi:0xffb41c,van:0x22b5b8,police:0x20243a};
const ink='#161328',glass='#11294a',silver='#d3c9c9';
function rect(c,x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
function box(c,x,y,w,h,r,fill){
  c.fillStyle=fill;c.beginPath();
  if(c.roundRect)c.roundRect(x,y,w,h,r);
  else{c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r)}
  c.fill()
}
function oval(c,x,y,w,h,col){c.beginPath();c.ellipse(x,y,w,h,0,0,6.284);c.fillStyle=col;c.fill()}
function shape(c,fill,...p){
  c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
  c.closePath();c.fillStyle=fill;c.fill()
}
function tint(n,k){
  const ch=(x)=>Math.round(k>0?x+(255-x)*k:x*(1+k));
  return 'rgb('+ch(n>>16&255)+','+ch(n>>8&255)+','+ch(n&255)+')'
}
function build(type,n){
  const cv=document.createElement('canvas');cv.width=112;cv.height=208;
  const c=cv.getContext('2d');c.setTransform(32,0,0,32,56,104);
  const sport=type==='sport',muscle=type==='muscle',van=type==='van',cop=type==='police',taxi=type==='taxi';
  const paint=tint(n,0),light=tint(n,.45),dark=tint(n,-.44),roof=cop?'#f1e7d9':paint;
  const grad=c.createLinearGradient(-1,0,1,0);
  for(const [stop,col] of [[0,dark],[.08,light],[.21,paint],[.77,paint],[.92,dark],[1,ink]])grad.addColorStop(stop,col);
  const gl=c.createLinearGradient(0,-1.33,0,.12);gl.addColorStop(0,glass);gl.addColorStop(.64,'#406486');gl.addColorStop(1,'#182038');
  for(const x of [-.98,.98])for(const y of [-1.46,1.46])box(c,x-.12,y-.375,.24,.75,.073,ink);
  box(c,-1.05,-2.4,2.10,4.8,sport?.32:.215,ink);
  box(c,-.985,-2.326,1.97,4.642,sport?.285:.191,grad);
  rect(c,-.858,-2.34,1.716,.151,ink);
  rect(c,-.89,2.039,1.78,.285,ink);
  shape(c,paint,-.818,-2.122,.818,-2.122,.691,-1.104,-.691,-1.104);
  for(const s of [-1,1]){
    rect(c,s*.637-.223,-2.31,.446,.165,'#fff3b1');
    rect(c,s*.647-.184,-2.32,.368,.069,'#fffff0');
    rect(c,s*.586-.245,2.09,.49,.154,'#ff2545');
    rect(c,s*.586-.226,2.093,.452,.061,'#ffaf94');
    rect(c,s*.68-.027,2.066,.054,.203,ink);
    box(c,s*1.038-.145,-.861,.29,.185,.065,dark);
    rect(c,s*1.038-.108,-.857,.216,.082,light);
    if(!van)shape(c,glass,s*.927,-1.025,s*.734,-.346,s*.726,.621,s*.927,1.201);
    rect(c,s*.864-.088,.135,.176,.096,dark);
    if(muscle)rect(c,s*.24-.14,-2.124,.28,4.11,ink);
    if(sport)for(let i=0;i<3;i++)rect(c,s*.358-.133,-1.672+i*.133,.266,.063,ink)
  }
  const front=van?-1.977:sport?-1.243:-1.117,low=van?-1.309:sport?-.214:-.402;
  shape(c,ink,-.957,front,.957,front,.773,low,-.773,low);
  shape(c,gl,-.864,front+.051,.864,front+.051,.709,low-.061,-.709,low-.061);
  shape(c,'#98c9e69c',-.848,front+.072,-.473,front+.072,.07,low-.081,-.201,low-.081);
  if(!van){
    shape(c,ink,-.774,.618,.774,.618,.919,1.569,-.919,1.569);
    shape(c,gl,-.694,.704,.694,.704,.836,1.484,-.836,1.484)
  }
  box(c,-.757,low,1.514,(van?1.872:.668)-low,.102,roof);
  rect(c,-.71,low+.036,1.408,.069,cop?'#fff':light);
  if(van){
    for(let i=0;i<6;i++)rect(c,-.636+i*.242,-1.109,.063,2.788,dark);
    for(const s of [-1,1]){
      oval(c,s*.302,.28,.238,1.196,s<0?'#ff6455':'#ffce62');
      rect(c,s*.302-.04,-.747,.08,2.064,'#fff1bd')
    }
  }
  if(sport){
    for(let j=0;j<6;j++)rect(c,-.732-j*.014,.757+j*.132,1.464+j*.028,.082,ink);
    rect(c,-.984,1.746,1.968,.198,ink);rect(c,-.96,1.719,1.92,.132,light)
  }
  if(muscle)for(const s of [-1,1])rect(c,s*.24-.14,low,.28,.668-low,ink);
  if(taxi||cop){
    box(c,-.83,-.084,1.66,.421,.065,ink);
    if(taxi){
      rect(c,-.524,-.047,1.048,.347,'#fff1a2');
      c.fillStyle=ink;c.font='bold .296px sans-serif';c.textAlign='center';c.fillText('TAXI',0,.234);
      for(const s of [-1,1])for(let i=0;i<7;i++)rect(c,s*.798-.099,.384+i*.156,.19,.145,i%2?'#ffcc49':ink)
    }else rect(c,-.166,-.012,.332,.25,silver)
  }
  rect(c,-.229,2.083,.458,.162,'#ffdf9b');
  rect(c,-.171,2.131,.342,.049,ink);
  return cv
}
function begin(c,e){
  c.save();c.translate(e.x,e.z);c.rotate(-(e.a||0))
}
export function paintCar(c,e,t=0,isPlayer=false){
  const type=e.type||'sedan',n=e.color??colors[type]??0x7cbad8,key=type+':'+n;
  if(!cache.has(key))cache.set(key,build(type,n));
  begin(c,e);
  box(c,-1.084,-2.291,2.333,4.916,.366,'#110c257d');
  if(isPlayer){
    for(const s of [-1,1]){
      shape(c,'#fff7ac2b',s*.442,-2.24,s*.864,-2.24,s*1.76,-6.18,s*.108,-6.18);
      shape(c,'#ffefb93b',s*.443,-2.24,s*.865,-2.24,s*1.299,-4.17,s*.244,-4.17);
      rect(c,s*1.052-.055,-.971,.11,2.007,'#72fff7')
    }
  }
  c.drawImage(cache.get(key),-1.75,-3.25,3.5,6.5);
  if(type==='police'){
    const flash=(t*8|0)%2;
    for(const s of [-1,1]){
      const bright=(s>0)===!!flash;
      const col=s===1?'#ff2552':'#207dff';
      if(bright)oval(c,s*.57,.116,.89,.59,col+'55');
      rect(c,s*.505-.258,-.032,.516,.304,col);
      rect(c,s*.505-.216,.015,.432,.168,bright?'#ffffff':s===1?'#b61342':'#133baf')
    }
  }
  c.restore()
}
export function paintPerson(c,e,t=0,kind='man',moving=0,punch=0){
  const hero=kind==='hero',enemy=kind==='rival',woman=kind==='woman'||kind==='host';
  const shirt=hero?'#fff1ce':enemy?'#b42258':woman?'#ff5586':'#30bfc5';
  const hair=woman?'#54263a':'#211934',skin=woman?'#f5ac79':'#d88a65';
  const stride=Math.sin(t*(7+Math.min(7,Math.abs(moving||0))))*Math.min(1,Math.abs(moving||0))*.285;
  const jab=Math.sin(Math.PI*Math.max(0,Math.min(1,punch||0)));
  begin(c,e);
  if(hero){
    c.strokeStyle='#7affebbe';c.lineWidth=.047;c.beginPath();c.arc(0,0,.663,-1.29,4.42);c.stroke();
    shape(c,'#87fff2',0,-.926,-.18,-.61,0,-.683,.18,-.61)
  }
  if(enemy&&!e.hp&&e.fall>0){
    c.rotate(Math.min(1,Math.max(0,(.68-e.fall)*4))*1.33);
    oval(c,0,.082,.494,.943,'#140a2580');
    for(const s of [-1,1]){
      box(c,s*.153-.106,.164,.21,.651,.093,ink);
      box(c,s*.355-.092,-.349,.187,.536,.071,shirt);oval(c,s*.355,.231,.092,.106,skin)
    }
    box(c,-.267,-.455,.534,.681,.177,shirt);oval(c,0,-.525,.227,.242,hair);
    c.restore();return
  }
  c.scale(1.14,1.14);
  oval(c,.051,.13,.478,.346,'#100b2877');
  for(const s of [-1,1]){
    const y=s*stride-.037;
    box(c,s*.143-.102,y-.152,.204,.35,.077,ink);
    rect(c,s*.143-.083,y-.164,.166,.091,hero?'#e9dacc':'#4b3c61');
    const reach=-s*stride*.88-.16-(s===1?jab*.674:jab*.167);
    box(c,s*.341-.113,Math.min(reach,.027)-.031,.226,Math.abs(reach-.027)+.183,.086,ink);
    box(c,s*.341-.079,Math.min(reach,.027),.158,Math.abs(reach-.027)+.115,.073,shirt);
    oval(c,s*.341,reach,.115,.121,skin)
  }
  oval(c,0,.052,.4,.273,ink);oval(c,0,.032,.366,.247,shirt);
  if(hero)rect(c,-.149,.162,.298,.081,'#0897ac');
  oval(c,0,-.109,.225,.247,skin);
  oval(c,0,-.039,.226,.21,hair);
  if(woman)oval(c,0,.146,.174,.151,hair);
  if(hero||enemy)rect(c,-.196,-.302,.392,.066,hero?ink:'#ff353e');
  oval(c,-.077,-.098,.088,.052,'#ffffff2b');c.restore()
}
