// Painted 3/4 sprites. Only the fixed layers are baked; weapons, cargo and fx
// are independent so that one sprite works for every facing and animation.
const assets = new Map(), pi = Math.PI, tau = pi*2;
const ink='#111e23', shadow='rgba(12,18,18,.45)', iron='#48575a', cream='#f7e7ae', brass='#f4b438', glass='#8ce1ea';
let c,team,high,low,deep;
const edge=(color,width=1)=>{c.strokeStyle=color;c.lineWidth=width;c.stroke()};
function paint(fill,border,w){
  if(fill){c.fillStyle=fill;c.fill()}
  if(border)edge(border,w)
}
function polygon(fill,xy,border,w){
  c.beginPath();c.moveTo(xy[0],xy[1]);
  for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);
  c.closePath();paint(fill,border,w);
}
function line(color,w,...xy){
  c.beginPath();c.moveTo(xy[0],xy[1]);
  for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);
  edge(color,w)
}
function box(x,y,w,h,fill,border,sw=1){
  if(fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
  if(border){c.strokeStyle=border;c.lineWidth=sw;c.strokeRect(x,y,w,h)}
}
function oval(x,y,rx,ry,fill,border,w){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);paint(fill,border,w)
}
function ramp(x,y,w,h,...stops){
  const g=c.createLinearGradient(x,y,x+w,y+h);
  stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;
}
function shade(col,r){
  const n=parseInt(col.slice(1),16);
  const a=[n>>16,n>>8&255,n&255].map(k=>Math.round(r>0?k+(255-k)*r:k*(1+r)));
  return 'rgb('+a.join(',')+')'
}
function clipped(x,y,w,h,k){
  return [x+k,y,x+w-k,y,x+w,y+k,x+w,y+h-k,x+w-k,y+h,x+k,y+h,x,y+h-k,x,y+k];
}
function plate(x,y,w,h,k,z,top,side=iron,lip='#d3d5b3'){
  polygon(side,clipped(x,y+z,w,h,k),ink,1.4);
  box(x+w-k,y+k,k,h-2*k+z,'#233036');
  if(k>1)polygon('#34434a',[x+w-k,y+h,x+w,y+h-k,x+w,y+h-k+z,x+w-k,y+h+z]);
  polygon(top,clipped(x,y,w,h,k),ink,1.25);
  line(lip,1,x+.7,y+h-k-1,x+.7,y+k,x+k,y+.7,x+w-k,y+.7)
}
function stripes(x,y,w,h){
  box(x,y,w,h,ink);
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  for(let xx=x-h;xx<x+w;xx+=6)polygon(brass,[xx,y+h,xx+h*.65,y,xx+h*.65+3.2,y,xx+3.2,y+h]);
  c.restore()
}
function grille(x,y,w,h,sp=3){
  box(x-.6,y-.6,w+1.2,h+1.5,ink,'#9a9d8a',.7);
  for(let yy=y;yy<y+h-.4;yy+=sp)box(x,yy,w,.9,'#67797a')
}
function beacon(x,y,t){
  const u=Math.sin(t*5+x)>.12;
  oval(x,y,1.35,1.35,u?'#ff563a':'#9a2e1f',ink,.45);
  if(u){oval(x,y,3.2,3.2,'#ff4b294a');oval(x,y,.7,.7,cream)}
}
function windows(x,y,w,h,n){
  box(x-.8,y-.8,w+1.6,h+1.6,ink);
  box(x,y,w,h,ramp(x,y,w*.12,h,'#95f7ff','#3194ae','#1c4355'));
  for(let i=1;i<n;i++)box(x+Math.round(i*w/n)-.65,y,1.3,h,ink)
}
function piping(x,y,w,h){
  box(x,y,w,h,w>h?ramp(x,y,0,h,'#f5d782','#b28a53','#644627'):ramp(x,y,w,0,'#ffde88','#b28a53','#674837'),ink,.7)
}
function star(x,y,r){
  let pts=[];for(let i=0;i<8;i++){
    const a=i*pi/4,s=i%2?r*.34:r;
    pts.push(x+Math.cos(a)*s,y+Math.sin(a)*s)
  }polygon(cream,pts)
}
function insignia(x,y,s){
  for(let i=0;i<2;i++){
    const y0=y+i*s*.45;
    polygon(cream,[x-s,y0,x,y0-s*.53,x+s,y0,x+s,y0+s*.27,x,y0-s*.19,x-s,y0+s*.27])
  }
}
function foundation(w,h,cut=7){
  const x=-w/2, y=-h/2;
  polygon(shadow,clipped(x+4,y+7,w+6,h+3,cut+2));
  polygon(shadow,clipped(x+1,y+3,w+3,h+4,cut));
  plate(x,y,w,h,cut,3,ramp(x,y,w,h,'#b3ad8c','#817f6b','#686e60'),'#434b43','#e0d7ae');
  polygon(null,clipped(x,y,w,h,cut));
  c.save();c.clip();
  for(let u=x+11;u<x+w;u+=13)line('#3b403954',.7,u,y,u,y+h);
  for(let v=y+7;v<y+h;v+=12)line('#3b403961',.7,x,v,x+w,v);
  for(let i=0;i<135;i++)box(x+(i*137.8%w),y+i*i*13.6%h,1.3,.8,i%3?'#e4deaf3f':'#201e2140');
  c.restore();
  for(const i of [-1,1]){
    for(const j of [-1,1])box(i*(w*.5-11)-3,j*(h*.5-3)-1,6,2,'#d7c68b');
  }
}
function pole(x,y,h){
  oval(x,y,3,1.4,iron,ink);
  box(x-1.2,y-h,2.4,h,'#c2c6b0',ink,.7);
  oval(x,y-h,1.5,1.6,brass,ink,.6)
}
function flag(x,y,t,s=1){
  c.save();c.translate(x,y);c.scale(s,s);
  const dy=1.65*Math.cos(t*4),i=1.2*Math.sin(t*4);
  polygon(team,[0,0,6,i,13,dy,19,dy+1,19,dy+11,12,dy+10,6,i+10,0,11],deep,1);
  polygon('#15263a45',[6,i,12,dy,12,dy+10,6,i+10]);
  line(high,1,0,0,6,i,13,dy,18,dy+1);star(7,i+5,3.8);c.restore()
}
function drum(x,y,r,h,color){
  const top=y-h;
  box(x-r,y-h,2*r,h,ramp(x-r,y,2*r,0,'#c2bc9a',color,'#4c5452','#2b393b'),ink);
  oval(x,y,r,r*.38,'#414949',ink);
  box(x-r+.5,top,2*r-1,h,ramp(x-r,y,2*r,0,color,'#dad0a0',color,'#4c5452','#2b393b'));
  for(let i=1;i<=2;i++){
    const yy=top+i*h/3;c.beginPath();c.ellipse(x,yy,r,r*.38,0,0,pi);edge('#3b4543',1.65)
  }
  oval(x,top,r,r*.45,'#bcbfa8',ink);
  oval(x,top,r*.67,r*.3,color,'#77857d',.8)
}
function stack(x,y,w,h){
  polygon(shadow,[x-w,y,x+w,y,x+w+11,y+6,x+6,y+6]);
  box(x-w,y-h,w*2,h,ramp(x-w,y,2*w,0,'#807d69','#fff3c9','#918674','#313a3c'),ink,1.1);
  for(let i=0;i<2;i++){
    const yy=y-h+1.3+i*8;
    box(x-w+.5,yy,w*2-1,4.5,ramp(x-w,y,2*w,0,'#bb461d','#f26b39','#853422','#4c2f29'))
  }
  oval(x,y-h,w,w*.47,ink,'#dacfb1',.9)
}
function fan(x,y,r,a){
  oval(x,y,r,r*.8,ink,'#a6a995',1);
  c.save();c.translate(x,y);c.scale(1,.8);c.rotate(a);
  for(let i=0;i<6;i++){c.rotate(pi/3);polygon('#869894',[0,0,r*.65,-r*.46,r*.9,-r*.08,r*.58,r*.08])}
  oval(0,0,r*.25,r*.25,'#e4c882');c.restore()
}
function steam(x,y,t,r,black=false){
  for(let n=0;n<4;n++){
    const d=(t*.75+n*.25+.01*x+2)%1,m=r*(.47+.95*d);
    c.save();c.globalAlpha*=.47*(1-d);
    oval(x+r*(d*1.8+Math.sin(n*3+t)*.45),y-r*d*3.6,m,m*1.15,black?'#252928':'#e7e9de');c.restore()
  }
}
function headquarters(){
  foundation(109,84,14);
  polygon(shadow,clipped(-34,-30,97,75,11));
  plate(-47,-41,94,58,11,13,ramp(0,-41,0,58,'#8b9991','#576964','#38474b'),'#344246');
  for(let s of [-1,1]){
    const x=s*35;
    plate(x-12,-32,24,52,5,12,ramp(x-12,-32,24,52,'#c3c5ad','#77857a','#465655'));
    box(x-10,21,20,4,low,deep);box(x-8,26,16,3,team);
    plate(x-10,-29,20,17,3,3,team,low,high);
    grille(x-7,-26,14,9);box(x-10,2,20,6,team,deep,.7);
    plate(x-10,10,20,11,3,4,'#869084');
    windows(x-6,14,12,2.8,3);
    for(const i of [-1,1])box(x+i*8-1,-9,2,10,'#d1c997',ink,.6)
  }
  plate(-27,-48,54,54,9,15,ramp(0,-46,0,54,'#b3bca6','#657870','#3e5354'),'#273e42');
  polygon(team,[-24,-9,24,-9,24,10,15,16,-15,16,-24,10],deep);
  plate(-23,-46,46,36,7,10,ramp(-23,-46,40,35,'#d0ceb0','#828c80','#6c7e7a'),'#34434a');
  windows(-16,-8,32,6,6);insignia(0,7,10);
  for(const s of [-1,1]){
    box(s*20-2,-33,4,14,team,deep,.8);
    box(s*16-1,-47,2,8,cream,ink,.6)
  }
  plate(-15,-37,30,18,6,4,low,deep,high);
  oval(0,-31,11,6,'#2c3636','#afbcab',1);
  box(-3,-40,6,9,'#9da49a',ink);
  plate(-20,17,40,11,4,8,iron,'#293535');
  box(-12,28,24,8,ink);grille(-9,30,18,6,2);stripes(-12,26,24,3);
  for(const s of [-1,1])box(15*s-1,30,2.7,4,'#f9d95b');
  for(let i=0;i<3;i++)box(-10-i,36+i*2,20+i*2,1.3,'#cabd92',ink,.5);
  pole(-39,-24,35);box(36,-57,1.8,31,iron,ink,.7);
  line(ink,1,32,-27,37,-49,40,-27);box(32,-48,10,1.5,'#bbc1a9',ink,.5)
}
function radar(t){
  c.save();c.translate(0,-39);c.rotate(-.15+.24*Math.sin(t*.8));
  const a=Math.sin(t*1.1);
  c.scale(a<0?-1:1,1);c.rotate(.35*Math.abs(a));
  c.beginPath();c.arc(0,-7,13,0,pi);
  paint(ramp(-11,-5,22,0,'#dbe1cd','#9fa99b','#607071'),ink,1.1);
  oval(0,-7,13,4.5,ramp(0,-11,0,9,'#4f6066','#c0c8bd'),'#f4e8ce',1.15);
  line(ink,1,-9,-6,1,-15,9,-6);box(-.5,-15,3,3,brass,ink,.6);c.restore()
}
function cooling(x,y,r,h){
  const top=y-h;
  oval(x,y,r*1.05,r*.4,'#595b52',ink,1.2);
  c.beginPath();c.moveTo(x-r,y);c.quadraticCurveTo(x-.36*r,y-.6*h,x-r*.8,top);
  c.lineTo(x+r*.8,top);c.quadraticCurveTo(x+.36*r,y-.6*h,x+r,y);
  c.quadraticCurveTo(x,y+r*.58,x-r,y);
  paint(ramp(x-r,0,r*2,0,'#727a6c','#e9dfbb','#b4b1a0','#5c6664','#333f40'),ink,1.3);
  c.save();c.clip();
  for(let i=0;i<2;i++){
    const yy=top+5+i*7;c.beginPath();c.ellipse(x,yy,r,r*.3,0,0,pi);edge(i?low:team,4)
  }
  for(let i=-4;i<=4;i++)line('#353e3f50',.6,x+i*r/5,y,x+i*r/9,top);
  c.restore();oval(x,top,r*.84,r*.34,ink,'#dedab9',1.6);
  oval(x,top+1,r*.56,r*.17,'#40504d');
  for(let i=-2;i<=2;i++)box(x+i*r*.33-1.3,y-4,2.6,6,'#293737')
}
function power(){
  foundation(70,54);
  polygon(shadow,clipped(-21,-20,65,47,8));
  plate(-31,-20,62,29,5,6,'#586464');
  cooling(12,-7,15,34);cooling(-12,1,16,33);
  plate(-25,1,50,13,3,8,'#9ba294');
  for(let s of [-1,1]){
    grille(s*16-6,4,12,8,2.5);
    box(s*16-5,15,10,4,team,deep);
    piping(s*27-1.5,-1,3,17)
  }
  plate(-11,-4,22,22,4,5,team,deep,high);
  polygon('#fae46b',[-2,-1,6,-1,1,6,6,6,-4,17,-2,9,-7,9],ink,.9)
}
function refinery(){
  foundation(88,70);
  polygon(shadow,clipped(-26,-22,79,59,8));
  plate(-37,-28,72,27,5,8,'#737e76');
  for(let i=0;i<3;i++)piping(-28+6*i,-30,4,40);
  stack(4,-14,5,35);stack(15,-14,5,30);
  drum(-24,-6,13,28,'#b77631');
  drum(28,-2,11,23,'#c48a40');
  plate(-13,-21,35,20,4,10,team,deep,high);
  grille(-9,-17,14,11);windows(8,-16,10,7,2);
  plate(-35,-4,22,20,4,10,'#8a9784');
  box(-34,3,20,6,team,deep);insignia(-24,6,5);
  windows(-31,18,14,4,3);
  plate(18,-6,18,19,3,9,'#7f9180');
  box(19,-1,16,6,team,deep);grille(22,8,11,3,2);
  polygon(iron,[-16,2,16,2,23,33,-23,33],ink,1.4);
  polygon(ink,[-13,5,13,5,17,33,-17,33]);
  for(let i=0;i<8;i++)box(-14-i*.3,6+i*3.5,28+i*.6,1.7,'#58605b');
  for(let i=0;i<18;i++){
    const x=(i*19)%23-11,y=7+(i*3)%11;
    polygon(i%2?'#ffd84f':'#e29d27',[x-3,y,x-1,y-3,x+2,y-1,x+2,y+3,x-2,y+2],'#906021',.7)
  }
  for(let i of [-1,1]){
    const x=i*17;
    plate(x-3,-3,6,18,1,5,brass,'#74471f');
    stripes(x-3,13,6,6);
  }
  stripes(-20,29,40,4);
  box(-20,-9,40,6,brass,ink,1.3);
  for(let i=0;i<5;i++)polygon('#765021',[-19+i*8,-8,-13+i*8,-8,-16+i*8,-4]);
  box(-4,-7,9,6,'#b57724',ink,.9);line(ink,1.5,0,-1,0,4,3,3)
}
function crate(x,y){
  plate(x,y,8,7,1,2,'#a58e50','#635a3a');
  line('#685738',1,x+1,y+1,x+7,y+6);line('#685738',1,x+7,y+1,x+1,y+6)
}
function barracks(){
  foundation(72,56);
  polygon(shadow,clipped(-23,-17,65,44,6));
  for(let s of [1,-1]){
    const x=s*15,y=s===1?-31:-25;
    box(x-14,y+9,28,34,'#526047',ink,1.2);
    c.beginPath();c.arc(x,y+36,14,pi,tau);c.lineTo(x+14,y+42);c.lineTo(x-14,y+42);c.closePath();
    paint('#536146',ink,1.2);
    box(x-8,y+30,16,12,ink,'#c4b682',.9);
    for(let i=-1;i<=1;i++)box(x+i*4-1.5,y+32,3,10,'#353d35');
    box(x-10,y+27,20,4,team,deep);
    c.beginPath();c.arc(x,y+10,14,pi,tau);c.lineTo(x+14,y+36);
    c.arc(x,y+36,14,0,-pi,true);c.closePath();
    paint(ramp(x-14,0,28,0,'#66764d','#bfc58b','#a2aa6d','#626e49','#394635'),ink,1.25);
    c.save();c.clip();
    for(let i=0;i<4;i++){
      c.beginPath();c.arc(x,y+10+i*7.5,14,pi,tau);edge('#46513a',1.4)
    }
    box(x-13,y-4,3,39,'#f3e0a375');box(x-4,y-4,9,37,team);
    line(high,.8,x-4,y-4,x-4,y+30);star(x,y+11,4);c.restore()
  }
  for(let i=0;i<6;i++)oval(-26+i*7,22+(i%2),4.4,2.75,'#b4a471','#5f5a40',.8);
  crate(13,15);crate(22,15);crate(22,6);
  pole(-31,-3,37)
}
function factory(){
  foundation(88,70);
  polygon(shadow,clipped(-33,-24,85,58,7));
  plate(-37,-30,74,40,4,15,'#7c8981');
  stack(30,-20,4.6,30);stack(19,-20,4.6,23);
  plate(-35,-36,49,18,3,4,'#657875');
  box(-33,-32,44,9,team,deep);insignia(-10,-28,7);
  for(let i=0;i<2;i++){
    const y=-24+i*15;
    polygon('#30474e',[-34,y-3,34,y-3,34,y+9,-34,y+9],ink,1.25);
    windows(-31,y+4,62,4.5,11);
    polygon(ramp(0,y-6,0,11,'#8d998a','#d7d7b8'),[-34,y-6,30,y-6,35,y+3,-35,y+3],ink,1.2);
    for(let j=-30;j<35;j+=5)box(j,y-5,1,7,'#697573');
    box(-35,y+1,69,2,'#f3ebbf')
  }
  box(-20,9,40,16,ink);grille(-16,9,32,6,2);
  polygon('#414a48',[-17,20,17,20,25,33,-25,33],ink,.7);
  for(let s of [-1,1]){
    const x=28*s;
    plate(x-8,0,16,14,2,11,team,deep,high);
    box(x-6,14,12,4,team,deep);box(x-4,19,8,3,cream,ink);
    line(brass,1.6,11*s,23,17*s,32);
    line('#28332f',2,6*s,21,10*s,33)
  }
  plate(-21,1,42,7,1.8,4,team,deep,high);
  stripes(-19,8,38,4);
  for(let i=0;i<3;i++)polygon(cream,[-8+i*6,6,-6+i*6,3,-4+i*6,3,-6+i*6,6]);
  line('#e8d098',1,-20,31,-14,31);line('#e8d098',1,20,31,14,31)
}
function bunker(){
  foundation(41,34);
  plate(-18,-19,36,24,8,7,'#afb199','#62716b');
  plate(-16,-18,32,22,7,3,team,low,high);
  oval(0,-6,13,10,'#3e504c',ink,1.5);
  for(let s of [-1,1])box(s*11-2,8,4,2,cream,ink,.5)
}
// Vehicle chassis face right. The hull and turret are cached separately.
function tracks(x,y,w,h){
  for(let i of [-1,1]){
    const yy=y*i-h*.5;
    polygon('#303b39',clipped(x,yy,w,h,1.8),ink,1.3);
    for(let xx=x+2;xx<x+w-1;xx+=3)box(xx,yy+.6,1.2,h-1.2,'#78817b');
    box(x+1,yy+h*.5,w-2,1,'#182226');
    line('#9da28f',.8,x+1.5,yy+1,x+w-2,yy+1);
  }
}
function wheels(x,y,w,h){
  for(let i of [-1,1]){
    const yy=i*y-h*.5;
    for(let j of x){
      polygon('#202729',clipped(j-w/2,yy,w,h,1.6),ink,1);
      line('#596564',1.2,j-w/2+1,yy+1,j+w/2-1,yy+1)
    }
  }
}
function armor(x,y,w,h,k,base,side){
  polygon(side||ink,clipped(x,y+1,w,h,k),ink,1.3);
  polygon(base,clipped(x,y,w,h,k),ink,1.1);
  line('#e4e8ccba',.9,x+1,y+h-k,x+1,y+k,x+k,y+.8,x+w-k,y+.8)
}
function chassis(type){
  const metal=ramp(-10,-11,12,20,'#d1d2ac','#818f73','#535f54');
  if(type==='jeep'){
    wheels([-8,8],7.3,7.6,4.5);
    armor(-12,-6.6,24,13.2,2,metal);
    box(-11,-5,10,10,team,deep,.8);
    box(-9,-3,6,6,'#435346',ink,.8);
    box(2,-5,3,10,ramp(2,-5,0,10,glass,'#276078','#152e3c'),ink,.9);
    box(6,-4,4,8,team,low,.6);
    for(let i of [-1,1])box(10,i*4-1,2,2,cream);
    oval(-12,0,2.1,4,'#283330',ink,.7)
  }else if(type==='miner'){
    wheels([-11,-3,10],9,7,5.5);
    armor(-15,-9,30,18,2,brass);
    box(-15,-8,18,16,'#bf7a20',ink);
    box(-13,-6,14,12,'#493f32','#e99b3b',1.4);
    armor(3,-8,11,16,1.5,brass);
    box(5,-7,5,14,team,deep,.7);box(10,-6,3,12,glass,ink,.9);
    box(15,-9,2.5,18,'#e39b2f',ink,.9);
    for(let i=-8;i<9;i+=4)box(16,i-1,3,2,'#b8a26c',ink,.5)
  }else if(type==='tank'){
    tracks(-16,9.1,32,6.6);
    armor(-15,-9.5,31,19,4,metal);
    for(let s of [-1,1]){
      box(-13,s*8-2,25,4,team,deep,.8);
      box(12,5*s-1,2.3,2,'#f9e1a5');
      for(let i=-11;i<10;i+=6)box(i,8*s-2,.8,4,'#25353996');
    }
    grille(-13,-5,6,10,2.5);
    polygon(team,[8,-5,14,-3,14,3,8,5]);
    line(high,1.2,10,-4,13,0,10,4)
  }else if(type==='arty'){
    tracks(-17.5,9.4,34,5.8);
    armor(-17,-8.4,34,16.8,2,metal);
    box(5,-8,7,16,team,deep);grille(10,-6,4,12,2.5);
    for(let s of [-1,1]){
      box(-16,s*8-1.9,18,3.8,low,deep,.8);
      box(-19,s*8-3,3,6,brass,ink);
      box(14,5*s-1,2.5,2,cream);
      box(-15,s*8-1,15,1.7,team)
    }
  }
}
function weapon(type){
  const gun=ramp(0,-3,0,6,'#d1d5c6','#77887f','#354144');
  if(type==='jeep'){
    box(0,-1.1,14,2.2,'#566562',ink,.9);
    oval(0,0,4.2,4.2,'#575e4f',ink,1.2);
    oval(-.4,-.4,3,3,team,deep,.65);
    box(-.5,-2,4,4,'#b4bea2',ink,.85)
  }else if(type==='tank'){
    box(6,-1.8,20,3.6,gun,ink,1);
    box(8,-2.6,7,5.2,gun,ink,1);
    box(23,-2.3,4.5,4.6,'#55625c',ink,1);
    armor(-9,-6.8,18,13.6,3.4,ramp(-7,-7,8,14,high,team,low),deep);
    armor(-6,-5,11,10,2.6,'#798776');
    oval(-1.5,-.5,3.6,3.5,team,deep,.9);
    line(high,.8,-4,0,-3,-2,0,-3);
    box(1,3,4,1,cream);line(ink,.8,-6,-4,-11,-6)
  }else if(type==='arty'){
    box(4,-2.3,30,4.6,gun,ink,1.2);box(7,-3.3,9,6.6,gun,ink,1);
    box(29,-3.5,6,7,'#4a5b55',ink,1);box(30,-2.7,1.4,5.4,'#172020');
    armor(-10,-6.7,18,13.4,2,iron);
    for(let s of [-1,1]){
      armor(-9,s*5-2.5,17,5,1.1,team,deep);
      box(-8,s*5-1.2,3,2.4,brass,ink,.5)
    }
    box(-7,-2,13,4,gun,ink,.85)
  }else if(type==='turret'){
    for(let y of [-4.2,4.2]){
      box(4,y-2,22,4,ramp(0,y-2,0,4,'#d2d7b7','#67767a','#334341'),ink,1.1);
      box(22,y-2.5,5,5,'#515d56',ink,1.1)
    }
    armor(-11,-9,21,18,4,'#818c7e');
    box(-8,-8,9,16,team,deep,.8);grille(-6,-5,5,10,2.5);
    for(let y of [-4.2,4.2])box(1,y-2.8,10,5.6,'#68766c',ink,1);
    box(2,-1.5,5,3,glass,ink,.8)
  }
}
function soldier(type){
  const rocket=type==='rocket';
  oval(-.5,0,5,6.7,'#384334',ink,1.2);
  box(-6.8,-4.4,4.7,8.8,rocket?'#97825a':'#556652',ink,1);
  for(let i of [-1,1]){
    line(ink,4.5,1,i*5,5,i*5,6,i*1.6);
    line('#778058',2.6,1,i*5,5,i*5,6,i*1.6);
    oval(1.5,i*5.6,3.6,2.7,team,deep,1);
    oval(5.3,i*3.5,2,1.8,'#e5b576',ink,.6)
  }
  if(rocket){
    box(-7,-6,20,4.8,'#676f4d',ink,.9);
    box(-8,-6.5,3.5,5.8,'#bb9b5b',ink,.9);
    polygon('#d39b37',[10,-6.8,14,-6.8,18,-3.5,14,-.5,10,-.5],ink,.9);
    box(10,-6.6,2.6,5.7,brass)
  }else{
    box(1,-4,14,2.2,'#45483b',ink,1.1);
    box(3,-4.7,6,3.6,'#222d2e');
    line('#8c8d78',.8,4,-3.8,12,-3.8)
  }
  oval(2.2,.3,4,4.4,'#e7be8b',ink,.9);
  box(4,-2,1.7,5.1,'#273136');
  oval(-.6,0,4.65,4.85,ramp(-3,-4,4,8,high,team,low),ink,1.15);
  line(high,1,-2.8,-1.2,-1,-2.7,1,-2.7)
}
const structures={hq:headquarters,refinery,power,factory,barracks,turret:bunker};
const extent={hq:66,refinery:55,power:48,factory:55,barracks:49,turret:31};
function layer(id,r,paintLayer,type){
  const key=team+id;
  let sprite=assets.get(key);
  if(!sprite){
    // Node-side simulation has no document, so painting is optional there.
    if(typeof document==='undefined')return paintLayer(type);
    sprite=document.createElement('canvas');
    const scale=2;
    sprite.width=sprite.height=r*scale*2;
    const prev=c;
    c=sprite.getContext('2d');c.scale(scale,scale);c.translate(r,r);
    c.lineCap='round';c.lineJoin='round';
    paintLayer(type);c=prev;
    assets.set(key,sprite)
  }
  c.drawImage(sprite,-r,-r,2*r,2*r)
}
function flash(x,y,f,s=1){
  if(!f)return;
  c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha*=Math.min(1,f+.15);
  const u=4+f*9;
  oval(2,0,u,u,'#ff9c372e');
  polygon('#ff9634',[-1,0,3,-6,4,-2,u+1,-1,5,1,3,6]);
  polygon('#fff7b5',[-1,0,2,-3,u,0,2,3]);c.restore()
}
function gun(e){
  const type=e.type,f=e.flash||0;
  c.save();
  if(type==='turret')c.translate(0,-7);
  else{
    const dx=type==='arty'?-4:type==='jeep'?-2:-1;
    c.translate(dx*Math.cos(e.angle||0),dx*Math.sin(e.angle||0)-1.2)
  }
  c.rotate(e.aim??e.angle??0);
  c.translate(-f*(type==='jeep'?.65:2.6),0);
  layer(type+'-gun',type==='arty'?38:type==='jeep'?17:30,weapon,type);
  if(type==='turret'){flash(26,-4,f,.85);flash(26,4,f,.85)}
  else if(type==='arty')flash(35,0,f,1.25);
  else if(type==='tank')flash(27,0,f);
  else flash(14,0,f,.56);
  c.restore()
}
function buildFrame(type,p,t){
  const w=extent[type]*.72,h=w*.68;
  c.save();c.lineCap='butt';
  const top=h-2*h*p;
  for(let s of [-1,1]){
    const x=w*s;
    line(ink,2,x,-h,x,h);line(brass,1,x,-h,x,h);
    line('#d7943a',1.1,x,-h,x*.72,h,x,0,x*.72,-h)
  }
  box(-w,top-1.5,w*2,3,brass,ink);
  stripes(-w,h-1.5,w*2,4);
  const tx=w*.94*Math.sin(t*3);star(tx,top,4.5);oval(tx,top,7,7,'#f6ce4f38');
  c.restore()
}
function installation(e,t){
  const type=e.type,p=e.progress??1;
  c.save();
  if(p<1)c.globalAlpha*=.46+.54*p;
  layer(type,extent[type],structures[type],type);
  if(p>=1){
    if(type==='hq'){
      radar(t);flag(-39,-58,t);beacon(37,-57,t)
    }else if(type==='barracks')flag(-31,-39,t,.9);
    else if(type==='refinery'){
      fan(-2,-12,6,t*3);
      steam(4,-49,t,5);steam(15,-44,t+.26,4)
    }else if(type==='power'){
      steam(12,-41,t,7.5);steam(-12,-32,t+.35,8)
    }else if(type==='turret')gun(e);
    else if(type==='factory'){
      if(e.q?.length){steam(30,-50,t,6);steam(19,-43,t+.3,5)}
      beacon(27,3,t)
    }
  }
  c.restore();
  if(p<1)buildFrame(type,p,t)
}
function mobile(e,t){
  const type=e.type,foot=type==='rocket'||type==='rifle',angle=e.angle||0;
  const r=foot?8:type==='jeep'?12:16;
  c.save();c.translate(foot?2:3,foot?3:4);c.rotate(angle);
  oval(0,0,r*1.13,r*.81,shadow);
  c.restore();c.save();
  if(foot){
    const gait=e.moving?Math.sin(t*20)*4.5:1.8;
    c.save();c.translate(0,5);c.scale(1,.83);c.rotate(angle);
    for(let i of [-1,1]){
      oval(gait*i,i*3.4,4.6,2.45,'#28352b',ink,1);
      oval(gait*i-1,i*3.4,2.6,2.45,'#687052',ink,.65);
    }
    c.restore();c.translate(0,-2.2-(e.moving?.85*Math.sin(40*t):0));
    c.scale(1,.92);c.rotate(angle);
    c.translate(-(e.flash||0),0);layer(type,20,soldier,type);
    flash(type==='rocket'?17:15,-3,e.flash,type==='rocket'?.73:.44)
  }else{
    c.rotate(angle);
    if(e.moving){
      for(let i of [-1,1]){
        const p=(t*2+(i+1)*.25)%1;
        oval(-r-p*10,8*i,3+p*4,2+p*3,'#d5b7834d')
      }
    }
    layer(type,22,chassis,type);
    if(e.moving&&['tank','arty'].includes(type)){
      for(let i of [-1,1]){
        for(let j=0;j<5;j++)box(14-j*6-(t*53%6),i*11-1,1.5,2,'#d5d7bd')
      }
    }
    if(type==='miner'&&e.load>0){
      for(let i=0;i<e.load*12;i++){
        const x=-11+(i%4)*3,y=-4+Math.floor(i/4)*4;
        polygon(i%2?'#ffd049':'#e9a42d',[x-1.9,y,x,y-2.5,x+2.5,y-1.5,x+2,y+1.5,x-.5,y+2],'#714517',.6);
        box(x-1,y-1,1.8,1.4,'#fff9a6')
      }
    }
  }
  c.restore();
  if(!foot&&type!=='miner')gun(e)
}
const palettes=new Map();
export function drawEntity(ctx,e,time=0,color='#36bfff'){
  c=ctx;
  let p=palettes.get(color);
  if(!p){p=[color,shade(color,.43),shade(color,-.32),shade(color,-.62)];palettes.set(color,p)}
  [team,high,low,deep]=p;
  c.save();c.lineJoin='round';c.lineCap='round';
  const t=time+(Number(e.id)||0)*.465;
  if(structures[e.type])installation(e,t);
  else mobile(e,t);
  if(e.hp<e.maxHp*.45&&e.progress>=1&&e.type!=='rocket'&&e.type!=='rifle'){
    const r=extent[e.type]||19;
    if(e.hp<e.maxHp*.22)flash(r*.12,-r*.2,.6+Math.sin(t*22)*.35,r*.016);
    steam(r*.18,-r*.23,t,r*.23,true)
  }
  c.restore();c=null
}
