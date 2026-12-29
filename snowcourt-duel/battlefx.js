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
 // A two-sided tapered brush stroke around an ellipse. Its leading edge is
 // solid; the tail splits into wet-ink ribbons and gold filaments.
 function slash(r,start,span,wide,col,wave=0){
   c.beginPath();
   const n=34;
   for(let j=0;j<=n;j++){
     let f=j/n,a=start+f*span,d=r+wave*S(f*13);
     c.lineTo(C(a)*d,S(a)*d)
   }
   for(let j=n-1;j>0;j--){
     let f=j/n,a=start+f*span;
     let d=r+wave*S(f*13)-wide*S(f*M)*(.48+.82*f);
     c.lineTo(C(a)*d,S(a)*d)
   }
   c.closePath();c.fillStyle=col;c.fill()
 }
 function crescent(P,r,a,b,width){
   let [dark,mid,hot]=P;
   slash(r+9,a-.09,b+.18,width*1.55,dark+'75',4);
   slash(r+2,a,b,width*1.05,mid+'b0',2);
   slash(r,a-.03,b,width*.68,fade(-r,-r,r,0,[dark+'36',dark+'dd',mid]));
   slash(r,a+.07,b-.06,width*.31,hot,1.7);
   slash(r-4,a+.15,b-.14,4,'#fff');
   slash(r+18,a+.28,b*.8,5,mid,2);
   slash(r+26,a-.14,b*.6,2,hot);
   slash(r-width*.91,a+.16,b*.87,5,mid);
   for(let i=0;i<19;i++){
     let f=R(i),A=a+b*f,d=r+12+R(i+7)*29;
     const x=C(A)*d,y=S(A)*d,l=24*R(52+i)+4;
     if(i%5===0){c.save();c.translate(x,y);gleam(P,19+R(i)*19,A);c.restore()}
     path([x,y,x+S(A)*l,y-C(A)*l,x+C(A)*4,y+S(A)*4],i%3?mid:hot)
   }
 }
 function gleam(P,r,roll=0){
   c.save();c.rotate(roll);glow(0,0,r*.76,P[1]+'c0',P[0]+'00');
   for(let i=0;i<4;i++){
     let l=r*(i%2?.4:1);
     path([0,-r*.06,l,0,0,r*.06],P[2]);c.rotate(M*.5)
   }
   glow(0,0,r*.24,'#ffffff','#ffffff00');c.restore()
 }
 function bolt(x,y,X,Y,n,amp,P,seed=0){
   let points=[x,y];
   for(let j=1;j<n;j++){
     const v=(R(seed+j)-.5)*amp;
     points.push(x+(X-x)*j/n+v,y+(Y-y)*j/n+v*.82)
   }
   points.push(X,Y);
   path(points,P[0]+'77',12);path(points,P[1],4);path(points,P[2],1.85)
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
 function spray(P,t,r,n,seed){
   const [dark,mid,hot]=P,travel=1-(1-t)**3;
   c.save();c.globalAlpha*=cap(1.32-t*1.35);
   for(let j=0;j<n;j++){
     let a=T*R(j+seed),dx=C(a),dy=S(a),d=(travel*.81+.19)*r*(.2+R(j+42)*.84),
       l=(7+R(j+4)*r*.28)*(1-t),W=(1+R(j+15)*3)*(1-t),
       x=d*dx,y=d*dy*.77+t*t*84;
     path([x,y,x-dx*l-dy*W,y-dy*l*.77+dx*W,x-dx*l*1.4,y-dy*l*1.06,
       x-dx*l+dy*W,y-dy*l*.77-dx*W],j%5===2?'#ffc856':j%2?mid:hot)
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
   const [dark,mid,hot]=P,reach=r*(.73+.39*t);
   c.save();c.rotate(-.085);
   c.translate(reach,0);
   for(let i=0;i<9;i++){
     let y=(i-4)*15,d=(.55+.9*R(i))*r;
     path([-d,y+7,-28,y*.6,-d,y-4],fade(-d,0,0,0,[dark+'00',mid+'c3',hot]))
   }
   for(let i=0;i<3;i++){
     let w=[47,29,9][i],l=reach*1.38;
     path([-l,-w, -80,-w*.48, -111,-w*1.16,24,0,-111,w*1.16,-80,w*.48,-l,w],
       fade(-l,0,0,0,[dark+'00',[dark+'9e',mid+'ab',hot][i],[mid,hot,'#fff'][i]]))
   }
   for(let d of [-170,-108]){
     c.save();c.translate(d-70*t,0);c.scale(.27,1);c.rotate(t*5);
     slash(56,t,5.4,7,mid);slash(68,t+M,4.6,5,hot);c.restore()
   }
   gleam(P,77,.24);c.restore()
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
       c.lineWidth=[24,10,4,2][i];c.strokeStyle=[P[0]+'69',P[1],P[2],P[1]][i];c.stroke()
     }
     c.rotate(-t*7);crescent(P,61,-2,4.8,20);c.restore();return
   }
   if(k==='launch'||k==='air'){
     c.translate(-14,0);c.scale(1,k==='launch'?-1:1);
     c.rotate(-.75+step*.89);c.scale(1,.92);
     crescent(P,r*.96,-.63,2.36,62);
     if(f.id===36)bolt(48,16,r-60,268,12,65,P,13)
   }else if(k==='crush'){
     c.translate(-15,22);c.rotate(step*.55-.25);
     crescent(P,r,-1.9,2.37,63);
     bolt(r-150,-280,r-38,95,16,76,P,f.id)
   }else if(k==='spin'){
     c.rotate(.06);c.scale(1,.34);
     crescent(P,r+60,step*T,4.7,74);slash(r+96,step*T+M,4.8,28,P[1])
   }else if(k==='drain'){
     c.rotate(-.6*step);c.scale(1,.67);crescent(P,r,-1.9,4,59);
     for(let i=0;i<4;i++){
       const x=r*(1-step);glow(x,(i-2)*41+S(8*t)*31,42,'#f7abff','#ff48af00')
     }
   }else{
     c.scale(1,f.sign);c.rotate(-.52+step*.67);
     c.scale(1,k==='cut'?.38:.63);
     crescent(P,r*(.93+.09*step),-1.91,3.67,k==='cut'?37:57);
     if(k==='flurry'||k==='counter'){
       c.rotate(.27);slash(r-17,-2,3.46,13,P[2]);slash(r+2,-2,3.5,9,P[1])
     }
   }
 }
 function impact(f,P,t){
   const [dark,mid,hot]=P,force=f.force,ult=force>1.7;
   const spread=1-(1-t)**3,r=(70+88*spread)*force;
   if(ult){
     c.save();c.rotate(-.58);c.scale(1,.51);
     crescent(P,360+t*105,-3,5.7,67);c.restore();
     for(let i=0;i<3;i++)bolt(i*145-195,-395,(i-1)*98,139,17,91,P,i*17)
   }
   if(t<.69){
     c.save();c.globalAlpha*=cap(1-t/.69);
     glow(0,0,r,dark+'c0',dark+'00');
     for(let i=0;i<10;i++){
       const s=R(i+f.id),a=(i+.46*s)*T/10+f.id*.66,
         n=(.72+s)*r*.71,w=11*force,x=C(a),y=S(a)*.77;
       path([-y*w,x*w,x*n,y*n,y*w,-x*w],i%2?mid:hot)
     }
     c.scale(1,.75);c.rotate(-.64);
     slash(r*.91,t*6,4.91,6,hot);slash(r*.83,t*6+M,4,9,mid);
     c.restore()
   }
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=cap(1-1.75*t);
   gleam(P,r*1.14,-.31);
   c.restore();
   spray(P,t,249*force,Math.ceil(force*29),f.id+6)
 }
 function projectile(o){
   const P=pal(o.owner.id),[dark,mid,hot]=P;
   const k=o.kind,fire=k==='fire',arrow=k==='bolt'||k==='spread',t=tick*12;
   c.save();c.translate(o.x,base(o)-131);c.scale(o.dir,1);
   c.rotate(Math.atan2(o.vy||0,o.speed));
   let width=arrow?11:fire?37:28;
   glow(0,0,width*1.96+38,mid+'f0',dark+'00');
   const length=k==='bolt'?244:192;
   // The wake flutters independently of the head. Fragments shed outwards
   // and slow down in the slipstream while a colored reflection follows below.
   c.save();c.rotate(-Math.atan2(o.vy||0,o.speed));
   c.translate(0,131);c.scale(1,.17);c.globalCompositeOperation='lighter';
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
       path([x,y+6,x-d*l,y+4,x-d*l*1.22,y-5,x,y-3],fade(x,y,x-d*l,y,[P[1]+'bf',P[0]+'00']))
     }
   }
   if(wind||special||full){
     const burst=wind||special;
     let p=burst?cap(u.t/.16):.48,rad=burst?118+p*87:122;
     c.globalAlpha=burst?.9:.49;
     c.save();c.scale(1,.24);glow(0,0,rad*1.25,P[1],P[0]+'00');
     seal(P,rad,tick*1.52);c.restore();
     if(wind||special&&['orb','bolt','fire','spread'].includes(u.kind)){
       c.save();c.translate(-u.face*47,-146);c.scale(.74,1);
       glow(0,0,221,P[0]+'c6',P[0]+'00');seal(P,rad*.94,-tick*2);c.restore()
     }
     if(burst){
       for(let j=0;j<16;j++){
         let f=(R(j)+tick*(1+R(j+4)))%1,x=(R(j+3)-.5)*257,y=f*372;
         path([x-4,-y+93,x,-y,x+4,-y+97],fade(0,-y,0,-y+93,[P[1],P[0]+'00']))
       }
     }
   }
   c.restore()
 }
 function shield(u){
   let P=u.mode==='block'?hue[7]:pal(u.id);
   c.save();c.translate(u.x+u.face*91,base(u)-138);c.scale(u.face*.44,1);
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
