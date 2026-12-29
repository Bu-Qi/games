'use strict';
// WebGL 2 portrait stage: smooth normals within bevels, warm key light,
// moonlit rim, dynamic self-shadowing. The CPU path shares all rig geometry.
function forgeStage(){
 if(typeof WebGL2RenderingContext==="undefined")return null;
 const canvas=document.createElement('canvas');
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,depth:true,stencil:false,premultipliedAlpha:true,failIfMajorPerformanceCaveat:true});
 if(!gl||typeof gl.createVertexArray!=='function')return null;
 let scale=matchMedia('(pointer:coarse)').matches?1.65:1.9;
 const W=canvas.width=Math.ceil(708*scale),H=canvas.height=Math.ceil(550*scale);
 let lost=false;canvas.addEventListener('webglcontextlost',()=>lost=true);
 const shared=`#version 300 es
 precision highp float;
 const vec3 L=vec3(-0.50709,0.67612,0.53441);
 vec3 sunCoord(vec3 p){
   vec3 sx=normalize(cross(vec3(0,1,0),L)),sy=cross(L,sx);
   p.y-=164.;
   return vec3(dot(p,sx)/358.,dot(p,sy)/358.,-dot(p,L)/430.);
 }
 `;
 const position=`
 layout(location=0) in vec3 P;
 uniform mat4 model;
 `;
 function shader(type,s){
   const sh=gl.createShader(type);gl.shaderSource(sh,s);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   return sh
 }
 function program(vs,fs){
   const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,vs));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
   return {p,model:gl.getUniformLocation(p,'model')}
 }
 const pre=program(shared+position+`
 void main(){gl_Position=vec4(sunCoord((model*vec4(P,1.)).xyz),1.);}`,
 shared+'void main(){}');
 const coat=program(shared+position+`
 layout(location=1) in vec3 N;
 layout(location=2) in vec3 C;
 out vec3 normal;
 out vec3 albedo;
 out vec3 position;
 out vec2 uv;
 void main(){
   vec3 p=(model*vec4(P,1.)).xyz;
   position=p;
   normal=transpose(inverse(mat3(model)))*N;
   albedo=C;
   uv=vec2(.5+P.x/96.,.5-P.y/112.);
   gl_Position=vec4(p.x/354.,(p.y*.994-p.z*.103-190.)/275.,-(p.z*.994+p.y*.103)/440.,1.);
 }`,shared+`
 in vec3 normal;
 in vec3 albedo;
 in vec3 position;
 in vec2 uv;
 uniform sampler2D faceMap;
 uniform highp sampler2DShadow shadowMap;
 out vec4 frag;
 void main(){
   vec3 V=vec3(0.,.103,.994),N=normalize(normal);
   if(dot(V,N)<0.) N=-N;
   bool face=albedo.r<0.;
   vec3 base=face?texture(faceMap,uv).rgb:albedo;
   float cL=dot(N,L),cV=max(0.,dot(V,N));
   vec3 q=.5+.5*sunCoord(position+N*1.3);
   q.z-=.0012;
   float shadow=(textureOffset(shadowMap,q,ivec2(-1,0))+textureOffset(shadowMap,q,ivec2(1,0))
      +textureOffset(shadowMap,q,ivec2(0,1))+textureOffset(shadowMap,q,ivec2(0,-1)))*.25;
   float light=smoothstep(-.38,.76,cL)*(.46+.54*shadow);
   float bright=max(base.r,max(base.g,base.b)),sat=bright-min(base.r,min(base.g,base.b));
   float alloy=face?0.:max(smoothstep(.45,.9,bright)*(1.-smoothstep(.23,.62,sat)),smoothstep(.42,.83,base.r)*smoothstep(.18,.52,base.g));
   float reflected=dot(N,normalize(L+V));
   float gloss=pow(max(0.,reflected),16.)*.105+pow(max(0.,reflected),75.)*.46;
   float rim=pow(1.-cV,2.4);
   float sky=clamp(N.y*.54+.46,0.,1.);
   vec3 shade=mix(vec3(.45,.49,.66),vec3(1.22,1.153,1.07),light);
   shade+=.055*sky-.06;
   vec3 reflectedSky=reflect(-V,N);
   float peak=smoothstep(.15,.28,reflectedSky.y)-smoothstep(.42,.66,reflectedSky.y);
   shade*=1.+alloy*(.18*peak-.13+.13*tanh(reflectedSky.y*8.));
   vec3 rgb=base*shade;
   rgb+=.22*alloy*peak*vec3(.61,.76,1.)*(.24+.76*shadow);
   rgb+=vec3(.65,.76,1.)*alloy*.2*pow(max(0.,dot(reflectedSky,normalize(vec3(.63,.24,-.48)))),14.);
   rgb+=vec3(1.,.93,.76)*gloss*(.22+alloy)*(.36+.64*shadow);
   float glint=pow(max(0.,dot(N,normalize(vec3(.53,.79,.32)))),12.);
   rgb+=vec3(.55,.83,1.)*glint*(.19+.45*alloy);
   if(face){
     float fill=.945+.16*light+.055*cV;
     rgb=base*vec3(fill+.037,fill,fill+.02)+.015*gloss;
   }
   vec3 rimlight=mix(vec3(.37,.58,1.),vec3(1.,.74,.36),smoothstep(-.6,.35,N.x));
   rgb+=rim*rimlight*(.22+.34*sky);
   rgb*=.81+.19*clamp(position.y/175.,0.,1.);
   rgb=mix(rgb,vec3(.063,.039,.098),.39*(1.-smoothstep(.0,.075,cV)));
   frag=vec4(rgb,1.);
 }`);
 const SIZE=1024;
 function tex(){
   let t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   return t
 }
 gl.activeTexture(gl.TEXTURE1);
 const depth=tex(),fb=gl.createFramebuffer();
 gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,SIZE,SIZE,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL);
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0);
 gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)return null;
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 gl.useProgram(coat.p);gl.uniform1i(gl.getUniformLocation(coat.p,'faceMap'),0);gl.uniform1i(gl.getUniformLocation(coat.p,'shadowMap'),1);
 gl.activeTexture(gl.TEXTURE0);
 const diff=tex();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
 const commands=[],slots=new WeakMap();
 function buffer(mesh){
   const v=mesh.v,ix=mesh.ix,n=ix.length/4;
   const vertices=new Float32Array(n*27),normals=new Float32Array(n*3);
   const adj=Array.from({length:v.length/3},()=>[]);
   for(let j=0;j<n;j++){
     const i=j*4,a=ix[i],b=ix[i+1],d=ix[i+2];
     let x=v[b]-v[a],y=v[b+1]-v[a+1],z=v[b+2]-v[a+2],X=v[d]-v[a],Y=v[d+1]-v[a+1],Z=v[d+2]-v[a+2];
     let nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X,k=1/(Math.hypot(nx,ny,nz)||1);
     normals.set([nx*k,ny*k,nz*k],3*j);
     for(let l=0;l<3;l++)adj[ix[i+l]/3].push(3*j)
   }
   let k=0;
   for(let j=0;j<n;j++){
     const col=ix[4*j+3],face=col===0x1000000;
     for(let l=0;l<3;l++){
       const a=ix[4*j+l];
       let nx=0,ny=0,nz=0;
       for(let h of adj[a/3]){
         const d=normals[h]*normals[3*j]+normals[h+1]*normals[3*j+1]+normals[h+2]*normals[3*j+2];
         if(d>(face?.24:.58)){nx+=normals[h];ny+=normals[h+1];nz+=normals[h+2]}
       }
       const len=1/(Math.hypot(nx,ny,nz)||1);
       vertices[k++]=v[a];vertices[k++]=v[a+1];vertices[k++]=v[a+2];
       vertices[k++]=nx*len;vertices[k++]=ny*len;vertices[k++]=nz*len;
       vertices[k++]=face?-1:(col>>>16)/255;vertices[k++]=(col>>8&255)/255;vertices[k++]=(col&255)/255
     }
   }
   const vao=gl.createVertexArray(),vbo=gl.createBuffer();
   gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
   for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,12*i)}
   let texture=null;
   if(mesh.skinMap){texture=tex();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,384,448,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(mesh.skinMap.buffer));
     gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
   const slot={vao,vbo,texture,count:n*3};slots.set(mesh,slot);return slot
 }
 function queue(mesh,m){
   let s=slots.get(mesh)||buffer(mesh);
   commands.push([s,new Float32Array([m[0],m[1],m[2],0,m[3],m[4],m[5],0,m[6],m[7],m[8],0,m[9],m[10],m[11],1])]);
 }
 function pass(shader){
   gl.useProgram(shader.p);
   for(let [s,transform] of commands){
     if(s.texture&&shader===coat)gl.bindTexture(gl.TEXTURE_2D,s.texture);
     gl.uniformMatrix4fv(shader.model,false,transform);gl.bindVertexArray(s.vao);gl.drawArrays(gl.TRIANGLES,0,s.count)
   }
 }
 function render(c,x,y,s){
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SIZE,SIZE);gl.clear(gl.DEPTH_BUFFER_BIT);pass(pre);
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);pass(coat);
   commands.length=0;
   blit(c,x,y,s)
 }
 function blit(c,x,y,s){
   c.drawImage(canvas,x-354*s,y-465*s,708*s,550*s)
 }
 function dispose(group){
   for(let m of Object.values(group)){
     let b=slots.get(m);if(!b)continue;
     gl.deleteBuffer(b.vbo);gl.deleteVertexArray(b.vao);if(b.texture)gl.deleteTexture(b.texture);
     slots.delete(m)
   }
 }
 return {queue,render,blit,dispose,get lost(){return lost}}
}


// Chased bronze, lamellar cuirasses and embroidered court robes.
// Local Y is up, Z is the chest normal. Shoulder coordinates face halfway out.
function armour3D(m,u,s,part,side=1){
 const {id}=u,{main,metal,trim,gem,skin,heavy}=s;
 const is=(...ids)=>ids.includes(id),both=[-1,1],{sin,cos,PI,sqrt}=Math;
 const mix=(a,b,k)=>{
   let x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);
   return '#'+[16,8,0].map(n=>Math.round(((x>>n)&255)*(1-k)+((y>>n)&255)*k).toString(16).padStart(2,'0')).join('')
 };
 const scholar=is(1,9,13,31,37,41),lord=is(6,12,24,25,39);
 const robe=scholar||lord,female=is(11,26,37,46);
 const scarf=is(0,2,4,5,7,8,10,14,17,18,19,23,26,27,29,33,34,36,44,47);
 const beast=is(0,3,4,8,10,12,15,16,17,19,22,24,28,33,36,38,40,42,43,45,47);
 const wings=is(2,7,11,14,18,20,23,25,26,27,29,31,35,37,44,46);
 const tusk=is(3,8,15,16,19,28,33,38,40,43,45,47);
 const ink='#151420',ivory='#fff1d4',ice='#f0f6ff';
 const silk=id===5?'#8e1831':id===3?'#872b21':id===9?'#552b67':id===41?'#e8af20':main;
 const silver=is(1,2,5,7,8,13,17,18,23,32,44);
 const plate=id===2?'#7996c2':id===36?'#37293d':id===0?'#235248':id===4?'#d6d9df':id===3?'#4d4251':metal;
 const band=silver?'#d9ecff':mix(trim,'#ffcb72',.42);
 const shadow=mix(ink,plate,.39),crease=mix(ink,plate,.16),light=mix(plate,'#f7f7ff',.33);
 const gold=mix(band,silver?'#243975':'#661d09',.49),spark=mix(band,'#fff9df',.62);
 const plum=mix(ink,silk,.56),fold=mix(silk,'#fff5eb',.24);
 const accent=id===1?'#42569c':id===9?'#a878ae':id===37?'#e68cd2':lord?mix(plate,ink,.22):plum;
 // Ring strips share positions, so bevels follow each curved surface.
 function loft(rows,n,fn){
   let prev;
   for(const r of rows){
     const next=Array.from({length:n},(_,i)=>fn(r,2*PI*i/n,i));
     if(prev)for(let i=0;i<n;i++){const j=(i+1)%n;m.quad(prev[i],prev[j],next[j],next[i],r[3])}
     prev=next
   }
 }
 // Stamped ribbon. Each node carries a width and a depth above the surface.
 function chase(pts,map,a,b=a){
   let l,c,r;
   for(let i=0;i<pts.length;i++){
     const [x,y,w=1,d=0]=pts[i],pre=pts[i-1]||pts[i],post=pts[i+1]||pts[i];
     const dx=post[0]-pre[0],dy=post[1]-pre[1],k=w/(Math.hypot(dx,dy)||1);
     const L=map(x-dy*k,y+dx*k,d),C=map(x,y,d+w*.48+.26),R=map(x+dy*k,y-dx*k,d);
     if(i){m.quad(l,c,C,L,a);m.quad(c,r,R,C,b)}
     l=L;c=C;r=R
   }
 }
 function gemcut(x,y,w,h,z,map,color,rim=band,n=8){
   const p=map(x-.15*w,y+h*.2,z+w*.51);
   let prev,q;
   for(let j=0;j<=n;j++){
     const a=PI*2*j/n,dx=sin(a)*w,dy=cos(a)*h;
     let edge=map(x+dx,y+dy,z),inner=map(x+.71*dx,y+.71*dy,z+1.3);
     if(j){m.quad(prev,edge,inner,q,rim);m.tri(q,inner,p,j>n*.5?color:mix(color,ink,.33))}
     prev=edge;q=inner
   }
 }
 if(part==='pauldron'){
   // The sculpture sits on the anterolateral part of the shoulder. Its edges
   // sweep towards the back and remain visible even in a full profile.
   const sc=scholar&&!wings?.96:id===37?.73:female?.88:1;
   const rot=(x,y,z)=>[side*(.744*x+.668*z+(scholar?0:3.8))*sc,y*sc,(-.668*x+.744*z)*sc];
   const rel=(x,y,z=0)=>rot(x,y,22.2-.023*x*x-.022*y*y+z);
   const skirt=(r,a)=>{
     const [h,w,d,col,bend=0,drift=0]=r;
     return rot(w*sin(a)+drift,h-bend*Math.max(cos(a),0)**4,d*cos(a))
   };
   const cloaked=scholar&&!wings;
   if(cloaked){
     // A folded robe over the shoulder, trimmed with a cloud-patterned stole.
     const satin=(r,a)=>{
       const [y,w,d,col,tilt=0]=r,t=cos(a),q=sin(a),p=(1+.045*cos(7*a+.06*y));
       return rot(q*w*p-2,y+tilt*q-3*t*t*t,d*t*p)
     };
     loft([[-23,18,18,null,6],[-21,20,20,plum,6],[-20,20.3,20.3,band,6],[-17,20,20,accent,6],
       [-15,20,20,band,6],[-9,20,20,silk,4],[1,21,20,silk,3],[6,20,19,fold,3],
       [10,19,18,silk,2],[15,14,14,accent],[17,.1,.1,accent]],18,satin);
     const drape=(x,y,z=0)=>rot(x-2,y,21-.027*x*x-.02*y*y+z);
     for(let e of both){
       chase([[0,-13,0,1.4],[e*12,-7,2.6,1.7],[e*16,2,2.8,1],[e*10,11,2.3,1],[e*2,15,.2,1]],drape,accent,band);
       chase([[e*2,9,.2,1],[e*9,6,1.3,1.6],[e*11,1,1.4,1.6],[e*8,-3,1.4,1.6],[e*5,0,.1,1.5]],drape,accent,band)
     }
     gemcut(0,1,5,8,1,drape,gem);return
   }
   // Flared lower lames. The top cap overhangs both layers.
   for(let j=0;j<2;j++){
     const h=-18+j*7,w=17+j*1.5,col=wings?plate:shadow;
     loft([[h,w-3,w-4,null,4],[h+1,w,w,crease,4],[h+3,w+.2,w+.2,j?band:gold,4],
       [h+7,w-.3,w-.2,col,4],[h+13,w-2,w-2,plate,3]],16,skirt)
   }
   const base=is(0,4,12,24,28,36,38,42)?gold:wings?plate:mix(plate,ink,.25);
   loft([[-5,18,18,null,5],[-4,22,22,crease,5],[-2,22.5,22.5,band,5],[1,22,22,base,5],
     [8,20.8,20.8,base,2],[14,17,17,base,1],[18,10,10,base],[19,.1,.1,base]],20,skirt);
   // Sculpt a ridged taper through an arbitrary series of elliptical sections.
   const plume=(nodes,tone,underside)=>{
     let prev;
     for(let [x,y,z,r,w] of nodes){
       let q=[rot(x-r,y,z),rot(x,y+w,z+r),rot(x+r,y,z),rot(x,y-w,z-r)];
       if(prev)for(let i=0;i<4;i++)m.quad(prev[i],prev[(i+1)%4],q[(i+1)%4],q[i],i===0?tone:i===1?mix(tone,spark,.24):underside);
       prev=q
     }
   };
   // North-western fur mantles have swept locks and an irregular cut hem.
   if(is(3,4,5,15,19,33,40,43,45,47)){
     const fur=is(4,5,19,33,47)?'#ecded0':id===3?'#423438':'#9d6135';
     for(let j=0;j<13;j++){
       const a=(j-6)*.313-.18,x=sin(a),z=-cos(a),adj=2*sin(j*9.3);
       plume([[x*9,15,z*8,5,5],[x*19,11+adj,z*16,5.6,6],[x*24,5,z*20,4,4],
         [x*(28+adj),-6+adj*3,z*25,0,0]],j%2===0?fur:mix(fur,ink,.17),mix(fur,ink,.43))
     }
   }
   // In the rotating view the back rim carries the same casting as the front.
   for(const e of both){
     const back=(x,y,z)=>rot(e*x,y,-22.5+.023*x*x+.021*y*y-z);
     chase([[0,-4,.5,1],[10,1,2.6,1],[12,7,2,1],[8,11,1.7,1],[5,8,.3,1]],back,band,gold)
   }
   if(beast){
     const ridge=is(0,4,12,24,28,36,38,42)?band:mix(band,plate,.26);
     // Guardian beast with recessed eyes and a raised brow flowing into horns.
     for(const e of both){
       const mark=(x,y,z)=>rel(e*x,y,z);
       chase([[1,3,2,1],[5.4,1.6,3.5,2],[11,4.6,2.8,3],[16,10,.05,3]],mark,crease);
       chase([[2,2,.1,3],[5,1,1.3,4],[9,3,.1,4.5]],mark,gem,spark);
       chase([[.3,2,1,4.4],[4,6,3.2,4],[9,7.2,2.6,4],[14,11,2.4,3.5],[17,17,1.3,1.5],[17.6,21,0,1]],mark,ridge,gold);
       chase([[2,-2,.3,2],[7,-3,2,2],[12,-1,2.5,2.5],[16,5,1.5,3],[20,8,0,3]],mark,gold,ridge);
       chase([[1,-3,1.3,3],[5,-5,3,4],[9,-4,2.5,4],[12,-7,1.8,4],[11,-11,.1,3]],mark,ridge,gold);
       chase([[5,-6,2.5,3],[6,-10,1.35,3.8],[4,-14,.05,4]],mark,tusk?ivory:spark,tusk?'#c29a6c':gold);
       // Engraved temple curls that also decorate the outer silhouette.
       chase([[10,-5,0,2.3],[16,-5,2,2.3],[20,0,2.7,2.5],[22,8,1.6,1.7],[20,12,0,1]],mark,ridge,gold);
     }
     gemcut(0,9,3.6,7.6,3,rel,is(36,8,3)?'#df3442':gem,ridge,4);
     gemcut(0,-3,5,4,5,rel,crease,ridge,6);
     if(!tusk){
       let prev;
       for(let i=0;i<=10;i++){
         const a=PI*i/5,next=rot(5.6*sin(a),-12+5.6*cos(a),24.2+2*cos(a));
         if(i)m.tube(prev,next,1.1,1.1,band,4);prev=next
       }
     }
     // Curl the brow ridges up and back into an open horn. The asymmetric
     // lower sweep keeps the guardian head visible when seen from the side.
     if(is(0,4,8,12,16,17,22,28,36,38,40,42,45)){
       for(const e of both){
         const reach=is(36,8,16)?16:is(0,4,28)?11:5;
         const color=is(16,40,45)?ivory:ridge;
         plume([[e*9,9,15,4,3],[e*13,15,9,5,4],[e*15,19,0,4,3.5],
             [e*17,19+reach*.44,-9,3,3],[e*16,18+reach,-14,.05,.05]],color,is(36,0,38)?gold:base)
       }
     }
     chase([[0,8,1,4],[0,14,3.5,3],[0,18,3,2],[0,22,.1,0]],rel,gold,ridge);
     if(is(0,36,4,22)){
       const brocade=is(0,36)?silk:shadow;
       for(const e of both){
         const shoulder=(x,y,z)=>rot(e*x,y-3,22-.025*x*x-.009*(y+3)*(y+3)+z);
         chase([[10,0,0,1],[16,-7,2,2],[16,-14,3.7,3],[13,-21,.1,4]],shoulder,brocade,band)
       }
     }
   }else if(id===37){
     // A peony comb, with two tiers of pearl-edged silk petals.
     for(let j=0;j<8;j++){
       const angle=j*PI/4,dx=sin(angle),dy=cos(angle);
       const petal=(x,y,z)=>rot(dx*y+dy*x,dy*y-dx*x,22+z-.022*y*y);
       chase([[0,1,1,3],[0,8,4,4],[0,15,5,3],[0,21,.15,2]],petal,'#ffc8da','#d66abb');
       chase([[0,7,.2,6],[0,12,1,5],[0,15,.1,5]],petal,band)
     }
     gemcut(0,0,7,7,8,rel,gem,band,8)
   }else if(wings){
     // A tiered feather fan, with carved spines and individual raised edges.
     for(const e of both){
       const wing=(x,y,z)=>rel(e*x,y,z);
       for(let j=0;j<3;j++){
         const dy=-j*6;
         const raised=j===0&&is(2,11,20,26,37,44)?6:0;
         chase([[1,-3-j*3,1.4,2],[7,2+dy,3.1,2.4],[13,5+dy,3,3],[19,11+dy,2.1,3],
           [23+j,16+dy+raised,0,2]],wing,j===1?light:band,j===1?plate:gold);
         chase([[4,-2-j*3,.5,4.6],[12,5+dy,1,5],[20+j,12+dy,.05,4.6]],wing,spark)
       }
     }
     gemcut(0,1,7.5,13.6,3,rel,shadow,band,6);gemcut(0,2,4.5,8,6,rel,gem,spark,6);
     for(let j=0;j<3;j++){
       const a=j*8-8,top=is(2,14,26,44)?8:0;
       plume([[a-2,5,17,5,3],[a+2,14,13,5,4],[a+7,20,4,4,3.5],[a+9,20+top*.55,-6,3,2.5],
         [a+9,24+top-j*3,-15-j*2,.05,0]],j===1?band:light,j===1?gold:shadow)
     }
   }else{
     const sun=is(21,39)?band:light;
     for(let e of both){
       const ptr=(x,y,z)=>rel(e*x,y,z);
       chase([[0,-8,1,1],[9,-3,3,1],[13,4,3,1],[10,11,2.4,2],[6,11,1.7,2],[5,6,1,3],[7,7,.1,3]],ptr,sun,gold);
       chase([[13,-4,.3,2],[18,4,2,2],[18,10,2,2],[14,17,0,1]],ptr,band,gold);
     }
     gemcut(0,1,7,9,3,rel,gem,band);
     chase([[0,1,.2,1],[0,9,3,1],[0,15,2,1],[0,19,.1,1]],rel,gold,band)
   }
   return
 }
 if(part!=='body')return;
 // Torso: close the neck, then dress a tapered under-tunic.
 const taper=female?2:0;
 const profile=[
   [-3,25,18],[11,25,17],[24,23-taper,16],[36,25-taper,17],[50,30,19],
   [62,34,22],[72,35,21],[80,34,19],[85,28,16],[90,14,12],[92,10,10]
 ];
 const fit=(y,k)=>{
   let i=1;
   while(i<profile.length-1&&profile[i][0]<y)i++;
   const a=profile[i-1],b=profile[i],u=Math.min(1,Math.max(0,(y-a[0])/(b[0]-a[0])));
   return a[k]*(1-u)+b[k]*u
 };
 const surface=(x,y,z=0)=>[x,y,z+fit(y,2)*sqrt(Math.max(.05,1-(x/fit(y,1))**2))];
 const barrel=([y,w,d,col,bend=0],a)=>[sin(a)*w,y-bend*Math.max(0,cos(a))**4,d*cos(a)];
 m.lathe([0,0,0],[[85,12,11],[95,10,10],[107,11,10]],mix(skin,'#95482e',.21),14);
 loft(profile.map(row=>[...row,robe?silk:crease]),20,barrel);
 // High inner lining and crossing collars.
 loft([[81,19,15],[87,17,14,plum],[93,14,12,robe?accent:shadow],[95,13,11,robe?ice:gold]],16,barrel);
 if(robe){
   const inner=scholar?ice:ivory,brocade=scholar?accent:plate;
   // Underlap, then the full overlying lapel. The broad face is silk, with a
   // distinct folded edge, embroidered piping and sprigs following the seam.
   for(const e of [-1,1]){
     const ptr=(x,y,z)=>surface(e*x,y,z+(e===1?3:1));
     const row=[[11,91,4,1],[15,86,7,1],[11,78,8,1],[4,67,8,1],[-4,58,8,1],[-13,47,7,1],[-21,38,4,1]];
     if(e<0)row.splice(5,2);
     chase(row,ptr,brocade,accent);
     chase(row.map(([x,y,w])=>[x-w*.71,y-w*.53,1.65,4]),ptr,inner,band);
     chase(row.map(([x,y,w])=>[x+w*.74,y+w*.55,1.15,4]),ptr,band,spark);
     for(let j=0;j<(e===1?4:2);j++){
       let x=11-6*j,y=79-8.5*j;
       chase([[x+1,y+4,0,5],[x+1,y,1.35,5],[x-3,y-3,.3,5]],ptr,band,gold);
       gemcut(x-2,y+.5,.86,1.5,5,ptr,band,band,4)
     }
     for(let j=0;j<2;j++){
       const h=9*j;
       chase([[28,58+h,.1,1],[23,46+h,1.6,1],[12,32+h,1.4,1],[5,26+h,0,1]],ptr,plum,silk)
     }
     chase([[30,78,.1,1],[29,69,1.1,1],[25,65,1.3,1],[21,66,1.3,1],[22,70,1,1],[24,68,0,1]],ptr,band,gold)
   }
   if(is(1,9,13,31,37,41)){
     // A brocade sash crosses the lower folds under the outer lapel.
     const scarf=(x,y,z)=>surface(x,y,z+1.8);
     chase([[-22,33,1,2],[-12,32,5,2],[0,36,5,2],[13,43,5,2],[23,53,1,1]],scarf,accent,plum);
     chase([[-20,29,.1,3],[-11,28,.9,4],[2,33,1,4],[16,40,1,4],[24,50,0,3]],scarf,band,gold);
     for(let j=0;j<4;j++)gemcut(2+j*5,37+2*j,1.7,2.5,4.5,scarf,band,fold,4)
   }
   if(lord)gemcut(0,57,6,9,12,surface,gem,band)
 }else{
   // Wrapped scales, individually tapered hexagonal tips on the waist.
   const lamella=is(0,2,4,5,7,10,14,18,22,26,27,28,29,32,44);
   for(let j=0;j<4;j++){
     const y=27+j*7,w=fit(y,1)+1.4,d=fit(y,2)+1.5;
     loft([[y-2,w,d,null,3],[y-.5,w+.3,d+.3,j===0?gold:shadow,3],
       [y+1,w,d,j===3?band:light,3],[y+7,w+.4,d,plate,3]],16,barrel);
     if(lamella)for(let k=-5;k<=5;k++){
       const a=(k+j%2*.5)*.255;
       const coord=(a,h,f)=>[(w+f)*sin(a),y+h-3*Math.max(0,cos(a))**4,(d+f)*cos(a)];
       const top=coord(a,7,2.3),tip=coord(a,-1,2.5);
       for(let e of both){
         const r=a+e*.122;
         m.quad(top,coord(r,7,1),coord(r,1.5,1),tip,e<0?plate:mix(plate,shadow,.35));
         m.tri(coord(r,1.5,1.05),tip,coord(a,.5,2.65),light)
       }
     }
   }
   // Broad V-front lamellar breastplate with a relief frame.
   loft([[44,31,21,null,5],[45,32,23,shadow,5],[47,32,23,band,5],[52,33,23,shadow,5],
    [64,36,24,plate,5],[74,36,23,plate,4],[80,34.5,21,light,5],[82,34,20,band,5],
    [86,28,17,shadow,4],[90,16,12,plate,2]],20,barrel);
   const chest=(x,y,z=0)=>[x,y,z+(24-Math.abs(y-62)*.112)*sqrt(Math.max(.06,1-(x/36.4)**2))];
   for(const e of both){
     const map=(x,y,z)=>chest(x*e,y,z);
     chase([[1,45,1,1],[11,50,2.7,1.3],[23,54,2.6,1.3],[31,61,.4,1]],map,light,shadow);
     chase([[2,59,1,2],[12,64,4,1.5],[19,66,3.4,1.5],[26,73,3,1.5],[29,80,.1,1.5]],map,band,gold);
     chase([[7,56,0,2],[15,56,1.8,2],[21,60,1.8,2],[26,68,.1,2]],map,light,gold);
     chase([[0,60,.5,2],[6,69,3.1,2],[14,72,2.3,2],[17,68,.2,2]],map,shadow,light);
     chase([[19,53,.1,2],[27,55,1.6,2],[30,60,1.4,2],[29,64,.3,2]],map,gold,band);
     gemcut(27,76,4.6,5.3,2,map,shadow,band,8)
   }
   const crest=beast?8:wings?6:10;
   gemcut(0,60,crest+3,15,3,chest,shadow,band,beast?8:4);
   if(is(3,15,16,17,19,22,28,33,34,38,40,43,45)){
     for(const e of both){
       const mask=(x,y,z)=>chest(e*x,y,z+6);
       chase([[0,60,.3,2],[4,63,3,3],[8,63,2,3],[11,70,.1,2]],mask,band,gold);
       chase([[0,56,1.4,2],[4,57,1.6,3],[8,60,.3,2]],mask,gold,band);
       chase([[1,59,.1,3],[4,60,1,3.5],[8,61,0,3]],mask,gem,spark);
       chase([[5,57,1.4,3],[5,54,1,3],[3,51,0,3]],mask,ivory,band)
     }
     gemcut(0,65,3.5,6,10,chest,gem,band,4)
   }else gemcut(0,60,crest,11,6,chest,gem,spark,wings?4:8);
   if(is(0,3,8,10,21,27,30,32,35,45,46)){
     const drape=(x,y,z)=>surface(x,y,z+5);
     const thread=id===32?ice:fold;
     chase([[-21,21,2,1],[-13,30,7,2],[6,41,8,2],[19,56,6,2],[27,74,3,2]],drape,silk,plum);
     chase([[-19,19,.2,3],[-10,26,1,4],[10,38,1,4],[23,54,1.3,4],[28,73,.2,4]],drape,thread,band)
   }
   if(scarf){
     const drape=(r,a)=>{
       let [h,w,d,col,bend]=r,am=sin(a),bm=cos(a);
       return [w*am,h-bend*Math.max(0,bm)**2+3*am,d*bm+1]
     };
     loft([[83,28,20,null,11],[86,30,22,plum,10],[90,28,22,silk,8],[91,27,21,fold,8],
       [92,22,19,plum,7],[96,19,16,silk,6],[96,13,13,fold,5]],18,drape)
   }
 }
 // Sash, leather belt and a chased jade clasp.
 loft([[0,26,18],[5,27,19,plum],[10,26,18,silk],[22,25,18,plum],[25,24,17,fold]],16,barrel);
 loft([[5,26,19],[6,28,20,gold],[8,28.3,20.2,band],[19,27.5,20,crease],[21,27.6,20,band],[22,25,18,gold]],20,barrel);
 const belt=(x,y,z=0)=>[x,y,20*sqrt(Math.max(0,1-(x/28)**2))+z];
 for(let e of both){
   for(const w of [14,21]){
     const ptr=(x,y,z)=>belt(e*x,y,z);
     chase([[w,7,1.4,1],[w,20,1.3,1]],ptr,gold,band);
     gemcut(w,14,1.8,2,2,ptr,spark,band,4)
   }
   chase([[0,14,6,1],[7*e,13,6.5,1],[13*e,15,2,1]],belt,band,gold)
 }
 gemcut(0,13,10,9,3,belt,shadow,band,8);gemcut(0,13,6,6.5,6,belt,gem,spark,6);
 if(u.type==='bow'){
   const a=[-3,25,-31],b=[-39,96,-34],leather='#693331';
   m.tube(a,b,8,11,leather,10);
   for(const t of [.02,.12,.8,.94]){
     const edge=k=>a.map((v,i)=>v+(b[i]-v)*k);
     m.tube(edge(t),edge(t+.04),9+t*3,9+t*3,band,10)
   }
   for(let j=-1;j<=1;j++){
     const top=29+j%2*7,feather=j===0?main:ivory;
     const shaft=(h,w=0,d=0)=>[b[0]+6*j+h*(-.46+j*.12)+w,b[1]+h,b[2]+j*3+d];
     m.tube(shaft(-2),shaft(top),1.2,1,'#e7bb70',6);
     for(const e of both)m.quad(shaft(top-13),shaft(top-9,2.7*e,e*2),shaft(top,3*e,e*2),shaft(top-2),feather)
   }
 }
}


'use strict';
// Orthographic, depth-tested triangle renderer. Y is up and Z points at the viewer.
// Static body parts are indexed once and articulated with rigid bone transforms.
const Forge=(()=>{
 const PI=Math.PI,sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>Math.max(a,Math.min(x,b));
 const lerp=(a,b,t)=>a+(b-a)*t, vMix=(a,b,t)=>a.map((x,i)=>lerp(x,b[i],t));
 const plus=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(p,v)=>p.map(x=>x*v);
 const norm=a=>mul(a,1/(Math.hypot(...a)||1)),cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
 const rgb=h=>typeof h==='number'?h:parseInt(h.slice(1),16);
 const shade=(h,v)=>{let a=rgb(h);return '#'+[16,8,0].map(n=>Math.min(255,Math.round(((a>>n)&255)*v)).toString(16).padStart(2,'0')).join('')};
 const styles=[
 // cloak, cuirass, trim, stone
 '087448 235341 ffc568 50ffbc','f1f5ff 354675 f0bd62 69bcff','2760cb c2dcf9 f9d88c 6ff6ff','202c3b 484457 f6ac4b ff7e4b',
 'ecf8ff c99048 ffda70 79daff','a56b24 747a8e fadd89 ffd448','22825a 165140 ffc765 b9ff81','14797c 418e95 f7dd9c 6ff4db',
 'a62128 483236 f3b35a ff734d','754667 38304e e3ae75 ff9846','195f48 303b48 e9c06d 83ffb7','33af8f 325a61 f6d189 7fffea',
 '313668 202738 f3c069 948bff','3e2c64 27213c c1d6f9 c385ff','354797 53678c ecc474 79c5ff','604128 493a35 f1ab55 ff962c',
 '702622 3c434f e5bd6c ff6c47','192c69 353b59 f5bf78 77c2ff','174174 607396 deefff 6ec9ff','faf2da 505569 edb957 ffbd38',
 '692d8c 663f82 f0d5a1 e788ff','3568a2 304161 f4c274 7fcaff','283a65 232f4e d9af63 7fd8ff','4a47a5 262855 d1e4ff 8cd9ff',
 '9f3326 512b34 ffcd65 ffb855','bd202b ecddc9 f5c272 fe7a49','dc2939 952234 ffca51 ffc051','a43324 9d6235 f8c06b ff7834',
 'c64112 312f37 fcbd47 ffbb4c','813a32 58607d f4c480 f69863','3b8396 323444 f7b34e 42dffd','db543d ede3c6 ebb469 ff7953',
 'f6efe0 5c7995 f5c87a 99e3ff','cd6021 373b48 ecc569 ffbe65','752f32 302831 eca259 ff6c38','d7463a 376278 f5c190 42eeff',
 'c41928 2f2932 ffc14b ff4729','b34ab7 6c2d72 f6ca91 ff85f0','7c2551 392540 f3bd5d d74cff','d2a347 66512a fbe080 ffd163',
 'ae3027 363342 dba14f ff8847','dec02e 704421 f7dd8c fbfd43','4f518b a67c3f f9cd75 ffad42','5d2735 3c303c f4af62 ff6955',
 'f1f5ff 8697b2 f3d693 acffff','ac602d 5c372a e4ae56 ffa355','c43a21 8a4725 f3bb55 ff7735','244b67 54565b fbcf73 8ae1fb'
 ].map((a,id)=>{
  let [main,metal,trim,gem]=a.split(' ').map(s=>'#'+s);
  const skin=[0,3,8,16,38,40,45].includes(id)?'#ac6852':[15,28,30,34,43].includes(id)?'#b97a5c':[1,11,13,20,23,25,26,31,37,46].includes(id)?'#e4b9ae':'#ce9882';
  const heavy=[3,15,16,19,22,33,38,40,43,45].includes(id),slender=[1,9,11,13,20,25,26,31,37,46].includes(id);
  return {main:shade(main,.88),metal,trim:shade(trim,.946),gem,dark:shade(metal,.48),skin,heavy,slender,bulk:heavy?1.2:slender?.87:1, robe:[1,6,9,12,13,24,25,31,32,37,39,41].includes(id)}
 });
 class Mesh{
  constructor(){this.v=[];this.ix=[];this.cache=new Map()}
  tri(a,b,c,col){
   for(let p of [a,b,c]){
    let i=this.cache.get(p);
    if(i===undefined){i=this.v.length;this.v.push(...p);this.cache.set(p,i)}
    this.ix.push(i)
   }
   this.ix.push(rgb(col))
  }
  quad(a,b,c,d,col){this.tri(a,b,c,col);this.tri(a,c,d,col)}
  rings(rings,col){
   let n=rings[0].length;
   for(let k=1;k<rings.length;k++){
    let a=rings[k-1],b=rings[k];
    for(let j=0;j<n;j++){let l=(j+1)%n;this.quad(a[j],b[j],b[l],a[l],col)}
   }
   for(let r of [rings[0],rings[rings.length-1]])for(let i=2;i<n;i++)this.tri(r[0],r[i-1],r[i],col)
  }
  lathe([x,y,z],rows,col,n=12){
    this.rings(rows.map(([h,rx,rz])=>Array.from({length:n},(_,i)=>[x+rx*sin((i+.5)*2*PI/n),y+h,z+rz*cos((i+.5)*2*PI/n)])),col)
  }
  ball(p,[w,h,d],col,n=10,k=6){
    let rows=[];for(let i=0;i<=k;i++){let a=PI*(i/k-.5);rows.push([h*sin(a),w*cos(a),d*cos(a)])}
    this.lathe(p,rows,col,n)
  }
  tube(a,b,r,s,col,n=8){
    let v=norm(sub(b,a)),right=norm(cross(v,Math.abs(v[0])>.85?[0,1,0]:[1,0,0])),up=cross(v,right);
    let dirs=Array.from({length:n},(_,j)=>plus(mul(right,cos(2*PI*j/n)),mul(up,sin(2*PI*j/n))));
    this.rings([dirs.map(d=>plus(a,mul(d,r))),dirs.map(d=>plus(b,mul(d,s)))],col)
  }
  box([x,y,z],[w,h,d],col){
    this.rings([-1,1].map(e=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([a,b])=>[x+a*w*.5,y+h*e*.5,z+b*d*.5])),col)
  }
  seal(){this.v=new Float32Array(this.v);this.ix=new Uint32Array(this.ix);this.cache=null;return this}
 }
 // Compact matrices stored as column vectors plus translation.
 const vec=(m,x,y,z)=>[m[0]*x+m[3]*y+m[6]*z+m[9],m[1]*x+m[4]*y+m[7]*z+m[10],m[2]*x+m[5]*y+m[8]*z+m[11]];
 function xf([x,y,z],a=0,b=0,c=0,w=1,h=1,d=1){
   let u=sin(a),v=cos(a),l=sin(b),k=cos(b),s=sin(c),t=cos(c);
   return [w*k*t,w*k*s,-w*l,h*(t*l*u-s*v),h*(s*l*u+t*v),h*k*u,d*(t*l*v+s*u),d*(s*l*v-t*u),d*k*v,x,y,z]
 }
 function chain(A,B){
   let c=[];
   for(let i=0;i<12;i+=3)for(let j=0;j<3;j++)c[i+j]=A[j]*B[i]+A[j+3]*B[i+1]+A[j+6]*B[i+2]+(i===9?A[j+9]:0);
   return c
 }
 function bone(from,to,rad=1){
   let axis=sub(to,from),y=norm(axis),x=norm(cross(y,Math.abs(y[2])>.92?[0,1,0]:[0,0,1])),z=cross(x,y);
   return [...mul(x,rad),...axis,...mul(z,rad),...from]
 }
 let gpu=null,initialized=false;
 let buf,ctx,pixels,bytes,depth,temp=new Float32Array(65000),S,W,H,X,Y,lowX,lowY,highX,highY;
 function init(){
   if(!initialized){initialized=true;try{if(typeof forgeStage==="function")gpu=forgeStage()}catch(err){console.warn("3D renderer fallback",err)}}
   if(gpu?.lost)gpu=null;
   if(gpu||buf)return;
   S=quality=typeof navigator!=="undefined"&&navigator.maxTouchPoints?1.65:2.05;W=Math.ceil(710*S);H=Math.ceil(550*S);X=W/2;Y=465*S;
   buf=document.createElement('canvas');buf.width=W;buf.height=H;ctx=buf.getContext('2d');
   pixels=ctx.createImageData(W,H);bytes=new Uint32Array(pixels.data.buffer);depth=new Float32Array(W*H).fill(-1000)
 }
 function drawMesh(mesh,m){
  if(gpu){gpu.queue(mesh,m);return}
  const v=mesh.v,ix=mesh.ix;
  if(v.length>temp.length)temp=new Float32Array(v.length);
  for(let i=0;i<v.length;i+=3){
   let x=v[i],y=v[i+1],z=v[i+2],X3=m[0]*x+m[3]*y+m[6]*z+m[9],Y3=m[1]*x+m[4]*y+m[7]*z+m[10],Z3=m[2]*x+m[5]*y+m[8]*z+m[11];
   temp[i]=X+X3*S;temp[i+1]=Y+(-Y3*.994+Z3*.103)*S;temp[i+2]=Z3*.994+Y3*.103
  }
  for(let i=0;i<ix.length;i+=4){
   let a=ix[i],b=ix[i+1],d=ix[i+2],col=ix[i+3],x=temp[a],y=temp[a+1],z=temp[a+2],bx=temp[b],by=temp[b+1],cx=temp[d],cy=temp[d+1];
   let vx=bx-x,vy=by-y,vz=temp[b+2]-z,wx=cx-x,wy=cy-y,wz=temp[d+2]-z;
   let area=vx*wy-vy*wx;
   if(Math.abs(area)<.025)continue;
   const l=Math.max(1,Math.ceil(Math.min(x,bx,cx))),r=Math.min(W-2,Math.floor(Math.max(x,bx,cx))),top=Math.max(1,Math.ceil(Math.min(y,by,cy))),end=Math.min(H-2,Math.floor(Math.max(y,by,cy)));
   if(l>r||top>end)continue;
   if(l<lowX)lowX=l;if(top<lowY)lowY=top;if(r>highX)highX=r;if(end>highY)highY=end;
   let e=1/area,dz=(vz*wy-wz*vy)*e,dh=(vx*wz-wx*vz)*e;
   let nz=1/Math.sqrt(1+S*S*(dz*dz+dh*dh));
   // Warm key, cold sky reflection and a narrow metallic edge.
   let nx=dz*S*nz,ny=dh*S*nz,ndl=.42*nx+.74*ny+.52*nz;
   let cr=col>>>16,cg=col>>8&255,cb=col&255;
   const gold=cr>153&&cr>cb*1.32&&cg>94&&cr/cg<1.58;
   const steel=cb>104&&cb>cr&&cg>cr*.84&&cb<cg*1.55;
   const metal=gold||steel;
   const refl=ny*nz,peak=.27*nx+.49*ny+.828*nz;
   const under=Math.max(.46,Math.min(1.12,.86+(Y-y)/S*.00076+z*.0012));
   let lit=(metal?.42:.58)+Math.max(-.32,ndl)*(metal?.54:.485);
   if(metal)lit+=(refl>.24?.185:refl<-.1?-.155:0);
   lit*=under;
   const rim=Math.min(.54,Math.max(0,.54-nz)*(.47+.55*Math.abs(nx)));
   const spec=Math.max(0,peak-.942)*(metal?1940:504)+Math.max(0,-.82*nx+.56*ny-.66)*(metal?195:69);
   let red=Math.min(255,cr*lit+spec+rim*97),green=Math.min(255,cg*lit+spec*.91+rim*160),
       blue=Math.min(255,cb*(.156+.87*lit)+spec*.84+rim*237+3);
   let rgba=0xff000000|(blue<<16)|(green<<8)|red;
   let sx=wy*e,sy=-wx*e,tx=-vy*e,ty=vx*e;
   for(let j=top;j<=end;j++){
    let t=sx*(l-x)+sy*(j-y),u=tx*(l-x)+ty*(j-y),Z=z+dz*(l-x)+dh*(j-y),off=j*W+l;
    for(let k=l;k<=r;k++,off++,t+=sx,u+=tx,Z+=dz){
     if(t>=-.00015&&u>=-.00015&&t+u<=1.00015&&Z>=depth[off]){if(col===0x1000000){
       const U=(192+(v[a]+t*(v[b]-v[a])+u*(v[d]-v[a]))*4)|0,V=(224-(v[a+1]+t*(v[b+1]-v[a+1])+u*(v[d+1]-v[a+1]))*4)|0;
       let clr=mesh.skinMap[U+384*V],L=.96+.145*Math.max(0,ndl);
       // Four-tap footprint keeps fine brows and eyelids from sparkling in motion.
       const stride=S>1.8?1:2,j0=U+384*V;
       const A=mesh.skinMap[j0-stride-384*stride],B=mesh.skinMap[j0+stride-384*stride],C=mesh.skinMap[j0-stride+384*stride],D=mesh.skinMap[j0+stride+384*stride];
       const rb=0xff00ff,gg=0xff00;
       clr=((((A&rb)+(B&rb)+(C&rb)+(D&rb))>>>2)&rb)|((((A&gg)+(B&gg)+(C&gg)+(D&gg))>>>2)&gg);
       bytes[off]=0xff000000|(Math.min(255,(clr&255)*L)|0)|(Math.min(255,(clr>>8&255)*L)<<8)|(Math.min(255,(clr>>16&255)*L)<<16)
     }else bytes[off]=rgba;depth[off]=Z}
    }
   }
  }
 }
 function ink(key){
   for(let y=lowY;y<=highY;y++)for(let j=y*W+lowX,end=y*W+highX;j<=end;j++){
    let z=depth[j];if(z< -999)continue;
    if(z-Math.min(depth[j-1],depth[j+1],depth[j-W],depth[j+W])>24)bytes[j]=0xff261727
   }
   if(key){keep(key);return}
   ctx.putImageData(pixels,0,0,lowX-6,lowY-6,highX-lowX+13,highY-lowY+13);
 }
 const built=new Map();
 function build(u){
  const id=u.id,s=styles[id],{main,metal,trim,gem,dark,skin,slender,heavy,robe}=s;
  let part={},m;
  const make=(key,fn)=>{m=new Mesh;fn();part[key]=m.seal()};
  const shell=(y,r,d,H,color,r2=r,d2=d,x=0,z=0,n=12)=>m.lathe([x,y,z],[[0,r,d],[H,r2,d2]],color,n);
  const o='#212134',gold=shade(trim,.81),edge=shade(metal,1.34),cloth=shade(main,.65),fur='#e4d6b9';
  const silk=robe||id===0||id===37, b=s.bulk;
  const badge=(x,y,z,n,col)=>{
    let p=[x,y,z+n*.32],r=[[x,y+n,z],[x+n*.8,y,z],[x,y-n,z],[x-n*.8,y,z]];
    for(let i=0;i<4;i++)m.tri(p,r[i],r[(i+1)%4],col)
  };
  const layer=(a,b,from,to,r,R,col)=>m.tube(vMix(a,b,from),vMix(a,b,to),r,R,col,9);
  make('head',()=>head3D(m,u,s));
  make('weapon',()=>equip3D(m,u,s,false));
  if(['dualJi','dualSword','claws','shield'].includes(u.type))make('second',()=>equip3D(m,u,s,true));
  make('body',()=>armour3D(m,u,s,'body'));
  const has=(...ids)=>ids.includes(id),lady=has(11,26,37,46),sage=has(1,9,13,31,37,41);
  const steel=has(1,2,5,7,8,13,17,18,23,32,44),band=steel?'#d9edff':trim;
  const plate=id===2?'#7692b5':id===36?'#402936':id===4?'#d6d9df':metal;
  const lining=shade(main,.57),night=shade(plate,.48),shine=shade(plate,1.25);
  const sides=[-1,1];
  function motif(point,h,w,fill,top=band){
    let a=point(0,-h),b=point(w,0),d=point(0,h),e=point(-w,0),mid=point(0,0,2);
    m.tri(a,b,mid,fill);m.tri(b,d,mid,shade(fill,.73));
    m.tri(d,e,mid,fill);m.tri(e,a,mid,top)
  }
  // Articulated lamellae, split skirt, woven hem and embroidered silk tabard.
  // Layered rows of small convex scales on a curved panel. Their alternating
  // seams and bevels catch a travelling highlight as the leg changes angle.
  function lamellae(point,warm){
    for(let j=0;j<5;j++)for(let i=0;i<4;i++){
      let x=.13+.244*i+.029*(j%2),y=.045+j*.153;
      const pt=(u,v,z)=>point(x+u*.112,y+v*.15,2.65+z);
      const top=pt(0,0,1.15),base=pt(0,1,1.86),edge=pt(0,1.12,1.68);
      for(let d of sides){
        let a=pt(d,0,.34),b=pt(d,.76,1),c=pt(d,.82,.98);
        m.quad(top,a,b,base,d<0?shade(plate,.67):shade(plate,.96));
        m.quad(b,base,edge,c,warm?gold:shine)
      }
    }
  }
  make('skirt',()=>{
    shell(-17,32,22,22,night,25,17);
    let long=robe||id===0, end=long?115:lady?80:heavy?67:85;
    const fold=(a,t,pad=0)=>{
      let side=Math.sin(a),front=Math.cos(a),flute=Math.cos(13*a+.36*t);
      let span=26+t*26+pad+3.6*flute*t;
      return [side*span,4-t*(end+6*Math.cos(7*a)-front*8),front*(18+30*t+pad+4*flute*t)-20*t*t]
    };
    for(let i=0;i<24;i++){
      let a=.65+4.99*i/24,z=.65+4.99*(i+1)/24;
      const marks=[0,.47,.88,.94,.97,1];
      for(let j=0;j<5;j++){
        let h=marks[j],k=marks[j+1],color=[i%2?main:shade(main,.83),main,lining,band,lining][j];
        m.quad(fold(a,h),fold(z,h),fold(z,k),fold(a,k),color)
      }
    }
    for(let e of sides){
      for(let j=0;j<(sage?1:3);j++){
        const a=.23+.68*j,z=a+.69,l=(sage?96:robe?64:heavy?50:58)+(j===1?4:0);
        const platePos=(r,t,pad=0)=>{
          let th=a+(z-a)*r-.075*t, taper=Math.pow(t,.8);
          return [e*(27+23*taper+pad)*sin(th),3-t*(l+5*cos((r-.5)*4)),(19+24*taper+pad)*cos(th)+5*taper]
        };
        if(!sage&&!robe&&j!==2)lamellae(platePos,false);
        const strips=sage?[0,.93,1]:[0,.21,.44,.68,.92,1];
        for(let n=1;n<strips.length;n++){
          let a=strips[n-1],d=strips[n],last=n===strips.length-1;
          for(let k=0;k<3;k++){
            let p=k/3,q=(k+1)/3;
            let color=last?(sage?band:gold):sage?main:n%2?plate:shade(plate,.78);
            m.quad(platePos(p,a),platePos(q,a),platePos(q,d,1.55),platePos(p,d,1.55),color);
            if(!sage&&!last)m.quad(platePos(p,d-.023,1.8),platePos(q,d-.023,1.8),platePos(q,d,1.8),platePos(p,d,1.8),n===4?band:shine)
          }
          if(!sage&&!last)for(let k of [.09,.91])m.ball(platePos(k,d-.07,1.6),[1.24,1.24,1.24],band,5,3);
          for(let k of [0,1])m.tube(platePos(k,a,1),platePos(k,d,1.7),1.15,1,band,4)
        }
      }
    }
    const len=sage?119:long?103:lady?73:id%3===2?76:91;
    const hem=(r,t,pad=0)=>[r*(12+5*sin(t*2.7))+t*t*5,5-len*t+14*t*t*Math.abs(r),
      20+24*Math.pow(t,.72)+pad-3*r*r+1.4*cos(6*r)];
    for(let h of sides)for(let j=0;j<4;j++)for(let n=0;n<3;n++){
      let t=j/4,T=t+.25,l=h*[0,.72,.88][n],r=h*[.72,.88,1][n];
      m.quad(hem(l,t),hem(r,t),hem(r,T),hem(l,T),[main,lining,band][n]);
      if(j===3)m.quad(hem(l,.963,1),hem(r,.963,1),hem(r,1,1),hem(l,1,1),band)
    }
    for(let i of sides){
      const pts=[hem(0,.81,1),hem(.61*i,.64,1),hem(.4*i,.49,1),hem(.15*i,.58,1)];
      for(let j=1;j<4;j++)m.tube(pts[j-1],pts[j],1,j===3?.12:1,band,4)
    }
    motif((x,y,z=0)=>{let p=hem(x/16,.38+y/len,1.4+z);return p},11,5,band);
  });
  // A swept, fluted silk mantle. Each pleat opens at a different angle.
  make('cape',()=>{
    const long=id===0||id===2||id===36||sage;
    const width=sage?44:heavy?56:46,len=long?203:lady?167:id%3===1?153:181;
    const burgundy=id===36,blue=id===2;
    const thread=steel?'#aec5ec':'#ce9353',base=blue?'#174bb9':burgundy?'#b40f1c':main;
    const pt=(a,t,raise=0)=>{
      const theta=a*14+1.64*t+.22*cos(a*4),wave=sin(theta+1.2*t);
      const arc=cos(a*3.83+1.2*t);
      let widthAt=width+51*t-16*sin(t*3.8),z=12*a*a-12*t;
      return [a*widthAt+7*sin(6.7*t)-26*t*t,
        -t*(len-31*a*a+12*cos(7*a)+5*wave+14*arc)+t*t*18*sin(3*a+1.4),
        z-(5+8*t)*wave-22*t*t*arc-t*(62+18*t)+raise]
    };
    const n=40,levels=[0,.12,.3,.48,.62,.74,.83,.86,.874,.895,.91,.947,.965,.979,1];
    let prev=[];
    for(let j=0;j<levels.length;j++){
      const t=levels[j],row=Array.from({length:n+1},(_,k)=>pt(2*k/n-1,t));
      if(j>0)for(let k=0;k<n;k++){
        let r=(2*k+1)/n-1;
        const lit=.76+.26*sin(r*14+1.64*t)+.11*cos(r*7-5*t);
        let col=j===8||j===12||j===14?thread:j===10||j===13?shade(base,.45):base;
        m.quad(prev[k],prev[k+1],row[k+1],row[k],shade(col,lit*(.72+.25*sin(t*2.5))))
      }
      prev=row
    }
    // A continuous stepped meander embroidered above the rolled hem.
    for(let j=0;j<30;j++){
      let x=j/15-1;
      for(let k of [-1,1]){
        const p=(f,t)=>pt(x+f/15,.749+.094*t,k*1.47);
        const points=[[0,.6],[.34,.06],[1,.68],[.72,.9],[.46,.66],[.62,.43]];
        for(let i=1;i<points.length;i++){
          let [s,t]=points[i-1],[a,b]=points[i];
          m.quad(p(s,t),p(s,t+.085),p(a,b+.085),p(a,b),shade(thread,.84))
        }
      }
    }
    for(let side of sides)for(let j=0;j<16;j++)m.tube(pt(side,j/16),pt(side,(j+1)/16),.85,.92,thread,4)
  });
  for(let e of sides)make('shoulder'+e,()=>armour3D(m,u,s,'pauldron',e));
  make('thigh',()=>{
    m.lathe([0,0,0],[[0,15,16],[.18,18,18],[.56,16,16],[.79,13,14],[1,11,12]],id===1?'#adb9d7':o,12);
    shell(.61,15,16,.055,lining);shell(.67,14.8,15.8,.025,band);
  });
  make('shin',()=>{
    m.lathe([0,0,0],[[0,12.3,13],[.27,14,15],[.56,12,13],[.88,9,10],[1,10,11]],night,12);
    for(let h of [.18,.75,.84])shell(h,h<.4?14.5:11,h<.4?15.5:12,.048,h===.75?main:band);
    for(let e of sides){
      m.quad([0,.085,18],[e*12,.14,10],[e*8,.68,8],[0,.88,13],e===1?plate:shine);
      m.tri([0,.105,18.3],[e*5,.26,16],[0,.83,13.8],e===1?band:gold)
    }
  });
  make('arm',()=>{
    let fabric=sage?main:robe?lining:has(3,15,16,45,46)?skin:night;
    m.lathe([0,0,0],[[0,13,14],[.35,15,14],[.67,14,13],[.86,11,12],[1,10,10]],fabric,12);
    for(let h of [.51,.7,.8])shell(h,15-h,14.4-h,.065,h===.7?band:lining,14-h,14-h);
    if(sage||robe){
      shell(.46,14,14,.64,main,sage?23:19,sage?23:19);
      shell(1,sage?23:19,sage?23:19,.07,band)
    }
  });
  make('brace',()=>{
    shell(0,11,11,1,night,8.7,9);
    shell(.13,13,13,.58,sage?lining:plate,10,10);
    for(let h of [.11,.24,.7,.86])shell(h,h<.4?13.65:10.6,h<.4?13.65:10.6,.065,h===.24?lining:band);
    for(let e of sides){
      m.tri([0,.1,14],[e*10,.22,10],[0,.82,11.5],e>0?shine:plate);
      m.tri([0,.15,14.6],[e*5,.23,13.5],[0,.66,12.7],e>0?gold:band)
    }
  });
  make('boot',()=>{
    shell(-13,13,23,4,'#151424',13,24,0,7,12);
    shell(-9,13,24,2,gold,13,24,0,7);
    m.lathe([0,0,7],[[-8,13,24],[-3,13,24],[3,12,20],[7,11,14]],night,12);
    shell(0,12,14,14,night,10,11);
    m.ball([0,0,21],[12.4,6.7,11.2],plate,10,5);
    for(let e of sides){
      m.tri([0,2,33],[0,9,16],[e*12,0,24],e>0?shine:plate);
      m.tube([0,3,32],[e*12,2,20],1.25,1,band,5)
    }
    shell(7,12.5,13.4,3.1,gold)
  });
  make('knee',()=>{
    m.ball([0,0,0],[14.3,13,16],night,10,5);
    motif((x,y,z=0)=>[x,y,13+z-3*Math.abs(x/15)],17,15,plate);
    motif((x,y,z=0)=>[x,y,16+z-2*Math.abs(x/12)],12,10,band);
    motif((x,y,z=0)=>[x,y,19+z],8,6,plate)
  });
  make('hand',()=>{
    let glove=robe||lady?skin:'#442c2e';
    m.ball([0,0,0],[9.6,10.8,10.6],glove,9,5);
    for(let i=-1.5;i<=1.5;i++)m.tube([-6,i*4.3,5],[5,i*4.3,7],2.65,2.8,glove,7);
    m.tube([-6,7.5,6],[3,3,9],3.7,3,glove,7);
    if(!robe){m.ball([0,0,-7],[9,9,5],plate,9,4);m.ball([0,0,-11],[5,5,2],band,7,3)}
  });
  make('elbow',()=>m.ball([0,0,0],[11.5,11.5,11.5],robe?lining:night,9,4));
    // Separate satin streamers anchored under the scarf. The wide cloth
  // changes section along its length so the edge curls over itself.
  for(let side of sides)make('scarf'+side,()=>{
    const cold=id===2||id===4||id===44,cloth=cold?'#1257dc':id===36?'#df0714':main;
    const tone=shade(cloth,.55),light=shade(cloth,1.39);
    let prev,top=side===-1, length=top?164:128;
    if(sage)length*=.82;
    for(let i=0;i<=24;i++){
      const t=i/24,q=t*length,a=4.6*t+(top?.7:-.36);
      const pos=r=>{let tilt=sin(7.8*t+(top?.41:1.4))*.90,
        w=(top?9.5:6.8)*(1+.23*sin(5*t))*(1-.71*t**5);
        return [side*(8+q*.35)+15*sin(a*1.72)+w*r*sin(tilt),21*sin(a)+7*sin(a*2.43)-42*t*t+(top?9:-12)*t+r*w*cos(tilt),-q+7*t*t*r]};
      let row=[-1,-.72,.2,.92,1].map(pos);
      if(i)for(let k=0;k<4;k++)m.quad(prev[k],prev[k+1],row[k+1],row[k],
        k===0?tone:k===3&&i<22?(id===2?'#9dc8f8':band):k===2?light:cloth);
      prev=row
    }
  });
  // Flexible coat panels and embroidered edges hang from the waist.
  for(let side of sides)make('train'+side,()=>{
    let prev;
    for(let j=0;j<=20;j++){
      const t=j/20;
      let row=[-1,-.95,-.79,-.45,.14,.62,.90,.97,1].map(r=>{
        let pleat=(5+10*t)*sin(6*r+4*t), flare=28+t*57+pleat,span=r*(21+t*18);
        return [side*(flare+span*.17-13*t),5-t*(sage?151:robe?137:lady?119:102)-17*t*(1-r*r)+side*t*6,
          -4-73*t*t+span-23*t+3*pleat*.27]
      });
      let col=[band,lining,shade(main,.77),main,shade(main,.74),main,lining,band];
      if(j)for(let k=0;k<8;k++)m.quad(prev[k],prev[k+1],row[k+1],row[k],j===19?band:j===20?lining:col[k]);
      prev=row
    }
  });

  if(built.size>7){const first=built.keys().next().value;gpu?.dispose(built.get(first));built.delete(first)}
  built.set(id,part);return part
 }
// A small, bounded cache for common poses on devices without WebGL 2.
// Never reuse an image between camera angles. Gameplay time is independent
// of the sampling used for breathing, walking and short recovery poses.
 const frames=new Map(),pixelLimit=9*1024*1024;
 let used=0,lastFrame=null,quality=1;
 function sample(u,angle,time,scale){
   if(scale>1.5||u.show&&angle!==.64)return '';
   const mode=u.mode;
   let frame;
   if(mode==='idle'||mode==='block')frame=Math.round((time*2.7+u.id*.78)*8/PI)%16;
   else if(mode==='walk')frame=Math.round(u.walk*1.67*8/PI)%16;
   else if(mode==='hurt'||mode==='fall'||mode==='dash')frame=Math.round(u.t*15)%4;
   else if(mode==='attack'||mode==='special'||mode==='pursue')frame=[u.chain,u.len,Math.round(u.t*32)].join('/');
   else return '';
   return [u.id,mode,u.show?1:0,angle,frame].join(':')
 }
 function keep(key){
   const left=lowX-1,top=lowY-1,w=highX-lowX+3,h=highY-lowY+3;
   const img=document.createElement('canvas');img.width=w;img.height=h;
   img.getContext('2d').putImageData(pixels,-left,-top,left,top,w,h);
   while(used+w*h>pixelLimit&&frames.size){
     let first=frames.keys().next().value,f=frames.get(first);
     frames.delete(first);used-=f.img.width*f.img.height;f.img.width=f.img.height=0;
   }
   lastFrame={img,x:(left-X)/S,y:(top-Y)/S,w:w/S,h:h/S};
   used+=w*h;frames.set(key,lastFrame)
 }
 function draw(c,u,x,y,scale,angle,time,reuse=false){
   init();
   if(reuse){
     if(gpu)gpu.blit(c,x,y,scale);else blit(c,x,y,scale);
     return
   }
   const key=gpu?'':sample(u,angle,time,scale);
   lastFrame=key&&frames.get(key);
   if(lastFrame){
     frames.delete(key);frames.set(key,lastFrame);
     blit(c,x,y,scale);return
   }
   if(!gpu)S=u.show||scale>1.5?quality:Math.min(quality,1.68);
   let p=built.get(u.id)||build(u),s=styles[u.id],b=s.bulk*(s.heavy?.965:s.slender?.95:.978),mode=u.mode,t=u.t||0;
   if(!gpu){
     for(let row=lowY;row<=highY;row++){
       let start=row*W+lowX,end=row*W+highX+1;
       bytes.fill(0,start,end);depth.fill(-1000,start,end)
     }
     lowX=W;lowY=H;highX=highY=0
   }
   const beat=sin(time*2.7+u.id*.78),running=mode==='walk',step=running?sin(u.walk*1.67):0;
   const air=mode==='pursue',sprint=mode==='dash',hurt=mode==='hurt'||mode==='fall',guard=mode==='block'||(mode==='special'&&u.kind==='counter');
   const special=mode==='special'&&!guard,superHit=mode==='windup',hit=mode==='attack'||special||air||superHit;
   const prep=superHit?.38:air?.225:special?.205:u.chain===3?.17:.105;
   const f=hit?cl(t/prep):0, swing=hit?cl((t-prep*.48)/(.67*prep)):0,follow=hit?cl((t-prep*1.12)/Math.max(.12,(u.len||.43)-1.12*prep)):0;
   const wind=f<.49?f*2.04:(1-swing),slash=Math.sin(swing*PI*.5)*(1-follow*follow);
   const stab=['spear','ji','guandao','staff'].includes(u.type),up=special&&u.kind==='launch',cast=special&&['orb','fire','bolt','spread'].includes(u.kind);
   const twirl=special&&(u.kind==='spin'||u.kind==='flurry')?2*PI*cl(t/(u.len||.58)):0;
   const lady=[11,26,37,46].includes(u.id),sage=[1,9,13,31,37,41].includes(u.id),show=u.show===true;
   const kind=u.type,fan=kind==='fan',bow=kind==='bow',hammer=kind==='hammer'||kind==='axe';
   const pole=stab&&kind!=='staff',twin=kind==='dualJi'||kind==='dualSword'||kind==='claws';
   const sway=sin(time*1.7+u.id),guarding=mode==='idle'&&!show;
   let floor=(s.heavy?158:lady?173:166)+beat*1.1+(running?Math.abs(step)*10-8:0)
     -(guard?54:sprint?62:hurt?32:guarding?(sage?12:28):0)-wind*21-slash*32;
   const tip=(running?.36:sprint?.77:hurt?-.52:guard?.29:guarding?(sage?.08:.145):-.061)+.45*slash-.285*wind;
   const spin=angle+twirl,ax=xf([0,0,0],0,spin);
   const baseYaw=show?(sage?-.03:bow?-.19:-.22):(sage?-.18:-.25);
   const yaw=baseYaw-.19*step+.59*slash-.59*wind+.036*beat;
   const hip=chain(ax,xf([0,floor,0],tip,yaw,(show?.037:0)+beat*.01-.11*wind));
   const torso=chain(hip,xf([0,0,0],0,0,0,b,1.108,b));
   drawMesh(p.body,torso);
   drawMesh(p.skirt,chain(ax,xf([0,floor,0],-.05-.19*slash-.12*step,-.065+slash*.15,.015*sway,b,1.13,b)));
   const gust=Math.min(1,(sprint?1:running?.65:.12)+slash*.83+.056*sin(time*3.6));
   const capeTilt=.46*gust+.033*sin(time*2+u.id)-tip*.67;
   for(let e of [-1,1]){
     let flow=sin(time*4.7+u.id+.8*e);
     drawMesh(p['train'+e],chain(ax,xf([0,floor,0],.055+gust*.49+.054*flow,.12*e+.21*slash,.06*e*sway,b,1,b)));
     drawMesh(p['scarf'+e],chain(hip,xf([0,92,-13],-.67*tip+.27*gust+.127*flow+.09,-.11+.16*e+.12*sway,e*.24+.16*flow,b,b,b)))
   }
   drawMesh(p.cape,chain(hip,xf([0,89,-18*b],capeTilt,-.16+.105*sway,-.111+.086*sin(time*2.4),b*1.025,1.035,1.06)));
   const hs= (lady?.471:s.heavy?.535:.497),yawFace=show?-.14: -.183;
   drawMesh(p.head,chain(hip,xf([0,131.5,2.5],-.84*tip+(hurt?-.28:0)+beat*.018-.021,yawFace-.78*yaw+.034*sway,-.045+.033*beat,hs*.95,hs*1.043,hs)));
   for(let side of [-1,1]){
     const hipJoint=[side*17*b,floor-4,side*5];
     const stride=show?(sage?16:lady?32:44):guard?77:sprint?109:sage?48:67;
     const foot=[side*((show?lady?19:sage?20:27:31)*b+slash*8),13,side*(running?step*78:stride+slash*26-wind*8)];
     foot[1]+=running?Math.max(0,side*cos(u.walk*1.67))*38:air?side>0?54:10:0;
     const knee=vMix(hipJoint,foot,.52);
     knee[2]+= (side===1?26:6)+Math.max(0,153-floor)*.49+Math.max(0,foot[1]-14)*.61;
     knee[0]+=side*(guard?15:side===1?9:13);
     drawMesh(p.thigh,chain(ax,bone(hipJoint,knee,b)));
     drawMesh(p.shin,chain(ax,bone(knee,foot,b)));
     drawMesh(p.knee,chain(ax,xf(knee,0,side*.37,0,b,1,b)));
     drawMesh(p.boot,chain(ax,xf(foot,foot[1]>17?.41:0,side===1?.37:-1.02,0,b*.83,1,b*.92)))
   }
   // Express the weapon as an axis through the palm. Both hands follow the
   // same shaft in the wind-up, strike and recovery, including at oblique views.
   let h=[-47*b,15+beat*2,33],otherHand=[46*b,23+beat,36];
   let a=1.58,twist=.88,roll=0;
   if(pole||hammer){
     h=[-56*b,(show?5:14)+beat*2.7,27];
     a=(kind==='ji'?.94:kind==='guandao'?1.11:hammer?1.08:1.075)+.023*sway;
     twist=show?1.21:.82;
     if(hammer){h=[-35*b,(show?14:19)+beat*1.2,32];a=1.38}
     if(!show){h[2]+=12;a+=.14}
     if(show&&u.id===36){h=[-62*b,21+beat*2,23];a=.35;twist=-1.38}
     if(show&&u.id===2){h=[-54*b,33+beat,21];a=1.71;twist=1.22}
     if(show&&u.id===0){h=[-57*b,6+beat,33];a=1.02;twist=1.26}
   }else if(kind==='staff'){
     h=[-66,26+beat,28];a=.15;twist=-1.1;otherHand=[41,35,32];
   }else if(fan){
     h=[-36*b,13+beat,48];a=1.26;twist=.98;otherHand=[39,33,29]
   }else if(bow){
     h=[54*b,26+beat,54];a=show?.29:.14;twist=show?1.25:.69;otherHand=[-42*b,22,29]
   }else if(kind==='whip'||kind==='nunchaku'){
     h=[-46,14+beat,21];a=.66;twist=-1.92;roll=-.1;
   }else if(twin){
     h=[-46*b,13+beat,28];a=2.2;twist=-1.94;
     otherHand=[49*b,26+beat,46]
   }else if(show){
     h=[-48*b,13+beat,25];a=2.23;twist=-2.11;otherHand=[43*b,33+beat,21]
   }else{
     a=1.14;h=[-45*b,19+beat,45];
   }
   if(running||sprint){
     h=[-49*b,38,-16+step*28];otherHand=[44*b,52,46-step*39];a=stab?1.43:2.38;twist=stab?.31:-2.24
   }
   if(guard){h=[-33,51,67];otherHand=[26,70,52];a=.46;twist=1.45}
   if(hurt){h=[-72*b,14,7];otherHand=[71*b,33,6];a=1.86;twist=.24}
   if(hit){
     const high=u.chain===2||up;
     h=vMix(h,stab?[-58,64,-19]:[-54,116,12],wind);
     h=vMix(h,[-28,high?82:53,82],slash);
     otherHand=vMix(otherHand,[59,43,-32],slash);
     a=lerp(a,up?1.93:stab?.36:-.65,wind);
     a=lerp(a,high?.58:air?1.92:stab?1.48:1.88,slash);
     twist=lerp(twist,stab?.68:.1,wind);twist=lerp(twist,-.09,slash);
     if(cast){
      a=.18;twist=.14;h=[-31,63,lerp(54,95,slash)];otherHand=[26,67,lerp(44,4,wind)];
      if(bow){otherHand=[-3,69,21+slash*30];h=[24,62,79];twist=-.06}
     }
   }
   if(kind==='shield')otherHand=[39,42,guard?81:54];
   const grip=xf(h,a,twist,0,1,pole?(show?(u.id===36?1.09:1.19):1.16):1,1);
   if(bow&&(cast||mode==="idle"))otherHand=vec(grip,0,0,-59);
   const twoHands=(pole||hammer)&&!hurt&&!sprint&&!running&&!guard&&!cast;
   if(twoHands&&!(show&&u.id===36)){
     const reach=lerp(hammer?(kind==='hammer'?48:63):78,29,slash);
     otherHand=vec(grip,0,reach,0);
     if(otherHand[2]>91)otherHand=vec(grip,0,Math.max(21,(91-h[2])/grip[5]),0)
   }
   for(let side of [-1,1]){
     const primary=bow?side>0:side<0;
     const A=[side*41*b,87,0],B=primary?h:otherHand,C=vMix(A,B,.5);
     const slack=Math.sqrt(Math.max(40,47**2-Math.hypot(...sub(A,B))**2/4));
     const out=sub(B,A),dir=norm(out),aim=[side*.59,-.88,-.55];
     const perp=norm(sub(aim,mul(dir,aim[0]*dir[0]+aim[1]*dir[1]+aim[2]*dir[2])));
     const elbow=plus(C,mul(perp,slack));
     drawMesh(p.arm,chain(hip,bone(A,elbow,b)));
     drawMesh(p.brace,chain(hip,bone(elbow,B,b)));
     drawMesh(p.elbow,chain(hip,xf(elbow,0,0,0,b,b,b)));
     drawMesh(p['shoulder'+side],chain(hip,xf(A,tip*.21,0,-side*.079,b*1.09,1.06,b*1.10)));
     drawMesh(p.hand,chain(hip,(primary||twoHands)?xf(B,a,twist,0,b*.87,b*.88,b*.87):xf(B,0,side*.42,.27,b*.87,b*.89,b*.87)))
   }
   drawMesh(p.weapon,chain(hip,grip));
   if(p.second)drawMesh(p.second,chain(hip,xf(otherHand,kind==='shield'?.09:1.16-slash*1.58,kind==='shield'?-.12:1.25,.03)));
   if(gpu){gpu.render(c,x,y,scale);return}
   ink(key);blit(c,x,y,scale)
 }
 function blit(c,x,y,scale){
   if(lastFrame){let f=lastFrame;c.drawImage(f.img,x+f.x*scale,y+f.y*scale,f.w*scale,f.h*scale);return}
   let left=lowX-1,top=lowY-1,w=highX-lowX+3,height=highY-lowY+3;
   c.drawImage(buf,left,top,w,height,x+(left-X)*scale/S,y+(top-Y)*scale/S,w*scale/S,height*scale/S)
 }
 function height(id){return id===36?372:[4,5,8,14,18,22,29,32,40,42,44,47].includes(id)?353:341}
 return {draw,styles,height}
})();
