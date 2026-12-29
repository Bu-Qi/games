// Local weapon meshes. Origin sits inside the grip, the blade runs along +Y.
function equip3D(m,u,style,off=false){
 const {main,trim:g,metal,gem,dark}=style,id=u.id,kind=u.type;
 const bright='#f9ffff',steel='#a5bfd3',edge='#e2f4ff',iron='#596682',wrap='#502a27';
 const rod=(a,b,r,s,c,n=7)=>m.tube(a,b,r,s,c,n);
 const shaft=(a,b,r,s,c)=>rod([0,a,0],[0,b,0],r,s,c);
 const band=(h,r=6,c=g,w=3)=>shaft(h-w/2,h+w/2,r,r,c);
 const bead=(p,r,c)=>m.ball(p,[r,r,r],c,6,4);
 // Each row describes height, lateral offset, half width, spine thickness.
 function blade(rows,face=steel,rim=bright,spine=iron,x=0){
   let prev;
   for(let [y,z,w,t] of rows){
     let next=[[x,y,z-w],[x+t,y,z],[x,y,z+w],[x-t,y,z]];
     if(prev)for(let i=0;i<4;i++){
       let j=(i+1)%4;
       m.quad(prev[i],prev[j],next[j],next[i],[spine,rim,rim,face][i])
     }
     prev=next
   }
 }
 function grip(b=-22,h=17){
   shaft(b,h,4.7,4.7,wrap);
   band(b,6);band(h,6);band(0,4.9,main,24);
   shaft(b-8,b,1,6,g);bead([0,b-6,0],4,gem)
 }
 function staff(low=-95,high=110){
   shaft(low+12,high,4.1,4.6,dark);shaft(-30,26,4.8,4.8,wrap);
   for(let h of [low+12,low+18,-28,25,high-18,high-9])band(h,5.3);
   shaft(low,low+12,.2,6,g);shaft(high-7,high+4,5,9,g);
   bead([0,high+1,0],7.2,gem)
 }
 function plume(y,s=1){
   for(let j=-1;j<=1;j++){
     let a=[j*3,y,0],b=[j*5,y-15,-s*(11+j*5)],d=[j*7,y-(32-j*4),-s*(12+j*8)];
     rod(a,b,1.3,4,j===0?gem:main,4);rod(b,d,4,.3,j===0?gem:main,4)
   }
 }
 if(kind==='shield'&&off){
    // A convex, gilt octagonal shield with an enamel border and raised boss.
    const ring=(z,r)=>Array.from({length:10},(_,i)=>[34*r*Math.cos(i*Math.PI/5),48*r*Math.sin(i*Math.PI/5),z]);
    const rings=[ring(8,.88),ring(12,1),ring(18,.97),ring(19,.86),ring(26,.48),ring(30,.21)];
    for(let j=1;j<rings.length;j++)for(let i=0;i<10;i++){
      const k=(i+1)%10,L=rings[j-1],R=rings[j];
      m.quad(L[i],L[k],R[k],R[i],[dark,metal,g,g,i%2?metal:main,dark][j]);
      if(j===1)m.tri([0,7,0],L[k],L[i],dark);
      if(j===4){rod(L[i],R[i],1,2,g,4);bead(L[i],2.4,g)}
    }
    rod([0,24,0],[0,35,0],17,12,g,10);rod([0,35,0],[0,43,0],9,.3,gem);
    m.box([0,0,4],[8,22,10],wrap);return
 }
 if(kind==='fan'){
   grip(-18,13);
   let ink=id===13;
   for(let j=-5;j<=5;j++){
     let t=j*.18,z=Math.sin(t),y=Math.cos(t),len=101-Math.abs(j)*3;
     const point=(r,d,x)=>[x,10+y*r-z*d,z*r+y*d];
     let A=point(2,0,0),B=point(len*.67,-8,0),C=point(len,0,0),D=point(len*.67,8,0);
     for(let sign of [-1,1]){
       let mid=point(len*.6,0,4*sign);
       m.tri(A,B,mid,ink?'#483664':'#a2c6e8');m.tri(A,mid,D,ink?'#6951a0':'#e0effc');
       m.tri(B,C,mid,ink?'#30234a':'#e1f6ff');m.tri(mid,C,D,ink?'#9673c5':bright);
     }
     rod(A,point(len*.51,0,0),1.3,1,g,4);
     rod(point(len*.82,0,0),C,3,.2,ink?gem:metal,4)
   }
   bead([0,14,0],9,g);bead([5,14,0],5,gem);return
 }
 if(kind==='bow'){
   shaft(-16,16,4.9,4.9,wrap);
   for(let sign of [-1,1]){
     let pts=[[0,sign*13,0],[0,sign*33,4],[0,sign*51,-1],[0,sign*68,-20],[0,sign*81,-17]];
     for(let j=1;j<5;j++){
       rod(pts[j-1],pts[j],[0,6,5,4.3,3][j],[0,5.4,4.3,3,.2][j],j===1||j===4?g:metal);
       if(j<4)rod(pts[j-1].map((v,i)=>i===2?v+4:v),pts[j].map((v,i)=>i===2?v+4:v),1.8,1.1,g,5)
     }
     bead(pts[1],5.8,gem);band(sign*13,6);
     rod(pts[3],[0,0,-45],.78,.78,edge,4)
   }
   rod([0,0,-47],[0,0,56],1.5,1.5,g,5);rod([0,0,49],[0,0,66],5.7,.1,bright,4);return
 }
 if(kind==='claws'){
   grip(-14,15);m.box([0,13,0],[34,8,15],metal);
   for(let j=-1;j<=1;j++){
     bead([14*j,16,0],6,g);
     blade([[14,0,4,2],[34,4,7,3],[56,20,5,2],[76-Math.abs(j)*8,39,0,0]],steel,bright,gem,14*j)
   }return
 }
 if(kind==='nunchaku'||kind==='whip'){
   grip(-22,20);shaft(15,40,5,5,metal);band(38,6);band(29,5.5);
   let p=[0,39,0],long=kind==='whip';
   for(let j=1;j<= (long?11:4);j++){
     let q=long?[3*Math.sin(j),39+10*j,18*Math.sin(j*.62)]:[0,40+6*j,5*j];
     rod(p,q,long?4-j*.18:2.2,long?3.8-j*.2:2.2,j%2?g:main,6);bead(q,long?4-j*.17:3,metal);p=q
   }
   if(long)rod(p,[0,162,23],4,.2,gem);
   else{rod(p,[0,101,55],5,5,metal);rod([0,101,55],[0,108,61],6,6,g)}
   return
 }
 if(kind==='staff'){
   staff(-94,99);bead([0,133,0],15,gem);
   for(let s of [-1,1]){
     blade([[99,0,5,3],[122,20*s,6,5],[141,23*s,4,4],[158,14*s,0,0]],g,'#fff0a4',metal);
     rod([0,104,0],[0,124,0],3,6,g)
   }
   rod([0,146,0],[0,165,0],6,.1,g);return
 }
 if(kind==='axe'||kind==='hammer'){
   const ax=kind==='axe',h=ax?109:84;
   staff(ax?-65:-52,h-23);
   if(ax){
     shaft(84,130,7,7,metal);shaft(130,155,7,.2,g);
     for(let s of [-1,1]){
       let k=s<0?.68:1;
       let p=(x,y,z)=>[x,y,z*k*s];
       let rows=[[3,96,122,6],[24,87,128,9],[39,74,139,5],[48,88,129,1]];
       let prev;
       for(let [z,lo,hi,t] of rows){
         let ring=[p(t,lo,z),p(t,hi,z),p(-t,hi,z),p(-t,lo,z)];
         if(prev)for(let j=0;j<4;j++)m.quad(prev[j],prev[(j+1)%4],ring[(j+1)%4],ring[j],z===48?edge:j%2?g:z===24?metal:iron);
         prev=ring
       }
       m.quad(...prev,bright)
     }
     band(125,9);bead([7,108,0],6,gem)
   }else{
     rod([0,h,-30],[0,h,30],23,23,metal,8);
     for(let s of [-1,1]){
       let p=z=>[0,h,s*z];
       rod(p(15),p(19),24,24,g);rod(p(28),p(32),24,26,g);
       rod(p(32),p(40),26,22,steel);rod(p(40),p(42),18,17,dark);
       rod(p(42),p(46),12,9,g,6);bead([s*22,h,0],7,gem)
     }
     rod([0,h+20,0],[0,h+39,0],8,.1,g)
   }return
 }
 if(kind==='guandao'||kind==='ji'||kind==='dualJi'||kind==='spear'){
   let short=kind==='dualJi',h=short?51:kind==='guandao'?92:108;
   staff(short?-34:-95,h);
   if(kind==='guandao'){
     blade([[h,0,5,3],[110,5,13,6],[131,12,21,6],[149,21,15,4],[165,38,0,0]],metal,bright,id===0?'#125649':iron);
     for(let s of [-1,1])rod([s*5,103,4],[s*4,151,21],2,1,g,5);
     blade([[103,-4,3,3],[112,-12,6,4],[123,-22,0,0]],g,'#fff59a',g)
   }else if(kind==='spear'){
     if(id===3)blade([[108,0,4,3],[122,-6,7,5],[134,6,7,5],[149,-4,5,4],[165,4,0,0]]);
     else blade([[108,0,4,3],[124,0,10,5],[139,0,7,4],[165,0,0,0]],steel,bright,id===4?g:iron);
     if(id===43)blade([[134,0,3,3],[126,12,5,3],[110,22,0,0]],steel,bright,g);
     plume(107)
   }else{
     blade([[h,0,5,4],[h+27,0,8,5],[h+57,0,0,0]]);
     for(let sign of (short||id===14?[1]:[-1,1])){
       rod([0,h+12,0],[0,h+13,19*sign],4,3,g);
       blade([[h-13,12*sign,0,0],[h,19*sign,5,3],[h+11,22*sign,7,4],[h+24,19*sign,5,3],[h+36,12*sign,0,0]],edge,bright,steel)
     }
     bead([0,h+12,0],7,g)
   }
   return
 }
 grip();let h=kind==='dualSword'?off?84:97:111,curved=[17,28,30,34,38,46].includes(id);
 blade([[16,0,6,3],[30,0,9,4],[h-21,curved?7:0,curved?11:7,3],[h,curved?19:0,0,0]],steel,bright,id===39?g:iron);
 for(let s of [-1,1])rod([0,17,0],[0,23,s*20],5,1,g);
 bead([0,19,0],7,g);bead([4,19,0],5,gem);
 if([24,25,31,39].includes(id))plume(-19)
}
