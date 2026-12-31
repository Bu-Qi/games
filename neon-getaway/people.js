import {makePortrait} from './portrait.js?v=4';
// Neon Getaway — original characters. Geometry is authored in bind-pose metres.
// One skinned, vertex-coloured mesh per actor, shared textures and model data.
const PI=Math.PI,tau=2*PI, {sin,cos,pow,min,max,abs,acos,atan2,sqrt}=Math;
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>clamp(t)**2*(3-2*clamp(t));
const assets=new WeakMap();
function textures(T){
  let shared=assets.get(T);
  if(shared) return shared;
  const canvas=document.createElement('canvas');canvas.width=canvas.height=512;
  const c=canvas.getContext('2d'), pink='#ff326a',blue='#082441',aqua='#00889b';
  c.fillStyle='white';c.fillRect(0,0,512,512);
  c.save(); c.translate(256,232);
  function path(points,color,width=0){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}else{c.fillStyle=color;c.fill()}
  }
  function circle(x,y,r,k){c.fillStyle=k;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
  const sky=c.createLinearGradient(0,-155,0,110);
  sky.addColorStop(0,'#ffb032');sky.addColorStop(.49,pink);sky.addColorStop(.8,'#a92b77');sky.addColorStop(1,'#203062');
  circle(0,-12,146,sky);
  for(let i=0;i<6;i++) c.clearRect(-180,2+i*18,360,3+i);
  for(let i=0;i<5;i++)path([[-197+i*18,67+i*14],[194-i*10,67+i*14],[149-i*17,76+i*14],[-151+i*19,77+i*14]],i%2?aqua:'#00cbbf');
  for(const [x,y,s] of [[94,-20,-.60],[-80,-52,.92]]){
    c.save(); c.translate(x,y);c.scale(s,s);
    c.fillStyle=blue;c.beginPath();c.moveTo(-8,-3);c.bezierCurveTo(-34,57,-30,109,-25,175);c.lineTo(-5,175);c.bezierCurveTo(-20,116,-30,79,3,0);c.fill();
    for(const [x1,y1,x2,y2] of [[-62,-78,-131,-11],[-30,-83,-72,-92],[53,-90,121,-55],[80,-32,129,14],[70,6,83,66],[-44,-8,-105,56],[21,-88,6,-102],[-24,2,-42,75]]){
      c.fillStyle=blue;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(x1,y1-14,x2,y2);c.quadraticCurveTo(x1,y1+19,0,4);c.fill()
    }
    c.restore()
  }
  c.rotate(-.10);
  path([[-163,129],[174,119],[143,176],[-149,168]],blue);
  c.textAlign='center';c.font='italic 900 47px sans-serif';c.fillStyle='#fff3d3';c.fillText('MIRAGE',0,164);
  path([[-159,178],[168,179],[-117,191]],pink); c.restore();
  c.globalCompositeOperation='destination-over';c.fillStyle='white';c.fillRect(0,0,512,512);
  // One atlas, with colour and gloss in corresponding texels. Separate
  // regions for embroidery, fine cowhide, satin, denim, jersey and skin.
  const sheet=document.createElement('canvas'),gloss=document.createElement('canvas');
  sheet.width=gloss.width=1024;sheet.height=gloss.height=512;
  const paint=sheet.getContext('2d'),shine=gloss.getContext('2d');
  paint.fillStyle='white';paint.fillRect(0,0,1024,512);paint.drawImage(canvas,0,0);
  let seed=31845;
  function random(){seed=1664525*seed+1013904223>>>0;return seed/4294967296}
  const base=paint.getImageData(0,0,1024,512),spec=shine.createImageData(1024,512);
  for(let y=0;y<512;y++)for(let x=0;x<1024;x++){
    const i=(y*1024+x)*4,region=x<512?0:Math.floor(y/100)+1;
    const grain=random(),n=(region===2?.985:region===3?.919:region===4?.966:region===5?.991:.965)
      +(grain-.5)*[.065,.079,.026,.136,.061,.046,0][region]-(region===3?.106*(((x+y)%4)/3):0);
    const level=[57,63,179,32,12,43,0][region]*(.64+.36*grain);
    for(let j=0;j<3;j++){base.data[i+j]*=n;spec.data[i+j]=level}
    spec.data[i+3]=255
  }
  paint.putImageData(base,0,0);shine.putImageData(spec,0,0);
  const glow=new T.CanvasTexture(gloss);
  const atlas=new T.CanvasTexture(sheet);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=2;
  const material=new T.MeshPhongMaterial({map:atlas, specularMap:glow, specular:0x715856, shininess:26,vertexColors:true, side:T.DoubleSide});
  const sc=document.createElement('canvas');sc.width=sc.height=128;
  const ctx=sc.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'rgba(17,10,37,.76)');g.addColorStop(.55,'rgba(17,11,40,.47)');g.addColorStop(1,'rgba(17,10,37,0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
  const shadowMat=new T.MeshBasicMaterial({transparent:true, map:new T.CanvasTexture(sc), depthWrite:false, polygonOffset:true, polygonOffsetFactor:-3,polygonOffsetUnits:-3});
  const shadowGeo=new T.PlaneGeometry(1.08,.86).rotateX(-PI/2);
  shared={shadowMat,shadowGeo,material,cache:new Map()};assets.set(T,shared);return shared;
}
function sculpt(T,kind,v){
  const hero=kind==='hero'||kind==='lead',host=kind==='host',woman=host||kind==='woman',cop=kind==='cop',rival=kind==='rival';
  const detail=hero||host, star=detail||rival, n=detail?40:16, k=detail?14:8;
  const skin=hero?0xd8a27d:host?0xf3c3a7:[0xb57655,0xe5a774,0x88513b,0xc48460,0xd99970,0x8c533a][v%6],
    hair=hero?0x231725:host?0x381929:[0x271b27,0x874535,0x251829,0x221629,0xc6914b,0x211827][v%6],
    ivory=0xffecd1, teal=0x026e76, pink=0xe93364, gold=0xf7b347, navy=0x161a32,
    jacket=hero?0xf4e4cb:host?0xdc1236:cop?0x34496a:rival?0x26253b:[0x027777,0x8d3782,0xce4256,0xffb134,0x6d62b5,0x37a5bb][v%6],
    pants=hero?0x24354e:cop?0x1a2340:rival?0x212133:[0xefc08a,0x242640,0x3b517d,0x1b2438,0x162d43,0xb3d3d5][v%6];
  const colors=new Map(), tone=(color,amount=1)=>{
    if(!colors.has(color)) colors.set(color,new T.Color(color));
    const a=colors.get(color);return [a.r*amount,a.g*amount,a.b*amount]
  };
  const p=[],col=[],uv=[],indices=[],weights=[],joints=[],bones=[];
  function bone(parent,x,y,z=0){bones.push([parent,x,y,z]);return bones.length-1}
  const hip=bone(-1,0,.949),chest=bone(hip,0,1.105),head=bone(chest,0,1.542);
  const sides=[-1,1].map(s=>{
    const shoulder=bone(chest,s*(woman?.179:.213),1.433),elbow=bone(shoulder,s*(woman?.216:.258),1.122,-.006);
    const thigh=bone(hip,s*(woman?.101:.096),.949),shin=bone(thigh,s*.104,.527,-.018),foot=bone(shin,s*.107,.099,.004);
    return {s,shoulder,elbow,thigh,shin,foot}
  });
  function vertex(x,y,z,color,b,u=.022,vv=.978,shade=1){
    const id=p.length/3;p.push(x,y,z);uv.push(u,vv);
    col.push(...tone(color,shade));
    if(typeof b==='number'){joints.push(b,0,0,0);weights.push(1,0,0,0)}
    else if(b.length===6){joints.push(b[0],b[1],b[2],0);weights.push(b[3],b[4],b[5],0)}
    else{joints.push(b[0],b[1],0,0);weights.push(1-b[2],b[2],0,0)}
    return id
  }
  function bridge(a,b,count){
    for(let i=0;i<count;i++){
      const j=(i+1)%count; indices.push(a+i,a+j,b+i,b+i,a+j,b+j)
    }
  }
  // Elliptical cross sections: height, transverse radius, depth, offset X/Z, local colour/shading.
  function loft(B,C,rows,count=k,warp=null){
    let prev=-1;
    rows.forEach(([y,w,d,x=0,z=0,c=C,shade=1],row)=>{
      const start=p.length/3;
      for(let j=0;j<count;j++){
        const a=j*tau/count,xx=x+w*sin(a),zz=z+d*cos(a),b=typeof B==='function'?B(y,xx,zz):B;
        const V={x:xx,y,z:zz,c,b,u:.022,v:.978,shade};
        if(warp)warp(V,a,row);
        vertex(V.x,V.y,V.z,V.c,V.b,V.u,V.v,V.shade)
      }
      if(prev>=0)bridge(prev,start,count);
      prev=start
    })
  }
  function oval(B,C,x,y,z,w,h,d,tilt=0,count=k){
    const m=max(4,Math.ceil(count*.55)),rows=[];
    for(let i=0;i<=m;i++){
      const a=-PI/2+i*PI/m, r=max(.002,cos(a));
      rows.push([y+h*sin(a),w*r,d*r,x,z])
    }
    loft(B,C,rows,count,tilt?(o)=>{const dx=o.x-x,dy=o.y-y;
      o.x=x+dx*cos(tilt)-dy*sin(tilt);o.y=y+dx*sin(tilt)+dy*cos(tilt)}:null)
  }
  function rod(B,C,r,...path){
    let prev=-1;const m=detail?8:4;
    for(let i=0;i<path.length;i++){
      const point=path[i],before=path[max(0,i-1)],after=path[min(path.length-1,i+1)],
        axis=new T.Vector3(after[0]-before[0],after[1]-before[1],after[2]-before[2]).normalize(),
        side=new T.Vector3(0,0,1).cross(axis);
      if(side.lengthSq()<.002)side.set(1,0,0);else side.normalize();
      const front=new T.Vector3().crossVectors(side,axis), start=p.length/3;
      for(let j=0;j<m;j++){
        const a=j*tau/m,rr=point[3]??r,off=front.clone().multiplyScalar(rr*cos(a)).addScaledVector(side,rr*sin(a));
        vertex(point[0]+off.x,point[1]+off.y,point[2]+off.z,C,B)
      }
      if(prev>=0)bridge(prev,start,m);prev=start;
    }
  }
  const spine=y=>[hip,chest,smooth((y-1.00)/.21)];
  // Sculpted cross sections with cubic interpolation. Subtle asymmetric
  // creases compress toward the inside of a bend instead of forming rings.
  const G=(x,w)=>Math.exp(-x*x/(w*w));
  const bias=(x,e)=>Math.sign(x)*pow(abs(x),e);
  function spline(rows,y){
    let i=0;
    while(i<rows.length-2&&rows[i+1][0]<y)i++;
    let a=rows[max(0,i-1)],b=rows[i],c=rows[i+1],d=rows[min(rows.length-1,i+2)];
    const h=c[0]-b[0],t=clamp((y-b[0])/h),u=1-t;
    return b.slice(1).map((v,j)=>{
      j++;
      return mix(v,c[j],smooth(t))+t*u*h*((c[j]-a[j])/(c[0]-a[0])*u-(d[j]-b[j])/(d[0]-b[0])*t)
    })
  }
  // Each strip has a small texture gutter, and separate vertices where
  // a sewn edge meets the underlying garment.
  function thread(x,y,z,C,B,shade,region,u,v){
    return vertex(x,y,z,C,B,.512+.48*clamp(u),1-((region-1)*100+6+88*clamp(v))/512,shade)
  }
  function band(rows,m,fn,closed=true){
    let prev=-1;
    rows.forEach((y,j)=>{
      let id=p.length/3;
      for(let i=0;i<m;i++)fn(y,i/(closed?m:m-1),j,i);
      if(prev!==-1){
        if(closed)bridge(prev,id,m);
        else for(let i=0;i<m-1;i++)indices.push(prev+i,prev+i+1,id+i,id+i,prev+i+1,id+i+1)
      }
      prev=id;
    })
  }
  function range(a,b,m){return Array.from({length:m+1},(_,i)=>mix(a,b,i/m))}
  const sideAt=x=>sides[x<0?0:1];
  const upper=woman?[
    [1.232,.142,.111,0],[1.318,.163,.135,-.014],[1.37,.172,.124,-.006],
    [1.402,.184,.107,.002],[1.432,.194,.094,.004],[1.453,.181,.083,.004],[1.472,.147,.076,.004],
    [1.486,.107,.065,.006],[1.505,.068,.061,.007],[1.531,.049,.056,.009],[1.57,.047,.056,.008],[1.609,.051,.054,.005]
  ]:[
    [1.281,.182,.121,-.008],[1.371,.195,.122,-.002],[1.429,.197,.112,.006],[1.462,.181,.106,.005],
    [1.483,.140,.092,.007],[1.507,.09,.076,.008],[1.534,.063,.064,.008],[1.57,.054,.062,.007],[1.61,.056,.059,.004]
  ];
  for(let b of upper){
    let f=woman?mix(.78,1,smooth((b[0]-1.35)/.08)):mix(.61,1,smooth((b[0]-1.459)/.055));
    b[1]*=f;b[2]*=f;b[3]*=f
  }
  const spring=(y,x)=>[chest,sideAt(x).shoulder,.22*smooth((abs(x)-(woman?.119:.145))/.085)*smooth((y-1.315)/.08)];
  band(star?range(upper[0][0],upper[upper.length-1][0],44):upper.map(a=>a[0]),star?48:12,(y,u)=>{
    const [w,d,z0]=spline(upper,y),a=u*tau,front=max(0,-cos(a)),x=w*sin(a);
    const ridge=G(y-1.454-abs(x)*.12,.008)*front;
    const sternum=G(abs(x)-(.017+(y-1.47)*.247),.007)*front*smooth((y-1.438)/.09);
    const throat=G(x,.010)*G(y-1.533,.017)*front;
    const notch=G(x,.019)*G(y-1.468,.023)*front;
    const under=(.28+.14*front)*smooth((y-1.51)/.076)+.11*smooth((y-1.535)/.047);
    const tendon=G(abs(x)-(.008+(y-1.462)*.22),.023)*front*G(y-1.517,.041);
    const b=y>1.505?[chest,head,smooth((y-1.519)/.106)]:spring(y,x);
    thread(x,y,z0+d*cos(a)-ridge*.0036-.003*sternum-(woman?.001:.004)*throat+.003*notch,skin,b,
       (woman?.94:.97)-under+ridge*.14+sternum*.12-.1*tendon-.21*notch+.05*throat,5,.5+.5*sin(a),(y-1.236)/.373)
  });
  // Waist, bust and asymmetric bias-cut skirt.
  const skirtWeight=(y,x)=>{
    if(y>1.284)return spring(y,x);
    if(y>.955)return spine(y);
    const t=smooth((.96-y)/.22),lr=smooth((x+.071)/.142);
    return [hip,sides[0].thigh,sides[1].thigh,1-t,t*(1-lr),t*lr]
  };
  if(woman){
    const shape=[
      [.54,.277,.209,.017],[.635,.255,.172,.014],[.744,.222,.154,.011],[.86,.194,.139,.016],[.932,.191,.137,.014],
      [.998,.17,.119,.008],[1.08,.133,.098,.004],[1.124,.126,.094,.002],[1.164,.13,.099,.002],[1.25,.147,.118,-.003],
      [1.302,.156,.145,-.017],[1.345,.17,.154,-.017],[1.374,.17,.139,-.01],[1.423,.17,.113,.001],[1.466,.157,.095,.003],[1.50,.14,.082,.002]
    ];
    function form(y,a){
      let [w,d,z0]=spline(shape,y);
      const front=max(0,-cos(a)),f=sin(a),s=cos(a),p=abs(f);
      let fold=G(y-1.057-.054*f,.112)*(.007*sin(91*y+f*4+s)+.0042*sin(178*y+f*8));
      fold+=smooth((.92-y)/.36)*(.021*cos(a*11+3*y)+.01*sin(a*16+6*y));
      fold+=front*.0019*G(y-1.315,.11)*sin(a*28+4*y);
      let x=(w+fold)*bias(f,y<.88?.77:.94),z=z0+(d+fold)*bias(s,y<.88?.82:.95);
      z-=max(0,s)*.024*smooth((y-1.21)/.135);
      if(y>1.18)z+=front*G(x,.033)*G(y-1.331,.066)*.013;
      const m=G(y-.72,.29);
      return [x,y,z,clamp(.89+fold*13-.075*G(y-1.095,.039)+m*.1*cos(a*9-y*7)+.077*sin(a*6+y*5),.56,1.25)]
    }
    const g=host?1:.44;
    function hem(a){return (host?.585:.693)+.039*sin(a+.46)+g*.015*sin(a*4+.77)}
    function neck(a){
      const front=max(0,-cos(a)),p=abs(sin(a));
      return 1.343+.007*sin(a)+.011*max(0,cos(a))+front*(host?.057:.045)+.027*p*p+front*front*.057*G(p-.49,.27)
    }
    const rings=range(0,1,host?34:12);
    band(rings,n,(v,u)=>{
      const a=tau*u,y=mix(hem(a),neck(a),v),[x,Y,z,d]=form(y,a);
      thread(x,Y,z,jacket,skirtWeight(y,x),d,2,.5+.5*sin(a),v)
    });
    if(host){
      for(const s of [-1,1]){
        band(range(1.345,1.504,24),15,(y,u)=>{
          const a=PI-s*(.57+(u-.5)*.64),[x,Y,z,d]=form(y,a);
          const w=smooth((y-1.378)/.126),r=smooth((y-1.345)/.034);
          const x1=mix(x,s*(.06+.039*(u-.5)),w);
          const [hw,hd,hz]=spline(upper,y);
          const zBody=hz-hd*sqrt(max(0,1-(x1/hw)**2));
          const z1=min(zBody-.008,mix(z,-.046+.026*(u-.5),w*w)+.005-r*(.0095+.003*cos(u*7)));
          thread(x1,y,z1,jacket,chest,d+.081*sin(10*u),2,u,(y-1.345)/.16)
        },false);
        rod(chest,jacket,.012,[s*.057,1.49,-.048,.014],[s*.063,1.499,-.041,.016],[s*.069,1.505,-.025,.015],[s*.071,1.508,-.007],[s*.066,1.51,.024],[s*.056,1.51,.05],[s*.036,1.51,.067],[0,1.513,.076]);
        rod(chest,0xe29e4a,.00145,[s*.068,1.505,-.037],[s*.059,1.493,-.066],[s*.053,1.474,-.082],[s*.044,1.459,-.094],[s*.031,1.446,-.108],[s*.016,1.434,-.121],[0,1.425,-.134]);
      }
      oval(chest,gold,0,1.417,-.134,.008,.014,.004,0,10);
      oval(chest,0x24aca9,0,1.417,-.138,.006,.011,.002,0,9);
      band([-.005,-.002,.003,.006],n,(d,u)=>{
        const a=tau*u,y=1.084+.018*sin(a+.7)+d,[x,Y,z]=form(y,a);
        vertex(x*1.038,Y,z*1.045,d<-.003?0xb97030:gold,spine(y))
      });
      oval(spine(1.089),gold,.083,1.09,-.088,.019,.014,.011,.2,9);
      oval(spine(1.089),0x790d2d,.083,1.09,-.096,.013,.008,.006,.2,8);
    }
  }else{
    // T-shirt and open bomber shell. The front opening is an actual gap.
    const tee=hero?0x182335:rival?[0x722232,0x262438,0x431723][v%3]:jacket;
    const shape=[
      [.966,.163,.124,.005],[.996,.178,.135,.008],[1.032,.184,.135,.008],[1.077,.19,.143,.008],
      [1.139,.181,.138,.009],[1.255,.187,.142,.002],[1.358,.221,.155,-.004],[1.413,.239,.145,.001],
      [1.451,.227,.127,.006],[1.477,.186,.112,.008],[1.495,.141,.092,.016],[1.515,.091,.08,.012]
    ];
    const coatWeight=(y,x)=>y>1.292?spring(y,x):spine(y);
    const opening=y=>.242+.146*smooth((y-1.075)/.32)+.32*smooth((y-1.388)/.135)+.06*G(y-1.05,.095);
    function coat(y,a){
      const [w,d,z0]=spline(shape,y),s=sin(a),c=cos(a),front=max(0,-c);
      const pocket=.008*G(y-(1.105+.056*s),.016)*sin(a*4);
      const gather=.009*sin(88*y+8*s+c)*G(y-1.08,.084)+.0038*sin(166*y-12*s)*G(y-1.093,.13);
      const fold=(gather+pocket+.008*sin(a*13+y*7)*G(y-1.29,.2)*s*s+.005*sin(a*7+y*12)*abs(s))*smooth((y-1.01)/.04);
      return [(w+fold)*bias(s,.91),y,z0+(d+fold)*bias(c,.92)-.004*front,max(.53,1+fold*13-.12*pow(abs(s),4)-.17*G(y-1.013,.032))]
    }
    if(star){
      band([.966,1.017,1.082,1.177,1.26,1.326,1.375,1.424,1.459,1.478,1.493,1.503],n,(y,u)=>{
        const a=u*tau,[w,d,z0]=spline(shape,y);
        const turn=smooth((y-1.46)/.043);
        const x=mix(w-.026,.074,turn)*sin(a),z=z0+mix(d-.018+.005*sin(y*47+sin(a)*7),.066,turn)*cos(a);
        thread(x,y-.041*max(0,-cos(a))**3*smooth((y-1.372)/.138),z,tee,spine(y),1.03-.24*G(y-1.47,.041),4,.5+.5*sin(a),(y-.96)/.54)
      });
      loft(chest,tee,[[1.468,.17,.111,0,.009,tee,.98],[1.478,.155,.106,0,.009,tee,1.5],[1.493,.107,.093,0,.009,tee,1]],n,(o,a)=>o.y-=.033*max(0,-cos(a))**3);
      const rows=range(.981,1.504,detail?36:16);
      band(rows,n+1,(y,u)=>{
        const a=(2*u-1)*(PI-opening(y)),[x,Y,z,shade]=coat(y,a);
        const B=coatWeight(y,x);
        if(hero)vertex(x,Y,z,jacket,B,.249+(cos(a)<0?.473:clamp(abs(x)/.37,0,.473))*Math.sign(a)*.5,clamp((y-1.074)/.364,.026,.974),shade)
        else thread(x,Y,z,jacket,B,shade,1,.5+.5*sin(a),(y-.975)/.538)
      },false);
      // Contrasting knit waistband and rolled collar.
      const rib=hero?0x252233:0x171423;
      const hem=[[.964,.166,.132,rib],[.971,.18,.139,rib],[.981,.186,.141,rib],[.985,.187,.141,hero?ivory:0x572641],[.991,.187,.142,rib],[.999,.186,.142,rib],[1.004,.187,.143,hero?ivory:0x572641],[1.01,.188,.144,rib],[1.016,.191,.145,rib]];
      band(hem,n+1,([y,w,d,c],u)=>{
        const a=(2*u-1)*(PI-opening(y));vertex(w*bias(sin(a),.91),y,.004+d*bias(cos(a),.92),c,hip)
      },false);
      const collar=[[1.461,.165,.139,rib],[1.488,.146,.122,rib],[1.513,.117,.104,hero?ivory:0x78283a],[1.521,.112,.101,rib],[1.533,.104,.098,rib],[1.535,.099,.091,hero?0xb6987b:0x552341],[1.512,.078,.075,rib]];
      band(collar,n+1,([y,w,d,c],u)=>{
        const a=(2*u-1)*2.53;vertex(w*sin(a),y-.077*max(0,-cos(a))**3,d*cos(a)+.011,c,chest)
      },false);
      for(const s of [-1,1]){
        band(rows,6,(y,u)=>{
          const a=s*(PI-opening(y)-u*.066),[x,Y,z]=coat(y,a);
          vertex(x,Y,z-.003,u<.24?0x795842:u<.65?0xebba85:jacket,coatWeight(y,x))
        },false);
        if(hero){

          for(let offset=0;offset<2;offset++){
             const points=range(1.073,1.19,10).map(y=>{
               const [x,Y,z]=coat(y,s*(PI-.606-(y-1.073)*4.65-.033*offset));
               return [x,Y,z-.004]
             });
             rod(chest,offset?0xe5cfb0:0xbca48b,offset?.0027:.0048,...points)
          }

          rod(chest,gold,.00197,[s*.067,1.494,-.061],[s*.056,1.479,-.091],[s*.048,1.455,-.114],[s*.038,1.435,-.127],[s*.024,1.422,-.136],[s*.011,1.415,-.139],[0,1.413,-.141]);
          for(let j=0;j<8;j++){
            let a=j/8;oval(chest,0xffde9b,s*(.046-.044*a),1.451-.038*(1-(1-a)**1.75),-.116-.026*(1-(1-a)**1.7),.0019,.0022,.0019,0,6)
          }
          rod(chest,0xd4b999,.002,[s*.17,1.423,.104],[s*.123,1.436,.125],[s*.062,1.443,.137],[0,1.445,.14]);
        }
      }
      if(hero){
        oval(chest,0xf8bf5c,0,1.401,-.146,.008,.012,.003,0,12);
        oval(chest,0x193245,0,1.401,-.149,.005,.008,.002,0,11);
        // Individually curved front embroidery appliqué.
        band(range(1.306,1.409,8),10,(y,u)=>{
          const a=PI-.732+(u-.5)*.505,[x,Y,z]=coat(y,a);
          vertex(x,Y,z-.004,ivory,chest,.249+.355*(u-.5),.02+.95*(y-1.306)/.103)
        },false)
      }
    }else{
      band(shape,16,([y,w,d,z0],u)=>{
        const a=u*tau;
        thread(w*sin(a),y,z0+d*cos(a),jacket,coatWeight(y,w*sin(a)),1,4,.5+.5*sin(a),(y-.966)/.55)
      });
      loft(chest,navy,[[1.488,.152,.109,0,.01],[1.505,.128,.101,0,.012],[1.512,.102,.093,0,.013],[1.519,.083,.081,0,.014]],16)
    }
  }

  if(!star){
    // Commuters share the actor's skinning and material. Face and hair
    // contours use millimetres, with a denser sampling on the facial plane.
    const shape=[
      [1552,6,83,-76,-73],[1558,25,95,-64,-48],[1571,42,97,-45,-22],
      [1585,53,92,-28,5],[1599,61,95,-12,37],[1612,65,95,-3,61],
      [1627,68,94,2,78],[1641,71,94,4,92],[1655,74,94,5,102],
      [1674,74,94,6,111],[1692,76,98,7,116],[1714,80,98,9,117],
      [1734,82,95,9,114],[1755,78,87,9,107],[1777,68,74,9,94],
      [1795,53,59,9,77],[1810,36,39,9,55],[1821,6,0,9,17]
    ];
    const build=[.992,.949,1.049,.964,1.021,1.014][v],haircut=v%3;
    for(const a of shape){
      a[1]*=build*(woman?.944-.09*(1-smooth((a[0]-1570)/67)):1);
      if(woman){a[2]-=2;a[4]-=3}
    }
    const depth=(x,y,d)=>{
      const [w,z,edge]=d,c=sqrt(max(0,1-(x/w)**2)),X=abs(x);
      const f=(i,j,a,b)=>G(X-i,a)*G(y-j,b);
      const sculpt=6*f(42,1651,22,17)-3*f(48,1615,14,18)-5*f(31,1674,24,15)+5*f(31,1691,30,8)
        +4*f(0,1603,34,15)+3*f(0,1569,22,10);
      return edge-(edge+z)*pow(c,.71)-sculpt*smooth(c/.41);
    };
    const faceZ=(x,y)=>depth(x,y,spline(shape,y));
    band(shape,24,([y,...d],u,j,i)=>{
      const a=i<4||i>20?tau*(i>20?u-1:u)*3/2:PI/2+(i-4)*PI/16,c=cos(a),x=d[0]*sin(a);
      const z=c>0?d[2]+(d[3]-d[2])*c:depth(x,y,d);
      const beard=!woman&&(v%2===0||v===5)?.43:0;
      const shade=.98-.49*G(abs(x)-31,23)*G(y-1674,12)-.17*G(y-1554,21)
        -beard*smooth((1624-y)/31)*max(0,-c)-.13*G(abs(x)-59,22)*G(y-1612,21);
      vertex(.001*x,.001*y,.001*z,skin,head,.022,.978,shade)
    });
    const stroke=(s,C,r,...points)=>rod(head,C,.001*r,...points.map(([x,y,z,h=r])=>[.001*s*x,.001*y,.001*(faceZ(x,y)-z),.001*h]));
    const lip=woman?(v%2?0x9c2b3c:0x9d3647):0x834339;
    for(const s of [-1,1]){
      const ear=s*(woman?.069:.075)*build;
      oval(head,skin,ear,1.653,.006,.013,.032,.018,-.12*s,6);
      oval(head,v%3===2?0x60312b:0x974e3b,ear+.009*s,1.654,.001,.004,.019,.009,-.15*s,5);
      if(woman)oval(head,gold,ear+s*.006,1.628,-.003,.005,.007,.006,0,5);
      const x=woman?30:32;
      const eyelid=(dx,h)=>[x+dx,1674+h+dx*.065];
      band([0,1,2],7,(j,u)=>{
        const [X,y]=eyelid(30*u-15,[ -4.2,0,5.3 ][j]*sin(PI*u));
        vertex(X*s*.001,y*.001,(faceZ(X,y)-2.6)*.001,0xe5d4c6,head)
      },false);
      const z=faceZ(x,1674);
      oval(head,0x291917,s*x*.001,1.674,(z-3.7)*.001,.0059,.0054,.0027,0,6);
      oval(head,0xfdf0e2,s*x*.001-.0016,1.676,(z-6.7)*.001,.0011,.0011,.0007,0,4);
      stroke(s,woman?0x2b1520:0x59372e,1.2, [x-15,1673,3,.5],[x-6,1678,3],[x+2,1679,3.3],[x+10,1678,3],[x+17,1675,2.6,.4]);
      stroke(s,v===4?0x73452e:hair,woman?2.2:3.3,[13,1690,2,1.6],[23,1693,2],[40,1695,2],[48,1694,2,1.8],[55,1691,1,.2]);
      stroke(s,lip,woman?3:2,[0,1604,2.3],[7,1605,2.3],[16,1604,2.2],[24,1604,1,.5]);
      stroke(s,lip,woman?3.6:2.7,[0,1599,3],[11,1600,2.5],[23,1604,1,.6]);
      stroke(s,0x51272a,1.05,[0,1602,5.5],[10,1602,4.5],[24,1604,1,.5]);
      if(!woman&&v===5){
        stroke(s,hair,3.5,[0,1611,2,2],[9,1611,3],[19,1609,2],[26,1604,1,1]);
      }
    }
    band([1624,1628,1632,1638,1644,1653,1669,1682,1695],11,(y,u)=>{
      const x=(2*u-1)*22,fx=abs(x),z=faceZ(x,y);
      const bridge=(20*G(y-1639,11)+10*G(y-1651,20)+7*G(y-1671,15))*G(fx,10)
        +11*G(fx-11,7)*G(y-1634,7)+6*G(fx,5)*G(y-1629,6);
      const offset=bridge*(woman?.86:1)-2*G(fx-8,4)*G(y-1628,3)-2*G(fx-22,6)-2*G(y-1695,9)-2*G(y-1624,3);
      vertex(x*.001,y*.001,(z-offset)*.001,skin,head,.024,.978,.98-.48*G(fx-8,4)*G(y-1630,3))
    },false);
    // Close crop, side part or textured quiff. Vary the hairline with
    // temple angle and sweep the parting over the crown.
    const lift=cop?5:woman?[15,12,18][haircut]:[5,17,23][haircut];
    band([0,.14,.3,.51,.7,.86,.965,1],22,(t,u)=>{
      const a=tau*u,f=max(0,-cos(a)),b=max(0,cos(a)),s=sin(a);
      const hairline=1663-58*b+96*smooth(f/.82)+6*sin(5*a)+4*s;
      const y=mix(hairline,1821,t),[w,d,edge,back]=spline(shape,y);
      const curl=sin(t*PI)*lift*(.4+.48*f+.17*sin(9*a+4*t));
      const r=(7+curl+(woman?9:2)+sin(11*a-t*3)*2)*(1-t**7),x=w*s+r*s;
      const z=cos(a)>0?edge+(back-edge+r)*b:edge-(d+edge+r)*pow(f,.68);
      vertex(.001*(x+lift*t*smooth(f)*.51),.001*(y+t*lift+curl*.63),.001*z,hair,head,.022,.978,.74+.45*sin(16*a+2*t)+.34*t)
    });
    if(woman){
      if(haircut===0){
        oval(head,hair,0,1.794,.104,.066,.058,.058,0,9);
        oval(head,gold,0,1.792,.132,.061,.005,.041,0,7)
      }else{
        const length=haircut===1?.129:.21;
        band([0,.22,.56,.84,1],16,(t,u)=>{
          const a=(2*u-1)*1.96,r=.083+.014*sin(t*PI)+.007*sin(13*a+t*4);
          vertex(sin(a)*r+.014*t,1.749-t*length+.012*sin(6*a+t),.019+1.24*r*cos(a)+.015*t,hair,head,.022,.978,.9+.26*sin(a*18+t*2))
        },false);
      }
      for(const s of [-1,1])rod(head,hair,.006,[s*.057,1.765,-.067,.017],[s*.074,1.713,-.047,.013],[s*.075,1.67,-.044],[s*.067,1.625,-.057,.0006])
    }else if(cop){
      loft(head,navy,[[1.723,.095,.126],[1.742,.096,.126],[1.747,.102,.129,0,0,0x394964],[1.79,.105,.135],[1.826,.086,.108],[1.833,.005,.005]],12);
      oval(head,0x151728,0,1.724,-.091,.094,.009,.081,0,10);
      oval(head,gold,0,1.769,-.133,.016,.019,.004,0,6)
    }else if(haircut!==0){
      for(let i=-2;i<=2;i++){
        const x=i*.019;
        rod(head,hair,.012,[x-.013,1.759,-.083+abs(x)*.3,.005],[x-.017,1.78,-.093+abs(x)*.36,.016],[x+.004,1.812,-.073+abs(x)*.31,.021],[x+.016,1.825,-.042,.016],[x+.018,1.822,-.017,.002])
      }
    }
  }
  if(!woman){
    const seats=[
      [.829,.017,.046,.003],[.859,.071,.072,.009],[.899,.126,.101,.008],[.926,.161,.114,.006],[.962,.166,.123,.005],[1.015,.16,.114,.004]];
    band(seats,n,([y,w,d,z],u)=>{
      const a=u*tau;
      thread(w*bias(sin(a),.8),y,z+d*bias(cos(a),.76),pants,hip,.95-.26*G(y-.85,.054),3,.5+.5*sin(a),(y-.849)/.166)
    });
    loft(hip,0x33202a,[[.937,.195,.157],[.970,.195,.157]],n);
    oval(hip,gold,0,.957,-.157,.023,.013,.004,0,8)
  }
  for(const {s,shoulder,elbow,thigh,shin,foot} of sides){
    const sx=s*(woman?.179:.213),ex=s*(woman?.216:.258),wx=s*(woman?.229:.26);
    const arm=(y,x,z)=>y>1.292?[shoulder,chest,.74*smooth((y-1.375)/.123)*(1-smooth((abs(x)-(woman?.139:.159))/.078))]:[elbow,shoulder,smooth((y-1.045)/.152)];
    const sleeve=woman?skin:jacket;
    const arms=[
      [.825,.031,.034,wx,-.043],[.888,.033,.038,wx,-.036],[.96,.046,.051,ex,-.023],[1.031,.054,.061,ex,-.011],
      [1.077,.05,.054,ex,.001],[1.124,.047,.05,ex,-.002],[1.177,.054,.058,ex*.987,-.004],[1.251,.064,.071,ex*.964,-.004],
      [1.305,.062,.067,ex*.938,0],[1.358,.069,.075,sx*1.093,.001],[1.414,.078,.086,sx*.976,.001],[1.448,.069,.078,sx*.931,.001],
      [1.464,.056,.061,sx*.897,.002],[1.478,.032,.041,sx*.848,.004],[1.482,.005,.01,sx*.808,.004]];
    const skinArm=woman||!star;
    if(!woman&&!star)arms.splice(7,0,[1.212,.062,.065,ex*.98,-.004],[1.213,.067,.074,ex*.98,-.004]);
    if(!woman&&star){
      for(let i=0;i<arms.length;i++){
        let row=arms[i];row[1]*=1.084;row[2]*=1.085;
        if(i>0&&i<10){row[1]+=.008;row[2]+=.01}
      }
      arms[1][1]=.055;arms[1][2]=.06;arms[0][1]=.037;
      arms[0][2]=.037;arms[1][0]=.899;arms[7][2]=.082;
    }
    if(woman)for(let row of arms){
      row[1]*=.77;row[2]*=.79;if(row[0]>=1.414){row[1]+=.008;row[2]+=.009;}
      if(row[0]>1.414){row[0]=1.414+.65*(row[0]-1.414);row[3]-=s*.002}
    }
    const armRows=star?range(woman?.828:.885,arms[arms.length-1][0],detail?29:21):arms.map(q=>q[0]);
    band(armRows,k,(y,u)=>{
      const [w,d,x0,z0]=spline(arms,y),a=u*tau;
      const wrinkles=(!woman&&star)?
        G(y-1.107,.139)*(.006*sin(89*y+2.84*sin(a)+s*.75)+.002*cos(144*y+cos(a)*4))
        +.004*sin(116*y+4*sin(a))*G(y-.931,.11)+.002*sin(12*a-y*12)*G(y-1.37,.136):0;
      const x=x0+(w+wrinkles)*sin(a),z=z0+(d+wrinkles)*cos(a);
      thread(x,y,z,(skinArm&&y<1.213)?skin:sleeve,arm(y,x,z),
        1+wrinkles*17-.23*G(y-1.331,.165)*max(0,-s*sin(a))-.056*G(y-1.123,.045),
        skinArm?5:1,.5+.5*sin(a),(y-.825)/.662)
    });
    if(star&&!woman){
      const cuff=0x212234;
      loft(elbow,cuff,[[.826,.036,.036,wx,-.043],[.839,.042,.044,wx,-.041],[.845,.045,.046,wx,-.04,hero?ivory:0xc63c44],[.852,.045,.046,wx,-.039,cuff],[.866,.049,.051,wx,-.038,cuff],[.871,.05,.052,wx,-.038,hero?ivory:0xb52b40],[.878,.052,.056,wx,-.037,cuff],[.886,.056,.059,wx,-.036,cuff],[.891,.061,.061,wx,-.036,jacket]],k);
      if(hero){
        const X=s*.309;
        rod(shoulder,0xc3a888,.003,[s*.257,1.441,-.046],[s*.287,1.413,-.034],[X,1.368,.002],[s*.308,1.308,.009],[s*.326,1.232,.018]);
        if(s===-1){
          oval(shoulder,navy,X,1.334,-.017,.008,.043,.036,0,12);
          oval(shoulder,gold,X-.006,1.334,-.017,.006,.037,.032,0,12);
          oval(shoulder,0x0e374a,X-.009,1.334,-.017,.005,.031,.027,0,11);
          rod(shoulder,0xff996d,.003,[X-.014,1.328,-.032],[X-.015,1.341,-.015],[X-.014,1.327,.001])
        }
      }
    }
    // Hands have a tapered metacarpal area and separated, relaxed digits.
    const hs=woman?.85:1;
    loft(elbow,skin,[[.738,.009,.032,wx-s*.006,-.066],[.749,.021*hs,.044*hs,wx,-.065],[.775,.024*hs,.046*hs,wx,-.059],[.806,.027*hs,.036*hs,wx,-.053],[.834,.031*hs,.036*hs,wx,-.042],[.86,.03*hs,.032*hs,wx,-.037]],star?12:6);
    const ax=wx-s*.003;
    for(let j=0;j<4;j++){
      if(!star&&j%2===1)continue;
      const z=-.066+(j-1.5)*.0197*hs,h=[.074,.082,.077,.06][j]*hs,r=(star?.0105:.016)*hs;
      const bend=j*.002;
      rod(elbow,skin,r,[ax,.759,z,r*1.14],[ax-s*.001,.742,z,r],[ax-s*.006,.748-h*.56,z+.003,r*.92],
        [ax-s*(.018+bend),.748-h*.87,z+.006,r*.88],[ax-s*(.024+bend),.748-h,z+.006,r*.6],[ax-s*(.028+bend),.749-h,z+.006,.001]);
      if(detail)oval(elbow,woman?0xb71432:0xce906e,ax-s*(.013+bend),.751-h*.94,z+.005,.004,.007,.0048,-s*.41,6)
    }
    rod(elbow,skin,.016,[wx-s*.011,.802,-.068,.018*hs],[wx-s*.014,.775,-.089,.017*hs],[wx-s*.029,.754,-.103,.014*hs],[wx-s*.038,.731,-.104,.01*hs],[wx-s*.04,.728,-.103,.003]);
    if(detail&&(s===-1||woman)){
      const bandW=woman?.031:.038;
      loft(elbow,woman?0xe7b153:0x2a2030,[[.811,bandW,bandW+.004,wx,-.049],[woman?.821:.832,bandW,bandW+.004,wx,-.047]],k);
      if(s===-1){
        oval(elbow,gold,wx+s*bandW,.823,-.048,.007,.019,.019,0,11);
        oval(elbow,navy,wx+s*(bandW+.003),.823,-.048,.006,.016,.016,0,11)
      }
    }
    const leg=(y,x,z)=>y<.31?[foot,shin,smooth((y-.083)/.071)]:y<.763?[shin,thigh,smooth((y-.438)/.165)]:[thigh,hip,.98*smooth((y-.785)/.18)];
    const tx=s*.088,lx=s*.106;
    const legs=[[.098,.036,.04,lx,.006],[.144,.038,.042,lx,.004],[.204,.041,.046,lx,.007],[.266,.047,.057,lx,.015],
      [.334,.058,.071,lx,.017],[.38,.063,.073,lx,.014],[.424,.058,.065,lx,.005],[.481,.049,.057,lx,-.008],[.521,.053,.068,lx,-.02],
      [.56,.056,.067,lx,-.019],[.62,.069,.08,lx,-.013],[.702,.079,.096,tx,-.009],[.812,.091,.11,tx,-.003],
      [.888,.092,.114,tx*.95,.005],[.94,.087,.116,tx*.93,.004],[.974,.076,.103,tx*.94,.004]];
    if(!woman)for(let i=0;i<legs.length;i++){
      const q=legs[i],d=i<3?.018:i<11?.013:i<14?.006:.001;
      q[1]+=d;q[2]+=d*1.04
    }
    const ys=star?range(woman?.098:.128,woman?.76:.973,detail?34:21):legs.map(q=>q[0]).filter(y=>!woman||y<.76);
    band(ys,k,(y,u)=>{
      const [w,d,x,z]=spline(legs,y),a=u*tau;
      const r=!woman?
       .006*sin(125*y+sin(a)*3+s)*G(y-.504,.088)+.005*cos(154*y+4.4*sin(a)+s)*G(y-.202,.091)+.003*cos(64*y+2*sin(a))*G(y-.816,.094):0;
      const taper=woman?(1-.47*smooth((y-.558)/.197)):1-.014*smooth((y-.77)/.17);
      const X=x+(w+r)*sin(a)*taper;
      let Z=z+(d+r)*cos(a)*taper;
      if(!woman){
        const tuck=smooth((y-.771)/.131);
        Z=mix(Z,.006+.114*cos(a)*(1-.10*G(X,.041)),tuck)
      }
      const shade=woman?1.02-.21*smooth((y-.513)/.182):1+22*r+.33*G(y-.665,.186)*max(0,-cos(a))-.19*G(y-.861,.082);
      thread(X,y,Z,woman?skin:pants,leg(y,X,Z),shade,woman?5:3,.5+.5*cos(a),(y-.14)/.84)
    });
    if(hero){
      rod(thigh,0x475672,.002,[tx-.05,.891,.111],[tx-.043,.84,.112],[tx,.825,.119],[tx+.041,.84,.113],[tx+.049,.891,.109]);
      rod(shin,0x43566a,.0017,[s*.163,.19,.007],[s*.174,.325,.021],[s*.174,.425,.012],[s*.166,.487,-.002]);
      loft(leg,pants,[[.105,.066,.084,lx,-.009],[.119,.066,.081,lx,-.009,0x364964],[.142,.067,.079,lx,-.007],[.148,.061,.072,lx,-.006]],k);
    }
    if(woman){
      const shoe=host?0x970f2b:navy;
      loft(foot,shoe,[[.008,.024,.061,lx,-.121],[.016,.039,.089,lx,-.117],[.03,.05,.098,lx,-.1],[.052,.042,.071,lx,-.098],[.059,.005,.008,lx,-.08]],k);
      rod(foot,skin,.034,[lx,.024,-.132],[lx,.045,-.071,.034],[lx,.088,.009],[lx,.102,.03,.016]);
      rod(foot,shoe,.009,[lx,.008,.044],[lx,.063,.042,.01],[lx,.093,.03,.024],[lx,.073,-.014,.018],[lx,.036,-.074,.013]);
      loft(foot,shoe,[[.111,.042,.046,lx,.003],[.122,.042,.046,lx,.003]],k);
      rod(foot,shoe,.007,[lx-.037,.114,-.005],[lx,.069,-.07],[lx+.033,.051,-.084]);
    }else{
      const shoe=hero?ivory:cop||rival?0x181626:0xe1d7ca;
      loft(foot,shoe,[[.007,.001,.001,lx,-.07,navy],[.007,.052,.127,lx,-.07,navy],[.014,.061,.137,lx,-.07,navy],[.026,.062,.139,lx,-.07,0xd6ccc7],[.035,.064,.139,lx,-.07],[.055,.063,.137,lx,-.069],[.084,.059,.105,lx,-.039],[.108,.051,.073,lx,-.007],[.118,.046,.059,lx,-.005],[.148,.038,.043,lx,-.004,hero?teal:navy]],k);
      if(hero){
        loft(foot,0x242839,[[.037,.04,.013,lx,.055],[.047,.046,.015,lx,.055],[.071,.039,.014,lx,.055],[.087,.034,.012,lx,.051]],10);
        rod(foot,navy,.007,[lx+.062*s,.048,-.11],[lx+.061*s,.067,-.058],[lx+.049*s,.092,.012]);
        for(let j=0;j<4;j++)rod(foot,0xb0a896,.003,[lx-.03,.074+j*.012,-.127+j*.013],[lx,.081+j*.012,-.136+j*.013],[lx+.03,.074+j*.012,-.127+j*.013])
      }
    }
  }

  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(p,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setAttribute('color',new T.Float32BufferAttribute(col,3));
  geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4));
  geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
  geometry.setIndex(indices);geometry.computeVertexNormals();
  return {geometry,bones,sides}
}
export function makePerson(T,kind='hero',variant=0){
  const person=new T.Group(),{shadowMat,shadowGeo,material,cache}=textures(T);
  const woman=kind==='woman'||kind==='host',v=kind==='host'||kind==='hero'?0:abs(variant|0)%6;
  const key=kind+v;
  if(!cache.has(key))cache.set(key,sculpt(T,kind,v));
  const {geometry,bones:spec,sides}=cache.get(key);
  const body=new T.SkinnedMesh(geometry,material);
  const bones=spec.map(([parent,x,y,z])=>{
    const b=new T.Bone();b.position.set(x,y,z);
    if(parent!==-1){
      const p=spec[parent];b.position.x-=p[1];b.position.y-=p[2];b.position.z-=p[3];
    }
    return b
  });
  spec.forEach(([parent],i)=>(parent<0?body:bones[parent]).add(bones[i]));
  body.bind(new T.Skeleton(bones));
  body.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),1.4);
  body.scale.setScalar(woman?.95:kind==='hero'||kind==='lead'?1:.96+.014*(v%4));
  const shadow=new T.Mesh(shadowGeo,shadowMat);shadow.position.y=.024;
  person.add(shadow,body);
  const [hip,chest,head]=bones;
  const principal=['hero','host','lead','rival'].includes(kind);
  const portrait=principal?makePortrait(T,kind,v):null;
  if(portrait){
    portrait.position.y=-1.542;
    head.add(portrait);
    person.userData.portrait=portrait;
  }
  let last=-1,phase=v*.148,pace=0;
  function update(timeSeconds,speedMetersPerSecond=0,mode='walk',action=0){
    const dt=last<0?.016:clamp(timeSeconds-last,0,.12);last=timeSeconds;
    const speed=woman?min(3.1,abs(speedMetersPerSecond)):abs(speedMetersPerSecond);
    pace+= (speed-pace)*(1-Math.exp(-dt*17));
    const walk=clamp(pace/1.12),run=smooth((pace-2.1)/3.25),dance=mode==='dance',fight=mode==='fight',
      idle=timeSeconds*2.36+v*1.13,beat=timeSeconds*5.2+v*.52, hit=fight?sin(PI*clamp(action))**.65:0;
    phase=(phase+dt*min(2.37,pace/(1.36+.235*pace)))%1;
    const gait=tau*phase, pulse=cos(gait*2), swing=cos(gait)*walk;
    const rest=.005*sin(idle), sway=.018*sin(gait)*walk;
    const weight=sin(beat*.5),rock=sin(beat*.5-.35);

    hip.position.set(dance?.091*weight:sway+.009*sin(idle*.48)*(1-walk)*(fight?0:1),
      dance?.895+.022*cos(beat-.3):.946+rest*(1-walk)-walk*(.045+.023*pulse+.023*run)-.061*(fight?1:0)*(1-walk),
      dance?.021*cos(beat*.5):0);
    hip.rotation.set(0,dance?.24*cos(beat*.5+.5):.115*swing-(fight?.36:0)+.19*hit,
      dance?.098*rock:.014*sin(idle*.77)*(1-walk));
    chest.rotation.set(dance?.051*cos(beat+.3)-.071:-.061*walk-.19*run-.08*hit-.01*cos(idle),
      dance?-.37*cos(beat*.5+.21) :-.24*swing+.52*hit,
      dance?-.16*weight:.021*sin(gait)*walk);
    head.rotation.set(dance?.052*sin(beat):.022+.12*run+.016*sin(idle),
      dance?.175*cos(beat*.5+.1):.11*swing+.15*sin(idle*.45)*(1-walk)-.56*hit+(fight?.36:0),
      dance?.055*cos(beat*.5):-.018*sin(idle*.71));
    for(const {s,thigh,shin,foot,shoulder,elbow} of sides){
      const t=(phase+(s===1?0:.5))%1,stance=.514-.177*run;
      const end=t<stance, q=end?t/stance:(t-stance)/(1-stance);
      const lift=end?0:sin(PI*q);
      const reach=(.302+.065*run)*walk;
      const z=dance?s*.082*cos(beat*.5)+.011*sin(beat):end?mix(-reach,reach,q):reach*cos(PI*q)+.16*run*sin(tau*q);
      const dy=hip.position.y-.099-walk*lift*(.122+.160*run)
        -(dance?.075*max(0,-s*rock):0);
      const l1=.422,l2=.428,dist=clamp(sqrt(dy*dy+z*z),.25,l1+l2-.0001);
      const thighA=atan2(-z,dy)+acos(clamp((l1*l1+dist*dist-l2*l2)/(2*l1*dist),-1,1));
      const kneeA=-acos(clamp((dist*dist-l1*l1-l2*l2)/(2*l1*l2),-1,1));
      bones[thigh].rotation.set(thighA-.043+(fight?s*.134*(1-walk):0),-s*.056,
        s*(dance?.105-.179*s*weight+.054*max(0,-s*rock):.025+.025*walk+(fight?.14:0)));
      bones[shin].rotation.x=kneeA+.095;
      bones[foot].rotation.set(-thighA-kneeA-.052-.54*lift*walk,-s*.074,0);
      let shoulderA=-s*swing*(.53+.29*run)-.154-.39*run+.037*sin(idle+s);
      let elbowA=.223+.40*walk+.61*run-.14*s*swing;
      let out=.042+.051*walk+.015*sin(idle+s),twist=-s*(.08+.12*walk);
      if(fight){
        const jab=s===1?hit:0;
        shoulderA=.166+jab*1.42;elbowA=2.16-jab*1.98;out=.235-.18*jab;twist=s*.34;
      }
      if(dance){
        const wave=smooth((s*sin(beat*.25+v)-.14)/.86);
        shoulderA=.125+.27*s*rock+.15*sin(beat+s*.44);
        elbowA=.86+.29*cos(beat+s*.4)+.37*wave;
        out=.28+.25*(1+s*rock)+wave*(woman?1.29:.91);
        twist=s*(.29+.37*sin(beat*.5+s*.58)-wave*.35);
      }
      bones[shoulder].rotation.set(shoulderA,twist,s*out,'ZXY');
      bones[elbow].rotation.set(elbowA,0,fight?-s*.46:-s*.06);
    }
    portrait?.userData.update(timeSeconds,undefined,dance?.60+.23*sin(beat/3):undefined);
    if(woman&&!dance)hip.rotation.z+=.034*sin(gait)*walk;
  }
  person.userData.update=update;
  person.userData.release=()=>{body.skeleton.dispose();portrait?.userData.release()};
  update(0,0);last=-1;
  return person
}
