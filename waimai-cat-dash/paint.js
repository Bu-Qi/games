'use strict';
const Street=(()=>{
 const PI=Math.PI, TAU=2*PI,sky=new Image(),atlas=new Map(),ink='#122c48';
 let w,h,base,horizon,unit,eye,lane,dx,c,world,hit=0,trail=[],time=0,lite=false;
 sky.src='city.webp';
 const clamp=(v,m=0,M=1)=>Math.max(m,Math.min(v,M));
 const noise=i=>{let x= Math.sin(i*134.2+83.2)*43758.53;return x-Math.floor(x)};
 function line(x,y,X,Y,col,r){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=r;c.stroke()}
 function oval(x,y,rx,ry,fill,edge,l){
   c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);finish(fill,edge,l)
 }
 function finish(fill,edge,l){
   if(fill){c.fillStyle=fill;c.fill()}
   if(edge){c.strokeStyle=edge;c.lineWidth=l;c.stroke()}
 }
 function poly(points,fill,edge,l){
   c.beginPath();c.moveTo(points[0],points[1]);
   for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
   c.closePath();finish(fill,edge,l)
 }
 function box(x,y,W,H,r,fill,edge,l){
   c.beginPath();
   if(c.roundRect)c.roundRect(x,y,W,H,r);
   else{
     r=Math.min(r,W*.5,H*.5);
     c.moveTo(x+r,y);c.arcTo(x+W,y,x+W,y+H,r);c.arcTo(x+W,y+H,x,y+H,r);
     c.arcTo(x,y+H,x,y,r);c.arcTo(x,y,x+W,y,r);c.closePath()
   }
   finish(fill,edge,l)
 }
 function paw(x,y,r,fill){
   for(let i=0;i<4;i++)oval(x+r*(i-1.5)*.46,y-r*(i===0||i===3?.15:.52),r*.19,r*.245,fill);
   c.beginPath();c.moveTo(x-r*.6,y+r*.3);c.quadraticCurveTo(x,y-r*.64,x+r*.6,y+r*.3);
   c.quadraticCurveTo(x+r*.91,y+r*.9,x,y+r*.62);c.quadraticCurveTo(x-r*.91,y+r*.9,x-r*.6,y+r*.3);finish(fill)
 }
 function star(x,y,r,col){
   poly([x,y-r,x+r*.23,y-r*.23,x+r*.82,y,x+r*.23,y+r*.23,x,y+r,x-r*.23,y+r*.23,x-r*.82,y,x-r*.23,y-r*.23],col)
 }
 function item(type){
   if(type==='coin'){
    oval(0,2,34,34,'#dd7609','#993712',3);oval(0,-2,33,33,'#ffdc20','#fff5b9',3);
    oval(0,-2,25,25,'#ffac00','#cc6a0d',3);
    paw(0,-1,22,'#c16707');paw(0,-4,22,'#fff679');
    star(-20,-25,10,'#fff');return
   }
   if(type==='bag'){
     box(-45,-46,90,92,23,'#ef5108','white',9);
     box(-45,-46,90,92,23,'#ff7d11','#743415',4);
     box(-39,-40,78,80,18,'#ff8e10','#ffca45',3);
     c.beginPath();c.arc(0,-12,13,PI,TAU);finish(null,'white',7);
     poly([-24,-11,24,-11,28,26,-28,26],'white');paw(0,7,16,'#ff6907')
   }else if(type==='pin'){
     const pin=()=>{c.beginPath();c.moveTo(0,53);c.bezierCurveTo(-7,46,-43,15,-43,-10);c.arc(0,-10,43,PI,TAU);c.bezierCurveTo(43,15,6,46,0,53)};
     pin();finish('#00c783','#fff',9);pin();finish('#00ce8e','#075651',4);
     oval(0,-10,32,32,'#00b57b','#57f5b4',2.8);poly([-23,-10,0,-30,23,-10,17,-10,17,8,5,8,5,-4,-5,-4,-5,8,-17,8,-17,-10],'#fff')
   }else{
     poly([0,-48,39,-48,8,-7,36,-7,-27,54,-10,8,-37,8],'#ffcc00',ink,6);
     poly([5,-42,28,-42,-2,-2,21,-2,-16,35,2,1,-26,1],'#fffc88')
   }
 }
 function sprite(key,ww,hh,x,y,fn,quality=1){
   if(atlas.has(key))return atlas.get(key);
   const pic=document.createElement('canvas');pic.width=Math.ceil(ww*quality);pic.height=Math.ceil(hh*quality);
   const old=c;c=pic.getContext('2d');c.scale(quality,quality);c.translate(x,y);c.lineJoin=c.lineCap='round';
   fn();c=old;atlas.set(key,{pic,ww,hh,x,y});return atlas.get(key)
 }
 function blit(obj,x,y,r,fx=1){
   c.drawImage(obj.pic,x-r*obj.x*fx,y-r*obj.y,r*obj.ww*fx,r*obj.hh)
 }
 function icon(id){return sprite(id,120,120,60,60,()=>item(id),2)}
 function car(type,id){return sprite(type+id,170,162,85,160,()=>drawTraffic(c,type,id),1.6)}
 function tree(id){return sprite('tree'+id,240,260,120,256,()=>drawTree(c,id))}
 function shop(id,d){return sprite('s'+id+':'+d,380,644,d===1?84:296,640,()=>drawShop(c,id,d))}
 function legend(canvas,n){
   c=canvas.getContext('2d');c.clearRect(0,0,150,100);
   if(n===0){blit(icon('bag'),38,52,.69);blit(icon('pin'),114,51,.67)}
   if(n===1){blit(car('car',0),80,77,.61);blit(car('cones',0),42,91,.52)}
   if(n===2){blit(icon('rush'),75,48,.84);star(30,44,16,'#ff8904');star(117,52,12,'#ff8904')}
 }
 function drawSky(){
   const height=horizon*1.26;
   if(sky.naturalWidth){
     const W=Math.max(w+unit*.98,height*2.1),H=Math.min(W*sky.naturalHeight/sky.naturalWidth,height*1.53);
     c.drawImage(sky,(w-W)*.5+dx*1.18,height-H,W,H)
   }else{
     const air=c.createLinearGradient(0,0,0,height);air.addColorStop(0,'#088ef1');air.addColorStop(1,'#b5faff');c.fillStyle=air;c.fillRect(0,0,w,height)
   }
   c.fillStyle='#25ccdd';c.fillRect(0,height-1,w,h-height+1);
   for(let i=1;i<=28;i++){
     let x=(noise(i)*w+time*(10+i*.2))%(w+120)-120,y=height+noise(-i)*.23*h;
     line(x,y,x+16+noise(i)*63,y,'#baffff',.5+noise(i+19))
   }
 }
 // Perspective with a single stable vanishing point, easing the camera
 // after each lane change. z is positive in front of the scooter.
 function depth(z){return eye/Math.max(.25,eye+z)}
 function cx(p){return w*.5+dx*(1-p)-lane*unit*p*.13}
 function gy(p){return horizon+(base-horizon)*p}
 function stripe(from,to,x1,x2,color,offset=0){
   const a=cx(from),b=cx(to),p=from*unit,q=to*unit;
   const ya=gy(from)-offset*p,yb=gy(to)-offset*q;
   poly([a+p*x1,ya,a+p*x2,ya,b+q*x2,yb,b+q*x1,yb],color)
 }
 function openBlock(i,d){
   const block=Math.floor((i+4)/17);
   return d<0?block%2===0:block%4===3
 }
 function road(){
   const end=depth(240),near=(h-horizon)/(base-horizon)+.16;
   const roadGrad=c.createLinearGradient(0,horizon,0,h);
   roadGrad.addColorStop(0,'#b2cee1');roadGrad.addColorStop(.28,'#858fa2');roadGrad.addColorStop(1,'#48546d');
   stripe(near,end,-1.76,1.76,roadGrad);
   for(const d of [-1,1]){
     stripe(near,end,d*1.61,d*1.74,'#364667a3');
     stripe(near,end,d*1.51,d*1.55,'#ffe388');
     stripe(near,end,d*1.58,d*1.596,'#ffc026');
     const curb=Math.floor((world-10)/5);
     for(let i=curb;i<=curb+42;i++){
       if(openBlock(i,d))continue;
       const z=i*5-world;
       if(z< -eye*.45)continue;
       stripe(depth(z-2.62),depth(z+2.62),d*2.12,d*7,'#efd8b6',.064)
     }
     stripe(near,end,d*1.69,d*2.19,'#ebd7b8',.064);
     stripe(near,end,d*1.68,d*1.83,'#fff9d6',.064);
     stripe(near,end,d*1.2,d*1.255,'#a7bdd41c')
   }
   for(let j=Math.ceil((world+170)/4);j>=Math.floor((world-10)/4);j--){
     const z=j*4-world;if(z< -eye*.39)break;
     const p=depth(z),q=depth(z+4.1);
     if(gy(q)>h+16)break;
     const cross=j%27===12;
     if(cross){
       for(let x=-1.42;x<1.45;x+=.291)stripe(p,depth(z+2.5),x,x+.173,'#f1f6edd7')
     }else for(let d of [-1,1])stripe(p,depth(z+1.95),d*.477,d*.523,'#fffcf3ed');
     for(let d of [-1,1]){
       const far=(openBlock(Math.round((j*4)/5),d)?2.18:4.3)*d;
       stripe(p,q,d*1.67,d*1.84,j%2?'#f2efdf':'#d4584f');
       stripe(p,depth(z+.054),d*1.84,far,'#bcaa99',.065);
       stripe(p,q,d*1.84,d*1.9,'#f7eddc',.064)
     }
     // Sun patches and shallow wheel streaks on the asphalt
     for(let k=0;k<(lite?1:3);k++){
       const x=noise(j*9+k)*2.98-1.49;
       stripe(p,depth(z+1.5+noise(11*j+k)*2),x,x+.009,'#233c6126')
     }
     if(j%5===1){
       const a=cx(p)+1.67*p*unit,b=gy(p),r=p*unit;
       poly([a,b,a-1.01*r,b+.095*r,a-1.17*r,b+.056*r,a-r*.73,b-.035*r,a-r*.75,b-.15*r,a,b-.26*r],'#112d602a')
     }
   }
 }
 function edge(){
   // Storefronts and tree canopies are cached, road markings and shadows
   // are reprojected continuously. The sea wall opens on alternate blocks.
   const end=Math.floor((world-9)/5),start=Math.ceil((world+(lite?114:165))/5);
   for(let i=start;i>=end;i--){
     let z=i*5-world,p=depth(z);
     if(z< -eye*.43)continue;
     let x=cx(p),r=p*unit,y=gy(p)-r*.064;
     for(let d of [-1,1]){
       let corner=x+d*r*2.55;
       if(d>0&&corner-r*1.14>w||d<0&&corner+r*1.14<0)continue;
       const open=openBlock(i,d);
       if(!open&&i%2===0){
         const j=12+i/2;
         const type=Math.floor(noise(j*d+214)*8);
         blit(shop(type,d),corner,y,r*.0071)
       }
       if(open){
         const near=depth(z-5),X=cx(near)+d*unit*near*2.14,Y=gy(near)-unit*near*.064,U=unit*near;
         const inner=x+d*2.14*r;
         if(near<3){
           poly([inner,y,inner,y-.13*r,X,Y-.13*U,X,Y],'#5a849d');
           line(inner,y-r*.12,X,Y-U*.12,'#faf3df',r*.047);
           for(let t of [.19,.32])line(inner,y-r*t,X,Y-U*t,'#f8feff',r*.03);
         }
         box(inner-.027*r,y-r*.37,.054*r,r*.37,.015*r,'#eefdfb','#476d8a',r*.009);
         box(inner-.026*r,y-r*.24,.052*r,r*.06,.009*r,'#f97f32')
       }
       if((i+(d===1?1:0))%3===1)blit(tree(open?1:0),x+d*2.12*r,y,r*.0053);
       if((i+2*d)%7===0){
         let a=x+d*1.995*r,t=y-r*1.48;
         line(a,y,a,t,'#244566',r*.036);
         line(a-.006*r,y,a-.006*r,t,'#8cc1d9',r*.012);
         line(a,t,a-d*.26*r,t-.12*r,'#304868',r*.031);
         oval(a-d*.26*r,t-.12*r,.105*r,.037*r,'#f9fffb',ink,.011*r);
         box(a-d*.12*r-.085*r,y-r*1.15,.17*r,.33*r,.015*r,i%2?'#ef4252':'#008bb8','#fff',r*.009);
         paw(a-d*.12*r,y-r*.98,r*.071,'white')
       }
     }
   }
   const mist=c.createLinearGradient(0,horizon-12,0,base);
   mist.addColorStop(0,'#dcf9ff00');mist.addColorStop(.046,'#dbfaffcc');mist.addColorStop(.15,'#d1f4fd36');mist.addColorStop(.42,'#d9f6fb00');
   c.fillStyle=mist;c.fillRect(0,horizon-12,w,base-horizon+12)
 }

 function objects(g){
   const sorted=g.items.filter(o=>o.z>=world-eye*.4&&o.z<=world+103).sort((a,b)=>b.z-a.z);
   for(const o of sorted){
     let z=o.z-world,p=depth(z),y=gy(p),x=cx(p)+unit*p*o.lane,r=unit*p;
     const {type}=o;
     if(type==='station'&&o!==g.target)continue;
     c.save();
     c.globalAlpha=clamp((102-z)/19);
     if(type==='coin'){
       oval(x,y,r*.115,r*.031,'#19244768');
       const bob=Math.sin(time*5+.28*o.z),py=y-r*.29+r*.035*bob;
       const scale=clamp(1+(z-6)/47,1,1.73);
       blit(icon('coin'),x,py,r*.00365*scale,.72+.28*Math.cos(time*6+o.z*.23));
       if(bob>.59)star(x+r*.066,py-r*.12,r*.072,'#fff')
     }else if(type==='station'){
       let sz=clamp(r*.61,Math.min(37,w*.088),89),tint=g.carry?'#28ff9e':'#ffba15';
       const t=y-sz*(1.33+.07*Math.sin(5*time));
       oval(x,y,.46*r,.085*r,tint+'7a','#fffce9',.027*r);
       const light=c.createLinearGradient(x,t,x,y);
       light.addColorStop(0,tint+'17');light.addColorStop(1,tint+'ae');
       poly([x-sz*.54,t,x+sz*.54,t,x+.42*r,y,x-.42*r,y],light);
       poly([x-sz*.17,t+sz*.68,x+sz*.17,t+sz*.68,x,t+sz*.9],tint,ink,sz*.04);
       blit(icon(g.carry?'pin':'bag'),x,t,sz*.01);
       for(let i=0;i<5;i++)star(x+sz*.56*Math.cos(i*4+time*3),y-sz*((i*.28+time)%1.43),.068*sz,'#fff')
     }else{
       const tall=type==='car'||type==='van';
       if(!tall&&g.turbo===0&&g.air<.2&&z<g.speed*.88&&z>1&&o.lane===g.lane){
         const a=clamp(r*.25,16,32);
         arrow(x,y-r*.45-a*(.75+.24*Math.sin(time*11)),a)
       }
       oval(x,y-r*.034,r*.452,r*.133,'#0c1a3c50');
       oval(x,y-r*.028,r*.39,r*.067,'#0c1a3c80');
       blit(car(type,type==='van'?o.color%2:tall?o.color:0),x,y,r*.00469);
     }
     c.restore()
   }
 }
 function arrow(x,y,r){
   c.save();c.translate(x,y);c.scale(r,r);
   for(let i=0;i<2;i++){poly([-.73,0,0,-.52,.73,0,.73,.41,0,-.04,-.73,.41],'#fff181',ink,.072);c.translate(0,-.59)}c.restore()
 }
 function player(g,skin){
   const x=cx(1)+unit*g.x,sz=Math.min(unit*1.268,h*.251);
   const y=base-g.air*Math.min(sz*.88,(base-horizon)*.51);
   const rush=g.turbo>0;
   oval(x,base,sz*.33,sz*.063,'#10243e40');
   oval(x,base,sz*(.21-.07*g.air),sz*.035,'#10243e75');
   if(rush){
     for(let i=0;i<18;i++){
      const progress=(i*.137+time*2)%1,s=(i%2?-1:1)*(.29+noise(i)*.2);
      line(x+s*sz,y+sz*(progress*.7-.7),x+s*sz*1.1,y+sz*(progress*.7-.5),i%2?'#ffdf26':'#ff9a0c',sz*.019)
     }
     oval(x,y-sz*.46,sz*.44,sz*.59,'#ffe43e34','#fffd89',4)
   }
   c.save();c.translate(x,y);
   if(g.hurt>.15&&g.hurt<1.5)c.globalAlpha=.68+.29*Math.sin(time*27);
   if(g.hurt>1.38)c.rotate(.11*Math.sin(g.hurt*33));
   drawRider(c,sz,g.lean,time,g.air,skin);
   if(g.carry){
     oval(0,-.379*sz,.081*sz,.081*sz,'#2ace9b','#fff',sz*.013);
     line(-sz*.038,-sz*.382,-sz*.008,-sz*.35,'white',sz*.022);line(-sz*.008,-sz*.35,sz*.04,-sz*.41,'white',sz*.022)
   }
   c.restore();
   if(rush){
     for(let j=0;j<39;j++){
       let a=j*TAU/39,z=(noise(j)+time*1.68)%1,b=Math.sin(a)*h*.45,e=Math.cos(a)*w*.55;
       line(w*.5+e*z,h*.5+b*z,w*.5+e*(z+.25),h*.5+b*(z+.25),'#fff5a6a1',.6+3*z)
     }
   }
   for(let j=trail.length-1;j>=0;j--){
     let q=trail[j],t=(time-q.born)/q.length;
     if(t>=1||t<0){trail.splice(j,1);continue}
     c.save();c.globalAlpha=1-t;
     const off=sz*t*q.s;
     star((q.lane*.87)*unit+w/2+Math.cos(q.a)*off,base-sz*.4+Math.sin(q.a)*off-sz*t*(1-t),sz*.06*(1-.6*t),q.color);
     c.restore()
   }
   if(g.hurt>1.45){
     c.fillStyle='rgba(255,59,32,'+((g.hurt-1.45)*.64)+')';c.fillRect(0,0,w,h)
   }
 }
 function event(name,obj,g){
   if(!['coin','food','drop','turbo','smash','bump'].includes(name))return;
   if(name==='bump')hit=.25;
   for(let j=0;j<(name==='coin'?4:22);j++)trail.push({born:g.clock,length:.22+Math.random()*.36,s:.34+Math.random()*.76,lane:g.x,
     a:Math.random()*TAU,color:j%4===0?'#fff':name==='bump'?'#ff4b25':name==='drop'?'#54ffc5':'#ffe630'})
 }
 function render(ctx,W,H,g,skin,dt,eco=false){
   lite=eco;
   c=ctx;w=W;h=H;world=g.distance;time=g.clock;
   const portrait=w/h<.96;
   horizon=h*(portrait?.30:.315);base=h*(portrait?.81:.861);
   unit=Math.min(w*.314,h*.325);
   eye=portrait?13.2:10.7;lane=g.x;
   dx=unit*(Math.sin(world*.010)*.245+Math.sin(world*.022)*.165);
   c.save();c.lineCap=c.lineJoin='round';
   if(hit>0){hit=Math.max(0,hit-dt);c.translate(Math.sin(time*110)*hit*27,Math.cos(time*100)*hit*18)}
   drawSky();road();edge();objects(g);player(g,skin);c.restore()
 }
 return {render,event,legend,reset(){hit=0;trail=[]},ready(){
    for(let i=0;i<8;i++)for(let side of [-1,1])shop(i,side)
 }}
})();
