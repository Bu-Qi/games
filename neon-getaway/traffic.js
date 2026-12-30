// Directed lanes through a 7 × 7 street grid. Cars reserve intersections,
// drive quarter-circle turns and continue onto the next strip of road.
const DX=[0,1,0,-1],DZ=[-1,0,1,0];
const STEP=80, LANE=3.2, ENTRY=9.5, LINE=-4.25, HALF=Math.PI/2;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const sq=(a,b)=>a*a+b*b;
const wrap=(n,m)=>((n%m)+m)%m;
const inside=(x,z)=>Math.abs(x)<=240&&Math.abs(z)<=240;
const strips=[],walks=[];
for(let x=-240;x<=240;x+=STEP)for(let z=-240;z<=240;z+=STEP){
  for(let dir=0;dir<4;dir++){
    if(inside(x-DX[dir]*STEP,z-DZ[dir]*STEP))strips.push({x,z,dir})
  }
  if(x<240&&z<240)walks.push({x:x+40,z:z+40})
}
// Four continuous waterfront promenades.
for(let side=0;side<4;side++)walks.push({side});
const models=['sedan','taxi','muscle','sedan','van','sport','sedan','taxi','van','muscle','sedan','sport'];
const paints=[0x0caac0,0xeee3bc,0xe66767,0x5f66b0,0x196374,0x82335d,0xdcdbe0,0xa6bc86,0xf19e3b,0x38415d,0x5bc7af,0xed75b1];

export function makeTraffic(T,scene,makeCar,makePerson){
  const traffic=[],walkers=[],claims=new Map(),pending=[];
  let seed=6838,serial=0,initialized=false,clock=0;
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  const pick=arr=>arr[Math.floor(rand()*arr.length)];
  // Beyond a block, replace the detailed coachwork and moving rims with
  // one small vertex-coloured mesh. The original is kept for transfers.
  const distantShapes=new Map();
  let distantMaterial;
  function distantCar(type,color){
    if(!T.BufferGeometry)return null;
    const key=type+color;
    if(!distantMaterial)distantMaterial=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});
    if(!distantShapes.has(key)){
      const points=[],tints=[];
      function panel(a,b,c,d,tint){
        const col=new T.Color(tint).toArray();
        for(const v of [a,b,c,a,c,d]){points.push(...v);tints.push(...col)}
      }
      function box(w,z0,z1,y0,y1,c){
        const corner=(s,y,z)=>[s*w,y,z];
        for(const s of [-1,1]){
          const z=s>0?z1:z0;
          panel(corner(-1,y0,z),corner(1,y0,z),corner(1,y1,z),corner(-1,y1,z),c);
          panel(corner(s,y0,z0),corner(s,y1,z0),corner(s,y1,z1),corner(s,y0,z1),c)
        }
        panel(corner(-1,y1,z0),corner(1,y1,z0),corner(1,y1,z1),corner(-1,y1,z1),c)
      }
      const van=type==='van',sport=type==='sport'||type==='muscle';
      const deck=van?1.12:sport?.83:.9,roof=van?2.07:sport?1.31:1.52;
      const w=van?.938:.75,front=van?-1.68:sport?-.254:-.59,back=van?2.21:sport?.592:.85;
      box(.982,-2.34,2.34,.185,deck,color);
      box(.92,-2.01,2.01,.08,.255,0x17152a);
      for(const z of [-1.424,1.424])box(1.041,z-.313,z+.313,.012,.588,0x1b1b29);
      for(const s of [-1,1]){
        const x=s*.876;
        panel([x*.53,.482,-2.36],[x,.482,-2.36],[x,.661,-2.36],[x*.53,.661,-2.36],0xffebbe);
        panel([x*.46,.507,2.36],[x,.507,2.36],[x,.701,2.36],[x*.46,.701,2.36],0xff2343);
        const lo=van?2.295:sport?1.67:1.39,hi=van?-2.16:-1.11;
        panel([s*.872,deck,hi],[s*w,roof,front],[s*w,roof,back],[s*.872,deck,lo],0x283659);
        const f=s===1?lo:hi,g=s===1?back:front;
        panel([-.872,deck,f],[.872,deck,f],[w,roof,g],[-w,roof,g],0x282946)
      }
      box(w,front,back,roof-.045,roof+.037,color);
      if(type==='taxi')box(.291,-.185,.185,roof,roof+.227,0xffdb88);
      if(type==='sport')box(.965,1.95,2.234,.909,1.016,color);
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
      geo.setAttribute('color',new T.Float32BufferAttribute(tints,3));
      geo.computeVertexNormals();distantShapes.set(key,geo)
    }
    const proxy=new T.Mesh(distantShapes.get(key),distantMaterial);
    proxy.visible=false;return proxy
  }
  function detail(c,far){
    if(!c.proxy||c.proxy.visible===far)return;
    for(const piece of c.mesh.children)piece.visible=!far;
    c.proxy.visible=far
  }
  function route(c,x,z,dir,s){
    c.cx=x;c.cz=z;c.dir=dir;c.s=s;c.cross=(x/80+3)*7+z/80+3;
    const valid=t=>{const d=(dir+t+4)%4;return inside(x+DX[d]*STEP,z+DZ[d]*STEP)};
    let t=rand()<.55?0:(rand()<.5?1:-1);
    if(!valid(t))t=valid(0)?0:valid(1)&&(!valid(-1)||rand()<.5)?1:-1;
    c.turn=t;c.radius=ENTRY-LANE*t;c.span=t?HALF*c.radius:ENTRY*2;
  }
  function locate(c){
    const fx=DX[c.dir], fz=DZ[c.dir], rot=c.turn*Math.max(0,c.s)/c.radius;
    const cos=Math.cos(rot),sin=Math.sin(rot);
    const forward=rot?Math.sin(Math.abs(rot))*c.radius:c.s;
    const side=LANE+c.turn*c.radius*(1-cos);
    c.dx=fx*cos-fz*sin;c.dz=fz*cos+fx*sin;
    c.x=c.cx+fx*(forward-ENTRY)-fz*side-c.dz*c.shift;
    c.z=c.cz+fz*(forward-ENTRY)+fx*side+c.dx*c.shift;
    c.a=Math.atan2(-c.dx,-c.dz)-c.skew;
    c.mesh.position.set(c.x,0,c.z);c.mesh.rotation.y=c.a
  }
  function positionCar(c,p,parked,target,opening){
    let best=Infinity,node,progress;
    function consider(path,s){
      const {x,z,dir}=path,fx=DX[dir],fz=DZ[dir];
      const X=x+fx*(s-ENTRY)-fz*LANE,Z=z+fz*(s-ENTRY)+fx*LANE;
      const d=Math.hypot(X-p.x,Z-p.z);
      if(d<(opening?22:88)||d>155||sq(X-246,Z-114)<11**2)return;
      const cost=Math.abs(d-target)+rand()*14;
      if(cost>=best||traffic.some(b=>b!==c&&sq(X-b.x,Z-b.z)<13**2)||parked.some(b=>sq(X-b.x,Z-b.z)<7**2))return;
      best=cost;node=path;progress=s
    }
    if(opening&&c.id<3&&sq(p.x-246,p.z-114)<200){
      const starter=[[240,80,2,-22],[240,160,0,-28],[240,80,1,-20]][c.id];
      consider({x:starter[0],z:starter[1],dir:starter[2]},starter[3]);if(node)best=-1
    }
    for(let k=0;k<strips.length&&best>=3;k++){
      const path=strips[k];
      if(sq(path.x-p.x,path.z-p.z)<224**2)consider(path,-6-rand()*50)
    }
    if(!node)return false;
    route(c,node.x,node.z,node.dir,progress);
    c.shift=c.skew=c.hold=c.pass=c.wait=0;c.offset=0;
    c.v=Math.min(c.cruise,Math.sqrt(Math.max(0,(-c.s+LINE)*7)));
    locate(c);return true
  }
  function spawn(p,parked,opening=false){
    const id=serial++,type=models[id%models.length],color=type==='taxi'?0xffb51a:pick(paints);
    const c={id,type,color,cruise:(type==='van'?7.4:9)+rand()*3.66,mesh:makeCar(T,type,color)};
    const target=opening?32+(id%22)*4.72:99+rand()*38;
    if(!positionCar(c,p,parked,target,opening))return false;
    c.proxy=distantCar(type,color);if(c.proxy)c.mesh.add(c.proxy);
    scene.add(c.mesh);traffic.push(c);return true
  }
  function remove(c){
    const index=traffic.indexOf(c);
    if(index===-1)return;
    traffic.splice(index,1);c.mesh.visible=true;detail(c,false);
    if(c.proxy){c.mesh.remove(c.proxy);c.proxy=null}
    pending.push(clock+3.2+rand()*3)
  }
  function reserve(){
    claims.clear();
    for(const c of traffic){
      if(c.s>LINE+.001){claims.set(c.cross,c);continue}
      if(c.s<-25)continue;
      const phase=wrap(clock+c.cross*2.15,14)-7*(c.dir&1);
      if(phase<0||phase>5.96)continue;
      const first=claims.get(c.cross);
      if(!first||first.s<=LINE+.001&&(first.s<c.s||(first.s===c.s&&first.wait<c.wait)))claims.set(c.cross,c)
    }
  }
  function drive(c,p,inCar,parked,dt,t){
    let wanted=c.cruise;
    const green=claims.get(c.cross)===c,stop=!green&&c.s<=LINE+.001;
    c.wait=c.v<.2?c.wait+dt:0;
    const curveSpeed=c.turn===1?5.84:7.63;
    if(c.turn)wanted=Math.min(wanted,Math.sqrt(curveSpeed**2+7*Math.max(0,-c.s)));
    if(stop)wanted=Math.min(wanted,Math.sqrt(Math.max(0,10*(LINE-c.s))));
    const ahead=(x,z)=>c.dx*(x-c.x)+c.dz*(z-c.z);
    const lateral=(x,z)=>-c.dz*(x-c.x)+c.dx*(z-c.z);
    let maxStep=Infinity, obstruction=null,closest=24;
    for(const other of traffic){
      if(other===c||sq(other.x-c.x,other.z-c.z)>24**2)continue;
      // Keep queues ordered even while a leading vehicle changes its offset.
      const out=(c.dir+c.turn+4)%4;
      let along;
      if(c.cross===other.cross&&c.dir===other.dir){
        along=other.s-c.s;
      }else if(other.dir===out&&c.cx+DX[out]*STEP===other.cx&&c.cz+DZ[out]*STEP===other.cz){
        along=c.span-c.s+other.s+(STEP-ENTRY*2);
      }else{
        along=ahead(other.x,other.z);
        if(Math.abs(lateral(other.x,other.z))>2.31||c.dx*other.dx+c.dz*other.dz<.45)continue;
      }
      if(along<=0)continue;
      const room=Math.max(0,along-5.78);
      wanted=Math.min(wanted,Math.sqrt(other.v*other.v+room*8),other.v+room*1.32);
      maxStep=Math.min(maxStep,room)
    }
    // Slow down normally for the player, then cautiously skirt a stationary obstacle.
    let passing=false;
    function check(o,isPlayer){
      let along=ahead(o.x,o.z),side=lateral(o.x,o.z);
      if(c.turn){
        // Project onto the curved lane as well as its two straight approaches.
        const x=o.x-c.cx,z=o.z-c.cz,t=c.turn;
        const f=x*DX[c.dir]+z*DZ[c.dir]+ENTRY;
        const r=ENTRY-t*(-x*DZ[c.dir]+z*DX[c.dir]);
        if(f>0&&r>0){
          along=c.radius*Math.atan2(f,r)-c.s;
          side=t*(c.radius-Math.hypot(f,r))-c.shift
        }else if(f>0){
          along=c.span-r-c.s;
          side=t*(c.radius-f)-c.shift
        }else if(c.s>0)return
      }
      const gap=isPlayer&&!inCar?3.64:5.81;
      const width=gap<4?1.49:2.52;
      if(c.pass>0&&along>-5&&along<18&&Math.abs(side+c.shift)<width)passing=true;
      if(along<0||along>=closest||Math.abs(side)>width)return;
      const forward=isPlayer&&inCar?-(c.dx*Math.sin(p.a)+c.dz*Math.cos(p.a))*p.v:0;
      closest=along;obstruction={side,gap,isPlayer,forward}
    }
    if(sq(p.x-c.x,p.z-c.z)<24**2)check(p,true);
    for(const car of parked)if(sq(car.x-c.x,car.z-c.z)<24**2)check(car,false);
    if(obstruction){
      const {side,gap,isPlayer,forward}=obstruction;
      const room=Math.max(0,closest-gap);
      wanted=Math.min(wanted,Math.sqrt(Math.max(0,forward)**2+room*10));
      maxStep=Math.min(maxStep,room);
      if(Math.abs(forward)<1.6||forward<0)c.hold+=dt;
      if(c.pass<=0&&(!isPlayer||forward<-1.6||c.hold>(inCar?2.15:3.35))||
        c.pass>0&&Math.abs(c.offset-c.shift)<.1&&c.hold>2.7){
        c.offset=side+c.shift>.13?-3.01:3.14;
        c.pass=1.74+Math.min(15,closest)/5;c.hold=0
      }
    }else c.hold=0;
    if(c.pass>0){
      c.pass=Math.max(0,c.pass-dt);
      wanted=Math.min(wanted,5.33);
      if(obstruction||passing)c.pass=Math.max(c.pass,1.55);
    }
    const shiftTarget=c.pass>0?c.offset:0;
    const step=clamp(shiftTarget-c.shift,-2.12*dt,2.12*dt);
    c.shift+=step;
    const yaw=step&&dt>0?Math.atan2(step/dt,Math.max(5,c.v)):0;
    c.skew+=(yaw-c.skew)*Math.min(1,dt*5);
    const prev=c.v;
    c.v+=clamp(wanted-c.v,-6.71*dt,3.68*dt);
    let travel=c.v*dt;
    if(stop)maxStep=Math.min(maxStep,Math.max(0,LINE-c.s));
    if(travel>maxStep){travel=maxStep;c.v=0}
    c.s+=travel;
    if(c.s>=c.span){
      const dir=(c.dir+c.turn+4)%4;
      route(c,c.cx+DX[dir]*STEP,c.cz+DZ[dir]*STEP,dir,c.s-c.span-(STEP-ENTRY*2))
    }
    locate(c);
    const range=sq(p.x-c.x,p.z-c.z);
    c.mesh.visible=range<155**2;
    detail(c,range>(c.proxy?.visible?56:65)**2);
    if(c.mesh.visible&&!c.proxy?.visible)c.mesh.userData.update(t,c.v,c.s>0?-c.turn*.67:-c.skew,c.v<.25||prev-c.v>.01)
  }
  // Foot traffic stays on continuous sidewalks, including four seaside paths.
  function trackPoint(w){
    const edge=w.path.side!==undefined,half=edge?244:26.42;
    const period=half*(edge?4:8);
    w.u=wrap(w.u,period);
    const section=Math.floor(w.u/(half*2)),d=edge?(w.path.side+2*section)%4:(section+1)%4;
    const along=w.u-section*2*half-half;
    const r=edge?(254.39+w.lane)*(section===0?1:-1):half+w.lane;
    w.x=(edge?0:w.path.x)+DX[d]*along+DZ[d]*r;
    w.z=(edge?0:w.path.z)+DZ[d]*along-DX[d]*r;
    w.dir=d
  }
  function placeWalker(w,p,opening){
    let best=1e6;
    const target=opening?12+(w.id%17)*4.31:64+rand()*21;
    for(const path of walks){
      if(path.side===undefined&&sq(path.x-p.x,path.z-p.z)>145**2)continue;
      const beach=path.side!==undefined;
      const options=beach?8:4;
      for(let j=0;j<options;j++){
        const candidate={path,lane:w.lane,u:(beach?61:52.84)*(j+.1+.8*rand())};
        trackPoint(candidate);
        const d=Math.hypot(candidate.x-p.x,candidate.z-p.z);
        if(d>(opening?94:104)||d<(opening?7:58))continue;
        const cost=Math.abs(d-target)+rand()*13;
        if(cost<best&&!walkers.some(b=>b!==w&&sq(candidate.x-b.x,candidate.z-b.z)<5.4**2)){
          best=cost;Object.assign(w,candidate)
        }
      }
    }
    if(best===1e6)return false;
    w.a=Math.atan2(-DX[w.dir]*w.sign,-DZ[w.dir]*w.sign);
    w.flee=0;w.idle=0;w.pause=3+rand()*14;
    return true
  }
  function walk(w,p,inCar,t,dt){
    const range=sq(w.x-p.x,w.z-p.z);
    if(range>108**2)placeWalker(w,p,false);
    if(range<(inCar?9.25:3.24)**2){
      if(w.flee<=0)w.sign=((w.x-p.x)*DX[w.dir]+(w.z-p.z)*DZ[w.dir])>0?1:-1;
      w.flee=1.75;w.idle=0
    }
    if(w.flee>0)w.flee-=dt;
    if(w.idle>0)w.idle-=dt;
    else if((w.pause-=dt)<0&&w.flee<=0){w.idle=.82+rand()*2.4;w.pause=5+rand()*12}
    const speed=w.flee>0?w.speed+3.44:w.idle>0?0:w.speed;
    w.u+=dt*w.sign*speed;trackPoint(w);
    const heading=Math.atan2(-DX[w.dir]*w.sign,-DZ[w.dir]*w.sign);
    w.a+=Math.atan2(Math.sin(heading-w.a),Math.cos(heading-w.a))*Math.min(1,dt*8);
    w.mesh.position.set(w.x,.036,w.z);w.mesh.rotation.y=w.a;
    w.mesh.visible=range<93**2;
    if(w.mesh.visible)w.mesh.userData.update(t+w.id*.187,speed,'walk',0)
  }
  function update(t,dt,p,inCar,parked=[]){
    dt=clamp(dt,0,.1);clock+=dt;
    if(!initialized){
      initialized=true;
      for(let i=0;i<22;i++)if(!spawn(p,parked,true))pending.push(clock+2);
      for(let i=0;i<18;i++){
        const mesh=makePerson(T,i%4<2?'man':'woman',(i>>1)%6);
        for(const part of mesh.children)if(part.isSkinnedMesh&&part.boundingSphere)part.frustumCulled=true;
        const w={id:i,mesh,speed:1.05+rand()*.66,lane:(i%2?.33:-.33),sign:i%2?1:-1};
        if(placeWalker(w,p,true)){walkers.push(w);scene.add(mesh)}
      }
    }
    if(pending.length&&pending[0]<=clock&&spawn(p,parked))pending.shift();
    for(const c of traffic)if(sq(p.x-c.x,p.z-c.z)>157**2)positionCar(c,p,parked,102+rand()*31,false);
    reserve();
    for(const c of traffic)drive(c,p,inCar,parked,dt,t);
    for(const w of walkers)walk(w,p,inCar,t,dt)
  }
  return {traffic,walkers,update,remove}
}
