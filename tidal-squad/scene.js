// World coordinates are measured in tile widths. A quarter turn keeps the
// front on the long axis of the display while all pieces stay upright.
const Scene = (() => {
  'use strict';
  const board = document.getElementById('board'), ink = board.getContext('2d',{alpha:false});
  const img = {}, tau = Math.PI*2, sqrt3 = Math.sqrt(3);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const keys=['hq0','hq1','forest','rock','palm','islet'];
  for(const u of ['tank','arty','rocket','rifle']) keys.push(u+0,u+1);
  const ready=Promise.all(keys.map(k=>new Promise(resolve=>{
    const a=img[k]=new Image(); a.onload=a.onerror=resolve; a.src='art/'+k+'.webp';
  })));
  const sprite=u=>(u.type==='gun'?'arty':u.type)+u.side;
  const url=u=>'art/'+sprite(u)+'.webp';
  const clamp=(x,a,b)=>Math.min(b,Math.max(x,a));
  const rand=n=>{const x=Math.sin(n*735.621+3.95)*6532.441;return x-Math.floor(x)};
  const lerp=(a,b,q)=>a+(b-a)*q;
  const mix=(a,b,q)=>({x:lerp(a.x,b.x,q),y:lerp(a.y,b.y,q)});
  const palettes=[
    ['#d1ee66','#a5d93d','#8fc937','#6ab237','#fbc369','#bc7639'],
    ['#b4ed7f','#84d959','#6ec44c','#4caf50','#d5b66c','#a57443'],
    ['#ffed95','#ffda6c','#f7c85b','#e7ae43','#d69547','#a1673b']
  ];
  let w=1,h=1,dpr=1,k=1,cx=0,cy=0,wide=false,sy=1,cells=[],land=[],deco=[],sea,base,theme,level;
  function world(p) {
    const a=p.x-3+.5*(p.y&1),b=(p.y-5)*sqrt3/2;
    return wide?{x:-b,y:a*sy}:{x:a,y:b*sy};
  }
  function poly(c,vs,radius=0){
    c.beginPath();
    let prev=vs.at(-1),first=vs[0];
    c.moveTo((prev.x+first.x)/2,(prev.y+first.y)/2);
    for(let i=0;i<vs.length;i++){
      let a=vs[i],b=vs[(i+1)%vs.length];
      if(radius)c.arcTo(a.x,a.y,b.x,b.y,radius);else c.lineTo(a.x,a.y)
    }
    c.closePath();
  }
  function pts(p,r,down=0) {
    return Array.from({length:6},(_,i)=>{
      let a=tau*i/6-(wide?0:Math.PI/2);
      return {x:p.x+Math.cos(a)*r/sqrt3,y:p.y+down+Math.sin(a)*r*sy/sqrt3};
    });
  }
  function hex(c,p,r,color,offset=0,stroke=null,line=.02){
    poly(c,pts(p,r,offset),.067*r);
    if(color){c.fillStyle=color;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}
  }
  function oval(c,x,y,rx,ry,color,angle=0){
    c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);c.fillStyle=color;c.fill()
  }
  function segment(c,x,y,a,b,line,color){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.lineWidth=line;c.strokeStyle=color;c.lineCap='round';c.stroke()
  }
  function gradient(c,x,y,a,b,...colors){
    let g=c.createLinearGradient(x,y,a,b);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g
  }
  function imageAt(c,name,x,y,size,align=.76,mirror=false){
    let a=img[name];
    if(!a?.naturalWidth)return;
    const z=size/Math.max(a.naturalWidth,a.naturalHeight),ww=a.naturalWidth*z,hh=a.naturalHeight*z;
    c.save();c.translate(x,y);if(mirror)c.scale(-1,1);c.drawImage(a,-ww/2,-hh*align,ww,hh);c.restore();
  }
  function layer(){
    const a=document.createElement('canvas');a.width=board.width;a.height=board.height;
    const c=a.getContext('2d');c.scale(dpr,dpr);c.translate(cx,cy);c.scale(k,k);return c
  }
  function coast(c) {
    // Broad temperature bands under the islands and a narrow foam line.
    c.lineJoin='round';
    for(const [r,dy,color] of [[1.65,.13,'#26d4d6'],[1.39,.14,'#51ebde'],[1.22,.16,'#b7fff0'],[1.145,.16,'#ecfff0'],[1.09,.16,'#139cb2'],[1.04,.145,theme[5]],[1.04,.105,theme[4]],[1.02,.063,level===2?'#c2823d':'#458537']]){
      for(const p of land)hex(c,p,r,color,dy)
    }
    // Chunky grass tops and tiny patches of flowers and pebbles.
    for(const p of land){
      const {x,y,seed:n,t}=p;
      let a=rand(n)*.25;
      const forest=t==='f';
      hex(c,p,1.009,level===2?'#cc9342':'#58943a');
      hex(c,p,.984,forest?'#81cb35':theme[0],-.021);
      const g=gradient(c,x-.21,y-.46,x+.2,y+.5,forest?'#9bdc3c':theme[0],forest?'#77bf2e':theme[1],forest?'#4d982e':theme[2]);
      hex(c,p,.978,g,.007);
      hex(c,p,.973,rand(n)>.55?'rgba(255,252,160,'+a+')':'rgba(30,107,28,'+(a*.28)+')');
      hex(c,p,.972,null,.014,'#ffffff40',.013);
      for(let j=0;j<9;j++){
        let b=n*13+j,u=x+(rand(b)-.5)*.72,v=y+(rand(b+444)-.5)*.54;
        oval(c,u,v,.014+.025*rand(b*9),.013,j%3?'#fffec44d':'#745c1724');
      }
      if(t==='.'&&rand(n+97)>.36){
        let u=x+(rand(n+7)-.5)*.65,v=y+(rand(n*13)-.5)*.52;
        if(level!==2&&rand(n+233)>.25) {
          for(let j=-1;j<=1;j++)oval(c,u+j*.039,v-(j?0:.021),.019,.053,j?'#5fac2d':'#75bd2e',j*.68);
          if(rand(n-74)<.5) {
            oval(c,u-.075,v-.034,.035,.031,'#fffde0');
            oval(c,u-.075,v-.035,.016,.016,'#ffae09');
            oval(c,u+.062,v-.077,.021,.02,'#fffceb');
          }
        }else{
          oval(c,u,v,.055,.029,'#996f344d');oval(c,u-.003,v-.016,.046,.027,'#f0d796');
          oval(c,u+.084,v+.02,.023,.019,'#fff3c7')
        }
      }
    }
  }
  function bridge(c,p){
    c.save();c.translate(p.x,p.y);if(wide)c.rotate(Math.PI/2);
    const len=wide?1.18:1.19*sy;
    c.fillStyle='#08496765';c.fillRect(-.34,-len/2+.08,.74,len);
    for(let sign of [-1,1]){
      segment(c,sign*.25,-len/2,sign*.25,len/2,.117,'#623c29');
      segment(c,sign*.28,-len/2,sign*.28,len/2,.047,'#9b6234');
    }
    for(let i=0;i<8;i++){
      let y=len*(i/8-.5),x=.34+rand(i)*.035;
      c.fillStyle='#844623';c.fillRect(-x,y,x*2,len/8-.01);
      c.fillStyle=gradient(c,0,y,0,y+.13,'#ffdd88',i%3?'#e8a052':'#eead60','#bc6f34');
      c.fillRect(-x,y,x*2,len/8-.032);
      segment(c,-x+.04,y+.022,x-.04,y+.022,.013,'#ffe299');
      for(let s of [-1,1])oval(c,s*.265,y+.056,.021,.02,'#884021');
    }
    for(let x of [-.33,.33])for(let y of [-len*.41,len*.41]){
      oval(c,x,y,.069,.075,'#623b22');oval(c,x,y-.05,.065,.054,'#faca71');oval(c,x,y-.049,.041,.032,'#ac6625')
    }
    c.restore()
  }
  function terrain(c,p,occupied=false){
    const {x,y,t,seed}=p;
    if(t==='#'||t==='f'){
      let name=t==='#'?'rock':level===2||(!level&&seed%2===0)?'palm':'forest';
      oval(c,x+.021,y+.15,.39,.16,'#27462044');
      if(occupied)imageAt(c,name,x-.205,y-.135,.56,.81);
      else imageAt(c,name,x,y+.04,t==='#'?.96:.91,.74);
    }
  }
  function layout(s) {
    const r=board.getBoundingClientRect();
    w=r.width;h=r.height;if(!w||!h)return;
    dpr=Math.min(3,devicePixelRatio||1,Math.sqrt(4000000/(w*h)));
    board.width=Math.round(w*dpr);board.height=Math.round(h*dpr);
    const hud=document.getElementById('hud').getBoundingClientRect(),rails=w>=580&&w>=h*1.5;
    const top=rails?7:hud.bottom+8;
    const bottom=document.getElementById(rails?'guide':'bottom').getBoundingClientRect().top-7;
    let area=bottom-top;
    wide=w>h*1.16;
    sy=wide?.88:clamp((area/w)*.694,.78,1.01);
    k=Math.min((w-8)/(wide?10.36:7.3),(area-.01)/(wide?7*sy+.58:9.53*sy+.94));
    if(rails)k=Math.min((w-2*hud.right-9)/10.26,(area-1)/(7*sy+.5));
    k=Math.max(16,k);
    cx=w/2;cy=(bottom+top)/2+.2*k;
    if(wide)cy=(bottom+top)/2+.074*k;
    level=s.level;theme=palettes[level];cells=[];
    for(let y=0;y<11;y++)for(let x=0;x<7;x++){
      const p={x,y},t=s.map[y][x];if(t!=='~')cells.push({...world(p),p,t,seed:1+x+y*7});
    }
    cells.sort((a,b)=>a.y-b.y);
    land=cells.filter(p=>p.t!=='=');
    const bg=layer(),l=-cx/k,t=-cy/k,ww=w/k,hh=h/k;
    let g=bg.createRadialGradient(0,0,1,0,0,Math.max(7,Math.hypot(ww,hh)*.56));
    g.addColorStop(0,'#11d0d5');g.addColorStop(.52,'#08b6da');g.addColorStop(1,'#0965bf');
    bg.fillStyle=g;bg.fillRect(l-1,t-1,ww+2,hh+2);
    deco=[];
    for(let i=0;i<Math.min(1100,ww*hh*3);i++){
      let x=l+rand(i+6)*ww,y=t+rand(i+638)*hh;
      oval(bg,x,y,.16+rand(i+3)*.47,.022+rand(i+44)*.07,i%2?'#b7ffff12':'#0159b611',-.17);
      if(i%3===0)deco.push({x,y,a:rand(i+4)*tau,r:.06+rand(i+43)*.21});
    }
    const edge=wide?5.7:3.24;
    for(let [x,y,size] of [[-edge,-(wide?2:4.45),1.37],[edge*.96,wide?2.22:4.64,1.5],[-ww*.43,hh*.27,1.07],[ww*.4,-hh*.29,.91]]){
      if((!wide&&size<1.2)||cells.some(p=>Math.hypot(x-p.x,y-p.y)<size*.59+.52))continue;
      oval(bg,x,y+size*.25,size*.56,size*.15,'#68fbe67a');imageAt(bg,'islet',x,y,size,.56)
    }
    sea=bg.canvas;
    const b=layer();coast(b);for(const p of cells)if(p.t==='=')bridge(b,p);
    for(const p of land)if(p.t==='#')terrain(b,p);
    base=b.canvas;
  }
  function hit(x,y,s){
    const a=(x-cx)/k,b=(y-cy)/k;
    // The top of a tall figurine may extend above its tile.
    for(let u of s.units.slice().sort((a,b)=>world(b).y-world(a).y)){
      let p=world(u);
      if(Math.abs(p.x-a)<.31&&b>p.y-.57&&b<p.y+.31)return u;
    }
    let pick=null,best=.59;
    for(let cell of cells){
      let d=Math.hypot(a-cell.x,(b-cell.y)/sy);
      if(d<best){best=d;pick=cell.p}
    }
    return pick
  }
  function flag(c,f,t,busy){
    const p=world(f);
    const col=['#1074fb','#ff3f30'][f.side]||'#ffca19';
    c.save();c.translate(p.x-(busy?.35:.08),p.y+(busy?-.1:0));c.scale(busy?.73:1,busy?.73:1);
    if(!busy){
      oval(c,0,.2,.32,.15,'#40513370');
      oval(c,0,.15,.28,.135,'#70643a');
      oval(c,0,.11,.27,.117,'#fff0bd');
      oval(c,0,.11,.2,.085,col)
    }
    segment(c,0,.13,0,-.52,.073,'#694623');segment(c,-.009,.11,-.009,-.49,.027,'#ffecb7');
    oval(c,0,-.54,.06,.06,'#ffb214');oval(c,-.012,-.558,.033,.033,'#fff5a6');
    let d=.045*Math.sin(t*4+p.x);
    c.beginPath();c.moveTo(.01,-.48);c.bezierCurveTo(.17,-.58,.24,-.35,.45,-.46+d);c.lineTo(.45,-.15+d);c.bezierCurveTo(.26,-.06,.17,-.31,.01,-.18);c.closePath();c.fillStyle=col;c.fill();c.lineWidth=.03;c.strokeStyle='#704426';c.stroke();
    segment(c,.15,-.33,.28,-.3,.046,'white');segment(c,.215,-.385,.215,-.245,.046,'white');
    c.restore()
  }
  function label(c,text,x,y,col,size=.3){
    c.font='1000 '+size+'px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=.07;c.strokeStyle='#082548';c.lineJoin='round';c.strokeText(text,x,y);c.fillStyle=col;c.fillText(text,x,y);
  }
  function bar(c,u,x,y,ready){
    const hp=u.hp/T.types[u.type].hp, length=u.type==='hq'?.81:.64;
    segment(c,x-length/2,y+.01,x+length/2,y+.01,.146,'#142c48');
    segment(c,x-length/2,y,x+length/2,y,.086,'#405363');
    segment(c,x-length/2,y,x-length/2+length*hp,y,.087,u.side?'#ff4836':'#0585ff');
    segment(c,x-length/2,y-.019,x-length/2+length*hp,y-.019,.027,u.side?'#ffb39a':'#76e7ff');
    if(ready){
      oval(c,x-length/2,y,.094,.094,'#193957');oval(c,x-length/2,y,.064,.064,'#fcffb0')
    }
  }
  function unit(c,u,p,t,sel,marching,active,reverse=false){
    const {x,y}=p,sz={hq:1.12,rifle:.93,rocket:.97,tank:.98,gun:.95}[u.type],isReady=u.type!=='hq'&&!u.acted&&active;
    const bounce=marching?Math.abs(Math.sin(marching*Math.PI*2))*.107:(reduce||!isReady?0:Math.sin(3.35*t+u.id*2)*.018);
    oval(c,x+.025,y+.192,.395,.158,'#2438194a');
    oval(c,x,y+.172,.32,.114,'#1d3b1a54');
    if(active&&u.acted)c.globalAlpha=.75;
    imageAt(c,sprite(u),x,y+.235-bounce,sz*(sel?1.075:1),1,reverse);
    c.globalAlpha=1;
    bar(c,u,x,y+.307,isReady);
    if(u.acted&&active){
      oval(c,x-.3,y+.26,.133,.133,'#263e60');
      segment(c,x-.362,y+.251,x-.324,y+.296,.042,'white');
      segment(c,x-.324,y+.296,x-.234,y+.211,.042,'white');
    }
  }
  function draw(view,ms){
    if(!base)return;
    const {s,sel,moves,targets,buy,anim}=view,c=ink,t=ms/1000,pulse=reduce?.5:.5+.5*Math.sin(t*5);
    const pos=anim?clamp((ms-anim.start)/anim.dur,0,1):0;
    c.setTransform(1,0,0,1,0,0);c.drawImage(sea,0,0);
    c.save();c.scale(dpr,dpr);c.translate(cx,cy);c.scale(k,k);
    for(let d of deco){
      let v=Math.sin(d.a+t*1.8),x=d.x+v*.08;
      if(v<-.46)continue;
      c.globalAlpha=.33*(v+.46);oval(c,x,d.y,d.r,.017,'#e1ffff',-.15);
      if(v>.65&&d.r>.19)oval(c,x,d.y,.015,.059,'#eeffff',.13)
    }
    c.globalAlpha=1;
    c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(base,0,0);c.restore();
    if(sel&&sel.side!==s.side&&sel.type!=='hq') {
      for(let cell of cells)if(cell.t!=='#'&&T.inRange(sel,cell.p))hex(c,cell,.91,'#ff603477',0,'#ff653d',.025)
    }
    for(let m of moves) {
      const p=world(m);
      hex(c,p,.94,buy?'#53e646cc':'#1baffac4',0,buy?'#f9ff9f':'#c4fdff',.052);
    }
    for(let cell of land)if(cell.t==='f')terrain(c,cell,T.at(s,cell.p.x,cell.p.y));
    for(let f of s.flags)flag(c,f,t,T.at(s,f.x,f.y));
    for(let m of moves) {
      const {x,y}=world(m);
      if(buy) {
        oval(c,x,y,.21,.21,'#115c37');segment(c,x-.093,y,x+.093,y,.068,'#fff');segment(c,x,y-.093,x,y+.093,.068,'#fff')
      }else {
        oval(c,x,y+.04,.12,.12,'#12436c85');oval(c,x,y,.088+.02*pulse,.088+.02*pulse,'#edffff')
      }
    }
    if(sel)hex(c,world(sel),.97,'#fff6829c',0,'#fff8bf',.06+.024*pulse);
    for(let v of targets)hex(c,world(v),.975,'#ff532fa3',0,'#ff3428',.058);
    const units=s.units.map(u=>({u,p:world(u)}));
    for(let entry of units)if(anim?.kind==='move'&&entry.u.id===anim.id){
      const path=anim.path,q=pos*(path.length-1),j=Math.min(path.length-2,Math.floor(q));
      let a=world(path[j]),b=world(path[j+1]);entry.p=mix(a,b,q-j);
      entry.flip=(b.x-a.x)*(entry.u.side?-1:1)<-.1;entry.step=q;
      for(let v=1;v<=4;v++){
        let pt=mix(a,b,Math.max(0,q-j-.09*v));
        oval(c,pt.x+.08*Math.sin(v*3.8),pt.y+.17-.023*v,.047*v,.028*v,'#ffeabf75')
      }
    }
    if(anim?.kind==='attack'){
      let a=world(anim.from),b=world(anim.to),dir=Math.atan2(b.y-a.y,b.x-a.x);
      for(let e of units)if(e.u.id===anim.from.id) {
        e.flip=(b.x-a.x)*(e.u.side?-1:1)<-.12;
        let r=Math.sin(Math.min(1,pos*2.75)*Math.PI)*.12;
        e.p.x-=Math.cos(dir)*r;e.p.y-=Math.sin(dir)*r
      }
    }
    units.sort((a,b)=>a.p.y-b.p.y);
    for(let {u,p,step,flip} of units){
      if(anim?.kind==='buy'&&anim.id===u.id)p.y-=.37*(1-pos)**2;
      unit(c,u,p,t,sel===u,step,s.side===u.side,flip)
    }
    for(let v of targets){
      const p=world(v),r=.42+pulse*.035;
      c.strokeStyle='#ff3017';c.lineWidth=.06;
      c.beginPath();c.arc(p.x,p.y-.15,r,0,tau);c.stroke();
      for(let j=0;j<4;j++){
        let a=j*Math.PI/2,x=Math.cos(a),y=Math.sin(a);
        segment(c,p.x+x*(r-.08),p.y-.15+y*(r-.08),p.x+x*(r+.065),p.y-.15+y*(r+.065),.05,'white')
      }
      label(c,'−'+T.damage(s,sel,v),p.x+.26,p.y-.59,'#fffdb2',.32)
    }
    if(anim?.kind==='attack'){
      const a=world(anim.from),b=world(anim.to),q=pos;
      a.y-=.2;b.y-=.17;
      const shot=j=>{
        let p=mix(a,b,j);
        if(anim.from.type==='gun'||anim.from.type==='rocket')p.y-=Math.sin(j*Math.PI)*.55;
        return p
      };
      for(let i=0;i<8;i++){
        let p=shot(Math.max(0,q-.027*i));oval(c,p.x,p.y,.136-i*.013,.127-i*.012,'#ff7624a6')
      }
      let p=shot(q);oval(c,p.x,p.y,.11,.11,'#ffed67');oval(c,p.x,p.y,.065,.065,'white')
    } else if(anim?.kind==='hit') {
      const p=world(anim.to),q=pos;
      c.save();c.translate(p.x,p.y-.17);
      c.globalAlpha=1-q;
      for(let i=0;i<18;i++){
        let a=i*tau/18,r=(.36+.49*rand(i*12))*Math.sqrt(q);
        let x=Math.cos(a)*r,y=Math.sin(a)*r-.3*q;
        if(i%2===0)oval(c,x,y,.17+.084*q,.17+.084*q,i%4===0?'#ff5a1f':'#ffe982');
        else segment(c,x*.67,y*.67,x,y,.061,'#fffac5')
      }
      oval(c,0,0,.53*(1-q),.49*(1-q),'#fffddd');c.globalAlpha=1;
      label(c,'−'+anim.hit,0,-.27-.59*q,'#fff38b',.43);c.restore()
    } else if(anim?.kind==='buy') {
      let p=world(anim);
      c.globalAlpha=1-pos;oval(c,p.x,p.y+.14,.56*pos,.27*pos,'#feff99');c.globalAlpha=1
    }
    c.restore()
  }
  function preview(canvas,s){
    canvas.width=210;canvas.height=294;
    let c=canvas.getContext('2d');
    c.translate(105,147);c.scale(28,28);
    for(let y=0;y<11;y++)for(let x=0;x<7;x++){
      let t=s.map[y][x];if(t==='~')continue;
      let px=x-3+.5*(y&1),py=(y-5)*sqrt3/2;
      c.beginPath();
      for(let j=0;j<6;j++)c.lineTo(px+.56*Math.sin(j*tau/6),py+.56*Math.cos(j*tau/6));
      c.closePath();c.fillStyle=({'#':'#747e92',f:'#28ac66','=':'#d58129'})[t]||palettes[s.level][1];c.fill();
      if(T.flagAt(s,x,y))oval(c,px,py,.38,.38,'#ff9500')
    }
    for(let u of s.units)if(u.type==='hq')imageAt(c,sprite(u),0,(u.y-5)*sqrt3/2,1.77,.58)
  }
  return {ready,url,draw,layout,hit,preview};
})();
