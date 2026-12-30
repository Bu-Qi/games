// The models are built once per uniform variant. Each moving rigid part has
// one vertex-colour buffer, including all of its fittings and seams.
import * as T from './three.js'
const {abs,sin,cos,min,max,acos,atan2,PI,sqrt} = Math, tau=2*PI
const axisZ=[PI/2,0,0],axisX=[0,0,-PI/2],v=(...a)=>new T.Vector3(...a)
const colours=new Map(), cache=new Map()
const matte=new T.MeshLambertMaterial({vertexColors:true})
const metal=new T.MeshPhongMaterial({vertexColors:true,specular:0x37342f,shininess:20})
function mesh(parent,key,make,material=matte){
  if(!cache.has(key)){
    const b=new Forge()
    make(b)
    cache.set(key,b.finish())
  }
  const m=new T.Mesh(cache.get(key),material)
  m.castShadow=true; m.receiveShadow=true; parent.add(m)
  return m
}
function group(parent,x=0,y=0,z=0){
  const node=new T.Group()
  node.position.set(x,y,z); parent?.add(node)
  return node
}
const ringCache=new Map()
function ring(n){
  if(!ringCache.has(n)){
    const points=[]
    if(n===0) points.push([.72,1],[1,.72],[1,-.72],[.72,-1],[-.72,-1],[-1,-.72],[-1,.72],[-.72,1])
    else for(let i=0;i<n;i++)points.push([sin((i+.5)*tau/n),cos((i+.5)*tau/n)])
    ringCache.set(n,points)
  }
  return ringCache.get(n)
}
class Forge{
  pos=[];rgb=[];idx=[]
  poly(points,c,f=1){
    if(!colours.has(c))colours.set(c,new T.Color(c))
    const rgb=colours.get(c),i=this.pos.length/3
    for(const p of points){
      this.pos.push(p.x,p.y,p.z)
      this.rgb.push(rgb.r*f,rgb.g*f,rgb.b*f)
    }
    for(let j=1;j<points.length-1;j++)this.idx.push(i,i+j,i+j+1)
  }
  shape(x,y,z,profile,c,n=8,r){
    const q=r && (r.isQuaternion?r:new T.Quaternion().setFromEuler(new T.Euler(...r)))
    const org=v(x,y,z),outline=ring(n);let below=null
    for(const [h,w,d=w,dx=0,dz=0,col=c] of profile){
      const upper=outline.map(([a,b])=>{
        const p=v(a*w+dx,h,b*d+dz)
        if(q)p.applyQuaternion(q)
        return p.add(org)
      })
      if(below){
        for(let i=0;i<upper.length;i++){
          const j=(i+1)%upper.length
          this.poly([below[i],below[j],upper[j],upper[i]],col,.975+.025*cos(i*2.49))
        }
      }else this.poly([...upper].reverse(),col,.85)
      below=upper
    }
    this.poly(below,c,1.03)
  }
  box(x,y,z,w,h,d,c,rz=0,rx=0,ry=0,bevel=false){
    const s=bevel?.5:Math.SQRT1_2
    this.shape(x,y,z,[[-h*.5,w*s,d*s],[h*.5,w*s,d*s]],c,bevel?0:4,
      (rx||ry||rz)?[rx,ry,rz]:null)
  }
  oval(x,y,z,w,h,d,c,n=8,r){
    this.shape(x,y,z,[[-h,.36*w,.36*d],[-.54*h,.87*w,.87*d],[.2*h,w,d],[.77*h,.69*w,.69*d],[h,.29*w,.29*d]],c,n,r)
  }
  tube(a,b,ra,rb,c,n=6){
    const p=v(...a),ab=v(...b).sub(p)
    this.shape(...a,[[0,ra],[ab.length(),rb]],c,n,new T.Quaternion().setFromUnitVectors(v(0,1,0),ab.normalize()))
  }
  finish(){
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(this.pos,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(this.rgb,3))
    geo.setIndex(this.idx)
    geo.computeVertexNormals()
    return geo
  }
}
const brass=0xc89b56,buckle=0x957341,leather=0x553328,hide=0x7e4a2d,edge=0x976241,
  black=0x221d1a,sole=0x242127,boot=0x352c2a,hair=0x28201d,
  skin=0xce8c61,cheek=0xb66a43,knuckle=0xda9d6f,steel=0x343940,iron=0x20262c,bright=0x777f80
const kit={
  hero:{coat:0x566b7f,shade:0x354858,light:0x78899b,band:0xb6a27a,canvas:0x787450,bag:0x55523e,trim:0xb97c47},
  ally:{coat:0x697a8a,shade:0x425565,light:0x8696a0,band:0x948968,canvas:0x777656,bag:0x575742,trim:0xa77646},
  enemy:{coat:0xab8b48,shade:0x796131,light:0xd0ad6e,band:0x9a814d,canvas:0x786538,bag:0x62502c,trim:0x9b3930}
}
function tunic(b,kind,id){
  const {coat,light,shade,canvas,band,bag,trim}=kit[kind]
  const hero=kind==='hero',enemy=kind==='enemy'
  b.shape(0,0,0,[[-.108,.169,.115],[-.086,.193,.128],[.04,.18,.123],[.118,.162,.109],[.166,.172,.115],[.224,.19,.134,0,-.004],[.36,.219,.148,0,-.012],[.453,.231,.132],[.502,.182,.103],[.514,.123,.082]],coat,10)
  b.shape(0,.483,0,[[0,.113,.102],[.078,.096,.091]],shade)
  b.shape(0,.53,0,[[0,.073,.07],[.11,.063,.063,0,-.017]],skin)
  b.box(0,.322,-.15,.022,.298,.012,shade,0,-.09)
  for(let j=0;j<4;j++) b.tube([0,.221+j*.071,-.16],[0,.221+j*.071,-.168],.009,.009,buckle)
  for(const s of [-1,1]){
    b.box(s*.098,.341,-.137,.113,.117,.033,coat,0,0,-s*.255)
    b.box(s*.098,.386,-.147,.118,.039,.04,light,0,0,-s*.255)
    b.box(s*.098,.379,-.168,.012,.012,.008,buckle)
    b.box(s*.062,.501,-.088,.086,.071,.025,shade,-s*.42,-.22,-s*.32)
    if(enemy||hero)b.box(s*.061,.503,-.103,.062,.031,.009,trim,-s*.34,-.21,-s*.32)
    b.box(s*.16,.49,.004,.134,.028,.088,shade,-s*.177)
    b.box(s*.147,.501,.002,.108,.012,.06,coat,-s*.177)
    // Webbing passes over the shoulder on both sides.
    b.box(s*.145,.329,-.134,.038,.367,.019,band,-s*.188,-.03,-s*.29)
    b.box(s*.159,.493,-.072,.042,.056,.154,band,-s*.115,-.26)
    b.box(s*.147,.342,.122,.043,.355,.029,band,-s*.179)
    b.box(s*.143,.358,-.15,.045,.049,.023,buckle,-s*.188)
    b.box(s*.143,.358,-.166,.032,.027,.011,bag,-s*.188)
  }
  // Commander's cross strap and belt.
  b.box(.005,.3,-.171,.047,.471,.014,hero?hide:bag,.745,0)
  b.box(-.061,.369,-.181,.056,.041,.008,buckle,.745)
  b.shape(0,.125,0,[[-.049,.184,.132],[-.041,.196,.143],[.04,.194,.141],[.046,.184,.126]],leather,10)
  b.box(0,.12,-.139,.083,.062,.017,buckle)
  b.box(0,.12,-.151,.054,.037,.011,leather)
  for(const s of [-1,1]){
    for(let j=0;j<2;j++){
      const u=.084+j*.067,z=-.15+j*.035
      b.box(s*u,.109,z,.068,.109,.055,hide,0,0,-s*.38)
      b.box(s*u,.14,z-.009,.072,.05,.059,edge,0,0,-s*.38)
      b.box(s*u,.114,z-.039,.014,.052,.014,leather)
      b.box(s*u,.101,z-.047,.009,.009,.006,brass)
    }
  }
  // Canvas map case, canteen and sidearm.
  b.box(-.201,.064,.049,.109,.214,.18,bag,.138,0,-.09,true)
  b.box(-.216,.112,.053,.106,.097,.193,canvas,.138,0,-.09,true)
  b.box(-.265,.07,.051,.023,.086,.029,leather,.138)
  b.oval(.187,.073,.104,.066,.101,.079,canvas,7)
  b.tube([.18,.144,.101],[.18,.191,.101],.029,.026,steel)
  b.box(.238,.071,.108,.014,.126,.021,band)
  if(hero){
    b.box(.21,.052,-.054,.072,.209,.092,leather,-.17,.19,0,true)
    b.box(.215,.099,-.044,.079,.092,.12,hide,-.17,.19)
    b.box(.223,.174,-.012,.041,.117,.056,boot,-.17,.62)
  }
  // Cotton pack with a strapped blanket roll. Enemy silhouettes are squarer.
  const w=hero?.314:enemy?.346:.294
  b.box(0,.294,.164,w,.302,.17,bag,0,-.064,0,true)
  b.box(0,.302,.198,w*.95,.266,.142,canvas,0,-.064,0,true)
  b.box(0,.361,.241,w,.113,.063,bag,0,-.045,0,true)
  b.box(0,.348,.277,w*.91,.069,.021,canvas)
  for(const s of [-1,1]){
    b.box(s*.094,.298,.277,.028,.263,.025,leather)
    b.box(s*.094,.288,.291,.042,.043,.014,buckle)
    b.box(s*.094,.288,.299,.025,.025,.01,leather)
    b.box(s*.104,.16,.213,.034,.036,.132,leather)
  }
  if(!enemy||id%2){
    const roll=hero?0x9f9069:enemy?0x877248:0x88918a
    b.shape(0,.487,.189,[[-.219,.062],[-.197,.082],[-.122,.087],[.12,.083],[.194,.086],[.219,.059]],roll,10,axisX)
    for(const s of [-1,1]){
      b.tube([s*.099,.487,.189],[s*.129,.487,.189],.091,.091,leather,10)
      b.tube([s*.22,.487,.189],[s*.222,.487,.189],.045,.045,bag,9)
      b.tube([s*.223,.487,.189],[s*.225,.487,.189],.032,.032,roll,9)
      b.tube([s*.226,.487,.189],[s*.228,.487,.189],.016,.016,bag,8)
    }
  }
  if(hero){
    b.box(0,.238,.277,.137,.072,.011,bag)
    b.box(0,.238,.284,.129,.064,.008,band)
    for(const s of [-1,1]){
      b.box(s*.022,.237,.29,.045,.012,.006,leather,-s*.52)
      b.box(s*.094,.22,.293,.006,.009,.004,brass)
      b.box(s*.094,.313,.293,.008,.018,.004,brass)
      b.box(s*.094,.501,.279,.042,.03,.014,buckle)
      b.box(s*.094,.501,.287,.024,.015,.008,leather)
    }
  }
}
function head(b,kind,id){
  const {light,shade,coat}=kit[kind],enemy=kind==='enemy'
  const tone=id%3===1?0xc08057:skin
  b.shape(0,0,-.019,[[-.015,.051,.06,0,-.044],[.022,.084,.089,0,-.02],[.086,.104,.112],[.147,.106,.113],[.216,.097,.094],[.25,.056,.065]],tone,10)
  b.shape(0,.067,.023,[[0,.081,.065],[.069,.109,.093],[.144,.106,.113],[.165,.076,.088]],hair,9)
  for(const s of [-1,1]){
    b.oval(s*.101,.092,-.009,.023,.037,.018,cheek,6)
    b.box(s*.096,.133,-.042,.015,.051,.04,hair)
    b.box(s*.043,.117,-.122,.057,.013,.011,hair,s*.129,0,-s*.332)
    b.box(s*.044,.096,-.121,.042,.009,.008,boot,0,0,-s*.28)
    b.box(s*.04,.098,-.126,.014,.012,.005,black)
    if(enemy)b.box(s*.092,.08,-.076,.012,.187,.021,leather,-s*.195,-.48)
  }
  b.shape(0,.058,-.13,[[0,.022,.017],[.021,.019,.022],[.061,.01,.009,0,.005]],cheek,5)
  b.box(0,.031,-.126,.06,.007,.008,leather)
  if(enemy){
    b.shape(0,.174,0,[[-.056,.16,.167],[-.043,.161,.162],[-.016,.142,.153],[.051,.136,.145],[.103,.11,.121],[.133,.074,.077],[.144,.036,.038]],0x70662e,12)
    b.shape(0,.164,0,[[-.027,.146,.159],[0,.146,.16]],0x554628,12)
    b.box(0,.175,-.155,.028,.029,.008,brass,.77,-.12)
  }else{
    b.shape(0,.15,0,[[0,.12,.133],[.061,.124,.143]],shade,11)
    b.shape(0,.198,0,[[-.002,.125,.147],[.014,.134,.15],[.053,.128,.143,-.004,.013],[.073,.095,.103,-.009,.009]],coat,10)
    b.oval(0,.157,-.118,.107,.014,.081,shade,10,[-.16,0,0])
    for(let j=0;j<2;j++){
      b.tube([0,.179+j*.033,-.132],[0,.179+j*.033,-.15],.013,.013,0x2e3337,8)
      b.tube([0,.179+j*.033,-.15],[0,.179+j*.033,-.152],.009,.009,0x737369,8)
    }
    for(const s of [-1,1]) b.box(s*.113,.182,.014,.013,.048,.097,coat,0,0,s*.144)
  }
}
// Gun coordinates are relative to the breech. The marks on the iron sights
// both sit at y=.064 so the bore and the camera agree when raised.
function firearm(b,auto,near){
  const wood=0x824027,grain=0xa96133,dark=0x48271c,blue=0x444d56
  const N=near?14:7
  const zbar=(x,y,z1,z2,r,c,n=N)=>b.tube([x,y,z1],[x,y,z2],r,r,c,n)
  const band=(z,w,h,depth,c,y=-.01)=>b.shape(0,y,z,[[-depth/2,w,h],[depth/2,w,h]],c,0,axisZ)
  // Tapered walnut stock, comb and steel butt plate.
  b.shape(0,-.058,.06,[[0,.03,.032,0,-.031],[.056,.027,.028,0,-.013],[.105,.028,.034,0,-.01],[.139,.031,.043,0,-.019],[.24,.034,.056,0,.001],[.26,.035,.06,0,.004]],wood,0,axisZ)
  band(.314,.037,.062,.014,iron,-.062)
  if(auto){
    b.box(0,-.057,.046,.048,.132,.058,wood,0,-.22,0,true)
    b.box(0,-.12,.059,.05,.011,.059,dark,0,-.22,0,true)
    if(!near)magazine(b)
    b.box(0,-.005,-.037,.068,.073,.312,steel,0,0,0,true)
    b.box(0,-.019,-.037,.072,.012,.313,iron)
    b.box(0,.029,-.048,.058,.008,.266,blue)
    if(near){
      for(const s of [-1,1]){
        b.box(s*.03,.028,-.048,.002,.003,.26,bright)
        b.box(s*.034,.009,-.027,.002,.009,.116,iron)
        b.box(s*.021,.033,.016,.002,.002,.102,steel)
      }
      b.box(0,.001,.111,.042,.036,.012,blue,0,0,0,true)
      b.tube([0,.001,.115],[0,.001,.119],.01,.01,iron,10)
      b.box(0,.001,.12,.015,.002,.001,bright,.4)
    }
    band(.101,.036,.037,.023,iron,0)
    b.box(0,-.024,-.265,.055,.048,.173,wood,0,0,0,true)
    zbar(0,.004,-.422,-.188,.022,iron)
    for(let j=0;j<(near?15:5);j++) zbar(0,.004,-.212-j*.009,-.207-j*.009,.026,blue)
    band(-.399,.028,.026,.021,steel,.004)
    zbar(0,.004,-.462,-.417,.019,blue)
    for(let i=0;i<3;i++)zbar(0,.004,-.452+i*.009,-.448+i*.009,.0195,iron)
    b.box(0,.039,-.016,.016,.019,.041,bright)
    b.oval(0,.046,.003,.011,.006,.016,steel)
  }else{
    b.shape(0,-.017,0,[[-.563,.016,.018],[-.498,.022,.023],[-.217,.025,.033],[-.064,.03,.034],[.027,.029,.034],[.081,.027,.023,0,.011]],wood,0,axisZ)
    b.shape(0,.003,0,[[-.515,.015,.013],[-.488,.022,.017],[-.224,.026,.019],[-.151,.024,.018]],grain,0,axisZ)
    zbar(0,.005,-.702,-.509,.013,iron)
    zbar(0,.005,-.714,-.691,.0155,steel)
    zbar(0,.014,-.183,.062,.021,steel)
    zbar(0,.014,-.093,.064,.016,bright)
    if(!near)bolt(b)
    zbar(0,.014,-.177,-.122,.025,blue)
    b.box(0,.033,-.16,.036,.012,.087,steel)
    b.box(0,-.045,-.049,.039,.033,.088,iron)
    b.box(0,.026,-.043,.018,.015,.069,iron)
    b.box(0,.034,-.046,.01,.003,.058,bright)
    for(const z of [-.536,-.41,-.204])band(z,z===-.536?.023:.028,z===-.536?.025:.034,z===-.536?.037:.021,steel,-.01)
    if(near){
      b.box(-.024,.008,-.044,.009,.011,.121,blue)
      b.box(-.028,.014,-.044,.001,.002,.119,bright)
      b.box(.024,.013,-.044,.004,.003,.118,bright)
      // Hand cut grain along forend.
      for(let s of [-1,1])for(let i=0;i<4;i++){
        b.tube([s*(.015+i*.002),.017-i*.002,-.237-i*.012],[s*(.012+i*.002),.015-i*.002,-.473+i*.007],.0014,.0002,i%2?wood:0xc17d4e,4)
        b.tube([s*.028,-.023+i*.006,-.016],[s*.03,-.026+i*.006,.024],.0009,.0004,i%2?edge:dark,4)
      }
    }
  }
  // Trigger guard and two sights.
  b.box(0,-.077,.012,.016,.008,.06,steel)
  b.box(0,-.058,-.015,.015,.04,.009,iron)
  b.box(0,-.06,.019,.009,.021,.009,bright,0,.32)
  const front=auto?-.395:-.649,rear=auto?.056:-.132
  zbar(0,.004,front-.012,front+.012,.021,steel)
  b.box(0,.031,front,.024,.028,.022,iron)
  b.box(0,.053,front,.006,.023,.013,steel)
  b.box(0,.062,front,.0065,.004,.0135,0xc9b98b)
  b.box(0,.042,rear,.057,.017,.035,iron,0,0,0,true)
  for(const s of [-1,1]){
    b.box(.018*s,.052,rear,.018,.018,.019,steel,0,0,0,true)
    b.box(.018*s,.059,rear+.003,.018,.004,.016,blue)
    if(near){
      b.box(.015*s,.056,rear+.01,.006,.004,.002,0xc3b994)
      b.tube([s*.021,.042,rear],[s*.031,.042,rear],.006,.006,bright,8)
      if(auto)b.box(s*.017,.042,front,.005,.038,.017,blue,s*-.16)
    }
  }
  if(near)for(const z of (auto?[-.124,-.094,.099]:[-.145,-.189,.019])){
    const y=auto?.034:.038
    b.tube([0,y,z],[0,y+.002,z],.004,.004,bright,8)
    b.box(0,y+.002,z,.006,.001,.001,black)
  }
}
function magazine(b){
  b.box(0,-.083,-.099,.041,.18,.068,iron,0,.082,0,true)
  b.box(0,-.165,-.106,.046,.015,.073,steel,0,.082)
  for(const s of [-1,1])b.box(s*.021,-.106,-.1,.003,.104,.039,steel,0,.082)
}
function bolt(b){
  b.tube([0,.014,-.054],[0,.014,.065],.0168,.0168,bright,12)
  b.tube([0,.014,.042],[0,.014,.073],.024,.024,iron,12)
  b.tube([0,.014,.066],[0,.014,.102],.017,.017,steel,12)
  b.tube([0,.014,.099],[0,.014,.106],.013,.013,iron,12)
  b.tube([.015,.018,.035],[.058,.021,.048],.008,.007,bright,8)
  b.tube([.058,.021,.048],[.076,-.021,.058],.008,.009,steel,8)
  b.oval(.079,-.021,.061,.016,.016,.016,steel,9)
  b.box(-.009,.023,.095,.02,.012,.039,steel,.15)
  b.box(-.021,.022,.102,.023,.009,.016,iron)
  b.box(-.021,.027,.104,.019,.002,.002,bright)
  b.box(0,.014,.107,.014,.0015,.001,bright,-.7)
}
function fist(b,s,near){
  const n=near?8:5
  b.oval(0,0,0,.044,.042,.059,skin,n)
  if(s<0){
    b.oval(.013,.003,-.026,.044,.035,.056,cheek,n)
    for(let i=0;i<4;i++){
      const z=.019-i*.021,y=i===0?-.005:0
      b.tube([.014,y-.019,z],[.047,y+.001,z-.001],.011,.012,skin,n)
      b.tube([.047,y+.001,z-.001],[.053,y+.034,z],.012,.01,knuckle,n)
      b.oval(.053,y+.034,z,.01,.012,.01,skin,n)
    }
    b.tube([-.014,.012,.019],[-.023,.044,-.016],.015,.014,knuckle,n)
    b.tube([-.023,.044,-.016],[-.019,.05,-.048],.014,.012,skin,n)
  }else{
    for(let i=0;i<4;i++){
      b.tube([.014,.021-i*.018,-.025],[-.022,.022-i*.018,-.047],.012,.01,skin,n)
      b.oval(.014,.021-i*.018,-.024,.013,.011,.015,knuckle,n)
    }
    b.tube([-.02,.022,.035],[-.054,.027,0],.016,.013,skin,n)
  }
}
function trouser(b,p,upper){
  if(upper){
    b.shape(0,0,0,[[-.45,.079,.084],[-.393,.097,.096],[-.343,.089,.089],[-.316,.097,.106],[-.264,.099,.109],[-.141,.104,.12],[0,.099,.104],[.051,.082,.095]],p.coat,8)
    b.shape(0,-.379,0,[[-.015,.091,.097],[.013,.096,.1]],p.shade,8,[.1,0,0])
  }else{
    b.shape(0,0,0,[[-.43,.057,.063],[-.31,.064,.068],[-.178,.077,.08],[-.132,.078,.083],[-.098,.089,.09],[-.044,.079,.078],[.017,.08,.079]],p.coat,8)
    b.shape(0,-.272,0,[[-.13,.058,.063],[.063,.085,.09],[.139,.084,.087]],p.shade,8)
    for(let i=0;i<4;i++){
      const r=.085-.005*i
      b.shape(0,-.18-.055*i,0,[[0,r+.005,r+.01],[.014,r+.005,r+.009]],p.coat,8,[-.17,0,.12])
    }
    b.shape(0,-.373,0,[[-.036,.069,.074],[.034,.067,.07]],boot,8)
  }
}
function shoe(b){
  b.shape(0,0,0,[[-.079,.074,.146,0,-.071],[-.042,.076,.146,0,-.071],[.003,.072,.124,0,-.049],[.031,.068,.077],[.051,.066,.073]],boot,0)
  b.box(0,-.077,-.069,.157,.028,.302,sole,0,0,0,true)
  for(let j=0;j<3;j++)b.box(0,.016-j*.009,-.084-j*.019,.072,.009,.014,leather,0,-.37)
}
function sleeve(b,p,upper,near,s,kind){
  const n=near?11:7
  if(upper){
    b.shape(0,0,0,[[-.36,.061,.06],[-.297,.079,.076],[-.236,.075,.072],[-.209,.081,.083],[-.16,.09,.088],[-.075,.094,.095],[.02,.091,.09],[.069,.068,.069],[.084,.036,.041]],p.coat,n)
    if(kind!=='enemy'&&s<0){
      b.box(-.081,-.141,0,.025,.069,.119,p.shade,0,0,0,true)
      b.box(-.094,-.141,0,.007,.057,.108,0xc9c6ad)
      for(let j=-1;j<=1;j++)b.box(-.099,-.141,j*.026,.005,.019,.012,0x353537)
    }
  }else{
    b.shape(0,0,0,[[-.294,.038,.04],[-.236,.041,.044]],skin,n)
    b.shape(0,0,0,[[-.257,.058,.058],[-.186,.064,.069],[-.166,.079,.076],[-.13,.075,.073],[-.085,.082,.08],[-.03,.081,.081],[.029,.069,.073]],p.coat,n)
    b.shape(0,-.226,0,[[-.032,.059,.063],[-.017,.064,.066],[.029,.066,.068],[.033,.063,.067]],p.shade,n)
    b.shape(0,-.227,0,[[-.016,.065,.067],[.024,.066,.069]],p.coat,n)
    if(near){
      b.tube([.06,-.219,0],[.071,-.219,0],.01,.01,buckle,8)
      for(let i=0;i<5;i++)b.box(.065,-.226-i*.011,.011,.004,.005,.002,p.light)
    }
  }
}

const down=v(0,-1,0),dir=v(),pole=v(),end=v(),elbow=v(),start=v()
function bone(obj,p1,p2,length){
  obj.position.copy(p1)
  dir.subVectors(p2,p1)
  obj.scale.y=dir.length()/length
  obj.quaternion.setFromUnitVectors(down,dir.normalize())
}
function rig(parent,kind,near){
  const gun=group(parent), muzzle=group(gun)
  const guns=[0,1].map(auto=>mesh(gun,'gun'+near+auto,b=>firearm(b,auto,near),near?metal:matte))
  const slide=near?mesh(guns[0],'slide',bolt,metal):null
  const mag=near?mesh(guns[1],'mag',magazine,metal):null
  const arms=[-1,1].map(s=>{
    const hand=mesh(gun,'palm'+near+s,b=>fist(b,s,near))
    const lower=mesh(parent,'fore'+kind+near,b=>sleeve(b,kit[kind],false,near,s,kind))
    const upper=near?null:mesh(parent,'arm'+kind+s,b=>sleeve(b,kit[kind],true,false,s,kind))
    return {s,hand,upper,lower}
  })
  function grip(auto,progress,cycle=0){
    guns[0].visible=!auto;guns[1].visible=!!auto
    muzzle.position.set(0,.005,auto?-.465:-.716)
    const reload=sin(PI*progress)**2
    const handle=max(reload,cycle)
    if(near){
      const angle=handle*.78
      slide.rotation.z=angle
      slide.position.set(.014*sin(angle),.014*(1-cos(angle)),.076*handle*handle)
      mag.position.set(-.016*reload,-.128*reload**3,.009*reload)
    }
    gun.updateMatrix()
    for(const {s,hand,lower,upper} of arms){
      if(s===1){
        const pull=auto?0:handle
        hand.position.set(.036+.061*pull,-.055+.096*pull,.061+.082*pull*pull)
        hand.rotation.x=-pull*.41
      }else{
        const pull=auto?reload:0
        hand.position.set(-.019-.028*pull,-.053-.051*pull-.107*pull**3,(auto?-.235:-.26)+.139*pull)
        hand.rotation.x=pull*.49
      }
      end.copy(hand.position).applyMatrix4(gun.matrix)
      if(near){
        elbow.set(s>0?.34:-.221,-.372,s>0?-.052:-.287)
      }else{
        start.set(s*.205,.431,-.012)
        dir.subVectors(end,start)
        const dist=dir.length()
        dir.normalize()
        pole.set(s*.58,-1,.38)
        pole.addScaledVector(dir,-pole.dot(dir)).normalize()
        elbow.lerpVectors(start,end,.498).addScaledVector(pole,sqrt(max(.0007,.319**2-dist*dist*.25)))
        bone(upper,start,elbow,.315)
      }
      bone(lower,elbow,end,.319)
    }
  }
  return {gun,muzzle,grip}
}

export function makeSoldier(kind='hero',variant=0){
  const root=group(),hips=group(root),chest=group(hips),p=kit[kind]
  const id=abs(variant|0)%6
  mesh(chest,'chest'+kind+(id%2),b=>tunic(b,kind,id))
  const face=mesh(chest,'head'+kind+(id%3),b=>head(b,kind,id))
  const legs=[-1,1].map(s=>{
    const thigh=group(hips,s*.093,0,0),calf=group(thigh,0,-.417,0),foot=group(calf,0,-.41,0)
    mesh(thigh,'upper'+kind,b=>trouser(b,p,true))
    mesh(calf,'lower'+kind,b=>trouser(b,p,false))
    mesh(foot,'boots',shoe)
    return {s,thigh,calf,foot}
  })
  const {gun,muzzle,grip}=rig(chest,kind,false)
  let phase=id*.19,prev=-1,run=0,ready=0
  function pose(time=0,speed=0,aimPitch=0,recoil=0,death=0,reload=0,weapon=0){
    const dt=max(0,min(.12,time-prev));prev=time
    const fall=death*death*(3-2*death),alive=1-fall
    run+=(min(1,max(0,speed))-run)*min(1,dt*11)
    phase=(phase+dt*(1.01+.98*run))%1
    ready=max(recoil,ready-dt*1.15)
    const stride=run*alive,roll=sin(phase*tau)*stride,breath=sin(time*2.4+id)*alive
    const height=.89-.047*stride-.036*stride*cos(phase*tau*2-1.1)+.002*breath
    hips.position.set(roll*.029,height*alive+.171*fall,.16*fall)
    hips.rotation.set(fall*1.48,fall*(id%2?-.22:.17),fall*(id%2?.24:-.15))
    for(const {s,thigh,calf,foot} of legs){
      const t=(phase+(s>0?.5:0))%1,back=(t-.39)/.61
      const lift=back>0?sin(back*PI):0
      const z=s*.109*(1-stride)+stride*.369*(t<.39?t*2/.39-1:cos(back*PI))
      const h=height-.091-lift*stride*(.239+.074*cos(back*PI))
      const bend=acos(min(.999,sqrt(h*h+z*z)/.827))
      const angle=atan2(-z,h)
      thigh.rotation.set((angle+bend)*alive+fall*(s>0?.22:.55),0,s*(.064-.027*stride+.16*fall))
      calf.rotation.x=-2*bend*alive-(s>0?.27:.88)*fall
      foot.rotation.set((-angle+bend-.86*lift*stride)*alive-.62*fall,-s*(.123+.27*fall),0)
    }
    const pitch=aimPitch*alive,load=sin(PI*reload),rest=(1-min(1,ready*5))*alive
    const lean=-.058-.146*stride+.3*pitch+.049*recoil-.11*load
    chest.rotation.set(lean,-.104+roll*.086,-roll*.044-.02*breath+.17*fall)
    face.position.set(.011+.039*ready,.598-.029*ready,-.036)
    face.rotation.set(pitch*.64-lean-.29*load,.122-roll*.071,-.05+.25*fall)
    // Shoulder pivot keeps the stock seated. Arm IK then follows the grips.
    gun.rotation.set(pitch-lean+.075*recoil-rest*(.114+.33*stride)+load*.14-.22*fall,
      .114+.27*load+rest*(.204+.468*stride)+fall*1.28,-.407*load-.112*stride-.55*fall,'YXZ')
    gun.position.set(0,0,-.301).applyQuaternion(gun.quaternion)
    gun.position.x+=.146+.052*stride
    gun.position.y+=.525-.059*stride+.008*breath-.089*load-.238*fall
    gun.position.z+=-.071+.031*recoil-.077*load
    grip(weapon,reload)
  }
  pose()
  return {root,muzzle,pose}
}
export function makeHands(){
  const root=group(),{gun,muzzle,grip}=rig(root,'hero',true)
  root.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=false})
  let prev=-1,run=0,phase=0,last=0,swap=0,shot=-10,kickBefore=0
  function pose(time=0,speed=0,aimPitch=0,recoil=0,death=0,reload=0,weapon=0,ads=0){
    const dt=max(0,min(.12,time-prev));prev=time
    if(weapon!==last){swap=1;last=weapon}
    swap=max(0,swap-4.5*dt)
    run+=(min(1,max(0,speed))-run)*min(1,dt*10)
    phase=(phase+dt*(1.01+.98*run)*tau)%tau
    const load=sin(PI*reload),hip=1-ads*(1-load)
    const walk=run*hip,shift=sin(phase)*walk,lift=cos(phase*2)*walk
    const kick=recoil*(weapon?.72:1)
    if(!weapon&&kick>kickBefore+.08)shot=time
    kickBefore=kick
    const cycle=weapon?0:sin(PI*min(1,max(0,(time-shot-.067)/.35)))**2
    gun.position.set(
      (.142+.004*sin(time*2))*hip+.014*shift-.036*load,
      -.064-(.096+.003*sin(time*2.41))*hip-.01*lift+.017*kick-.009*load-.17*swap-.42*death-.013*cycle,
      -.403+.052*hip+.043*kick+.011*lift-.19*load-.058*swap)
    gun.rotation.set(.066*hip+.007*lift+.078*kick+.236*load-.317*swap,
      (weapon?.167:.134)*hip+.018*shift+.302*load,
      -.029*hip-.052*shift+(weapon?-.52:.49)*load+.024*kick+.061*cycle,'YXZ')
    grip(weapon,reload,cycle)
  }
  pose()
  return {root,muzzle,pose}
}
