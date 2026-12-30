/* Hand-pixelled scenery, cached once per zone. No textures or external assets. */
(() => {
  'use strict';
  const N=768, SKY=32, DEEP=158, sheets=[];
  const ink='#0b1121', black='#0a0e1b', moss=['#0a2332','#0f4344','#126554','#2b9252','#6cb940','#b5df47','#e8f77c'];
  const steel=[
    null,
    [ink,'#162339','#24394b','#375660','#56797a','#8cad93','#d7e9ae','#bf6525','#f4b634','#ffe58d'],
    [black,'#21182d','#352c40','#564357','#90616a','#c28469','#ffd68d','#b13e22','#fd8f25','#ffe170'],
    ['#090923','#18132d','#2a2146','#3a3561','#514979','#6d6995','#a9c2e1','#b71137','#ff491e','#ffb625']
  ];
  function build(zone) {
    let c,g,seed=32317*zone;
    const p=steel[zone], lava=zone===3, wild=zone===1;
    const rand=n=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296*n)|0;
    function surface(w,h,top=0) {
      c=document.createElement('canvas'); c.width=w; c.height=h;
      g=c.getContext('2d'); g.translate(0,top); g.imageSmoothingEnabled=false;
      return c;
    }
    function r(col,x,y,w=1,h=1) {
      if(w<=0||h<=0)return;
      g.fillStyle=col; g.fillRect(x|0,y|0,w|0,h|0);
    }
    function bolt(x,y) {
      r(p[0],x,y,3,3); r(p[4],x,y,2,2); r(p[6],x,y);
    }
    function line(col,x,y,a,b,width=1) {
      const len=Math.max(Math.abs(a-x),Math.abs(b-y),1);
      for(let i=0;i<=len;i++)r(col,Math.round(x+(a-x)*i/len),Math.round(y+(b-y)*i/len),width);
    }
    function stripes(x,y,w,h) {
      r(p[1],x,y,w,h);
      for(let j=0;j<h;j++)
        for(let i=0;i<w;i++) if(((i+j)&7)<4)r(j===0?p[9]:j===h-1?p[7]:p[8],x+i,y+j);
    }
    function pipe(x,y,w) {
      r(p[0],x,y,w,7); r(p[2],x,y+1,w,4);
      r(p[4],x,y+1,w,2); r(p[3],x,y+3,w,1);
      for(let i=x+6;i<x+w-5;i+=29) {
        r(p[0],i,y-1,5,9); r(p[3],i+1,y,3,6);
        r(p[5],i+1,y,3); r(p[4],i+1,y+2,3);
      }
    }
    function duct(x,y,w,h) {
      r(p[0],x,y,w,h); r(p[4],x+2,y+1,w-4,h-2);
      r(p[2],x+3,y+2,w-5,h-3); r(p[0],x+5,y+4,w-10,h-9);
      for(let a=x+6;a<x+w-7;a+=5) {
        r(p[3],a,y+5,3,h-11); r(p[2],a,y+5,2,h-11);
        r(p[4],a+2,y+6,1,h-14);
      }
      bolt(x+1,y+1);bolt(x+w-4,y+1);bolt(x+1,y+h-5);bolt(x+w-4,y+h-5);
    }
    function grass(x,w,d) {
      r(moss[0],x,0,w,d+3);r(moss[2],x,0,w,d+1);
      r(moss[3],x,0,w,d-1);r(moss[4],x,0,w,2);r(moss[5],x,0,w,1);
      for(let i=x;i<x+w;) {
        let k=2+rand(5), h=rand(5);
        r(moss[0],i,d+h-1,k,2);
        r(moss[1],i,d+h-2,k-1,2);
        r(moss[2],i+1,d-1,k-1,h);
        r(moss[3],i+1,1,k-2,Math.max(1,h));
        if(rand(2)) r(moss[4],i,1,k-2,1+rand(2));
        r(moss[5+rand(2)],i,0,1+rand(k-1));
        if(!rand(4)) {
          r(moss[3],i,-1,3);r(moss[4],i+1,-2,1,2);
          r(moss[5],i+3,-1);
        }
        i+=k;
      }
    }
    function vine(x,y,len) {
      for(let i=0;i<len;i++) {
        const a=x+Math.round(Math.sin(i*.35));
        r(moss[0],a+1,y+i,1,2);r(moss[2],a,y+i);
        if(i%4===1) {
          const f=i%8<4?1:-1;
          r(moss[0],a+f-1,y+i+1,3,2);
          r(moss[3],a+f-1,y+i,3,2);r(moss[4],a+f,y+i);
          r(moss[2],a+f*2,y+i+2);
        }
      }
    }
    function palm(x,y,size,dim) {
      const colors=dim?['#0b2d39','#12514b','#1d7351','#409553']:['#060e1b','#0a1624','#0b1e2c','#11303a'];
      for(let a=-4;a<5;a++) {
        const dx=(a*size*.26)|0, h=(size*(.8+rand(5)*.07-Math.abs(a)*.125))|0;
        for(let j=0;j<=h;j++) {
          const t=j/h,b=x+Math.round(dx*(.36*t+.64*t*t));
          const w=Math.round(Math.sin(Math.PI*t)*size*.135);
          r(colors[0],b-w-1,y-j,w*2+3);
          r(colors[1],b-w,y-j,w+1);
          r(colors[2],b+1,y-j,w);
          if(t>.32&&j%7!==0)r(colors[3],b+w,y-j,Math.min(2,w+1));
        }
      }
    }
    function fence(x,w,y,h) {
      const shade=wild?'#1a4145':lava?'#282041':'#5b3742', lite=wild?'#50786a':lava?'#494069':'#b5755d';
      r(shade,x,y-h,w,2); r(lite,x,y-h,w);
      r(shade,x,y-(h>>1),w);
      for(let i=0;i<w;i+=16) {r(shade,x+i,y-h-1,3,h+1); r(lite,x+i,y-h-1,1,h);}
      if(wild)for(let i=0;i<w-6;i+=6) {
        line(shade,x+i,y-h+2,x+i+6,y-4);
        line(shade,x+i,y-4,x+i+6,y-h+2);
      }
    }
    function crate(x,y,w) {
      const a=wild?'#1c403d':p[1],b=wild?'#375748':p[2],d=wild?'#57755a':p[3];
      r(a,x,y-w,w+3,w);r(d,x+1,y-w,w+1);
      r(b,x+1,y-w+2,w+1,w-3);r(a,x+3,y-w+3,w-3,w-6);
      r(b,x+4,y-w+4,w-4,w-7);
      line(a,x+3,y-3,x+w-1,y-w+3,2);
      line(a,x+4,y-w+3,x+w,y-3);
      r(d,x+1,y-w+1,1,w-1);r(d,x+w+1,y-w+1,1,w-1);
      r(d,x+w-5,y-w+4,4,2);
    }
    function rock(x,y,w,h) {
      const palettes=[
        ['#142235','#223141','#354655','#596367','#8a8b72'],
        ['#132035','#253144','#3a4853','#676960','#a99a71'],
        ['#101d30','#1a2b40','#2a4150','#415961','#6d8371']
      ], q=palettes[rand(3)];
      const a=3+rand(6),b=w-2-rand(4),d=rand(4),e=4+rand(4);
      for(let j=0;j<h;j++) {
        let left=x+Math.max(a-j*2,j-h+3,0)+(j>h/2?d:0);
        let right=x+Math.min(b+j,w-1,w-1-Math.max(0,j-h+e));
        r(q[0],left,y+j,right-left);
        if(j<h-2) {
          r(q[1],left,y+j,right-left-2);
          const edge=Math.min(right-left-3,Math.max(0,w-j*2-a+rand(3)));
          r(q[2],left,y+j,edge);
          if(j<2)r(q[3],left,y+j,edge-1);
          if(j>0&&j<=a*.5)r(q[3],left,y+j,2);
          if(j===0)r(q[4],left,y,Math.min(edge,rand(7)+2));
        }
      }
      if(w>19) {
        const n=x+a+rand(w-a-5);
        line(q[1],n,y+1,n-3,y+4);r(q[1],n-3,y+4,2,2);
        r(q[3],x+a,y+3,2);
        r(q[2],x+w-6,y+h-5,3);r(q[2],x+w-7,y+h-4,2);
      }
    }
    function island() {
      for(let y=5;y<DEEP;y+=14) {
        for(let x=-rand(21);x<N;) {
          const w=14+rand(25);
          rock(x,y,w,13+rand(2)); x+=w;
        }
      }
      for(let x of [64,321,578]) {
        r(p[0],x-4,14,74,43);r(p[2],x-1,16,69,36);
        pipe(x-8,41,78); pipe(x-4,20,75);
        duct(x+4,15,43,29);
        r(p[1],x+47,11,18,38);r(p[3],x+48,11,14,36);r(p[4],x+48,12,2,32);
        r(p[0],x+52,20,8,15);r(p[7],x+53,22,6,9);r(p[9],x+54,23,3,6);
        for(let i=0;i<3;i++)r(p[0],x+52,23+i*4,8);
        stripes(x+7,46,29,4);
      }
      for(let x=8;x<N-8;x+=28+rand(64)) {
        vine(x,4,12+rand(24));
        vine(x+5,4,6+rand(15));
      }
      r('#05182173',0,35,N,DEEP-35);
      r('#07182b88',0,50,N,DEEP-50);
      grass(0,N,5);
    }
    function girder(x,y,w,dir) {
      for(let i=0;i<w;i++) {
        const ox=dir===1?x+i:x+w-i;
        r(p[0],ox-1,y+i,13);
        r(p[2],ox+1,y+i,10);
        r(p[4],ox+2,y+i,2);
        r(p[3],ox+5,y+i,4);
      }
    }
    function bridge() {
      for(let x=0;x<N;x+=64) {
        r(p[1],x+3,16,58,DEEP); r(p[2],x+3,17,2,DEEP);
        for(let j=0;j<4;j++)r(p[0],x+10,21+j*4,44,2);
      }
      pipe(0,24,N);pipe(0,32,N);
      for(let x=0;x<N;x+=64) {
        girder(x,15,27,1);girder(x+27,15,27,-1);
        r(p[0],x-1,14,11,35); r(p[3],x+1,15,7,34);
        r(p[4],x+1,15,2,34);r(p[1],x+3,15,2,34);
        bolt(x+3,23);bolt(x+3,33);
        r(p[0],x,41,64,10);r(p[3],x,42,64,4);r(p[4],x,42,64);
        if(x%192===64) duct(x+6,18,47,27);
        bolt(x+30,42);bolt(x+52,42);
        for(let i=0;i<4;i++)r(p[2],x+4+i*16,51,3,DEEP-51);
      }
      r('#100c2580',0,45,N,DEEP-45);
    }
    function fortress() {
      for(let x=0;x<N;x+=64) {
        r(p[1],x+1,14,62,DEEP);
        for(let i=0;i<5;i++) {
          const b=x+4+i*8;
          r(p[2],b,16,7,55);r(p[0],b,20,6,34);
          r('#590f38',b+1,22,4,32);r(p[7],b+1,24,4,28);
          r(p[8],b+2,25,2,25);r(p[9],b+2,28,1,19);
        }
        for(let j=0;j<9;j++)r(p[1],x+3,20+j*4,40,2);
        for(let j=0;j<14;j++) {
          r(p[0],x,17+j,15-j);
          r(p[2],x,17+j,13-j);
          r(p[3],x,17+j,10-j);
          r(p[0],x+25+j,17+j,39-j);
          r(p[3],x+27+j,17+j,35-j);
          r(p[2],x+31+j,17+j,28-j);
        }
        r(p[0],x+39,20,23,41);r(p[3],x+41,19,20,36);
        r(p[4],x+41,20,1,36);r(p[2],x+44,20,16,36);
        r(p[0],x+45,22,14,18);r(p[1],x+46,23,12,15);
        for(let i=0;i<3;i++){
          r(p[7],x+47,26+4*i,10,2);
          r(p[8],x+48,26+4*i,8);r(p[9],x+49,26+4*i,3);
        }
        r(p[0],x,48,64,8);r(p[3],x,48,64);r(p[2],x,50,64,2);
        bolt(x+47,42);bolt(x+54,42);
        if(x%192===0)duct(x,19,40,29);
      }
      r('#090a2490',0,46,N,DEEP-46);
    }
    function deck(float) {
      const h=float?10:16;
      r(p[0],0,0,N,h);
      for(let x=0;x<N;x+=32) {
        r(p[3],x+1,0,31,h-2); r(p[4],x+1,0,30,3);
        r(p[6],x,0,31);r(p[5],x+2,1,28);
        r(p[1],x+1,3,31,1);
        r(p[2],x+2,5,28,h-7);
        if(x%96===0||float&&x%64===0)stripes(x+4,4,24,float?4:6);
        else {
          for(let j=0;j<5;j++) {
            let z=x+7+j*4;
            r(p[0],z,5,2,h-8);
            r(p[4],z+2,5,1,h-8);
          }
          bolt(x+2,5);bolt(x+27,5);
        }
        if(!float) {
          r(p[0],x,11,32);r(p[4],x,12,31);r(p[2],x,13,31,2);
        }
      }
    }
    const body=surface(N,SKY+DEEP,SKY);
    if(wild) {
      fence(89,81,1,12);fence(363,113,1,12);fence(620,64,1,12);
      crate(131,1,14);crate(431,1,13);crate(447,1,16);
      for(let x=21;x<N-24;x+=32+rand(47)) {
        palm(x,2,9+rand(10),true);palm(x+12,2,5+rand(6),true);
      }
    } else {
      for(let x=0;x<N;x+=192) {
        fence(x+2,115,1,11);
        if(x%384===0) {
          crate(x+20,1,13);crate(x+36,1,14);
        } else {
          r(p[1],x+118,-22,5,22);r(p[3],x+118,-22,2,22);
          r(p[0],x+116,-24,9,7);r(p[4],x+117,-23,7,5);
          r(p[8],x+118,-22,5,3); r(p[9],x+119,-22,2,2);
        }
      }
    }
    r(p[0],0,0,N,DEEP);
    if(wild)island();
    else {if(lava)fortress();else bridge();deck(false);}
    const shelf=surface(N,25,3);
    deck(true);
    if(wild) {
      grass(0,N,2);
      for(let x=5;x<N;x+=25+rand(27)) vine(x,4,5+rand(8));
    } else if(lava) {
      for(let x=0;x<N;x+=32) {
        r(p[0],x+9,10,14,2);r(p[7],x+10,10,12,2);r(p[8],x+11,10,10);r(p[9],x+13,10,6);
      }
    }
    const edge=surface(N,15);
    if(wild) {
      for(let x=9;x<N-15;x+=7+rand(17))palm(x,16,7+rand(9),false);
    } else {
      for(let x=0;x<N;x+=128) {
        r('#090b1c',x,11,128,4);r('#15142a',x,10,128);
        r('#100f22',x+6,7,50,8);r('#08091b',x+7,8,49,7);r('#201c34',x+6,6,50);
        for(let i=0;i<3;i++) {
          r('#090918',x+9+i*14,4,6,11);
          r('#141229',x+10+i*14,4,3,4);
        }
        for(let i=0;i<9;i++)r('#08091b',x+72+i,10-i,21,5+i);
        r('#17152c',x+82,1,17);r('#211b34',x+82,2,17);
        r('#17162a',x+88,6,13,2);
      }
    }
    const liquid=surface(N,36);
    const l=wild?['#082139','#0d4058','#087582','#0da2ac','#46dacf','#a9f7df']:zone===2?
      ['#22162d','#3b2439','#733749','#bf5a53','#f99a5b','#ffdf91']:
      ['#360b31','#760d31','#c22318','#fa4c0c','#ff9d17','#ffec6b'];
    r(l[0],0,0,N,36); r(l[1],0,0,N,13);r(l[2],0,0,N,7);r(l[3],0,0,N,3);
    for(let i=0;i<320;i++) {
      const y=rand(19);
      r(l[(y<3?3:y<8?2:1)+rand(3)-1],rand(N),y,2+rand(14),1+rand(2));
    }
    for(let i=0;i<N;i+=12)r(l[4+rand(2)],i,0,7+rand(6));
    return {body,shelf,edge,liquid};
  }
  window.drawTerrain=function(ctx,stage,cam,W,H,platforms,time) {
    const a=sheets[stage]||(sheets[stage]=build(stage));
    const k=Math.round(cam),p=steel[stage];
    function tile(img,x,y,w,offset) {
      let start=((offset%N)+N)%N;
      while(w>0) {
        const n=Math.min(w,N-start);
        ctx.drawImage(img,start,0,n,img.height,x,y,n,img.height);
        x+=n; w-=n; start=0;
      }
    }
    const water=249,phase=Math.floor(time*12);
    tile(a.liquid,0,water+Math.round(1+Math.sin(time*3)),W|0,k+phase);
    ctx.fillStyle=stage===1?'#a4f8e6':stage===2?'#ffc673':'#ffea56';
    for(let i=Math.floor(k/28);i<=(k+W+12)/28;i++){
      const x=i*28-k+Math.round(Math.cos(i+time*2)*6);
      ctx.fillRect(x,water+3+((i*7+Math.floor(phase/4))%8),3+(i&7),1);
    }
    for(let layer=0;layer<2;layer++)for(const floor of platforms){
      if(Boolean(floor.ground)!==(layer===0))continue;
      const x=Math.round(floor.x)-k, e=Math.round(floor.x+floor.w)-k, y=Math.round(floor.y);
      if(e<=0||x>=W)continue;
      const left=Math.max(0,x),w=Math.min(e,W|0)-left;
      if(layer===0&&y+DEEP<H){ctx.fillStyle=p[0];ctx.fillRect(left,y+DEEP-1,w,H-y-DEEP+1);}
      tile(layer?a.shelf:a.body,left,y-(layer?3:SKY),w,k+left);
      for(let i=0;i<2;i++) {
        const end=i?e-5:x;
        if(end< -5||end>=W||e-x<10)continue;
        let h=layer?10:stage===1?8:16;
        if(!layer){
          ctx.fillStyle=p[0];ctx.fillRect(i?e-2:x,y,2,H-y);
          ctx.fillStyle=p[2];ctx.fillRect(i?e-4:x+2,y,2,H-y);
        }
        ctx.fillStyle=p[0];ctx.fillRect(end,y,5,h);
        ctx.fillStyle=p[4];ctx.fillRect(end+1,y+1,3,h-3);
        ctx.fillStyle=stage===1?'#ecf582':p[9];ctx.fillRect(end,y,5,2);
        ctx.fillStyle=p[1];ctx.fillRect(end+2,y+4,1,2);
        if(!layer&&stage!==1) {
          ctx.fillStyle=p[8];ctx.fillRect(end+1,y+9,3,3);
        }
      }
    }
    tile(a.edge,0,H-15,W|0,Math.round(cam*1.27));
  };
})();
