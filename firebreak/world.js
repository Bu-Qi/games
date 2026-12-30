// 长岭村 • deterministic village geometry, hand-drawn materials and ground shadows.
import * as T from './three.js';

export function buildWorld(scene){
  let seed=49172;
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296,
    R=(a,b)=>a+(b-a)*r(), pick=a=>a[Math.floor(r()*a.length)], tau=Math.PI*2,
    {sin,cos,abs,max,min,sqrt,floor}=Math;
  function canvas(w,h=w){const el=document.createElement('canvas'); el.width=w;el.height=h;return el.getContext('2d',{willReadFrequently:true})}
  function texture(ctx){const t=new T.CanvasTexture(ctx.canvas); t.colorSpace=T.SRGBColorSpace; t.anisotropy=4;return t}
  // Tiles in a single atlas keep all the masonry, timber and foliage in one draw.
  const A=canvas(1536),N=512;A.scale(.75,.75);
  function cell(index,fn){A.save();A.translate((index%4)*N,(index>>2)*N);A.beginPath();A.rect(0,0,N,N);A.clip();fn();A.restore()}
  function rect(x,y,w,h,color){A.fillStyle=color;A.fillRect(x,y,w,h)}
  function line(x,y,x2,y2,color,w=1){A.strokeStyle=color;A.lineWidth=w;A.beginPath();A.moveTo(x,y);A.lineTo(x2,y2);A.stroke()}
  function grain(count,w,h,a=.1){
    for(let j=0;j<count;j++)rect(R(-w,N),R(-h,N),R(1,w),R(1,h),r()<.65?'rgba(28,17,6,'+r()*a+')':'rgba(255,253,211,'+r()*a+')')
  }
  cell(0,()=>{ // lime plaster with eroded corners
    rect(0,0,N,N,'#f1e9d7');
    for(let i=0;i<180;i++){
      const x=R(0,N),y=R(0,N);
      A.fillStyle='rgba(128,90,68,.042)'; A.beginPath(); A.ellipse(x,y,R(3,70),R(7,40),R(-.13,.13),0,tau); A.fill();
    }
    grain(4000,15,6,.08);grain(5400,3,4,.23);
    for(let i=0;i<800;i++)rect(R(0,N),N,R(2,18),-R(8,58)*r(),'#9c7b5e33');
    for(let j=0;j<13;j++){
      let x=R(0,N),y=R(0,N); for(let i=0;i<9;i++){const xx=x+R(-9,9),yy=y+R(2,15);line(x,y,xx,yy,'#533e2e50',R(.7,2));x=xx;y=yy}
    }
    const g=A.createLinearGradient(0,0,0,N);g.addColorStop(0,'#35261ede');g.addColorStop(.18,'#64483330');g.addColorStop(.61,'#94754700');g.addColorStop(.93,'#86604555');g.addColorStop(1,'#664329aa');rect(0,0,N,N,g)
  });
  cell(1,()=>{ // staggered courses of fired brick
    rect(0,0,N,N,'#59544d');
    for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
      let x=i*64+(j%2)*32, y=j*32;
      rect(x+1,y+1,62,30,pick(['#b2aaa0','#948f86','#a69e91','#c5bbae','#a79e90','#877e75','#9c9588']));
      rect(x+1,y+1,62,3,'#ffffff33');rect(x+1,y+27,62,4,'#1f201d33')
    }
    grain(10000,7,3,.22)
  });
  cell(2,()=>{ // curved grey clay tiles with highlighted lips
    rect(0,0,N,N,'#353635');
    for(let i=0;i<24;i++){
      const x=i*N/24,g=A.createLinearGradient(x,0,x+N/24,0);
      g.addColorStop(0,'#6e736e');g.addColorStop(.12,'#999b91');g.addColorStop(.4,'#626867');g.addColorStop(.62,'#3b4244');g.addColorStop(.95,'#53595a');g.addColorStop(1,'#393d3d');
      rect(x,0,N/24+1,N,g);
      for(let j=0;j<13;j++){
        const y=j*40-3;rect(x,y,N/24,40,pick(['#00000010','#fff4de0e','#40372822','#252c2b19']));rect(x,y,N/24,2,'#1b1919aa');rect(x,y-2,N/24,2,'#e6decd55')
      }
    }
    grain(4500,4,10)
  });
  cell(3,()=>{ // vertical-grain doors
    rect(0,0,N,N,'#332117');
    for(let i=0;i<8;i++){
      const x=i*64;rect(x+2,0,60,N,pick(['#875334','#835637','#7c4328','#905833','#714126']));
      rect(x+3,0,4,N,'#f7dca93f')
    }
    grain(2500,5,97,.18);grain(3500,6,7,.22)
  });
  cell(4,()=>{ // paper lattice
    rect(0,0,N,N,'#362921');for(let i=0;i<8;i++)for(let j=0;j<6;j++){
      const x=i*64,y=j*85;rect(x+6,y+7,52,73,pick(['#c6ab7b','#b19367','#b9a278','#a5875f','#67503c','#41362a']));
      rect(x+6,y+7,52,9,'#1d1b1d66');rect(x+6,y+7,7,73,'#21160d4d')
    }
    for(let i=0;i<3;i++)rect(i*192+57,0,12,N,'#5d402a');
    grain(2100,6,7,.2)
  });
  cell(5,()=>{
    rect(0,0,N,N,'#aa2e14');rect(18,18,N-36,N-36,'#dfb260');rect(25,25,N-50,N-50,'#bc3719');
    A.fillStyle='#ffdda1';A.font='bold 398px "Noto Serif CJK SC",serif';A.textAlign='center';A.textBaseline='middle';A.fillText('福',256,242);grain(7000,11,9,.35)
  });
  cell(6,()=>{
    rect(0,0,N,N,'#c7a565');grain(6200,4,75,.35);for(let i=0;i<2;i++){rect(0,118+i*260,N,18,'#6b4930');rect(0,118+i*260,N,5,'#82694d')}
  });
  cell(7,()=>{
    rect(0,0,N,N,'#f1dba9');A.fillStyle='#8e2613';A.scale(1,3);A.font='bold 103px "Noto Serif CJK SC",serif';A.textAlign='center';A.fillText('抗战到底',256,122);grain(6400,13,8,.24)
  });
  cell(8,()=>{
    rect(0,0,N,N,'#937451');for(let i=0;i<7;i++){rect(0,i*73,N,5,'#413229');rect(0,i*73+6,N,3,'#b89968')}
    grain(2500,80,6,.24)
  });
  cell(9,()=>{rect(0,0,N,N,'#eeddb9');grain(14000,11,11,.19);grain(11000,4,3,.15)});
  cell(15,()=>rect(0,0,N,N,'white'));
  // Dappled broadleaf canopy in a reserved atlas tile.
  const foliageSeed=seed;
  cell(10,()=>{
    rect(0,0,N,N,'#e5e7d7');
    for(let i=0;i<3100;i++){
      A.fillStyle=pick(['#33261817','#fdfdec38','#866d4d13','#ffffff73']);
      A.beginPath();A.ellipse(R(0,N),R(0,N),R(5,22),R(4,14),R(-1,1),0,tau);A.fill()
    }
  });
  cell(11,()=>{
    rect(0,0,N,N,'#392519');rect(10,10,492,492,'#c99555');rect(18,18,476,476,'#472f20');
    A.fillStyle='#f8ce8d';A.scale(1,1.92);A.font='bold 186px "Noto Serif CJK SC",serif';A.textAlign='center';A.fillText('磨坊',256,199);grain(5400,18,5,.21)
  });
  seed=foliageSeed;
  const atlas=texture(A);
  // Dusty lane and orchards. A painted light map includes contact shadows,
  // projected silhouettes and cart tracks, without any run-time shadow passes.
  const G=canvas(2048), scale=2048/144;
  G.scale(scale,scale);G.translate(72,84);
  const oval=(x,z,w,d,color,rot=0)=>{G.fillStyle=color;G.beginPath();G.ellipse(x,z,w,d,rot,0,tau);G.fill()};
  const path=(p,color,w)=>{G.lineCap='round';G.lineJoin='round';G.strokeStyle=color;G.lineWidth=w;G.beginPath();p.forEach(([x,z])=>G.lineTo(x,z));G.stroke()};
  const poly=(p,color)=>{G.fillStyle=color;G.beginPath();p.forEach(([x,z])=>G.lineTo(x,z));G.closePath();G.fill()};
  G.fillStyle='#a58c58'; G.fillRect(-72,-84,144,144);
  for(let i=0;i<4400;i++)oval(R(-68,68),R(-85,65),R(.5,8),R(.2,3),pick(['#745c3326','#a9875726','#6c752438','#d6a8632a','#8c773836','#b9a96435']),R(-.45,.45));
  const route=[[0,54],[0,30],[0,8],[-9,-18],[5,-46],[4,-66]],tracks=[route,[[-46,8],[-14,8],[2,8],[40,5]],[[-44,-18],[-7,-18],[40,-14]],[[23,46],[21,18],[23,-30],[21,-65]],[[-24,38],[-24,22],[-25,-14],[-25,-54]],[[43,-46],[5,-46],[-32,-42]]];
  for(let i=0;i<tracks.length;i++){
    const tr=tracks[i],w=i?4.8:7;
    for(let j=0;j<5;j++)path(tr,'#c4a37051',w+2-j);
    for(let k=1;k<tr.length;k++){
      const [x,z]=tr[k-1],[tx,tz]=tr[k],dx=tx-x,dz=tz-z,L=sqrt(dx*dx+dz*dz),u=dx/L,v=dz/L;
      for(let j=0;j<L*21;j++){
        const a=r(),b=R(-.58,.58)*w;
        oval(x+dx*a+v*b,z+dz*a-u*b,R(.1,.95),R(.06,.55),pick(['#f4d09a2b','#9e69392b','#e8c48a2b','#8657331b']),R(-.6,.6))
      }
      for(const side of [-1,1])for(let j=0;j<L;j+=.32){
        const b=.75*side+sin(j*.21)*.2+R(-.024,.024);
        if(r()<.15)continue;
        const X=x+u*j+v*b,Z=z+v*j-u*b;
        path([[X,Z],[X+.4*u,Z+.4*v]],'#7c4f2a3b',R(.06,.19));
        path([[X+.11*v,Z-.11*u],[X+.11*v+.4*u,Z-.11*u+.4*v]],'#ffe0a83b',.07)
      }
    }
  }
  for(let i=0;i<35000;i++)oval(R(-42,42),R(-71,45),R(.03,.23),R(.02,.09),pick(['#67442544','#f0d19b50','#46322744','#95775166']),R(-.8,.8));
  function contact(x,z,w,d){
    G.fillStyle='#4630183c';G.fillRect(x-w/2-.24,z-d/2-.24,w+.48,d+.48);G.fillStyle='#20171333';G.fillRect(x-w/2-.1,z-d/2-.1,w+.2,d+.2)
  }
  const shadow='#34303a58', lx=-.92,lz=.85;
  function shade(x,z,w,d,h){
    const a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2,dx=lx*h,dz=lz*h;
    poly([[a,c],[b,c],[b,e],[b+dx,e+dz],[a+dx,e+dz],[a+dx,c+dz]],shadow);contact(x,z,w,d)
  }
  const positions=[],colors=[],uv=[],indices=[],blocks=[];
  const block=(x,z,w,d,h)=>blocks.push({x,z,w,d,h});
  const col=new T.Color();
  function face(a,b,c,d,tint,tex=15,br=1,s=1,t=1){
    const n=positions.length/3;
    col.set(tint); const U=(tex%4)*.25+.0015,V=1-(tex>>2)*.25-.0015,W=.247*s,H=.247*t;
    function pt(p,x,y){positions.push(p[0],p[1],p[2]);const m=(p[1]<.09?.77:1)*br;colors.push(col.r*m,col.g*m,col.b*m);uv.push(x,y)}
    pt(a,U,V-H);pt(b,U+W,V-H);pt(c,U+W,V);indices.push(n,n+1,n+2);
    if(d){pt(d,U,V);indices.push(n,n+2,n+3)}
  }
  function box(x,y,z,w,h,d,tint,tex=15,ang=0){
    const a=cos(ang)*w/2,b=sin(ang)*w/2,c=sin(ang)*d/2,e=cos(ang)*d/2;
    const l=y-h/2,H=y+h/2;
    const p=[[x-a+c,l,z+b+e],[x+a+c,l,z-b+e],[x+a-c,l,z-b-e],[x-a-c,l,z+b-e]];
    const q=p.map(v=>[v[0],H,v[2]]);
    for(let i=0;i<4;i++){const j=(i+1)%4;face(p[i],p[j],q[j],q[i],tint,tex,1,i%2?min(d/w,1):min(w/d,1))}
    face(...q,tint,tex);if(l>.02)face(p[3],p[2],p[1],p[0],tint,tex,.76)
  }
  function rod(a,b,rad,end,tint,n=6,tex=15,cap=true){
    const D=new T.Vector3(...b).sub(new T.Vector3(...a)).normalize();
    const P=new T.Vector3().crossVectors(D,abs(D.y)>.98?new T.Vector3(0,0,1):new T.Vector3(0,1,0)).normalize(),Q=new T.Vector3().crossVectors(D,P);
    const p=[],q=[];
    for(let j=0;j<n;j++){
      const u=cos(j*tau/n),v=sin(j*tau/n);
      const x=P.x*u+Q.x*v,y=P.y*u+Q.y*v,z=P.z*u+Q.z*v;
      p.push([a[0]+x*rad,a[1]+y*rad,a[2]+z*rad]);q.push([b[0]+x*end,b[1]+y*end,b[2]+z*end])
    }
    for(let i=0;i<n;i++){const j=(i+1)%n;face(p[i],p[j],q[j],end?q[i]:null,tint,tex,1,.24)}
    if(cap&&end)for(let i=1;i<n-1;i++)face(q[0],q[i],q[i+1],null,tint,tex)
  }
  const wood=0x583823,umber=0x372a20,clay=0x474946;
  // A gable, roof capping, projecting rafters, shutters, lintels and pasted
  // Spring Festival papers. The same joinery is used at both ends of a lane.
  function house(x,z,w,d,h,ornament=false,damage=false){
    const X=x-w/2,Y=x+w/2,Z=z+d/2,k=d*.26,tint=pick([0xdac8ad,0xd3b88b,0xeee0c8,0xc7b59e,0xe2ccac]);
    block(x,z,w+.1,d+.1,h+.48);shade(x,z,w+.65,d+.45,h+.62);
    box(x,h/2,z,w,h,d,tint,0);
    box(x,.35,z,w+.09,.7,d+.1,0xe3d9c9,1);
    for(const s of [-1,1]){
      const u=x+s*w/2;face([u,h-.01,z+d/2],[u,h-.01,z-d/2],[u,h+k,z],null,0xb9b3a6,1);
      const e=z+s*(d/2+.57);
      const high=h+k+.17,low=h-.06;
      face([X-.34,low,e],[Y+.34,low,e],[Y+.34,high,z],[X-.34,high,z],0xffffff,2);
      box(x,low-.06,e,w+.77,.17,.16,clay);
      box(x,low-.23,e-s*.26,w+.62,.18,.23,wood);
      for(let b=X-.1;b<Y+.16;b+=.48)box(b,low-.16,e,.1,.14,.31,umber);
      for(const u of [X-.27,Y+.27]){
        rod([u,low,e],[u,high,z],.105,.105,clay,5);
        rod([u,low,e],[u,low+.15,e+.25*s],.12,.07,clay,5)
      }
      for(const u of [X+.15,Y-.15])box(u,h/2,z+s*d/2,.17,h,.14,wood)
    }
    box(x,h+k+.24,z,w+.8,.24,.27,0xc7bca9,1);
    const p=x+R(-.04,.04)*w;
    box(p,1.16,Z+.06,1.84,2.32,.19,umber);box(p,1.08,Z+.17,1.58,2.16,.07,0xf4e9cb,3);
    box(p,.105,Z+.34,2.18,.21,.7,0x8f8170);
    box(p,2.36,Z+.11,2.25,.18,.43,wood);box(p,1.08,Z+.21,.045,2.1,.06,umber);
    for(const s of [-1,1]){
      box(p+s*.16,1.1,Z+.22,.12,.19,.05,0x3d3023);
      box(p+s*.16,1.1,Z+.24,.07,.065,.055,0xafa282);
      if(ornament){box(p+s*.86,1.25,Z+.17,.115,1.67,.015,0xb23013);for(let i=0;i<7;i++)box(p+s*.86,.6+i*.205,Z+.18,.086,.099,.015,0x522d15)}
      const u=x+s*w*.286,b=min(2.23,w*.23);
      box(u,1.7,Z+.045,b+.19,1.53,.13,wood);box(u,1.7,Z+.115,b,1.32,.04,0xece5c6,4);
      box(u,.96,Z+.15,b+.3,.14,.32,umber);box(u,1.7,Z+.15,.065,1.35,.09,wood);
      if(damage&&s===1){
        box(u,1.65,Z+.16,b-.2,1.12,.06,0x38281d);
        for(let i=0;i<3;i++)rod([u-b*.48,1.3+i*.37,Z+.24],[u+b*.46,1.2+i*.48,Z+.24],.086,.09,wood,4)
      }
    }
    if(ornament)face([p,1.2,Z+.26],[p+.34,1.54,Z+.26],[p,1.88,Z+.26],[p-.34,1.54,Z+.26],0xffffff,5);
    if(h>3.2&&r()<.62)box(x-w*.31,h+k+.32,z-.5,.54,1.7,.56,0xe1d7c2,1);
    for(const s of [-1,1]){
      const u=x+s*(w/2+.052);
      box(u,1.91,z,.1,1.15,1.36,umber);
      face([u+s*.055,1.44,z+.58],[u+s*.055,1.44,z-.58],[u+s*.055,2.36,z-.58],[u+s*.055,2.36,z+.58],0xbab5a4,4);
    }
  }
  function wall(x,z,w,d,h,ruin=false){
    block(x,z,w,d,h);shade(x,z,w,d,h);box(x,h/2,z,w,h,d,0xd0c6b3,1);
    const sx=w>d?1:0,sz=1-sx,L=max(w,d);
    if(!ruin){
      box(x,h+.045,z,w+.16,.12,d+.16,clay);for(const s of [-1,1]){const X=x+s*sx*L*.48,Z=z+s*sz*L*.48;box(X,h*.5,Z,.64,h+.2,.64,0xcab9a1,1);box(X,h+.16,Z,.78,.17,.78,clay)}
    }else for(let j=0;j<L-.33;j+=.42){
      const a=j-L/2+.21;for(let i=0;i<floor(1.7+1.7*sin(j*1.5)+r());i++)box(x+a*sx,h+.1+i*.18,z+a*sz,.41,.195,.42,pick([0x928575,0x85796e,0x766d62]),15,R(-.14,.14))
    }
  }
  function crate(x,z,num=1){
    block(x,z,1.14,.94,num*.82);shade(x,z,1.14,.94,num*.82);
    for(let i=0;i<num;i++){
      const y=i*.82+.41;box(x,y,z,1.1,.77,.91,0xf7e2bd,8);
      for(const s of [-1,1]){box(x+s*.44,y,z,.1,.81,.99,wood);box(x,y+.33*s,z,1.15,.09,.96,0x705034)}
      rod([x-.39,y-.34,z+.48],[x+.39,y+.34,z+.48],.064,.065,0x694426,4)
    }
  }
  function bags(x,z,n=4,rows=3){
    const w=n*.87,h=rows*.288;
    block(x,z,w,.68,h);shade(x,z,w,.66,h);
    for(let j=0;j<rows;j++)for(let i=0;i<n-(j%2);i++){
      let X=x-w*.5+.435+i*.87+(j%2)*.435,Z=z+R(-.09,.09),y=.15+j*.29;
      const tint=pick([0xd0b689,0xe8cda5,0xbba47e,0xcdb689]);
      const a=R(-.1,.1);
      // Each sack bulges slightly at the seam, tapering to a flat top.
      const ring=(scale,Y)=>[[-.34,.292],[.34,.292],[.449,.202],[.449,-.202],[.34,-.292],[-.34,-.292],[-.449,-.202],[-.449,.202]]
        .map(([u,v])=>[X+(cos(a)*u+sin(a)*v)*scale,y+Y,Z+(cos(a)*v-sin(a)*u)*scale]);
      const skirt=ring(.81,-.154),seam=ring(1,.014),lip=ring(.81,.155);
      for(let k=0;k<8;k++){
        let l=(k+1)%8;
        face(skirt[k],skirt[l],seam[l],seam[k],tint,9,.72);
        face(seam[k],seam[l],lip[l],lip[k],tint,9);
        face(lip[k],lip[l],[X,y+.161,Z],null,tint,9);
      }
    }
  }
  function hay(x,z,h){
    block(x,z,h*.77,h*.77,h);shade(x,z,h*.8,h*.8,h);
    rod([x,0,z],[x,h*.67,z],h*.47,h*.38,0xf4d695,9,6);
    rod([x,h*.64,z],[x,h,z],h*.43,h*.06,0xffebaf,9,6);
    rod([x,h*.8,z],[x,h*1.12,z],.06,.05,wood)
  }
  function paolou(x,z,R){
    const H=R*3.15;
    block(x,z,R*1.9,R*1.9,H);shade(x,z,R*1.9,R*1.9,H);
    const n=12;
    for(let j=0;j<3;j++){
      let y=j*H/3,top=y+H/3,rr=R*(1-j*.04);
      for(let i=0;i<n;i++){
        const a=(i-.5)*tau/n,b=a+tau/n,point=(u,Y)=>[x+rr*sin(u),Y,z+rr*cos(u)];
        face(point(a,y),point(b,y),point(b,top),point(a,top),0xe1d8c8,1,1,.5,.88);
        const u=a+Math.PI/n;
        if(i%2===0||j===2)box(x+rr*.968*sin(u),top-.97,z+rr*.968*cos(u),.84,.34,.12,0x221e19,15,u);
        if(j===2)box(x+rr*.925*sin(u),top+.4,z+rr*.925*cos(u),.97,.78,.45,0xe5dfcf,1,u)
      }
      rod([x,top-.22,z],[x,top+.05,z],rr+.1,rr+.1,0x5e5b55,n)
    }
    box(x,1.25,z+R*.96,1.51,2.5,.21,0x786758,3);rod([x,H,z],[x,H+4,z],.08,.05,wood);
  }
  function well(x,z){
    block(x,z,2.5,2.5,1);shade(x,z,2.5,2.5,1);
    for(let i=0;i<10;i++)box(x+sin(i*tau/10),.52,z+cos(i*tau/10),.67,1.04,.38,0xd3cebc,1,i*tau/10);
    for(const s of [-1,1])box(x+s*1.22,1.5,z,.2,3,.21,wood);
    box(x,2.94,z,3.45,.23,.29,wood);rod([x-1.59,2.23,z],[x+1.61,2.23,z],.14,.14,wood);rod([x,2.23,z],[x,.57,z],.02,.02,umber)
  }
  function millstone(x,z){
    block(x,z,1.86,1.86,1.17);shade(x,z,1.86,1.86,1.17);
    const wheel=(y,y1,r0,r1,color)=>rod([x,y,z],[x,y1,z],r0,r1,color,16,9);
    wheel(0,.46,.63,.55,0x988572);wheel(.46,.67,.92,.95,0x8a7965);
    wheel(.67,.94,.73,.73,0xb1a596);wheel(.94,1.21,.72,.7,0xbeb5a4);
    rod([x+.25,1.21,z],[x+.25,1.46,z],.12,.26,0x755234,8);
    rod([x+.25,1.45,z],[x+.25,1.47,z],.21,.21,0x443223,8);
    rod([x-.3,1.12,z],[x-1.74,1.12,z],.073,.073,wood,6);
    rod([x-1.54,1.06,z],[x-1.54,1.45,z],.057,.057,wood,6);
  }
  function cart(x,z){
    block(x,z,1.92,2.3,1.24);shade(x,z,1.92,2.3,1.22);
    box(x,.73,z,1.46,.19,2.18,0xd1c19e,8);
    for(const s of [-1,1]){
      box(x+s*.69,1.07,z,.11,.65,2.18,0xd6b891,8);
      box(x+s*.52,.63,z+1,.12,.15,4.1,wood);
      const X=x+s*.89,Y=.61;
      rod([X-.13,Y,z],[X+.13,Y,z],.12,.12,umber);
      for(let j=0;j<12;j++){
        let a=j*tau/12,b=(j+1)*tau/12,point=q=>[X,Y+sin(q)*.61,z+cos(q)*.61];
        rod(point(a),point(b),.07,.07,umber,5,15,false);
        rod([X,Y,z],point(a),.032,.034,wood,4,15,false)
      }
    }
    box(x,1.06,z-1,.94,.54,.14,wood)
  }
  function poles(route){
    let last;
    for(const [x,z] of route){
      const h=R(6.1,6.9);
      rod([x,0,z],[x,h,z],.14,.09,wood);
      path([[x,z],[x+lx*h,z+lz*h]],shadow,.21);
      block(x,z,.22,.22,h);box(x,h-.38,z,2.46,.14,.14,umber);
      for(const s of [-1,1]){
        box(x+s*1,h-.24,z,.12,.21,.14,0x687369);
        if(last){
          const [X,Z,H]=last;
          let p=[X+s,H-.19,Z];
          for(let j=1;j<=9;j++){
            const u=j/9,q=[X+s+(x-X)*u,H+(h-H)*u-.19-.84*(1-(2*u-1)**2),Z+(z-Z)*u];
            rod(p,q,.018,.018,0x27231d,3,15,false);p=q
          }
        }
      }
      last=[x,z,h]
    }
  }
  // Southern village checkpoint. Open southern and western entrances.
  house(-13.6,21,10.8,7.8,3.52,true);
  house(14.9,13.8,10.2,7.3,3.3,false,true);
  house(-15.4,6.3,9.4,7.7,3.21,false,true);
  house(15.2,33,8.5,6.4,3.02);
  wall(-10.3,14.4,9.2,.47,.96,true);
  wall(11.5,20.8,7.8,.46,1.42,true);
  wall(18.8,24.8,.44,8.4,1.65);
  bags(5.9,10.5,5); bags(-6.4,8.6,5);
  crate(7.6,12.7,2);crate(6.36,12.8);crate(-6.6,15.4);
  cart(-6.63,20.8);hay(10.6,23.7,3.75);hay(13.9,24.7,3.05);
  wall(-15,29.4,11.7,.45,1.5);
  // Bent central lane, open square and stone well.
  house(-17,-6,9.3,7.8,3.72,true);
  house(7.2,-5.1,10.7,7.9,3.63,true,true);
  house(16.1,-5.3,6.4,7.3,3.61);
  wall(15.7,2.5,8.8,.54,1.86);
  wall(-9.5,-3,.52,8.2,1.56,true);
  wall(3.7,-12.4,8.8,.51,1.1,true);
  bags(-12.6,-11.5,4);bags(3.35,1.1,4);
  crate(-10.65,-3.1,2); crate(-10.53,-4.3);
  well(-16.9,-17.5);cart(-19.5,-12.4);
  house(-17.8,-29.3,10.4,8.6,3.71,true);house(13.7,-24.7,11.1,8.2,3.51,true);
  face([-18.94,2.48,-24.73],[-16.66,2.48,-24.73],[-16.66,3.43,-24.73],[-18.94,3.43,-24.73],0xffffff,11);
  millstone(-14.6,-15);
  wall(-.22,-24,.5,6,1.1,true);bags(-14.7,-23.2,5);bags(4.6,-17.9,6);
  crate(7.3,-15.7,2);crate(6.2,-15.7);
  hay(-20.7,-20.5,3);hay(16.8,-33,3.5);
  // Northern blockhouse and outlying courtyards.
  paolou(5,-56,3.61);
  house(-12.8,-49.6,10.1,6.7,3.49,false,true);house(17.9,-51,8.5,7.4,3.2);
  house(-15.9,-38.3,8.4,7.6,3.5);
  wall(-3.1,-52.7,8.1,.51,1.95);wall(11.4,-53,6,.5,1.88);
  wall(11,-38.1,9.4,.62,1.1,true);wall(-9.2,-33.7,7.7,.48,.9,true);
  bags(-3.1,-43.9,6);bags(11.2,-43.8,5);crate(11.1,-41.7,2);crate(-4,-41.8);
  for(const s of [-1,1])for(const z of [25,0,-24,-50]){
    house(30.6*s,z+R(-3,3),8.9,8.6,R(3,4));wall(30.8*s,z-7,8.1,.4,1.22,true)
  }
  poles([[-5.1,29],[-4.8,11],[-10.1,-8],[-10.2,-24],[-4.1,-39],[-1,-57]]);
  // Wooden village entrance arch.
  function arch(x,z,width){
    for(const s of [-1,1]){
      const u=x+s*(width*.5);
      box(u,2.4,z,.31,4.8,.35,wood);box(u,.41,z,.59,.82,.62,0xaca796,1);
      block(u,z,.57,.57,4.8);shade(u,z,.34,.36,4.8);
      rod([u,3.05,z],[u-s*1.31,4.47,z],.13,.13,wood,4);
      box(u,4.01,z,1.14,.22,.4,wood);
      box(u,4.38,z,1.84,.22,.47,wood)
    }
    box(x,4.66,z,width+2.1,.35,.56,wood);
    box(x,5.01,z,width+2.5,.17,1.15,clay);
    box(x,5.18,z,width+2.68,.18,.52,clay);
    box(x,4.55,z+.31,3.57,.91,.13,umber);
    face([x-1.66,4.16,z+.39],[x+1.66,4.16,z+.39],[x+1.66,4.94,z+.39],[x-1.66,4.94,z+.39],0xfff6e5,7);
    path([[x-width*.5+lx*4.9,z+lz*4.9],[x+width*.5+lx*4.9,z+lz*4.9]],shadow,1.1)
  }
  arch(0,8.2,9);
  const ico=new T.IcosahedronGeometry(1,0).attributes.position;
  function clump(x,y,z,w,h,d,tint){
    const phase=R(0,tau),a=cos(phase),b=sin(phase);
    function p(i){const X=ico.getX(i),Y=ico.getY(i),Z=ico.getZ(i);return [x+(X*a+Z*b)*w,y+Y*h,z+(Z*a-X*b)*d]}
    for(let j=0;j<ico.count;j+=3)face(p(j),p(j+1),p(j+2),null,tint,h>.28?10:15,R(.76,1.18))
  }
  function tree(x,z,height,slim=false,far=false){
    const h=height, w=h*(slim?.16:.35);
    const palette=pick([[0xb68832,0xc29037,0xe7af44,0xd29f3f,0xe0a83e],[0x917734,0xc89630,0xc6a048,0xb8903d,0xaf7c36],[0x65652f,0x808235,0x9e9734,0xad9f3a,0x747b2f]]);
    if(!far){
      block(x,z,.44,.44,h);
      for(let j=0;j<10;j++)oval(x+lx*h*.69+R(-w,w)*.8,z+lz*h*.69+R(-w,w)*.88,w*R(.46,.96),w*R(.56,.99),'#38293221',-.8);
      path([[x,z],[x+lx*h*.68,z+lz*h*.68]],shadow,.33);
      oval(x,z,1.2,.79,'#3c291b44')
    }
    rod([x,0,z],[x-.24,h*.82,z+.13],h*.036,.075,0x503b2a,5);
    for(let j=0;j<(far?3:8);j++){
      const ang=j*2.4,y=h*(.53+j*.054),u=cos(ang)*w*R(.53,1),v=sin(ang)*w*R(.53,1);
      if(!far)rod([x-.08,h*(.27+j*.048),z],[x+u,y,z+v],.11,.036,0x503b2a,4);
      clump(x+u,y,z+v,w*R(.62,1.14),h*R(.15,.31),w*R(.65,1.15),pick(palette));
      if(!far)clump(x+u*1.44,y+.2,z+v*1.26,w*.58,h*.14,w*.6,pick(palette))
    }
    clump(x-.25,h*.92,z+.13,w*1.1,h*.24,w,pick(palette))
  }
  for(const p of [[-8,30,8],[7.74,29,8.6],[16.7,25,8,1],[-17,13,7],[-5.8,4,6.3,1],[9.8,6.1,8.7],[20,-11,9,1],[-19,-1,7.1],[-22,-17,7],[-3.2,-20,7,1],[8,-31,9.8,1],[-9,-41,7.5],[16,-44,7.6,1]])tree(...p);
  for(const s of [-1,1]){
    for(let j=0;j<34;j++)tree(s*R(36,49),R(-67,43),R(4,11),r()<.45,true);
    for(let j=0;j<25;j++)tree(R(-38,38),s<0?R(-75,-65):R(42,55),R(5,11),r()<.46,true);
    for(const z of [16,9,-8,-14,-32,-39,-56])tree(s*R(26,32),z,R(5,9),r()<.53)
  }
  function lane(z){return z>8?0:z>-18?(z-8)*9/26:z>-46?-9-(z+18)*.5:5}
  function tuft(x,z,count,h){
    oval(x,z,h*.85,h*.47,'#65422443');
    for(let j=0;j<count;j++){
      const X=x+R(-.58,.58)*h,Z=z+R(-.57,.57)*h,H=h*R(.55,1.4),a=R(0,tau),u=cos(a)*.049,v=sin(a)*.049;
      face([X-u,0,Z-v],[X+u,0,Z+v],[X+R(-.24,.48)*h,H,Z+R(-.3,.3)*h],null,pick([0xa1833d,0xc09a49,0xdfb356,0xcfac56,0xc69944,0xb19b52]))
    }
  }
  for(let j=0;j<3200;j++){
    const x=R(-36,36),z=R(-64,40),a=abs(x-lane(z));if(a<3.4||abs(z+18)<2.5||abs(z-8)<2.2||abs(z+46)<2)continue;
    tuft(x,z,5,R(.15,.51))
  }
  // Rows of sorghum stubble along the road.
  for(const [x,z,w,d] of [[4.2,23,4,12],[-21,32,15,5],[-1,-33,6,4],[14,-43,7,3],[-19,-16,5,3]]){
    for(let u=x;u<x+w;u+=.53){
      path([[u,z],[u,z+d]],'#61422732',.18);
      for(let v=z;v<z+d;v+=.39)tuft(u+R(-.1,.1),v,5,R(.32,.76))
    }
  }
  for(let j=0;j<760;j++){
    const z=R(-60,36),x=lane(z)+pick([-1,1])*R(1.4,9),a=R(.03,.21);
    oval(x-.05,z+.02,a*1.1,a*.7,'#48392366');clump(x,.01,z,a,a*R(.4,.84),a*.67,pick([0xa69171,0x7e7057,0xb39f7a,0xbca983]))
  }
  // Consolidate opaque parts.
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setIndex(indices);geo.computeVertexNormals();
  const village=new T.Mesh(geo,new T.MeshLambertMaterial({map:atlas,vertexColors:true,side:T.DoubleSide}));
  village.name='长岭村';scene.add(village);
  positions.length=colors.length=uv.length=indices.length=0;
  const grainCtx=canvas(256),noise=grainCtx.createImageData(256,256);
  for(let i=0;i<noise.data.length;i+=4){const value=R(166,255);noise.data.set([value,value,value,255],i)}
  grainCtx.putImageData(noise,0,0);
  const detail=new T.CanvasTexture(grainCtx.canvas);detail.wrapS=detail.wrapT=T.RepeatWrapping;detail.repeat.set(46,46);
  const ground=new T.Mesh(new T.PlaneGeometry(144,144),new T.MeshBasicMaterial({map:texture(G),aoMap:detail,aoMapIntensity:.85}));
  ground.rotation.x=-Math.PI/2;ground.position.z=-12;scene.add(ground);
  scene.fog=new T.FogExp2(0xe5c8a3,.0163);
  scene.add(new T.HemisphereLight(0xfff2d9,0xb8a991,1.55));
  const sun=new T.DirectionalLight(0xffdda4,2.32);
  sun.position.set(.92,1,-.85);scene.add(sun);
  const fill=new T.DirectionalLight(0xfff1df,.56);fill.position.set(-.6,.7,1);scene.add(fill);
  // Painted strata of distant loess hills.
  const P=[],C=[],I=[];
  for(let j=0;j<3;j++){
    const radius=70+j*17;
    for(let k=0;k<161;k++){
      const a=tau*k/160,d=radius+sin(5*a+j)*3+cos(a*8+j)*3,u=d*sin(a),v=d*cos(a);
      const h=max(3,9+j*7+sin(a*7+j*2)*3+sin(a*15+j)*1.5+sin(a*3+j*5)*4+sin(a*27)*.7);
      const n=P.length/3;
      P.push(u,-2,v-12,u,h,v-12);
      const color=new T.Color([0x867b64,0x9d876e,0xb09579][j]);
      C.push(color.r,color.g,color.b);color.multiplyScalar(.93+.055*sin(a*23));C.push(color.r,color.g,color.b);
      if(k>0)I.push(n-2,n,n+1,n-2,n+1,n-1)
    }
  }
  const hills=new T.BufferGeometry();
  hills.setAttribute('position',new T.Float32BufferAttribute(P,3));hills.setAttribute('color',new T.Float32BufferAttribute(C,3));hills.setIndex(I);
  scene.add(new T.Mesh(hills,new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})));
  scene.background=new T.Color(0xe5c8a3);
  const sky=new T.Mesh(new T.BoxGeometry(2,2,2),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 dir;void main(){dir=position;vec4 c=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=c.xyww;}`,
    fragmentShader:`varying vec3 dir;
      float hash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+31.32);return fract((p.x+p.y)*p.x);}
      float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
      void main(){
        vec3 d=normalize(dir);float v=max(0.,d.y);
        float f=clamp(dot(d,normalize(vec3(.49,.34,-1.))),0.,1.);
        vec3 col=mix(vec3(.82,.64,.42),vec3(.145,.327,.47),smoothstep(.06,.74,v));
        vec2 p=d.xz/(v+.06)*1.9;float n=.61*noise(p)+.25*noise(p*2.7)+.14*noise(p*7.);
        col=mix(col,vec3(1.,.79,.57),.64*smoothstep(.42,.78,n)*smoothstep(.01,.26,v));
        col+=vec3(.8,.45,.134)*pow(f,14.)+vec3(.8,.8,.34)*pow(f,115.);
        if(f>.99915)col=vec3(1.,1.,.89);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`
  }));
  sky.frustumCulled=false;sky.renderOrder=2;scene.add(sky);
  // Billowing smoke above the roofline. All plumes are one instanced draw.
  const S=canvas(128);
  for(let j=0;j<48;j++){
    const angle=R(0,tau),l=R(0,32),x=64+cos(angle)*l,y=64+sin(angle)*l,rad=R(12,31);
    const g=S.createRadialGradient(x,y,.01,x,y,rad);g.addColorStop(0,'#fff6');g.addColorStop(1,'#fff0');S.fillStyle=g;S.fillRect(0,0,128,128)
  }
  const sources=[[14,10.7,3.8],[-15,-31,3.9],[7,-54,8],[-27,1,3]],count=8*sources.length;
  const plume=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:texture(S),color:0x594c40,transparent:true,opacity:.39,depthWrite:false,side:T.DoubleSide}),count);
  plume.frustumCulled=false;scene.add(plume);
  const helper=new T.Object3D();
  function update(time,dt){
    for(let i=0;i<count;i++){
      const [x,z,h]=sources[i>>3],u=(time*.063+i*.125)%1,size=(4+u*13)*min(1,(1-u)*4,u*15);
      helper.position.set(x-u*u*11+sin(i*13+time*.29),h+u*17,z+u*1.8);
      helper.rotation.set(0,i*1.7+time*.033,u+i);helper.scale.setScalar(size);helper.updateMatrix();plume.setMatrixAt(i,helper.matrix)
    }
    plume.instanceMatrix.needsUpdate=true
  }
  update(0,0);
  return {blocks,update}
}
