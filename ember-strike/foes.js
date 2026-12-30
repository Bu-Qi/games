// Mechanical infantry, vehicles and heavy units. All dimensions are in world pixels.
(function () {
  'use strict';
  const I='#0b1022', K='#181931', D='#302b49', P='#4c4667', M='#656588', L='#939bbb', H='#c2d4e2', W='#efffff',
        R='#601e39', T='#aa2c40', V='#ec493b', O='#ff803f', Y='#ffce58', F='#fff6bd',
        A='#30415e', B='#4d6d8c', C='#779bba', Q='#a1d9e2';
  const steel=[K,D,P,M,L,H], cobalt=[K,A,B,C,Q,W], red=[R,T,V,O,Y,F], dark=[I,K,D,P,M,L];
  const rnd=Math.round, sin=Math.sin, cos=Math.cos, abs=Math.abs;
  let g,time,flash,loading,walking;
  const parts=new Map(), buffers=new Map();
  function surface(w,h) {
    const el=typeof document!=='undefined' ? document.createElement('canvas') : new OffscreenCanvas(w,h);
    el.width=w; el.height=h;
    const c=el.getContext('2d'); c.imageSmoothingEnabled=false; return c;
  }
  function part(id,x,y,w,h,paint) {
    let img=parts.get(id);
    if(!img) {
      const prev=g; g=surface(w,h); g.translate(-x,-y); paint(); img=g.canvas;
      parts.set(id,img); g=prev;
    }
    g.drawImage(img,x,y);
  }
  function rect(x,y,w,h,c){g.fillStyle=c; g.fillRect(rnd(x),rnd(y),w,h)}
  function cut(x,y,w,h,k,c){
    x=rnd(x); y=rnd(y); k=Math.max(0,Math.min(k,w>>1,h>>1));
    rect(x,y+k,w,h-2*k,c);
    for(let i=0;i<k;i++){rect(x+k-i,y+i,w-2*k+2*i,1,c);rect(x+k-i,y+h-i-1,w-2*k+2*i,1,c)}
  }
  // Scan convert the plates explicitly for sharp single pixel edges.
  function poly(c,...v) {
    let y0=Infinity,y1=-Infinity;
    for(let i=1;i<v.length;i+=2){y0=Math.min(y0,v[i]);y1=Math.max(y1,v[i])}
    for(let y=rnd(y0);y<rnd(y1);y++){
      let a=Infinity,b=-Infinity;
      for(let i=0,j=v.length-2;i<v.length;j=i,i+=2) {
        let ay=v[i+1],by=v[j+1];
        if((ay>y+.5)!=(by>y+.5)){
          const x=v[i]+(y+.5-ay)*(v[j]-v[i])/(by-ay);
          a=Math.min(a,x);b=Math.max(b,x);
        }
      }
      if(b>=a)rect(a,y,rnd(b)-rnd(a),1,c);
    }
  }
  function circle(x,y,r,c) {
    for(let k=-r;k<=r;k++){
      let w=Math.floor(Math.sqrt((r+.25)*(r+.25)-k*k));rect(x-w,y+k,2*w+1,1,c);
    }
  }
  function plate(x,y,w,h,b,p=steel) {
    cut(x,y,w,h,b,I);
    cut(x+1,y+1,w-2,h-2,b-1,p[0]);
    cut(x+1,y+1,w-2,h-4,b-1,p[3]);
    cut(x+2,y+2,w-4,h-4,b-1,p[1]);
    cut(x+2,y+2,w-4,h-6,b-1,p[2]);
    rect(x+b,y+1,w-2*b,1,p[4]);
    rect(x+b+1,y+1,Math.ceil((w-2*b)/3),1,p[5]);
    rect(x+w-2,y+b,1,h-2*b,p[3]);
  }
  function hub(x,y,r,p=steel,core=I){
    circle(x,y,r,I);circle(x,y,r-1,p[1]);circle(x,y-1,r-2,p[3]);
    circle(x,y,r-2,p[2]);circle(x,y,r-3,p[0]);
    circle(x,y,Math.max(0,r-4),core); rect(x-1,y-r+1,3,1,p[4]);
  }
  function vents(x,y,n,w=5){
    for(let i=0;i<n;i++){rect(x,y+3*i,w,2,K);rect(x,y+3*i+2,w,1,M)}
  }
  function stripe(x,y,n,h=4){
    rect(x-1,y-1,n*5+2,h+2,K);
    for(let i=0;i<n*5;i++)for(let j=0;j<h;j++)
      if((i+j)%5<3)rect(x+i,y+j,1,1,j===0?Y:O);
  }
  function lamp(x,y,w=4){
    cut(x-1,y-1,w+2,4,1,R);rect(x,y,w,2,V);
    rect(x+1,y,w-2,1,loading?W:Y);
  }
  function screw(x,y){rect(x,y,2,3,K);rect(x,y,2,1,L)}
  function at(x,y,rot,draw,flip=1){
    g.save();g.translate(rnd(x),rnd(y));if(rot)g.rotate(rot);if(flip<0)g.scale(-1,1);draw();g.restore();
  }
  function link(x,y,xx,yy,width,c) {
    const n=Math.max(abs(xx-x),abs(yy-y),1),k=width>>1;
    for(let j=0;j<=n;j++)rect(x+(xx-x)*j/n-k,y+(yy-y)*j/n-k,width,width,c);
  }
  function beam(x,y,xx,yy,w,p=steel){
    link(x,y,xx,yy,w,I);link(x,y,xx,yy,w-2,p[1]);
    link(x,y-1,xx,yy-1,w-4,p[3]);
    link(x,y-2,xx,yy-2,1,p[4]);
  }
  function gunFire(x,y,size){
    if(!loading&&!flash)return;
    let s=loading ? rnd(size*(.55+.18*sin(time*34))) : rnd(size*(1+.21*sin(time*71)));
    if(flash){
      poly(O,x,y-s,x+s*2,y,x,y+s,x+2,y);
      rect(x-1,y-1,s*2,3,Y);rect(x-1,y,s+2,1,W);
    } else {
      circle(x,y,s+1,T);circle(x,y,s,V);circle(x,y,s-1,Y);circle(x,y,s-2,W);
      rect(x-s-3,y,s*2+7,1,F);rect(x,y-s-3,1,s*2+7,F);
    }
  }
  function jet(x,y,n,w=6){
    let len=n+rnd(2*sin(time*41+x)+sin(90*time-y));
    poly(T,x-w,y,x+w,y,x+2,y+len,x-2,y+len);
    poly(O,x-w+1,y,x+w-1,y,x,y+len+3);
    poly(Y,x-w+2,y,x+w-2,y,x,y+len);
    poly(W,x-w+2,y,x+w-2,y,x,y+len-3);
    rect(x-w,y,2*w+1,1,Y);
  }
  function grunt(aim) {
    const step=walking?rnd(time*14*8/Math.PI)%16:0, f=step*Math.PI/8;
    const dy=walking ? -rnd(abs(sin(f))*2) : rnd(sin(time*3)*.59);
    part(walking?'march'+step:'stand'+dy,-14,-16,28,17,()=>{
      for(const j of [-1,1]) {
        const x=walking?rnd(j*7*cos(f)):j*4;
        const y=walking?-rnd(Math.max(0,j*sin(f))*5):0;
        let kneeX=rnd(x*.55+2-y*.7);
        beam(j*2,dy-11,kneeX,y-7,6,j<0?dark:steel);
        link(kneeX,y-6,x,y-3,5,I);
        cut(x-3,y-4,9,4,1,I);rect(x-2,y-3,5,2,j<0?D:P);
        cut(kneeX-3,y-9,7,6,1,I);rect(kneeX-2,y-8,5,3,j<0?P:M);
        rect(kneeX,y-8,3,1,j<0?M:L);rect(x+3,y-2,2,1,j<0?P:L);
      }
    });
    at(0,dy,0,()=>{
      part('rifleman',-12,-30,24,24,()=>{
        cut(-9,-21,7,11,2,I);rect(-8,-19,3,7,D);rect(-8,-19,2,3,T);
        cut(-6,-21,13,13,2,I);rect(-5,-18,10,7,D);rect(0,-20,5,7,M);
        rect(-5,-13,11,2,K);rect(0,-13,3,2,O);rect(-4,-12,3,2,P);
        cut(-5,-29,13,10,3,I);cut(-4,-28,11,7,2,M);
        rect(-2,-28,6,1,H);rect(-3,-25,8,5,P);
        rect(-4,-26,4,4,D);rect(-4,-25,3,2,M);
        rect(0,-25,8,4,I);rect(1,-24,6,2,V);rect(3,-24,3,1,Y);
        rect(4,-22,3,3,K);rect(5,-22,2,1,L);rect(1,-27,3,2,D);
        rect(-5,-23,2,3,R);rect(-4,-21,4,1,V);
      });
      at(0,-16,aim,()=>{
        const x=flash?-1:0;
        cut(x-2,-3,16,6,1,I);rect(x+1,-2,11,1,L);rect(x+2,-1,9,2,A);
        rect(x+5,1,4,4,I);rect(x+6,1,2,3,P);
        rect(x+3,-4,4,1,K);rect(x+11,-1,6,3,I);rect(x+14,-2,3,5,I);rect(x+15,-1,2,1,M);
        cut(x-3,0,9,4,1,I);rect(x-2,1,6,2,M);rect(x+3,0,2,2,D);
        gunFire(x+17,0,3);
      });
      cut(-8,-21,9,8,2,I);cut(-7,-20,7,5,1,T);rect(-6,-20,5,2,V);rect(-5,-20,3,1,O);
      rect(-6,-17,4,1,R);rect(-7,-14,3,2,D);
    });
  }
  function drone(aim){
    part('fly'+(Math.floor(time*20)%12)+Number(loading),-18,-24,36,29,()=>{
      const a=rnd(sin(time*21)*1.45);
      for(const j of [-1,1])at(j*11,-10+j*a,0,()=>{
        cut(-4,-7,9,12,2,I);rect(-3,-5,7,8,P);rect(-2,-5,4,8,M);
        rect(-2,-5,4,2,H);rect(-3,1,7,3,K);rect(-3,1,7,1,V);
        jet(0,4,3,3);rect(-3,-8,7,2,I);rect(-5,-9,10,1,I);
        rect(-3,-9,a+5,1,C);
      });
      cut(-9,-18,18,16,4,I);cut(-8,-17,16,12,3,B);
      cut(-7,-16,15,10,3,A);rect(-5,-17,10,1,Q);rect(-5,-16,4,2,C);
      cut(-5,-15,14,11,3,K);circle(2,-10,4,R);circle(2,-10,3,V);
      circle(3,-11,loading?3:2,Y);rect(3,-12,2,2,W);
      rect(-7,-12,2,4,M);rect(-3,-5,6,2,P);rect(0,-4,3,1,V);
      poly(I,-3,-18,-1,-22,3,-22,4,-18);rect(0,-21,2,3,V);
    });
    at(4,-7,aim,()=>{
      rect(1,-2,9,5,I);rect(2,-1,7,2,A);
      rect(6,-2,4,5,I);rect(7,-1,2,3,M);rect(7,-1,2,1,H);
      gunFire(10,0,3);
    });
  }
  function tank(aim){
    const a=walking?Math.floor(time*35)%5:0;
    part('track'+a+Number(loading),-22,-21,44,22,()=>{
      cut(-20,-12,40,12,5,I);cut(-19,-11,38,10,4,D);
      cut(-18,-9,36,7,3,K);
      for(let k=-15+a;k<=15;k+=5)rect(k,-2,3,1,M);
      for(let k=-14;k<=14;k+=7){circle(k,-6,3,P);circle(k,-6,2,K);rect(k-1,-7,3,3,A);rect(k,-7,1,1,L)}
      poly(I,-21,-10,-18,-17,14,-17,21,-11,21,-7,-21,-7);
      rect(-18,-14,33,5,P);rect(-17,-14,30,1,L);rect(-18,-12,10,3,D);
      stripe(-6,-12,3,3);lamp(13,-12,4);
      rect(-11,-19,22,4,K);
    });
    at(3,-18,aim,()=>{
      const d=flash?-3:0;
      rect(0,-3,19+d,6,I);rect(0,-2,17+d,4,B);rect(0,-2,17+d,1,H);
      plate(13+d,-4,8,9,2);rect(19+d,-2,2,5,K);gunFire(21+d,0,4);
    });
    part('turret',-20,-30,34,20,()=>{
      rect(-14,-29,1,10,I);rect(-15,-29,3,2,I);rect(-15,-28,2,1,V);
      plate(-17,-25,28,11,3);plate(-9,-28,15,9,2,red);
      cut(-2,-26,13,8,2,K);lamp(0,-24,9);rect(-15,-22,6,5,K);
      rect(-14,-21,4,1,M);rect(-14,-19,4,1,M);hub(-3,-17,4,steel,T);
    });
  }
  function cannon(x,y,angle,length,large=false) {
    at(x,y,angle,()=>{
      const end=length-(flash?3:0), w=large?9:7;
      rect(0,-w+2,end,2*w-3,I);
      for(const k of [-1,1]) {
        rect(0,k*(w-4)-1,end-1,4,A);
        rect(0,k*(w-4)-1,end-1,1,H);
        rect(0,k*(w-4)+1,end-1,1,B);
      }
      plate(end-10,-w,10,2*w+1,2);
      rect(end-2,-w+2,2,2*w-3,K);
      rect(end-1,-w+3,1,2*w-5,loading?Y:V);
      rect(end-7,-w+1,2,2*w-3,D);
      plate(-2,-w-3,end-12,2*w+6,4,cobalt);
      rect(0,-w+3,end-15,6,K);
      if(end>20)stripe(1,-w+4,Math.floor((end-14)/5),4);
      rect(0,w-4,end-14,3,A);rect(1,w-4,end-16,1,C);
      gunFire(end,0,w);
    });
  }
  function crab(aim) {
    const shift=walking?-rnd(2*abs(sin(time*8))):rnd(sin(time*3));
    for(const side of [-1,1]){
      at(0,0,0,()=>{
        for(let j=0;j<3;j++){
          const theta=time*8+j*2+side*2;
          const footx=15+14*j+(walking?rnd(5*cos(theta)):0),footy=walking?-rnd(Math.max(0,6*sin(theta))):0;
          const kx=footx-2,ky=footy-19-j*4+shift;
          const pal=j?steel:dark;
          beam(6,-26+shift,kx,ky,10,pal);beam(kx,ky,footx,footy-5,8,pal);
          poly(I,kx-6,ky,kx+5,ky,footx+4,footy-4,footx+7,footy,footx-3,footy);
          poly(pal[2],kx-4,ky+1,kx+4,ky,footx+3,footy-5,footx-1,footy-2);
          poly(pal[3],kx+1,ky+1,kx+4,ky+1,footx+3,footy-5,footx+1,footy-7);
          rect(footx-1,footy-7,5,2,j?V:P);
          hub(kx,ky,6,pal,j?T:M);
        }
      },side);
    }
    at(0,shift,0,()=>{
      part('crabHull',-43,-77,83,65,()=>{
        // Outboard exhaust stacks and dorsal armor fins.
        for(const j of [0,1]){
          plate(-39+j*10,-65-j*7,9,33,2,dark);
          rect(-38+j*10,-62-j*7,7,3,T);rect(-38+j*10,-62-j*7,7,1,O);
          vents(-37+j*10,-57-j*7,3);
        }
        poly(I,-39,-51,-20,-68,14,-68,34,-51,34,-32,15,-20,-20,-20,-39,-34);
        plate(-26,-40,53,24,8,dark);plate(-16,-27,32,13,4);
        stripe(-10,-24,4);screw(-14,-23);screw(11,-23);
        plate(-35,-59,68,30,8);
        poly(R,-36,-50,-19,-66,12,-66,32,-50,24,-44,-30,-44);
        poly(T,-36,-52,-19,-66,12,-66,30,-52,18,-51,-27,-51);
        poly(V,-36,-52,-19,-66,12,-66,20,-59,-20,-58);
        poly(O,-36,-52,-19,-66,12,-66,14,-64,-18,-64);
        rect(-15,-66,13,1,Y);
        plate(-24,-61,28,15,4,red);vents(-19,-58,3,12);screw(-3,-56);
        plate(-37,-46,17,17,4);stripe(-34,-40,2,4);
        plate(-11,-41,26,13,3,dark);vents(-6,-38,2,15);
        for(const side of [-1,1]){
          at(0,0,0,()=>{
            beam(9,-25,29,-36,14);hub(19,-30,8,steel,T);
            plate(24,-43,13,14,3);rect(27,-39,7,3,K);rect(28,-39,5,1,O);
          },side);
        }
        // Forward optical assembly and two swept prongs.
        poly(I,-4,-56,-9,-75,2,-66,14,-58,14,-48);
        poly(L,-3,-58,-7,-71,2,-64,10,-56);
        poly(P,-2,-54,-4,-66,10,-56);
        poly(I,24,-58,38,-73,35,-54,29,-46);
        poly(L,26,-58,36,-69,33,-55,29,-51);
        plate(1,-62,34,21,5);
        cut(4,-59,31,16,5,I);cut(6,-58,28,13,4,R);
        cut(8,-57,24,9,3,T);
        rect(11,-55,19,5,V);rect(12,-54,17,2,O);
        rect(13,-43,15,4,K);rect(16,-42,10,2,M);
        screw(2,-58);screw(5,-45);screw(29,-60);
        plate(-16,-51,16,14,4);hub(-9,-44,5,dark,O);
      });
      let pupil=22+rnd(3*sin(time*1.8));
      circle(pupil,-53,5,I);circle(pupil,-53,4,V);circle(pupil,-53,3,loading?W:Y);
      rect(pupil-1,-55,2,4,W);
      cannon(23,-35,aim,30);
      hub(22,-35,8,red,K);hub(22,-35,5,dark,O);
    });
  }
  function pod(x,y,side) {
    at(x,y,0,()=>{
      jet(0,14,9+(loading?3:0),7);
      part('liftPod',-16,-18,32,34,()=>{
        plate(-10,4,20,12,3,dark);rect(-9,10,18,3,K);stripe(-7,9,3,3);
        plate(-14,-13,29,23,6);plate(-11,-16,23,12,4,red);
        hub(0,-2,12,cobalt,I);circle(0,-2,8,K);
        screw(-12,-9);screw(10,5);
      });
      for(let i=0;i<6;i++){
        let a=side*time*7+i*Math.PI/3;
        poly(B,0,-2,7*cos(a),-2+7*sin(a),8*cos(a+.65),-2+8*sin(a+.65));
        rect(7*cos(a),-2+7*sin(a),2,1,H);
      }
      hub(0,-2,4,steel,T);rect(-1,-3,3,3,O);rect(0,-3,2,2,Y);
    });
  }
  function ship(aim){
    at(-25,-34,0,()=>pod(0,0,-1));
    part('vtol',-58,-76,115,62,()=>{
      // Tail unit, swept fin, and armored keel.
      poly(I,-56,-71,-44,-71,-22,-50,-17,-37,-50,-38,-55,-44);
      poly(P,-54,-69,-45,-69,-26,-50,-23,-43,-49,-43);
      poly(M,-54,-69,-45,-69,-27,-50,-39,-53);
      poly(T,-54,-69,-45,-69,-39,-63,-53,-63);
      rect(-53,-69,8,2,V);rect(-47,-60,5,2,H);rect(-46,-57,6,2,H);
      plate(-56,-51,18,19,4,dark);vents(-54,-47,4,10);
      poly(I,-47,-53,-12,-65,19,-65,48,-43,50,-32,30,-21,-10,-21,-47,-37);
      poly(D,-44,-51,-13,-62,17,-62,46,-42,48,-33,29,-24,-9,-24,-44,-38);
      plate(-39,-55,42,19,5);stripe(-34,-48,4);screw(-36,-45);
      plate(-25,-59,43,13,5,cobalt);
      plate(-13,-70,26,15,4);vents(-9,-67,3,11);screw(7,-65);
      rect(-5,-75,2,5,I);rect(-12,-75,17,2,I);rect(-11,-75,14,1,L);
      // Heavy cockpit, bright glass reflections.
      poly(I,2,-63,22,-63,44,-50,50,-42,44,-34,5,-34,-3,-44);
      poly(B,4,-61,21,-61,42,-49,47,-42,43,-37,6,-36,-1,-44);
      poly(H,3,-61,20,-61,41,-49,22,-57,1,-57);
      poly(I,10,-58,22,-58,43,-47,45,-42,8,-42);
      poly(R,12,-56,21,-56,41,-46,42,-44,10,-44);
      poly(T,12,-56,20,-56,37,-48,11,-47);
      poly(V,13,-56,20,-56,30,-51,12,-51);
      poly(O,15,-56,19,-56,26,-53,16,-53);
      rect(16,-56,4,1,F);
      poly(I,21,-58,24,-57,28,-43,24,-43);
      rect(28,-40,12,1,Q);rect(31,-38,9,1,A);
      plate(7,-38,27,12,3);stripe(13,-34,3,3);
      plate(-18,-31,35,12,4,dark);
      plate(-43,-43,30,16,3,dark);
      for(let i=0;i<4;i++) for(let j=0;j<2;j++){
        let x=-38+6*i,y=-38+j*6;
        circle(x,y,3,I);circle(x,y,2,T);rect(x-1,y-1,2,2,O);
      }
    });
    const rotor=12+rnd(24*abs(sin(time*38)));
    rect(-4-rotor,-75,2*rotor,2,I);
    rect(-3-rotor,-75,rotor-1,1,L);rect(rotor-9,-75,4,1,V);
    cannon(28,-31,aim,29);
    hub(25,-31,8,steel,K);hub(25,-31,5,dark,V);
    pod(-5,-34,1);
    if(sin(time*10)>0)lamp(-56,-70);
    if(loading)lamp(29,-47,12);
    at(-52,-40,Math.PI/2,()=>jet(0,2,5,4));
  }
  function siege(aim) {
    const f=time*5.1,dip=walking?rnd(2*abs(sin(f))):rnd(sin(time*2.7));
    for(const j of [1,-1]){
      let xf=j*17+(walking?rnd(j*11*cos(f)):0);
      let yf=walking?-rnd(7*Math.max(0,j*sin(f))):0;
      let kx=xf+4,ky=-24+Math.floor(yf*.65);
      beam(11*j,-42+dip,kx,ky,16,dark);
      beam(11*j+5,-42+dip,kx+5,ky,6,steel);
      beam(kx,ky,xf,yf-7,13,dark);
      at(xf,yf,0,()=>{
        part('boot',-13,-22,32,23,()=>{
          plate(-10,-21,21,16,4);plate(-12,-11,30,11,3,dark);
          plate(4,-13,13,11,3);rect(-10,-3,26,3,I);
          for(let n=-9;n<16;n+=5)rect(n,-3,3,2,D);
          stripe(-8,-9,2,3);vents(-7,-17,2,9);screw(10,-9);
        });
      });
      hub(kx-4,ky,9,steel,K);hub(kx-4,ky,5,dark,T);
      plate(kx+1,ky-8,11,15,3,j===1?dark:red);
      rect(kx+4,ky-4,5,2,K);rect(kx+4,ky-1,5,2,K);
    }
    at(0,dip,0,()=>{
      part('titan',-44,-107,88,78,()=>{
        // Back frame, dorsal vents and heavy missile rack.
        plate(-33,-88,27,40,5,dark);
        plate(-34,-95,12,29,3);plate(-21,-98,12,29,3,dark);
        stripe(-32,-91,1,4);vents(-18,-94,3);
        plate(-19,-58,39,23,5,dark);
        for(let k=0;k<3;k++) {
          rect(-11,-51+k*4,24,2,M);rect(-6,-51+k*4,15,1,L);
        }
        plate(-22,-44,43,13,3);stripe(-7,-41,3,4);
        hub(-14,-38,5,dark,T);hub(14,-38,5,dark,T);
        plate(16,-86,26,24,5,red);
        cut(19,-83,20,18,3,K);
        for(let i=0;i<3;i++)for(let j=0;j<3;j++){
          let x=23+i*6,y=-80+j*6;
          circle(x,y,3,I);circle(x,y,2,T);rect(x-1,y-1,2,2,O);rect(x,y-1,1,1,Y);
        }
        // Reactor housing.
        plate(-23,-79,50,28,8,cobalt);
        poly(I,-19,-76,20,-76,24,-61,16,-48,-7,-48,-20,-61);
        poly(P,-17,-74,18,-74,22,-61,15,-50,-6,-50,-18,-61);
        plate(-17,-73,41,11,4,red);
        rect(-9,-72,25,1,Y);
        hub(5,-60,13,steel,K);circle(5,-60,9,I);
        for(const j of [-1,1]) {
          rect(5+j*11,-62,1,5,O);
          screw(4+j*8,-68);screw(4+j*8,-54);
        }
        // Helm with dark faceplate, angular sensor slit and fanged respirator.
        poly(I,-7,-86,-13,-106,2,-96,3,-88);
        poly(V,-6,-87,-11,-103,2,-94,2,-88);
        poly(T,-6,-87,-8,-99,2,-92,2,-88);
        poly(I,17,-88,17,-96,32,-106,25,-86);
        poly(V,18,-89,17,-94,30,-103,24,-87);
        poly(T,18,-89,17,-92,27,-99,23,-87);
        plate(-6,-101,31,25,7);
        plate(-8,-93,8,15,2,dark);plate(21,-93,6,15,2,dark);
        cut(0,-95,23,19,4,I);
        poly(R,0,-93,22,-93,20,-87,12,-84,3,-87);
        poly(V,1,-93,12,-89,22,-93,20,-89,12,-86,3,-89);
        rect(5,-90,4,1,Y);rect(16,-90,4,1,Y);
        rect(9,-89,7,1,O);
        poly(D,-3,-94,1,-99,18,-99,24,-94,12,-90);
        poly(M,-3,-94,1,-99,18,-99,24,-94,12,-93);
        rect(4,-99,12,1,H);
        plate(8,-104,8,11,2,red);
        rect(10,-101,4,4,K);rect(11,-100,2,3,O);
        poly(L,0,-88,6,-86,8,-77,2,-80);
        poly(M,23,-88,18,-86,16,-77,21,-80);
        plate(6,-86,13,13,4,dark);
        for(let q=9;q<=15;q+=3){rect(q,-83,2,7,I);rect(q,-83,2,3,P)}
      });
      // Opposite arm follows the barrel to support it.
      beam(32,-66,26,-48,14,dark);
      hub(32,-64,7,cobalt,K);
      cannon(23,-52,aim,30,true);
      hub(24,-52,8,steel,R);hub(24,-52,5,dark,O);
      // Massive near gauntlet.
      const swing=walking?rnd(6*sin(f)):0;
      let ex=-29+swing,ey=-51+(flash?-3:0),hx=ex+5,hy=ey+14;
      beam(-28,-71,ex,ey,15,dark);beam(-33,-66,ex-5,ey,6);
      hub(ex,ey,8,steel,T);
      at(hx,hy,0,()=>{
        part('powerFist',-18,-16,36,29,()=>{
          plate(-10,-6,23,17,4,dark);
          for(let i=0;i<3;i++)plate(-5+i*6,2,7,10,2);
          plate(-14,-14,29,20,5);
          plate(-9,-12,20,15,3,red);vents(-5,-9,3,9);
          stripe(-10,1,4,3);screw(-12,-8);screw(11,-5);
          plate(9,-3,8,11,2,dark);
        });
      });
      part('pauldron',-48,-91,39,34,()=>{
        poly(I,-46,-64,-42,-83,-35,-89,-17,-89,-10,-82,-10,-66,-17,-59,-39,-59);
        plate(-43,-87,33,25,6,red);plate(-44,-78,32,17,4);
        rect(-40,-75,24,8,K);stripe(-38,-74,4,5);
        screw(-39,-81);screw(-17,-81);
        rect(-33,-85,12,3,T);rect(-31,-84,8,1,Y);
        rect(-39,-65,21,2,D);rect(-35,-64,11,1,H);
      });
      const k=loading?8:6+rnd(sin(time*5));
      circle(5,-60,8,R);circle(5,-60,k,V);circle(5,-60,k-2,O);
      circle(5,-60,k-3,Y);circle(5,-60,k-5,W);
      if(loading){rect(-4,-60,19,1,W);rect(5,-68,1,17,W);rect(5,-90,14,1,Y)}
    });
  }
  const draw={grunt,drone,tank,boss1:crab,boss2:ship,boss3:siege};
  window.drawFoe=function(ctx,type,x,y,face,t,aim=0,action='idle',hurt=0) {
    if(!draw[type])return;
    time=t;flash=action==='fire';loading=action==='charge';walking=action==='run';
    const size=type.startsWith('boss')?160:80;
    g=buffers.get(size);
    if(!g){g=surface(size,size);buffers.set(size,g)}
    const ox=size>>1,oy=size*3/4;
    g.setTransform(1,0,0,1,ox,oy);g.clearRect(-ox,-oy,size,size);
    draw[type](aim);
    if(hurt>0) {
      g.globalCompositeOperation='source-atop';g.globalAlpha=Math.min(1,.08+hurt*.86);
      rect(-ox,-oy,size,size,W);g.globalAlpha=1;g.globalCompositeOperation='source-over';
    }
    ctx.save();ctx.translate(rnd(x),rnd(y));if(face<0)ctx.scale(-1,1);
    ctx.imageSmoothingEnabled=false;ctx.drawImage(g.canvas,-ox,-oy);ctx.restore();
  };
})();
