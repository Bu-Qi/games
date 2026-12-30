const PrepArt=(()=>{
let seq=0;
const line='#80412e', ink='#68351f', white='#fffdf0', blush='#ff888b', gold='#ffbc4c',
  id=()=>'prep'+(++seq)+'_',
  url=n=>'url(#'+n+')',
  group=(s,t='',x='')=>'<g '+(t?'transform="'+t+'" ':'')+x+'>'+s+'</g>',
  paint=(f='none',s='none',w=2,x='')=>'fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" '+x,
  P=(d,...a)=>'<path d="'+d+'" '+paint(...a)+'/>',
  E=(x,y,r,b,...a)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+b+'" '+paint(...a)+'/>',
  C=(x,y,r,...a)=>E(x,y,r,r,...a),
  R=(x,y,w,h,r,...a)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" '+paint(...a)+'/>',
  grad=(n,colors,dir='v')=>{
   const kind=dir==='r'?'radialGradient':'linearGradient', attr=dir==='r'?'cx=".44" cy=".35" r=".7"':dir==='h'?'':'x2="0" y2="1"';
   return '<'+kind+' id="'+n+'" '+attr+'>'+colors.map((v,i)=>'<stop offset="'+(i/(colors.length-1))+'" stop-color="'+v+'"/>').join('')+'</'+kind+'>'
  },
  opa=(v,s)=>group(s,'','opacity="'+v+'"'),
  each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),
  tr=(x,y,r=0,s=1)=>'translate('+x+' '+y+') rotate('+r+') scale('+s+')',
  art=s=>group(s,'','stroke-linecap="round" stroke-linejoin="round"'),
  gleam=(x,y,r=1,c=white)=>group(P('M0 -8Q1 -1 6 0Q1 1 0 8Q-1 1 -6 0Q-1 -1 0 -8',c),tr(x,y,0,r)),
  heart=(x,y,r=1,c=white)=>group(P('M0 7C-4 4 -11 -1 -7 -6Q-4 -9 0 -5Q5 -10 8 -5C10 -1 5 4 0 7Z',c),tr(x,y,0,r)),
  unit=v=>Math.min(1,Math.max(0,v));
function ingredient(k){
 const n=id(),a=url(n+'a'),b=url(n+'b');
 let s=E(0,31,26,4,'#b470482e');
 if(k===0){
  s+=grad(n+'a',['#ffe1a4','#fff7dc','#fff5d2','#f6c478'],'h')+
  P('M-20 -25Q-24 -30 -22 -34L-18 -32L-14 -35L-10 -32L-5 -35L0 -32L5 -35L10 -32L15 -35L19 -32L23 -34L21 -24L18 -18Q31 -3 26 20L28 29Q8 36 -26 30L-24 22Q-29 2 -17 -17Z',a,line,3)+
  P('M-20 -26H21L18 -19H-18Z',blush,line,2)+
  P('M-23 21Q-4 25 25 20L26 27Q8 32 -25 28Z',blush)+
  P('M-14 -16L-18 -10M16 -15L19 -10M-23 21L-19 16M24 21L20 16','none','#cf8949',2)+
  E(1,3,15,15,'#ffcd70','#b86432')+
  group(P('M0 12V-6M0 6L-6 3M0 1L6 -3','none',line,1.7)+E(0,-7,2.7,4,white,line,1.3)+
    each(4,i=>group(E(0,0,2.4,4.3,white,line,1.2),tr(i%2?4:-4,Math.floor(i/2)*6+(i%2?-2:0),i%2?42:-42))),tr(0,3,20))+
  P('M-14 -23H5','none','#ffd6ca',2);
 }else if(k===1){
  s+=grad(n+'a',['#ffdd92','#ffae5c','#de7738'],'r')+grad(n+'b',['#fffbe3','#ffe5af','#f6b367'],'r');
  const egg=(f,x,y,r)=>group(P('M-19 4C-19 -9 -11 -28 0 -28C10 -28 19 -10 19 4C19 31 -19 31 -19 4Z',f,line,3)+P('M-12 -7Q-10 -14 -6 -16','none','#ffffeb',4)+C(-13,0,1.7,white)+opa(.48,C(10,5,1.4,'#d67835')+C(7,10,1,'#d67835')+C(14,0,1.2,'#d67835')),tr(x,y,r));
  s+=egg(a,-13,-2,-13)+egg(b,12,10,32);
 }else if(k===2){
  s+=grad(n+'a',['#a8dadd','#eafffb','#fffdf3','#a2cbd1'],'h')+
  P('M-12 -27V-17C-12 -9 -21 -10 -21 2V25Q-21 33 0 33T21 25V2C21 -10 12 -9 12 -17V-27Z',a,line,3)+
  P('M-12 -12Q0 -14 12 -12C14 -7 18 -6 18 3V24Q18 29 0 29T-18 24V3Q-18 -6 -12 -12',white,'#e8cda5',1.6)+
  P('M-20 2Q0 6 20 2V21Q0 26 -20 21Z','#79d9db','#995332',1.8)+
  P('M0 6C-17 23 17 23 0 6Z',white,'#589eab',1.6)+R(-15,-33,30,10,3,'#ff777c',line,2.8)+
  P('M-9 -30V-27M-3 -30V-27M3 -30V-27M9 -30V-27','none','#ffc6ac',2)+
  P('M-10 -17V-14Q-10 -12 -14 -8M-15 1V13','none','#ffffff',3);
 }else{
  s+=grad(n+'a',['#67c5bd','#b6f3d7','#89e4c9','#56b6b7'],'h')+R(-14,23,28,8,4,'#80cebd',line,2.6)+E(0,0,30,11,'#52b1ad',line,2.7);
  const cube=(x,y,r)=>group(P('M-10 -6L0 -11L10 -6V6L0 11L-10 6Z',white,line,2.3)+P('M0 -1L10 -6V6L0 11','#f9d8b4')+P('M-9 -6L0 -1L9 -6M0 -1V10','none','#d99861',1.4)+C(-6,0,1,'#efb776')+C(-3,4,1,'#efb776'),tr(x,y,r));
  s+=cube(2,-18,5)+cube(-16,-7,-18)+cube(15,-6,17)+cube(0,-2,-8)+
  P('M-30 0C-23 10 23 10 30 0Q27 28 0 28Q-27 28 -30 0Z',a,line,2.8)+
  P('M-30 0Q0 15 30 0','none',line,6)+P('M-30 0Q0 15 30 0','none','#baffde',3)+heart(0,17,.75)+gleam(-24,-24,.95,'#ffb425')+gleam(23,-24,.7,'#ffb425');
 }
 return art(s);
}
function bowl(mask=0,mix=0){
 mix=unit(mix);
 const n=id(),g=k=>url(n+k),rim='M55 155C55 218 99 299 200 299S345 218 345 155Z';
 let s=grad(n+'body',['#de546b','#ff8f9b','#ffbec0','#ff9ca5','#ff808c','#dc5564'],'h')+
 grad(n+'lip',['#ffb5ad','#fff5dc','#ffd5ca','#ffaba7'],'h')+
 grad(n+'wall',['#e48977','#ffd9b8','#fff0d6','#fff8e7'])+
 grad(n+'yolk',['#ffe34c','#ffb31a','#f77818'],'r')+grad(n+'mix',['#fff0a7','#ffdf75','#f4b444'],'r')+
 '<clipPath id="'+n+'inside">'+E(200,155,135,56,'#fff')+'</clipPath>'+
 E(200,302,151,18,'#a8573425')+E(200,302,93,11,'#a8573438')+
 R(137,277,126,31,14,'#e46774',line,4)+
 P('M143 296Q200 310 257 296','none','#ffb1ad',4)+
 P(rim,g('body'),line,4.3)+
 P('M61 182Q200 285 339 182Q278 254 200 254T61 182','#b33c4d',undefined,0,'opacity=".32"')+
 P('M80 227C133 294 272 294 323 221Q283 300 200 298Q121 299 80 227','#bd3d57',undefined,0,'opacity=".3"')+
 P('M87 221Q91 231 102 241M108 247L112 250','none','#ffd7c9',8)+P('M306 233Q312 227 315 220','none','#ffb6b5',5)+
 E(200,155,146,67,g('lip'),line,4.2)+E(200,155,135,56,g('wall'),'#b05a52',3);
 let fill='';
 if(mask&4) fill+=E(200,180,134,57,'#f0c591')+E(200,184,136,57,white)+
 each(6,i=>C(114+i*26,143+Math.sin(i*1.7)*6,2+i%4,'#fffef8','#f0d6ac',1.4));
 if(mask&2) fill+=P('M159 173Q147 144 188 146C202 123 226 138 245 140C287 138 322 168 271 184C252 204 170 205 159 173Z','#fff3be','#e4ad60',1.9)+E(236,166,32,22,'#eda84e')+E(236,161,30,23,g('yolk'),'#ce6d20',2.3)+P('M216 157Q218 150 229 147','none','#fffbd4',5)+C(235,146,2.5,white);
 if(mask&1) fill+=P('M84 175Q87 163 104 160Q112 147 123 147Q134 127 148 127Q169 108 187 131Q197 132 204 145Q211 144 220 160Q230 167 223 176Q176 213 84 175Z','#fff5de','#d99a61',2.2)+P('M105 164Q129 160 157 134L149 149Q179 138 183 132Q189 163 217 166L206 171Q146 189 105 164','#ffe0ad')+P('M109 162L130 149L163 129','none',white,5)+each(14,i=>C(117+i*6,155+12*Math.sin(i*927),1+i%3,'#efbe83'));
 if(mask&8) fill+=group(P('M184 140Q199 133 208 117Q224 100 240 116Q253 114 263 131Q285 137 283 151Q267 167 229 160Q186 159 184 140Z','#fffdf6','#e7b98e',2)+each(25,i=>R(206+i*2.4,134+13*Math.sin(i*47.7),2+i%3,3,.5,i%2?'#ffe3bf':'#f9d8bd'))+gleam(244,123,1.3,'#ffc346')+gleam(210,142,.9,'#ffc346'),'translate(46 10) scale(.87)');
 const swirl=P('M-97 3C-62 -55 71 -50 83 -13C97 28 -71 45 -64 6C-60 -20 41 -29 40 -3C40 10 -14 19 -22 6C-31 -7 15 -10 12 -1','none','#e5a63f',7)+P('M-101 4C-69 -43 66 -44 76 -13C89 23 -72 41 -57 3C-48 -17 36 -21 35 -3C34 6 -12 15 -17 6','none','#ffface',6)+P('M-101 16Q-73 46 19 36M-13 -44Q89 -53 99 -3','none','#fff5bb',5)+each(10,i=>E(92*Math.cos(i*2.3),32*Math.sin(i*2.3),1+i%4,1+(i%4)*.6,'#fff3ae','#edb849',1));
 if(mix>0)fill+=opa(Math.pow(mix,.65),E(200,168,135,57,g('mix'),'#e8a962',2)+group(group(swirl,'','id="swirls"'),tr(200,164)));
 s+=group(fill,'','clip-path="'+g('inside')+'"')+
 P('M66 140Q90 98 186 94M199 94H212M91 196Q118 212 172 215','none','#fff9e9',4)+
 heart(130,245,.86)+heart(269,245,.86)+heart(103,226,.53)+heart(297,226,.53)+
 group(each(2,i=>C(i?16:-16,-13,8,'#ffcb85',line,2.2)+C(i?16:-16,-13,4,'#ff9192'))+
 P('M-22 4Q-22 -17 0 -17Q22 -17 22 4C22 24 -22 24 -22 4Z','#ffd895',line,2.5)+
 E(0,7,10,8,white)+E(0,3.5,3,2.1,ink)+P('M0 5V8Q-3 11 -5 8M0 8Q3 11 5 8','none',ink,1.7)+
 each(2,i=>E(i?10:-10,0,2.4,3,ink)+E(i?14:-14,6,4,2.5,blush)),tr(200,258,0,1.18));
 return art(s);
}
function whisk(){
 const n=id(),base='M-7 -88C-8 -65 -34 -49 -23 -20C-15 6 15 6 23 -20C34 -49 8 -65 7 -88',inner='M-4 -88C-4 -63 -17 -49 -12 -20C-8 6 8 6 12 -20C17 -49 4 -63 4 -88',axes=base+inner+'M0 -88V-2';
 return art(group(grad(n+'m',['#8394a1','#f6f9ff','#93a5ae'],'h')+grad(n+'h',['#4cb6b7','#b1f7db','#6cdbc6','#32adac'],'h')+
 P(axes,'none','#654840',5)+P(axes,'none','#c0d3d6',2.35)+P('M-22 -25Q-28 -42 -14 -63M13 -22Q17 -40 9 -55M20 -50L24 -37','none',white,1.9)+
 R(-10,-178,20,90,10,url(n+'h'),line,3.2)+C(0,-166,4,'#fff7da',line,2.3)+P('M-5 -154V-117','none','#dcfff3',3.2)+R(-11,-103,22,19,4,url(n+'m'),line,3)+P('M-10 -97H10M-10 -91H10','none',line,1.4),'rotate(36.3)'));
}
function oven(progress=0){
 const p=unit(progress),n=id(),g=k=>url(n+k),
 lo=211-27*p,peak=lo-36*p;
 const knob=(y,rot)=>group(each(11,i=>group(P('M0 -31V-34','none',line,2.4),'rotate('+(i*27-135)+')'))+
 C(0,3,26,'#639c8f')+C(0,0,26,g('steel'),line,3)+C(0,0,20,g('face'),'#905847',2)+
 group(R(-5,-17,10,34,5,'#ed9e78',line,1.8)+R(-2,-14,4,19,2,'#ffd9ae')+C(0,-11,2.2,ink),'rotate('+rot+')'),tr(326,y));
 let s=grad(n+'mint',['#dbffe7','#94e9cf','#6fcdbe','#499e9f'])+grad(n+'steel',['#fcfbdc','#fffdf2','#ffdaac','#cb8662'])+grad(n+'face',['#fffeeb','#f4c990'])+grad(n+'heat',['#ffda61','#c15624','#722f26'],'r')+grad(n+'gold',['#fff4a4','#ffbc34','#e77823'])+grad(n+'tin',['#824336','#c48862','#e5b785','#91523d','#6a3428'],'h')+
 E(200,302,185,14,'#a857342a')+each(2,i=>R(i?294:54,271,52,31,8,'#ab6f56',line,3.6))+
 R(18,36,364,252,41,g('mint'),line,4.5)+P('M28 104V79Q28 46 64 46H303M316 46H330','none','#efffec',7)+
 P('M32 256Q42 279 68 279H330Q365 279 371 251','none','#408682',4)+
 R(38,63,239,203,26,'#337e80',line,3.5)+R(39,61,237,198,26,'#fff0cb',line,3.5)+R(51,105,212,140,20,'#b96c54',line,3.5)+R(58,112,198,125,15,g('heat'),line,2.5)+
 P('M79 124H236M79 231H236','none','#ea7228',9)+P('M79 124H236M79 231H236','none','#ffde7b',4)+
 P('M60 220H254','none',line,10)+P('M60 220H254','none','#f6bd88',4)+
 each(3,i=>group(P('M0 0C11 -10 -9 -11 1 -21','none','#fff3a9',3),tr(111+i*44,155-Math.cos(i*3+p*14)*5,0,.8)))+
 E(157,207,80,8,'#5f2e26',line,2)+
 P('M82 208V'+lo+' Q86 '+peak+' 157 '+peak+' T232 '+lo+'V209Z',g('gold'),'#85391e',2.7)+
 opa(p,P('M96 180Q123 161 161 168Q178 174 209 166','none','#ffdf86',4,'transform="translate(0 '+(peak-148)+')"')+each(16,i=>C(96+i*8,lo+Math.sin(i*31.3)*8,1+i%2,'#d87421')))+
 P('M82 207H232L226 219Q157 225 88 219Z',g('tin'),line,2.6)+R(77,202,160,7,3,g('steel'),line,2.5)+
 opa(.16,P('M69 212L118 113H151L90 236H70ZM104 236L164 113H175L115 236Z',white))+
 P('M66 151V133Q66 120 78 120M66 163V172','none','#ffecbd',4)+
 each(2,i=>R(i?222:65,74,28,24,6,'#cb7a59',line,3))+
 R(59,69,196,20,10,g('steel'),line,3.3)+P('M75 75H230','none',white,4)+
 knob(116,-110+180*p)+knob(207,118)+
 R(309,246,35,15,8,'#286561',line,2.5)+R(312,248,29,10,5,p>.99?'#b6ff84':'#ff7155')+
 P('M317 251H330','none',white,2.4)+heart(326,64,.95,'#ff938d');
 return art(s);
}
return {ingredient,bowl,whisk,oven};
})();
