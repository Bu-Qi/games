// The pinna is one continuous skin surface, rolled over into a thinner
// posterior shell. Landmarks are in the side-view texture's design grid.
const {sin,cos,exp,min,max,PI,sqrt}=Math;
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>(t=max(0,min(t,1)),t*t*(3-2*t));
const G=t=>exp(-t*t);
const shared=new WeakMap();
function assets(T){
  if(shared.has(T))return shared.get(T);
  const a={live:{value:0},cache:new Map()};let done;
  a.ready=new Promise(resolve=>done=resolve);
  a.map=new T.TextureLoader().load(new URL('ear.webp',import.meta.url).href,
    ()=>{a.live.value=1;done(true)},undefined,()=>done(false));
  a.map.colorSpace=T.SRGBColorSpace;
  a.map.anisotropy=2; shared.set(T,a);
  return a
}
export function earReady(T){return assets(T).ready}

const outline=[
  [8,289,289],[11,255,322],[24,217,359],[52,165,400],[87,111,431],
  [152,66,462],[235,44,473],[291,31,467],[360,22,451],[427,35,429],
  [482,43,404],[535,64,365],[584,65,302],[632,69,251],[678,86,215],
  [704,112,189],[716,134,168],[719,151,151]
];
function profile(y){
  let i=1;
  while(i<outline.length-1&&outline[i][0]<y)i++;
  const a=outline[max(0,i-2)],b=outline[i-1],c=outline[i],d=outline[min(i+1,outline.length-1)];
  const h=c[0]-b[0],t=(y-b[0])/h;
  return [1,2].map(k=>mix(b[k],c[k],smooth(t))
    +h*t*(1-t)*((1-t)*(c[k]-a[k])/(c[0]-a[0])-t*(d[k]-b[k])/(d[0]-b[0])))
}
// The major folds are distances to curves on the sheet. Keeping relief
// separate from baked skin tone lets the silhouette move in grazing light.
const folds=[
 [2.85,27,[[128,180],[146,114],[192,65],[246,40],[304,36],[356,54],[408,109],[437,172],[450,242],[440,305],[414,397],[378,466],[337,510],[281,560]]],
 [-1.65,24,[[181,140],[202,103],[262,72],[323,73],[379,105],[413,165],[426,238],[411,311],[385,390],[346,447],[305,477]]],
 [2.7,39,[[154,480],[201,450],[289,433],[345,403],[379,343],[377,285],[354,220],[319,168],[294,114]]],
 [1.8,19,[[173,183],[220,205],[297,234],[346,265]]],
 [1.35,28,[[171,293],[231,319],[299,366]]],
 [2.9,32,[[78,306],[96,328],[102,369],[87,389]]]
];
function relief(u,v){
  let h=0;
  for(const [amp,r,path] of folds){
    let best=1e6;
    for(let i=1;i<path.length;i++){
      const [x,y]=path[i-1],dx=path[i][0]-x,dy=path[i][1]-y;
      const a=u-x,b=v-y,t=max(0,min(1,(a*dx+b*dy)/(dx*dx+dy*dy)));
      best=min(best,(a-t*dx)**2+(b-t*dy)**2)
    }
    h+=amp*exp(-best/(r*r))
  }
  return h-3.25*G((u-186)/92)*G((v-378)/67)-2*G((u-232)/63)*G((v-266)/43)
}
function earPoint(u,v,front,female,rival,variant){
  const size=female?.939:rival?1.021:1;
  const temple=(female?70:rival?75:74)*(rival?[1,.969,1.043][variant]:1);
  const lobe=smooth((v-451)/231);
  const skull=temple+2.1*smooth((295-v)/263)-4.5*smooth((v-435)/258);
  const root=mix(-2.4+.032*u,2.6+.025*(u-149),lobe)-3.7*G((u-38)/38)*G((v-370)/157);
  const round=sqrt(max(0,1-((v-363.5)/355.5)**2));
  const tip=front*round;
  const cart=front>0?relief(u,v):0;
  const rise=tip>=0?
    (4.12+1.81*lobe)*tip+cart*smooth(tip*2.25)
    :tip*(3.55+1.64*lobe+4.6*G((v-340)/140));
  const stretch=.085+.004*lobe;
  const x=skull+size*(root+rise),y=1664+size*(363.5-v)*.084;
  const z=-2.6+size*((u-254)*stretch-.9*lobe);
  return [x,y,z]
}
function geometry(T,female,rival,variant){
  const pos=[],uv=[],idx=[],zone=[];
  const m=rival?28:40,rows=rival?37:51;
  const stud=[];
  for(const side of [-1,1]){
    const base=pos.length/3;
    for(let j=0;j<=rows;j++){
      const v=363.5-355.5*cos(PI*j/rows),[l,r]=profile(v);
      for(let k=0;k<m;k++){
        const a=2*PI*k/m-PI*.5,front=cos(a);
        const u=mix(l,r,.5+.5*sin(a));
        const [x,y,z]=earPoint(u,v,front,female,rival,variant);
        pos.push(side*x*.001,y*.001,z*.001);
        uv.push(u/507,1-v/760);
        const rim=smooth((front+.18)/.56)*smooth((u-47)/81);
        const ao=mix(.59,1.,smooth((front+.88)/1.11))
          *(1-.10*G((u-78)/79)*G((v-344)/209))*(female?.917:rival?.964:.955);
        zone.push(rim,ao);
        if(j){
          const a=base+(j-1)*m+k,b=base+(j-1)*m+(k+1)%m;
          if(side>0)idx.push(a,b,a+m,b,b+m,a+m);
          else idx.push(a,a+m,b,b,a+m,b+m);
        }
      }
    }
    if(female||(!rival&&side===1)){
      const v=614,u=156,[l,r]=profile(v);
      const [x,y,z]=earPoint(u,v,sqrt(max(0,1-((2*u-l-r)/(r-l))**2)),female,rival,variant);
      stud.push([side,x,y,z]);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setAttribute('earZone',new T.Float32BufferAttribute(zone,2));
  g.setIndex(idx);g.computeVertexNormals();
  if(!stud.length)return [g];
  const p=[],i=[];
  // Pierced gold cabochon and a small suspended pear pendant.
  function jewel(side,x,y,z,rx,ry,rz,pear=0){
    const start=p.length/3,n=14;
    for(let j=0;j<=10;j++){
      const v=cos(PI*j/10),q=sin(PI*j/10)*(1-pear*v);
      for(let k=0;k<n;k++){
        const a=2*PI*k/n;
        p.push(side*(x+rx*q*cos(a))*.001,(y+ry*v)*.001,(z+rz*q*sin(a))*.001);
        if(j){
          const a=start+(j-1)*n+k,b=start+(j-1)*n+(k+1)%n;
          if(side>0)i.push(a,b,a+n,b,b+n,a+n);
          else i.push(a,a+n,b,b,a+n,b+n)
        }
      }
    }
  }
  for(const [s,x,y,z] of stud){
    jewel(s,x+.7,y,z-.7,2.52,2.67,2.52);
    if(female){
      jewel(s,x+1.46,y-6,z-1.52,.63,4.6,.62);
      jewel(s,x+1.51,y-14.7,z-1.61,3.31,6.4,3.31,.54)
    }
  }
  const gold=new T.BufferGeometry();
  gold.setAttribute('position',new T.Float32BufferAttribute(p,3));
  gold.setIndex(i);gold.computeVertexNormals();
  return [g,gold]
}

export function makeEars(T,kind,variant=0,tint=0xca8968){
  const group=new T.Group(),female=kind==='host',rival=kind==='rival',v=Math.abs(variant)%3;
  const db=assets(T),key=female?'host':rival?'r'+v:'hero';
  if(!db.cache.has(key))db.cache.set(key,geometry(T,female,rival,v));
  const [ears,stud]=db.cache.get(key);
  const tone=new T.Color(tint);
  if(rival)tone.multiply(new T.Color([0xffffff,0xfff1d7,0xba9b8c][v]));
  const skin=new T.MeshPhongMaterial({map:db.map,color:tone,specular:0x241310,shininess:24});
  skin.onBeforeCompile=shader=>{
    shader.uniforms.uEar=db.live;
    shader.vertexShader='attribute vec2 earZone; varying vec2 vEar;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vEar=earZone;');
    shader.fragmentShader='varying vec2 vEar; uniform float uEar;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec3 skinRatio=texture2D(map,vMapUv).rgb/vec3(.752,.321,.190);
        diffuseColor.rgb *= vEar.y*mix(vec3(1.),skinRatio,vEar.x*uEar*.75);`)
      .replace('#include <opaque_fragment>',`
        float edge=pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
        outgoingLight+=diffuseColor.rgb*(vec3(.16,.13,.115)+edge*vec3(.30,.147,.11));
        #include <opaque_fragment>`)
  };
  group.add(new T.Mesh(ears,skin));
  let gold;
  if(stud){
    gold=new T.MeshPhongMaterial({color:0xe4a748,emissive:0x44220a,shininess:42,specular:0xffefcd});
    group.add(new T.Mesh(stud,gold))
  }
  group.userData.release=()=>{skin.dispose();gold?.dispose()};
  return group
}
