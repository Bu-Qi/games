'use strict'
const C=require('../engine.js');
const assert=require('node:assert/strict');
const n=Number(process.argv[2]??100);
const random=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const counts=s=>{
  const count=Array(C.types[s.level]).fill(0);
  for(const k of s.board)if(k!=null)count[k]++;
  for(const t of s.tray)count[t.k]++;
  return count;
};
const stats={solvedInitial:0, solvedShuffle:0,checks:0,undoMatch:0,undoLoss:0,undoWon:0,exhaustedUndo:0,magnet:0,magnetFromPair:0,magnetWon:0,badPick:0,lost:0,matchOnSeventh:0,randomPlays:0};
for(let level=0;level<C.levels;level++){
  const shape=C.layout(level),N=shape.length;
  assert.equal(N%3,0);
  for(let id=0;id<N;id++){
    const p=shape[id];
    assert.equal(p.id,id);
    for(const q of shape){
      const overlap=Math.abs(q.x-p.x)<2 && Math.abs(q.y-p.y)<2;
      if(q.z===p.z && q.id!==p.id) assert(!overlap);
      assert.equal(p.over.includes(q.id),overlap&&q.z>p.z);
    }
  }
  const check=s=>{
    stats.checks++;
    assert.equal(s.board.length,N);
    assert(s.undo.length<=3);
    assert(s.tray.length<=7);
    assert(s.board.every(k=>k===null||(Number.isInteger(k)&&k>=0&&k<C.types[level])));
    let occupied=0;
    const seen=new Set();
    let prev=-1;
    for(const t of s.tray){
      assert.equal(s.board[t.id],null);
      if(prev!==t.k)assert(!seen.has(t.k));
      seen.add(t.k);prev=t.k;
      assert(s.tray.filter(x=>x.k===t.k).length<3);
    }
    for(const ct of counts(s)){assert.equal(ct%3,0);occupied+=ct;}
    assert.equal(C.progress(s),(N-occupied)/3);
    assert.equal(C.status(s),occupied===0?'won':s.tray.length===7?'lost':'playing');
    if(occupied>0)assert(shape.some(p=>C.available(s.board,p)));
  };
  let bright=0,startTriples=0,maxTray=0,greedyWins=0;
  const solve=(s,order)=>{
    assert.equal(new Set(order).size,order.length);
    assert.equal(order.length,s.board.filter(k=>k!==null).length);
    for(const id of order){
      assert.equal(C.status(s),'playing');
      const p=shape[id];
      assert(C.available(s.board,p)&&p.over.every(i=>s.board[i]===null));
      const k=s.board[id],same=s.tray.filter(t=>t.k===k).length,old=C.progress(s);
      const r=C.play(s,shape,id);
      assert.equal(r.k,k);assert.equal(r.interim[r.at].id,id);
      assert.equal(r.matched,same===2);assert.equal(C.progress(s),old+Number(r.matched));
      if(r.interim.length===7){assert(r.matched);stats.matchOnSeventh++;}
      check(s);maxTray=Math.max(maxTray,s.tray.length);
    }
    assert.equal(C.status(s),'won');assert.equal(C.progress(s),N/3);
  }
  for(let j=1;j<=n;j++){
    const seed=level*100000+j;
    const rng=random(seed);
    const a=C.generate(level,random(seed));const s=C.start(level,rng);
    assert.deepEqual(a.board,s.board);assert.deepEqual(a.board,s.initial);
    const open=shape.filter(p=>C.available(s.board,p));bright=open.length;
    if(open.find(p=>open.filter(q=>s.board[p.id]===s.board[q.id]).length>=3))startTriples++;
    const invalid=shape.find(p=>!C.available(s.board,p));assert(invalid);
    const before=structuredClone(s);
    for(const id of [-1,N,invalid.id]){
      assert.equal(C.play(s,shape,id),null);stats.badPick++;
    }
    assert.equal(C.undo(s),undefined);assert.equal(C.magnet(s,shape),undefined);
    assert.deepEqual(s,before);
    solve(s,a.order);stats.solvedInitial++;
    const won=structuredClone(s);
    assert(C.undo(won));assert.equal(C.status(won),'playing');stats.undoWon++;check(won);
    const back=C.retry(s);
    for(const id of a.order){
      const prev={tray:back.tray.slice(),board:back.board.slice()};
      const played=C.play(back,shape,id);
      if(played.matched){
        const beforeScore=C.progress(back);
        assert.equal(C.undo(back).id,id);
        assert.deepEqual(back.tray,prev.tray);assert.deepEqual(back.board,prev.board);
        assert.equal(C.progress(back),beforeScore-1);check(back);
        assert(C.play(back,shape,id).matched);check(back);
        stats.undoMatch++;break;
      }
    }
    const fresh=C.retry(s);
    assert.deepEqual(fresh,before);
    const shuffled=structuredClone(fresh);
    const turns=Math.floor(rng()*(N-1));
    for(let m=0;m<turns;m++) C.play(shuffled,shape,a.order[m]);
    check(shuffled);
    let cnt=counts(shuffled);
    if(shuffled.tray.length){
      const pair=shuffled.tray.find((t,i,arr)=>i&&t.k===arr[i-1].k);
      const key=pair?.k??shuffled.tray[0].k;
      const mag=C.magnet(shuffled,shape);
      stats.magnet++;if(pair)stats.magnetFromPair++;
      assert.equal(mag.k,key);assert.equal(mag.picked.length,pair?1:2);
      cnt[key]-=3;
      assert.deepEqual(counts(shuffled),cnt);
      assert.equal(C.magnet(shuffled,shape),undefined);
      assert.equal(C.undo(shuffled),undefined);check(shuffled);
      if(C.status(shuffled)==='won')stats.magnetWon++;
    }
    if(C.status(shuffled)==='playing'){
      const route=C.shuffle(shuffled,shape,rng);
      const first=structuredClone(shuffled);
      assert.deepEqual(counts(first),cnt);
      assert.equal(first.tray.length,0);assert.equal(first.undo.length,0);assert.equal(first.uses[1],1);
      solve(first,route);stats.solvedShuffle++;
      const stop=Math.floor(rng()*route.length);
      for(const id of route.slice(0,stop))C.play(shuffled,shape,id);
      const second=C.shuffle(shuffled,shape,rng);assert.equal(shuffled.uses[1],0);
      assert.equal(C.shuffle(shuffled,shape,rng),undefined);
      solve(shuffled,second);stats.solvedShuffle++;
      assert.deepEqual(C.retry(shuffled),before);
    }
    const choose=(t,greedy=false)=>{
      const free=shape.filter(p=>C.available(t.board,p));
      const matches=p=>t.tray.filter(c=>c.k===t.board[p.id]).length;
      const freq=p=>free.filter(q=>t.board[p.id]===t.board[q.id]).length;
      const score=p=>matches(p)+Math.min(3,matches(p)+freq(p))*4;
      const best=greedy?Math.max(...free.map(score)):0;
      const list=greedy?free.filter(p=>score(p)===best):free;
      return list[Math.floor(rng()*list.length)].id;
    };
    const greedy=C.retry(s);
    while(C.status(greedy)==='playing')C.play(greedy,shape,choose(greedy,true));
    if(C.status(greedy)==='won')greedyWins++;
    const rand=C.retry(s),snapshots=[];
    while(C.status(rand)==='playing'){
      const id=choose(rand);
      snapshots.push({id,board:rand.board.slice(),tray:rand.tray.slice()});
      const r=C.play(rand,shape,id);
      assert(r);
      stats.randomPlays++;check(rand);
      assert.equal(C.play(rand,shape,id),null);
      snapshots.at(-1).matched=r.matched;
    }
    if(C.status(rand)==='lost'){
      stats.lost++;
      const blocked=structuredClone(rand);
      assert.equal(C.play(rand,shape,choose(rand)),null);assert.deepEqual(rand,blocked);
      const rescue=C.shuffle(blocked,shape,rng);
      solve(blocked,rescue);stats.solvedShuffle++;
      stats.undoLoss++;
    }
    for(let u=0;u<3;u++){
      const last=snapshots.pop();
      if(last.matched)stats.undoMatch++;
      assert.equal(C.undo(rand).id,last.id);
      assert.deepEqual(rand.board,last.board);assert.deepEqual(rand.tray,last.tray);check(rand);
    }
    assert.equal(C.undo(rand),undefined);
    assert(C.play(rand,shape,choose(rand)));
    assert.equal(C.undo(rand),undefined);stats.exhaustedUndo++;
    assert.deepEqual(C.retry(rand),before);
  }
  console.log({level:level+1,N,bright,startTriples,maxTray,greedyWins,n});
}
console.log(stats);
