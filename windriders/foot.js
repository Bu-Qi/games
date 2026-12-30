import * as T from './three.js';

// One baked mesh for every independently moving part. All soldiers of a given
// class share vertex data, materials and skeleton proportions.
const patterns = [], finish = new T.MeshPhongMaterial({vertexColors:true, specular:0x35302d, shininess:23, side:T.DoubleSide});
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), up=V(0,1,0), down=V(0,-1,0), front=V(0,0,-1);
const steel=0x334457, dark=0x182336, edge=0x708296, brass=0xe3ac56, gold=0xffda87, jade=0x087876, cloth=0x084d57, bright=0x22c8ad, leather=0x492b25, hide=0x271c22, skin=0xc88354, hair=0x22171e;
const {sin,cos,PI,max,min,abs}=Math;
function build(kind){
  const sword=kind===0, spear=kind===1, bow=kind===2;
  let pos=[],rgb=[], root=new T.Group();
  const face=(a,b,c,t,k=1)=>{
    const col=new T.Color(t).multiplyScalar(k);
    for(const p of [a,b,c]){pos.push(p.x,p.y,p.z); rgb.push(col.r,col.g,col.b)}
  };
  // Rings are [height,width radius,depth radius,z offset,x offset]
  function lathe(x,y,z,rows,n=8,q=null){
    let prev;
    for(const [h,w,d=w,dz=0,dx=0,col] of rows){
      let ring=[];
      for(let i=0;i<n;i++){
        const a=(i+.5)*2*PI/n,b=V(dx+w*cos(a),h,dz+d*sin(a));
        if(q)b.applyQuaternion(q);
        b.x+=x;b.y+=y;b.z+=z;ring.push(b);
      }
      if(prev){
        for(let i=0;i<n;i++){
          let j=(i+1)%n,k=1-.065*(i%3);
          let c=col||material;
          if(prev.w>0) face(prev[i],ring[i],prev[j],c,k);
          if(w>0) face(prev[j],ring[i],ring[j],c,k);
        }
      }
      ring.w=w;prev=ring;
    }
  }
  let material;
  function shell(t,x,y,z,rows,n,q){material=t;lathe(x,y,z,rows,n,q)}
  const band=(t,x,y,z,w,d,h,n=8)=>shell(t,x,y,z,[[0,0],[0,w,d],[h,w,d],[h,0]],n);
  function rod(t,a,b,r,s=r,n=6){
    let v=V(...b).sub(V(...a)),l=v.length();
    const q=new T.Quaternion().setFromUnitVectors(up,v.normalize());
    shell(t,...a,[[0,0],[0,r],[l,s],[l,0]],n,q);
  }
  function part(name,parent=root,x=0,y=0,z=0){
    let geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    geo.computeVertexNormals(); pos=[];rgb=[];
    const obj=new T.Mesh(geo,finish);
    obj.name=name;obj.position.set(x,y,z);parent.add(obj);
    return obj;
  }
  // Lamellar skirt, coloured split sash and contrasting leather belt
  shell(cloth,0,0,0,[[-.32,0],[-.32,.269,.192],[-.04,.182,.13],[.04,.167,.13]],10);
  for(let i=0;i<3;i++){
    const w=.254-i*.023,d=.188-i*.016;
    shell(i%2?steel:dark,0,-.269+i*.068,0,[[0,w,d],[.013,w,d,0,0,i?edge:brass],[.079,w-.016,d-.012]],10);
  }
  for(let s of [-1,1]){
    let z=-.183;
    face(V(.1*s,0,-.146),V(.079*s,-.33,z-.02),V(0,-.275,z-.02),jade);
    face(V(.1*s,0,-.146),V(0,-.275,z-.02),V(0,0,-.146),cloth);
    rod(brass,[.092*s,-.09,-.165],[.079*s,-.33,-.205],.005,.005,4);
  }
  band(hide,0,-.05,0,.199,.147,.081,10);
  band(brass,0,-.035,-.145,.055,.015,.049,4);
  band(leather,0,-.027,-.155,.036,.013,.035,4);
  // Pouch and hanging waist cords.
  band(leather,.18,-.113,.065,.066,.059,.094,6);
  band(hide,.18,-.069,.065,.071,.063,.052,6);
  rod(brass,[.22,-.065,.089],[.246,-.065,.107],.014,.011,5);
  for(let s of [-1,1]){
    rod(jade,[s*.069,-.019,-.138],[s*.17,-.105,-.114],.01,.011,5);
    rod(brass,[s*.169,-.106,-.118],[s*.175,-.122,-.124],.015,.015,5);
    rod(bright,[s*.175,-.121,-.124],[s*.202,-.219,-.122],.011,.019,5);
  }
  part('skirt');
  // Cuirass with banded plates and central boss.
  shell(cloth,0,0,0,[[-.025,.17,.119],[.31,.211,.134],[.395,.168,.111],[.426,.08,.087]]);
  for(let i=0;i<4;i++){
    const w=.195+i*.008, d=.14+i*.005;
    shell(i%2?steel:dark,0,.025+i*.069,0,[[0,w,d],[.012,w,d,0,0,i===0?brass:edge],[.077,w-.002,d]],10);
    for(let s of [-1,1]){
      rod(brass,[s*.113,.05+i*.069,-.112],[s*.113,.05+i*.069,-.138],.01,.009,4);
      for(let j=0;j<3;j++){
        let x=(j===2?.158:j*.078)*s;
        if(!j&&s<0 || !j && i>1)continue;
        const z=-d*Math.sqrt(1-(x/w)**2);
        rod(dark,[x,.04+i*.069,z-.004],[x,.079+i*.069,z-.002],.004,.004,4);
      }
    }
  }
  shell(steel,0,.288,0,[[0,.225,.163],[.014,.225,.163,0,0,brass],[.094,.218,.145],[.132,.114,.109]],10);
  rod(brass,[0,.275,-.137],[0,.275,-.168],.072,.063,10);
  rod(jade,[0,.275,-.166],[0,.275,-.187],.054,.022,8);
  rod(gold,[0,.275,-.185],[0,.275,-.195],.024,.013,4);
  band(jade,0,.38,0,.146,.136,.044,10);
  band(bright,0,.415,0,.137,.131,.017,10);
  band(hide,0,.43,0,.089,.081,.095);
  if(spear){
    // Rear scarf that makes spearmen easier to recognise from the flanks.
    const a=V(-.137,.415,.17), b=V(.104,.417,.17), c=V(-.216,-.05,.234),d=V(.061,.068,.219);
    face(a,b,c,cloth);face(b,d,c,jade);
    rod(jade,[-.08,.409,.084],[-.081,.408,.169],.027,.025,5);
    rod(brass,a.toArray(),c.toArray(),.006,.005,4);
    rod(brass,c.toArray(),d.toArray(),.006,.005,4);
    rod(bright,[.006,.394,.184],[-.117,.069,.23],.012,.016,4);
  }
  if(bow){
    rod(leather,[-.154,.03,.175],[.196,.53,.175],.06,.084,8);
    rod(brass,[.177,.502,.175],[.196,.53,.175],.089,.089,8);
    for(let i=0;i<4;i++){
      let x=.119+i*.034, y=.602+(i%2)*.051;
      rod(hide,[x,.491,.177],[x+.098+i*.022,y+.065,.177],.006,.006,4);
      rod(i%2?bright:0xf0e2bb,[x+.067+i*.013,y,.177],[x+.098+i*.022,y+.065,.177],.012,.021,4);
    }
  }
  let torso=part('body');
  // Helmet with gold rim, overlapping cheek guards and a silk plume
  shell(skin,0,0,0,[[-.11,0,0,-.044],[-.094,.065,.082,-.03],[-.048,.094,.112,-.019],[.067,.106,.118],[.094,.08,.089]]);
  shell(hair,0,0,0,[[-.112,0,0,-.090],[-.08,.076,.087,-.037],[-.057,.077,.098,-.044]]);
  shell(skin,0,0,0,[[-.036,.024,.023,-.123],[-.023,.021,.03,-.13],[.019,.009,.01,-.126]],5);
  for(let s of [-1,1]){
    rod(hair,[s*.014,.013,-.136],[s*.077,.027,-.106],.011,.013,4);
    rod(0x130e14,[s*.023,-.001,-.126],[s*.058,.002,-.119],.005,.006,4);
    shell(steel,.093*s,0,0,[[-.106,.019,.07,.001],[-.068,.031,.105],[.06,.029,.111]],6);
    rod(brass,[s*.085,-.105,-.06],[s*.099,.036,-.105],.007,.009,4);
  }
  if(bow) shell(cloth,0,0,0,[[-.126,.098,.097,-.014],[-.058,.106,.116,-.04],[-.023,.101,.112,-.033]],8);
  shell(dark,0,0,.058,[[-.111,.134,.095],[-.1,.131,.094,0,0,brass],[.058,.118,.089]],8);
  shell(steel,0,0,0,[[.024,0],[.026,bow?.18:.136,bow?.21:.156],[.04,bow?.18:.136,bow?.21:.156,0,0,brass],[.062,.125,.139],[.127,.096,.108],[.17,.039,.039],[.183,.026,.026,0,0,brass]],12);
  for(let s of [-1,1]){
    rod(edge,[s*.085,.048,-.106],[s*.056,.136,-.068],.009,.007,4);
    rod(brass,[s*.108,-.07,-.044],[s*.121,-.07,-.044],.012,.012,5);
    rod(brass,[s*.108,-.035,-.044],[s*.121,-.035,-.044],.012,.012,5);
  }
  rod(brass,[0,.042,-.152],[0,.155,-.077],.018,.012,5);
  rod(gold,[0,.042,-.152],[0,.012,-.154],.023,.004,4);
  band(brass,0,.165,0,.033,.033,.042);
  const head=part('head',torso,0,.558,-.02);
  shell(bright,0,0,0,[[0,.017],[.047,.034,.056,.03],[.066,.035,.077,.087],[.064,0,0,.198]],6);
  rod(jade,[0,.055,.092],[0,.001,.208],.046,.029);
  rod(jade,[0,.001,.208],[.008,-.107,.238],.032,.004);
  part('crest',head,0,.201,0);
  for(let s of [-1,1]){
    shell(cloth,0,0,0,[[-.424,.077],[-.26,.101],[-.103,.106],[.028,.088]],7);
    const thigh=part('thigh'+s,root,s*.109,-.072,0);
    shell(hide,0,0,0,[[-.414,0,0,-.043],[-.414,.084,.143,-.052],[-.392,.084,.143,-.052,0,leather],[-.353,.082,.137,-.05],[-.32,.065,.071],[-.26,.066,.066],[-.106,.09,.098],[0,.075,.082]],8);
    shell(steel,0,0,0,[[-.28,.068,.066],[-.266,.068,.066,0,0,brass],[-.109,.089,.101],[-.09,.091,.101,0,0,edge],[-.07,.086,.098]],7);
    rod(dark,[0,-.012,-.017],[0,-.012,-.089],.093,.061,7);
    rod(brass,[0,-.012,-.086],[0,-.012,-.099],.047,.024,6);
    part('shin'+s,thigh,0,-.399,0);
    shell(cloth,0,0,0,[[-.329,.059],[-.23,.089],[-.093,.079],[.026,.071]],7);
    shell(bow&&s===1?leather:steel,0,0,0,[[-.17,.091,.096],[-.154,.091,.096,0,0,brass],[-.086,.096,.106],[-.082,.103,.107,0,0,edge],[-.068,.102,.107,0,0,brass],[.014,.09,.096],[.066,.047,.056],[.081,0]],8);
    const arm=part('upper'+s,torso,.215*s,.36,0);
    shell(leather,0,0,0,[[-.364,0],[-.342,.042],[-.279,.056],[-.247,.046],[-.06,.068],[.023,.062],[.037,0]],7);
    shell(steel,0,0,0,[[-.246,.051],[-.224,.054,.054,0,0,brass],[-.115,.067],[-.092,.07,.07,0,0,brass],[-.061,.071]],7);
    for(let j=0;j<3;j++){
      const y=-.29-j*.019;
      rod(0x653e2a,[-.022,y,-.028],[.028,y,-.028],.019,.018,5);
    }
    part('lower'+s,arm,0,-.315,0);
  }
  if(sword){
    // Raised round shield, four spokes and a central boss
    rod(hide,[0,0,.055],[0,0,-.015],.321,.328,20);
    rod(brass,[0,0,-.014],[0,0,-.04],.332,.325,20);
    rod(steel,[0,0,-.038],[0,0,-.096],.293,.127,20);
    for(let i=0;i<8;i++){
      const a=i*PI/4;
      let p=[.29*cos(a),.29*sin(a),-.042];
      rod(i%2?edge:brass,p,[.074*cos(a),.074*sin(a),-.109],.009,.034,4);
      p[0]*=1.06;p[1]*=1.06;
      rod(gold,p,[p[0],p[1],-.056],.014,.007,5)
    }
    rod(brass,[0,0,-.095],[0,0,-.116],.123,.114,12);
    rod(jade,[0,0,-.113],[0,0,-.166],.099,.064,10);
    rod(gold,[0,0,-.165],[0,0,-.192],.06,.017,8);
    part('left',torso);
    rod(hide,[0,-.162,0],[0,.13,0],.021,.021);
    rod(brass,[0,-.17,0],[0,-.128,0],.036,.026);
    rod(brass,[-.095,.137,0],[.095,.137,0],.027,.027,6);
    shell(0xd3e5ec,0,0,0,[[.136,.047,.019],[.22,.052,.018],[.678,.059,.018,0,.032],[.854,.053,.014,0,.061],[.959,0,0,0,.102]],4);
    rod(0x7f9bb1,[0,.138,0],[.041,.819,0],.009,.005,4);
    part('right',torso);
  }else if(spear){
    rod(leather,[0,0,.68],[0,0,-1.525],.019,.017,8);
    for(const z of [.68,.19,-.36,-.43,-1.31,-1.465])rod(brass,[0,0,z],[0,0,z-.05],.022,.022);
    rod(bright,[0,0,-1.49],[0,-.028,-1.33],.029,.062);
    rod(jade,[0,-.028,-1.34],[0,-.069,-1.16],.061,.018);
    rod(brass,[0,0,-1.49],[0,0,-1.578],.032,.026);
    rod(edge,[0,0,-1.57],[0,0,-1.666],.026,.065,4);
    rod(0xd0e3ed,[0,0,-1.666],[0,0,-1.95],.065,.001,4);
    part('right',torso);
  }else{
    for(let s of [-1,1]){
      rod(hide,[0,0,0],[0,s*.18,0],.02,.02);
      rod(brass,[0,s*.11,0],[0,s*.158,0],.026,.026);
      rod(leather,[0,s*.159,0],[0,s*.4,.083],.021,.017);
      rod(leather,[0,s*.4,.083],[0,s*.531,.192],.017,.015);
      rod(brass,[0,s*.531,.192],[0,s*.583,.209],.016,.014);
      rod(hide,[0,s*.583,.209],[0,s*.7,.145],.015,.008);
    }
    part('left',torso);
    rod(hide,[0,0,0],[0,0,-.782],.008,.008,5);
    rod(edge,[0,0,-.779],[0,0,-.902],.024,.001,4);
    part('right',torso);
  }
  return root;
}

// Analytic two-link arm pose. The hands follow the weapon, even when a
// two-handed thrust transfers weight between the front and rear feet.
function reach(upper,lower,target,side,raising=0){
  const aim=target.clone().sub(upper.position);
  let dist=aim.length();aim.normalize();
  const bend=V(side*.57,raising-1,.66);
  bend.addScaledVector(aim,-bend.dot(aim)).normalize();
  const half=min(.315,dist/2), offset=Math.sqrt(max(0,.315*.315-half*half));
  bend.multiplyScalar(offset);
  const A=aim.clone().multiplyScalar(half).add(bend);
  const B=aim.clone().multiplyScalar(half).sub(bend);
  upper.quaternion.setFromUnitVectors(down,A.normalize());
  lower.quaternion.setFromUnitVectors(down,B.normalize()).premultiply(upper.quaternion.clone().invert());
}
function smooth(a,b,t){
  let f=max(0,min(1,(t-a)/(b-a)));return f*f*(3-2*f)
}
const cordMaterial = new T.LineBasicMaterial({color:0xffe5ad});
export function makeFoot(kind=0){
  if(!patterns[kind])patterns[kind]=build(kind);
  const root=patterns[kind].clone(), nodes={};
  root.scale.setScalar([1.09,1.115,1.075][kind]);
  root.traverse(x=>nodes[x.name]=x);
  const {body,head,crest,skirt,left,right}=nodes;
  let cord;
  if(kind===2){
    const line=new T.BufferGeometry();
    cord=new T.BufferAttribute(new Float32Array(9),3);
    line.setAttribute('position',cord);
    const wire=new T.Line(line,cordMaterial);
    wire.frustumCulled=false;body.add(wire);
  }
  function update(timeSeconds,stridePhaseRadians,speedMetersPerSecond,attackPhase=-1,hit=0){
    const t=timeSeconds, phase=stridePhaseRadians, a=attackPhase;
    let run=min(1,abs(speedMetersPerSecond)/3.35);
    const breath=sin(t*3.17), windup=smooth(.01,.29,a)-smooth(.27,.48,a);
    let strike=smooth(.288,.477,a)-smooth(.564,.97,a);
    const ready=windup+strike;
    let hipY=0;
    skirt.position.set(.019*run*cos(phase),hipY,0);
    skirt.rotation.set(.039*run,run*.166*cos(phase),-.057*hit);
    body.position.copy(skirt.position);
    body.rotation.set(-.073-.105*run+.37*hit-(kind===2?-.066:.102)*strike+.053*windup,
      (kind===0?.11:kind===1?-.5:-.22)*(1-.32*run)-run*.095*cos(phase)+
      (kind===2?-.814*ready:kind===1?.22*strike-.105*windup:.235*strike-.39*windup),
      .036*run*cos(phase)+.15*hit);
    head.rotation.set(-body.rotation.x*.6+.027*breath+.17*hit,-.88*body.rotation.y+.027*sin(1.84*t),-.62*body.rotation.z);
    crest.rotation.set(-.26*run+sin(phase*2)*run*.16-.024*breath,.147*sin(t*4+phase),-.056*cos(t*3));
    for(const s of [-1,1]){
      const thigh=nodes['thigh'+s], leg=nodes['shin'+s], cycle=phase+(s<0?PI:0);
      thigh.position.x=s*(.109+.018*(1-run));
      const lift=max(0,-sin(cycle))*run;
      const yaw=(.119+.095*strike)*s*(1-run);
      thigh.rotation.set(.173+.56*cos(cycle)*run+.47*lift-.103*s*(1-run)-s*.18*strike+.247*hit,yaw,s*(.107-.08*run));
      leg.rotation.x=-.256-1.13*lift+.071*cos(cycle)*run+.112*s*(1-run)+s*.074*strike-.52*hit;
      // Plant the lower boot, accounting for the heel/toe changeover.
      const h=thigh.rotation.x, boot=h+leg.rotation.x;
      hipY=max(hipY,.072+.399*cos(h)+.414*cos(boot)+max(.080*sin(boot),-.184*sin(boot)));
    }
    hipY+=.004*breath-.013+.009*run*cos(2*phase);
    skirt.position.y=body.position.y=hipY;
    nodes.thigh1.position.y=nodes['thigh-1'].position.y=hipY-.072;
    const l=V(),r=V();
    if(kind===0){
      const cut=smooth(.358,.635,a)-smooth(.653,.98,a);
      l.set(-.252-.17*ready,.163+.065*windup+.057*run*sin(phase),-.394+.174*strike);
      left.position.copy(l);left.position.z-=.067;
      left.rotation.set(.187,-.122+.38*ready,.084*sin(t));
      r.set(.389+.08*windup-.422*cut,.108+.423*windup+.451*strike-.198*cut+.087*run*sin(phase),-.249+.178*windup-.259*strike-.051*cut);
      right.position.copy(r);
      right.quaternion.setFromUnitVectors(up,V(.34+.344*windup-.934*cut+.328*strike,.74+.49*windup-.005*strike-.594*cut,-.485+.945*windup-.667*strike).normalize());
    }else if(kind===1){
      r.set(.267+.02*windup-.178*strike,.085+.129*strike+.036*run*sin(phase),.122+.162*windup-.482*strike);
      const axis=V(sin(body.rotation.y)-.134*(1-strike),.326+.018*windup+.197*strike+.029*sin(t*3.2),-cos(body.rotation.y)).normalize();
      right.position.copy(r);right.quaternion.setFromUnitVectors(front,axis);
      l.copy(r).addScaledVector(axis,.584-.313*strike);
    }else{
      const draw=smooth(.02,.357,a)-smooth(.468,.534,a);
      const raised=smooth(.017,.317,a)-smooth(.58,.97,a);
      l.set(-.353,.075+.033*run*sin(phase),-.33);
      // Bow and arrow share an aim axis even while the torso turns.
      const aim=V(sin(body.rotation.y),.061,-cos(body.rotation.y)).normalize();
      const forwardReach=V(.086,.522,-.104).applyQuaternion(body.quaternion.clone().invert()).addScaledVector(aim,.667);
      l.lerp(forwardReach,raised);
      left.position.copy(l);left.quaternion.setFromUnitVectors(front,aim);
      left.rotateZ(.305*(1-raised));
      r.copy(l).addScaledVector(aim,-.153-.524*draw);
      right.position.copy(r);right.quaternion.copy(left.quaternion);
      right.visible=a>.159&&a<.48;
      for(let i of [0,2]){
        const point=V(0,(i-1)*.7,.145).applyQuaternion(left.quaternion).add(l);
        cord.setXYZ(i,point.x,point.y,point.z)
      }
      cord.setXYZ(1,r.x,r.y,r.z);cord.needsUpdate=true;
      r.lerp(V(.192,.135,-.271),1-smooth(.05,.157,a)+smooth(.55,.927,a));
      if(a>.48)r.addScaledVector(aim,-.47*smooth(.48,.548,a)*(1-smooth(.55,.887,a)));
    }
    reach(nodes['upper-1'],nodes['lower-1'],l,-1);
    reach(nodes.upper1,nodes.lower1,r,1,kind===2?ready:.45*windup);
  }
  update(0,0,0);
  return {root,update};
}
