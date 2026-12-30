// Neon Bay — original modular vehicle coachwork. Metres, Y up, -Z forward.
// Each chassis shares its buffers across all paint variants.
const kits = new Map(), paints = {sport:0xfa3544,sedan:0x2b97b8,taxi:0xffb41f,police:0x1c223c,van:0x22b4b1,muscle:0xaa58d6};
const rubber=0x151424, charcoal=0x252437, steel=0x64687d, silver=0xbbc4da,
  chrome=0xf8edf1, gold=0xffab4c, ice=0x96f9ff, asphalt=0x0c0d19;
let basics;

function createKit(T, type){
  const sport=type==='sport', van=type==='van', police=type==='police',
    taxi=type==='taxi', muscle=type==='muscle', saloon=!(sport||muscle||van);
  const colors=new Map();
  function rgb(c){
    if(!colors.has(c)) colors.set(c,new T.Color(c).toArray());
    return colors.get(c);
  }
  // Flat facets with per-corner tints. One draw per finish.
  function layer(){
    const positions=[], colors=[];
    function vertex(v,c){positions.push(...v); colors.push(...rgb(c))}
    function quad(a,b,c,d,ca,cb=ca,cc=ca,cd=ca){
      vertex(a,ca);vertex(b,cb);vertex(c,cc);
      if(d){vertex(a,ca);vertex(c,cc);vertex(d,cd)}
    }
    function box(x,y,z,w,h,d,c){
      const X=w*.5,Y=h*.5,Z=d*.5;
      const a=[x-X,y-Y,z-Z], b=[x+X,y-Y,z-Z], e=[x+X,y-Y,z+Z], f=[x-X,y-Y,z+Z];
      const A=[x-X,y+Y,z-Z], B=[x+X,y+Y,z-Z], E=[x+X,y+Y,z+Z], F=[x-X,y+Y,z+Z];
      quad(a,b,e,f,c);quad(A,F,E,B,c);quad(a,A,B,b,c);quad(b,B,E,e,c);quad(e,E,F,f,c);quad(f,F,A,a,c)
    }
    function bar(a,b,w,c,depth=w){
      const A=new T.Vector3(...a), B=new T.Vector3(...b), D=B.clone().sub(A).normalize(),
        u=new T.Vector3().crossVectors(D,Math.abs(D.y)<.95?new T.Vector3(0,1,0):new T.Vector3(0,0,1)).normalize(),
        v=new T.Vector3().crossVectors(u,D).normalize();
      function rim(p){return [[1,1],[1,-1],[-1,-1],[-1,1]].map(([m,n])=>p.clone().addScaledVector(u,m*w/2).addScaledVector(v,n*depth/2).toArray())}
      const lo=rim(A), hi=rim(B);
      for(let i=0;i<4;i++){let n=(i+1)%4;quad(lo[i],lo[n],hi[n],hi[i],c)}
      quad(...lo,c);quad(...hi,c)
    }
    function finish(){
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      g.computeVertexNormals();g.computeBoundingSphere();return g;
    }
    return {quad,box,bar,finish}
  }
  const trim=layer(), shell=layer(), lights=layer(), blue=layer(), red=layer(), wheel=layer();
  const {box,quad,bar}=trim, W=0xffffff;
  const axles=van?[-1.56,1.46]:sport?[-1.48,1.44]:[-1.42,1.42];
  // Cross sections: station, beam, deck height.
  const profile=sport?
    [[-2.34,.902,.577],[-2.125,1.005,.687],[-1.56,1.042,.834],[-1.18,1.027,.843],[-.78,.994,.817],[.32,.981,.797],[.93,1.041,.847],[1.45,1.065,.896],[2.12,1.035,.858],[2.34,.98,.824]]:
    van?[[-2.34,.938,1.017],[-2.195,1.01,1.105],[-1.49,1.028,1.135],[1.96,1.028,1.135],[2.34,.965,1.11]]:
    muscle?[[-2.34,.98,.793],[-2.15,1.035,.877],[-1.53,1.056,.921],[-.84,1.019,.894],[.29,.992,.879],[1.415,1.061,.967],[2.06,1.031,.944],[2.34,.978,.924]]:
    [[-2.34,.94,.817],[-2.1,1.019,.89],[-1.36,1.034,.927],[-.82,1.005,.935],[.36,1.003,.912],[1.45,1.032,.933],[2.09,1.009,.912],[2.34,.947,.876]];
  function station(z){
    for(let i=1;i<profile.length;i++){
      let a=profile[i-1],b=profile[i];
      if(z<=b[0]+.0001){let f=(z-a[0])/(b[0]-a[0]);return [a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]}
    }
    return profile.at(-1).slice(1)
  }
  const samples=profile.map(t=>t[0]);
  for(const axle of axles){
    samples.push(axle-.411,axle+.411);
    for(let j=0;j<=12;j++)samples.push(axle+.394*Math.cos(j*Math.PI/12))
  }
  samples.sort((a,b)=>a-b);
  const bottom=van?.201:.144;
  for(const s of [-1,1]){
    let prev;
    for(const z of samples){
      const [w,h]=station(z), gap=Math.min(...axles.map(a=>Math.abs(z-a)));
      const arch=gap<=.3941?.346+Math.sqrt(Math.max(0,.394**2-gap*gap)):bottom;
      const shoulder=Math.max(arch+.022,h-.098);
      const ring=[[0,h],[.765*w,h],[.919*w,h-.025],[w,shoulder],[w-.012,Math.max(arch+.013,shoulder-.162)],
        [w-.044,Math.max(arch+.006,bottom+.087)],[w-.061,arch],[.715,arch],[.715,bottom],[0,bottom]].map(([x,y])=>[s*x,y,z]);
      if(prev){
        for(let k=0;k<ring.length-1;k++){
          (k<6?shell:trim).quad(prev[k],ring[k],ring[k+1],prev[k+1],k>=6?asphalt:k===4?0xf4e5ed:k===5?0xc6c2d0:W)
        }
      } else {
        for(let k=0;k<3;k++) shell.quad(ring[k],ring[k+1],[ring[k+1][0],bottom,z],[ring[k][0],bottom,z],W)
      }
      prev=ring;
    }
    for(let k=0;k<3;k++)shell.quad(prev[k],prev[k+1],[prev[k+1][0],bottom,2.34],[prev[k][0],bottom,2.34],W);
    // Front and rear arch brightwork.
    for(const a of axles){
      let old;
      for(let i=0;i<=12;i++){
        const t=i*Math.PI/12, z=a+.394*Math.cos(t),y=.346+.394*Math.sin(t),w=station(z)[0];
        const p=[s*(w-.04),y,z],q=[s*(w+.001),y+.026,z];
        if(old) trim.quad(old[0],old[1],q,p,sport||muscle?0x322b3a:steel);
        old=[p,q]
      }
    }
    box(s*.954,bottom+.045,0,.089,.088,2.01,sport?charcoal:steel);
    shell.box(s*.981,bottom+.108,0,.046,.045,2.02,W)
  }
  // Glazed canopy, roof edge chrome and pillars.
  // foot/front/roof aft/rear deck z, lower glass y, roof height, half-widths
  const [za,zb,zc,zd,l,r,u,v]=sport?[-1.07,-.232,.54,1.676,.813,1.252,.87,.704]:
    van?[-2.13,-1.646,2.207,2.32,1.084,2.052,.975,.903]:
    muscle?[-.86,-.19,.713,1.687,.889,1.393,.878,.733]:
    [-1.158,-.59,.85,1.39,.912,1.492,.891,.761];
  const lower=0x183754, sky=0x496488, sunset=0xe8989d;
  const windowPanel=(z1,z2,isBack)=>{
    const a=[-u,l,z1],b=[u,l,z1],c=[v,r,z2],d=[-v,r,z2];
    quad(a,b,c,d,0x142339,lower,sky,0x805774);
    bar(a,b,.042,asphalt);bar(c,d,.042,asphalt);
    const line=(f,x)=>[x*(u+(v-u)*f),l+(r-l)*f+.002,z1+(z2-z1)*f+(isBack?.003:-.003)];
    // A warm stripe of the reflected sky.
    quad(line(.63,-.99),line(.63,.33),line(.83,.71),line(.83,-.99),0x975f7b,0x495979,0x7e728e,0xd3878b);
    if(!isBack||saloon||van){
      // Interior silhouettes behind the tinted windscreen.
      function dash(f,x){
        const p=line(f,x);p[2]+=(isBack?1:-1)*.002;return p
      }
      for(const s of [-1,1]){
        const x=s*.52, base=van?.19:.28, y=base+.177;
        quad(dash(0,x-.316),dash(0,x+.316),dash(base,x+.213),dash(base,x-.213),0x13223b,0x14213a,0x24334d,0x24334d);
        quad(dash(base,x-.123),dash(base,x+.123),dash(y,x+.119),dash(y,x-.119),0x223149,0x223149,0x303958,0x303958)
      }
      quad(dash(0,-.99),dash(0,.99),dash(.124,.89),dash(.124,-.89),0x111d35);
      if(!isBack){
        for(let j=0;j<8;j++){
          let f=t=>dash(.128+.133*Math.sin(t),-.516+.176*Math.cos(t));
          bar(f(j*Math.PI/8),f((j+1)*Math.PI/8),.017,0x101b2d)
        }
        for(const s of [-1,1])bar(line(.027,s*.45-.28),line(.12,s*.45+.169),.019,asphalt)
      }
    }
  };
  windowPanel(za,zb,false);windowPanel(zd,zc,true);
  shell.box(0,r+.014,(zb+zc)/2,2*v+.02,.054,zc-zb+.021,W);
  shell.box(0,r+.044,(zb+zc)/2,2*v-.132,.02,zc-zb-.10,W);
  for(const s of [-1,1]){
    const side=(z,f=0,eps=0)=>[s*(u+(v-u)*f+eps),l+(r-l)*f,z];
    let a=side(za),b=side(zb,1),c=side(zc,1),d=side(zd);
    quad(a,b,c,d,0x13253b,0x616484,0x87647e,0x112740);
    bar(a,d,.048,asphalt);bar(b,c,.045,asphalt);
    shell.bar(a,b,.068,W,.058);shell.bar(c,d,.069,W,.057);
    shell.bar(b,c,.057,W,.051);
    const k=van?-.73:sport?.37:muscle?.39:.11;
    bar(side(k),side(k-.047,1),van?.103:.066,rubber);
    bar(side(za+.1),side(zd-.085),.024,saloon?silver:rubber);
    quad(side(zb+.289,.947,.004),side(zb+.572,.947,.004),side(zb+.131,.043,.004),side(zb-.104,.043,.004),0x966f86,0x745e7b,0x28425f,0x3b4e73);
    if(sport||muscle){
      shell.quad(side(zd-.53,.014,.008),side(zc-.026,.99,.009),side(zc+.111,1,.012),side(zd+.092,.004,.018),W);
      shell.quad(side(zd+.092,.004,.018),side(zc+.111,1,.012),[s*.94,l+.017,zd+.255],null,W);
    }
    // Doors, mirrors, seams.
    const endDoor=van?-.75:sport?.474:muscle?.54:.123;
    const X=(z)=>s*(station(z)[0]+.003);
    for(const z of [-.91,endDoor].concat(saloon?[.984]:[])){
      const height=station(z)[1];
      quad([X(z),height-.104,z],[X(z),height-.104,z+.011],[X(z)-s*.03,.297,z+.005],[X(z)-s*.03,.297,z-.008],0x33273c)
    }
    for(let z of [endDoor-.14].concat(saloon?[.80]:[])){
      box(X(z),station(z)[1]-.174,z,.031,.046,.173,asphalt);
      box(X(z)+s*.015,station(z)[1]-.164,z,.02,.015,.138,silver)
    }
    const mz=za+.31;
    bar([s*u,l+.039,mz],[s*1.076,l+.125,mz+.02],.048,charcoal);
    (police?trim:shell).box(s*1.079,l+.149,mz,.171,.112,.136,police?rubber:W);
    box(s*1.079,l+.147,mz+.072,.138,.076,.011,0x99bad3);
    if(sport){
      // Triangular side scoops and contrasting slats.
      quad([s*.988,.308,.225],[s*1.025,.665,.765],[s*1.055,.68,1.079],[s*1.007,.319,.974],charcoal,asphalt,asphalt,charcoal);
      for(let i=0;i<4;i++)shell.bar([s*(.983+i*.015),.344+i*.078,.248+i*.119],[s*(1.018+i*.009),.348+i*.078,.988],.025,W,.025)
    }
    if(saloon||van){
      const y=van?.95:.532;
      box(s*.995,y,0,.032,.063,2.006,asphalt);
      box(s*1.013,y+.014,0,.008,.013,1.983,silver)
    }
    if(van){
      // Teal surf van with high-level wrap stripe and rear quarters.
      shell.quad(side(-.77,0,.011),side(-.766,1,.011),side(2.211,1,.011),side(2.34,0,.011),0xf3eacb);
      quad(side(-.70,0,.018),side(-.71,1,.018),side(2.207,1,.018),side(2.324,0,.018),0xffefdc);
      quad(side(.55,.29,.025),side(.55,.814,.025),side(1.9,.814,.025),side(1.924,.29,.025),lower,sky,0x8b738a,asphalt);
      for(const [i,col] of [0xee6d66,0xffac4e,0xffdf94].entries()){
        const y=.821+i*.076;
        quad([s*1.038,y,-2.135],[s*1.038,y+.074,-2.135],[s*1.037,y+.074,2.097],[s*1.037,y,2.097],col)
      }
      bar(side(-.76),side(-.76,1),.057,chrome)
    }
    if(police){
      quad([s*1.004,.266,-1.01],[s*1.016,.833,-1.01],[s*1.032,.814,1.01],[s*1.012,.266,1.01],0xf7f3ee);
      box(s*1.026,.401,.006,.021,.116,2.005,0x213465);
      box(s*1.038,.466,.006,.015,.024,2.005,gold);
      for(const dz of [-.429,.541])quad([s*1.045,.643,dz-.156],[s*1.045,.782,dz],[s*1.045,.643,dz+.156],[s*1.045,.454,dz],0xffdc87,0xffd95f,0xc57c30,0xffe89f);
    }
    if(taxi){
      for(let i=0;i<18;i++)box(s*(1.01+.019*Math.abs(i-9)/9),.607+.055*(i%2),-.93+i*.109,.022,.055,.109,asphalt)
    }
  }
  function letters(word,y,z,w,h,col,side=1){
    const font={N:[7,5,5,5,5],E:[7,4,7,4,7],O:[7,5,5,5,7],T:[7,2,2,2,2],A:[2,5,7,5,5],X:[5,5,2,5,5],I:[7,2,2,2,7],P:[7,5,7,4,4],L:[4,4,4,4,7],C:[7,4,4,4,7]};
    const width=w/(word.length*4-1),height=h/5;
    const flat=(x1,y1,x2,y2)=>quad([x1*side,y1,z],[x2*side,y1,z],[x2*side,y2,z],[x1*side,y2,z],col);
    [...word].forEach((letter,i)=>{
      const x=-w/2+4*i*width,Y=y+h/2;
      if(letter==='N'){
        flat(x,Y-h,x+width*.67,Y);
        flat(x+width*2.33,Y-h,x+3*width,Y);
        quad([x*side,Y,z],[(x+width*.9)*side,Y,z],[(x+3*width)*side,Y-h,z],[(x+2.1*width)*side,Y-h,z],col);
      }else font[letter].forEach((mask,j)=>{
        for(let k=0;k<3;k++)if(mask&(4>>k))flat(x+width*k,Y-height*(j+1),x+width*(k+1),Y-j*height)
      })
    })
  }
  const tailY=van?.765:sport?.593:muscle?.656:.642;
  const faceY=van?.768:sport?.422:muscle?.602:.634;
  // Deeply recessed tail panel, sequential lamps, impact strips and plate.
  box(0,tailY,2.349,van?1.86:1.918,van?.377:.254,.032,rubber);
  box(0,tailY-.114,2.37,1.893,.015,.012,steel);
  box(0,tailY+.119,2.369,1.88,.011,.018,silver);
  box(0,tailY,2.37,.497,.21,.031,chrome);
  box(0,tailY,2.389,.469,.189,.012,0x152440);
  letters('NEON',tailY-.012,2.398,.364,.115,0xffedac);
  box(0,tailY+.068,2.398,.293,.013,.004,0xfd788a);
  if(police)letters('POLICE',tailY+.19,2.354,.59,.105,W);
  box(0,faceY,-2.352,1.797,sport?.138:.23,.039,rubber);
  for(let i=0;i<4;i++)box(0,faceY-.048+i*.03,-2.379,.833,.008,.012,i===3?silver:steel);
  for(const s of [-1,1]){
    box(.679*s,faceY,-2.374,.423,sport?.093:.16,.031,0xffecc5);
    box(.676*s,faceY,-2.393,.014,sport?.093:.16,.012,steel);
    box(.841*s,faceY-.123,-2.356,.14,.048,.039,gold);
    const count=muscle?3:sport?5:2;
    for(let j=0;j<count;j++){
      const step=.456/count, x=s*(.441+step*(j+.5));
      lights.box(x,tailY,2.375,step-.013,van?.189:.138,.019,W);
      if(!muscle)box(x,tailY+.014,2.389,step-.013,.017,.009,0xff999d);
    }
    box(.378*s,tailY,2.38,.074,.129,.018,0xffe8be);
    box(.378*s,tailY-.043,2.391,.073,.034,.009,0xff933f);
    // Twin pipes and diffuser.
    const px=.737*s, py=bottom+.05;
    box(px,py,2.293,.256,.10,.188,silver);box(px,py,2.393,.221,.074,.017,asphalt);
    for(let j=0;j<3;j++)box(s*(.082+j*.154),py-.02,2.229,.035,.127,.307,charcoal)
  }
  for(let s of [-1,1]){
    const y=s>0?tailY-.195:faceY-(sport?.173:.201);
    (sport||muscle?shell:trim).box(0,y,2.344*s,1.921,.103,.129,sport||muscle?W:silver);
    box(0,y-.055,2.336*s,1.883,.041,.142,rubber);
    if(!sport)box(0,y,2.416*s,1.825,.029,.012,rubber);
  }
  if(sport){
    // Transverse hatch louvers and suspended rear wing.
    for(let j=0;j<9;j++){
      const f=j/9,z=zd-(zd-zc)*f;
      box(0,l+(r-l)*f+.044,z-.042,2*(u+(v-u)*f)-.034,.035,.112,asphalt);
      box(0,l+(r-l)*f+.064,z+.012,2*(u+(v-u)*f)-.032,.009,.008,steel)
    }
    for(const s of [-1,1]){
      box(.637*s,.936,2.05,.064,.196,.134,rubber);
      shell.box(.956*s,1.034,2.111,.038,.13,.283,W);
      quad([s*.577,.624,-2.268],[s*.877,.624,-2.268],[s*.874,.693,-2.127],[s*.589,.693,-2.127],0x21233e);
      for(let j=0;j<5;j++){
        const z=1.787+.058*j;
        box(s*.331,station(z)[1]+.005,z,.42,.013,.028,asphalt);
        const hood=-1.477+j*.053;
        box(s*.286,station(hood)[1]+.003,hood,.255+j*.009,.011,.024,charcoal)
      }
    }
    shell.box(0,1.032,2.083,1.928,.061,.231,W);
    lights.box(0,1.027,2.206,.73,.032,.021,W);
    box(0,bottom,-2.19,1.971,.066,.498,asphalt);
  }
  if(muscle){
    for(const s of [-1,1]){
      for(let i=1;i<profile.length;i++){
        const [z0,,y0]=profile[i-1],[z1,,y1]=profile[i];
        quad([s*.04,y0+.005,z0],[s*.356,y0+.005,z0],[s*.356,y1+.005,z1],[s*.04,y1+.005,z1],rubber)
      }
      box(.198*s,r+.057,(zb+zc)/2,.316,.02,zc-zb,charcoal)
    }
    box(0,.966,-1.47,.634,.129,.581,asphalt);
    box(0,1.02,-1.47,.645,.026,.624,steel);
    box(0,.975,-1.762,.542,.068,.013,rubber);
    box(0,.99,2.221,1.927,.118,.178,charcoal)
  }
  if(taxi){
    box(0,r+.092,0,.676,.08,.334,rubber);
    box(0,r+.217,0,.607,.187,.286,0xffed97);
    for(const s of [-1,1])letters('TAXI',r+.224,s*.148,.427,.116,asphalt,s)
  }
  if(police){
    box(0,r+.111,.035,1.458,.112,.33,charcoal);
    for(const s of [-1,1]){
      (s<0?blue:red).box(.495*s,r+.241,.035,.445,.159,.309,W);
      box(.495*s,r+.329,.035,.414,.013,.281,silver)
    }
    box(0,r+.241,.035,.531,.142,.281,silver);
    bar([.79,.929,1.773],[.815,1.94,1.923],.017,asphalt);
    for(const s of [-1,1])box(.447*s,.494,-2.449,.047,.555,.134,charcoal)
  }
  if(van){
    box(0,1.545,2.308,.056,.942,.061,chrome);
    for(const s of [-1,1]){
      box(s*.752,2.128,.231,.053,.095,2.45,charcoal);
      box(0,2.184,s*.84+.23,1.63,.048,.05,silver);
      const col=s<0?0xef4f51:0xeeb456;
      box(s*.351,2.251,.222,.465,.081,2.15,col);
      const x=s*.351;
      for(let d of [-1,1])quad([x-.23,2.291,.222+1.073*d],[x+.23,2.291,.222+1.073*d],[x+.095,2.353,.222+1.528*d],[x-.095,2.353,.222+1.528*d],col);
      box(x,2.296,.222,.056,.011,2.15,chrome)
    }
  }
  // Solid tyres, machined rim lips and recessed five-spoke centres.
  const N=20, at=(x,rad,angle)=>[x,rad*Math.sin(angle),rad*Math.cos(angle)];
  const rim=muscle?0xffc260:silver;
  for(const [x0,r0,x1,r1,c] of [
    [-.122,.00,-.122,.337,rubber],[-.122,.337,.085,.342,asphalt],
    [.085,.342,.126,.316,rubber],[.126,.316,.13,.234,0x191b29],
    [.13,.234,.138,.212,rim],[.138,.212,.111,.195,steel],[.111,.195,.111,0,charcoal],
    [.143,.072,.143,0,sport?0xeaa748:chrome]
  ]){
    for(let j=0;j<N;j++){
      const t=2*Math.PI*j/N,b=t+2*Math.PI/N;
      wheel.quad(at(x0,r0,t),at(x1,r1,t),at(x1,r1,b),at(x0,r0,b),c)
    }
  }
  for(let j=0;j<5;j++){
    const t=j*.4*Math.PI;
    wheel.quad(at(.131,.055,t-.52),at(.136,.216,t-.14),at(.136,.216,t+.178),at(.131,.055,t+.55),rim,chrome,rim,steel)
  }
  return {body:shell.finish(),trim:trim.finish(),brakes:lights.finish(),blue:police&&blue.finish(),red:police&&red.finish(),axles,wheel:wheel.finish(),tailY}
}

function setup(T){
  const metal=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:46,specular:0x282432});
  const rubber=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  function texture(shadow){
    const n=64, pixels=new Uint8Array(n*n*4);
    for(let k=0;k<n*n;k++){
      const x=Math.abs(2*((k%n)+.5)/n-1),y=Math.abs(2*((k/n|0)+.5)/n-1);
      const d=shadow?Math.hypot(Math.max(x-.48,0),Math.max(y-.64,0)*1.48):Math.hypot(x,y);
      const a=shadow?Math.min(1,Math.max(0,1-(d/.515)**2))**2:Math.pow(Math.max(0,1-d),2);
      pixels[k*4]=pixels[k*4+1]=pixels[k*4+2]=255;pixels[k*4+3]=255*a
    }
    const t=new T.DataTexture(pixels,n,n); t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t
  }
  const shade=new T.MeshBasicMaterial({map:texture(true),color:0x140c23,transparent:true,opacity:.82,depthWrite:false});
  const plane=new T.PlaneGeometry(3.446,6.42);plane.rotateX(-Math.PI*.5);
  const halo=new T.PlaneGeometry(.96,.529,1,1).toNonIndexed();
  const other=halo.clone().translate(.677,0,0);halo.translate(-.677,0,0);
  for(const key of ['position','uv','normal']){
    const {array,itemSize}=halo.getAttribute(key);
    halo.setAttribute(key,new T.Float32BufferAttribute([...array,...other.getAttribute(key).array],itemSize))
  }
  return {metal,rubber,shade,plane,halo,glow:texture(false)}
}

export function makeCar(T,type='sport',color){
  if(!(type in paints))type='sport';
  if(!basics)basics=setup(T);
  if(!kits.has(type))kits.set(type,createKit(T,type));
  const car=new T.Group(), kit=kits.get(type), tires=[];
  const paint=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,color:color??paints[type],shininess:55,specular:0x776675});
  const lamp=c=>new T.MeshBasicMaterial({color:c,side:T.DoubleSide});
  const tail=lamp(0xfb112b);
  const glow=new T.MeshBasicMaterial({color:0xff241b,transparent:true,opacity:.46,map:basics.glow,blending:T.AdditiveBlending,depthWrite:false});
  const add=(g,m,x=0,y=0,z=0)=>{
    const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);car.add(mesh);return mesh;
  };
  add(kit.body,paint);add(kit.trim,basics.metal);add(kit.brakes,tail);
  add(basics.plane,basics.shade,0,.045,0);add(basics.halo,glow,0,kit.tailY,2.422);
  for(const z of kit.axles)for(const s of [-1,1]){
    const tire=add(kit.wheel,basics.rubber,.911*s,.343,z);
    tire.scale.x=s;tire.rotation.order='YXZ';tires.push(tire)
  }
  let left,right,roll=0,brakeState,phase;
  if(kit.red){left=lamp(0x238fff);right=lamp(0xff213d);add(kit.blue,left);add(kit.red,right)}
  car.userData.paint=paint;
  car.userData.update=(time=0,speed=0,steer=0,braking=false)=>{
    if(speed||steer||tires[0].rotation.y){
      roll=(roll-speed*Math.min(.066,Math.max(0,time-(car.userData.clock??time)))/.342)%(Math.PI*2);
      for(let i=0;i<4;i++){tires[i].rotation.x=roll;tires[i].rotation.y=i<2?steer*.47:0}
    }
    car.userData.clock=time;
    if(braking!==brakeState){
      tail.color.setHex(braking?0xff5342:0xf01632);glow.opacity=braking?.99:.43;
      brakeState=braking
    }
    if(left){
      const flash=(time*10|0)%6;
      if(flash!==phase){
        left.color.setHex(flash===0||flash===2?0x7beaff:0x1953f1);
        right.color.setHex(flash===3||flash===5?0xffaa9d:0xf51331);phase=flash
      }
    }
  };
  return car
}
