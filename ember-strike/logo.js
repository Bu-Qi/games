/* Hand-lettered title on a pixel grid. */
(()=>{
const c=document.querySelector('#logo').getContext('2d'), W=218, H=58, map=new Set();
let offset=21;
function box(x,y,w,h){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)map.add((j+3)*W+offset+i+Math.floor((36-j)/4))}
function stroke(x,y,u,v,w=5,h=w){let n=Math.max(Math.abs(u-x),Math.abs(v-y));for(let i=0;i<=n;i++)box(Math.round(x+(u-x)*i/n),Math.round(y+(v-y)*i/n),w,h)}
// 赤
box(15,0,7,13);box(3,4,32,5);box(0,12,38,5);
stroke(11,16,10,25,6,3);stroke(10,25,6,33,6,3);box(20,16,6,19);box(16,31,9,5);
stroke(4,20,0,28,5,3);stroke(29,20,33,29,5,3);
// 焰
offset+=43;
box(6,0,5,21);box(0,7,4,12);stroke(13,6,12,12,3,4);stroke(6,20,1,32,5,4);stroke(9,20,12,27,4,4);
stroke(22,0,16,8,6,4);box(22,3,14,4);stroke(31,6,28,10,5,3);
box(17,15,5,21);stroke(18,14,24,12,3,4);box(29,13,9,4);box(33,14,5,22);box(20,21,6,4);box(29,21,6,4);box(20,30,15,5);
// 突
offset+=43;
box(15,0,7,5);box(1,4,36,5);box(1,8,5,5);box(32,8,5,5);stroke(11,9,5,15,6,3);stroke(21,9,27,15,6,3);
box(16,15,6,7);box(0,20,38,5);stroke(15,24,2,33,8,3);stroke(20,24,31,33,7,3);box(29,18,5,3);
// 击
offset+=43;
box(16,0,7,34);box(3,4,33,5);box(0,13,39,5);box(2,21,6,15);box(31,21,6,15);box(6,30,27,5);
const ink='#080e24';
function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function outline(rad,dx,dy,col){c.fillStyle=col;for(let i of map)c.fillRect(i%W+dx-rad,Math.floor(i/W)+dy-rad,rad*2+1,rad*2+1)}
function band(x,y,n,s){r(x,y,n,3,ink);r(x+2*s,y+1,n,1,'#ff7e14')}
for(let n=0;n<3;n++){band(7+n*4,16+5*n,26,1);band(181-n*4,16+5*n,23,-1)}
outline(2,-2,4,ink);outline(2,0,0,ink);outline(1,-2,3,'#981b1a');outline(1,-1,2,'#ea3916');outline(1,0,0,ink);
for(let i of map){
 const y=Math.floor(i/W),x=i%W;
 let color=y<9?'#ffffec':y<15?'#fff9b7':y<20?'#ffed71':y<22?'#fffbb0':y<27?'#ffbd20':y<31?'#ff9e19':y<35?'#ff8010':'#ff5808';
 if(!map.has(i+W)||!map.has(i+1))color=y<20?'#ffa411':'#ea4713';
 if(!map.has(i-W)||!map.has(i-1))color=y<22?'#ffffff':'#ffe657';
 r(x,y,1,1,color)
}
const chars={E:[31,16,16,30,16,16,31],M:[17,27,31,21,17,17,17],B:[30,17,17,30,17,17,30],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],I:[31,4,4,4,4,4,31],K:[17,18,20,24,20,18,17]};
const pix=[];
let x0=60;
for(let l of "EMBER STRIKE"){
 if(l===' '){x0+=4;continue}
 chars[l].forEach((n,j)=>{for(let k=0;k<5;k++)if(n&(16>>k))pix.push([x0+k+((7-j)>>2),j+47])});x0+=8;
}
for(let [x,y] of pix)r(x-1,y-1,4,5,ink);
for(let [x,y] of pix)r(x,y,2,1,y>51?'#76d5ff':'#fff');
for(let side of [0,1]){
 let x=side?158:48;
 for(let j=0;j<3;j++){let w=29-j*5,k=side?x+11:x-w-2;r(k-1,46+j*3,w+2,4,ink);r(k,47+j*3,w,2,j==0?'#fff489':j==1?'#ffbd0e':'#ff5a0c')}
 let star=[8,8,62,127,62,28,54,34];
 for(let a of [1,0])star.forEach((n,j)=>{for(let k=0;k<7;k++)if(n&(64>>k))r(x+k-a,46+j-a,1+2*a,1+2*a,a?ink:'#ffe430')})
}
const b=document.getElementById('breeze');
for(let i=0;i<42;i++){let spark=document.createElement('i');spark.style.cssText='left:'+(Math.random()*105+4)+'%;top:'+(Math.random()*94+25)+'%;--s:'+(Math.random()*.25+.1)+'vw;--d:-'+(Math.random()*10)+'s;--t:'+(2+Math.random()*5)+'s';b.append(spark)}
})();
