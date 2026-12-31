import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newGame,legal,view,auto,step} from '../worker/engine.mjs';

const seats=[0,1,2,3];
const action=(g,i,type,tile)=>legal(g,i).find(a=>a.type===type && (tile===undefined || a.tile===tile));
function play(g,i,type,tile) {
  const a=action(g,i,type,tile);
  assert.ok(a,'expected '+type+' for seat '+i);
  return step(g,i,a);
}
function fixture(mode='classic',options={}) {
  const g=newGame(mode,options);
  g.phase='turn';g.turn=0;
  for (const p of g.players) {
    p.hand=[];p.drawn=null;p.lack=mode==='sc'?2:null;
  }
  return g;
}
function onTurn(g,hand,drawn) {
  g.players[0].hand=[...hand,drawn];
  g.players[0].drawn=drawn;
  return g;
}
const chi={type:'chi',from:1,tiles:[0,1,2]};
const peng={type:'peng',from:1,tiles:[2,2,2]};
const waiting=[0,1,2, 3,4,5, 9,10,11, 12,13,14, 16];

test('tile pools, dealer and hidden information',()=>{
  for(const [mode,size] of [['sc',108],['ne',112],['classic',136]]) {
    const g=newGame(mode,{},2);
    const all=[...g.wall,...g.players.flatMap(p=>p.hand)];
    assert.equal(all.length,size);
    assert.equal(new Set(all).size,size/4);
    assert.equal(all.includes(31), mode!=='sc');
    assert.equal(all.includes(32),mode==='classic');
    const v=view(g,1);
    assert.equal(v.dealer,2);
    assert.equal(v.players[2].count,mode==='sc'?13:14);
    assert.equal(v.players[2].drawn,null);
    assert.deepEqual(v.players[2].hand,[]);
    assert.equal(v.players[1].hand.length,13);
    for(const key of ['wall','choices','claim']) assert.ok(!(key in v));
  }
});

test('exchange checks multiplicities and suit, waits for all four selections, keeps lack secret',()=>{
  const g=newGame('sc');
  assert.equal(g.phase,'exchange');
  const before=g.players.map(p=>p.hand.slice());
  assert.throws(()=>step(g,0,{type:'exchange',tiles:[0,9,18]}));
  assert.throws(()=>step(g,0,{type:'exchange',tiles:[1,1,1,1]}));
  for(const i of seats) {
    const a=auto(g,i);
    assert.equal(new Set(a.tiles.map(t=>Math.floor(t/9))).size,1);
    step(g,i,{...a,tiles:a.tiles.slice().reverse()});
    if(i!==3) {
      assert.deepEqual(g.players.map(p=>p.hand),before);
      assert.equal(legal(g,i).length,0);
    }
  }
  assert.equal(g.phase,'lack');
  assert.deepEqual(g.players.flatMap(p=>p.hand).sort(),before.flat().sort());
  step(g,1,{type:'lack',suit:1});
  assert.equal(view(g,0).players[1].lack,null);
  assert.equal(view(g,0).players[1].ready,true);
  for(const i of [0,2,3]) step(g,i,{type:'lack',suit:2});
  assert.equal(g.phase,'turn');
  assert.equal(g.players[0].hand.length,14);
  assert.equal(view(g,0).players[1].lack,1);
});

test('Sichuan must discard missing suit, no chi, no pung of a missing suit, no forged actions',()=>{
  const g=onTurn(fixture('sc'),waiting,18);
  g.players[1].hand=[19,20];
  g.players[2].hand=[18,18];
  assert.deepEqual(legal(g,0),[{type:'discard',tile:18}]);
  const snapshot=JSON.stringify(g);
  assert.throws(()=>step(g,0,{type:'discard',tile:16}));
  assert.throws(()=>step(g,1,{type:'hu',tile:18}));
  assert.equal(JSON.stringify(g),snapshot);
  play(g,0,'discard',18);
  assert.equal(g.phase,'turn');
  assert.equal(g.turn,1);
  const g2=onTurn(fixture('sc'),[],0);
  g2.players[1].hand=[1,2];
  play(g2,0,'discard');
  assert.equal(g2.phase,'turn');
});

test('Sichuan multiple winners beat peng, winners no longer participate, next active player draws',()=>{
  const g=onTurn(fixture('sc'),[0],16);
  g.players[1].hand=waiting.slice();
  g.players[2].hand=[16,16];
  g.players[3].hand=waiting.slice();
  play(g,0,'discard',16);
  play(g,2,'peng');
  play(g,3,'hu');
  assert.equal(g.phase,'claim');
  play(g,1,'hu');
  assert.deepEqual(g.wins.map(w=>w.seat),[1,3]);
  assert.deepEqual(g.players.map(p=>p.score),[-2,1,0,1]);
  assert.deepEqual(g.players[0].discards,[]);
  assert.equal(g.turn,0);
  assert.equal(g.phase,'turn');
  assert.deepEqual(legal(g,1),[]);
  onTurn(g,waiting,16);
  play(g,0,'hu');
  assert.equal(g.phase,'end');
  assert.deepEqual(g.players.map(p=>p.score),[-1,1,-1,1]);
});

test('nearest hu wins in classic, peng preempts chi, passed hu in Sichuan affects the next discard',()=>{
  const g=onTurn(fixture(),[],16);
  g.players[1].hand=waiting.slice();
  g.players[2].hand=waiting.slice();
  play(g,0,'discard');play(g,2,'hu');play(g,1,'hu');
  assert.equal(g.phase,'end');
  assert.equal(g.wins.length,1);
  assert.equal(g.wins[0].seat,1);
  const p=onTurn(fixture(),[],4);
  p.players[1].hand=[2,3,5,6];p.players[2].hand=[4,4,8];
  play(p,0,'discard');
  assert.equal(legal(p,1).filter(a=>a.type==='chi').length,3);
  play(p,1,'chi');play(p,2,'peng');
  assert.equal(p.turn,2);
  assert.deepEqual(p.players[2].hand,[8]);
  assert.equal(p.players[2].drawn,null);
  assert.equal(p.players[2].melds[0].type,'peng');
  const sc=onTurn(fixture('sc'),[],16);
  sc.players[1].hand=[16]; sc.players[2].hand=waiting.slice();
  sc.wall[sc.wall.length-1]=8;
  play(sc,0,'discard');play(sc,2,'pass');play(sc,1,'discard',16);
  assert.equal(sc.phase,'turn');
  assert.equal(sc.turn,2);
  assert.equal(sc.players[2].missed,false);
});

test('Harbin strict rules for opening, colors, 红中, terminal, triplet and run',()=>{
  const canWin=(hand,melds,options={})=>{
    const g=onTurn(fixture('ne',options),hand.slice(0,-1),hand.at(-1));
    g.players[0].melds=melds;
    return !!action(g,0,'hu');
  };
  const all=[0,1,2, 3,4,5, 9,10,11, 12,12,12, 16,16];
  const open=[{...chi}];
  assert.equal(canWin(all,[]),false);
  assert.equal(canWin(all,[],{open:false}),true);
  assert.equal(canWin(all.slice(3),open),true);
  assert.equal(canWin([3,4,5, 9,10,11, 12,13,14, 16,16],open),false);
  assert.equal(canWin([3,4,5, 9,10,11, 12,13,14, 31,31],open),true);
  assert.equal(canWin([3,4,5, 6,7,8, 3,3,3, 5,5],open),false);
  assert.equal(canWin([3,3,3, 9,9,9, 12,12,12, 16,16],[peng]),false);
  assert.equal(canWin([3,3,3, 9,9,9, 12,12,12, 16,16],[peng],{strict:false}),true);
  assert.equal(canWin([3,4,5, 10,11,12, 13,13,13, 16,16],[{...chi,tiles:[1,2,3]}]),false);
  assert.equal(canWin([3,4,5, 10,11,12, 13,13,13, 31,31],[{...chi,tiles:[1,2,3]}]),true);
  // 111222333 can be either 3 triplets or 3 sequences.
  assert.equal(canWin([9,9,9,10,10,10,11,11,11,0,0],[peng]),true);
});

test('seven pairs, self only and valid waits, no sequences over suits or honors',()=>{
  const g=onTurn(fixture(),[0,0,1,1,3,3,5,5,6,6,7,7,8],8);
  assert.ok(view(g,0).tips[8].includes(8));
  play(g,0,'hu');
  assert.deepEqual(g.wins[0].labels,['自摸','七对','清一色']);
  assert.equal(g.wins[0].points,24);
  const p=onTurn(fixture('classic',{selfOnly:true}),[],16);
  p.players[1].hand=waiting.slice();
  play(p,0,'discard');
  assert.equal(p.phase,'turn');
  for(const invalid of [[7,8,9],[27,28,29],[31,32,33]]) {
    const x=onTurn(fixture(),[...invalid, 0,1,2, 3,4,5, 10,11,12, 16],16);
    assert.ok(!action(x,0,'hu'));
  }
});

test('concealed kong hidden, open kong replenishes, add-kong may be robbed',()=>{
  const g=onTurn(fixture(),[1,1,1],1);g.wall[0]=7;
  play(g,0,'angang');
  assert.deepEqual(view(g,1).players[0].melds[0].tiles,[-1,-1,-1,-1]);
  assert.equal(g.players[0].drawn,7);
  assert.equal(g.players[0].afterKong,true);
  const p=onTurn(fixture(),[],3);
  p.players[1].hand=[3,3,3,4];p.wall[0]=9;
  play(p,0,'discard');play(p,1,'gang');
  assert.equal(p.players[1].drawn,9);
  assert.equal(p.players[1].melds[0].type,'gang');
  const r=onTurn(fixture(),[],15);
  r.players[0].melds=[{...peng,tiles:[15,15,15]}];
  r.players[1].hand=[0,1,2, 3,4,5, 9,10,11, 13,14, 16,16];
  play(r,0,'bugang');
  assert.equal(r.last.rob,true);
  const passed=structuredClone(r);
  play(passed,1,'pass');
  assert.equal(passed.players[0].melds[0].type,'bugang');
  play(r,1,'hu');
  assert.deepEqual(r.wins[0].labels,['抢杠胡']);
  assert.equal(r.players[0].melds[0].type,'peng');
  assert.equal(r.wins[0].points,2);
});

function invariant(g) {
  const tiles=g.wall.concat(...g.players.flatMap(p=>[p.hand,p.discards,...p.melds.map(m=>m.tiles)]));
  if (g.last?.rob) tiles.push(g.last.tile);
  assert.equal(g.players.reduce((n,p)=>n+p.score,0),0);
  for(const [i,p] of g.players.entries()) {
    const count=p.hand.length+3*p.melds.length;
    const self=g.wins.some(w=>w.seat===i && w.from===i);
    assert.equal(count,13+Number(self || (g.phase==='turn' && g.turn===i)));
  }
  return tiles;
}
test('full games with AI and mixed actions: card conservation, privacy, no deadlock, JSON roundtrips',()=>{
  let seed=17;
  const rand=n=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)%n);
  for(const mode of ['sc','ne','classic']) for(let j=0;j<30;j++) {
    let g=newGame(mode,{selfOnly:j%4===0,open:j%3!==1,strict:j%4!==2,exchange:j%3!==0},j%4);
    const initial=invariant(g).sort();
    const claimed=[];
    let moves=0;
    while (g.phase!=='end') {
      assert.ok(++moves<400);
      const can=seats.filter(i=>legal(g,i).length);
      assert.ok(can.length>0);
      const i=can[rand(can.length)],list=legal(g,i);
      if (moves%11===0) {
        const v=view(g,i);
        assert.deepEqual(v.actions,list);
        for (const k of seats) if (k!==i) assert.equal(v.players[k].hand.length,0);
        g=JSON.parse(JSON.stringify(g));
      }
      const previous=g.wins.length;
      const a=j%2===0 && rand(4)!==1 ? list[rand(list.length)] : auto(g,i);
      step(g,i,a);
      // A shared winning discard leaves the river only once.
      if(g.wins.length>previous) {
        const w=g.wins[previous];
        if(w.from!==w.seat) claimed.push(w.tile);
      }
      assert.deepEqual(invariant(g).concat(claimed).sort(),initial);
    }
    assert.ok(g.reason);
    assert.ok(seats.every(i=>!legal(g,i).length));
  }
});
