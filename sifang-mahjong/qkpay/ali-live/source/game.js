(()=>{
'use strict';
const {face}=(()=>{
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
function face(id){return faces[id] || '';}

return {face};})();
const {newGame,step,view,auto,legal}=(()=>{
// 四方雀馆 • room-independent rules engine. Only view() goes over the wire.
// IDs: 0..8 万, 9..17 筒, 18..26 条, 27..33 东南西北中发白.
const seats = [0,1,2,3], suits = [0,1,2];
const suit = t => Math.floor(t / 9);
const sorted = a => a.sort((x,y) => x-y);
const wind = i => '东南西北'[i]+'家';
const suitName = i => '万筒条'[i];
const terminal = t => t===31 || (t<27 && (t%9===0 || t%9===8));
const tileName = t => t<27 ? '一二三四五六七八九'[t%9]+suitName(suit(t)) : ['东风','南风','西风','北风','红中','发财','白板'][t-27];
const kinds = {
  sc: Array.from({length:27},(_,i)=>i),
  ne: Array.from({length:28},(_,i)=>i===27 ? 31 : i),
  classic: Array.from({length:34},(_,i)=>i)
};
function shuffledWall(mode) {
  const deck = kinds[mode].flatMap(t=>[t,t,t,t]);
  const random = new Uint32Array(deck.length);
  globalThis.crypto.getRandomValues(random);
  for (let i=deck.length-1;i>0;i--) {
    const j = Math.floor(random[i] / 4294967296 * (i+1));
    [deck[i],deck[j]] = [deck[j],deck[i]];
  }
  return deck;
}
function freq(tiles) {
  const n = Array(34).fill(0);
  for (const t of tiles) n[t]++;
  return n;
}
function without(hand, tiles) {
  const result = hand.slice();
  for (const t of tiles) {
    const j = result.indexOf(t);
    if (j<0) throw Error('手牌已变化，请重新选牌');
    result.splice(j,1);
  }
  return result;
}
function record(g, text) {
  g.log.push(text);
  if (g.log.length>40) g.log.shift();
}

function newGame(mode, options={}, dealer=0) {
  if (typeof mode!=='string' || !Object.hasOwn(kinds,mode) || !seats.includes(dealer)) throw Error('玩法或庄家无效');
  const opts = {
    exchange:mode==='sc' && options?.exchange!==false,
    open:mode==='ne' && options?.open!==false,
    strict:mode==='ne' && options?.strict!==false,
    selfOnly:options?.selfOnly===true
  };
  const wall = shuffledWall(mode);
  const players = seats.map(()=>({
    hand: sorted(wall.splice(-13)), melds:[], discards:[], drawn:null, lack:null,
    won:false, score:0, afterKong:false, missed:false
  }));
  const g = {
    mode,options:opts,dealer,players,wall,turn:dealer,phase:opts.exchange?'exchange':'lack',
    last:null,choices:[null,null,null,null],claim:null,wins:[],log:[],reason:''
  };
  record(g,wind(dealer)+'坐庄');
  if (mode!=='sc') draw(g,dealer);
  return g;
}

// Check complete partitions, including ambiguous hands with both chow and pung interpretations.
function groups(n, start, triplet, run, strict) {
  let i=start;
  while(i<34 && n[i]===0) i++;
  if (i===34) return !strict || (triplet && run);
  if (n[i]>=3) {
    n[i]-=3;
    const ok = groups(n,i,true,run,strict);
    n[i]+=3;
    if (ok) return true;
  }
  if (i<27 && i%9<7 && n[i+1] && n[i+2]) {
    n[i]--; n[i+1]--; n[i+2]--;
    const ok = groups(n,i,triplet,true,strict);
    n[i]++; n[i+1]++; n[i+2]++;
    if (ok) return true;
  }
  return false;
}
function pattern(g,p,hand) {
  if (hand.length+3*p.melds.length!==14) return null;
  if (g.options.open && !p.melds.some(m=>m.type!=='angang')) return null;
  const all=hand.concat(...p.melds.map(m=>m.tiles));
  if (g.mode==='sc' && (p.lack===null || all.some(t=>suit(t)===p.lack))) return null;
  const colors=new Set(all.map(suit));
  const pure=colors.size===1 && !colors.has(3);
  colors.delete(3);
  const strict=g.options.strict;
  if (strict && (colors.size<2 || !all.some(terminal) || p.melds.length>=4)) return null;
  const n=freq(hand);
  const seven=g.mode!=='ne' && !p.melds.length && n.every(x=>x%2===0);
  const hasRun=p.melds.some(m=>m.type==='chi');
  const hasTrip=p.melds.some(m=>m.type!=='chi');
  const pung=!hasRun && !strict && n.every(x=>x===0 || x===2 || x===3) && n.filter(x=>x===2).length===1;
  if (!seven && !pung) {
    let found=false;
    for (let i=0;i<34;i++) if (n[i]>=2) {
      n[i]-=2;
      found=groups(n,0,hasTrip || i===31,hasRun,strict);
      n[i]+=2;
      if (found) break;
    }
    if (!found) return null;
  }
  return {seven,pung,pure};
}
function waits(g,p,hand) {
  if (hand.length+3*p.melds.length!==13 || (g.options.open && !p.melds.some(m=>m.type!=='angang'))) return [];
  if (g.mode==='sc' && hand.some(t=>suit(t)===p.lack)) return [];
  const n=freq(hand.concat(...p.melds.map(m=>m.tiles)));
  return kinds[g.mode].filter(t=>n[t]<4 && !!pattern(g,p,[...hand,t]));
}

function finish(g,reason) {
  g.phase='end'; g.claim=null; g.reason=reason;
  record(g,reason);
}
function nextActive(g,i) {
  for (let d=1;d<=4;d++) if (!g.players[(i+d)%4].won) return (i+d)%4;
  return -1;
}
function draw(g,i,afterKong=false) {
  if (!g.wall.length) return finish(g,g.wins.length?'牌墙已摸完':'流局 · 牌墙已摸完');
  g.turn=i; g.phase='turn'; g.claim=null;
  const p=g.players[i];
  p.missed=false; p.afterKong=afterKong;
  p.drawn=afterKong ? g.wall.shift() : g.wall.pop();
  sorted(p.hand).push(p.drawn);
}

function exchangeChoices(hand) {
  const a=sorted(hand.slice()), list=[];
  for (let i=0;i<a.length-2;i++) {
    if (i && a[i]===a[i-1]) continue;
    for (let j=i+1;j<a.length-1 && suit(a[j])===suit(a[i]);j++) {
      if (j>i+1 && a[j]===a[j-1]) continue;
      for (let k=j+1;k<a.length && suit(a[k])===suit(a[i]);k++) {
        if (k>j+1 && a[k]===a[k-1]) continue;
        list.push({type:'exchange',tiles:[a[i],a[j],a[k]]});
      }
    }
  }
  return list;
}
function setup(g,seat,a) {
  g.choices[seat]=a;
  if (!g.choices.every(Boolean)) return;
  if (g.phase==='exchange') {
    const dir=1+Math.floor(globalThis.crypto.getRandomValues(new Uint32Array(1))[0]/4294967296*3);
    g.players.forEach((p,i)=>{
      p.hand=sorted(without(p.hand,g.choices[i].tiles).concat(g.choices[(i+4-dir)%4].tiles));
    });
    record(g,'换三张 · 传给'+['','下家','对家','上家'][dir]);
    g.phase='lack';
  } else {
    g.players.forEach((p,i)=>{ p.lack=g.choices[i].suit; });
    record(g,'四家定缺完成');
    draw(g,g.dealer);
  }
  g.choices=[null,null,null,null];
}

function legal(g,i) {
  const p=g.players[i];
  if (!seats.includes(i) || p.won || g.phase==='end') return [];
  if (g.phase==='exchange') return g.choices[i] ? [] : exchangeChoices(p.hand);
  if (g.phase==='lack') return g.choices[i] ? [] : suits.map(suit=>({type:'lack',suit}));
  if (g.phase==='claim') return g.claim.answers[i] ? [] : g.claim.offers[i].slice();
  if (g.phase!=='turn' || g.turn!==i) return [];
  const a=[];
  if (p.drawn!==null && pattern(g,p,p.hand)) a.push({type:'hu',tile:p.drawn});
  const n=freq(p.hand);
  if (g.wall.length && p.drawn!==null) {
    for (const tile of new Set(p.hand)) {
      if (suit(tile)===p.lack) continue;
      if (n[tile]===4 && !(g.options.strict && p.melds.length>=3)) a.push({type:'angang',tile});
      if (p.melds.some(m=>m.type==='peng' && m.tiles[0]===tile)) a.push({type:'bugang',tile});
    }
  }
  const forced=p.hand.filter(t=>suit(t)===p.lack);
  for (const tile of new Set(forced.length ? forced : p.hand)) a.push({type:'discard',tile});
  return a;
}
function offer(g,i,from,tile,rob) {
  const p=g.players[i];
  if (i===from || p.won || suit(tile)===p.lack) return [];
  const a=[];
  if (!g.options.selfOnly && !p.missed && pattern(g,p,[...p.hand,tile])) a.push({type:'hu',tile});
  if (!rob && !(g.options.strict && p.melds.length>=3)) {
    const n=freq(p.hand);
    if (n[tile]>=3 && g.wall.length) a.push({type:'gang',tile});
    if (n[tile]>=2) a.push({type:'peng',tile});
    if (g.mode!=='sc' && i===(from+1)%4 && tile<27) {
      for (let start=tile-2;start<=tile;start++) {
        if (suit(start)!==suit(tile) || suit(start+2)!==suit(tile)) continue;
        const tiles=[start,start+1,start+2];
        if (tiles.every(t=>t===tile || n[t])) a.push({type:'chi',tile,tiles});
      }
    }
  }
  if (a.length) a.push({type:'pass'});
  return a;
}
function respondTo(g,from,tile,rob=false) {
  const offers=seats.map(i=>offer(g,i,from,tile,rob));
  g.last=rob ? {seat:from,tile,rob:true} : {seat:from,tile};
  g.phase='claim';
  g.claim={from,tile,rob,offers,answers:[null,null,null,null]};
  resolve(g);
}
function win(g,winners,from,tile,rob=false) {
  const active=seats.filter(i=>!g.players[i].won);
  for (const i of winners) {
    const p=g.players[i],self=i===from;
    const shape=pattern(g,p,self?p.hand:[...p.hand,tile]);
    const labels=[self?'自摸':rob?'抢杠胡':'点炮胡'];
    let value=rob?2:1;
    if (shape.seven) { labels.push('七对'); value*=2; }
    if (shape.pung) { labels.push('对对胡'); value*=2; }
    if (shape.pure) { labels.push('清一色'); value*=4; }
    if (self && p.afterKong) { labels.push('杠上花'); value*=2; }
    const k=p.melds.filter(m=>m.tiles.length===4).length;
    if (k) { labels.push(k+'杠'); value*=2**k; }
    value=Math.min(16,value);
    const payers=self?active.filter(s=>s!==i):[from];
    payers.forEach(s=>{g.players[s].score-=value;});
    const points=payers.length*value;
    p.score+=points; p.won=true;
    g.wins.push({seat:i,from,tile,points,labels});
    record(g,wind(i)+labels[0]+' · '+tileName(tile)+' +'+points);
  }
  g.last=null; g.claim=null;
  if (g.mode!=='sc') return finish(g,wind(winners[0])+'胡牌');
  if (g.wins.length>=3) return finish(g,'三家已胡 · 血战结束');
  draw(g,nextActive(g,winners.at(-1)));
}
function applyKong(g,i,tile,concealed) {
  const p=g.players[i];
  if (concealed) {
    p.hand=without(p.hand,Array(4).fill(tile));
    p.melds.push({type:'angang',tiles:Array(4).fill(tile),from:i});
    record(g,wind(i)+'暗杠');
  } else {
    const m=p.melds.find(m=>m.type==='peng' && m.tiles[0]===tile);
    m.type='bugang'; m.tiles.push(tile);
    record(g,wind(i)+'补杠'+tileName(tile));
  }
  g.last=null;
  draw(g,i,true);
}
function resolve(g) {
  const {from,tile,rob,offers,answers}=g.claim;
  const order=[1,2,3].map(d=>(from+d)%4);
  const pending=order.filter(i=>offers[i].length && !answers[i]);
  const hu=order.filter(i=>answers[i]?.type==='hu');
  if (pending.some(i=>offers[i].some(a=>a.type==='hu'))) return;
  if (hu.length) {
    if (!rob) g.players[from].discards.pop();
    return win(g,g.mode==='sc'?hu:hu.slice(0,1),from,tile,rob);
  }
  const eager=order.find(i=>['peng','gang'].includes(answers[i]?.type));
  if (pending.length && eager===undefined) return;
  const who=eager ?? order.find(i=>answers[i]?.type==='chi');
  g.claim=null;
  if (rob) return applyKong(g,from,tile,false);
  if (who===undefined) return draw(g,nextActive(g,from));
  const a=answers[who],p=g.players[who];
  const tiles=a.type==='chi'?a.tiles.slice():Array(a.type==='gang'?4:3).fill(tile);
  p.hand=sorted(without(p.hand,without(tiles,[tile])));
  p.melds.push({type:a.type,tiles,from});
  p.drawn=null; p.afterKong=false;
  g.players[from].discards.pop();
  record(g,wind(who)+({chi:'吃',peng:'碰',gang:'明杠'})[a.type]+tileName(tile));
  g.last=null;
  if (a.type==='gang') return draw(g,who,true);
  g.phase='turn'; g.turn=who;
}

function sameAction(a,b) {
  if (a.type!==b?.type || a.tile!==b.tile || a.suit!==b.suit) return false;
  if (!a.tiles) return true;
  if (!Array.isArray(b.tiles) || b.tiles.length!==a.tiles.length || !b.tiles.every(Number.isInteger)) return false;
  const ordered=sorted(b.tiles.slice());
  return a.tiles.every((t,i)=>t===ordered[i]);
}
function step(g,i,action) {
  // Always execute a server-generated action. Never copy a caller's payload into room state.
  const a=legal(g,i).find(a=>sameAction(a,action));
  if (!a) throw Error('当前不能这样操作，请等待牌桌更新');
  if (g.phase==='exchange' || g.phase==='lack') setup(g,i,a);
  else if (g.phase==='claim') {
    if (g.mode==='sc' && a.type!=='hu' && g.claim.offers[i].some(x=>x.type==='hu')) g.players[i].missed=true;
    g.claim.answers[i]=a;
    resolve(g);
  } else {
    const p=g.players[i];
    if (a.type==='hu') win(g,[i],i,a.tile);
    else if (a.type==='angang') applyKong(g,i,a.tile,true);
    else {
      p.hand=sorted(without(p.hand,[a.tile]));
      p.drawn=null; p.afterKong=false;
      if (a.type==='bugang') {
        record(g,wind(i)+'申请补杠'+tileName(a.tile));
        respondTo(g,i,a.tile,true);
      } else {
        p.discards.push(a.tile);
        record(g,wind(i)+'打出'+tileName(a.tile));
        respondTo(g,i,a.tile);
      }
    }
  }
  return g;
}

function view(g,seat) {
  if (!seats.includes(seat)) throw Error('座位无效');
  const actions=legal(g,seat), me=g.players[seat];
  const tips={};
  for (const a of actions) if (a.type==='discard') {
    const w=waits(g,me,without(me.hand,[a.tile]));
    if (w.length) tips[a.tile]=w;
  }
  const players=g.players.map((p,i)=>{
    const show=i===seat || g.phase==='end';
    return {
      hand:show?p.hand.slice():[], count:p.hand.length, drawn:show?p.drawn:null,
      discards:p.discards.slice(), melds:p.melds.map(m=>({
        type:m.type, tiles:!show && m.type==='angang'?[-1,-1,-1,-1]:m.tiles.slice(), from:m.from
      })),
      won:p.won,score:p.score,lack:p.lack,
      ready:g.phase==='claim' ? !!g.claim.answers[i] || !g.claim.offers[i].length : !!g.choices[i]
    };
  });
  return {
    mode:g.mode,options:g.options,dealer:g.dealer,phase:g.phase,turn:g.turn,remaining:g.wall.length,
    players,last:g.last,actions,wins:g.wins,log:g.log,reason:g.reason,tips,
    waits:g.phase==='end'||me.won?[]:waits(g,me,me.hand)
  };
}

// Bot evaluates only its own hand and visible melds. Keep pairs and adjacent tiles,
// favor complete groups, and reserve the terminal and second suit required in Harbin.
function valueOf(g,p,hand,melds=p.melds) {
  const n=freq(hand), all=hand.concat(...melds.map(m=>m.tiles));
  let score=melds.length*12;
  let pairs=0, runs=0, triples=0;
  for (let t=0;t<34;t++) if (n[t]) {
    if (suit(t)===p.lack) { score-=n[t]*4; continue; }
    if (n[t]>=2) { pairs++; score+=n[t]>=3?8:3.6; }
    if (n[t]>=3) triples++;
    if (t<27) {
      score+=n[t]*(terminal(t) ? 0 : (t%9===1 || t%9===7) ? 0.15 : 0.27);
      if (t%9<8 && n[t+1]) score+=2.8;
      if (t%9<7 && n[t+2]) {
        score+=1.35;
        if (n[t+1]) { runs++; score+=1.75; }
      }
    }
  }
  if (pairs) score+=1.9;
  if (g.mode!=='ne' && !melds.length && pairs>=4) score+=(pairs-3)*2.5;
  if (g.options.strict) {
    if (all.some(terminal)) score+=5;
    if (new Set(all.filter(t=>t<27).map(suit)).size>=2) score+=4;
    if (triples || n[31]>=2 || melds.some(m=>m.type!=='chi')) score+=4;
    if (runs || melds.some(m=>m.type==='chi')) score+=4;
  }
  return score;
}
function best(list,evalScore) {
  let choice=null, val=-Infinity;
  for (const a of list) {
    const v=evalScore(a);
    if (v>val) { choice=a; val=v; }
  }
  return choice;
}
function auto(g,i) {
  const list=legal(g,i);
  if (!list.length) return null;
  const p=g.players[i], h=p.hand;
  const hu=list.find(a=>a.type==='hu');
  if (hu) return hu;
  if (g.phase==='lack') return best(list, a=>{
    const keep=h.filter(t=>suit(t)!==a.suit);
    return 5*keep.length+valueOf(g,p,keep);
  });
  if (g.phase==='exchange') return best(list,a=>{
    const keep=without(h,a.tiles);
    return valueOf(g,p,keep)-keep.filter(t=>suit(t)===suit(a.tiles[0])).length*2;
  });
  if (g.phase==='claim') {
    const before=valueOf(g,p,h);
    return best(list,a=>{
      if (a.type==='pass') return before;
      const tiles=a.type==='chi'?a.tiles:Array(a.type==='gang'?4:3).fill(a.tile);
      const left=without(h,without(tiles,[a.tile]));
      const melds=p.melds.concat({type:a.type,tiles});
      const after=valueOf(g,p,left,melds);
      const open=g.options.open && !p.melds.some(m=>m.type!=='angang');
      return after+(open?8:0)+(a.type==='gang'?3:a.type==='chi'?-4:-1);
    });
  }
  const kong=list.find(a=>a.type==='angang'||a.type==='bugang');
  if (kong) return kong;
  return best(list,a=>{
    const left=without(h,[a.tile]);
    return valueOf(g,p,left)+50*waits(g,p,left).length;
  });
}

return {newGame,step,view,auto,legal};})();

const $=id=>document.getElementById(id),app=$('app'),overlay=$('overlay')
const read=(key,d=null)=>{try{return JSON.parse(localStorage.getItem('sf:'+key))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('sf:'+k,JSON.stringify(v))}catch{}}
const service='https://mahjong.zhigangblog.xyz'
const nativeQk=location.hostname.endsWith('.qk-mini-app.invalid')||!!window.qkMiniAppRuntime||!!window.qk
const api=service+'/api/room'
// Permission enforcement belongs to QkPay's own HTTPS fetch implementation.
// Some runtime versions do not expose all metadata fields to the page.
// Do not reject legitimate requests based on optional globals; only the fixed
// game HTTPS endpoint is accessed, and QkPay's sandbox remains authoritative.
const apiOrigin=new URL(service).origin
function networkInfo(){
  const q=window.qk
  return '运行时 '+(q?'已注入':'未显示')+' · API 域名 '+(q?.apiOrigin===apiOrigin?'匹配':q?.apiOrigin?'未匹配':'未显示')+' · 网络接口 '+(window.qkMiniAppNetwork?'已注入':'未显示')
}
async function readRoomJSON(response){
  const type=(response.headers.get('content-type')||'未提供').split(';')[0].slice(0,80);
  const raw=await response.text();
  try{return JSON.parse(raw)}
  catch{
    const html=/^\s*<(?:!doctype|html|head|body)/i.test(raw);
    throw Error('HTTP '+response.status+' · '+type+' · '+(html?'收到网页而非牌桌 JSON':'不是有效的牌桌 JSON')+' · '+apiOrigin)
  }
}
async function networkCheck(){
  const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),17000)
  try{
    const r=await fetch(api,{method:'GET',headers:{Accept:'application/json'},cache:'no-store',credentials:'omit',redirect:'error',signal:ctl.signal})
    const data=await readRoomJSON(r)
    if(!r.ok||data.ok!==true||data.game!=='四方雀馆')throw Error('HTTP '+r.status+' / 服务器响应异常')
    notify('联机服务器连接正常，请重新创建房间。',3500)
    modal('联网检测',`<p>QkPay 已成功访问四方雀馆联机服务。请返回大厅重新创建好友房。</p><p class="foot">${esc(networkInfo())}</p>${btn('close','返回大厅','primary jade')}`)
  }catch(err){
    modal('联网检测',`<p>未能连接麻将专用服务器。下方显示实际 HTTP 状态和响应类型，方便定位网络问题。</p><p class="foot">${esc(String(err?.message||'请求失败').slice(0,160))} · ${esc(networkInfo())}</p>${btn('close','返回大厅','primary jade')}`)
  }finally{clearTimeout(timer)}
}
async function roomRequest(payload){
  const ctl=new AbortController()
  const timer=setTimeout(()=>ctl.abort(),nativeQk?17500:15000)
  try{
    return await fetch(api,{
      method:'POST',
      headers:{'Content-Type':'application/json; charset=utf-8','Accept':'application/json'},
      body:JSON.stringify(payload),
      cache:'no-store',credentials:'omit',redirect:'error',signal:ctl.signal
    })
  }finally{clearTimeout(timer)}
}
const modes={
  sc:{name:'四川麻将',title:'血战到底',size:108,icon:4,desc:'换三张 · 定缺 · 可一炮多响', rules:['只用万、筒、条。换三张时选三张同花色牌，四家随机按同一方向交换。','选择一门定缺，有缺门牌时必须先打完。不能吃，也不能碰、杠或胡缺门牌。','支持七对，四张相同牌算两对。有人胡后剩余玩家继续，三家胡或摸完牌结束。可一炮多响，过胡需等自己再摸牌。']},
  ne:{name:'东北麻将',title:'哈尔滨简化',size:112,icon:31,desc:'带红中 · 可吃碰 · 开门胡',rules:['万、筒、条加红中。只可吃上家，碰和明杠不限方向。默认胡牌前须吃、碰或明杠开门，暗杠不算。','默认至少两门数牌，带一、九或红中。有顺子，也要有刻子或杠，红中作将可代替刻子。最多亮三组。','只胡四组加一对，不算七对。系统自动提示听牌，不用报听，不摸宝。房主可单独关闭开门和牌型限制。']},
  classic:{name:'经典麻将',title:'推倒胡',size:136,icon:32,desc:'带风牌 · 可吃碰 · 可七对',rules:['万、筒、条和东南西北中发白。仅能吃上家打出的数牌，风牌和箭牌不能组成顺子。','可门清胡，也可七对，四张相同牌算两对。不设花牌、起胡番数或特殊役种。','有人胡即结束。若多人胡同一张，按出牌者的下家起顺序，离得最近者优先。']}
}
const texts=['大家好！','好牌！','等我一下','打得漂亮','再来一局','轮到你啦']
const labels={hu:'胡',pass:'过',chi:'吃',peng:'碰',gang:'明杠',bugang:'补杠',angang:'暗杠'}
const paths={
  volume:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5z" fill="currentColor"/><path d="M15 8q4 4 0 8m3-11q7 7 0 14"/>',
  mute:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
  pen:'<path d="m15 5 4 4M4 20l5-1L21 7a3 3 0 0 0-4-4L5 15z"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14M5 9l4 .5m-4 3 4 .5m6-3.5 4-.5m-4 4 4-.5"/>',
  solo:'<rect x="3" y="6" width="18" height="14" rx="5"/><path d="M12 6V2h3M8 11v2m8-2v2m-6 3h4M1 11v4m22-4v4"/>',
  exit:'<path d="M4 10v11h6v-7h4v7h6V10M2 11l10-9 10 9"/>',
  log:'<path d="M5 7H3V3M3 7a10 10 0 1 1-.5 8M12 7v6l4 2"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M4 16H3V5q0-2 2-2h10v1"/>',
  chat:'<path d="M3 20l1-5A9 8 0 1 1 8 18zM8 11h.2m3.8 0h.2m3.8 0h.2"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  fullscreen:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>'
}
const ic=n=>`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${paths[n]||''}</svg>`
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`)
const btn=(id,str,cls='',arg='',attr='')=>`<button type="button" class="${cls}" data-do="${id}" data-key="${esc(arg)}" ${attr}>${str}</button>`
const round=(id,icon,title)=>btn(id,ic(icon),'round','',`title="${title}" aria-label="${title}"`)
const avatar=n=>`<i class="avatar" style="background-position:${(n%4)*100/3}% ${Math.floor(n/4)*100}%" aria-hidden="true"></i>`
const tn=t=>t<27?'一二三四五六七八九'[t%9]+'万筒条'[Math.floor(t/9)]:['东风','南风','西风','北风','红中','发财','白板'][t-27]
const faces=Array.from({length:34},(_,i)=>face(i))
const tile=(t,cls='')=>`<i class="tile ${t<0?'back':''} ${cls}" aria-label="${t<0?'暗牌':tn(t)}">${faces[t]||''}</i>`
const tiles=arr=>arr.map(t=>tile(t)).join('')
const winds='东南西北',suit='万筒条',seats=[0,1,2,3]
const plus=n=>n>0?'+'+n:n
const inviteCode=()=>new URL(location.href).searchParams.get('room')||''
const newKey=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('')
const profile=read('profile',{name:'雀友'+(1000+Math.floor(Math.random()*9000)),avatar:0})
const config=read('config',{mode:'sc',options:{exchange:true,strict:true,open:true,selfOnly:false}})
let mode=config.mode, opt=config.options
let room=null, solo=null, panel='', selected=[], edit={}, guide=mode, token='', sound=read('sound',true)
let busy=false, pollId, aiId, toastId, netFail=false, delta=0, callNo=0, animLast='', lastPlay=''
save('profile',profile)
function notify(s,ms=2300){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastId);toastId=setTimeout(()=>$('toast').classList.remove('show'),ms)}
let ctx
function fx(kind='tap'){
  if(!sound)return
  try{
    ctx ||= new (window.AudioContext||window.webkitAudioContext)()
    if(ctx.state==='suspended')ctx.resume()
    const at=ctx.currentTime
    const strike=(f,delay,dur,vol,noise=false)=>{
      const source=noise?ctx.createBufferSource():ctx.createOscillator(),gain=ctx.createGain()
      if(noise){
        const b=ctx.createBuffer(1,Math.round(ctx.sampleRate*dur),ctx.sampleRate),a=b.getChannelData(0)
        for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
        source.buffer=b
        const filter=ctx.createBiquadFilter();filter.type='bandpass';filter.frequency.value=f;filter.Q.value=1.5
        source.connect(filter).connect(gain)
      }else{
        source.type='sine';source.frequency.setValueAtTime(f,at+delay);source.frequency.exponentialRampToValueAtTime(f*.82,at+delay+dur)
        source.connect(gain)
      }
      gain.gain.setValueAtTime(vol,at+delay);gain.gain.exponentialRampToValueAtTime(.0001,at+delay+dur)
      gain.connect(ctx.destination);source.start(at+delay);source.stop(at+delay+dur)
    }
    if(kind==='tile'){strike(2400,0,.07,.48,true);strike(760,0,.054,.14);strike(1200,.055,.06,.24,true)}
    else if(kind==='win'){strike(1240,0,.65,.09);strike(1860,0,.51,.03);strike(2930,0,.36,.05)}
    else if(kind==='turn'){strike(925,0,.26,.11);strike(1800,0,.12,.04)}
    else{strike(490,0,.065,.075);strike(1780,0,.036,.14,true)}
  }catch{}
}
function modal(title,body,type=''){
  overlay.innerHTML=`<div class="veil"><div class="modal ${type}" role="dialog" aria-modal="true" aria-label="${title}">
    <header><h2>${title}</h2>${round('close','close','关闭')}</header><div class="content">${body}</div></div></div>`
}
function close(){panel='';overlay.innerHTML='';if(solo)runAI()}
const soundBtn=()=>round('sound',sound?'volume':'mute',sound?'关闭音效':'开启音效')
function lobby(){
  const resume=read('last')
  app.innerHTML=`<div class="lobby"><picture><source media="(max-aspect-ratio: 1/1)" srcset="./portrait.webp"><img src="./hall.webp" alt="四方雀馆"></picture>
  <div class="glints">${[0,1,2,3,4,5,6].map(i=>`<i style="--i:${i}"></i>`).join('')}</div>
  <header class="lobbybar"><div>${btn('profile',`${avatar(profile.avatar)}<span>${esc(profile.name)}</span>${ic('pen')}`,'profile')}</div>
    <div>${soundBtn()}${document.fullscreenEnabled?round('screen','fullscreen','切换全屏'):''}</div></header>
  <div class="homeactions"><div class="cta">
  ${btn('create',`<span class="gameico">${tile(31)}<b>${ic('plus')}</b></span>创建房间`,'big gold')}
  ${btn('join',`<span class="gameico duo">${tile(32)}${tile(4)}</span>加入房间`,'big jade')}</div>
  <div class="secondary">${btn('solo',ic('solo')+'单人练习')}${btn('guide',ic('book')+'玩法说明')}</div></div>
  ${resume&&resume.time>Date.now()-86400000?btn('resume','回到房间 '+esc(resume.code),'resume',resume.code):''}</div>`
}
function showProfile(){
  panel='profile'
  modal('我的资料',`<div class="avatars">${faces.slice(0,8).map((_,i)=>btn('avatar',avatar(i),edit.avatar===i?'chosen':'',i,`aria-label="头像 ${i+1}"`)).join('')}</div>
  <label class="field">牌桌昵称<input autocomplete="nickname" id="name" maxlength="8" value="${esc(edit.name)}" placeholder="起个昵称，最多 8 个字"></label>
  ${btn('saveprofile','保存','primary gold')}`)
}
const choices=active=>`<div class="modes">${Object.entries(modes).map(([id,m])=>btn('mode',`${tile(m.icon)}<strong>${m.name}</strong><small>${m.title}</small>`,id===active?'chosen':'',id,`aria-pressed="${id===active}"`)).join('')}</div>`
function setting(id,label){return btn('toggle',`${label}<i></i>`,'toggle '+(opt[id]?'on':''),id,`role="switch" aria-checked="${opt[id]}"`)}
function how(m,o){
  return [(m==='sc'?(o.exchange?'换三张 · 定缺':'定缺')+' · 血战到底':m==='classic'?'带风牌 · 可七对':[o.open?'须开门':'可门清',o.strict?'限牌型':'不限牌型'].join(' · ')),o.selfOnly?'仅自摸':'可点炮'].join(' · ')
}
function setup(){
  const training=panel==='solo'
  modal(training?'单人练习':'创建房间',`${choices(mode)}
  <div class="explain">${modes[mode].size} 张　${mode==='sc'?'不吃牌，三家胡或牌摸完为止':mode==='ne'?'万筒条加红中，可吃碰杠':'万筒条加风箭，可吃碰杠'}</div>
  <div class="settings">${mode==='sc'?setting('exchange','开局换三张'):mode==='ne'?setting('open','胡牌须开门')+setting('strict','至少两门、带幺九或中、有刻有顺'):''}${setting('selfOnly','仅限自摸')}</div>
  ${btn('submit',training?'开始练习':'创建好友房','primary gold')}
  <p class="foot">${training?'和三位电脑牌友练习，出牌不限时':'可邀请 1 至 3 位好友，开局时电脑补齐空位'}</p>`,'setupbox')
}
function rules(){
  const m=modes[guide]
  modal('玩法说明',`${!room?choices(guide):`<div class="explain">${m.name} · ${how(room.mode,room.options)}</div>`}
  <article><h3>${m.title} · ${m.size} 张</h3>
  ${m.rules.map(l=>`<p>${l}</p>`).join('')}
  <h3>怎样胡牌</h3><div class="sample">${[[0,1,2],[2,3,4],[10,11,12],[14,14,14],[15,15]].map(arr=>`<span>${tiles(arr)}</span>`).join('')}</div>
  <p>通常为四组顺子、刻子或杠，再加一对将。联机出牌限时 30 秒，吃碰杠胡限时 15 秒。超时由电脑代打。${guide!=='sc'?'同一张牌按胡、碰杠、吃的顺序处理，胡牌按座次截胡。':''}</p>
  <h3>本馆简化积分</h3><p>底分 1 分。对对胡、七对、杠上花、抢杠胡和每个杠各翻倍，清一色乘四，每家每次最多付 16 分。自摸由未胡各家付分，点炮由出牌人付分。流局不另计，下一局轮庄。</p>
  <p>只记录本桌娱乐积分。${guide==='sc'?'不另计查花猪、查大叫和刮风下雨。':''}房间闲置 24 小时后失效。</p></article>`,'rules')
}
function joinPanel(code=''){
  panel='join'
  modal('加入房间',`<label class="field">输入好友的 6 位房间号<input class="digits" type="text" id="code" maxlength="6" inputmode="numeric" placeholder="000000" value="${esc(code)}"></label>
  ${btn('submit','加入房间','primary jade')}
  <p class="foot">使用「${esc(profile.name)}」加入牌局</p>`)
}


const nav=()=>`<header class="bar"><div>${round('back','exit','离开房间')}${solo?'<b>练习桌</b>':btn('copy',room.code+ic('copy'),'code')}<span class="net" id="net">${netFail?'重连中':''}</span></div>
  <div>${room.game?round('log','log','出牌记录'):''}${round('guide','book','玩法说明')}${soundBtn()}</div></header>`
function waiting(){
  const r=room,n=r.members.filter(Boolean).length
  app.innerHTML=`<div class="waiting">${nav()}
  <div class="lounge">
  <h1>${modes[r.mode].name}<small> · ${modes[r.mode].title}</small></h1><p>${how(r.mode,r.options)}</p>
  ${btn('copy',`<span>房间号</span><b>${r.code}</b>${ic('copy')}`,'number')}
  <div class="chairs">${r.members.map((m,i)=>m?
    `<div class="chair">${avatar(m.avatar)}<b>${esc(m.name)}</b><small>${m.online?(i===r.host?'房主':'已入座'):'离线'}${i===r.seat?' · 我':''}</small></div>`:
    btn('copy',`<i>${ic('plus')}</i>邀好友`,'chair vacant')).join('')}</div>
  <div class="barbtn">${btn('copy','邀请好友','primary jade')}${r.host===r.seat?btn('start','开始游戏','primary gold'):''}</div>
  <p class="foot">${n} / 4 人入座　${r.host!==r.seat?'等待房主开局':n===4?'好友已到齐，可以开局了':'开局时空位由电脑补齐'}</p>
  </div></div>`
}
const wind=i=>winds[i]
const gscore=(r,i)=>r.members[i].score+(r.game.phase==='end'?0:r.game.players[i].score)
const playerName=i=>room.members[i].name
function melds(p){return p.melds.map(m=>`<span class="combo">${tiles(m.tiles)}</span>`).join('')}
function who(i,pos) {
  const g=room.game,p=g.players[i],m=room.members[i], current=g.phase==='turn'&&g.turn===i
  const status=!m.online?'离线':p.won?'已胡':(g.phase==='exchange'||g.phase==='lack')&&p.ready?'已选':p.lack!==null?'缺'+suit[p.lack]:''
  return `<div class="player ${pos} ${current?'active':''} ${p.won?'won':''}">
  <div class="person">${avatar(m.avatar)}<div class="name"><span>${esc(m.name)}${m.bot?'<em>电脑</em>':''}</span><b>${wind(i)}${i===g.dealer?'<em class="dealer">庄</em>':''} <u>${plus(gscore(room,i))}</u>${status?`<em class="playerstate">${status}</em>`:''}</b></div></div>
  ${i!==room.seat?`<div class="pack">${melds(p)}<span class="hiddenhand">${Array.from({length:p.count},()=>tile(-1)).join('')}</span></div>`:''}</div>`
}
function river(i,pos){
  const g=room.game, d=g.players[i].discards
  return `<div class="river ${pos} ${d.length>24?'dense':''}">${d.map((t,j)=>tile(t,i===g.last?.seat&&!g.last.rob&&j===d.length-1?'latest':'')).join('')}</div>`
}
function center(){
  const r=room,g=r.game,c=r.seat
  return `<div class="arena"><div class="mandala"></div>
    ${river(c,'south')}${river((c+1)%4,'east')}${river((c+2)%4,'north')}${river((c+3)%4,'west')}
    <div class="dial">${seats.map((v)=>{const i=(c+v)%4;return `<span class="w${v} ${g.phase==='turn'&&g.turn===i?'lit':''}">${wind(i)}</span>`}).join('')}
    <div class="inner"><b>${g.remaining}</b><small>余牌</small></div></div>
    </div>`
}
function handUI(){
  const g=room.game,p=g.players[room.seat],a=g.actions
  const canSelect=a.some(o=>o.type==='discard'),ex=g.phase==='exchange'&&a.length>0
  const forced=canSelect&&p.hand.some(t=>Math.floor(t/9)===p.lack)
  return `<div class="hand ${read('wide',true)?'bigtiles':''} ${p.hand.length<=7?'short':''}">${p.hand.map((t,i)=>{
    const enabled=ex||a.some(o=>o.type==='discard'&&o.tile===t)
    let cls=`handbtn ${selected.includes(i)?'picked':''} ${!enabled&&forced?'blocked':''} ${i===p.hand.length-1&&p.drawn!==null?'drawn':''} ${g.tips[t]?'listening':''}`
    return btn('tile',tile(t),cls,i,`aria-label="${tn(t)}" aria-pressed="${selected.includes(i)}"`)
  }).join('')}</div>`
}
function tipline(){
  const g=room.game,p=g.players[room.seat],n=g.actions.length,t=p.hand[selected[0]]
  if(g.phase==='end')return g.reason
  if(g.phase==='exchange')return n?`换三张 · 选三张同花色牌（${selected.length}/3）`:'等待其他玩家换牌'
  if(g.phase==='lack')return n?'定缺 · 选一门要先打完的花色':'等待其他玩家定缺'
  if(p.won)return '已胡牌，等待本局结束'
  if(g.phase==='claim'&&n)return `${wind(g.last.seat)}家${g.last.rob?'补杠':'打出'} ${tn(g.last.tile)}`
  if(n&&t!==undefined)return `再点一次，打出${tn(t)}`
  if(n&&g.actions.some(a=>a.type==='hu'))return '可以自摸了！'
  if(n&&p.hand.some(t=>Math.floor(t/9)===p.lack))return '请先打完'+suit[p.lack]+"牌"
  if(n)return '轮到你了 · 点两次出牌'
  if(g.phase==='claim')return '等待其他玩家响应'
  return `${wind(g.turn)}家出牌中`
}
function actionsUI(){
  const g=room.game,p=g.players[room.seat],a=g.actions
  let actions=''
  if(a.length){
    if(g.phase==='exchange')actions=btn('suggest','推荐','action plain')+btn('exchange','换三张','action gold','',selected.length===3?'':'disabled')
    else if(g.phase==='lack')actions=a.map((x,i)=>btn('move',`缺${suit[x.suit]} <small>${p.hand.filter(t=>Math.floor(t/9)===x.suit).length}张</small>`,'action gold',i)).join('')
    else {
      actions=a.map((x,i)=>x.type==='discard'?'':btn('move',
        (x.type==='chi'?`<span class="run">${tiles(x.tiles)}</span>`:['angang','bugang'].includes(x.type)?tile(x.tile):'')+
        (x.type==='hu'&&g.phase==='turn'?'自摸':labels[x.type]),
        `action ${x.type==='hu'?'red':x.type==='pass'?'plain':'gold'}`,i)).join('')
      if(selected.length&&g.phase==='turn')actions+=btn('discard','出牌','action gold')
    }
  }
  const waits=selected.length&&g.phase==='turn'?g.tips[p.hand[selected[0]]]:g.waits
  return `<div class="control"><div class="turntip ${a.length?'now':''}">${!solo&&a.length?'<b id="clock"></b>':''}${tipline()}</div>
  ${waits?.length?`<div class="waits">听 ${tiles(waits)}</div>`:''}
  ${actions?`<div class="actions">${actions}</div>`:''}</div>`
}
function table(){
  const r=room,g=r.game,c=r.seat,p=g.players[c]
  const say=r.say&&Date.now()+delta-r.say.at<4500?r.say:null
  const current=g.last&&!p.won&&['turn','claim'].includes(g.phase)?g.last:null
  const last=current?`${current.seat}:${current.tile}:${g.log.at(-1)}:${g.remaining}`:''
  app.innerHTML=`<div class="table">${nav()}<div class="info">${modes[r.mode].title} · 第 ${r.round} 局</div>
    <div class="tablearea">${center()}
    ${who((c+2)%4,'top')}${who((c+1)%4,'right')}${who((c+3)%4,'left')}
    ${current?`<div class="out ${last!==animLast?'fresh':''}">${tile(current.tile)}<b>${wind(current.seat)}家${current.rob?'补杠':''}</b></div>`:''}
    </div>
    <div class="tray"><div class="row">${who(c,'self')}<div class="mymelds">${melds(p)}</div>
    <div class="options">${btn('resize',read('wide',true)?'单排':'双排','arrange')}${solo?'':round('chat','chat','快捷聊天')}</div></div>
    <div id="playzone">${actionsUI()}${handUI()}</div></div>
    ${say?`<div class="speech" id="talk">${esc(playerName(say.seat))}　${say.text}</div>`:''}
    </div>`
  animLast=last
  if(g.phase==='end'&&panel!=='log'&&panel!=='back'&&panel!=='guide')settle()
  if(g.phase!=='end'&&panel==='end')close()
  clock()
}
function settle(){
  panel='end'
  const g=room.game
  modal('第 '+room.round+' 局 · '+(g.wins.length?'本局结算':'流局'),
    `<div class="results">${seats.slice().sort((i,j)=>g.players[j].score-g.players[i].score).map(i=>{
      const p=g.players[i],w=g.wins.find(x=>x.seat===i)
      return `<div class="scoreline"><div>${avatar(room.members[i].avatar)}<b>${esc(playerName(i))}${i===room.seat?'（我）':''}</b>
      <strong class="${p.score>0?'up':''}">${plus(p.score)}</strong><small>累计 ${plus(room.members[i].score)}</small></div>
      ${w?`<p>${w.labels.join(' · ')}　${w.seat===w.from?'':esc(playerName(w.from))+'点炮'}</p>`:''}
      <div class="reveal">${melds(p)}${tiles(p.hand)}${w&&w.from!==i?tile(w.tile,'woncard'):''}</div></div>`}).join('')}</div>
    <div class="barbtn">${btn('back','离开','primary plain')}${room.host===room.seat?btn('again','再来一局','primary gold'):'<b>等待房主继续</b>'}</div>`,'resultsbox')
}
function clock(){
  if($('clock'))$('clock').textContent=Math.max(0,Math.ceil((room.deadline-Date.now()-delta)/1000))+'s'
  if($('talk')&&Date.now()+delta-room.say.at>4500)$('talk').remove()
}
setInterval(clock,250)
function renderRoom(r){
  if(!room||r.seq!==room.seq){selected=[]}
  const g=r.game,lg=g?.log.at(-1)||''
  const old=room?.game
  if(g){
    if(g.wins.length>(old?.wins.length||0)||g.phase==='end'&&old?.phase!=='end')fx('win')
    else if(lg!==lastPlay){fx('tile');if(/碰|杠|吃|胡|自摸|换三张/.test(lg))notify(lg,1500)}
    if(g.actions.length&&(!old?.actions.length||old.phase!==g.phase))setTimeout(()=>fx('turn'),100)
    lastPlay=lg
  }
  room=r
  if(g)table();else waiting()
}
function localStart(){
  const round=(solo?room.round:0)+1
  const members=solo?room.members:[{...profile,score:0,online:true},...['团团','小橘','阿松'].map((name,j)=>({name,avatar:[1,3,5][j],score:0,online:true,bot:true}))]
  solo=newGame(mode,opt,(round-1)%4)
  room={members,host:0,round,mode,options:opt,seat:0,seq:0}
  close();localRender()
}
function localRender(){
  if(solo.phase==='end')solo.players.forEach((p,i)=>room.members[i].score+=p.score)
  const g=view(solo,0)
  renderRoom({...room,game:g,seq:room.seq+1})
  runAI()
}
function runAI(){
  clearTimeout(aiId)
  if(!solo||panel||solo.phase==='end'||legal(solo,0).length)return
  aiId=setTimeout(()=>{
    if(!solo||panel)return
    for(let i=1;i<=3;i++){
      const a=auto(solo,i)
      if(a){
        const prev=solo.phase
        step(solo,i,a)
        if(prev!==solo.phase||prev==='turn')break
      }
    }
    localRender()
  },['exchange','lack'].includes(solo.phase)?480:770)
}
function zone(){
  if(!$('playzone'))return
  $('playzone').innerHTML=actionsUI()+handUI();clock()
}
function doMove(a){
  if(!a||busy)return
  selected=[]
  if(solo){step(solo,0,a);localRender()}
  else transmit('play',{action:a,seq:room.seq})
}
function choose(i){
  const g=room.game,a=g.actions,p=g.players[room.seat],v=p.hand[i]
  if(!a.length)return
  if(g.phase==='exchange'){
    if(selected.includes(i))selected=selected.filter(x=>x!==i)
    else if(selected.length===3)return notify('已选三张，可再点一下取消')
    else if(selected.length&&Math.floor(p.hand[selected[0]]/9)!==Math.floor(v/9))return notify('换出的三张牌要同一花色')
    else if(p.hand.filter(t=>Math.floor(t/9)===Math.floor(v/9)).length<3)return notify('这门牌不足三张')
    else selected.push(i)
  }else if(g.phase==='turn'){
    const out=a.find(o=>o.type==='discard'&&o.tile===v)
    if(!out)return notify('请先出'+suit[p.lack]+"牌")
    if(selected[0]===i)return doMove(out)
    selected=[i]
  }else return
  zone()
}
function suggest(){
  const g=room.game,p=g.players[room.seat]
  const a=auto({players:g.players,phase:g.phase,choices:[null,null,null,null],mode:g.mode,options:g.options},room.seat)
  selected=[]
  for(const t of a.tiles)selected.push(p.hand.findIndex((x,j)=>x===t&&!selected.includes(j)))
  zone()
}


function updateURL(code){
  const u=new URL(location.href)
  if(code)u.searchParams.set('room',code);else u.searchParams.delete('room')
  try{history.replaceState(null,'',u.href)}catch{}
}
function exitRoom(keep=false){
  if(room&&!solo&&!keep){save('seat'+room.code,null);save('last',null)}
  room=null;solo=null;selected=[];netFail=false;lastPlay='';animLast='';token=''
  clearTimeout(pollId);clearTimeout(aiId);callNo++
  close();updateURL();lobby()
}
async function transmit(op,extra={}){
  const passive=op==='poll'
  if(busy)return
  const serial=++callNo, code=extra.code||room?.code
  clearTimeout(pollId)
  if(!passive){busy=true;document.body.classList.add('loading')}
  const start=Date.now()
  try{
    const resp=await roomRequest({op,code,token,...profile,...extra})
    const data=await readRoomJSON(resp)
    if(callNo!==serial)return
    if(!resp.ok){
      if(resp.status===404&&op==='join'&&read('last')?.code===code){
        save('last',null);save('seat'+code,null);updateURL();lobby()
      }
      if((resp.status===403||resp.status===404)&&passive){
        save('last',null);exitRoom();notify(data.error);return
      }
      if(resp.status>=500)throw Error('offline')
      notify(data.error||'操作失败')
      if(op==='play')zone()
      return
    }
    delta=data.now-(start+Date.now())/2
    if(netFail){netFail=false;if($('net'))$('net').textContent=''}
    if(data.left){exitRoom();return}
    if(data.room){
      const r=data.room
      if(!room||op==='join'||op==='create'){
        save('seat'+r.code,token)
        save('last',{code:r.code,time:Date.now()});updateURL(r.code);close()
      }
      if(passive && room && r.rev>=room.rev && JSON.stringify({...r,rev:0})===JSON.stringify({...room,rev:0})){
        room.rev=r.rev
      } else if(!passive||!room||r.rev>=room.rev)renderRoom(r)
    }
  }catch(err){
    if(serial!==callNo)return
    if(room){
      netFail=true
      if($('net'))$('net').textContent='重连中'
      if(op==='leave'){exitRoom(true);notify('已返回大厅，座位暂时保留');return}
      if(!passive)notify('网络不稳定，正在同步牌桌')
    }else{
      panel='network'
      const reason=String(err?.message||'联机请求失败').slice(0,160)
      modal('连接不到牌桌',`<p>${nativeQk?'未能连接独立牌桌服务。请点击联网检测查看实际网络状态。':'请检查手机网络后重试。'}</p><p class="foot">${esc(reason)} · ${esc(networkInfo())}</p>${btn('netcheck','检测联机网络','primary jade')}${btn('close','返回大厅','primary plain')}`)
    }
  }finally{
    if(!passive){busy=false;document.body.classList.remove('loading')}
    if(room&&!solo&&serial===callNo){
      const delay=netFail?2300:document.hidden?5500:!room.game||room.game.phase==='end'?1500:room.game.actions.length?1100:700
      pollId=setTimeout(()=>transmit('poll',{rev:room.rev}),delay)
    }
  }
}
function enter(code){
  if(!/^[1-9][0-9]{5}$/.test(code))return notify('请输入正确的 6 位房间号')
  token=read('seat'+code)||newKey()
  transmit('join',{code})
}
function submit(){
  if(panel==='join'){enter($('code').value.trim());return}
  if(panel==='profile'){
    const name=$('name').value.replace(/[^\p{L}\p{N}_·-]/gu,'').slice(0,8)
    if(!name)return notify('请输入中文、字母或数字昵称')
    Object.assign(profile,{name,avatar:edit.avatar})
    save('profile',profile);close();lobby();return
  }
  if(panel!=='create'&&panel!=='solo')return
  save('config',{mode,options:opt})
  if(panel==='solo')localStart()
  else{token=newKey();transmit('create',{mode,options:opt})}
}
function invite(){
  const url=new URL('https://bu-qi.github.io/games/sifang-mahjong/')
  url.searchParams.set('room',room.code)
  const invitation=nativeQk?`四方雀馆 · ${modes[room.mode].name}\n房间号 ${room.code}\n在 QkPay 小程序内打开四方雀馆 → 加入房间 → 输入房间号`:`四方雀馆 · ${modes[room.mode].name}\n房间号 ${room.code}\n${url.href}`
  const fallback=()=>{
    panel='copy'
    modal('邀请好友',`<p>长按复制以下内容，发给牌友</p><textarea id="inv" readonly>${esc(invitation)}</textarea>`)
    $('inv').select()
  }
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(invitation).then(()=>notify('已复制房间号和邀请链接')).catch(fallback)
  else fallback()
}
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='visible'&&room&&!solo&&!busy)transmit('poll')
})
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&['join','profile'].includes(panel)&&!e.isComposing&&!busy)submit()
  if(e.key==='Escape'&&panel&&!busy){close();if(room?.game?.phase==='end')settle()}
})
document.addEventListener('input',e=>{if(e.target.id==='code')e.target.value=e.target.value.replace(/\D/g,'').slice(0,6)})
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-do]')
  if(busy)return
  if(!b){
    if(e.target.classList.contains('veil')){close();if(room?.game?.phase==='end')settle()}
    return
  }
  const op=b.dataset.do,k=b.dataset.key,i=Number(k)
  if(op!=='sound')fx()
  switch(op){
    case 'create':case 'solo':panel=op;setup();break
    case 'join':joinPanel();$('code').focus();break
    case 'resume':enter(k);break
    case 'netcheck':await networkCheck();break
    case 'mode':
      if(panel==='guide'){guide=k;rules()}else{mode=k;setup()}
      break
    case 'toggle':opt[k]=!opt[k];setup();break
    case 'profile':edit={...profile};showProfile();break
    case 'avatar':edit={name:$('name').value,avatar:i};showProfile();break
    case 'guide':panel='guide';guide=room?.mode||mode;rules();break
    case 'screen':
      try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}
      catch{notify('当前浏览器不支持全屏')}break
    case 'sound':
      sound=!sound;save('sound',sound);fx()
      b.innerHTML=ic(sound?'volume':'mute');b.setAttribute('aria-label',b.title=sound?'关闭音效':'开启音效')
      notify(sound?'音效已打开':'音效已关闭',1200);break
    case 'close':
      close()
      if(room?.game?.phase==='end')settle()
      break
    case 'submit':case 'saveprofile':submit();break
    case 'back':
      panel='back'
      modal('离开牌桌？',`<p>${solo?'本次练习进度将结束。':room.game&&room.game.phase!=='end'?'电脑将接替你的座位。只想暂时离开时，关闭页面后可在原浏览器重连。':'你将离开这个房间。'}</p>
      <div class="barbtn">${btn('close','留下','primary plain')}${btn('leave','离开','primary gold')}</div>`)
      break
    case 'leave':if(solo)exitRoom();else transmit('leave');break
    case 'copy':invite();break
    case 'start':transmit('start');break
    case 'again':if(solo)localStart();else transmit('again');break
    case 'tile':choose(i);break
    case 'move':doMove(room.game.actions[i]);break
    case 'exchange':doMove({type:'exchange',tiles:selected.map(j=>room.game.players[room.seat].hand[j])});break
    case 'suggest':suggest();break
    case 'discard':if(selected.length)choose(selected[0]);break
    case 'resize':save('wide',!read('wide',true));table();break
    case 'chat':
      panel='chat';modal('快捷聊天',`<div class="chatlist">${texts.map((s,j)=>btn('say',s,'',j)).join('')}</div>`);break
    case 'say':close();transmit('say',{text:texts[i]});break
    case 'log':
      panel='log';modal('本局记录',`<section class="detail">${room.members.map((m,j)=>`<div>${wind(j)} · ${esc(m.name)} <strong>${plus(gscore(room,j))}</strong></div>`).join('')}</section><ol>${room.game.log.slice().reverse().map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`);break
  }
})
lobby()
if(/^\d{6}$/.test(inviteCode())){
  if(read('seat'+inviteCode()))enter(inviteCode())
  else joinPanel(inviteCode())
}


})();
