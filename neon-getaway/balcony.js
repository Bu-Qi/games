// A single continuous camera move. Both actors are posed on their live skeletons.
const {cos,sin,abs,min,max,PI,pow}=Math;
const mix=(a,b,u)=>a+(b-a)*u;
function ramp(t,a,b){
  const u=max(0,min(1,(t-a)/(b-a)));return u*u*(3-2*u)
}
function harbour(T){
  const canvas=document.createElement('canvas');
  canvas.width=3072;canvas.height=1280;
  const c=canvas.getContext('2d');c.translate(1536,0);
  let seed=90990;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  function shade(y1,y2,cs){
    const g=c.createLinearGradient(0,y1,0,y2);cs.forEach((col,i)=>g.addColorStop(i/(cs.length-1),col));return g
  }
  function orb(x,y,r,col){
    c.beginPath();c.fillStyle=col;c.arc(x,y,r,0,PI*2);c.fill()
  }
  function haze(x,y,r,col){
    const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#1f144000');orb(x,y,r,g)
  }
  rect(-1536,0,3072,1280,shade(200,785,['#100e2a','#231d53','#675294','#e57291','#ffc387']));
  haze(188,548,340,'#fca3b673');
  for(let j=0;j<1300;j++){
    const x=rand()*3072-1536,y=rand()*657;
    orb(x,y,rand()*.9+.25,rand()>.6?'#fff4eede':'#fff3ff60');
    if(j%17===0)haze(x,y,4,'#ffe7db9e')
  }
  const moon=185;
  haze(moon,512,148,'#ffc79b9f');haze(moon,512,74,'#ffdebaec');
  orb(moon,512,33,'#fff1c9');
  for(let i=0;i<95;i++){
    const x=rand()*3072-1536,y=515+rand()*205;
    c.beginPath();c.ellipse(x,y,40+rand()*122,rand()*6,-.065,0,PI*2);
    c.fillStyle='#f0b7d316';c.fill()
  }
  rect(-1536,792,3072,500,shade(792,1130,['#b16387','#492e68','#161941','#0e1230']));
  for(let i=0;i<2;i++){
    let x=-1540;
    while(x<1540){
      const w=8+rand()*22,top=792-(.22+.78*rand())*(i?121:83)*(.26+.91*min(1,abs(x-moon)/228));
      const hue=rand(),light=hue<.18?'#62e5ed':hue<.44?'#f776af':'#ffc197',base=i?'#231940':'#60416d';
      const side=rand()>.65;
      rect(x,top,w,793-top,base);
      if(side){rect(x+3,top-6,w-6,7,base);rect(x+3,top-7,w-6,1,light)}
      if(rand()<.22){rect(x+5,top-17,1,18,base);orb(x+5,top-17,1.35,'#ff566c')}
      if(i&&rand()<.34)rect(x,top,1.5,790-top,light);
      for(let y=top+3;y<788;y+=4.5)for(let j=x+2;j<x+w-1;j+=4){
        if(rand()<.36)rect(j,y,1.85,2,rand()<.4?'#edb6b485':light)
      }
      for(let j=0;j<31;j++){
        const depth=rand()**2;
        rect(x+rand()*w-3,794+depth*(935-top),1+rand()*13,rand()*1.8+.3,light+(rand()<.3?'8c':'39'))
      }
      x+=w+rand()*3
    }
  }
  for(let i=0;i<950;i++){
    const y=rand()*420;
    const x=moon+(rand()-.5)*(46+y*.76);
    rect(x,y+794,1+rand()*13,rand()*1.7+.3,rand()>.65?'#ffdb9d86':'#f99ab947')
  }
  for(let i=0;i<3600;i++){
    const y=rand()*482;
    rect(rand()*3070-1535,y+794,2+rand()*27,rand()*2,rand()>.38?'#c983b52b':'#0f162a7d')
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;return map
}
function furnish(T,scene){
  const plane=(w,h,mat,x,y,z)=>{
    const m=new T.Mesh(new T.PlaneGeometry(w,h),mat);m.position.set(x,y,z);scene.add(m);return m
  };
  const box=(x,y,z,w,h,d,col)=>{
    const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:col}));
    m.position.set(x,y,z);scene.add(m);return m
  };
  const panorama=harbour(T),sky=new T.MeshBasicMaterial({map:panorama});
  plane(38.4,16,sky,0,1.4,-12);
  const floor=plane(22,15,new T.MeshBasicMaterial({color:0x24152a}),0,0,4);floor.rotation.x=-PI/2;
  const mirror=plane(11,10,new T.MeshBasicMaterial({map:panorama,transparent:true,opacity:.25}),0,.002,3.3);
  mirror.rotation.x=-PI/2;
  for(const side of [-1,1]){
    const x=side*2.85;
    box(x,1.75,-1.61,.13,3.5,.16,0x24132d);
    box(x-.08*side,1.75,-1.56,.035,3.5,.08,0xff9c7c);
    box(x+side*4,1.75,-1.6,8,3.5,.08,0x29192d)
  }
  // Sliding door track, brass top rail and glass balustrade.
  box(0,.04,-1.49,6,.08,.10,0x1a1530);
  box(0,.855,-2.29,7,.04,.07,0x2b1831);
  box(0,.879,-2.29,7,.009,.075,0xe9947f);
  box(0,.094,-2.29,7,.056,.065,0x2b1831);
  for(let i=-2;i<=2;i++)box(.55+i*1.57,.49,-2.29,.024,.78,.04,0x302036);
  plane(7,.79,new T.MeshBasicMaterial({transparent:true,color:0x33274c,opacity:.30}),0,.48,-2.28);
  // Thin velvet drapes. Each vertex follows a travelling wave, fixed at its top.
  const drapes=[];
  for(const side of [-1,1])for(let l=0;l<2;l++){
    const geo=new T.PlaneGeometry(1,1,56,20);
    const cloth=new T.MeshLambertMaterial({side:T.DoubleSide,transparent:!l,depthWrite:!!l,
      color:l?0x812842:0xffc2b9,emissive:l?0x270928:0x512336,opacity:l?1:.44});
    const drape=new T.Mesh(geo,cloth);drape.frustumCulled=false;scene.add(drape);
    drapes.push(t=>{
      const {position,uv}=geo.attributes;
      for(let i=0;i<position.count;i++){
        const u=uv.getX(i),v=uv.getY(i),wave=sin(t*1.08+u*2-v*2+side*1.8);
        const folds=cos(u*39+side*1.8+.56*wave*(1-v));
        const billow=(1-v)**1.2*(.5+.5*wave);
        const edge=(side<0?1.1:2.05)+(l?.31:.0)-.32*billow-.13*cos(v*5);
        position.setXYZ(i,side*mix(edge,3.31,u),.005+3.78*v+.04*(1+folds)*(1-v),-1.42+.11*l+folds*.082+.32*billow)
      }
      position.needsUpdate=true;geo.computeVertexNormals()
    })
  }
  const lights=document.createElement('canvas');lights.width=lights.height=96;
  const g=lights.getContext('2d'),glow=g.createRadialGradient(48,48,.5,48,48,47);
  for(const [u,clr] of [[0,'#fffedf'],[.08,'#fee7ba'],[.19,'#ffc379a6'],[.51,'#ff937e30'],[1,'#e8536600']])glow.addColorStop(u,clr);
  g.fillStyle=glow;g.fillRect(0,0,96,96);
  const sprite=new T.CanvasTexture(lights);sprite.colorSpace=T.SRGBColorSpace;
  const mist=(count,gen,sz,clr)=>{
    const geometry=new T.BufferGeometry();
    const data=[];for(let i=0;i<count;i++)data.push(...gen(i));
    geometry.setAttribute('position',new T.Float32BufferAttribute(data,3));
    const m=new T.PointsMaterial({color:clr,map:sprite,size:sz,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
    const points=new T.Points(geometry,m);scene.add(points);return points
  };
  const dust=mist(69,i=>[3.2*sin(i*3.5),1.6+1.55*cos(i*.81),-.65+sin(i*.48)],.029,0xffb99c);
  const glints=mist(110,i=>[8*sin(i*7.69),-.39+.23*sin(i*2.16),-11.9],.31,0xffb19b);
  const cand=[];
  for(let i=0;i<3;i++){
    const x=-1.21+i*.134,y=.87+sin(2.2*i)*.096,z=-.22+cos(2*i)*.10;
    box(x,y-.11,z,.072,.206,.072,0xf99b73);
    const m=new T.Sprite(new T.SpriteMaterial({map:sprite,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
    m.position.set(x,y+.024,z);scene.add(m);cand.push(m)
  }
  box(-1.09,.649,-.22,.6,.094,.61,0x452035);box(-1.09,.696,-.22,.6,.008,.61,0xfc8a63);
  box(-1.09,.32,-.22,.057,.65,.09,0xa26957);
  return t=>{
    drapes.forEach(f=>f(t));dust.position.y=.14*sin(t*.96);dust.position.x=.16*sin(t*.74);
    glints.material.opacity=.63+.32*sin(t*3.41);
    cand.forEach((o,i)=>{o.scale.set(.17,.28+.027*sin(9*t+2*i),1);o.material.opacity=.93+.06*cos(t*11+i)})
  }
}

function actor(T,makePerson,scene,male){
  const who=makePerson(T,male?'lead':'host'),side=male?1:-1;
  const mesh=who.children.find(m=>m.isSkinnedMesh),bones=mesh.skeleton.bones;
  const [hips,chest,head]=bones,scale=mesh.scale.x;
  who.rotation.y=-side*PI/2;scene.add(who);
  // A private blink morph compresses the eyes behind the lashes.
  mesh.geometry=mesh.geometry.clone();
  const closed=mesh.geometry.attributes.position.clone();
  for(const [start,end] of mesh.geometry.userData.eyes)for(let i=start;i<end;i++){
    closed.setY(i,1.707+(closed.getY(i)-1.707)*.02);closed.setZ(i,closed.getZ(i)+.026)
  }
  mesh.geometry.morphAttributes.position=[closed];mesh.updateMorphTargets();
  mesh.material=mesh.material.clone();
  mesh.material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float rim=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.7);
      outgoingLight+=mix(vec3(.07,.48,.62),vec3(1.,.19,.24),smoothstep(-.6,.6,normal.x))*rim*.52;
      #include <opaque_fragment>`);
  };
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  function reach(index,goal,pole){
    const upper=bones[index],lower=bones[index+1],parent=upper.parent;
    const origin=upper.position;
    const e=lower.position.clone(),h=V(male?.002:.013,-.367,-.054);
    if(index===3)h.x*=-1;
    const lengthA=e.length(),lengthB=h.length();
    const direction=parent.worldToLocal(goal).sub(origin);
    const d=max(.118,min(lengthA+lengthB-.004,direction.length()));direction.normalize();
    const a=(lengthA*lengthA+d*d-lengthB*lengthB)/(2*d);
    const b=Math.sqrt(max(.0001,lengthA*lengthA-a*a));
    const orientation=parent.getWorldQuaternion(new T.Quaternion()).invert();
    pole.applyQuaternion(orientation);
    const bend=pole.addScaledVector(direction,-direction.dot(pole)).normalize();
    const elbow=direction.clone().multiplyScalar(a).addScaledVector(bend,b);
    const forearm=direction.multiplyScalar(d).sub(elbow);
    upper.quaternion.setFromUnitVectors(e.normalize(),elbow.normalize());
    lower.quaternion.setFromUnitVectors(h.normalize(),forearm.normalize().applyQuaternion(upper.quaternion.clone().invert()))
  }
  function position(t,hug,kiss,close){
    const approach=ramp(t,.1,2.4),gaze=ramp(t,3.65,5.79),nod=ramp(t,5.8,6.63);
    const lean=(male?-.142:-.094)*close;
    const sway=.009*sin(t*1.36)*close;
    const gap=.57-.187*approach-.143*hug-.069*close;
    const shift=.01*sin(t*1.53+side);
    who.position.set(-side*gap+sway,0,-side*.007*close);
    hips.position.set(0,.942+.004*cos(t*2.3+side),0);
    hips.rotation.set(0,0,0);
    chest.rotation.set(lean+shift,0,.009*sin(t*1.43)*side);
    const pitch=(male?-.12:.115)+(male?-.148:.18)*nod+shift*2+.07*(1-gaze)*sin(t*2);
    head.rotation.set(pitch-lean,0,.046*sin(t*.97+side)+.23*nod,'XYZ');
    who.updateMatrixWorld(true);
    const lips=head.localToWorld(V(0,.083,-.126));
    // The movement ends at a pair of matching lip anchors. A slight opposing
    // head roll keeps the nose profiles apart during contact.
    const lipHeight=1.571+.005*sin(t*1.73);
    const align=kiss;
    who.position.x+=align*(sway-lips.x+side*.0045);
    who.position.z+=align*(-side*.011-lips.z);
    hips.position.y+=align*(lipHeight-lips.y)/scale;
    const blink=(a)=>Math.exp(-((t-a)**2)/.0045);
    mesh.morphTargetInfluences[0]=max(blink(male?1.33:1.92),blink(male?3.86:4.14),ramp(t,6.22,6.57)-ramp(t,9.25,9.78));
    // Stagger the two short steps, then transfer weight to the leading leg.
    for(const i of [5,10]){
      const front=(i===5?!male:male),off=front?.03:1.13;
      const a=ramp(t,.19+off,1.25+off),b=ramp(t,2.99+off,4.53+off);
      const slide=.57-.187*a-.183*b;
      const z=(slide+side*(who.position.x-sway))/scale+(front?.023:-.031);
      const lift=.041*(sin(a*PI)+sin(b*PI));
      const y=hips.position.y-.099-lift;
      const f=Math.acos(min(1,Math.hypot(y,z)/.85));
      const thigh=Math.atan2(-z,y)+f;
      bones[i].rotation.set(thigh-.043,0,(i===5?-1:1)*.048);
      bones[i+1].rotation.x=-2*f+.095;bones[i+2].rotation.x=-thigh+2*f-.052
    }
    who.updateMatrixWorld(true);
    for(const front of [false,true]){
      const index=front===male?8:3,sg=front?1:-1;
      const raise=ramp(t,front?.4:1.1,front?2.1:2.65);
      const reachOut=ramp(t,front?3:3.5,front?5.24:5.69);
      const x=who.position.x+side*.075,y=male?.826:.777;
      const start=V(x,y,sg*(male?.29:.26)),held=V(-side*.023,front?1.084:1.015,sg*.245+side*.017);
      const target=male?
        V(-x+.173,mix(1.089,1.136,hug),sg*.098):
        V(-x-.123,front?1.531:1.473,sg*(front?.149:.143));
      const grasp=start.lerp(held,raise).lerp(target,reachOut);
      grasp.z+=sg*.134*sin(reachOut*PI);grasp.y+=sin(reachOut*PI)*(male?-.074:.104);
      const outward=mix(.23,male?.81:1.24,reachOut);
      reach(index,grasp,V(-side*.18,male?-1:mix(-1,-.16,reachOut),sg*outward))
    }
  }
  return position
}
export function makeBalcony(T,makePerson){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(37,1,.024,42);
  scene.background=new T.Color(0x1b112c);
  const architecture=furnish(T,scene);
  scene.add(new T.HemisphereLight(0xffbdd4,0x956aa3,.77));
  function key(x,y,z,color,power){
    const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l)
  }
  key(-1,.56,-1,0xff426b,3.95);key(1,.26,-1,0x66dfff,3.41);key(-.33,.75,.96,0xffbd8e,.35);
  const lead=actor(T,makePerson,scene,true),date=actor(T,makePerson,scene,false);
  function update(seconds,aspect){
    const t=max(0,min(14,seconds)),hug=ramp(t,2.98,5.12),close=ramp(t,5.29,6.88)-.35*ramp(t,9.11,10.29);
    const kiss=ramp(t,5.98,6.89)-ramp(t,8.92,9.99);
    lead(t,hug,kiss,close);date(t,hug,kiss,close);architecture(t);
    const pan=ramp(t,9.89,14),creep=ramp(t,0,7.23),widen=ramp(t,8.7,10.8);
    const height=max(1.57-.512*creep+.13*widen,(1.73-.836*creep+.19*widen)/aspect);
    const aim=1.577-height*.119+.015*sin(.53*t);
    const az=.229*cos(t*.41+.37);
    const distance=height/(2*Math.tan(PI*camera.fov/360));
    camera.position.set(mix(distance*sin(az),1.27,pan),mix(aim+.107,1.49,pan),mix(distance*cos(az),.12,pan));
    camera.lookAt(mix(0,1.34,pan),mix(aim,1.42,pan),-1.35*pan);
    camera.aspect=aspect;camera.updateProjectionMatrix()
  }
  update(0,1);return {scene,camera,update}
}
