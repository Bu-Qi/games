// Neon Bay — original modular vehicle coachwork. Metres, Y up, -Z forward.
// Each chassis shares its buffers across all paint variants.
const kits = new Map(), paints = {sport:0xfa3544,sedan:0x2b97b8,taxi:0xffb41f,police:0x1c223c,van:0x22b4b1,muscle:0xaa58d6};
const rubber=0x151424, charcoal=0x252437, steel=0x64687d, silver=0xbbc4da,
  chrome=0xf8edf1, gold=0xffab4c, asphalt=0x0c0d19;
let basics;

function createKit(T, type){
  const sport=type==='sport', van=type==='van', police=type==='police',
    taxi=type==='taxi', muscle=type==='muscle', saloon=!(sport||muscle||van);
  const colors=new Map();
  function rgb(c){
    if(!colors.has(c)) colors.set(c,new T.Color(c).toArray());
    return colors.get(c);
  }
  // Keep seams sharp, average adjacent normals along the curved sections.
  function layer(){
    const positions=[], colors=[], uv=[];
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
    function decal(a,b,c,d,x,y,w,h){
      quad(a,b,c,d,0xffffff);
      const u0=x/1024,u1=(x+w)/1024,v0=1-(y+h)/512,v1=1-y/512;
      uv.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1)
    }
    function finish(smooth=false){
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
      if(uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      g.computeVertexNormals();
      if(smooth){
        const normals=g.attributes.normal, adjacent=new Map();
        for(let i=0;i<normals.count;i++){
          const key=positions.slice(i*3,i*3+3).map(n=>Math.round(n*1e5)).join(',');
          if(!adjacent.has(key))adjacent.set(key,[]);
          adjacent.get(key).push([i,new T.Vector3().fromBufferAttribute(normals,i)])
        }
        const n=new T.Vector3();
        for(const list of adjacent.values())for(const [i,a] of list){
          n.set(0,0,0);
          for(const [,b] of list){
            const f=a.dot(b);
            if(Math.abs(f)>.53)n.addScaledVector(b,Math.sign(f))
          }
          normals.setXYZ(i,...n.normalize().toArray())
        }
      }
      g.computeBoundingSphere();return g;
    }
    return {quad,box,bar,decal,finish}
  }
  const trim=layer(), shell=layer(), glass=layer(), lights=layer(), blue=layer(), red=layer(), wheel=layer();
  const {box,quad,bar}=trim, W=0xffffff;
  const axles=van?[-1.56,1.46]:sport?[-1.48,1.44]:[-1.42,1.42];
  // Cross sections: station, beam, deck height.
  const profile=sport?
    [[-2.34,.902,.553],[-2.284,.965,.608],[-2.125,1.005,.687],[-1.56,1.042,.834],[-1.18,1.027,.843],[-.78,.994,.817],[.32,.981,.797],[.93,1.041,.847],[1.45,1.065,.896],[2.07,1.045,.869],[2.25,1.02,.854],[2.315,.992,.829],[2.34,.945,.79]]:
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
      const shoulder=Math.max(arch+.016,h-.093);
      const crown=sport?.027:.015;
      const ring=[[0,h],[.556*w,h-.007],[.713*w,h+.005],[.822*w,h+crown],
        [.914*w,h+.002],[.976*w,h-.043],[w,shoulder],[w-.009,Math.max(arch+.012,shoulder-.124)],
        [w-.018,Math.max(arch+.01,shoulder-.165)],[w-.043,Math.max(arch+.006,bottom+.117)],
        [w-.057,arch],[.708,arch],[.708,bottom],[0,bottom]].map(([x,y])=>[s*x,y,z]);
      if(prev){
        const tints=[W,0xfbf9fa,W,W,W,0xf9f7fb,W,0xe7dce4,0xe3dce6,0xb8b0bf];
        for(let k=0;k<ring.length-1;k++){
          (k<10?shell:trim).quad(prev[k],ring[k],ring[k+1],prev[k+1],tints[k]??asphalt)
        }
      } else {
        for(let k=0;k<6;k++) shell.quad(ring[k],ring[k+1],[ring[k+1][0],bottom,z],[ring[k][0],bottom,z],W)
      }
      prev=ring;
    }
    for(let k=0;k<6;k++)shell.quad(prev[k],prev[k+1],[prev[k+1][0],bottom,2.34],[prev[k][0],bottom,2.34],W);
    // Front and rear arch brightwork.
    for(const a of axles){
      let old;
      for(let i=0;i<=12;i++){
        const t=i*Math.PI/12, z=a+.394*Math.cos(t),y=.346+.394*Math.sin(t),w=station(z)[0];
        const p=[s*(w-.057),y,z],q=[s*(w+.001),y+.019,z];
        if(old) shell.quad(old[0],old[1],q,p,0xa491a5,W,W,0xa491a5);
        old=[p,q]
      }
    }
    box(s*.954,bottom+.045,0,.089,.088,2.01,sport?charcoal:steel);
    shell.box(s*.981,bottom+.108,0,.046,.045,2.02,W)
  }
  // Glazed canopy, roof edge chrome and pillars.
  // foot/front/roof aft/rear deck z, lower glass y, roof height, half-widths
  const [za,zb,zc,zd,l,r,u,v]=sport?[-1.07,-.232,.54,1.676,.834,1.225,.876,.695]:
    van?[-2.13,-1.646,2.207,2.32,1.084,2.052,.975,.903]:
    muscle?[-.86,-.19,.713,1.687,.889,1.393,.878,.733]:
    [-1.158,-.59,.85,1.39,.912,1.492,.891,.761];
  const lower=0x183754, sky=0x496488;
  const windowPanel=(z1,z2,isBack)=>{
    const line=(f,x,eps=0)=>[x*(u+(v-u)*f),l+(r-l)*f+eps,z1+(z2-z1)*f+(isBack?1:-1)*(.054*(1-x*x)+eps)];
    for(let i=0;i<8;i++){
      const x=i/4-1,y=x+.25;
      glass.quad(line(0,x),line(0,y),line(1,y),line(1,x),0x18273b,0x18273b,0x253a54,0x253a54);
      bar(line(0,x),line(0,y),.032,asphalt);
      bar(line(1,x,.008),line(1,y,.008),.038,asphalt)
    }
    if(!isBack||saloon||van){
      // Interior silhouettes behind the tinted windscreen.
      function dash(f,x){
        return line(f,x,.008)
      }
      for(const s of [-1,1]){
        const x=s*.52, base=van?.19:.265, y=base+.137;
        glass.quad(dash(0,x-.316),dash(0,x+.316),dash(base,x+.213),dash(base,x-.213),0x080d17,0x080d17,0x0a101c,0x0a101c);
        for(let n=0;n<6;n++){
          const at=j=>dash(base+.047+(y-base)*.68*Math.sin(Math.PI*j/6),x+.114*Math.cos(Math.PI*j/6));
          glass.quad(dash(base,x+.114*Math.cos(Math.PI*n/6)),dash(base,x+.114*Math.cos(Math.PI*(n+1)/6)),at(n+1),at(n),0x0a101c)
        }
      }
      glass.quad(dash(0,-.99),dash(0,.99),dash(.124,.89),dash(.124,-.89),0x111d35);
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
  const roof=(x,z)=>{
    const f=Math.abs(x), bend=1-x*x;
    return [x*(v+.018),r+.014+.039*bend+.028*z*(1-z)*4-.018*Math.pow(f,8),zb+(zc-zb)*z+(z*2-1)*(.066*bend+.01)]
  };
  for(let i=0;i<10;i++)for(let j=0;j<4;j++){
    const x=i/5-1,X=(i+1)/5-1,z=j/4;
    shell.quad(roof(x,z),roof(X,z),roof(X,z+.25),roof(x,z+.25),W);
    if(j===0||j===3){
      const q=j===0?0:1,p=roof(x,q),t=roof(X,q);
      shell.quad(p,t,[t[0],r-.009,t[2]],[p[0],r-.009,p[2]],W)
    }
  }
  for(const s of [-1,1]){
    const side=(z,f=0,eps=0)=>[s*(u+(v-u)*f+eps),l+(r-l)*f,z];
    let a=side(za),b=side(zb,1),c=side(zc,1),d=side(zd);
    const pane=f=>[side(za+(zb-za)*f,f,.015*Math.sin(f*Math.PI)),side(zd+(zc-zd)*f,f,.015*Math.sin(f*Math.PI))];
    for(let i=0;i<4;i++){
      const [a,d]=pane(i/4),[b,c]=pane((i+1)/4);
      glass.quad(a,b,c,d,0x0e1627,0x172239,0x19243a,0x0e1627)
    }
    bar(a,d,.048,asphalt);bar(b,c,.045,asphalt);
    shell.bar(a,b,.068,W,.058);shell.bar(c,d,.069,W,.057);
    shell.bar(b,c,.057,W,.051);
    const k=van?-.73:sport?.37:muscle?.39:.11;
    bar(side(k),side(k-.047,1),van?.103:.066,rubber);
    bar(side(za+.1),side(zd-.085),.024,saloon?silver:rubber);
    // A black sill fills the narrow space below the curved windows.
    const ends=profile.filter(([z])=>z>za&&z<zd).map(([z])=>z);
    let previous;
    for(const z of [za,...ends,zd]){
      const point=[s*(u-.027),station(z)[1]-.055,z],lip=side(z,0,.004);
      if(previous)quad(previous[0],previous[1],lip,point,asphalt);
      previous=[point,lip]
    }
    if(sport||muscle){
      shell.quad(side(zd-.56,.014,.022),side(zc-.026,.99,.019),side(zc+.111,1,.015),side(zd+.092,.004,.018),W);
      shell.quad(side(zd+.092,.004,.018),side(zc+.111,1,.015),[s*.94,l+.017,zd+.255],null,W);
    }
    // Doors, mirrors, seams.
    const endDoor=van?-.75:sport?.474:muscle?.54:.123;
    const X=(z)=>s*(station(z)[0]+(police?.031:.003));
    for(const z of [van?-1.13:-.91,endDoor].concat(saloon?[.984]:[])){
      const height=station(z)[1];
      const seam=(offset,y,dz)=>[X(z)-s*offset,y,z+dz];
      const y=height-.104;
      quad(seam(0,y,0),seam(0,y,.006),seam(.013,y-.134,.006),seam(.013,y-.134,0),0x291e30);
      quad(seam(.013,y-.134,0),seam(.013,y-.134,.006),seam(.031,.295,-.02),seam(.031,.295,-.026),0x291e30);
      quad(seam(.031,.295,-.026),seam(.031,.295,-.02),seam(.034,.267,-.051),seam(.034,.267,-.06),0x291e30)
    }
    for(let z of [endDoor-.14].concat(saloon?[.80]:[])){
      box(X(z),station(z)[1]-.174,z,.031,.046,.173,asphalt);
      box(X(z)+s*.015,station(z)[1]-.164,z,.02,.015,.138,silver)
    }
    const mz=za+.31;
    bar([s*u,l+.039,mz],[s*1.076,l+.125,mz+.02],.048,charcoal);
    // Tapered mirrors with bright outer glass and a black seal.
    const housing=(x,y,w,h,z)=>[s*(1.073+x*w),l+.139+y*h,mz+z];
    const corners=[[-1,-.55],[-.75,-1],[.67,-1],[1,-.41],[1,.61],[.69,1],[-.65,1],[-1,.6]];
    for(let i=0;i<8;i++){
      const a=corners[i],b=corners[(i+1)%8],p=(a,z=.066)=>housing(...a,.106,.056,z);
      (police?trim:shell).quad(p(a),p(b),housing(...b,.075,.037,-.04),housing(...a,.075,.037,-.04),police?rubber:W);
      (police?trim:shell).quad(housing(...a,.075,.037,-.04),housing(...b,.075,.037,-.04),housing(0,0,0,0,-.065),null,police?rubber:W);
      const inner=a=>housing(...a,.093,.046,.069);
      quad(p(a),p(b),inner(b),inner(a),asphalt);
      glass.quad(inner(a),inner(b),housing(0,0,0,0,.073),null,0x60849f)
    }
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
      glass.quad(side(.55,.29,.025),side(.55,.814,.025),side(1.9,.814,.025),side(1.924,.29,.025),lower,sky,0x8b738a,asphalt);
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
  // Optical units sit just behind a narrow chrome bezel. Map each lens
  // separately so the lettering stays readable and reflectors mirror in pairs.
  function panel(x,y,z,w,h,...rect){
    lights.decal([x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z],...rect)
  }
  const tailH=van?.31:.246;
  box(0,tailY,2.348,1.891,tailH,.033,rubber);
  box(0,tailY-.5*tailH,2.359,1.873,.009,.021,steel);
  box(0,tailY+.5*tailH,2.363,1.83,.007,.018,silver);
  box(0,tailY,2.368,.474,.219,.014,charcoal);
  panel(0,tailY,2.377,.45,.206,3,195,501,241);
  if(!sport){
    const y=(faceY-.276+bottom)/2;
    box(0,y,-2.342,1.676,.111,.012,charcoal);
    panel(0,y,-2.35,1.644,.096,5,449,1007,57);
    for(const s of [-1,1]){
      panel(.72*s,y,-2.352,.166,.061,790,391,221,38);
      box(.578*s,y,-2.355,.029,.131,.024,rubber)
    }
    box(0,bottom-.005,-2.302,1.849,.038,.122,asphalt)
  }
  if(police)letters('POLICE',tailY+.191,2.354,.59,.098,0x102757);
  box(0,faceY,-2.352,1.808,sport?.153:.23,.04,rubber);
  panel(0,faceY,-2.374,.846,sport?.136:.198,5,449,1007,57);
  for(let i=-1;i<=1;i++)box(0,faceY+i*.043,-2.379,.855,.006,.008,i===1?silver:steel);
  for(const s of [-1,1]){
    panel(s*.672,faceY,-2.378,s*.445,sport?.127:.183,518,200,500,174);
    panel(s*.602,tailY,2.371,s*.64,van?.231:.192,5,6,1013,178);
    const py=bottom+.08,px=s*.725;
    for(let j=0;j<3;j++)bar([s*(.067+j*.159),py-.048,2.32],[s*(.067+j*.159),py-.015,2.404],.018,charcoal,.117);
    const tips=sport||muscle?2:1;
    for(let j=0;j<tips;j++){
      const tx=px+s*(j-(tips-1)/2)*.132;
      const tube=(a,r,z)=>[tx+r*Math.cos(a),py+r*Math.sin(a),z];
      for(let k=0;k<14;k++){
        const t=k*Math.PI/7,u=(k+1)*Math.PI/7;
        quad(tube(t,.062,2.34),tube(u,.062,2.34),tube(u,.061,2.422),tube(t,.061,2.422),steel,silver,silver,steel);
        quad(tube(t,.061,2.422),tube(u,.061,2.422),tube(u,.049,2.422),tube(t,.049,2.422),chrome,silver,steel,silver);
        quad(tube(t,.049,2.422),tube(u,.049,2.422),tube(u,.048,2.36),tube(t,.048,2.36),0x483f4b,charcoal,asphalt,asphalt)
      }
    }
  }
  box(0,bottom+.077,2.344,1.862,.167,.027,asphalt);
  panel(0,bottom+.086,2.361,1.825,.14,5,449,1007,57);
  for(const s of [-1,1]){
    const y=s>0?tailY-.196:faceY-(sport?.166:.201);
    const bumper=sport||muscle?shell:trim;
    const sections=[[-.93,-.17,-.001],[-.98,-.093,-.001],[-.96,-.047,-.009],[-.92,-.013,0],[-.836,0,0],[-.5,.011,0],[.5,.011,0],[.836,0,0],[.92,-.013,0],[.96,-.047,-.009],[.98,-.093,-.001],[.93,-.17,-.001]];
    let last;
    for(const [x,d,dy] of sections){
      const row=[[-.081,-.084],[-.071,-.019],[-.049,-.003],[.031,0],[.058,-.017],[.062,-.08]].map(([h,z])=>[x*(s<0?.956:1),y+h+dy,(2.397+z+d)*s]);
      if(last)for(let k=0;k<5;k++)bumper.quad(last[k],last[k+1],row[k+1],row[k],sport||muscle?(k<2?0xb6acc0:W):silver);
      last=row
    }
    if(!sport)box(0,y,2.416*s,1.825,.029,.012,rubber);
    else if(s>0){
      panel(s*.801,y+.003,2.411,.152,.034,529,391,233,35);
      panel(-s*.801,y+.003,2.411,.152,.034,529,391,233,35)
    }
  }
  if(sport){
    // Rear quarter flying buttresses and a set of thin folded louvres.
    for(let j=0;j<8;j++){
      const f=j/8,z=zd-(zd-zc)*f,w=u+(v-u)*f-.019,y=l+(r-l)*f+.043;
      for(const s of [-1,1]){
        const outer=[s*w,y+.015,z-.107],inner=[0,y+.023,z-.062];
        const a=[s*w,y+.019,z+.012],b=[0,y+.033,z+.058];
        quad(outer,inner,b,a,0x151725,0x292d41,0x44465d,0x292c42);
        quad(a,b,[0,y+.019,z+.058],[s*w,y+.006,z+.012],0x737086,0x48475d,0x171623,asphalt)
      }
    }
    // Swept airfoil with a rolled leading edge, tapered tips and flush brake light.
    let previous;
    for(const x of [-.978,-.963,-.911,-.62,-.34,0,.34,.62,.911,.963,.978]){
      const f=Math.abs(x),end=f**20,shift=.091*x*x;
      const ring=[[.013,-.139],[.042,-.094],[.045,.02],[.036,.125],[.018,.14],[-.008,.127],[-.024,-.06],[-.009,-.126],[.013,-.139]].map(([y,z])=>[x,1.013+y*(1-end*.55)+shift*.27,2.074+z-end*.018+shift]);
      if(previous)for(let i=0;i<8;i++)shell.quad(previous[i],ring[i],ring[i+1],previous[i+1],i>4?0xb7a5b3:W);
      previous=ring
    }
    for(const s of [-1,1]){
      const end=(y,z)=>[s*.983,y,z];
      shell.quad(end(.943,2.169),end(1.032,1.989),end(1.109,2.314),end(1.026,2.294),W);
      shell.bar(end(1.032,1.989),end(1.109,2.314),.018,W);
      bar([s*.642,.86,2.071],[s*.628,1.011,2.14],.045,rubber,.102);
      shell.bar([s*.682,.868,2.019],[s*.653,1.013,2.138],.029,W,.044);
      for(let j=0;j<6;j++){
        const z=1.787+.054*j;
        box(s*.331,station(z)[1]+.003,z,.452,.013,.036,asphalt);
        const hood=-1.49+j*.057;
        box(s*.297,station(hood)[1]+.003,hood,.241+j*.012,.011,.027,charcoal)
      }
      const p=(z,x)=>[x*s,station(z)[1]+.013+(x-.5)*.067,z];
      for(const x of [.53,.836])bar(p(-2.192,x),p(-1.867,x),.003,0x683742);
      for(const z of [-2.192,-1.867])bar(p(z,.53),p(z,.836),.003,0x683742);
      quad([s*.177,.243,-2.413],[s*.568,.243,-2.413],[s*.641,.3,-2.413],[s*.185,.3,-2.413],charcoal,asphalt,asphalt,asphalt);
      panel(s*.805,.27,-2.411,.142,.047,790,391,221,38);
      bar([s*.91,.193,-2.394],[s*.978,.172,-2.134],.045,asphalt,.052)
    }
    panel(0,1.027,2.228,.717,.029,185,72,786,18);
    box(0,bottom+.017,-2.286,1.82,.056,.265,asphalt);
    box(0,.544,-2.344,.088,.066,.02,rubber);
    quad([-.035,.562,-2.356],[.035,.562,-2.356],[0,.514,-2.356],null,chrome,gold,gold)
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
    bar([-.933,1.004,2.19],[.933,1.004,2.19],.151,charcoal,.047);
    for(const s of [-1,1])bar([s*.929,.936,2.171],[s*.836,1.01,2.204],.147,rubber,.062)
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
    bar([0,1.085,2.386],[0,2.04,2.276],.044,chrome);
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
  // Sectioned radial tyre and turned alloy barrel. The inner faces are
  // darker so the brake disc sits visibly behind the forked spokes.
  const N=sport?28:20, at=(x,rad,angle)=>[x,rad*Math.sin(angle),rad*Math.cos(angle)];
  const rim=muscle?0xf6b565:police?0x686771:0xb2bac8;
  const profileTire=[
    [-.121,0,asphalt],[-.121,.317,asphalt],[-.086,.342,0x211f28],[.089,.342,0x1d1d28],
    [.121,.328,0x303036],[.134,.308,0x302f3a],[.135,.274,0x1c1a26],[.129,.252,0x211d28],
    [.139,.245,chrome],[.141,.231,rim],[.103,.214,0x474452],[.077,.205,asphalt],
    [.078,.181,0x666573],[.078,.118,0x474653],[.078,0,asphalt]
  ];
  for(let k=0;k<profileTire.length-1;k++){
    const [x0,r0,c0]=profileTire[k],[x1,r1,c1]=profileTire[k+1];
    for(let j=0;j<N;j++){
      const t=2*Math.PI*j/N,b=t+2*Math.PI/N;
      wheel.quad(at(x0,r0,t),at(x1,r1,t),at(x1,r1,b),at(x0,r0,b),c0,c1,c1,c0);
      if(sport&&k===2){
        const slot=t=>at(.107,.336,t),back=t=>at(.052,.343,t);
        wheel.quad(slot(t),slot(t+.048),back(t-.016),back(t-.068),0x161521)
      }
    }
  }
  for(let j=0;j<5;j++){
    const t=j*.4*Math.PI;
    for(const s of [-1,1]){
      const f=t+s*.229;
      const a=at(.12,.049,t+s*.45),b=at(.148,.125,t+s*.118),c=at(.135,.227,f+s*.081);
      const d=at(.131,.224,f-s*.047),e=at(.139,.121,t),h=at(.116,.046,t);
      wheel.quad(a,b,e,h,steel,rim,chrome,rim);
      wheel.quad(b,c,d,e,chrome,rim,steel,chrome);
      wheel.quad(b,c,at(.102,.226,f+s*.063),at(.11,.131,t+s*.121),steel,steel,charcoal,charcoal);
      wheel.quad(at(.115,.051,t),at(.123,.073,t+s*.3),at(.128,.058,t+s*.63),at(.112,.039,t+s*.53),rim,chrome,rim,steel)
    }
    for(let k=0;k<3;k++){
      const a=t+k*Math.PI*2/15,b=a+Math.PI*2/15;
      wheel.quad(at(.136,.053,a),at(.136,.053,b),at(.144,.03,b),at(.144,.03,a),steel,rim,rim,steel);
      wheel.quad(at(.145,.03,a),at(.145,.03,b),[.145,0,0],null,asphalt,steel,asphalt);
    }
    wheel.quad(at(.138,.033,t-.171),at(.138,.033,t+.171),at(.138,.053,t+.154),at(.138,.053,t-.154),asphalt);
    if(sport)for(let k=0;k<4;k++){
      const a=t+k*Math.PI/10;
      wheel.quad(at(.081,.152,a),at(.081,.164,a+.01),at(.081,.168,a+.089),at(.081,.152,a+.074),charcoal)
    }
  }
  // Calipers are fixed to the chassis, independent of wheel rotation.
  for(const z of axles)for(const s of [-1,1]){
    box(.999*s,.364,z+.139,.021,.156,.067,sport?0xe53021:charcoal);
    box(1.01*s,.38,z+.146,.008,.087,.01,sport?0xff935c:steel)
  }
  return {body:shell.finish(true),glass:glass.finish(true),trim:trim.finish(),brakes:lights.finish(),blue:police&&blue.finish(),red:police&&red.finish(),axles,wheel:wheel.finish(true),tailY}
}

// One shared, mipmapped panorama for the clear coat. The reflected direction
// follows both car heading and camera orbit without rendering a second scene.
function finishMaterials(T){
  if(typeof document==='undefined')return {
    paint:color=>new T.MeshPhongMaterial({color,side:T.DoubleSide,vertexColors:true}),
    glass:new T.MeshPhongMaterial({side:T.DoubleSide,vertexColors:true})
  };
  const canvas=document.createElement('canvas');
  const w=canvas.width=1024,h=canvas.height=512,g=canvas.getContext('2d');
  const sky=g.createLinearGradient(0,0,0,h);
  for(const [stop,color] of [[0,'#4467a0'],[.19,'#a6bded'],[.35,'#ffc7ca'],[.45,'#ffecca'],[.515,'#bc7c9b'],[.53,'#211b3a'],[.56,'#816986'],[.65,'#4a4461'],[1,'#1a192a']])sky.addColorStop(stop,color);
  g.fillStyle=sky;g.fillRect(0,0,w,h);
  const sun=g.createRadialGradient(549,213,10,549,213,178);
  sun.addColorStop(0,'#fffbdc');sun.addColorStop(.51,'#ffb67cba');sun.addColorStop(1,'#fe757400');
  g.fillStyle=sun;g.fillRect(0,0,w,h);
  let seed=121;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let x=0;x<w;){
    const b=15+random()*58,y=252-random()*100;
    g.fillStyle=random()<.4?'#252543':'#3c3754';g.fillRect(x,y,b,274-y);
    g.fillStyle=random()<.5?'#ffcda7':'#ebb2bc';
    for(let j=0;j<3;j++)g.fillRect(x,y+5+j*5,b,1);
    for(let j=y+25;j<253;j+=7){
      g.fillStyle=random()<.25?'#ff9d86':'#8b86aa';g.fillRect(x+2,j,b-4,2)
    }
    g.fillStyle='#100f27';g.fillRect(x,y,5,266-y);
    x+=b+random()*32
  }
  for(let i=0;i<17;i++){
    const x=random()*w,y=88+random()*93;
    g.strokeStyle='#191931';g.lineWidth=5;
    g.beginPath();g.moveTo(x-5,265);g.quadraticCurveTo(x-14,186,x,y);g.stroke();
    for(let k=-4;k<=4;k++){
      g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+k*6,y-34+Math.abs(k)*9,x+k*11,y-21+Math.abs(k)*11);g.stroke()
    }
  }
  const tex=new T.CanvasTexture(canvas);
  tex.colorSpace=T.SRGBColorSpace;tex.wrapS=T.RepeatWrapping;
  const make=(kind,props)=>{
    const m=new T.MeshPhongMaterial({side:T.DoubleSide,vertexColors:true,...props});
    m.customProgramCacheKey=()=>kind;
    m.onBeforeCompile=shader=>{
      shader.uniforms.cityReflection={value:tex};
      shader.fragmentShader='uniform sampler2D cityReflection;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 V=normalize(vViewPosition);
        vec3 R=inverseTransformDirection(reflect(-V, normal),viewMatrix);
        vec2 envUV=vec2(.5+atan(R.x,-R.z)*.15915494,.5+.5*R.y);
        vec3 skyLight=texture2D(cityReflection,envUV,1.).rgb;
        float edge=1.-abs(dot(V,normal));
        ${kind==='clearcoat'?
          'outgoingLight=outgoingLight*(.61+.29*skyLight.r)+skyLight*(.045+.4*edge*edge);':
          'outgoingLight=outgoingLight*.64+skyLight*(.17+.36*edge*edge);'}
        #include <opaque_fragment>
      `)
    };
    return m
  };
  return {paint:color=>make('clearcoat',{color,shininess:91,specular:0x997d79}),glass:make('windshield',{shininess:130,specular:0x556577})}
}
// The entire car shares a single lens/plate atlas and one small texture draw.
function lensAtlas(T){
  if(typeof document==='undefined')return null;
  const c=document.createElement('canvas');c.width=1024;c.height=512;
  const g=c.getContext('2d');
  const gradient=(y,h,...colors)=>{
    const fill=g.createLinearGradient(0,y,0,y+h);
    colors.forEach((color,i)=>fill.addColorStop(i/(colors.length-1),color));
    return fill
  };
  function rect(x,y,w,h,r,fill){
    g.fillStyle=fill;
    if(!g.roundRect||!r)g.fillRect(x,y,w,h);
    else {g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
  }
  rect(0,0,1024,512,0,'#100f18');
  rect(8,8,1008,171,24,gradient(8,171,'#9e7e83','#1e0911','#090a13','#41212a'));
  rect(11,11,1002,163,23,gradient(11,163,'#51091c','#b91621','#490511','#741320','#320411'));
  rect(20,20,124,86,12,gradient(20,86,'#7a7783','#ede2c9','#ffeacc','#a1766c'));
  rect(20,110,124,55,9,gradient(110,55,'#ed7b16','#ffb865','#bc2d0c'));
  for(let j=0;j<3;j++){
    const x=159+283*j;
    rect(x,18,276,148,16,gradient(18,148,'#810812','#f4222c','#ff3d3f','#7f0611','#ed271b','#9b0b17'));
    rect(x+9,28,258,128,14,'#ff4040');rect(x+14,33,248,118,10,'#86060e');
    for(const y of [42,104]){
      rect(x+21,y,234,37,8,gradient(y,37,'#fe0b28','#ff6351','#ff2721'));
      rect(x+23,y+11,230,5,2,'#ffc2a3');
      for(let k=0;k<9;k++)rect(x+30+k*25,y+8,6,15,3,'#fff1bdaa')
    }
    rect(x+25,89,226,4,2,'#ff1525')
  }
  for(let x=19;x<1005;x+=7)rect(x,22,2,139,1,'#fff7d723');
  for(let y=22;y<164;y+=8)rect(20,y,986,2,0,'#4d040928');
  rect(19,16,987,21,11,gradient(16,21,'#ffebec70','#ffe4db12'));
  // Chromed twin sealed-beam headlamps and fluted covers.
  for(let i=0;i<2;i++){
    const x=526+245*i;
    rect(x,209,237,154,19,gradient(209,154,'#f9f6f0','#75728c','#171426','#acafbb'));
    rect(x+5,214,227,144,14,'#282032');
    const beam=g.createRadialGradient(x+118,285,15,x+118,285,137);
    beam.addColorStop(0,'#fffef8');beam.addColorStop(.38,'#ffefbd');beam.addColorStop(.84,'#7691aa');beam.addColorStop(1,'#101421');
    rect(x+12,219,213,132,11,beam);
    for(let k=0;k<20;k++)rect(x+20+k*10,221,3,128,0,'#ffffff57');
    for(let k=0;k<10;k++)rect(x+16,226+k*12,203,2,0,'#2d2d562e')
  }
  for(const [x,col] of [[523,'#ff4e2a'],[786,'#ffad40']]){
    rect(x,388,230,43,10,col);
    for(let i=0;i<27;i++)rect(x+6+i*8,391,3,37,0,'#ffd0a872')
  }
  // Stamped number plate with a painted border and four screw heads.
  rect(3,195,501,241,20,gradient(195,241,'#bebdc5','#ebe4e4','#74757a'));
  rect(10,202,487,227,14,'#162334');
  rect(16,208,475,215,11,gradient(208,215,'#afa7ad','#eddac1','#fff0c5','#d5bba0'));
  g.textAlign='center';g.fillStyle='#a12c42';g.font='italic bold 41px Georgia,serif';
  g.fillText('Neon Bay',253,249);
  g.font='bold 155px sans-serif';g.fillStyle='#fff5d3';g.fillText('NEON',257,386,401);
  g.fillStyle='#1d2543';g.fillText('NEON',253,382,400);
  rect(142,399,225,5,2,'#ad3948');
  for(const x of [68,437])for(const y of [228,405])rect(x,y-7,17,14,7,'#443746');
  for(let y=450;y<506;y+=8)for(let x=0;x<1024;x+=15)rect(x+(y%16===2?7:0),y,12,3,1,'#3b3948');
  const map=new T.CanvasTexture(c);
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=2;
  return map
}
function setup(T){
  const metal=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:46,specular:0x282432});
  const rubber=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:71,specular:0x383345});
  function texture(shadow){
    const n=64, pixels=new Uint8Array(n*n*4);
    for(let k=0;k<n*n;k++){
      const x=Math.abs(2*((k%n)+.5)/n-1),y=Math.abs(2*((k/n|0)+.5)/n-1);
      const d=shadow?Math.hypot(Math.max(x-.51,0),Math.max(y-.63,0)*1.56):Math.hypot(x,y);
      const a=shadow?Math.min(1,Math.max(0,1-(d/.515)**2))**2:Math.pow(Math.max(0,1-d),2);
      pixels[k*4]=pixels[k*4+1]=pixels[k*4+2]=255;pixels[k*4+3]=255*a
    }
    const t=new T.DataTexture(pixels,n,n); t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t
  }
  const shade=new T.MeshBasicMaterial({map:texture(true),color:0x140c23,transparent:true,opacity:.95,depthWrite:false});
  const plane=new T.PlaneGeometry(3.446,6.42);plane.rotateX(-Math.PI*.5);
  const halo=new T.PlaneGeometry(.96,.529,1,1).toNonIndexed();
  const other=halo.clone().translate(.677,0,0);halo.translate(-.677,0,0);
  for(const key of ['position','uv','normal']){
    const {array,itemSize}=halo.getAttribute(key);
    halo.setAttribute(key,new T.Float32BufferAttribute([...array,...other.getAttribute(key).array],itemSize))
  }
  return {...finishMaterials(T),atlas:lensAtlas(T),metal,rubber,shade,plane,halo,glow:texture(false)}
}

export function makeCar(T,type='sport',color){
  if(!(type in paints))type='sport';
  if(!basics)basics=setup(T);
  if(!kits.has(type))kits.set(type,createKit(T,type));
  const car=new T.Group(), kit=kits.get(type), tires=[];
  const paint=basics.paint(color??paints[type]);
  const lamp=c=>new T.MeshBasicMaterial({color:c,side:T.DoubleSide});
  const tail=lamp(0xffffff);
  tail.map=basics.atlas;
  if(tail.map)tail.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\nif(vMapUv.y<.635)diffuseColor.rgb/=diffuse;')
  };
  const glow=new T.MeshBasicMaterial({color:0xff241b,transparent:true,opacity:.46,map:basics.glow,blending:T.AdditiveBlending,depthWrite:false});
  const add=(g,m,x=0,y=0,z=0)=>{
    const mesh=new T.Mesh(g,m);mesh.position.set(x,y,z);car.add(mesh);return mesh;
  };
  add(kit.body,paint);add(kit.glass,basics.glass);add(kit.trim,basics.metal);add(kit.brakes,tail);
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
      tail.color.setScalar(braking?2.25:.85);glow.opacity=braking?.95:.31;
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
