/* A perspective tabletop, ray-picked glassware, and a planar reflection texture. */
(() => {
'use strict';
const clamp=(n,l,h)=>Math.max(l,Math.min(n,h));
function build({choose,place,peek,notify}){
  const T=window.THREE,cv=document.getElementById('world'),stage=document.getElementById('stage'),labels=document.getElementById('labels');
  const challenge=stage.hasAttribute('data-night');
  let renderer;
  try{
    if(!T||!window.GlassKit)throw new Error('WebGL');
    renderer=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'});
  }catch(e){return fallback({choose,notify},cv,labels)}
  renderer.setClearColor(0,0);renderer.outputColorSpace=T.SRGBColorSpace;
  const world=new T.Scene(), camera=new T.PerspectiveCamera(32,1,.05,120),mirror=camera.clone();
  const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const rad=Math.PI/180,root=new T.Group(),objects=new Map(),flat=new T.Plane(V(0,1,0),0),caster=new T.Raycaster();
  world.add(root);
  const sky=new T.HemisphereLight(0xd2f3ff,0x77889c,1.22);world.add(sky);
  function light(x,y,z,color,intensity){const e=new T.DirectionalLight(color,intensity);e.position.set(x,y,z);world.add(e)}
  light(-6,7,4,0xe5f8ff,1.69);light(6,4,-3,0xffe0b4,1.7);light(1,6,2,0xb5edff,.45);
  // PMREM uses the actual room image, plus simulated vertical edge lights.
  const source=new Image();source.onload=()=>{
    const map=document.createElement('canvas');map.width=1024;map.height=512;
    const ctx=map.getContext('2d');ctx.fillStyle='#223947';ctx.fillRect(0,0,1024,512);
    if(location.protocol!=='file:')ctx.drawImage(source,0,60,1024,342);ctx.fillStyle='#19303c';ctx.fillRect(0,331,1024,181);
    for(const x of [48,250,638,799,954]){
      ctx.fillStyle=x===638?'#ffefcb':'#ecfbff';ctx.fillRect(x,86,18,204);ctx.fillRect(x+24,86,3,204);
    }
    ctx.fillStyle='#d8f7ff';ctx.fillRect(0,25,1024,40);
    const small=document.createElement('canvas');small.width=384;small.height=192;small.getContext('2d').drawImage(map,0,0,384,192);const t=new T.CanvasTexture(small);t.colorSpace=T.SRGBColorSpace;t.mapping=T.EquirectangularReflectionMapping;
    world.environment=t;dirty=true;
  };source.src='free/labroom.webp';
  const fbo=new T.WebGLRenderTarget(520,310,{depthBuffer:true,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
  const uniforms={ref:{value:fbo.texture},proj:{value:new T.Matrix4()},px:{value:new T.Vector2(1/520,1/310)},shift:{value:0}};
  const desk=new T.Mesh(new T.PlaneGeometry(65,65),new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,vertexShader:`
  varying vec3 pos;
  void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
  fragmentShader:`
  uniform sampler2D ref; uniform mat4 proj;uniform vec2 px;uniform float shift; varying vec3 pos;
  float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
  void main(){
   vec2 v=pos.xz;
   vec4 q=proj*vec4(pos,1.);vec2 uv=q.xy/q.w*.5+.5;
   float grain=hash(floor(v*350.))-.5;
   vec2 b=px*(.65+1.2*(1.-uv.y));
   vec3 r=texture2D(ref,uv).rgb*.32;
   r+=.17*(texture2D(ref,uv+vec2(b.x,b.y)).rgb+texture2D(ref,uv-vec2(b.x,b.y)).rgb+texture2D(ref,uv+vec2(b.x,-b.y)).rgb+texture2D(ref,uv-vec2(b.x,-b.y)).rgb);
   vec3 color=vec3(.015,.038,.054);
   float rim=length(v);
   float a=v.x*cos(shift)-v.y*sin(shift);
   float d=v.y*cos(shift)+v.x*sin(shift);
   color+=vec3(.046,.110,.144)*exp(-pow(abs(a+3.7)*.45,2.))*(.76+.24*sin(a*14.));
   color+=vec3(.09,.055,.026)*exp(-pow(abs(a-4.6)*.65,2.));
   color+=vec3(.01,.028,.043)*exp(-pow(abs(d+3.)*.4,2.));
   color*=1.+grain*.15+sin(v.x*80.)*.016;
   color+=r*(.19+.05*grain);
   gl_FragColor=vec4(color,1.-smoothstep(6.6,11.6,rim));
   #include <colorspace_fragment>
  }`}));
  desk.rotation.x=-Math.PI/2;desk.renderOrder=-20;world.add(desk);
  function shade(){
    const map=document.createElement('canvas');map.width=map.height=128;
    const ctx=map.getContext('2d'),gr=ctx.createRadialGradient(64,64,3,64,64,63);
    gr.addColorStop(0,'#000f');gr.addColorStop(.52,'#000a');gr.addColorStop(1,'#0000');
    ctx.fillStyle=gr;ctx.fillRect(0,0,128,128);return new T.CanvasTexture(map)
  }
  const shadowMap=shade(),glowMat=new T.MeshBasicMaterial({color:0x58ffdc,transparent:true,opacity:.9,depthWrite:false,side:T.DoubleSide});
  const ring=new T.Mesh(new T.RingGeometry(.985,1,96),glowMat);ring.rotation.x=-Math.PI/2;ring.renderOrder=-5;
  const halo=new T.Mesh(new T.RingGeometry(.89,.998,96),new T.MeshBasicMaterial({color:0x2aced1,transparent:true,opacity:.14,depthWrite:false,side:T.DoubleSide}));
  halo.rotation.x=-Math.PI/2;halo.renderOrder=-6;world.add(halo,ring);
  const shadowMat=new T.MeshBasicMaterial({map:shadowMap,transparent:true,opacity:.79,depthWrite:false,color:0x07151d});
  const shadowGeo=new T.PlaneGeometry(1,1);
  let selected='',W=1,H=1,sceneH=0,yaw=0,pitch=15*rad,zoom=1,solo=false,target=V(),dist=12,dirty=true,tween=null,anim=null,mark=0;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  function layout(){
    if(!objects.size)return;
    let mobile=matchMedia('(max-width:850px) and (orientation:portrait)').matches,small=H<395;
    document.querySelectorAll("#cam button").forEach(b=>b.classList.toggle("back",solo));
    let list=solo?[objects.get(selected)]:Array.from(objects.values());
    let minX=Infinity,minZ=Infinity,maxX=-Infinity,maxZ=-Infinity,high=0;
    for(const e of list){
      const {x,z}=e.kit.root.position,r=e.kit.radius;
      minX=Math.min(minX,x-r);maxX=Math.max(maxX,x+r);minZ=Math.min(minZ,z-r);maxZ=Math.max(maxZ,z+r);high=Math.max(high,e.kit.height)
    }
    target.set((minX+maxX)/2,high*.48,(minZ+maxZ)/2);
    const top=challenge?12:mobile?(H<490?104:123):small?35:82,bottom=challenge?(list.length>1?57:24):mobile?154:small?76:128;
    const w=Math.max(180,W-(challenge?22:mobile?24:small?152:225)),h=Math.max(challenge?58:125,H-top-bottom);
    let halfWidth=(maxX-minX)*.51,halfDepth=(maxZ-minZ)*.5;
    let fillW=halfWidth*H/w,fillH=(high*.52+halfDepth*Math.max(.22,Math.sin(pitch)*.88))*H/h;
    dist=(Math.max(fillW,fillH)/Math.tan(16*rad)+halfDepth*.60);
    sceneH=H*.5+(top-bottom)*.5;
    dirty=true
  }
  function position(){
    let r=clamp(dist/zoom,3.45,68),d=r*Math.cos(pitch);
    camera.position.set(target.x+Math.sin(yaw)*d,target.y+Math.sin(pitch)*r,target.z+Math.cos(yaw)*d);
    camera.lookAt(target);camera.aspect=W/H;
    camera.setViewOffset(W,H,0,H/2-sceneH,W,H);camera.updateMatrixWorld();
    mirror.copy(camera);mirror.position.y=-camera.position.y;
    mirror.up.set(0,-1,0);mirror.lookAt(target.x,-target.y,target.z);
    mirror.updateMatrixWorld();uniforms.proj.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
    uniforms.shift.value=yaw;
    document.getElementById('room').style.backgroundPosition=(50+Math.sin(yaw)*39)+'% '+(53-Math.sin(pitch)*16)+'%';
    const e=objects.get(selected);if(e){
      const p=e.kit.root.position;
      for(const m of [ring,halo]){m.position.set(p.x,.015,p.z);m.scale.setScalar(e.kit.radius+.16)}
    }
    let bounds=[],compact=!solo&&objects.size>4;
    for(const entry of [...objects.values()].sort((a,b)=>Number(b.id===selected)-Number(a.id===selected))){
      entry.kit.root.visible=entry.shadow.visible=(!solo||entry.id===selected);
      const p=entry.kit.root.position.clone();let z=camera.position.clone().sub(p);z.y=0;
      const rear=compact&&z.clone().normalize().dot(p.clone().sub(target))<-.36;
      if(rear)p.y=entry.kit.height;
      else p.add(z.normalize().multiplyScalar(entry.kit.radius+.17));
      p.project(camera);
      let x=(p.x+1)*W*.5,y=(1-p.y)*H*.5+(rear?-32:6);
      const hidden=p.z>1||p.z<0||x<15||x>W-15||y<20||y>H-(challenge?20:W<851&&H>W*.8?110:40)||(solo&&entry.id!==selected)||bounds.some(b=>Math.abs(x-b[0])<(compact?32:challenge?49:72)&&Math.abs(y-b[1])<27);
      if(!hidden)bounds.push([x,y]);
      const el=entry.el;el.hidden=hidden;
      el.classList.toggle('compact',compact);
      const caption=challenge||compact?entry.id:el.title;if(caption!==el.textContent)el.textContent=caption;
      el.style.left=clamp(x,compact?19:43,W-(compact?19:43))+'px';el.style.top=y+'px';
    }
  }
  function draw(){
    position();desk.visible=false;ring.visible=false;halo.visible=false;
    renderer.setRenderTarget(fbo);renderer.render(world,mirror);
    desk.visible=true;ring.visible=halo.visible=true;
    renderer.setRenderTarget(null);renderer.render(world,camera);dirty=false;
  }
  function resize(){
    W=Math.max(1,stage.clientWidth);H=Math.max(1,stage.clientHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.8,Math.sqrt(2100000/(W*H))));
    renderer.setSize(W,H,false);let rw=Math.round(Math.min(840,W*.63)),rh=Math.max(1,Math.round(H*rw/W));
    fbo.setSize(rw,rh);uniforms.px.value.set(1/rw,1/rh);layout()
  }
  function remove(e){e.el.remove();root.remove(e.kit.root,e.shadow);e.kit.dispose();objects.delete(e.id)}
  function update(parts,id,mode){
    if(challenge&&mode==='reset'){anim=null;pipe.visible=jet.visible=false}
    if(mode==='reset'||!objects.size){solo=false;yaw=0;pitch=parts.length>5 ? .65 : 15*rad;zoom=1}
    const old=selected;selected=id;
    for(const e of [...objects.values()])if(!parts.some(p=>p.id===e.id))remove(e);
    for(const item of parts){
      const sig=JSON.stringify([item.kind,item.gear,item.v]);
      let e=objects.get(item.id);
      if(e&&e.sig!==sig){remove(e);e=null}
      if(!e){
        const kit=GlassKit.make(item.kind,item.gear,item.v),el=document.createElement('button');
        el.className='badge';el.dataset.do='select';el.dataset.id=item.id;
        el.title=el.textContent=item.id+' · '+item.title;el.setAttribute('aria-label',el.title);labels.append(el);
        const shadow=new T.Mesh(shadowGeo,shadowMat);
        shadow.rotation.x=-Math.PI/2;shadow.scale.set(kit.radius*3.6,kit.radius*3.2,1);shadow.renderOrder=-9;
        e={id:item.id,kit,sig,el,shadow};root.add(kit.root,shadow);objects.set(e.id,e)
      }
      e.kit.root.position.set(item.x,0,item.z);e.shadow.position.set(item.x,.003,item.z);
      e.el.classList.toggle('chosen',e.id===id)
    }
    if(mode!=="place"||solo)layout();else dirty=true;
    if(old!==selected&&solo)zoom=1
  }
  function fit(only){
    solo=only;zoom=1;yaw=0;pitch=only ? .19 : (objects.size>5 ? .65 : 15*rad);layout()
  }
  function ray(ev){
    let b=cv.getBoundingClientRect();
    caster.setFromCamera({x:2*(ev.clientX-b.left)/W-1,y:1-2*(ev.clientY-b.top)/H},camera);
    return caster.ray.intersectPlane(flat,V())
  }
  let drag=null,lastTap=0,lastHit='',pinch=0;
  const pts=new Map();
  const span=()=>{let [a,b]=pts.values();return Math.hypot(a.x-b.x,a.y-b.y)};
  cv.onpointerdown=ev=>{
    cv.setPointerCapture(ev.pointerId);pts.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
    if(pts.size>1){
      if(drag?.hit&&drag.old){drag.hit.kit.root.position.copy(drag.old);drag.hit.shadow.position.set(drag.old.x,.003,drag.old.z);dirty=true}
      pinch=span();drag=null;return
    }
    flat.constant=0;let q=ray(ev),hit;
    for(const ent of objects.values()){
      if(!ent.kit.root.visible)continue;
      let found=caster.intersectObject(ent.kit.root,true).find(h=>h.object.visible);
      if(found&&(!hit||found.distance<hit.distance))hit={ent,distance:found.distance,point:found.point}
    }
    if(hit){flat.constant=-hit.point.y;q=hit.point.clone()}
    drag={x:ev.clientX,y:ev.clientY,startYaw:yaw,startPitch:pitch,hit:hit?.ent,q,old:hit?.ent.kit.root.position.clone()};
  };
  cv.onpointermove=ev=>{
    if(!pts.has(ev.pointerId))return;
    pts.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
    if(pts.size>1){if(challenge&&objects.size>1)return;const len=span();zoom=clamp(zoom*len/Math.max(1,pinch),.48,3);pinch=len;dirty=true;return}
    if(!drag)return;
    const dx=ev.clientX-drag.x,dy=ev.clientY-drag.y;
    if(!drag.moved&&Math.hypot(dx,dy)<6)return;
    drag.moved=true;
    if(challenge&&objects.size>1)return;
    if(challenge||!drag.hit||solo){yaw=drag.startYaw-dx*.008;pitch=clamp(drag.startPitch+dy*.005,.045,1.22)}
    else {
      const q=ray(ev);if(!q||!drag.q)return;
      q.sub(drag.q).add(drag.old);q.y=0;q.x=clamp(q.x,-6.2,6.2);q.z=clamp(q.z,-3.35,3.35);
      const r=drag.hit.kit.radius;
      if([...objects.values()].some(e=>e!==drag.hit&&e.kit.root.position.distanceTo(q)<e.kit.radius+r+.08))return;
      drag.hit.kit.root.position.set(q.x,0,q.z);drag.hit.shadow.position.set(q.x,.003,q.z)
    }
    dirty=true
  };
  function end(ev){
    pts.delete(ev.pointerId);const d=drag;drag=null;
    if(!d?.hit)return;
    const e=d.hit,p=e.kit.root.position;
    if(d.moved){if(!solo&&!challenge)place(e.id,p.x,p.z);}
    else {
      choose(e.id);
      if(!challenge&&performance.now()-lastTap<370&&e.id===lastHit)fit(!solo);
      lastTap=performance.now();lastHit=e.id
    }
  }
  cv.onpointerup=end;cv.onpointercancel=end;
  cv.onwheel=ev=>{ev.preventDefault();if(challenge&&objects.size>1)return;zoom=clamp(zoom*Math.exp(-ev.deltaY*.001),.48,3);dirty=true};
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();notify('3D 渲染暂时中断，实验进度已保留。')});
  cv.addEventListener('webglcontextrestored',()=>location.reload());
  // Graduated delivery pipette. All animation distances are world-space lengths.
  const pipe=new T.Group(),pipemat=new T.MeshStandardMaterial({color:0xb0d8e9,metalness:.22,roughness:.12,transparent:true,opacity:.85});
  function cylinder(r1,r2,l,y,mat){const m=new T.Mesh(new T.CylinderGeometry(r1,r2,l,20),mat);m.position.y=y;pipe.add(m);return m}
  cylinder(.025,.022,.16,.08,pipemat);cylinder(.068,.025,.2,.26,pipemat);cylinder(.068,.068,1.9,1.31,pipemat);
  const topmat=new T.MeshStandardMaterial({color:0x198785});
  cylinder(.096,.096,.44,2.47,topmat);
  const markmat=new T.MeshStandardMaterial({color:0x07404d});
  for(let i=0;i<15;i++)cylinder(.071,.071,.009,.51+i*.10,markmat);
  const jet=new T.Mesh(new T.CylinderGeometry(.017,.015,1,9),new T.MeshBasicMaterial({color:0xb6ebff,transparent:true,opacity:.76}));
  jet.visible=pipe.visible=false;world.add(pipe,jet);
  function fx(action,r={},from){
    const e=objects.get(selected);if(!e||reduced.matches)return;
    if(anim)objects.get(anim.id)?.kit.tick?.(performance.now()/1000,0,{progress:1});
    anim={action,r,id:selected,t:performance.now(),duration:action==='bubbles'?2300:action==='pour'?1150:1560,from}
  }
  function loop(now){
    requestAnimationFrame(loop);
    if(!dirty&&!anim)return;
    if(!dirty&&now-mark<30)return;
    const dt=Math.min(.07,(now-mark)*.001);mark=now;
    if(anim){
      const e=objects.get(anim.id),p=clamp((now-anim.t)/anim.duration,0,1);
      jet.visible=pipe.visible=false;
      if(e){
        const g=e.kit,base=g.root.position,a=anim.action;
        g.tick?.(now/1000,dt,{action:a,progress:p,dose:!!anim.r.id&&anim.r.kind!=='metal'&&anim.r.kind!=='solid'});
        if(anim.r.id&&p<.9&&anim.r.unit!=='g'&&anim.r.unit!=='枚'&&anim.r.kind!=='solid'&&anim.r.kind!=='metal'&&!anim.r.attached){
          const y=(g.target||g.rim)+.35+Math.pow(Math.max(0,Math.abs(p-.44)-.27)*6,2)*3;
          topmat.color.set(anim.r.color||'#2eb0a0');pipe.visible=true;pipe.position.set(base.x,y,base.z);pipe.rotation.z=-.25;
          const len=y-Math.max(.12,g.surface||.15);
          jet.visible=p>.18&&p<.68;jet.scale.y=len;jet.position.set(base.x,y-len*.5,base.z)
        }
      }
      if(p>=1){anim=null;jet.visible=pipe.visible=false}
    }
    draw()
  }
  new ResizeObserver(resize).observe(stage);resize();requestAnimationFrame(loop);
  return {update,fit,fx,is3D:true}
}
function fallback(h,cv,labels){
  // Retain chemistry and transfer on devices with WebGL disabled.
  if(!cv.getContext('2d')){const alternative=cv.cloneNode();cv.replaceWith(alternative);cv=alternative}
  const c=cv.getContext('2d');let list=[],chosen,one=false;
  function draw(){
    document.querySelectorAll('#cam button').forEach(b=>b.classList.toggle('back',one));
    const w=cv.clientWidth,hg=cv.clientHeight;
    cv.width=w*2;cv.height=hg*2;c.scale(2,2);
    const arr=one?list.filter(k=>k.id===chosen):list;
    const cols=Math.min(arr.length,3),rows=Math.ceil(arr.length/cols);
    labels.replaceChildren();
    const sz=Math.min((w-50)/cols*.61,(hg-(cv.closest('[data-night]')?30:140))/rows*.52);
    arr.forEach((k,i)=>{
      const x=(w/cols)*(i%cols+.5),y=hg*.45+(Math.floor(i/cols)-(rows-1)/2)*sz*1.6;
      c.save();c.translate(x,y);c.scale(sz,sz);
      c.beginPath();if(k.kind==='flask'||k.kind==='round')c.moveTo(-.16,-.75),c.lineTo(-.16,-.4),c.lineTo(-.45,.31),c.lineTo(.45,.31),c.lineTo(.16,-.4),c.lineTo(.16,-.75);else c.rect(-.4,-.73,.8,1.04);
      c.closePath();c.fillStyle='#c1e7f52b';c.strokeStyle=k.id===chosen?'#53f4cf':'white';c.lineWidth=.018;c.fill();c.stroke();c.clip();
      c.fillStyle=k.v.color;c.globalAlpha=.73;c.fillRect(-.45,.31-k.v.fill,.9,k.v.fill);
      if(k.v.precip){c.fillStyle=k.v.precipColor;c.fillRect(-.45,.31-k.v.fill*.25,.9,k.v.fill*.25)}
      if(k.v.layer){c.fillStyle=k.v.layerColor;c.fillRect(-.45,.31-k.v.fill,.9,k.v.fill*k.v.layer)}
      c.restore();const b=document.createElement('button');b.className='badge'+(chosen===k.id?' chosen':'');b.textContent=cv.closest('[data-night]')?k.id:k.id+' · '+k.title;b.dataset.do='select';b.dataset.id=k.id;b.style.cssText='top:'+(y+sz*.32)+'px;left:'+x+'px';labels.append(b);
    })
  }
  if(cv.closest('[data-night]'))cv.addEventListener('click',ev=>{
    if(list.length===3)h.choose(list[Math.min(2,Math.floor(3*ev.offsetX/cv.clientWidth))].id)
  });
  new ResizeObserver(draw).observe(cv);
  return {is3D:false,update:(_list,id,mode)=>{list=_list;chosen=id;if(mode==='reset')one=false;draw()},fit:b=>{one=b;draw()},fx(){}}
}
window.BenchScene=build
})();
