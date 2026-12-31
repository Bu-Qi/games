// Velvet, a rooftop dance club overlooking the bay.
function velvetWall(T){
  const canvas=document.createElement('canvas');
  canvas.width=3072;canvas.height=768;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  c.translate(1536,0);
  let seed=34254;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  function fill(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function shade(y1,y2,...colors){
    const g=c.createLinearGradient(0,y1,0,y2);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
  }
  function glow(x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'rgba(0,0,0,0)');fill(x-r,y-r,r*2,r*2,g)
  }
  function trace(pts,col,width,solid=false){
    c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);
    if(solid){c.fillStyle=col;c.fill()}
    else{c.strokeStyle=col;c.lineWidth=width;c.stroke()}
  }
  const gold='#faba75',pink='#ff347d',ice='#42e9ff';
  fill(-1536,0,3072,768,shade(0,768,'#130825','#462042','#1b0b25'));
  for(let section=-3;section<=3;section++){
    const center=section*448;
    c.save();c.translate(center,0);
    function arch(d){
      c.beginPath();c.moveTo(-d,768);c.lineTo(-d,450);
      c.bezierCurveTo(-d,450-d*.56,-d*.48,450-d*1.13,0,450-d*1.13);
      c.bezierCurveTo(d*.48,450-d*1.13,d,450-d*.56,d,450);c.lineTo(d,768)
    }
    const col=section%2?ice:pink;
    c.save();arch(202);c.clip();
    // Reflective bay beyond the side windows.
    if(Math.abs(section)===1){
      fill(-212,0,424,728,shade(250,594,'#101130','#272353','#a33671','#ff7464'));
      if(section===-1){glow(-33,538,167,'#ff8b6e');
      c.fillStyle='#ffa974';c.beginPath();c.arc(-33,541,58,0,Math.PI*2);c.fill();
      for(let i=0;i<5;i++)fill(-98,541+i*11,130,2+i,'#e26b77')}
      for(let i=0;i<31;i++){
        const x=rand()*420-210,w=rand()*34+11,y=597-rand()*85-(i%5===0?rand()*93:0);
        fill(x,y,w,620-y,i%3?'#332049':'#211734');
        if(i%4===0)fill(x,y,2,612-y,col);
        for(let j=y+6;j<598;j+=6)for(let k=x+3;k<x+w-2;k+=6)if(rand()<.34)fill(k,j,3,2,rand()>.45?'#ffa776':'#b37293');
      }
      fill(-212,601,424,167,shade(601,732,'#8f2752','#271940','#080f2a'));
      for(let i=0;i<520;i++)fill(rand()*420-210,605+rand()*120,2+rand()*12,rand()*2,rand()>.5?'#ff439a77':'#ffe1a444');
      // Foreshortened palm fronds over the panorama.
      c.save();c.scale(Math.sign(section),1);
      c.fillStyle='#170f2a';c.beginPath();c.moveTo(205,673);c.quadraticCurveTo(133,521,132,408);c.lineTo(140,408);c.quadraticCurveTo(153,512,227,668);c.fill();
      c.translate(135,412);
      for(let i=0;i<10;i++){
        c.save();c.rotate(i*.34-.943);const len=98+rand()*73;
        c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-len*.53,-68,-len,21);c.quadraticCurveTo(-len*.47,-35,0,0);c.fill();c.restore()
      }
      c.restore();
      for(const x of [-94,94])fill(x,6,6,734,'#180e26');
    }else{
      fill(-220,0,440,768,shade(220,743,'#160b29','#631336','#370b33'));
      for(let i=-210;i<210;i+=23){
        const g=c.createLinearGradient(i,0,i+23,0);
        g.addColorStop(0,'#ce244024');g.addColorStop(.69,'#27072e87');g.addColorStop(1,'#18002079');
        fill(i,0,23,768,g)
      }
      glow(0,411,219,'#af1a4e');
      if(section){
        c.save();c.translate(0,476);c.rotate(-.285);
        c.beginPath();c.moveTo(-122,0);c.bezierCurveTo(-68,-23,-51,-86,-4,-53);c.bezierCurveTo(32,-84,80,-15,122,-2);
        c.bezierCurveTo(50,24,25,73,-31,48);c.quadraticCurveTo(-69,32,-122,0);
        c.bezierCurveTo(-70,10,-44,-25,-20,-15);c.bezierCurveTo(10,-3,15,-24,45,-11);c.quadraticCurveTo(92,-3,122,-2);
        c.shadowColor='#ff2064';
        for(const [w,col] of [[12,'#ff2864'],[5,'#ffacb7'],[2,'#fff6ed']]){c.shadowBlur=w*1.9;c.lineWidth=w;c.strokeStyle=col;c.stroke()}
        c.restore()
      }
    }
    c.restore();
    for(const [d,color,w] of [[216,'#68333b',5],[210,gold,2],[201,col,4],[191,'#ffc888',2]]){
      c.shadowColor=col;c.shadowBlur=10;arch(d);c.strokeStyle=color;c.lineWidth=w;c.stroke();c.shadowBlur=0;
    }
    for(const s of [-1,1])for(let i=0;i<5;i++){
      c.beginPath();c.moveTo(s*224,464);c.quadraticCurveTo(s*(220-i*6),273,s*(156-i*32),218-i*13);
      c.strokeStyle=i%2?'#98554b':gold;c.lineWidth=2;c.stroke()
    }
    c.restore()
  }
  // Backlit brass lettering.
  c.save();c.translate(0,466);
  for(const s of [-1,1])for(let j=0;j<3;j++)trace([[s*(75+j*12),48-4*j],[s*(139+8*j),48-4*j]],gold,1.6);
  c.lineJoin='round';c.textAlign='center';c.textBaseline='middle';
  c.font='italic 900 79px sans-serif';c.shadowColor='#ff0a50';
  c.scale(.96,1.17);
  for(const [blur,color,width] of [[49,'#ff005f',9],[23,'#ff0c74',5],[11,'#ff6297',3],[3,'#ffe9ce',1.6]]){
    c.shadowBlur=blur;c.lineWidth=width;c.strokeStyle=color;c.strokeText('VELVET',0,-15,372)
  }
  c.fillStyle='#ff347e';c.fillText('VELVET',0,-15,372);
  c.shadowBlur=0;c.font='bold 12px sans-serif';c.fillStyle='#ffe0af';c.fillText('S O C I A L   C L U B',0,39);c.restore();
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return map
}

const vert=`
varying vec2 vUv;
void main(){
  vUv=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`;
const floorFrag=`
uniform float t, hit;
varying vec2 vUv;
void main(){
  vec2 p=(vUv-.5)*vec2(24.,14.);
  vec2 tile=p*1.67;
  vec2 id=floor(tile), uv=abs(fract(tile)-.5);
  float edge=max(uv.x,uv.y);
  float rim=smoothstep(.42,.482,edge);
  float gap=smoothstep(.478,.504,edge);
  float ring=length(id+.5);
  float glitter=.5+.5*sin(dot(id,vec2(25.21,8.55))+t*3.);
  float pulse=.5+.5*cos(ring*1.24-t*5.2);
  float hue=.5+.5*sin(t*.75+id.x*.84+.34*id.y);
  vec3 c=mix(vec3(.012,.37,.63),vec3(.84,.021,.21),smoothstep(.27,.7,hue));
  float bright=.08+glitter*glitter*.33+pulse*pulse*.20+hit*.35;
  vec3 rgb=vec3(.025,.006,.06)+c*(bright+.28*rim)*(1.-gap);
  rgb*=1.-.79*smoothstep(2.2,4.,length(p*vec2(1.,.85)));
  float jitter=sin(119.*p.y+17.*p.x)*.031;
  rgb+=vec3(.36,.014,.083)*exp(-abs(p.x+jitter)*1.8)*(.58+hit);
  rgb+=vec3(.012,.16,.25)*exp(-abs(abs(p.x+jitter)-2.7)*3.);
  gl_FragColor=vec4(rgb*.79,.826);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const ballFrag=`
varying vec2 vUv;
uniform float t,hit;
void main(){
  vec2 cell=vUv*vec2(40.,20.);
  vec2 q=floor(cell)/vec2(40.,20.);
  vec2 g=abs(fract(cell)-.5);
  float seam=1.-smoothstep(.418,.484,max(g.x,g.y));
  float k=sin(dot(q,vec2(371.44,55.6)));
  float a=cos(6.283*q.x+t*.75+q.y*1.7+.18*k);
  float shine=pow(max(0.,cos(6.283*q.y+t*1.3+q.x*18.+k*.6)),12.);
  vec3 color=mix(vec3(.014,.015,.075),vec3(.05,.77,.87),pow(.5+.5*a,8.));
  color+=pow(.5-.5*a,4.)*vec3(.9,.025,.29)+shine*(.58+hit)*vec3(1.,.83,.77);
  gl_FragColor=vec4(color*seam+vec3(.045,.008,.037),1.);
  #include <colorspace_fragment>
}`;

export function makeClub(T,makePerson){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(44,1,.055,38);
  scene.background=new T.Color(0x180e2e);scene.fog=new T.FogExp2(0x3a103f,.042);
  const time={value:0}, hit={value:0};
  const shader=(frag)=>new T.ShaderMaterial({uniforms:{t:time,hit},vertexShader:vert,fragmentShader:frag});
  const add=(obj,x=0,y=0,z=0)=>{obj.position.set(x,y,z);scene.add(obj);return obj};
  const mesh=(g,m,x,y,z)=>add(new T.Mesh(g,m),x,y,z);
  const mat=(col)=>new T.MeshBasicMaterial({color:col});
  const floor=mesh(new T.PlaneGeometry(24,14),shader(floorFrag),0,0,0);floor.rotation.x=-Math.PI/2;
  floor.material.transparent=true;floor.renderOrder=-10;
  mesh(new T.PlaneGeometry(24,6),new T.MeshBasicMaterial({map:velvetWall(T),fog:false}),0,3,-5.15);
  const lamps=[];
  const dot=document.createElement('canvas');dot.width=dot.height=128;
  const ctx=dot.getContext('2d'),rad=ctx.createRadialGradient(64,64,0,64,64,64);
  for(const [p,a] of [[0,.99],[.08,.83],[.22,.33],[.49,.116],[.76,.044],[1,0]])rad.addColorStop(p,'rgba(255,255,255,'+a+')');
  ctx.fillStyle=rad;ctx.fillRect(0,0,128,128);
  const flareMap=new T.CanvasTexture(dot);
  function glint(x,y,z,sz,color){
    const sprite=add(new T.Sprite(new T.SpriteMaterial({color,map:flareMap,depthWrite:false,blending:T.AdditiveBlending,transparent:true})),x,y,z);
    sprite.scale.set(sz,sz,1);lamps.push(sprite);return sprite
  }
  // Lounge furniture and trim share instanced forms.
  const forms=[[],[],[]];
  function shape(kind,x,y,z,w,h,d,color,angle=0){forms[kind].push([x,y,z,w,h,d,color,angle])}
  const golden=0xffaa66,wine=0x821138;
  for(const s of [-1,1]){
    for(let i=0;i<3;i++){
      const x=s*(1.75+3.5*i);
      shape(1,x,1.26,-5,.225,2.52,.225,0x300e2d);
      for(const k of [-1,0,1])shape(1,x+k*.056,1.365,-4.88,.018,2.675,.018,golden);
      for(const y of [.22,.3,2.15,2.38,2.5])shape(1,x,y,-4.982,.284,.056,.284,0xfdaf61);
      shape(1,x,2.22,-4.8,.092,.33,.092,0xffdf94);glint(x,2.216,-4.73,1.17,0xff9b48)
    }
    // Velvet banquettes, scalloped backs, brass pedestals and tiny table lamps.
    for(let n=0;n<3;n++){
      const cx=s*(3.73+1.45*n),z=-1.07-.94*n;
      for(let j=0;j<15;j++){
        const a=j*.154-.56,x=cx+s*.928*Math.cos(a),az=z-.928*Math.sin(a);
        shape(1,x,.526,az,.178,.898+.29*Math.cos(a-.57),.178,j%2?wine:0xae1644);
        shape(1,x,.156,az,.179,.036,.179,golden)
      }
      shape(1,cx,.274,z,1.694,.3,1.694,0x540d2b);
      const tx=cx-s*.482,tz=z+.306;
      shape(1,tx,.33,tz,.073,.64,.073,golden);shape(1,tx,.632,tz,.775,.048,.775,0xf48553);
      shape(1,tx,.668,tz,.76,.044,.76,0x54132d);
      shape(1,tx,.781,tz,.019,.22,.019,golden);shape(2,tx,.922,tz,.163,.134,.163,0xffcf81);
      glint(tx,.927,tz+.068,.84,0xffa14d)
    }
    for(const z of [-4.41,-4.21,-4.01])shape(0,s*4,.13,z,8,.047,.091,z===-4.21?golden:0xff2680)
  }
  // A striped riser and equaliser front for the back bar.
  shape(0,0,.517,-4.194,3.61,1.034,.84,0x21132f);
  for(let i=0;i<43;i++){
    const h=.149+.486*(.5+.5*Math.sin(i*.47)*Math.sin(i*2.326));
    shape(0,(i-21)*.079,.281+h*.5,-3.749,.053,h,.038,i%5?0xf72871:0xff824f)
  }
  for(const h of [.169,.988,1.051])shape(0,0,h,-3.74,3.725,.032,.095,h<1?0xff327b:golden);
  for(const [i,items] of forms.entries()){
    const g=i===0?new T.BoxGeometry(1,1,1):new T.CylinderGeometry(i===2?.307:.5,.5,1,14);
    const inst=new T.InstancedMesh(g,mat(0xffffff),items.length);
    const temp=new T.Object3D();
    items.forEach(([x,y,z,w,h,d,col,angle],idx)=>{
      temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.rotation.y=angle;temp.updateMatrix();
      inst.setMatrixAt(idx,temp.matrix);inst.setColorAt(idx,new T.Color(col))
    });scene.add(inst)
  }
  const ball=mesh(new T.SphereGeometry(.526,40,24),shader(ballFrag),-2.61,2.205,-2.57);
  mesh(new T.CylinderGeometry(.011,.011,2.1,8),mat(0x9a527d),-2.61,3.58,-2.57);
  glint(-2.83,2.392,-2.079,.666,0xff8fdb);glint(-2.25,2.014,-2.189,.42,0x94f7ff);
  const beams=[];
  const coneGeo=new T.CylinderGeometry(.051,.922,1,24,1,true).translate(0,-.5,0);
  for(const s of [-1,1])for(let j=0;j<4;j++){
    const color=(s>0)===(j%2===0)?0xfe2179:0x27ccff;
    const effect=new T.ShaderMaterial({
      uniforms:{light:{value:new T.Color(color)},hit},
      vertexShader:vert,
      fragmentShader:`
        uniform vec3 light;
        varying vec2 vUv;
        uniform float hit;
        void main(){
          float strength=.017+.28*pow(vUv.y,2.);
          gl_FragColor=vec4(light,strength*(1.+hit*.36));
          #include <colorspace_fragment>
        }`,
      transparent:true,depthWrite:false,blending:T.AdditiveBlending
    });
    const lamp=mesh(coneGeo,effect,s*(2.407+.795*j),3.214,-2.453-.314*j);
    glint(lamp.position.x,lamp.position.y,lamp.position.z,.797,color);
    beams.push({lamp,s,j})
  }
  // Flecks cast by the rotating mirror ball.
  const stars=[];
  for(let i=0;i<248;i++)stars.push(7.42*Math.cos(i*2.174),.019+(i*13.79%3.244),Math.sin(i*45.1)*1.82-2.235);
  const motes=new T.BufferGeometry();motes.setAttribute('position',new T.Float32BufferAttribute(stars,3));
  const dust=add(new T.Points(motes,new T.PointsMaterial({color:0xffc58d,size:.043,transparent:true,depthWrite:false,opacity:.77,blending:T.AdditiveBlending,map:flareMap})));
  // Soft warm key light, opposite hot pink / cyan edge lights.
  scene.add(new T.HemisphereLight(0xffc9e9,0xeb73bd,0.89));
  const main=add(new T.DirectionalLight(0xffd8bb,2.53),.72,3.21,5.9);
  const edgeA=add(new T.DirectionalLight(0xff1666,4.4),3,1,-3.34);
  const edgeB=add(new T.DirectionalLight(0x10dfff,3.76),-3,1.13,-3.28);
  const performers=[];
  function dance(kind,variant,x,z,a,offset){
    const actor=add(makePerson(T,kind,variant),x,0,z);
    if(kind==='hero'||kind==='host'){
      // Use the live skeleton to mirror both figures in the polished LED panels.
      const body=actor.children.find(o=>o.isSkinnedMesh);
      if(body){
        const reflection=new T.SkinnedMesh(body.geometry,body.material);
        reflection.bind(body.skeleton,body.bindMatrix);reflection.bindMode='detached';
        reflection.scale.y=-1;reflection.frustumCulled=false;scene.add(reflection);
      }
    }
    actor.rotation.y=a;performers.push({actor,x,z,a,offset});
    return actor
  }
  dance('hero',0,-.589,.022,-2.469,0);
  dance('host',0,.589,.022,2.455,.486);
  for(const s of [-1,1]){
    dance('woman',s>0?1:4,s*2.069,-2.588,s*2.48,s*.524);
    dance('man',s>0?0:3,s*2.836,-2.326,s*1.27,s*.255);
    dance('woman',s>0?5:2,s*4.956,-3.694,s*2.241,s*.866)
  }
  const vertical=new T.Vector3(0,-1,0),direction=new T.Vector3();
  function update(t=0,aspect=1,h=0){
    const pulse=Math.min(1,Math.max(0,h)),beat=5.2*t;
    time.value=t;hit.value=pulse;
    camera.aspect=aspect;
    const push=.5-.5*Math.cos(t*.674);
    const distance=Math.max(3.88-.82*push,2.95/aspect);
    const orbit=Math.sin(t*.674)*.20*Math.min(1,aspect);
    camera.position.set(distance*Math.sin(orbit),1.475+.047*Math.sin(t*.72),distance*Math.cos(orbit)-.059*pulse);
    camera.fov=44-.59*pulse;
    camera.lookAt(0,.723+.23*push-.036*(distance-3.88),0);camera.updateProjectionMatrix();
    performers.forEach(({actor,x,z,a,offset})=>{
      const u=t+offset;
      actor.userData.update(u,0,'dance',0);
      actor.rotation.y=a+.21*Math.sin(u*2.6);
      actor.position.x=x+.033*Math.sin(u*5.2);
      actor.position.z=z+.057*Math.sin(u*2.6)
    });
    ball.rotation.y=t*.51;dust.rotation.y=.21*Math.sin(t*.62);dust.position.y=.172*Math.cos(t*.45);
    dust.material.opacity=.65+.35*pulse;
    main.intensity=2.19+pulse*.74;
    edgeA.intensity=4.24+1.38*Math.sin(beat*.5)+1.41*pulse;
    edgeB.intensity=3.67-1.25*Math.sin(beat*.5)+1.3*pulse;
    for(let i=0;i<lamps.length;i++)lamps[i].material.opacity=.807+.12*Math.sin(beat+i*3)+.33*pulse;
    for(const {lamp,s,j} of beams){
      direction.set(s*(1.76+.38*j+1.474*Math.sin(t*.924+j*1.74+s)),0,-2.186+1.68*Math.sin(t*.685+j*3.26+s)).sub(lamp.position);
      lamp.scale.y=direction.length();lamp.quaternion.setFromUnitVectors(vertical,direction.normalize())
    }
  }
  update();return {scene,camera,update}
}
