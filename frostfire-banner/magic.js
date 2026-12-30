/* World-space combat effects and an animated capturable shrine. */
(() => {
  'use strict';
  const TAU=Math.PI*2, sin=Math.sin, cos=Math.cos;
  const clip=n=>Math.min(1,Math.max(0,n));
  const life={swing:.25,arrow:.19,bolt:.23,hit:.26,death:.64,collapse:1.12,spawn:.65,
              frost:1.22,heal:1.12,spark:.93,level:1.23,build:.85};
  const blue='#60e6ff',red='#ff7543',gold='#ffdb76',cream='#fffbd5',mint='#61ffac';
  const tint=t=>t===1?red:t===0?blue:'#c993ff';
  function poly(c,fill,...p){
    c.fillStyle=fill;c.beginPath();c.moveTo(p[0],p[1]);
    for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
    c.closePath();c.fill();
  }
  function oval(c,x,y,w,h,color){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,TAU);c.fill();
  }
  function ring(c,x,y,w,h,color,width=1,a=0,b=TAU){
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.ellipse(x,y,w,h,0,a,b);c.stroke();
  }
  function glow(c,x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(.38,color+'78');g.addColorStop(1,color+'00');
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
  }
  function star(c,x,y,s,tone=cream){
    const q=s*.2;poly(c,tone,x,y-s,x+q,y-q,x+s*.74,y,x+q,y+q,x,y+s,x-q,y+q,x-s*.74,y,x-q,y-q);
  }
  // Use fixed angular increments so particles follow smooth paths at any frame rate.
  function burst(c,p,n,d,color,seed,h=0){
    const base=c.globalAlpha;
    for(let i=0;i<n;i++){
      const a=i*2.4+seed, t=p*(1+(i%5)*.15);
      if(t>=1)continue;
      const r=d*(.2+.8*(1-(1-t)**2))*(.62+sin(i*5)*.35);
      const x=r*cos(a),y=h+r*.72*sin(a)+.32*d*t*t;
      const s=(1-t)*d*.12;
      c.globalAlpha=base*(1-t*t);
      poly(c,i%3?color:cream,x+cos(a)*s*2,y+sin(a)*s*2,x-s*.28*sin(a),y+s*.28*cos(a),
           x-cos(a)*s*1.2,y-sin(a)*s*1.2,x+s*.28*sin(a),y-s*.28*cos(a));
    }
    c.globalAlpha=base;
  }
  function slash(c,e,p,color){
    const a=Math.atan2(e.ty-e.y,e.tx-e.x),l=Math.hypot(e.tx-e.x,e.ty-e.y);
    c.translate(0,-23);c.rotate(a);
    const f=sin(Math.PI*Math.sqrt(p));
    c.translate(Math.min(l*.68,41),0);
    c.rotate((p-.5)*1.4*(e.team?1:-1));
    c.globalAlpha=f;
    c.fillStyle=color;
    c.beginPath();c.moveTo(-18,-33);c.quadraticCurveTo(46,-5,-15,33);
    c.quadraticCurveTo(22,0,-18,-33);c.fill();
    c.fillStyle=cream;c.beginPath();c.moveTo(-19,-34);c.quadraticCurveTo(48,-4,-15,33);
    c.quadraticCurveTo(35,-2,-19,-34);c.fill();
  }
  function shot(c,e,p,color,bolt){
    const h=bolt?93:25;
    const dx=e.tx-e.x,dy=e.ty-e.y+h-22;
    c.translate(dx*p,dy*p-h-48*p*(1-p));
    c.rotate(Math.atan2(dy-48+96*p,dx));
    const g=c.createLinearGradient(-45,0,0,0);
    g.addColorStop(0,color+'00');g.addColorStop(1,color);
    poly(c,g,-45,-2,0,-3,0,3,-45,2);
    if(bolt){
      glow(c,0,0,16,color);oval(c,0,0,6,3,cream);
    }else{
      c.fillStyle='#542710';c.fillRect(-23,-1.7,21,3.4);c.fillStyle=gold;c.fillRect(-22,-1,19,1.3);
      poly(c,cream,4,0,-6,-3,-6,3);poly(c,color,-18,0,-27,-4,-25,0,-27,4);
    }
  }
  function flare(c,p,r,color){
    const t=1-(1-clip(p*1.8))**3;
    c.globalAlpha=.36*(1-p);
    glow(c,0,0,r*t+1,color);
    c.globalAlpha=(1-p)**1.8;
    ring(c,0,0,r*t,r*t,color,8*(1-p)+1);
    ring(c,0,0,r*t+3,r*t+3,cream,1.8);
    ring(c,0,0,r*t*.86,r*t*.86,color,2);
  }
  function storm(c,p,fire){
    const color=fire?'#ff6021':'#70edff';
    flare(c,p,155,color);
    // Fractures radiate outward, followed by two ranks of faceted ice or flame.
    c.globalAlpha=.7*(1-p);
    for(let i=0;i<12;i++){
      const a=i*TAU/12, d=142*clip(p*4),x=d*cos(a),y=d*sin(a);
      poly(c,color,x*.14,y*.14,x*.62-6,y*.5-4,x,y,x*.59-5,y*.47-4);
    }
    for(let i=0;i<18;i++){
      const a=TAU*(i%9)/9+(i>=9?.38:0), r=(i>=9?46:109)+sin(i*4.1)*13;
      const t=clip((p-r*.0013-.045*cos(i)) * 1.45);
      if(t<=0||t>=1)continue;
      const rise=1-(1-clip(t*4))**3;
      const x=cos(a)*r,y=sin(a)*r*.85;
      const w=(9+cos(i*4)*4)*rise, h=(56+17*sin(i*2.3))*rise*(1-.5*t*t);
      const dx=cos(a)*h*.46+(fire?sin(14*t+i)*9:0),dy=sin(a)*h*.33-h;
      c.globalAlpha=Math.min(1,rise,.9*(1-t)*2);
      glow(c,x,y-8,w*2.8,color);
      if(fire){
        c.fillStyle='#ff5310';c.beginPath();c.moveTo(x,y+3);
        c.bezierCurveTo(x-w*2.3,y-9,x+w*.2,y-h*.4,x-w*.7,y-h*.64);
        c.quadraticCurveTo(x,y-h*.57,x,y-h*.36);
        c.quadraticCurveTo(x+w*.4,y-h*.52,x+dx,y+dy);
        c.bezierCurveTo(x+w*1.8,y-h*.45,x+w*1.2,y-3,x,y+3);c.fill();
        c.fillStyle='#ffe976';c.beginPath();c.moveTo(x-w*.62,y);
        c.quadraticCurveTo(x-w*.3,y-h*.15,x+dx*.38,y+dy*.58);
        c.quadraticCurveTo(x+w*1.3,y-h*.05,x,y);c.fill();star(c,x,y-6,6);
      }else{
        poly(c,'#1589e6',x-w,y,x+dx,y+dy,x+w,y-5,x,y+3);
        poly(c,'#75efff',x-w,y,x+dx,y+dy,x,y+3);
        poly(c,'#edffff',x-w*.6,y-5,x+dx,y+dy,x-w*.6,y-h*.36);
        poly(c,'#c2fbff',x-w,y,x-1,y-7,x+w,y-5,x,y+3);
      }
      star(c,x+dx,y+dy,4+4*cos(i*5+t*11));
    }
    c.globalAlpha=1;
    burst(c,p,31,163,color,2,-26);
  }
  function blessing(c,p,color,kind,seed){
    const big=kind==='level', wasBuilt=kind==='build';
    const size=big?39:wasBuilt?62:26;
    c.globalAlpha=(1-p)*.88;
    ring(c,0,0,size+12*p,size*.48+5*p,color,3);
    glow(c,0,-22,size*1.3,color);
    const n=big?14:wasBuilt?12:6;
    for(let i=0;i<n;i++){
      const f=clip((p-.17*sin(i)**2)*1.2);
      if(!f)continue;
      const a=seed+2.4*i+f*1.5,x=cos(a)*size,y=sin(a)*size*.5-f*(big?119:87);
      const scale=sin(f*Math.PI);
      c.globalAlpha=scale;
      if(kind==='spark' && i%2===0){
        c.fillStyle=mint;c.fillRect(x-6,y-2,12,4);c.fillRect(x-2,y-6,4,12);
        c.fillStyle='#e7ffef';c.fillRect(x-5,y-1,10,2);c.fillRect(x-1,y-5,2,10);
      }else {
        if(big)poly(c,'#ffdc7355',x-2,y,x+2,y,x,0);
        star(c,x,y,(big?13:8)*scale,i%2?color:cream);
      }
    }
  }
  function crumble(c,p,s){
    c.globalAlpha=clip(1-3*p);
    glow(c,0,-45,97,'#ffb329');
    c.globalAlpha=1;burst(c,p,21,96,'#ff8c3d',s,-56);
    for(let i=0;i<12;i++){
      const a=s+i*2.4,r=22+57*p;
      const x=cos(a)*r,y=-14+sin(a)*r*.5-p*(35+31*cos(i));
      const t=clip(p*1.23-i*.02);
      c.globalAlpha=.62*sin(t*Math.PI);
      const sz=(.56+t)*(19+7*sin(i*3.6));
      oval(c,x,y,sz,sz*.87,i%2?'#786456':'#c69967');
      c.globalAlpha*=.8;oval(c,x+3,y-5,sz*.9,sz*.6,'#d1b28b');
    }
  }

  class Magic{
    constructor(){this.list=[];this.delay=new Map();}
    push(e){
      let duration=life[e.type];
      if(!duration)return;
      let time=0;
      if(e.type==='arrow'||e.type==='bolt'){
        duration=Math.min(.24,Math.max(.1,Math.hypot(e.tx-e.x,e.ty-e.y)/950));
        this.delay.set(e.targetId,duration*.82);
      }else if(e.type==='hit'){
        time=-(this.delay.get(e.id)||0);
        this.delay.delete(e.id);
      }
      if(this.list.length>=170){
        if(e.type==='hit'||e.type==='swing'||e.type==='spark')return;
        this.list.shift();
      }
      this.list.push({e,time,duration,seed:Math.random()*TAU});
    }
    step(dt){
      this.delay.clear();
      let n=0;
      for(const a of this.list){
        a.time+=dt;
        if(a.time<a.duration)this.list[n++]=a;
      }
      this.list.length=n;
    }
    draw(c){
      for(const a of this.list){
        if(a.time<0)continue;
        const {e,time,duration,seed}=a,p=time/duration,color=tint(e.team);
        c.save();c.translate(e.x,e.y);
        switch(e.type){
          case 'arrow':case 'bolt':shot(c,e,p,color,e.type==='bolt');break;
          case 'swing':slash(c,e,p,color);break;
          case 'hit':
            c.translate(sin(seed)*10,-25+cos(seed)*8);
            c.globalAlpha=1-p;star(c,0,0,19*(1-p));
            burst(c,p,7,34,gold,seed);break;
          case 'death':
            c.globalAlpha=1-p;glow(c,0,-23,32*(1-p)+1,color);
            burst(c,p,11,39,color,seed,-27);break;
          case 'collapse':crumble(c,p,seed);break;
          case 'frost':storm(c,p,e.team===1);break;
          case 'heal':flare(c,p,185,mint);break;
          case 'spark':blessing(c,p,mint,e.type,seed);break;
          case 'spawn':blessing(c,p,color,e.type,seed);break;
          case 'level':case 'build':blessing(c,p,gold,e.type,seed);break;
        }
        c.restore();
      }
    }
    shrine(c,s,seconds){
      if(!s)return;
      const t=seconds||0,color=tint(s.team),pulse=sin(t*2.5);
      c.save();c.translate(s.x,s.y);
      c.save();
      c.setLineDash([3,14]);
      ring(c,0,0,s.r,s.r,s.progress?'#fff3ab91':'#ffffd85e',2);
      c.restore();
      oval(c,6,6,56,27,'#17142555');
      oval(c,4,3,48,25,'#17142573');
      const post=(x,y)=>{
        c.save();c.translate(x,y);
        poly(c,'#443635',-9,0,-7,-8,-5,-19,0,-23,6,-20,10,-2,3,3);
        poly(c,'#856a4e',-9,-2,-5,-21,4,-19,2,2);
        poly(c,'#c29e6b',-9,-4,-5,-21,-1,-19,-4,-2);
        poly(c,'#513e38',-7,-15,-7,-19,-1,-24,7,-21,7,-16,0,-12);
        poly(c,'#eeb250',-7,-19,-1,-24,7,-21,0,-15);
        poly(c,'#fff1af',-7,-19,-1,-24,2,-23,-4,-18);
        poly(c,color,-3,-20,0,-24,4,-21,0,-18);
        poly(c,'#49372f',-5,-11,-2,-13,1,-10,-3,-6);
        poly(c,color,-4,-11,-2,-12,0,-10,-3,-8);
        c.restore();
      };
      post(-30,-22);post(30,-22);
      const base=c.createLinearGradient(-35,-5,32,3);
      base.addColorStop(0,'#817468');base.addColorStop(.55,'#423c43');base.addColorStop(1,'#292734');
      oval(c,0,0,43,23,'#211f24');oval(c,0,-2,42,23,base);
      oval(c,0,-8,43,22,'#dcc194');oval(c,0,-8,41,21,'#6a6363');
      for(let i=0;i<10;i++){
        let a=i*TAU/10;
        ring(c,0,-8,37,18,i%2?'#aaa398':'#ccc5a3',5,a+.03,a+.59);
      }
      oval(c,0,-11,32,16,'#302938');
      for(let i=0;i<36;i++){
        const a=i*2.4, r=37+sin(i*5.4)*3;
        poly(c,i%2?'#3e2d257e':'#fffabc85',r*cos(a)-1,r*.5*sin(a)-8,r*cos(a)+2,r*.5*sin(a)-9,r*cos(a),r*.5*sin(a)-7);
      }
      ring(c,0,-12,31,15,'#f9ca69',2);
      ring(c,0,-12,23,11,color,1.5);
      for(let i=0;i<8;i++){
        const a=t*.24+i*TAU/8,x=cos(a)*27,y=sin(a)*13-12;
        poly(c,color,x-3,y,x,y-2,x+3,y,x,y+2);
      }
      post(-34,11);post(34,11);
      if(s.progress>0){
        ring(c,0,-6,49,27,'#201a2cc7',6);
        ring(c,0,-6,49,27,tint(s.claim),4,-TAU/4,-TAU/4+TAU*clip(s.progress));
      }
      glow(c,0,-36,42+pulse*4,color);
      const y=-45+4*pulse,dx=sin(t*1.5)*5;
      poly(c,'#3f2748',0,y-27,16,y-4,0,y+24,-16,y-4);
      poly(c,color,0,y-25,15,y-4,0,y+22,-15,y-4);
      poly(c,'#efffff',0,y-25,dx,y,-15,y-4);
      poly(c,'#ffffff87',0,y-25,15,y-4,dx,y);
      poly(c,'#21134b8a',15,y-4,0,y+22,dx,y);
      poly(c,'#ffffffa8',-9,y-13,4,y-16,-12,y-6);
      poly(c,'#fff',-14,y-4,dx,y,-4,y+1);
      star(c,-6,y-8,5+pulse*3);
      for(let i=0;i<5;i++){
        const f=(t*.42+i*.4)%1;
        star(c,22*cos(i*2.4+t),-15-59*f,4*sin(f*TAU*.5),color);
      }
      c.restore();
    }
  }
  window.Magic=Magic;
})();
