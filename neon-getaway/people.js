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
  const atlas=new T.CanvasTexture(canvas);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=2;
  const material=new T.MeshLambertMaterial({map:atlas, vertexColors:true, side:T.DoubleSide});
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
  const detail=hero||host, n=detail?20:10, k=detail?12:7;
  const skin=hero?0xc88863:host?0xe9a178:[0xb57655,0xe5a774,0x88513b,0xc48460,0xd99970,0x8c533a][v%6],
    hair=hero?0x231725:host?0x381929:[0x271b27,0x874535,0x251829,0x221629,0xc6914b,0x211827][v%6],
    ivory=0xffecd1, teal=0x026e76, pink=0xe93364, gold=0xf7b347, navy=0x161a32,
    jacket=hero?0xfce9ce:host?0xd5103b:cop?0x34496a:rival?0x26253b:[0x027777,0x8d3782,0xce4256,0xffb134,0x6d62b5,0x37a5bb][v%6],
    pants=hero?0x1c2541:cop?0x1a2340:rival?0x212133:[0xefc08a,0x242640,0x3b517d,0x1b2438,0x162d43,0xb3d3d5][v%6];
  const colors=new Map(), tone=(color,amount=1)=>{
    if(!colors.has(color)) colors.set(color,new T.Color(color));
    const a=colors.get(color);return [a.r*amount,a.g*amount,a.b*amount]
  };
  const p=[],col=[],uv=[],indices=[],weights=[],joints=[],bones=[],eyes=[];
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
    let prev=-1;const m=detail?6:4;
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
  const backPatch=(o,a)=>{
    if(hero&&cos(a)>.2&&o.y>1.066&&o.y<1.478){
      o.u=clamp(.5+o.x/.39,.017,.983);o.v=clamp((o.y-1.075)/.391,.017,.983)
    }
  };
  // Clothing folds and a central contrast placket.
  if(woman){
    const dressWeight=(y,x)=>y<.946?[hip,x<0?sides[0].thigh:sides[1].thigh,clamp((.961-y)*7.25)]:spine(y);
    loft(dressWeight,jacket,[
      [.704,.181,.134,0,.006,jacket,.69],[.717,.182,.134,0,.006],
      [.812,.184,.142,0,.01],[.91,.189,.146,0,.012],[.998,.176,.132],
      [1.08,.145,.11],[1.112,.139,.108],[1.125,.145,.111],[1.147,.137,.107],
      [1.236,.142,.12,0,-.004],[1.31,.16,.15,0,-.018],[1.36,.17,.153,0,-.019],
      [1.398,.166,.136,0,-.012],[1.424,.166,.102],[1.44,.147,.091],
      [1.455,.106,.08],[1.47,.064,.065]
    ],n,(o,a,i)=>{
      if(i<4){
        const amt=[1,1,.92,.46][i];
        // Fitted hem follows each thigh with a gently rounded rectangular profile.
        o.x=mix(o.x,.197*Math.sign(sin(a))*pow(abs(sin(a)),.62),amt);
        o.z=mix(o.z,.132*Math.sign(cos(a))*pow(abs(cos(a)),.69),amt);
        if(i<2&&host)o.y+=pow(max(0,sin(a+.28)),12)*.062;
      }
      if(i>=11){
        const shoulder=abs(sin(a));
        const edge=host?1.36+.095*sin(a):1.367+.048*pow(shoulder,3);
        if(o.y>edge)o.c=skin;
      }
      if(host) o.shade*=.86+.22*pow(cos(a-.85),8)
    });
    if(host){
      loft(chest,gold,[[1.108,.145,.113],[1.116,.145,.113]],n);
      rod(chest,gold,.003,[-.075,1.469,-.069],[0,1.416,-.13],[.075,1.469,-.069]);
      oval(chest,0x03b4ae,0,1.414,-.132,.011,.018,.006,0,7)
    }
  }else{
    loft(hip,pants,[[.848,.097,.082,0,.01],[.873,.153,.119,0,.009],[.931,.183,.138,0,.009],[.996,.172,.125],[1.049,.162,.112]],n);
    loft(hip,0x221c30,[[.993,.18,.133],[1.029,.175,.13]],n);
    oval(hip,gold,0,1.011,-.131,.036,.02,.005,0,8);
    const trim=hero?navy:rival?0x701635:jacket;
    loft(spine,jacket,[
      [1.02,.174,.131,0,.001,trim,.75],[1.047,.179,.138,0,.004,trim],[1.053,.183,.14,0,.003,hero?teal:trim],
      [1.063,.188,.142],[1.087,.196,.149],[1.117,.189,.147,0,.004],[1.133,.197,.151,0,.004],
      [1.179,.187,.138],[1.252,.201,.144],[1.349,.221,.154,0,-.007],[1.413,.229,.147],
      [1.445,.22,.131,0,.004],[1.473,.184,.111,0,.01],[1.488,.12,.094],[1.5,.088,.085]
    ],detail?32:n,(o,a,i)=>{
      backPatch(o,a);
      if(cos(a)<-.68&&abs(sin(a))<(hero?.252+.135*clamp((o.y-1.24)*4):.16)){
        o.c=cop?navy:rival?0x6b243c:hero?0x132039:ivory;
      }
      if(i===4||i===6)o.y+=.014*sin(2*a+i);
    });
    if(hero){
      for(let s of [-1,1]){
        rod(chest,teal,.006,[s*.066,1.47,-.08],[s*.093,1.407,-.137],[s*.070,1.373,-.151],[s*.055,1.257,-.14]);
        rod(chest,0xe3af6a,.0035,[s*.061,1.448,-.122],[s*.019,1.387,-.164],[0,1.385,-.165]);
        rod(chest,teal,.005,[s*.168,1.469,.062],[s*.104,1.463,.111],[s*.04,1.463,.12]);
        rod(chest,pink,.004,[s*.17,1.46,.07],[s*.107,1.455,.115],[s*.032,1.454,.125]);
      }
      oval(chest,pink,.136,1.36,-.132,.026,.026,.006,-.1,10);
      loft(chest,teal,[[1.471,.102,.087,0,.013],[1.485,.105,.091,0,.013],[1.497,.102,.091,0,.013,navy],[1.518,.096,.089,0,.011,navy]],18)
    }
    if(cop)oval(chest,gold,.113,1.385,-.138,.029,.034,.009,0,8)
  }
  // Head, jaw, neck and sideburns.
  loft(chest,skin,[[1.433,.087,.076,0,0,skin,.72],[1.502,.067,.067,0,0,skin,.74],[1.574,.062,.065,0,-.004,skin,.71],[1.646,.072,.073,0,-.005,skin,.75]],k);
  const face=[ [1.567,.026,.035,0,-.066,skin,.76],[1.578,.049,.061,0,-.049,skin,.84],
      [1.604,.078,.093,0,-.023,skin,.87],[1.652,.093,.113,0,-.012],
      [1.696,.1,.126,0,-.003],[1.723,.101,.126,0,0],[1.748,.104,.133,0,-.001],
      [1.791,.101,.125,0,.005],[1.834,.088,.108,0,.01],[1.859,.054,.066,0,.012],[1.873,.002,.002]];
  loft(head,skin,face,n,(o,a,j)=>{
    if(cos(a)<-.1)o.z-=.059*(1+cos(a))*abs(cos(a));
    if(woman)o.x*=.927;
    if(j<3&&!woman)o.shade*=.70+.1*j;
  });
  for(const s of [-1,1]){
    const sx=s*(woman?.091:.102);
    oval(head,skin,sx,1.68,.003,.018,.038,.024,-.1*s,7);
    if(woman){
      oval(head,gold,sx*1.07,1.651,-.014,.012,.015,.011,0,7);
      if(host)oval(head,0xffc256,sx*1.08,1.614,-.014,.009,.027,.01,0,7);
    }
    if((!hero||kind==='lead')&&!rival){
      const start=p.length/3;
      oval(head,0xfff2db,s*.041,1.707,-.124,.021,.009,.007,.12*s,8);
      oval(head,navy,s*.039,1.707,-.131,.0073,.009,.0025,0,6);
      if(detail)eyes.push([start,p.length/3]);
      rod(head,hair,.004,[s*.016,1.735,-.134],[s*.046,1.741,-.125],[s*.07,1.732,-.109,.002]);
      if(woman||kind==='lead')rod(head,hair,.0028,[s*.018,1.709,-.132],[s*.045,1.716,-.131],[s*.07,1.718,-.117,.001]);
    }else{
      const x=s*.05;
      oval(head,0xd7993f,x,1.708,-.131,.05,.036,.014,s*.094,12);
      oval(head,0x10223e,x,1.708,-.135,.048,.034,.014,s*.094,12);
      rod(head,0x588caf,.002,[s*.022,1.722,-.147],[s*.055,1.733,-.144],[s*.077,1.729,-.142,.0001]);
      rod(head,gold,.005,[0,1.717,-.142],[s*.021,1.718,-.142]);
      rod(head,navy,.006,[s*.09,1.718,-.131],[s*.107,1.714,-.079],[s*.107,1.702,.015])
    }
  }
  loft(head,skin,[[1.652,.007,.007,0,-.133,skin,.78],[1.66,.02,.016,0,-.138],[1.671,.013,.022,0,-.137],[1.719,.009,.008,0,-.128]],8);
  const lip=woman?0xb01733:0x834435;
  oval(head,lip,0,1.625,-.121,.029,woman?.009:.004,.006,0,9);
  if(detail)rod(head,lip,.002,[-.032,1.63,-.119],[0,1.625,-.129],[.029,1.629,-.119]);
  loft(head,hair,[[1.702,.103,.13,0,.012],[1.758,.113,.145,0,.012],[1.814,.114,.143,0,.013],[1.854,.093,.121,0,.006],[1.882,.055,.077,0,.003],[1.89,.005,.005]],n,(o,a,i)=>{
    if(i===0){
      o.y+=-.051*cos(a)+.038*max(0,-cos(a))**2-.007*sin(4*a);
      if(cos(a)>0){o.z-=.033*cos(a)**2;o.x*=1-.058*cos(a)}
    }
    if(i===1)o.y+=.037*max(0,-cos(a));
    if(woman)o.x*=1.08;
  });
  if(woman){
    for(let s of [-1,1]){
      oval(head,hair,s*.096,1.752,-.013,.042,.107,.116,.15*s,k);
      oval(head,hair,s*.073,1.81,-.077,.054,.089,.077,s*.53,k);
    }
    if(host||v%2){
      oval(head,hair,-.032,1.837,.129,.108,.092,.096,-.32,k);
      oval(head,hair,-.041,1.848,-.108,.093,.057,.065,-.30,k);
      oval(head,hair,.115,1.703,-.06,.025,.124,.029,.03,k);
      if(host){
        rod(head,gold,.005,[-.105,1.851,.091],[-.078,1.897,.079],[0,1.914,.078],[.06,1.89,.095]);
        for(let j=0;j<4;j++)oval(head,gold,-.082+j*.037,1.898+.015*sin(j*.96),.075,.008,.009,.01,0,6)
      }
    }else oval(head,hair,0,1.628,.101,.136,.199,.078,0,k)
  }else if(cop){
    oval(head,navy,0,1.854,0,.13,.06,.157,0,k);
    oval(head,0x151728,0,1.789,-.092,.123,.016,.11,0,k);
    oval(head,gold,0,1.846,-.155,.02,.023,.006,0,6);
  }else if(hero||v%2){
    oval(head,hair,.018,1.846,-.104,.106,.053,.07,.17,k);
    oval(head,hair,-.03,1.859,-.072,.098,.051,.087,.22,k);
    if(kind==='hero')for(let j=-2;j<=2;j++){
      const x=j*.025;
      rod(head,0x3c2834,.004,[x-.016,1.879,-.149,.001],[x-.015,1.901,-.091],[x+.012,1.893,-.036],[x+.033,1.877,.06,.001])
    }
  }
  for(const {s,shoulder,elbow,thigh,shin,foot} of sides){
    const sx=s*(woman?.179:.213),ex=s*(woman?.216:.258),wx=s*(woman?.229:.26);
    const arm=y=>[elbow,shoulder,smooth((y-1.04)/.158)];
    const sleeve=woman?skin:jacket;
    const arms=[
      [.832,.038,.039,wx,-.041,skin],[.876,.04,.041,wx,-.037,skin],
      [.943,.048,.05,wx,-.029,skin],[1.021,.057,.059,ex,-.02,skin],
      [1.094,.055,.059,ex,-.007,skin],[1.133,.055,.056,ex,-.006,sleeve],
      [1.192,.064,.066,ex*.986,-.006],[1.275,.072,.077,ex*.96,-.002],
      [1.346,.073,.081,mix(sx,ex,.53)],[1.414,.078,.091,sx],
      [1.462,.065,.073,sx*.95],[1.492,.034,.045,sx*.877],[1.496,.005,.01,sx*.87]
    ];
    if(hero||rival){
      for(const row of arms){
        row[5]=jacket;row[1]*=1.18;row[2]*=1.17;
      }
      arms.splice(0,2,[.824,.041,.041,wx,-.041,skin],[.842,.045,.047,wx,-.04,navy],[.868,.047,.047,wx,-.04,hero?teal:navy],[.88,.054,.057,wx,-.038,navy],[.89,.066,.067,wx,-.036],[.91,.062,.063,wx,-.034]);
      arms.splice(7,0,[.964,.066,.067,wx,-.028],[.981,.064,.062,wx,-.026])
    }
    if(woman)for(const row of arms){row[1]*=.76;row[2]*=.81;if(row[0]>1.414)row[0]=1.414+.72*(row[0]-1.414)}
    arms.unshift([.819,.021,.022,wx,-.042,sleeve])
    loft(arm,sleeve,arms,k,(o,a,j)=>{
      if(hero&&o.y>1.31&&o.y<1.42&&s*sin(a)>.64)o.c=o.y>1.39?teal:pink;
      if(!woman&&o.y>1.17&&o.y<1.21)o.shade=.76;
      if(hero&&j===6)o.y+=.011*cos(a)
    });
    if(detail){
      loft(elbow,s===1?gold:navy,[[.814,.043,.043,wx,-.043],[.835,.043,.043,wx,-.043]],k);
      if(s===-1)oval(elbow,gold,wx+s*.042,.825,-.044,.008,.022,.022,0,8)
    }
    const hs=woman?.84:1;
    loft(elbow,skin,[[.682,.006,.012,wx,-.073],[.692,.023*hs,.037*hs,wx,-.067],[.724,.029*hs,.046*hs,wx,-.065],[.765,.03*hs,.052*hs,wx,-.059],[.81,.032*hs,.041*hs,wx,-.05],[.85,.036*hs,.035*hs,wx,-.039]],k);
    oval(elbow,skin,wx-s*.013,.765,-.099,.021*hs,.039*hs,.023*hs,-s*.21,8);
    if(detail)for(let j=0;j<4;j++)oval(elbow,skin,wx-.009*s,.705+abs(1.5-j)*.006,-.096+j*.02,.021*hs,.034,.013,.18*s,6);
    const leg=y=>y<.31?[foot,shin,smooth((y-.083)/.071)]:[shin,thigh,smooth((y-.438)/.165)];
    const tx=s*.097,lx=s*.106;
    const legs=[[.095,.047,.048,lx,.005],[.152,.049,.049,lx,.006],[.208,.052,.053,lx,.006],
      [.323,.062,.069,lx,.017],[.398,.068,.073,lx,.012],[.47,.06,.069,lx,-.007],[.521,.064,.074,lx,-.019],
      [.564,.067,.076,lx,-.016],[.636,.076,.09,lx,-.013],[.737,.087,.109,tx,-.008],
      [.86,.093,.118,tx,.001],[.928,.088,.107,tx],[.985,.063,.091,tx]];
    if(!woman){
      legs.splice(2,0,[.176,.062,.069,lx,.005],[.186,.063,.067,lx,.005],[.201,.057,.061,lx]);
      legs.splice(10,0,[.542,.069,.074,lx,-.016]);
      for(const row of legs){row[1]*=1.07;row[2]*=1.07}
    }else{
      for(const row of legs){row[1]*=.87;row[2]*=.90}
    }
    loft(leg,woman?skin:pants,legs,k,(o,a,j)=>{
      if(hero&&(j===4||j===10))o.y+=.013*sin(a);
      if(woman&&o.y>.73){
        o.shade=.81;
        o.x=tx+(o.x-tx)*.86;
        o.z*=.86;
        if(o.y>.76)o.c=jacket
      }
    });
    if(hero){
      rod(thigh,0x49526a,.002,[tx-.058,.909,.105],[tx-.048,.845,.117],[tx,.823,.125],[tx+.048,.845,.116],[tx+.054,.91,.102])
    }
    if(woman){
      const shoe=host?0x9a0b26:navy;
      loft(foot,shoe,[[.009,.023,.061,lx,-.122],[.017,.051,.085,lx,-.118],[.041,.052,.096,lx,-.104],[.066,.038,.071,lx,-.097],[.071,.002,.007,lx,-.078]],k);
      rod(foot,shoe,.04,[lx,.041,-.12],[lx,.059,-.066],[lx,.09,.017],[lx,.103,.045,.028]);
      rod(foot,shoe,.012,[lx,.008,.044],[lx,.089,.044,.021]);
      loft(foot,shoe,[[.108,.046,.049,lx,.005],[.122,.046,.049,lx,.005]],k)
    }else{
      const shoe=hero?ivory:cop||rival?0x181626:0xe1d7ca;
      loft(foot,shoe,[[.005,.001,.001,lx,-.07,navy],[.005,.052,.127,lx,-.07,navy],[.011,.065,.142,lx,-.07,navy],[.029,.066,.142,lx,-.07,hero?teal:navy],[.042,.068,.143,lx,-.07],[.075,.067,.137,lx,-.069],[.093,.063,.101,lx,-.039],[.131,.061,.078,lx,-.012],[.16,.056,.067,lx,-.01],[.17,.055,.064,lx,-.01,hero?teal:navy]],k);
      if(hero){
        oval(foot,pink,lx,.084,.067,.029,.021,.004,0,7);
        for(let j=0;j<3;j++)rod(foot,0x5b6675,.004,[lx-.034,.092+j*.014,-.134+j*.014],[lx+.034,.092+j*.014,-.134+j*.014])
      }
    }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(p,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setAttribute('color',new T.Float32BufferAttribute(col,3));
  geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4));
  geometry.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
  geometry.setIndex(indices);geometry.computeVertexNormals();geometry.userData.eyes=eyes;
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
  let last=-1,phase=v*.148,pace=0;
  function update(timeSeconds,speedMetersPerSecond=0,mode='walk',action=0){
    const dt=last<0?.016:clamp(timeSeconds-last,0,.12);last=timeSeconds;
    const speed=woman?min(3.1,abs(speedMetersPerSecond)):abs(speedMetersPerSecond);
    pace+= (speed-pace)*(1-Math.exp(-dt*17));
    const walk=clamp(pace/1.12),run=smooth((pace-2.1)/3.25),dance=mode==='dance',fight=mode==='fight',
      idle=timeSeconds*2.36+v*1.13,beat=timeSeconds*5.2+v*.52, hit=fight?sin(PI*clamp(action))**.65:0;
    phase=(phase+dt*min(2.37,pace/(1.36+.235*pace)))%1;
    const gait=tau*phase, pulse=cos(gait*2), swing=cos(gait)*walk;
    const rest=.006*sin(idle), sway=.018*sin(gait)*walk;
    hip.position.set(dance?.085*sin(beat):sway,
      dance?.877+.035*cos(beat*2):.946+rest*(1-walk)-walk*(.045+.023*pulse+.023*run)-.061*(fight?1:0)*(1-walk),
      dance?.016*cos(beat*2):0);
    hip.rotation.set(0,dance?.34*sin(beat+.8):.115*swing-(fight?.36:0)+.19*hit,
      dance?.117*sin(beat):.014*sin(idle*.77)*(1-walk));
    chest.rotation.set(dance?.055*cos(2*beat)-.087:-.061*walk-.19*run-.08*hit-.01*cos(idle),
      dance?-.5*sin(beat+.35) :-.24*swing+.52*hit,
      dance?-.213*sin(beat-.44):.021*sin(gait)*walk);
    head.rotation.set(dance?.09*sin(beat*2):.022+.12*run+.016*sin(idle),
      dance?.26*cos(beat):.11*swing+.15*sin(idle*.45)*(1-walk)-.56*hit+(fight?.36:0),
      dance?.086*cos(beat):-.018*sin(idle*.71));
    for(const {s,thigh,shin,foot,shoulder,elbow} of sides){
      const t=(phase+(s===1?0:.5))%1,stance=.514-.177*run;
      const end=t<stance, q=end?t/stance:(t-stance)/(1-stance);
      const lift=end?0:sin(PI*q);
      const reach=(.302+.065*run)*walk;
      const z=end?mix(-reach,reach,q):reach*cos(PI*q)+.16*run*sin(tau*q);
      const dy=hip.position.y-.099-walk*lift*(.122+.160*run)
        -(dance?.06*max(0,s*sin(beat)):0);
      const l1=.422,l2=.428,dist=clamp(sqrt(dy*dy+z*z),.25,l1+l2-.0001);
      const thighA=atan2(-z,dy)+acos(clamp((l1*l1+dist*dist-l2*l2)/(2*l1*dist),-1,1));
      const kneeA=-acos(clamp((dist*dist-l1*l1-l2*l2)/(2*l1*l2),-1,1));
      bones[thigh].rotation.set(thighA-.043+(fight?s*.134*(1-walk):0),-s*.056,
        s*(dance?.17+.072*s*sin(beat):.025+.025*walk+(fight?.14:0)));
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
        shoulderA=.28+.45*sin(beat+s*.5);elbowA=1.15+.51*cos(beat+s);
        out=.95+.66*sin(beat*.5+s)+.52*sin(beat*.25+s);twist=s*.57*sin(beat)
      }
      bones[shoulder].rotation.set(shoulderA,twist,s*out,'ZXY');
      bones[elbow].rotation.set(elbowA,0,fight?-s*.46:-s*.06);
    }
    if(woman&&!dance)hip.rotation.z+=.034*sin(gait)*walk;
  }
  person.userData.update=update;
  person.userData.release=()=>body.skeleton.dispose();
  update(0,0);last=-1;
  return person
}
