// Hair roots and control points are in mm relative to the skull centre.
// Multiple tapered locks share one buffer and draw call, including flyaways.
const resources=new WeakMap();
const {min,max,pow,sin,cos,abs,PI}=Math, TAU=2*PI;
const mix=(a,b,t)=>a+(b-a)*t;
function rng(seed){
  return ()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296;
}
function hairResources(T){
  if(resources.has(T))return resources.get(T);
  // Vary the thickness, colour and phase of individual fibres. UVs run
  // along the lock, including the underside, through each turn of a curl.
  const n=512,h=128,pixels=new Uint8Array(n*h*4), rand=rng(92831);
  const grain=Array.from({length:n},()=>rand()*.95+.065);
  for(let y=0;y<h;y++){
    const u=TAU*y/h;
    for(let x=0;x<n;x++){
      const f=TAU*x/n;
      const s=x+2*sin(u+5*f)+1.2*cos(3*u+9*f)+.42*sin(4*u+13*f)+.24*sin(u*5-f*2);
      const i=Math.floor(s),a=grain[(i+n)%n],b=grain[(i+1+n)%n];
      const fine=mix(a,b,s-i);
      const g=80+fine*165+23*sin(27*f+.8*sin(u))+21*sin(57*f+.7*sin(2*u))+17*rand();
      let k=(x+y*n)*4;
      pixels[k]=pixels[k+1]=pixels[k+2]=min(255,g);
      pixels[k+3]=255;
    }
  }
  const map=new T.DataTexture(pixels,n,h);map.needsUpdate=true;
  map.anisotropy=4;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;
  map.generateMipmaps=true;map.wrapS=map.wrapT=T.RepeatWrapping;
  const material=new T.MeshPhongMaterial({vertexColors:true,map,side:T.DoubleSide,shininess:48,specular:0x080708,alphaToCoverage:false});
  material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec3 axis; attribute float growth; varying float vGrowth; varying vec3 vHairAxis;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n vHairAxis=normalMatrix*axis;vGrowth=growth;');
    shader.fragmentShader='varying float vGrowth; varying vec3 vHairAxis;\n'+shader.fragmentShader.replace(
      '#include <opaque_fragment>',`
      vec3 viewD=normalize(vViewPosition);
      vec3 fibre=normalize(vHairAxis);
      vec3 halfD=normalize(viewD+vec3(.34,.70,.63));
      float g=dot(fibre,halfD);
      float front=max(0.,dot(normal,halfD));
      float streak=pow(max(0.,1.-g*g),21.)*front;
      float glint=pow(max(0.,1.-g*g),127.)*front;
      float edge=pow(1.-clamp(dot(normal,viewD),0.,1.),3.);
      float tint=sampledDiffuseColor.r;
      outgoingLight+=tint*tint*(vec3(.041,.030,.022)*streak+vec3(.019,.017,.015)*glint
            +mix(vec3(.023,.024,.026),vec3(.048,.026,.020),smoothstep(-1.,1.,normal.x))*edge);
      #include <opaque_fragment>
      if(vGrowth < 0.999){
        float coverage=smoothstep(0.,1.,(vGrowth+tint*.47-.17)*1.20);
        if(coverage < .32)discard;
        gl_FragColor.rgb += vec3(.22,.135,.09)*(1.-coverage);
      }`);
  };
  material.customProgramCacheKey=()=> 'bay-fibres-2';
  const res={material,geos:new Map()};resources.set(T,res);return res;
}
function sculpt(T,woman,rival,variant){
  const rand=rng(woman?17452:rival?58513+variant:70985),wig=()=>rand()-.5;
  const base=new T.Color(woman?0x241b1b:rival?[0x21191a,0x5c3729,0xa87949][variant]:0x20191a);
  const V=(x,y,z)=>new T.Vector3(x,y,z),P=[],N=[],C=[],U=[],A=[],I=[],F=[];
  const set=(pos,norm,axis,u,v,shade,growth=1)=>{
    F.push(growth);
    P.push(.001*pos.x,1.708+.001*(pos.y-max(0,pos.y-97)*.16),.001*pos.z);
    N.push(norm.x,norm.y,norm.z);U.push(u,v);
    A.push(axis.x,axis.y,axis.z);
    C.push(base.r*shade,base.g*shade,base.b*shade);
  };
  const bridge=(i,num)=>{
    for(let j=0;j<num;j++){
      const a=i+j,b=a+num+1;I.push(a,a+1,b,b,a+1,b+1);
    }
  };
  const H=woman?117:rival?118:120, W=woman?85:89,D=woman?110:113;
  // The temple dips and ear notches vary continuously around the scalp.
  const rim=[woman?45:39,woman?46:42,40,34,24,5,woman?-22:-28,-14,-6,-12,-53,-75,-87,-96,-101,-103,-104];
  const rows=rival?11:16,columns=rival?80:112;
  // Cubic interpolation down into the sideburns and up over the ear.
  const edge=th=>{
    const a=abs(th)*16/PI, j=Math.floor(a), t=a-j;
    const p=rim[max(0,j-1)],q=rim[j],r=rim[min(j+1,16)],s=rim[min(j+2,16)];
    return q+t*.5*((r-p)+t*((2*p-5*q+4*r-s)+t*(3*(q-r)+s-p)))
      +1.02*sin(13*th)+1.4*sin(5*th)+.43*sin(27*th)+(rival?6:0);
  }
  function surface(th,t){
    const y=edge(th),polar=t*Math.acos(y/H),st=sin(polar),ct=cos(polar),sa=sin(th),ca=cos(th);
    const taper=max(0,(t-.71)/.29)**2;
    const shrink=1-(ca>0?.026+.07*sa*sa:.116)*taper;
    const fill=woman?0:Math.exp(-((abs(th)-.91)**2)/.119);
    return V((W+3*fill)*st*sa*shrink,H*ct,9-(D+11*fill)*st*ca*(1-.016*taper)+.28*sin(37*th));
  }
  for(let i=0;i<=rows;i++){
    const j0=P.length/3,t=i>=rows-2?1-(rows-i)*.036:i*(.928/(rows-2));
    for(let j=0;j<=columns;j++){
      const th=(j/columns-.5)*TAU,sa=sin(th),ca=cos(th),p=surface(th,t),ct=p.y/H,st=Math.sqrt(max(0,1-ct*ct));
      set(p,V(sa*st,.82*ct,-ca*st).normalize(),
          V(sa*ct,-st,-ca*ct).normalize(),j/columns*4,t,(.59+.25*ct)*(rival&&variant===2 ? .38 : 1),
          i===rows?.09:i===rows-1?.78:1);
    }
    if(i>0)bridge(j0-columns-1,columns);
  }
  // Narrow tapered roots feather into the skin across the hairline.
  const roots=rng(woman?3411:8126);
  const count=rival?126:202;
  for(let j=0;j<count;j++){
    const theta=(j+roots()*.94)/count*3.74-1.87;
    const width=.26+.59*roots(),depth=.5+roots()*1.2,reach=.003+roots()*.021;
    const angle=(woman?Math.sin(theta*.84+.24):.28+theta*.46)*.255;
    const bright=.54+roots()*1.24,offset=roots();
    for(let i=0;i<=6;i++){
      const t=i/6,th=theta+angle*(t-.25),center=surface(th,1+reach-(reach+.104)*t);
      const outward=V(sin(th),.1,-cos(th)).normalize();
      const axis=V(cos(th),0,sin(th)),tan=V(.45*angle,1,.14).normalize();
      const w=width*(.03+sin(PI*t)**.9);
      center.addScaledVector(outward,depth*sin(PI*t)-.09);
      const n=P.length/3;
      set(center.clone().addScaledVector(axis,w),outward,tan,offset,t,bright,.18+.85*t);
      set(center.clone().addScaledVector(axis,-w),outward,tan,offset+.005,t,bright,.18+.85*t);
      if(i)bridge(n-2,1)
    }
  }
  function lock(points,w,d,shade=1,steps=15,fly=1,twist=0){
    const path=new T.CatmullRomCurve3(points.map(a=>V(...a)));
    const offset=rand(),m=rival?6:w<14?6:8,frames=[];
    steps=Math.max(8,Math.round(steps*(rival ? .73 : w<14 ? .72 : .80)));
    let last;
    for(let i=0;i<=steps;i++){
      const t=i/steps,center=path.getPoint(t),tan=path.getTangent(t);
      const outward=V(center.x,Math.max(-11,center.y*.89),center.z-6);
      let side=tan.clone().cross(outward);
      if(side.lengthSq()<.0001)side=last?last.clone():V(1,0,0);
      side.normalize();
      if(last){
        if(last.dot(side)<0)side.negate();
        let prev=last.clone().addScaledVector(tan,-last.dot(tan)).normalize();
        side.lerp(prev,.77).normalize();
      }
      last=side.clone();
      let N=side.clone().cross(tan).normalize();
      const spin=twist*(t-.26)+.08*sin(t*5.4+offset);
      side.applyAxisAngle(tan,spin);N.applyAxisAngle(tan,spin);
      const taper=.015+(.16+.84*min(1,t*4))*(1-pow(t,2.69))**.86;
      const width=w*taper*(1+.092*sin(t*8+3*offset)),depth=d*taper;
      frames.push({center,side,N,tan,width,depth});
      const j0=P.length/3;
      for(let j=0;j<=m;j++){
        const a=TAU*j/m-PI+.14*sin(t*6+offset);
        const n=N.clone().multiplyScalar(cos(a)/d).addScaledVector(side,sin(a)/w).normalize();
        if(cos(a)>-.26)n.lerp(outward.clone().normalize(),.37).normalize();
        const p=center.clone().addScaledVector(N,depth*cos(a)).addScaledVector(side,width*sin(a));
        const factor=.59+.51*pow(.5+.5*cos(a),1.45);
        const shine=(.75+.26*sin(t*PI))*(.95+.07*sin(offset*9+a*4+1.4*t));
        set(p,n,tan,offset+(j/m)*w*.018,t*1.3,shade*factor*shine,i<1?.19:i===steps?.14:1);
      }
      if(i>0)bridge(j0-m-1,m);
    }
    // Fine ribbons around a lock break up its silhouette. The two edges
    // of each wisp share a normal to avoid glitter at small screen sizes.
    for(let j=0;j<fly;j++){
      const a=wig()*2.92, off=rand()*.6, delta=wig()*.76,th=.24+rand()*.48,
            bright=(.82+1.74*rand())*shade, raise=j===2?1+rand()*2:rand()*1.7;
      for(let i=0;i<=steps;i++){
        const t=i/steps,{center,side,N,tan,width,depth}=frames[i],angle=a+delta*t+.18*sin(t*7+offset*13);
        const n=N.clone().multiplyScalar(cos(angle)).addScaledVector(side,sin(angle)).normalize();
        const curl=max(0,sin(PI*t))**.6;
        const p=center.clone().addScaledVector(N,(1.04*depth+raise*curl)*cos(angle))
                       .addScaledVector(side,(1.03*width+raise*curl)*sin(angle));
        const u=tan.clone().cross(n).normalize().multiplyScalar(th*curl);
        const first=P.length/3;
        set(p.clone().sub(u),n,tan,off,t,bright);
        set(p.clone().add(u),n,tan,off+.003,t,bright);
        if(i)bridge(first-2,1);
      }
    }
  }
  if(woman){
    // Long wavy underlayers, fanning outward from the occipital ridge.
    for(let i=0;i<13;i++){
      const f=(i-6)/6, angle=f*1.43,x=sin(angle),z=cos(angle),r=rand()*18;
      lock([[x*58,76,z*69+9],[x*80,27,z*103+11],[x*101,-35,z*107+26],
        [x*(88+16*wig()),-91+wig()*28,z*96+30],[x*109+12,-142+wig()*38,z*110+37],[x*89+8+wig()*21,-168-r*.5,z*94+45],
        [x*106+wig()*26,-185-r+wig()*31,z*87+58]],26,17,.68+rand()*.59,23,2,1.3*f)
    }
    for(let i=0;i<8;i++){
      let x=(i-3.5)*20,z=1-x*x*.000061,phase=wig()*29;
      lock([[x*.58,106,44],[x*.95,79,100*z],[x+11,31,131*z],[x-13,-36+phase,145*z],
        [x-16,-82+phase,136*z],[x+24,-119+phase,158*z],[x+21,-153+phase,164*z],
        [x-4,-173+phase,143*z],[x-16,-184+phase,134*z]],18+4*wig(),10,.66+.82*rand(),26,2,1.4);
    }
    // Side part and long front layers curling away from the jaw.
    for(const s of [-1,1]){
      const big=s===1;
      for(let i=0;i<7;i++){
        const f=i/6, z=-91+f*158,shift=wig()*7;
        const root=53+58*sin(.4+f*PI*.75);
        lock([[-25+shift,root-6,z],[-22+s*25,root+19,z-10],[s*(60+17*f),root+4-f*5,z+3],
          [s*(96+shift-9*f),56+f*11,z*.88+20],[s*(95+21*(1-f)),6+wig()*26,z*.56+29],
          [s*(90+15*f),-40+wig()*19,z*.52+53],[s*(119+wig()*21),-101+wig()*32,z*.41+66],
          [s*(111+wig()*22),-151,z*.45+60],[s*(107+wig()*25),-179+20*wig(),z*.34+81]],
           22+4*f,17+5*f,.84+rand()*.63,30,3,.88*s)
      }
      lock([[s*64,63,-42],[s*77,38,-48],[s*73,1,-40],[s*70,-16,-27],[s*68,-27,-24]],9,5,1,16,2,.2)
      if(big){
        lock([[-23,53,-88],[-12,65,-106],[33,54,-106],[81,26,-88],[109,8,-68],[115,-19,-40],[98,-36,-29]],12,6,1,21,3,.82)
        lock([[-21,57,-88],[-17,69,-99],[19,62,-106],[64,46,-91],[97,43,-86],[132,19,-64],[130,-5,-46]],9,5,1.26,20,2,.98)
        for(let i=0;i<5;i++){
          const h=i*6,z=i*6;
          lock([[-23,47+h*.9,-91+z],[0,84+h,-111+z],[44,94+h,-106+z],
          [83,67+h,-95+z],[115,44+h+wig()*9,-78+z],[130+wig()*13,28+h*.68,-43+z],[131+wig()*14,4,-7+z],
          [108,-33,30+z],[116,-70,53+z],[129,-101,54+z],[114,-153+wig()*37,62+z]],16,10,.94+rand()*.63,32,3,1.55)
        }
        lock([[-25,56,-85],[2,77,-111],[52,64,-111],[75,34,-101],[98,10,-74],[104,-17,-54],[96,-39,-47]],6,4,1.38,23,2,.6)
      }else{
        lock([[-26,51,-86],[-54,64,-98],[-84,48,-73],[-100,9,-46],[-86,-22,-27],[-91,-37,-21]],13,8,1.17,19,3,.3);
        lock([[-20,53,-85],[-61,75,-97],[-92,45,-89],[-116,10,-71],[-123,-24,-42],[-106,-61,-29],
          [-107,-102,6],[-128,-135,5],[-128,-169,25],[-110,-184,33]],15,11,1.28,32,3,-1.3)
      }
    }
    // Delicate growth along the shorter side of the part, above the temple.
    for(let i=0;i<5;i++){
      const a=i*3;
      lock([[-33,46+a,-80],[-44,51+a,-84],[-58,38+a,-77],[-68,18+a,-58],[-72,4+a,-38],[-75,1+a,-12]],10,6,.8+.14*i,16,2,-.4);
    }
    lock([[-20,54,-85],[-37,48,-103],[-58,34,-89],[-74,12,-73],[-83,-6,-57],[-86,-27,-50],[-83,-35,-47]],5,3,1.18,19,2,-.45);
    lock([[13,53,-88],[40,38,-102],[68,37,-91],[94,23,-72],[110,4,-50],[108,-20,-36]],4,2,1.14,18,2,.63);
    // A few fine curls frame the earrings, then open out toward the shoulder.
    for(const s of [-1,1]){
      for(let i=0;i<3;i++){
        lock([[s*75,58,-8],[s*(104+i*9),28,-13+i*17],[s*(123+i*7),-12,9+i*15],
          [s*(111+i*9),-54,18+i*15],[s*(129+i*9),-91,24+i*17],[s*(136+i*9),-121,37+i*18],
          [s*(114+i*8),-147,54+i*19],[s*(115+i*7),-172+wig()*25,59+i*19],[s*(143+i*6),-161+wig()*27,52+i*19]],11,8,1.18+rand()*.46,24,3,1.38*s)
      }
    }
  }else if(!rival){
    // Medium-length nape with a soft, irregular outline.
    for(let i=0;i<13;i++){
      const f=(i-6)/6,x=sin(f*1.39),z=cos(f*1.39),end=-114+wig()*30+35*abs(f);
      lock([[x*54,87,z*74],[x*78,52,z*105+6],[x*92,9,z*113+12],[x*85+wig()*16,-35,z*102+18],
        [x*77+wig()*10,-62,z*89+22],[x*74+8,end+3,z*56+22],[x*69-4,end-5+abs(x)*14,z*46+14]],
        18,10,.85+rand()*.35,18,2,1.3*f)
    }
    for(const s of [-1,1]){
      // Sideburn, temple and the swept side above the ear.
      lock([[s*63,48,-53],[s*79,22,-42],[s*76,-13,-36],[s*72,-31,-25],[s*70,-42,-24]],9,4,.82,14,2);
      for(let i=0;i<8;i++){
        const t=i/7, h=11+i*10;
        lock([[s*(61-28*t),h-8,-56-12*t],[s*(87-24*t),h+13,-44-22*t],[s*(92-22*t),h+1+wig()*14,5-20*t],
          [s*(92-16*t),h-18,50-25*t],[s*(79-9*t),h-42,78],[s*66,h-74,96],[s*61,h-87,91]],
          13,7+3*t,.9+rand()*.58,19,2,.68*s)
      }
    }
    // Along the crown, tilt the brushed-back layers toward one temple.
    for(let i=0;i<12;i++){
      const f=i/11,angle=f*PI,x=-60+f*117,h=sin(angle)**.7,m=12*wig();
      lock([[x,30+10*h,-83+abs(x)*.25],[x+6,57+13*h,-101+abs(x)*.4],
        [x+18+m,80+29*h+m,-72+abs(x)*.31],[x+5,97+30*h+m,2],[x-6,80+28*h,57],
        [x-11,61+17*h,89],[x-15,18+12*h,116-abs(x)*.38],[x-16,-13+17*wig(),113-abs(x)*.4]],
        14+5*h,10+4*h,.81+rand()*.69,23,3,-.8)
    }
    for(let i=0;i<5;i++){
      let x=-42+i*16,h=12*i/5;
      lock([[x,37,-79],[x+11,67,-97],[x+29,86+h+wig()*9,-93+h*.6],[x+31,99+h,-61],
        [x+12,108+h,-43],[x-9,109+h,7]],12,8,1.02+rand()*.47,17,2,.75)
    }
    lock([[21,41,-90],[38,72,-100],[64,66,-103],[64,46,-104],[48,26,-101],[52,12,-99],[61,13,-96]],7,5,1.2,20,4,.9)
    lock([[30,53,-86],[54,70,-97],[66,49,-98],[64,32,-97],[81,25,-88],[86,34,-77]],5,4,1.54,16,2,.7)
    lock([[-38,36,-78],[-25,65,-101],[-2,69,-110],[13,53,-109],[8,40,-109]],4,3,1.38,15,2,.7)
    // Shorter locks break the temple line and the silhouette at the nape.
    for(const s of [-1,1]){
      for(let i=0;i<3;i++){
        const r=wig()*4;
        lock([[s*56,31+9*i,-62],[s*(77+r),54+11*i,-51],[s*(85-6*i),59+12*i,-12],
          [s*(85-4*i),43+15*i,39],[s*(79-2*i),26+13*i,56],[s*83,14+10*i,75],[s*68,5,91]],
          12+2*wig(),7,1.08+rand()*.37,16,2,1.1*s)
        lock([[s*56,24,79],[s*(75-14*i),21,82+17*i],[s*(87-16*i),-22,67+20*i],
          [s*(85-14*i),-43,74+19*i],[s*(68-9*i),-53-7*i,90+15*i],[s*(70-13*i),-70-10*i,100+8*i],
          [s*(80-15*i),-73-9*i,81+8*i]],11,6,1+rand()*.42,17,3,.68*s)
      }
      lock([[s*74,17,-39],[s*91,19,-44],[s*96,28,-13],[s*98,14,24],[s*99,-10,36],[s*96,-15,55],[s*88,-8,76]],7,4,1.34,18,2,-1.1*s)
    }
    for(const s of [-1,1]){
      lock([[s*63,26,-40],[s*73,7,-45],[s*74,-13,-37],[s*72,-30,-31],[s*70,-41,-28]],8,3,.75,18,2);
      lock([[s*67,21,-47],[s*75,1,-41],[s*78,-15,-37],[s*74,-29,-28],[s*73,-35,-27]],9,3,.6,14,2);
    }
  }else{
    const style=variant;
    for(let i=0;i<13;i++){
      let x=(i-6)*10,small=Math.sqrt(1-x*x/5000),xr=x+10*wig();
      const height=(style===0?117:style===1?125:130)*small+wig()*7,sw=style===2?-8:7;
      lock([[x,41,-83+abs(x)*.4],[xr+sw,58+small*17,-86+abs(x)*.49],[xr+sw,height*.82+8,-48],
        [xr,height+5,6],[x-sw,height*.78+3,66-abs(x)*.3],[x-sw,32,99-abs(x)*.36]],11,style===0?6:11,.7+rand()*.61,15,1,.5)
    }
    if(style===2)for(let i=0;i<8;i++){
      let x=(i-3.5)*13;
      lock([[x,56,-73],[x+7,68,-93+abs(x)*.5],[x-11,102+wig()*28,-71+abs(x)*.5],[x-28,111+wig()*16,-39]],13,7,1.2,10,1)
    }
  }
  // Frontal layers follow a soft off-centre part to frame the face.
  if(woman){
    for(let i=0;i<4;i++){
      const d=i*3;
      lock([[-22,50+d,-85],[-8,54+d,-99],[15,44+d,-104],[50,35+d,-96],[75,24+d,-81],[91,2+d,-61],[90,-24+d,-46],[85,-37+d,-40]],5.5,2.5,1.16+.12*i,20,2,1.2);
      lock([[-22,49+d,-84],[-41,49+d,-92],[-62,31+d,-83],[-75,7+d,-70],[-81,-8+d,-60],[-81,-34+d,-51]],3.5,2,1.25,18,2,-.5)
    }
  }else if(!rival){
    for(let i=0;i<6;i++){
      const d=i*3;
      lock([[-22+d,44,-86],[-9+d,60,-99],[19+d,54+d,-110],[42+d,36+d,-105],[53+d,23+d,-96],[64+d,19+d,-81],[69+d,23+d,-65]],8,3.8,1.14+.09*i,20,2,.85);
      lock([[-20-d,45,-78],[-26-d,58,-99+d*.5],[-42-d,48,-98+d*.5],[-54-d,27+d*.4,-87],[-64-d,12+d*.5,-62],[-71-d,8,-44],[-76-d,12,-26]],6.5,3,1.16+.063*i,17,2,-.5)
    }
    lock([[-10,38,-82],[8,45,-105],[29,38,-110],[35,18,-106],[32,5,-103],[28,1,-102]],3,1.4,1.54,16,2,.1)
    lock([[-8,38,-81],[11,47,-104],[31,35,-109],[39,17,-104],[35,8,-103],[34,6,-100]],2.2,1,1.36,16,1,.3)
  }
  if(woman){
    for(const s of [-1,1]){
      for(let i=0;i<2;i++){
        lock([[s*58,43,-56],[s*69,27,-61],[s*(73+i),9,-57],[s*(76+i),-14,-52+i*5],[s*(73+i),-31,-46+i*6],[s*(70+i),-43,-41+i*6],[s*(69+i),-48-i*7,-36+i*5]],.91+i*.34,.64,1.08+.13*i,19,1,.26)
      }
    }
  }else if(!rival){
    for(let i=0;i<3;i++){
      const d=i*3;
      lock([[-26-d,42,-73],[-39-d,48,-97],[-48-d,35,-98],[-61-d,24,-83],[-76-d,17,-55],[-82-d,14,-39],[-85-d,15,-26]],7,3,1.35,19,3,.65)
    }
  }
  if(!woman&&!rival){
    for(let i=0;i<3;i++){
      const d=i*4;
      lock([[36+d,34,-75],[45+d,41,-95],[54+d,40,-93],[62+d,35,-86],[75+d,28,-64],[82,15,-43],[78,3,-38]],8,4,1.09+.08*i,16,2,.6)
    }
  }
  if(!woman&&!rival){
    for(const s of [-1,1]){
      for(let i=0;i<4;i++){
        const d=i*5;
        lock([[s*(43+d*.3),23+d,-63],[s*(52+d*.47),37+d,-79],[s*(60+d*.66),46+d,-77],[s*(75+d*.6),43+d,-50],[s*83,30+d,-32],[s*87,21+d,4]],10,6,1.14+.04*i,18,2,.12*s)
      }
    }
  }
  if(!woman&&!rival){
    for(const s of [-1,1]){
      for(let i=0;i<5;i++){
        const d=i*1.6;
        lock([[s*69,17,-47],[s*(71+d*.4),-2,-43+d],[s*(74+d*.34),-19,-34+d],[s*(72+d*.43),-36,-26+d],[s*72,-47-d,-22+d*.3]],2.5,1.6,.7+.11*i,12,1,.35*s)
      }
    }
  }
  const g=new T.BufferGeometry();
  const attr=(name,a,k)=>g.setAttribute(name,new T.Float32BufferAttribute(a,k));
  attr('position',P,3);attr('normal',N,3);attr('growth',F,1);attr('axis',A,3);attr('color',C,3);attr('uv',U,2);
  g.setIndex(I);g.computeBoundingSphere();
  return g
}
export function makeHair(T,kind,variant=0){
  variant=Math.abs(variant|0)%3;
  const host=kind==='host',rival=kind==='rival';
  const group=new T.Group(),{material,geos}=hairResources(T),key=rival?'r'+variant:host?'host':'hero';
  if(!geos.has(key))geos.set(key,sculpt(T,host,rival,variant));
  const mesh=new T.Mesh(geos.get(key),material);
  if(rival)mesh.scale.x=[1,.969,1.043][variant];
  group.add(mesh);
  return group
}
