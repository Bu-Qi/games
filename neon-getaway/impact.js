// Contact, droplets and editorial camera kick run in real time. The fighters
// are driven independently by the simulation's slowed clock.
export function makeImpact(T,scene){
  const {sin,cos,exp,random:r,PI,min,max}=Math;
  const clamp=x=>min(1,max(0,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
  const V=(x,y,z)=>new T.Vector3(x,y,z),Y=V(0,1,0),temp=new T.Object3D(),v=V(),p=V(),aim=V(),fallback=V();
  const defaultPos=V(),defaultRot=new T.Quaternion(),face=V(),forward=V(),right=V(),origin=V();
  const nDrops=118,nSparks=41;
  const colors=['#bb0642','#9d0636','#e71941','#7a1034','#e10d38'].map(c=>new T.Color(c));
  const hot=['#ffb042','#ffca79','#fff0c9','#ff7941'].map(c=>new T.Color(c));
  // Cross sections narrow at the tail. The small side glint stays visible
  // against a dark jacket without needing any per-particle lights.
  function particle(spark){
    const rows=spark?[[-1,.001,.21],[.30,1,.93],[1,.012,1.2]]:[[-1,.024,.38],[-.18,.66,.73],[.40,1,1],[.83,.65,1.06],[1,.007,.99]];
    const vertices=[],rgb=[],idx=[],sides=spark?4:7;
    for(let j=0;j<rows.length;j++){
      const [h,w,k]=rows[j];
      for(let i=0;i<sides;i++){
        let a=i*2*PI/sides,l=k*(.84+.23*cos(a)),glint=(!spark&&i===1&&j===3)?.31:0;
        vertices.push(w*sin(a),h,w*cos(a));rgb.push(l+glint,l+glint,l+glint);
        if(j>0){
          let u=(j-1)*sides+i,b=(j-1)*sides+(i+1)%sides;
          idx.push(u,b,u+sides,b,b+sides,u+sides);
        }
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(idx);
    const mat=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false,
      transparent:spark,depthWrite:!spark,blending:spark?T.AdditiveBlending:T.NormalBlending});
    const mesh=new T.InstancedMesh(geo,mat,spark?nSparks:nDrops);
    mesh.frustumCulled=false;mesh.visible=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.renderOrder=spark?8:0;scene.add(mesh);return mesh;
  }
  const drops=particle(false),sparks=particle(true);
  const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
  const g=canvas.getContext('2d');g.translate(128,128);
  let halo=g.createRadialGradient(0,0,0,0,0,92);
  for(const [n,c] of [[0,'#fff5d9'],[.13,'#ffdc92dd'],[.32,'#ff8c544d'],[1,'#ff732800']])halo.addColorStop(n,c);
  g.fillStyle=halo;g.fillRect(-128,-128,256,256);
  for(let k=0;k<29;k++){
    g.rotate(2.39);let u=14+r()*21;
    g.fillStyle=k%3?'#ffd397b8':'#fff6ddec';
    g.beginPath();g.moveTo(u,-2.1);g.lineTo(52+r()*74,0);g.lineTo(u,1.6);g.fill();
  }
  const flash=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(canvas),
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));
  flash.renderOrder=7;flash.visible=false;scene.add(flash);
  const pool=[],streaks=[];
  let requested=null,age=20,ko=false,head=null,foe=null,side=-1,range=1.25;
  function trigger(player,enemy,isKO=false){
    // Resolve the active setting on the next update (before rendering).
    requested={px:player.x,pz:player.z,a:player.a||0,ex:enemy.x,ez:enemy.z,enemy,isKO};
  }
  function locateHead(){
    if(head&&foe.mesh.visible){
      face.set(0,.081,-.082);head.localToWorld(face);
      if(face.distanceToSquared(fallback)<5.5)return;
    }
    face.copy(fallback);
  }
  function start(q,enabled){
    age=0;ko=enabled&&q.isKO;foe=q.enemy;
    head=foe.mesh?.children?.find(c=>c.isSkinnedMesh)?.skeleton?.bones[2];
    forward.set(q.ex-q.px,0,q.ez-q.pz);
    range=max(.93,min(1.44,forward.length()));
    if(forward.lengthSq()<.003)forward.set(-sin(q.a),0,-cos(q.a));
    forward.normalize();right.set(-forward.z,0,forward.x);
    // The right-handed jab crosses the torso toward the left shoulder.
    fallback.set(q.ex,1.57,q.ez).addScaledVector(forward,-.13);
    locateHead();origin.copy(face).addScaledVector(forward,-.028).addScaledVector(right,.028*side);
    flash.position.copy(origin);flash.material.rotation=r()*2;
    const cnt=ko?39:18;
    if(enabled){
      if(pool.length+cnt>nDrops)pool.splice(0,pool.length+cnt-nDrops);
      for(let i=0;i<cnt;i++){
        const theta=r()*PI*2,spread=r()**1.4,flow=.78+r()*1.88,angle=cos(theta)*1.78*spread+.38*side;
        const vel=forward.clone().multiplyScalar(flow).addScaledVector(right,angle);
        // A small fraction fans past the cheek toward the camera.
        if(i%4===0)vel.addScaledVector(right,side*(.96+r())).addScaledVector(forward,-1.32);
        vel.y=.39+r()*1.83+sin(theta)*2.18*spread;
        const startPos=origin.clone().addScaledVector(right,.012+r()*.048);startPos.y+=(r()-.5)*.065;
        pool.push({pos:startPos,vel,age:0,slow:ko,radius:(.0025+r()*.0082)*(i%8===0?1.17:1),
          stretch:1.27+r()*2.8,life:3.2+r()*2.7,tint:colors[i%colors.length],settled:false});
      }
    }
    streaks.length=0;
    const n=ko?nSparks:24;
    for(let i=0;i<n;i++){
      let a=PI*2*(i+r())/n,b=(r()-.44)*1.12;
      let dir=right.clone().multiplyScalar(cos(a)).addScaledVector(forward,b);dir.y=sin(a);dir.normalize();
      streaks.push({dir,speed:.93+r()*3.55,size:.0026+r()*.0052,life:.108+r()*.158,tint:hot[i%4]});
    }
  }
  function store(mesh,pos,dir,w,h,depth,tint){
    temp.position.copy(pos);temp.scale.set(w,h,depth);
    temp.quaternion.setFromUnitVectors(Y,dir);temp.updateMatrix();
    const i=mesh.count++;mesh.setMatrixAt(i,temp.matrix);mesh.setColorAt(i,tint);
  }
  function commit(mesh){
    mesh.visible=mesh.count>0;
    if(mesh.visible){mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true}
  }
  // Match a fast attack, a readable freeze, then a catch-up to real gravity.
  function physicsTime(a){return a*.19+max(0,a-.41)*.81}
  function droplets(dt){
    drops.count=0;
    for(let i=pool.length-1;i>=0;i--){
      const b=pool[i];b.age+=dt;
      if(b.age>=b.life){pool.splice(i,1);continue}
      if(!b.settled){
        const step=b.slow?physicsTime(b.age)-physicsTime(b.age-dt):dt;
        b.pos.addScaledVector(b.vel,step);b.pos.y-=step*step*5.35;
        b.vel.y-=step*10.7;
        if(b.pos.y<.051){b.pos.y=.051;b.settled=true}
      }
      if(b.settled){
        const k=b.radius*2.25*smooth((b.life-b.age)/1.14);
        store(drops,b.pos,Y,k,.0025,k*(.67+b.stretch*.13),b.tint);
      }else{
        v.copy(b.vel).normalize();
        const k=b.radius*(.85+.15*smooth(b.age*15)),len=k*(1+b.stretch*min(1,b.vel.length()*.29));
        store(drops,b.pos,v,k,len,k,b.tint);
      }
    }
    commit(drops);
  }
  function flare(){
    const t=ko?physicsTime(age):age;
    const f=clamp(1-t/(ko?.085:.104));
    flash.visible=f>0;flash.material.opacity=f*f*(ko?.81:.95);
    flash.scale.setScalar((ko?.81:.97)*(1.22-.65*f));
    sparks.count=0;
    if(t<.29)for(const b of streaks){
      const ratio=t/b.life;if(ratio>=1)continue;
      const k=b.size*(1-ratio);
      p.copy(origin).addScaledVector(b.dir,.052+b.speed*t*(1-.38*ratio));
      p.y-=t*t*1.8;
      store(sparks,p,b.dir,k,(.022+.019*b.speed)*(1-ratio),k,b.tint);
    }
    commit(sparks);
  }
  function shoot(cam){
    const a=age;
    if(ko&&a<.95){
      defaultPos.copy(cam.position);defaultRot.copy(cam.quaternion);
      locateHead();
      const cut=smooth(a/.085)*(1-smooth((a-.50)/.45));
      const orbit=smooth(a/.68),kick=exp(-12*a);
      // Frame by vertical field of view, leaving extra room for both faces
      // when the phone is held upright.
      const distance=(.62+.135*orbit+.034*kick)/Math.tan(cam.fov*PI/360)*max(1,.82/cam.aspect);
      const angle=.434+(1.25-range)*.76+.43*orbit;
      aim.copy(origin).lerp(face,.74*orbit).addScaledVector(forward,-.094);
      aim.y=max(.68,aim.y-.051);
      p.copy(aim).addScaledVector(forward,-cos(angle)*distance).addScaledVector(right,side*sin(angle)*distance);
      p.y+=distance*(-.18-(1.25-range)*.26+.16*orbit)+.014*sin(97*a)*kick;
      cam.position.copy(p);cam.lookAt(aim);cam.rotateZ(side*(.064-.096*orbit+.05*kick));
      cam.position.lerp(defaultPos,1-cut);cam.quaternion.slerp(defaultRot,1-cut);
    }
    if(a<.23){
      const k=(ko?.046:.038)*(1-a/.23)**2;
      cam.position.x+=k*sin(146*a);cam.position.y+=k*cos(113*a);
      cam.position.z+=k*sin(95*a);cam.rotateZ(k*.38*cos(83*a));
    }
  }
  function update(dt,cam,enabled=true){
    if(requested){start(requested,enabled);requested=null}
    if(!enabled){pool.length=0;ko=false}
    if(age>1&&pool.length===0&&!drops.visible)return;
    age+=max(0,dt);droplets(max(0,dt));flare();if(enabled)shoot(cam);
    if(age>=.95){foe=null;head=null}
  }
  return {trigger,update};
}
