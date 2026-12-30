/* Borosilicate labware. Y is vertical; the printed scale faces +Z. */
(() => {
  'use strict';
  const T = window.THREE, PI = Math.PI, TAU = 2 * PI;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lathe = (points, segments = 64, start = 0, arc = TAU) =>
    new T.LatheGeometry(points.map(p => new T.Vector2(...p)), segments, start, arc);
  const matte = (color, roughness=.46, metalness=0) => new T.MeshStandardMaterial({color,roughness,metalness});
  function mesh(parent, geometry, material, y = 0, order = 0, x = 0, z = 0) {
    const m = new T.Mesh(geometry, material);
    m.position.set(x, y, z);
    m.renderOrder = order;
    parent.add(m);
    return m;
  }
  function ring(parent, radius, thickness, y, material, order=0) {
    const m = mesh(parent, new T.TorusGeometry(radius,thickness,8,64),material,y,order);
    m.rotation.x = Math.PI/2;
    return m;
  }
  const cylinder = (parent,r,h,y,material,x=0,z=0,segments=40) =>
    mesh(parent,new T.CylinderGeometry(r,r,h,segments),material,y,0,x,z);
  const box = (parent,w,h,d,x,y,z,material) =>
    mesh(parent,new T.BoxGeometry(w,h,d),material,y,0,x,z);
  // One reflection pass per wall. Grazing-angle opacity and narrow light strips
  // keep the wall visible over both pale and dark backgrounds without a refraction buffer.
  function glass(opacity=.085, side=T.FrontSide) {
    const m = new T.MeshStandardMaterial({
      color:0xb2e5f2, roughness:.102, metalness:.25, envMapIntensity:1.65,
      transparent:true, opacity, side, depthWrite:false
    });
    m.onBeforeCompile = shader => {
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 e = normalize(vViewPosition);
        float rim = pow(1.0-clamp(abs(dot(e,normal)),0.,1.),2.6);
        vec3 ray = reflect(-e, normal);
        vec2 planar = ray.xz / max(.001,length(ray.xz));
        float l = length(planar-vec2(-.92388,.38268));
        float r = length(planar-vec2(.80902,-.58779));
        float lightA = (1.-smoothstep(.023,.045,l))*.68 + (1.-smoothstep(.055,.20,l))*.21;
        float lightB = (1.-smoothstep(.018,.037,r))*.68 + (1.-smoothstep(.05,.16,r))*.19;
        float scale = smoothstep(.08,.45, length(ray.xz)) * (1.-smoothstep(.64,.99,abs(ray.y)));
        vec3 gleam = scale*(vec3(.72,1.25,1.5)*lightA + vec3(1.6,1.08,.65)*lightB);
        outgoingLight = outgoingLight*.64 + vec3(.11,.19,.24)*rim + gleam;
        float sparkle = min(.45, max(max(totalSpecular.r,totalSpecular.g),totalSpecular.b)*.85);
        diffuseColor.a = min(.97, opacity + .77*rim + sparkle + .69*(lightA+lightB)*scale);
        #include <opaque_fragment>
      `);
    };
    m.customProgramCacheKey = () => 'micro-lab-glass';
    return m;
  }
  function texture(w,h,draw) {
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    draw(canvas.getContext('2d'), w, h);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    return map;
  }
  function cleanup(group) {
    const materials = new Set(), geometries = new Set();
    group.traverse(o => {
      if (o.geometry) geometries.add(o.geometry);
      if (o.material) materials.add(o.material);
    });
    for (const g of geometries) g.dispose();
    for (const m of materials) { if (m.map) m.map.dispose(); m.dispose(); }
    group.clear();
  }
  // (radius, height) profiles: interior dimensions, from the floor up.
  // Max is the height of the last calibrated mark, leaving some headroom.
  function vesselShape(kind) {
    switch(kind) {
      case 'flask': return {radius:.98,h:2.61,max:1.69,wall:.033,
        p:[[.72,.092],[.85,.10],[.914,.135],[.942,.2],[.939,.28],[.922,.36],[.314,1.836],[.29,1.94],[.283,2.01],[.283,2.59]]};
      case 'round': {
        const p = [[.05,.23]];
        for(let i=1;i<=26;i++) {
          const a=i*2.775/26;
          p.push([.925*Math.sin(a),1.155-.925*Math.cos(a)]);
        }
        p.push([.306,2.065],[.294,2.12],[.294,2.87]);
        return {radius:1,h:2.89,max:1.83,wall:.035,p};
      }
      case 'tube': {
        const p = [[.04,.225]];
        for(let i=1;i<=10;i++) p.push([.292*Math.sin(i*PI/20),.517-.292*Math.cos(i*PI/20)]);
        p.push([.292,2.82]);
        return {radius:.91,h:2.84,max:2.49,wall:.025,p};
      }
      case 'cylinder': return {radius:.76,h:3.17,max:2.86,wall:.034,spout:true,
        p:[[.268,.192],[.334,.20],[.354,.23],[.354,3.15]]};
      case 'separator': return {radius:1.23,h:3.92,max:3.42,wall:.031,
        p:[[.08,1.25],[.091,1.38],[.14,1.50],[.562,2.29],[.68,2.53],[.738,2.72],[.747,2.87],[.73,3.01],[.68,3.15],[.59,3.286],[.465,3.397],[.337,3.46],[.245,3.50],[.214,3.56],[.213,3.69],[.233,3.90]]};
      default: return {radius:.98,h:2.15,max:1.865,wall:.035,spout:true,
        p:[[.683,.075],[.765,.087],[.814,.126],[.825,.178],[.825,2.13]]};
    }
  }
  function dimensions(shape) {
    const {p,max}=shape;
    const floor=p[0][1], top=p[p.length-1][1];
    function radius(y) {
      for(let i=1; i<p.length;i++) {
        const [r0,y0]=p[i-1], [r1,y1]=p[i];
        if (y<=y1) return r0+(r1-r0)*clamp((y-y0)/(y1-y0));
      }
      return p[p.length-1][0];
    }
    // Integrate successive frusta. Both liquid height and printed ticks use
    // the same inverse-volume table, including across curved shoulders.
    const v=[0], n=240, dy=(max-floor)/n;
    let a=radius(floor);
    for(let i=1;i<=n;i++) {
      const b=radius(floor+i*dy);
      v.push(v[i-1]+a*a+a*b+b*b); a=b;
    }
    function level(fraction) {
      const q=clamp(fraction)*v[n];
      let i=1;
      while(i<n && v[i]<q) i++;
      return floor+dy*(i-1+(q-v[i-1])/(v[i]-v[i-1]));
    }
    return {radius,level,floor,top};
  }

  // Gently flare one section of a rolled rim to make a pouring lip.
  function spout(geo,top,r) {
    const pos=geo.attributes.position;
    for(let i=0;i<pos.count;i++) {
      const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i);
      const a=Math.atan2(z,-x);
      const k=clamp(1-(top-y)/(.45*r))*Math.exp(-a*a/.065);
      pos.setXYZ(i,x-.216*r*k,y+.028*r*k,z);
    }
    geo.computeVertexNormals();
    return geo;
  }
  function makeShell(parent,kind,shape,dim,wall,back,rim) {
    const {p,h}=shape, t=shape.wall, neck=dim.radius(h);
    const outer=p.map(([r,y],i)=>[r+t,i===0?y-(kind==='beaker'||kind==='flask'?y:t):y]);
    outer.unshift([.001,outer[0][1]]);
    const neckR=neck+t;
    outer.push([neckR+.027,h-.012],[neckR+.03,h+.012],[neckR,h+.025],[neck,h+.023],[neck-.005,h-.002]);
    const geo=lathe(outer,80);
    if(shape.spout) spout(geo,h,neck);
    mesh(parent,geo,back,0,1);
    mesh(parent,geo,wall,0,10);
    const lip=ring(parent,neckR+.003,.024,h+.006,rim,11);
    if (shape.spout) {
      lip.geometry.rotateX(PI/2);
      lip.rotation.x=0;
      spout(lip.geometry,0,neck);
    }
    if (kind!=='round' && kind!=='tube' && kind!=='separator') {
      const floor=dim.floor;
      const r=dim.radius(floor+.055);
      ring(parent,r,.027,floor, rim, 9);
      ring(parent,r*.95,.014,floor*.48, rim, 8);
    }
    if (['round','flask','separator'].includes(kind)) {
      ring(parent,neckR+.006,.01,h-.154,rim,10);
      const joint = new T.MeshBasicMaterial({color:0xd5effa,transparent:true,opacity:.22,depthWrite:false});
      mesh(parent,lathe([[dim.radius(h-.15)+t+.003,h-.15],[neckR+.002,h-.035]]),joint,0,10);
    }
  }
  function marks(parent, kind, shape, dim, capacity) {
    if(kind==='separator' || kind==='round') return;
    const {h,p,wall}=shape;
    const cyl=kind==='cylinder', tube=kind==='tube', wide=!tube&&!cyl;
    const arc=wide?1.94:2.64;
    const w=wide?768:448, ht=1248, factor=ht/h;
    const map=texture(w,ht,c=>{
      c.fillStyle='#f4fcff';
      c.textBaseline='middle';
      c.shadowColor='#153e52a6'; c.shadowBlur=3; c.shadowOffsetY=2;
      const major=cyl ? 10 : 5;
      const n = cyl ? 100 : tube ? 10 : 20;
      const boundary = wide ? .845:.68;
      for(let i=1;i<=n;i++) {
        const v=i/n, y=ht-factor*dim.level(v);
        const large=i%(n/major)===0, mid=i%(n/major/2)===0;
        const len=w*(large ? .195:mid ? .134:.078);
        c.fillRect(w*boundary-len,y-(large?3:1.9),len,large?6:3.8);
        if (large) {
          c.font='600 '+(cyl?37:tube?46:50)+'px Arial,sans-serif';
          c.textAlign='right';
          c.fillText(+(capacity*v).toFixed(2),w*boundary-len-14,y,wide ? w*.27:w*.35);
        }
      }
      c.textAlign='center';
      c.font='600 '+(wide?41:42)+'px Arial,sans-serif';
      if (wide) {
        const x=w*.148,y=ht-factor*dim.level(.72);
        c.fillText('mL',x,y+27);
        c.font='bold 62px Arial,sans-serif';
        c.fillText(capacity,x,y-29,150);
        c.fillRect(x-68, y+70, 136,6);
        c.font='bold 27px Arial,sans-serif';
        c.fillText('B 3.3',x,y+111);
      } else c.fillText('mL',w*.42,ht-factor*dim.level(1)-60);
    });
    const sleeve=lathe(p.map(([r,y])=>[r+wall+.003,y]),44,-arc/2,arc);
    const {uv,position}=sleeve.attributes;
    for(let i=0;i<uv.count;i++) uv.setY(i,position.getY(i)/h);
    mesh(parent,sleeve,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity:.89,toneMapped:false}),0,14);
  }
  // Each immiscible phase has a curved meniscus and its own side wall.
  function phase(parent,shape,dim,lo,hi,color,alpha,order) {
    if(hi-lo<.0001) return null;
    const r=dim.radius(hi)-.003, rise=Math.min(.021,(hi-lo)*.22,r*.055);
    const profile=[[dim.radius(lo)-.003,lo]];
    for(const [rr,y] of shape.p) if(y>lo && y<hi) profile.push([rr-.003,y]);
    profile.push([r,hi],[r-.01,hi+rise]);
    const geometry = lathe(profile,72);
    const {position,uv}=geometry.attributes;
    for(let i=0;i<uv.count;i++) uv.setY(i,clamp((position.getY(i)-lo)/(hi-lo)));
    const m= new T.MeshBasicMaterial({color,opacity:alpha,transparent:true,depthWrite:false, toneMapped:false});
    m.onBeforeCompile=shader=>{
      shader.vertexShader='varying float sampleHeight,incidence;\n'+shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
        sampleHeight=uv.y;
        incidence=abs(dot(normalize(normalMatrix*normal),normalize((modelViewMatrix*vec4(position,1.)).xyz)));`);
      shader.fragmentShader='varying float sampleHeight,incidence;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        float h=clamp(sampleHeight,0.,1.);
        float edge=pow(h,24.)+pow(1.-h,19.);
        float caustic=pow(1.-abs(.28-clamp(incidence,0.,1.)),6.);
        outgoingLight *= (.52 + h*.78 + .61*edge)*(.89+.67*caustic);
        diffuseColor.a = min(1.,diffuseColor.a*(.84+.10*(1.-h)+.17*incidence)+.14*edge);
        #include <opaque_fragment>
      `);
    };
    m.customProgramCacheKey=()=> 'micro-lab-solution';
    mesh(parent,geometry,m,0,order);
    const top=lathe([[r,0],[r-.01,rise],[r-.02,rise*.37],[r*.91,0],[r*.58,-.002],[r*.22,-.002],[.001,-.002]],72);
    const surface = new T.MeshStandardMaterial({color:new T.Color(color).lerp(new T.Color(0xffffff),.045),
      transparent:true,opacity:clamp(.14+alpha,.34,.85),roughness:.115,metalness:.18,envMapIntensity:1.3,depthWrite:false});
    const face=mesh(parent,top,surface,hi,order+1);
    const line=new T.MeshBasicMaterial({color:new T.Color(color).lerp(new T.Color(0xffffff),.48),
      toneMapped:false,transparent:true,opacity:.74,depthWrite:false});
    ring(parent,r-.012,.0075,hi+rise*.87,line,order+1);
    const original=top.attributes.position.array.slice();
    return (time,power)=>{
      const p=face.geometry.attributes.position;
      for(let i=0;i<p.count;i++) {
        const x=original[i*3], z=original[i*3+2], q=Math.sqrt(x*x+z*z)/r;
        const dy=power*(1-q)*(.019*Math.sin(time*12-13*q)+.019*Math.sin(time*8+x*8+z*5)-.078*(1-q));
        p.setY(i,original[i*3+1]+Math.max(-(hi-lo)*.68,dy));
      }
      p.needsUpdate=true;
      top.computeVertexNormals();
    };
  }
  // Sprite-based suspended particles and CO₂ bubbles, one draw call each.
  function motes(parent,n,color,size,bubble,order) {
    const geo = new T.BufferGeometry();
    const attr = new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage);
    geo.setAttribute('position',attr);
    const map=texture(64,64,c=>{
      if(bubble) {
        const g=c.createRadialGradient(32,32,6,32,32,31);
        g.addColorStop(0,'#efffff10');g.addColorStop(.76,'#95deff33');
        g.addColorStop(.88,'#59798a77');g.addColorStop(.94,'#e1ffffcf');g.addColorStop(1,'#a9d8ff00');
        c.fillStyle=g;c.fillRect(0,0,64,64);
        c.strokeStyle='white'; c.lineCap='round'; c.lineWidth=5;
        c.beginPath();c.arc(32,32,23,3.61,4.6);c.stroke();
        c.fillStyle='#ffffffcc';c.beginPath();c.arc(49,42,4,0,TAU);c.fill();
      } else {
        for(let i=0;i<12;i++){
          const x=32+14*Math.cos(i*18.27), y=32+12*Math.sin(i*1.83);
          const g=c.createRadialGradient(x,y,1,x,y,7+i%9);
          g.addColorStop(0,'#ffffff95'); g.addColorStop(1,'#ebffff00');
          c.fillStyle=g; c.fillRect(0,0,64,64);
        }
      }
    });
    const points=new T.Points(geo,new T.PointsMaterial({map,color,size,transparent:true,depthWrite:false,opacity:.95,toneMapped:false}));
    const scatter=Float32Array.from({length:n},(_,i)=>.55+1.12*((.379*i*i+.4346*i+.69)%1));
    geo.setAttribute('scatter',new T.BufferAttribute(scatter,1));
    points.material.onBeforeCompile=shader=>{
      shader.vertexShader='attribute float scatter;\n'+shader.vertexShader.replace('gl_PointSize = size;', 'gl_PointSize = size * scatter;');
    };
    points.material.customProgramCacheKey=()=> 'micro-lab-particles';
    points.raycast=()=>{};
    points.renderOrder=order;
    points.frustumCulled=false;
    parent.add(points);
    return {attr,points};
  }
  function liquid(parent,shape,dim,v,animations) {
    const {floor,level,radius}=dim;
    const surface=level(v.fill||0), base=level((v.fill||0)*(1-clamp(v.layer||0)));
    const h=surface-floor;
    const waves=[];
    const qty=clamp(v.precip||0), settle=clamp(v.settle||0);
    const solid=v.precipColor||'#eeeeee';
    const pigment=new T.Color(v.color||'#d2f3ff').lerp(new T.Color(solid),qty*(1-settle)*.78);
    if (base>floor && v.vol!==0) waves.push(phase(parent,shape,dim,floor,base,pigment,clamp((v.opacity ?? .22)+qty*(1-settle)*.34,.12,.87),3));
    if (surface>base) waves.push(phase(parent,shape,dim,base,surface,v.layerColor||'#f5d264',.565,5));
    let lastWave=false;
    animations.push((t,dt,fx,power)=>{
      if (power || lastWave) for(const wave of waves) if(wave) wave(t,power);
      lastWave=!!power;
    });
    if(qty>0) {
      const n=40+Math.round(365*Math.sqrt(qty));
      const spread=clamp(.09+.18*qty,.08,.32);
      const settledDepth=(h||.22)*spread;
      const high=v.float ? surface : floor+settledDepth;
      const depth=Math.min(h || .2,settledDepth)*settle;
      let bed;
      if(depth>.006 && h>0) {
        const a=v.float?surface-depth:floor,b=v.float?surface:floor+depth;
        const r=radius(b)-.013;
        const profile=[[radius(a)-.013,a]];
        for(const [rr,y] of shape.p) if(y>a&&y<b) profile.push([rr-.013,y]);
        profile.push([r,b],[r*.95,b+.01],[.001,b+.005]);
        const mat= new T.MeshStandardMaterial({color:solid,roughness:.95,transparent:true,depthWrite:false,opacity:.88*settle});
        bed=mesh(parent,lathe(profile),mat,0,7);
      }
      const {attr,points}=motes(parent,n,solid,Math.min(.417,radius(floor+h*.45)*.51),false,8);
      let seed=412;
      const rand=()=>((seed=seed*16807%2147483647)/2147483647);
      const centers=Array.from({length:n},()=>[rand()*TAU,Math.sqrt(rand()),rand()]);
      function update(t,dt,fx,power) {
        const progress=clamp(fx.progress||0);
        const settling=fx.action==='wait'||fx.action==='settle';
        const u=settle*(settling?1-(1-progress)**1.9:1-power*.9);
        if(bed)bed.material.opacity=u*.88;
        for(let i=0;i<n;i++) {
          const [a,r,f]=centers[i];
          const suspended = floor+(h||.14)*clamp(f+.032*Math.sin(t*1.48+a)+power*.12*Math.sin(t*6+a),.025,.99);
          const settled=v.float?high-f*settledDepth:floor+f*settledDepth;
          const y=clamp(u*settled+(1-u)*suspended, floor,h?surface:floor+.12);
          const d=r*radius(y)*.93;
          const b=a+progress*(fx.action==='stir'?4*PI:2*PI)+Math.sin(a+t*.53)*.055*(1-u);
          attr.setXYZ(i,d*Math.cos(b),y,d*Math.sin(b));
        }
        attr.needsUpdate=true;
        points.material.opacity=(.77+.18*u)*(fx.action==='cloud'?clamp(.12+2*progress):1);
      }
      update(0,0,{},0); animations.push(update);
    }
    if(h>.01) {
      const {attr,points}=motes(parent,90,0xffffff,.095,true,9);
      points.visible=false;
      animations.push((t,dt,fx)=>{
        const f=fx.action==='bubbles'?1:0;
        points.visible=!!f;
        if(!f) return;
        const count=Math.round(f*90);
        points.geometry.setDrawRange(0,count);
        for(let i=0;i<count;i++) {
          const a=3.14159*i*.795;
          const k=(i*.487+t*(.39+.056*(i%6)))%1;
          const y=floor+h*k;
          const r=radius(y)*(.18+.68*((i*.1438)%1));
          attr.setXYZ(i, Math.cos(a)*r+Math.sin(i+t*6)*.016,y,Math.sin(a)*r);
        }
        attr.needsUpdate=true;
        points.material.opacity=.94*clamp((1-fx.progress)*6);
      });
    }
    if(v.metal>0) {
      const steel = new T.Color(0x7f8c96), copper = new T.Color(0xc76a36);
      const coat=matte(steel.lerp(copper,clamp(v.rust||0)),.32,.38);
      const patina=matte(0xd96b32,.54,.19);
      for(const m of [coat,patina]) {
        m.transparent=true;m.opacity=.78;
        m.emissive.copy(m.color).multiplyScalar(.16);
      }
      const count=Math.min(6,Math.ceil(v.metal));
      const span=radius(floor+.12);
      const findMetal=key=>v.contents?.find(item=>item.name.startsWith(key+' (s)'));
      const zinc=findMetal('锌');
      const plates=zinc?(findMetal('铁')?Math.min(count-1,Math.ceil(parseFloat(zinc.value)/10)||1):count):0;
      for(let i=0;i<count;i++){
        const iron=new T.Group();
        const len=Math.min(span*1.18,.87), plate=i<plates;
        const width=Math.min(.281,span*.53);
        if(plate) {
          box(iron,width,len,.038,0,0,0,coat);
        } else {
          cylinder(iron,.04,len,0,coat,0,0,12);
          cylinder(iron,.08,.043,len/2,coat,0,0,12);
          mesh(iron,new T.ConeGeometry(.04,Math.min(.116,.28*span),12),coat,-len/2-Math.min(.058,.14*span)).rotation.x=PI;
        }
        for(let j=0;j<Math.floor(10*clamp(v.rust||0));j++) {
          mesh(iron,new T.DodecahedronGeometry(.032+j%4*.003),patina,(.43-.093*j)*len,0,
            (plate?width*.32:.022)*Math.cos(j*2),plate?-.016:.022*Math.sin(j*2));
        }
        iron.children.forEach(m=>m.renderOrder=m.material===patina?6.6:6.5);
        iron.rotation.order='YXZ'; iron.rotation.x=PI*.49; iron.rotation.y=i*1.27+1.12;
        iron.position.set(Math.sin(i)*span*.095,floor+.086+.063*i,span*.122);
        parent.add(iron);
      }
    }
    return surface;
  }
  function display(parent,text,width,height,x,y,z,color='#89fff0') {
    const map=texture(384,112,(c,w,h)=>{
      c.fillStyle='#091a22';c.fillRect(0,0,w,h);
      c.textAlign='center';c.textBaseline='middle';
      c.fillStyle=color;c.font='bold 88px monospace';c.fillText(text,w/2,h*.56,w-28);
    });
    const mat=new T.MeshBasicMaterial({map,toneMapped:false});
    return mesh(parent,new T.PlaneGeometry(width,height),mat,y,0,x,z);
  }
  function stopcock(parent,at,mat) {
    cylinder(parent,.116,.236,at,mat.ivory);
    cylinder(parent,.071,.49,at,mat.ivory,0,0).rotation.z=PI/2;
    cylinder(parent,.086,.072,at,mat.blue,-.216,0,14).rotation.z=PI/2;
    cylinder(parent,.076,.136,at,mat.blue,.247,0).rotation.z=PI/2;
    box(parent,.077,.089,.327,.302,at,0,mat.blue).rotation.x=.2;
  }
  function stand(parent,poleHeight,clampY,armRadius,mat,x=-1.003) {
    const z=-.28;
    cylinder(parent,.055,poleHeight,poleHeight*.5,mat.steel,x,z,18);
    cylinder(parent,.093,.21,.13,mat.dark,x,z,18);
    cylinder(parent,.09,.234,clampY,mat.dark,x,z,18);
    box(parent,.21,.147,.41,x,clampY,z*.5,mat.steel);
    cylinder(parent,.068,.104,clampY,mat.blue,x,.117,12).rotation.x=PI/2;
    const w=-x-armRadius;
    box(parent,w+.08,.077,.112,-armRadius-w/2,clampY,0,mat.steel);
    ring(parent,armRadius,.047,clampY,mat.dark);
  }

  function lowerAssembly(root,kind,heater,gear,v,mat,animations) {
    let lift=0;
    if(heater) {
      const housing = lathe([[.01,.03],[1.014,.03],[1.071,.068],[1.071,.24],[1.03,.286],[.01,.286]]);
      mesh(root,housing,mat.dark);
      ring(root,1.056,.011,.253,mat.steel);
      cylinder(root,1.003,.035,.301,mat.steel);
      cylinder(root,.99,.048,.342,mat.ivory);
      lift=.366;
      const led=new T.MeshBasicMaterial({color:0xf79139,toneMapped:false});
      ring(root,.981,.014,.319,led);
      box(root,.585,.173,.045,0,.157,1.062,mat.dark);
      display(root,Number(v.temp??25).toFixed(1)+'°C',.554,.155,0,.158,1.086);
      for(const sign of [-1,1]) {
        const knob = new T.Group(); root.add(knob);
        knob.rotation.y=sign*.477;
        cylinder(knob,.105,.137,.162,mat.steel,0,1.09,20).rotation.x=PI/2;
        cylinder(knob,.083,.022,.162,mat.dark,0,1.156,20).rotation.x=PI/2;
        box(knob,.009,.053,.015,0,.204,1.17,mat.ivory);
      }
      animations.push((t,dt,fx)=>led.color.set(fx.action==='heat'?0xff4c12:(v.temp>33?0xffae52:0x48dec0)));
    }
    if(kind==='round') {
      // Insulating support ring or a heated mantle with a concave bed.
      const outer=heater ? [[.32,0],[.99,0],[1,.08],[.985,.507],[.95,.582],[.79,.582],[.74,.494],[.64,.39],[.54,.29],[.32,.201],[.32,0]] :
        [[.55,.0],[.826,.0],[.868,.033],[.868,.439],[.831,.49],[.712,.49],[.60,.34],[.55,.281],[.55,0]];
      const seat=heater ? mat.dark : matte(0xb6763f,.96);
      mesh(root,lathe(outer),seat,lift);
      if(heater) ring(root,.88,.055,lift+.572,mat.ivory);
      else [ .04,.445 ].forEach(y=>ring(root,.857,.012,lift+y,mat.brass));
    }
    if(kind==='cylinder') {
      cylinder(root,.72,.115,.064,mat.blue,0,0,6);
      cylinder(root,.46,.078,.134,mat.dark);
      ring(root,.413,.014,.164,mat.steel);
    }
    if(kind==='tube') {
      cylinder(root,.78,.102,.064,mat.dark,0,0,6);
      ring(root,.253,.092,.153,mat.blue);
      cylinder(root,.131,.11,.148,mat.dark);
      for(const sign of [-1,1]){
        cylinder(root,.04,1.412,.79,mat.steel,.51*sign,0,20);
        cylinder(root,.075,.13,.15,mat.dark,.51*sign,0,20);
        box(root,.252,.106,.212,.461*sign,1.414,0,mat.blue);
        cylinder(root,.055,.026,1.478,mat.steel,.51*sign,0,16);
      }
      ring(root,.365,.053,1.414,mat.blue);
    }
    if(kind==='separator') {
      cylinder(root,1.211,.096,.054,mat.dark,0,0,12);
      stand(root,3.45,2.24,.627,mat);
      mesh(root,lathe([[.039,.323],[.067,.38],[.067,1.12],[.11,1.24],[.11,1.289]]),mat.rim,0,10);
      ring(root,.052,.012,.323,mat.rim,11);
      stopcock(root,1.041,mat);
    }
    if(gear.includes('burette')) {
      box(root,.22,.092,1.63,-1.186,.056,0,mat.dark);
      box(root,1.77,.092,.176,-.411,.056,-.895,mat.dark);
      box(root,1.77,.092,.176,-.411,.056,.895,mat.dark);
    }
    return lift;
  }

  function upperAssembly(body,kind,gear,shape,dim,v,mat,animations) {
    const h=shape.h, {floor}=dim;
    let height=h+.03,target=h;
    if(gear.includes('stirrer')) {
      const bar=mesh(body,new T.CapsuleGeometry(.055,kind==='round' ? .319:.476,6,14),mat.ivory,
        floor+(kind==='round' ? .088:.056));
      bar.rotation.order='YXZ';bar.rotation.z=PI/2;
      const ferrule=ring(body,.054,.009,bar.position.y,mat.ivory);
      ferrule.rotation.z=PI/2;
      animations.push((t,dt,fx,power)=>{
        if(fx.action==='stir'||fx.action==='mix') bar.rotation.y += dt*20*power;
        ferrule.rotation.copy(bar.rotation);
      });
    }
    if(gear.includes('probe')) {
      const x=kind==='beaker' ? .468:kind==='cylinder' ? .145:.119;
      const start=floor+(gear.includes('stirrer') ? .171:kind==='round' ? .08:.03);
      const end=h+.364;
      cylinder(body,.027,end-start,(end+start)/2,mat.steel,x,0,14);
      cylinder(body,.043,.154,start+.058,mat.dark,x,0,16);
      cylinder(body,.071,.15,end-.026,mat.blue,x,0,18);
      const ph=Number.isFinite(v.ph),rise=ph ? .197:0;
      box(body,.728,.338+rise,.188,x,end+.145+rise/2,0,mat.dark);
      box(body,.688,.297+rise,.02,x,end+.145+rise/2,.096,mat.blue);
      display(body,Number(v.temp??25).toFixed(1)+'°C',.618,.22,x,end+.144+rise,.109,'#c8ffbd');
      if(ph) display(body,'pH '+v.ph.toFixed(2),.618,.201,x,end+.128,.109,'#b1faff');
      box(body,.149,.084,.155,x,h+.021,0,mat.dark);
      box(body,dim.radius(h)+.11-x,.087,.104,(dim.radius(h)+.11+x)/2,h+.021,0,mat.steel);
      cylinder(body,.049,.21,h-.024,mat.dark,dim.radius(h)+.096,0,16);
      height=end+.32+rise;
    }
    if(gear.includes('filter')) {
      const f=[[.048,h-.39],[.065,h-.358],[.065,h+.216],[.081,h+.25],[.701,h+1.017],[.729,h+1.033]];
      const funnel=lathe(f);
      mesh(body,funnel,mat.back,0,9);
      mesh(body,funnel,mat.wall,0,11);
      ring(body,.722,.017,h+1.034,mat.rim,12);
      ring(body,.068,.008,h-.355,mat.rim,12);
      const paper=new T.MeshStandardMaterial({color:0xfff7e8,side:T.DoubleSide,roughness:1});
      const cone=lathe([[.018,h+.228],[.514,h+.83],[.621,h+.965]],80);
      const position=cone.attributes.position;
      for(let i=0;i<position.count;i++) {
        const x=position.getX(i),z=position.getZ(i);
        const k=1+.049*Math.sin(16*Math.atan2(z,x));
        position.setX(i,x*k);position.setZ(i,z*k);
      }
      cone.computeVertexNormals();
      mesh(body,cone,paper);
      const wide=kind==='beaker';
      box(body,wide?1.97:.831,.11,.207,0,h+.07,0,mat.dark);
      ring(body,.134,.066,h+.072,mat.blue);
      height=h+1.066;target=h+1.034;
    }
    if(gear.includes('burette')) {
      const end=h+2.56;
      const bore=lathe([[.027,h+.104],[.045,h+.23],[.046,h+.572],[.098,h+.643],[.098,end],[.112,end+.018]],42);
      mesh(body,bore,mat.back,0,1);mesh(body,bore,mat.wall,0,11);
      ring(body,.104,.014,end+.012,mat.rim,12);
      stopcock(body,h+.438,mat);
      const fluid=new T.MeshStandardMaterial({color:0x9ce2fe,transparent:true,opacity:.46,roughness:.166,depthWrite:false});
      cylinder(body,.084,1.725,h+1.516,fluid).renderOrder=3;
      ring(body,.085,.009,h+2.376,mat.rim,5);
      const map=texture(192,1024,(c,w,hh)=>{
        c.fillStyle='#ffffff';c.font='bold 30px Arial';c.textBaseline='middle';
        for(let i=0;i<=50;i++) {
          const y=24+i*19.4;
          c.fillRect(18,y,(i%5===0?91:46),i%5===0?5:3);
          if(i%5===0)c.fillText(i,114,y);
        }
      });
      const label = new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false});
      mesh(body,lathe([[.102,h+.661],[.102,end-.04]],24,-1.14,2.28),label,0,13);
      stand(body.parent,end-.206+body.position.y,h+1.937+body.position.y,.149,mat,-1.186);
      height=end+.041;
    }
    if(gear.includes('condenser')) {
      const offset=body.children.length;
      const outer=[[.208,h-.19],[.25,h+.084],[.261,h+.16],[.259,h+.245],[.317,h+.309],[.337,h+.39],
        [.337,h+2.115],[.322,h+2.192],[.245,h+2.267],[.192,h+2.29],[.192,h+2.493]];
      const exchanger=lathe(outer);
      mesh(body,exchanger,mat.back,0,2);
      mesh(body,exchanger,mat.wall,0,11);
      ring(body,.195,.029,h+2.493,mat.rim,12);
      const inner=[[.123,h-.193],[.128,h+.357]];
      for(let i=0;i<=70;i++) {
        const f=i/70;
        inner.push([.116+.099*Math.sin(f*5*PI)**2,h+.388+1.734*f]);
      }
      inner.push([.129,h+2.27],[.165,h+2.48]);
      mesh(body,lathe(inner,42),mat.rim,0,8);
      const jacket= new T.MeshStandardMaterial({color:0x59c5f8,transparent:true,opacity:.264,depthWrite:false,roughness:.12});
      cylinder(body,.322,1.765,h+1.254,jacket).renderOrder=9;
      for(const sign of [-1,1]) {
        const y=h+(sign>0 ? .505:2.023);
        const port=new T.Group();body.add(port);port.position.set(.315*sign,y,0);port.rotation.z=-1.11*sign;
        const pipe=lathe([[.068,0],[.07,.212],[.079,.242],[.064,.267],[.064,.38],[.077,.41]],24);
        mesh(port,pipe,mat.rim,0,12);
        for(let k=0;k<3;k++)ring(port,.069,.012,.26+k*.049,mat.rim,13);
        const tint=sign===1 ? mat.blue : matte(0xd97a42,.34);
        const tubePath = new T.CatmullRomCurve3([
          new T.Vector3(.568*sign,y+.125,0), new T.Vector3(.83*sign,y+.243,-.02),
          new T.Vector3(1.035*sign,y+.146,-.225),new T.Vector3(1.067*sign,y-.25,-.419),
          new T.Vector3(.922*sign,h-.596,-.756),new T.Vector3(.75*sign,.188,-.86)]);
        mesh(body,new T.TubeGeometry(tubePath,30,.062,10,false),tint);
      }
      ring(body,.271,.031,h+.105,mat.blue);
      // Compact joint allows this column to sit atop a tall heating mantle.
      const scale=Math.min(1,(5.57-body.position.y-h)/2.534);
      if(scale<1) {
        const group=new T.Group();
        for(const element of body.children.slice(offset)) group.add(element);
        group.scale.y=scale;group.position.y=h*(1-scale);body.add(group);
      }
      height=h+2.534*scale;target=h+2.493*scale;
    }
    if(gear.includes('burette')||gear.includes('condenser')) {
      const pipette=gear.includes('burette');
      const start=h+(pipette ? .102:-.182),end=dim.level(v.fill||0);
      const drop=new T.MeshStandardMaterial({color:0xb8eaff,roughness:.06,transparent:true,opacity:.9,metalness:.26,depthWrite:false});
      const bead=mesh(body,lathe([[.001,-.052],[.035,-.038],[.046,-.013],[.042,.01],[.019,.048],[.001,.124]],18),drop,start,9);
      bead.visible=false;
      animations.push((t,dt,fx)=>{
        const p=fx.progress||0;
        bead.visible=p>.08&&p<.94&&(!!fx.dose||(!pipette&&fx.action==='heat'&&v.temp>40));
        if(!bead.visible)return;
        const k=((p-.08)/.86*4)%1;
        bead.scale.setScalar(clamp(k*6,.15,1));
        bead.position.y=start-(start-end)*k*k;
      });
    }
    return {height,target};
  }
  function make(kind,gear=[],view={}) {
    const root=new T.Group(),body=new T.Group();
    const shape=vesselShape(kind), dim=dimensions(shape);
    const mat={wall:glass(),back:glass(.044,T.BackSide),rim:glass(.435),
      dark:matte(0x183044,.33,.4),steel:matte(0xbbcbd1,.22,.8),ivory:matte(0xebf2f1,.32,.03),
      blue:matte(0x1685a7,.318,.17),brass:matte(0xb97843,.29,.52)};
    const animations=[];
    const heater=gear.includes('heater');
    const lift=lowerAssembly(root,kind,heater,gear,view,mat,animations);
    root.add(body); body.position.y=lift;
    makeShell(body,kind,shape,dim,mat.wall,mat.back,mat.rim);
    marks(body,kind,shape,dim,view.capacity||100);
    const surface=liquid(body,shape,dim,view,animations);
    const {height,target}=upperAssembly(body,kind,gear,shape,dim,view,mat,animations);
    const radius=Math.max(shape.radius,heater?1.172:0,gear.includes('burette')?1.32:0,gear.includes('condenser')?1.22:0);
    return {root,height:height+lift,radius,rim:shape.h+lift,surface:surface+lift,target:target+lift,mouth:dim.radius(shape.h),
      tick(t,dt,fx={}) {
        const power = Math.sin(PI*clamp(fx.progress||0)) *
          ({stir:1,mix:.74,pour:.27,bubbles:.24,cloud:.21,heat:.076}[fx.action]||0);
        for(const tick of animations) tick(t,dt,fx,power);
      },
      dispose(){root.removeFromParent();cleanup(root);animations.length=0;}
    };
  }
  window.GlassKit={make};
})();
