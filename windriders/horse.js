import * as THREE from './three.js';

// All parts in metres. Each rigid section is baked into one vertex-colour mesh.
// Geometry and materials are shared by horses in the same company.
const tau=Math.PI*2, {sin,cos,sqrt,atan2,acos,abs}=Math;
const saddles=new Map(), up=new THREE.Vector3(0,1,0), v=(...p)=>new THREE.Vector3(...p);
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const material=new THREE.MeshPhongMaterial({vertexColors:true,shininess:18,specular:0x171510,side:THREE.DoubleSide});

function forge(kind,fine){
  const [coat,shadow,light,hair,hair2,muzzle]=[
    [0xdad7ca,0x9e9e9a,0xf4efdd,0x544d45,0x8e8881,0x777577],
    [0x99502d,0x562821,0xbb7040,0x271713,0x49251a,0x361f1d],
    [0x503934,0x342425,0x674940,0x191621,0x30242b,0x281d1f],
    [0x282735,0x1a1922,0x484554,0x12121d,0x393342,0x201927]
  ][kind];
  const red=kind<2?0xac1f19:0x076472, crimson=kind<2?0x670b11:0x0c323e,
  gold=kind===2?0xbeb9a7:0xd89434, shine=kind===2?0xffffff:0xffdc83, hide=0x372220, trim=0x181721, hoof=0x252123;
  let points=[],tints=[],indices=[];
  const root=new THREE.Group();
  function vert(p,c,b){
    points.push(p.x,p.y,p.z);
    const tint=new THREE.Color(c);
    tints.push(tint.r*b,tint.g*b,tint.b*b);
    return points.length/3-1;
  }
  function finish(parent,name,x=0,y=0,z=0){
    const geom=new THREE.BufferGeometry();
    for(let i=0;i<points.length;i+=3){points[i]-=x;points[i+1]-=y;points[i+2]-=z}
    geom.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
    geom.setAttribute('color',new THREE.Float32BufferAttribute(tints,3));
    geom.setIndex(indices);geom.computeVertexNormals();
    const piece=new THREE.Mesh(geom,material);
    piece.position.set(x,y,z);piece.name=name;piece.castShadow=true;parent.add(piece);
    points=[];tints=[];indices=[];
    return piece;
  }
  // Sweep elliptical sections along a space curve, parallel transporting the basis.
  function sweep(sections,c,n=fine?12:6,base=v(1,0,0)){
    const keys=sections.map(s=>v(...s));
    for(let i=0;i<keys.length;i++){
      const dir=keys[Math.min(i+1,keys.length-1)].clone().sub(keys[Math.max(0,i-1)]).normalize();
      if(Math.abs(dir.dot(base))>.999)base=up.clone();
      if(Math.abs(dir.dot(base))>.999)base=v(0,0,1);
      const depth=dir.clone().cross(base).normalize();
      base=depth.clone().cross(dir);
      const [,,,width,radius=width,tone=c]=sections[i];
      const offset=points.length/3;
      for(let j=0;j<n;j++){
        const a=j*tau/n, d=base.clone().multiplyScalar(cos(a)).addScaledVector(depth,sin(a));
        const p=keys[i].clone().addScaledVector(base,width*cos(a)).addScaledVector(depth,radius*sin(a));
        const k=vert(p,tone,.9+d.y*.15),l=offset+(j+1)%n;
        if(i)indices.push(k-n,l-n,k,l-n,l,k);
      }
      if(!i||i===keys.length-1)for(let j=1;j<n-1;j++)indices.push(offset,offset+(i?j:j+1),offset+(i?j+1:j));
    }
  }
  function loft(keys,c=coat,n){
    let rings=keys;
    if(fine && c===coat && keys.length>4){
      rings=[];
      // C1-continuous interpolation keeps the profile smooth even in close-up.
      for(let i=1;i<keys.length;i++){
        const p=keys[i-1],q=keys[i],a=keys[Math.max(0,i-2)],b=keys[Math.min(i+1,keys.length-1)];
        rings.push(p);
        const mid=[];
        for(let k=0;k<4;k++)mid.push((9*(p[k]+q[k])-a[k]-b[k])/16);
        mid.push(p[4]??c);
        rings.push(mid);
      }
      rings.push(keys[keys.length-1]);
    }
    sweep(rings.map(row=>[0,...row]),c,n);
  }
  function bead(x,y,z,a,b,d,c,n=fine?8:5){
    const steps=n>5?6:4;
    sweep(Array.from({length:steps+1},(_,j)=>{
      const q=Math.PI*(j/steps-.5),f=Math.max(.002,cos(q));
      return [x,y,z+d*sin(q),a*f,b*f];
    }),c,n);
  }
  const cord=(curve,r,c,n=fine?5:3)=>sweep(curve.map(p=>[...p,r,r]),c,n);
  function cloth(arr,c){
    const start=points.length/3;
    for(let i=0;i<arr.length;i++){
      const [x,y,z,tone=c,k=1]=arr[i];
      vert(v(x,y,z),tone,k);
      if(i>=2)indices.push(start,start+i-1,start+i);
    }
  }
  // Rib cage, belly, broad hindquarters and withers.
  loft([[1.18,-.91,.05,.06,shadow],[1.2,-.86,.19,.22],[1.2,-.73,.282,.31],[1.2,-.54,.32,.365],[1.177,-.34,.329,.35],[1.16,-.08,.36,.322],[1.17,.17,.348,.31],[1.205,.37,.298,.259],[1.24,.53,.32,.279],[1.266,.72,.337,.293],[1.25,.89,.292,.245],[1.245,.994,.197,.166],[1.26,1.026,.07,.091,shadow]],coat,fine?20:10);
  // Shoulder blade and haunch blends.
  for(const s of [-1,1]){
    sweep([[.165*s,1.53,-.42,.03,.04],[.176*s,1.402,-.51,.098,.19],[.18*s,1.26,-.598,.132,.225],[.185*s,1.112,-.623,.123,.177],[.177*s,1.024,-.593,.097,.14],[.17*s,.99,-.581,.049,.08]],coat);
    sweep([[.126*s,1.517,.707,.045,.091],[.178*s,1.433,.725,.122,.2],[.184*s,1.284,.745,.159,.259],[.177*s,1.157,.732,.15,.234],[.181*s,1.073,.688,.118,.174],[.166*s,1.044,.653,.092,.121],[.166*s,1.022,.602,.05,.071]],coat);
  }
  // Wool blanket and a raised leather saddle.
  loft([[1.4,-.393,.22,.049],[1.331,-.334,.315,.218],[1.297,-.12,.354,.219],[1.305,.17,.345,.197],[1.33,.363,.301,.17],[1.4,.478,.265,.103]],crimson);
  loft([[1.51,-.309,.185,.055],[1.52,-.24,.258,.088],[1.499,-.14,.286,.062],[1.491,.03,.309,.063],[1.51,.164,.286,.061],[1.54,.262,.252,.11],[1.544,.31,.212,.07]],hide);
  for(const s of [-1,1]){
    // Quilted silk panel. The outside surface follows the depth of the ribs.
    function drape(row,f){
      const [z,x,top,bottom]=row;
      return [s*(x+.044*sin(Math.PI*f)),top+(bottom-top)*f,z+.042*f];
    }
    const panel=[[-.375,.31,1.38,.967],[-.226,.348,1.428,.895],[-.03,.376,1.426,.898],[.168,.357,1.414,.892],[.358,.313,1.418,.844],[.534,.297,1.423,.968]];
    const levels=[0,.39,.75,.833,.883,.96,1],colors=[red,red,crimson,gold,crimson,gold];
    for(let j=1;j<panel.length;j++)for(let k=0;k<levels.length-1;k++){
      const a=panel[j-1],b=panel[j],f=levels[k],g=levels[k+1];
      cloth([drape(a,f),drape(b,f),drape(b,g),drape(a,g)],colors[k]);
    }
    for(const j of [0,5])cord(levels.map(f=>drape(panel[j],f)),.013,gold);
    {
      cloth([[s*.385,1.307,.329],[s*.375,1.172,.466],[s*.382,1.048,.331],[s*.396,1.177,.207]],gold);
      cloth([[s*.391,1.265,.329],[s*.384,1.17,.421],[s*.393,1.09,.331],[s*.401,1.177,.251]],crimson);
      bead(s*.402,1.172,.329,.024,.045,.045,shine);
      if(fine)for(const i of [1,2,3,4,5]){
        const [x,y,z]=drape(panel[i],1);
        sweep([[x,y,z,.011],[x,y-.022,z,.016,.016,shine],[x,y-.096,z+.017,.024,.028,crimson],[x,y-.103,z+.018,.022,.022,red]],gold,6);
      }
    }
    // Breast collar, crupper straps, metal discs and stirrups.
    const collar=[[.19,1.469,-.285],[.313,1.318,-.494],[.334,1.206,-.64],[.277,1.126,-.805],[.214,1.098,-.879],[.126,1.077,-.919],[0,1.059,-.932]];
    const crupper=[[.248,1.47,.294],[.303,1.403,.52],[.352,1.287,.7],[.323,1.218,.873],[.223,1.187,.997],[.107,1.173,1.044],[0,1.17,1.058]];
    for(const belt of [collar,crupper]){
      const line=belt.map(([x,y,z])=>[s*x,y,z]);
      cord(line,.033,hide);
      if(!fine){
        for(let j=1;j<line.length-1;j+=2){
          const [x,y,z]=line[j];
          bead(x*1.04,y,z*1.019,.036,.036,.036,gold,5);
        }
      }
      if(fine){
        for(const j of [-1,1])cord(line.map(([x,y,z])=>[x*1.038,y+j*.027,z*1.009]),.0055,gold);
        for(let j=1;j<line.length-1;j++){
          const [x,y,z]=line[j];
          bead(x*1.04,y,z*1.018,.033,.032,.031,gold,6);
        }
      }
    }
    bead(.369*s,1.269,.7,.015,.083,.083,trim,fine?8:5);
    bead(.383*s,1.269,.7,.02,.07,.07,gold,fine?8:5);
    if(fine){
      bead(.4*s,1.269,.7,.018,.047,.047,red);
      bead(.417*s,1.269,.7,.009,.018,.018,shine);
      // A crimson knot with gilded tassels on each side of the crupper.
      for(const k of [2,3,4,5]){
        const [ax,y,az]=crupper[k],x=ax*s*1.065,z=az*1.028;
        const drop=k===2?.193:k===3?.157:k===4?.124:.096;
        sweep([[x,y-.009,z,.008],[x,y-.055,z+.01,.018,.014,shine],[x,y-.061,z+.012,.022,.018,red],[x*.99,y-drop,z+.033,.037,.024,crimson],[x*.99,y-drop-.01,z+.035,.032,.024,gold],[x*.99,y-drop-.024,z+.038,.022,.014,red]],gold,7);
      }
      // Saddle horn, cantle and embossed leather piping.
      cord([[0,1.646,.287],[s*.083,1.64,.291],[s*.176,1.612,.291],[s*.248,1.563,.262],[s*.28,1.497,.198]],.01,gold);
      cord([[s*.314,1.388,-.37],[s*.363,1.427,-.228],[s*.394,1.428,-.03],[s*.366,1.416,.166],[s*.326,1.421,.35],[s*.298,1.428,.53]],.012,gold);
      for(let j=0;j<5;j++){
        const [x,y,z]=drape(panel[j],.787);
        bead(x*1.031,y,z+.026,.008,.012,.014,shine,5);
      }
    }
    cord([[s*.276,1.504,.07],[s*.406,1.367,-.054],[s*.432,1.198,-.106],[s*.393,1.007,-.124]],.022,hide);
    cord([[s*.39,1.018,-.12],[s*.505,.934,-.12],[s*.51,.815,-.12],[s*.332,.815,-.12],[s*.331,.944,-.12],[s*.39,1.018,-.12]],.014,gold);
  }
  bead(0,1.061,-.94,.091,.094,.025,gold);
  bead(0,1.061,-.96,.058,.063,.02,red);
  const body=finish(root,'barrel');
  const reins=[];
  // Arched neck and articulated head.
  loft([[1.19,-.562,.212,.28],[1.357,-.646,.245,.33],[1.512,-.74,.2,.295],[1.657,-.841,.169,.24],[1.798,-.948,.134,.179],[1.914,-1.062,.114,.129],[1.96,-1.112,.094,.08]],coat,fine?18:8);
  loft([[2.002,-1.084,.064,.056],[1.954,-1.146,.126,.133],[1.857,-1.203,.142,.175],[1.774,-1.259,.124,.15],[1.688,-1.352,.091,.112],[1.608,-1.424,.079,.098,shadow],[1.544,-1.472,.092,.097,muzzle],[1.49,-1.5,.079,.072,muzzle],[1.466,-1.51,.053,.051,muzzle]],coat,fine?16:8);
  for(const s of [-1,1]){
    sweep([[s*.064,1.972,-1.118,.046,.058],[s*.086,2.054,-1.117,.034,.049],[s*.11,2.114,-1.139,.026,.032],[s*.114,2.158,-1.161,.004,.006,shadow]],coat,7);
    if(fine)cloth([[s*.073,2.033,-1.17],[s*.086,2.098,-1.169],[s*.111,2.141,-1.172],[s*.109,2.059,-1.161]],shadow);
    bead(s*.125,1.877,-1.284,.026,.023,.034,trim);
    if(fine){
      bead(s*.146,1.884,-1.303,.006,.006,.006,0xffefd5,5);
      bead(s*.112,1.906,-1.276,.036,.015,.054,light);
      cord([[s*.003,1.478,-1.571],[s*.043,1.493,-1.562],[s*.084,1.518,-1.509],[s*.09,1.551,-1.456]],.006,trim);
    }
    bead(s*.057,1.577,-1.529,.022,.014,.021,trim,6);
    const cheek=[[s*.041,1.844,-1.37],[s*.14,1.824,-1.264],[s*.138,1.916,-1.114],[s*.052,1.991,-1.029]];
    cord(cheek,.019,hide);
    cord([[s*.144,1.914,-1.144],[s*.15,1.819,-1.214],[s*.113,1.619,-1.354],[s*.094,1.517,-1.434]],.016,hide);
    cord([[s*.073,1.568,-1.349],[s*.104,1.621,-1.41],[s*.064,1.677,-1.477],[0,1.678,-1.486]],.016,hide);
    bead(s*.151,1.811,-1.228,.014,.039,.042,gold,6);
    bead(s*.103,1.518,-1.434,.019,.031,.033,gold,6);
    reins.push(points.length/3);
    cord([[s*.104,1.518,-1.434],[s*.145,1.486,-1.319],[s*.175,1.473,-1.19],[s*.203,1.484,-1.077],[s*.226,1.517,-.964],[s*.242,1.618,-.728],[s*.188,1.768,-.501],[-.12,1.846,-.355]],.012,hide);
    if(fine||kind===3){
      const plate=[[s*.071,2,-1.221],[s*.081,1.964,-1.282],[s*.082,1.924,-1.324],[s*.065,1.855,-1.378],[s*.053,1.678,-1.485]];
      for(let j=0;j<plate.length-1;j++){
        const [,y,z]=plate[j],[,y2,z2]=plate[j+1];
        cloth([plate[j],[0,y,z-.042],[0,y2,z2-.042],plate[j+1]],trim);
      }
      cord(plate,.009,gold);
      if(s===1){
        cord(plate.map(([,y,z])=>[0,y,z-.042]),.01,gold);
        bead(0,1.914,-1.379,.034,.046,.016,gold);
        bead(0,1.914,-1.39,.022,.032,.013,red);
      }
    }
  }
  // Layered mane with tapered wind-combed locks.
  loft([[1.43,-.38,.068,.083],[1.63,-.528,.069,.093],[1.799,-.707,.069,.082],[1.946,-.892,.06,.078],[2.009,-1.089,.055,.044]],hair,8);
  const maneStart=points.length/3,locks=fine?39:9;
  for(let j=0;j<locks;j++){
    const f=j/(locks-1),s=j%2===0?1:-1;
    const z=-1.11+.658*f,y=2.033-.203*f-.312*f*f;
    sweep([[0,y,z,.027,.034],[s*.049,y-.034,z+.042,.035,.046],[s*(.111+.046*f),y-.105,z+.082,.026,.058],[s*(.131+.07*f),y-.167-.018*sin(37*f),z+.145,.02,.03],[s*(.132+.094*f),y-.206-.047*sin(46*f),z+.202+.038*sin(31*f),.002,.003]],j%5===1?hair2:hair,fine?7:5);
  }
  const neck=finish(body,'neck',0,1.32,-.567);
  // Shared morph bases allow the ends of the reins to stay in the rider’s
  // grasp while the bit moves with the head. The mane flutters independently.
  if(fine){
    const size=neck.geometry.attributes.position.count*3;
    const targets=Array.from({length:4},()=>new Float32Array(size));
    for(const start of reins)for(let j=0;j<40;j++){
      const k=(start+j)*3,w=(Math.floor(j/5)/7)**3;
      targets[0][k+1]=.212*w;targets[0][k+2]=-.526*w;
      targets[1][k]=-.212*w;targets[1][k+2]=-.12*w;
    }
    for(let i=maneStart;i<size/3;i++){
      const f=(i-maneStart)/35,phase=f*1.14,w=(f%1)**2;
      targets[2][i*3]=w*.037*cos(phase);targets[3][i*3]=w*.037*sin(phase);
      targets[2][i*3+1]=w*.033*sin(phase);targets[3][i*3+1]=-w*.033*cos(phase);
    }
    neck.geometry.morphTargetsRelative=true;
    neck.geometry.morphAttributes.position=targets.map(arr=>new THREE.BufferAttribute(arr,3));
    neck.updateMorphTargets();
  }
  // A full tail with layered guard hair.
  const count=fine?31:7;
  if(fine){
    sweep([[0,.019,.013,.062],[0,-.053,.1,.074],[0,-.063,.114,.079,.074,gold],[0,-.078,.131,.089,.082,gold],[0,-.08,.134,.09,.081,red],[0,-.123,.158,.105,.095,red],[0,-.128,.162,.105,.095,gold],[0,-.138,.168,.109,.096,gold]],hair,12);
  }
  for(let j=0;j<count;j++){
    const f=j/count,a=f*tau,dx=sin(a),dz=cos(a),length=.888+.109*sin(a*3)+.049*cos(a)+.034*sin(a*13);
    sweep([[.025*dx,0,0,.026,.025],[.046*dx,-.117,.137+.04*dz,.04,.04],[.066*dx,-.213,.201+.063*dz,.05,.051],[.071*dx,-.353,.233+.058*dz,.052,.052],[.072*dx,-.521,.217+.053*dz,.044,.054],[.083*dx,-.651,.227+.063*dz,.04,.048],[.094*dx,-length+.087,.298+.091*dz,.024,.043],[.114*dx,-length,.393+.104*dz,.002,.004]],j%4===1?hair2:hair,fine?6:4);
  }
  const tail=finish(body,'tail');tail.position.set(0,1.409,.927);
  if(fine){
    const pos=tail.geometry.attributes.position;
    const targets=Array.from({length:3},()=>new Float32Array(pos.count*3));
    for(let i=0;i<pos.count;i++){
      const f=clamp((-pos.getY(i)-.17)/.78),w=f*f;
      targets[0][i*3]=.133*w*sin(5*f);
      targets[1][i*3]=.133*w*cos(5*f);
      targets[2][i*3+1]=.071*w;
      targets[2][i*3+2]=.096*w;
    }
    tail.geometry.morphTargetsRelative=true;
    tail.geometry.morphAttributes.position=targets.map(arr=>new THREE.BufferAttribute(arr,3));
    tail.updateMorphTargets();
  }
  for(let j=0;j<4;j++){
    const front=j<2,n=fine?12:6;
    if(!front){
      loft([[.125,0,.044,.099],[.04,0,.123,.199],[-.133,0,.137,.204],[-.292,.028,.124,.172],[-.39,.016,.102,.131],[-.479,.007,.089,.111],[-.518,.003,.044,.069]],coat,n);
      finish(root,'hip'+j);
    }
    if(front){
      loft([[.072,0,.08,.103],[.008,0,.127,.161],[-.122,0,.117,.154],[-.206,.023,.095,.13],[-.301,.017,.073,.093],[-.429,0,.054,.069,shadow],[-.518,-.005,.044,.049],[-.568,0,.051,.06],[-.608,0,.05,.062],[-.637,0,.022,.024]],coat,n);
    }else{
      loft([[.055,0,.071,.083],[.007,0,.097,.122],[-.087,.01,.092,.125],[-.243,.015,.076,.106,shadow],[-.342,.009,.048,.077],[-.411,.013,.047,.072],[-.463,.024,.057,.068],[-.504,.019,.037,.046],[-.517,.019,.018,.021]],coat,n);
    }
    finish(root,'arm'+j);
    loft([[.034,0,.04,.047],[0,0,.052,.062],[-.061,0,.042,.046],[-.139,0,.034,.04],[-.287,0,.032,.041],[-.352,0,.045,.048],[-.378,0,.031,.039]],coat,n);
    loft([[-.08,0,.047,.056,gold],[-.101,0,.048,.057,gold],[-.107,0,.047,.056,trim],[-.237,0,.043,.053,hide],[-.247,0,.042,.052,gold],[-.267,0,.041,.051,gold]],trim,fine?10:5);
    if(fine){
      loft([[-.129,0,.05,.058],[-.159,0,.048,.056],[-.212,0,.046,.055]],red,10);
      bead(0,-.178,-.055,.015,.025,.009,shine,5);
    }
    finish(root,'cannon'+j);
    loft([[.028,0,.035,.033],[0,0,.052,.06],[-.045,-.006,.046,.05],[-.09,-.032,.04,.047],[-.151,-.071,.056,.059]],coat,n);
    loft([[-.121,-.07,.058,.06,muzzle],[-.149,-.079,.065,.069],[-.197,-.089,.075,.083],[-.211,-.091,.075,.086,trim]],hoof,n);
    finish(root,'hoof'+j);
  }
  return root;
}

export function makeHorse(kind=0,detail=true){
  const key=kind+4*Number(detail);
  if(!saddles.has(key))saddles.set(key,forge(kind,detail));
  const root=saddles.get(key).clone(), parts={};
  root.traverse(p=>parts[p.name]=p);
  const {barrel:body,neck,tail}=parts;
  const legs=Array.from({length:4},(_,j)=>({hip:parts['hip'+j],arm:parts['arm'+j],cannon:parts['cannon'+j],hoof:parts['hoof'+j]}));
  function update(time,phase,speed,turn=0){
    const velocity=abs(speed), weight=clamp(velocity*.62),run=clamp((velocity-3)*.25), power=clamp(velocity/11);
    const breath=.009*sin(2.45*time)*(1-weight);
    const bounce=breath+weight*((1-run)*.025*cos(phase*2+1.91)-run*.059*cos(phase-1.61));
    const pitch=weight*(.012*sin(phase*2)+run*.052*sin(phase-1.5));
    body.rotation.x=pitch;
    body.position.set(0,bounce,-1.2*sin(pitch));
    neck.rotation.x=-.021-.041*sin(time*1.64)*(1-weight)-.091*power+.066*weight*sin(phase+.36);
    neck.rotation.y=-turn*.14-.055*sin(time*1.05)*(1-weight);
    tail.rotation.x=-.45*power-.066*sin(phase+.72)*weight+.039*sin(time*2.02);
    tail.rotation.z=.087*sin(time*3.2)+turn*.38+.061*weight*sin(phase);
    if(detail){
      const reins=neck.morphTargetInfluences,wave=tail.morphTargetInfluences;
      reins[0]=neck.rotation.x+pitch;
      reins[1]=neck.rotation.y;
      reins[2]=sin(time*7.6)*(.18+power);reins[3]=cos(time*7.6)*(.18+power);
      wave[0]=sin(time*3.2);wave[1]=cos(time*3.2);
      wave[2]=.15*sin(time*3.6)+weight*.46*sin(phase-1.4)+power*.45;
    }
    // Diagonal trot blends to a four-beat, asymmetrical gallop. Solve each
    // arm/cannon pair against a planted hoof target in the ground plane.
    for(let j=0;j<4;j++){
      const {hip,arm,cannon,hoof}=legs[j],front=j<2;
      const x=(j%2?1:-1)*(front?.177:.181);
      const stance=.49-.265*run;
      const offset=j===0?0:j===1?.5-.37*run:j===2?.5-.188*run:.447*run;
      const cycle=phase/tau-offset,t=cycle-Math.floor(cycle);
      const u=clamp((t-stance)/(1-stance));
      const lift=sin(Math.PI*u);
      const reach=weight*(.23+.355*power);
      const step=t<stance?2*t/stance-1:cos(Math.PI*u)+.207*sin(2*Math.PI*u);
      const targetZ=(front?-.607:.77)+reach*step;
      const targetY=.212+weight*lift*(front?.17+.217*power:.131+.174*power);
      // The forelimb slides at the shoulder as the stride extends.
      const travel=step*weight;
      let y=(front?1.154-.041*travel*travel:1.248)+bounce-pitch*(front?-.607:.72);
      let z=(front?-.607+.12*travel:.723+.071*travel);
      if(hip){
        hip.position.set(x,y,z);
        const angle=.511+weight*(.43+.57*power)*(-.76*step+.536*lift);
        hip.rotation.x=angle;
        y-=.46*cos(angle);z-=.46*sin(angle);
      }
      const dy=y-targetY,dz=z-targetZ;
      const upper=front?.59:.462,lower=.356;
      const dist=sqrt(dy*dy+dz*dz),scale=Math.max(1,dist/(upper+lower-.001));
      const d=dist/scale;
      const theta=atan2(dz,dy)+(front?1:-1)*acos(clamp((upper*upper+d*d-lower*lower)/(2*upper*Math.max(.0001,d)),-1,1));
      arm.position.set(x,y,z);
      arm.rotation.x=theta;arm.scale.y=scale;
      y-=upper*scale*cos(theta);z-=upper*scale*sin(theta);
      cannon.position.set(x,y,z);
      cannon.rotation.x=atan2(z-targetZ,y-targetY);
      cannon.scale.y=scale;
      hoof.position.set(x,targetY,targetZ);
      hoof.rotation.x=weight*lift*(-.622+.188*step);
    }
    return bounce;
  }
  update(0,0,0,0);
  return {root,update};
}
