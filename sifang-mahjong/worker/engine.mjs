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

export function newGame(mode, options={}, dealer=0) {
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

export function legal(g,i) {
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
export function step(g,i,action) {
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

export function view(g,seat) {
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
export function auto(g,i) {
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
