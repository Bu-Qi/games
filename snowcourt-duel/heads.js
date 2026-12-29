'use strict';
// Head dress, hair and whiskers in local space. +Y points up, +Z looks forward.
function regalia(m,u,s){
 const id=u.id,{main,gem,dark}=s;
 const has=(...ids)=>ids.includes(id),pair=[-1,1],tau=2*Math.PI,{cos,sin,abs}=Math;
 const woman=has(11,26,37,46),aged=has(5,33,41),bald=has(16,43);
 const helmet=has(4,5,8,14,18,22,29,32,40,42,44,47),hat=has(1,9,12,13,21,38);
 const wrap=has(0,7,10,15,19,28,30,35,41,45),half=has(2,28,36,45,46);
 const silver=aged||id===13;
 const hair=silver?'#c9c8ce':id===24?'#632622':id===46?'#9d2c1f':id===20?'#302035':woman?'#261824':has(3,36,38)?'#231920':'#181625';
 const lit=silver?'#fff8ea':id===24?'#ab5033':id===46?'#f36b41':id===20?'#6d4c72':woman?'#614050':has(3,36,38)?'#533540':'#47415b';
 const shadow=silver?'#8e8a97':id===24?'#431725':id===46?'#651521':woman?'#170f1b':'#100e19';
 const gleam=silver?'#fffdef':has(24,46)?'#ff9c6b':has(2,7,11,14,20,31)?'#8196bc':has(26,36,37)?'#ba7880':'#857580';
 const sun='#efc577',gold='#bd7f39',pale='#fff1bd',ice='#d8ecff',ash='#84a1c7',blood='#cd1633';
 const lace=has(1,2,5,8,18,25,29,32,40,44)?ice:sun;
 const gilt=lace===ice?ash:gold;
 const accent=has(8,26,32,36,38,46)?'#f31f31':has(0,10,11,31)?'#1ace88':has(2,1,14,29)?'#128df7':has(20,37)?'#db7aff':gem;
 const mul=(p,w)=>[p[0]*w,p[1]*w,p[2]*w],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
 const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a],unit=p=>mul(p,1/(Math.hypot(...p)||1));
 const bead=(p,w,c,h=w,d=w)=>m.ball(p,[w,h,d],c,7,4);
 const line=(a,b,r,R,c)=>m.tube(a,b,r,R,c,5);
 const lathe=(a,c,z=0,n=14)=>m.lathe([0,0,z],a,c,n);
 // A tapered ribbon in a fixed radial plane. Two triangles per segment keep
 // the fine wisps light enough for the software renderer.
 function thread(h,a,b,c,d,width,col,plane=0,steps=8){
   let prev;
   for(let i=0;i<=steps;i++){
     const t=i/steps,k=1-t;
     const p=a.map((v,j)=>k*k*k*v+3*k*t*(k*b[j]+t*c[j])+t*t*t*d[j]);
     const v=a.map((q,j)=>k*k*(b[j]-q)+2*k*t*(c[j]-b[j])+t*t*(d[j]-c[j]));
     const axis=plane===1?[1,0,.25]:plane===2?[0,1,0]:plane===3?[.76,0,.65]:[0,0,1];
     const offset=mul(unit(cross(axis,v)),width*(.01+Math.pow(Math.max(0,sin(t*Math.PI)),.74)*(1.3-.72*t)));
     const pair=[-1,1].map(sign=>{const q=add(p,mul(offset,sign));q[0]*=h;return q});
     if(prev)m.quad(prev[0],prev[1],pair[1],pair[0],col);
     prev=pair
   }
 }
 // The rim of the ear, concha and inner fold are kept separate even under
 // sideburns. Soft shadows here carry through to a three-quarter pose.
 if(!helmet)for(const h of pair){
   const warm=has(0,3,8,15,16,29,30,33,34,38,40,43,45,46);
   const ear=warm?'#bd7053':woman?'#efb090':'#e9a783';
   const hollow=warm?'#813b2d':'#ac5b49';
   thread(h,[39,-3,7],[44,5,8],[50,2,-4],[42,-16,2],2.7,ear,1);
   thread(h,[40,-6,7],[47,1,5],[47,-7,0],[42,-14,4],2.45,hollow,1);
   thread(h,[40,-5,8],[45,-1,6],[47,-3,4],[44,-12,4],1.08,ear,1);
   thread(h,[42,-14,5],[46,-10,4],[43,-5,6],[40,-7,7],1.12,ear,1,5);
   thread(h,[37,-6,8],[41,4,9],[46,4,2],[46,-3,-1],1.13,s.skin,3,6);
 }
 // Catmull-Rom profiles with a parallel transported, flattened cross section.
 // Each knot is [x,y,z,half-width]. Shared vertices keep lock highlights continuous.
 function sweep(path,c,ratio=.62,axis=0,sub=2,n=6,shine=null){
   const lock=c===hair||c===lit||c===shadow;
   if(path.length>=4){
     const w=lock?.16:.13;
     path=path.map((p,i)=>i===0||i===path.length-1?p:p.map((v,j)=>j===3?v:(1-2*w)*v+w*(path[i-1][j]+path[i+1][j])))
   }
   const pts=[];
   for(let i=1;i<path.length;i++){
     const a=path[i-2]||path[0],b=path[i-1],d=path[i],e=path[i+1]||d;
     pts.push(b);
     for(let k=1;k<sub;k++){
       const t=k/sub;
       pts.push(b.map((v,j)=>v+.5*t*(d[j]-a[j]+t*(2*a[j]-5*v+4*d[j]-e[j]+t*(3*(v-d[j])+e[j]-a[j])))))
     }
   }
   pts.push(path[path.length-1]);
   let last,wide=axis===0?[1,0,0]:axis===1?[0,1,0]:axis===2?[0,0,1]:axis;
   pts.forEach((p,i)=>{
     const tangent=unit(add(pts[i+1]||p,mul(pts[i-1]||p,-1)));
     let thick=cross(tangent,wide);
     if(Math.hypot(...thick)<.05)thick=cross(tangent,abs(tangent[2])>.85?[0,1,0]:[0,0,1]);
     thick=unit(thick);wide=cross(thick,tangent);
     const radius=Math.max(.02,p[3]),ring=[];
     for(let j=0;j<n;j++){
       const theta=j*tau/n;
       ring.push(add(p,add(mul(wide,radius*cos(theta)),mul(thick,radius*ratio*sin(theta)))))
     }
     if(last)for(let j=0;j<n;j++){
       const k=(j+1)%n;
       m.quad(last[j],last[k],ring[k],ring[j],shine&&(j===0||!lock&&j===n-1)?shine:c)
     }
     last=ring
   })
 }
 function facet(x,y,z,w,h,d,c){
   const r=[[x,y+h,z],[x-w,y+.08*h,z],[x,y-h,z],[x+w,y+.08*h,z]];
   const p=[x-w*.17,y+h*.14,z+d],q=[x,y,z-d*.56];
   for(let j=0;j<4;j++){const k=(j+1)%4;m.tri(r[j],r[k],p,c);m.tri(r[k],r[j],q,c)}
 }
 function jade(x,y,z,w,h,c=accent){
   facet(x,y,z,w,h,w*.52,lace);facet(x,y,z+w*.39,w*.64,h*.73,w*.54,c);
   facet(x-w*.16,y+h*.24,z+w*.83,w*.17,h*.15,w*.13,pale)
 }
 // Pointed front wrapped around the forehead. Rows are height, radius and colour.
 function band(rows,dip=0,n=20){
   let prev;
   for(let [y,r,c] of rows){
     const ring=Array.from({length:n},(_,i)=>{
       const a=i*tau/n;
       return [r*sin(a),y-dip*Math.max(0,1-abs(sin(a))*1.24)*Math.max(0,cos(a)),(r-.4)*cos(a)-1]
     });
     if(prev)for(let i=0;i<n;i++){const j=(i+1)%n;m.quad(prev[i],prev[j],ring[j],ring[i],c)}
     prev=ring
   }
 }
 function spray(x,y,z,side,c,width=1){
   const p=(q,h,d,r)=>[x+side*q*width,y+h*width,z+d*width,r*width];
   sweep([p(-1,0,0,3),p(13,7,-3,6),p(25,9,-9,4),p(34,19,-17,0)],c,.42,1,2,5,pale);
   sweep([p(2,1,-1,2),p(11,12,-1,5),p(15,24,-5,0)],c,.48,0,2,5);
   sweep([p(2,-2,1,2),p(17,1,-4,3),p(27,1,-12,0)],c,.5,1,2,5)
 }
 // The beard meets the jaw at a continuous cheek line, then opens into layered locks.
 const long=has(0,5,19,41),bushy=has(3,8,16,17,18,22,24,28,33,38,40,43,45,47);
 if(long||bushy||has(1,6,9,12,13,14,21,29,30,32,39,44)){
   const color=id===13?'#c7c4d6':hair,gloss=id===13?'#f1ebe8':lit;
   const mass=has(3,38,45)?1.23:bushy?1:long?.91:.68;
   const length=({0:99,1:28,3:39,5:72,6:34,8:27,9:20,12:27,13:32,14:26,19:57,21:8,29:8,30:7,32:24,33:36,38:55,39:30,41:82,44:15,47:43})[id]||22;
   const flat=has(21,29,30),curl=has(3,12,18,28,38,43,45);
   for(const h of pair){
     if(!has(13,29,30)){
       const w=mass*3.65;
       sweep([[0,-23.5,38,w*.33],[h*8,-24,38.5,w*.91],[h*15,-26,37,w],
         [h*(curl?23:20),curl?-28:-31,35,w*.6],[h*(curl?30:26),curl?-21:long?-53:-37,curl?34:long?41:32,0]],color,.69,1,2,6);
       thread(h,[.5,-23,39],[13,-20,43],[20,-34,39],[curl?30:26,curl?-23:long?-51:-39,37],.67,gloss);
       thread(h,[3,-24,39],[17,-24,42],[22,-37,39],[curl?32:24,curl?-25:long?-56:-41,38],1.1,color);
     }
     if(bushy||long||has(14,29,44)){
       const w=mass*10;
       sweep([[h*37,-10,12,w*.17],[h*34,-25,17,w*.63],[h*26,-39,23,w],[h*15,-46,29,w*1.18],[0,-48,32,w]],color,.8,2,2,6);
       for(let k=0;k<3;k++){
         const r=2*k;
         thread(h,[37-r,-16-r,16+r],[36-r,-31-r,25+r],[34-r,-40-r,31+r],[24-r,-54-r-length*.42,35+length*.26+r],k===1?.64:1.45,k===1?gloss:color,3)
       }
       if(!flat)for(let j=0;j<2;j++){
         sweep([[h*(35-j*6),-24-j*10,17+j*7,3],[h*(29-j*7),-40,24+j*4,w*.97],
           [h*(27-j*8),-47-length*.18,31+j*5,w*.75],
           [h*(long?14-j*3:32-j*15),-46-length*(j?.91:.54),31+length*.36,.1]],color,.74,0,2,5,gloss)
       }
     }
   }
   const w=flat?9:mass*18;
   for(let j=-1;j<=1;j++){
     const q=j!==0,z=flat?28:32;
     sweep([[j*w*.44,q?-41:-36,z-.5,w*.3],[j*w*.62,-46,z+2,w*(q?.6:.73)],
       [j*w*.61-1,-47-length*.44,z+2+length*.17,w*.52],
       [j*w*(bushy?.93:.51)+2,-45-length*(q?.78:1),z+2+length*.36,w*.23],
       [j*w*.55-2,-46-length*(q?.86:1.08),z+3+length*.44,.02]],color,.73,0,2,6,gloss)
     if(!flat){
       const x=j*w*.65,z1=z+w*.53+4;
       for(let k=0;k<3;k++){
         const dx=4*k-4;
         thread(1,[x+dx,-42,z+5],[x+dx+8,-54-length*.2,z1+length*.1],
           [x+dx-8,-53-length*.53,z1+length*.24],[x+dx+4,-48-length*(q?.75+.09*k:1.1-.07*k),z+6+length*.42],
           k===1?.8:2,k===1?gloss:k===2?color:shadow)
       }
     }
   }
 }
 if(bald)return;
 // Broken strands soften the cut at the jaw, ears and nape in three-quarter view.
 if(!helmet)for(const h of pair){
   if(!hat&&!wrap||id===2)for(let j=0;j<7;j++){
     const f=j*1.35;
     thread(h,[26+f,21+f,34-f],[41+f,12,32-f],[50-f,-3+f,-16],[37-j,9+j,-52],
       j%2?.89:1.65,j===3?gleam:j%2?lit:hair,3,10)
   }
   if(has(2,20,23,25,26,27,36,37,46)){
     const length=woman?15:id===36?-6:2;
     // Wisps crossing behind and in front of the ear frame the cheek in profile.
     for(let j=0;j<4;j++){
       const dx=j*2,r=(j+1)%2;
       thread(h,[28+dx,23,37-dx],[50-dx,15,24+dx],[38+dx,-13,17+dx],
         [29-dx,-27-length+dx*1.3,26+dx],r?1.26:1.82,r?lit:hair,3,10)
     }
   }
   if(has(2,7,11,20,23,25,26,27,31,34,35,36,37,46)){
     sweep([[h*32,22,25,3.4],[h*35,10,24,3.1],[h*35,-2,23,2.6],[h*32,-13,25,1.59],[h*27,-23,28,.08]],hair,.56,0,2,5,lit);
     thread(h,[36,20,22],[40,-6,28],[29,-12,22],[26,-24,26],1.15,lit,3,10);
     thread(h,[33,21,27],[37,8,29],[29,-3,27],[27,-14,27],1.29,hair,0,10)
   }
 }

 // Crown and nape. A scalloped hairline leaves the temples open in profile.
 let prev;
 for(const [y,w,d] of [[0,43,43],[31,46,44],[46,39,37],[55,25,24],[59,5,5],[59.5,.05,.05]]){
   if(helmet&&y>31)break; // The closed metal cap covers the crown entirely.
   const ring=Array.from({length:36},(_,i)=>{
     const a=tau*i/36,S=sin(a),C=cos(a),b=abs(S);
     const edge=C<0?3+27*C:Math.min(23+7*b,4+35*C)+(id===36?2:0);
     const level=y===0?edge:y===31?(27+7*C):y;
     return [w*S,level,d*C-2]
   });
   if(prev)for(let i=0;i<36;i++){
     let k=(i+1)%36;m.quad(prev[i],prev[k],ring[k],ring[i],i%4===2?shadow:hair)
   }
   prev=ring
 }
 const fringe=has(1,2,7,9,11,13,17,20,23,25,26,27,30,31,35,37,46);
 const flowing=has(0,1,2,3,4,7,8,9,10,11,13,17,19,20,23,25,26,27,28,30,31,33,34,35,36,37,38,40,41,45,46,47);
 for(let h of pair){
   const side=has(4,13)?'#c2bed3':hair;
   sweep([[h*34,28,19,10],[h*39,8,14,8],[h*37,-9,15,3.8],[h*33,-21,19,.1]],side,.68,2);
   if(!helmet){
     thread(h,[34,24,20],[44,8,16],[32,-18,21],[36,-21,16],2.4,side,3);
     thread(h,[33,23,25],[42,10,17],[36,-6,18],[34,-11,21],.86,lit,3);
     thread(h,[33,19,26],[37,11,23],[36,-2,22],[31,-14,25],1.04,side,3)
   }
   if(!helmet){
     // Swept over the ear, with narrow catches of blue light.
     for(let j=0;j<(has(2,11,26,36)?1:2);j++){
       const y=j*12;
       sweep([[h*13,23+y,34,5],[h*35,18+y,24,8],[h*(44-2*j),9+y,-3,10],
        [h*37,12+y,-27,9],[h*22,25+y,-51,0]],hair,.61,1,2,5,lit)
     }
     // Combed-back waves emerge in layers, giving the silhouette a soft
     // break even when a hero turns to the light.
     const H=has(2,11,26,36,37),swept=H||!hat&&!wrap;
     if(swept)for(let i=0;i<4;i++){
       const y=i*5;
       thread(h,[27,14+y,35],[46,6+y,19],[54,1+y,-18],[30,27+y,-52],i%2?1.18:2.8,i%2?lit:hair,1);
       thread(h,[31,15+y,32],[52,9+y,19],[49,2+y,-26],[33,17+y,-56],.81,i===2?gleam:hair,1)
     }
     if(id===36||swept&&!half&&!fringe){
       for(let i=0;i<5;i++){
         const f=i*5;
         thread(h,[f+1,22+f*.2,41-f*.23],[f+4,34,48-f*.35],[f+11,67-f*.74,24],[f+5,56,-19],3.6,hair,3);
         const flare=sin(i*4+h*id)*3;
         thread(h,[f+1,26+f*.26+flare,42-f*.23],[f+9+flare,40,49-f*.35],[f+16,68-f*.74,23],[f+5,56,-18],.57+.14*cos(i*3+h),lit,3)
       }
     }
   }
   if(flowing){
     const extent=woman||has(1,4,13,23,25,31,41)?101:has(3,7,17,30,33,35,36,38,45,46)?74:53;
     const ruff=has(3,7,17,27,30,35,36,38,45,46);
     for(let j=0;j<3;j++){
       let x=12+j*11,f=extent*1.23-j*14;
       sweep([[h*x,23,-22+j*3,11],[h*(x+4),-2,-35+j*6,14],
         [h*(x+8),-f*.62,-42+j*4,13-j],
         [h*(x+(ruff?19:8)),-f*.84,-58-j*3,7],
         [h*(x+(ruff?22:7)),-f+(ruff?21:0),-79-j*6,.02]],j===0?shadow:hair,.78,0,2,5,j===0?null:lit);
       const dx=h*7+4*j,tip=x+(ruff?25:11);
       thread(h,[x,-1,-24+j*5],[x+11,-f*.94,-19+j*5],[tip+dx,-f*.49,-58],[tip+dx+10,-f+(ruff?24:0),-113-j*7],3.3,hair,3,10);
       thread(h,[x,-1,-24+j*6],[x+14,-f*.94,-18+j*5],[tip+dx+3,-f*.49,-58],[tip+dx+5,-f+(ruff?26:3),-117-j*7],1.08,lit,3,10);
       if(j===2)thread(h,[40,-6,-14],[58,-f*.82,-24],[tip+dx,-f*.26,-48],[tip+dx,-f+(ruff?18:7),-113-j*8],1.3,lit,1)
     }
   }
 }
 // Side-parted fringe. The long strokes frame the cheek without hiding the eyes.
 if(fringe)for(let h of pair){
   const paleHair=id===13?'#ccc9d9':hair;
   const y=woman||has(1,13,20,23,25,31)?-58:-26;
   const parted=h<0?0:6;
   if(!hat)sweep([[h*2,25+parted,37,5],[h*11,36,37,10],
     [h*29,32+parted,34,10],[h*45,19+parted,15,7],[h*52,11+parted,-18,0]],hair,.69,1,3,5,lit);
   if(!hat)sweep([[h*3,27,41,1],[h*16,37,42,1.3],[h*31,32,39,1.1],[h*42,24,25,.1]],lit,.65,1,2,4);
   sweep([[h*16,31,34,4],[h*30,21+parted,32,5],[h*35,5,24,3.3],
      [h*34,-13,23,1.98],[h*(woman?40:29),y,26,.1]],paleHair,.54,0,2,5,id===13?ice:lit);
   thread(h,[9,28,39],[36,23+parted,38],[29,-6,29],[woman?39:29,y+5+h*7,26],1.84,paleHair,3,10);
   thread(h,[14,27,39],[34,24+parted,40],[31,-11,26],[woman?38:31,y+9,25],.82,lit,3,10);
   thread(h,[14,26,39],[51,20+parted,34],[28,-19,31],[woman?41:34,y-h*7,21],.81,paleHair,3,10);
   if(!hat&&(h<0||id===2)){
     const y0=id===2?40:31;
     thread(h,[4,y0,42],[20,34,49],[22,10+parted,35],[31,h<0?-6:0,32],1.86,hair,0,10);
     thread(h,[7,y0,43],[21,32,49],[23,11+parted,36],[29,h<0?-4:3,33],.75,lit,0,9)
   }
 }
 // Tied hair and fabric streamers. Several strands follow the same gravity arc.
 function pony(y,z,length,color,hi,full=false){
   const width=full?18:14;
   if(full){
     for(let h of pair)for(let j=0;j<6;j++){
       const n=6*j,tip=[28+h*5+j*4,y-length+n*.62,z-147-j*7],root=[8,y+2,z-2];
       thread(h,root,[22+n,y+40-n*.4,z-32],[25+n,y+4-length*.55+n,z-99],tip,
         j%2?1.06:1.93,j===3||j===1?hi:color,1,14)
     }
   }
   for(let j=-1;j<=1;j++){
     const x=j*width*.67,H=j===0?0:j>0?7:-8;
     sweep([[x*.5,y,z,8],[x,y+17+H,z-24,width],[x*1.9,y+15+H,z-50,width*.94],
       [x*2,y-length*.3+H,z-86,width*.8],[x*2.5,y-length*.77+H,z-109,width*.55],
       [x*2-6,y-length+18*j,z-170+j*22,.02]],color,.75,0,2,6,hi);
     if(j!==0){
       const z0=z-30,H1=y+H,h=j;
       for(let i=0;i<4;i++){
         const bend=(i-1)*12;
         thread(h,[14,y,z+4],[35-i*4,H1+48-bend,z0-18],[16+i*9,H1-length*.62+bend,z0-77],
           [57-i*8,H1-length+bend*.9,z0-162-j*i*8],i%2?1:3,i%2?hi:color,1,13)
       }
       thread(h,[11,y,z],[38,H1+78,z0-53],[44,H1-length*.79,z0-83],[27,H1-length-24,z0-166],.91,color===hair?gleam:hi,1,13);
       const trace=[[x*.9,y+5,z,1],[x+j*10,y+19+H,z-25,2],[x*2+j*13,y+13+H,z-50,1.5],[x*2+j*13,y-length*.35+H,z-74,1.1],[x*2.35+j*10,y-length*.75+H,z-84,.05]];
       sweep(trace,hi,.45,1,has(2,11,26)?1:2,4)
     }
   }
 }
 function ribbons(y,z,col){
   for(let h of pair)sweep([[h*8,y,z,6],[h*24,y+h*7,z-20,8],[h*44,y-19+h*10,z-53,8],
    [h*58,y-8+h*8,z-82,6],[h*66,y-26+h*16,z-118,.1]],col,.13,1,3,4)
 }
 if(has(2,3,7,10,11,17,20,23,25,26,27,28,30,33,34,35,36)){
   const y=has(2,3,10,11,20,26,27,33,35)?55:43;
   bead([0,y-6,-25],18,hair,19,21);
   lathe([[y-10,19,17],[y-4,20,19],[y+2,17,16]],id===3?blood:lace,-27,12);
   pony(y,-35,woman||has(2,23,25,33,36)?144:id===3?46:72,hair,lit,woman||has(2,3,20,33,36));
   if(has(2,3,11,20,26))ribbons(y,-22,id===3?blood:main)
 }
 if(helmet){
   const cap=({4:'#f2e7d1',5:'#605876',8:'#442531',14:'#243f89',18:'#576a87',22:'#34314c',29:'#7e91ab',32:'#9f2030',40:'#44374c',42:'#115158',44:'#808baa',47:'#3e3548'})[id];
   const edge=has(5,8,18,29,32,40,44)?ice:sun;
   lathe([[14,48,47],[33,47,45],[47,39,37],[58,22,23],[61,5,6]],cap,-2,20);
   band([[17,46],[17,49,dark],[20,49,edge],[30,48,cap],[31,47,gilt]],6);
   for(let h of pair){
     const panel=[[h*36,23,33],[h*48,22,8],[h*44,24,-24],[h*23,13,-41],[0,17,-47]];
     const skirt=[[h*34,-22,26],[h*50,-34,3],[h*50,-42,-30],[h*30,-52,-52],[0,-56,-58]];
     for(let j=0;j<4;j++){
       m.quad(panel[j],panel[j+1],skirt[j+1],skirt[j],j===0?cap:dark);
       const pts=t=>[j,j+1].map(k=>panel[k].map((v,i)=>v+(skirt[k][i]-v)*t));
       line(...pts(.99),2.3,2.3,edge);
       if(j>=1)for(let t of [.37,.67])line(...pts(t),1.5,1.5,j===1?cap:gilt)
     }
     line(panel[0],skirt[0],2.8,1.8,edge);
     sweep([[0,13,49,2],[h*17,20,45,4],[h*34,19,36,3],[h*45,7,20,1]],edge,.6,1,2,5);
     sweep([[h*2,16,47,2],[h*12,32,43,4],[h*12,48,34,3],[h*5,60,9,.1]],edge,.74,0,2,5);
     if(has(4,5,14,18,29,32,42,44)){
       for(let j=0;j<3;j++){
         const y=j*9;
         sweep([[h*41,-17+y,23,1],[h*49,-5+y,19,6],[h*53,2+y,5,7],
            [h*(57+j*3),11+y*1.3,-9,4],[h*(59+j*4),19+y*1.54,-19-j*5,.1]],edge,.53,1,2,5,gilt)
       }
       facet(h*45,-9,21,6,11,5,gilt);
     }else if(id===22){
       sweep([[h*44,16,0,9],[h*65,25,4,10],[h*73,44,6,7],[h*67,68,0,0]],'#41415c',.9,1,3,8,ice)
     }else if(has(8,40)){
       for(let j=0;j<3;j++)line([h*45,j*14-10,9],[h*(63+j*4),j*20-12,14],7,.04,edge)
     }
   }
   jade(0,24,48,10,16);
   if(id===4||id===18){
     for(let h of pair){
       facet(h*11,25,46,7,4,4,dark);
       facet(h*11,25,49,5,2,3,'#ffe65d')
     }
     facet(0,18,51,7,9,4,edge)
   }
   if(id===47){
     for(let j=-5;j<=5;j++)bead([45*sin(j*.28),20+abs(j),45*cos(j*.28)],10,'#efdbc2',8,10);
     jade(0,24,53,13,13)
   }
   if(!has(22,40,47)){
     const plum=has(4,5,44)?'#ece7eb':has(8,32)?'#c3122c':id===42?'#14817e':'#2540aa';
     lathe([[52,13,14],[62,13,13],[68,11,11]],edge,-11);
     pony(63,-15,has(4,8,14,29,32,44)?92:68,plum,has(4,5,44)?ice:has(8,32)?'#ff3b4d':'#4779d1')
   }
 }else if(hat){
   const c=id===1?'#213566':id===9?'#342333':id===12?'#161c43':'#171526';
   const y=({1:89,9:60,12:74,13:104,21:83,38:78})[id];
   const w=({1:29,9:37,12:31,13:37,21:40,38:52})[id];
   const lo=id===1?36:id===12?32:18;
   lathe([[lo,45,45],[lo+12,45,43],[y-5,w,32],[y,w*.95,29]],c,-2,18);
   band([[lo,44],[lo,46,lace],[lo+3,47,lace],[lo+13,46,c],[lo+15,45,gilt]],id===9?0:4);
   if(id===9){
     lathe([[34,47,47],[41,48,44],[55,42,39],[65,36,32],[71,19,17]],'#251b2e',-5);
     ribbons(31,-32,c)
   }else{
     for(let j=-2;j<=2;j++){
       const a=j*.58;
       line([46*sin(a),lo+12,44*cos(a)-2],[w*sin(a),y,32*cos(a)-2],1.8,1.6,j===0?lace:gilt)
     }
     jade(0,lo+8,45,10,13);
     for(let h of pair)spray(6*h,lo+6,44,h,gilt,.7);
     if(has(1,12)){
       line([-69,y-14,0],[69,y-14,0],2,2,lace);
       for(let h of pair)facet(h*68,y-14,1,7,3,5,lace);
       if(id===1)ribbons(43,-31,main)
     }
   }
 }else if(wrap&&!half){
   const c=id===0?'#076744':id===19?'#eee7df':id===41?'#f5bc19':id===15||id===30?'#283b9e':main;
   const cloth=id===0?'#084232':id===19?'#aaa8af':id===41?'#bc7319':dark;
   band([[13,44],[15,46,cloth],[25,47,c],[30,46,c],[32,44,cloth]],2);
   if(has(0,10,19,41)){
     lathe([[26,46,46],[44,43,41],[57,32,32],[63,22,26]],c,-3,20);
     for(let j=0;j<3;j++){
       const z=j*9;
       sweep([[-43,19+z,9,2],[-28,19+z,35,5],[0,25+z,43-j*2,4],[29,33+z,32-j*2,6],[41,45+z,5,0]],c,.5,1,2,6,cloth)
     }
   }
   if(has(0,10,19)){
     jade(0,23,47,10,15);
     for(let h of pair)spray(6*h,22,46,h,gold,.81)
   }
   if(id===41||id===19||id===0||id===30||id===7||id===35||id===15)ribbons(27,-36,c)
 }
 if(has(2,3,11,25,26,36,37)){
   // A fan of overlapping locks follows the curvature of the skull.
   for(let h of pair)for(let j=0;j<8;j++){
     let t=j/7,q=(id===36?2:0),y=23+q+9*t;
     const start=[h*(2+29*t),y,41-11*t*t];
     const end=[h*(20+23*t),35-18*t,-27-6*t];
     thread(1,start,[h*(8+30*t),49-16*t,43-12*t],[h*(29+19*t),59-33*t,-4],end,2.6,j%2?lit:hair,3,11);
     thread(1,[start[0]+h,y-1,start[2]+.6],[h*(13+29*t),45-18*t,45-12*t],[h*(31+19*t),59-33*t,-3],end,.85,j===3||j===6?gleam:hair,3,11)
   }
 }
 if(id===2){
   // Twin crescents nest around the sapphire, their points sweep over the ear.
   for(let h of pair){
     sweep([[0,14,45,1],[h*10,21,45,2.9],[h*24,23,39,3.4],[h*36,28,30,2.2],[h*42,37,9,.03]],ice,.48,1,3,5,ash);
     sweep([[h*5,19,45,1],[h*13,32,43,3.7],[h*26,32,37,2.4],[h*28,46,26,0]],ash,.52,1,3,5,ice);
     sweep([[h*6,22,45,1],[h*20,19,42,2.5],[h*31,18,35,1.7],[h*48,28,14,.1]],ash,.53,1,2,5,ice);
     thread(h,[7,19,46],[20,27,44],[43,17,29],[43,34,6],1.34,'#f5fafc',3);
     thread(h,[2,31,46],[11,37,47],[11,45,39],[18,51,33],1.5,ice);
     for(let j=0;j<2;j++){
       const y=5*j;
       sweep([[h*34,24+y,32,1],[h*41,25+y,24,3],[h*45,26+y,3,3.5],[h*45,38+y,-28,.03]],ice,.42,1,2,5,ash)
     }
   }
   jade(0,24,47,8.1,14.6,'#1364df')
 }else if(id===36){
   for(let h of pair){
     thread(h,[6,24,43],[27,22,49],[33,16,34],[38,1,23],2.2,hair,3);
     thread(h,[16,27,40],[37,27,36],[46,8,11],[49,18,-31],1.85,lit,3);
     thread(h,[6,25,42],[25,31,43],[28,14,36],[31,6,28],1.12,hair);
     sweep([[0,40,40,1],[h*15,48,36,4],[h*26,55,25,2.4],[h*33,71,9,0]],gold,.66,1,3,5,sun);
     sweep([[0,41,39,1],[h*9,59,32,4.6],[h*16,68,25,3.4],[h*17,83,11,0]],gilt,.56,0,3,5,pale);
     thread(h,[4,43,43],[24,55,36],[23,50,28],[36,69,17],1.34,pale,3)
   }
   jade(0,55,36,10,18,'#c51021')
 }else if(half||has(26,37)){
   const edge=lace,scale=has(26,37)?.69:1;
   if(half)band([[16,44],[17,47,edge],[25,47,gilt],[28,46,edge]],5);
   else for(let h of pair)sweep([[0,17,42,1],[h*19,19,39,2],[h*39,26,24,2],[h*43,32,-1,1]],gold,.7,1,2,5);
   for(let h of pair)spray(5*h,17,half?47:43,h,edge,scale);
   jade(0,20,half?48:43,11*scale,15*scale);
   if(has(28,45)){
     for(let h of pair){
       facet(h*13,21,46,9,4,4,shadow);
       facet(h*13,20,49,5,2,2,pale);
       for(let j=0;j<(id===45?4:2);j++){
         const a=.72+j*.23;
         line([h*46*sin(a),19,46*cos(a)],[h*48*sin(a),6+2*j,49*cos(a)],3.7,.1,pale)
       }
     }
   }
 }
 if(has(2,3,6,11,20,23,24,25,26,27,31,33,34,36,37,39)){
   const high=has(6,23,24,36,39),lo=48;
   const col=has(2,25,34)?ice:id===3?blood:lace;
   lathe([[lo,21,19],[lo+7,25,21],[lo+10,23,21],[high?79:62,high?28:19,20]],high?dark:col,-12,12);
   lathe([[lo+6,25,22],[lo+10,25,22]],col,-12,12);
   if(high){
     for(let h of pair){
       sweep([[h*5,50,9,3],[h*18,61,6,6],[h*21,74,5,5],[h*31,87,-2,.05]],col,.54,0,2,6,pale);
       facet(h*10,72,10,6,18,3,col)
     }
     line([-42,65,-10],[42,65,-10],2,2,col);
     if(has(24,39)){
       m.box([0,80,-12],[76,5,58],gold);
       for(let h of pair)for(let z of [-32,10]){
         line([h*35,80,z],[h*47,28,z],1,1,sun);
         facet(h*47,29,z,4,8,4,lace)
       }
     }
   }
   if(!has(3,11,33,34,36)){
     jade(0,high?66:54,13,10,high?20:12);
     for(let h of pair)spray(6*h,high?59:51,12,h,col,high?.72:.63)
   }
 }
 // Two long, receding pheasant feathers. The curved vane and shafts deliberately
 // have different widths so the crest stays readable at a distance.
 if(id===36)for(let h of pair){
   // Broadly branched vanes sweep outwards, then narrow on the descent.
   const point=(t,q=0,z=0)=>{
     const x=16+189*t-7*sin(tau*t),y=70+79*sin(t*3.82)-47*t*t;
     const width=2+11*Math.pow(Math.max(0,sin(Math.PI*t)),.84);
     const dx=189-7*tau*cos(tau*t),dy=301.78*cos(t*3.82)-94*t;
     const nx=-dy/Math.hypot(dx,dy),ny=dx/Math.hypot(dx,dy);
     return [h*(x+q*nx*width),y+q*ny*width,-6-162*t*t+width*z]
   };
   let last;
   const colors=['#95132a','#d1162d','#ee3537','#b51b34'];
   const ring=t=>[point(t,-1),point(t,0,.48),point(t,1),point(t,0,-.48)];
   for(let j=0;j<=26;j++){
     const t=j/26,row=ring(t);
     if(last)for(let k=0;k<4;k++)m.quad(last[k],last[(k+1)%4],row[(k+1)%4],row[k],colors[k]);
     for(const face of [-1,1]){
       if(j!==0){
        const a=(j-1)/26,z=face*.55;
        m.quad(point(a,-.097,z),point(t,-.097,z),point(t,.097,z),point(a,.097,z),face===1?'#ffb565':'#f06142')
       }
     }
     last=row
   }
   for(let j=0;j<8;j++){
     let a=.09+j*.099;
     for(const d of [-1,1]){
       const p=point(a,.03*d,.49),q=point(a+.033,d*.87,.21),r=point(a+.11,d*1.31,-.01);
       m.tri(p,q,r,d>0?'#fa493e':'#8b172a');
       m.tri(point(a+.009,d*.49,.25),point(a+.027,d*1.09,0),point(a+.088,d*1.49,0),d>0?'#d3142b':'#b0112a')
     }
   }
 }
 if(woman||has(30,45)){
   for(let h of pair){
     const x=h*44;
     if(has(30,45,46)){
       const ring=Array.from({length:13},(_,j)=>[x+h*6*sin(tau*j/12),-26+11*cos(tau*j/12),6+6*sin(tau*j/12),2]);
       sweep(ring,sun,.92,2,1,6);
     }else{
       line([x,-15,7],[x+h*1,-30,10],1,1,sun);
       jade(x+h*1,-33,11,4.5,8);
       if(id===37)for(let j=-1;j<=1;j++)line([x,-33,11],[x+j*4,-48+4*abs(j),13],1,1.5,sun)
     }
     if(has(11,26,37)){
       const x=h*(id===37?44:id===11?37:33),y=id===37?28:46,z=id===37?18:-4;
       if(id===11){
         line([x,44,-6],[h*51,-5,-18],.9,1.3,sun);
         jade(h*51,-10,-18,6,11);
         facet(h*53,-29,-20,5,13,4,accent)
       }
       if(id===37&&h>0)continue;
       for(let j=0;j<7;j++){
         const a=j*tau/7;
         facet(x+cos(a)*10,y+sin(a)*9,z+sin(a)*3,7,10,6,id===37?j%2?'#f1a1ff':'#cd62d9':j%2?gold:sun)
       }
       jade(x,y,z+8,7,8)
     }
   }
 }
 if(id===45)for(let h of pair)for(let j=0;j<3;j++){
   const c=j%2?'#f6ead5':'#bb2331';
   sweep([[h*37,24,-15,7],[h*60,42+j*9,-33,11],[h*69,47+j*13,-65,9],[h*79,42+j*10,-93,.04]],c,.51,1,2,6)
 }
}


'use strict';
// Parametric face sculpt and a high-resolution painted skin material for each general.

// Atlas-space landmarks, measured on an 880 x 660 reference grid.
// Eye centre (x,y), distance between pupils, nose base, lip line, chin.
// They drive the facial texture, closeup camera and the small HUD portraits.
const faceLandmarks=[
 // SHU
 [115,89,40,115,130,157],[333,96,39,123,136,160],[557,99,39,125,137,161],[776,92,40,115,130,155],
 [121,305,40,332,346,370],[341,306,39,330,347,375],[560,304,40,331,345,373],[779,305,40,333,347,373],
 [123,533,42,558,572,596],[340,530,40,559,573,603],[558,532,42,561,576,603],[782,536,42,567,580,605],
 // WEI
 [112,94,42,124,137,166],[330,90,43,120,134,162],[551,90,43,118,131,158],[778,87,46,112,124,161],
 [116,295,43,324,339,369],[336,298,43,325,339,372],[556,298,42,321,335,365],[777,296,42,325,339,368],
 [118,535,42,563,577,603],[331,524,44,552,567,595],[553,524,42,549,564,595],[779,535,43,564,577,603],
 // WU
 [117,95,43,124,139,166],[340,100,42,130,144,170],[556,106,42,136,149,173],[781,100,42,130,144,171],
 [117,305,44,334,348,379],[341,305,42,337,351,380],[560,309,43,339,353,381],[782,312,42,343,356,382],
 [121,527,44,557,573,602],[343,524,44,556,573,603],[562,526,45,558,574,603],[785,530,43,562,577,605],
 // QUN
 [115,103,42,133,147,173],[345,106,43,137,150,175],[554,87,46,110,126,158],[774,96,42,126,140,167],
 [121,294,45,321,337,369],[342,295,42,323,339,373],[558,294,42,324,339,368],[773,289,45,315,331,363],
 [122,519,44,551,567,595],[340,519,46,546,564,596],[560,522,46,556,572,600],[778,519,45,546,564,594]
];
function portraitSheet(id){
 return typeof art!=='undefined' && art[['shu','wei','wu','qun'][id/12|0]]
}
function heroCrop(c,id,x,y,w,h,eyes=.44,span=.24){
 const sheet=portraitSheet(id);
 if(!sheet||!sheet.width)return;
 const [cx,cy,d]=faceLandmarks[id],a=220*(id%4)+3,b=220*(Math.floor(id/4)%3)+3;
 const k=w*span/d;
 c.drawImage(sheet,a*sheet.width/880,b*sheet.height/660,214*sheet.width/880,214*sheet.height/660,
   x+w/2+(a-cx)*k,y+h*eyes+(b-cy)*k,214*k,214*k);
}
// Sample the same artwork onto the model. Fit each facial plane separately
// so the eye sockets, nose tip and upper lip meet the mesh as the head turns.
function mapVisage(c,id,skin){
 const sheet=portraitSheet(id);
 if(!sheet||!sheet.width)return false;
 const [cx,cy,d,nose,mouth,chin]=faceLandmarks[id];
 const sx=sheet.width/880,sy=sheet.height/660;
 const wide=[0,3,8,15,16,19,28,30,33,38,40,43,45].includes(id);
 const lady=[11,26,37,46].includes(id);
 const span=wide?32.7:lady?32.8:32.1,half=d/span*48;
 c.imageSmoothingQuality='high';
 const rows=[[-56,cy-d*1.46],[-12,cy-d*.34],[2,cy],[19,nose],[30,mouth],[48,chin-4],[56,chin+9]];
 c.save();c.setTransform(1,0,0,1,0,0);
 for(let i=1;i<rows.length;i++){
   const [t,y]=rows[i-1],[b,Y]=rows[i];
   c.drawImage(sheet,(cx-half)*sx,y*sy,half*2*sx,(Y-y)*sy,0,224+4*t,384,4*(b-t))
 }
 // Blend to the matching skin at the temples and under the jaw.
 const edge=c.createLinearGradient(0,0,384,0);
 edge.addColorStop(0,skin);edge.addColorStop(.0625,skin+'e0');
 edge.addColorStop(.164,skin+'00');edge.addColorStop(.836,skin+'00');
 edge.addColorStop(.9375,skin+'e0');edge.addColorStop(1,skin);
 c.fillStyle=edge;c.fillRect(0,0,384,448);
 // Use a soft reflected light on the upper cheek and preserve a bright
 // catchlight in each iris even after the GPU has reduced the skin map.
 function light(x,y,w,h,color){
   c.save();c.translate(192+4*x,224+4*y);c.scale(w*4,h*4);
   const g=c.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
   c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 for(const side of [-1,1]){
   const x=side*span*.5;
   light(x*1.52,9.1,10.8,6.1,side>0?'#ffdfbd3e':'#e6edff29');
   light(x*1.47,20,9.8,11.6,'#5e2e3328');
   light(x*1.85,-1,6.8,18,'#47202c31');
   if(!(id===17&&side===1)){
     light(x-4.5,2.3,3.05,1.45,'#fff7dc67');
     light(x+4.8,2,2.2,1.3,'#edf2ff42');
     light(x+1.02,1.7,2.66,2.2,'#190e14d1');
     light(x+.59,1,1.38,1.13,'#fff8eedc')
   }
 }
 light(1,12,2.5,8,'#ffe6ca36');light(1,16,2.8,2,'#fff8dd69');
 light(0,19,7,1.7,'#59272030');light(0,33,6,1.6,'#ffd3b346');
 c.restore();return true
}

function head3D(m,u,s){
 const {skin,heavy,slender,trim,gem}=s,id=u.id,has=(...ids)=>ids.includes(id);
 const female=has(11,26,37,46),veteran=has(5,13,33,41),young=has(2,4,7,10,11,20,23,25,26,27,31,37,46);
 const wide=heavy||has(0,8,15,17,28,30,34,36),bald=has(16,43);
 const canvas=document.createElement('canvas');canvas.width=384;canvas.height=448;
 const c=canvas.getContext('2d',{willReadFrequently:true});c.translate(192,224);c.scale(4,4);
 c.fillStyle=skin;c.fillRect(-48,-56,96,112);
 if(!mapVisage(c,id,skin)){
   // Standalone geometry tools can still inspect meshes before assets load.
   c.fillStyle='#42222a';
   for(const sign of [-1,1])c.fillRect(sign*16-7,1,14,2);
   c.fillRect(-9,30,18,1.4)
 }
 const image=c.getImageData(0,0,384,448).data;
 // Emphasize local contrast at the size actually seen in combat. Work in
 // luminance only, before filtering, to avoid tinted rings on warm skin.
 if(image.length===384*448*4){
   // A frontal portrait includes the background, rim light and hairstyle.
   // Fade these out before the surface rounds away from the viewer so a
   // turning head shows only the cheek, jawbone and the actual modeled hair.
   const skinRGB=[1,3,5].map(start=>parseInt(skin.slice(start,start+2),16));
   const cleanJaw=has(1,2,4,6,7,9,10,11,12,13,14,15,20,21,23,25,26,27,29,30,31,32,34,35,36,37,39,42,44,46);
   for(let y=195;y<427;y++){
     const v=(y-224)/4,fade=Math.min(1,(y-195)/54);
     const limit=(wide?25.8:female?22.4:23.2)-Math.max(0,v-8)*.24-Math.max(0,v-32)*.45;
     const gain=(.868-Math.max(0,v-20)*.006)*(cleanJaw?1:.79);
     for(let x=0;x<384;x++){
       const u=Math.abs(x-192)*.25,dist=u-limit;
       if(dist<0)continue;
       const t=Math.min(1,dist/7.3),alpha=t*t*(3-2*t)*fade;
       const j=(y*384+x)*4;
       for(let c=0;c<3;c++){
         const tone=skinRGB[c]*gain*(1-Math.max(0,u-28)*.008)+(c===2?9:0);
         image[j+c]+=(tone-image[j+c])*alpha
       }
     }
   }
   const source=new Uint8Array(384*448);
   for(let i=0;i<source.length;i++){
     const o=i*4;
     source[i]=(image[o]*5+image[o+1]*9+image[o+2]*2)>>4
   }
   for(let y=161;y<398;y++)for(let x=62;x<322;x++){
     const i=x+y*384,j=i*4;
     const avg=(source[i+6]+source[i-6]+source[i+2304]+source[i-2304]+
       source[i+1540]+source[i-1540]+source[i+1532]+source[i-1532])*.125;
     const gain=y<249?.58:.38,delta=Math.max(-24,Math.min(25,(source[i]-avg)*gain));
     image[j]+=delta;image[j+1]+=delta;image[j+2]+=delta
   }
 }
 m.skinMap=new Uint32Array(image.buffer);
 // Rings start at the brow axis. Change depth at the jaw, orbit, cheeks, bridge and mouth.
 const cheek=wide?1.055:female?.986:1;
 // Each cross-section describes cheek width, front plane, occipital depth.
 // The ear now sits behind the masseter, continuing down into the neck.
 const rows=[[-48,5,28,21],[-47,10,31,16],[-45,14,33,7],[-42,wide?22:18,34,-2],
   [-39,wide?27:22,34.5,-12],[-36,wide?31:25,34.8,-17],[-34,wide?33:27,35,-20],
   [-32,wide?34:29,35.3,-22],[-30,wide?35:30.5,35.4,-23],[-28,wide?36:32,35.5,-24],
   [-24,wide?37:34,35.9,-25],[-21,wide?38:35,36.2,-27],[-19,wide?38:35.5,36.4,-28],
   [-17,wide?38.4:36,36.6,-29],[-15,wide?38.6:36.5,36.7,-30],[-12,37.7*cheek,36.9,-31],
   [-8,38.4*cheek,37.3,-32],[-5,38.7*cheek,37.4,-33],[-3,38.8*cheek,37.5,-34],
   [-1,38.8*cheek,37.6,-35],[1.5,39.1*cheek,37.7,-35],[4,39.4*cheek,37.8,-36],
   [7,39.9*cheek,38.2,-37],[11,40.5,38.6,-38],[16,41,38,-38],[24,40,36,-36],
   [33,37,33,-35],[42,32,28,-32],[49,23,21,-25],[53,14,12,-16],[55,.05,-1.95,-2.05]];
 const curve=(v,w)=>Math.exp(-v*v/(w*w));
 const nose=female?7.1:wide?10.3:9.8;
 // Concentrate edges at the central bridge while keeping the hidden
 // surface inexpensive. The front half spans one quarter to three quarters.
 const sides=56;
 const strips=rows.map(([h,rx,front,back])=>Array.from({length:sides},(_,i)=>{
   const t=(i-sides/2)*2/sides;
   const a=Math.PI*t*(Math.abs(t)<.5?.59+.82*Math.abs(t):1);
   const cf=Math.cos(a),x=Math.sin(a)*rx;
   let z=(front+back+(front-back)*cf)*.5;
   if(cf>0){
     const v=Math.abs(x),outer=curve(h+9,20);
     // Flatten the facial plane over the orbit and tuck it back at the temples.
     z+=cf*(1-cf)*outer*11.8;
     z+=curve(h+9,7.3)*curve(v-21,9)*2.9-curve(h+2,5.3)*curve(v-15,10)*3.35;
     z+=curve(h+2,2.45)*curve(v-16,6.5)*1.8+curve(h-5,4.8)*curve(v-14,13)*(female?1.7:2.85);
     z-=curve(h+22,8)*curve(v-24,8)*(young?.89:1.6);
     z+=curve(h+11,14)*curve(v,5.85)*nose+curve(h+15.8,3.8)*curve(v,4.3)*3.9
          +curve(h+17.6,2.5)*curve(v-5.7,2.7)*3.42-curve(h+21,2.6)*curve(v,5)*1.47;
     z+=curve(h+28,1.9)*curve(v,10)*2.13+curve(h+32,1.73)*curve(v,10)*2.36
        -curve(h+35,2.1)*curve(v,10)*1.05+curve(h+41.5,5)*curve(v,12)*(female?1.42:2.12)
   }
   return [x,h,z]
 }));
 for(let j=1;j<strips.length;j++)for(let i=0;i<sides;i++){
    let k=(i+1)%sides,A=strips[j-1],B=strips[j];
    m.quad(A[i],B[i],B[k],A[k],i>=sides/4&&i<3*sides/4?0x1000000:skin)
 }
 for(let h of [-1,1]){
    m.ball([39*h,-9,1],[5,10,6],skin,10,6);
    m.ball([40*h,-9,4],[3.5,6,3.4],wide?'#a95438':'#d98970',8,4);
    m.tube([40*h,-12,6],[42*h,-7,6],1.3,1.5,skin,5)
 }
 if(typeof regalia==='function')regalia(m,u,s)
}
