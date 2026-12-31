import {makeHair} from './hair.js?v=4';
import {makeEars,earReady} from './ears.js?v=4';
// Measurements in mm in the skeleton's bind pose. Each section gives
// height, jaw/skull radius, facial plane, ear plane and occipital depth.
const sections=[
 [1551,2,79,-78,-77],[1554,17,89,-69,-59],[1561,31,96,-56,-37],
 [1571,43,96,-41,-8],[1584,54,94,-19,24],[1598,62,96,-6,52],
 [1613,66,98,-1,64],[1626,69,98,2,78],[1640,72,95,4,91],
 [1654,74,94,5,101],[1674,74,94,6,111],[1693,76,99,7,116],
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
  // Side and front projections are lit together, so the texture follows
  // the surface through a turn instead of crossfading with the camera.
  const r={open:texture('faces.webp'),closed:texture('lids.webp'),profile:texture('temples.webp'),
    fighter:texture('complexion.webp'),guard:texture('blink.webp'),geos:new Map()};
  promises.push(earReady(T));r.ready=Promise.all(promises);
  atlases.set(T,r);return r;
}
export function facesReady(T){return load(T).ready}
// Corresponding vertical landmarks in the three projections. The first
// pair are the two frontal scans, followed by the two temple scans.
const marks=[
 [1551,890,889,864,856],[1566,833,833,806,805],[1589,751,771,735,741],
 [1602,699,719,681,690],[1612,655,679,645,653],[1625,604,633,593,607],
 [1636,556,583,551,566],[1652,485,514,479,509],[1674,381,414,381,406],
 [1690,315,335,315,321],[1720,195,206,192,207],[1756,64,74,56,73],
 [1823,0,0,0,0]
];
function landmark(y,id){
  let j=1;while(j<marks.length-1&&marks[j][0]<y)j++;
  const a=marks[j-1],b=marks[j];return a[id]+(b[id]-a[id])*(y-a[0])/(b[0]-a[0])
}
function sculpt(T,type){
  const female=type===1,heavy=type===2;
  const p=[],uv=[],index=[],zones=[],sideUV=[],morph=[],eyes=[],brows=[],glints=[];
  const rings=heavy?74:119,side=heavy?38:60,rear=heavy?16:24,n=side*2+rear;
  for(let row=0;row<=rings;row++){
    const t=row/rings,y=t<.73?1551+t*218:1551+.73*218+(t-.73)*(272-.73*218)/.27;
    let [,w,depth,edge,back]=section(y);
    if(!heavy)depth-=1.45*exp(-(((y-1572)/15)**2));
    if(female){
      w*=.958-.107*(1-smooth((y-1565)/79));depth-=2.28;back-=3;
    }else if(heavy)w*=1+.059*(1-smooth((y-1610)/80));
    const center=female?1152+7*smooth((1675-y)/60):heavy?1287:413+11*smooth((1675-y)/56);
    const scale=female?3.98:heavy?3.19:4.1;
    const sideY=landmark(y,female?4:3);
    const frontY=heavy?372+(1674-y)*(y>1674?2.93:3.16):landmark(y,female?2:1);
    for(let k=0;k<n;k++){
      const a=(k<2*side?k/side-1:1+2*(k-2*side)/rear)*PI/2,co=cos(a),sn=sin(a);
      const x=w*sn,X=abs(x),G=(ix,iy,sx,sy)=>exp(-(((X-ix)/sx)**2+((y-iy)/sy)**2));
      // Squarer mandibular angle below the cheekbones and a soft transition
      // at the angle of the jaw. Keep the profile continuous into the neck.
      let z=edge+(co<0?(edge-back)*co:-(edge+depth)*pow(co,.71+.1*smooth((1625-y)/45)));
      let lid=0,mouth=0,cornea=0,ridge=0;
      if(co>0){
        const width=female?.91:1;
        const nose=(female?.81:.94)*(4.4*G(0,1675,10,18)+10.8*G(0,1653,11.25*width,22)
          +13.6*G(0,1636,12.4*width,11.8)+4.7*G(0,1632,6.8,6.7)
          +8.05*G(12*width,1633,7.2,6.8)-2*G(9,1629,3.9,2.6));
        const arch=(female?2.7:4.2)*G(30,1691,24,10);
        const orbit=-6.9*G(33,1675,24,12)+5.1*G(32,1674,13.4,6.2)
          +arch-3.8*G(55,1680,9,14)+1.7*G(32,1667,17,3.7)-1.1*G(33,1680,14,1.8);
        const cheeks=(female?7.1:6.2)*G(44,1650,26,18)-(female?1.2:2.9)*G(49,1616,19,16)
          +2.5*G(24,1622,12,16)+1.25*G(6,1618,4,8)+2*G(0,1622,18,10);
        const line=1602+(female?3:1.5)*G(25,1602,10,12)-.85*G(0,1602,4,10);
        const lips=3.28*G(0,1602,30,17.6)+3.54*G(5.4,line+4.3,16.8,5)+3.8*G(0,line-5.3,18.5,5.6)
          -1.02*G(0,line,20,1.4)-.8*G(0,1589,18,4)+1.9*G(0,1570,25,10);
        z-=smooth(co/.5)*(orbit+nose+cheeks+lips);
        lid=G(32,1674,24,12);mouth=G(25,1603,14,14);
        cornea=G(32,1674,6.65,4.93);
        ridge=G(10,1637,14,10)+.4*G(15,1602,15,9);
      }
      const mappedX=X-max(0,X-50)**2*(heavy?.022:.0056);
      const u=center-Math.sign(x)*scale*mappedX;
      const shape=(1-smooth((y-1638)/40))*.113;
      const front=heavy?smooth((co-.295-.82*shape)/.345):smooth((co-.27-shape)/.32);
      const high=smooth((y-1610)/42);
      const temple=heavy?max(314-110*(1-high),min(517,552+z*4.38)):female?max(1046-95*(1-high),min(1270,1308+z*4.03)):
        max(314-112*(1-high),min(524,560+z*4.26));
      const lateral=smooth((co+.155)/.305)*smooth((y-1555)/20)*smooth((1761-y)/24);
      const contact=Math.exp(-(((z+3)/17)**2+((y-1665)/33)**2))*smooth((X-48)/15);
      const shade=1-.42*contact-.13*smooth((y-1710)/28)-.23*smooth((1575-y)/24)-.17*(1-smooth((y-1567)/42))*smooth((z+88)/57);
      const blend=heavy?smooth((co+.095)/.52)*smooth((1764-y)/32)*smooth((y-1551)/7):
        smooth((co-.04)/.4)*smooth((1757-y)/19)*smooth((y-1551)/6);
      // Flatten the mental region beneath the lips. The bottom edge of the
      // ramus rises into the ear in a curve instead of a ruler-straight seam.
      const underJaw=smooth((1606-y)/47);
      const sweep=underJaw*(-3.85*exp(-(((z+50)/25)**2))+3.7*exp(-(((z+4)/21)**2)));
      p.push(x*.001,(y+sweep)*.001,z*.001);
      const lift=G(33,1691,24,9)*smooth(co/.6);
      brows.push(0,.0018*lift*(x>0?1:.72),-.00044*lift);
      morph.push(Math.sign(x)*mouth*.0023,mouth*.0038,-mouth*.0013);
      eyes.push(0,-.0013*lid,lid*.0016);
      uv.push(u/1536,1-frontY/1024);
      const sideCreep=16*smooth((1610-y)/30)*smooth((z+90)/60);
      sideUV.push(temple/1536,1-(sideY-sideCreep)/1024);
      zones.push(blend,min(1,lid*3.4),front,shade);
      glints.push(cornea,ridge,lateral);
      if(row>0){
        const i=n*(row-1)+k,j=n*(row-1)+(k+1)%n;
        index.push(i,i+n,j,j,i+n,j+n);
      }
    }
  }
  const g=new T.BufferGeometry(),attr=(ar,s)=>new T.Float32BufferAttribute(ar,s);
  g.setAttribute('position',attr(p,3));g.setAttribute('uv',attr(uv,2));
  g.setAttribute('zone',attr(zones,4));g.setAttribute('temple',attr(sideUV,2));g.setAttribute('glint',attr(glints,3));
  g.setIndex(index);g.computeVertexNormals();g.morphTargetsRelative=true;g.morphAttributes.position=[attr(morph,3),attr(eyes,3),attr(brows,3)];
  return g
}
function skinMaterial(T,atlas,tint,blink,rival,gaze){
  const mat=new T.MeshPhongMaterial({map:rival?atlas.fighter:atlas.open,shininess:28,specular:0x201918});
  mat.onBeforeCompile=shader=>{
    shader.uniforms.uTint={value:rival?new T.Vector3(.556,.486,.472):new T.Vector3(1,1,1)};shader.uniforms.uBlink=blink;shader.uniforms.uGaze=gaze;shader.uniforms.uLids={value:rival?atlas.guard:atlas.closed};
    shader.uniforms.uSide={value:atlas.profile};shader.uniforms.uSkin={value:new T.Color(tint)};
    const vary='varying vec4 vZone; varying vec2 vTemple; varying vec3 vGlint;\n';
    shader.vertexShader=vary+'attribute vec4 zone; attribute vec2 temple; attribute vec3 glint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vZone=zone;vTemple=temple;vGlint=glint;');
    shader.fragmentShader=vary+'uniform float uBlink; uniform vec2 uGaze; uniform sampler2D uLids,uSide; uniform vec3 uSkin,uTint;\n'+shader.fragmentShader
      .replace('#include <map_fragment>',`
        float pupil=smoothstep(.10,.62,vGlint.x)*(1.-uBlink);
        vec3 frontAlbedo=texture2D(map,vMapUv+pupil*uGaze).rgb;
        vec3 sideColor=texture2D(uSide,vTemple).rgb*uTint;
        vec2 dx=vec2(.00134,0.0);
        vec2 dy=vec2(0.0,.00196);
        vec3 adjacent=texture2D(map,vMapUv+dy).rgb+texture2D(map,vMapUv-dy).rgb+
          texture2D(map,vMapUv+dx).rgb+texture2D(map,vMapUv-dx).rgb;
        frontAlbedo=max(vec3(.001),frontAlbedo+.38*(frontAlbedo-.25*adjacent)*vZone.y);
        if(uBlink>0.002) frontAlbedo=mix(frontAlbedo,texture2D(uLids,vMapUv).rgb,uBlink*vZone.y);
        vec3 cheek=mix(uSkin,sideColor,vGlint.z);
        vec3 mixed=mix(cheek,frontAlbedo,vZone.z);
        diffuseColor.rgb*=vZone.w*mix(uSkin,mixed,max(vZone.x,vGlint.z*(1.-vZone.z)));
      `)
      .replace('#include <opaque_fragment>',`
        vec3 viewDir=normalize(vViewPosition);
        float grazing=pow(1.0-clamp(dot(normal,viewDir),0.,1.),3.);
        float eye=vGlint.x*(1.-uBlink);
        vec3 h=normalize(viewDir+vec3(.39,.51,.76));
        float surface=pow(max(0.,dot(normal,h)),48.);
        outgoingLight+=diffuseColor.rgb*(vec3(.153,.142,.128)+grazing*vec3(.245,.126,.091));
        outgoingLight+=vec3(.064,.050,.041)*surface*(.20+.56*vGlint.y+1.08*eye);
        float keyReflex=pow(max(0.,dot(normal,normalize(viewDir+vec3(.38,.45,.94)))),312.);
        outgoingLight+=keyReflex*eye*vec3(.19,.205,.22);
        #include <opaque_fragment>`);
  };
  return mat;
}
export function makePortrait(T,kind='hero',variant=0){
  const female=kind==='host',rival=kind==='rival',type=female?1:rival?2:0;
  const group=new T.Group(),atlas=load(T),blink={value:0},v=variant%3;
  const tint=female?0xe6b394:rival?[0x9f694f,0xb68163,0x935c43][v]:0xca926f;
  if(!atlas.geos.has(type))atlas.geos.set(type,sculpt(T,type));
  const gaze={value:new T.Vector2(0,0)};
  const face=new T.Mesh(atlas.geos.get(type),skinMaterial(T,atlas,tint,blink,rival,gaze));
  if(rival){face.material.color.set([0xffffff,0xfff1d7,0xba9b8c][v]);face.scale.x=[1,.969,1.043][v]}
  const ears=makeEars(T,kind,variant,tint);
  group.add(face,makeHair(T,kind,variant),ears);
  group.userData.update=(time,closed,smile)=>{
    const phase=(time+variant*.395+(female?1.76:0))%6.38;
    const lid=t=>smooth(1-abs(t)/(t<0?.087:.128));
    blink.value=closed??max(lid(phase-1.89),lid(phase-5.97));
    // Short saccades separated by sustained fixations. The corneal mask
    // keeps lashes and eyelid contours fixed while the iris shifts.
    const glance=smooth((phase-1.89)/.12)-smooth((phase-3.04)/.092);
    const glanceBack=smooth((phase-4.65)/.11)-smooth((phase-5.94)/.098);
    gaze.value.set((female?-1:1)*(.0023*glance-.00165*glanceBack+.00026*sin(time*3.57)),.00083*glance+.00027*sin(time*2));
    face.morphTargetInfluences[0]=smile??(rival?0:.12+.095*sin(time*1.84+type));
    face.morphTargetInfluences[1]=blink.value;
    face.morphTargetInfluences[2]=(.25+.17*sin(time*.78+type)+.34*glance+.22*glanceBack)*(1-blink.value);
  };
  group.userData.release=()=>{face.material.dispose();ears.userData.release()};
  return group;
}
