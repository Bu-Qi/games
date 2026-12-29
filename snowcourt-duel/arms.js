// Arms are built in grip space. Y follows the handle and the cutting edge opens toward +Z.
function equip3D(m,u,s,off=false){
 const {id,type:k}=u,{main,metal,gem}=s,has=(...ids)=>ids.includes(id);
 const gold='#efad46',glint='#ffea99',copper='#96501f',white='#f3ffff',ice='#b9e7ff',blue='#6492b4',deep='#284561',iron='#33364a',black='#1c1b29';
 const silver=has(2,13,18,20,23,32,44),g=silver?'#c2d9ec':gold,l=silver?white:glint,b=silver?'#6178a1':copper;
 const accent=has(2,3,4,10,26,28,32,33,36,38,42)?'#ec2133':has(14,17,18,21,29,44)?'#4279d7':main;
 const strand=has(2,4,3,36,10)?'#ff7340':gem;
 const sides=[-1,1],pi=Math.PI,sn=Math.sin,cs=Math.cos;
 const rod=(p,q,r,R,c,n=6)=>m.tube(p,q,r,R,c,n);
 const shaft=(y,Y,r,R,c,n)=>rod([0,y,0],[0,Y,0],r,R,c,n);
 const lathe=(rows,c,n=8)=>m.lathe([0,0,0],rows.map(([y,r])=>[y,r,r]),c,n);
 const ring=(h,r,c=g,d=3)=>shaft(h-d*.5,h+d*.5,r,r,c);
 // A ribbon with diamond section and a tapering ridge. Controls are X,Y,Z,half width.
 function fold(points,c,d=c,thickness=.42){
   let prev;
   for(let j=0;j<points.length;j++){
     let [x,y,z,r]=points[j],a=points[Math.max(0,j-1)],q=points[Math.min(points.length-1,j+1)];
     let dy=q[1]-a[1],dz=q[2]-a[2],h=r/(Math.hypot(dy,dz)||1);
     let next=[[x,y+dz*h,z-dy*h],[x+thickness*r,y,z],[x,y-dz*h,z+dy*h],[x-thickness*r,y,z]];
     if(prev)for(let i=0;i<4;i++)m.quad(prev[i],prev[(i+1)%4],next[(i+1)%4],next[i],i===0||i===3?c:d);
     prev=next
   }
 }
 // Section rows are axial position, ridge Z, spine Z, edge Z, thickness.
 function steel(rows,colors=[deep,blue,ice,white],px=0){
   for(let sign of sides){
     let prev;
     for(let [y,z,back,front,t] of rows){
       let x=t*sign;
       let next=[[px,y,back],[px+x*.57,y,back*.77+z*.23],[px+x,y,z],[px+x*.48,y,front*.68+z*.32],[px,y,front]];
       if(prev)for(let i=0;i<4;i++)m.quad(prev[i],prev[i+1],next[i+1],next[i],colors[i]);
       prev=next
     }
   }
 }
 function gemCut(x,y,z,w,h,c=gem,trim=l){
   const v=(x,w,h)=>[[x,y+h,z],[x,y,z+w],[x,y-h,z],[x,y,z-w]];
   let a=v(x,w,h),a2=v(x*1.09,w*.63,h*.66),peak=[x+Math.sign(x)*w*.48,y+h*.16,z-w*.17];
   for(let i=0;i<4;i++){
     const j=(i+1)%4;
     m.quad(a[i],a[j],a2[j],a2[i],i===0||i===3?trim:b);
     m.tri(a2[i],a2[j],peak,i===3?white:c)
   }
 }
 function tuft(y,scale=1,col=accent,hi=strand){
   // Silk is bound at the collar, fans out into separate locks, then curls.
   const thread=col==='#ec2133'||col==='#cc0f25'?'#ff7771':hi;
   for(let i=-7;i<=7;i++){
     let j=i+7;
     const phase=sn(2.05*j),long=41+10*cs(.33*j)+j*.61;
     const shape=[];
     for(let d=0;d<=7;d++){
       let t=d/7,f=sn(t*pi);
       const x=i*(.65+1.1*t)+1.7*f*phase;
       const z=-(2+12.5*t+9.5*f+j*(.16+.38*t))+t*7*sn(7*t+phase*.72)+phase*(2+5*t);
       shape.push([x*scale,y-long*t*scale,z*scale,(.93+.95*f)*(1-t**4)*scale])
     }
     fold(shape,i%5===0?thread:i<0&&col==='#ec2133'?'#a6142c':col,j%4===0?hi:col,.43)
   }
   ring(y,6.1*scale,b,3.9);ring(y+1.7,6.28*scale,l,1.25)
 }
 function handle(low,top,col=metal){
   // Joined shell, bronze ferrules, socket, ridged grip and a faceted counterweight.
   lathe([[low,0],[low+12,6.1],[low+17,3.35],[top,3.65]],col,8);
   lathe([[low+9,5.4],[low+13,6.8],[low+20,5],[low+26,4.5]],g);
   ring(low+14,6.9,l,1.6);
   shaft(-25,21,4.25,4.25,black);ring(0,4.47,'#632525',32);
   for(let i of sides)for(let h of [-18,-11,-4,3,10]){
     m.quad([i*2,h-2,-4.25],[i*4.63,h,0],[i*4.63,h+2,0],[i*2,h,-4.25],'#bd7141');
     m.quad([i*4.63,h,0],[i*2,h+2,4.25],[i*2,h+4,4.25],[i*4.63,h+2,0],'#7e4933')
   }
   for(let h of [-25,21,top-22,top-16])ring(h,4.8,g,2.5);
   // Clear cylindrical landing for the guide hand. Leave room for its slide.
   if(top>112){
     shaft(40,83,3.94,3.96,has(2,44)?'#536587':black);
     for(let h of [39,43,80,84])ring(h,4.25,h===39||h===84?g:b,1.65);
   }
   if(top>65){
     ring(top-42,5,g,2);
     // Raised sleeves protect the lacquer where the shaft meets either ferrule.
     for(let e of sides){
       let lo=e===1?top-21:low+23;
       const h=q=>lo-q*e;
       fold([[4.1*e,h(0),0,3],[3.66*e,h(9),0,2],[3.37*e,h(20),0,0]],b,l);
       fold([[-4.1*e,h(0),0,3],[-3.66*e,h(9),0,2],[-3.37*e,h(20),0,0]],b,l)
     }
     shaft(top-13,top,5.5,8,b);
     ring(top-8,7.3,l,2)
   }
 }
 function grip(high=19){
   shaft(-24,high,4.3,4.7,black);
   ring(0,4.9,main,25);
   for(let h of [-17,-13,13,high])ring(h,5.6,g,2.5);
   lathe([[-33,.1],[-26,7],[-20,6],[-19,4]],g,7);
   ring(-25,7.3,gem)
 }
 // Gilt dragon or tiger socket with cheek ridges, swept horns and inlaid eyes.
 function mask(h,scale=1,crest=main,tiger=false){
   let p=(x,y,z,r)=>[x*scale,h+y*scale,z*scale,r*scale];
   lathe([[-12,5],[-5,9],[3,11],[12,6]].map(([a,r])=>[h+a*scale,r*scale]),crest,9);
   for(let sign of sides){
     let a=(x,y,z,r)=>p(sign*x,y,z,r);
     fold([a(7,-7,0,1),a(8,0,3,9),a(7,7,8,6),a(5,12,13,3),a(5,13,18,0)],g,b,.62);
     fold([a(7,-6,-2,2),a(9,3,-6,5),a(7,9,-12,3),a(2,16,tiger?-12:-25,0)],g,l,.58);
     fold([a(10,1,-1,2),a(9,7,-8,3),a(7,16,-11,1.8),a(4,21,-10,0)],b,l);
     fold([a(10,-2,0,0),a(10,3,-6,2),a(6,2,-14,2),a(2,7,-21,0)],b,g);
     fold([a(10,4,1,0),a(12,7,5,2),a(11,7,13,0)],l,g);
     gemCut(12*scale*sign,h+2*scale,5*scale,4.4*scale,3.2*scale,gem);
     fold([a(8,-6,5,2),a(9,-1,11,3),a(5,1,17,2),a(3,7,20,0)],b,g);
   }
   ring(h-10*scale,7.7*scale,l,2.5)
 }
 // The shaft is made to length, so the wrist and the guide hand stay put.
 // All measurements below are local and the socket is the start of the head.
 if(k==='guandao'){
   // socket, heel, blade length, sweep, belly, enamel
   const [h,heel,len,tilt,wide,core]=({
     0:[112,124,103,1,.94,'#056651'],8:[117,116,90,.63,.86,'#991527'],
     10:[106,120,107,.38,.78,'#295157'],32:[118,112,92,1.06,.64,'#477798'],
     42:[110,122,94,.55,1.1,'#ae6223']
   })[id];
   const jade=id===0,swift=id===32;
   handle(-heel,h+2,jade?'#064d4b':id===42?'#492829':iron);
   const Y=v=>h+len*v/100;
   // The long silver bevel is cut separately from the lacquered fuller.
   const rows=[[-6,0,-4,5,3],[8,-1,-6,9,4],[21,-2,-9,15,5],[37,-1,-11,22,5.5],
     [53,2,-11,28,5.5],[65,7,-6,32,5],[77,14,3,34,4],[88,23,17,36,2.6],[100,38,38,38,0]];
   steel(rows.map(([y,z,a,d,t])=>[Y(y),tilt*z,tilt*z+(a-z)*wide,tilt*z+(d-z)*wide,t]),[id===42?gold:l,core,swift?'#91bad7':'#81abcd',white]);
   if(jade||id===8){
     for(let n=0;n<(jade?1:3);n++){
       const y=Y(18+n*10),d=jade?1:.58;
       steel([[y,-6,-6,-6,0],[y+5*d,-11,-17,-6,3],[y+12*d,-17,-22,-9,3],[y+18*d,-19,-23,-15,2],[y+28*d,-19,-19,-19,0]],[l,g,core,ice]);
     }
   }
   for(let sign of sides){
     const a=(x,y,z,r)=>[x*sign,Y(y),z*tilt,r];
     fold([a(4,4,0,0),a(5.7,28,-1,1.2),a(5.8,50,2,1.5),a(4.7,69,10,1),a(2,90,26,0)],b,l);
     if(jade||id===42){
       fold([a(5.6,19,0,.3),a(5.65,29,4,2),a(5,35,12,2),a(4,45,15,0)],core,g);
       fold([a(5.65,35,0,.4),a(5.7,42,-5,2.4),a(5.65,53,-3,1.5),a(5,64,7,0)],g,l);
       if(jade)for(let j=0;j<4;j++)fold([a(5.4,46+j*6,3+j*2,1),a(5.2-j*.3,49+j*6,10+j*2,1.5),a(4-j*.3,55+j*6,14+j*2,0)],core,l);
     }
     if(id===10)fold([a(7,0,0,3),a(7,8,-15,4),a(5,19,-21,2),a(2,32,-21,0)],main,l);
     if(id===42)for(let j=0;j<3;j++){
       const cy=26+j*10;
       for(let q=0;q<8;q++){
         const loop=t=>a(1,cy+4.3*cs(t*pi/4),(-15+5.8*sn(t*pi/4))/tilt,1).slice(0,3);
         rod(loop(q),loop(q+1),1.25,1.25,g,4)
       }
     }
     gemCut(sign*5.7,Y(26),-1,2.75,5.5)
   }
   if(!swift)tuft(h-12,id===10?.62:.74,jade?'#b11a22':accent,jade?'#ff5734':gem);
   mask(h,jade?1:.82,core);return
 }
 if(k==='spear'){
   // socket, heel, point length, blade half-width, enamel
   const [h,heel,len,w,core]=({
     2:[148,123,74,8.4,'#3073a3'],3:[137,126,88,8,'#612326'],
     4:[144,120,69,10,'#d58b1a'],7:[144,118,70,9,'#08766b'],
     21:[155,123,62,6.7,'#152b40'],27:[139,121,76,12,'#991b24'],
     43:[148,119,66,9.7,'#392443'],44:[152,121,69,7,'#a1c8de'],
     47:[150,122,67,8,'#a05527']
   })[id];
   const snake=id===3,gilt=id===4,pale=id===2||id===44;
   handle(-heel,h,pale?'#91b4d0':gilt?'#af672b':id===7?'#134d4d':'#392429');
   if(snake){
     const flank=[[0,0,4],[10,2,7],[19,7,8],[25,8,7],[31,5,6.8],[40,-5,6.6],[46,-8,6.4],[52,-7,6],[62,4,5],[69,7,4],[76,6,3],[88,-3,0]];
     steel(flank.map(([y,z,r])=>[h+y,z,z-r,z+r,r*.55]),[white,core,blue,white]);
     for(let e of sides)fold(flank.map(([y,z,r])=>[e*r*.58,h+y,z,r*.16]),gold,accent)
   }else{
     const profile=id===2?[[0,.41],[.14,.65],[.28,1],[.41,.89],[.65,.51],[1,0]]:
       id===27?[[0,.42],[.23,.54],[.18,1],[.38,.88],[.66,.39],[1,0]]:
       id===47?[[0,.52],[.29,.55],[.36,1],[.83,.57],[1,0]]:
       [[0,.5],[.22,1],[.4,.82],[.7,.39],[1,0]];
     const rows=profile.map(([u,r])=>{
       const z=id===47?u*u*14:0;
       return [h+len*u,z,z-w*r,z+w*r,Math.min(4.1,r*6)]
     });
     steel(rows,[white,core,gilt?glint:ice,white]);
     for(let a of sides){
       const p=(y,z,r,x=0)=>[x,h+y,a*z,r];
       fold(rows.map(([y,z,lo,hi,t])=>[a*t*1.07,y,z,t*.25]),g,l);
       if(id===43||id===27||id===7){
         const hook=id===43?[-13,19]:id===27?[2,24]:[36,15];
         fold([p(4,2,3),p(11,12,4.2),p(16,17,2.5),p(...hook,0)],id===7?l:ice,core,.78)
       }else if(id===2){
         // Silver wings grow out of the ferrule, leaving the leaf point clear.
         fold([p(2,3,3),p(9,9,2.5),p(18,12,1.45),p(28,12,0)],blue,white,.78);
         gemCut(5.1*a,h+12,0,3.5,7,'#2cbcff')
       }else if(id===4){
         fold([p(-3,3,3),p(4,14,3),p(18,18,2),p(26,16,0)],b,l,.73)
       }else if(id===44){
         fold([p(-2,3,3),p(3,11,3),p(12,16,0)],blue,l)
       }
     }
   }
   tuft(h-10,has(2,3,4,27)?.94:.68,id===44?'#f7fcff':accent);
   if(has(2,3,4,7,27,43))mask(h,gilt?.95:id===2?.63:.77,core,gilt);
   else {ring(h,6.8,g,11);for(let a of sides)gemCut(a*7,h,0,4.6,8)}
   return
 }
 if(k==='ji'||k==='dualJi'){
   const short=k==='dualJi',double=id===36,core=double?'#a70e25':id===29?'#1d537a':iron;
   const h=short?(id===16?72:77):double?148:143,r=double?.8:id===14?.95:id===16?.76:.61;
   handle(short?-43:-122,h-9,double?'#6e1524':iron);
   steel([[h-26,0,-4,4,3],[h-5,0,-7,7,4],[h+12,0,-7,7,4],[h+24,0,-5,5,3],[h+(short?42:double?74:65),0,0,0,0]],[white,core,ice,white]);
   for(let sign of double?sides:[off?-1:1]){
     const p=z=>sign*z*r;
     for(let step of [-8,6]){
       rod([0,h+step,0],[0,h+step+2,p(28)],2.2,1.6,g);
       rod([0,h+step,0],[0,h+step+2,p(26)],1.7,1,l)
     }
     const shape=has(14,29)?[[-57,9,9,9,0],[-37,22,17,26,3],[-17,29,24,36,4],[0,30,22,38,5],[15,26,20,32,4],[25,22,20,27,3],[36,16,16,16,0]]:
       [[-40,11,11,11,0],[-27,19,17,22,3],[-15,26,22,31,4],[0,28,21,35,4],[17,26,22,31,4],[30,20,18,24,3],[46,8,8,8,0]];
     const y=v=>h+v*(short?.64:1);
     steel(shape.map(([a,z,lo,hi,t])=>[y(a),p(z),p(lo),p(hi),t]),[g,core,blue,white]);
     for(let a of sides){
       fold(shape.map(([v,z,lo,hi,t])=>[a*t*1.07,y(v),p(z),t*.22]),l,g);
       gemCut(4.3*a,h,p(28),3,6,gem)
     }
     if(id===16)fold([[0,h-14,0,2],[0,h-18,-p(18),5],[0,h-27,-p(32),0]],blue,white,.87);
   }
   for(let a of sides){
     fold([[a*4,h-17,0,0],[a*5,h,0,2],[a*4,h+13,0,1.35],[a*2,h+40,0,0]],g,l);
     gemCut(a*5,h,0,5.6,10,gem)
   }
   mask(h-22,short?.57:.71,core);
   if(!short)tuft(h-37,.83,double?'#cc0f25':accent);
   return
 }
 if(k==='fan'){
   const night=id===13;
   grip(14);
   for(let j=-5;j<=5;j++){
     const angle=j*(night?.176:.196),cy=cs(angle),cz=sn(angle);
     const len=night?98+Math.abs(j)*1.6-(j%2?15:0):105-Math.abs(j)*5,offset=-Math.abs(j)*1.12;
     const p=(d,z,x=0)=>[x+offset*d/len,d*cy-z*cz+11,d*cz+z*cy];
     const outline=[[0,0],[32,7],[52,10],[68,11.5],[73,8],[75,11],[84,10],[93,8],[100,4],[111,0]];
     for(let side of sides){
       let prev;
       for(let [height,span] of outline){
         let D=len*height/111,Z=(side*span)+(height/111)**2*j*1.2;
         let shaftZ=(height/111)**2*j*1.2,depth=Math.min(span*.4,3);
         let next=[p(D,shaftZ,depth),p(D,Z,0),p(D,shaftZ,-depth)];
         let light=night?(side===-1?'#6b54a3':'#353259'):(side===-1?'#effaff':'#abcee1');
         if(height>=84)light=night?(height===111?gem:'#9c82cd'):(height===111?white:'#e2f9fc');
         if(prev)for(let i=0;i<2;i++)m.quad(prev[i],prev[i+1],next[i+1],next[i],light);
         prev=next
       }
       const q=(f,d,r)=>[...p(len*f,f*f*j*1.2,d*side),r];
       fold([q(0,0,1.5),q(.34,3.5,1.3),q(.87,3.6,0)],night?'#d4b8fc':'#ffffff',night?'#b674d6':'#bb9d5c')
     }
     rod(p(0,0),p(len*.38,0),1.8,.75,night?'#272247':g,4)
   }
   lathe([[9,5],[16,11],[22,7],[28,0]],g);
   for(let a of sides){
     for(let i of sides)fold([[a*7,14,0,1],[a*8,21,i*11,4],[a*6,23,i*22,3.5],[a*8,31,i*28,0]],g,l);
     gemCut(a*11,19,0,8,13,gem)
   }
   tuft(-27,.6,night?'#8852ba':'#51afc2');return
 }
 if(k==='bow'){
   const wing=id===26,trim=wing?gold:id===5?'#e7c168':'#9bbcd5';
   shaft(-17,17,4.4,4.4,'#442727');
   for(let sign of sides){
     const p=(x,y,z,w)=>[x,sign*y,z,w];
     const bow=wing?[[10,0,4],[27,7,5.6],[42,9,5],[56,4,4.7],[70,-5,3.7],[81,-17,2.9],[99,-22,2.2],[113,-9,0]]:
       id===18?[[10,0,4],[27,7,5],[42,9,5],[56,4,4],[70,-5,3.5],[85,-20,2.8],[97,-26,2],[104,-33,0]]:
       [[10,0,5],[27,8,7],[42,9,6],[56,4,5.6],[70,-5,4.2],[94,-24,3.2],[114,-27,2.5],[126,-18,0]];
     fold(bow.map(([y,z,r])=>p(0,y,z,r)),id===5?iron:main,trim,.92);
     for(let side of sides){
       fold(bow.map(([y,z,r])=>p(side*r*.88,y,z,r*.23)),g,l);
       gemCut(side*6.7,sign*36,8,6.5,10);
       fold([p(5*side,44,11,0),p(6*side,57,3,2.2),p(5*side,67,-4,1.6),p(3*side,79,-15,0)],l,gem);
     }
     if(id!==18)fold([p(0,21,7,3),p(0,29,14,5),p(0,44,16,3),p(0,56,24,0)],b,trim,.97);
     if(id!==18)fold([p(0,70,-5,2),p(0,74,-9,4.2),p(0,76,-15,3),p(0,80,-23,0)],b,trim);
     if(wing)for(let j=0;j<3;j++){
       fold([p(0,29+j*8,12,3),p(0,42+j*8,19-j*3,6-j),p(0,56+j*9,28-j*7,0)],j%2?main:accent,l,.7)
     }
     else fold([p(0,27,1,3),p(0,36,-5,4),p(0,53,-8,0)],b,l);
     ring(sign*13,6,trim,5);
     const [ny,nz]=bow[bow.length-2];
     rod([0,sign*ny,nz],[0,0,-59],.68,.68,white,4);
     m.ball([0,sign*ny,nz],[3,3,3],trim,6,4);
     if(id===5)for(let a of sides)fold([p(a*3,65,-2,1),p(a*4,79,-5,3),p(a*3,91,-9,2.2),p(0,105,-6,0)],b,l);
     fold([[4,sign*1,-42,1],[4,sign*6,-54,4],[4,sign*8,-63,0]],accent,g)
   }
   rod([4,0,-62],[4,0,56],1.9,1.7,id===5?g:ice,5);
   for(let sign of sides)fold([[4,0,47,2],[4,sign*7,42,1],[4,0,70,0]],blue,white,.8);
   rod([4,0,43],[4,0,70],5,.1,white);return
 }
 if(k==='axe'){
   const tiger=id===40,core=tiger?'#a22d17':'#295478';
   handle(-88,125,iron);shaft(108,148,6.2,4,b);
   steel([[135,0,-4,4,4],[148,0,-10,10,6],[176,0,0,0,0]],[white,g,blue,white]);
   for(let sign of sides){
     if(!tiger&&sign<0){
       steel([[100,-12,-19,-5,3],[109,-23,-46,-5,6],[119,-12,-23,-5,3],[134,-26,-26,-26,0]],[white,g,core,ice]);
       continue
     }
     const sweep=tiger?.77:.92;
     const p=(x,y,z)=>[x,111+(y-111)*sweep,z*sign*sweep];
     let prev;
     for(let [z,base,tip,t] of [[0,94,128,10],[17,88,130,11],[31,79,136,9],[43,68,145,7],[49,61,151,2],[55,73,141,1],[62,97,125,.1],[63,111,111,0]]){
       let next=[p(t,base,z),p(t,tip,z),p(-t,tip,z),p(-t,base,z)];
       if(prev)for(let j=0;j<4;j++)m.quad(prev[j],prev[(j+1)%4],next[(j+1)%4],next[j],j%2?g:z<31?core:z<44?metal:z<49?g:z<55?blue:z<62?ice:white);
       prev=next
     }
     for(let a of sides){
       let q=(x,y,z,r)=>[...p(a*x,y,z),r];
       fold([q(10,116,5,2),q(12,120,22,4),q(10,114,32,3),q(8,133,42,0)],g,l);
       fold([q(10,98,0,1),q(12,92,18,4),q(9,106,33,3),q(7,80,44,0)],g,b);
       gemCut(12*a,107,sign*17*sweep,7,12)
     }
   }
   mask(96,.89,core,true);tuft(83,.63,accent);return
 }
 if(k==='hammer'){
   const small=id===11,wild=id===45,body=small?'#367774':id===33?'#375473':iron;
   const h=small?129:wild?107:id===33?123:115,L=small?.63:wild?.91:id===33?.68:.82;
   handle(small?-65:-77,h-9,iron);
   function cap(z,Z,r,R,c){rod([0,h,z*L],[0,h,Z*L],r*L,R*L,c,id===15?6:id===33?8:9)}
   cap(-30,30,25,25,body);
   if(small){
     m.ball([0,h,0],[22,22,23],body,10,7);
     ring(h-16,15,l,2.5)
   }
   for(let a of sides){
     if(a<0&&id===33){
       cap(-26,-39,23,14,g);cap(-39,-71,14,0,ice);continue
     }
     cap(a*12,a*17,26,28,g);cap(a*16,a*27,28,31,metal);
     cap(a*24,a*31,31,32,g);cap(a*30,a*39,33,28,blue);cap(a*39,a*40,28,26,l);cap(a*40,a*43,22,22,body);cap(a*43,a*49,15,9,g);
     gemCut(a*25*L,h,0,11*L,19*L);
     for(let j=0;j<(id===15?0:8);j++){
       let T=j*pi/4,x=sn(T)*L,y=cs(T)*L;
       let p=(d,z)=>[x*d,h+y*d,a*z*L];
       rod(p(27,27),p(wild?44:36,wild?34:31),3.8*L,small||wild?.2:2,wild?ice:l,4)
     }
   }
   shaft(h+21*L,h+32*L,10,6,g);shaft(h+31*L,h+(small?54:46)*L,7,.1,small?gem:white);tuft(h-32,.58);return
 }
 if(k==='staff'){
   const bird=id===9,center=138;
   handle(bird?-121:-127,108,metal);
   for(let side of sides){
     const p=(x,y,z,r)=>[x,y,z*side,r];
     fold([p(0,92,0,3),p(0,114,18,7),p(0,132,27,6),p(0,152,24,5),p(0,166,14,0)],g,l,.84);
     if(bird){
       for(let j=0;j<3;j++)fold([p(0,112+j*8,15+j*4,4),p(0,130+j*4,36+j*3,5.5-j),p(0,168-j*18,38+j*6,0)],j===1?main:accent,j===1?gem:l)
     }else{
       fold([p(0,112,12,4),p(0,116,35,3),p(0,145,37,4),p(0,166,30,0)],main,g);
       fold([p(0,132,36,2),p(0,116,44,3),p(0,76,41,0)],accent,l);
       for(let x of sides)gemCut(6*x,132,26*side,5,10)
     }
     fold([p(0,146,23,4),p(0,158,11,3),p(0,161,0,3)],g,l)
   }
   shaft(103,120,10,1,g);shaft(156,181,8,0,g);
   m.ball([0,center,0],[15,17,15],gem,12,7);
   m.ball([-7,center+8,-8],[5,5,5],white,6,4);tuft(87,.94);return
 }
 if(k==='shield'&&off){
   const rim=[[-26,53],[0,60],[26,53],[39,35],[37,-18],[23,-46],[0,-61],[-23,-46],[-37,-18],[-39,35]];
   let prev;
   for(let [z,r,c] of [[5,.05,black],[8,.93,iron],[13,1,blue],[17,.95,l],[18,.85,g],[17,.81,deep],[23,.63,metal],[24,.59,g],[21,.54,iron],[28,.35,main],[34,.24,g],[37,0,black]]){
     let next=rim.map(([x,y])=>[x*r,y*r,z-.0018*x*x]);
     if(prev)for(let i=0;i<next.length;i++){
       const j=(i+1)%next.length;
       m.quad(prev[i],prev[j],next[j],next[i],c);
       if(z===17&&r>.9)m.ball(next[i],[3.2,3.2,3.2],l,6,4)
     }
     prev=next
   }
   for(let sign of sides){
     let a=(x,y,z,r)=>[x*sign,y,z,r];
     fold([a(0,-45,29,0),a(11,-17,29,6),a(21,3,25,4),a(25,37,25,0)],g,l,1.2);
     rod([sign*30,25,20],[0,-11,34],2.3,2,g);
     rod([sign*22,41,20],[0,11,35],3,6,l)
   }
   rod([0,0,34],[0,0,44],11,4,gem,8);m.box([0,0,4],[8,22,10],black);return
 }
 if(k==='claws'){
   grip(14);m.box([0,14,0],[40,10,14],metal);
   for(let j=-1;j<=1;j++){
     let r=1-Math.abs(j)*.12;
     steel([[15,1,-5,8,4],[30,3,-5,13,6],[47,8,1,16,4],[77*r,20,16,25,3],[93*r,39,39,39,0]],[white,'#8052a9',ice,white],j*16);
     fold([[j*16,9,7,3],[j*16,14,13,7],[j*16,32,11,0]],g,l);
     m.ball([j*16,14,15],[4,4,3],gem,6,3)
   }
   for(let a of sides){
     fold([[22*a,13,0,0],[26*a,17,-12,6],[33*a,33,-26,0]],main,g);
     fold([[18*a,11,-3,3],[24*a,4,-14,4],[31*a,9,-22,0]],metal,gem)
   }
   return
 }
 if(k==='whip'||k==='nunchaku'){
   grip(19);shaft(17,42,5,4,metal);ring(29,5.6);ring(42,6.4,l,4);
   if(k==='whip'){
     const points=[[41,0],[51,6],[60,13],[70,16],[80,15],[90,8],[100,-5],[110,-17],[119,-23],[127,-24],[136,-22],[144,-17],[151,-8],[156,2],[159,16],[157,27],[147,39]];
     for(let j=1;j<points.length;j++){
       let p=[0,...points[j-1]],q=[0,...points[j]],r=3.65-j*.14;
       rod(p,q,r,r*.87,j%3===1?metal:main);
       m.ball(q,[r,r,r],j%3===2?gem:g,5,3)
     }
     for(let side of sides){
       fold([[0,33,0,3],[0,39,side*13,4],[0,55,side*17,0]],g,gem);
       fold([[0,33,0,3],[0,29,side*13,3],[0,30,side*19,0]],g,l);
       gemCut(side*6.5,39,0,8,11);
     }
     fold([[0,150,37,2],[0,142,45,5],[0,115,45,0]],l,white);tuft(-24,.9)
   }else{
     let p=[0,42,0];
     for(let j=1;j<=5;j++){
       const q=[0,42+j*6,j*j*.7];
       rod(p,q,1.5,1.5,g);
       m.ball(q,[3.2,3.2,3.2],j%2?main:g,6,3);p=q
     }
     for(let [d,e,r,c] of [[0,5,6,g],[5,59,5.5,metal],[13,15,6,gem],[49,53,6,g],[58,64,6.6,l],[63,69,4,g]]){
       const v=t=>[0,p[1]+t*.71,p[2]+t*.70];rod(v(d),v(e),r,r,c)
     }
     tuft(-25,.74)
   }
   return
 }
 // Jian and dao. Straight blades use a central fuller, heavy sabres a swept cutting edge.
 grip(17);
 // Point height, half-width, belly, tip offset and swept guard radius.
 const [h,w,belly,sweep,guard]=({
   6:[off?111:136,7.3,0,0,21],12:[164,9.1,0,0,27],17:[143,12.6,1.29,19,20],
   22:[109,10.3,1,10,18],23:[159,6.5,0,0,19],24:[151,8.2,0,0,23],
   25:[156,7.5,0,0,21],28:[149,11.1,1.04,8,20],30:[off?110:127,9.3,1.29,30,17],
   31:[147,7.3,0,0,24],34:[156,10.4,1.19,24,17],38:[141,12.2,1.31,23,25],
   39:[156,10,0,0,26],46:[off?107:122,9,1.28,36,21]
 })[id];
 const curved=!!sweep,flame=has(25,31,46);
 const core=has(12,23)?'#364c71':flame?'#bb391d':id===24?'#7f4f9e':id===39?'#b77728':id===30?'#256986':metal;
 const colors=id===39?[glint,core,g,white]:[white,core,ice,white];
 const rows=curved?
   [[17,0,-4,5,3],[33,-1,-w*.69,w*.66,4],[h*.62,0,-w*.58,w*.78,4],
    [h*.78,sweep*.12,sweep*.12-w*.54,sweep*.12+w*belly,4],
    [h*.91,sweep*.42,sweep*.42-w*.29,sweep*.42+w*.9,3],[h,sweep,sweep,sweep,0]]:
   [[17,0,-5,5,3],[31,0,-w,w,4],[h*.44,0,-w*.86,w*.86,4],[h*.82,0,-w*.64,w*.64,3],[h,0,0,0,0]];
 steel(rows,colors);
 for(let side of sides){
   fold(rows.map(([y,z,lo,hi,t])=>[side*t*1.1,y,z,t*.25]),g,id===12?gem:l);
   if(has(12,24,23,39))for(let dir of sides){
     fold([[side*6,20,dir*4,1],[side*5.5,30,dir*6,2.3],[side*5,36,dir*4,2],[side*5,46,dir*5,0]],g,l);
     fold([[side*6,20,dir*6,2],[side*4,20,dir*14,1.7],[side*3,14,dir*22,0]],accent,l)
   }
   if(id===38)for(let j=0;j<7;j++)gemCut(side*4.25,40+j*10,j%2?2:-1,2.5,3,gem);
   if(id===17&&side===1)for(let j=0;j<3;j++)fold([[0,h*.6+j*9,-5,2],[0,h*.62+j*9,-13,4],[0,h*.64+j*9,-19,0]],g,l);
   if(flame)for(let j=0;j<2;j++)fold([[0,23,side*6,2],[0,29+j*4,side*(14+j*5),4],[0,55-j*11,side*(13+j*11),0]],accent,g);
   const y=has(12,6,23)?8:has(28,34)?18:id===24?side*13+18:id===31?43:31;
   fold([[0,17,0,3],[0,18,side*guard*.52,4],[0,(y+18)/2,side*guard*.84,2.6],[0,y,side*guard,0]],g,l,1.1);
   if(id===39)fold([[0,16,side*4,3],[0,23,side*16,4],[0,43,side*17,0]],g,l);
   if(id===31)fold([[0,19,side*6,3],[0,29,side*14,5],[0,48,side*9,0]],main,accent);
   if(id===30)for(let n=0;n<2;n++)m.ball([0,-21-n*6,side*(5+n*3)],[3,4,3],g,7,4);
   if(id===28)rod([0,18,side*13],[0,18,side*17],6,5,b);
   if(id===6)fold([[0,17,0,4],[0,21,side*12,3],[0,34,side*18,0]],off?ice:g,l);
   fold([[0,14,side*4,3],[0,25,side*11,4],[0,37,side*15,0]],b,g,.91);
   gemCut(side*6.6,20,0,6.2,9);
 }
 lathe([[10,5],[16,7],[24,7],[32,0]],g,7);
 if(has(6,12,23,24,25,30,31,39,46))tuft(-26,off?.48:id===23?.84:.61,accent);
}
