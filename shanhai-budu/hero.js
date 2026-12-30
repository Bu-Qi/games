// a jointed traveller. Coordinates in metres, Y up, +Z forward.
import * as T from './three.js'
export function createHero(){
 const V=T.Vector3, PI=Math.PI, {cos:C,sin:S,pow:P}=Math, tau=2*PI
 const gold=0xfbc770, bronze=0x946033, glint=0xffeeb1, jade=0x52ffe8, teal=0x159590, navy=0x112942, ink=0x132034, dark=0x090c19, snow=0xfff7dc, pearl=0xe5f5eb, skin=0xffc59e, lip=0xb05d57, red=0xd33127
 const material=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:20,specular:0x2a3040})
 const palette=new Map()
 function color(c){if(c.isColor)return c;if(!palette.has(c))palette.set(c,new T.Color(c));return palette.get(c)}
 const mix=(a,b,t)=>color(a).clone().lerp(color(b),Math.max(0,Math.min(1,t)))
 const group=(p,x=0,y=0,z=0)=>{const o=new T.Group();o.position.set(x,y,z);p?.add(o);return o}
 const root=group(), hips=group(root,0,.973), torso=group(hips,0,.07), head=group(torso,0,.47,.013)
 let vs=[],cs=[],idx=[]
 function patch(n,m,fn,col,wrap=false){
  const b=vs.length/3,k=wrap?n:n+1
  for(let j=0;j<=m;j++)for(let i=0;i<k;i++){
   const u=i/n,v=j/m,pt=fn(u,v),c=color(typeof col==='function'?col(u,v):col)
   vs.push(...pt);cs.push(c.r,c.g,c.b)
   if(j<m&&(i<n||wrap)){const a=b+i+j*k,d=b+(i+1)%k+j*k;idx.push(a,d,a+k,a+k,d,d+k)}
  }
 }
 function finish(parent){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vs,3))
  g.setAttribute('color',new T.Float32BufferAttribute(cs,3))
  g.setIndex(idx);g.computeVertexNormals()
  const mesh=new T.Mesh(g,material);mesh.castShadow=true;parent.add(mesh)
  vs=[];cs=[];idx=[]
  return g
 }
 const vec=p=>new V(...p)
 function ball(x,y,z,rx,ry,rz,c,a=0,n=12,m=8){
  patch(n,m,(u,v)=>{const k=S(PI*v),X=rx*S(u*tau)*k,Y=ry*C(PI*v);return[x+X*C(a)-Y*S(a),y+X*S(a)+Y*C(a),z+rz*C(u*tau)*k]},c,true)
 }
 // Rows of elliptical cross-sections [y,rx,rz,z,x]
 function form(rows,col,n=20){
  patch(n,rows.length-1,(u,v)=>{const [y,rx,rz,z=0,x=0]=rows[Math.round(v*(rows.length-1))];return[x+rx*S(tau*u),y,z+rz*C(tau*u)]},col,true)
 }
 function band(y,h,x,z,c,off=0){form([[y-h/2,x,z,off],[y+h/2,x,z,off]],c,24)}
 function line(pts,r,col,n=5,m=pts.length*2){
  const path=new T.CatmullRomCurve3(pts.map(vec)), frames=path.computeFrenetFrames(m,false),p=path.getSpacedPoints(m)
  patch(n,m,(u,v)=>{const j=Math.round(v*m),d=typeof r==='function'?r(v):r
   return p[j].clone().addScaledVector(frames.normals[j],d*C(u*tau)).addScaledVector(frames.binormals[j],d*S(u*tau)).toArray()
  },col,true)
 }
 function gem(x,y,z,s,c=jade){ball(x,y,z,s,s*1.55,s*.75,gold,0,6,4);ball(x,y,z+Math.sign(z)*s*.44,s*.8,s*1.31,s*.56,c,0,6,4)}
 // boots, fitted inner trousers and articulated knees
 const legs=[],arms=[]
 for(const d of [-1,1]){
  const leg=group(hips,.072*d),knee=group(leg,0,-.437),ankle=group(knee,0,-.431)
  form([[.04,.056,.051],[0,.061,.062],[-.12,.067,.065],[-.29,.066,.071],[-.37,.064,.074],[-.401,.069,.069],[-.44,.054,.056]],navy,14)
  finish(leg)
  ball(0,0,0,.055,.057,.057,navy)
  form([[-.01,.055,.057],[-.07,.063,.073,-.01],[-.17,.058,.069,-.012],[-.3,.046,.049],[-.39,.039,.043],[-.448,.046,.049]],ink,14)
  for(const h of [-.06,-.078,-.335,-.371]) band(h,.008,h>-.2?.065:.047,h>-.2?.076:.051,gold,h>-.2?-.01:0)
  line([[0,-.05,.063],[0,-.19,.058],[0,-.383,.048]],.003,bronze)
  finish(knee)
  form([[.044,.04,.047],[0,.047,.062,.01],[-.041,.055,.116,.044],[-.041,.052,.14,.067],[-.071,.053,.138,.067],[-.091,.054,.133,.066],[-.102,.047,.129,.066],[-.102,0,0,.066]],(u,v)=>v<.57?ink:v<.8?0x705341:dark)
  line([[-.042,-.052,.14],[0,-.042,.188],[.042,-.052,.14]],.004,gold)
  finish(ankle);legs.push({leg,knee,ankle,d})
 }
 // Tailored jacket and overlapping lapels
 const jacket=(u,v,e=0)=>{
  const a=u*tau,y=.448*v,pleat=.004*(S(13*a+4*v)+.61*S(19*a-7*v))*(1-v)
  const x=.13+.052*v+.011*S(PI*v*v)-.071*P(v,15),z=.094+.021*S(PI*v*.72)-.051*P(v,9)
  return [(x+pleat+e)*S(a),y,(z+pleat+e)*C(a)]
 }
 patch(38,20,jacket,(u,v)=>mix(0x94b4b8,snow,.26+.74*S(PI*v*.82)-.14*C(u*tau*11+4*v)),true)
 form([[.397,.068,.068],[.462,.057,.055],[.516,.049,.047,.017],[.581,.06,.064,.017]],skin)
 form([[.352,.097,.106],[.429,.087,.092],[.471,.072,.065,.003],[.476,.055,.05,.005]],navy)
 band(.468,.007,.076,.068,gold,.002)
 form([[.433,.136,.075],[.445,.119,.068],[.454,.082,.063]],0xe4dfcd)
 for(const d of [1,-1]){
  const end=d===1?.106:.043
  const collar=(u,v,h=0)=>{
   const a=d*(.169-.348*v-.086*u),y=.448+(end-.448)*v-.013*u
   const p=jacket(a,y/.448,.009+h+(d<0?.006:0))
   return [p[0],p[1],p[2]+.026*P(1-v,4)]
  }
  patch(14,23,collar,u=>u<.072||u>.92?gold:u>.84||u<.17?teal:navy)
  patch(1,23,(u,v)=>collar(.244+.031*u,v,.001),gold)
  // Shoulder crane and cloud trim followed by a braided back sash.
  const arc=(u,v,h=0)=>jacket(.5+d*(.185-.34*v+.062*(u-.5)),.953-.79*v,.007+h+(d<0?.004:0))
  patch(11,23,arc,(u,v)=>u<.095||u>.905?gold:u<.2||u>.8?0x206976:navy)
  for(let i=0;i<8;i++)patch(2,3,(u,v)=>arc(.5+.19*(u-.5)*S(PI*v),.12+i*.091+v*.051,.002),gold)
  for(let i=0;i<4;i++){
   const plume=(u,v)=>jacket(.5+d*(.102+.023*i-.054*v+.013*S(v*PI*2)+.007*u),.828-.43*v-.032*i,.002)
   patch(1,18,plume,i%2?gold:bronze)
  }
 }
 gem(0,.238,-.131,.025)
 band(.038,.136,.151,.114,ink)
 for(const h of [-.03,.05,.093])band(h,.009,.154,.116,gold)
 band(.012,.04,.157,.118,0x194b57)
 for(const d of [-1,1]){gem(0,.021,.115*d,.028);for(let i=0;i<6;i++)ball(.034*S(i*PI/3),.021+.047*C(i*PI/3),.117*d,.008,.009,.009,gold,0,6,4)}
 for(let i=0;i<12;i++)ball(.155*S(i*tau/12),.073,.115*C(i*tau/12),.009,.009,.009,gold,0,6,4)
 finish(torso)
 // Split layered silk and brocade. A continuous local wind field moves all trim with the fabric.
 const rig=[]
 function cloth(parent,fn){const g=finish(parent),pos=g.attributes.position;rig.push({g,pos,src:pos.array.slice(),fn});g.computeBoundingSphere();g.boundingSphere.radius+=.62}
 for(const d of [-1,1]){
  function gown(a,b,offset,length,mode){
   const point=(u,v,lift=0)=>{
    const ang=a+(b-a)*u
    const pleat=.014*S(ang*13+v*1.7)*v+.004*S(ang*22-v)*v
    const flare=offset+pleat+lift
    const w=.118+.17*v+.001*v*v+flare-.84*offset*P(1-v,3)
    const depth=.098+.18*v+.07*v*v+flare-.78*offset*P(1-v,3)
    return [d*(S(ang)*w+.009*v),.075-v*(length+.037*S(ang*3+.5)+.046*S(PI*u)+.023*S(ang*5)),C(ang)*depth-.088*v*v]
   }
   patch(mode===0?18:30,16,point,(u,v)=>{
     const f=(.774+.22*C((a+(b-a)*u)*13+v*1.7))*(.64+.42*S(PI*v*.92))
     return (mode===0?mix(ink,teal,v*.52):mode===1?mix(navy,teal,v*.55):mix(pearl,0x179c9c,P(v,3.95))).multiplyScalar(f)
   })
   if(!mode)return
   const edge=(u,v,lift=.004)=>point(u,v,lift)
   patch(32,3,(u,v)=>edge(u,.908+v*.092),mode===1?ink:navy)
   for(const y of [.907,.925,.989])patch(32,1,(u,v)=>edge(u,y+.009*v,.009),y===.925?teal:gold)
   for(const side of [0,1]){
    patch(3,16,(u,v)=>point(side+(side?-1:1)*u*.061,v,.005),navy)
    for(const x of [.009,.057])patch(1,16,(u,v)=>point(side+(side?-1:1)*(x+.009*u),v,.007),gold)
   }
   if(mode===2){
    // growing, curled golden fern motif with falling leaves
    for(let j=0;j<2;j++){
     const off=.15+j*.53
     patch(2,24,(u,v)=>point(off+.13*S(v*PI*2.4)+.018*u,.89-.36*v,.008),gold)
     for(let i=0;i<6;i++){
      const l=i%2?1:-1,k=.11+i*.125
      patch(2,6,(u,v)=>point(off+.13*S(k*PI*2.4)+l*(v*.105+.061*(u-.5)*S(PI*v)),.89-.36*k-.072*v,.009),i%2?glint:gold)
     }
    }
   }
  }
  gown(.011,PI+.008,0,.765,0);gown(.12,2.98,.015,.824,1)
  gown(.38,2.11,.033,.63,2);gown(1.86,PI-.04,.045,.766,2)
  cloth(hips,(a,i,x,y,z,t,step,sw,walk,atk)=>{
   const l=Math.max(.075-y,0),q=l*l,front=z>0?1:0
   const stride=step*d*.4+atk*d*.28,arc=Math.max(0,d*C(phase))*walk
   const knee=(.41*arc*arc+.245*atk+.032)*Math.min(1,l*5)*Math.max(0,.49-Math.abs(l-.46))
   const sign=Math.tanh(z*9)
   a[i]=x+q*(.038*S(t*2+z*4)+.021*S(t*3+y*7)+d*.025)+l*atk*d*.117
   a[i+1]=y+q*(.026*S(t*2.7+x*6+y*5)+.079*sw)
   a[i+2]=z+l*(stride-.031*sw)+q*(.043*S(t*1.9+y*6+x*7)-.048*sw)+front*knee+.024*sign*Math.min(1,l*5)
  })
 }
 // Sleeves and forearms are linked at the elbow. Hand and blade share wrist space.
 for(const d of [-1,1]){
  const shoulder=group(torso,.172*d,.379),elbow=group(shoulder,0,-.318),wrist=group(elbow,0,-.265)
  ball(-d*.021,.001,0,.056,.056,.067,0xdacebf)
  form([[.021,.041,.046],[0,.049,.05],[-.108,.054,.062],[-.247,.061,.07],[-.318,.055,.062],[-.355,.046,.05],[-.365,0,0]],0x758f99)
  // Two overlapping open silk bell sleeves; the lower one carries a mountain border.
  for(const j of [0,1]){
   const sleeve=(u,v,e=0)=>{
    const a=u*tau,k=.5+.5*d*S(a),pleat=.011*v*C(a*7+v*3)+.006*v*S(a*13+v*3)
    const f=(j?.064+.063*Math.sqrt(v):.003+.103*Math.sqrt(1-P(1-v,5)))+pleat+e
    return [(f*(.71+.21*k))*S(a)+d*(j?.009:-.022+.034*v),.083-j*.164-(j?.301:.249)*v+v*k*.065-.014*v*C(2*a)-.014*v*S(3*a), (f+.011)*C(a)-v*v*(j?.031:.013)]
   }
   patch(44,15,sleeve,(u,v)=>{
    const a=u*tau,shade=.75+.18*S(PI*v)+.11*C(a*7+v*3)+.05*S(a*13+v*3)
    return mix(j?0xbbccd0:0xf3ebd8,snow,.4*v).multiplyScalar(shade)
   },true)
   for(const k of [.92,.984])patch(44,1,(u,v)=>sleeve(u,k+.011*v,.0028),k===.92?bronze:gold,true)
   if(!j){
    for(let i=0;i<3;i++){
     const filigree=(u,offset)=>.679+i*.061+.129*S(u*2*tau)+.051*C(u*4*tau)+offset
     patch(51,1,(u,v)=>sleeve(u,filigree(u,v*.015),.004),i===1?bronze:gold,true)
     for(let b=0;b<12;b++){
      const f=b/12+.014*i
      patch(4,4,(u,v)=>sleeve(f+.023*v,filigree(f+.023*v,-.089*v+.044*(u-.5)*S(v*PI)),.005),i===2?gold:bronze)
     }
    }
   }else{
    for(let q=0;q<2;q++){
     const ridge=u=>.579+.16*q+.086*C(4*tau*u+q)+.066*S(7*tau*u+q)+.024*S(15*tau*u)
     patch(78,5,(u,v)=>sleeve(u,ridge(u)*(1-v)+v*.92,.004+.002*q),(u,v)=>mix(q?0x1d6574:0x548990,0xc0d9d9,v),true)
     patch(78,1,(u,v)=>sleeve(u,ridge(u)+.012*v,.007+.002*q),gold,true)
    }
   }
  }
  finish(shoulder)
  ball(0,-.022,0,.054,.071,.058,navy)
  form([[-.015,.059,.061],[-.09,.059,.061],[-.104,.058,.059],[-.135,.054,.056],[-.245,.036,.037],[-.27,.041,.04]],(u,v)=>v<.3?0x213d4b:navy)
  for(const [h,r] of [[-.092,.061],[-.122,.058],[-.239,.041],[-.259,.041]])band(h,.01,r,r,gold)
  for(const k of [-1,1])line([[0,-.095,.059*k],[.039*d,-.126,.041*k],[.053*d,-.15,0],[.036*d,-.18,-.033*k],[0,-.209,-.043*k]],.003,gold)
  finish(elbow)
  ball(0,-.041,0,.034,.063,.041,skin)
  for(let i=0;i<4;i++)ball(-d*.006,-.087,.027-i*.018,.025,d<0?.026:.042-.006*Math.abs(1-i),.012,skin,.13*d,8,6)
  ball(-.016*d,-.057,.032,.021,.042,.017,skin,.46*d)
  finish(wrist)
  arms.push({d,shoulder,elbow,wrist})
 }
 const sword=group(arms[0].wrist,.01,-.073,0)
 form([[-.216,0,0],[-.205,.022,.023],[-.17,.015,.015],[.075,.015,.015],[.085,.031,.026]],ink,10)
 for(let i=0;i<10;i++)band(.064-.026*i,.008,.016,.016,gold)
 ball(0,-.194,0,.021,.043,.022,gold);gem(0,-.196,-.019,.011)
 for(const d of [-1,1]){
  line([[0,.09,0],[.042*d,.078,0],[.09*d,.098,0],[.12*d,.143,0]],v=>.022*(1-v)+.001,gold,7,9)
  line([[0,.09,0],[.027*d,.12,0],[.052*d,.136,0],[.063*d,.181,0]],v=>.016*(1-v)+.001,bronze)
  ball(0,.103,.016*d,.04,.052,.011,gold,0,7,5);gem(0,.106,.024*d,.019)
  patch(6,5,(u,v)=>[(u-.5)*.068*(1-.17*v)*(v===1?0:1),.108+v*.947,d*.012*(1-Math.abs(2*u-1))*(1-v*.8)],(u,v)=>mix(u<.5?0x154e57:0x75bfb4,u===.5?jade:0xe2fffd,v*.72))
  line([[d*.034,.114,0],[d*.031,.63,0],[d*.027,.865,0],[0,1.055,0]],.0026,glint)
  line([[0,.13,d*.012],[0,.47,d*.008],[0,.892,d*.005]],.002,jade)
  for(const h of [.17,.22,.27])line([[-.018,h,d*.009],[0,h+.039,d*.014],[.018,h,d*.009]],.0028,gold)
 }
 finish(sword)
 // Face loft with a tapered chin and cheeks, inlaid irises and brushed brows
 const shape=[
  [.012,.003,.006,.066],[.019,.024,.03,.064],[.031,.044,.048,.049],[.047,.064,.066,.034],[.066,.078,.082,.019],[.084,.087,.091,.012],[.11,.092,.098,.006],[.144,.094,.104,-.002],[.18,.095,.102,-.006],[.216,.083,.082,-.009],[.243,.048,.055,-.012],[.258,.001,.002,-.012]
 ]
 const bell=(x,w)=>Math.exp(-P(x/w,2))
 const rowAt=y=>{
  const j=Math.max(1,shape.findIndex(p=>p[0]>=y)),l=shape[j-1],r=shape[j]
  return l.map((x,i)=>x+(r[i]-x)*(y-l[0])/(r[0]-l[0]))
 }
 const faceZ=(x,y)=>{
  const [,rx,rz,cz]=rowAt(y),a=Math.abs(x)
  return cz+rz*Math.sqrt(Math.max(0,1-(x/rx)**2))
   +.012*bell(x,.011)*bell(y-.078,.011)+.0075*bell(x,.009)*bell(y-.098,.031)
   +.004*bell(a-.009,.006)*bell(y-.077,.006)
   +.002*bell(x,.021)*bell(y-.053,.007)-.0025*bell(a-.034,.022)*bell(y-.11,.012)
   +.0028*bell(a-.038,.028)*bell(y-.129,.017)+.002*bell(a-.052,.021)*bell(y-.087,.016)
 }
 // Cluster vertices around the bridge so the cheek and nose share the same surface.
 patch(48,39,(u,v)=>{
  const y=.012+v*.245,[,rx,rz,cz]=rowAt(y),ang=(u-.5)*tau-.87*S((u-.5)*tau),x=S(ang)*rx
  return [x,y,C(ang)>=0?faceZ(x,y):cz+C(ang)*rz]
 },(u,v)=>{
  const y=.012+v*.245,[,rx]=rowAt(y),a=Math.abs(S((u-.5)*tau-.87*S((u-.5)*tau))*rx)
  const c=mix(0xde8579,0xffd4ab,.95-.29*P(a/.094,2)-.47*bell(y-.153,.023)-.47*bell(y-.016,.012))
  return mix(c,0xb95357,.30*bell(a-.05,.022)*bell(y-.088,.016)+.61*bell(a-.041,.027)*bell(y-.115,.01)+.44*bell(a,.013)*bell(y-.072,.006))
 },true)
 for(const d of [-1,1]){
  ball(.09*d,.092,-.005,.015,.032,.017,skin,-.16*d)
  ball(.096*d,.089,.002,.012,.026,.014,0xe59874,-.15*d)
  const eye=(u,v)=>{
   const x=d*(.015+.043*u),y=.107+.007*u+.016*(v-.45)*S(PI*u)
   return [x,y,faceZ(x,y)+.001]
  }
  patch(14,4,eye,(u,v)=>mix(0xffefe7,0xbda8aa,v*v*.91))
  line([eye(0,1),eye(.35,1),eye(.74,1),eye(1,1),eye(1.10,.4)],v=>.0003+.0022*S(PI*v),dark)
  line([eye(0,0),eye(.38,0),eye(.73,0),eye(1,0)],.00065,0x9b584e)
  line([eye(.18,1.24),eye(.42,1.22),eye(.72,1.27),eye(.93,1.42)],.00062,0x9a5844)
  patch(20,6,(u,v)=>{
   const x=d*(.035+.00735*S(u*tau)*v),y=.111+.00783*C(u*tau)*v
   return [x,y,faceZ(x,y)+.0026-.00096*v]
  },(u,v)=>v<.55||v>.86?ink:mix(0x1f1d24,0xb2702d,.48-.5*C(u*tau)),true)
  ball(.032*d,.114,faceZ(.032,.114)+.0029,.0014,.0016,.0014,0xfffaff)
  ball(.038*d,.1075,faceZ(.038,.1075)+.0029,.00072,.00072,.0006,glint)
  patch(13,3,(u,v)=>{
   const x=d*(.012+.054*u),y=.127+.005*u+.0038*S(PI*u)+.0067*(v-.5)*S((u*.82+.18)*PI)
   return [x,y,faceZ(x,y)+.0011]
  },(u,v)=>mix(dark,0x7a4639,.28*v))
  line([[.005*d,.073,faceZ(.005,.073)+.0008],[.009*d,.0735,faceZ(.009,.0735)+.0008],[.011*d,.075,faceZ(.011,.075)+.0006]],v=>.00078*S(v*PI),0x96503e)
 }
 patch(17,5,(u,v)=>{
  const x=(u-.5)*.038,y=.052+.007*(v-.5)*S(PI*u)+.0018*C(tau*u)
  return [x,y,faceZ(x,y)+.00089]
 },(u,v)=>mix(0xe9937a,0x944a43,v))
 line([-.018,-.008,0,.008,.018].map(x=>[x,.051+.0016*P(x/.018,2),faceZ(x,.051)+.0013]),v=>.00087*S(PI*v),0x763a3d)
 // hair cap and layered flyaways
 const cap=(u,v,l=.0)=>{
  const ang=u*tau,theta=(2.79-1.51*P((C(ang)+1)*.5,2.3))*v
  return[(.104+l)*S(theta)*S(ang),.135+(.132+l)*C(theta),-.014+(.116+l)*S(theta)*C(ang)]
 }
 patch(34,13,cap,(u,v)=>mix(dark,0x212840,.35+.45*S(PI*v)))
 for(let i=0;i<27;i++){
  const a=i/27
  patch(4,14,(u,v)=>cap(a+.041*u+v*.071,.06+.94*v,.0018+.0015*S(PI*u)),(u,v)=>mix(dark,i%3===0?0x433f57:0x263451,.62*S(PI*u)*S(PI*v)))
 }
 for(const d of [-1,1]){
  for(let i=0;i<9;i++){
   const xx=.077+.003*i,yTip=-.004+.031*S(i*2.37)
   const lock=new T.CatmullRomCurve3([[.003*d,.243,.048-.004*i],[d*.061,.202,.077-i*.0037],[xx*d,.141,.066-i*.007],[d*(xx+.005),.065,.058-i*.009],[d*(.093+.003*i),yTip,.091-i*.008]].map(vec))
   patch(6,15,(u,v)=>{
    const p=lock.getPoint(v),width=.0105*(1-v*v)
    return [p.x+d*width*C(u*tau)*.61,p.y,p.z+width*S(u*tau)]
   },(u,v)=>mix(dark,i%3?0x38405b:0x322e48,.2+.16*C(2*tau*u)+.44*bell(v-.41,.053)),true)
  }
  line([[.012*d,.232,.057],[.025*d,.188,.095],[.062*d,.159,.088],[.079*d,.108,.072],[.065*d,.05,.108]],v=>.008*(1-v),dark,6,17)
  line([[.012*d,.231,.058],[.021*d,.192,.096],[.052*d,.163,.096],[.074*d,.127,.068]],v=>.005*(1-v),0x262439,5,11)
 }
 line([[-.012,.241,.061],[-.006,.188,.096],[.041,.159,.099],[.054,.126,.089]],v=>.004*(1-v),dark,6,12)
 for(let j=0;j<6;j++)line([[-.042,.229,.061],[-.011+.003*j,.199,.096],[-.042+.004*j,.164,.107-.002*j],[-.027+.005*j,.121+.008*j,.113-.002*j]],v=>.004*(1-v),j%2?dark:ink,5,11)
 ball(0,.266,-.054,.046,.055,.053,ink)
 band(.271,.05,.049,.054,navy,-.052)
 for(const h of [.249,.286])band(h,.006,.051,.058,gold,-.052)
 for(const d of [-1,1]){
  for(let j=0;j<3;j++){
   line([[0,.259,.007],[d*(.037+j*.007),.279,.001-j*.022],[d*(.052+j*.009),.312,-.023-j*.018],[d*(.058+j*.012),.345-j*.009,-.055-j*.019]],v=>.007*(1-v)+.0004,gold,6,10)
   line([[d*.021,.27,-.01],[d*.044,.306,-.014-j*.019],[d*.033,.32,-.03-j*.02],[d*.058,.34,-.055-j*.024]],v=>.005*(1-v)+.0005,bronze,6,10)
  }
  ball(.043*d,.285,-.028,.009,.018,.01,jade)
 }
 gem(0,.291,.004,.013)
 line([[-.088,.273,-.048],[.097,.273,-.048]],.003,gold)
 ball(-.082,.273,-.048,.009,.009,.009,jade)
 finish(head)
 for(let j=0;j<19;j++){
  const a=j/19*tau,k=.685+.092*S(a*3.3)+.045*C(a*9.5)
  const path=[[.034*S(a),.269+.022*C(a),-.097],[.042*S(a),.211+.04*C(a),-.19],[.063*S(a),.014+.047*C(a),-.228+.05*C(a)],[.073*S(a),-.223,-.242+.052*C(a)],[.068*S(a),-.33-k*.12,-.272+.056*C(a)],[.11*S(a)+.039,.137-k,-.364+.023*C(a)]]
  line(path,v=>.0004+.022*(.69+.34*S(PI*v))*(1-P(v,3.4)),(u,v)=>mix(dark,j%3?0x26334a:0x40374a,.24+.16*C(tau*u)+.08*S(12*v+a)+.35*bell(v-.31-.031*S(a),.042)),6,22)
  if(j%2===0)line(path.map(([x,y,z],i)=>[x*1.29+.025*S(i*2+a)*i/5,y-.013,z-.024*i/5]),v=>.0019*(1-v*v),0x242034,3,21)
 }
 cloth(head,(a,i,x,y,z,t,step,sw)=>{
  const v=.275-y
  a[i]=x+.16*v*S(3*t+3*y+z)+v*.113+v*step*.18
  a[i+1]=y+.018*v*C(t*2+z)+v*.07*sw
  a[i+2]=z-v*(.08*C(3*t+3*y+x)+.25*sw)
 })
 ball(0,.259,-.126,.047,.028,.031,red)
 for(const d of [-1,1])ball(.038*d,.265,-.113,.042,.018,.025,red,.24*d)
 finish(head)
 for(const d of [-1,1]){
  function ribbon(u,v){
   const s=.038*(u-.5)*(1-.15*v),a=v*12+d
   return[d*(.053+.089*S(PI*v)+.067*v)+.285*v+s*C(a),.267-(d===1?.636:.43)*v+.052*S(PI*v*2)+.024*Math.abs(u-.5)*P(v,7),-.12-.39*v+s*S(a)]
  }
  patch(10,29,ribbon,(u,v)=>u===0||u===1?gold:mix(red,0xfd5133,.52+.44*S(v*18)))
  cloth(head,(a,i,x,y,z,t,step,sw)=>{
   const v=.27-y
   a[i]=x+.208*v*S(3.3*t+6*y+d)+v*.201+v*step*.28
   a[i+1]=y+.18*v*C(t*3+4*x+2*y)+v*.23*sw
   a[i+2]=z-v*(.12*C(4*t+4*y+x)+.29*sw)
  })
 }
 // Carved jade and twin vermilion tassels
 const charm=group(hips,.125,.104,-.06)
 line([[0,0,0],[.056,-.105,-.034],[.069,-.18,-.066]],.006,red)
 gem(.067,-.15,-.061,.029)
 for(const d of [-1,1]){
  ball(.07+d*.016,-.206,-.069,.013,.016,.013,gold)
  line([[.066,-.161,-.066],[.07+d*.016,-.203,-.069]],.005,bronze)
  form([[-.218,.009,.01,-.07,.07+.017*d],[-.27,.014,.015,-.084,.078+.019*d],[-.368,.018,.019,-.102,.09+.025*d]],d>0?teal:pearl,9)
 }
 finish(charm)
 let last=0,phase=0
 const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)}
 function update(t,walk=0,attack=0){
  const dt=clamp(t-last);last=t
  phase+=Math.min(.085,dt)*10.1*(.67+.33*walk)
  const step=S(phase)*walk,atk=S(PI*attack),slash=smooth((attack-.16)/.35)*(1-smooth((attack-.68)/.32)),windup=smooth(attack/.21)*(1-smooth((attack-.2)/.28))
  hips.position.y=.973-.042*step*step-.067*atk+.004*S(2.7*t)
  hips.rotation.y=step*.092+windup*.21-slash*.31
  torso.rotation.x=.028+.1*walk+.145*slash+.012*S(t*2.7)
  torso.rotation.z=.038*step+.087*windup-.083*slash
  torso.rotation.y=-step*.23-.028*S(t*1.87)+.59*windup-.78*slash
  head.rotation.y=-torso.rotation.y*.58-.067*S(t*1.43)
  head.rotation.x=-.5*torso.rotation.x+.021*S(2.7*t)
  charm.rotation.x=step*.42+.083*S(4*t)+.29*atk
  charm.rotation.z=.076*C(t*2)+.21*atk
  for(const {leg,knee,ankle,d} of legs){
   const bend=.075+.78*P(Math.max(0,d*C(phase)),2)*walk+.38*atk
   leg.rotation.x=-.388*step*d-bend*.5-.28*d*atk
   leg.rotation.z=d*(.026+.156*atk)
   knee.rotation.x=bend
   ankle.rotation.x=-leg.rotation.x-bend+.52*Math.max(0,d*C(phase))*walk
  }
  for(const {shoulder,elbow,wrist,d} of arms){
   const hand=d<0
   shoulder.rotation.order='YXZ'
   shoulder.rotation.z=d*(.207+.023*S(t*2.7)+.054*walk+(hand?.65*windup+.14*slash:.76*atk))
   shoulder.rotation.y=hand?-.53*windup+1.18*slash:-.11*atk
   shoulder.rotation.x=.09+step*d*(hand?.27:.48)+(hand?-1.94*windup-1.19*slash:.83*atk)
   elbow.rotation.x=-.254-.084*step*d-.27*walk-.022*C(t*2.7)-(hand?.68*windup:.33*atk)
   wrist.rotation.x=-.04
  }
  sword.rotation.order='YZX'
  sword.rotation.z=-.18-.34*windup+.23*slash
  sword.rotation.x=-1.975-.21*step+.24*walk-.674*windup-1.227*slash
  sword.rotation.y=.735-.739*windup-.094*slash
  for(const {g,pos,src,fn} of rig){
   const a=pos.array
   for(let i=0;i<a.length;i+=3)fn(a,i,src[i],src[i+1],src[i+2],t,step,walk+atk*.72,walk,atk)
   pos.needsUpdate=true
   // Dynamic silhouettes use baked normals.
  }
 }
 update(0);return {root,update}
}
