// Street routing and the two navigation views share the same X/Z coordinates.
const {sin,cos,hypot,abs,min,max,PI}=Math;
const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
const bound=x=>max(-240,min(x,240));
const line=x=>bound(80*Math.round(x/80));
const pt=(x,z)=>({x,z});
function entries(p){
  const across=pt(bound(p.x),line(p.z)),along=pt(line(p.x),bound(p.z));
  const a=dist(p,across),b=dist(p,along),r=max(10,min(a,b)+2);
  const list=[];
  if(a<=r)list.push({p:across,along:false});
  if(b<=r)list.push({p:along,along:true});
  return list;
}
export function route(player,target){
  if(!target)return [];
  const goal=pt(target.x,target.z);
  if(dist(player,goal)<15)return [goal];
  let best=Infinity,way=[goal];
  const end=entries(target);
  // A rectangular grid without one-way restrictions needs at most two turns.
  // Evaluate all valid cross streets, preferring a gentle turn to a U-turn.
  for(const a of entries(player))for(const b of end){
    function consider(...corners){
      const path=[];
      let score=0,prev=player;
      for(const q of [a.p,...corners,b.p,goal]){
        const d=dist(prev,q);score+=d;
        if(d>.01)path.push(q);
        prev=q;
      }
      if(!path.length)return;
      // Ignore lane-centering and short stubs when determining the next turn.
      while(path.length>1&&dist(player,path[0])<10)path.shift();
      if(path.length>1&&dist(path[path.length-2],goal)<10)path.splice(-2,1);
      const first=path[0],d=dist(player,first);
      if(d>0&&Number.isFinite(player.a)){
        const backward=((first.x-player.x)*sin(player.a)+(first.z-player.z)*cos(player.a))/d;
        score+=4*(1+backward)+10*max(0,backward);
      }
      score+=1.6*path.length;
      if(score<best){best=score;way=path}
    }
    const u=a.p,v=b.p;
    if(a.along!==b.along)consider(a.along?pt(u.x,v.z):pt(v.x,u.z));
    else if(a.along?u.x===v.x:u.z===v.z)consider();
    else for(let n=-240;n<=240;n+=80){
      if(a.along)consider(pt(u.x,n),pt(v.x,n));
      else consider(pt(n,u.z),pt(n,v.z));
    }
  }
  way[way.length-1]=goal;
  return way
}

const maps=new WeakMap(), empty=[];
const aqua='#54ffda', amber='#ffd35d', dark='#100e22', rose='#ff548f';
function circle(c,x,y,r,fill,stroke,width=1){
  c.beginPath();c.arc(x,y,r,0,2*PI);
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
}
function shape(c,color,...p){
  c.fillStyle=color;c.beginPath();c.moveTo(p[0],p[1]);
  for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
  c.closePath();c.fill()
}
function type(c,text,x,z,size,color){
  c.font='bold '+size+'px system-ui, sans-serif';
  c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  c.lineWidth=3;c.strokeStyle='#100f25dd';c.strokeText(text,x,z);
  c.fillStyle=color;c.fillText(text,x,z)
}
function basemap(blocks){
  if(maps.has(blocks))return maps.get(blocks);
  const canvas=document.createElement('canvas');canvas.width=canvas.height=1000;
  const c=canvas.getContext('2d');c.translate(500,500);c.scale(500/310,500/310);
  const rect=(x,z,w,h,color)=>{c.fillStyle=color;c.fillRect(x,z,w,h)};
  const sea=c.createLinearGradient(-310,-310,310,310);
  sea.addColorStop(0,'#0a2238');sea.addColorStop(1,'#12425a');rect(-310,-310,620,620,sea);
  c.strokeStyle='#aceaef13';c.lineWidth=.65;c.beginPath();
  for(let i=-600;i<=600;i+=20){c.moveTo(i,-310);c.lineTo(i+360,310)}
  c.stroke();
  rect(-265,-265,530,530,'#39e4d91a');rect(250,-265,51,530,'#39e4d91a');
  rect(-259,-259,518,518,'#55879b');rect(-258,-258,516,516,'#393855');
  rect(256,-258,38,516,'#a0726b');rect(257,-258,34,516,'#805963');
  rect(258,-258,4,516,'#9f8685');rect(294,-258,2,516,'#52cbc0');
  for(let z=-227;z<240;z+=19)rect(289,z,2,8,'#c5b09999');
  // Districts, building footprints and small rooftop highlights.
  for(let x=-240;x<240;x+=80)for(let z=-240;z<240;z+=80){
    const tile=x===160?'#393150':x===-240&&z<0?'#28334c':x<0&&z>0?'#372a4c':'#2c2a49';
    rect(x+10,z+10,60,60,tile)
  }
  for(const {x,z,w,d} of blocks){
    rect(x-w/2,z-d/2,w,d,'#1a1934');rect(x-w/2,z-d/2,w,1.3,'#65678588');
    if(w>17&&d>17)rect(x-w*.35,z-d*.35,w*.7,d*.7,'#24203c')
  }
  c.beginPath();c.lineCap='square';
  for(let n=-240;n<=240;n+=80){
    c.moveTo(-240,n);c.lineTo(240,n);c.moveTo(n,-240);c.lineTo(n,240)
  }
  c.strokeStyle='#80819e';c.lineWidth=19;c.stroke();
  c.strokeStyle='#5c627f';c.lineWidth=16;c.stroke();
  c.strokeStyle='#bdc1d86b';c.lineWidth=1;c.setLineDash([5,5]);c.stroke();
  maps.set(blocks,canvas);return canvas
}
const sites=[
  [-184,148,rose,'club'],[55,170,'#6ceaff','garage'],[230,41,'#aecbff','hotel'],
  [-160,-160,'#9fb7de','docks'],[-40,-12,'#dda4ff','casino']
];
function site(c,x,z,color,kind,s){
  c.save();c.translate(x,z);c.scale(s,s);circle(c,0,0,10,dark,color,1.25);
  c.fillStyle=color;c.strokeStyle=color;c.lineWidth=2;c.lineCap='round';
  switch(kind){
    case 'club':
      c.beginPath();c.moveTo(0,6);c.bezierCurveTo(-13,-2,-4,-9,0,-4);
      c.bezierCurveTo(4,-9,13,-2,0,6);c.fill();break;
    case 'garage':
      circle(c,2.3,-2.3,4,color);
      shape(c,dark,-.5,-6,1,-1,6,-.2,7,-7);
      shape(c,color,-.3,-2.5,2.5,.3,-4,6,-6,4);break;
    case 'hotel':type(c,'H',0,0,13,color);break;
    case 'casino':shape(c,color,0,-7,5,0,0,7,-5,0);break;
    case 'docks':
      circle(c,0,-4,1.8,null,color,1.7);
      c.beginPath();c.moveTo(0,-2);c.lineTo(0,5);c.moveTo(-5,1);c.quadraticCurveTo(0,10,5,1);
      c.moveTo(-3,-.4);c.lineTo(3,-.4);c.stroke();break;
  }
  c.restore()
}
export function drawMap(canvas,{big=false,player,cameraYaw=0,blocks=empty,cars=empty,cops=empty,target=null,loot=empty,rivals=empty}){
  const c=canvas.getContext('2d'),w=canvas.width,r=big?310:96,k=w/(2*r);
  const cx=big?0:player.x,cz=big?0:player.z,a=big?0:cameraYaw,ca=cos(a),sa=sin(a),s=big?1.18:.93;
  function project(p){
    const x=p.x-cx,z=p.z-cz;return pt(x*ca-z*sa,x*sa+z*ca)
  }
  function visible({x,z},radius=0){return big||x*x+z*z<(r-radius)**2}
  c.save();c.clearRect(0,0,w,w);c.translate(w/2,w/2);c.scale(k,k);
  if(!big){c.beginPath();c.arc(0,0,r,0,PI*2);c.clip()}
  c.fillStyle='#0e3146';c.fillRect(-r,-r,r*2,r*2);
  c.save();c.rotate(a);c.translate(-cx,-cz);
  c.drawImage(basemap(blocks),-310,-310,620,620);c.restore();
  c.lineJoin=c.lineCap='round';
  if(big){
    for(const [x,z,text] of [[-158,-200,'旧码头'],[42,-126,'金融区'],[-39,-48,'娱乐城'],[-172,110,'夜店街'],[46,207,'改装厂'],[187,38,'滨海酒店']]){
      type(c,text,x,z,18,'#daddf2cb')
    }
    c.save();c.translate(276,-80);c.rotate(PI/2);type(c,'日 落 沙 滩',0,0,17,'#f2d7c7cf');c.restore();
    shape(c,'#e0e5ff',-283,-297,-275,-276,-283,-281,-291,-276);
    type(c,'N',-283,-263,18,'#f8effc');
    c.strokeStyle='#d8e4f2bf';c.lineWidth=2;c.beginPath();c.moveTo(-285,281);c.lineTo(-285,288);
    c.lineTo(-205,288);c.lineTo(-205,281);c.stroke();type(c,'80 m',-245,272,15,'#dee9f4')
  }else{
    c.save();c.rotate(a);c.strokeStyle='#fff8';c.lineWidth=1;
    for(let j=0;j<32;j++){
      c.beginPath();c.moveTo(0,-r+1);c.lineTo(0,-r+(j%8?4:8));c.stroke();c.rotate(PI/16)
    }
    c.restore();
    const north=project(pt(cx,cz-r+11));type(c,'N',north.x,north.z,15,'#fff')
  }
  if(target){
    const color=target.color||amber;
    const from=project(player);c.beginPath();c.moveTo(from.x,from.z);
    for(const wp of route(player,target)){const p=project(wp);c.lineTo(p.x,p.z)}
    c.strokeStyle='#120e2ac7';c.lineWidth=big?12:9;c.stroke();
    c.strokeStyle=color;c.lineWidth=big?7:5.5;c.stroke()
  }
  for(const car of cars){
    const p=project(car);if(!visible(p,2))continue;
    c.save();c.translate(p.x,p.z);c.rotate(a-(car.a||0));
    c.fillStyle=dark;c.fillRect(-3.6,-5.3,7.2,10.6);
    c.fillStyle='#dfe6f8';c.fillRect(-2.5,-4.2,5,8.4);
    c.fillStyle='#61709d';c.fillRect(-2.5,-2.5,5,1.6);c.restore()
  }
  for(const item of loot){
    const p=project(item);if(!visible(p,2))continue;
    circle(c,p.x,p.z,big?9:7,'#60ee9c',dark,1.5);
    c.textAlign='center';c.textBaseline='middle';c.font='900 '+(big?14:11)+'px Arial, sans-serif';c.fillStyle=dark;c.fillText('$',p.x,p.z)
  }
  for(const [x,z,color,kind] of sites){
    const p=project(pt(x,z));if(visible(p,4))site(c,p.x,p.z,color,kind,s)
  }
  for(const enemy of rivals){
    const {x,z}=project(enemy);if(!visible({x,z}))continue;
    shape(c,dark,x,z+8,x-8,z-5,x+8,z-5);
    shape(c,'#ff546d',x,z+5,x-5,z-3,x+5,z-3)
  }
  for(const cop of cops){
    const {x,z}=project(cop);if(!visible({x,z}))continue;
    circle(c,x,z,7.5,dark,'#fff',1.3);circle(c,x,z,6,'#ff3958');
    c.fillStyle='#4989ff';c.beginPath();c.arc(x,z,6,-PI/2,PI/2);c.fill()
  }
  if(target){
    let {x,z}=project(target);
    const d=hypot(x,z),off=!big&&d>r-13,color=target.color||amber;
    if(off){x*=81/d;z*=81/d}
    c.save();c.translate(x,z);
    if(off){
      c.rotate(Math.atan2(z,x));shape(c,dark,13,0,-8,-10,-5,0,-8,10);
      shape(c,color,10,0,-5,-6.5,-2,0,-5,6.5)
    }else{
      c.scale(s,s);circle(c,0,0,14,null,dark,5);circle(c,0,0,14,null,color,2.8);
      if(!sites.some(([x,z])=>hypot(x-target.x,z-target.z)<5))circle(c,0,0,5,color,dark,1.8)
    }
    c.restore()
  }
  const me=project(player);c.save();c.translate(me.x,me.z);c.rotate(a-(player.a||0));
  c.scale(s,s);circle(c,0,0,17,'#34ffcd2b');
  shape(c,dark,0,-17,13,12,0,8,-13,12);
  shape(c,'#d5fff9',0,-14,10,10,0,5,-10,10);
  shape(c,aqua,0,-10,8,8,0,4,-8,8);
  c.restore();
  if(!big)circle(c,0,0,r-1,null,'#fff4',1.8);
  c.restore()
}
