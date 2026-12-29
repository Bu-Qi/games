// Full-screen finisher. All motions are sampled from the match clock.
function drawUltimate(c, s, art) {
  const id=s.a.id, alt=id>1, tint=alt?Forge.styles[id]:null;
  const t=s.t, mage=id===1, flip=s.a.face<0;
  if(t<=0 || t>=1.84)return;
  const sat=v=>Math.min(1,Math.max(0,v)), step=(a,b)=>sat((t-a)/(b-a)),
        ease=(a,b)=>1-(1-step(a,b))**3, ramp=(a,b)=>step(a,b)**2*(3-2*step(a,b)),
        rand=n=>{let x=Math.sin(n*27.671+3.5)*12436.7;return x-Math.floor(x)},
        pi=Math.PI,tau=2*pi,gold='#ffdb87',pale='#fff9da',ice=alt?tint.gem:mage?'#7cddff':'#68ffdd',
        light=alt?tint.gem:mage?'#3879ff':'#00c593',night=alt?'#080d21':mage?'#070c25':'#021d21';
  const line=(pts,color,w=1)=>{c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.lineWidth=w;c.strokeStyle=color;c.stroke()},
        fill=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)},
        gradient=(x,y,X,Y,colors)=>{let g=c.createLinearGradient(x,y,X,Y);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g},
        glow=(x,y,r,color,a=1)=>{if(a<=0)return;c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(.4,color+'66');g.addColorStop(1,color+'00');fill(g,x-r,y-r,r*2,r*2);c.restore()},
        spark=(x,y,r,color)=>{
          glow(x,y,r,color,.7);c.save();c.translate(x,y);c.globalCompositeOperation='lighter';
          for(let i=0;i<2;i++){c.rotate(i?pi/2:-.08);let w=r*(i?.6:2.9);c.beginPath();c.moveTo(-w,0);c.lineTo(0,-.04*r);c.lineTo(w,0);c.lineTo(0,.04*r);c.fillStyle=color;c.fill()}c.restore()
        };
  function rush(x,y,power){
    c.save();c.translate(x,y);c.globalCompositeOperation='lighter';
    for(let i=0;i<106;i++){
      let angle=rand(i)*tau,l=rand(i+345),p=(rand(i+6)+t*(1.6+l*1.8))%1,
          r=65+540*p,w=.35+rand(i+85)**4*4;
      c.save();c.rotate(angle);c.globalAlpha*=power*p*(.24+.5*l);
      c.beginPath();c.moveTo(r,0);c.lineTo(r+270+l*380,-w);c.lineTo(r+420+l*380,w*1.6);
      c.fillStyle=i%5?ice:gold;c.fill();c.restore();
    }c.restore()
  }
  // The camera cuts between two fixed focal lengths. Only the shutters, sparks
  // and light move: the character art stays sharp and dimensionally stable.
  function portrait(x,y,size,span){
    if(typeof heroCrop==='function')heroCrop(c,id,x-size/2,y-size*.42,size,size,.42,span);
    else drawFace(c,id,x-size*.61,y-size*.33,size,size)
  }
  function cinders(x,y,w,h,n,m,foreground=false){
    c.save();c.globalCompositeOperation='lighter';
    for(let i=0;i<n;i++){
      const u=rand(i+187),q=(rand(i+45)+t*(.17+.27*u))%1;
      const X=x+rand(i+78)*w+44*Math.sin(2.7*t+i)+109*q,Y=y+(1-q)*h;
      const a=u**3*(.65+.34*Math.sin(i*.8+13*t)),b=1.2+a*4;
      const clear=foreground?sat((Math.hypot(X-205,(Y-292)*.8)-126)/64):1;
      if(!clear)continue;
      c.save();c.globalAlpha*=clear*m*(.17+.78*a);c.translate(X,Y);
      c.rotate(.38+.5*Math.cos(i+t*7));c.fillStyle=i%5?gold:ice;
      c.beginPath();c.moveTo(0,-2*b);c.lineTo(.64*b,0);c.lineTo(0,1.5*b);c.lineTo(-.64*b,0);c.fill();
      if(a>.37)glow(0,0,5*b,i%5?'#ff7029':ice,.62);
      c.restore()
    }
    c.restore()
  }
  function eye(){
    const k=ease(0,.17),exit=ramp(.48,.77),half=46+548*k;
    // Open like a blade cut. Clear from the casting player's side first,
    // exposing the silhouette without slicing horizontally through the face.
    const edge=-173+1910*exit;
    c.save();c.beginPath();c.moveTo(0,514-half);c.lineTo(1440,284-half);
    c.lineTo(1440,284+half);c.lineTo(0,514+half);c.closePath();c.clip();
    c.save();c.beginPath();c.moveTo(edge+158,0);c.lineTo(1940,0);
    c.lineTo(1940,810);c.lineTo(edge-158,810);c.closePath();c.clip();
    fill('#060a15',0,0,1440,810);
    if(art.court){
      c.save();c.globalAlpha*=.45;c.drawImage(art.court,0,0,1440,810);c.restore()
    }
    const ex=924,ey=334,span=288;
    portrait(ex,ey,1200,span/1200);
    fill(gradient(341,278,695,385,[night,night+'d5',night+'68',night+'00']),0,0,1440,810);
    fill(gradient(0,396,0,756,['#01051100','#0105111a','#010511b3']),0,390,1440,420);
    fill(gradient(0,47,0,214,['#01040a99','#01040a00']),0,0,1440,214);
    fill(gradient(1228,0,1440,0,['#03071400','#03071420','#030714db']),1228,0,212,810);
    // Orbiting brass inlay, with the outer ring catching light in segments.
    c.save();c.translate(247,297);c.rotate(.36+t*.26);c.scale(.76,.76);
    for(let i=0;i<4;i++){
      c.beginPath();c.arc(0,0,[318,328,362,373][i],0,tau);
      c.lineWidth=i===1?3:1.4;c.strokeStyle=i===1?gold+'71':ice+'68';c.stroke()
    }
    for(let i=0;i<72;i++){
      c.rotate(tau/72);fill(i%6?ice+'75':gold+'e0',-1,332,i%6?2:3,i%6?10:26);
      if(i%6===0)line([-13,346,0,311,13,346,0,368,-13,346],gold+'bd',1.5)
    }
    c.restore();
    glow(285,295,441,light,.31);glow(1350,555,311,'#ff6b16',.25);
    // Symmetric bronze mask in the crest of the battle standard.
    c.save();c.translate(247,297);c.globalAlpha*=.52*ease(.04,.28);
    const foil=gradient(0,-123,0,122,['#e2993b',pale,'#d58d39',gold,'#a87042']);
    c.lineJoin='round';
    for(const d of [-1,1]){
      c.save();c.scale(d,1);
      const plate=p=>{
        c.beginPath();c.moveTo(p[0],p[1]);for(let k=2;k<p.length;k+=2)c.lineTo(p[k],p[k+1]);
        c.closePath();c.fillStyle=foil;c.fill()
      };
      line([0,-134,74,-109,147,-111,130,-44,114,-25,105,47,62,101,0,132],foil,2.4);
      line([5,-81,36,-93,92,-82,123,-91,109,-56,66,-38],foil,3);
      plate([0,-86,23,-69,0,-28]);plate([0,-79,29,-67,102,-69,34,-41,18,-13,93,-38,34,7,21,35,40,55,15,73,0,73,0,54,20,55,0,34,0,-6,17,-47,4,-62]);
      plate([101,-26,81,9,60,18,31,15,46,11,72,1]);
      plate([104,-6,85,42,54,53,42,31,76,21]);
      plate([77,54,45,93,19,102,34,83,42,67]);
      plate([0,82,22,83,0,115]);
      line([21,-119,40,-115,50,-96,75,-99,74,-108,63,-108],foil,3);
      line([124,0,143,-21,143,21,124,34,124,20,134,16],foil,3);
      glow(62,3,42,gold,.68);c.restore()
    }
    c.restore();
    // Reflected blade light travels across the eye sockets, then fades.
    const shine=ease(.09,.23)*(1-ramp(.24,.49)),sx=ex-span/2;
    if(shine>0){
      c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=shine;
      c.translate(sx,ey);c.rotate(-.048);c.scale(1,.034);glow(0,0,377,ice,.68);c.restore();
      spark(sx,ey,shine*54,ice);
      if(id!==17)spark(ex+span/2,ey,34*shine,'#ffe7ae')
    }
    cinders(-137,24,765,760,53,.95);cinders(1156,33,359,782,29,.94);
    c.restore();
    let band=gradient(0,0,1440,0,[gold,ice,pale,ice,gold]);
    if(k<1)for(let side of [-1,1]){
      const h=side*half;line([0,514+h,1440,284+h],band,4);
      line([0,514+h+side*9,1440,284+h+side*9],gold,1);
    }
    if(exit>0){
      let a=edge+158,b=edge-158;
      c.save();c.globalCompositeOperation='lighter';
      line([a,0,b,810],ice+'46',60);line([a,0,b,810],ice+'b0',11);
      line([a,0,b,810],pale,4);line([a-23,0,b-23,810],gold,2);
      spark(a-316*(1-exit),810*(1-exit),106,ice);c.restore()
    }
    c.restore()
  }
  function emblem(){
    // As the warrior surges forward the lit edge recedes, handing the
    // composition to the animated weapon and its elemental follow-through.
    const close=ramp(1.12,1.39);
    if(close>=1)return;
    const X=544-570*close,B=X-230;
    c.save();c.globalAlpha*=1-close;
    c.save();c.beginPath();c.moveTo(0,0);c.lineTo(X,0);c.lineTo(B,810);c.lineTo(0,810);c.closePath();c.clip();
    fill(night,0,0,550,810);
    portrait(205,291,849,.202);
    fill(gradient(0,410,0,652,['#03081700','#03081799','#030817']),0,410,552,400);
    fill(gradient(0,0,0,152,['#000418c5','#00041800']),0,0,552,152);
    glow(12,188,230,ice,.18);glow(367,513,225,light,.21);
    cinders(-80,140,408,592,25,.89,true);
    c.restore();
    const edge=gradient(X,0,B,810,[ice+'33',pale,gold,ice+'22']);
    line([X-7,0,B-7,810],edge,1);line([X,0,B,810],edge,4);
    c.save();c.globalCompositeOperation='lighter';
    line([X,0,B,810],ice+'4e',16);
    const p=ease(.61,1.37);
    spark(X-230*p,810*p,55,ice);c.restore();
    c.restore()
  }
  function bagua(){
    const z=ease(.56,1.1),strike=step(1.26,1.75)**2;
    c.save();c.translate(826-74*strike,398);
    c.scale(.37+.61*z+strike*1.29,.37+.61*z+strike*1.29);
    c.rotate(2.4*z+t*.38+strike*.97);
    const circle=(r,col,w)=>{c.beginPath();c.arc(0,0,r,0,tau);c.lineWidth=w;c.strokeStyle=col;c.stroke()};
    let sigils=[7,3,5,1,0,4,2,6];
    glow(0,0,396,light,.44);circle(331,ice,4);circle(320,gold,1.8);circle(223,gold,2);circle(211,ice,4);
    for(let i=0;i<8;i++){
      c.save();c.rotate(i*pi/4);
      for(let j=0;j<3;j++){
        let y=-297+j*21;
        if(sigils[i]&(1<<j))fill(pale,-58,y,116,12);
        else {fill(pale,-58,y,49,12);fill(pale,9,y,49,12)}
      }
      c.rotate(pi/8);line([0,-234,0,-316],ice,3);line([-7,-337,0,-357,7,-337,0,-331,-7,-337],gold,2);
      c.restore()
    }
    c.rotate(-3.8*t);
    for(let i=0;i<96;i++){
      c.rotate(tau/96);fill(i%4?ice:gold,-1.5,342,3,i%4?7:18);
    }
    for(let n=0;n<2;n++){
      let pts=[];for(let j=0;j<=8;j++)pts.push(199*Math.cos(j*pi/4),199*Math.sin(j*pi/4));
      line(pts,n?gold:ice,2.5);c.rotate(pi/8)
    }
    circle(143,ice,1.8);circle(130,pale,3);
    c.beginPath();c.arc(0,0,120,-pi/2,pi/2);c.arc(0,60,60,pi/2,pi*1.5);
    c.arc(0,-60,60,pi/2,-pi/2,true);c.fillStyle='#c7f4ff';c.fill();
    for(let sign of [-1,1]){
      c.beginPath();c.arc(0,sign*60,16,0,tau);c.fillStyle=sign===1?'#c7f4ff':night;c.fill()
    }
    c.restore();
    // A continuous electric field with smoothly drifting irregular branches.
    c.save();c.globalCompositeOperation='lighter';c.lineJoin='round';
    const bolt=(x,y,X,Y,seed,w)=>{
      let pts=[x,y],dx=X-x,dy=Y-y;
      for(let i=1;i<17;i++){
        let p=i/17,amp=(rand(seed+i)-.5)*.17+Math.sin(i*9.62+t*22+seed)*.025;
        pts.push(x+p*dx+dy*amp,y+p*dy-dx*amp)
      }
      pts.push(X,Y);
      line(pts,'#2d5eff4d',w*5);line(pts,'#5eacff88',w*2.1);line(pts,'#e9ffff',w)
    };
    let rise=ramp(.6,1.12);
    for(let i=0;i<7;i++){
      let a=i*tau/7+t*.58;
      bolt(820+Math.cos(a)*770,402+Math.sin(a)*770,820+Math.cos(a)*(390-rise*265),402+Math.sin(a)*(390-rise*265),i*17,1.3+rise*1.8);
    }
    let power=ease(1.12,1.38),end=405+power*534;
    if(power){
      bolt(935,-75,711,end,9,6+10*power);
      bolt(702,-104,850,end,96,4+4*power);
      bolt(801,345,1320,800,37,3+power);
    }
    spark(816,403,58*rise+power*195,ice);
    c.restore()
  }
  function dragon(){
    const charge=ease(.48,1.02), lunge=step(1.10,1.78)**2.6;
    let w=654+668*charge+3230*lunge, ex=80+1134*charge-405*lunge,
        ey=459-charge*153+180*lunge-92*Math.sin(2.9*lunge);
    glow(ex-190,ey+105,685,light,.52);
    c.save();c.translate(ex,ey);c.rotate(-.24+.20*charge+.28*lunge);
    c.drawImage(art.dragon,-.87*w,-.175*w,w,.5*w);
    spark(0,0,32+17*charge+95*lunge,'#ffae33');c.restore();
    c.save();c.globalCompositeOperation='lighter';c.translate(693,451);c.scale(1.78,.68);
    for(let i=0;i<7;i++){
      let a=t*(3.5+i*.19)-i*.28;
      c.beginPath();c.arc(0,0,340+13*i+100*lunge,a,a+2.02);c.strokeStyle=i%3?'#beffdf6b':'#ffe198b5';c.lineWidth=i%3?1.8:4;c.stroke()
    }c.restore()
  }
  function signature(){
    const hero=s.a, k=hero.kind, cls=hero.type,
      bow=cls==='bow', flame=k==='fire', whirl=k==='spin', crush=k==='crush', thrust=k==='rush',
      caster=bow||flame||k==='bolt'||k==='orb'||k==='drain',
      cloud=id===2, phoenix=id===26, tyrant=id===36, flower=id===37,
      charge=ease(.51,1.03), wind=ramp(.62,1.12), strike=ramp(1.12,1.38),
      surge=ease(1.21,1.66), drive=ramp(1.08,1.75), blow=ease(1.29,1.67),
      fire=flame||phoenix, skin=Forge.styles[id],
      hue=fire?'#ff4315':tyrant?'#ff142a':cloud?'#129cff':id===0?'#07c893':mage?'#256aff':flower?'#ce36d7':id===23?'#2666ed':skin.main,
      gem=fire?(({9:'#ffbf13',25:'#ff6328',31:'#ff6751',46:'#ff8e28',26:'#ff8922'})[id]||'#ff8e28'):
          tyrant?'#ff6130':cloud?'#76edff':id===23?'#9bf4ff':({3:'#8ec6ff',10:'#6bff9f',15:'#ff9f0c',19:'#72e1ff',28:'#ff5409',40:'#dc304e',45:'#ffce53'})[id]||ice,
      metal=fire||tyrant?'#ffe692':id===0?gold:mage?pale:skin.trim,
      cx=caster?442:tyrant?507:535,cy=433;
    const cos=Math.cos,sin=Math.sin;
    function ring(x,y,rx,ry,col,w,ang=0,start=0,span=tau){
      c.beginPath();c.ellipse(x,y,rx,ry,ang,start,start+span);c.strokeStyle=col;c.lineWidth=w;c.stroke()
    }
    function path(points,col){
      c.beginPath();c.moveTo(...points[0]);
      for(let i=1;i<points.length;i++){
        let p=points[i];
        if(p.length===2)c.lineTo(...p);
        else if(p.length===4)c.quadraticCurveTo(...p);
        else c.bezierCurveTo(...p)
      }
      c.closePath();c.fillStyle=col;c.fill()
    }
    function disc(x,y,r,col){
      c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()
    }
    function bolt(x,y,X,Y,n,size=1){
      const pts=[x,y],dx=X-x,dy=Y-y;
      for(let i=1;i<19;i++){
        let q=i/19,f=((rand(n+i)-.5)*.15+sin(t*15+.9*i+n)*.024)*sin(q*pi);
        pts.push(x+dx*q+dy*f,y+dy*q-dx*f)
      }
      pts.push(X,Y);
      line(pts,gem+'33',23*size);line(pts,gem+'9b',9*size);line(pts,pale,3*size)
    }
    // Three nested brush strokes. Their reach grows from the sharp end,
    // leaving a tapered inner edge and a separate, faster thread of light.
    function cut(X,Y,r,angle,width,depth,col=gem){
      c.save();c.translate(X,Y);c.rotate(angle);c.scale(r,r*depth);
      for(let i=0;i<3;i++){
        const h=[1.6,.82,.17][i]*width;
        path([[-1,.32],[-.38,-1.14,.64,-1.14,1,.13],
          [.64,-1.14+h,-.38,-1.14+h,-1,.32]],
          gradient(-1,0,.97,0,i===2?[pale+'00',pale,pale,metal]:[hue+'00',col+(i?'c7':'34'),i?metal+'cc':col+'75',col+'15']));
        c.rotate(-.009)
      }
      c.beginPath();c.moveTo(-.76,-.32);c.bezierCurveTo(-.2,-.98,.67,-1.11,1.09,.3);
      c.lineWidth=.005;c.strokeStyle=metal+'c7';c.stroke();c.restore()
    }
    function weather(){
      c.save();
      fill(gradient(0,40,105,784,['#020517',hue+'65','#030819']),0,0,1440,810);
      glow(cx,369,565,gem,.22);
      if(art.court){
        c.save();c.globalCompositeOperation='screen';c.globalAlpha*=.136;
        c.drawImage(art.court,-120-215*drive,-55,1800,990);c.restore()
      }
      // Foreground silhouettes drift faster than the far mountain ridge.
      for(let layer=0;layer<2;layer++){
        const p=[[-320,830]];
        for(let i=0;i<44;i++){
          let u=i*53-145-(65+120*layer)*drive;
          p.push([u,555+layer*70+56*sin(.012*u+layer)+55*rand(i+layer*87)])
        }
        p.push([1800,830]);path(p,layer?'#050618ac':'#05052266')
      }
      for(let i=0;i<30;i++){
        let m=rand(i+29),q=(m+t*.23)%1,X=rand(id*13+i+17)*1710-120+87*q,Y=800-q*765;
        c.save();c.translate(X,Y);c.rotate(-.39-.18*sin(t*8+i));c.globalAlpha*=.89-.68*q;
        path([[0,0],[3,-3],[1,-10-22*rand(i+9)],[-2,-4]],i%3?gem:gold);c.restore()
      }
      c.restore()
    }
    function seal(X,Y,R,a,N){
      c.save();c.translate(X,Y);c.rotate(a);
      for(let j of [1,.97,.84,.81,.74])ring(0,0,j*R,j*R,j===.84?metal+'99':gem+'66',j===1?4:1.6);
      for(let i=0;i<N;i++){
        c.rotate(tau/N);
        let w=R*.13;
        path([[-.31*w,.92*R],[0,R*1.03],[.31*w,.92*R],[0,.86*R]],i%2?gem+'c4':metal+'b3');
        line([-w,.94*R,-w*.56,.9*R,0,.82*R,w*.56,.9*R,w,.94*R],metal+'9a',2.3);
        c.save();c.rotate(pi/N);line([0,.84*R,0,.98*R],gem+'96',3);
        line([-.03*R,.77*R,0,.74*R,.03*R,.77*R],metal+'a4',2);c.restore()
      }
      c.restore()
    }
    function moon(X,Y,R){
      disc(X,Y,R,gradient(X,Y-R,X,Y+R,[metal,hue,'#200a2c']));
      c.save();c.clip();
      for(let i=0;i<61;i++){
        let q=rand(i+94)*2-1,v=rand(i+33)*2-1;
        disc(X+v*R,Y+q*R,7+rand(i+3)**3*67,'#0e062012')
      }
      c.restore();
      ring(X,Y,R+7,R+7,gem+'a6',2);
      ring(X,Y,R+27,R+27,metal+'a0',1.5,.11,t*.4,4.53);
      for(let i=0;i<7;i++){
        let Z=X-420+i*83-180*drive,V=Y-88+53*i;
        path([[Z,V],[Z+270,V-38,Z+441,V-26],[Z+337,V-17],[Z+554,V-26],[Z+388,V+4,Z+151,V+4]],'#15082169')
      }
    }
    function lance(X,Y,a,r,tip=gem,short=false){
      c.save();c.translate(X,Y);c.rotate(a);c.scale(r,r);
      path([[-1040,-2],[-77,-22],[0,0],[-77,22],[-1040,2]],gradient(short?-300:-997,0,-28,0,[hue+'00',tip+'6a',tip+'dd']));
      path([[0,0],[-163,-32],[-116,0],[-163,32]],metal);
      path([[0,0],[-118,0],[-163,-32]],pale);
      path([[-17,0],[-117,3],[-140,23]],hue);
      for(let i=0;i<3;i++)line([-147-i*20,-18,-125-i*20,0,-147-i*20,18],tip,3.6);
      line([-840,0,-56,0],gradient(short?-300:-840,0,-50,0,[pale+'00',pale,pale]),4);
      glow(-58,0,77,tip,.56);c.restore()
    }
    function volley(){
      if(cloud){
        // Seven dragon spears spiral independently around the thrust axis.
        for(let j=0;j<7;j++){
          let a=j*tau/7+2.3*t, m=ease(.65+.049*j,1.17+.051*j), z=sin(a);
          let X=125+986*m+110*cos(a)+397*drive,Y=388+235*z-79*drive;
          lance(X,Y,-.125+.22*z,.45+m*(.52+.24*cos(a)),j%3?gem:pale)
        }
      }else{
        for(let i=-2;i<=2;i++){
          if(bow&&k==='bolt'&&i)continue;
          const a=(i*.156-.13),d=1031+592*surge-67*Math.abs(i);
          lance(d,366+i*93+sin(a)*540*surge,a,i?.79:1.26)
        }
      }
    }
    // Each feather grows from a fixed shoulder, with its own shaft and vane.
    function plumes(X,Y,rot,L,n,hot){
      c.save();c.translate(X,Y);c.rotate(rot);
      for(let j=0;j<n;j++){
        c.save();let q=j/n,len=L*(1-q*.61),h=.092*len;
        c.rotate(q*1.47+.038*sin(9*t+j*.38));
        let lo=hot?'#e6280e':hue,hi=hot?'#ffb219':gem;
        path([[0,0],[.43*len,-h,.89*len,-2.7*h,len,-5.1*h],[.98*len,-2.3*h,.55*len,h*.83,0,h*.45]],
          gradient(0,0,len,-h*4,[lo+'00',lo+'cb',j%2?hi:metal,hot?'#fff3a9':pale]));
        path([[0,0],[len*.34,-h*.05,len*.89,-2.5*h,len,-5.1*h],[.84*len,-2*h,.53*len,0,0,0]],pale+'bb');
        c.restore()
      }
      c.restore()
    }
    function phoenixBird(){
      let X=1050-92*wind+465*drive,Y=387-134*wind+27*sin(t*6)-51*strike;
      c.save();c.translate(X,Y);c.rotate(-.18+.12*drive);let L=.54+.43*charge+.23*drive;c.scale(L,L);
      for(let i=0;i<6;i++){
        const h=i*45, y=14*sin(t*8+i*.68);
        path([[20,21],[-167,62,-420-h,65+h,-604-h*2,-119+y+h*1.7],[-434-h,162+h,-139,116,0,54]],
          gradient(-900,0,-32,0,['#ff232500','#ed2404a9','#ff9b10ee',i%2?gold:pale]))
      }
      c.save();c.scale(-1,1);plumes(0,0,.15-.5*wind+.22*surge,513,15,true);c.restore();
      plumes(-3,10,-.51+.28*sin(7*t)+.36*drive,361,11,true);
      path([[-228,98],[-59,59,-35,-51,12,-54],[51,-64,78,-60,101,-38],[87,-43,87,-33],[65,-42,44,-9,28,32],[-16,89,-105,115,-228,98]],
        gradient(32,-58,-79,95,[pale,'#ffe361','#ff8910','#da1f0e']));
      for(let i=0;i<4;i++){
        let h=64+31*i;
        path([[55,-49],[11,-68,-38,-83,-86-h*.61,-h],[1,-69,23,-39,55,-49]],i%2?gold:'#ff8820')
      }
      path([[29,-51],[69,-47],[73,-32],[54,-36],[24,-22]],'#c92c07');
      path([[43,-43],[65,-40],[55,-37]],pale);
      path([[71,-46],[106,-39,108,-21],[99,-31,78,-30]],gold);
      for(let j=0;j<6;j++){
        let a=j*14;
        path([[6-a,-29+a*.4],[4-a,-19+a*.76,7-a,32+a*.82,-47-a,43+a*.72],[3-a,35+a*.55,18-a,1+a*.4,6-a,-29+a*.4]],j%2?'#fff6ac':'#ff7c20')
      }
      path([[42,-21],[11,-3,-30,48,-78,59],[15,37,14,13,42,-21]],'#fff0b0');
      glow(42,9,93,'#ff7710',.13);c.restore()
    }
    function eclipse(){
      const X=932+208*drive,Y=370+31*cos(5*t),R=104+41*wind+104*blow;
      glow(X,Y,R*2.1,gem,.44);seal(X,Y,R*1.85,wind+t*.72,12);
      disc(X,Y,R,gradient(X,Y-R,X,Y+R,[hue,'#190e39','#020417']));
      ring(X,Y,R,R,metal,4.5);ring(X,Y,R*.93,R*.93,gem+'77',2.5);
      for(let j=0;j<6;j++){
        let a=j*tau/6+(k==='drain'?-3.1:3.1)*t;
        cut(X,Y,R*1.52,a,.18,.72);
        spark(X+cos(a)*R*1.46,Y+sin(a)*R*1.46,22,j%2?gold:gem)
      }
      if(k==='drain'){
        path([[X,Y-153],[X+23,Y-34],[X+130,Y],[X+23,Y+34],[X,Y+153],[X-23,Y+34],[X-130,Y],[X-23,Y-34]],gem+'bb');
        disc(X,Y,28,pale)
      }else{
        const p=[];for(let j=0;j<6;j++)p.push(X+cos(-pi*.5+tau*2*j/5)*R*.8,Y+sin(-pi*.5+tau*2*j/5)*R*.8);
        line(p,metal,4)
      }
    }
    function fracture(X,Y,amount,cold){
      if(!amount)return;
      for(let i=0;i<16;i++){
        let a=i*tau/16+.27*rand(id+i),d=(198+577*rand(i+9))*amount;
        let px=X+d*cos(a),py=Y+.22*d*sin(a),mid=(X+px)*.5;
        let pts=[X,Y,mid-6,(Y+py)*.5+16,mid+27,(Y+py)*.5+8,px,py];
        line(pts,'#050816',11);line(pts,gem,3)
      }
      for(let j=0;j<23;j++){
        const q=rand(j+id)*2-1,V=rand(89+j),z=amount*(1+V);
        let xx=X+q*382*z,yy=Y-(.12+V)*235*z+82*amount**3,h=(cold?110:18)*z+6;
        c.save();c.translate(xx,yy);c.rotate(cold?q*.51:V*7*z);
        path([[-19,0],[-9,-h],[14,-.44*h],[21,18],[-13,11]],cold?gem+'c0':'#130f28');
        path([[-9,-h],[14,-.44*h],[21,18],[4,4]],cold?pale:metal+'cb');
        path([[-9,-h],[-19,0],[-13,11],[-8,-4]],gem);c.restore()
      }
      for(let i=0;i<3;i++)ring(X,Y,45+amount*(361+77*i),12+amount*(63+12*i),i?gem+'bc':metal,5-i*1.9)
    }
    function inferno(){
      let X=955+380*drive,Y=385-60*surge;
      glow(X,Y,305,'#ff2604',.54);
      for(let i=0;i<25;i++){
        const q=rand(44+i),v=(q*4+t*.7)%1,x=587+rand(i+19)*894+76*strike;
        let h=166+q*(310+305*strike),w=41+72*rand(i+86),y=863-v*76;
        c.save();c.translate(x,y);c.transform(w,0,h*(.25+.19*sin(i+9*t)),h,0,0);
        path([[-1,.04],[-1.63,-.51,.7,-.61,-.37,-1],[.29,-.86,.55,-.58,.45,-.38],[1,-.48,1,-.61],[1.12,-.28,.94,-.18,.21,.12]],
          gradient(0,-1,0,.12,['#ed170500','#f6320880',gem+'cf','#ffd52ae4','#fff3a9fb']));
        path([[0,-.04],[-.61,-.21,-.17,-.28,-.14,-.55],[.21,-.38,.81,-.19,.06,.12]],'#ffe8909c');
        c.restore()
      }
      if(id===25){
        for(let j=0;j<4;j++){
          c.save();c.translate(685+229*j-95*drive,673-79*rand(j+8));c.rotate(-.12+sin(t*6+j)*.09);
          path([[-109,-43],[-17,-17,117,-49],[86,-1],[-84,5]],'#27152a');
          line([7,-21,10,-214],'#27152a',8);
          path([[1,-180],[9,-79],[-83,-59],[-49,-121,-91,-167]],'#451a26');
          path([[15,-201],[79,-181],[52,-141],[19,-152]],'#531221');c.restore()
        }
      }
      for(let i=0;i<7;i++)cut(X,Y,176+18*i,t*5+i*.89,.48,.82,i%2?gem:'#ff5b1d');
      spark(X,Y,77,gold)
    }
    // Back layer. The hero breaks the ring at the moment of release.
    c.save();c.lineJoin='round';
    const leap=crush?69*sin(pi*ramp(.68,1.37)):k==='launch'?98*sin(pi*ramp(1.11,1.75)):0,
      hx=cx+145-58*wind+(caster?-99:thrust?360:tyrant?101:128)*drive-242*(1-charge),
      hy=723-leap+14*sin(5*t)+26*blow,
      scale=(id===36?1.60:1.81)*Math.min(1,338/Forge.stature(id))-.08*wind+.22*drive;
    weather();
    if(tyrant||flower){
      const x=911+71*wind-106*blow,y=355+34*drive;
      moon(x,y,243+20*charge);glow(x,y,436,gem,.22);
      if(tyrant){
        // A serrated crown of spectral halberds beneath the blood moon.
        for(let i=0;i<9;i++){
          let q=i/8,p=rand(26+i),z=charge*299+207*p+175*drive;
          c.save();c.translate(684+110*i,768);c.rotate(.52*q-.2);
          path([[-7,0],[-6,-z+64],[-16,-z+93],[0,-z],[16,-z+93],[6,-z+64],[7,0]],'#1c0b19');
          for(let sign of [-1,1]){
            c.scale(sign,1);
            path([[0,-z+107],[38,-z+106,26,-z+48],[67,-z+116,19,-z+143],[4,-z+150],[0,-z+132]],'#200b1e')
          }c.restore()
        }
        for(let j=0;j<3;j++)bolt(768+j*224,-57,884+j*138,694,76+j,.95)
      }else{
        for(let j=0;j<38;j++){
          const p=(rand(id+j)+t*.6)%1;
          c.save();c.translate(60+rand(j+96)*1414-105*p,p*820);c.rotate(p*8+j);
          path([[0,0],[-25,-14,-44,10,-34,18],[-8,23,-13,10,0,0]],j%2?'#ff69d9bd':'#ffd4ffca');c.restore()
        }
      }
    }else if(mage)bagua();
    else if(!id)dragon();
    else if(phoenix)phoenixBird();
    else if(id===31){
      c.save();c.translate(880,487);c.rotate(.1*sin(t*5));
      for(let i=-5;i<=5;i++){
        c.save();c.rotate(i*.231);
        path([[0,0],[-118,-87,-106,-266,0,-398],[58,-241,105,-133,0,0]],gradient(0,0,0,-394,['#ac1503','#ff6612db','#ffb94d','#fff7ae']));
        line([0,-49,0,-329],'#fff0bf92',3);c.restore()
      }c.restore()
    }else if(id===25){
      moon(955,350,246);
    }else if(flame){
      for(let side of [-1,1]){
        c.save();c.translate(hx+12,hy-246);c.scale(side,1);
        plumes(0,0,-.27+.16*strike,583+149*charge,14,true);c.restore()
      }
    }else if(cloud){
      seal(493,426,305+91*charge,t*.37,14);
      c.save();c.globalAlpha*=.64;c.globalCompositeOperation='screen';
      c.drawImage(art.dragon,37-118*wind+477*drive,61-60*drive,1296,648);c.restore()
    }else if(k==='drain'||k==='orb')eclipse();
    else if(k==='counter'||cls==='shield'){
      const X=913+152*drive;
      seal(X,407,286+66*wind,t*.43,16);
      for(let j=0;j<4;j++){
        let r=(183-29*j)*(1+.25*surge);
        path([[X,408-r],[X+.82*r,408-.56*r],[X+.61*r,408+.48*r],[X,408+r],[X-.61*r,408+.48*r],[X-.82*r,408-.56*r]],j%2?'#100d29':metal)
      }
      for(let j=0;j<3;j++)bolt(734+j*144,-69,X,412,j+36,.59)
      // Mirrored bronze beast-mask boss catches the counter before it bursts.
      c.save();c.translate(X,403);c.scale(1+.27*surge,1+.27*surge);
      for(let side of [-1,1]){
        c.save();c.scale(side,1);
        path([[0,-111],[41,-73],[96,-89],[73,-13],[88,11],[35,49],[48,85],[0,130]],gradient(-5,-109,34,118,[metal,hue,'#100b20']));
        path([[0,-39],[42,-44],[67,-65],[61,-25],[41,-7],[24,-4],[12,25],[0,17]],'#130f26');
        path([[8,-24],[53,-41],[31,-18],[18,-14]],pale);
        path([[0,16],[20,27],[54,21],[27,43],[0,33]],metal);
        path([[11,45],[29,46],[19,91]],pale);
        path([[0,-102],[23,-69],[2,-75]],'#100c24');
        path([[0,-73],[34,-51],[0,-56]],'#100c24');
        path([[2,42],[15,44],[0,59]],metal);
        c.restore()
      }
      c.restore()

    }else if(k==='bolt'||crush){
      let X=943,Y=182+484*ramp(.99,1.37);
      if(id===3)moon(935,400,217);
      if(!crush)seal(X,375,246+78*wind,t*.54,12);
      for(let j=0;j<5;j++)bolt(548+j*222,-72,X+53*sin(j*7),Y,91+j,.6+.5*wind);
      if(crush){
        if(id===28||id===45||id===40){
          for(let j=0;j<3;j++)cut(931+j*61,428,463,1.08+.25*j+.34*strike,.18,.86)
        }else cut(853,394,469,.47+1.62*strike,.28,.91);
        for(let j=0;j<3;j++)ring(X,Y,125+61*j,32+16*j,gem+'bc',4-j,.08)
      }
      spark(X,Y,70+42*blow,gem)
    }else if(thrust||bow){
      for(let j=0;j<3;j++){
        let X=621+167*j+360*drive;
        c.save();c.translate(X,393-j*21);c.transform(.44,.06,-.18,1,0,0);
        seal(0,0,255-j*44,t+j,12);c.restore()
      }
    }else{
      if(id===24)moon(990,389,213);
      if(id===6||id===29)seal(927,408,275,t*1.2,8);
      const n=whirl?5:k==='flurry'?4:3;
      for(let i=0;i<n;i++){
        let a=whirl?i*.19-.49+drive*.5+.13*(id%4):(i%2?-1:1)*.94+i*.45+1.84*strike+.28*(id%6);
        cut(715+187*strike,392,392+53*i+102*surge,a,.19+.04*i,whirl?.43:.84)
      }
      if(id===20){
        c.save();c.translate(hx,hy-326);
        for(let side of [-1,1]){c.scale(side,1);plumes(0,0,-.41,500,13,false)}
        c.restore()
      }
    }
    if((thrust&&cls!=='shield')||bow&&!phoenix)volley();
    if(k==='pull'){
      for(let i=0;i<5;i++)ring(875-57*strike,405,365+i*69,141+i*12,i%2?gem:metal,4,.21*i,t*2+i,pi*1.37)
    }
    emblem();
    const focus=cls==='fan'||cls==='staff', poised=focus&&t<1.244;
    const pivot=poised?.61:focus||bow?1.12:cls==='hammer'||cls==='axe'?.52:k==='launch'?.82:.79;
    const turn=whirl?tau*strike:.17*strike;
    const mode=bow||k==='launch'||focus?'special':'attack';
    const shortWind=cls==='spear'||cls==='ji'||cls==='guandao';
    const prep=shortWind?.006:mode==='special'?.068:.066;
    const model={...hero,mode:poised?'idle':mode,show:poised,chain:3,
      t:focus?.16+.084*strike:.009+prep*wind+(.2-prep)*strike+.052*drive,len:.56,walk:0,h:0,face:1};
    const angle=pivot-.27+.27*wind+turn+(pivot<.65?.21*strike:0);
    const shadow=thrust||whirl||k==='flurry'||tyrant;
    glow(hx,hy-290,318,gem,.32);
    for(let i=0;i<3;i++)ring(hx,748,352+75*i+73*drive,37+10*i,gem+'a3',3-i,0,t*2+i*1.3,4.31);
    c.save();c.globalCompositeOperation='source-over';
    if(shadow&&strike>.01){
      c.save();c.globalAlpha*=.28*sin(pi*drive);
      Forge.draw(c,model,hx-184*strike,hy+12,scale,angle,t);c.restore();
      Forge.draw(c,model,hx,hy,scale,angle,t,true)
    }else Forge.draw(c,model,hx,hy,scale,angle,t);
    c.restore();

    // Front layer tracks the weapon, then travels beyond the fighter.
    if(crush||id===23)fracture(942,656,ease(id===23?.88:1.18,1.6),id===23);
    if(flame)inferno();
    if(tyrant){
      const X=899+168*drive,Y=508-170*strike;
      cut(X,Y,433+80*wind,.23+2.02*strike,.41,.84);
      cut(X,Y,395+70*wind,-1.18-2.13*strike,.33,.82,'#ff2515');
      if(strike)fracture(1007,680,strike*.87,false)
    }else if(phoenix||bow||cloud||thrust&&cls!=='shield'){
      let x=768+120*wind+917*drive,y=441-88*drive;
      if(phoenix){
        for(let i of [-1,1])lance(x+146*surge,y+i*(63+87*surge),i*.27-.13,.65,gem,true)
      }
      if(cloud||phoenix||k==='bolt'){
        lance(x,y,-.134,1.08+.63*drive,gem,true)
      }
      if(cloud||phoenix){
        c.save();c.translate(x-82,y+28);c.transform(.36,.17,-.09,1,0,0);
        for(let i=0;i<3;i++)cut(0,0,186+50*i,t*4+2.09*i,.45,1.15,i===1?metal:gem);
        c.restore()
      }
      spark(x,y,36+51*wind,metal)
    }else if(!caster&&!crush&&id!==0){
      const X=849+147*drive+(k==='counter'||k==='flurry'?86*(1-strike):0),Y=434-41*surge;
      let span=whirl?.37:k==='pull'?.48:.77;
      cut(X,Y,449+119*surge,whirl?pi+.19:1.22+strike*1.93,.23,span);
      if(k==='flurry'||k==='counter'||flower)cut(X,Y,462+87*surge,-1.04-strike*1.89,.18,.73,metal)
    }
    if(!id)cut(912,402,522+138*drive,1.46+1.42*strike,.21,.76);
    if(blow>0){
      c.save();c.translate(1031,crush?651:393);
      for(let i=0;i<43;i++){
        let a=rand(i+128)*tau,p=42+blow*rand(38+i)*576,z=(1-blow)*105+45;
        c.save();c.rotate(a);
        path([[p,0],[p+z,-1-3*rand(i)],[p+z*1.64,0],[p+z,+3*rand(i)]],i%3?gem+'b6':pale);c.restore()
      }
      glow(0,0,343,gem,.31*blow);c.restore()
    }
    c.restore()
  }
  function title(){
    const f=ease(.095,.30),end=ramp(1.26,1.51),k=ramp(.55,.83);
    c.save();c.globalAlpha*=f*(1-end);c.translate(86-315*(1-f)-180*end,594+k*48);
    c.scale(1-.26*k,1-.26*k);
    if(flip){c.translate(587,0);c.scale(-1,1)}
    fill(gradient(-120,-20,697,-20,['#01081600','#010816db','#010816b8','#01081600']),-120,-123,815,217);
    c.save();c.transform(1,-.045,-.105,1,0,0);
    let shine=gradient(0,-93,0,68,['#ffde80','#fffde0','#ffcf60','#be6a1a','#ffde86']);
    c.font='bold 136px Court, serif';c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';
    c.strokeStyle='#0a1019';c.lineWidth=11;c.strokeText(s.a.ult,0,3);
    c.lineWidth=2;c.strokeStyle='#fff4c5';c.strokeText(s.a.ult,0,0);
    c.fillStyle=shine;c.fillText(s.a.ult,0,0);
    let grad=gradient(-20,0,650,0,[gold,pale,gold,'#ffda8500']);
    line([-20,81,650,81],grad,3);line([0,88,450,88],grad,1);
    c.restore();
    c.save();c.translate(10,-101);fill('#a22218',0,-24,87,43);c.strokeStyle='#f9c06b';c.lineWidth=1.6;c.strokeRect(3,-21,81,37);
    c.font='bold 28px Court, serif';c.fillStyle=pale;c.textAlign='center';c.textBaseline='middle';c.fillText('奥 义',44,-1);
    c.font='bold 31px Court, serif';c.textAlign='left';c.fillStyle=gold;c.fillText(alt?s.a.name.split('').join(' '):mage?'诸 葛 亮':'关 羽',111,-1);
    c.restore();c.restore()
  }
  c.save();
  if(flip){c.translate(1440,0);c.scale(-1,1)}
  const open=ease(0,.11),reveal=ease(.47,.76),out=ramp(1.655,1.84);
  c.globalAlpha*=open*(1-out);
  fill(gradient(0,0,0,810,['#02050e',night,'#02050e']),0,0,1440,810);
  if(reveal>0){
    c.save();c.globalAlpha*=reveal;
    const x=mage?820:529, y=mage?405:465;
    glow(x,y,740,light,.48);
    rush(x,y,.56);
    signature();
    c.restore()
  }
  if(t<.77)eye();
  c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<78;i++){
    let v=rand(20+i),p=(rand(93+i)+t*(.6+v)+.75*step(1.21,1.78)**2)%1,
        x=p*2260-400,y=rand(7+i)*1000-100-p*93;
    let w=15+v**4*279;
    if(t<.65&&x>637&&x-w<1260&&y>202&&y<520)continue;
    line([x-w,y+w*.123,x,y],i%3?'#ffdd9677':ice+'66',.5+v**2*2);
    if(i%5===0)fill(pale,x,y-1,6,3)
  }
  c.restore();
  const bars=55*open*(1-out);
  fill('#03050a',0,0,1440,bars);fill('#03050a',0,810-bars,1440,bars);
  if(t>.095&&t<1.51)title();
  c.restore();
  if(t>1.53){
    c.save();let e=ease(1.53,1.76),a=(1-ramp(1.713,1.84))*e;
    c.globalAlpha*=a;c.globalCompositeOperation='lighter';
    let x=flip?1440-1560*e:1560*e, y=750-690*e;
    let shaft=flip?[1550,780,x,y]:[-110,780,x,y];
    line(shaft,light+'59',95);line(shaft,ice+'ba',22);line(shaft,pale,7);spark(x,y,168,ice);
    glow(760,413,820,ice,.39);c.restore()
  }
}
