'use strict';
// Orthographic, depth-tested triangle renderer. Y is up and Z points at the viewer.
// Static body parts are indexed once and articulated with rigid bone transforms.
const Forge=(()=>{
 const PI=Math.PI,sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>Math.max(a,Math.min(x,b));
 const lerp=(a,b,t)=>a+(b-a)*t, vMix=(a,b,t)=>a.map((x,i)=>lerp(x,b[i],t));
 const plus=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(p,v)=>p.map(x=>x*v);
 const norm=a=>mul(a,1/(Math.hypot(...a)||1)),cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
 const rgb=h=>typeof h==='number'?h:parseInt(h.slice(1),16);
 const shade=(h,v)=>{let a=rgb(h);return '#'+[16,8,0].map(n=>Math.min(255,Math.round(((a>>n)&255)*v)).toString(16).padStart(2,'0')).join('')};
 const styles=[
 // cloak, cuirass, trim, stone
 '087448 235341 ffc568 50ffbc','f1f5ff 354675 f0bd62 69bcff','2760cb c2dcf9 f9d88c 6ff6ff','202c3b 484457 f6ac4b ff7e4b',
 'ecf8ff c99048 ffda70 79daff','a56b24 747a8e fadd89 ffd448','22825a 165140 ffc765 b9ff81','14797c 418e95 f7dd9c 6ff4db',
 'a62128 483236 f3b35a ff734d','754667 38304e e3ae75 ff9846','195f48 303b48 e9c06d 83ffb7','33af8f 325a61 f6d189 7fffea',
 '313668 202738 f3c069 948bff','3e2c64 27213c c1d6f9 c385ff','354797 53678c ecc474 79c5ff','604128 493a35 f1ab55 ff962c',
 '702622 3c434f e5bd6c ff6c47','192c69 353b59 f5bf78 77c2ff','174174 607396 deefff 6ec9ff','faf2da 505569 edb957 ffbd38',
 '692d8c 663f82 f0d5a1 e788ff','3568a2 304161 f4c274 7fcaff','283a65 232f4e d9af63 7fd8ff','4a47a5 262855 d1e4ff 8cd9ff',
 '9f3326 512b34 ffcd65 ffb855','bd202b ecddc9 f5c272 fe7a49','dc2939 952234 ffca51 ffc051','a43324 9d6235 f8c06b ff7834',
 'c64112 312f37 fcbd47 ffbb4c','813a32 58607d f4c480 f69863','3b8396 323444 f7b34e 42dffd','db543d ede3c6 ebb469 ff7953',
 'f6efe0 5c7995 f5c87a 99e3ff','cd6021 373b48 ecc569 ffbe65','752f32 302831 eca259 ff6c38','d7463a 376278 f5c190 42eeff',
 'c41928 2f2932 ffc14b ff4729','b34ab7 6c2d72 f6ca91 ff85f0','7c2551 392540 f3bd5d d74cff','d2a347 66512a fbe080 ffd163',
 'ae3027 363342 dba14f ff8847','dec02e 704421 f7dd8c fbfd43','4f518b a67c3f f9cd75 ffad42','5d2735 3c303c f4af62 ff6955',
 'f1f5ff 8697b2 f3d693 acffff','ac602d 5c372a e4ae56 ffa355','c43a21 8a4725 f3bb55 ff7735','244b67 54565b fbcf73 8ae1fb'
 ].map((a,id)=>{
  let [main,metal,trim,gem]=a.split(' ').map(s=>'#'+s);
  const skin=id===0?'#d98153':id===8?'#cf6649':[3,15,16,29,30,33,34,38,40,43,45,46].includes(id)?'#c88258':[1,2,11,20,23,25,26,31,37].includes(id)?'#ffddc0':'#efb489';
  const heavy=[3,15,16,19,22,33,38,40,43,45].includes(id),slender=[1,9,11,13,20,25,26,31,37,46].includes(id);
  return {main,metal,trim,gem,dark:shade(metal,.48),skin,heavy,slender,bulk:heavy?1.2:slender?.87:1, robe:[1,6,9,12,13,24,25,31,32,37,39,41].includes(id)}
 });
 class Mesh{
  constructor(){this.v=[];this.ix=[];this.cache=new Map()}
  tri(a,b,c,col){
   for(let p of [a,b,c]){
    let i=this.cache.get(p);
    if(i===undefined){i=this.v.length;this.v.push(...p);this.cache.set(p,i)}
    this.ix.push(i)
   }
   this.ix.push(rgb(col))
  }
  quad(a,b,c,d,col){this.tri(a,b,c,col);this.tri(a,c,d,col)}
  rings(rings,col){
   let n=rings[0].length;
   for(let k=1;k<rings.length;k++){
    let a=rings[k-1],b=rings[k];
    for(let j=0;j<n;j++){let l=(j+1)%n;this.quad(a[j],b[j],b[l],a[l],col)}
   }
   for(let r of [rings[0],rings[rings.length-1]])for(let i=2;i<n;i++)this.tri(r[0],r[i-1],r[i],col)
  }
  lathe([x,y,z],rows,col,n=12){
    this.rings(rows.map(([h,rx,rz])=>Array.from({length:n},(_,i)=>[x+rx*sin((i+.5)*2*PI/n),y+h,z+rz*cos((i+.5)*2*PI/n)])),col)
  }
  ball(p,[w,h,d],col,n=10,k=6){
    let rows=[];for(let i=0;i<=k;i++){let a=PI*(i/k-.5);rows.push([h*sin(a),w*cos(a),d*cos(a)])}
    this.lathe(p,rows,col,n)
  }
  tube(a,b,r,s,col,n=8){
    let v=norm(sub(b,a)),right=norm(cross(v,Math.abs(v[0])>.85?[0,1,0]:[1,0,0])),up=cross(v,right);
    let dirs=Array.from({length:n},(_,j)=>plus(mul(right,cos(2*PI*j/n)),mul(up,sin(2*PI*j/n))));
    this.rings([dirs.map(d=>plus(a,mul(d,r))),dirs.map(d=>plus(b,mul(d,s)))],col)
  }
  box([x,y,z],[w,h,d],col){
    this.rings([-1,1].map(e=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([a,b])=>[x+a*w*.5,y+h*e*.5,z+b*d*.5])),col)
  }
  seal(){this.v=new Float32Array(this.v);this.ix=new Uint32Array(this.ix);this.cache=null;return this}
 }
 // Compact matrices stored as column vectors plus translation.
 const vec=(m,x,y,z)=>[m[0]*x+m[3]*y+m[6]*z+m[9],m[1]*x+m[4]*y+m[7]*z+m[10],m[2]*x+m[5]*y+m[8]*z+m[11]];
 function xf([x,y,z],a=0,b=0,c=0,w=1,h=1,d=1){
   let u=sin(a),v=cos(a),l=sin(b),k=cos(b),s=sin(c),t=cos(c);
   return [w*k*t,w*k*s,-w*l,h*(t*l*u-s*v),h*(s*l*u+t*v),h*k*u,d*(t*l*v+s*u),d*(s*l*v-t*u),d*k*v,x,y,z]
 }
 function chain(A,B){
   let c=[];
   for(let i=0;i<12;i+=3)for(let j=0;j<3;j++)c[i+j]=A[j]*B[i]+A[j+3]*B[i+1]+A[j+6]*B[i+2]+(i===9?A[j+9]:0);
   return c
 }
 function bone(from,to,rad=1){
   let axis=sub(to,from),y=norm(axis),x=norm(cross(y,Math.abs(y[2])>.92?[0,1,0]:[0,0,1])),z=cross(x,y);
   return [...mul(x,rad),...axis,...mul(z,rad),...from]
 }
 let buf,ctx,pixels,bytes,depth,temp=new Float32Array(65000),S,W,H,X,Y,lowX,lowY,highX,highY;
 function init(){
   if(buf)return;
   S=1.13;W=690;H=544;X=W/2;Y=493;
   buf=document.createElement('canvas');buf.width=W;buf.height=H;ctx=buf.getContext('2d');
   pixels=ctx.createImageData(W,H);bytes=new Uint32Array(pixels.data.buffer);depth=new Float32Array(W*H)
 }
 function drawMesh(mesh,m){
  const v=mesh.v,ix=mesh.ix;
  if(v.length>temp.length)temp=new Float32Array(v.length);
  for(let i=0;i<v.length;i+=3){
   let x=v[i],y=v[i+1],z=v[i+2],X3=m[0]*x+m[3]*y+m[6]*z+m[9],Y3=m[1]*x+m[4]*y+m[7]*z+m[10],Z3=m[2]*x+m[5]*y+m[8]*z+m[11];
   temp[i]=X+X3*S;temp[i+1]=Y+(-Y3*.994+Z3*.103)*S;temp[i+2]=Z3*.994+Y3*.103
  }
  for(let i=0;i<ix.length;i+=4){
   let a=ix[i],b=ix[i+1],d=ix[i+2],col=ix[i+3],x=temp[a],y=temp[a+1],z=temp[a+2],bx=temp[b],by=temp[b+1],cx=temp[d],cy=temp[d+1];
   let vx=bx-x,vy=by-y,vz=temp[b+2]-z,wx=cx-x,wy=cy-y,wz=temp[d+2]-z;
   let area=vx*wy-vy*wx;
   if(Math.abs(area)<.025)continue;
   const l=Math.max(1,Math.ceil(Math.min(x,bx,cx))),r=Math.min(W-2,Math.floor(Math.max(x,bx,cx))),top=Math.max(1,Math.ceil(Math.min(y,by,cy))),end=Math.min(H-2,Math.floor(Math.max(y,by,cy)));
   if(l>r||top>end)continue;
   if(l<lowX)lowX=l;if(top<lowY)lowY=top;if(r>highX)highX=r;if(end>highY)highY=end;
   let e=1/area,dz=(vz*wy-wz*vy)*e,dh=(vx*wz-wx*vz)*e;
   let nz=1/Math.sqrt(1+S*S*(dz*dz+dh*dh));
   let ndl=(.35*S*dz+.77*S*dh+.50)*nz,rim=Math.max(0,.39-nz)*.51;
   let lit=.73+Math.max(-.15,ndl)*.43+(ndl>.88?.075:0),spec=Math.max(0,(.19*S*dz+.42*S*dh+.88)*nz-.938)*625;
   let red=Math.min(255,(col>>>16)*lit+spec+rim*100),green=Math.min(255,(col>>8&255)*lit+spec+rim*145),blue=Math.min(255,(col&255)*(.14+.91*lit)+spec+rim*245+3);
   let rgba=0xff000000|(blue<<16)|(green<<8)|red;
   let sx=wy*e,sy=-wx*e,tx=-vy*e,ty=vx*e;
   for(let j=top;j<=end;j++){
    let t=sx*(l-x)+sy*(j-y),u=tx*(l-x)+ty*(j-y),Z=z+dz*(l-x)+dh*(j-y),off=j*W+l;
    for(let k=l;k<=r;k++,off++,t+=sx,u+=tx,Z+=dz){
     if(t>=-.00015&&u>=-.00015&&t+u<=1.00015&&Z>=depth[off]){bytes[off]=rgba;depth[off]=Z}
    }
   }
  }
 }
 function ink(){
   for(let y=lowY;y<=highY;y++)for(let j=y*W+lowX,end=y*W+highX;j<=end;j++){
    let z=depth[j];if(z< -999)continue;
    if(z-Math.min(depth[j-1],depth[j+1],depth[j-W],depth[j+W])>24)bytes[j]=0xff261727
   }
   ctx.putImageData(pixels,0,0,lowX-1,lowY-1,highX-lowX+3,highY-lowY+3);
 }
 const built=new Map();
 function build(u){
  const id=u.id,s=styles[id],{main,metal,trim,gem,dark,skin,slender,heavy,robe}=s;
  let part={},m;
  const make=(key,fn)=>{m=new Mesh;fn();part[key]=m.seal()};
  const shell=(y,r,d,H,color,r2=r,d2=d,x=0,z=0,n=12)=>m.lathe([x,y,z],[[0,r,d],[H,r2,d2]],color,n);
  const o='#212134',gold=shade(trim,.81),edge=shade(metal,1.34),cloth=shade(main,.65),fur='#e4d6b9';
  const silk=robe||id===0||id===37, b=s.bulk;
  const badge=(x,y,z,n,col)=>{
    let p=[x,y,z+n*.32],r=[[x,y+n,z],[x+n*.8,y,z],[x,y-n,z],[x-n*.8,y,z]];
    for(let i=0;i<4;i++)m.tri(p,r[i],r[(i+1)%4],col)
  };
  const layer=(a,b,from,to,r,R,col)=>m.tube(vMix(a,b,from),vMix(a,b,to),r,R,col,9);
  make('head',()=>head3D(m,u,s));
  make('weapon',()=>equip3D(m,u,s,false));
  if(['dualJi','dualSword','claws','shield'].includes(u.type))make('second',()=>equip3D(m,u,s,true));
  make('body',()=>{
    m.lathe([0,0,0],[[0,29,20],[34,34,21],[58,46,26],[72,46,23],[85,28,17]],silk?main:dark);
    shell(75,18,16,26,skin,15,13);
    for(let j=0;j<4;j++){
      let col=silk?main:j%2?metal:shade(metal,.86);
      let k=31+j*9;shell(k,37+j*3,23+j,9,col,36+j*3,22+j);
      shell(k,37.3+j*3,24+j,1.9,j===0?trim:edge)
    }
    shell(67,47,27,13,silk?cloth:metal,38,20);
    shell(80,38,20,4,trim,26,17);
    for(let a of [-1,1]){
      let A=[a*35,78,10],B=[-a*20,a===1?31:44,25];
      layer(A,B,0,.9,7,5,silk?cloth:dark);
      if(silk){
       m.quad([a*26,85,15],[a*36,77,14],[-a*15,37,24],[-a*25,40,21],shade(main,1.3));
       m.tube([a*26,85,15],[-a*25,40,25],2,2,trim,5)
      }else{
       m.quad([a*5,68,29],[a*37,80,17],[a*40,61,19],[a*5,48,29],metal);
       m.tri([a*37,80,17],[a*44,73,20],[a*5,57,31],edge);
       m.tube([a*39,79,18],[0,57,30],3,2,trim)
      }
      m.ball([a*30,75,22],[6,6,4],trim,7,4)
    }
    if(!silk){badge(0,59,31,15,trim);badge(0,59,35,9,gem)}
    shell(12,37,24,17,o,36,24);
    shell(11,38,25,3,trim);shell(27,37,25,3,trim);
    m.box([0,21,25],[27,16,6],gold);badge(0,21,29,10,trim);badge(0,21,31,6,gem);
    shell(5,40,26,6,main,37,25);
    if(id%4===2||[0,3,36,45].includes(id)){
     shell(75,42,24,9,main,34,21);
     shell(82,35,21,7,shade(main,1.2),30,19)
    }
    if(u.type==='bow'){
     let a=[-15,24,-32],b=[36,93,-37];m.tube(a,b,11,13,'#572a20');
     layer(a,b,.89,1,14,14,trim);
     for(let j=-1;j<=1;j++){
      let start=[35+j*7,92,-38],end=[50+j*9,115+j*4,-38];
      m.tube(start,end,2,2,'#f7d598');layer(start,end,.6,1,4,3,main)
     }
    }
  });
  make('skirt',()=>{
    shell(-13,39,29,24,dark,36,22);
    for(let sign of [-1,1]){
     let l=robe?78:heavy?47:52;
     for(let i=0;i<4;i++){
      let ang=(i-1.45)*.66+(sign>0?.03:0);
      const pt=(a,h,extra=0)=>[sign*(41+14*h+extra)*cos(a),(9-l*h-8*h*sin(i*2)),(27+14*h+extra)*sin(a)];
      let q=ang-.336,r=ang+.336;
      m.quad(pt(q,0),pt(r,0),pt(r,1),pt(q,1),silk?main:i%2?dark:metal);
      for(let j of (silk?[.94]:[.26,.49,.73,.95])){
       m.tube(pt(q,j,1),pt(r,j,1),j>.9?2.0:1,j>.9?2.0:1,j>.9?trim:edge,4)
      }
      m.tube(pt(q,0),pt(q,1,1),1.4,1.5,gold,4)
     }
    }
    let len=robe?82:id%2?46:61;
    m.quad([-19,8,28],[19,8,28],[14,-len+5,45],[-14,-len+5,45],main);
    m.tri([-14,-len+5,45],[14,-len+5,45],[0,-len-5,46],main);
    for(let i of [-1,1]){
      m.tube([i*17,7,29],[i*13,-len+6,46],1.9,1.8,trim);
      m.tube([i*13,-len+6,46],[0,-len-3,47],1.9,1.8,trim)
    }
    badge(0,1-len*.55,41,10,trim);badge(0,1-len*.55,44,5,gem)
  });
  make('cape',()=>{
    let width=robe?49:heavy?58:46,length=robe?153:id%3===1?98:142;
    const pt=(j,k)=>{let a=j*.25;return [a*(width+18*k),-k*(length+8*cos(a*8)),18*a*a-8*cos(a*11)-k*(48+10*cos(a*6))]};
    for(let i=-4;i<4;i++){
     for(let j=0;j<3;j++){
      let h=j/3,H=(j+1)/3;
      m.quad(pt(i,h),pt(i+1,h),pt(i+1,H),pt(i,H),i%2?main:shade(main,.84))
     }
     m.tube(pt(i,1),pt(i+1,1),2,2,trim,5);
     m.tube(pt(i,.936),pt(i+1,.936),1,1,gold,4)
    }
    for(let i of [-4,4])m.tube(pt(i,0),pt(i,1),1.6,2.3,trim)
  });
  make('pauldron',()=>{
    const high=id===4||id===36||id===22||id===19,spikes=heavy||high||id===8;
    for(let j=0;j<3;j++){
     let r=21-j*2;shell(j*8-16,r,r,9,silk?main:metal,r-3,r-3,0,0,9);
     shell(j*8-16,r+.4,r+.3,2,j===2?trim:edge,r+.5,r+.5,0,0,9)
    }
    m.ball([0,9,0],[17,9,16],high?trim:metal,10,4);
    m.ball([0,1,17],[9,8,4],trim,8,4);badge(0,2,21,6,gem);
    if(spikes)for(let j=-1;j<=1;j++)m.tube([j*10,13,0],[j*17,j===0?30:23,1],6,.05,trim,6);
    if([4,5,15,19,33,44,47].includes(id))for(let j=0;j<10;j++)m.ball([17*cos(j*.628),7,17*sin(j*.628)],[6,6,6],fur,6,3)
  });
  for(let key of ['thigh','shin','arm','brace']){
   make(key,()=>{
    const r=key==='thigh'?18:key==='shin'?15:robe?16:13;
    let outer=key==='thigh'?o:key==='arm'?main:metal;
    shell(0,r,r,1,outer,r*.78,r*.8);
    if(key==='arm'&&robe)shell(.36,r,r,.77,main,24,24);
    if(key==='shin'||key==='brace'){
      shell(.09,r+2,r+2,.11,trim);shell(.25,r+1,r+1,.32,dark,r-1,r-1);
      shell(.28,r+1,r+1,.06,edge);shell(.8,r*.88,r*.9,.1,trim);
      m.box([0,.5,-r*.93],[r*.54,.53,3],gold)
    }
   })
  }
  make('boot',()=>{
    shell(-13,17,26,6,o,17,26,0,6,9);
    shell(-8,17,26,11,dark,16,23,0,6,9);
    m.ball([0,1,16],[16,10,19],metal,8,4);
    shell(0,17,17,19,dark,14,15,0,0,9);
    m.box([0,2,31],[20,4,5],trim)
  });
  make('knee',()=>{m.ball([0,0,0],[16,15,18],metal,8,5);badge(0,0,17,11,trim)});
  make('hand',()=>{m.ball([0,0,0],[12,13,11],id%3?dark:'#462f2c',9,5);m.ball([0,3,7],[7,7,7],skin,7,4)});
  make('elbow',()=>m.ball([0,0,0],[12,13,12],dark,7,4));
  if(built.size>7)built.delete(built.keys().next().value);built.set(id,part);return part
 }
 function draw(c,u,x,y,scale,angle,time){
   init();let p=built.get(u.id)||build(u),s=styles[u.id],b=s.bulk,mode=u.mode,t=u.t||0;
   bytes.fill(0);depth.fill(-1000);lowX=W;lowY=H;highX=highY=0;
   const beat=sin(time*2.7+u.id*.78),running=mode==='walk',step=running?sin(u.walk*1.67):0;
   const air=mode==='pursue',sprint=mode==='dash',hurt=mode==='hurt'||mode==='fall',guard=mode==='block'||(mode==='special'&&u.kind==='counter');
   const special=mode==='special'&&!guard,superHit=mode==='windup',hit=mode==='attack'||special||air||superHit;
   const prep=superHit?.38:air?.225:special?.205:u.chain===3?.17:.105;
   const f=hit?cl(t/prep):0, swing=hit?cl((t-prep*.48)/(.67*prep)):0,follow=hit?cl((t-prep*1.12)/Math.max(.12,(u.len||.43)-1.12*prep)):0;
   const wind=f<.49?f*2.04:(1-swing),slash=Math.sin(swing*PI*.5)*(1-follow*follow);
   const stab=['spear','ji','guandao','staff'].includes(u.type),up=special&&u.kind==='launch',cast=special&&['orb','fire','bolt','spread'].includes(u.kind);
   const twirl=special&&(u.kind==='spin'||u.kind==='flurry')?2*PI*cl(t/(u.len||.58)):0;
   let floor=112+beat*1.8+(running?Math.abs(step)*9-4:0)-(guard?29:sprint?24:hurt?10:0)-wind*9-slash*11;
   const tip=(running?.26:sprint?.64:hurt?-.52:guard?.23:0)+.36*slash-.23*wind;
   const spin=angle+twirl,ax=xf([0,0,0],0,spin),hip=chain(ax,xf([0,floor,0],tip,.17+slash*.24-wind*.48-.09*step)),
    shoulder=(side)=>[side*(43*b+1),68,0],torso=chain(hip,xf([0,0,0],0,-.16-.17*step+slash*.29,0,b,1,b));
   drawMesh(p.body,torso);
   drawMesh(p.skirt,chain(ax,xf([0,floor,0],-.06-.18*slash,.21,0,b,1,b)));
   let capeAngle=(running?.34:sprint?.9:0)+.13*slash+.064*sin(time*4.1);
   drawMesh(p.cape,chain(hip,xf([0,73,-21*b],capeAngle,0,.075*sin(time*3),b,1,1)));
   let face=chain(hip,xf([0,128,3],-.59*tip+(hurt?-.29:0)+beat*.02,-.125-.24*slash+.22*wind,.025*beat));
   drawMesh(p.head,face);
   for(let side of [-1,1]){
    let upper=[side*23*b,floor-6,side*4];
    let foot=[side*(35*b+slash*5),13,side*(running?step*59:sprint?78:40+slash*27)];
    foot[1]+=running?Math.max(0,side*cos(u.walk*1.67))*34:air?side>0?51:9:0;
    let knee=vMix(upper,foot,.52);knee[2]+=14+Math.max(0,115-floor)*.59+Math.max(0,foot[1]-14)*.54;
    knee[0]+=side*(guard?12:6);
    drawMesh(p.thigh,chain(ax,bone(upper,knee,b)));
    drawMesh(p.shin,chain(ax,bone(knee,foot,b)));
    drawMesh(p.knee,chain(ax,xf(knee,0,side*.25,0,b,1,b)));
    drawMesh(p.boot,chain(ax,xf(foot,foot[1]>17?.41:0,side*.26,0,b,1,b)))
   }
   const main=[-48*b,34+beat*2,39],off=[43*b,37,41];
   let a=stab?1.03:u.type==='bow'?.23:u.type==='fan'?.29:.67,tilt=0,twist=0;
   let h=main,otherHand=off;
   if(running||sprint){
    h=[-49*b,40,-24+step*33];otherHand=[44*b,52,44-step*33];a=stab?1.43:2.38
   }
   if(guard){h=[-40,54,67];otherHand=[20,75,68];a=.12;tilt=-.24}
   if(hurt){h=[-70*b,11,7];otherHand=[74*b,45,6];a=1.82}
   if(hit){
     let high=u.chain===2||up;
     h=vMix(h,stab?[-55,62,-24]:[-52,115,12],wind);
     h=vMix(h,[-28,high?81:53,92],slash);
     otherHand=vMix(otherHand,[60,50,-32],slash);
     a=lerp(a,up?1.93:stab?.3:-.65,wind);
     a=lerp(a,high?.58:air?1.92:stab?1.48:1.88,slash);
     twist=slash*.47;
     if(cast){
      a=.13;h=[-32,64,lerp(58,100,slash)];otherHand=[23,67,lerp(44,4,wind)];
      if(u.type==='bow')otherHand=[8,68,23+slash*30]
     }
   }
   if(stab&&!hurt&&!guard&&!sprint&&!running){
    tilt=-.46;
    otherHand=[h[0]+24,h[1]+cos(a)*46,h[2]+sin(a)*49]
   }
   if(u.type==='shield')otherHand=[40,48,guard?90:67];
   for(let side of [-1,1]){
    let A=shoulder(side),B=side===-1?h:otherHand,C=vMix(A,B,.51);
    C[0]+=side*13;C[1]-=14;C[2]-=running?5:9;
    drawMesh(p.arm,chain(hip,bone(A,C,b)));
    drawMesh(p.brace,chain(hip,bone(C,B,b)));
    drawMesh(p.elbow,chain(hip,xf(C)));
    drawMesh(p.pauldron,chain(hip,xf(A,tip*.25,0,-side*.19,b,1,b)));
    drawMesh(p.hand,chain(hip,xf(B,0,0,0,b,b,b)))
   }
   drawMesh(p.weapon,chain(hip,xf(h,a,twist,tilt)));
   if(p.second)drawMesh(p.second,chain(hip,xf(otherHand,u.type==='shield'?.09:1.25-slash*1.58,u.type==='shield'?0:-.25,.2)));
   ink();
   let left=lowX-1,top=lowY-1,w=highX-lowX+3,height=highY-lowY+3;
   c.drawImage(buf,left,top,w,height,x+(left-X)*scale/S,y+(top-Y)*scale/S,w*scale/S,height*scale/S)
 }
 return {draw,styles}
})();
