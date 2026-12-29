'use strict';
// WebGL 2 portrait stage: smooth normals within bevels, warm key light,
// moonlit rim, dynamic self-shadowing. The CPU path shares all rig geometry.
// Surface coordinates stay on the articulated part, including through a spin.
// The atlas is shared by the GPU and CPU. The relief is sampled only on
// the corresponding materials, never on faces, open skin or inlaid stones.
let ornamentPixels;
function ornamentMap(){
 if(ornamentPixels)return ornamentPixels;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 if(typeof art!=='undefined'&&art.chasing?.width){
   ctx.imageSmoothingQuality='high';ctx.drawImage(art.chasing,0,0,512,512)
 }else{
   ctx.fillStyle='#818181';ctx.fillRect(256,0,256,256);ctx.fillRect(0,256,256,256);
 }
 return ornamentPixels=ctx.getImageData(0,0,512,512).data
}
// The silver dragon and gilt mask are original motifs from this game's
// cover. Project their colour onto the curved shoulder relief in its
// own local UVs. Normals, silhouettes, rotation and shadows remain 3D.
const repousses=[];
function emboss(gold){
 const img=typeof art==='undefined'?null:art.storm;
 if(!img?.width)return null;
 const n=gold?1:0;
 if(repousses[n])return repousses[n];
 const c=document.createElement('canvas');c.width=384;c.height=448;
 const g=c.getContext('2d',{willReadFrequently:true}),w=img.width/1672,h=img.height/941;
 g.imageSmoothingQuality='high';
 if(gold){g.translate(384,0);g.scale(-1,1)}
 const [x,y,sw,sh]=gold?[1228,502,373,330]:[26,410,343,328];
 g.drawImage(img,x*w,y*h,sw*w,sh*h,0,0,384,448);
 return repousses[n]=new Uint32Array(g.getImageData(0,0,384,448).data.buffer)
}
function garment(mesh,key,u,s){
 const {v,ix}=mesh;
 // Material 0 plain, 1 metal trim, 2 silk, 3 chased metal, 4 scale mail,
 // 5 dragon / 6 phoenix appliqué, 7 brocade, 8 lacquer, 9 damascened blade.
 mesh.fabric=key==="cape"?1:key.startsWith("scarf")?2:key.startsWith("train")?3:0;
 const uv=mesh.st=new Float32Array(v.length);
 const kind=mesh.coat=new Uint8Array(ix.length/4);
 const cape=key==='cape',coattail=key.startsWith('train'),scarf=key.startsWith('scarf'),
   shoulder=key.startsWith('shoulder'),body=key==='body',head=key==='head',
   skirt=key==='skirt',weapon=key==='weapon'||key==='second',
   shaft=key==='arm'||key==='brace'||key==='shin'||key==='thigh',shin=key==='shin',brace=key==='brace',
   side=key.endsWith('-1')?-1:1;
 const phoenix=[1,9,11,20,23,25,26,31,37,41,46].includes(u.id);
 const crest=phoenix?6:5;
 if(head)mesh.fabric=4;
 const dragon=shoulder&&[2,7,14,32,44].includes(u.id),beast=shoulder&&[3,15,16,19,28,36,38,40,43].includes(u.id);
 const detail=(dragon||beast)&&emboss(beast);
 const localScale=u.id===2||u.id===36?1.105:1;
 if(detail)mesh.skinMap=detail;
 const len=u.id===0||u.id===2||u.id===36||[1,9,13,31,37,41].includes(u.id)?203:
    [11,26,37,46].includes(u.id)?167:u.id%3===1?153:181;
 for(let j=0;j<v.length;j+=3){
   const x=v[j],y=v[j+1],z=v[j+2];
   let a=x+.4*z,b=-y;
   if(cape){
     const uv=mesh.loom?.[j];
     if(uv){a=.5+(uv[0]+.08)*.52;b=.5+(uv[1]-.443)/.652}
     else{a=-1;b=-1}
   }else if(coattail){
     a=.5+(z+.69*(-y)+4)/73;b=.5+(-y-70)/91
   }else if(scarf){
     a=(x+y*.4)/28;b=-z/40
   }else if(skirt){
     a=(x+.25*z)/62;b=-y/59
   }else if(shoulder){
     if(detail){
       const local=.744*(x*side/localScale-3.8)-.668*z/localScale;
       a=.5-local/53;b=.48-y/(53*localScale)
     }else{a=.5+(.744*x*side-.668*z)/41;b=.5-y/43}
   }else if(body){
     a=.5+(x+.21*z)/67;b=(102-y)/63
   }else if(shaft){
     a=(x+.43*z)/42;b=y*(shin?1.67:1.11)
   }else if(weapon){
     a=(x+z*.59)/23;b=-y/47
   }else if(head){
     a=(x+.44*z)/53;b=-y/49
   }else{a/=41;b/=38}
   uv[j]=a;uv[j+1]=b;uv[j+2]=z
 }
 if(weapon){
   let lead=0;
   for(let j=3;j<v.length;j+=3)if(v[j+1]>v[lead+1])lead=j;
   mesh.apex=[v[lead],v[lead+1],v[lead+2]]
 }
 const skin=parseInt(s.skin.slice(1),16);
 for(let j=0;j<ix.length;j+=4){
   const col=ix[j+3],r=col>>16,g=(col>>8)&255,b=col&255,light=Math.max(r,g,b);
   if(col===0x1000000||col===skin||body&&j<mesh.neckEnd)continue;
   const a=ix[j],d=ix[j+1],e=ix[j+2],y=(v[a+1]+v[d+1]+v[e+1])/3;
   const bright=(r>148&&g>94&&b<r*.85&&r<g*1.75)||(light>148&&Math.min(r,g,b)>light*.61);
   const dyed=(r>g*1.6&&r>b*1.42)||(b>r*1.84&&b>g*1.25)||(g>r*1.86&&g>b*1.02);
   let k=0;
   if(scarf)k=bright?1:7;
   else if(cape)k=bright&&y<-.78*len?1:crest;
   else if(coattail)k=bright?1:light<44?8:crest;
   else if(weapon)k=bright?9:dyed?2:light<87?8:3;
   else if(head)k=bright?1:dyed?2:0;
   else if(shoulder)k=s.robe&&!bright?7:light<48?8:3;
   else if(skirt)k=bright?1:dyed||s.robe||y<-60?7:4;
   else if(body)k=bright?3:dyed||s.robe?7:y<24?8:y>31&&y<78?4:3;
   else if(shaft)k=(shin||brace)&&!s.robe&&!dyed?3:bright?1:dyed||s.robe?7:8;
   else if(key==='boot'||key==='hand')k=bright?1:8;
   else k=bright?1:3;
   if(shoulder&&j>=mesh.applique)k=mesh.underFur?2:dyed?7:k;
   else if(detail){
     const front=.668*((v[a]+v[d]+v[e])*side/(3*localScale)-3.8)+.744*(v[a+2]+v[d+2]+v[e+2])/(3*localScale);
     if(front>11&&y>-22&&y<25)k=11
   }
   kind[j>>2]=k
 }
 mesh.loom=null;return mesh
}
// Save just the short history of each leading edge, in world space. Drawing
// it with the fighter (under the hands) keeps it in the right depth lane.
const bladeHistory=new WeakMap();
function bladeTrail(c,u,tip,x,y,scale,time){
 if(u.show||u.h===undefined||typeof c.createRadialGradient!=='function'||scale>1.5)return;
 if(!tip||!['attack','special','pursue','windup'].includes(u.mode)||u.type==='bow'||u.type==='fan'){
    bladeHistory.delete(u);return
 }
 const rootX=u.x||0,rootY=(u.y||0)-(u.h||0),facing=u.face||1;
 const loc={x:x+tip[0]*scale,y:y+tip[1]*scale,t:time,a:u.t,mode:u.mode,rootX,rootY,facing};
 let points=bladeHistory.get(u);
 const old=points?.[points.length-1];
 if(!old||old.mode!==u.mode||old.facing!==facing||old.a>u.t||time-old.t>.108||time<=old.t||
   Math.hypot(loc.x-old.x,loc.y-old.y)>294)bladeHistory.set(u,points=[]);
 while(points.length>7||points.length&&time-points[0].t>.112)points.shift();
 points.push(loc);
 const watt=shinePower(u);
 if(watt<.09||loc.y>y+6)return;
 const clr=Forge.styles[u.id].gem;
 c.save();c.globalCompositeOperation='lighter';
 const history=points.map(v=>({x:v.x+(v.rootX-rootX)*facing,y:v.y+v.rootY-rootY}));
 for(let i=1;i<history.length;i++){
   const p=history[i-1],q=history[i],k=i/history.length;
   const w=1.1+3.75*k;
   const dx=q.x-p.x,dy=q.y-p.y,v=Math.hypot(dx,dy);
   if(v<.2||v>169)continue;
   c.save();c.globalAlpha*=watt*k*(.265+.49*Math.min(1,v/36));
   const g=c.createLinearGradient(p.x,p.y,q.x,q.y);
   g.addColorStop(0,clr+'22');g.addColorStop(1,clr+'98');
   c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.lineWidth=w;c.strokeStyle=g;c.stroke();
   c.lineWidth=1.45;c.strokeStyle='#fffad5';c.stroke();c.restore()
 }
 c.translate(loc.x,loc.y);c.rotate(tip[2]);
 c.globalAlpha*=Math.min(.9,watt*1.24);
 const r=13+12*watt,ray=c.createRadialGradient(0,0,0,0,0,r);
 ray.addColorStop(0,'#fffddfcc');ray.addColorStop(.2,clr+'89');ray.addColorStop(1,clr+'00');
 c.fillStyle=ray;c.fillRect(-r,-r,2*r,2*r);
 c.fillStyle='#fffaeb';c.beginPath();c.moveTo(-r*1.7,0);c.lineTo(0,1.9);c.lineTo(.46*r,0);c.lineTo(0,-1.9);c.fill();
 c.restore()
}

function shinePower(u){
 if(u.mode==='hurt'||u.mode==='fall')return .67*Math.max(0,1-u.t*7);
 if(u.mode==='windup')return .5+.45*Math.sin(u.t*5);
 if(u.mode==='attack'||u.mode==='special'||u.mode==='pursue'){
   const t=u.t||0,normal=u.mode==='attack';
   const impact=normal?(u.chain===3?.18:.116):u.mode==='pursue'?.235:
     u.kind==='flurry'?.112+.157*Math.max(0,Math.min(2,Math.round((t-.112)/.157))):
     ({crush:.285,rush:.16,bolt:.17,counter:u.len<.4?.043:.24}[u.kind]||.215);
   return (normal?.46:.98)*Math.max(0,1-Math.abs(t-impact)*(normal?6.5:u.kind==='flurry'?9:4.5))
 }
 return 0
}

function forgeStage(){
 if(typeof WebGL2RenderingContext==="undefined")return null;
 const canvas=document.createElement('canvas');
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,depth:true,stencil:false,premultipliedAlpha:true,failIfMajorPerformanceCaveat:true});
 if(!gl||typeof gl.createVertexArray!=='function')return null;
 let scale=matchMedia('(pointer:coarse)').matches?1.88:2.2;
 const W=canvas.width=Math.ceil(708*scale),H=canvas.height=Math.ceil(600*scale);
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
 layout(location=4) in float fabric;
 uniform vec3 wind;
 // A travelling fold is pinned at the collars / seams and gets broader
 // toward free edges. The depth and colour passes deform the same vertices.
 vec3 drift(vec3 P){
   if(fabric<.5)return P;
   if(fabric==4.){
     float bend=clamp(max((-P.z-49.)/112.,(P.y-84.)/119.),0.,1.);
     float theta=wind.x*.87-4.8*bend+P.x*.009;
     return P+wind.y*bend*bend*vec3(5.*sin(theta),6.8*cos(theta),-4.*sin(theta*.8));
   }
   bool silk=fabric==2.;
   float w=clamp(silk?-P.z/142.:fabric==1.?-P.y/176.:-P.y/110.,0.,1.);
   float phase=wind.x-7.2*w+.022*P.x;
   float force=wind.y*w*w;
   vec3 change=vec3(6.*cos(phase),silk?14.*sin(phase):3.*sin(phase),silk?0.:11.*cos(phase+.035*P.x));
   return P+force*change;
 }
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
 void main(){gl_Position=vec4(sunCoord((model*vec4(drift(P),1.)).xyz),1.);}`,
 shared+'void main(){}');
 const coat=program(shared+position+`
 layout(location=1) in vec3 N;
 layout(location=2) in vec3 C;
 layout(location=3) in vec3 detail;
 out vec3 surface;
 out vec3 normal;
 out vec3 albedo;
 out vec3 position;
 out vec2 uv;
 void main(){
   vec3 p=(model*vec4(drift(P),1.)).xyz;
   position=p;
   normal=transpose(inverse(mat3(model)))*N;
   albedo=C;surface=detail;
   uv=vec2(.5+P.x/96.,.5-P.y/112.);
   gl_Position=vec4(p.x/354.,(p.y*.994-p.z*.103-215.)/300.,-(p.z*.994+p.y*.103)/440.,1.);
 }`,shared+`
 in vec3 normal;
 in vec3 albedo;
 in vec3 position;
 in vec2 uv;
 in vec3 surface;
 uniform sampler2D ornaments;
 uniform float glowPower;
 uniform vec3 aura;
 uniform sampler2D faceMap;
 uniform highp sampler2DShadow shadowMap;
 out vec4 frag;
 void main(){
   vec3 V=vec3(0.,.103,.994),N=normalize(normal);
   if(dot(V,N)<0.)N=-N;
   bool face=albedo.r<0.;
   vec3 base=face?texture(faceMap,uv,-.49).rgb:albedo;
   float facing=max(0.,dot(V,N));
   vec3 q=.5+.5*sunCoord(position+N*1.03);
   q.z-=.0011;
   float shadow=(textureOffset(shadowMap,q,ivec2(-1,0))+textureOffset(shadowMap,q,ivec2(1,0))
      +textureOffset(shadowMap,q,ivec2(0,1))+textureOffset(shadowMap,q,ivec2(0,-1)))*.25;
   int m=int(surface.z+.5);
   bool badge=m==11,crest=m==5||m==6,iron=m==1||m==3||m==4||m==9||badge;
   vec3 engraving=texture(faceMap,clamp(surface.xy,.006,.994),-.21).rgb;
   vec2 tile=m==5?vec2(0):m==6?vec2(1):m==4?vec2(0,1):vec2(1,0);
   vec2 st=crest?clamp(surface.xy,0.,1.):fract(surface.xy);
   vec2 at=tile*.5+.009+.482*st;
   float etch=textureGrad(ornaments,at,dFdx(surface.xy)*.482,dFdy(surface.xy)*.482).r;
   float metal=iron?1.:m==8?.21:.0;
   float grain=fract(52.982*fract(dot(surface.xy*vec2(191.,283.),vec2(.06711,.005837))))-.5;
   float gild=0.;
   if(badge){
     vec2 d=abs(surface.xy-.5);
     float fade=1.-smoothstep(.36,.505,max(d.x,d.y));
     base=mix(base,engraving,fade*.565);
   }else if(crest){
     vec2 edge=abs(surface.xy-.5);
     gild=etch*(1.-smoothstep(.406,.507,max(edge.x,edge.y)));
     vec3 thread=base.b>base.r?vec3(.76,.90,1.):vec3(1.,.717,.32);
     base=mix(base,thread,.82*gild);metal=.68*gild;
     base*=.9+.11*grain+.065*cos(83.*surface.x+8.*surface.y);
   }else if(m>=3){
     float power=m==4?1.16:m==3?.99:m==7?.68:m==9?.47:.21;
     base*=1.+.76*power*(etch-.39)+.028*grain;
   }
   // Use the local variation of the engraving as a small surface gradient.
   // Screen derivatives keep the bevels stable as a plate turns edge-on.
   vec3 dpX=dFdx(position),dpY=dFdy(position);
   vec3 T=cross(dpY,N),B=cross(N,dpX);
   float det=dot(dpX,T);
   float relief=badge?dot(engraving,vec3(.24,.61,.15)):etch;
   vec3 detailN=sign(det)*(dFdx(relief)*T+dFdy(relief)*B)/max(.03,abs(det));
   if(iron){
     N=normalize(N-.31*detailN/(1.+length(detailN)));
     base*=vec3(.91,.896,.928);
   }
   if(m==7||m==2)base*=vec3(.91,.90,.96);
   float cL=dot(N,L);
   float light=smoothstep(-.37,1.,cL)*(.23+.77*shadow);
   vec3 reflectedSky=reflect(-V,N);
   float up=reflectedSky.y;
   float sky=smoothstep(.05,.5,up);
   float pov=clamp(position.y/255.,0.,1.);
   vec3 ambient=mix(vec3(.24,.267,.37),vec3(.475,.522,.635),pov)*(.605+.395*shadow);
   vec3 rgb=base*(ambient+vec3(.81,.735,.658)*light);
   // Long rectangular softbox, cold zenith, lamplight below and a dark horizon.
   float strip=exp(-pow(abs(up-.41)*7.1,2.));
   float lamps=exp(-pow(abs(up+.33)*11.,2.));
   float key=clamp(dot(N,normalize(V+L)),0.,1.);
   float side=clamp(dot(N,vec3(.83,.514,.217)),0.,1.);
   float edge=pow(max(0.,1.-facing),2.4);
   vec3 fresnel=mix(vec3(.08),base,.85*metal);
   vec3 environment=base*(.24+.49*sky+.3*light)+fresnel*(
    vec3(.42,.52,.80)*strip+vec3(.51,.275,.14)*lamps+.23*max(0.,up));
   environment+=vec3(.176,.25,.39)*sky*sky;
   vec3 brass=mix(vec3(.64,.793,1.),vec3(1.,.762,.398),smoothstep(-.08,.18,base.r-base.b));
   float horizon=exp(-abs(up-.095)*18.);
   environment+=brass*(.102*horizon+.013);
   rgb=mix(rgb,environment*(.432+.598*shadow),metal*.76);
   if(badge)rgb=mix(rgb,base*(.77+.29*light+.105*sky),.57);
   float spec=pow(key,23.)*.118+pow(key,137.)*.57;
   if(badge)spec*=.75;
   rgb+=mix(vec3(.102),vec3(.90,.865,.79)*(.48+.52*base),metal)*spec*(.19+.94*shadow);
   rgb+=brass*(.111+.441*metal)*pow(side,24.);
   if(m==2||m==7){
     float silk=pow(max(0.,.98*N.y+.16*N.z),5.);
     rgb+=silk*sqrt(max(base,vec3(0.)))*vec3(.12,.14,.21)*shadow;
   }
   if(!iron)rgb+=vec3(.079,.09,.115)*pow(max(0.,N.y*.866+N.z*.5),12.)*shadow;
   if(face){
     float fill=.817+.268*light+.109*facing;
     rgb=base*vec3(fill+.036,fill,fill+.035)+.016*spec
           +vec3(.045,.013,.008)*(1.-shadow);
   }
   vec3 rim=mix(vec3(.305,.605,1.),vec3(1.,.57,.25),smoothstep(-.35,.37,N.x));
   rgb+=rim*(edge*(.196+.32*metal)+.37*pow(max(0.,dot(N,vec3(-.838,.532,.127))),9.))*(.4+.61*pov)*(face?.31:badge?.5:1.);
   vec3 backLight=mix(vec3(.29,.53,1.),vec3(1.,.34,.155),smoothstep(.06,.46,aura.r-aura.b));
   rgb+=backLight*pow(max(0.,-.948*N.x+.31*N.y),7.)*pov*(.34+.185*metal);
   if(badge)rgb=mix(rgb,base*(.818+.30*light+.12*sky),.25);
   rgb+=clamp(glowPower,0.,1.)*aura*(.05+.46*max(0.,N.x*.95+N.z*.22)*(.31+edge+metal*.62));
   // Soft highlight shoulder and contact darkening.
   rgb*=.815+.185*pov;
   vec3 peak=max(vec3(0.),rgb-.77);
   rgb=min(rgb,vec3(.77))+peak/(1.+peak*3.97);
   frag=vec4(rgb,1.);

 }`);
 const SIZE=1024;
 pre.wind=gl.getUniformLocation(pre.p,'wind');
 coat.wind=gl.getUniformLocation(coat.p,'wind');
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
 gl.uniform1i(gl.getUniformLocation(coat.p,'ornaments'),2);
 const auraLoc=gl.getUniformLocation(coat.p,'aura'),glowLoc=gl.getUniformLocation(coat.p,'glowPower');
 gl.activeTexture(gl.TEXTURE2);tex();
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,512,512,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(ornamentMap().buffer));
 gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.activeTexture(gl.TEXTURE0);
 const diff=tex();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
 const commands=[],slots=new WeakMap();
 function buffer(mesh){
   const v=mesh.v,ix=mesh.ix,n=ix.length/4;
   const vertices=new Float32Array(n*39),normals=new Float32Array(n*3);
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
       vertices[k++]=face?-1:(col>>>16)/255;vertices[k++]=(col>>8&255)/255;vertices[k++]=(col&255)/255;
       vertices[k++]=mesh.st[a];vertices[k++]=mesh.st[a+1];vertices[k++]=mesh.coat[j];vertices[k++]=mesh.fabric
     }
   }
   const vao=gl.createVertexArray(),vbo=gl.createBuffer();
   gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
   for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,52,12*i)}
   gl.enableVertexAttribArray(4);gl.vertexAttribPointer(4,1,gl.FLOAT,false,52,48);
   let texture=null;
   if(mesh.skinMap){texture=tex();gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,384,448,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(mesh.skinMap.buffer));
     gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
   const slot={vao,vbo,texture,count:n*3};slots.set(mesh,slot);return slot
 }
 function queue(mesh,m){
   let s=slots.get(mesh)||buffer(mesh);
   commands.push([s,new Float32Array([m[0],m[1],m[2],0,m[3],m[4],m[5],0,m[6],m[7],m[8],0,m[9],m[10],m[11],1])]);
 }
 function pass(shader,phase,force){
   gl.useProgram(shader.p);gl.uniform3f(shader.wind,phase,force,0);
   for(let [s,transform] of commands){
     if(s.texture&&shader===coat)gl.bindTexture(gl.TEXTURE_2D,s.texture);
     gl.uniformMatrix4fv(shader.model,false,transform);gl.bindVertexArray(s.vao);gl.drawArrays(gl.TRIANGLES,0,s.count)
   }
 }
 function render(c,x,y,s,u,phase,force){
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SIZE,SIZE);gl.clear(gl.DEPTH_BUFFER_BIT);pass(pre,phase,force);
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clear(gl.DEPTH_BUFFER_BIT|gl.COLOR_BUFFER_BIT);
   const tint=parseInt(Forge.styles[u.id].gem.slice(1),16);
   gl.useProgram(coat.p);
   gl.uniform3f(auraLoc,(tint>>>16)/255,(tint>>8&255)/255,(tint&255)/255);
   gl.uniform1f(glowLoc,shinePower(u));pass(coat,phase,force);
   commands.length=0;
   blit(c,x,y,s)
 }
 function blit(c,x,y,s){
   c.drawImage(canvas,x-354*s,y-515*s,708*s,600*s)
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
   const sc=scholar&&!wings?.96:id===37?.75:female?.88:id===2||id===36?1.105:1;
   const rot=(x,y,z)=>[side*(.744*x+.668*z+(scholar?0:3.8))*sc,y*sc,(-.668*x+.744*z)*sc];
   const skirt=(r,a)=>{
     const [h,w,d,col,bend=0,drift=0]=r;
     return rot(w*sin(a)+drift,h-bend*Math.max(cos(a),0)**4,d*cos(a))
   };
   // The padded under-sleeve projects inwards under the collar.
   // It closes the armpit as the weapon carries the elbow forwards.
   m.lathe([-side*9,-4,0],[[-16,6,7],[-10,15,14],[1,17,15],[11,13,10],[14,5,6]],robe?plum:crease,12);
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
   // A repousse mask stands proud of a darker cuirass. A transverse roll
   // at its root overlaps the riveted fan of articulated deltoid plates.
   const dragon=is(2,0,4,7,10,14,29,32,44);
   const beastCap=beast||dragon;
   const raised=silver?'#cfe9ff':is(36,12,24,28,39,38)?'#e5a458':band;
   const warm=silver?'#56789e':'#8c4619',bright=silver?'#f4faff':'#ffda8c';
   const ancient=silver?'#233a60':'#43232a';
   const base=beastCap?ancient:wings?mix(plate,ink,.33):shadow;
   for(let j=0;j<3;j++){
     const flare=2-j,h=-11-flare*7.2,w=19.8+j*1.35,swag=4.8+flare*.9;
     const lower=(r,a)=>skirt(r,a).map((v,k)=>v+(k===1?1.1*Math.cos(a*5):0));
     loft([[h,w-2,w-3,null,swag],[h+1,w,w-.6,crease,swag],
       [h+2.45,w,w,raised,swag],[h+4,w-.2,w-.4,warm,swag],
       [h+9,w-1,w-1.2,beastCap?mix(plate,ancient,.45):plate,swag]],14,lower)
   }
   loft([[-6,18,18,null,6],[-5,24,24,crease,6],[-3.4,24.8,24.5,warm,6],[-2,24.6,24.2,raised,6],
     [1,23.5,23.5,base,6],[9,22,22,base,3],[15,18,18,base,1],[18,11,11,base],[20,.1,.1,base]],18,skirt);
   const casque=(x,y,z=0)=>rot(x,y,24-.019*x*x-.019*y*y+z);
   // Overlapping scales follow the shoulder all the way to its side rim.
   // Each scale is convex and has a thin folded return at the bottom edge.
   if(!robe){
     const scaleBase=id===2?'#567398':mix(plate,shadow,.44);
     for(let j=0;j<2;j++)for(let k=-3;k<=3;k++){
       const a=(k+j*.47)*.42,y=-20+j*7.3;
       const f=(t,h,r)=>rot(sin(a+t)*r,y+h-5.3*Math.max(0,cos(a+t))**4,cos(a+t)*r);
       const center=f(0,4.7,23.3+j*1.4),lower=f(0,-1,22+j*1.4),tip=f(0,-2.1,22+j*1.4);
       for(const e of both){
         let A=f(.215*e,8,20+j*1.4),B=f(.186*e,1.7,20.9+j*1.4),C=f(0,8,21.2+j*1.4);
         m.tri(center,C,A,scaleBase);m.quad(center,A,B,lower,e>0?scaleBase:mix(scaleBase,ice,.12));
         m.tri(tip,B,lower,e>0?warm:raised)
       }
     }
   }
   // A domed hinge covers the gap at the base of the raised crest.
   for(let j=0;j<3;j++){
     const t=j*4.8,h=16-t,r=12+3.6*j;
     for(let k=0;k<3;k++){
       const start=(k-.55)*.79-.4+j%2*.34;
       const p=(a,y,n)=>rot(-(r+n)*cos(a),h+y,(r+n)*sin(a));
       const up=p(start,3,-2),tip=p(start,-4,2),edge=p(start,-5,2);
       for(const d of both){
         const pt=p(start+d*.41,1,0),q=p(start+d*.4,4,-3);
         m.quad(up,q,pt,tip,d===1?mix(plate,ancient,.39):mix(plate,ancient,.16));
         m.tri(tip,pt,edge,raised)
       }
     }
   }
   for(const d of both){
     const curled=(x,y,z)=>rot(d*x,y,22-.023*x*x-.023*y*y+z);
     chase([[2,1,1,3],[8,9,4,2],[12,14,3,1],[9,17,2.1,2],[4,19,0,2]],curled,raised,warm)
   }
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
   if(dragon){
     // A coiled dragon in profile, nose facing forward. The beard and
     // swept antlers follow the silhouette rather than a painted decal.
     const blade=(rows,a=raised,b=warm)=>chase(rows,casque,a,b);
     const dragonEye=silver?'#38dfff':'#36ffe3';
     for(let j=0;j<4;j++){
       let t=3-j*5.8;
       blade([[2,t-6,.45,3],[12,t-1,4.1,4],[19,t+3,3.2,3],[25,t+9,2.5,1],[29,t+10,0,-2]],j===1?light:raised,warm);
       blade([[9,t-.5,.4,6],[18,t+3.4,.8,5.1],[25,t+8,0,3]],bright,ancient)
     }
     plume([[0,10,13,6,5],[9,19,8,5.5,5.5],[19,25,1,3,3],[27,25,-8,2,2.3],[32,28,-11,.1,.1]],raised,warm);
     plume([[13,20,4,3,3],[16,27,2,2.1,2.2],[15,33,-6,.1,.1]],bright,warm);
     blade([[-10,7,1,5],[-4,15,4,6],[5,19,3.4,4],[11,26,2.6,5],[9,32,.1,6]],bright,raised);
     blade([[-18,-3,.7,2],[-15,-5,6.5,7],[-7,3,9,6],[2,6,11,6],[12,10,5,3],[18,19,.1,2]],raised,ancient);
     blade([[-12,1,.6,10],[-7,2,4,11],[1,7,4,11],[11,12,0,10]],ink,ancient);
     blade([[-12,7,.2,11],[-8,5,2.3,12],[-3,8,3.3,12],[5,11,2,12],[11,17,.2,10]],bright,warm);
     blade([[-10,1,.1,13],[-7,2.2,1.7,13.6],[-1,5,.18,12.5]],dragonEye,ice);
     blade([[-5,-2,.3,11],[4,1,3,10],[10,7,2.7,10],[17,10,.1,7]]);
     blade([[-10,-5,0,11],[-2,-4,1.3,10],[6,-1,1.7,9],[10,3,0,10]],bright,warm);
     // Projecting muzzle and teeth, with a second bevel defining the lips.
     blade([[-24,-5,.1,4],[-17,-10,4.2,7],[-11,-9,3.8,9],[-4,-5,2,8],[5,-5,0,6]],ink,ancient);
     blade([[-23,-6,.25,4],[-20,-3,4.3,8],[-15,-3,4.6,10],[-10,1,2.5,10],[-9,6,.15,10]],bright,raised);
     blade([[-22,-4,.1,9],[-19,-2,1.5,12],[-17,-3,0,13]],ink,ancient);
     blade([[-20,-9,.3,6],[-14,-13,2,9],[-7,-11,3,9],[-2,-8,2,9],[4,-8,.2,9]]);
     for(let j=0;j<3;j++){
       const x=-17+j*4.5;
       blade([[x,-6,1.7,11],[x+.4,-8.2,1,11],[x+1,-10.6+j*.6,.05,10]],bright,warm)
     }
     blade([[-20,-6,.1,7],[-14,-5,1.6,13],[-6,-4,1.6,13],[1,-8,1.6,13],[7,-12,1.2,10],[11,-10,.1,9]],raised,bright);
     blade([[-15,-11,.4,9],[-10,-15,2.2,9],[0,-17,2,10],[6,-21,.1,10]],raised,warm);
     gemcut(1,11,3.4,5.3,11,casque,gem,raised,6)
   }else if(beast){
     // Lion mask, with scalloped mane, inset eyes and a carved open jaw.
     const basal=is(36,24,12,28,38),mane=basal?raised:mix(plate,raised,.41);
     const fang=tusk?ivory:bright;
     for(const e of both){
       const mark=(x,y,z)=>casque(e*x,y,z);
       const cut=(rows,a=mane,b=warm)=>chase(rows,mark,a,b);
       for(let j=0;j<4;j++){
         const y=8.7-6.3*j;
         cut([[6,y-7,1,3],[12,y-4,4,4],[17,y-1,3.8,4],[21,y+4,2.5,4],[25,y+6+(j%2?3:0),0,2]],mane,ancient);
         cut([[11,y-4,.2,7],[17,y-1,1,6.3],[21,y+3,.2,6]],raised,warm)
       }
       // horns fork outwards, away from the cheek of the wearer
       const length=is(36,8,16)?9:heavy?6:2;
       plume([[e*12,9,14,4,4],[e*16,15,8,5,5],[e*21,20,4,3.2,4],
         [e*22,23+length*.6,0,1.8,2],[e*19,25+length,-7,.05,.05]],raised,ancient);
       cut([[2,0,.5,6],[5.7,1,5,6],[11,3.4,5,6],[14,8,1,6]],ink,ancient);
       cut([[.1,3.1,1.4,9],[3,6.4,3.4,9],[9,8,3.6,8],[14,10,2.8,7],[16,14,1.9,6],[14,18,.1,5]]);
       cut([[.3,4.7,.1,11],[5,8.6,1,11],[11,10,.6,10],[15,13,0,9]],bright,mane);
       cut([[3,1,.25,9],[7,.8,1.75,10],[11,3.6,.12,10]],id===36?'#ff5a10':gem,bright);
       cut([[3,-2,.1,6],[7,-3,1.8,8],[12,0,2.4,7],[15,5,.25,7]],raised,warm);
       cut([[.5,-4,1.4,11],[4,-4.5,3,10],[8,-5,3.2,8],[11,-9,2.4,7],[9,-13,.1,7]],raised,warm);
       cut([[0,-7,1,5],[5,-9,3.8,6],[7,-12,3.3,6],[4,-15,1,5]],ink,ancient);
       cut([[6.4,-6,2.2,10],[7.2,-9,1.6,11],[5.3,-14,.1,11]],fang,warm);
       cut([[0,-17,2,8],[6,-15,2,8],[10,-13,.15,6]],raised,ancient);
       cut([[1,8,1,6],[5,13,3,6],[9,14,2.6,6],[10,18,2,5],[5,22,.05,4]],raised,ancient);
       cut([[0,-9,1,8],[2,-9,1.6,10],[3,-11,0,9]],bright,warm)
     }
     gemcut(0,11,3.7,7,10,casque,id===36?'#ff4b20':gem,raised,6);
     gemcut(0,-3,4.3,3.5,12,casque,ink,raised,6);
     if(!tusk){
       let prev;
       for(let j=0;j<=12;j++){
         const a=PI*j/6,next=rot(6.5*sin(a),-15+6.7*cos(a),29+2*cos(a));
         if(j)m.tube(prev,next,1.32,1.3,j%3?raised:bright,4);prev=next
       }
     }
   }else if(id===37){
     // A peony comb, with two tiers of pearl-edged silk petals.
     for(let j=0;j<8;j++){
       const angle=j*PI/4,dx=sin(angle),dy=cos(angle);
       const petal=(x,y,z)=>rot(dx*y+dy*x,dy*y-dx*x,25+z-.022*y*y);
       chase([[0,1,1,3],[0,8,4,4],[0,15,5,3],[0,21,.15,2]],petal,'#ffc8da','#d66abb');
       chase([[0,7,.2,6],[0,12,1,5],[0,15,.1,5]],petal,band)
     }
     gemcut(0,0,7,7,8,casque,gem,band,8)
   }else if(wings){
     // A tiered feather fan, with carved spines and individual raised edges.
     for(const e of both){
       const wing=(x,y,z)=>casque(e*x,y,z+1.1);
       for(let j=0;j<3;j++){
         const dy=-j*6;
         const raised=j===0&&is(2,11,20,26,37,44)?6:0;
         chase([[1,-3-j*3,1.4,2],[7,2+dy,3.1,2.4],[13,5+dy,3,3],[19,11+dy,2.1,3],
           [23+j,16+dy+raised,0,2]],wing,j===1?light:band,j===1?plate:gold);
         chase([[4,-2-j*3,.5,4.6],[12,5+dy,1,5],[20+j,12+dy,.05,4.6]],wing,spark)
       }
     }
     gemcut(0,1,7.5,13.6,5,casque,shadow,band,6);gemcut(0,2,4.5,8,9,casque,gem,spark,6);
     for(let j=0;j<3;j++){
       const a=j*8-8,top=is(2,14,26,44)?8:0;
       plume([[a-2,5,17,5,3],[a+2,14,13,5,4],[a+7,20,4,4,3.5],[a+9,20+top*.55,-6,3,2.5],
         [a+9,24+top-j*3,-15-j*2,.05,0]],j===1?band:light,j===1?gold:shadow)
     }
   }else{
     const sun=is(21,39)?band:light;
     for(let e of both){
       const ptr=(x,y,z)=>casque(e*x,y,z+1.8);
       chase([[0,-8,1,1],[9,-3,3,1],[13,4,3,1],[10,11,2.4,2],[6,11,1.7,2],[5,6,1,3],[7,7,.1,3]],ptr,sun,gold);
       chase([[13,-4,.3,2],[18,4,2,2],[18,10,2,2],[14,17,0,1]],ptr,band,gold);
     }
     gemcut(0,1,7,9,4,casque,gem,band);
     chase([[0,1,.2,1],[0,9,3,1],[0,15,2,1],[0,19,.1,1]],casque,gold,band)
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
 // The collar, throat and underside of the jaw have different occlusion.
 // Keep them free of the stamped metal pattern of the breastplate.
 const throat=(w)=>mix(skin,'#49202a',w);
 loft([[84,12,11],[92,11,10,throat(.41)],[95,10.8,10,throat(.27)],
   [99,10.7,10.1,throat(.31)],[103,11,10.6,throat(.43)],[107,11.2,10.8,throat(.56)],
   [111,11.1,11,throat(.62)]],22,barrel);
 m.neckEnd=m.ix.length;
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
   for(let e of both){
     const scarf=(x,y,z)=>surface(e*x,y,z+2);
     chase([[18,85,.6,2],[23,82,3,2],[28,75,3.8,1.8],[30,65,2,1],[30,58,0,1]],scarf,brocade,plum);
     chase([[19,84,.65,4],[24,79,1.4,4],[26,72,1.3,3],[25,65,.1,2]],scarf,band,gold);
     for(let i=0;i<3;i++)gemcut(24-i*.8,64-i*5,1.9,2.6,3,scarf,band,gold,6)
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
   // The main breastplate overlaps a cascade of three independently
   // fluted scales on either side of a recessed enamel spine.
   const filigree=silver?'#aac5e6':mix(band,'#95511b',.34);
   for(const e of both){
     const ptr=(x,y,z=0)=>chest(e*x,y,z+2);
     for(let j=0;j<3;j++){
       const A=47+6*j,T=4.4-j*1.15;
       const path=[[1,A,T-.5,2+j*.32],[9,A+4,T,2.2],[19,A+8,T,2.2],
         [26,A+13,T-1,1.8],[31,A+19,.15,1.6]];
       chase(path,ptr,mix(plate,shadow,.32),mix(plate,light,.28));
       chase(path.map(([x,y,r,d])=>[x,y-r*.76,.85,d+1.2]),ptr,j===1?filigree:light,shadow);
     }
     const chain=[[3,63,.6,5],[9,69,2.4,4.9],[18,70,2.1,4],[24,76,2,3],[27,82,.1,2]];
     chase(chain,ptr,filigree,gold);
     chase([[15,62,0,4],[21,65,1.55,4],[24,70,1.7,4],[22,72,1,4],[19,71,.2,4]],ptr,band,gold);
     for(let k=0;k<3;k++)gemcut(12+k*5,45+k*2,1.3,1.5,3,ptr,band,gold,5);
     const border=(x,y,z)=>[x*e,y,19.4-.016*(x-6)**2+z];
     chase([[28,76,1,1],[21,79,3,3],[16,83,2.5,2],[14,89,1.9,1]],border,shadow,gold);
   }
   const crest=beast?8:wings?6:10;
   gemcut(0,60,crest+2,16,7,chest,shadow,band,beast?8:4);
   if(is(3,15,16,17,19,22,28,33,34,38,40,43,45)){
     for(const e of both){
       const mask=(x,y,z)=>chest(e*x,y,z+10);
       chase([[0,60,.3,2],[4,63,3,3],[8,63,2,3],[11,70,.1,2]],mask,band,gold);
       chase([[0,56,1.4,2],[4,57,1.6,3],[8,60,.3,2]],mask,gold,band);
       chase([[1,59,.1,3],[4,60,1,3.5],[8,61,0,3]],mask,gem,spark);
       chase([[5,57,1.4,3],[5,54,1,3],[3,51,0,3]],mask,ivory,band)
     }
     gemcut(0,65,3.5,6,14,chest,gem,band,4)
   }else gemcut(0,60,crest-1,10,10,chest,gem,spark,wings?4:8);
   if(is(0,3,8,10,21,27,30,32,35,45,46)){
     const drape=(x,y,z)=>surface(x,y,z+5);
     const thread=id===32?ice:fold;
     chase([[-21,21,2,1],[-13,30,7,2],[6,41,8,2],[19,56,6,2],[27,74,3,2]],drape,silk,plum);
     chase([[-19,19,.2,3],[-10,26,1,4],[10,38,1,4],[23,54,1.3,4],[28,73,.2,4]],drape,thread,band)
   }
   if(scarf){
     const drape=(r,a)=>{
       let [h,w,d,col,bend]=r,am=sin(a),bm=cos(a);
       const wave=1.5*sin(a*3+.045*h)+.61*sin(a*8+h*.18);
       return [w*am,h-bend*Math.max(0,bm)**2+wave+(4.8+.8*(h-91))*am,(d+wave)*bm+1]
     };
     loft([[77,27,22,null,5],[80,31,24,plum,6],[82,31,24,silk,6],
       [85,28,22,fold,7],[84,27,21,plum,6],[88,27,23,silk,7],[89,27,22,mix(silk,fold,.5),7],
       [91,23,20,plum,5],[94,21,18,silk,4],[96,21,18,mix(silk,fold,.67),4],
       [96,18,16,plum,4],[99,17,15,silk,3],[100,14,13,plum,3]],18,drape);
     const turn=(x,y,z)=>[x,y,23.2-.013*x*x-.033*(y-78)**2+z];

     chase([[-22,87,1.3,1],[-13,83,4,2],[2,78,5.6,2],[14,77,4.1,1.5],[22,80,.4,0]],turn,silk,plum);
     chase([[-17,80,.35,3],[-8,78,.95,3],[4,75,.87,3],[14,75,.2,3]],turn,mix(silk,fold,.67),silk);
     chase([[16,91,.3,2],[11,86,2,3],[4,83,2.5,3],[-8,81,1,3],[-14,81,.2,2]],turn,silk,plum);
     const thread=silver?ice:band;
     gemcut(-22,84,3.7,5.3,3,turn,gem,thread,6);
     for(let i=0;i<2;i++){
       const x=-22-i*2;
       chase([[x,80,1,4],[x+i*3,75,.85,5],[x+i*3,69-i*4,1.8,5],[x-1+i*3,66-i*4,.4,5]],turn,thread,gold)
     }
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
 // Proportions are art direction for the roster, in model space. Height is
 // measured from the sole to the skull, excluding plumes, crowns and hair.
 // Stature, heads tall, shoulder joint span, hip height %, torso girth %,
 // half step and forward inclination. Positions follow roster.js.
 const measurements=[
   [354,7.78,83,54,103,49,3], // 关羽
   [339,7.61,65,54,79,25,1], // 诸葛亮
   [342,7.85,75,55,87,53,10], // 赵云
   [346,7.39,92,52.3,118,56,12], // 张飞
   [347,7.8,79,54.6,92,43,6], // 马超
   [322,7.36,71,52.9,94,42,8], // 黄忠
   [330,7.53,70,53.6,90,33,3], // 刘备
   [337,7.72,69,55,83,46,11], // 姜维
   [344,7.61,81,53.7,104,52,12], // 魏延
   [309,7.24,65,52.4,91,29,7], // 庞统
   [333,7.55,76,53.9,95,48,6], // 关平
   [318,7.65,63,55,80,40,8], // 关银屏
   [320,7.43,69,53,90,29,2], // 曹操
   [337,7.68,64,54.7,77,28,6], // 司马懿
   [343,7.7,78,54.1,94,49,7], // 张辽
   [345,7.36,94,51.9,121,57,11], // 许褚
   [354,7.47,91,53,115,49,6], // 典韦
   [339,7.55,81,53.6,101,46,10], // 夏侯惇
   [332,7.65,72,54,89,45,9], // 夏侯渊
   [344,7.5,86,53,109,48,7], // 徐晃
   [334,7.76,67,55,82,51,14], // 张郃
   [336,7.61,75,53.8,94,35,3], // 于禁
   [329,7.37,84,52.5,111,45,12], // 曹仁
   [330,7.69,67,54.4,83,39,5], // 曹丕
   [331,7.52,72,53.5,94,32,2], // 孙权
   [339,7.79,69,54.8,84,37,3], // 周瑜
   [314,7.66,59,55.4,75,35,5], // 孙尚香
   [341,7.69,77,54.3,93,55,11], // 孙策
   [342,7.6,81,53.6,104,41,6], // 孙坚
   [348,7.69,82,54.4,99,50,9], // 太史慈
   [335,7.53,78,53.8,97,51,13], // 甘宁
   [326,7.65,64,54.6,78,29,4], // 陆逊
   [336,7.62,74,54,90,40,5], // 吕蒙
   [322,7.32,80,52.2,106,47,9], // 黄盖
   [344,7.52,84,53.5,105,56,13], // 周泰
   [333,7.73,70,54.9,85,46,11], // 凌统
   [359,7.86,87,54.5,103,52,3], // 吕布
   [312,7.75,57,55.7,72,27,2], // 貂蝉
   [335,7.24,87,51.2,124,41,5], // 董卓
   [334,7.57,73,54,93,32,1], // 袁绍
   [349,7.46,88,52.8,112,55,10], // 华雄
   [318,7.37,64,53.4,81,26,4], // 张角
   [342,7.53,82,53.3,103,45,6], // 颜良
   [348,7.42,86,52.5,112,54,12], // 文丑
   [338,7.75,72,54.7,88,40,4], // 公孙瓒
   [348,7.31,93,51.6,122,58,14], // 孟获
   [323,7.67,66,54.9,84,43,10], // 祝融
   [339,7.52,78,53.3,99,47,7]  // 马腾
 ];
 // Personal resting guards. The first angles are the opening of the ribs
 // and the angle of the main weapon from vertical, in degrees. The origin
 // of the grip is measured from the belt. Dual wielders use both targets.
 const guards=[
 // chest, tilt, swivel, hand X Y Z, free-hand height, extension, second tilt
  [ 10, 52, 39,-56,15,  6,46,55], // 关羽
  [  5, 54, 41,-41,32, 48,16,23],
  [ 27, 98, 49,-51,36, 13,42,56],
  [  7, 84, 52,-61,48, -2,54,57],
  [ 18, 67, 39,-50,19, -9,39,54],
  [ 20, 13, 17, 29,45, 73,28,54],
  [  9,132, 13,-64,19, 31,33,50, 38],
  [ 33, 81, 33,-42,26,  9,34,55],
  [ 24,102, 43,-53,39,  6,54,47],
  [ 15, 16,-121,-60,26, 13,49,55],
  [ 19, 75, 40,-51,23, 14,49,47],
  [ 28,110, 54,-47,26, 24,34,47],
  [  7,123, 39,-55,16, 30,24,24], // 曹操
  [ 21, 85, 44,-47,16, 42,56,43],
  [ 25, 62, 52,-58,14, 11,45,53],
  [  8, 51, 27,-36,27, 32,47,46],
  [  5, 26,-75,-72,22, 13,32,48,103],
  [ 26,104, 40,-52,42, 46,73,58],
  [ 29,-22, 32, 33,54, 80,45,55],
  [ 13, 72, 48,-47,41,  6,48,52],
  [ 35,118,-82,-52,15,  6,62,63, 75],
  [  5, 47, 28,-53,13, 17,53,51],
  [ 31,118, 33,-59,18, 39,52,68],
  [ 18, 56, 35,-51,28, 41,42,56],
  [  8, 80, 59,-47,15, 29,40,32], // 孙权
  [ 16,146,  5,-59,22, 24,50,43],
  [  8, 36, 25, 39,37, 73,46,59],
  [  9, 93, 53,-63,25, -9,45,45],
  [ 24, 62, 38,-55,31, 49,53,60],
  [ 18,143, 18,-66,26, 33,48,63, 42],
  [ 30,149, 14,-56,19, 27,44,67,108],
  [  6,110, 61,-51,23, 40,53,43],
  [ 21, 87, 53,-57,33,  5,51,44],
  [ 21, 86, 41,-31,28, 39,47,44],
  [ 32,126, 26,-58,39, 48,63,63],
  [ 26, 34,-103,-63,29,  8,65,56],
  [  4, 43, 37,-56,17, 18,48,52], // 吕布
  [ 14, 53,-125,-62,21, 14,60,54],
  [  7,101, 49,-60,34, 22,33,42],
  [  3, 42, 39,-41,22, 50,25,16],
  [ 24,109, 49,-53,29, 28,42,45],
  [  6, 19,-123,-66,21, 24,67,50],
  [ 13, 65, 42,-55,37,  3,52,54],
  [ 26, 75, 44,-58,39, -8,44,55],
  [ 17, 57, 46,-52,13, 11,43,52],
  [  5,105, 43,-39,22, 35,34,56],
  [ 13, 32,-118,-67,15, 15,25,48,121],
  [ 12, 86, 44,-54,51, -3,44,48]
 ];
 // Close guard: angle from vertical, grip above belt, rearward travel.
 const inside={
   0:[73,12,29],2:[111,23,33],3:[99,46,23],4:[78,17,22],
   7:[103,27,34],8:[109,35,25],10:[82,25,31],14:[77,11,26],
   21:[74,15,36],27:[105,42,24],32:[100,31,39],36:[71,15,38],
   42:[76,21,35],43:[95,45,18],44:[80,19,27],47:[97,39,21]
 };
 const physiques=measurements.map(([stature,heads,span,ratio,girth,step,lean],id)=>{
   const head=stature/heads,hip=stature*ratio/100,neck=stature-hip-head*55/103;
   const body=girth/100,size=stature/335,spanScale=span/80;
   const heavy=styles[id].heavy,woman=[11,26,37,46].includes(id);
   const arm=stature*(heavy?.32:woman?.311:.317);
   // The two hip sockets lie below the centre of the belt. A few extra
   // units allow for lateral separation of the feet at full height.
   const leg=hip-4-13+4.7,thigh=leg*(heavy?.518:.51);
   return {stature,hip,head,neck,arm,leg,thigh,span,body,size,step,lean:lean*.0174533,
     upper:neck/131.5,shoulder:span*.5,armour:spanScale*(woman?.765:heavy?.85:styles[id].slender?.776:.846),
     pelvis:woman?.786:body*.52+.399,limb:body*.74+.20*size,
     boot:(woman?.827:heavy?.975:.898)*size,
     ankle:woman?13:heavy?17:15.2,stance:(woman?15.5:heavy?24:styles[id].slender?16:19)*size}
 });
 // Two bones meet at a point on the circle perpendicular to the joint axis.
 // The pole vector selects the side of the axis the joint bends toward.
 function hinge(A,B,target,length,endLength){
   const delta=sub(B,A),distance=Math.hypot(...delta)||.0001,axis=mul(delta,1/distance);
   const dot=target[0]*axis[0]+target[1]*axis[1]+target[2]*axis[2];
   const offset=(length*length-endLength*endLength+distance*distance)/(2*distance);
   const curve=Math.sqrt(Math.max(0,length*length-offset*offset));
   const normal=norm(sub(target,mul(axis,dot)));
   return plus(plus(A,mul(axis,offset)),mul(normal,curve))
 }

 class Mesh{
  constructor(){this.v=[];this.ix=[];this.cache=new Map()}
  tri(a,b,c,col){
   for(let p of [a,b,c]){
    let i=this.cache.get(p);
    if(i===undefined){i=this.v.length;this.v.push(...p);this.cache.set(p,i);if(p.loom)(this.loom??=[])[i]=p.loom}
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
 // Continuous elbow frame. Local +Y follows the bone. Both segments share
 // an axis normal to the bend plane, even when pointing straight forward.
 function armSegment(from,to,rad,across){
   const y=sub(to,from),z=norm(cross(across,y));
   return [...mul(across,rad),...y,...mul(z,rad),...from]
 }
 const smooth=t=>{const q=cl(t);return q*q*(3-2*q)};
 const actors=new WeakMap();
 // All memory here belongs to a rendered fighter. It never enters hit
 // detection or the room protocol. Portraits and cut-ins sample directly.
 function movement(u,now,scale,spacing,rig){
   const moving=u.mode==='walk',cycle=182*rig.size;
   const direct={progress:moving?((u.walk||0)*355/9/cycle+.75)%1:.75,
     forward:1,across:0,weight:moving?1:0,spacing,blend:1,settle:1};
   if(u.show||!Number.isFinite(u.x)||!Number.isFinite(u.y)||scale>1.5)return direct;
   let s=actors.get(u);
   const dt=s?now-s.last:0;
   if(!s||dt<0||dt>.32||s.id!==u.id){
     s={...direct,id:u.id,last:now,mode:u.mode,started:now-1,duration:.1,side:u.face,
       x:u.x,y:u.y,walk:u.walk,quiet:0,values:{},from:{}};
     actors.set(u,s);return s
   }
   if(s.mode!==u.mode){
     s.from=s.values;s.values={};s.started=now-Math.min(.009,dt*.5);
     s.duration=u.mode==='attack'?.068:u.mode==='special'?.086:u.mode==='block'?.123:
       u.mode==='hurt'||u.mode==='fall'?.064:u.mode==='dash'?.095:moving?.143:.155;
     s.mode=u.mode
   }
   s.blend=smooth((now-s.started)/s.duration);
   const dx=(u.x-s.x)*u.face/scale,dy=(u.y-s.y)/(.67*scale);
   const dist=Math.hypot(dx,dy),turned=u.face!==s.side;
   if(moving&&dist>.001&&!turned){
     const k=s.quiet>.14||s.weight<.07?1:1-Math.exp(-dt*19);
     s.forward=lerp(s.forward,dx/dist,k);
     s.across=lerp(s.across,dy/dist,k);
     if(s.quiet>.14||s.weight<.07)s.progress=dx<0?.25:.75;
     s.progress=(s.progress+Math.min(65,dist)/cycle)%1;
     s.quiet=0
   }else s.quiet+=dt;
   // The wall stops the gait. Holding a direction at the edge shouldn't
   // make a stationary warrior run in place.
   s.weight=moving?1-smooth((s.quiet-.039)/.106):0;
   s.spacing=lerp(s.spacing,spacing,1-Math.exp(-dt*27));
   if(Math.abs(s.spacing-spacing)<.004)s.spacing=spacing;
   s.last=now;s.x=u.x;s.y=u.y;s.side=u.face;s.walk=u.walk;
   return s
 }
 // Cross-fade CONTROL POINTS before solving. Blending bone matrices would
 // shrink bones, detach hands, and allow toes to pass through the floor.
 function control(state,key,values){
   const old=state.from?.[key];
   const result=old&&state.blend<1?vMix(old,values,state.blend):values;
   if(state.values)state.values[key]=result;
   return result
 }

 let gpu=null,initialized=false,flutter=0,pressure=0;
 let buf,ctx,pixels,bytes,depth,temp=new Float32Array(65000),S,W,H,X,Y,lowX,lowY,highX,highY;
 function init(){
   if(!initialized){initialized=true;try{if(typeof forgeStage==="function")gpu=forgeStage()}catch(err){console.warn("3D renderer fallback",err)}}
   if(gpu?.lost)gpu=null;
   if(gpu||buf)return;
   S=quality=typeof navigator!=="undefined"&&navigator.maxTouchPoints?1.78:2.12;W=Math.ceil(710*S);H=Math.ceil(600*S);X=W/2;Y=515*S;
   buf=document.createElement('canvas');buf.width=W;buf.height=H;ctx=buf.getContext('2d');
   pixels=ctx.createImageData(W,H);bytes=new Uint32Array(pixels.data.buffer);depth=new Float32Array(W*H).fill(-1000)
 }
 function drawMesh(mesh,m){
  if(gpu){gpu.queue(mesh,m);return}
  if(lastFrame)return;
  const v=mesh.v,ix=mesh.ix,st=mesh.st,map=ornamentMap();
  if(v.length>temp.length)temp=new Float32Array(v.length);
  for(let i=0;i<v.length;i+=3){
   let x=v[i],y=v[i+1],z=v[i+2];
   if(mesh.fabric===4){
     const bend=cl(Math.max((-z-49)/112,(y-84)/119));
     if(bend>0){const theta=flutter*.87-4.8*bend+x*.009,k=pressure*bend*bend;
       x+=k*5*sin(theta);y+=k*6.8*cos(theta);z-=k*4*sin(theta*.8)}
   }else if(mesh.fabric){
     const silk=mesh.fabric===2;
     const w=cl(silk?-z/142:mesh.fabric===1?-y/176:-y/110);
     const phase=flutter-7.2*w+.022*x,force=pressure*w*w;
     if(!silk)z+=force*11*cos(phase+.035*x);
     x+=force*6*cos(phase);y+=force*(silk?14:3)*sin(phase)
   }
   const X3=m[0]*x+m[3]*y+m[6]*z+m[9],Y3=m[1]*x+m[4]*y+m[7]*z+m[10],Z3=m[2]*x+m[5]*y+m[8]*z+m[11];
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
   const kind=mesh.coat[i>>2],flag=kind<<24;
   const cr=col>>>16,cg=col>>8&255,cb=col&255,cold=cb>cr;
   const rgba=flag|(cb<<16)|(cg<<8)|cr;
   const du=st[b]-st[a],dv=st[b+1]-st[a+1],eu=st[d]-st[a],ev=st[d+1]-st[a+1];
   const tile=(kind===4||kind===5?0:1024)+(kind===4||kind===6?524288:0);
   const strength=kind===4?1.3:kind===3?1.01:kind===7?.73:kind===9?.49:.26;
   let sx=wy*e,sy=-wx*e,tx=-vy*e,ty=vx*e;
   for(let j=top;j<=end;j++){
    let t=sx*(l-x)+sy*(j-y),u=tx*(l-x)+ty*(j-y),Z=z+dz*(l-x)+dh*(j-y),off=j*W+l;
    for(let k=l;k<=r;k++,off++,t+=sx,u+=tx,Z+=dz){
     if(t>=-.00015&&u>=-.00015&&t+u<=1.00015&&Z>=depth[off]){if(col===0x1000000){
       const U=(192+(v[a]+t*(v[b]-v[a])+u*(v[d]-v[a]))*4)|0,V=(224-(v[a+1]+t*(v[b+1]-v[a+1])+u*(v[d+1]-v[a+1]))*4)|0;
       let clr;
       // Four-tap footprint keeps fine brows and eyelids from sparkling in motion.
       const stride=S>1.8?1:2,j0=U+384*V;
       const A=mesh.skinMap[j0-stride-384*stride],B=mesh.skinMap[j0+stride-384*stride],C=mesh.skinMap[j0-stride+384*stride],D=mesh.skinMap[j0+stride+384*stride];
       const rb=0xff00ff,gg=0xff00;
       clr=((((A&rb)+(B&rb)+(C&rb)+(D&rb))>>>2)&rb)|((((A&gg)+(B&gg)+(C&gg)+(D&gg))>>>2)&gg);
       bytes[off]=0x0a000000|clr
     }else if(kind===11){
       const U=cl(st[a]+t*du+u*eu,.006,.994),V=cl(st[a+1]+t*dv+u*ev,.006,.994);
       const cell=(384*U|0)+(448*V|0)*384,data=mesh.skinMap;
       const A=data[cell-1],B=data[cell+1],C=data[cell-384],D=data[cell+384];
       const rb=0xff00ff,gg=0xff00,clr=((((A&rb)+(B&rb)+(C&rb)+(D&rb))>>>2)&rb)|((((A&gg)+(B&gg)+(C&gg)+(D&gg))>>>2)&gg);
       const k=.57*cl((.5-Math.max(Math.abs(U-.5),Math.abs(V-.5)))*8);
       bytes[off]=flag|((cb*(1-k)+(clr>>16)*k)<<16)|((cg*(1-k)+((clr>>8)&255)*k)<<8)|(cr*(1-k)+(clr&255)*k)
     }else if(kind>=3){
       let U=st[a]+t*du+u*eu,V=st[a+1]+t*dv+u*ev;
       const crest=kind===5||kind===6;
       let f=1;
       if(crest){
         f=Math.min(1,Math.max(0,5-10*Math.max(Math.abs(U-.5),Math.abs(V-.5))));
         U=Math.min(1,Math.max(0,U));V=Math.min(1,Math.max(0,V))
       }else{U-=Math.floor(U);V-=Math.floor(V)}
       let id=tile+Math.floor(5+245*U)*4+Math.floor(5+245*V)*2048;
       const p=(map[id-4]+map[id+4]+map[id+2048]+map[id-2048])/1020;
       if(crest){
         const blend=.86*p*f,val=(1-blend)*.932;
         bytes[off]=flag|((cb*val+(cold?255:95)*blend)<<16)|((cg*val+(cold?228:188)*blend)<<8)|(cr*val+(cold?188:255)*blend)
       }else{
         const v=1+.78*strength*(p-.39);
         bytes[off]=flag|(Math.min(255,cb*v)<<16)|(Math.min(255,cg*v)<<8)|Math.min(255,cr*v)
       }
     }else bytes[off]=rgba;depth[off]=Z}

    }
   }
  }
 }
 // Deferred lighting for the fallback path. Rebuild the view-space normal
 // after the depth test, rejecting silhouettes, then sample the surrounding
 // depth at two distances to tint creases and cast contact shadows.
 function ink(key,unit){
   const power=shinePower(unit),tint=rgb(styles[unit.id].gem);
   const R=(tint>>>16)/255,G=(tint>>8&255)/255,B=(tint&255)/255;
   const reach=Math.ceil(3.5*S),up=reach*W;
   for(let y=lowY;y<=highY;y++){
    const height=Math.min(1,Math.max(0,(Y-y)/(257*S)));
    for(let j=y*W+lowX,end=y*W+highX;j<=end;j++){
     const z=depth[j];if(z< -999)continue;
     const raw=bytes[j],kind=raw>>>24;
     let r=raw&255,g=raw>>8&255,b=raw>>16&255;
     const left=depth[j-1]-z,right=depth[j+1]-z,above=depth[j-W]-z,below=depth[j+W]-z;
     const dx=(Math.abs(left)>3?0:left)-(Math.abs(right)>3?0:right);
     const dy=(Math.abs(below)>3?0:below)-(Math.abs(above)>3?0:above);
     const inv=1/Math.sqrt(dx*dx+dy*dy+4/(S*S)),x=dx*inv,h=dy*inv,n=2*inv/S;
     const N=depth[j-up]-z,A=depth[j-up-reach]-z,C=depth[j-reach]-z,D=depth[j+reach]-z;
     const shadow=(N>4&&N<42?.12:0)+(A>6&&A<57?.15:0)+(C>5&&C<28?.084:0)+(D>5&&D<28?.069:0);
     const occ=(1-shadow)*(.85+height*.15);
     const L=Math.max(0,.32-.4*x+.56*h+.42*n);
     if(kind===10){
       const fill=.84+.231*L+.062*n-.158*shadow;
       r*=fill+.022;g*=fill;b*=fill+.018
     }else if(kind===11){
       const f=.742+.412*L-.62*shadow,glint=(1-n)*(1-n)*47;
       r=r*f+glint*.9;g=g*f+glint*.94;b=b*(f+.033)+glint
     }else{
       const metal=kind===1||kind===3||kind===4||kind===9;
       const edge=(1-n)*(1-n),shell=metal?1:.2;
       const ndh=Math.max(0,-.31*x+.367*h+.877*n);
       const square=ndh*ndh,q=square*square*square*square,q4=q*q*q*q;
       const spec=(q4*29+q4*q4*q4*102)*shell;
       const sky=Math.min(1,Math.max(0,(h*n-.025)*5));
       const strip=Math.max(0,1-5.15*Math.abs(h*n-.206)),lamp=Math.max(0,1-8.8*Math.abs(h*n+.179));
       const sheen=metal?.55*strip*strip+.22*sky+.27*lamp*lamp:0;
       const rim=edge*(metal?81:28)+Math.max(0,-.8*x+.53*h-.57)*163;
       const back=Math.max(0,-.948*x+.31*h),key=back*back,key4=key*key;
       const edgeTint=key4*key4*height*(metal?91:65);
       const f=(metal?.274+L*.447:.297+.673*L)+height*.072;
       const ref=power*(16+Math.max(0,.95*x+.22*n)*(.36+edge+shell*.48)*91);
       r=occ*(r*(f+sheen*.9)+spec+rim*(x>0?1:.39)+ref*R)+edgeTint*(R>B?1:.32);
       g=occ*(g*(f+sheen+.016)+spec*.94+rim*.68+ref*G+(metal?sky*16:0))+edgeTint*(R>B?.36:.57);
       b=occ*(b*(f+.127+sheen*1.1)+spec*.93+rim*(x>0?.38:1)+ref*B+(metal?sky*32:0)+2)+edgeTint*(R>B?.15:1);
     }
     bytes[j]=0xff000000|(Math.min(255,b)<<16)|(Math.min(255,g)<<8)|Math.min(255,r)
    }
   }
   if(key){keep(key);return}
   ctx.putImageData(pixels,0,0,lowX-6,lowY-6,highX-lowX+13,highY-lowY+13)
 }

 const built=new Map();
 function build(u){
  const id=u.id,s=styles[id],{main,metal,trim,gem,dark,skin,slender,heavy,robe}=s;
  let part={},m;
  const make=(key,fn)=>{m=new Mesh;fn();part[key]=garment(m.seal(),key,u,s)};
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

  // Each row is a cut pattern: mantle shape, drop, dye, scarf length and
  // colour, side tails, robe, shoulder dress, shoulder colour, back piece.
  // All mounted on the existing articulated torso, pauldrons and cloth.
  const [cut,drop,dye,ribbon,ribbonDye,tails,robeDrop,dress,crestDye,gear]=[
   ['cross',212,'056347',123,'37ac75',128,119,'stole','0c9159'], // 关羽
   ['robe',180,'b4cbdf',48,'bad7ff',148,131,'cloud','eff7ff','jade'],
   ['kite',204,'cee5fc',174,'197bff',83,86,'wing','b6dbfe'],
   ['hide',105,'824420',40,'302439',39,62,'tiger','d89344','fang'],
   ['cross',142,'234b91',131,'2d77ec',71,89,'wolf','f4efe7'],
   ['short',64,'724b25',57,'ecbd53',59,81,'stole','a07239','arrows'],
   ['royal',210,'2a8451',39,'ffd570',119,111,'court','edd275','jade'],
   ['split',149,'138889',168,'4ae1bf',76,85,'horn','b4ebff'],
   ['torn',137,'882229',93,'ec461c',37,64,'fang','c37c46'],
   ['kite',195,'4c234d',83,'ce843f',118,116,'feather','cf5736','jade'],
   ['short',83,'187157',130,'d34523',65,81,'wing','4ac591'],
   ['petal',149,'2ca284',172,'70fbd3',110,73,'cloud','6fefd2'],
   ['royal',217,'212150',49,'f5bf5c',119,113,'sable','afa2b1','chain'], // 曹操
   ['torn',198,'322143',152,'80549e',145,129,'feather','64528e'],
   ['cross',167,'25449b',77,'9ad5ff',75,82,'crescent','e9edff'],
   ['hide',92,'6f4627',28,'ad6c29',33,52,'bear','82532c','fang'],
   ['short',58,'692929',82,'b32e23',32,59,'fang','ebcd8a','chain'],
   ['torn',165,'182754',105,'2357c5',87,75,'wolf','536b93'],
   ['hide',105,'254b77',108,'3ca9fc',48,78,'wing','8bcafd','arrows'],
   ['cross',112,'4b341f',164,'f4eee1',49,65,'stole','dccfbc'],
   ['petal',178,'673399',171,'c364fd',117,83,'feather','a158db'],
   ['robe',182,'183967',41,'946940',83,99,'court','7799bc','flag'],
   ['short',78,'1f3150',53,'d5985b',58,78,'wall','d89c45'],
   ['split',196,'363787',126,'85b5ff',98,110,'cloud','acd9ff','jade'],
   ['royal',210,'752444',64,'c33823',124,118,'court','ffbc63','chain'], // 孙权
   ['cross',203,'c51524',153,'f42a23',107,114,'wing','ffdd9a'],
   ['petal',127,'ac2035',127,'fc533e',89,75,'feather','f77a3b','arrows'],
   ['kite',149,'b32f1b',189,'fb4021',73,90,'crescent','f6b159'],
   ['hide',147,'863f17',92,'f16b15',78,92,'tiger','f1b34d','chain'],
   ['short',82,'67331e',145,'e63123',51,71,'horn','c2dbff','daggers'],
   ['short',54,'1a5b7f',173,'18c1de',45,57,'stole','2c98ad','bells'],
   ['split',183,'ba3315',103,'ff973f',126,121,'cloud','fec486'],
   ['robe',198,'d7dcdf',61,'f7f4ec',106,113,'stole','efefeb'],
   ['torn',113,'af5128',82,'ff941d',41,64,'wall','b96327','flag'],
   ['short',71,'60262e',121,'ac393c',35,60,'fang','704147','chain'],
   ['split',109,'1b4d64',173,'ef392d',63,68,'wing','73ced9'],
   ['royal',219,'c10f19',190,'ff1616',97,90,'flame','ed3533'], // 吕布
   ['petal',180,'ae4d99',194,'fc99ef',137,109,'petal','fdb2e5'],
   ['royal',191,'601b38',42,'951535',92,105,'bear','492b3d','chain'],
   ['royal',199,'a07123',64,'efd591',123,116,'court','ffdf78','flag'],
   ['torn',107,'952d1b',94,'ed4926',49,69,'horn','e99f3e','fang'],
   ['split',167,'ac771c',123,'fff048',133,127,'stole','fee04c','seal'],
   ['cross',148,'493673',89,'675ab4',59,81,'wall','e9b538','flag'],
   ['short',77,'712635',108,'af1626',46,63,'crescent','c26e38'],
   ['kite',178,'e8f3ff',138,'b3d4fd',99,83,'wolf','c5ddff','flag'],
   ['hide',98,'90410c',34,'c7602b',34,52,'bear','dbae62','fang'],
   ['petal',106,'cd4721',136,'ff8e22',67,63,'feather','ff5422','fang'],
   ['torn',155,'153149',94,'437bb3',73,78,'sable','8c7964','daggers']
  ][id];
  const mantle='#'+dye,crestTone='#'+crestDye,fringe='#'+ribbonDye;
  const pelt=['bear','wolf','sable','tiger'].includes(dress);
  function regalia(){

    if(gear==='daggers'){
      // Long ring-pommel sidearms in leather scabbards; spiral handle wrap.
      for(const i of (id===29?[-1,1]:[0])){
        const base=[8,16,-24],end=[-61+13*i,137-5*i,-58+10*i];
        const at=t=>vMix(base,end,t);
        m.tube(base,at(.77),7,8.5,shade(main,.54),10);
        for(const t of [.58,.675,.733])m.tube(at(t),at(t+.013),8.9,8.9,trim,10);
        m.tube(at(.77),end,4.2,3.7,shade(fringe,.39),9);
        for(let j=0;j<7;j++)m.tube(at(.8+.026*j),at(.809+.026*j),4.6,4.4,shade(trim,.82),8);
        const o=at(.77);m.tube(plus(o,[-8,-5,6]),plus(o,[8,5,-6]),4.5,4.5,trim,9);
        const ring=q=>plus(end,[5.6*sin(q),6+6*cos(q),-5.6*sin(q)]);
        for(let k=0;k<10;k++)m.tube(ring(k*PI/5),ring((k+1)*PI/5),1.7,1.7,trim,5)
      }
    }
    if(gear==='arrows'){
      // Slung leather quiver, with individually fletched shafts.
      const n=7;
      const base=[8,10,-26],rim=[-38,96,-45];
      m.tube(base,rim,10,16,shade(mantle,.62),12);
      for(const t of [.07,.16,.83,.95])m.tube(vMix(base,rim,t),vMix(base,rim,t+.045),11+t*6,11.4+t*6,trim,12);
      for(let i=0;i<n;i++){
        const w=(i/(n-1)-.5)*2,tip=[-74+w*24,146+9*cos(i*2),-67+w*11],q=vMix(rim,tip,.65);
        const start=plus(rim,[w*10,0,w*6]);
        m.tube(start,tip,1.4,1.1,'#cd9354',7);

          for(const sign of [-1,1]){
            const del=[sign*3,sign*2,-sign*3.5];
            m.quad(vMix(start,tip,.57),plus(q,del),plus(vMix(q,tip,.81),del),tip,i%2?fringe:'#efecdb')
          }

      }
    }

    if(gear==='seal'){
      // Yellow Turban ritual papers, suspended from a half-circle of bells.
      for(let i=0;i<5;i++){
        let f=i/4,a=-1.5+f*1.75;
        const pt=(x,t)=>[-23-18*cos(a)+x*6-46*t,97+17*sin(a)+53*t*cos(a)+x*3,-28-38*t+7*sin(t*8+3*i)-24*f];
        const p=pt(0,0);
        m.tube([-13,78,-16],p,1.6,1.6,trim,6);
        m.ball(p,[5,5,5],trim,7,4);
        for(let j=0;j<15;j++)for(let k=0;k<5;k++){
          const x=k*.4-1,t=j/15;
          m.quad(pt(x,t),pt(x+.4,t),pt(x+.4,t+1/15),pt(x,t+1/15),
            (j===1||j===13||j%4===0&&k>0&&k<4||j>4&&j<11&&k===2)?'#d63713':j<3?trim:'#ffe457')
        }
      }
    }
    if(gear==='flag'){
      // The small command pennant and its crossbar turn with the spine.
      const fh=id===39?174:158,royal=id===39,fire=id===33,white=id===44;
      const pole=[-45,fh,-53],root=[-9,15,-24];
      m.tube(root,pole,3.5,2.1,'#ad7743',8);
      m.tube(pole,plus(pole,[-3,13,-3]),5,0.2,trim,8);
      const pn=(r,t)=>{
        const x=r*(fire?1.27:white?.83:royal?1.15:1);
        const bevel=id===42?27*(1-Math.abs(2*r-1)):fire?25*r:royal?-27*(1-Math.abs(2*r-1)):white?27*Math.abs(2*r-1):12*r;
        return plus(pole,[15*t-29*x+4*sin(r*6+t*5),-4-72*t+bevel*t,-42*x+5*sin(6*r+3*t)])
      };
      m.tube(pn(-.12,0),pn(1.1,0),2,1.7,trim,7);
      for(let i=0;i<12;i++)for(let j=0;j<15;j++){
        if(j>12&&i%4===2)continue;
        const d=Math.abs(i-5.5)+Math.abs(j-6)*.84;
        const col=i===0||i===11||j===0||j===12||d<1.7||d>3&&d<4.3?
          (white?'#4466ad':royal?'#ffeb94':trim):fire?'#bc341a':royal?'#a03d22':mantle;
        m.quad(pn(i/12,j/15),pn((i+1)/12,j/15),pn((i+1)/12,(j+1)/15),pn(i/12,(j+1)/15),col)
      }
    }
    if(['fang','jade','bells','chain','seal'].includes(gear)){
      const bell=gear==='bells',tooth=gear==='fang',jade=gear==='jade';
      const f=t=>[32*t,53+34*t*t,34-18*t*t];
      for(let j=-6;j<=6;j++){
        const t=j/6,p=f(t),w=tooth?4:jade?3.7:gear==='seal'?5:2.7;
        m.ball(p,[w,w,w],jade?'#69dfb9':tooth?'#935425':j%2?trim:gold,7,4);
        if(j>-6)m.tube(f(t-1/6),p,1.5,1.5,gold,5);
        if(tooth&&j%2===0)m.tube(p,plus(p,[3*t,-14+5*t*t,6]),4,.4,'#ffe5b9',7);
        if(bell&&j%2===0){
          m.lathe(p,[[-14,7,7],[-12,8,8],[-10,6,6],[-4,5,5],[-1,1,1]],trim,9);
          m.ball(plus(p,[0,-15,0]),[2,2,2],gold,6,4)
        }
      }
      if(jade){badge(0,43,36,10,trim);badge(0,43,39,7,'#46b898')}
    }
  }
  function shoulderDress(e){
    m.applique=m.ix.length;m.underFur=pelt;
    const outer=(x,y,z)=>[e*x,y,z],h=crestTone;
    if(pelt){
      // Let the fur cover the shoulder. Keep the metal mask on the front.
      for(let k=0;k<m.v.length;k+=3){m.v[k]*=.9;m.v[k+1]*=.85;m.v[k+2]*=.88}
      const w=dress==='bear'?1.28:dress==='sable'?1.04:dress==='tiger'?1.16:1.12;
      m.ball(outer(2,8,-4),[28*w,17*w,27*w],shade(h,.77),13,7);
      for(let row=0;row<3;row++)for(let i=0;i<14;i++){
        const a=(i+.37*row)*.29-2.1,sz=(23-5*row)*w;
        const point=outer(4+sz*cos(a),4+row*6,sz*sin(a)-4);
        const r=(35-3*row+6*cos(13*a+row))*w;
        const tip=outer(5+r*cos(a),-25+row*21+7*sin(8*a+row),r*sin(a)-5);
        const c=dress==='tiger'&&i%3===1?'#452413':shade(h,.81+.14*row+.21*cos(12*a));
        m.tube(point,tip,8*w,.25,c,5)
      }
      if(id===45||id===15){
        for(const z of [0,15]){
          const p=outer(25,1,z),q=outer(37,-14,z+11),s=outer(42,-36,z+14);
          m.tube(p,q,8.5,5.2,trim,8);m.tube(q,s,5.2,.3,'#ffe9c9',9)
        }
      }
      return
    }
    if(dress==='stole'||dress==='court'||dress==='cloud'||dress==='wall'){
      if(dress==='stole'&&e===1)return;
      if(dress==='stole'||dress==='cloud'){
        for(let k=0;k<m.v.length;k+=3){m.v[k]*=.86;m.v[k+1]*=.9;m.v[k+2]*=.82}
      }
      // Overlapping brocade or rigid lames, rolled and piped free edges.
      const robe=dress!=='wall',length=dress==='stole'?89:dress==='court'?66:robe?51:57;
      const arc=(a,t)=>{
        const r=(dress==='stole'?30:25)+10*t+(robe?3*cos(12*a+t*4):2*t),l=a*2.39;
        return outer((r*cos(l)+4+11*t*t)*(1-.54*(1-t)**5),20-t*(length+13*a)+6*t*cos(4*a),r*sin(l)-15*t*t)
      };
      for(let i=0;i<22;i++)for(let k=0;k<13;k++){
        const a=i/11-1,z=a+1/11,t=k/13,T=t+1/13;
        const c=k===0||k===12||i===0||i===21||!robe&&k%3===0?trim:
          k===11||i===1||i===20?shade(h,.49):shade(h,.93+.1*sin(17*a));
        m.quad(arc(a,t),arc(a,T),arc(z,T),arc(z,t),c)
      }
      if(dress==='stole'||dress==='court'){
        const point=(x,y,d=0)=>plus(arc(.2+x*.22,.29+y*.18),[e*(2+d),0,3+d]);
        const c=point(0,0,4);
        for(let i=0;i<12;i++){
          const p=k=>point(cos(k*PI/6),sin(k*PI/6));
          m.tri(p(i),p(i+1),c,i%2?shade(trim,.72):trim);
          m.tube(p(i),p(i+1),1.3,1.3,trim,5)
        }
        m.ball(c,[5,5,5],gem,9,5)
      }
      return
    }
    const fang=dress==='fang'||dress==='horn'||dress==='crescent';
    const n=dress==='feather'?8:dress==='crescent'?2:fang?3:dress==='flame'?6:4;
    for(let i=0;i<n;i++){
      const q=i/(n-1),front=outer(6+q*10,8-16*q,-9),r=dress==='feather'?1.33:dress==='flame'?1.26:1;
      const end=outer((29+14*sin(q*3))*r,(42-60*q)*r,-(33+30*q)*r);
      const mid=plus(vMix(front,end,.49),[7*e,dress==='crescent'?-12:1,9]);
      if(dress==='crescent'){
        const p=t=>outer(12+38*sin(t*2.16),5+49*(1-q*.95)*t*t-16*q-14*sin(t*3),-10-37*t);
        for(let k=0;k<7;k++)m.tube(p(k/7),p((k+1)/7),11-1.55*k,9.5-1.55*k,k===3||k===1?trim:h,8)
      }else if(fang){
        m.tube(front,mid,10,6.7,shade(h,.72),8);m.tube(mid,end,6.8,.3,dress==='fang'?'#fff2cd':h,8);
        m.tube(vMix(front,mid,.42),vMix(front,mid,.55),9,9,trim,8)
      }else{
        const w=dress==='petal'?17:11,core=plus(mid,[4*e,1,-3]);
        for(const s of [-1,1]){
          const p=plus(mid,[0,s*w,-4*s]);
          m.tri(front,p,core,shade(h,s<0?.83:1.16));m.tri(p,end,core,s<0?h:shade(h,1.2));
          m.tube(p,end,1.35,.22,dress==='feather'?fringe:trim,4)
        }
        m.tube(front,core,1.85,.9,trim,5)
      }
    }
  }
  make('body',()=>{
    armour3D(m,u,s,'body');regalia();
    const tailor=(s.heavy?.064:0)+(u.id===38?.079:0)-(ladyCut(u.id)?.069:0);
    function ladyCut(id){return [11,26,37,46].includes(id)}
    // Taper the actual lower cuirass and sash together, keeping relief attached.
    for(let i=0;i<m.v.length;i+=3){
      const y=m.v[i+1],q=cl((58-y)/34);
      m.v[i]*=1+q*tailor;
      m.v[i+2]*=1+q*(tailor+(u.id===38?.082:0))
    }
  });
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
    const end=robeDrop;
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
    const len=robeDrop+(sage?0:5);
    const apronWidth=cut==='royal'?18:sage?16:cut==='petal'?10:cut==='short'?9:13;
    const apronDye=cut==='royal'?mantle:cut==='split'?fringe:id===2?'#1b5dac':main;
    const hem=(r,t,pad=0)=>[r*(apronWidth+6*sin(t*2.7))+t*t*(cut==='cross'?13:3),
      5-len*t+(cut==='royal'?1:cut==='petal'?21:14)*t*t*Math.abs(r),
      20+24*Math.pow(t,.72)+pad-3*r*r+1.4*cos(6*r)];
    for(let h of sides)for(let j=0;j<4;j++)for(let n=0;n<3;n++){
      let t=j/4,T=t+.25,l=h*[0,.72,.88][n],r=h*[.72,.88,1][n];
      m.quad(hem(l,t),hem(r,t),hem(r,T),hem(l,T),[apronDye,lining,band][n]);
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
    const width=cut==='short'?27:cut==='robe'?34:heavy?56:46,len=drop;
    const thread=steel?'#aec5ec':'#ce9353',base=mantle;
    const pt=(a,t,raise=0)=>{
      const theta=a*14+1.64*t+.22*cos(a*4),wave=sin(theta+1.2*t);
      const arc=cos(a*3.83+1.2*t);
      let widthAt=width+51*t-16*sin(t*3.8),z=12*a*a-12*t;
      const xyz=[a*widthAt+7*sin(6.7*t)-26*t*t,
        -t*(len-31*a*a+12*cos(7*a)+5*wave+14*arc)+t*t*18*sin(3*a+1.4),
        z-(5+8*t)*wave-22*t*t*arc-t*(62+18*t)+raise];

      const k=drop/190;
      xyz[1]=xyz[1]*k-t*drop*(1-k);
      xyz[2]*=Math.min(1,k);
      if(cut==='royal'){xyz[0]*=1-.10*t;xyz[1]-=(id===36?30:17)*t*t*a*a;xyz[2]*=.88}
      if(cut==='cross'){xyz[1]+=t*(39*a+10);xyz[0]*=1-.12*t;xyz[2]*=.9}
      if(cut==='robe'||cut==='short'){xyz[0]*=1-t*.48;xyz[2]*=.62}
      if(cut==='kite'){xyz[1]+=t*t*35*Math.abs(a);xyz[0]*=1-.16*t*t}
      if(cut==='hide'||cut==='torn'){xyz[1]+=t*t*(14*sin(27*a)+9*cos(41*a));xyz[0]*=.83}
      if(cut==='petal'||cut==='split'){
        xyz[1]+=t*t*(cut==='petal'?37*Math.abs(sin(a*8)):72*(1-Math.abs(a)));
        xyz[0]+=26*t*t*a
      }
      xyz.loom=[a,t];return xyz
    };
    const n=52,levels=[0,.07,.14,.21,.29,.36,.42,.48,.55,.62,.69,.74,.79,.83,.86,.874,.895,.91,.947,.965,.979,1];
    let prev=[];
    for(let j=0;j<levels.length;j++){
      const t=levels[j],row=Array.from({length:n+1},(_,k)=>pt(2*k/n-1,t));
      if(j>0)for(let k=0;k<n;k++){
        let r=(2*k+1)/n-1;
        const lit=.97+.15*sin(r*14+1.64*t)+.088*cos(r*7-5*t);
        let col=t===.874||t===.965||t===1?thread:t===.91||t===.979?shade(base,.45):base;
        if(id===2&&Math.abs(r)>.63)col=Math.abs(r)>.86?'#effaff':Math.abs(r)>.78?'#92b9ec':'#275fba';
        if(cut==='royal'&&(Math.abs(r)>.91||Math.abs(r)>.66&&Math.abs(r)<.72))col=thread;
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
  for(let e of sides)make('shoulder'+e,()=>{armour3D(m,u,s,'pauldron',e);shoulderDress(e)});
  // Articulated riding boots, tapered vambraces and arched greaves. Bone
  // meshes run from proximal to distal in unit Y; joint pieces use world units.
  const dusk='#191727', leather=has(3,15,16,45)?'#4b302c':'#312536';
  const welt=steel?'#728aa6':'#b67b41', glint=steel?'#edf6ff':'#ffe2a3';
  const iron=has(3,36,38,43)?'#584554':sage?'#3a3855':id===0?'#35574d':shade(plate,.93);
  const pants=sage?shade(main,.66):id===2?'#273454':has(0,4,36)?'#35273a':'#242338';
  const naked=has(3,15,16,45,46), trimCloth=has(2,4,14,17,44)?'#254484':has(3,36,46)?'#9f1e25':main;
  // Each ring shares vertices with the next, including folds at the hem.
  function limb(rows,n,map){
    let last;
    for(const r of rows){
      const ring=Array.from({length:n},(_,i)=>{
        const a=i*2*PI/n,x=sin(a),z=cos(a);
        return map?map(r,x,z,a):[x*r[1],r[0],r[2]*z+(r[4]||0)]
      });
      if(last)for(let k=0;k<n;k++){
        const j=(k+1)%n;
        m.quad(last[k],last[j],ring[j],ring[k],r[3])
      }
      last=ring
    }
  }
  // A raised centre ridge, scrolled gilded rims and recessed side planes.
  function flute(rows,arc){
    let prev;
    const angles=[-1,-.89,-.44,-.13,0,.13,.44,.89,1];
    for(const [h,w,d,tip,offset,col] of rows){
      const r=angles.map(q=>{
        const a=q*arc,k=1-Math.abs(q),crest=k*k;
        return [w*sin(a),h+tip*crest,offset+d*cos(a)+3.4*crest]
      });
      if(prev)for(let i=0;i<8;i++){
        const b=Math.min(i,7-i);
        m.quad(prev[i],prev[i+1],r[i+1],r[i],col||(b===0?welt:b===1?iron:b===2?shade(iron,1.27):band))
      }
      prev=r
    }
  }
  // Fold a bevelled edge around the surface of a guard. Radius is in
  // model units while height follows the individual bone's length.
  function ridge(path,radius,face,side=1){
    let last;
    for(const [height,arc,w] of path){
      const sample=(da,r)=>[r*sin(side*(arc+da)),height,r*cos(side*(arc+da))];
      const d=radius(height),p=[sample(-w,d-.4),sample(0,d+1.1),sample(w,d-.4)];
      if(last){
        m.quad(last[0],last[1],p[1],p[0],face);
        m.quad(last[1],last[2],p[2],p[1],welt)
      }
      last=p
    }
  }
  make('thigh',()=>{
    // Soft trouser folds press into a strap beneath the thigh lames.
    limb([[-.08,10,11],[.07,17,18,pants],[.29,19.6,21,pants],[.52,18.9,20,pants],
      [.62,17.6,18.3,shade(pants,1.12)],[.66,17,17.3,shade(pants,.78)],
      [.705,17.4,17.4,pants],[.756,16,16.5,trimCloth],[.784,15.9,16.5,lining],
      [.802,15.3,15.9,welt],[.92,14,14.6,leather],[1.07,12,13,dusk]],14,([h,w,d],x,z,a)=>{
        const gather=1+.048*sin(6*a+8*h);
        return [w*x*gather,h+.019*x*cos(h*12)+.013*sin(a*3),z*d*gather+.6]
    });
    if(!robe){
      // Scalloped side lames following the hip crease. Each fold faces
      // down and overlaps the one below it, with a fine rolled edge.
      limb([[.272,17,19],[.315,20.3,21.9,night],[.41,20.6,21.2,shade(iron,.74)],
        [.628,19.7,20.6,night],[.638,19.5,20.3,welt],[.658,18.4,19.4,night],[.69,16.1,17.2,pants]],16,
        ([h,w,d],x,z)=>[x*w,h+.062*z,d*z+.4]);
      for(let i=0;i<2;i++){
        const h=.503-.117*i,r=20+.85*i;
        for(let j=-3;j<=3;j++){
          const a=j*.465+(i-.5)*.22,q=.062*Math.cos(a)-.003*Math.abs(j);
          const point=(d,t,z)=>[(r+z)*sin(a+d),h+q+t,(r+z+1.1)*cos(a+d)];
          const crest=point(0,.074,1.22),tip=point(0,.131,1.02),rim=point(0,.144,.53);
          for(const e of sides){
            const A=point(e*.235,.024,-.49),B=point(e*.231,.103,.25),C=point(0,.013,.08);
            m.tri(A,C,crest,night);
            m.quad(crest,A,B,tip,e===1?shade(iron,.88):shade(iron,1.04));
            m.tri(B,tip,rim,i?shade(iron,1.36):welt)
          }
        }
      }
    }
  });
  make('shin',()=>{
    // Layer the greave over a soft boot. Extend the inner gaiter upward
    // behind the patella to keep a continuous silhouette in a deep crouch.
    limb([[-.08,9,10],[.048,13,13.9,dusk],[.094,14.3,15.2,leather,-.2],
      [.138,14.7,15.4,trimCloth,-.7],[.21,15.2,16.2,shade(iron,.61),-1.7],
      [.31,15.7,16.4,shade(iron,.73),-2.4],[.42,14.8,15.6,shade(iron,.67),-2.5],
      [.62,12.2,13.2,shade(iron,.62),-1.3],[.74,10.9,11.4,leather],
      [.78,11.5,12,welt],[.815,11.1,11.6,lining],[.85,11,11.9,trimCloth],
      [.87,10.7,11.6,band],[.946,10.6,11.2,leather],[1.052,10.5,11.7,dusk]],14);
    if(!sage){
      flute([[.11,13.7,13,.008,-.6],[.14,15.6,15.8,.022,-.4,welt],
        [.22,16,16.4,.05,-.54],[.235,16.2,16.6,.055,-.54,band],
        [.31,16.4,16.5,.053,-.9],[.465,15.1,15.3,.055,-.8],
        [.647,12.2,12.9,.087,-.1],[.7,11.9,12.5,.11,0,welt],
        [.715,11.6,12.4,.111,0,band],[.735,11.1,11.9,.11,0,night]],1.99);
      for(const e of sides){
        const edge=h=>17.4-10*Math.max(0,h-.3);
        ridge([[.275,.9,.01],[.313,.67,.113],[.365,.49,.104],[.441,.58,.087],
          [.54,.49,.072],[.65,.235,.011]],edge,band,e);
        ridge([[.316,1.55,.01],[.364,1.18,.097],[.395,.86,.074],
          [.46,.71,.096],[.51,.64,.01]],edge,shade(iron,1.36),e)
      }
    }else for(let i=0;i<3;i++)shell(.31+i*.121,16.1-i,15.5-i,.031,trimCloth,15.8-i,15.15-i,0,-1.6,9)
  });
  make('arm',()=>{
    const clothArm=sage||robe,base=clothArm?main:naked?skin:pants;
    const drape=clothArm?(id===1?22:id===13?18:id===37?16:sage?15:9):0;
    if(naked){
      // Taper the deltoid, triceps and biceps into a softer elbow.
      limb([[-.2,4,5],[-.12,11,12,skin],[.05,14,15,skin],[.21,15.5,16,skin],[.32,14.9,15.6,skin],
        [.365,15.2,15.9,trimCloth],[.395,15.2,15.9,band],[.45,14.8,15.2,lining],
        [.49,14,15,skin],[.58,14.5,15.2,skin],[.653,14.4,15.3,skin],
        [.75,13,14,skin],[.839,11.1,11.8,skin],[.946,10.7,11.3,skin],[1.044,9,9.5,skin]],
        17,([h,w,d],x,z,a)=>{
          const flex=Math.exp(-((h-.62)**2)/.025),f=1+flex*(.058*cos(3*a)-.021*cos(2*a));
          return [x*w*f,h,z*d*f+flex*1.3]
        });
      return
    }
    limb([[-.15,7,8],[.012,14,14,base],[.19,15,16,base],[.375,14.9,15,base],
      [.46,15.5,15.4,clothArm?lining:iron],[.49,15.2,15.3,band],[.558,14.8,15.1,trimCloth],
      [.59,14.1,14.6,lining],[.632,14.3,14.9,base],[.71,14.1,14.2,base],
      [.74,12.9,13.4,lining],[.77,13.2,13.9,base],[.81,13.2,13.8,base],
      [.88,11,11.8,lining],[.913,12,12.2,clothArm?band:trimCloth],[1.028,10,10.6,base],
      [1.045,10.5,10.75,clothArm?welt:base],[1.053,8.3,8.55,lining],[.947,5.6,6.1,dusk]],14,
      ([h,w,d],x,z,a)=>{
        const dip=drape*h*h*h*(w<7?.28:1),fold=1+(clothArm?.075:.039)*sin(5*a+2*h);
        return [x*(w+dip)*fold,h+dip*(.058-.092*z)/12+.037*x*sin(h*6),z*(d+dip*1.3)*fold-dip]
    })
  });
  make('brace',()=>{
    // The leather socket continues below the palm; the metal guard stops
    // before the wrist crease so the fist is free to turn around the grip.
    limb([[-.095,8,9],[.018,10.7,11.3,naked?skin:leather],[.09,11.8,12.3,leather],
      [.142,12.7,13,welt],[.208,13,13.4,lining],[.29,12.8,13.3,trimCloth],
      [.42,12.2,12.7,iron],[.61,10,10.7,iron],[.665,9.4,10,night],
      [.705,9.6,10.4,band],[.763,9.9,10.1,trimCloth],[.795,9.4,9.7,welt],
      [.841,8.9,9.4,lining],[.946,8.2,8.4,leather],[1.065,6.5,7,leather]],14);
    if(!sage){
      flute([[.12,12.4,12.9,-.056,0],[.152,13.4,13.7,-.065,0,welt],
        [.181,13.55,13.95,-.054,0,band],[.331,13.25,13.8,.012,0],
        [.488,11.9,12.6,.047,0],[.603,10.5,11.3,.083,0],
        [.636,10.2,11.1,.092,0,welt],[.657,10,10.8,.09,0,band]],2.47);
      for(const e of sides){
        const edge=h=>14.4-9.1*Math.max(0,h-.31);
        ridge([[.206,.95,.01],[.29,.57,.134],[.42,.46,.09],[.604,.21,.015]],edge,band,e);
        ridge([[.23,1.88,.01],[.276,1.54,.119],[.368,.92,.112],[.453,.69,.02]],edge,shade(iron,1.41),e)
      }
    }
  });
  make('boot',()=>{
    // Profiles run heel to toe. The heel and forefoot contact the ground;
    // the instep rises off it and the last cap folds into a short hooked toe.
    const sections=[[-15,1,-12,5],[-13,10,-13,9],[-7,12.6,-13,14],[1,12,-13,16],[7,11,-11.2,13],
      [14,12,-12,8.5],[19,12.85,-13,6.2],[21,13.1,-13,5.4],[24,13,-13,5],
      [25.4,13.3,-13,5.1],[27,12.9,-13,4.4],[30,11.8,-12.4,4.5],[33,9.3,-10,5.5],[35,7.8,-8,6.8],
      [37,4,-5,8],[38,1,1,9]];
    let last;
    for(const [z,w,sole,top] of sections){
      const weltY=sole+4.45,lift=top-weltY;
      const p=(x,y)=>[x*w,y,z];
      const row=[p(0,sole),p(.93,sole),p(1,sole+3),p(.99,weltY),p(.94,weltY+lift*.33),
        p(.72,weltY+lift*.72),p(.32,top-.36),p(0,top),p(-.32,top-.36),
        p(-.72,weltY+lift*.72),p(-.94,weltY+lift*.33),p(-.99,weltY),p(-1,sole+3),p(-.93,sole)];
      if(last)for(let j=0;j<14;j++){
        const k=(j+1)%14,a=Math.min(j,13-j);
        const shadeToe=z>21&&!sage?(z===25.4?welt:a===6?band:a<4?night:iron):a===3?dusk:leather;
        m.quad(last[j],last[k],row[k],row[j],a<2?'#100f18':a===2?welt:shadeToe)
      }
      last=row
    }
    // Jointed instep plates continue the greave onto the riding boot.
    if(!sage)for(let j=0;j<2;j++)for(const e of sides){
      const at=(x,y,z)=>[x*e,y+3.6*j,z-6*j];
      const a=at(0,10.7,13),b=at(0,8.4,22),c=at(9.4,4.7,20),d=at(11.9,1.1,13);
      m.quad(a,b,c,d,j?shade(iron,.9):iron);
      m.quad(b,c,at(10.1,3.7,20.4),at(0,7.2,22.6),j?welt:band);
      m.quad(c,d,at(12,-2,14),at(10,2,20.1),night)
    }
    limb([[0,11.3,12],[7,11.2,13,leather],[10,11.7,12.8,welt],[13,10.7,12.1,night],[16,10,11,trimCloth]],10);
    for(let e of sides){
      m.quad([0,8.3,17],[0,10.6,12],[e*11,.7,8],[e*12,.3,12],iron);
      m.quad([0,8.4,17],[0,7.8,19],[e*11,.45,14],[e*11.7,1,11],band)
    }
  });
  make('knee',()=>{
    // Recess the edge of the poleyn into a padded leather surround.
    // Shell sections return around both sides instead of floating in front.
    limb([[-15,6,7],[-10,12,12,leather],[-7,14.2,14.3,lining],[-1,15.2,15.2,leather],
      [5,14.6,14.8,leather],[10,12.5,12.8,trimCloth],[15,7,8,leather]],14);
    if(sage)return;
    const path=[[0,17],[6.8,12],[12.8,10],[16.9,12.6],[16,1],[14,-6],[8,-11.1],[0,-16.5]];
    const face=(x,y,z=0)=>[x,y,18.8-.043*x*x-.031*y*y+z];
    for(const e of sides){
      let prev;
      for(const [x,y] of path){
        const list=[face(e*x*.87,y*.93,-4),face(e*x,y),face(e*x*.935,y*.921,1.2),
          face(e*x*.822,y*.78,1.05),face(e*x*.738,y*.702,1.29),face(e*x*.5,y*.451,1.8)];
        if(prev){
          const colors=[night,welt,band,night,iron];
          for(let t=0;t<5;t++)m.quad(prev[t],list[t],list[t+1],prev[t+1],colors[t]);
          m.tri(prev[5],list[5],face(0,0,3),shade(iron,1.21))
        }
        prev=list
      }
      const wing=(x,y,z=0)=>face(e*x,y,z+2.1);
      m.quad(wing(1,5),wing(10,8),wing(7,3),wing(2,-2,1),welt);
      m.tri(wing(1,5,.4),wing(10,8,.3),wing(5,4,1.6),band);
      m.tri(wing(6.5,2,1),wing(11,5,1),wing(2,-7,.7),shade(iron,1.54));
      // A small circular pin fastens the lateral straps.
      m.tube([e*11,.5,1],[e*15.6,.5,1],6.4,4.6,iron,9);
      m.tube([e*15.55,.5,1],[e*16.2,.5,1],3.5,2.36,welt,8);
      m.tube([e*16.2,.5,1],[e*16.7,.5,1],2.48,1.34,band,8)
    }
    motif((x,y,z=0)=>face(x,y,z+3.5),8.2,4.3,welt,glint);
    motif((x,y,z=0)=>face(x,y,z+4.4),5.9,2.8,iron,band)
  });
  make('hand',()=>{
    // A rounded heel of the palm meets the wrist even when the hand rotates
    // through a large angle. Each finger wraps the cylinder of the hilt.
    const bare=robe||lady||naked,flesh=bare?skin:'#543839',palm=bare?skin:'#34232b';
    limb([[-11,1,1],[-9,6.3,5.8,palm,-1],[-5,8.1,7.3,palm,-2],
      [1,8.6,8.1,palm,-2.5],[6,8.5,7.7,palm,-2],[9,7,6,palm,-1],[11,2,2,palm]],11);
    for(let i=0;i<4;i++){
      const y=7.25-4.83*i,r=2.76-i*.158;
      let prev;
      for(const [x,z,a,s] of [[-5.7,-5.3,-.45,1.07],[-6.8,-1.1,-.03,1.15],[-6.3,3.1,.21,1.05],
        [-4.4,5.9,.87,1],[-1.6,7,1.38,1.02],[2.7,6.5,1.95,.897],[5.2,4.5,2.58,.84],[5.3,2.9,2.96,.53]]){
        const row=Array.from({length:6},(_,j)=>{
          const phi=j*PI/3,t=r*cos(phi)*s;
          return [(x+t*cos(a))*(1-.028*i),y+r*sin(phi)-.089*x,z-t*sin(a)-.17*i]
        });
        if(prev)for(let k=0;k<6;k++){
          const j=(k+1)%6;
          const coat=(!bare&&z===3.1&&k<2)?welt:k===2?palm:flesh;
          m.quad(prev[k],prev[j],row[j],row[k],coat)
        }
        prev=row
      }
    }
    m.tube([5.6,5,-4.1],[8.1,7,3.7],4.6,3.65,flesh,7);
    m.tube([8.1,7,3.7],[5,6.3,7.3],3.64,3.32,flesh,7);
    m.tube([5,6.3,7.3],[.32,2.9,8.7],3.3,2.1,flesh,7);
    if(!sage){
      const cap=(x,y,t=0)=>[x,y,-11.5+.071*x*x+.046*y*y-t];
      for(let e of sides){
        let prev;
        for(const [x,y] of [[0,10],[5,8],[8,4],[7,-5],[4,-8],[0,-10]]){
          const pts=[cap(e*x,y,-3),cap(e*x,y),cap(e*x*.83,y*.856,.5)];
          if(prev){
            m.quad(prev[0],pts[0],pts[1],prev[1],night);
            m.quad(prev[1],pts[1],pts[2],prev[2],welt);
            m.tri(prev[2],pts[2],cap(0,0,1.6),iron)
          }
          prev=pts
        }
      }
      motif((x,y,z=0)=>cap(x,y,z+1.6),6.4,4,band,glint)
    }
  });
  make('elbow',()=>{
    // The soft joint is fully rounded and partly covered by each sleeve.
    m.ball([0,0,0],naked?[10.85,10.8,10.9]:[11.6,11.85,11.7],
      naked?skin:robe?lining:pants,13,8)
  });

    // Separate satin streamers anchored under the scarf. The wide cloth
  // changes section along its length so the edge curls over itself.
  for(let side of sides)make('scarf'+side,()=>{
    const cloth=fringe;
    const tone=shade(cloth,.55),light=shade(cloth,1.39);
    let prev,top=side===-1, length=top?ribbon:ribbon*.67;
    if(sage)length*=.82;
    for(let i=0;i<=24;i++){
      const t=i/24,q=t*length,a=4.6*t+(top?.7:-.36);
      const pos=r=>{let tilt=sin(7.8*t+(top?.41:1.4))*.90,
        w=(top?9.5:6.8)*(1+.23*sin(5*t))*(1-.71*t**5);
        return [side*(8+q*.35)+15*sin(a*1.72)+w*r*sin(tilt),Math.min(1,ribbon/128)*(21*sin(a)+7*sin(a*2.43)-42*t*t)+(top?9:-12)*t+r*w*cos(tilt),-q+7*t*t*r]};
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
        let pleat=(5+10*t)*sin(6*r+4*t), flare=28+t*(tails*.49)+pleat,span=r*(21+t*tails*.15);
        return [side*(flare+span*.17-13*t),5-t*tails-17*t*(1-r*r)+side*t*6+t*t*(cut==='petal'?15*r:cut==='split'?22*Math.abs(r):0),
          -4-Math.min(86,tails*.69)*t*t+span-23*t+3*pleat*.27]
      });
      const facing=cut==='petal'||cut==='split'?fringe:id===2?'#2365c8':id===1?'#5d8eba':main;
      let col=[band,lining,shade(facing,.77),facing,shade(facing,.74),facing,lining,band];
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
 const frames=new Map(),pixelLimit=16*1024*1024;
 let used=0,lastFrame=null,quality=1,contacts,edgeTip;
 let resolution=1.92,cost=0,count=0;
 // Lower the internal raster scale only on CPU-limited devices. Close-ups
 // and rotating previews always use the full quality target.
 function budget(ms){
   cost+=ms;
   if(++count<14)return;
   if(cost/count>36)resolution=Math.max(1.29,resolution-.21);
   else if(cost/count<13)resolution=Math.min(2.12,resolution+.105);
   count=cost=0
 }
 function soles(c,u,x,y,scale){
   if(!contacts||!c.createRadialGradient||u.show||u.h>1||u.mode==='fall')return;
   for(const [fx,fy,opacity] of contacts){
     if(opacity<=0)continue;
     c.save();c.globalAlpha*=opacity;
     c.translate(x+fx*scale,y+fy*scale);
     c.scale(scale,.194*scale);
     const shade=c.createRadialGradient(0,0,4,0,0,37);
     shade.addColorStop(0,'#020416ec');shade.addColorStop(.56,'#06081894');shade.addColorStop(1,'#080f1a00');
     c.fillStyle=shade;c.fillRect(-38,-38,76,76);c.restore()
   }
 }
 function sample(u,angle,time,scale){
   if(scale>1.5||u.show&&angle!==.64)return '';
   const mode=u.mode;
   let frame;
   if(mode==='idle'||mode==='block')frame=Math.round((time*2.7+u.id*.78)*8/PI)%16;
   else if(mode==='walk')frame=Math.round((u.walk||0)*355/9/(182*physiques[u.id].size)*26)%26;
   else if(mode==='hurt'||mode==='fall'||mode==='dash')frame=[Math.round(cl(u.t,0,u.len||.8)*30),u.len,u.hp>0?'':'down'].join('/');
   else if(mode==='attack'||mode==='special'||mode==='pursue')frame=[u.chain,u.len,Math.round(u.t*29)].join('/');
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
   lastFrame={img,contacts,edgeTip,x:(left-X)/S,y:(top-Y)/S,w:w/S,h:h/S};
   used+=w*h;frames.set(key,lastFrame)
 }
 function draw(c,u,x,y,scale,angle,time,reuse=false,spacing=0){
   init();
   if(reuse){
     soles(c,u,x,y,scale);if(gpu)gpu.blit(c,x,y,scale);else blit(c,x,y,scale);
     return
   }
   const motion=movement(u,time,scale,spacing,physiques[u.id]);
   spacing=motion.spacing;
   const animate=!!motion.values;
   const paceLoop=animate&&u.mode==='walk'&&motion.weight===1&&Math.abs(motion.forward)>.996&&!spacing;
   const dynamic=animate&&(motion.blend<1||u.mode==='walk'&&!paceLoop||u.mode==='attack'||u.mode==='special'||u.mode==='pursue');
   const poseKey=gpu||dynamic?'':paceLoop?[u.id,'step',angle,Math.sign(motion.forward),Math.round(motion.progress*26)%26].join(':'):sample(u,angle,time,scale);
   const key=poseKey&&poseKey+':'+spacing;
   lastFrame=key&&frames.get(key);
   if(lastFrame&&!animate){
     frames.delete(key);frames.set(key,lastFrame);contacts=lastFrame.contacts;edgeTip=lastFrame.edgeTip;soles(c,u,x,y,scale);
     bladeTrail(c,u,edgeTip,x,y,scale,time);
     blit(c,x,y,scale);return
   }
   const timed=!gpu&&!u.show&&scale<=1.5&&typeof window!=='undefined';
   const start=timed?performance.now():0;
   if(!gpu)S=timed?Math.min(quality,resolution):quality;
   let p=built.get(u.id)||build(u),s=styles[u.id],rig=physiques[u.id],b=rig.body,mode=u.mode,t=u.t||0;
   if(!gpu&&!lastFrame){
     for(let row=lowY;row<=highY;row++){
       let start=row*W+lowX,end=row*W+highX+1;
       bytes.fill(0,start,end);depth.fill(-1000,start,end)
     }
     lowX=W;lowY=H;highX=highY=0
   }
   contacts=[];
   const beat=sin(time*2.7+u.id*.78),sway=cos(time*2.7+u.id*.78);
   const kind=u.type,fan=kind==='fan',bow=kind==='bow',staff=kind==='staff',shield=kind==='shield';
   const hammer=kind==='hammer'||kind==='axe',pole=['spear','ji','guandao'].includes(kind);
   const twin=['dualJi','dualSword','claws'].includes(kind),chainArm=kind==='whip'||kind==='nunchaku';
   const lady=[11,26,37,46].includes(u.id),sage=[1,9,13,31,37,41].includes(u.id),show=!!u.show;
   const walk=motion.weight,phase=motion.progress*PI*2,step=walk*sin(phase);
   const air=mode==='pursue',sprint=mode==='dash',down=mode==='fall',hurt=mode==='hurt'||down;
   const counter=mode==='special'&&u.kind==='counter',riposte=counter&&u.len<.4;
   const guard=mode==='block'||counter&&!riposte,special=mode==='special'&&!guard,ult=mode==='windup';
   const hit=mode==='attack'||special||air||ult,sp=special?u.kind:'';
   const up=sp==='launch',rush=sp==='rush',crush=sp==='crush',spin=sp==='spin',flurry=sp==='flurry';
   const cast=['orb','fire','bolt','spread'].includes(sp),high=mode==='attack'&&u.chain===2;
   // Time the apex to the simulation's actual contact frame. Travel, extension,
   // recovery and cloth lag each have a different acceleration curve.
   const ease=x=>{x=cl(x);return x*x*(3-2*x)};
   const len=u.len||.47;
   const index=flurry?Math.min(2,Math.floor(t/.157)):0,local=flurry?t-index*.157:t;
   const at=ult?.46:air?.235:sp?rush?.16:crush?.285:flurry?.112:sp==='bolt'?.17:riposte?.043:.215:u.chain===3?.18:.116;
   const span=flurry?(index===2?len-.314:.157):len;
   const thrust=hit?ease((local/at-.365)/.635):0;
   const lunge=flurry?ease(t/.112)*(1-ease((t-.426)/Math.max(.08,len-.426))):0;
   const wind=flurry?.28*sin(PI*cl(t/.106)):hit?ease(local/(at*.445))*(1-thrust):0;
   const decay=hit?ease((local-at)/Math.max(.03,span-at)):0;
   const slash=flurry?lunge*(.75+.25*cos((t-.112)*2*PI/.157)):thrust*(1-decay*decay),trail=flurry?lunge*.36:thrust*Math.sin(decay*PI);
   const finisher=mode==='attack'&&u.chain===3||ult;
   // Commit the torso to a turn before the hit frame and open the guard
   // again as the trailing leg returns. Keep long weapon tips clear of the floor.
   const turn=spin?2*PI*ease((t-at+.012)/(len-at-.032)):0;
   const pain=hurt?(down&&u.hp<=0?1:1-ease((t/len-.29)/.71)):0;
   const recoil=pain*(.81+.19*sin(PI*cl(t/.135)));
   const evade=sprint?sin(cl(t/.27)*PI)**.7:0;
   const [openAngle,pitch0,swivel,hx,hy,hz,freeY,freeZ,otherPitch=82]=guards[u.id];
   const rad=PI/180, pivot=openAngle*rad*(show?.5:1);
   const hook=sp==='pull',siphon=sp==='drain',ram=rush&&shield;
   const dip=guard?1:0,drive=cast?bow?.04:.20:up?u.id===36?.55:.34:
     rush?ram?1.11:u.id===4?1.36:1.22:air?.55:spin?.37:crush?1.13:finisher?1.2:1;
   // A sword guard, a spear lunge and a scholar's stance use the same
   // anatomical landmarks. The soles and the lengths of the bones are fixed.
   const {size,hip:hipY,upper,leg,arm,limb,shoulder:acromion}=rig;
   const stride=show?rig.step*.68:rig.step;
   const slide=cl(spacing)*(show||air||sprint?0:1);
   const push=drive*slash,loading=wind*(up?1.38:crush||finisher?-.43:cast?.12:rush?.88:.55);
   const stanceDrop=show?1.2:1.3+.0028*stride*stride+(s.heavy?4:sage||lady||bow?-.7:1.1);
   const load=(dip*17+evade*31+12*pain+loading*18+(up?-4:push*20))*size;
   const stand=hipY-stanceDrop+beat*(show?.82:1.46);
   const rise=.5-.5*cos(2*phase);
   const travel=walk*motion.forward,strafe=walk*motion.across;
   const restY=lerp(stand,hipY-(16.5-7.8*rise+Math.abs(strafe)*10)*size,walk);
   const [rollBody,tip,yaw,px,py,pz,skirtSwing,gust]=control(motion,'body',[
     (show?.025:0)+.011*beat-.119*wind+.071*slash-.104*recoil-.049*step-.071*strafe,
     (show?-.018+rig.lean*.48:rig.lean)+.012*sway+.144*dip+.46*evade+.094*travel
       -recoil*(down?.29:.467)+(up?.226:-.16)*wind+(up?-.158:drive*(crush?.374:.302))*slash-(hook?.174:0)*trail,
     -pivot+.024*beat-.104*travel*cos(phase)-.07*strafe-.30*wind+
       (cast?bow?-.43:.26:high?-.158:spin?.63:ram?-.19:rush?.24:.345)*slash-(hook?.51:.146)*trail+.245*recoil,
     (step*4.6-5*wind+1.57*beat)*size,restY-load,
     show?0:size*(2.2*sway-4.6+3.4*travel+(24-11*slide)*push-wind*14-17*trail*(hook?1:0)+9*evade-9*recoil),
     walk*cos(phase-.41)*motion.forward,
     cl((show?.07:.22+.34*walk)+.83*evade+.21*wind+.62*slash+.34*trail+.13*dip+.058*sway)
   ]);
   const ax=xf([0,0,0],0,angle+turn);
   const pelvis=[px,py,pz];
   const legs=[];
   for(let side of [-1,1]){
     const front=side===1;
     // During support the sole travels back exactly as far as the root
     // moved. A cubic swing has matching velocities at toe-off and landing.
     const at=(motion.progress+(front?0:.5))%1,q=cl(2*at-1);
     const arc=sin(q*PI),offset=at<=.5?.25-at:-.25-.5*q+smooth(q);
     const travelX=offset*182*size*motion.forward,travelZ=offset*113*size*motion.across;
     const idleToe=show?(front?.22:-1.115):front?.25-.57*slide+.096*wind:-1.46-pivot*.28-.09*dip-.065*slash;
     const gaitToe=(front?.197:-.244)-.52*slide-.15*motion.across;
     const dz=front?stride+push*29+dip*7:stride+wind*7;
     const forward=front?lerp(dz,16+push*7,slide)+evade*23:-(dz+6*slide+evade*19);
     const spread=(show?rig.stance*.84:rig.stance+(sprint?6:0))-(front?3*slide:0);
     // The court foreshortens lane changes differently from the model lens.
     // Solve to the projected floor under EACH boot before bending the knee.
     const lane=offset*size*motion.across*94;
     const [fx,fz,alt,pitch,toe,lift,depthStep]=control(motion,'leg'+side,[
       lerp(side*spread,side*16*size+travelX*.105-travelZ*.8,walk),
       lerp(forward,side*8*size+travelX*1.164+travelZ*.592-(front?slide*12:0),walk),
       size*(arc*arc*25*walk+(air?front?52:19:0)),
       (.33*sin(2*PI*q)+.136*arc)*walk*motion.forward+(air?(front?.18:.52):0),
       lerp(idleToe,gaitToe,walk),walk*arc*arc,walk*lane
     ]);
     const shoe=xf([0,0,0],pitch,toe,0,rig.boot*.827,1,rig.boot*.94);
     let minY=-13;
     if(pitch){
       const v=p.boot.v;minY=Infinity;
       for(let j=0;j<v.length;j+=3)minY=Math.min(minY,v[j]*shoe[1]+v[j+1]*shoe[4]+v[j+2]*shoe[7])
     }
     const foot=[fx,-minY+alt-depthStep,fz];
     const socket=[side*rig.ankle,-4,side*(show?1:4.8)];
     const dx=foot[0]-socket[0]-pelvis[0],dz2=foot[2]-socket[2]-pelvis[2];
     const ceiling=foot[1]-socket[1]+Math.sqrt(Math.max(0,(leg-.85)**2-dx*dx-dz2*dz2));
     pelvis[1]=Math.min(pelvis[1],ceiling);
     legs.push({side,foot,socket,toe,shoe,lift,depthStep})
   }

   const floor=pelvis[1],spine=xf(pelvis,tip,yaw,rollBody);
   const hip=chain(ax,spine),compress=cl((hipY-floor-9)/50);
   drawMesh(p.body,chain(hip,xf([0,0,0],0,0,0,b,1.108*upper,b*.92+.06)));
   const hem=(sage||s.robe?1.001:lady?.881:.906)*size;
   drawMesh(p.skirt,chain(ax,xf(pelvis,-.04-.16*slash-.07*step,-.079+.29*yaw+.086*skirtSwing,.013*sway-.034*step,
     rig.pelvis*(sage?.945:.972),hem*(1-.22*compress),rig.pelvis*.905)));

   flutter=2*(time*2.7+u.id*.78);pressure=.82+.88*gust;
   for(let e of [-1,1]){
     const flow=sin(time*4.7+u.id+.8*e);
     drawMesh(p['train'+e],chain(ax,xf(pelvis,.08+gust*.57+.076*flow,.13*e+.21*trail+.22*yaw,.08*e*sway,
        rig.pelvis*.89,size*.91*(1-.15*compress),b*.94)));
     drawMesh(p['scarf'+e],chain(hip,xf([0,92*upper,-13*b],-.9*tip+.26*gust+.13*flow+.1,
       -yaw*.52+.19*e+.11*sway,e*.24+.19*flow,b*.89,upper*.85,.91*size)))
   }
   const capeTilt=.44*gust+.045*sin(time*2+u.id)-tip*.84+.18*recoil;
   drawMesh(p.cape,chain(hip,xf([0,89*upper,-18*b],capeTilt,-.12+.11*sway-.44*yaw,
     -.085+.095*sin(time*2.4)-.14*trail,b*.93,size*(1-.11*compress),1.014*size)));
   const hs=rig.head/103;
   drawMesh(p.head,chain(hip,xf([0,rig.neck,3.4*b],-.84*tip-.19*recoil+.019*beat-.015,
     (show?-.14:-.174)-.95*yaw+.034*sway+.12*recoil,-.035+.027*beat+.085*wind-.09*slash,
     hs*(lady?.87:.902),hs,hs*.935)));
   for(const {side,foot,socket,toe,shoe,lift,depthStep} of legs){
     const H=plus(pelvis,socket);
     const direction=toe+(side===1?-.02:.18);
     const knee=hinge(H,foot,[sin(direction),0,cos(direction)],rig.thigh,leg-rig.thigh);
     function segment(a,end,girth){
       const y=sub(end,a),x=norm(cross(y,[sin(toe),0,cos(toe)])),v=norm(cross(x,y));
       return chain(ax,[...mul(x,girth),...y,...mul(v,girth),...a])
     }
     drawMesh(p.thigh,segment(H,knee,limb*1.102));drawMesh(p.shin,segment(knee,foot,limb*.985));
     drawMesh(p.knee,chain(ax,xf(knee,0,toe*.85,0,limb*.975,.938*size,limb*.975)));
     shoe[9]=foot[0];shoe[10]=foot[1];shoe[11]=foot[2];
     const placed=chain(ax,shoe);
     drawMesh(p.boot,placed);
     const pad=vec(placed,0,-12,7);
     contacts.push([pad[0],pad[2]*.103+depthStep,cl(1-lift*1.65)])
   }

   // Weapon keyframes are relative to the pelvis, independent of torso lean.
   // The guide hand slides along the shaft instead of reaching through it.
   const arch=bow,rod=pole||hammer,shaft=rod&&!(show&&u.id===36);
   let h=[hx*b,hy+1.65*beat,hz],off=[45*b,freeY+beat,freeZ];
   let a=pitch0*rad+.015*sway,twist=swivel*rad,roll=0,offA=otherPitch*rad,offTwist=.43;
   // At very short range draw back the butt, leave the guide hand
   // forward and keep the two cutting edges out of the head silhouettes.
   // Each pole retains its own high or low line even at minimum distance.
   if(pole&&slide){
     const [tilt,rise,pull]=inside[u.id];
     h[1]=lerp(h[1],rise+1.65*beat,slide);
     h[2]-=pull*slide;
     a=lerp(a,tilt*rad+.017*sway,slide);
     twist=lerp(twist,.64,slide)
   }else if(!show&&(hammer||kind==='sword')&&twist>0&&a<1.51)a=lerp(a,1.51,slide);
   if(show&&u.id===36){h=[-62*b,21+beat*2,21];a=.34;twist=-1.38}
   if(show&&u.id===2){h=[-54*b,33+beat,22];a=1.71;twist=1.23}
   const restGrip=[...h,...off,a,twist,offA,offTwist];
   // Maintain each class's idle grip throughout locomotion. Step load
   // travels from the pelvis to the opposite shoulder and through BOTH fists.
   const pace=walk*cos(phase-.19)*motion.forward;
   const carry=sin(phase*2-.66)*walk;
   const drawBack=evade*(rod?19:24);
   if(walk||sprint){
     const swing=twin?14:rod||fan||bow||staff?4:9;
     h=plus(h,[walk*2.2+pace*2,walk*4.8+2.6*carry+8*evade,
       -walk*4+pace*swing-drawBack]);
     off=plus(off,[-2*walk,3.5*walk+2.8*carry,-pace*13-drawBack*.4]);
     a+=.042*carry+.025*pace+evade*(rod?.115:.19);
     twist+=.064*pace-.06*walk-.12*evade;
     offA-=.072*pace;offTwist-=.09*pace
   }
   if(guard){h=[-41,54,69];off=[29,71,69];a=fan?1.3:.63;twist=1.27;if(bow){h=[29,54,80];a=.15;twist=.53}}
   if(hurt){
     h=vMix(h,[-63*b,22,26],recoil);off=vMix(off,[61*b,38,19],recoil);
     a=lerp(a,1.68,recoil);twist=lerp(twist,.87,recoil)
   }
   if(air||ult){
     h=vMix(h,rod?[-68,ult?75:31,ult?32:-12]:[-67,ult?119:82,17],wind);
     h=vMix(h,rod?[-36,ult?69:54,ult?94:76]:ult?[-23,71,117]:[-24,52,102],slash);
     off=vMix(off,[41,20,18],slash);
     a=lerp(a,rod?(ult?.48:1.24):twin?1.25:chainArm?.63:.42,wind);
     a=lerp(a,air?1.96:1.84,slash)+.31*trail;
     twist=lerp(twist,rod?(ult?.65:.57):twin?-1.38:chainArm?-.89:.43,wind);
     twist=lerp(twist,.49,slash)+trail*.39;
     if(fan)twist-=1.3*wind;
     if(bow){h=[24,67+16*wind,77+24*slash];a=-.08+.09*slash;twist=.59-.27*slash}
   }
   if(mode==='attack'){
     const [x,y,z,lx,ly,lz,pa,ta,oa,ot]=restGrip;
     const back=finisher?.84:.55,quick=ease(t/at);
     const travel=quick*(1-decay);
     const pre=wind*back*(1-quick);
     const bend=(rest,load,contact,follow=0)=>lerp(lerp(rest,load,pre),contact,travel)+follow*trail;
     const sweep=rod?high?1.39:finisher?1.86:1.58:high?1.32:finisher?1.92:1.6;
     if(!bow){
       const reverse=twin&&high;
       a=bend(pa,rod?.81:.53,reverse?1.27:sweep,reverse?0:.23);
       twist=bend(ta,rod?.63:.06,reverse?-1.56:.41,.26);
       if(!reverse){
         h=[bend(x,-62,rod?-31:-19),bend(y,finisher?88:63,high?78:finisher?61:53),
           bend(z,rod?-10:11,rod?finisher?97:79:111)];
         off=[bend(lx,41,48),bend(ly,56,23),bend(lz,48,24)]
       }else{
         h=[bend(x,-64,-51),bend(y,25,29),bend(z,15,21)];
         off=[bend(lx,39,36),bend(ly,61,78),bend(lz,37,105)];
         offA=bend(oa,1.11,1.56);offTwist=bend(ot,.65,.19)
       }
     }else{
       h=[bend(x,34,32),bend(y,65,67),bend(z,59,106)];
       a=bend(pa,.24,.035);twist=bend(ta,.41,.32)
     }
   }
   // Connect the three alternating cuts through the contact times used by Duel.
   if(flurry){
     const open=ease(t/.112),crossCut=ease((t-.112)/.157),lastCut=ease((t-.269)/.157);
     const out=ease((t-.426)/Math.max(.08,len-.426));
     const beat1=open*(1-crossCut),beat2=crossCut*(1-lastCut),beat3=lastCut*(1-out);
     const rest=1-beat1-beat2-beat3;
     const sweep=(origin,a,b,c)=>rest*origin+beat1*a+beat2*b+beat3*c;
     const [x,y,z,lx,ly,lz,pa,ta,pb,tb]=restGrip;
     const uppercut=kind==='claws',chop=kind==='dualJi';
     h=[sweep(x,-26,-48,-23),sweep(y,uppercut?32:69,36,uppercut?91:chop?45:71),sweep(z,102,26,117)];
     off=[sweep(lx,41,36,41),sweep(ly,21,uppercut?39:75,23),sweep(lz,18,98,23)];
     a=sweep(pa,1.625,1.31,uppercut?.78:chop?2.01:1.73);
     twist=sweep(ta,.49,-.93,.49);
     offA=sweep(pb,1.05,1.62,1.05);offTwist=sweep(tb,.6,.18,.6)
   }
   if(special&&!flurry){
     // Belt-relative preparation, strike and follow-through. Use a convex
     // blend, including the original personal guard on both ends. Keep
     // the guide hand on the physical shaft through the entire motion.
     const [x,y,z,lx,ly,lz,pa,ta]=restGrip;
     const finish=trail*.76;
     const key=(rest,back,contact,through)=>lerp(lerp(rest,back,wind),lerp(contact,through,finish),slash);
     const arc=(pre,strike,recover)=>{
       h=[x,y,z].map((r,j)=>key(r,pre[j],strike[j],recover[j]));
       a=key(pa,pre[3],strike[3],recover[3]);
       twist=key(ta,pre[4],strike[4],recover[4])
     };
     const free=(pre,strike,recover)=>{off=[lx,ly,lz].map((r,j)=>key(r,pre[j],strike[j],recover[j]))};
     if(up){
       // The long glaive rises through a broad arc. A spear drives from
       // the back hip and the halberd finishes high above the near shoulder.
       const great=u.id===36,moon=u.id===0;
       arc([-60,7,-7,2.03,.35],[-35,great?72:moon?58:63,82,great?.965:moon?1.12:1.19,.54],
           [-26,great?92:83,58,great?.59:moon?.72:.69,moon?1.26:.76]);
       free([41,67,50],[45,32,11],[43,28,24])
     }else if(rush&&!ram){
       const height=u.id===4?39:u.id===14?66:u.id===27?34:u.id===44?63:54;
       arc([-60,27,-24,1.27,.64],[-38,height,85,1.54+(height-52)*.0027,.29],
           [-31,height-6,73,u.id===14?1.28:1.58,.50])
     }else if(crush){
       const drop=hammer?2.20:u.id===3?1.93:2.04;
       arc([-59,98,19,rod?.68:.31,.45],[-32,64,100,drop,.39],
           [-21,24,79,drop+.15,.92]);
       free([27,58,64],[55,24,-11],[49,30,22])
     }else if(spin){
       arc([-64,31,3,1.31,-.34],[-28,50,78,1.64,.39],[-34,56,52,1.48,.87]);
       free([41,38,42],[47,61,81],[52,36,40]);
       if(twin){offA=key(offA,1.09,1.51,1.36);offTwist=key(offTwist,.66,1.53,1.18)}
     }else if(hook){
       arc([-66,63,-4,rod?1.09:.45,-.12],[-27,59,109,1.48,.38],[-58,34,7,1.25,.95]);
       free([41,37,24],[48,43,16],[43,67,72])
     }else if(siphon||riposte||ram){
       arc([-62,74,13,.97,.63],ram?[-58,28,3,1.89,.59]:[-21,72,121,1.61,.32],
           [-56,34,20,1.92,.81]);
       free([45,42,54],[43,50,9],[55,32,35])
     }else if(cast){
       if(bow){
         // The bow mesh includes the string. Its nock and the drawing
         // hand share one moving socket, even as the bow tips into the shot.
         arc([41,81,70,-.17,.29],[25,73,105,-.035,.22],[29,57,88,.13,.52])
       }else if(fan||staff){
         arc([-63,66,12,staff?.32:.46,-1.19],[-38,54,94,staff?.96:1.21,.54],[-41,32,79,staff?.72:1.68,.83]);
         free([31,68,48],[41,56,72],[43,28,42])
       }else{
         arc([-57,88,8,.48,-.51],[-32,61,111,1.49,.39],[-33,42,78,1.98,1.06]);
         free([36,55,62],[49,39,12],[38,31,37])
       }
     }
   }
   if(shield){off=ram?[38,51+12*slash,62-16*wind+47*slash]:[39,47,guard?94:62];offA=ram?.09+.13*slash:.09;offTwist=ram?-.11:.05}
   // Reach from the shoulder sockets rather than from the tips of the armour.
   // When both hands hold the same weapon solve for one shared translation:
   // each hand gives a sphere of allowed grip origins. Project the desired
   // grip onto their intersection, keeping the hand spacing on the shaft.
   const length=pole?(show?(u.id===36?1.04:1.12):1.081)*size:1;
   let reach=lerp(hammer?(kind==='hammer'?47:61):guard?61:74-16*wind,rod?49:42,slash);
   const source=motion.from?.grip;
   if(source&&motion.blend<1){
     // Take the short path past the angle seam for paired swords and flails.
     const near=(theta,origin)=>theta+2*PI*Math.round((origin-theta)/(2*PI));
     twist=near(twist,source[7]);offTwist=near(offTwist,source[10])
   }
   const carriage=control(motion,'grip',[...h,...off,a,twist,roll,offA,offTwist,reach]);
   h=carriage.slice(0,3);off=carriage.slice(3,6);
   [a,twist,roll,offA,offTwist,reach]=carriage.slice(6);
   const homeHand=pt=>[pt[0]*size,pt[1]*upper,pt[2]*size];
   const fitting=fan?.86*size:bow?.966*size:hammer?.94*size:staff?.96*size:1;
   const grip=xf(plus(pelvis,homeHand(h)),a,twist,roll,fitting,length*fitting,fitting);
   h=grip.slice(9);
   off=shaft?vec(grip,0,reach,0):bow?vec(grip,0,0,-59):plus(pelvis,homeHand(off));
   const shoulder=d=>vec(spine,d*acromion,87*upper,0);
   const primary=arch?1:-1,mainA=shoulder(primary),offA0=shoulder(-primary);
   const cap=arm-.98,project=(v,o)=>{
     const r=sub(v,o),L=Math.hypot(...r);
     return L>cap?plus(o,mul(r,cap/L)):v
   };
   if(shaft||bow){
     const delta=sub(off,h),other=sub(offA0,delta);
     const left=project(h,mainA),right=project(h,other);
     if(Math.hypot(...sub(left,other))<=cap)h=left;
     else if(Math.hypot(...sub(right,mainA))<=cap)h=right;
     else{
       const centre=vMix(mainA,other,.5),axis=norm(sub(other,mainA)),offset=sub(h,centre);
       const parallel=offset[0]*axis[0]+offset[1]*axis[1]+offset[2]*axis[2];
       const radial=norm(sub(offset,mul(axis,parallel)));
       const radius=Math.sqrt(Math.max(0,cap*cap-.25*Math.hypot(...sub(mainA,other))**2));
       h=plus(centre,mul(radial,radius))
     }
     off=plus(h,delta)
   }else{h=project(h,mainA);off=project(off,offA0)}
   for(let j=0;j<3;j++)grip[9+j]=h[j];
   const aux=xf(off,offA,offTwist,.03);
   for(let side of [-1,1]){
     const first=side===primary,A=first?mainA:offA0,B=first?h:off;
     // Transport the resting elbow direction from a forward reach into the
     // current reach plane. A fixed pole projected onto that plane used
     // to flip by half a turn when the wrist passed through it.
     const axis=norm(sub(B,A)),ref=[0,-.28,.96];
     const sideBend=[side*(.75+.17*wind),-.96,-.28];
     const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
     const bend=sub(sideBend,mul(plus(axis,ref),dot(axis,sideBend)/Math.max(.001,1+dot(axis,ref))));
     const elbow=hinge(A,B,bend,arm*.518,arm*.482);
     const across=norm(cross(sub(elbow,A),sub(B,elbow)));
     drawMesh(p.arm,chain(ax,armSegment(A,elbow,limb,across)));
     drawMesh(p.brace,chain(ax,armSegment(elbow,B,limb*.974,across)));
     drawMesh(p.elbow,chain(ax,xf(elbow,0,side*.3,0,limb,limb,limb)));
     const outer=rig.armour;
     const lift=cl((elbow[1]-A[1]+arm*.46)/(arm*.67));
     const swing=cl((elbow[2]-A[2])/arm,-.55,.55);
     drawMesh(p['shoulder'+side],chain(hip,xf([side*acromion,87*upper+lift*3,4*swing],tip*.18-.3*swing,-side*.21*swing,
       -side*(.078+.24*lift+.076*wind+.07*slash),outer,outer*.95,outer)));
     const hand=first||shaft||bow?xf(B,a,twist,roll):p.second?aux:xf(B,.16,side*.4,.08);
     const glove=(.65*size+.35*limb)*.909;
     drawMesh(p.hand,chain(ax,chain(hand,xf([0,0,0],0,0,0,-side*glove,glove,glove))))
   }

   const weapon=chain(ax,grip),point=vec(weapon,...p.weapon.apex);
   const tipY=-.994*point[1]+.103*point[2];
   edgeTip=[point[0],tipY,Math.atan2(tipY+.994*weapon[10]-.103*weapon[11],point[0]-weapon[9])];
   drawMesh(p.weapon,weapon);
   if(p.second)drawMesh(p.second,chain(ax,aux));

   soles(c,u,x,y,scale);
   bladeTrail(c,u,edgeTip,x,y,scale,time);
   if(gpu){gpu.render(c,x,y,scale,u,flutter,pressure);return}
   if(lastFrame){frames.delete(key);frames.set(key,lastFrame);blit(c,x,y,scale);return}
   ink(key,u);blit(c,x,y,scale);
   if(timed)budget(performance.now()-start)
 }
 function blit(c,x,y,scale){
   if(lastFrame){let f=lastFrame;c.drawImage(f.img,x+f.x*scale,y+f.y*scale,f.w*scale,f.h*scale);return}
   let left=lowX-1,top=lowY-1,w=highX-lowX+3,height=highY-lowY+3;
   c.drawImage(buf,left,top,w,height,x+(left-X)*scale/S,y+(top-Y)*scale/S,w*scale/S,height*scale/S)
 }
 function height(id){
   const crest=id===36?49:[4,5,8,14,18,22,29,32,40,42,44,47].includes(id)?32:17;
   return physiques[id].stature+crest
 }
 function stature(id){return physiques[id].stature}
 return {draw,styles,height,stature}
})();
