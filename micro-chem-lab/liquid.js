/* Coordinates are calibrated to the inside wall and base of the 100 mL observation beaker. */
(() => {
'use strict';
const cv=document.querySelector('#rx'), c=cv.getContext('2d');
const TAU=Math.PI*2, X=358, L=126, R=590, B=630, W=R-L;
const clamp=v=>Math.min(1,Math.max(0,v)), ease=p=>{p=clamp(p);return p*p*(3-2*p)};
const lerp=(a,b,k)=>a+(b-a)*k;
const col=(s,a)=>'rgba('+parseInt(s.slice(1,3),16)+','+parseInt(s.slice(3,5),16)+','+parseInt(s.slice(5,7),16)+','+clamp(a)+')';
const tint=(s,t,k)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(s.slice(i,i+2),16),parseInt(t.slice(i,i+2),16),k)).toString(16).padStart(2,'0')).join('');
const grad=(a,b,d,e,stops)=>{let g=c.createLinearGradient(a,b,d,e);stops.forEach(([p,v])=>g.addColorStop(p,v));return g};
const horizontal=(a,b,stops)=>grad(a,0,b,0,stops);
function oval(x,y,w,h,fill,stroke,size=1){
  c.beginPath();c.ellipse(x,y,Math.max(w,.01),Math.max(h,.01),0,0,TAU);
  if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=size;c.strokeStyle=stroke;c.stroke()}
}
function line(x,y,u,v,color,width){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=width;c.strokeStyle=color;c.stroke()}
let seed=15071;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
const dots=Array.from({length:700},()=>Array.from({length:6},rand));
const plate=new Image();plate.src='lab.webp';
const level=vol=>B-vol*3.6;
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let last,raf,sequence=0;
function fluid(y,h=22){
  c.beginPath(); c.ellipse(X,y,232,h,0,Math.PI,TAU);
  c.lineTo(R,619);c.bezierCurveTo(R,645,550,659,X,659);
  c.bezierCurveTo(170,659,L,645,L,619);c.closePath()
}
function body(y,bottom,color,hi,op=1){
  const sat=(255-Math.min(...[1,3,5].map(i=>parseInt(color.slice(i,i+2),16))))/255;
  let warm=color[1]==='f'&&color[3]==='a';
  let strength=clamp(.05+sat*.83+(warm?.4:0)+(color[1]==='f'&&color[5]==='d'?.17:0));
  c.save(); c.globalAlpha*=op;
  const bg=tint('#95bbc9',color,.74), shade=tint(color,'#001125',.48);
  c.fillStyle=grad(0,y-5,0,bottom+26,[
    [0,col(color,strength*.6+.09)],[.22,col(color,strength*.78+.07)],[.61,col(tint(color,shade,.55),strength*.94+.05)],
    [.84,col(color,strength*.86+.09)],[.95,col(bg,.38+strength*.42)],[1,col(color,strength*.5)]]);
  c.fillRect(L,y-26,W,bottom-y+54);
  c.fillStyle=horizontal(L,R,[
    [0,'#dfffff8a'],[.017,'#042a4b44'],[.042,'#e5fbff40'],[.075,'#011a2637'],[.12,'#186f8d1c'],[.15,'#00203c2d'],
    [.245,'#07132928'],[.46,'#00101d0b'],[.59,'#d3ffff09'],[.77,'#020e272e'],[.86,'#041c443a'],[.91,'#ffe9bc18'],[.937,'#04142b43'],[.954,'#edfff434'],[.976,'#00132760'],[1,'#edffff5e']]);
  c.fillRect(L,y-26,W,bottom-y+54);
  c.globalCompositeOperation='screen';
  let caustic=c.createRadialGradient(0,0,0,0,0,1);
  caustic.addColorStop(0,col(hi,.37+.32*sat));caustic.addColorStop(.55,col(color,.1+.32*sat));caustic.addColorStop(1,col(color,0));
  c.translate(X-69,bottom+10);c.scale(262,Math.min((bottom-y)*.99,173));c.fillStyle=caustic;c.fillRect(-1,-1,2,2);
  c.restore()
}
function surface(y,h,color,wave,t,alpha=1){
  c.save();c.globalAlpha*=alpha;
  const bright=tint(color,'#e5faff',.55),dark=tint(color,'#011e34',.52);
  const fill=grad(0,-h,0,h,[[0,col(dark,.75)],[.08,col(bright,.73)],[.18,col(color,.49)],[.63,col(color,.35)],[.86,col(bright,.42)],[1,col(dark,.76)]]);
  c.translate(X,y);c.rotate(Math.sin(t*17)*wave*.017);
  oval(0,0,231,h,fill,col(dark,.7),2);
  let glint=horizontal(-232,232,[[0,'#fcffffe8'],[.12,'#e4fbffe0'],[.22,'#b5ffff5e'],[.6,'#d6ffff8d'],[.83,'#77d4ea55'],[.95,'#fffbeba8'],[1,'#fff6d4f0']]);
  oval(0,-1.4,231,h,null,glint,1.7);
  c.save();c.clip();
  c.fillStyle=horizontal(-232,232,[[0,'#e9fbffb3'],[.03,'#136fad38'],[.05,'#f6ffffad'],[.065,'#1d4c8335'],[.12,'#00071e49'],[.23,'#ccfaff33'],[.25,'#ecfbff6c'],[.29,'#26aaf022'],[.51,'#001e3128'],[.86,'#04193440'],[.90,'#efdca14a'],[.922,'#f8ffd299'],[.94,'#29233412'],[.97,'#fff4d359'],[1,'#edffffb2']]);c.fillRect(-232,-h,464,h*2);
  c.restore();
  c.beginPath();c.ellipse(0,-.9,229,h-2,0,Math.PI*1.08,1.34*Math.PI);c.strokeStyle='#e5fbffe0';c.lineWidth=1.35;c.stroke();
  c.beginPath();c.ellipse(0,0,230,h-.5,0,.11,1.37);c.strokeStyle='#eafcff99';c.lineWidth=1.2;c.stroke();
  if(wave>0){
    c.beginPath();c.ellipse(0,0,231,h,0,0,TAU);c.clip();
    for(let k=0;k<6;k++){
      const q=(t*1.9+k/6)%1;
      oval(Math.sin(t*9)*12,0,q*234,Math.max(1,q*h),null,col(bright,.7*wave*(1-q)),1.6);
    }
  }
  c.restore()
}
function sediment(v,y,h,t,wave,spreading){
  const p=v.precip;if(p<.003)return;
  const z=v.settle, sky=v.float, color=v.precipColor;
  const light=tint(color,'#ffffff',.38), dark=tint(color,'#174664',.32);
  c.save();c.globalAlpha*=Math.min(1,p*1.6);
  const height=B-y, thick=height*(.11+.26*p), top=sky?y:y+height*z-thick*z;
  let base=sky?y+height*(1-z)+thick*z:B;
  c.beginPath();c.ellipse(X,top+5,232,sky?h:22,0,Math.PI,TAU);
  c.ellipse(X,base,232,sky?17:29,0,0,Math.PI);c.closePath();
  c.fillStyle=grad(0,top-16,0,base+30,[[0,col(light,.12+.36*z)],[.22,col(color,.55+.38*z)],[.6,col(dark,.65+.32*z)],[1,col(color,.66+.27*z)]]);c.fill();
  for(let j=0;j<600;j++){
    const [u,f,a,b,r,d]=dots[j], k=r<.065&&z<.95?z*.45:z;
    let x=L+u*W+Math.sin(t*(1+2*b)+u*32+f*7)*((1-z)*7+wave*18);
    if(spreading>0)x=lerp(x,358+(u-.5)*160+55*Math.sin(f*11+2*t),spreading);
    let round=Math.sqrt(Math.max(0,1-(2*u-1)**2));
    let py=y+f*height+(b-.5)*42*round;
    let sy=(sky?y+round*7:B+13*round)+(sky?1:-1)*f*thick+(b-.5)*33*round;
    let yy=lerp(py,sy,k)+Math.cos(t*2+d*10)*(1-z)*3;
    if(spreading>0)yy-=spreading*height*.42;
    const radius=(a**2*19+2.2)*(.48+p*.56);
    if(j<215){
      const cloud=c.createRadialGradient(x,yy,0,x,yy,radius*2.4);
      cloud.addColorStop(0,col(b>.34?light:dark,.71));cloud.addColorStop(1,col(color,0));
      c.fillStyle=cloud;c.fillRect(x-radius*2.4,yy-radius*2.4,radius*4.8,radius*4.8);
    } else {
      oval(x,yy,.25*radius,.15*radius,col(r>.25?light:dark,.18+d*.33));
      oval(x-1,yy+radius*.12,radius*.12,.08*radius,col(color,.48));
    }
  }
  c.restore();
}
function nail(x,y,angle,rust){
  c.save();c.translate(x,y);c.rotate(angle);
  let steel=horizontal(-10,10,[[0,'#1d3c4a'],[.1,'#607a86'],[.22,'#f6fbff'],[.33,'#9fabb4'],[.61,'#536676'],[.86,'#152936'],[1,'#91bbc9']]);
  c.beginPath();c.moveTo(-10,0);c.lineTo(-10,211);c.lineTo(0,234);c.lineTo(10,211);c.lineTo(10,0);c.closePath();c.fillStyle=steel;c.fill();
  c.fillStyle=horizontal(-21,21,[[0,'#354048'],[.2,'#becbd2'],[.6,'#516578'],[1,'#263339']]);c.fillRect(-21,-5,42,12);
  oval(0,-5,21,4,'#adbfc3','#415d65');
  for(let j=0;j<530;j++){
    let [a,b,d,f,g]=dots[j];
    if(f>rust)continue;
    let xx=(a-.5)*(b<.04?34:17), yy=b*218-4;
    oval(xx,yy,2+d*4,2+g*5,['#7b3919','#994b22','#e68649','#b95b32','#e39960'][a<.32?4:Math.floor(g*4)]);
  }
  c.restore()
}
function fizz(t,y,p){
  const strength=Math.sin(p*Math.PI)**.44;
  c.save();c.globalAlpha*=strength;
  for(let j=0;j<168;j++){
    const [u,f,a,b,d]=dots[j],prog=(t*(.65+a*1.35)+f)%1;
    let x=141+u*426+Math.sin(prog*16+b*4)*6,yy=B+7-prog*(B-y+7);
    let r=1+Math.pow(d,2)*7*(.5+prog);
    if(j<42){yy=y+Math.sin(a*TAU)*10;r*=.72}
    oval(x,yy,r,r*1.09,'#051c2d3a','#c4efffc0',.9);
    oval(x-r*.31,yy-r*.5,.33*r,r*.2,'#ffffffec')
  }
  c.restore()
}
function glassHighlights(y){
  c.save();c.globalCompositeOperation='screen';
  if(plate.naturalWidth){
    c.globalAlpha=.44;
    c.drawImage(plate,602,Math.floor(y-30),464,Math.ceil(700-y),126,y-30,464,700-y)
  }
  c.globalAlpha=1;
  c.fillStyle=horizontal(L,R,[[0,'#b3f4ff37'],[.034,'#efffff30'],[.045,'#e2ffff06'],[.067,'#e3ffff31'],[.086,'#efffff0a'],[.15,'#e0ffff00'],[.22,'#f4ffff00'],[.232,'#eaffff45'],[.24,'#ceefff06'],[.263,'#e4ffff19'],[.27,'#edffff00'],[.75,'#ffffff00'],[.78,'#a4ecff11'],[.85,'#fffae600'],[.911,'#ffe9cd5b'],[.92,'#f1ffff0b'],[.97,'#fbf4dc14'],[1,'#f3fff475']]);
  c.fillRect(L,y-16,W,680-y);
  c.restore()
}
function scale(){
  c.save();c.font='500 18px Arial';c.textBaseline='middle';c.textAlign='right';c.shadowColor='#0323346e';c.shadowBlur=2;c.globalAlpha=.86;
  for(let i=10;i<=100;i+=5){
    let y=656-i*3.6;
    let major=i%20===0;
    let x=major?237:i%10===0?217:200;
    line(182,y-7,x,y-7+(x-182)*.067,'#edfbff',major?2.7:1.7);
    if(major){c.fillStyle='#fdffff';c.fillText(i,171,y-6)}
  }
  c.font='bold 16px Arial';c.fillStyle='#f0ffff';c.fillText('mL',202,263);
  c.restore()
}
function pipette(p,y,drop,blue){
  const move=ease(p/.18)*(1-ease((p-.68)/.21)), tip=Math.min(333,y-105),py=tip-440*(1-move);
  if(move>0){
    c.save();c.translate(354,py);c.rotate(.246);
    c.beginPath();c.moveTo(-4,0);c.lineTo(-7,-40);c.lineTo(-18,-86);c.lineTo(-18,-420);c.lineTo(18,-420);c.lineTo(18,-86);c.lineTo(7,-40);c.lineTo(4,0);c.closePath();
    c.fillStyle=horizontal(-18,18,[[0,'#efffffad'],[.08,'#537484ad'],[.17,'#f5ffffce'],[.24,'#bae6ec96'],[.52,blue?'#007efdc0':'#eaffff36'],[.89,'#7195a68a'],[1,'#f2ffffc0']]);c.fill();c.strokeStyle='#e7fbffee';c.lineWidth=1.6;c.stroke();c.clip();
    for(let j=0;j<19;j++)line(0,-101-j*15,18,-101-j*15,'#203748de',2);
    line(-1,0,-5,-57,'#ffffffbe',2);c.restore();
  }
  if(p>=.17&&p<.81){
    const distance=y-tip-1, from=clamp((p-.62)/.19),to=clamp((p-.17)/.17);
    if(!drop){
      let gradient=horizontal(347,361,[[0,'#f8ffffbe'],[.2,'#fcffffa1'],[.5,blue?'#239df9b0':'#bae6ff37'],[1,'#efffffff']]);
      line(354,tip+1+distance*from*from,354,y-distance*(1-to*to),gradient,11);
      line(351,tip+1+distance*from*from,351,y-distance*(1-to*to),'#ffffffcf',1.4)
    }
    for(let j=0;j<(drop?2:7);j++){
      let q=(p-.17-(drop?.23:.06)*j)/(drop?.32:.21);
      if(q<0||q>=1)continue;
      let x=354+(drop?0:Math.sin(j)*5),yy=tip+4+(y-tip-4)*q*q;
      oval(x,yy,4.2,6+q*4,'#b0daed61','#efffffcb');oval(x-1,yy-3,1.4,3,'white')
    }
  }
}
function rod(p,y){
  let m=ease(p/.2)*(1-ease((p-.78)/.22));
  const x=X+108*Math.sin((p-.2)*20)*m, yy=B-34+16*Math.cos(p*20)-630*(1-m);
  c.save();c.translate(x,yy);c.rotate(.21+.11*Math.cos(p*20));
  c.beginPath();c.roundRect(-10,-725,20,725,10);
  c.fillStyle=horizontal(-10,10,[[0,'#e0fbffed'],[.13,'#326270ba'],[.32,'#e8faffea'],[.48,'#daeefa68'],[.78,'#7199a989'],[1,'#fcfbf5eb']]);c.fill();c.lineWidth=1;c.strokeStyle='#f4ffffad';c.stroke();
  c.restore()
}
function thermal(p){
  c.save();c.globalCompositeOperation='screen';
  const rail=horizontal(88,628,[[0,'#ff8a3320'],[.14,'#ff984cb8'],[.52,'#ffbb829c'],[.84,'#ffb361ba'],[1,'#ff692533']]);
  c.shadowColor='#ff7810';c.shadowBlur=10+7*Math.sin(p*Math.PI);
  c.beginPath();c.ellipse(X,652,258,44,0,0,Math.PI);c.lineWidth=3;c.strokeStyle=rail;c.stroke();
  c.restore();
}
function scatter(v,y,t){
  if(!(v.cloudy>0))return;
  c.save();c.globalAlpha=v.cloudy;
  c.fillStyle=grad(0,y,0,670,[[0,col(v.color,.93)],[.4,col(v.color,.84)],[.78,col(v.color,.95)],[1,col(v.color,.77)]]);
  c.fillRect(L,y-30,W,699-y);
  c.globalAlpha*=.31;
  for(let j=0;j<184;j++){
    const [a,b,d,f,g]=dots[j];
    const r=1+d*d*3;
    oval(L+W*a+Math.cos(t+g*4)*5,y+(B-y)*b+7*Math.sin(t*2+f*9),r,r,'#fffef1ac','#fffbee75',.6)
  }
  c.restore()
}
function paint(v,t=0,p=1,a={},fx,old=v){
  c.clearRect(0,0,720,941);
  const y=level(v.vol),h=14+((y-235)/415)*12, wave=(a.type==='stir'||a.type==='add')?Math.sin(p*Math.PI):0;
  c.save();c.globalCompositeOperation='screen';
  const refl=c.createRadialGradient(X,688,12,X,688,236);
  refl.addColorStop(0,col(v.color,.16));refl.addColorStop(1,col(v.color,0));
  c.fillStyle=refl;c.fillRect(L,685,W,210);c.restore();
  if(v.temp>25||fx==='heat'){
    thermal(p)
  }
  const layerY=y+(B-y)*v.layer, film=v.layer>.006;
  c.save();fluid(y,h);c.clip();
  if(plate.naturalWidth){
    c.globalAlpha=.76;c.drawImage(plate,610,372,446,228,L,y-28,W,B-y+55);c.globalAlpha=1;
  }
  if(film)body(y,layerY,v.layerColor,tint('#ffffff',v.layerColor,.52));
  if(film){
    c.save();fluid(layerY,h);c.clip();
    if(plate.naturalWidth)c.drawImage(plate,610,372,446,228,L,layerY-28,W,B-layerY+55);
  }
  body(layerY,B,v.color,tint(v.color,'#59e6ff',.34));
  oval(X,B,229,28,col(v.color,.13),'#c3faff75',2);
  if(v.metal){
    for(let i=0;i<v.metal;i++){
      const fall=a.kind==='metal'&&i>=old.metal?ease((p-.22)/.37):1;
      nail(i?510:222,616-540*(1-fall),i?1.41:-1.42,v.rust)
    }
    c.fillStyle=col(v.color,.095);c.fillRect(L,y,W,B-y+28)
  }
  scatter(v,y,t);
  sediment(v,y,h,t,wave,fx==='cloud'?1-ease((p-.28)/.56):0);
  if(film){c.restore();surface(layerY,h,v.layerColor,0,t,.72)}
  glassHighlights(y);
  surface(y,h,film?v.layerColor:v.color,wave,t);
  if(fx==='bubbles'&&p>.15)fizz(t,y,(p-.15)/.85);
  c.restore();
  if(a.type==='stir'){
    c.save();c.beginPath();c.rect(0,0,720,y);c.clip();rod(p,y);c.restore();
    c.save();c.beginPath();c.rect(0,y,720,670-y);c.clip();c.globalAlpha=.56-(v.cloudy||0)*.3;
    c.translate(-7,0);rod(p,y);c.restore();
  }
  if(a.type==='add'){
    if(a.kind==='metal'){
      if(p<.59){
        c.save();c.beginPath();c.rect(0,0,720,y-16);c.clip();
        for(let i=old.metal;i<v.metal;i++)nail(i?510:222,616-540*(1-ease((p-.22)/.37)),i?1.41:-1.42,0);c.restore()
      }
    }else if(a.kind==='solid'){
      for(let j=0;j<64;j++){
        const [u,f,b]=dots[j],q=(p-.06-f*.34)*2.5;
        if(q>0&&q<1)oval(X+120*(u-.5),y*q*q,2+b*3,1+b*4,'#faf4d3')
      }
    }else pipette(p,y,a.amount<1||a.unit==='滴',a.blue)
  }
  scale()
}
function draw(v){
  sequence++;cancelAnimationFrame(raf);last=v;paint(v)
}
function animate(from,to,a,fx,done){
  const id=++sequence;cancelAnimationFrame(raf);
  const duration=reduced.matches?160:fx==='bubbles'?2500:a.type==='wait'?1600:a.type==='stir'?1520:a.kind==='metal'?1060:fx==='heat'?1550:1400;
  const start=performance.now();
  function frame(now){
    if(id!==sequence)return;
    let p=clamp((now-start)/duration), k=a.type==='add'?ease((p-.29)/.62):ease(p);
    const v={...to};
    for(const key of ['vol','precip','layer','settle','rust'])v[key]=lerp(from[key],to[key],k);
    v.cloudy=lerp(from.cloudy||0,to.cloudy||0,k);
    v.color=tint(from.color,to.color,k);
    if(from.precip>0&&!to.precip)v.precipColor=from.precipColor;
    v.layerColor=to.layer?to.layerColor:from.layerColor;
    if(p<1){
      if(!reduced.matches)paint(v,p*duration/1000,p,a,fx,from);
      raf=requestAnimationFrame(frame)
    }else{draw(to);done()}
  }
  raf=requestAnimationFrame(frame)
}
plate.onload=()=>{if(last)paint(last)};
window.Vessel={draw,animate,level}
})();
