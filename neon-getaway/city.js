// The entire waterfront is baked into spatial batches. One atlas for opaque
// architecture and trees, one tiled street map and a moving ocean.
export function makeCity(T,scene) {
  let seed=2073;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296), choose=a=>a[Math.floor(rand()*a.length)];
  const tau=Math.PI*2, sin=Math.sin, cos=Math.cos;
  const canvas=(w,h)=>{const c=document.createElement('canvas'); c.width=w;c.height=h;return c.getContext('2d')};
  const texture=c=>{const m=new T.CanvasTexture(c.canvas);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;return m};
  const c=canvas(2048,2048);
  function grad(y,h,...cols) {
    const g=c.createLinearGradient(0,y,0,y+h);
    cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v)); return g;
  }
  function rect(x,y,w,h,clr){c.fillStyle=clr;c.fillRect(x,y,w,h)}
  const lit=['#f3af8a','#ffdf9b','#ffedbd','#ffafbb','#ffe2ac','#82e7f0'];
  const glass=[['#29315b','#647bad','#db8baf'],['#213550','#4889aa','#9cd3df'],['#392745','#835083','#ffa585'],['#211f43','#3e4478','#697fb0']];
  for(let i=0;i<4;i++){
    c.save(); c.translate(i*512,0);
    const base=['#f8c8c1','#c0efea','#ebc7ee','#a99dcc'][i];
    rect(0,0,512,512,base);
    for(let r=0;r<8;r++){
      let y=r*64;
      rect(0,y,512,64,grad(y,64,'#50487377','#72518808','#ffffff25'));
      rect(0,y+59,512,3,'#50477342');
      rect(0,y+62,512,2,'#ffffff90');
      for(let k=0;k<6;k++){
        let x=k*512/6+(i===3?1:8),w=512/6-(i===3?2:16);
        rect(x-2,y+9,w+4,42,'#48466a');
        rect(x-3,y+51,w+6,2,'#fff6e9');
        let on=rand()<.19,clr=on?choose(lit):null;
        rect(x,y+11,w,38,on?grad(y+11,38,clr,'#f59c89'):grad(y+11,38,...glass[i]));
        if(rand()<.42)rect(x,y+18,w,rand()*16+5,'#28244166');
        rect(x,y+11,5+rand()*8,38,'#301f4466'); rect(x+w-10,y+11,10,38,'#2e244644');
        rect(x,y+11,w,3,'#281b4188');rect(x+w*.5,y+11,2,38,'#433666');
        rect(x,y+42,w,2,'#fff1dc70');
      }
    }
    // Tall glass shopfronts with overhead lamps, mixed reflections and displays.
    rect(0,512,512,256,grad(512,256,'#241930','#37244f','#61426b','#35274d'));
    for(let b=0;b<8;b++){
      let x=b*64;
      rect(x+3,538,58,206,grad(538,206,...glass[i], '#503356'));
      rect(x+3,555,58,34,'#38264477');
      if(rand()<.6){
        rect(x+3,593,58,106,grad(593,106,choose(lit),'#c47792'));
        for(let k=0;k<7;k++)rect(x+6+rand()*39,697,12,-15-rand()*38,'#341d4355');
      }
      rect(x+3,589,58,5,'#372048');
      rect(x+4,538,2,205,'#d3f1ff90');
      rect(x+5,523,50,3,choose(['#fff0b7','#ffc4ec','#b6e3fd']));
      rect(x-2,512,3,256,'#ca9fb363');
    }
    rect(0,753,512,5,'#eb8fb497');
    c.restore();
  }
  // Garage shutter and a reflective high-rise curtain wall.
  rect(0,768,512,256,grad(768,256,'#413a65','#a99ebc','#867892'));
  for(let k=0;k<16;k++){rect(0,768+16*k,512,2,'#3b3459');rect(0,770+16*k,512,2,'#cbc5da')}
  for(let k=0;k<6;k++)rect(12+k*84,850,67,25,'#4b3f64');
  rect(512,768,512,256,grad(768,256,'#233f71','#6379ab','#c180a5','#553c68'));
  for(let k=0;k<12;k++)for(let r=0;r<6;r++) {
    let x=512+512*k/12, y=768+256*r/6;
    if(rand()<.15)rect(x,y,42.7,42.7,choose(lit));
    else if(rand()<.45)rect(x,y,42.7,42.7,'#1318343e');
    rect(x,y,42.7,7,'#2325509c');rect(x,y,3,42.7,'#383450');rect(x,y,1,42.7,'#a0abc1');
    rect(x+4,y+7,38,1,'#ffe9b9bb');
  }
  rect(1024,768,512,256,grad(768,256,'#645581','#b8838e','#694567'));
  for(let k=0;k<43;k++){rect(1024+12*k,768,3,256,'#3d294844');rect(1027+12*k,768,2,256,'#ffdbb34d')}
  rect(1536,768,512,256,'white');
  const white=[1720,830,100,100],glazing=[514,770,508,252],garage=[2,770,508,252],metal=[1026,770,508,252];
  const pane=i=>[i*512+2,2,508,508],store=i=>[i*512+2,514,508,252];
  const signs={};
  const names=['Moonrise','P A L M S','VELVET','DRIFT','JACKPOT','MARINA','AZURE','ORBIT','S U N S E T','Laguna','ECHO','S T A R','DEL MAR','ARCADE','LUMEN','DISCO','P A C I F I C','SODA','Mirage','COAST','NOVA','PARADISE','TROPIC','BAYSIDE'];
  const pink='#ff5ea5',mint='#5df8f1',honey='#ffc269';
  function lettering(name,i) {
    c.save();
    const x=i%4*512,y=1024+Math.floor(i/4)*128;
    c.translate(x,y);c.beginPath();c.rect(0,0,512,128);c.clip();
    const tint=i===2?pink:[pink,mint,honey][i%3];
    rect(0,0,512,128,grad(0,128,'#211631','#40204b','#261e44'));
    c.shadowColor=tint;c.shadowBlur=20;
    c.textBaseline='middle'; c.textAlign='center';
    c.font=(/[a-z]/.test(name)?'italic 900 100px Georgia,serif':'900 84px Arial, sans-serif');
    c.lineJoin='round';
    c.lineWidth=3;c.strokeStyle=tint;
    let tx=i===2?307:256, tw=i===2?357:458;
    c.strokeText(name,tx,71,tw);
    c.fillStyle=tint;c.fillText(name,tx,71,tw);
    c.shadowBlur=8;c.fillStyle='#fff6ee';c.fillText(name,tx,71,tw);
    rect(12,9,488,3,tint);rect(12,116,488,3,tint);
    if(i===2){
      c.lineCap='round';c.lineWidth=5;c.strokeStyle='#ff5085';c.shadowBlur=12;
      c.beginPath();c.moveTo(17,68);c.bezierCurveTo(32,58,48,23,68,43);c.bezierCurveTo(86,26,92,52,120,64);
      c.bezierCurveTo(95,78,79,127,17,68);c.bezierCurveTo(83,63,45,58,120,64);c.stroke();
    }
    c.restore();signs[name]=[x+2,y+2,508,124];
  }
  names.forEach(lettering);
  // A cutout frond follows the curve of each strip in 3D.
  c.clearRect(0,1788,768,260);c.save(); c.translate(4,1920); c.scale(1,.81);c.fillStyle='white';
  c.beginPath();c.moveTo(0,-3);c.lineTo(745,0);c.lineTo(0,4);c.closePath();c.fill();
  for(let k=0;k<35;k++){
    let u=k/35,x=u*698,b=122*Math.pow(sin((u+.025)*Math.PI),.62);
    for(const s of [-1,1]){
      const l=s*b*(.66+rand()*.32),v=70+rand()*20-u*37;
      c.beginPath();c.moveTo(x-4,0);c.quadraticCurveTo(x+v*.3,l*.7,x+v,l);c.lineTo(x+19,0);c.fill();
    }
  }c.restore();
  let frond=[4,1810,748,220];
  const falloffs=[];
  for(let j=0;j<3;j++){
    let x=768+j*256,g=c.createRadialGradient(x+128,1920,0,x+128,1920,126);
    for(let k=0;k<=16;k++)g.addColorStop(k/16,'rgba(255,255,255,'+Math.pow(1-k/16,[.45,1.4,3][j])+')');
    rect(x,1792,256,256,g); falloffs.push([x+1,1793,254,254]);
  }
  // Perpendicular blade signs.
  ['HOTEL','CLUB','LUCK','AUTO'].forEach((name,i)=>{
    let x=1536+i*128;
    rect(x,1792,128,256,'#35224b');rect(x+8,1792,4,256,(i%2)?mint:pink);rect(x+116,1792,4,256,(i%2)?mint:pink);
    c.save();c.font='900 53px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';
    c.shadowBlur=13;c.shadowColor=i%2?mint:pink;c.fillStyle='#fff6e9';
    [...name].forEach((ch,k)=>{let y=1796+(k+.53)*246/name.length;c.fillText(ch,x+64,y);c.fillText(ch,x+64,y)});c.restore();
    signs[name]=[x+2,1794,124,252];
  });
  // A cast crown silhouette keeps the beach shadows crisp at close range.
  const crown=[1828,788,210,210];
  c.clearRect(1823,770,224,253);c.save();c.translate(1933,893);
  c.fillStyle='rgba(255,255,255,.65)';
  for(let k=0;k<13;k++){
    c.rotate(2.4);let r=66+28*Math.cos(k*6.78);
    c.beginPath();c.moveTo(0,0);c.bezierCurveTo(.43*r,-17,.76*r,-17,r,7);
    c.quadraticCurveTo(r*.49,8,0,0);c.fill();
    for(let i=0;i<9;i++){
      let x=r*(.11+i*.087);
      c.beginPath();c.moveTo(x,-5);c.lineTo(x+12,10);c.lineTo(x+4,-16);c.fill();
    }
  }
  c.restore();
  const atlas=texture(c),mat=new T.MeshBasicMaterial({map:atlas,vertexColors:true,side:T.DoubleSide,alphaTest:.34,toneMapped:false});
  const dark=new T.MeshBasicMaterial({map:atlas,vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.39,depthWrite:false,toneMapped:false});
  const glow=new T.MeshBasicMaterial({map:atlas,vertexColors:true,side:T.DoubleSide,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.54,toneMapped:false});
  const blocks=[],colorCache=new Map();
  function col(code){if(!colorCache.has(code))colorCache.set(code,new T.Color(code));return colorCache.get(code)}
  const batch=()=>({p:[],uv:[],color:[],index:[]});
  let main=batch(),shades=batch(),lights=batch();
  function flush(b,material){
    if(!b.p.length)return;
    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));
    g.setAttribute('color',new T.Float32BufferAttribute(b.color,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));g.setIndex(b.index);
    g.computeBoundingSphere();
    const m=new T.Mesh(g,material);m.matrixAutoUpdate=false;scene.add(m);
  }
  function finish(){flush(main,mat);main=batch()}
  function face(a,b,d,e,code,uv=white,s=1,t=s,group=main){
    const o=group.p.length/3,cc=col(code),u=uv[0]/2048,v=1-uv[1]/2048,U=u+uv[2]/2048,V=v-uv[3]/2048;
    group.p.push(...a,...b,...d,...e);group.uv.push(u,V,U,V,U,v,u,v);
    for(let f of [s,s,t,t])group.color.push(cc.r*f,cc.g*f,cc.b*f);
    group.index.push(o,o+1,o+2,o,o+2,o+3);
  }
  function floor(x,z,w,d,code,y=.012,uv=white,group=main){
    face([x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],[x-w/2,y,z-d/2],code,uv,1,1,group);
  }
  function box(x,y,z,w,h,d,code,bottom=1,top=bottom){
    const x1=x-w/2,x2=x+w/2,y1=y-h/2,y2=y+h/2,z1=z-d/2,z2=z+d/2;
    const a=[x1,y1,z1],b=[x2,y1,z1],f=[x2,y1,z2],e=[x1,y1,z2],A=[x1,y2,z1],B=[x2,y2,z1],F=[x2,y2,z2],E=[x1,y2,z2];
    face(e,f,F,E,code,white,bottom*.71,top*.71);face(b,a,A,B,code,white,bottom*.96,top*.96);
    face(a,e,E,A,code,white,bottom*.56,top*.56);face(f,b,B,F,code,white,bottom*.92,top*.92);
    face(E,F,B,A,code,white,top*1.12);
    if(y1>.1)face(a,b,f,e,code,white,bottom*.4);
  }
  // Visible from +Z, +X, -Z, -X, respectively.
  const dx=[0,1,0,-1],dz=[1,0,-1,0];
  function panel(x,y,z,w,h,dir,code,uv=white,s=1,t=s,group=main) {
    const xx=dz[dir]*w/2,zz=-dx[dir]*w/2,b=y-h/2,a=y+h/2;
    face([x-xx,b,z-zz],[x+xx,b,z+zz],[x+xx,a,z+zz],[x-xx,a,z-zz],code,uv,s,t,group);
  }
  function beam(a,b,r,code,sides=6,taper=1){
    const start=new T.Vector3(...a),end=new T.Vector3(...b);
    const axis=end.clone().sub(start).normalize(),right=new T.Vector3().crossVectors(axis,Math.abs(axis.z)>.94?new T.Vector3(1,0,0):new T.Vector3(0,0,1)).normalize();
    let prev1,prev2;
    for(let k=0;k<=sides;k++){
      const v=right.clone().applyAxisAngle(axis,tau*k/sides).multiplyScalar(r);
      let A=start.clone().add(v).toArray(),B=end.clone().addScaledVector(v,taper).toArray();
      if(k)face(prev1,A,B,prev2,code,white,.52+.28*cos((k-.5)*tau/sides),.72+.31*cos((k-.5)*tau/sides));
      prev1=A;prev2=B;
    }
  }
  // Street texture. Road centers align at integral multiples of 80 metres.
  function streetMap(){
    const g=canvas(2048,2048),k=2048/80;
    g.fillStyle='#4c4864';g.fillRect(0,0,2048,2048);
    g.translate(1024,1024);g.scale(k,k);
    const paint=(x,z,w,h,col)=>{g.fillStyle=col;g.fillRect(x,z,w,h)};
    for(let a=0;a<4;a++){
      g.rotate(Math.PI/2);
      for(let x of [-9.6,-5,0,5,9.6]){
        const m=g.createLinearGradient(x-2,0,x+2,0);m.addColorStop(0,'#302b4900');m.addColorStop(.5,'#18183461');m.addColorStop(1,'#302b4900');
        paint(x-2,10,4,30,m);
      }
      for(let x of [-9.15,9.15])paint(x,10,.12,30,'#e7d1cd');
      for(let x of [-.22,.07])paint(x,14,.15,26,'#ffbd62');
      for(let x of [-4.8,4.8])for(let z=16;z<40;z+=6)paint(x,z,.17,2.85,'#f4e2d9');
      for(let x=-8.52;x<=8.6;x+=1.12)paint(x,10.5,.63,2.48,'#eee0dc');
      paint(.2,13.65,8.95,.23,'#f5e4dc');
      for(let x of [-9.7,9.7])for(let z=16;z<=38;z+=21){
        paint(x-.19,z,.38,.92,'#22243d');
        for(let d=0;d<8;d++)paint(x-.17,z+d*.12,.35,.044,'#67657c');
      }
      for(let j=0;j<20;j++){
        let x=-8+rand()*16,y=14+rand()*26;
        g.beginPath();g.moveTo(x,y);
        for(let d=0;d<9;d++){x+=rand()*.48-.24;y+=rand()*.65;g.lineTo(x,y)}
        g.strokeStyle='#1619363a';g.lineWidth=.023;g.stroke();
      }
      for(let x of [2.5,7.0]){
        let z=23;paint(x-.11,z,.22,2.3,'#fff4dcbb');
        g.beginPath();g.moveTo(x,z-1.4);g.lineTo(x-.68,z+.25);g.lineTo(x+.68,z+.25);g.closePath();g.fill();
      }
    }
    const bits=canvas(512,512),img=bits.createImageData(512,512);
    for(let j=0;j<img.data.length;j+=4){
      const v=rand()*255;img.data[j]=img.data[j+1]=img.data[j+2]=v;img.data[j+3]=255
    }bits.putImageData(img,0,0);
    g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='overlay';g.globalAlpha=.17;
    for(let i=0;i<4;i++)for(let j=0;j<4;j++)g.drawImage(bits.canvas,i*512,j*512);
    g.globalAlpha=.08;g.drawImage(bits.canvas,0,0,2048,2048);
    const t=texture(g);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.setScalar(516/80);t.offset.setScalar(.5-258/80);
    const mesh=new T.Mesh(new T.PlaneGeometry(516,516),new T.MeshBasicMaterial({map:t,toneMapped:false}));
    // A glancing sunset reflection breaks up over the road grit.
    mesh.material.onBeforeCompile=(shader)=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
        #include <color_fragment>
        vec2 pos=vec2(vMapUv.x-.5,.5-vMapUv.y)*80.;
        vec3 ray=vec3(pos.x,0.,pos.y)-cameraPosition;
        vec3 view=normalize(ray);
        float glint=max(0.,dot(view,normalize(vec3(.23,-.135,-1.))));
        float grit=clamp(diffuseColor.b*8.,.12,1.7);
        float light=pow(glint,27.)*.063+pow(glint,185.)*.104;
        diffuseColor.rgb+=vec3(1.,.389,.247)*light*grit*grit;
      `);
    };
    mesh.rotation.x=-Math.PI/2;scene.add(mesh);
  }
  streetMap();
  const stucco=['#ffdecf','#bae3db','#e6cbeb','#d6caef'], rail=['#ab657e','#498a94','#87578f','#645889'];
  function building(x,z,w,d,levels,i,name,kind='hotel',front=0){
    let base=stucco[i],trim=rail[i],light=[pink,mint,honey,'#c67bff'][i],blade;
    const tower=kind==='tower',dock=kind==='dock',club=kind==='club',auto=kind==='auto',casino=kind==='casino',luxe=kind==='luxe';
    if(club){base='#472950';trim='#713562';light=pink;blade='CLUB'}
    if(dock){base='#b78993';trim='#784d65';light=honey}
    if(auto){light=mint;blade='AUTO'}
    if(casino){base='#ffd5a1';trim='#bf5586';light=honey;blade='LUCK'}
    if(luxe){base='#ffe0d8';trim='#d7688d';light=pink;blade='HOTEL'}
    const start=5.3,H=levels*3.12+start,cap=H+.25;
    blocks.push({x,z,w,d});
    const deco=(y,ww,hh,col,expand=ww)=>box(x,y,z,w+ww,hh,d+expand,col);
    box(x,H*.5,z,w,H,d,base,.6,1.07);
    deco(.32,.22,.55,trim);deco(4.08,.41,.42,trim);deco(4.33,.7,.22,base);deco(4.53,.78,.13,light);
    deco(H-.04,.6,.2,trim);deco(cap,.95,.35,base);deco(cap+.24,.99,.15,light);
    if(!dock){
      let ww=w*.53,dd=d*.59;
      box(x,cap+1.15,z,ww,2.2,dd,trim);
      box(x,cap+2.35,z,ww+.3,.24,dd+.3,base);
      if(tower||luxe||casino){
        box(x,cap+3.65,z,ww*.71,2.5,dd*.76,trim);
        box(x,cap+4.96,z,ww*.71+.4,.18,dd*.76+.4,light);
        box(x,cap+6.8,z,.2,4,.2,'#503755');box(x,cap+8.86,z,.25,.24,.25,'#ff4562');
      }
    }
    for(let dir=0;dir<4;dir++){
      const normal=dir%2?w/2:d/2,L=dir%2?d:w;
      const pt=(a,b)=>[x+(normal+b)*dx[dir]+a*dz[dir],z+(normal+b)*dz[dir]-a*dx[dir]];
      function slab(a,y,b,ww,h,dd,clr){
        const [X,Z]=pt(a,b);box(X,y,Z,dir%2?dd:ww,h,dir%2?ww:dd,clr)
      }
      function card(a,y,b,ww,h,uv,shade=1,top=shade,colour='white',m=main){
        const [X,Z]=pt(a,b);panel(X,y,Z,ww,h,dir,colour,uv,shade,top,m)
      }
      const f=dir===front,hero=f||dir===(front+1)%4;
      const lightness=[.86,1,.93,.75][dir];
      let bays=Math.max(1,Math.round(L/7));
      for(let k=0;k<bays;k++){
        const a=-L/2+(k+.5)*L/bays;
        const shutter=dock||auto&&(k>0);
        card(a,2.23,.04,L/bays-.43,3.36,shutter?garage:store((k+i)%4),.84,1.11);
        if(hero&&!dock)slab(a-L/bays/2+.12,2.19,.05,.38,3.97,.38,base);
      }
      if(dock){
        card(0,(H+start-.48)/2,.035,L-.21,H-start+.48,metal,.76,1.03);
        card(0,H-1.25,.065,L-.5,1.29,glazing);continue;
      }
      let width=L-.84,num=Math.max(1,Math.round(width/22)),lw=width/num;
      const count=tower?6:8;
      for(let r=0;r<levels;r+=count)for(let k=0;k<num;k++){
        const n=Math.min(count,levels-r),ht=n*3.12,uv=tower?glazing:pane(i),left=uv[0]+(k%2===1?0:1);
        const segment=[left,uv[1],uv[2]-1,Math.round(uv[3]*n/count)];
        card((k+.5)*lw-width/2,start+r*3.12+ht/2,.058,lw,ht,segment,lightness*(.64+.4*r/levels),lightness*(.64+.4*(r+n)/levels));
      }
      if(luxe&&dir===0){ for(let k=1;k<levels;k++){
        let y=start+k*3.12; slab(0,y,.2,L+.24,.18,.68,base); slab(0,y-.16,.15,L+.12,.12,.61,trim);
      }}
      if(tower){
        for(let k=-1;k<=1;k++)slab(k*(L/2-.45),start+(H-start)/2,.08,.42,H-start,.4,trim);
        slab(-L/2+.44,start+(H-start)/2,.304,.11,H-start,.07,light);
      }else if(hero&&!club&&!auto){
        for(let k=1;k<levels;k++){
          if(!luxe&&!casino&&k%2)continue;
          let y=start+k*3.12;
          slab(0,y,.29,L+.5,.18,.92,base);
          slab(0,y-.19,.26,L+.48,.2,.78,trim);
          if(luxe||casino)slab(0,y+.1,.76,L+.49,.078,.053,k%2===1?mint:pink);
        }
      }
      if(hero&&(luxe||casino||club||auto||!tower&&levels>4)){
        const r=club?.36:.32;
        for(let side of [-1,1]){
          let a=side*(L*.5-.61);
          slab(a,H*.5+.5,.25,1.1,H+.8,.79,base);
          slab(a-side*.68,H*.5+1.68,.47,.35,H-1.4,.77,trim);
          slab(a-side*.68,H*.5+1.68,.867,.11,H-1.43,.06,light);
          slab(a,H*.5+1.97,.67,r,H-2.1,.12,(club||luxe)?mint:light);
        }
      }
      if(f){
        const wide=Math.min(L-3,club?13.4:11.6),y=club?6.5:6.15;
        slab(0,2.12,.164,4.4,4.15,.37,trim);
        card(0,2.03,.357,3.83,3.78,store(club?3:i),1,1.28);
        slab(0,2.14,.46,.11,3.94,.21,trim);
        slab(0,4.18,1,wide+1.42,.55,2.6,trim);slab(0,4.16,1,wide+1.49,.16,2.68,light);
        slab(0,y,.5,wide+.21,wide*.249+.21,1.13,trim);
        card(0,y,1.085,wide,wide*.249,signs[name],1.37);
        card(0,y,1.14,wide*1.75,wide*.65,falloffs[2],.55,.5,light,lights);
        const [px,pz]=pt(0,3.6);
        floor(px,pz,dir%2?10:wide*1.39,dir%2?wide*1.39:10,light,.057,falloffs[1],lights);
        if(club){
          floor(px,pz-.94,4.12,4.96,'#c73476',.052);
          for(let side of [-1,1])for(let k=0;k<4;k++){
            slab(side*2.19,.53,1.12+1.37*k,.1,1.02,.1,honey);
            if(k<3)slab(side*2.19,.92,1.805+1.37*k,.05,.06,1.37,'#de3673');
          }
        }
      }
      if (luxe&&dir===0){
        const step=H>20?4:2.8;
        slab(0,H*.51+step*.5,.23,8.56,H+step*.88,.48,base);
        slab(0,H*.62+step*.53,.51,6.83,H*.83+step*.88,.51,trim);
        slab(0,H*.62+step*.72,.8,5.8,H*.84+step,.34,base);
        for(let k=-2;k<=2;k++){
          const ht=H-1.3+step-Math.abs(k)*.75;
          slab(k*.9,5+ht*.5,1.035,.54,ht,.21,trim);
          slab(k*.9,5+ht*.5,1.146,.18,ht,.05,Math.abs(k)%2?pink:mint);
        }
        slab(0,2.33,.56,8.74,4.67,.14,trim);
        card(0,2.18,.649,7.88,4.16,store(i),.81,1.3);
        slab(0,2.28,.69,.12,4.26,.14,base);
        slab(0,4.64,.72,9.24,.46,1.9,trim);
        slab(0,4.57,.72,9.34,.093,1.94,mint);
        slab(0,8.3,1.31,16.51,4.24,.57,trim);
        card(0,8.3,1.61,16.23,4,signs[name],1.24);
        for(let j of [-1,1]){
          slab(j*9.76,8.34,.89,2.5,.34,.74,mint);
          slab(j*9.33,9.04,.88,1.8,.21,.72,pink);
          slab(j*9.33,7.64,.88,1.8,.21,.72,pink);
        }
        card(0,8.34,1.65,26.1,9.14,falloffs[2],.46,.52,pink,lights);
      }
      if(blade&&f){
        const a=dir===1?-L*.5+3.92:-L*.5+2.83,hh=Math.min(8.85,H-4.4),y=6.22+hh*.5;
        slab(a,y,1.69,.63,hh,3.16,trim);
        slab(a,y,3.30,.63,hh,.18,light);
        for(let side of [-1,1]){
          const [X,Z]=pt(a+side*.337,1.69);
          panel(X,y,Z,3.1,hh-.07,(dir+side+4)%4,'white',signs[blade],1.53);
        }
      }
    }
    if(dock)panel(x,5.85,z+d/2+.21,w*.65,2.6,0,'white',signs['MARINA']);
    floor(x-1.6,z+2.96,w+8.1,d+12,'#21193a',.044,falloffs[0],shades);
  }
  function palm(x,z,h,detail=true){
    const ox=(rand()-.5)*2,oz=(rand()-.5)*2;
    const bend=[x+ox*.79,h*.61,z+oz*.79],p=[x+ox,h,z+oz];
    beam([x,0,z],bend,.245,'#704659',6,.79);beam(bend,p,.2,'#674153',6,.76);
    if(detail){
      for(let j=1;j<=8;j++){
        let s=j/9,r=.247-s*.055;
        const pos=t=>[x+(bend[0]-x)*t,bend[1]*t,z+(bend[2]-z)*t];
        beam(pos(s),pos(s+.019),r,'#a05b63',6,.973);
      }
      const p1=[x-.19,.05,z],p2=[x+.19,.05,z],p3=[x+ox-1.39,.05,z+oz+3.7],p4=[x+ox-1.64,.05,z+oz+3.7];
      face(p1,p2,p3,p4,'#241c3a',white,.87,.66,shades);
    }
    const num=detail?13:9,seg=detail?5:3;
    const base=rand()*tau;
    for(let k=0;k<num;k++){
      const angle=base+k*2.4,r=(.32+rand()*.17)*h,tilt=(k/num-.38)*.87;
      let lastA,lastB;
      let clr=choose(['#184551','#14575d','#266468','#185456','#347672']);
      for(let j=0;j<=seg;j++){
        const t=j/seg,a=angle+t*t*.19,s=.151*r,xx=p[0]+r*cos(a)*t,zz=p[2]+r*sin(a)*t;
        const y=h+r*(1.31*t*(1-t)+tilt*t-.26*t*t),roll=s*.49*sin(angle*5+t);
        let A=[xx+s*sin(a),y+roll,zz-s*cos(a)],B=[xx-s*sin(a),y-roll,zz+s*cos(a)];
        if(j){const uv=[4+(j-1)*748/seg,frond[1],748/seg,frond[3]];
          face(lastA,A,B,lastB,clr,uv,.68+.16*cos(a),1.17+.21*cos(a))}
        lastA=A;lastB=B;
      }
    }
    floor(x,z,1.94,1.94,'#201e35',.046,falloffs[1],shades);
    floor(x+ox-1.5,z+oz+3.7,h*.99,h*.72,'#211b40',.049,detail?crown:falloffs[1],shades);
  }
  function lamp(x,z,dir){
    const X=x+dx[dir]*1.17,Z=z+dz[dir]*1.17;
    box(x,.57,z,.24,1.12,.24,'#383452');
    box(x,3.24,z,.11,5.83,.11,'#524c6c');
    beam([x,5.83,z],[X,6.18,Z],.073,'#493856',4);
    box(X,6.15,Z,dir%2?.91:.46,.16,dir%2?.46:.91,'#ece3d2');
    box(X,6.03,Z,dir%2?.82:.38,.13,dir%2?.38:.82,'#ffe8b0',1.4);
    for(let a=0;a<2;a++)panel(X,6,Z,3.55,3.55,a,'#ffc085',falloffs[2],.76,.76,lights);
    floor(X,Z,7.8,8.1,'#ffb779',.058,falloffs[1],lights);
  }
  function signal(x,z,dir){
    const side=dir%2;
    box(x,2.29,z,.137,4.56,.137,'#453555');
    box(x,3.73,z,side?.39:.6,1.55,side?.6:.39,'#211c38');
    for(let i=0;i<3;i++){
      let xx=x+dx[dir]*.21,zz=z+dz[dir]*.21,y=4.22-i*.49;
      const on=i===(side?0:2),tint=side?'#ff3546':'#20ffba';
      panel(xx,y,zz,.32,.32,dir,on?tint:'#473852',falloffs[0],on?1.58:.71);
      if(on)panel(xx,y,zz,1.25,1.25,dir,tint,falloffs[1],.92,.92,lights);
    }
  }
  function sidewalk(x,z,w=60,d=60){
    floor(x,z,w,d,'#e1c8c5',.026);
    floor(x,z,w-.67,d-.67,'#ac94aa',.029);
    floor(x,z,w-.96,d-.96,'#baa7b2',.036);
    for(let j=-26;j<=26;j+=3.25){
      if(w>52)floor(x+j,z,.027,d-.84,'#8c7993',.04);
      if(d>52)floor(x,z+j,w-.84,.027,'#8c7993',.04);
    }
  }
  for(let i=-3;i<3;i++)for(let j=-3;j<3;j++){
    const x=i*80+40,z=j*80+40,coast=i===2,downtown=Math.abs(x)<160&&Math.abs(z)<150,docks=i===-3&&j<0;
    sidewalk(x,z);
    if(i===-3&&j===1){
      building(-184,132,18,26,2,3,'VELVET','club',0);
      building(-210,132,28,26,4,1,'NOVA','hotel',0);
      building(-200,105,50,20,5,0,'Laguna','hotel',2);
    }else if(i===0&&j===2){
      building(55,187,21,22,1,1,'DRIFT','auto',2);
      building(27,187,26,22,3,0,'ECHO','hotel',2);
      building(40,215,50,20,5,1,'AZURE','hotel',0);
    }else if(i===-1&&j===-1){
      building(-40,-40,50,50,6,0,'JACKPOT','casino',0);
    }else if(coast){
      building(x+11.5,z,27,49,j===0?6:j===1?4:3+Math.floor(rand()*5),j===0?0:j===1?1:(j+3)%4,
        ['Laguna','PARADISE','S U N S E T','Moonrise','P A L M S','BAYSIDE'][j+3],j===0||j===1?'luxe':'hotel',1);
      building(x-15.5,z,19,49,3+Math.floor(rand()*6),2,choose(names.slice(5)),'hotel',3);
    }else if(docks){
      for(let s of [-1,1])building(x,z+13.5*s,49,22,s===1?1:2,0,'MARINA','dock',0);
    }else{
      const split=rand()<.5,qty=downtown?2:rand()<.52?2:1;
      for(let b=0;b<qty;b++){
        let X=x+(split&&qty===2?(b*2-1)*13.5:0),Z=z+(!split&&qty===2?(b*2-1)*13.5:0);
        let w=split&&qty===2?22:49,d=!split&&qty===2?22:49;
        let height=downtown?5+Math.floor(rand()*14):1+Math.floor(rand()*6);
        const high=height>7;
        if(i===1&&j===-2&&b===0)height=24;
        building(X,Z,w,d,height,Math.floor(rand()*4),choose(names.slice(5)),high||height>8?'tower':'hotel',split?(b===1?1:3):(b===1?0:2));
      }
    }
    for(let dir=0;dir<4;dir++){
      const extra=coast&&dir===1;
      const loc=(a,r)=>[x+dx[dir]*r+dz[dir]*a,z+dz[dir]*r-dx[dir]*a];
      lamp(...loc(extra?-3:-9,28.96),dir);
      for(let a of (extra?[-21,-10,8,21]:[8])){
        if(i===-3&&j===1&&dir===0)continue;
        palm(...loc(i===2&&j===0&&dir===0?a-14:a,27.96),6.4+rand()*3.14,extra);
      }
      if(dir===0||dir===1)signal(...loc(28.1,28.55),dir);
    }
    finish();
  }
  function parasol(x,z,colour){
    const n=10,h=2.42,r=2.19;
    box(x,1.19,z,.08,2.37,.08,'#efe0cf');
    for(let i=0;i<n;i++){
      let a=tau*i/n,b=tau*(i+1)/n;
      const A=[x+cos(a)*r,h-.66,z+sin(a)*r],B=[x+cos(b)*r,h-.66,z+sin(b)*r];
      const C=[x+cos(b)*r*.52,h-.14,z+sin(b)*r*.52],D=[x+cos(a)*r*.52,h-.14,z+sin(a)*r*.52];
      const clr=i%2?colour:'#ffe6c9',s=.77+cos(a)*.18;
      face(A,B,C,D,clr,white,s,s+.13);
      face(D,C,[x,h,z],[x,h,z],clr,white,s+.13,1);
    }
    floor(x-.46,z+1.25,5.38,5.15,'#653552',.016,falloffs[0],shades);
    for(let side of [-1,1]){
      const zc=z+side*.96;
      for(let leg of [-1,1])box(x+1.4+leg*.83,.17,zc,.08,.3,.77,'#ffedda');
      box(x+1.4,.32,zc,2.32,.09,.84,'#fce7c9');
      box(x+1.64,.38,zc,1.89,.06,.68,colour);
      face([x+.94,.4,zc-.42],[x+.94,.4,zc+.42],[x+.21,.9,zc+.42],[x+.21,.9,zc-.42],colour);
      floor(x+1.22,zc+.21,3.63,1.56,'#8d586e',.016,falloffs[0],shades);
    }
  }
  floor(276,0,36,516,'#f5c6a4',0);
  face([289,.006,258],[294,.006,258],[294,.006,-258],[289,.006,-258],'#e5b9a5');
  for(let j=-3;j<3;j++){
    const z=80*j+40;
    sidewalk(254,z,8,80);
    sidewalk(-254,z,8,80);
    sidewalk(z,-254,80,8);
    sidewalk(z,254,80,8);
    for(let a=-32;a<40;a+=16){
      palm(252.56,z+a+(z+a===88?8:0),6.8+rand()*3.29);
      if(a%32===0)lamp(251.12,z+a+(z+a===88?18:5),3);
      if(a!==0)parasol(273+rand()*10,z+a+rand()*4,choose([pink,mint,honey,'#7d81e7','#ff715d']));
      if(rand()<.52)palm(262+rand()*3,z+a+3,5+rand()*3,false);
    }
    for(let dir of [0,2,3]){
      const P=(a,b)=>[dx[dir]*b+dz[dir]*a,dz[dir]*b-dx[dir]*a];
      for(let a=-27;a<=27;a+=27)palm(...P(z+a,253),6+rand()*3,false);
      for(let a of [-14,14])lamp(...P(z+a,251.6),(dir+2)%4);
      const [X,Z]=P(z,257.52);
      box(X,.26,Z,dir%2?.63:80,.52,dir%2?80:.63,'#b59db6');
      box(X,.58,Z,dir%2?.71:80,.1,dir%2?80:.71,'#edc2b5');
    }
    for(let a of [-24,0,24]){
      for(let j of [-1,1]){
        box(255.5,.29,z+a+j*1.04,.59,.42,.11,'#564660');
        box(255.16,.76,z+a+j*1.04,.11,.72,.09,'#564660');
      }
      for(let j=-1;j<=1;j++)box(255.5+j*.24,.52,z+a,.22,.09,2.83,'#da9380');
      for(let j=0;j<3;j++)box(255.16,.73+j*.16,z+a,.11,.13,2.72,'#b87374');
      floor(255.35,z+a+.27,1.8,4.09,'#43304b',.044,falloffs[0],shades);
    }
    finish();
  }
  // Fringes of wet sand and sun-dried marks beyond the promenade.
  for(let k=0;k<640;k++){
    let x=260+rand()*33,z=rand()*514-257;
    floor(x,z,.08+rand()*.61,.17+rand()*1.99,choose(['#ebbb9e','#f9cfa7','#f3c0a4']),.011);
  }
  for(let z of [-195,-12,182]){
    const x=283;
    for(let a of [-1,1])for(let b of [-1,1])box(x+a*1.4,1.06,z+b*1.67,.14,2.1,.14,'#e8af8e');
    box(x,2.14,z,4.42,.22,4.37,'#ffe0a9');
    box(x-.5,2.95,z,2.96,1.42,3.27,'#52c7bf');
    box(x-.5,3.88,z,2.83,1.02,3.22,'#4e456e');
    box(x-.5,4.47,z,3.85,.27,4.06,'#ff6382');
    box(x-1.62,5.58,z-.53,.075,2.12,.075,'#774d6f');
    face([x-1.62,5.83,z-.53],[x-1.77,5.72,z-2.31],[x-1.77,6.49,z-2.31],[x-1.62,6.64,z-.53],pink);
    for(let j of [-1,1]){
      box(x+1.8,2.61,z+j*1.98,.098,.96,.098,'#ffebbf');
      box(x+1.8,3.06,z+j,.09,.09,2.08,'#ffebbf');
      box(x-1.94,3.8,z+j*1.53,.14,1.18,.14,'#ffedcd');
    }
    floor(x-.47,z+.64,7.6,6.03,'#663953',.019,falloffs[0],shades);
  }
  // Shoreline foam, sailboats and distant islands.
  for(let k=0;k<155;k++){
    let d=rand()*5.8+1,z=rand()*510-255;
    floor(294+rand()*3.15,z,.075+rand()*.31,d,'#fff4e5',-.024);
  }
  for(let i=0;i<12;i++){
    const X=320+rand()*84,Z=-257+rand()*514,h=6+rand()*9;
    box(X,.55,Z,2.71,1.23,8.17,'#ceb9ce');
    box(X,1.53,Z,2.26,.83,3.33,'#404673');
    box(X,h*.5,Z,.079,h,.079,'#39385e');
    face([X,2,Z],[X,2,Z+4.75],[X,h,Z],[X,h,Z],'#ffe8d5');
    face([X,2,Z],[X,2,Z-3.6],[X,h*.75,Z],[X,h*.75,Z],choose([pink,mint,honey]));
  }
  for(let dir of [0,2,3]){
    for(let i=-14;i<=14;i++){
      const D=376+rand()*69,A=i*24,H=14+rand()*59,w=12+rand()*13;
      let X=dx[dir]*D+dz[dir]*A,Z=dz[dir]*D-dx[dir]*A;
      box(X,H/2,Z,w,H,w,'#76598a');
      panel(X-dx[dir]*(w*.5+.08),H*.5,Z-dz[dir]*(w*.5+.08),w-.84,H-1.5,(dir+2)%4,'#aa9ecd',glazing);
      if(rand()<.4)box(X,H+3.1,Z,w*.6,6,w*.6,'#715683');
    }
  }
  finish();flush(shades,dark);flush(lights,glow);
  const ocean=new T.Mesh(new T.PlaneGeometry(1700,1700),new T.ShaderMaterial({
    uniforms:{now:{value:0}},
    vertexShader:`varying vec3 wp;
    void main(){
      wp=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,
    fragmentShader:`uniform float now;
    varying vec3 wp;
    void main(){
      vec3 ray=wp-cameraPosition;
      float d=length(ray.xz);
      vec2 uv=wp.xz;
      float q=.5*sin(dot(uv,vec2(.68,2.6))+now*1.44)+.36*sin(dot(uv,vec2(1.53,-3.81))+now*1.86)+.17*sin(uv.y*8.1+now*2.);
      float lobe=max(0.,dot(normalize(ray.xz),normalize(vec2(.23,-1.))));
      vec3 ocean=mix(vec3(.146,.69,.71),vec3(.163,.319,.564),smoothstep(0.,98.,d));
      float shore=(1.-smoothstep(.0,5.6,uv.x-294.))*step(294.,uv.x)*step(abs(uv.y),258.);
      ocean=mix(ocean,vec3(.883,.925,.81),shore*(.58+.41*q));
      ocean+=q*vec3(.064,.136,.128)+vec3(.16,.23,.2)*smoothstep(.61,.79,q);
      ocean=mix(ocean,vec3(.99,.344,.315),pow(lobe,12.)*.51);
      ocean+=vec3(1.,.54,.17)*pow(lobe,85.)*(.47+smoothstep(-.2,.68,q));
      gl_FragColor=vec4(mix(ocean,vec3(.898,.576,.667),smoothstep(68.,310.,d)),1.);
    }`
  }));
  ocean.position.y=-.072;ocean.rotation.x=-Math.PI/2;scene.add(ocean);
  function update(timeSeconds){ocean.material.uniforms.now.value=timeSeconds}
  return {blocks,update};
}
