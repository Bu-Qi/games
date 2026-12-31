import {makeHair} from './hair.js?v=3';
// Measurements in mm in the skeleton's bind pose. Each section gives
// height, jaw/skull radius, facial plane, ear plane and occipital depth.
const sections=[
 [1551,2,80,-79,-78],[1554,17,91,-74,-65],[1561,30,96,-60,-42],
 [1571,42,95,-45,-22],[1584,53,92,-28,5],[1598,61,94,-12,36],
 [1613,65,96,-3,61],[1626,67,95,2,76],[1640,71,94,4,91],
 [1654,74,94,5,101],[1674,74,94,6,111],[1693,76,98,7,116],
 [1713,80,98,9,117],[1733,82,95,9,114],[1754,78,88,9,107],
 [1775,68,75,9,94],[1794,55,60,9,79],[1809,39,40,9,59],
 [1819,20,18,9,35],[1823,.1,-9,9,9.1]];
const {exp,abs,pow,sin,cos,PI,min,max}=Math;
const smooth=t=>{t=max(0,min(1,t));return t*t*(3-2*t)};
function section(y){
  let i=1;while(i<sections.length-1&&sections[i][0]<y)i++;
  const a=sections[max(0,i-2)],b=sections[i-1],c=sections[i],d=sections[min(sections.length-1,i+1)];
  const h=c[0]-b[0],t=(y-b[0])/h;
  return b.map((n,j)=>n+(c[j]-n)*smooth(t)+h*t*(1-t)*((1-t)*(c[j]-a[j])/(c[0]-a[0])-t*(d[j]-n)/(d[0]-b[0])));
}
const atlases=new WeakMap();
function load(T){
  if(atlases.has(T))return atlases.get(T);
  const loader=new T.TextureLoader(),promises=[];
  function texture(file){
    let done;
    promises.push(new Promise(resolve=>done=resolve));
    const map=loader.load(new URL(file,import.meta.url).href,()=>done(true),undefined,()=>done(false));
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
  }
  const r={open:texture('complexion.webp'),closed:texture('blink.webp'),geos:new Map(),ready:Promise.all(promises)};
  atlases.set(T,r);return r;
}
export function facesReady(T){return load(T).ready}
function sculpt(T,type){
  const female=type===1,heavy=type===2;
  const [cx,cy,scale,chin]=[[266,399,3.03,764],[778,400,3.01,752],[1287,372,3.19,761]][type];
  const p=[],uv=[],index=[],weights=[],morph=[];
  const rings=heavy?69:102,side=heavy?38:56,rear=heavy?16:24,n=side*2+rear;
  for(let row=0;row<=rings;row++){
    const t=row/rings,y=t<.72?1551+t*222:1551+.72*222+(t-.72)*400;
    let [,w,depth,edge,back]=section(y);
    if(female){
      w*=.94-.088*(1-smooth((y-1570)/75));depth-=2;back-=3;
    }else if(heavy)w*=1+.066*(1-smooth((y-1610)/80));
    for(let k=0;k<n;k++){
      const a=(k<2*side?k/side-1:1+2*(k-2*side)/rear)*PI/2,co=cos(a),sn=sin(a);
      const x=w*sn,X=abs(x),G=(ix,iy,sx,sy)=>exp(-(((X-ix)/sx)**2+((y-iy)/sy)**2));
      let z=edge+(co<0?(edge-back)*co:-(edge+depth)*pow(co,.71));
      let lid=0,mouth=0;
      if(co>0){
        const nose=(female?.87:1)*(6*G(0,1672,10,23)+13*G(0,1651,9,22)+16.8*G(0,1637,10,10)
          +7*G(0,1630,4.7,8)+10*G(11.5,1633,6.7,6.1)-3*G(9,1629,4,2.8));
        const orbit=-7.6*G(32,1674,23,13)+5.7*G(32,1674,13,7)
          +5.5*G(31,1691,29,9)-2.4*G(54,1680,8,10)+1.8*G(33,1666,17,2.7);
        const cheeks=6.6*G(44,1650,23,17)-3.4*G(49,1615,15,18)
          +2*G(22,1624,10,16)+1.75*G(7,1619,4,9);
        const line=1602+(female?2:1)*G(23,1602,9,10)-G(0,1602,5,10);
        const lips=3*G(0,1602,31,17)+5.3*G(6,line+4,15,3.6)+6*G(0,line-4.5,18,4.7)
          -1.6*G(0,line,21,1.25)-1.8*G(0,1588,17,4)+3*G(0,1569,26,10);
        z-=smooth(co/.42)*(orbit+nose+cheeks+lips);
        lid=G(32,1675,23,13);mouth=G(22,1603,13,13);
      }
      const u=cx-Math.sign(x)*scale*(X-max(0,X-48)**2*.015);
      const v=cy+(1674-y)*(y>1674?2.93:(chin-cy)/122);
      const blend=smooth((co-.07)/.38)*smooth((1762-y)/27)*smooth((y-1551)/7);
      p.push(x*.001,y*.001,z*.001);
      morph.push(Math.sign(x)*mouth*.0016,mouth*.0034,-mouth*.001);
      uv.push(u/1536,1-v/1024);weights.push(blend,min(1,lid*3));
      if(row>0){
        const i=n*(row-1)+k,j=n*(row-1)+(k+1)%n;
        index.push(i,i+n,j,j,i+n,j+n);
      }
    }
  }
  const g=new T.BufferGeometry(),attr=(ar,s)=>new T.Float32BufferAttribute(ar,s);
  g.setAttribute('position',attr(p,3));g.setAttribute('uv',attr(uv,2));g.setAttribute('zone',attr(weights,2));
  g.setIndex(index);g.computeVertexNormals();g.morphTargetsRelative=true;g.morphAttributes.position=[attr(morph,3)];
  return g
}
function skinMaterial(T,atlas,tint,blink){
  const mat=new T.MeshPhongMaterial({map:atlas.open,shininess:24,specular:0x231a19});
  mat.onBeforeCompile=shader=>{
    shader.uniforms.uBlink=blink;shader.uniforms.uLids={value:atlas.closed};shader.uniforms.uSkin={value:new T.Color(tint)};
    shader.vertexShader='attribute vec2 zone; varying vec2 vZone;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vZone = zone;');
    shader.fragmentShader='varying vec2 vZone; uniform float uBlink; uniform sampler2D uLids; uniform vec3 uSkin;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        vec3 albedo=texture2D(map,vMapUv).rgb;
        if(uBlink>0.002) albedo=mix(albedo,texture2D(uLids,vMapUv).rgb,uBlink*vZone.y);
        diffuseColor.rgb *= mix(uSkin,albedo,vZone.x);`)
      .replace('#include <opaque_fragment>',`
        float grazing=pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        outgoingLight+=diffuseColor.rgb*(vec3(.16,.132,.11)+grazing*vec3(.31,.15,.10));
        #include <opaque_fragment>`);
  };
  return mat;
}
export function makePortrait(T,kind='hero',variant=0){
  const female=kind==='host',rival=kind==='rival',type=female?1:rival?2:0;
  const group=new T.Group(),atlas=load(T),blink={value:0},v=variant%3;
  const tint=female?0xe1a282:rival?[0xb57453,0xd89b76,0x89553d][v]:0xbf8060;
  if(!atlas.geos.has(type))atlas.geos.set(type,sculpt(T,type));
  const face=new T.Mesh(atlas.geos.get(type),skinMaterial(T,atlas,tint,blink));
  if(rival){face.material.color.set([0xffffff,0xfff1d7,0xba9b8c][v]);face.scale.x=[1,.969,1.043][v]}
  group.add(face,makeHair(T,kind,variant));
  const skin=new T.MeshPhongMaterial({color:tint,shininess:12,specular:0x331818});
  const shell=new T.MeshPhongMaterial({color:tint,shininess:9});shell.color.multiplyScalar(.53);
  const gold=new T.MeshPhongMaterial({color:0xffcf73,specular:0xffedca,shininess:38,emissive:0x6b3d0b});
  function detail(shape,mat,x,y,z,w,h,d,angle){
    const mesh=new T.Mesh(shape,mat);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.rotation.y=angle;group.add(mesh);return mesh
  }
  if(!atlas.sphere){atlas.sphere=new T.SphereGeometry(1,14,10);atlas.helix=new T.TorusGeometry(1,.25,7,20);atlas.ring=new T.TorusGeometry(.018,.0014,9,38)}
  for(const s of [-1,1]){
    const x=s*(female?.074:.079),a=s*.96;
    detail(atlas.sphere,skin,x,1.663,.002,.016,.031,.009,a);
    detail(atlas.sphere,shell,x+s*.007,1.663,-.002,.01,.018,.004,a);
    detail(atlas.helix,skin,x+s*.006,1.667,0,.012,.022,.012,a);
    detail(atlas.sphere,skin,x+s*.004,1.657,-.009,.005,.01,.005,a);
    if(female||(!rival&&s===1)){
      detail(atlas.sphere,gold,x+s*.006,1.639,-.004,.0037,.0037,.0037,a);
      if(female)detail(atlas.ring,gold,x+s*.01,1.621,-.004,1,1.1,1,a*.68)
    }
  }
  group.userData.update=(time,closed,smile)=>{
    const phase=(time+variant*.395+(female?1.76:0))%4.71;
    blink.value=closed??max(exp(-(((phase-1.4)/.063)**2)),exp(-(((phase-4.15)/.072)**2)));
    face.morphTargetInfluences[0]=smile??(rival?0:.14+.12*sin(time*1.84+type));
  };
  group.userData.release=()=>{face.material.dispose();skin.dispose();shell.dispose();gold.dispose()};
  return group;
}
