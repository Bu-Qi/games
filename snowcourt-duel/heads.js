// Sculpted head variants. Coordinates are local to the head bone, y up, z forward.
function head3D(m,u,s){
 const {main,metal,trim,gem,dark,skin,heavy,slender}=s, id=u.id;
 const at=(...ids)=>ids.includes(id), pair=[-1,1], women=at(11,26,37,46), old=at(5,33,41), bald=at(16,43);
 const hair=old?'#e3d7cb':id===24?'#812416':id===46?'#bb3218':id===20?'#392042':women?'#281723':'#171420';
 const hi=old?'#fcf8ea':id===24?'#b34423':id===46?'#f06931':id===20?'#683776':women?'#573147':'#403143';
 const ink='#140d1b',gold='#ffce6f',ice='#d8ebff',beard=id===13?'#c5bfcb':hair;
 const eye=at(11,2,7)?'#21798a':at(37,13,20)?'#9c4ca3':at(36,46,8)?'#ce3817':at(41,45)?'#fc960b':'#8c4520';
 const helm=at(4,5,8,14,18,22,29,32,40,42,44,47), hat=at(1,9,13,21,38), band=at(0,7,10,15,19,28,30,35,41,45);
 const fur=at(3,8,16,18,19,22,24,28,33,38,40,43,45,47);
 const goatee=at(0,5,6,9,12,13,14,17,19,21,29,30,32,39,41,44);
 const size=heavy?1.05:slender?.975:1;
 const b=(p,r,col,n=8,k=4)=>m.ball(p,r,col,n,k),t=(a,b,r,R,col,n=6)=>m.tube(a,b,r,R,col,n);
 function jewel(x,y,z,h,w,col){
   let a=[x-w,y,z],d=[x+w,y,z],top=[x,y+h,z],bot=[x,y-h,z],p=[x-.15*w,y+.23*h,z+w*.57];
   m.tri(top,a,p,col);m.tri(a,bot,p,col);m.tri(p,bot,d,col);m.tri(p,d,top,col)
 }
 function sweep(points,col,n=6){
   for(let i=1;i<points.length;i++){let a=points[i-1],d=points[i];t(a.slice(0,3),d.slice(0,3),a[3],d[3],col,n)}
 }
 function shell(rows,col,z=0){m.lathe([0,0,z],rows,col,14)}
 // The front planes are broad for readable pupils at side angles. The chin is offset forward.
 const cheeks=[[0,1],[.25,.982],[.56,.877],[.825,.661],[.958,.385],[1,0],[.84,-.56],[.51,-.86],[0,-1]];
 const profile=[[-45,11,11,10],[-39,heavy?26:21,23,6],[-25,heavy?37:34,32,3],[-10,41,37,2],[11,41,37,2],[28,38,35,1],[40,30,29,0],[46,15,16,0]];
 for(let h of pair){
  let prev=null;
  for(let [y,w,d,z] of profile){
   let row=cheeks.map(([a,c])=>[a*w*h*size,y,z+d*c]);
   if(prev)for(let k=1;k<row.length;k++)m.quad(prev[k-1],row[k-1],row[k],prev[k],skin);
   prev=row
  }
  b([h*40,-9,3],[7,11,7],skin);
  b([h*42,-9,6],[4,6,4],'#b15d40',6,3);
  if(women||at(30,45)){
   t([h*43,-15,7],[h*46,-31,10],1.65,1.2,gold,5);
   jewel(h*46,-32,10,7,5,gold);jewel(h*46,-32,12,5,3,gem)
  }
 }
 t([-10,-44,9],[10,-44,9],7,7,skin,5);
 // Inset, dark-lined eyes. Place details on the local cheek facets.
 for(let h of pair){
   const p=(x,y,d=0)=>[x*h*size,y,40.1-.06*x-.29*Math.max(0,x-10)-.42*Math.max(0,x-23)+d];
   const q=(a,b,c,d,col)=>m.quad(p(...a),p(...b),p(...c),p(...d),col);
   const y=women?4:heavy?1:3, lower=women?-13:-11;
   if(id===17&&h===1){
     q([4,2,3],[29,9,3],[30,-12,3],[11,-17,3],ink);
     q([6,0,4],[26,6,4],[27,-10,4],[13,-14,4],'#322d37');
     t([2,3,42],[35,8,25],2,2,ink,5);t([34,8,25],[43,7,-5],2,2,ink,5);
     t([2,4,42],[-30,24,30],2.2,2.2,ink,5);t([-30,24,30],[-40,28,4],2.2,2.1,ink,5);
     b([22,2,39],[1.8,1.8,1.8],trim,5,3);continue
   }
   q([5,-2],[30,y+3],[28,lower+2],[10,lower-1],ink);
   q([6,-3,1.3],[29,y+.4,1.2],[26,lower+3,1.2],[10,lower+.6,1.6],'#fff9ea');
   q([10,-2,2.5],[23,y+.4,2.5],[22,lower+2,2.5],[11,lower+.8,2.5],ink);
   q([12,-5,3],[21,-4,3],[20,lower+2,3],[13,lower+2,3],eye);
   q([14,0,3.6],[19,1,3.6],[18,-7,3.6],[14,-7,3.6],ink);
   b(p(13,-2,4.6),[1.85,1.8,1.4],'#ffffff',6,3);
   if(women){
    m.tri(p(24,5,3),p(34,10,3),p(28,1,3),ink);
    m.tri(p(21,-16,1),p(29,-14,2),p(24,-18,1),'#eb947a')
   }
   let brow=old?hi:hair, thick=women?3:heavy?8:5.9;
   q([3,1.6,2],[26,9.6,2],[25,9+thick,2],[7,1.6+thick,2],brow);
   m.tri(p(26,9.6,2),p(25,9+thick,2),p(35,heavy?18:11,2),brow);
   if(heavy||at(36,0,8))m.tri(p(6,2,2),p(16,6,2),p(0,.4,2),ink);
   if(at(34,43,8,30)&&h===-1){
    t(p(30,-6,2),p(14,-23,2),1.6,.5,'#943a2f',4);t(p(25,-15,2),p(20,-11,2),.8,.75,'#943a2f',4);
   }
   if(id===46||id===45||id===16){
    let red=id===45?'#572f26':'#b12119';
    for(let k=0;k<2;k++){
     let y=-14-k*5;
     m.tri(p(32,y+4,1),p(32,y,1),p(18,y-6,1),red)
    }
   }
 }
 const tip=[0,-16,women?42:45],lip=women?'#c83d4a':'#7f3934';
 m.tri([-4,-18,37],[0,-6,38],tip,skin);m.tri([0,-6,38],[4,-18,37],tip,skin);
 m.tri([-4,-18,37],tip,[4,-18,37],'#be694f');
 for(let h of pair)t([0,-27,35.7],[h*9,at(27,30,38,43,45)?-24:-28,34],1.7,.7,lip,5);
 if(at(3,15,18,27,30,38,43,45)){
  m.quad([-10,-25,35],[10,-25,35],[6,-31,34],[-6,-31,34],ink);
  m.quad([-9,-25,36],[9,-25,36],[6,-28.8,36],[-6,-28.8,36],'#fff8dd')
 }
 if(goatee||fur){
   let long=at(0,5,19,41), length=long?(id===0?56:43):at(3,6,8,38,47)?30:at(29,30,21)?6:18;
   let width=fur?24:long?17:13;
   if(!at(13,29,30)){
    for(let e of pair){
     let p=[e*13,-23,38];
     t([0,-22,38],p,2.5,4,beard,6);t(p,[e*(fur?29:22),at(12,38)?-18:-31,32],4,.4,beard,6);
    }
   }
   if(fur||long)for(let e of pair){
    t([e*36,-11,15],[e*28,-36,22],4,10,beard);
    t([e*28,-35,22],[e*11,-45,26],10,12,beard);
    t([e*27,-34,22],[e*(fur?31:20),-50-length*.42,33],10,.35,beard)
   }
   b([0,-41,27],[width,10,10],beard);
   for(let j=-1;j<=1;j++){
    let from=[j*width*.59,-41,30],to=[j*width*.74,-45-length*(j?.78:1),36+length*.19];
    t(from,to,width*.56,.25,beard,7);
    t([from[0]-2,-42,38],to,1.5,.1,old?hi:'#39303a',4)
   }
 }
 if(!bald){
   // Hair cap and side locks.
   shell([[14,43,41],[29,43,41],[43,35,34],[51,18,18],[52,5,6]],hair,-2);
   b([0,7,-16],[44,40,30],hair,12,6);
   const flowing=at(1,2,3,4,9,11,13,17,20,23,25,26,28,31,36,37,38,40,41,45,46,47);
   if(flowing)b([0,-16,-27],[38,31,18],hair);
   for(let h of pair){
    const mix=id===13||id===4?'#cbc5cf':hair;
    t([34*h,22,14],[38*h,-4,11],9,6,mix);
    t([38*h,-1,12],[34*h,women?-44:-24,19],6,.2,mix);
    t([h*8,35,21],[h*39,10,12],8,5,hair);
    if(flowing){
     for(let k=0;k<3;k++){
      let z=-13-k*10,y=6+(k%2)*10,w=32-k*9,ext=women||id===25?26:0;
      t([h*w,y,z],[h*(w+11),-39-k*9-ext,z-25],11.5,.5,k===1?hi:hair,5)
     }
    }
    if(!helm&&!hat&&!band){
     let asym=h===1?0:5;
     t([h*7,35,25],[h*30,23,30],8,8,hair);
     t([h*30,23,30],[h*(32-asym),at(2,20,27,34,37,46)?-10:5,30+asym],8,.25,hair,5);
     t([h*12,38,30],[h*33,22,35],2,.3,hi,4);
    }
   }
 }else{
   b([0,17,0],[41.4,32,37.3],skin,14,6);
   if(id===16){
    for(let h of pair){
     m.tri([h*7,40,23],[h*12,27,36],[h*32,21,27],'#972d23');
     t([h*30,24,28],[h*34,9,25],2.5,.3,'#972d23',4)
    }
   }
 }
 const tail=(col,high,l)=>{
   let y=high?46:35;
   b([0,y,-13],[17,15,16],col);
   t([0,y,-16],[0,y+7,-28],12,11,trim,8);
   for(let i of [-1,0,1]){
    sweep([[i*5,y+6,-25,8],[i*9,y+16,-49,13],[i*13,y-2,-67,10],[i*18,y-l+(i?14:0),-l*.31-66,.5]],i===1&&old?hi:col,6)
   }
 };
 if(at(2,3,7,11,17,20,26,27,30,33,34,35,36)){
   tail(hair,true,women?119:id===3?56:92);
   for(let h of pair)sweep([[h*7,53,-22,5],[h*22,32,-58,4],[h*36,21,-96,2]],id===3?'#e2391a':main,4)
 }
 if(helm){
   const cap=id===4?'#e0ae52':at(18,29,44)?'#a0b6d1':id===42?'#184c54':metal;
   const edge=at(5,8,18,29,32,40,44)?ice:trim;
   shell([[9,46,44],[30,45,44],[44,34,35],[52,19,19],[53,9,11]],cap);
   shell([[10,47,45],[15,47,45]],edge);
   for(let h of pair){
    let a=[h*33,18,32],d=[h*46,18,3],q=[h*45,-31,1],e=[h*31,-23,27];
    m.quad(a,d,q,e,cap);
    m.quad(d,q,[h*33,-36,-27],[h*31,23,-27],dark);
    t(a,e,2.8,2.1,edge,5);t(e,q,2.1,2.1,edge,5);
    t([0,12,45],a,3,3.5,edge,5);
    t([0,39,41],[h*31,22,33],1.5,2,edge,5);
    if(at(4,14,29,42,44)){
     for(let k=0;k<3;k++){
       let p=[h*42,k*7,17],b=[h*(63-k*4),k*12+12,-8],j=[h*43,k*7+10,18];
       m.tri(p,b,j,edge);t(p,b,2,.25,edge,4)
     }
    }
    if(at(8,40))for(let k=0;k<3;k++)t([h*41,k*14,13],[h*(57-2*k),k*20+6,16],7,.2,ice,5);
    if(id===22)sweep([[40*h,17,5,10],[62*h,27,8,8],[64*h,52,13,.12]],'#9da3b5');
    if(id===47)for(let k=0;k<5;k++)b([h*k*9,16,41-k*k*.99],[9,8,8],'#e4cfb5',6,3)
   }
   jewel(0,22,44,17,12,edge);jewel(0,22,50,10,6,gem);
   if(!at(22,40,47)){
    let plume=at(4,44)?'#f9fcff':at(5,8,32)?'#db2930':id===29?'#274c8d':main;
    tail(plume,true,53)
   }
 }else if(hat){
   const bandColor=at(1,21)?'#2d3c63':'#231f31',height=id===9?54:id===13?83:69;
   const w=at(13,38)?42:31;
   shell([[15,43,41],[33,41,40],[height,w,w*.82]],bandColor);
   shell([[15,44,42],[18,44,42]],id===9?hi:trim);
   for(let h of pair){
     t([h*14,23,39],[h*(w*.46),height,w*.75],1.8,1.2,id===9?hi:trim,5);
     if(id===1)t([0,44,6],[h*66,44,6],2.7,2.2,gold,6)
   }
   if(id===9)b([0,45,-29],[33,18,26],bandColor);
   else {jewel(0,30,42,16,12,trim);jewel(0,30,48,9,7,gem)}
 }else if(band){
   const col=id===15?'#29479c':id===30?'#2c459a':at(28,45)?gold:main;
   shell([[15,44,43],[25,45,44],[32,43,42]],col);
   if(at(0,10,19,41)){
    shell([[24,45,43],[41,42,40],[55,28,24],[59,11,14]],col,-4);
    t([-33,26,28],[31,39,27],5,3,col);
    b([0,41,-28],[28,20,23],col)
   }
   if(!at(7,15,30,35)){
    jewel(0,21,44,15,11,trim);jewel(0,21,49,9,6,gem);
    for(let h of pair)t([h*6,23,46],[h*27,27,35],2,1.1,trim)
   }
   if(id===45)for(let j=-4;j<=4;j++){
     let x=j*8,y=23+Math.abs(j)*1.5,z=44-j*j*1.1;
     t([x,y,z],[x,y-(Math.abs(j)===3?26:12),z+4],4,.25,'#fff4be',5)
   }
   if(!at(28,45)){
     for(let h of pair)sweep([[h*8,24,-36,7],[h*30,11*h+22,-70,5],[h*42,10+h*22,-103,1]],col,4)
   }
 }else if(!bald){
   if(at(6,12,23,24,39,36)){
    shell([[39,21,21],[59,18,19],[69,23,22]],dark,-5);
    shell([[55,21,21],[59,21,21]],gold,-5);
    shell([[66,24,23],[70,25,24]],trim,-5);
    t([-38,56,1],[38,56,1],2.8,2.8,trim);
    jewel(0,52,21,15,11,gold);jewel(0,51,26,8,6,gem);
    if(at(24,39)){
     m.box([0,73,-4],[65,5,54],gold);
     for(let h of pair)t([h*30,71,-29],[h*37,35,-31],1.7,1.2,trim)
    }
   }
   if(at(11,26,37,46,36)){
    for(let h of pair)t([0,16,43],[h*35,25,30],2.6,1.6,gold);
    jewel(0,18,43,10,8,trim);jewel(0,18,47,6,4,gem);
   }
   if(at(2,11,20,25,26,27,31,33,34,37)){
    let c=at(2,25)?ice:trim;
    b([0,47,-11],[17,13,16],hair);
    shell([[40,21,18],[48,20,17]],c,-7);
    jewel(0,48,20,14,9,c);jewel(0,48,24,8,5,gem);
    for(let h of pair)t([h*6,45,19],[h*24,58,11],5,.15,c)
   }
   if(id===37){
    for(let k=0;k<7;k++)b([33+10*Math.cos(k*.897),28+10*Math.sin(k*.897),25],[6,7,5],k%2?'#d978e4':'#a245bf',6,3);
    jewel(33,28,29,6,6,gold)
   }
   if(id===36)for(let h of pair){
    let p=(x,y,z)=>[h*x,y,z];
    const pts=[[14,60,0],[32,88,-8],[51,103,-33],[69,97,-65],[82,80,-90],[96,42,-117],[105,0,-127]];
    const r=[4,8,10,10,8,5,.15];
    for(let j=1;j<pts.length;j++){
     let a=p(...pts[j-1]),d=p(...pts[j]);
     t(a,d,r[j-1],r[j],j%2?'#e02431':'#bb1427');
     t([a[0],a[1]+r[j-1],a[2]],[d[0],d[1]+r[j],d[2]],1.3,1,'#ff7655',4)
    }
   }
 }
}
