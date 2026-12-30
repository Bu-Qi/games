/* Ember Strike • 1 px source art, offsets measured from the soles.
   All transformations are sampled on the sprite grid, including aim. */
(() => {
  'use strict';
  const palette = {
    K:'#081329', N:'#162848', V:'#2d4663', G:'#536e88', S:'#98baca', W:'#e1fcff',
    R:'#92341f', e:'#d74b17', o:'#ff8916', y:'#ffca26', h:'#fff48a', w:'#fffddc',
    a:'#07537a', b:'#029bbf', c:'#25e7ef', d:'#baffff',
    t:'#711632', u:'#c92135', v:'#ff3829', z:'#ff8650'
  };
  const dark = { W:'S', S:'G', G:'V', V:'N', N:'N', y:'o', o:'e', e:'R', h:'y' };
  const helm = [
    '.....KKKKKKK.....',
    '...KKhhyyyyyKK...',
    '..KhwwyyyyoyyoK..',
    '.KhwyyyyyooyyooK.',
    '.KyyyyooNNoyyyyyK',
    'KoyyyoKKKKKKKKKKK',
    'KoyyoKNadwwdddddK',
    'KNNNKKacddccccccK',
    'KSoRNKabcbbbbcbaK',
    'KGoRNKKaaaaaaaKK.',
    '.KNRRoKKKKKKKKooK',
    '..KeeooyyyyoGNNoK',
    '...KRReeoooNNNNK.',
    '....KKKKKKKKKKK..'
  ];
  const chest = [
    '...KKKKKKKKK..',
    '..KoyyyyyyyoK.',
    '.KohyyyyyyoooK',
    'KooeKSooyyooeK',
    'KVeNKGGeeoeoK.',
    'KNNNKVVKKKKKK.',
    'KVNGKNNNSSNVK.',
    'KGGKKKKKKKKKK.',
    'KSoKNVKNyyKSK.',
    'KVoKNNKNoeKGK.',
    '.KKKVVKKKKKK..',
    '..KKKKKKKKK...'
  ];
  const pack = [
    '.KKKK..',
    'KSGGVK.',
    'KVeRoK.',
    'KNNNNK.',
    'KSSGGK.',
    'KGVVVK.',
    'KGVNNK.',
    'KNNNNK.',
    '.KbbK..',
    '..KK...'
  ];
  const shoulder = [
    '..KKKK..',
    '.KwhyyK.',
    'KhyyyyoK',
    'KyooyooK',
    'KoeNooeK',
    '.KeReeK.',
    '..KKKK..'
  ];
  const rifle = [
    '........KKKKK..........KK...',
    '.......KcbbaK.........KSK...',
    '.KKKKKKKKKKKKKKKKKKKKKKKKKKK',
    'KGSWWSSSSSSSGGGGSGNNGGGGKWGK',
    'KVGVVVVNNVVVyeyeNKKKKKKKKSNK',
    'KNVNNcyoNVNNNNNNNGVVVVVVKVNK',
    '.KKKKKKKKKKSSGKKKKKKKKKKKKKK',
    '......KNK.KGSVK.............',
    '.....KGNK..KGVK.............',
    '.....KKK...KKKK.............'
  ];
  const boot = [
    '.KKKK....',
    'KSGSVK...',
    'KGGVNKKK.',
    'KNVSWWSSK',
    'KNVVGGGVK',
    '.KKKKKKK.'
  ];
  const glove = [
    '.KKK.',
    'KSSGK',
    'KGGVK',
    '.KKK.'
  ];
  const knee = [
    '.KKK.',
    'KhyoK',
    'KyooK',
    'KeReK',
    '.KKK.'
  ];
  // Knee, heel and toe angle over a grounded stride, then recovery.
  const gait = [
    [ 6,-8,  8,-3,-.30], [ 5,-7,  6,-2, 0],    [ 4,-7,  4,-2,0],
    [ 3,-7,  2,-2, 0],   [ 2,-7,  0,-2, 0],    [ 0,-7, -2,-2,0],
    [-2,-7, -5,-2, .14], [-3,-7, -8,-3, .32],  [-4,-8,-10,-5,.65],
    [-3,-9,-11,-7,.98],  [-2,-9,-10,-9,1.11],  [ 0,-9, -8,-9,1.10],
    [ 3,-10,-5,-8,.90],  [ 5,-11,-2,-7,.62],   [ 6,-11, 2,-6,.15],
    [ 6,-10, 6,-5,-.33]
  ];
  const round = Math.round, sin = Math.sin, cos = Math.cos;
  const grid = new Array(72*72);
  const at = (x,y) => (y+55)*72 + x+39;
  function box(x,y,w,h,col) {
    for(let iy=0;iy<h;iy++){
      const k=at(x,y+iy);
      grid.fill(col,k,k+w);
    }
  }
  function stamp(x,y,art,shade=false,angle=0,ox=0,oy=0) {
    const w=art[0].length,h=art.length;
    if(Math.abs(angle)<.025) {
      for(let j=0;j<h;j++){
        const k=at(x-ox,y-oy+j);
        for(let i=0;i<w;i++){
          const p=art[j][i];
          if(p!=='.')grid[k+i]=shade ? dark[p]||p : p;
        }
      }
      return;
    }
    const c=cos(angle),s=sin(angle);
    const cx=(w*.5-ox),cy=(h*.5-oy),a=c*cx-s*cy,b=s*cx+c*cy;
    const dx=(Math.abs(c)*w+Math.abs(s)*h)*.5,dy=(Math.abs(s)*w+Math.abs(c)*h)*.5;
    for(let j=Math.floor(b-dy)-1;j<b+dy+1;j++){
      for(let i=Math.floor(a-dx)-1;i<a+dx+1;i++){
        const u=round(c*i+s*j)+ox,v=round(-s*i+c*j)+oy;
        if(u<0||v<0||u>=w||v>=h) continue;
        const p=art[v][u];
        if(p!=='.') grid[at(x+i,y+j)]=shade ? dark[p]||p : p;
      }
    }
  }
  function line(ax,ay,bx,by,width,col) {
    const d=Math.max(Math.abs(bx-ax),Math.abs(by-ay),1),r=width>>1;
    for(let i=0;i<=d;i++)box(round(ax+(bx-ax)*i/d)-r,round(ay+(by-ay)*i/d)-r,width,width,col);
  }
  function leg(p,x,y,far) {
    const [kx,ky,hx,hy,tilt]=p;
    line(x,y,kx,ky,7,'K');
    line(kx,ky,hx,hy,6,'K');
    line(x,y-1,kx,ky,5,far?'N':'V');
    line(x,y-2,kx,ky-1,2,far?'V':'G');
    line(kx,ky,hx,hy,4,far?'V':'G');
    stamp(hx,hy,boot,far,tilt,3,3);
    stamp(kx-1,ky-2,knee,far);
  }
  function scarf(x,y,t,pose) {
    const run=pose==='run',fall=pose==='fall',up=pose==='jump';
    const len=run?26:17,phase=t*(run?14:7);
    for(let k=len;k>=0;k--){
      const a=k/len;
      const dy=round(a*(fall?-9:up?7:run?-2:4) + (1+a)*sin(phase-k*.35));
      const h=k>=len-4?2:k>=len-9?3:4;
      box(x-k,y+dy,1,h,'t');
      box(x-k,y+dy,1,h-1,k>len-6?'u':'v');
      if(k<7||sin(phase-k*.35)<-.45)box(x-k,y+dy,1,1,'z');
      if(k>len*.45&&k<len-3)box(x-k,y+dy+h+round(a*2)-1,1,2,k>len-6?'t':'u');
    }
    box(x-1,y,10,3,'u');
    box(x-2,y-1,8,2,'v');
    box(x-2,y,3,1,'z');
  }
  window.drawHero = function(ctx,x,y,face=1,aim=0,pose='idle',time=0,kick=0) {
    grid.fill(null);
    const crouch=pose==='crouch',run=pose==='run',jump=pose==='jump',fall=pose==='fall';
    const frame=Math.floor(time*32)&15;
    const bob=run?round(-Math.cos((frame-.5)*Math.PI/4)):crouch||jump||fall?0:sin(time*3)>.62?1:0;
    const back=round(Math.min(1,Math.max(0,(-aim-.35)*.86))*5);
    const px=(run?1:crouch?1:0)-back, py=crouch?-12:-20,ty=py+bob;
    let near,far;
    if(run){near=gait[frame];far=gait[(frame+8)&15]}
    else if(jump){near=[6,-12,1,-7,.44];far=[-4,-8,-10,-6,.8]}
    else if(fall){near=[-3,-7,-7,-2,.6];far=[6,-10,7,-4,-.33]}
    else if(crouch){near=[7,-8,4,-2,0];far=[-3,-4,-12,-4,.55]}
    else {near=[-4,-7,-7,-2,0];far=[5,-7,6,-2,0]}
    const hip=ty+(crouch?5:8);
    leg(far,px,hip,true);
    stamp(px-11,ty-4,pack);
    stamp(px-7,ty-3,chest);
    leg(near,px-3,hip,false);
    const tilt=aim<0?aim*.38:aim*.19;
    stamp(px-Math.round(back*.68),ty-10-(crouch?1:0),helm,false,tilt,8,7);
    scarf(px-6,ty-5,time,pose);
    const c=cos(aim),s=sin(aim),recoil=round(Math.max(0,Math.min(1,kick))*2);
    const gx=-round(c*recoil),gy=py-round(s*recoil);
    const grip=(u,v)=>[gx+round(c*u-s*v),gy+round(s*u+c*v)];
    const [lx,ly]=grip(14,3),[rx,ry]=grip(3,3);
    line(px+2,ty+1,lx,ly,5,'K');
    line(px+2,ty+1,lx,ly,3,'V');
    stamp(gx,gy,rifle,false,aim,3,4);
    stamp(lx-2,ly-2,glove,true);
    const elbowX=px-5-round(2*s),elbowY=ty+5+round(s);
    line(px-5,ty,elbowX,elbowY,5,'K');
    line(elbowX,elbowY,rx,ry,5,'K');
    line(elbowX,elbowY,rx,ry,3,'V');
    line(elbowX,elbowY-1,rx,ry-1,1,'G');
    stamp(rx-2,ry-2,glove);
    stamp(px-9,ty-4,shoulder);
    ctx.save();
    ctx.translate(round(x),round(y));
    if(face<0)ctx.scale(-1,1);
    let last='';
    for(let j=0;j<72;j++){
      for(let i=0;i<72;){
        const k=j*72+i,p=grid[k];
        if(!p){i++;continue}
        let w=1;
        while(i+w<72 && grid[k+w]===p)w++;
        if(p!==last){last=p;ctx.fillStyle=palette[p]}
        ctx.fillRect(i-39,j-55,w,1);
        i+=w;
      }
    }
    ctx.restore();
  };
})();
