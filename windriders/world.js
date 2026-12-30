// The frontier, built without network assets. All distances are in metres.
import * as T from './three.js';
const PI=Math.PI, TAU=PI*2, {sin,cos,sqrt,abs,min,max,floor}=Math;
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})}
function texture(g,repeat=false){const m=new T.CanvasTexture(g.canvas);m.colorSpace=T.SRGBColorSpace;if(repeat)m.wrapS=m.wrapT=T.RepeatWrapping;return m}
function tint(a,b,t){return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')}
function rgb(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function dot(g,x,y,w,h,c,a=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()}
function poly(g,c,...p){g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()}
function smooth(a){return a*a*(3-2*a)}
const sat=x=>min(1,max(x,0));
function noise(seed){
 const table=Float32Array.from({length:65536},()=>seed()-.5);
 return (x,y)=>{let i=floor(x),j=floor(y),u=smooth(x-i),v=smooth(y-j),l=i&255,r=(i+1)&255,d=(j&255)<<8,e=((j+1)&255)<<8;return ((1-u)*table[d+l]+u*table[d+r])*(1-v)+((1-u)*table[e+l]+u*table[e+r])*v}
}
export function makeWorld(scene,stage=0){
 const S=stage%3, P=(a,b,c)=>[a,b,c][S];
 let state=6371+S;
 const R=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296), range=(a,b)=>a+(b-a)*R(),pick=t=>t[floor(R()*t.length)],N=noise(R);
 const group=new T.Group();group.name='frontier';scene.add(group);
 const haze=P('#f9e3ba','#d3e5e6','#ffb67e');
 scene.fog=new T.FogExp2(haze,P(.0071,.0097,.0077));
 const top=P('#4e94b6','#5c86a0','#674e76');
 scene.background=new T.Color(top);
 const make=(geo,options)=>{let obj=new T.Mesh(geo,new T.MeshBasicMaterial({toneMapped:false,...options}));group.add(obj);return obj};
 const geometry=(pos,col,uv,idx)=>{
   let g=new T.BufferGeometry();
   for(const [k,a,s] of [['position',pos,3],['color',col,3],['uv',uv,2]])if(a)g.setAttribute(k,new T.Float32BufferAttribute(a,s));
   if(idx)g.setIndex(idx);return g
 };
 // A wide painted panorama. Render at infinity to keep the silhouette still on a charge.
 function horizon(){
   const w=4096,h=768,hor=646,g=canvas(w,h),gr=g.createLinearGradient(0,0,0,hor);
   gr.addColorStop(0,top);gr.addColorStop(.68,P('#7cbdce','#9dbfcf','#ed8a67'));gr.addColorStop(1,haze);g.fillStyle=gr;g.fillRect(0,0,w,h);
   let light=P('#fff9e6','#eff4fa','#ffd296'),sx=w*.397,sy=P(407,424,478);
   function glow(r,col,amount){let glow=g.createRadialGradient(sx,sy,0,sx,sy,r);glow.addColorStop(0,col);glow.addColorStop(1,col+'00');g.globalAlpha=amount;g.fillStyle=glow;g.fillRect(sx-r,sy-r,r*2,r*2);g.globalAlpha=1}
   glow(525,'#fff4ca',.54);
   for(let k=0;k<100;k++){
     let x=R()*w,y=range(-10,477),span=range(70,400),hh=span*range(.04,.18);
     for(let off of [-w,0,w])if(x+off+span>0&&x+off-span<w){
       let ox=x+off;
       g.globalAlpha=.28;
       for(let l=0;l<8;l++){
         let dx=range(-.48,.48),cx=ox+span*dx,cy=y-hh*(1-abs(dx)*2)*R();
         for(let a=0;a<9;a++){
          g.globalAlpha=range(.08,.28);
          dot(g,cx+range(-.13,.13)*span,cy+range(-.18,.22)*hh,span*range(.04,.21),hh*range(.04,.33),light,-.08);
         }
       }
       for(let l=0;l<18;l++){g.globalAlpha=.35*R();dot(g,ox+range(-.35,.35)*span,y+range(-.1,.2)*hh,range(.15,.6)*span,range(.4,3),light,-.025)}
       g.globalAlpha=1;
     }
   }
   glow(170,'#ffefbe',.75);glow(78,'#fffbd7',.9);dot(g,sx,sy,S===2?32:21,S===2?32:21,'#ffffef');
   let mountains=g.getImageData(0,0,w,h),buf=mountains.data;
   for(let l=0;l<4;l++){
      let rock=rgb([P('#9bacb8','#7c96a2','#b36576'),P('#708493','#5f829a','#864767'),P('#476278','#436677','#65445d'),P('#3f524b','#234347','#4b3945')][l]);
      let frost=rgb(light),base=[529,563,586,615][l],points=[],mist=rgb(haze);
      for(let x=0;x<w;x++){
        let v=0;
        for(let i=0;i<8;i++){
          let f=(9+l*3)*(1<<i),a=x*TAU/w;
          v+=N(f*cos(a)/TAU+45*l,f*sin(a)/TAU+8)*Math.pow(.55,i)
        }
        let y=base+v*[122,94,66,52][l];
        if(l<2)y-=max(0,1-abs(x-(l?1800:2240))/(l?125:130))*(l?48:74);
        points.push(y);
      }
      for(let x=0;x<w;x++){
        const top=points[x];
        for(let y=floor(top);y<=hor+10;y++){
          let gap=y-top,z=gap*.31,shift=floor(z*(.31+sin(x*.04))+.5),left=(x-shift+w)%w;
          let rnd=N(x*.087-y*.057,y*.116),crags=N(x*.045+y*.036,y*.023)+rnd*.44;
          let slope=sat(.43+(points[(left+11)%w]-points[(left+w-7)%w])*.072+crags);
          let snow=l===0?sat((501-y)*.107+crags*2+N(x*.17,y*.15)*.9)*(.55+.4*(1-slope)):0;
          let fog=.05+.93*smooth(sat((y-base+53)/(hor-base+72)));
          let bright=(1-slope)*(.22+.2*rnd)-.072*slope;
          let i=(w*y+x)*4;
          for(let k=0;k<3;k++){
            let lit=rock[k]+(frost[k]-rock[k])*bright+crags*8;
            let out=(lit*(1-snow)+snow*frost[k])*(1-fog)+mist[k]*fog;
            buf[i+k]=gap<0?-gap*buf[i+k]+(1+gap)*out:out;
          }
        }
      }
   }
   // Ease cloud and ridge detail into a continuous wrap at the rear of the camp.
   for(let y=0;y<h;y++)for(let x=0;x<85;x++){
     let v=.5*smooth(1-x/85),i=4*(w*y+x),j=4*(w*y+w-1-x);
     for(let k=0;k<3;k++){let d=(buf[j+k]-buf[i+k])*v;buf[i+k]+=d;buf[j+k]-=d}
   }
   g.putImageData(mountains,0,0);glow(117,'#ffe4b2',.37);
   let p=[],u=[],i=[];
   for(let j=0;j<=128;j++){
     let a=TAU*(j/128-.5),x=sin(a),z=-cos(a);
     p.push(x,-.187,z,x,.991,z,x,8,z);u.push(j/128,0,j/128,1,j/128,1);
     let s=3*j;if(j<128)i.push(s,s+1,s+3,s+3,s+1,s+4,s+1,s+2,s+4,s+4,s+2,s+5);
   }
   let obj=make(geometry(p,null,u,i),{map:texture(g),fog:false,side:T.DoubleSide,depthWrite:false,depthTest:false});obj.frustumCulled=false;obj.renderOrder=-999;return obj;
 }
 const sky=horizon();
 // Broad-scale field pigment and meandering tracks under a fine tiling grain.
 const road=z=>sin((z+63)*.1)*2.65 + sin((z+63)*.22)*.79;
 function field(x,z){return abs(x-road(z)+N(x*.42,z*.42)*.79+N(x*1.12,z*1.12)*.5)}
 const W=1024,L=156,G=canvas(W,W),grass=[P('#887134','#395847','#773b31'),P('#ecd171','#a8c676','#e5a04d')],dirt=[P('#a57247','#726343','#884730'),P('#f1d296','#d3b689','#f3ad74')];
 {
   const im=G.createImageData(W,W),d=im.data,[g0,g1,r0,r1]=grass.concat(dirt).map(rgb);
   for(let j=0,n=0;j<W;j++)for(let i=0;i<W;i++){
     let x=(i/W-.5)*L,z=(j/W-.5)*L;
     let a=field(x,z),k=N(x*.085,z*.092),m=N(x*.43,z*.41),n2=N(x*2,z*2),n3=R()-.5;
     let grassMix=smooth(sat((a-1.7)*.7+N(x*.7,z*.8)*.6+N(x*.14,z*.12)*.54+n3*.31));
     let roadVal=sat(.61+k*.35+m*.18+n2*.21+n3*.12-.31*sat(1-abs(a-1)*2.5)-.14*sat(1-a));
     let grassVal=sat(.47+k*.57+m*.39+n2*.19+n3*.21);
     let light=1-.19*sat((x*x+z*z-2400)/950);
     for(let ch=0;ch<3;ch++){let a=g0[ch]+(g1[ch]-g0[ch])*grassVal,b=r0[ch]+(r1[ch]-r0[ch])*roadVal;d[n++]=(a*grassMix+(1-grassMix)*b)*light}d[n++]=255;
   }
   G.putImageData(im,0,0);
 }
 G.translate(W/2,W/2);G.scale(W/L,W/L);
 const shade=(x,z,size,width=.62,alpha=.43)=>{
   G.save();G.translate(x,z);G.rotate(.7);G.scale(size,width*size);
   const v=G.createRadialGradient(0,0,.08,0,0,1);v.addColorStop(0,'#211424');v.addColorStop(.52,'#231621a0');v.addColorStop(1,'#23142500');
   G.globalAlpha=alpha;dot(G,0,0,1,1,v);G.restore()
 };
 function ground(){
   const grain=canvas(512,512);grain.fillStyle='#a4a4a4';grain.fillRect(0,0,512,512);
   for(let k=0;k<13200;k++){let x=R()*512,y=R()*512,s=range(.5,2.36);grain.globalAlpha=range(.06,.37);dot(grain,x,y,s,s*range(.2,.78),R()<.5?'#211f23':'#ffffff',R()*PI)}
   let grainMap=texture(grain,true),m=make(new T.PlaneGeometry(L,L).rotateX(-PI*.5),{map:texture(G)});
   m.material.map.anisotropy=4;grainMap.anisotropy=4;
   m.material.addEventListener("dispose",()=>grainMap.dispose());
   m.material.onBeforeCompile=shader=>{shader.uniforms.dust={value:grainMap};shader.fragmentShader='uniform sampler2D dust;\n'+shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb*=texture2D(dust,vMapUv*31.).rgb*1.68+.4;')};
 }
 let p=[],c=[],idx=[];
 const V=(x,y,z,col)=>{p.push(x,y,z);c.push(col.r,col.g,col.b);return p.length/3-1};
 const triangle=(a,b,d)=>idx.push(a,b,d), quad=(a,b,d,e)=>idx.push(a,b,d,a,d,e);
 function flush(){
   const mesh=make(geometry(p,c,null,idx),{vertexColors:true,side:T.DoubleSide});
   p=[];c=[];idx=[];return mesh
 }
 const C=h=>new T.Color(h);
 // Tapered rectangular shells, painted with a consistent directional source.
 function block(x,y,z,w,h,d,clr,dx=0,dz=0){
   let a=C(clr),cr=[.9,.63,.56,1.02,1.25],k=[[-1,-1],[1,-1],[1,1],[-1,1]];
   const vert=(i,t,col)=>V(x+(w*.5+t*dx)*k[i][0],y+h*t,z+(d*.5+t*dz)*k[i][1],col);
   for(let i=0;i<4;i++){let j=(i+1)%4,col=a.clone().multiplyScalar(cr[i]);quad(vert(i,0,col),vert(j,0,col),vert(j,1,col),vert(i,1,col))}
   let col=a.multiplyScalar(1.2);quad(...k.map((_,i)=>vert(i,1,col)));
 }
 const flags=[];
 function flag(x,y,z,size,team=0){
   block(x,y,z,.071*size,4.68*size,.071*size,'#55322b');block(x,y+4.68*size,z,.24*size,.43*size,.24*size,'#dca84a',-.12*size,-.12*size);flags.push({x,y:y+4.65*size,z,size,team});
 }
 // The gatehouse. Sweep the ridges up at both ends, with deep red rafters.
 function roof(x,y,z,w,d,h){
   for(const k of [-1,1]){
     const row=(i,l,col)=>{
       let s=i/6,side=abs(s),u=side**5;
       return V(x+s*w*(l===2?.62:l===1?.985:1),y+h*([0,.12,1][l]+u*(l===2?.12:.28)),z+k*d*(l===2?0:l===1?.91:1),col)
     };
     for(let i=-6;i<6;i++){
       let col=C(k>0?'#36404a':'#404d57').multiplyScalar(range(.8,1.2));
       quad(row(i,0,C('#ad793d')),row(i+1,0,C('#ad793d')),row(i+1,1,col),row(i,1,col));
       quad(row(i,1,col),row(i+1,1,col),row(i+1,2,col),row(i,2,col));
     }
     let col=C('#2b343d');triangle(row(k*6,0,col),row(k*6,2,col),V(x+k*w,y+h*.28,z-k*d,col));
     block(x+k*.62*w,y+h*1.05,z,.2,h*.23,.27,'#dcb773',-.1,-.13)
   }
   block(x,y+h,z,w*1.32,.14,.23,'#b18f5b');
 }
 function tower(x,z,width,y,tiers){
   for(let k=0;k<tiers;k++){
     let w=width*(1-k*.18),h=w*.26,d=w*.61;
     block(x,y,z,w+1.4,.32,d+1.1,'#583831');
     block(x,y+.32,z,w,h,d,P('#b24830','#426867','#9d362c'));
     for(let i=-2;i<=2;i++){
       block(x+w*.19*i,y+.52,z+d*.50,w*.133,h*.68,.06,'#211926');
       block(x+w*.19*i,y+.58,z+d*.50+.04,.08,h*.68,.05,'#774838')
     }
     block(x,y+h*.77+.33,z+d*.5,w,.14,.32,'#3b191a');
     for(let j=-4;j<=4;j++){
       block(x+w*j*.121,y+.21,z+d*.6,.093,h*.31,.083,'#783127');
       if(j%2===0){block(x+w*j*.12,y+h*.78+.3,z+d*.49,.09,h*.17,.11,'#e09541')}
     }
     block(x,y+h*.31+.21,z+d*.6,w+.33,.084,.087,'#ce7539');
     block(x,y+.25,z+d*.65,w+.51,.094,.31,'#332021');
     block(x,y+h+.19,z,w+1.02,.35,d+.5,'#5c2d25');
     roof(x,y+h+.35,z,w*.667,d*.75,w*.227);
     y+=h+.32+w*.12
   }
 }
 {
   let z=-63,stone=P('#a99379','#919186','#b97459');
   block(0,0,z,117,5.9,5.3,stone,-.5,-.4);
   block(0,5.9,z,117,.36,5.5,'#4f5053');
   for(let j=-32;j<=32;j++)block(j*1.78,6.21,z+2,1.14,.76,.83,stone);
   for(let j=-2;j<=2;j++){
     let x=j*25,w=j?9:15,h=j?7.2:8.5;
     block(x,0,z,w+.75,h,8.5,stone,-.52,-.54);
     block(x,h-.27,z,w+1.2,.52,8.8,'#454050');
     block(x,.04,z+4.25,w+.64,.58,.17,'#644d42');
     block(x,h-.93,z+3.8,w-.2,.72,.18,'#674937');
     for(let u=-3;u<=3;u++){
       for(let v=1;v<=8;v++)if((u!==0||v>6)&&R()>.39){
         let py=v*.72+.11,px=x+w*.118*(u+(v%2)*.5);
         block(px,py,z+4.28-py*.54/h,range(.57,1.38),.47,.18,R()>.45?'#857263':'#b69e87')
       }
     }
     tower(x,z,w*.92,h+.23,j?(S===1&&abs(j)===1?2:1):(S===2?3:2));
     for(let s of [-1,1]){flag(x+s*(w*.5+1.7),6.15,z,.87,1);block(x+s*(w*.5-1.32),1.7,z+4.1,.97,4,.22,'#8e2e21')}
   }
   block(0,0,z+4.21,6,4.8,.6,'#635144');block(0,0,z+4.52,4.77,4.3,.09,'#271e22');block(0,.03,z+4.61,4.1,3.82,.06,'#5e2d24');
   for(let j=-2;j<=2;j++)block(j*.79,.11,z+4.66,.053,3.69,.037,'#341d19');
   for(let j=0;j<3;j++)block(0,.34+1.54*j,z+4.69,4.19,.15,.044,'#271729');
   for(let s of [-1,1]){
     block(s*2.63,.09,z+4.55,.39,4.37,.35,'#702d25');
     block(s*2.63,.05,z+4.55,.62,.62,.53,'#674831');
     block(s*2.63,3.7,z+4.55,.61,.24,.42,'#b27d34');
   }
   block(0,5.25,z+4.45,3.4,1.01,.09,'#40272b');
   for(let j=-1;j<=1;j++)block(j*.87,5.4,z+4.54,.56,.54,.08,'#dfaa56');
   for(let x=-55;x<56;x+=4)shade(x+2,z+5,10,.85,.38);
   for(let i=0;i<24;i++){
     let a=i*TAU/24,x=sin(a)*51,z=cos(a)*51;
     if(i!==12){
       let size=range(.89,1.52);
       if(i){flag(x,0,z,size,z<0?1:0);shade(x+1.8,z+2.2,3.57,.056,.47);shade(x,z,.9)}
     }
   }
 }
 function rock(x,z,r,h){
   let b=C(pick(P(['#8d7664','#ae8b71','#836858'],['#5b6060','#7d8180','#727971'],['#ae6f4d','#92564a','#815055']))),last=[],ring=[];
   for(let j=0;j<3;j++){
     for(let k=0;k<6;k++){
       let a=k*TAU/6+.3*j,q=[1,.89,.46][j]*range(.83,1.16);
       let col=b.clone().multiplyScalar([.39,.74,1.26][j]*(1-.43*sin(a))*range(.85,1.24));
       ring.push(V(x+sin(a)*r*q,[0,.54,1][j]*h*range(.86,1.15),z+cos(a)*r*q*.77,col))
     }
     if(j)for(let i=0;i<6;i++)quad(last[i],last[(i+1)%6],ring[(i+1)%6],ring[i]);last=ring;ring=[]
   }
   quad(last[0],last[1],last[2],last[3]);quad(last[0],last[3],last[4],last[5]);shade(x+r*.37,z+r*.45,r*1.66,.77,.79)
 }
 for(let i=0;i<95;i++){
   let a=range(-2.34,2.34),r=range(57,74),size=range(1,6.8);
   if(!(r*cos(a)>49&&r*cos(a)<64&&abs(r*sin(a))<30))rock(r*sin(a),r*cos(a),size,size*range(.34,.86))
 }
 for(let k=0;k<108;k++){let a=R()*TAU,r=range(49.8,55);if(!(r*cos(a)<0&&abs(r*sin(a))<3.4)&&!(r*cos(a)>39&&abs(r*sin(a))<25)){let size=range(.24,2.5);r=max(r,50+size*1.2);rock(r*sin(a),r*cos(a),size,range(.12,1.6))}}
 // A low, irregular line of distant hills hides the far edge of the meadow.
 for(let i=0;i<96;i++){
   let at=(j,t)=>{let a=j*TAU/96,r=73+t*11,u=sin(a),v=cos(a);
     return V(r*u,-.34+t*(7+N(u*6,v*6)*8+N(u*13,v*13)*4),r*v,C(t?P('#928449','#576d50','#a4593e'):P('#71603a','#3e5142','#5c3131')))
   };
   quad(at(i,0),at(i,1),at(i+1,1),at(i+1,0))
 }
 // Headquarter tents and short sections of hitching rail to orient returning riders.
 function tent(x,z,s){
   const bands=['#684538','#c9ad7d','#ebd4a6','#8d3928','#f0dfb9','#c84b33','#f3d158'];
   let last=[];
   for(let j=0;j<7;j++){
     let r=[3.25,3.18,3.1,3.32,3.39,.44,.09][j]*s,y=[0,.35,2.21,2.4,2.7,4,4.7][j]*s,ring=[];
     for(let k=0;k<12;k++){
       let a=(k+.5)*TAU/12;
       ring.push(V(x+r*sin(a),y,z-r*cos(a),C(bands[j]).multiplyScalar(.76-.32*sin(a)-.14*cos(a)+(k%2?.1:0))))
     }
     if(j)for(let k=0;k<12;k++)quad(last[k],ring[k],ring[(k+1)%12],last[(k+1)%12]);
     last=ring
   }
   block(x,0,z-s*3.08,s*1.56,s*2.31,s*.21,'#87351f');
   block(x,0,z-s*3.23,s*1.18,s*2.07,s*.1,'#211829');
   for(let k of [-1,1])block(x+k*.69*s,.04,z-s*3.25,.092,s*2.29,.084,'#b88745');
   block(x,2.1*s,z-s*3.24,s*1.78,.12,.18,'#d6923f');
   shade(x+1,z+1,5.45*s,.66,.75)
 }
 for(let k=-2;k<=2;k++){
   let x=k*9,z=59-abs(k)*2.94;
   tent(x,z,k?.94:1.28);flag(x-3.9,0,z-2.4,k?1.1:1.42);
   if(k){
     for(let j=-1;j<=1;j++)block(x+j*2.3,0,z-4.8,.18,1.31,.18,'#523925');
     for(let j=0;j<2;j++)block(x,.53+j*.54,z-4.82,5.75,.124,.14,'#946342');
     shade(x,z-4.8,3,.21,.41)
   }
 }
 flush();
 // Paint four branching tree crowns into a local atlas.
 function forest(){
   const g=canvas(2048,512),leaf=P(['#d6581f','#ef9d23','#b5371b','#76822d'],['#417453','#8bab49','#abc466','#457671'],['#b03b27','#d77926','#832b2b','#585039']);
   function tree(kind){
     const bark=P('#4d3427','#3a3840','#43202a'),clumps=[];
     function limb(x,y,r,a,len,depth){
       let X=x+sin(a)*len,Y=y-cos(a)*len,xx=x+(X-x)*.61+range(-.12,.12)*len,yy=y+(Y-y)*.61;
       poly(g,bark,x-r,y,x+r,y,xx+r*.8,yy,X+r*.56,Y,X-r*.56,Y,xx-r*.77,yy);
       poly(g,'#a16d40',x-r,y,x-r*.66,y,xx-r*.67,yy,X-r*.55,Y,xx-r*.73,yy);
       if(!depth){clumps.push([X,Y]);return}
       limb(X,Y,r*.64,a*.63+range(-.34,.34),len*.76,depth-1);
       for(let k of [-1,1])limb(xx,yy,r*.44,a*.5+k*range(.45,1.18),len*.8,depth-1);
     }
     g.save();g.translate(512*kind,0);g.beginPath();g.rect(4,4,504,508);g.clip();
     limb(256,512,14,range(-.08,.08),126,4);
     const color=leaf[kind],pal=[tint(color,'#2c1e27',.62),tint(color,'#3d1732',.32),color,tint(color,'#fff8a2',.28),tint(color,'#ffffae',.58)];
     clumps.sort((a,b)=>b[1]-a[1]);
     for(let [x,y] of clumps){
       let size=range(24,57);
       for(let i=0;i<28;i++){
         let v=R()*TAU,q=R()*size,u=cos(v)*q,t=sin(v)*q*.78;
         dot(g,x+u,y+t,range(5,15),range(5,13),pal[t>0?0:1],v)
       }
     }
     for(let [x,y] of clumps){
       let size=range(18,46),hi=R()<.67;
       for(let i=0;i<75;i++){
         let v=R()*TAU,q=sqrt(R())*size,u=cos(v)*q,t=sin(v)*q*.72,w=range(2,10);
         let c=pal[max(0,min(4,floor(2.4-(u+t*2)/size+R()-(hi?0:1.3))))];
         dot(g,x+u,y+t,w,w*.73,c,v);
         dot(g,x+u*1.65,y+t*1.81,w*.34,w*.29,c,v)
       }
     }
     g.restore()
   }
   for(let k=0;k<4;k++)tree(k);
   const uv=[],offsets=[];
   for(let j=0;j<219;j++){
     let a=range(-2.56,2.56),d=j<120?range(59,80):range(51.5,62),x=sin(a)*d,z=cos(a)*d;
     if(j<10){x=(j%2?1:-1)*range(9,33);z=range(-57,-.5*sqrt(max(0,52*52-x*x))-25)}
     if(x*x+z*z<53*53||(z>46&&z<62&&abs(x)<29))continue;
     let w=range(5,12.5),h=w*range(.92,1.54),q=floor(R()*4),col=C('#ffffff').multiplyScalar(range(.67,1.18));
     {
       let dx=w*.5,dz=0;
       quad(V(x,-.11,z,col),V(x,-.11,z,col),V(x,h,z,col),V(x,h,z,col));
       offsets.push(-dx,dx,dx,-dx)
       uv.push(q*.25,0,(q+1)*.25,0,(q+1)*.25,1,q*.25,1)
     }
     shade(x+h*.26,z+h*.34,w*.79,.51,.77);shade(x,z,w*.26,.58,.72);
   }
   let treeGeo=geometry(p,c,uv,idx);treeGeo.setAttribute('span',new T.Float32BufferAttribute(offsets,1));
   let groves=make(treeGeo,{map:texture(g),vertexColors:true,alphaTest:.35,side:T.DoubleSide});p=[];c=[];idx=[];
   groves.material.onBeforeCompile=s=>{
     s.vertexShader='attribute float span;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvec2 ray=position.xz-cameraPosition.xz; transformed.xz+=normalize(vec2(-ray.y,ray.x))*span;')
   };
 }
 forest();
 function meadow(){
   let greens=P(['#c89c39','#dcae45','#bd8c2b','#e8c366','#abb146'],['#6d9b4c','#7ba357','#659854','#789744','#9faa58'],['#b0562d','#c16e32','#ce8945','#d89136','#e59739']).map(C),blooms=P(['#fff3bf','#f04918','#fdd236'],['#e8dcfe','#f7be65','#fffaec'],['#ffbe4a','#fceabd','#fb6531']).map(C);
   // Put each patch in a separate bounds-checked mesh. Only visible patches reach the GPU.
   let tiles=Array.from({length:16},()=>[[],[],[]]);
   for(let j=0;j<17500;j++){
     let x=range(-54,54),z=range(-54,54);if(x*x+z*z>55*55)continue;
     let edge=field(x,z);if(edge<2+R()*.8)continue;
     [p,c,idx]=tiles[floor((x+54)/27)+floor((z+54)/27)*4];
     let dense=sat(N(x*.32,z*.32)+.41);
     let count=2+Math.round(3.1*dense),s=range(.115,.39)*(.47+dense);
     let hi=pick(greens),lo=hi.clone().multiplyScalar(.38),lit=hi.clone().lerp(C('#ffffc1'),range(.08,.4));
     for(let k=0;k<count;k++){
       let t=R()*TAU,dx=sin(t),dz=cos(t),u=x+range(-.21,.21),v=z+range(-.21,.21),h=range(.44,1.17)*s;
       let w=h*range(.084,.24),bend=range(.1,.92);
       triangle(V(u+w*dx,-.018,v+w*dz,lo),V(u-w*dx,-.018,v-w*dz,lo),V(u+h*(dz*bend+.34),h,v-h*dx*bend,lit))
     }
     if(j%12===1&&dense>.3){
       let col=pick(blooms);
       for(let k=0;k<4;k++){
         let u=x+range(-.38,.38),v=z+range(-.3,.3),h=range(.2,.44),w=range(.029,.077);
         triangle(V(u-.019,0,v,lo),V(u+.019,0,v,lo),V(u+.064,h,v,hi));
         triangle(V(u+.064-w,h,v-w*.34,col),V(u+.064+w,h,v+w*.6,col),V(u+.064,h-w,v+w,col));
         triangle(V(u+.064-w*.9,h-w,v,col),V(u+.064+w*.8,h-w*.32,v-w,col),V(u+.064,h+w*.28,v+w,col));
       }
     }
   }
   for(let tile of tiles){[p,c,idx]=tile;if(idx.length)flush()}
   for(let i=0;i<2250;i++){
     let z=range(-55,53),x=road(z)+range(-2.7,2.7),r=range(.012,.083);
     let col=C(pick(dirt)).multiplyScalar(range(.61,1.11));
     triangle(V(x-r,.006,z,col),V(x+r,.006,z-r,col),V(x,.006+R()*r*.41,z+r,col))
   }
   flush()
 }
 meadow();ground();
 function pennants(){
   let uv=[],cloth=canvas(512,256);
   for(let k=0;k<2;k++){
     let g=cloth;g.save();g.translate(0,k*128);g.fillStyle=k?'#154558':'#a5261d';g.fillRect(0,0,512,128);
     let gold='#ffd88b';g.strokeStyle=gold;g.lineWidth=4;g.strokeRect(6,6,500,116);
     for(let j=0;j<4;j++){
       let x=44+128*j;poly(g,gold,x,64,x+35,29,x+74,64,x+35,99);
       poly(g,k?'#225565':'#be321f',x+15,64,x+36,44,x+57,64,x+36,84)
     }g.restore()
   }
   for(let f of flags){
     let n=p.length/3;
     for(let k=0;k<=12;k++){
       let q=k/12,shade=C('#ffffff').multiplyScalar(.82+.21*cos(q*TAU*1.4));
       for(let j=0;j<2;j++){V(f.x+q*f.size*3.1,f.y-f.size*j*.82,f.z,shade);uv.push(q,1-.5*f.team-.5*j)}
       if(k)quad(n+2*k-2,n+2*k-1,n+2*k+1,n+2*k)
     }
   }
   let obj=make(geometry(p,c,uv,idx),{map:texture(cloth),side:T.DoubleSide,vertexColors:true}),attr=obj.geometry.attributes.position;
   return t=>{
     let i=0;
     for(let f of flags){
       for(let k=0;k<=12;k++){
         let q=k/12,a=q*9.6-6.7*t+f.x,b=f.size*q;
         for(let j=0;j<2;j++)attr.setXYZ(i++,f.x+q*f.size*3.1,f.y-f.size*j*.82+b*(.2*sin(a+.21*j)-.18),f.z+b*(.44*cos(a)+.24*sin(a*2.1)))
       }
     }
     attr.needsUpdate=true
   }
 }
 const fly=pennants();
 const flock=make(geometry(Array(9*18).fill(0)),{color:0x483939,side:T.DoubleSide});flock.frustumCulled=false;
 const pos=flock.geometry.attributes.position;
 return (t,camera)=>{
   if(camera)sky.position.copy(camera.position);
   fly(t);
   for(let k=0;k<9;k++){
     let a=t*.022+k*.035-.38,x=sin(a)*87,z=-cos(a)*87,y=20+sin(k*2.5)*1.8+cos(a*3)*3,s=Math.pow(.93,k)*.81;
     for(let j=0;j<2;j++){
       let i=k*6+j*3;pos.setXYZ(i,x,y,z);pos.setXYZ(i+1,x-s*.28,y-.08,z+s*.2);
       pos.setXYZ(i+2,x+s*(j*2-1),y+s*(.31+.6*sin(5*t+k*1.62)),z+s*.21)
     }
   }
   pos.needsUpdate=true
 }
}
