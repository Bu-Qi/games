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
 // Desaturated shadows and complementary tips leave room for the white edge.
 const signature={
    0:['#005551','#33ffc6','#fff3b8'],2:['#194daf','#6edaff','#f5ffff'],
    3:['#9b2407','#ffa632','#fff6ac'],6:['#047882','#5bffe1','#ffe497'],
    7:['#16527b','#71ffdf','#fffaca'],8:['#8d1618','#ff6438','#ffdb69'],
    9:['#862988','#ff7132','#ffeebe'],11:['#0547ab','#43fbff','#d9ffec'],
    12:['#711486','#c457fd','#ffe7ad'],13:['#1d1463','#ab6bff','#f2e1ff'],
    15:['#892900','#ffc150','#ffeca7'],17:['#0b338b','#73bcff','#dfffff'],
    19:['#16648e','#24dcff','#ffcf78'],20:['#ac1366','#ff69c5','#fff3ff'],
    23:['#005cab','#83ffff','#ffffff'],24:['#431696','#b888ff','#fff7cb'],
    26:['#c1003f','#ff652c','#fff091'],27:['#084498','#45cefb','#ffc382'],
    28:['#a60e12','#f78721','#ffedbd'],32:['#273784','#85c7ff','#fcffff'],
    33:['#006ca0','#39e8fb','#ffdf8d'],36:['#a80029','#ff4224','#ffea80'],
    37:['#9a0fa7','#ff7ded','#fff4e4'],38:['#800031','#fa2033','#ffe5cd'],
    41:['#5820ba','#eabcff','#fffbc0'],43:['#9f1b2f','#ff9854','#ffe9b9'],
    46:['#b30500','#ff5d13','#fff5ac']
 };
 const pal=id=>signature[id]||hue[groups[id]];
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
   if(f.isSkill&&!f.guard&&force>.49)burst(f,P,t);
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
 // Release and collision share the caster's palette. Rotate in local facing
 // space so the cues read the same from the right edge of the arena.
 function echo(f,P,t){
   const [d,m,h]=P,r=f.reach,q=1-(1-t)**3,k=f.kind,id=f.id;
   c.save();c.scale(f.dir,1);c.globalAlpha*=k==='rush'?.61:.79;
   if(k==='rush'){
     c.translate(12,11);
     const n=id===2?3:id===14?4:2;
     for(let i=0;i<n;i++){
       c.save();const y=(i-(n-1)/2)*46;
       c.translate(0,y*.77);c.rotate(-.08-y/386);
       let x=r*(.74+q*.36)-Math.abs(y);
       if(id===2||id===14)bolt(x-213,-8,x+47,0,10,46*(1-t),P,i*7+Math.floor(t*13));
       saber(P,x,0,0,.92-.25*t);
       c.restore()
     }
   }else if(k==='pull'||k==='drain'){
     const reach=(k==='pull'?r+234:r)*(1-q*.74);
     for(const s of sides){
       c.save();c.scale(1,s);
       for(let j=0;j<9;j++){
         const u=(j/9+t*.84)%1,x=reach*(1-u),y=S(M*u)*67;
         const size=(1-u)*10+3;
         brush(x-27,y+19,x+3,y,15,size,id===37||id===38?m:h);
         if(j%3===0)glow(x,y,19,m+'cc',d+'00')
       }
       c.restore()
     }
     if(id===32||id===37){
       c.translate(reach,0);c.rotate(4*q);
       if(id===37){c.scale(.46,.46);bloom(P,t,5)}
       else {slash(83,-2,4.3,29,m);slash(84,-2,4.44,9,h)}
     }
   }else if(k==='launch'){
     c.translate(r*.78,12);
     if(id===36){
       for(const s of sides){
         const x=89*s;
         brush(-x,164,x,-321,s*12,36*(1-t),fade(0,-314,0,178,[d+'00',m+'ad',h+'77',d+'00']));
         brush(-x,164,x,-302,0,5,h);
         bolt(-x,142,x,-279,14,39,P,s>0?42:74)
       }
     }else{
       for(let j=0;j<3;j++){
         let a=(j-1)*31,x=a+71*q;
         brush(a-31,157,x,-228,146,25,fade(0,-230,0,152,[m+'00',m+'8a',d+'00']));
         brush(a-31,157,x,-228,145,3.4,h)
       }
       c.translate(88,85-278*q);
       if(id===7)star(P,57,8);
       else {c.rotate(-q*3.6);slash(61,-1,4.81,27,h);slash(69,-1,4.7,12,m)}
     }
   }else if(k==='crush'){
     c.translate(r*.72,21);c.rotate(-.32);
     for(let j=-1;j<2;j++){
       let x=j*45,y=-218+q*112;
       brush(x,y,x+51,111,-36,24,fade(x,y,x,117,[d+'00',m+'85',h]));
       brush(x,y,x+55,103,-31,4,h)
     }
   }else if(k==='spin'){
     c.save();c.rotate(-.05);c.scale(1,.33);
     for(let j=0;j<5;j++){
       c.rotate(T/5);slash(r+23,t*7,1.09,41,m+'8a');slash(r+23,t*7,1.09,9,h)
     }
     c.restore()
   }else if(k==='flurry'||k==='counter'){
     c.translate(r*.74,10);c.rotate(.45+q*.61);c.scale(.47,1);
     for(let j=0;j<2;j++){
       c.rotate(M);slash(147,t*5,2.5,30,m+'8a');slash(148,t*5,2.4,8,h)
     }
   }
   c.restore()
 }
 function burst(f,P,t){
   const id=f.id,k=profiles[id].kind,[d,m,h]=P,run=1-(1-t)**3;
   c.save();c.globalAlpha*=cap(1.23-1.4*t);
   if(k==='fire'||id===41){
     for(let j=0;j<5;j++){
       const x=59*(j-2)*run,top=-91-161*R(j)*run;
       if(id===41){if(j%2===0)bolt(42+x,-315,x,117,14,85,P,Math.floor(t*13)+j)}
       else{
         const y=134-t*117;
         brush(x,y,x-39,top,S(6*t+j)*114,42,fade(0,y,0,top,[d+'00',m+'af',d+'00']));
         brush(x,y,x-19,top*1.05,C(7*t+j)*54,9,h)
       }
     }
   }else if(k==='orb'||k==='bolt'||k==='spread'){
     c.rotate(t*1.94);
     for(let j=0;j<8;j++){
       c.rotate(M*.25);
       let y=16+165*run,z=y+51*(1-t);
       path([0,y,-10,y+12,0,z,10,y+12],m);
       path([0,y,0,z,6,y+12],h)
     }
     if(k==='orb')seal(P,42+153*run,t*3)
   }else if(id===20||id===37||id===12||id===38){
     for(let j=0;j<19;j++){
       c.rotate(2.39);
       let x=(79+113*R(j))*run;
       brush(x,0,x+20,26,S(j+t*9)*32,14,j%3?m:h)
     }
   }else{
     c.rotate(-.4);c.scale(1,.75);
     for(let j=0;j<11;j++){
       c.rotate(T/11);let y=28+63*run,z=y+176*(1-t)*R(j+19);
       brush(0,y,0,z,11,9,fade(0,y,0,z,[m+'45',h,m+'00']))
     }
   }
   c.restore()
 }
 function shots(o,P,t){
   const [d,m,h]=P,id=o.owner.id;
   c.save();
   if(id===41){
     bolt(-121,0,27,-90,11,55,P,17+Math.floor(t)%9);
     bolt(-121,0,27,90,11,55,P,7+Math.floor(t)%9);star(P,59,8)
   }else if(id===23){
     for(let j=0;j<4;j++){c.rotate(M/2);path([-7,0,-12,21,0,59,12,21,7,0],m);path([1,0,1,59,7,21],h)}
   }else if(id===18||id===5){
     saber(P,-31,0,0,id===18?.72:.96);
     if(id===5){
       c.scale(.37,1);
       for(let j=0;j<3;j++){c.translate(-86,0);slash(47,t+j,4.84,6,h)}
     }
   }else if(id===1||id===13||id===39){
     c.rotate(t*.37);
     for(let j=0;j<3;j++){
       c.rotate(T/3);slash(94,0,1.74,17,m+'ba');slash(94,0,1.74,4,h);
       c.save();c.translate(91,0);
       if(id===13)slash(24,t,5.2,13,h);else star(P,19,id===39?8:4);
       c.restore()
     }
   }else if(id===25||id===31){
     for(let j=0;j<5;j++){
       const h0=-84+j*42,x=-154-81*S(t*.7+j*4);
       brush(x,h0,12,0,41*S(t+j),23,fade(x,0,0,0,[d+'00',m+'c2',h]));
       brush(x,h0,12,0,46*S(t+j),3,h)
     }
     if(id===31){c.rotate(t*.56);star(P,106,12)}
   }else if(id===26||id===9||id===46){
     c.rotate(-M/2);c.translate(0,-41);
     if(id===26)c.scale(1,o.vy?1.11:.76);
     wings(P,t*.086,id===26?.16:id===9?.32:.26,true)
   }
   c.restore()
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
   shots(o,P,t);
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
 // Hero apparitions are painted BEFORE either fighter. Their motion follows
 // the cast clock, including hit stop. Only the cutting edge goes in front.
 function dragon(P,t){
   const [d,m,h]=P,gold='#ffdf82',ink='#081832';
   c.save();c.translate(22*t,-9*S(M*t));
   glow(-20,10,173,m+'8c',d+'00');
   // The curled tail narrows into two current lines.
   for(let i=0;i<5;i++){
     c.beginPath();c.moveTo(240,146+i*9);
     c.bezierCurveTo(-23,301,-197,107+i*9,-39,3+i*8);
     c.bezierCurveTo(-284,79-i*6,-33,388,240,146+i*9);
     c.fillStyle=i===0?m+'c6':i===4?h+'54':fade(-60,4,50,250,[m,d,d+'47']);c.fill()
   }
   for(let i=0;i<19;i++){
     const a=.67+i*.138;
     c.save();c.translate(-127*S(a)+13,103-99*C(a));c.rotate(-a-.1);
     brush(-5,18,-53-12*C(13*t+i),-45,19,15,fade(0,18,-44,-58,[d,m,m+'00']));
     brush(-5,16,-60,-33,14,2.6,h);
     brush(-14,-6,3,39,-27,6,m);brush(-14,-6,3,33,-22,2.5,h);c.restore()
   }
   for(let j=0;j<3;j++){
     c.save();c.translate(22,114);c.rotate(.38);c.scale(1.31,.82);
     slash(119+j*23,-.44+t*.36,4.13,3.6,j===2?h:m,8);c.restore()
   }
   // Branched antlers and layered mane
   for(let j=0;j<9;j++){
     const x=-147-35*S(j*2+t*4),y=-105+j*21+11*S(t*6+j);
     brush(-1,-38+j*9,x,y,-48,20,fade(0,0,x,y,[d,j%2?m:d,m+'00']));brush(0,-37+j*9,x,y,-32,4,h)
   }
   path([-2,-24,-59,-89,-50,-65,-127,-104,-106,-83,-164,-93,-89,-65,-105,-80,-54,-51,-21,-16],gold);
   path([-9,-21,-20,-80,-33,-65,-98,-121,-66,-75,-113,-88,-45,-45],m);
   path([-45,-43,-9,-50,20,-25,62,-19,81,-31,104,-13,96,5,67,0,42,4,15,0,36,24,82,26,57,49,17,54,-18,34,-6,64,-64,28,-84,-7],m);
   path([-68,-19,-9,-41,20,-19,62,-12,74,-21,99,-12,89,-2,63,-7,37,-2,5,-3,33,30,71,31,56,41,24,43,-13,20,-14,47,-55,9,-40,2],ink);
   path([-44,7,-8,0,14,8,50,8,62,14,22,14,37,31,-8,18],d);
   path([41,1,51,2,52,12,60,0,74,0,69,19,86,0,93,2,89,21,101,2,84,-4,55,-4],h);
   path([39,28,47,18,53,26,71,14,68,27],h);
   path([-68,-47,-11,-21,29,-11,3,-34,-15,-33,-43,-63,-28,-36],gold);
   path([-44,-15,21,-10,0,-3,-16,-5],m);
   path([-60,-3,-26,9,-12,33,-72,9,-47,9],m);
   path([65,-14,85,-26,102,-13,83,-17],h);
   path([79,-13,91,-10,85,-6],d);
   for(let j=0;j<5;j++)brush(31-j*14,37-j*5,-37-j*21,114+13*S(j+7*t),-55,5+j,j%2?m:d);
   for(const k of sides){
     c.beginPath();c.moveTo(78,-5);c.bezierCurveTo(168,-100*k,175,92*k,250,9*k-48*t);
     c.lineWidth=2.4;c.strokeStyle=gold;c.stroke()
   }
   glow(-41,-13,109,m+'6b',d+'00');c.translate(0,-11);gleam([d,'#ffb325','#fffddd'],46,.17);c.restore()
 }
 function tiger(P,t,horns){
   const [d,m,h]=P;
   glow(0,0,178,m+'51',d+'00');
   c.save();c.rotate(.04*S(7*t));c.scale(1,1+.085*S(M*t));
   for(let s of sides){
     c.save();c.scale(s,1);
     for(let j=0;j<9;j++){
       let x=135+27*S(j*2.7+t*6),y=-157+j*34;
       brush(57,j*12-59,x,y,26,18,fade(34,0,x,y,[d,j%2?d:m,m+'00']));brush(50,j*12-53,x,y,6,3,h)
     }
     if(horns)path([41,-64,122,-114,154,-161,141,-85,70,-24],h);
     path([0,-96,47,-84,104,-105,81,-41,96,6,118,34,90,35,98,63,66,45,64,87,35,125,0,125],fade(0,-118,0,139,[d+'00',m,h,m,d+'00']));
     path([0,-84,39,-73,83,-85,67,-42,87,17,38,-1,70,23,56,81,26,114,0,118],fade(0,-90,0,121,[d+'00',d,d+'36']));
     path([0,-74,51,-64,12,-59,7,-46,32,-40,6,-38,0,-12],m);
     path([0,10,36,-2,81,31,55,57,37,103,0,109],'#130e27');
     path([0,76,27,58,23,86,0,96],d);
     path([0,22,34,12,63,26,46,86,37,37,23,52,18,34,0,40],h);
     path([0,108,25,91,33,62,43,100,24,113,0,113],h);
     path([0,0,21,2,16,13,0,20],m);
     path([11,-11,33,-40,92,-65,58,-29,34,-25,19,-9],m);
     path([14,-7,40,-22,65,-21,31,-6],h);
     glow(42,-7,68,m+'9a',d+'00');c.translate(37,-14);gleam(P,65,-.3);c.restore()
   }
   c.restore()
 }
 function wings(P,t,span,compact=false){
   const [d,m,h]=P;
   for(let side of sides){
     c.save();c.scale(side*span,span);
     c.rotate(.18-.39*S(t*M));
     glow(157,-82,202,m+'73',d+'00');
     for(let j=0;j<13;j+=compact?3:1){
       const y=-174+j*24+21*S(7*t+j*.45),x=356-j*16+33*C(j*3);
       const z=j*5-55,a=-103+j*12,bend=135-j*18;
       c.beginPath();c.moveTo(1,22+j*3);
       c.bezierCurveTo(134,z,79,a,x,y);
       c.quadraticCurveTo(x*.73,y+57,x*.5,a+47);
       c.quadraticCurveTo(88,a+23,1,22+j*3);
       c.fillStyle=fade(5,0,x,y,[d+'30',d+'bc',m+'cc',h,m+'00']);c.fill();
       brush(9,z+57,x,y,bend*-.38,5,j%3?m:h);
       brush(7,z+59,x*.66,y*.65,bend*-.5,11,j%2?m:h);
       brush(71,z+21,x+39,y-13,-17,1.6,h);if(!compact&&j%2===0)glow(x-20,y+5,48,m+'51',m+'00')
     }
     c.restore()
   }
 }
 function star(P,r,n){
   c.save();
   for(let i=0;i<n;i++){
     c.rotate(T/n);const q=r*(i%2?.53:1);
     path([0,0,-9,q*.38,0,q,9,q*.38],P[1]);path([0,0,0,q,6,q*.33],P[2])
   }
   glow(0,0,r*.45,P[2],P[1]+'00');c.restore()
 }
 function bloom(P,t,n){
   const [d,m,h]=P;
   c.save();c.rotate(t*1.7);
   for(let i=0;i<n;i++){
     c.rotate(T/n);let r=135+27*C(t*8+i*2);
     c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-67,65,-29,r,0,r);
     c.bezierCurveTo(29,r,67,65,0,0);
     c.fillStyle=fade(0,0,0,r,[d+'00',d+'a3',m+'a3']);c.fill();
     c.lineWidth=1.4;c.strokeStyle=m;c.stroke();
     brush(0,0,0,r-10,12,4,h);brush(5,r+6,37,r+58,-22,19,m)
   }
   c.restore()
 }
 function saber(P,x,y,angle,size){
   const [d,m,h]=P;
   c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);
   path([-97,-4,-42,-5,-26,-23,-22,-9,62,-8,103,0,62,8,-22,9,-26,23,-42,5,-97,4],m);
   path([-90,0,-30,0,-26,-14,-21,0,103,0,58,6,-23,7,-26,17,-30,2],d);
   path([-22,0,58,-6,103,0],h);brush(-55,0,-291,0,3,6,fade(-280,0,-55,0,[d+'00',m]));
   c.restore()
 }
 function herald(u,P){
   const id=u.id,k=u.kind,t=cap(u.t/(u.len||.55)),v=1-(1-t)**3;
   const [d,m,h]=P;
   c.save();c.scale(u.face,1);
   // Leave the snow and the scenery visible through the denser emblems.
   const solid=[3,7,12,13,20,24,28,32,37,38,45].includes(id);
   c.globalAlpha*=Math.min(.84,t*6,(1-t)*4)*(solid?.79:.91);
   // Keep the emblem behind the shoulder even when backed against a wall.
   const room=u.face===1?u.x:1440-u.x;
   const margin=cap((room-150)/240);
   const size=(.72+.31*v)*(.73+.27*margin);
   c.translate(-151-63*v+75*(1-margin),-188-16*v-34*(1-margin));c.scale(size,size);
   if([0,2,29,43].includes(id)){
     if(id===2||id===43){
       for(let j=0;j<3;j++)bolt(-196,-156+j*117,146,51-j*40,11,81,P,Math.floor(t*12)+j*31)
     }
     if(id===29){
       c.scale(.67,.67);
       for(let s of sides){c.save();c.translate(0,s*105);dragon(s===1?P:hue[4],t);c.restore()}
     }else{
       if(id===0){c.save();c.rotate(-t);slash(154,1,4.7,25,m);slash(157,1,4.67,6,h);c.restore()}
       if(id===2){c.translate(-19,-9);c.rotate(-.21)}
       dragon(P,t)
     }
   }else if([3,28,45].includes(id)){
     for(let j=0;j<3;j++){
       const a=t+j*.34,r=129+((a%1)*87);
       slash(r,.18+a,4.8,6,m+'b0',8);slash(r+2,.34+a,2.9,2,h)
     }
     if(id===28)c.rotate(-.22);
     tiger(P,t,id===45)
   }else if([36,9,26,46,44].includes(id)){
     c.translate(230-65*(1-margin),51);wings(P,t,id===36?1.24:id===44?1:.87);
     if(id===36){
       c.rotate(-.3+t*.45);
       path([-7,139,31,-41,9,-35,24,-226,-43,5,-16,-2,-31,179],d);
       bolt(-7,154,26,-203,16,69,P,Math.floor(t*14))
     }
   }else if([20,37].includes(id)){
     bloom(P,t,id===20?9:6);
     if(id===37){c.rotate(t*4);slash(166,.12,5.45,34,h)}
   }else if([7,13,24,32,12,38].includes(id)){
     const blood=id===12||id===38;
     const r=id===13?139:118;
     glow(0,0,209,m+'ee',d+'00');ellipse(0,0,r,r,'#080623b6',m,3);
     c.rotate(t*1.4-1.8);
     slash(r,.23,5.89,id===13?12:54,h);slash(r+7,.31,5.46,8,m);
     if(id===7||blood)star(P,blood?102:189,id===38?6:10);
     if(id===32)slash(r-21,-.8,4.8,37,m);
     if([13,24,32].includes(id)){
       for(let j=0;j<27;j++){
         const x=(R(j+id)-.5)*113,y=(R(j+6)-.5)*122;
         brush(x-1,y-4,x+1,y+4,0,2,h)
       }
       c.save();c.translate(-17,9);gleam(P,34+11*S(t*T),.24);c.restore()
     }
     for(let j=0;j<12;j++){
       c.rotate(T/12);brush(0,r-7,82,r+43,42,5,j%2?m:h)
     }
   }else if([1,39,41,25,31].includes(id)){
     c.translate(34,23);
     if(id===41||id===31){
       for(let j=0;j<4;j++)bolt(19+67*j,-263,-57+86*j,145,17,78,P,j*31+Math.floor(t*15))
     }
     if(id===25||id===31){
       for(let j=0;j<11;j++){
         let a=j*34-43;
         brush(a,151,a-46,-59-123*R(j),119*S(8*t+j),43,fade(0,144,0,-196,[h,m,d+'00']))
       }
     }else{
       seal(P,153,t*2);c.rotate(-3*t);
       if(id===1){
         for(let j=0;j<2;j++){
           c.rotate(M);c.fillStyle=j?h:d;c.beginPath();c.arc(0,0,91,0,M);
           c.arc(-45.5,0,45.5,M,0);c.arc(45.5,0,45.5,M,0,true);c.fill();
           ellipse(45.5,0,10,10,j?d:h)
         }
       }else star(P,125,id===41?6:14)
     }
   }else if([4,8,10,11,15,19,27,30,33,35,40,42].includes(id)){
     const water=[11,19,27,30,33,35].includes(id);
     c.translate(188,206/size+34*(1-margin));
     const n=5+(id%4)*2;
     for(let i=0;i<n;i++){
       const x=(i/(n-1)-.5)*648,r=(100+R(i+id)*155)*(.6+.4*S(t*M)),q=(R(i+11)-.5)*101;
       if(water){
         c.save();c.translate(x,-r*.37);c.rotate(-t*2+i*.29);
         glow(0,0,r*.81,m+'6d',d+'00');
         slash(r*.55,-3.1,5,48,m+'8c',9);slash(r*.55,-3.12,4.78,9,h,6);
         slash(r*.62,-3.24,3.52,4,m,19);
         for(let j=0;j<5;j++){
           c.rotate(.62);
           brush(0,-r*.55,25,-r*.64,-23,3.5,h)
         }
         c.restore()
       }else{
         glow(x+q,-r*.57,111,m+'70',d+'00');
         path([x-49,0,x+q,-r,x+54,0],fade(x,0,x,-r,[d+'00',d,m,h]));
         bolt(x+q,-r-41,x,12,11,46,P,i*7);
         brush(x+q,-r-58,x+39,-16,7,8,h);
         path([x+q,-r,x+7,-34,x+38,-59],m);brush(x-46,0,x+q,-r,0,4,h)
       }
     }
     if(id===4){c.translate(-185,-167);c.rotate(t);star(P,148,12)}
   }else{
     const n=3+(id%5);
     if(k==='counter'||id===22){seal(P,149,1.6*t);star(P,91,n*2)}else glow(0,0,176,m+'75',d+'00');
     for(let j=0;j<n;j++){
       const a=(j/(n-1)-.5)*1.84;
       saber(P,23+36*v-125*C(a),S(a)*193,-a*(k==='counter'?2:.65),.85+.29*S(M*t))
     }
   }
   // Distant motes drift up in the wake of the apparition.
   for(let j=0;j<28;j++){
     const a=R(j+id)*T,x=(118+117*R(j))*C(a),y=(125+60*R(j+10))*S(a)-t*54;
     brush(x,y,x+13*S(15*t+j),y-18,7,3.5,j%3?m:h);
     if(j%4===0)glow(x,y,19,m+'a6',d+'00')
   }
   c.restore()
 }
 function field(u){
   const P=pal(u.id),special=u.mode==='special',wind=u.mode==='windup',full=u.qi===100;
   if(!(special||wind||full||u.mode==='dash'))return;
   c.save();c.translate(u.x,base(u)-u.h);
   if(special)herald(u,P);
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
    case 'strike':if(f.isSkill)echo(f,P,t);swing(f,P,t);break;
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
