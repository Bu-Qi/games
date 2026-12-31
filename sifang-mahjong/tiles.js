// Transparent tile-face artwork. Ranks 1–9 in characters, circles, bamboo,
// then the four winds and three dragons. No font dependency or shared SVG IDs.
const ink='#111e2e', red='#c51b29', green='#007354', blue='#12386e', ivory='#fffbed', gold='#ebad3b';
const path=(d,fill=ink)=>'<path fill="'+fill+'" d="'+d+'"/>';
const circle=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
const group=(transform,art)=>'<g transform="'+transform+'">'+art+'</g>';
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const glyph=(d,x,y,w,h,c=ink)=>group('translate('+x+' '+y+') scale('+w/100+' '+h/100+')',path(d,c));
// Each character is hand drawn on a 100-unit square with variable brush weight.
const numbers=[
  'M2 46Q26 46 77 37L88 34Q97 38 99 49Q99 54 89 54Q53 51 15 62Q7 62 2 46Z',
  'M18 23Q47 22 72 14Q82 15 84 26Q83 29 76 29L29 37Q21 37 18 23ZM1 74Q22 73 74 64L86 61Q98 65 99 76Q99 80 93 80Q58 78 15 89Q6 89 1 74Z',
  'M13 14Q42 14 73 6Q84 6 87 16Q87 19 79 20L25 27Q17 27 13 14ZM20 46Q38 46 66 38Q78 38 80 49Q80 51 72 52L31 59Q25 59 20 46ZM1 80Q23 79 74 71L86 68Q98 72 99 83Q99 87 93 87Q52 84 14 95Q6 95 1 80Z',
  'M3 13L18 16L78 10L85 6Q98 10 99 18L95 24L91 80L85 95L73 90L74 24L20 29L23 87L16 96L9 91ZM16 77L84 72L82 85L17 90ZM32 24L47 21Q48 63 22 72Q33 55 32 24ZM52 20L66 18L65 46Q64 53 73 49L83 43L83 64Q51 73 52 55Z',
  'M11 14Q40 13 73 5Q86 6 88 17L82 20L22 28Q14 26 11 14ZM40 20L59 18L42 85L23 86ZM16 45L64 38L71 34Q84 38 87 46L82 52L77 84L60 84L64 53L27 59Q20 58 16 45ZM0 82L75 74L87 70Q98 76 99 86Q99 90 93 90Q55 86 12 96Q5 96 0 82Z',
  'M32 3Q52 3 60 16Q60 27 49 32Q45 31 41 23ZM2 35Q22 34 75 27L85 24Q97 29 99 39Q99 43 93 43Q44 41 14 51Q6 51 2 35ZM28 51L45 61Q30 88 2 95Q22 73 28 51ZM57 52Q87 60 95 81L94 91L83 98Q78 97 75 90Z',
  'M1 45Q31 42 75 26L85 21Q97 24 99 34L95 38Q43 47 14 60Q5 59 1 45ZM30 3Q45 2 54 9Q49 28 49 68Q48 81 72 77Q83 76 86 50L97 81Q95 99 54 96Q31 96 31 75Q34 24 30 3Z',
  'M24 24L43 33Q35 78 1 94Q22 62 24 24ZM45 11L61 5L67 12Q65 39 100 81L79 92Q60 68 53 24Z',
  'M29 3Q42 2 50 10Q46 82 2 98Q30 64 29 3ZM4 33L59 26L66 22Q80 24 84 32L78 40Q67 77 76 77Q86 80 90 52L99 81Q95 98 70 96Q45 94 60 40L14 48Q7 46 4 33Z'
];
const wan=
  'M6 12L86 7L94 12L93 18L11 23ZM24 1L39 2L39 26L28 27ZM63 0L79 1L73 24L60 25Z'+
  'M17 27L30 29L74 26L81 23L87 28L83 62L70 63L70 36L31 38L32 64L19 64ZM25 42L76 40L76 48L25 50ZM24 54L77 52L77 60L24 62Z'+
  'M44 32L57 32L56 85L43 85ZM6 65L19 67L80 64L87 61L95 67L91 92Q87 105 69 95L65 88L77 89L78 74L21 76L21 98L8 99ZM24 84L61 81L59 76L68 75L75 90L65 93L63 89L29 94Z';
const winds=[
  'M4 17L78 10L86 6Q95 7 98 17L94 20L11 27ZM16 30L28 33L72 29L79 26L87 32L83 66L70 69L70 39L30 42L31 68L19 70ZM25 47L76 44L76 52L25 55ZM24 59L77 56L77 64L24 67ZM40 0L58 3L56 93L50 100L42 95ZM37 61L50 67Q31 90 0 95Q23 81 37 61ZM55 59Q75 77 100 81L83 94Q67 89 49 65Z',
  'M2 16L79 11L87 8L98 15L96 21L10 27ZM42 1L60 3L53 37L38 37ZM7 31L20 34L78 30L85 26L96 33L92 88Q89 105 66 96L61 87L77 88L78 40L21 43L22 94L17 100L9 97ZM25 45L35 42L46 55L35 59ZM58 39L71 44L59 58L49 56ZM25 56L71 53L73 62L27 65ZM24 71L71 68L73 77L27 80ZM42 61L56 61L55 90L48 95L43 92Z',
  'M2 12L80 6L88 3L98 11L96 16L10 22ZM8 34L21 36L78 31L84 27L96 34L92 88L86 98L77 95L77 42L22 46L23 93L17 99L10 96ZM16 83L84 79L84 90L17 94ZM32 16L46 16Q47 70 22 78Q34 60 32 16ZM52 15L65 15L65 59Q64 63 76 58L82 55L82 71Q52 80 52 63Z',
  'M1 35L32 29L35 41L10 49ZM27 5L44 8L43 89L37 98L29 95ZM2 78Q22 70 36 60L37 73L13 93Q6 90 2 78ZM50 4L67 8L65 73Q64 83 81 78L87 55L98 82Q98 98 65 94Q50 94 50 78ZM82 19L96 33Q89 41 60 54L58 48Q74 34 82 19Z'
];
const center='M5 23L20 27L75 23L83 18L96 24L91 68L84 73L75 69L76 37L23 41L24 70L17 76L9 73ZM15 58L86 54L85 67L15 71ZM39 1Q51 0 61 6L58 86L51 100L43 97Z';
const fortune=
  'M9 6L32 4L38 1L48 8Q35 36 1 43Q22 29 31 14L13 16ZM4 19L12 15L26 24L17 31ZM47 5L55 1Q71 23 100 30L87 41Q67 36 47 5ZM69 0L80 6L63 18L58 14ZM85 10L96 17L77 27L72 23Z'+
  'M15 36L36 35L40 32L48 38L44 60L31 61L32 45L16 46ZM12 54L39 51L38 60L22 62L20 70L34 68L39 65L47 70L43 91Q40 104 18 96L16 88L29 89L31 78L16 81L7 76Z'+
  'M56 35L74 33L80 30L86 36L86 47L96 45L95 55Q74 60 74 49L74 43L67 44Q66 55 47 60Q57 48 56 35ZM48 61L77 58L82 55L92 62Q80 92 43 99Q66 84 75 68L53 71ZM53 72L63 69Q79 84 100 86L88 98Q67 91 53 72Z';
function characters(n){
  return glyph(numbers[n],11,4,48,36)+glyph(wan,10,45,50,44,red);
}
function honors(n){
  if(n<4)return glyph(winds[n],6,15,58,63);
  if(n===4)return glyph(center,5,8,60,78,red);
  if(n===5)return glyph(fortune,4,13,62,67,green);
  return '<g fill="none" stroke="'+blue+'"><rect x="10" y="11" width="50" height="72" rx="3" stroke-width="6"/><rect x="16" y="17" width="38" height="60" rx="1" stroke-width="2.6"/></g>';
}
function rosette(){
  return circle(35,47,31,blue)+circle(35,47,28.5,ivory)+circle(35,47,26.8,green)
  +times(16,i=>group('rotate('+i*22.5+' 35 47)',path('M35 34Q26 21 35 22Q44 21 35 34',ivory)+path('M35 30Q31 23 35 23Q39 23 35 30',blue)))
  +circle(35,47,16,blue)+circle(35,47,13.9,ivory)+circle(35,47,12.2,red)+circle(35,47,7.8,ivory)+circle(35,47,5.8,red);
}
// A roundel has an enamel rim, a fine white keyline and a contrasting inset.
function pip(x,y,r,c){
  return circle(x,y,r,c)+circle(x,y,r*.69,ivory)+circle(x,y,r*.56,c)+circle(x,y,r*.21,ivory);
}
function dots(n){
  const b=blue, g=green, r=red;
  const square=(y,d,a,z,s)=>pip(35-d,y,s,a)+pip(35+d,y,s,z);
  if(n===1)return rosette();
  if(n===2)return pip(35,26,18,g)+pip(35,68,18,b);
  if(n===3)return pip(19,19,14.5,b)+pip(35,47,14.5,r)+pip(51,75,14.5,g);
  if(n===4)return square(27,16,b,g,14.5)+square(67,16,g,b,14.5);
  if(n===5)return square(20,16,b,b,13.7)+pip(35,47,14,r)+square(74,16,b,b,13.7);
  if(n===6)return square(18,15,g,g,13)+square(48,15,r,r,13)+square(76,15,r,r,13);
  if(n===7)return pip(14,13,10,g)+pip(35,24,10,g)+pip(56,35,10,g)+square(54,13,r,r,11.5)+square(79,13,r,r,11.5);
  if(n===8)return times(4,i=>square(14+i*22,13,b,b,10.3));
  return times(9,i=>pip(13+i%3*22,22+25*Math.floor(i/3),10,[g,r,b][Math.floor(i/3)]));
}
function bird(){
  const body='#038163';
  return path('M35 61L30 77L23 81L36 80L42 63M43 62L43 80L35 85L49 83L48 63',red)
    +path('M23 45Q12 42 7 33Q3 47 18 58Q5 59 4 51Q1 65 13 68Q7 73 2 74Q19 79 30 62Z',blue)
    +path('M10 40Q14 48 24 49L24 53Q15 50 10 40M7 58Q14 63 22 58L20 61Q12 66 7 58',ivory)
    +path('M36 19L23 10L26 6L40 17L35 3L40 2L44 17L49 4L53 7L47 21Z',red)
    +path('M53 23Q63 23 68 31L50 31Z',red)
    +path('M26 45Q43 42 34 33C23 19 46 8 56 22Q60 28 51 33Q50 36 56 42C72 59 52 78 28 68Q16 64 14 49Z',body)
    +path('M31 61Q58 66 49 39Q49 36 52 37Q62 48 60 55Q56 71 31 61',ivory)
    +path('M46 40C37 39 33 44 20 43Q16 43 10 39Q14 52 28 53Q17 55 14 50Q17 61 35 58Q25 62 21 60Q31 70 45 57Q51 51 46 40Z',ivory)
    +path('M46 43Q37 42 31 45Q22 49 15 44Q22 54 38 49Q35 53 19 55Q30 60 41 53L29 62Q50 58 46 43Z',blue)
    +path('M35 31Q40 38 52 33L49 37Q39 41 35 31Z',gold)+circle(46,24,5,ivory)+circle(47,24,3.1,ink)+circle(48,23,.95,ivory)
    +path('M11 87Q35 84 60 85L57 89L13 91Z',green);
}
function stem(x,y,h,c=green,a=0){
  // Subtle lighter facets distinguish the knots from the stem.
  const w=Math.min(18,h*.56);
  const highlight=c===green?'#55bd84':c===blue?'#5d94bf':'#f78d65';
  return group('translate('+x+' '+y+') rotate('+a+') scale('+(w/18).toFixed(3)+' '+(h/34).toFixed(3)+')',
    path('M-5-17H5Q12-15 6-10L6-4Q11-1 6 3V10Q12 15 5 17H-5Q-12 15-6 10V3Q-11-1-6-4V-10Q-12-15-5-17Z',c)
    +path('M-4-11H-1V-4H-4ZM-4 3H-1V10H-4ZM-6-15H3L5-13H-6ZM-6-2H3L5 0H-6ZM-6 12H2L4 14H-6Z',highlight));
}
function bamboo(n){
  const b=blue,g=green,r=red;
  const row=(y,cs,h,d=21)=>cs.map((c,i)=>stem(35+(i-(cs.length-1)/2)*d,y,h,c)).join('');
  if(n===1)return bird();
  if(n===2)return stem(35,25,38)+stem(35,69,38);
  if(n===3)return stem(35,25,36)+row(68,[g,g],36,29);
  if(n===4)return row(26,[g,g],36,28)+row(68,[g,g],36,28);
  if(n===5)return row(26,[g,g],35,42)+stem(35,47,36,r)+row(68,[g,g],35,42);
  if(n===6)return row(26,[g,g,g],34)+row(68,[g,g,g],34);
  if(n===7)return stem(35,18,25,r)+row(47,[g,g,g],25)+row(76,[g,g,g],25);
  if(n===8)return times(2,i=>{
    const y=i?69:25;
    return stem(10,y,34,g)+stem(60,y,34,g)+stem(35,y,38,b,32)+stem(35,y,38,b,-32);
  });
  return times(3,i=>row(18+i*29,[g,r,g],25));
}
const faces=Array.from({length:34},(_,id)=>{
  const art=id<9?characters(id):id<18?dots(id-8):id<27?bamboo(id-17):honors(id-27);
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 94" width="100%" height="100%" aria-hidden="true" focusable="false">'+art+'</svg>';
});
export function face(id){return faces[id] || '';}
