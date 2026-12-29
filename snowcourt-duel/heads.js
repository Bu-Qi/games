'use strict';
// Head dress, hair and whiskers in local space. +Y points up, +Z looks forward.
function regalia(m,u,s){
 const id=u.id,{main,gem,dark}=s;
 const has=(...ids)=>ids.includes(id),pair=[-1,1],tau=2*Math.PI,{cos,sin,abs}=Math;
 const woman=has(11,26,37,46),aged=has(5,33,41),bald=has(16,43);
 const helmet=has(4,5,8,14,18,22,29,32,40,42,44,47),hat=has(1,9,12,13,21,38);
 const wrap=has(0,7,10,15,19,28,30,35,41,45),half=has(2,28,36,45,46);
 const hair=aged?'#ddd9d6':id===24?'#80251d':id===46?'#b32311':id===20?'#342039':woman?'#2c1e31':'#211d2b';
 const lit=aged?'#fff9e9':id===24?'#c94c29':id===46?'#ff7136':id===20?'#784884':woman?'#754e61':'#524e68';
 const shadow=aged?'#968992':id===24?'#491625':id===46?'#701623':woman?'#1a1320':'#151323';
 const sun='#efc577',gold='#bd7f39',pale='#fff1bd',ice='#d8ecff',ash='#84a1c7',blood='#cd1633';
 const lace=has(1,2,5,8,18,25,29,32,40,44)?ice:sun;
 const gilt=lace===ice?ash:gold;
 const accent=has(8,26,32,36,38,46)?'#f31f31':has(0,10,11,31)?'#1ace88':has(2,1,14,29)?'#128df7':has(20,37)?'#db7aff':gem;
 const mul=(p,w)=>[p[0]*w,p[1]*w,p[2]*w],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
 const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a],unit=p=>mul(p,1/(Math.hypot(...p)||1));
 const bead=(p,w,c,h=w,d=w)=>m.ball(p,[w,h,d],c,7,4);
 const line=(a,b,r,R,c)=>m.tube(a,b,r,R,c,5);
 const lathe=(a,c,z=0,n=14)=>m.lathe([0,0,z],a,c,n);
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
       const w=mass*4.8;
       sweep([[0,-23.5,38,w*.37],[h*8,-24,38.5,w*.91],[h*15,-26,37,w],
         [h*(curl?24:20),curl?-26:-31,35,w*.65],[h*(curl?31:26),curl?-20:long?-56:-37,curl?35:long?41:32,0]],color,.8,1,2,6,gloss)
     }
     if(bushy||long||has(14,29,44)){
       const w=mass*10;
       sweep([[h*37,-10,12,w*.17],[h*34,-25,17,w*.63],[h*26,-39,23,w],[h*15,-46,29,w*1.18],[0,-48,32,w]],color,.8,2,2,7);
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
       [j*w*.55-2,-46-length*(q?.86:1.08),z+3+length*.44,.02]],color,.73,0,2,7,gloss)
   }
 }
 if(bald)return;
 // Crown and nape. A scalloped hairline leaves the temples open in profile.
 let prev;
 for(const [y,w,d] of [[0,43,43],[31,46,44],[46,39,37],[55,25,24],[59,5,5],[59.5,.05,.05]]){
   if(helmet&&y>31)break; // The closed metal cap covers the crown entirely.
   const ring=Array.from({length:24},(_,i)=>{
     const a=tau*i/24,S=sin(a),C=cos(a),b=abs(S);
     const edge=C<0?3+27*C:Math.min(23+7*b,4+35*C);
     const level=y===0?edge:y===31?(27+7*C):y;
     return [w*S,level,d*C-2]
   });
   if(prev)for(let i=0;i<24;i++){
     let k=(i+1)%24;m.quad(prev[i],prev[k],ring[k],ring[i],i%4===2?shadow:hair)
   }
   prev=ring
 }
 const flowing=has(0,1,2,3,4,7,8,9,10,11,13,17,19,20,23,25,26,27,28,30,31,33,34,35,36,37,38,40,41,45,46,47);
 for(let h of pair){
   const side=has(4,13)?'#c2bed3':hair;
   sweep([[h*34,28,19,10],[h*39,8,14,8],[h*37,-9,15,4],[h*33,-21,19,.1]],side,.68,2);
   if(!helmet){
     // Swept over the ear, with narrow catches of blue light.
     for(let j=0;j<(has(2,11,26,36)?1:2);j++){
       const y=j*12;
       sweep([[h*13,23+y,34,5],[h*35,18+y,24,8],[h*(44-2*j),9+y,-3,10],
        [h*37,12+y,-27,9],[h*22,25+y,-51,0]],hair,.61,1,2,5,lit)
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
         [h*(x+(ruff?22:7)),-f+(ruff?21:0),-79-j*6,.02]],j===0?shadow:hair,.78,0,2,5,j===0?null:lit)
     }
   }
 }
 // Side-parted fringe. The long strokes frame the cheek without hiding the eyes.
 const fringe=has(1,2,7,9,11,13,17,20,23,25,26,27,30,31,35,37,46);
 if(fringe)for(let h of pair){
   const paleHair=id===13?'#ccc9d9':hair;
   const y=woman||has(1,13,20,23,25,31)?-58:-26;
   const parted=h<0?0:6;
   if(!hat)sweep([[h*2,25+parted,37,5],[h*11,36,37,10],
     [h*29,32+parted,34,10],[h*45,19+parted,15,7],[h*52,11+parted,-18,0]],hair,.69,1,3,5,lit);
   if(!hat)sweep([[h*3,27,41,1],[h*16,37,42,1.3],[h*31,32,39,1.1],[h*42,24,25,.1]],lit,.65,1,2,4);
   sweep([[h*16,31,34,4],[h*30,21+parted,32,6],[h*35,5,24,4.7],
      [h*34,-13,23,2.8],[h*(woman?40:29),y,26,.1]],paleHair,.54,0,2,6,id===13?ice:lit);
   if(h<0&&!hat&&id!==2)sweep([[-6,30,39,3],[-19,19,39,3],[-27,4,34,.8],[-25,-2,34,.04]],hair,.64)
 }
 // Tied hair and fabric streamers. Several strands follow the same gravity arc.
 function pony(y,z,length,color,hi,full=false){
   const width=full?18:14;
   for(let j=-1;j<=1;j++){
     const x=j*width*.67,H=j===0?0:j>0?7:-8;
     sweep([[x*.5,y,z,8],[x,y+17+H,z-24,width],[x*1.9,y+15+H,z-50,width*.94],
       [x*2,y-length*.3+H,z-86,width*.8],[x*2.5,y-length*.77+H,z-109,width*.55],
       [x*2-6,y-length+18*j,z-170+j*22,.02]],color,.75,0,2,6,hi);
     if(j!==0){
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
 if(half||has(26,37)){
   const edge=lace,scale=has(26,37)?.69:1;
   if(half)band([[16,44],[17,47,edge],[25,47,id===2?'#6289b9':gilt],[28,46,edge]],5);
   else for(let h of pair)sweep([[0,17,42,1],[h*19,19,39,2],[h*39,26,24,2],[h*43,32,-1,1]],gold,.7,1,2,5);
   for(let h of pair)spray(5*h,17,half?47:43,h,edge,scale);
   jade(0,20,half?48:43,11*scale,15*scale);
   if(id===2)for(let h of pair){
     for(let j=0;j<2;j++)sweep([[h*36,18+j*7,30,2],[h*49,24+j*8,21,6],
       [h*55,35+j*9,-2,6],[h*58,39+j*14,-35,.02]],ice,.48,1,2,6,ash)
   }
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
   if(!has(3,11,33,34)){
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
function head3D(m,u,s){
 const {skin,heavy,slender,trim,gem}=s,id=u.id,has=(...ids)=>ids.includes(id);
 const female=has(11,26,37,46),veteran=has(5,13,33,41),young=has(2,4,7,10,11,20,23,25,26,27,31,37,46);
 const wide=heavy||has(0,8,15,17,28,30,34,36),bald=has(16,43);
 const hair=veteran?'#d4d1c6':id===24?'#7b3018':id===46?'#832922':id===20?'#3c263f':'#241625';
 const iris=has(2,4,7,11,18,25)?'#287788':has(13,20,37)?'#783b80':has(8,36,46)?'#ae361c':'#7d4025';
 const pal=heavy?'#6d281f':female?'#b94b51':'#8b3a2c',ink='#241220';
 const canvas=document.createElement('canvas');canvas.width=384;canvas.height=448;
 const c=canvas.getContext('2d',{willReadFrequently:true});c.translate(192,224);c.scale(4,4);
 const paint=(d,col,weight=0)=>{
   c.beginPath();
   for(let pt of d){if(pt.length===2)c.lineTo(...pt);else if(pt.length===4)c.quadraticCurveTo(...pt);else c.bezierCurveTo(...pt)}
   if(weight){c.lineWidth=weight;c.lineCap='round';c.strokeStyle=col;c.stroke()}
   else {c.closePath();c.fillStyle=col;c.fill()}
 };
 const oval=(x,y,w,h,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()};
 const soft=(x,y,w,h,color)=>{c.save();c.translate(x,y);c.scale(w,h);let g=c.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');oval(0,0,1,1,g);c.restore()};
 c.fillStyle=skin;c.fillRect(-48,-56,96,112);
 // cheeks, nasal planes, shadows beneath the fringe
 soft(0,-2,36,43,'#fff3d455');soft(0,45,38,10,'#9a452b63');
 soft(0,-28,60,24,'#762c2975');soft(0,-12,20,16,'#fffbdb47');
 soft(0,20,6,4,'#952e1aad');soft(-.6,11,4,14,'#ffe2b999');
 soft(0,16,3.6,2.2,'#fffce9ca');soft(0,37,12,4,'#ffefd788');
 for(const sign of [-1,1]){
   c.save();c.scale(sign,1);
   soft(37,7,13,34,'#932f2280');
   soft(23,14,16,10,female?'#ea4b627a':'#cc382e38');
   soft(15,1,17,10,female?'#9031469e':'#6724199a');
   soft(19,10,11,5,'#ffebc582');soft(5,10,4,10,'#9a462645');
   if(wide||veteran)paint([[18,13],[29,9],[30,11],[18,22],[12,22]],'#96382442');
   if(!female)paint([[2,-5],[12,-9],[9,1],[3,9]],'#7737294a');
   paint([[2,19],[4.3,17.7,5.3,19.5],[3.8,19]],pal);
   if(veteran||heavy){
     paint([[7,19],[16,24,18,33],[12,25,7,20]],'#75281c70');
     paint([[21,7],[33,7,34,4],[26,10,21,7]],'#842f2277');
     paint([[25,6],[34,5,35,9],[32,7,25,6]],'#953c3166');
     paint([[2,-9],[6,-12,10,-12],[7,-12,3,-7]],'#72221680')
   }
   // Curved, slightly hooded lids and irises, cast into the face surface.
   c.save();c.translate(0,id===0?1:0);c.scale(female?.99:.93, female?1.01:id===0?.65:heavy?.81:.815);
   paint([[4,4],[13,-6,21,-5,31,-5],[27,6,18,10,6,8]],'#77222272');
   paint([[6,4],[14,-3,21,-2,28,-3],[26,7,16,9,6,5]],ink);
   c.save();c.beginPath();c.moveTo(6.5,4.4);c.quadraticCurveTo(14,-.3,26,-1.1);
   c.quadraticCurveTo(22,9,6.5,5.1);c.closePath();c.clip();
   c.fillStyle='#fff5dc';c.fillRect(0,-4,31,16);
   const cx=15.2+(id%3)*.5;
   oval(cx,2.4,5.9,6.3,ink);oval(cx,3.3,4.5,5.5,iris);oval(cx,1.1,3.4,4.5,'#180d1a');
   oval(cx-1.1,6,2.4,1.1,has(2,7,11,25)?'#77fffc':'#ffb951');oval(cx+2.7,1.4,1.54,1.43,'#ffffff');
   c.restore();
   paint([[4.4,5],[12,-1,20,-1,30,-5],[29,-2,26,.3,21,.15],[12,1,9,4,4.4,5]],ink);
   if(female){
     paint([[23,-2],[31,-4,33,-8],[31,0,23,1]],ink);
     paint([[20,7.5],[27,4.5,28,1.4],[26,7,20,7.5]],ink);
     soft(24,9,7,2.1,'#b92a2570')
   }
   c.restore();
   const thick=female?2.9:heavy?7.6:veteran?5.7:5;
   const arch=female?10.5:has(0,36,8,3,27,34)?13:young?10:9;
   paint([[2,0],[8,-3,21,-arch,27,-arch],[33,-arch,34,-arch+3,35,-arch+4],[27,-arch+1,25,-arch+2,22,-arch+3],[9,0,5,1,2,0]],'#5e261d81');
   paint([[2,-1.7],[10,-2.8,21,-arch+.4,26,-arch],[31,-arch-.1,33,-arch+1,35,-arch+3],[24,-arch+1.7,21,-arch+thick*.75,16,-arch*.43+thick*.21],[6,1.8,4,.1,2,-1.7]],veteran?'#594a49':hair);
   if(!female)paint([[6,-2],[14,-arch*.61,22,-arch-1,32,-arch-1.7],[28,-arch+.4,24,-arch+2,21,-arch+3],[9,-.2,5,-.2,6,-2]],hair);
   if(veteran)paint([[7,-2],[16,-8,22,-10,33,-11],[17,-7,13,-2,7,-2]],'#fff4dc');
   if(has(34,43,8,30,17)&&sign===-1){
     paint([[25,-14],[22,-3],[22,2],[16,20],[18,9],[20,2],[20,-3]],'#81332ac0');
     paint([[22,14],[24,11],[27,11]],'#97362f')
   }
   if(has(16,45,46)){
     const mark=id===45?'#4e241e':id===46?'#ba191b':'#a52821';
     for(let k=0;k<2;k++)paint([[32,6+5*k],[32,11+5*k],[19,17+4*k]],mark);
     if(id===16)paint([[3,-39],[19,-28,27,-25,28,-13],[22,-18,17,-20,16,-15],[20,-14,19,-11,17,-11],[10,-14,13,-23,22,-20],[12,-31]],mark)
   }
   c.restore()
 }
 if(id===37||id===13||id===41)paint([[0,-8],[2.4,-13],[0,-17],[-2.4,-13]],id===37?'#b21c52':'#c88431');
 const curl=has(23,25,26,30,37,38,46)?-1.9:heavy?1:0, w=wide?12:female?8.5:10,y=female?29:30;
 soft(0,y+3,w,3,pal+'60');
 paint([[-w,y+curl],[0,y-1.8,w,y+curl],[2,y+(female?5.6:3),-2,y+(female?4:3),-w,y+curl]],female?'#bf344a':'#93422f8f');
 paint([[-w,y+curl],[-4,y-.5,-2,y-2,0,y-1],[4,y-2,4,y-.6,w,y+curl],[0,y+1.9,-w,y+curl]],female?'#961638':'#481a20');
 paint([[-4,y+2],[2,y+1,4,y+1],[-1,y+3]],female?'#ffb5a9':'#ffd0a7');
 if(id===17){
   paint([[-41,-24],[-18,-16,1,-7],[40,-11]],ink,3.6);
   paint([[3,-4],[33,-9],[29,10,23,15,17,15],[9,13,4,9,3,-4]],'#211d2b');
   paint([[5,-2],[29,-7],[26,11,17,12]],'#47394a');oval(21,-2,1.8,1.8,trim)
 }
 m.skinMap=new Uint32Array(c.getImageData(0,0,384,448).data.buffer);
 // Rings start at the brow axis. Change depth at the jaw, orbit, cheeks, bridge and mouth.
 const rows=[[-48,6,7,18],[-46,13,12,15],[-41,wide?24:19,17,13],[-36,wide?30:24,21,11],
   [-30,wide?35:29,26,8],[-23,wide?38:33,31,5],[-19,wide?39:35,32.5,4],[-16,wide?39:36,33,4],
   [-12,wide?40:37.5,35,3],[-7,wide?40:39,36,2],[-3,40,36,2],[2,40,37,1],[8,41,38,.6],
   [16,41.5,38,0],[24,40,36,0],[33,37,34,-1],[42,32,30,-2],[49,23,23,-2],[53,14,14,-2],[55,.05,.05,-2]];
 const curve=(v,w)=>Math.exp(-v*v/(w*w));
 const nose=female?8:wide?12.4:11.3;
 const strips=rows.map(([h,rx,rz,k])=>Array.from({length:40},(_,i)=>{
   let a=(i-20)*Math.PI/20,x=Math.sin(a)*rx,z=k+Math.cos(a)*rz;
   if(Math.cos(a)>.02){
     let v=Math.abs(x);
     z+=curve(h+4,17)*curve(v-22,12)*2.1-curve(h+2,5)*curve(v-14,8)*2.35;
     z+=curve(h+13,12)*curve(v,6)*nose+curve(h+17,3)*curve(v,5)*3.4;
     z+=curve(h+29,3)*curve(v,9)*1.75+curve(h+41,5)*curve(v,10)*2;
   }
   return [x,h,z]
 }));
 for(let j=1;j<strips.length;j++)for(let i=0;i<40;i++){
    let k=(i+1)%40,A=strips[j-1],B=strips[j];
    m.quad(A[i],B[i],B[k],A[k],i>=10&&i<30?0x1000000:skin)
 }
 for(let h of [-1,1]){
    m.ball([39*h,-9,1],[5,10,6],skin,10,6);
    m.ball([40*h,-9,4],[3.5,6,3.4],wide?'#a95438':'#d98970',8,4);
    m.tube([40*h,-12,6],[42*h,-7,6],1.3,1.5,skin,5)
 }
 if(typeof regalia==='function')regalia(m,u,s)
}
