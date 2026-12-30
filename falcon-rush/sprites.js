// Red Falcon • original pixel animation for a 480-pixel stage.
(() => {
'use strict';
const ink='#101027', dark='#252038', steel='#464662', gray='#7c849a', ice='#dceef2',
  aqua='#10aea5', mint='#81f5ce', petrol='#125265', sea='#127980',
  gold='#ffb11b', honey='#fff08d', red='#f83236', peach='#ffbf76', skin='#ffe2a1', rust='#bd553e',
  armor=[dark,steel,gray,ice], teal=[petrol,sea,aqua,mint], yellow=['#7b3935','#d97721','#ffb22c','#fff0a0'],
  plum=['#382647','#664878','#94649a','#e1a4ce'], scarlet=['#721f39','#c5393e','#fb6546','#ffbf71'],
  cobalt=['#203563','#3e6099','#759aca','#c0efff'], white=['#4d566e','#8d99b1','#d4dbd8','#fffedc'];
const round=Math.round, sin=Math.sin, PI=Math.PI;
let c;
function r(x,y,w,h,color){c.fillStyle=color;c.fillRect(round(x),round(y),w,h)}
function p(x,y,color){r(x,y,1,1,color)}
function l(x,y,a,b,color,w=1){
  let n=Math.max(Math.abs(a-x),Math.abs(b-y)),o=w>>1;
  if(!n)return r(x-o,y-o,w,w,color);
  c.fillStyle=color;
  for(let i=0;i<=n;i++) c.fillRect(round(x+(a-x)*i/n)-o,round(y+(b-y)*i/n)-o,w,w)
}
function oval(x,y,rx,ry,color){
  for(let j=-ry;j<=ry;j++){
    const v=Math.floor((rx+.36)*Math.sqrt(1-(j/(ry+.42))**2));
    r(x-v,y+j,2*v+1,1,color)
  }
}
function disc(x,y,d,color){oval(x,y,d,d,color)}
function bevel(x,y,w,h,d,color){
  r(x,y+d,w,h-2*d,color);
  for(let j=0;j<d;j++){
    const ww=w-2*d+2*j;
    r(x+d-j,y+j,ww,1,color);r(x+d-j,y+h-j-1,ww,1,color)
  }
}
// Four-tone, chamfered armour plates. Size is measured across the outer ink line.
function plate(x,y,w,h,a=armor,d=2){
  d=Math.min(d,(w-2)>>1,(h-2)>>1);
  bevel(x,y,w,h,d,ink);
  bevel(x+1,y+1,w-2,h-2,Math.max(0,d-1),a[0]);
  if(w>=5&&h>=5){
    bevel(x+1,y+1,w-3,h-3,Math.max(0,d-1),a[1]);
    bevel(x+2,y+1,w-4,Math.max(2,Math.floor(h*.48)),Math.max(0,d-2),a[2]);
    r(x+d,y+1,w-2*d,1,a[3]);r(x+w-2,y+d,1,Math.max(1,h-2*d-1),a[2])
  }
}
function bolt(x,y){r(x,y,2,2,ink);p(x,y,ice)}
function vents(x,y,n,h){
  for(let i=0;i<n;i++,x+=3){r(x,y,2,h,ink);r(x,y+h,2,1,gray)}
}
function hub(x,y,h,a=armor){
  disc(x,y,h,ink);disc(x,y,h-1,a[1]);disc(x,y-1,h-2,a[2]);disc(x,y,h-3,a[0]);
  if(h>4){disc(x,y,h-4,ink);disc(x,y,h-5,a[2]);p(x,y-1,a[3])}
}
function joint(x,y,a,b,w,pal=armor){
  l(x,y,a,b,ink,w);l(x,y,a,b,pal[0],w-2);l(x,y-1,a,b-1,pal[2],Math.max(1,w-4))
}
function hazard(x,y,n,h){
  r(x,y,n*6,h,ink);
  for(let i=0;i<n;i++)for(let j=0;j<h;j++)r(x+i*6+h-j-1,y+j,3,1,j===0?honey:gold)
}
function eye(x,y,w,h=3){
  r(x-1,y-1,w+2,h+2,ink);r(x,y,w,h,'#b61048');r(x+1,y,w-1,h-1,'#ff3840');
  r(x+2,y,w-3,1,'#ffbc54');r(x+w-4,y,2,h-1,'#fffbb2')
}
// Rasterize static details only once. Parts are then animated in local space.
const atlas=Object.create(null);
function layer(id,x,y,w,h,paint){
  let s=atlas[id];
  if(!s){
    s=document.createElement('canvas');s.width=w;s.height=h;
    const prev=c;
    c=s.getContext('2d');c.translate(-x,-y);
    paint();c=prev;
    atlas[id]=s;
  }
  c.drawImage(s,x,y)
}
function at(x,y,fn){c.save();c.translate(round(x),round(y));fn();c.restore()}
function pixels(x,y,rows,pal){
  rows.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(pal[row[i]])p(x+i,y+j,pal[row[i]])})
}
const hair={'#':ink,'b':'#831736','r':'#df2532','f':'#ff5123','y':'#ffb039','a':'#0b8fc6','m':'#67eafa','s':skin,'o':peach,'u':rust,'k':steel,'g':gold,'c':ice,'w':'#fff'};
function face(){
  layer('ace',-9,-14,19,15,()=>{
    pixels(-8,-14,[
      '....####.###.....',
      '..##fffr#ffr##...',
      '.#rfyffffryyff#..',
      '#bffrr#gg##gg###.',
      '#brfrgcmaggcmagf#',
      '#brr##aaa#gmaa#f#',
      '#rr#ggggg#gggg#r#',
      '#brg#k#rosu###s#.',
      '#bb#ck#rossw#oo#.',
      '.#b#kk#uossw#ss#.',
      '.#br##buosuossss#',
      '.#b#r#uuoossssu#.',
      '..#.#uouuossso#..',
      '....#uooou####...',
      '.....#######.....'
    ],hair)
  })
}
function tails(t,run,jump,duck){
  // The hair and scarf have independent follow-through.
  const f=sin(t*(run?18:5)), tip=jump?-3:round(f*1.6);
  at(-6,-10,()=>{
    layer('pony'+(jump?'j':run?'r':'i')+tip,-18,-6,22,23,()=>{
      const xx=run||jump?-13:-10, yy=(run?3:jump?0:7)+tip;
      l(-4,-2,-8,-1,ink,7);l(-3,-1,-7,-1,'#bb112e',6);
      l(-7,1,xx-2,yy-3,ink,4);l(xx-2,yy-3,xx-3,yy-4,ink,2);
      l(-7,1,xx-2,yy-3,'#ec2736',2);l(xx-2,yy-3,xx-3,yy-4,'#fb5824');
      l(-7,-1,xx,yy-4,ink,3);l(-7,-1,xx,yy-4,'#ffa329');
      l(-1,-1,-6,-2,ink,6);l(-6,-2,xx,yy,ink,5);l(xx,yy,xx-3,yy+1,ink,3);
      l(-1,-1,-6,-2,'#a51a31',4);l(-6,-2,xx,yy,'#b91b2c',3);
      l(-2,-2,-6,-3,'#ff5e1d',2);l(-6,-3,xx,yy-2,'#ff4527',2);
      l(-7,-2,xx,yy,'#ef2a26',2);l(xx,yy,xx-3,yy+1,'#ef2a26');
      l(-4,-3,-7,-3,'#ffa120');l(-3,-2,-6,-2,'#ff6232');l(-6,0,xx+2,yy+2,ink,2);l(-6,0,xx+2,yy+2,'#e22b27');
      r(-3,-3,3,5,ink);r(-2,-3,2,4,gold);r(-2,-3,2,1,honey)
    })
  });
  const y=run?round(f*2):2+round(f),k=run?18:14;
  l(-3,-1,-10,y,ink,5);l(-10,y,-k,y-tip-1,ink,4);
  l(-3,-1,-10,y,gold,3);l(-10,y,-k,y-tip-1,'#ff7e0c',2);
  l(-4,-2,-10,y-1,honey);l(-10,y-1,-k,y-tip-2,gold);
  l(-11,y,-k+1,y-tip+2,gold)
}
// Foot positions and knee positions for opposite phases of a running stride.
const gait=[[4,0,7,0],[2,0,3,0],[0,0,-2,0],[-2,0,-7,0],[-3,-1,-10,-2],[-1,-2,-9,-5],[2,-3,-4,-6],[5,-4,2,-5],[6,-3,6,-3],[6,-2,8,-1]];
const bob=[0,1,1,0,-1,0,1,1,0,-1];
function leg(o,phase,back,bot=false,bulk=false){
  const b=back?-1:1, run=o.run&&!o.jump&&!o.duck;
  const [kx,ky,fx,fy]=o.jump?(back?[-1,-1,-7,-4]:[6,-3,4,-1])
    :o.duck?(back?[-3,4,-8,0]:[6,1,4,0])
    :run?gait[(phase+(back?5:0))%10]:[b*4,0,b*5,0];
  const hx=b*2,hy=o.duck?-6:-11+(run?bob[phase]:0),y=ky-6,foot=fy-2;
  const a=bot?(bulk?plum:armor):[dark,'#284055','#447073','#8baba0'];
  l(hx,hy,kx,y,ink,bulk?8:6);l(kx,y,fx,foot,ink,5);
  l(hx,hy,kx,y,back?dark:a[1],bulk?6:4);l(kx,y,fx,foot,back?steel:a[0],3);
  if(!back){
    l(hx+1,hy,kx+1,y,a[2],2);l(kx+1,y,fx+1,foot,a[2]);
    r(kx-1,y-1,4,3,ink);r(kx,y-1,3,2,bot?a[2]:'#cf763b');r(kx,y-1,2,1,bot?a[3]:peach);
  }
  if(bot)r(fx-2,foot-2,4,2,a[2]);
  bevel(fx-3,fy-4,8,4,1,ink);r(fx-3,fy-1,8,1,ink);
  r(fx-2,fy-3,4,2,back?dark:bot?a[0]:'#774034');
  r(fx+1,fy-3,2,1,back?steel:bot?a[2]:'#ef9d52');
  p(fx+3,fy-2,back?steel:gray)
}
function smallWeapon(kind){
  const bot=kind==='trooper'||kind==='gunner';
  const end=bot?(kind==='gunner'?18:15):19;
  if(kind==='rocket'){
    plate(-10,-4,31,9,teal);
    plate(-12,-5,5,11,armor);r(-9,-3,1,7,ice);
    plate(13,-4,7,9,yellow);r(19,-3,3,7,ink);r(20,-2,1,4,red);vents(3,-1,3,3);
    r(2,-6,6,3,ink);r(3,-5,3,1,red)
  }else if(kind==='gunner'||kind==='heavy'){
    plate(-4,-4,15,9,bot?plum:yellow);
    plate(5,-3,end-4,7,armor);r(6,0,end-5,1,ink);r(7,1,end-6,1,gray);
    plate(end-3,-4,6,9,armor);r(end+2,-2,1,5,ink);
    hazard(-2,-2,2,3);r(4,-3,1,6,ink);hub(4,4,4,bot?plum:yellow)
  }else{
    plate(-7,-2,12,6,bot?plum:armor);
    r(8,-2,end-7,5,ink);r(9,-1,end-8,2,steel);r(11,-1,end-10,1,ice);
    plate(end-2,-2,5,5,armor,1);r(end+1,-1,1,3,ink);
    plate(-1,-3,14,7,kind==='scatter'?scarlet:armor);
    r(8,-5,5,3,ink);r(9,-4,3,1,bot?red:aqua);
    r(2,-1,5,1,ink);r(2,0,3,1,bot?red:gold);
    l(3,3,4,6,ink,4);l(3,3,4,5,steel,2);
    if(kind==='scatter'){r(9,1,12,2,ink);r(10,1,8,1,gray);r(9,2,6,2,rust)}
  }
  // Supporting glove and gripping hand travel with the receiver.
  r(8,1,5,4,ink);r(8,2,4,2,bot?gray:'#b15a31');r(9,2,3,1,bot?ice:peach);
  r(-2,1,5,4,ink);r(-1,2,3,2,steel);r(-1,2,3,1,bot?gray:gold)
}
function aim(o,y,kick,paint){
  c.save();c.translate(0,y);
  c.rotate((o.aim||0)-.045*(o.fire||0));c.translate(-round((o.fire||0)*kick),0);
  paint();c.restore()
}
function ace(o){
  const t=o.t||0,ph=Math.floor(t*19)%10;
  const dy=o.duck?8:o.run&&!o.jump?bob[ph]:o.jump?0:round(.56*sin(4*t));
  const x=(o.duck?3:o.run?1:0)-round(o.fire||0)-round(6*Math.max(0,-(o.aim||0)-.55));
  leg(o,ph,true);leg(o,ph,false);
  at(0,dy,()=>{
    if(!o.duck){
      plate(-7,-22,13,12,teal);r(1,-20,4,7,skin);r(2,-18,3,5,'#f1bd79');
      r(-5,-13,11,4,ink);r(-4,-12,9,2,'#885338');r(0,-12,3,2,gold);
      r(-6,-13,4,5,ink);r(-5,-12,3,3,'#a65f37');r(-5,-12,3,1,peach);
    }else plate(-7,-21,14,11,teal);
    plate(-11,-21,7,10,teal);r(-10,-17,3,2,gold);r(-10,-14,4,1,mint);
    at(x,-21+(o.duck?3:0),()=>{
      tails(t,o.run,o.jump,o.duck);face();
      r(-5,-1,11,3,ink);r(-4,-1,9,2,gold);r(0,-1,5,1,honey);r(-6,-2,3,3,'#f87514')
    });
    // Rear arm reaches the foregrip.
    const a=o.aim||0,ax=round(9*Math.cos(a)-3*Math.sin(a)),ay=-18+round(9*Math.sin(a)+3*Math.cos(a));
    l(1,-16,ax,ay,ink,5);l(1,-16,ax,ay,rust,3);
    aim(o,-18,2,()=>layer('gun'+(o.weapon||'rifle'),-13,-7,38,17,()=>smallWeapon(o.weapon||'rifle')));
    const gx=round(-Math.sin(a)*3)-round(o.fire||0),gy=-18+round(Math.cos(a)*3);
    l(-5,-18,-5,-14,ink,6);l(-5,-14,gx,gy,ink,5);
    l(-5,-17,-5,-14,rust,4);l(-5,-15,gx,gy,peach,3);l(-5,-15,gx,gy,skin,1);
    r(-6,-18,3,4,peach);r(-6,-18,2,2,skin);r(-7,-18,5,1,mint);r(-9,-13,6,2,sea);r(-9,-13,3,1,aqua);
    r(gx-2,gy-2,4,4,ink);r(gx-1,gy-1,3,2,steel);p(gx,gy-1,ice)
  })
}
function robot(o){
  const t=o.t||0,heavy=o.kind==='gunner',ph=Math.floor(t*13)%10;
  leg(o,ph,true,true,heavy);leg(o,ph,false,true,heavy);
  const y=heavy?-18:-16;
  at(0,o.run?bob[ph]:round(sin(t*4)*.6),()=>{
    layer(o.kind,-13,-37,26,31,()=>{
      const a=heavy?plum:armor;
      plate(-7,y-4,14,-y-4,a);plate(-5,-13,10,5,armor);vents(-4,-11,2,1);
      plate(-10,y-6,6,12,a);r(-9,y-3,2,6,heavy?gold:red);r(-9,y-9,1,5,ink);
      if(heavy){plate(-12,-27,7,16,yellow);vents(-10,-23,1,7);r(-11,-31,2,5,ink)}
      // Segmented optical shell.
      plate(-7,y-14,15,13,a,4);
      r(-5,y-10,13,7,ink);r(5,y-7,3,4,steel);
      plate(-2,y-5,8,5,a,1);r(0,y-3,4,1,ink);
      plate(-6,y-15,13,6,a,2);r(2,y-14,2,4,heavy?gold:'#fe5657');
      r(-3,y-11,12,2,ink);r(-2,y-11,10,1,a[2]);hub(-5,y-7,3,a);
      if(heavy){plate(-5,y-17,8,5,yellow);r(-4,y-16,6,1,honey)}
      r(-8,y-13,1,5,ink);p(-8,y-13,red);
      plate(-11,y-3,9,8,a);bolt(-9,y-1)
    });
    eye(-1,y-8,8,Math.floor(t*2)%11===4?2:3);
    aim(o,y,2,()=>layer('gun'+o.kind,-10,-8,33,19,()=>smallWeapon(o.kind)));
    joint(-6,y+1,-4,y+5,5,armor);joint(-4,y+4,1,y+3,5,armor);
    plate(heavy?-12:-10,y-3,heavy?10:8,heavy?9:7,heavy?yellow:plum);r(-8,y,4,1,heavy?ink:red)
  })
}
function drone(o){
  const t=o.t||0;
  for(let q=-1;q<=1;q+=2){
    const x=q*11;
    r(x-2,-16,5,9,ink);r(x-1,-15,3,6,gray);
    r(x-3,-9,7,3,ink);r(x-2,-8,5,2,aqua);
    let z=round(sin(t*34+q)*1.2);
    r(x-1,-7,3,5+z,mint);r(x,-7,1,6+z,ice);
    let s=round(7*Math.cos(t*50+q));
    r(x-Math.abs(s),-17,2*Math.abs(s)+1,2,ink);r(x-Math.abs(s),-17,Math.abs(s),1,gray);
    r(x-1,-18,3,2,ink);r(x,-18,1,1,gold)
  }
  aim(o,-9,1,()=>{plate(3,-2,12,5,armor,1);r(11,-2,2,5,ink);p(14,0,red)});
  layer('drone',-16,-21,33,21,()=>{
    plate(-14,-15,25,8,armor);plate(-9,-18,18,15,plum,5);
    plate(-7,-20,9,5,yellow);r(-6,-19,7,1,honey);plate(-4,-7,10,6,armor);
    r(-1,-4,4,2,ink);r(-1,-4,3,1,red);r(5,-15,4,2,ink);
    hub(-7,-11,3);p(-7,-11,aqua);r(-13,-11,2,1,red);r(10,-14,3,3,ink);r(10,-13,3,1,gold)
  });
  eye(-2,-13,10,4);r(1,-13,2,3,Math.floor(t*7)%2?ice:honey)
}
function tread(t,move,w){
  const phase=move?Math.floor(t*31)%5:0;
  bevel(-w,-13,2*w+1,13,5,ink);bevel(-w+1,-12,2*w-1,11,4,steel);bevel(-w+2,-11,2*w-3,9,3,ink);
  for(let i=0;i<5;i++){
    let x=round((i-2)*(w-6)/2);
    hub(x,-7,5);r(x-1,-8,3,3,dark);r(x-1,-8,2,2,gray);
    if(move)p(x+round(3*sin(t*20)),-7+round(3*Math.cos(t*20)),ice)
  }
  for(let x=-w+4+(4-phase);x<w-3;x+=5){
    r(x,-2,3,1,gray);r(x,-1,3,1,dark);r(x,-13,3,1,ice)
  }
  l(-w+1,-6,-w+3,-4,gray);l(w-1,-6,w-3,-4,gray)
}
function barrel(size,a,thick=7){
  plate(-4,-(thick>>1),size+3,thick,armor);r(7,0,size-9,1,ink);
  plate(7,-(thick>>1)-1,8,thick+2,a);
  plate(size-8,-(thick>>1)-1,9,thick+2,armor);
  r(size-4,-(thick>>1),2,thick,gold);r(size-1,1-(thick>>1),2,thick-2,ink);
  r(size-1,2-(thick>>1),1,thick-4,red)
}
function vehicle(o,player){
  const t=o.t||0,w=player?28:23,base=player?-23:-18,a=player?teal:plum,b=player?yellow:scarlet;
  tread(t,o.run,w);
  const id=player?'aceTank':'crawler';
  at(0,(o.run&&Math.floor(t*13)%2===0?1:0),()=>{
    if(player)at(-6,-26,()=>{tails(t,o.run,o.jump,false);face()});
    layer(id,-32,-40,64,36,()=>{
      plate(-w,base+3,2*w+1,-base-10,a,4);plate(-w+1,-16,w*2,7,a);
      plate(-w+6,base-5,w+15,player?13:12,a,4);
      l(-w+1,base+3,-w-1,base-3,ink,4);l(-w+1,base+3,-w-1,base-3,gray,2);
      if(player){
        plate(-23,-28,11,8,armor);r(-21,-31,2,5,ink);r(-20,-34,1,3,ink);p(-20,-34,red);
        plate(-16,-30,20,6,teal);r(-12,-28,11,1,mint);
        plate(-18,-23,13,6,yellow);vents(-16,-21,3,2);
      }else{
        plate(-14,-29,22,9,plum);plate(-9,-31,11,5,armor);eye(-4,-26,11,3);
        r(-15,-30,1,9,ink);p(-15,-30,red)
      }
      plate(-w+1,-17,9,10,armor);vents(-w+3,-15,2,5);
      plate(9,-17,w-8,10,a,3);r(w-7,-14,6,4,ink);r(w-6,-13,4,2,player?honey:red);
      r(w-5,-13,3,1,ice);plate(-w+9,-16,12,9,a);bolt(-w+11,-14);bolt(-w+17,-11);
      plate(-9,-18,19,11,a);r(-5,-16,10,7,a[1]);
      if(player){
        l(-5,-15,2,-15,ice,2);l(-3,-15,0,-11,ice,2);l(0,-11,4,-15,ice,2);p(0,-11,gold)
      }else hazard(-6,-14,2,3);
      r(-w+1,-12,4,2,red);r(-w+1,-12,3,1,honey);plate(6,base-5,9,10,b);
    });
    aim(o,base,4,()=>layer(id+'gun',-8,-9,51,19,()=>barrel(player?40:31,a,player?7:5)));
    hub(2,base,player?7:6,a);disc(2,base,2,b[2]);p(2,base-1,honey)
  })
}
// Large enemies are articulated assemblies. The three silhouettes share a gun mount.
function rack(x,y,n,rows,a){
  plate(x,y,7*n+4,7*rows+4,a,3);
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
    let u=x+5+i*7,v=y+5+j*7;
    disc(u,v,3,dark);disc(u,v,2,ink);disc(u,v,1,red);p(u,v-1,honey)
  }
}
function pipe(x,y,h){
  plate(x,y,7,h,armor);r(x+4,y+2,1,h-4,ice);
  for(let j=0;j<h-5;j+=6)r(x,y+2+j,7,2,dark)
}
function bigLeg(back,o,stage){
  const s=back?1:-1,a=back?armor:stage===1?yellow:scarlet;
  const t=(o.t||0)*7+s*PI*.5,dx=round((o.run?8:1)*sin(t)),dy=o.run?round(Math.max(0,Math.cos(t))*7):0;
  const fx=s*19+dx,fy=-dy,kx=fx+(stage===1?s*7:6),ky=-20-round(dy*.6);
  joint(s*12,-35,kx,ky,13,a);joint(kx+1,ky,fx,fy-5,12,armor);
  joint(kx-5,ky,fx-5,fy-8,5,armor);l(kx-5,ky+1,fx-5,fy-7,ice);
  at(fx,fy,()=>layer('heel'+back+stage,-16,-20,35,21,()=>{
    plate(-13,-10,29,10,a,3);plate(-8,-16,17,12,a,3);plate(5,-8,13,8,a,2);
    plate(-14,-7,8,7,armor);r(-11,-3,25,2,dark);vents(-4,-10,3,3);
    r(9,-5,6,2,gold);r(10,-5,4,1,honey);bolt(-11,-6)
  }));
  at(kx,ky,()=>layer('knee'+back+stage,-11,-12,23,24,()=>{
    plate(-9,-9,20,17,a,5);hub(-1,0,7,a);bolt(6,-5);bolt(6,3);r(8,-2,2,4,ice)
  }))
}
function siege(){
  pipe(-36,-76,35);pipe(-28,-83,40);
  plate(-39,-58,49,28,armor,6);plate(-44,-54,16,24,yellow,4);
  vents(-40,-49,3,11);r(-40,-36,7,2,red);r(-40,-36,4,1,honey);
  plate(-26,-63,59,33,yellow,7);plate(-18,-77,42,31,yellow,7);
  rack(-33,-79,3,2,yellow);plate(4,-80,13,8,armor);r(6,-82,9,4,ink);r(8,-81,4,2,red);
  r(-3,-84,1,11,ink);p(-3,-84,red);r(0,-81,1,7,ink);
  plate(-5,-74,39,21,yellow,5);bevel(-2,-69,36,12,3,ink);r(0,-67,31,6,scarlet[0]);
  eye(10,-66,21,5);r(3,-67,2,7,gray);r(7,-67,2,7,gray);
  plate(26,-57,14,24,yellow,4);rack(23,-54,2,2,armor);
  plate(-27,-42,62,15,armor,4);plate(-16,-37,35,12,yellow,3);hazard(-9,-33,4,4);
  bolt(-13,-32);bolt(16,-32);plate(-22,-56,22,20,yellow,5);hub(-13,-47,7,armor);
  r(-4,-73,26,2,honey);r(2,-73,5,2,gold);bolt(25,-71);bolt(-1,-57)
}
function carrier(){
  // Swept vertical tail and receding engine nacelle.
  for(let j=0;j<26;j++){
    r(-47+Math.floor(j*.45),-74+j,12+Math.floor(j*.44),1,ink);
    if(j>0)r(-46+Math.floor(j*.45),-74+j,10+Math.floor(j*.44),1,j<4?gold:j<11?cobalt[2]:cobalt[1])
  }
  plate(-45,-58,76,22,cobalt,6);plate(-31,-63,61,33,cobalt,8);plate(6,-62,35,26,white,7);
  for(let j=0;j<16;j++){
    const width=15+Math.min(10,j);
    r(14,-60+j,width,1,ink);
    if(j>0&&j<14)r(16,-60+j,width-4,1,j<5?'#fd7d33':j<9?'#da3345':'#811d49')
  }
  l(20,-60,26,-47,ink,3);l(20,-58,24,-49,white[2]);l(26,-57,31,-52,honey,2);l(17,-56,19,-52,honey);
  plate(21,-47,25,13,cobalt,4);eye(31,-43,11);r(28,-38,12,1,ice);
  plate(-24,-38,56,13,armor,4);plate(12,-34,18,11,cobalt);hazard(15,-30,2,3);
  rack(-6,-38,3,2,plum);plate(-16,-68,26,10,armor,3);plate(-10,-72,13,8,cobalt);
  r(-6,-76,6,7,ink);r(-5,-76,3,5,gray);r(-40,-55,15,2,ice);r(-41,-53,8,2,gold);
  plate(-37,-65,24,38,cobalt,6);plate(-34,-46,19,21,armor,4);vents(-31,-41,5,10);
  plate(-39,-58,29,19,cobalt,5);hub(-25,-49,8,cobalt);disc(-25,-49,3,aqua);disc(-25,-50,1,mint);
  for(const x of [-26,22]){
    plate(x-9,-29,19,10,armor,3);r(x-7,-23,15,2,ice);r(x-5,-22,11,3,aqua)
  }
  r(-34,-61,12,2,ice);bolt(-16,-54);bolt(25,-43)
}
function titan(){
  // Heavy shoulder chassis and sunken reactor.
  plate(-31,-66,65,39,armor,7);plate(-21,-49,40,26,scarlet,6);
  plate(-15,-38,29,15,armor,4);vents(-10,-34,7,6);hazard(-9,-27,3,3);
  pipe(-27,-82,34);pipe(24,-78,33);
  rack(14,-70,4,3,scarlet);rack(-40,-72,4,3,scarlet);
  plate(-20,-67,47,30,scarlet,6);plate(-12,-80,32,26,armor,6);
  for(const q of [-1,1]){
    l(4+q*11,-68,4+q*16,-83,ink,5);l(4+q*11,-68,4+q*16,-83,gold,3);
    l(4+q*10,-69,4+q*15,-83,honey)
  }
  plate(-9,-81,27,14,scarlet,5);plate(1,-83,6,16,yellow,2);
  bevel(-9,-69,28,12,4,ink);eye(-5,-66,21,5);r(-2,-65,4,2,honey);
  plate(-4,-60,19,10,armor,2);vents(-1,-57,5,4);r(0,-58,11,1,ice);
  plate(26,-49,17,20,scarlet,4);plate(29,-36,16,16,armor,4);vents(32,-32,4,7);
  l(-15,-49,-5,-40,gold,4);l(23,-49,13,-40,gold,4);hub(4,-42,9,scarlet);
  plate(-46,-55,29,21,scarlet,6);hub(-31,-45,8,armor);r(-44,-39,14,2,gold);
  plate(-42,-34,21,16,scarlet,4);plate(-40,-24,24,13,armor,3);
  for(let i=-38;i<-17;i+=5)plate(i,-23,6,12,armor);
  bolt(-40,-50);bolt(-23,-39);bolt(25,-44)
}
function boss(o){
  const stage=o.stage||1,t=o.t||0,a=stage===1?yellow:stage===2?cobalt:scarlet;
  if(stage!==2){bigLeg(true,o,stage);bigLeg(false,o,stage)}
  else{
    for(const x of [-26,22]){
      const k=round(3*sin(t*32+x));
      oval(x,-18,6,8+k,'#148bc6');oval(x,-16,4,11+k,aqua);oval(x,-17,3,8+k,mint);oval(x,-17,1,6,ice)
    }
  }
  at(0,stage===2?0:round(sin(t*(o.run?14:4))),()=>{
    layer('mech'+stage,-53,-88,107,89,[null,siege,carrier,titan][stage]);
    if(stage===2){
      const d=round(46*Math.cos(t*41));
      r(-3-Math.abs(d),-76,Math.abs(d)*2+1,3,ink);r(-3-Math.abs(d),-76,Math.abs(d)*2+1,1,gray);
      r(-3-Math.abs(d),-76,4,2,gold);r(-7+Math.abs(d),-76,4,2,gold);plate(-10,-80,15,7,cobalt);
    }
    const bright=Math.floor(t*6)%2;
    if(bright)r(stage===1?-3:stage===2?-42:0,stage===1?-84:stage===2?-73:-80,3,2,honey);
    aim(o,-42,6,()=>layer('mechGun'+stage,-16,-15,70,32,()=>{
      if(stage===2){
        // Twin rail emitter under the cockpit.
        for(let q of [-1,1]){
          plate(10,q*6-3,41,7,white);
          r(24,q*6-1,24,3,ink);r(26,q*6,20,1,aqua);
          plate(34,q*6-3,7,7,cobalt);r(37,q*6-2,1,4,ice)
        }
        plate(8,-7,21,15,cobalt,4);r(14,-5,12,10,ink);
        for(let j=0;j<3;j++)r(15,-4+j*3,10,2,j===1?ice:mint);
        r(29,-2,20,5,ink);r(29,-1,21,3,aqua);r(29,0,22,1,ice);
        return
      }
      barrel(51,a,11);
      if(stage===3){plate(16,-10,31,7,armor);r(45,-8,2,4,red);plate(16,4,31,7,armor);r(45,5,2,4,red)}
      plate(-10,-10,36,21,a,5);plate(12,-8,16,17,armor,2);
      if(stage===1)vents(14,-6,4,10);
      else {hazard(14,-3,2,4);r(14,-5,12,1,ink)}
      r(14,5,11,2,gold);plate(30,-7,6,15,a);r(30,-5,1,10,ice);
      r(38,0,4,1,red);r(37,-3,4,1,gray);bolt(7,-7);bolt(7,6)
    }));
    hub(0,-42,12,a);hub(0,-42,8,armor);disc(0,-42,5,scarlet[0]);
    disc(0,-42,bright?4:3,red);disc(1,-43,2,gold);p(2,-44,honey)
  })
}
let flash;
function present(ctx,x,y,o,draw){
  ctx.save();ctx.translate(round(x),round(y));ctx.scale(o.dir===-1?-1:1,1);
  ctx.imageSmoothingEnabled=false;c=ctx;
  if(o.hurt){
    if(!flash){flash=document.createElement('canvas');flash.width=138;flash.height=140}
    c=flash.getContext('2d');c.save();c.imageSmoothingEnabled=false;c.clearRect(0,0,138,140);
    c.translate(69,112);draw(o);
    c.globalCompositeOperation='source-atop';c.fillStyle='rgba(255,245,213,.78)';c.fillRect(-69,-112,138,140);
    c.restore();ctx.drawImage(flash,-69,-112);
  }else draw(o);
  ctx.restore();c=null
}
const tank=o=>vehicle(o,true),crawler=o=>vehicle(o,false);
window.Art={
  hero(ctx,x,y,o={}){present(ctx,x,y,o,o.tank?tank:ace)},
  enemy(ctx,x,y,o={}){present(ctx,x,y,o,o.kind==='boss'?boss:o.kind==='drone'?drone:o.kind==='crawler'?crawler:robot)}
};
})();
