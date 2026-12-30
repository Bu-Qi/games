/* Red Falcon — low-resolution hand-drawn scenery and deterministic terrain. */
window.World = (() => {
  'use strict';
  let c, seed, scene;
  const {round:R, floor:F, sin:S, cos:C, min, max, abs, sqrt, PI}=Math;
  const rnd=()=> ((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
  const int=(a,b)=>a+F(rnd()*(b-a+1));
  function surface(w,h,fn) {
    const prev=c,a=document.createElement('canvas');
    a.width=w; a.height=h; c=a.getContext('2d'); c.imageSmoothingEnabled=false;
    fn(w,h); c=prev; return a;
  }
  function rect(x,y,w,h,col) {
    c.fillStyle=col; c.fillRect(R(x),R(y),R(w),R(h));
  }
  function line(x,y,x1,y1,col,thick=1) {
    const dx=x1-x,dy=y1-y,n=max(1,Math.ceil(max(abs(dx),abs(dy))));
    c.fillStyle=col;
    for (let i=0;i<=n;i++) c.fillRect(R(x+dx*i/n),R(y+dy*i/n),thick,thick);
  }
  function oval(x,y,w,h,col) {
    c.fillStyle=col;
    for(let i=-F(h);i<=F(h);i++) {
      const d=R(w*sqrt(1-i*i/(h*h+.01)));
      c.fillRect(R(x)-d,R(y)+i,2*d+1,1);
    }
  }
  function grad(y,h,stops,w=1) {
    let g=c.createLinearGradient(0,y,0,y+h);
    stops.forEach((co,i)=>g.addColorStop(i/(stops.length-1),co));
    rect(0,y,w,h,g);
  }
  function glow(r,col,inner=0) {
    return surface(2*r,2*r,()=>{
      const g=c.createRadialGradient(r,r,inner,r,r,r);
      g.addColorStop(0,col+'c0'); g.addColorStop(.45,col+'47');g.addColorStop(1,col+'00');
      rect(0,0,r*2,r*2,g);
    });
  }
  function tile(img,offset,w,y=0) {
    const a=img.width;
    for(let x=-((R(offset)%a+a)%a);x<w;x+=a) c.drawImage(img,x,y);
  }
  function wrap(x,w,fn) {
    const old=seed;
    for(const u of [x,x-w,x+w]) {
      if (u< -280 || u>w+280) continue;
      seed=old; fn(u);
    }
  }
  const skies=[
    ['#2584ae','#5ac1d5','#f9d292','#ff996e','#ffdc83'],
    ['#191540','#302164','#55479b','#e962a4','#ff9979'],
    ['#3c2339','#95394f','#f46249','#ffa14d','#ffcd6c']
  ];
  const clouds=[
    ['#fff6c0','#ffdc90','#ffa979','#e87b6a','#ffa979'],
    ['#cd87cf','#8761be','#554791','#3e3a79','#ba75cb'],
    ['#ee7f51','#bd4b40','#803345','#52283e','#f87842']
  ];
  function cloud(x,y,scale,s) {
    const p=clouds[s-1], flip=rnd()<.5?-1:1;
    const puff=(u,v,a,b,col)=>oval(x+u*scale*flip,y+v*scale,a*scale,b*scale,col);
    const balls=[[-60,-5,19,5],[-45,-9,14,10],[-31,-14,13,13],[-17,-17,15,18],[0,-18,21,22],[16,-13,14,12],[26,-7,15,8],[45,-5,15,5],[57,-2,20,2]];
    for(let a of balls){
      a[1]+=int(-3,2);a[3]*=.67+rnd()*.58;
    }
    for(let i=0;i<21;i++) {
      const [a,b,d,e]=balls[int(0,8)],ang=rnd()*PI;
      const r=int(3,8);
      balls.push([a+d*C(ang),b-e*S(ang)*.88,r*1.4,r]);
    }
    for(let i=0;i<3;i++) {
      puff(0,-4+i*1.5,78-i*6,6,p[i]);
      for(let [a,b,d,e] of balls) {
        const z=(i===2? .52 : i*.09);
        puff(a-z*d*.5,b+z*e+i,d*(1-z*.42),e*(1-z*.22),p[i]);
      }
    }
    for(let i=0;i<8;i++) {
      const u=int(-51,49);
      puff(u,int(-3,-1),int(7,27),int(1,6),p[3]);
    }
    for(let i=0;i<15;i++) {
      const u=int(-74,74),v=int(-5,6);
      rect(x+u*scale,y+v*scale,int(4,35)*scale,1,i%3?p[2]:p[4]);
    }
  }
  function cloudBand(s) {
    return surface(1090,160,w=>{
      const list=s===1?[[40,59,1.12],[160,79,.56],[472,73,1.32],[570,31,.55],[645,81,.72],[786,68,.87],[922,34,.68],[1060,80,.65]]:
       s===2?[[44,72,.86],[173,88,.48],[440,89,.8],[672,65,1.36],[857,79,.6],[990,39,.54]]:
        [[90,31,1.38],[242,20,.79],[439,52,1.15],[567,35,1.6],[730,47,1.26],[950,23,1.22]];
      for(let i=0;i<60;i++) {
        let y=int(7,98),x=int(0,w);
        rect(x,y,int(4,48),1,(s===1?'#fffbc2':s===2?'#be8ceb':'#ff9d59')+'76');
      }
      for(let [x,y,k] of list) wrap(x,w,X=>cloud(X,y,k,s));
    });
  }
  // Slabs of sunlit rock, built one ridge at a time from a periodic profile.
  function mountains(w,points,base,pal,rough) {
    const edge=[];
    for(let j=1;j<points.length;j++) {
      let [a,u]=points[j-1],[b,v]=points[j],d=0;
      for(let x=a;x<b;x++) {
        let k=(x-a)/(b-a);
        d=d*.86+rnd()*rough-rough*.5;
        edge[x]=R(u+(v-u)*k+d*min(1,k*6,(1-k)*6));
      }
    }
    for(let x=0;x<w;x++) {
      const y=edge[x],slope=edge[(x+5)%w]-edge[(x+5*w-5)%w];
      const bright=slope>0;
      rect(x,y,1,base-y,pal[0]);
      if(bright) rect(x,y,1,min(base-y,R((base-y)*.22)+int(-4,5)),pal[1]);
      if(x%2===0 && rnd()>.48) {
        const d=int(3,13);
        line(x,y,x-(bright?1:-1)*d*.72,min(base,y+d),bright?pal[2]:pal[1],int(1,2));
      }
    }
    const old=seed;
    for(let x=0;x<w;x+=int(9,23)){
      const v=edge[x],h=min(base-v-3,int(13,44));
      const u=int(-7,8);
      for(let i=0;i<h;i++){
        const z=R(x+u*i/h-i*.36+S(i*.4)*1.5),j=int(1,3)+R(i*.12);
        if(z<0||edge[z]+2>v+i)continue;
        rect(z,v+i,j,1,pal[1]+'63');
        rect(z+j,v+i,R(j*.5),1,pal[0]+'84');
      }
    }
    seed=old;
  }
  function skyline(w,base,pal,height) {
    for(let x=0;x<w;x+=int(7,15)) {
      let y=base-int(3,height),a=int(6,19);
      rect(x,y,a,base-y,pal[0]);rect(x,y,3,base-y,pal[1]);
      rect(x+3,y-int(1,3),4,3,pal[0]);
      if(rnd()<.45) rect(x+6,y-int(3,12),1,13,pal[0]);
      for(let j=3;j<a-2;j+=4)for(let i=y+2;i<base;i+=4)
        if(rnd()<.38) rect(x+j,i,2,1,pal[2]);
    }
  }
  function sun(s) {
    return surface(240,240,()=>{
      const p=s===1?['#ffcb4d','#ffffbd','#ffffed']:['#4ecaff','#88e1ff','#e0feff'];
      c.drawImage(glow(120,p[0],18),0,0);
      const r=s===1?21:23;
      oval(120,120,r+1,r+1,p[1]);oval(120,120,r,r,p[2]);
      if(s===2){
        for(let i=0;i<32;i++){
          let a=rnd()*6.28,d=rnd()*18;
          oval(120+C(a)*d,120+S(a)*d,int(1,4),int(1,3),'#acebf9b5');
        }
      } else {
        for(let i=0;i<8;i++) {
          rect(85+int(-5,10),126+i*3,int(50,83),1,'#ffe473b0');
        }
      }
    });
  }
  function portRidge() {
    return surface(820,155,w=>{
      mountains(w,[[0,91],[65,76],[141,114],[194,90],[214,93],[251,114],[323,123],[409,80],[427,83],[489,49],[574,104],[633,77],[701,115],[763,103],[820,91]],147,['#bc7d7b','#de917a','#f9ae80'],2.5);
      mountains(w,[[0,99],[44,114],[110,96],[156,123],[185,117],[278,135],[347,118],[384,123],[474,101],[529,69],[612,117],[670,99],[756,131],[820,99]],147,['#81697a','#a67880','#ce8779'],3);
      grad(113,37,['#ffad7100','#ffb676aa'],w);
      skyline(w,146,['#7f6877','#ec9b75','#ffc988'],15);
      rect(0,146,w,2,'#705c74');
    });
  }
  function portCrane(x,y,k,flip,p) {
    const [ink,shade,rim,deck]=p,X=u=>x+flip*R(u*k),Y=v=>y+R(v*k);
    const l=(a,b,d,e,col,n=1)=>line(X(a),Y(b),X(d),Y(e),col,max(1,R(n*k)));
    const r=(a,b,d,e,col)=>rect(min(X(a),X(a+d)),Y(b),max(1,R(d*k)),max(1,R(e*k)),col);
    for(let side of [-1,1]) {
      l(5*side,-54,20*side,0,ink,6);l(5*side,-54,20*side,0,rim,1);
      r(20*side-4,-5,12,5,ink);
    }
    l(-14,-24,14,-24,ink,4); l(-14,-25,14,-25,rim,1);
    for(let a of [-4,5]){
      l(a,-53,1,-85,ink,3); l(1,-85,65,-62,ink);l(1,-85,-30,-62,ink);
    }
    l(1,-86,1,-93,ink);r(-1,-94,4,2,'#ff704e');
    l(-31,-62,75,-62,rim,2); l(-31,-60,75,-60,ink);l(-31,-54,75,-54,ink,3);
    for(let i=-30;i<70;i+=10){l(i,-60,i+5,-54,ink);l(i+5,-54,i+10,-60,ink);}
    r(-34,-58,23,14,ink);r(-34,-58,23,2,rim);r(-28,-54,14,5,shade);
    r(-5,-55,22,9,ink);r(7,-53,9,4,deck);
    r(9,-45,6,3,shade);r(39,-55,11,6,ink);
    l(41,-50,41,-23,ink); l(48,-50,48,-23,ink);
    r(33,-27,23,9,shade);r(33,-27,23,1,rim);
    for(let i=34;i<55;i+=4)r(i,-25,1,6,ink);
    r(-45,-3,107,4,ink);r(-45,-4,107,1,rim);
    for(let i=-45;i<60;i+=19)r(i,0,5,11,ink);
  }
  function ship(x,y,k) {
    const dark='#3d5064',metal='#657182',rim='#ffba79',deck='#a5837c';
    c.save();c.translate(x,y);c.scale(k,k);
    for(let i=0;i<11;i++){
      rect(-55+i,-10+i,111-i*1.65,1,i<3?dark:i<8?'#515668':'#933f49');
    }
    rect(-54,-11,109,1,rim);rect(-22,-19,52,8,dark);
    rect(-12,-27,23,8,dark);rect(-12,-27,5,8,deck);
    rect(-13,-29,26,3,metal);rect(-12,-29,25,1,rim);
    for(let i=-10;i<=10;i+=4)rect(i,-25,2,2,'#fbce92');
    for(let i=-19;i<26;i+=4)rect(i,-16,2,1,metal);
    rect(3,-52,1,25,dark);rect(-5,-39,17,1,dark);rect(-3,-44,13,1,dark);
    rect(0,-48,4,2,dark);rect(4,-51,7,4,'#c75548');
    line(-41,-12,3,-38,dark); line(3,-38,40,-12,dark);
    rect(-30,-24,6,13,metal);rect(-31,-25,8,3,dark);
    rect(17,-30,8,11,dark);rect(17,-28,8,4,'#bd6750');
    for(let i=-50;i<50;i+=8)rect(i,-9,3,1,deck);
    c.restore();
  }
  function harbor() {
    return surface(1232,179,w=>{
      const far=['#785769','#945d61','#ffc380','#fa9562'];
      const near=['#485471','#a34c46','#ffd280','#c86355'];
      for(let [x,k,f] of [[40,.63,1],[115,.85,1],[412,.94,-1],[563,.65,1],[879,.72,1],[1160,.95,-1]])
        wrap(x,w,u=>portCrane(u,152,k,f,far));
      for(let x of [252,741,1038])ship(x,154,.72);
      for(let [x,f] of [[60,1],[489,-1],[837,-1],[1111,-1]])wrap(x,w,u=>portCrane(u,159,1.14,f,near));
      for(let x of [0,422,780,1051]) {
        rect(x,157,107,7,'#465065');
        for(let a=x;a<x+98;a+=13)rect(a,162,4,int(8,12),'#44586c');
        for(let a=x;a<x+100;a+=24){
          const bright=rnd()>.55,y=int(0,1)*10;
          rect(a,147-y,23,10+y,bright?'#975459':'#41617b');
          rect(a,147-y,23,1,bright?'#ed9874':'#ac9180');
          for(let k=a+2;k<a+22;k+=3)rect(k,149-y,1,7+y,'#1c2c4799');
        }
      }
    });
  }
  function nightRidge() {
    return surface(910,190,w=>{
      mountains(w,[[0,82],[74,42],[128,103],[174,77],[201,79],[268,133],[367,112],[457,66],[498,95],[582,53],[604,60],[657,113],[744,71],[814,119],[910,82]],166,['#423473','#76529a','#b076b7'],3.5);
      grad(85,72,['#ac68bf00','#d77ed899'],w);
      skyline(w,164,['#564680','#8460a4','#ffc2a1'],44);
      skyline(w,176,['#393769','#5a5187','#ec8fc1'],33);
    });
  }
  function city() {
    return surface(1024,205,w=>{
      for(let i=0;i<2;i++) {
        const col=i?'#1d214c':'#34336a',edge=i?'#39477a':'#564d98';
        for(let x=0;x<w;x+=int(12,24)) {
          let y=R(130-42*(C(x/85)+1)*.5+int(-21,36)+i*23),a=int(15,31);
          const neon=['#f88dba','#9d79ff','#52eefa','#ffb079'][int(0,3)];
          rect(x,y,a,205-y,col);rect(x,y,4,205-y,edge);
          rect(x,y,a,1,neon);rect(x+5,y-5,a-9,5,col);
          for(let j=x+6;j<x+a-2;j+=4)for(let k=y+4;k<200;k+=5){
            if(rnd()<.58)rect(j,k,2,2,rnd()>.45?neon:edge);
          }
          if(rnd()<.45) {
            rect(x+5,y+7,a-8,6,col);rect(x+5,y+9,a-8,2,neon);
            rect(x+5,y+6,a-8,1,neon);
          }
          if(rnd()<.32) {
            const r=int(7,22);
            rect(x+9,y-r,1,r,col);rect(x+8,y-r,3,2,'#ff6999');
            rect(x+1,y+2,1,int(12,47),neon);
          }
        }
      }
      for(let x of [99,561,765]) {
        const a='#242550',b='#5d68c2',d=x===765?'#fb7199':'#3ff4ff';
        rect(x-8,76,17,128,a); rect(x-11,97,23,107,a); rect(x-13,119,27,85,a);
        for(let j=-7;j<10;j+=5)rect(x+j,78,2,116,b);
        rect(x-2,44,5,33,a);rect(x,20,1,31,a);
        rect(x-1,20,3,2,'#ff7f87');
        for(let i=0;i<4;i++){
          const y=58+i*6;
          rect(x-7-i*3,y,14+i*6,6,a);
          rect(x-7-i*3,y,14+i*6,1,d);rect(x-6-i*3,y+2,3,1,d);
        }
        rect(x-13,111,27,5,a);rect(x-13,112,27,1,d);
      }
      grad(124,81,['#324daa00','#3c72accc','#72d1d5'],w);
    });
  }
  function bridge() {
    return surface(464,205,w=>{
      const dark='#202044',mid='#3e427b',rim='#6168aa',lit='#f6db84';
      for(let x=-42;x<w;x+=232){
        for(let k=0;k<=232;k++) {
          const y=R(80+67*S(k/232*PI));
          rect(x+k,y,1,2,mid);rect(x+k,y-1,1,1,rim);
          if(k%16===0)rect(x+k,y,1,178-y,mid);
          if(k%8===0)rect(x+k,y,2,1,lit);
        }
        for(let j of [-7,7]){
          rect(x+j,70,5,135,dark);rect(x+j,70,2,135,mid);
          rect(x+j-1,73,7,5,mid);rect(x+j,73,5,1,lit);
          rect(x+j+2,54,1,16,dark);rect(x+j+1,54,3,2,'#ff5685');
        }
        for(let y=84;y<170;y+=19){
          rect(x-7,y,18,3,dark);line(x-5,y,x+8,y+18,mid,2);line(x+8,y,x-5,y+18,mid,2);
        }
      }
      rect(0,179,w,5,dark);rect(0,184,w,1,rim);
      for(let x=0;x<w;x+=29) {
        line(x,184,x+15,199,mid,2);line(x+15,199,x+29,184,mid,2);
        rect(x,179,4,1,lit);
      }
      rect(0,199,w,3,dark);
    });
  }
  function train() {
    return surface(972,14,()=>{
      for(let i=0;i<6;i++){
        const x=i*52,d='#222247',e='#7d86bd';
        rect(x,2,51,10,d);rect(x+3,0,45,3,e);rect(x+3,1,45,1,'#d5d6f6');
        for(let j=3;j<46;j+=5)rect(x+j,4,4,3,i%2?'#fffab7':'#9ce4f9');
        rect(x,8,51,2,'#e66b88');rect(x+4,11,43,3,d);
      }
      line(305,1,318,10,'#7d86bd',3);rect(315,9,5,2,'#fffbd7');
    });
  }
  function volcano(x,y) {
    const old=seed,plume=[];
    for(let i=0;i<28;i++){
      const j=R(x-i*2.2+S(i*.52)*6),w=6+i;
      plume.push([j,y-i*4,w]);
      for(let k=0;k<3;k++)plume.push([j+int(-w,w),y-i*4+int(-4,4),int(3,w)]);
    }
    for(let i=0;i<4;i++)for(let [u,v,w] of plume) {
      const k=1-i*.13;
      oval(u-i,v-i*2,w*k,w*k*.85,['#cd4f3a','#972f37','#68273b','#462337'][i]);
    }
    seed=old;
    for(let u=-180;u<180;u++){
      const a=max(abs(u)-12,0),top=y+R(145*(1-Math.exp(-a/98))+int(-2,2));
      rect(x+u,top,1,193-top,'#672d3a');
      rect(x+u,top,1,int(3,17),'#9a3745');
      if(a<1)rect(x+u,top,1,int(3,9),'#fff898');
    }
    for(let a of [-1,1]) for(let j=0;j<4;j++){
      let u=R(x+a*(rnd()*12)),v=y;
      const segs=[];
      for(let i=0;i<17;i++){
        const n=u+a*int(-2,j*2+6),b=v+int(3,8);
        segs.push([u,v,n,b]); u=n;v=b;
      }
      for(let i=0;i<3;i++) for(let [a,b,u,v] of segs)
        line(a+i*2,b,u+i*2,v,['#b53b32','#fc6325','#ffbb47'][i],[7,4,1][i]);
    }
    c.drawImage(glow(85,'#ff8026'),x-85,y-85);
    rect(x-13,y-1,26,2,'#fff392');
    for(let i=0;i<48;i++){
      const a=int(-36,36),b=int(-57,-3);
      rect(x+a,y+b,1,int(1,3),i%3?'#ff8c36':'#fff8a5');
    }
  }
  function volcanicRidge() {
    return surface(920,183,w=>{
      mountains(w,[[0,95],[68,55],[139,110],[188,91],[280,133],[368,103],[432,67],[475,97],[543,74],[631,130],[803,78],[882,121],[920,95]],180,['#893342','#b34439','#ff9b49'],4);
      volcano(271,63);volcano(715,83);
      grad(116,67,['#fd693700','#ff9845cc'],w);
    });
  }
  function fortress(){
    return surface(1032,181,w=>{
      skyline(w,176,['#673044','#983e44','#ffb46b'],39);
      const dark='#402439',mid='#6c3441',edge='#bc513e';
      for(let x of [23,114,413,562,605,889,990]){
        const y=int(46,106),a=int(8,14);
        rect(x,y,a,133,dark);rect(x,y,3,125,mid);
        rect(x-4,y,6+a,3,dark);rect(x-3,y+2,a+5,1,'#ffb156');
        for(let j=11;j<65;j+=12){
          rect(x-2,y+j,a+4,3,mid);rect(x-2,y+j,a+4,1,edge);
          rect(x+4,y+j+2,a-6,2,'#fa6d28');
        }
        rect(x+15,y+20,5,95,dark);rect(x+15,y+22,5,2,'#ff9a3e');
        line(x-3,115,x-3,y+16,dark);
        rect(x-8,106,a+19,82,dark);rect(x-8,106,a+19,2,edge);
        for(let j=0;j<4;j++){
          rect(x-6+j*7,114,4,17,mid);rect(x-5+j*7,115,1,14,'#ff8238');
        }
      }
      for(let x of [133,405,599,867]) {
        rect(x-23,102,45,74,dark);rect(x-16,97,33,6,dark);
        rect(x-11,88,23,10,dark);rect(x-11,91,23,2,mid);
        const d=x===405||x===867?-1:1;
        for(let n of [0,6]){
          line(x,77+n,x+40*d,54+n,dark,4);
          line(x,77+n,x+40*d,54+n,edge);
          line(x+34*d,56+n,x+40*d,53+n,dark,6);
          line(x+35*d,56+n,x+40*d,53+n,mid,2);
        }
        rect(x-17,74,35,15,dark);rect(x-12,69,25,8,dark);
        rect(x-12,69,25,1,edge);rect(x-15,73,30,1,mid);
        rect(x-14,77,11,1,'#ef703d');rect(x-14,80,11,1,mid);
        rect(x-10,62,1,9,dark);rect(x-11,61,3,2,'#ffde63');
        oval(x+7,81,6,6,mid);oval(x+7,81,4,4,dark);
        rect(x+6,80,3,3,edge);
        rect(x-22,104,43,3,mid);rect(x-16,105,32,1,'#ffbf49');
        rect(x-14,119,28,2,'#ff6524');rect(x-14,124,28,1,'#ff6524');
        for(let j=0;j<6;j++) rect(x-23+j*8,138,4,38,mid);
      }
      for(let y of [145,154]){
        rect(0,y,w,4,dark);rect(0,y,w,1,edge);
        for(let x=0;x<w;x+=24){
          rect(x,y-2,4,7,dark);rect(x,y-2,1,7,mid);
        }
      }
      grad(140,41,['#ff742300','#f5683e9c'],w);
    });
  }
  function palm(x,k,dir) {
    const h=R(105*k),top=205-h,dark='#1a3645',bark='#4d4146';
    for(let i=0;i<h;i++){
      const shift=dir*(1-S(i/h*PI*.55))*21*k;
      const n=R(x+shift),w=R(5*k+i*.044);
      rect(n,i+top,w,1,dark);rect(n+1,i+top,w*.63,1,i%7>1?bark:'#825745');
      rect(n+1,i+top,1,1,i%7>1?'#bc7652':'#ffb262');
    }
    const cx=x+dir*21*k+2;
    for(let i=0;i<13;i++) {
      const side=i%2?-1:1, angle=F(i/2);
      const w=(47-angle*3)*k*side*(.66+rnd()*.46);
      const h=(angle*9-23)*k,fall=(15+angle*1.7)*k;
      const leaf=i<3?'#327565':i<8?'#195453':'#163d48';
      const tip=i<3?'#a0af5c':i<8?'#58885b':'#34705a';
      for(let j=0;j<=27;j++){
        const u=j/27,y=top+h*u+fall*(u*u-.66*u),a=cx+w*u;
        const t=R((4+6*S(PI*u))*k*(.52+rnd()*.65));
        line(a,y,a+4*side*k,y+t,leaf,2);
        if(j%3===0)line(a,y,a+4*side*k,y+t*.56,tip);
        rect(a,y-1,2,1,j%3?tip:'#a7a457');
      }
    }
    for(let i=0;i<5;i++)oval(cx+int(-5,5),top+int(1,7),3,4,bark);
  }
  function fence(x,y,w,h,p) {
    for(let u=0;u<=w;u+=32) {
      rect(x+u,y,3,h,p[0]);rect(x+u,y,1,h,p[1]);
    }
    rect(x,y,w,2,p[0]); rect(x,y-1,w,1,p[2]); rect(x,y+8,w,1,p[1]);
  }
  function foreground(s) {
    return surface(1136,205,w=>{
      if(s===1) {
        for(let [x,k,d] of [[9,1,1],[501,.85,-1],[517,1.12,1],[842,.73,1]])
          wrap(x,w,u=>palm(u,k,d));
        for(let x of [23,388,576,934])fence(x,189,96,16,['#3a4853','#58616a','#ffce8e']);
        for(let x of [190,327,729,1017]){
          for(let j=0;j<3;j++){
            rect(x,188,6,17,'#415461');
            rect(x-2,187,10,4,'#80514b');rect(x-1,187,7,1,'#ffd58f');
            for(let i=0;i<32;i++)rect(x+i,191+5*S(i/32*PI),1,2,'#4b4252');
            x+=32;
          }
          rect(x,187,6,18,'#415461');rect(x-2,187,10,4,'#80514b');
        }
        for(let x of [14,492,858,891]){
          rect(x,177,32,28,'#3a4e5e');rect(x,177,32,1,'#ce875f');
          for(let j=2;j<31;j+=5) {
            rect(x+j,180,3,25,'#254457');rect(x+j,180,1,25,'#657478');
          }
          rect(x+3,182,9,4,'#ada181');rect(x+4,182,2,4,'#5f4451');
        }
        for(let x of [0,421,783,904,1109]){
          wrap(x,w,X=>{
            for(let i=0;i<32;i++){
              let u=int(-38,38),h=int(-27,-2);
              line(X,205,X+u,205+h,'#1c444a',2);
              line(X+u*.5,205+h*.5,X+u,205+h-1,i%2?'#27625b':'#48795a',1);
            }
          });
        }
      } else if(s===2) {
        for(let x of [0,231,568,820])fence(x,188,160,17,['#1b2646','#414e76','#71c0d1']);
        for(let x of [32,481,840]) {
          rect(x,99,5,106,'#172445');rect(x,99,1,106,'#6770a0');
          line(x+1,116,x+16,101,'#172445',3);rect(x,100,32,4,'#202745');
          rect(x+15,104,15,2,'#aaffff');
          c.drawImage(glow(20,'#72fbff'),x+2,85);
          rect(x-3,170,11,37,'#213259');rect(x-3,170,11,2,'#3f557e');
          rect(x,175,4,7,'#e06296');
        }
      } else {
        for(let x=0;x<w;x+=142) {
          rect(x,192,27,18,'#552739');rect(x,192,27,1,'#f99645');
          for(let i=4;i<24;i+=4)rect(x+i,196,2,6,'#2f2130');
          for(let i=0;i<17;i++){
            const a=int(0,142),h=int(1,10);
            rect(x+a,205-h,6,h,'#532433');
          }
        }
        for(let x of [13,378,745,902]){
          rect(x,111,19,94,'#2f2030');rect(x,111,4,94,'#66303c');
          rect(x+3,111,1,94,'#ab493b');rect(x+13,111,3,94,'#492434');
          for(let y of [111,133,164,185]){
            rect(x-2,y,23,6,'#422031');rect(x-2,y,23,1,'#e46539');rect(x+3,y+1,6,1,'#ffc448');
            rect(x+3,y+4,8,1,'#663340');
          }
          rect(x+3,106,13,5,'#e6462c');rect(x+6,105,7,5,'#ffeb80');
          c.drawImage(glow(28,'#ff6636'),x-19,80);
          line(x+3,144,x-21,185,'#321c2b',5);
          rect(x-28,182,29,23,'#462031');rect(x-28,182,29,2,'#954430');
        }
      }
    });
  }
  const alloy=[
    ['#141e30','#283648','#415466','#6c7e80','#cb9164','#ffdb92','#ffad35'],
    ['#101329','#202442','#32466c','#566897','#78a6c9','#b7ebff','#72f6ff'],
    ['#1d1523','#3c2431','#62404a','#966053','#e38348','#ffca7e','#ff682d']
  ];
  function hazard(x,y,w,h,p) {
    rect(x,y,w,h,p[0]);
    for(let j=0;j<h;j++)for(let a=0;a<w;a++)if((a+j)%9<4)rect(x+a,y+j,1,1,p[6]);
  }
  function deck(s) {
    return surface(768,95,w=>{
      const p=alloy[s-1],dark=p[0],mid=p[2],light=p[3];
      rect(0,0,w,95,dark);
      for(let x=0;x<w;x+=96){
        rect(x+3,13,90,66,p[1]);
        for(let j=0;j<8;j++){
          rect(x+14+j*8,27,6,30,dark);
          rect(x+14+j*8,27,1,30,mid);
        }
        line(x+2,72,x+58,13,dark,8);line(x+2,72,x+58,13,mid,3);
        line(x+36,13,x+86,72,dark,8);line(x+36,13,x+86,72,mid,3);
        rect(x+11,15,73,2,mid);
        for(let a=0;a<3;a++)rect(x+13+a*7,17,3,1,p[3]);
        rect(x+14,21,40,1,dark);
        rect(x+64,16,17,4,dark);rect(x+66,17,12,1,p[4]);
      }
      for(let y of [32,45,74]){
        rect(0,y,w,11,dark);rect(0,y+1,w,7,mid);rect(0,y+1,w,1,light);rect(0,y+3,w,1,light);
        rect(0,y+7,w,1,p[1]);
        for(let x=19;x<w;x+=96){
          rect(x,y-1,7,12,dark);rect(x+1,y,5,9,mid);rect(x+1,y+1,4,1,p[3]);
          rect(x+1,y+6,4,3,p[1]);
        }
      }
      for(let x=0;x<w;x+=96){
        rect(x,11,13,74,dark);rect(x,13,10,70,mid);
        rect(x+2,14,5,70,p[1]);rect(x,13,1,70,p[3]);
        for(let y of [19,48]){
          rect(x,y,11,12,dark);rect(x,y+1,10,9,mid);rect(x,y+1,10,1,p[3]);
          rect(x+4,y+4,3,3,dark);rect(x+4,y+4,2,1,light);
        }
        if(x%192===0) {
          rect(x+29,28,44,28,dark);rect(x+30,29,42,23,p[1]);rect(x+30,29,42,1,light);
          rect(x+31,31,40,14,mid);
          for(let i=0;i<8;i++)rect(x+35+i*4,33,2,11,dark);
          rect(x+35,46,30,4,dark);rect(x+37,47,25,1,p[6]);
        }
      }
      rect(0,0,w,14,dark);rect(0,0,w,1,p[5]);rect(0,1,w,2,p[4]);
      for(let x=0;x<w;x+=48){
        rect(x+1,3,46,7,mid);rect(x+1,3,46,1,p[3]);
        rect(x+1,10,46,1,p[1]);
        rect(x+1,4,1,5,light);rect(x+46,4,1,6,p[1]);
        rect(x,0,1,3,p[2]);
        for(let i=0;i<10;i++)rect(x+int(1,43),int(1,7),int(1,4),1,p[1]+'55');
        for(let n of [4,42]){
          rect(x+n,6,2,2,dark);rect(x+n,6,2,1,light);
        }
        if(x%192===48) hazard(x+10,5,27,5,p);
        else {
          rect(x+11,6,26,2,p[1]);rect(x+11,8,26,1,p[3]);
        }
      }
    });
  }
  function platform(ctx,x,y,width,stage=1) {
    c=ctx; x=R(x);y=R(y);const w=R(width),p=alloy[stage-1];
    rect(x,y,w,8,p[0]);rect(x+1,y+1,w-2,5,p[2]);rect(x+1,y,w-2,1,p[5]);rect(x+1,y+1,w-2,1,p[4]);
    rect(x+1,y+2,w-2,1,p[3]);rect(x+4,y+7,w-8,2,p[1]);
    for(let i=12;i<w-24;i+=17) {
      rect(x+i,y+4,13,2,p[0]);rect(x+i+1,y+4,10,1,p[3]);
    }
    for(let u of [x+2,x+w-12]) {
      hazard(u,y+3,10,4,p);rect(u+2,y+7,6,3,p[0]);rect(u+3,y+7,4,2,p[2]);
      rect(u+4,y+7,2,1,p[3]);
    }
    rect(x+R(w/2)-4,y+7,8,2,p[0]);rect(x+R(w/2)-3,y+7,6,1,p[6]);
  }
  function prepare(s) {
    seed=7729+s;
    const sky=surface(1,206,()=>{
      grad(0,151,skies[s-1]);grad(151,55,s===1?['#ffb776','#559ba3','#227893','#366680']:s===2?['#a673ad','#3a5781']:['#ffb23d','#ff5b24','#af2934']);
    });
    return {stage:s,sky,clouds:cloudBand(s),sun:s===3?null:sun(s),
      ridge:[portRidge,nightRidge,volcanicRidge][s-1](),
      mid:[harbor,city,fortress][s-1](),
      close:foreground(s),bridge:s===2?bridge():null,train:s===2?train():null,
      deck:deck(s),
      spark:Array.from({length:145},()=>[int(0,667),int(0,205),int(0,99)])};
  }
  function draw(ctx,stage,cam,t,w,h,ground) {
    const s=stage||1;
    if(!scene||scene.stage!==s)scene=prepare(s);
    const a=scene,ox=R(cam),d=R((ground??205)-205),sx=R(w*.609-ox*.015);
    c=ctx;c.save();c.imageSmoothingEnabled=false;c.translate(0,d);
    if(d>0)rect(0,-d,w,d,skies[s-1][0]);
    c.drawImage(a.sky,0,0,w,206);
    if(s===2){
      for(let [x,y,b] of a.spark){
        const u=F(((x-ox*.035)%668+668)%668),v=y%112;
        rect(u,v,1,1,b%4?'#bcc5fc':'#797bc8');
        if(S(b+t*2.4)>.89){rect(u-1,v,3,1,'#e2eeff');rect(u,v-1,1,3,'#d9ddff');}
      }
    }
    if(a.sun)c.drawImage(a.sun,sx-120,(s===1?80:55)-120);
    tile(a.clouds,cam*.062+t*(s===3?6:2.25),w);
    tile(a.ridge,cam*.125,w);
    if(s===1||s===3) {
      for(let [x,y,b] of a.spark){
        const u=F(((x-cam*.265+t*((b%5)-2)*5)%668+668)%668),v=149+y%56;
        if(v>=174||s===1)rect(u,v,2+b%13,1,s===3?'#ffce50':'#bfe7cc99');
        if(s===1&&b>38)rect(sx+S(x+t*1.2)*(v-134)-6,v,3+b%21,1,b%3?'#ffd372':'#fff8aa');
      }
    }
    tile(a.mid,cam*.345,w);
    if(s===1){
      for(let i=0;i<7;i++){
        const x=F((((i*23+336-t*8)-cam*.16)%722+722)%722),y=R(49+S(i*2.3)*9+S(t+i)*3),v=R(S(t*6+i)*1.6);
        line(x-3,y-v,x,y,'#47445b');line(x,y,x+3,y-v,'#47445b');
      }
    }else if(s===2) {
      tile(a.bridge,cam*.52,w);
      tile(a.train,cam*.52-t*63,w,165);
    }else {
      for(let [x,y,b] of a.spark){
        const u=F(((x-cam*.6+S(t+b)*7)%668+668)%668),v=F(210-((y+t*(b%17+9))%210));
        if((b%3)||v>90)rect(u,v,1,b%3+1,b%2?'#ffdf65':'#ff793a');
      }
    }
    tile(a.close,cam*.795,w);tile(a.deck,ox,w,205);
    if(h>300+d)rect(0,300,w,h-300-d,alloy[s-1][0]);
    c.restore();
  }
  return {draw,platform};
})();
