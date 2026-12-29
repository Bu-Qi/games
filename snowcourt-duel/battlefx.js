'use strict';
// Local visual effects only. Spawn from the existing combat events so both
// fighters see identical timing without sending particle positions over the wire.
const BattleFX=(()=>{
 const M=Math.PI,T=2*M,S=Math.sin,C=Math.cos,cap=x=>Math.min(1,Math.max(0,x));
 const hue=[
  ['#028f98','#3cffe5','#e0fff6'],['#2352ec','#4be5ff','#f3ffff'],
  ['#ac083f','#ff6238','#fff4a2'],['#7e16bf','#fa69ff','#fff1ff'],
  ['#d05216','#ffc441','#fffad9'],['#2f168a','#9876ff','#ecfaff'],
  ['#c30c0c','#ff8c14','#ffef86'],['#0081c8','#7cefff','#ffffff']
 ];
 const groups=[0,1,1,4,7,4,0,0,2,6,0,0,5,5,1,4,2,7,1,4,3,7,4,7,
               5,6,6,2,4,1,0,6,7,4,2,0,2,3,2,4,2,4,1,2,7,4,6,0];
 const pal=id=>hue[groups[id]];
 const random=Array.from({length:257},(_,i)=>{let v=S(997.61*(i+1))*3894;return v-Math.floor(v)});
 const R=i=>random[i%257];
 const sides=[-1,1];
 function path(pts,col,w=0){
   c.beginPath();c.moveTo(pts[0],pts[1]);
   for(let j=2;j<pts.length;j+=2)c.lineTo(pts[j],pts[j+1]);
   if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke()}
   else{c.closePath();c.fillStyle=col;c.fill()}
 }
 function fade(x,y,X,Y,colors){
   const a=c.createLinearGradient(x,y,X,Y);
   colors.forEach((v,i)=>a.addColorStop(i/(colors.length-1),v));return a
 }
 // Closed brush marks with pointed ends. Curve and pressure are independent.
 function brush(x,y,X,Y,bend,w,col){
   const dx=X-x,dy=Y-y,L=Math.hypot(dx,dy)||1,u=-dy/L,v=dx/L;
   const a=x+.43*dx+u*bend,b=y+.43*dy+v*bend;
   c.beginPath();c.moveTo(x,y);
   c.quadraticCurveTo(a+u*w,b+v*w,X,Y);
   c.quadraticCurveTo(a-u*w,b-v*w,x,y);
   c.fillStyle=col;c.fill()
 }
 function slash(r,start,span,wide,col,wave=0){
   c.beginPath();
   const n=Math.max(12,Math.ceil(Math.abs(span)*11));
   for(let j=0;j<=2*n;j++){
     const f=1-Math.abs(j/n-1),a=start+f*span;
     const d=r+wave*S(f*9.3)*S(M*f)-(j>n?wide*S(f*M)*(.32+1.01*f):0);
     c.lineTo(C(a)*d,S(a)*d)
   }
   c.closePath();c.fillStyle=col;c.fill()
 }
 function crescent(P,r,a,b,width,t){
   const [dark,mid,hot]=P,run=1-(1-t)**3;
   // Only a short length of the leading edge burns white. The tail lifts
   // clear as the weapon decelerates, leaving wisps and drifting metal.
   a+=b*.27*t*t;
   b*=.74+.26*run-.25*t*t;
   const w=width*(1-.53*t);
   slash(r+5,a,b,w*.86,dark+'42',3);
   slash(r+3,a,b,w*.43,mid+'78',1);
   slash(r+1,a+.04*b,.94*b,w*.21,mid+'c6',1);
   slash(r,a+.105*b,.86*b,Math.max(2.1,w*.095),hot,1.1);
   slash(r-1,a+.41*b,.51*b,1.67,'#fffffa');
   for(let i=0;i<8;i++){
     const side=i%2?-1:1,f=.045+.33*R(i+11),l=.26+.36*R(i);
     const offset=side*(4+R(i+36)*w*.48+9*t);
     slash(r+offset,a+b*f,b*l,1+2*R(i+30),i%3?mid+'a2':hot+'d0',side*(1+t)*3.2)
   }
   for(let i=0;i<17;i++){
     const f=R(i),A=a+b*f,d=r+(i%3?1:-1)*(7+R(i+7)*(15+31*t));
     const x=C(A)*d,y=S(A)*d,l=(4+R(52+i)*17)*(1.1-t*.64);
     brush(x+S(A)*l,y-C(A)*l,x,y,l*.11,1+R(i+14)*2,i%4?mid:'#ffd594');
     if(i%4===0)glow(x,y,8,hot+'ba',mid+'00')
   }
 }
 function gleam(P,r,roll=0){
   if(r<=0)return;
   c.save();c.rotate(roll);
   glow(0,0,r*.68,P[1]+'72',P[0]+'00');
   c.save();c.scale(1,.095);
   glow(0,0,r,P[2]+'ce',P[1]+'00');c.restore();
   brush(-r,0,r,0,0,Math.min(3,r*.044),P[2]);
   glow(0,0,r*.18,'#ffffff',P[2]+'00');c.restore()
 }
 function bolt(x,y,X,Y,n,amp,P,seed=0){
   let points=[x,y];
   for(let j=1;j<n;j++){
     const v=(R(seed+j)-.5)*amp;
     points.push(x+(X-x)*j/n+v,y+(Y-y)*j/n+v*.82)
   }
   points.push(X,Y);
   path(points,P[0]+'45',8);path(points,P[1]+'99',2.9);path(points,P[2],1.21)
 }
 // Eight trigram groups and a rotating, separately timed inner star.
 function seal(P,r,t){
   const [dark,mid,hot]=P;
   c.save();c.scale(r/100,r/100);c.rotate(t);
   ellipse(0,0,100,100,dark+'20',mid,2);
   ellipse(0,0,95,95,null,hot,1);
   ellipse(0,0,72,72,null,mid,1.55);
   for(let j=0;j<8;j++){
     c.rotate(M/4);
     for(let k=0;k<3;k++){
       let y=78+k*5;
       if((j>>k)&1)streak(-12,y,12,y,2.3,hot);
       else{streak(-12,y,-2,y,2.3,hot);streak(2,y,12,y,2.3,hot)}
     }
     path([-3,98,0,109,3,98,0,91],hot)
   }
   c.rotate(-1.7*t);
   for(let j=0;j<2;j++){
     c.rotate(M/4);path([-50,-50,50,-50,50,50,-50,50,-50,-50],mid+'b2',1.55)
   }
   c.restore()
 }
 function spray(P,t,r,n,seed,flame=false){
   const [,mid,hot]=P,travel=1-(1-t)**2.52;
   c.save();c.globalAlpha*=cap(1.47-t*1.52);
   for(let j=0;j<n;j++){
     const a=T*R(j+seed),dx=C(a),dy=S(a)*.76,s=R(j+37);
     const reach=r*(.14+.85*s),dist=reach*(.07+.93*travel);
     const g=55+R(j+90)*89,wind=S(6*t+j*7)*t*15;
     const x=dist*dx+wind,y=dist*dy+t*t*g-39*t;
     const l=2+reach*(.04+.21*R(j+3))*(1-t)**2;
     const w=(.74+R(j+31)*2.21)*(1-.57*t);
     const warm=flame&&j%3!==1,col=warm?'#ff9937':mid;
     brush(x-l*dx-4*t*S(j),y-l*dy+5-21*t,x,y,t*8*S(j*9),w,col);
     if(j%3===0){
       glow(x,y,w*4.8,col+'8a',col+'00');
       ellipse(x,y,w*.61,w*.61,warm?'#fff2bd':hot)
     }else if(j%2)brush(x-l*.33*dx,y-l*.33*dy+1.6-7*t,x,y,0,w*.74,hot)
   }
   c.restore()
 }
 function quake(P,t,r,seed){
   const f=1-(1-t)**3;
   c.save();c.scale(1,.25);
   glow(0,0,r,P[1]+'c4',P[0]+'00');
   slash(r*f,t*3,5,20,P[1]);
   slash(r*f*.96,t*3+M,4.7,9,P[2]);
   for(let j=0;j<7;j++){
     let a=j*.87,R0=r*f*(.53+R(j+seed)*.59);
     let points=[0,0];
     for(let k=1;k<6;k++){
       let d=R0*k/5,A=a+R(j*6+k)*.27;points.push(C(A)*d,S(A)*d)
     }
     path(points,'#170f24da',10);path(points,P[1],3)
   }
   c.restore();
   for(let i=0;i<17;i++){
     let d=R(seed+i+1),sign=i%2?1:-1,h=R(i+5)*140+55;
     let x=r*d*f*sign,y=-h*S(M*t)+d*17;
     let a=4+R(i+9)*10;
     c.save();c.translate(x,y);c.rotate(i+sign*t*6);
     path([-a,-a*.4,a*.55,-a,a,0,0,a], '#281e38');
     path([-a,-a*.4,a*.55,-a,a,0,0,0],i%3?P[1]:'#adbcef');c.restore()
   }
 }
 function thrust(P,t,r){
   const [dark,mid,hot]=P,reach=r*(.73+.39*t),l=reach*1.37;
   c.save();c.rotate(-.085);c.translate(reach,0);
   const tint=fade(-l,0,0,0,[dark+'00',mid+'7b',hot+'ec']);
   const edge=fade(-l,0,0,0,[mid+'00',mid+'bd',hot]);
   for(const side of sides){
     c.save();c.scale(1,side);
     // A pair of wakes wrap around the line of the spear.
     for(let i=0;i<5;i++){
       const d=l*(.57+.46*R(i+3)),y=(12+i*8)*(1+.26*S(t*6+i));
       c.beginPath();c.moveTo(-d,y);
       c.bezierCurveTo(-.63*d,y*1.34,-.28*d,-y*.56,14,0);
       c.bezierCurveTo(-.32*d,-y*.45,-.61*d,y*1.41+3,-d,y);
       c.fillStyle=i%2?edge:tint;c.fill()
     }
     brush(-l,31,22,0,-14,18,fade(-l,0,0,0,[dark+'00',dark+'24',mid+'86']));
     for(let i=0;i<8;i++){
       const q=(R(i+24)+t*.61)%1,x=-l*q,h=q*(18+R(i+50)*59);
       brush(x-23*R(i),h+3,x,h,-1,1+2*R(i+47),i%2?mid:hot)
     }
     c.restore()
   }
   brush(-l,0,33,0,0,8,tint);brush(-l*.84,0,35,0,0,3.25,edge);
   for(let d of [-154,-91]){
     c.save();c.translate(d-70*t,0);c.scale(.24,1);
     slash(48,t*5,4.9,3.6,mid+'cb');slash(55,t*5+M,4.4,2,hot);c.restore()
   }
   gleam(P,55,.03);c.restore()
 }
 function swing(f,P,t){
   let r=f.reach,k=f.kind,step=1-(1-t)**2;
   c.scale(f.dir,1);
   if(k==='rush'){
     thrust(P,t,r);bolt(-90,20,r+35,-24,14,58,P,f.id+7);return
   }
   if(k==='pull'){
     c.save();let L=(r+234)*(1-step*.77);c.translate(L,0);
     for(let i=0;i<4;i++){
       c.beginPath();c.moveTo(-L,0);c.bezierCurveTo(-L*.69,-100+i*12,-L*.53,126-i*13,0,0);
       c.lineWidth=[13,4,1.8,1][i];c.strokeStyle=[P[0]+'69',P[1],P[2],P[1]][i];c.stroke()
     }
     c.rotate(-t*7);crescent(P,61,-2,4.8,20,t);c.restore();return
   }
   if(k==='launch'||k==='air'){
     c.translate(-14,0);c.scale(1,k==='launch'?-1:1);
     c.rotate(-.75+step*.89);c.scale(1,.92);
     crescent(P,r*.96,-.63,2.36,62,t);
     if(f.id===36)bolt(48,16,r-60,268,12,65,P,13)
   }else if(k==='crush'){
     c.translate(-15,22);c.rotate(step*.55-.25);
     crescent(P,r,-1.9,2.37,63,t);
     bolt(r-150,-280,r-38,95,16,76,P,f.id)
   }else if(k==='spin'){
     c.rotate(.06);c.scale(1,.34);
     crescent(P,r+60,step*T,4.7,74,t);slash(r+96,step*T+M,4.8,7,P[1]+'ab')
   }else if(k==='drain'){
     c.rotate(-.6*step);c.scale(1,.67);crescent(P,r,-1.9,4,59,t);
     for(let i=0;i<4;i++){
       const x=r*(1-step);glow(x,(i-2)*41+S(8*t)*31,42,'#f7abff','#ff48af00')
     }
   }else{
     c.scale(1,f.sign);c.rotate(-.52+step*.67);
     c.scale(1,k==='cut'?.38:.63);
     crescent(P,r*(.93+.09*step),-1.91,3.67,k==='cut'?37:57,t);
     if(k==='flurry'||k==='counter'){
       c.rotate(.27);slash(r-17,-2,3.46,3.5,P[2]);slash(r+2,-2,3.5,4,P[1])
     }
   }
 }
 function impact(f,P,t){
   const [dark,mid,hot]=P,force=f.force,ult=force>1.7;
   const spread=1-(1-t)**3,r=(23+120*spread)*force;
   if(ult){
     c.save();c.rotate(-.58);c.scale(1,.51);
     crescent(P,360+t*105,-3,5.7,67,t);c.restore();
     for(const d of sides)bolt(d*192,-362,d*83,129,17,84,P,d>0?29:11)
   }
   if(t<.68){
     c.save();c.globalAlpha*=cap(1-t/.68);
     glow(0,0,44+force*33,dark+'80',dark+'00');
     glow(0,0,17+force*24,mid+'a5',mid+'00');
     // Broken, elliptical shock front. Leave the centre open for the hit pose.
     c.rotate(-.47);c.scale(1,.65);
     for(let i=0;i<7;i++){
       const a=R(i+f.id)*T+t*(i%2?3:-2.5),d=r*(.84+.47*R(i+9));
       slash(d,a,.67+R(i+3),1.5+R(i)*3.3,i%2?hot:mid,2);
       slash(d+5,a+.18,.86,1.2,mid+'bf')
     }
     c.restore()
   }
   if(t<.45){
     c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=cap(1-t/.45);
     gleam(P,37+force*32,-.31);c.restore()
   }
   spray(P,t,212*force,Math.ceil(36*force),f.id+6,!f.guard)
 }
 function projectile(o){
   const P=pal(o.owner.id),[dark,mid,hot]=P;
   const k=o.kind,fire=k==='fire',arrow=k==='bolt'||k==='spread',t=tick*12;
   const flight=inkMode?131:contactHeight(o.owner)+13;
   c.save();c.translate(o.x,base(o)-flight);c.scale(o.dir,1);
   c.rotate(Math.atan2(o.vy||0,o.speed));
   let width=arrow?11:fire?37:28;
   glow(0,0,width*1.96+38,mid+'f0',dark+'00');
   const length=k==='bolt'?244:192;
   // The wake flutters independently of the head. Fragments shed outwards
   // and slow down in the slipstream while a colored reflection follows below.
   c.save();c.rotate(-Math.atan2(o.vy||0,o.speed));
   c.translate(0,flight);c.scale(1,.17);c.globalCompositeOperation='lighter';
   glow(0,0,140,mid+(arrow?'63':'ab'),dark+'00');c.restore();
   for(let i=0;i<(arrow?9:28);i++){
     let d=(tick*(1.52+R(i)) + R(i+66))%1;
     let h=width*(.47+1.7*(i%4)/4);
     let x=19-length*1.52*d,y=h*(.68+.68*d)*(i%2?-1:1)*(.6+.43*C(t+i*2));
     let L=(2+R(i+7)*25)*(1-d),s=(1-d)*3;
     path([x,y,x-L*.5,y-s,x-L,y,x-L*.5,y+s],i%2?hot:mid)
   }
   if(!arrow){
     c.save();c.scale(1,.69);
     for(let i=0;i<2;i++){
       c.translate(-43,0);c.rotate(S(t*.22+i*2)*.3);
       slash(106+i*17,i*M+.17,2.8,5,mid+'c3');
       slash(119+i*15,i*M+.32,2.4,2,hot)
     }
     c.restore();
     if(fire){
       for(let side of sides){
         c.save();c.scale(1,side);
         c.beginPath();c.moveTo(18,6);
         c.bezierCurveTo(-18,-88,-69,-21,-153,-84+S(t*.47)*23);
         c.quadraticCurveTo(-102,-28,-65,-31);
         c.lineTo(-112,-33);c.bezierCurveTo(-51,2,-32,-27,-3,11);
         c.fillStyle=fade(-125,-55,9,5,[dark+'18',mid+'c4',hot]);c.fill();
         c.restore()
       }
     }
   }
   for(let i=0;i<(arrow?4:8);i++){
     let h=(i%2?1:-1)*width*(.15+R(i+8)),x=-length*(.77+.34*S(t+i*12));
     c.beginPath();c.moveTo(9,0);c.quadraticCurveTo(-52,h*2,x+44,h*.86);
     c.lineTo(x+27,h*.3);c.lineTo(x,h*1.45);
     c.bezierCurveTo(x*.52,h*.93,-87,h*.4,-8,-5);
     c.fillStyle=fade(x,0,0,0,[dark+'00',i%2?dark:mid,i%3?mid:hot]);c.fill()
   }
   if(arrow){
     if(o.owner.id===41)bolt(-198,0,22,0,13,46,P,Math.floor(t)%19);
     if(o.owner.id===23){
       path([-22,-19,56,0,-22,19,-6,0],hot);
       for(let j=-1;j<=1;j+=2)path([-16,0,-98,j*33,-62,j*8],mid)
     }
     streak(-99,0,9,0,6,mid);streak(-99,0,9,0,2,hot);
     for(let d of sides){
       path([29,0,-26,d*15,-11,0],hot);
       path([-72,0,-89,d*13,-110,d*14,-101,0],mid);
       if(o.owner.id===26)path([0,0,-15,d*18,-58,d*32,-32,d*11],hot)
     }
     gleam(P,38)
   }else{
     c.save();c.scale(.65,1);if(!fire)seal(P,69,t*.3);
     else slash(61,t,5.5,12,hot);
     c.restore()
     c.rotate(t);ellipse(0,0,30,30,dark,mid,3);
     slash(27,t*.41,4.8,11,mid);slash(22,t*.41+M,4.83,8,hot);
     slash(43,t,4.75,14,mid);slash(34,t+M,4.8,9,hot);
     if(fire)slash(52,-t,4.7,20,mid);
     c.globalCompositeOperation='lighter';gleam(P,49)
   }
   c.restore()
 }
 function field(u){
   const P=pal(u.id),special=u.mode==='special',wind=u.mode==='windup',full=u.qi===100;
   if(!(special||wind||full||u.mode==='dash'))return;
   c.save();c.translate(u.x,base(u)-u.h);
   if(u.mode==='dash'||special&&u.kind==='rush'){
     for(let i=0;i<13;i++){
       const l=(i%3+1)*56+R(i)*84,d=u.mode==='dash'?u.dx:u.face;
       const y=-16-i*16,x=-d*(27+i*2);
       brush(x,y,x-d*l*1.22,y-6,7*S(i+tick*9),2+2*R(i),fade(x,y,x-d*l,y,[P[1]+'bc',P[0]+'00']))
     }
   }
   if(wind||special||full){
     const burst=wind||special;
     let p=burst?cap(u.t/.16):.48,rad=burst?118+p*87:122;
     c.globalAlpha=burst?.9:.49;
     c.save();c.scale(1,.24);glow(0,0,rad*1.25,P[1],P[0]+'00');
     seal(P,rad,tick*1.52);c.restore();
     if(wind||special&&['orb','bolt','fire','spread'].includes(u.kind)){
       c.save();c.translate(-u.face*47,inkMode?-146:-contactHeight(u));c.scale(.74,1);
       glow(0,0,221,P[0]+'c6',P[0]+'00');seal(P,rad*.94,-tick*2);c.restore()
     }
     if(burst){
       for(let j=0;j<16;j++){
         let f=(R(j)+tick*(1+R(j+4)))%1,x=(R(j+3)-.5)*257,y=f*372;
         brush(x+S(j)*19,-y+95,x,-y,14*C(j+f*6),3,fade(0,-y,0,-y+93,[P[1],P[0]+'00']))
       }
     }
   }
   c.restore()
 }
 function shield(u){
   let P=u.mode==='block'?hue[7]:pal(u.id);
   c.save();c.translate(u.x+u.face*91,base(u)-(inkMode?138:contactHeight(u)));c.scale(u.face*.44,1);
   glow(0,0,137,P[1]+'50',P[0]+'00');seal(P,122,tick*1.74);
   slash(131,-1.55,3.1,11,P[2]);c.restore()
 }
 function effect(f,t){
   const P=pal(f.id);
   switch(f.type){
    case 'strike':swing(f,P,t);break;
    case 'debris':quake(P,t,f.r,f.id);break;
    case 'impact':impact(f,f.guard?hue[7]:P,t);break;
    case 'cast':
      c.scale(.53,1);seal(P,39+90*t,t*3);gleam(P,84*(1-t),.76);break;
    case 'dust':
      c.scale(1,.36);slash(36+160*t,t*2,5.41,16,'#cceeffbc');
      spray(hue[7],t,168,22,4);break
   }
 }
 return {field,shield,projectile,effect}
})();
