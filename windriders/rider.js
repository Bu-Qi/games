import * as T from './three.js'
import {makeHorse} from './horse.js'
const {sin,cos,PI,abs,max,min,sqrt}=Math, TAU=PI*2, v=(...p)=>new T.Vector3(...p), yAxis=v(0,1,0);
const satin=new T.MeshPhongMaterial({vertexColors:true,shininess:27,specular:0x201b17,side:T.DoubleSide});
const cloths=[], templates=[];
function silk(team){
 if(cloths[team])return cloths[team]
 const c=document.createElement('canvas');c.width=512;c.height=768;const g=c.getContext('2d');
 const base=g.createLinearGradient(0,0,0,768)
 base.addColorStop(0,team?'#05232d':'#590416');base.addColorStop(.45,team?'#117b84':'#d0191c');base.addColorStop(1,team?'#06434d':'#8e0716')
 g.fillStyle=base;g.fillRect(0,0,512,768)
 for(let j=0;j<512;j++){g.fillStyle='rgba(0,0,0,'+(.045+.04*cos(j*.171))+')';g.fillRect(j,0,1,768)}
 g.strokeStyle=g.fillStyle='#edb95c';g.lineWidth=8;g.strokeRect(13,12,486,740);g.lineWidth=2;g.strokeRect(25,14,462,724)
 for(let k=0;k<=1;k++){
  g.save();g.translate(256,340);g.scale(k?-1:1,1)
  g.fill(new Path2D('M-3 -135 L26 -149 L86 -138 L51 -117 Q20 -86 40 -49 L88 -112 L201 -182 L172 -101 L96 -60 L76 -46 L180 -91 L156 -40 L73 -12 L49 13 L162 -22 L133 18 L40 41 L0 102 Z'))
  g.fill(new Path2D('M12 99 L49 52 L109 38 L70 74 Z M7 111 L72 87 L29 144 L2 191 Z M80 61 L164 16 L135 61 L59 98 Z M0 242 L25 200 L0 168 Z'))
  g.lineWidth=5;g.beginPath();g.arc(0,-20,154,0.05,1.09);g.stroke();g.beginPath();g.arc(0,-20,154,-PI/2,-.79);g.stroke()
  g.fill(new Path2D('M231 394 L231 223 L210 260 L213 327 L188 327 L188 297 L113 375 L158 375 L176 350 L188 350 L188 377 L216 377 L216 368 L202 368 L202 346 L224 346 L224 395 Z'))
  g.restore()
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 return cloths[team]=new T.MeshPhongMaterial({map:t,side:T.DoubleSide,shininess:7,specular:0x110a09})
}
// Bake rigid sections so a suit of lamellar, buckles, arm guards and all, costs just a few draws.
function forge(kind){
 const hero=kind===0,boss=kind===3,fine=hero||boss,team=kind>1,ring=fine?16:8
 const red=team?0x067a89:0xc31f16,wine=team?0x103445:0x600d15,iron=boss?0x1b2438:0x29364a,steel=boss?0x495267:0x647590,
 gold=fine?0xeba13b:0xb57f3f,light=fine?0xffdd8a:0xe9bf76,tan=0xe5a376,brown=0x492820,black=0x130f1c
 const pieces={};let pos=[],normal=[],col=[],indices=[]
 function add(geo,hue,at=[0,0,0],angles=[0,0,0],scale=[1,1,1]){
  geo.scale(...scale)
  if(angles.isQuaternion)geo.applyQuaternion(angles);else geo.rotateX(angles[0]).rotateY(angles[1]).rotateZ(angles[2])
  geo.translate(...at)
  const n=pos.length/3, {position:p,normal:m}=geo.attributes,c=new T.Color(hue)
  for(let j=0;j<p.count;j++){
   pos.push(p.getX(j),p.getY(j),p.getZ(j));normal.push(m.getX(j),m.getY(j),m.getZ(j))
   let l=.91+.12*m.getY(j)+.065*sin(26*p.getX(j)+33*p.getZ(j))
   col.push(c.r*l,c.g*l,c.b*l)
  }
  if(geo.index)for(let i of geo.index.array)indices.push(i+n);else for(let j=0;j<p.count;j++)indices.push(j+n)
  geo.dispose()
 }
 function bake(name){
  const g=new T.BufferGeometry()
  for(const [key,arr] of [['position',pos],['color',col],['normal',normal]])g.setAttribute(key,new T.Float32BufferAttribute(arr,3))
  g.setIndex(indices);pieces[name]=g;pos=[];col=[];normal=[];indices=[]
 }
 function ball(c,at,x,y,z,rz=0,n=fine?10:6){add(new T.SphereGeometry(1,n,Math.max(3,n/2|0)),c,at,[0,0,rz],[x,y,z])}
 function rod(c,a,b,r,R=r,n=fine?9:6,z=1){
  const A=v(...a),B=v(...b),axis=B.clone().sub(A)
  add(new T.CylinderGeometry(R,r,axis.length(),n),c,A.lerp(B,.5).toArray(),new T.Quaternion().setFromUnitVectors(yAxis,axis.normalize()),[1,1,z])
 }
 function band(c,y,h,r,R=r,z=.78,x=0,q=0,n=ring){rod(c,[x,y,q],[x,y+h,q],r,R,n,z)}
 for(let s of [-1,1]){
  rod(wine,[.15*s,.06,0],[s*.41,-.21,-.29],.15,.113)
  rod(iron,[s*.18,.072,0],[s*.41,-.205,-.29],.147,.112)
  for(let j=0;j<(fine?5:2);j++){
   let f=j/(fine?6:2.6)
   rod(j===0?gold:steel,[s*(.20+.22*f),.066-.26*f,-.285*f],[s*(.23+.22*f),.036-.26*f,-.039-.285*f],.151-.035*f,.152-.035*f)
  }
  ball(steel,[s*.41,-.214,-.285],.113,.125,.133)
  ball(gold,[s*.41,-.22,-.391],.076,.085,.03)
  rod(brown,[s*.42,-.23,-.266],[s*.42,-.627,-.105],.098,.065)
  rod(gold,[s*.42,-.28,-.248],[s*.42,-.31,-.238],.101,.096)
  rod(iron,[s*.42,-.316,-.232],[s*.42,-.554,-.144],.092,.07)
  rod(gold,[s*.42,-.55,-.145],[s*.42,-.575,-.135],.076,.07)
  ball(brown,[s*.42,-.637,-.157],.084,.067,.166)
  ball(black,[s*.42,-.686,-.17],.088,.028,.173)
  ball(steel,[s*.42,-.646,-.262],.082,.055,.086)
 }
 bake('legs')
 band(wine,-.035,.24,.239,.17,.76);band(iron,.09,.4,.175,.253,.71)
 const rows=fine?6:3
 for(let j=0;j<rows;j++){
  let u=j/rows,y=.152+u*.32,w=.19+u*.055,h=.32/rows
  band(j%2?iron:0x364559,y,h,w,w+.014,.76)
  band(j%3===0?gold:steel,y,.012,w+.005,w+.006,.77)
  if(fine) for(let i=0;i<15;i++){let q=i*TAU/15;rod(gold,[w*sin(q),y+.013,.78*w*cos(q)],[(w+.01)*sin(q),y+h,.78*(w+.01)*cos(q)],.004,.004,4)}
 }
 band(brown,.077,.082,.219,.208,.77)
 for(let j of [.073,.147])band(gold,j,.013,.221,.22,.77)
 ball(gold,[0,.12,-.172],.072,.058,.024);ball(red,[0,.12,-.197],.028,.031,.008)
 band(iron,.464,.074,.247,.174,.68)
 for(let s of [-1,1]){
  rod(gold,[s*.18,.51,-.096],[s*.075,.377,-.17],.022,.013)
  ball(light,[s*.18,.482,-.128],.046,.046,.023)
  ball(red,[s*.18,.482,-.15],.023,.023,.016)
 }
 ball(gold,[0,.393,-.172],.074,.088,.018)
 ball(iron,[0,.395,-.185],.056,.067,.014);ball(gold,[0,.396,-.199],.036,.045,.01)
 band(tan,.502,.13,.083,.09,.9)
 for(let j=0;j<3;j++)ball(j===1?wine:red,[0,.52+j*.029,0],.192-j*.017,.057,.166-j*.013,(j-1)*.19)
 bake('chest')
 // Sculpted jaw, cheek guards, brow and layered helm.
 band(tan,-.12,.068,.065,.108,1,0,-.019)
 ball(tan,[0,.016,-.005],.116,.148,.124,0,ring)
 ball(tan,[0,-.026,-.122],.020,.035,.026)
 ball(brown,[0,-.071,-.116],.039,.006,.007)
 for(let s of [-1,1]){
  ball(0x321c1b,[s*.05,.012,-.119],.043,.009,.009,.23*s)
  ball(black,[s*.05,-.006,-.118],.025,.0065,.007,.13*s)
  ball(iron,[s*.108,-.029,-.031],.026,.103,.096,.18*s)
  rod(gold,[s*.113,.029,-.112],[s*.089,-.108,-.087],.009)
  ball(gold,[s*.131,-.018,-.034],.015,.041,.04)
  ball(wine,[s*.142,-.018,-.034],.009,.026,.027)
 }
 for(let i=0;i<3;i++)band(i%2?steel:iron,-.149+i*.058,.062,.159-.009*i,.145-.009*i,.66,0,.062)
 ball(iron,[0,.068,.004],.147,.13,.157,0,ring)
 band(gold,.036,.022,.16,.154,1.1)
 band(steel,.056,.013,.153,.147,1.05)
 for(let k=0;k<(fine?10:4);k++){
  let a=TAU*k/(fine?10:4)
  rod(k%2?steel:gold,[.15*sin(a),.06,.156*cos(a)],[.105*sin(a),.161,.11*cos(a)],.009,.007)
  rod(k%2?steel:gold,[.105*sin(a),.16,.11*cos(a)],[0,.20,0],.008,.01)
 }
 ball(gold,[0,.058,-.174],.032,.057,.014)
 ball(red,[0,.057,-.188],.018,.025,.01)
 if(fine)for(let s of [-1,1])for(let i=0;i<3;i++){
  const p=.12+i*.033
  rod(i%2?light:gold,[s*.09,.048,-.121],[s*(.24-i*.034),p,-.075+i*.022],.024,.002,6)
 }
 band(gold,.175,.064,.061,.032,1)
 ball(light,[0,.24,0],.042,.038,.042);bake('head')
 for(let i=0;i<(fine?8:3);i++){
  let p=[0,0,0]
  for(let j=1;j<=6;j++){
   let u=j/6,len=(.46-i*.019)*(fine?1:.7)
   let b=[sin(i*4.79)*.056*sin(u*2.8),.165*sin(u*3.9)+.035*u+cos(i*4.79)*u*.075,len*u**1.45]
   rod([red,wine,team?0x0d97ae:0xf03219][i%3],p,b,.027*(1.2-u),.03*(1-u),5);p=b
  }
 }
 bake('plume')
 band(wine,0,.317,.085,.071,.96)
 for(let j=0;j<3;j++){
  const y=-.054+.077*j,w=.121-.01*j
  band(j===0?steel:iron,y,.092,w,w+.016,.94)
  band(j===0?light:gold,y+.073,.018,w+.013,w+.017,.94)
  if(fine)for(let n=0;n<8;n++)ball(light,[(w+.006)*sin(n*PI/4),y+.05,(w+.006)*cos(n*PI/4)],.008,.008,.008,0,5)
 }
 ball(iron,[0,-.05,0],.125,.069,.11)
 bake('upper')
 band(wine,-.022,.297,.078,.048,1)
 band(iron,.051,.179,.082,.051,1)
 for(let j of [.039,.163,.226])band(gold,j,.024,.09-j*.15,.09-j*.15,1)
 ball(brown,[0,.286,0],.067,.079,.064)
 bake('lower')
 // Gilded cavalry glaive with a sharpened, swept-back crescent blade.
 rod(brown,[0,-.91,0],[0,1.04,0],.025,.021)
 for(let i of [-.91,-.78,-.18,.16,.67,.82,.925,.97])band(i>.8?light:gold,i,.035,i>.8?.041:.029,undefined,1)
 band(gold,-1,.095,.002,.037,1)
 band(gold,.95,.137,.042,.082,.58)
 band(light,1.05,.038,.114,.106,.57)
 const levels=[[1.08,-.052,.056],[1.23,-.06,.117],[1.41,-.087,.138],[1.56,-.091,.079],[1.69,-.092,-.03],[1.78,-.144,-.144]]
 for(let i=1;i<levels.length;i++){
  for(let s of [-1,1])for(let k=0;k<3;k++){
   function edge(j,l){let [h,a,b]=levels[j];return [a+(b-a)*[0,.25,.78,1][l],h,s*[.007,.026,.012,0][l]]}
   const arr=[edge(i-1,k),edge(i,k),edge(i,k+1),edge(i,k+1),edge(i-1,k+1),edge(i-1,k)]
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(arr.flat(),3));g.computeVertexNormals()
   add(g,[0xc58229,0x9db9ce,0xf4ffff][k])
  }
 }
 for(let i=0;i<4;i++)rod(i%2?wine:red,[0,.95,0],[-.08+.04*i,.6+.06*sin(i*6),.13+.078*cos(i*5)],.024,.004)
 bake('blade')
 let prev=[0,-.74,-.16]
 for(let j=1;j<=16;j++){
  let a=-1+j/8,p=[0,a*.74,.055-.30*a*a+.086*a**8]
  rod(j%4===0?gold:brown,prev,p,.022,.018,6);prev=p
 }
 rod(light,[0,-.74,-.16],[0,0,.292],.004);rod(light,[0,.74,-.16],[0,0,.292],.004)
 bake('bow')
 return pieces
}
const clamp=x=>max(0,min(1,x)), ease=x=>(x=clamp(x),x*x*(3-2*x))
export function makeRider(kind=0){
 const hero=kind===0, fine=hero||kind===3, horse=makeHorse(kind,hero),root=new T.Group()
 root.add(horse.root)
 const g=templates[kind]||(templates[kind]=forge(kind))
 function piece(name,parent,x=0,y=0,z=0){
  let obj=new T.Mesh(g[name],satin);parent.add(obj);obj.position.set(x,y,z);return obj
 }
 const legs=piece('legs',root,0,1.55),chest=piece('chest',legs),head=piece('head',chest,0,.69,-.026)
 const plum=piece('plume',head,0,.243,0),blade=piece('blade',chest),bow=hero?piece('bow',chest):null
 let arms=[]
 for(let s of [-1,1])arms.push({s,up:piece('upper',chest,.26*s,.47,0),lo:piece('lower',chest),d:v(),e:v(),q:v()})
 function moveArm(arm,target,lift){
  let {s,up,lo,d,e,q}=arm
  d.copy(target).sub(up.position)
  const len=d.length()
  e.set(.72*s,-1,.56+lift).addScaledVector(d,-d.dot(e)/d.lengthSq()).setLength(sqrt(max(.001,.094-.25*len*len)))
  lo.position.copy(up.position).addScaledVector(d,.5).add(e)
  q.copy(lo.position).sub(up.position)
  up.scale.y=q.length()/.315;up.quaternion.setFromUnitVectors(yAxis,q.normalize())
  q.copy(target).sub(lo.position)
  lo.scale.y=q.length()/.286;lo.quaternion.setFromUnitVectors(yAxis,q.normalize())
 }
 const cols=fine?19:9, rows=fine?16:7
 const cape=new T.PlaneGeometry(1,1,cols,rows)
 const wrap=new T.Mesh(cape,silk(kind>1?1:0));legs.add(wrap);wrap.frustumCulled=false
 let points=cape.attributes.position
 const left=v(),right=v(),direction=v(),tip=v()
 function update(t,phase,speed,turn,attack=-1,hit=0,archery=false,rush=0,side=1,focus=0){
  let motion=min(1,speed/10)
  const bounce=horse.update(t,phase,speed,turn)
  legs.position.y=1.55+bounce
  const u=attack<0?0:attack,sw=archery?0:sin(PI*u),wind=archery?0:ease(u/.28),follow=archery?0:ease((u-.24)/.415),rest=ease((u-.67)/.33)
  const pull=archery?(ease(u/.32)-ease((u-.49)/.36)):0
  let twist=side*(wind*-.52+follow*1.45-rest*.93)
  chest.rotation.set(-.04-motion*.21+sin(t*2.4)*.013+.04*sin(phase)*motion+.15*hit-.18*sw-.12*rush,twist-.61*pull-focus*.62,-turn*.145-.1*side*sw,'YXZ')
  head.rotation.set(-.6*chest.rotation.x+.026*sin(t*1.4),-.61*twist+.11*sin(.95*t)+.52*pull-focus*.22,.047*turn)
  plum.rotation.set(.14*motion+.11*sin(t*5),.16*sin(t*3.5)+.3*turn,.2*turn)
  left.set(-.12,.298+bounce*.28,-.355)
  right.set(.433,.273+.035*sin(t*2),-.29)
  if(archery){
   right.set(.27,.49,-.17+.21*pull);left.set(-.41,.46,-.54)
   bow.position.copy(left);bow.rotation.set(-.02,.49,-.23)
  }else{
   right.x+=sw*(.095-.34*follow)
   right.y+=.315*(wind-follow)+.037*sw
   right.z+=sw*(.315-.58*follow)
   let arc=side*(-1.53+2.72*follow)
   const a=.73*sw+.64*(wind-rest)+.52*rush
   direction.set(.39+sin(-arc)*a,.955+.11*wind-1.14*sw-.26*follow+.26*rest-.98*rush,-.28-cos(arc)*a-.91*rush)
   blade.position.copy(right);blade.quaternion.setFromUnitVectors(yAxis,direction.normalize())
  }
  blade.visible=!archery
  if(bow)bow.visible=archery
  moveArm(arms[0],left,0);moveArm(arms[1],right,sw)
  for(let j=0;j<=rows;j++){
   let f=j/rows,angle=sin(f*PI*.86),flow=f**1.3,flap=sin(t*4.8-7*f)
   for(let i=0;i<=cols;i++){
    let x=i/cols*2-1,edge=x*x
    let pleat=.046*sin(x*11+t*1.7+f*4)+.021*cos(x*16-f*2)
    points.setXYZ(j*(cols+1)+i,
     (.24+.14*angle+.08*f)*x+flow*(.14*sin(t*2.1-f*3)+turn*.45)+.09*twist*(1-f),
     .537-.46*f-.38*f**3+.084*flap*flow-.113*edge*f+.04*pleat+.55*motion*flow+pleat*f,
     .143+1.22*f-.195*f**4+.22*motion*flow+pleat*(.37+f)-.08*edge+.05*sin(t*3-f*7)*f-.12*(1-f)*motion-.14*twist*x*(1-f))
   }
  }
  points.needsUpdate=true;cape.computeVertexNormals()
 }
 update(0,0,0,0)
 return {root,update,tip:()=>blade.localToWorld(tip.set(0,1.73,0)),hilt:()=>blade.localToWorld(v(0,.42,0)),dispose:()=>cape.dispose()}
}
