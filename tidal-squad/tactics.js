// 潮汐小队 · 回合规则与电脑指挥官。所有可存档数据放在 create() 返回的对象里。
const T = (() => {
  'use strict';
  const roster = ['rifle','rocket','tank','gun'];
  const limit = 7;
  // Damage columns: rifle, rocket, tank, gun, headquarters.
  const types = {
    rifle:  {name:'步枪兵', hp:8,  move:3,min:1,max:2,cost:100,desc:'机动抢点，擅长对付步兵',power:[4,4,2,3,2]},
    rocket: {name:'火箭兵', hp:7,  move:2,min:1,max:2,cost:120,desc:'专克装甲，也能拆毁总部',power:[3,3,7,5,5]},
    tank:   {name:'坦克',   hp:12, move:3,min:1,max:2,cost:180,desc:'重甲突击，适合正面推进',power:[5,5,5,5,5]},
    gun:    {name:'榴弹炮', hp:6,  move:2,min:2,max:4,cost:160,desc:'远程轰炸，无法攻击邻格',power:[4,4,4,4,6]},
    hq:     {name:'总部',   hp:20, move:0,min:0,max:0,cost:0,  desc:'在相邻空地招募援军',power:[0,0,0,0,0]}
  };
  const column = {rifle:0,rocket:1,tank:2,gun:3,hq:4};
  const names = ['双桥湾','青松峡','环礁要塞'];
  // Odd rows are displaced half a cell right. Mirror the northern half
  // through the board centre so that each army has identical access.
  const stages = [
    {
      north:['~~...~~','~....f~','..f..#.','f.....~','.....f~'],
      mid:'~=~~=~~', flags:[[1,4]],
      red:[['hq',3,0],['rifle',1,3],['tank',4,2],['rocket',2,1]]
    },
    {
      north:['~.....~','.f...~~','~..f.#~','~#....~','~.f..f.'],
      mid:'~#==#~~', flags:[[4,3]],
      red:[['hq',3,0],['rifle',3,3],['tank',2,2],['rocket',4,2],['gun',2,1]]
    },
    {
      north:['~~...~~','~....f~','.#..f..','..~=~.~','..~..~.'],
      mid:'.~..~.~',flags:[[0,5],[3,4]],
      red:[['hq',3,0],['rifle',0,3],['tank',3,2],['gun',3,1],['rocket',5,2]]
    }
  ];
  const mirror = (x,y) => ({x:6-(y&1)-x,y:10-y});
  function create(level=0) {
    if(!Number.isInteger(level)||!stages[level]) level=0;
    const m=stages[level], map=[...m.north,m.mid];
    for(let y=4;y>=0;y--) {
      const row=m.north[y];
      map.push((y&1)?[...row.slice(0,6)].reverse().join('')+'~':[...row].reverse().join(''));
    }
    const s={level,side:0,round:1,winner:null,gold:[180,180],map,units:[],flags:[],nextId:1};
    for(const [x,y] of m.flags) s.flags.push({x,y,side:null},{...mirror(x,y),side:null});
    for(const [type,x,y] of m.red) {
      const blue=mirror(x,y);
      add(s,0,type,blue.x,blue.y,false);
      add(s,1,type,x,y,false);
    }
    return s;
  }
  function add(s,side,type,x,y,fresh) {
    s.units.push({id:s.nextId++,type,side,x,y,hp:types[type].hp,moved:fresh,acted:fresh});
  }
  const at=(s,x,y)=>s.units.find(u=>u.x===x&&u.y===y);
  const flagAt=(s,x,y)=>s.flags.find(f=>f.x===x&&f.y===y);
  const cell=(x,y)=>y*7+x;
  const walkable=(s,x,y)=>['.','f','='].includes(s.map[y]?.[x]);
  const movable=(s,u)=>!!u&&s.winner===null&&u.side===s.side&&!u.acted&&u.type!=='hq';
  function neighbors(x,y) {
    const shift=y&1;
    return [{x:x-1,y},{x:x+1,y},{x:x-1+shift,y:y-1},{x:x+shift,y:y-1},
      {x:x-1+shift,y:y+1},{x:x+shift,y:y+1}].filter(p=>p.x>=0&&p.x<7&&p.y>=0&&p.y<11);
  }
  function dist(a,b) {
    const dx = a.x-(a.y>>1)-b.x+(b.y>>1), dy=a.y-b.y;
    return Math.max(Math.abs(dx),Math.abs(dy),Math.abs(dx+dy));
  }
  function moves(s,u) {
    if(!movable(s,u)||u.moved) return [];
    const queue=[{x:u.x,y:u.y,path:[]}], seen=new Set(s.units.map(t=>cell(t.x,t.y)));
    for(let i=0;i<queue.length;i++) {
      const p=queue[i];
      if(p.path.length>=types[u.type].move) continue;
      for(const n of neighbors(p.x,p.y)) {
        const k=cell(n.x,n.y);
        if(!seen.has(k)&&walkable(s,n.x,n.y)) {
          seen.add(k);
          queue.push({...n,path:[...p.path,n]});
        }
      }
    }
    return queue.slice(1);
  }
  function inRange(u,v) {
    if(!u||!v||u.type==='hq') return false;
    const t=types[u.type], d=dist(u,v);
    return d>=t.min&&d<=t.max;
  }
  function targets(s,u) {
    return movable(s,u)?s.units.filter(v=>v.side!==u.side&&inRange(u,v)):[];
  }
  function damage(s,u,v) {
    return Math.max(0,types[u.type].power[column[v.type]]-(s.map[v.y][v.x]==='f'?1:0));
  }
  function spawns(s,side=s.side) {
    if(s.winner!==null||s.units.filter(u=>u.side===side&&u.type!=='hq').length>=limit) return [];
    const h=s.units.find(u=>u.type==='hq'&&u.side===side);
    return h?neighbors(h.x,h.y).filter(p=>walkable(s,p.x,p.y)&&!at(s,p.x,p.y)):[];
  }
  const income=(s,side=s.side)=>40+s.flags.filter(f=>f.side===side).length*20;
  function apply(s,a) {
    if(!a||s.winner!==null) return false;
    if(a.kind==='end') {
      s.side=1-s.side;
      if(!s.side) s.round++;
      if(s.round>1) s.gold[s.side]+=income(s);
      for(const u of s.units) if(u.side===s.side) u.acted=u.moved=false;
      return true;
    }
    if(a.kind==='buy') {
      if(!roster.includes(a.type)||s.gold[s.side]<types[a.type].cost||
          !spawns(s).some(p=>p.x===a.x&&p.y===a.y)) return false;
      add(s,s.side,a.type,a.x,a.y,true);
      s.gold[s.side]-=types[a.type].cost;
      return true;
    }
    const u=s.units.find(t=>t.id===a.id);
    if(!movable(s,u)) return false;
    if(a.kind==='move') {
      if(!moves(s,u).some(p=>p.x===a.x&&p.y===a.y)) return false;
      u.x=a.x; u.y=a.y; u.moved=true;
      const flag=flagAt(s,u.x,u.y);
      if(flag) flag.side=u.side;
      u.acted=targets(s,u).length===0;
      return true;
    }
    if(a.kind==='attack') {
      const v=targets(s,u).find(t=>t.id===a.target);
      if(!v) return false;
      u.acted=true;
      v.hp=Math.max(0,v.hp-damage(s,u,v));
      if(!v.hp) {
        s.units.splice(s.units.indexOf(v),1);
        if(v.type==='hq') s.winner=u.side;
      }
      return true;
    }
    if(a.kind==='wait') {
      u.acted=true;
      return true;
    }
    return false;
  }
  // Route distances to firing positions, independent of temporary blockers.
  // Weak keys keep cache data out of saves and let old boards be collected.
  const fields=new WeakMap();
  function approach(s,h,t) {
    if(!fields.has(s.map)) fields.set(s.map,new Map());
    const cache=fields.get(s.map), key=cell(h.x,h.y)+'/'+t.min+'/'+t.max;
    if(cache.has(key)) return cache.get(key);
    const costs=new Uint8Array(77).fill(99), queue=[];
    for(let y=0;y<11;y++) for(let x=0;x<7;x++) {
      const p={x,y}, d=dist(p,h);
      if(walkable(s,x,y)&&d>=t.min&&d<=t.max) {
        costs[cell(x,y)]=0;
        queue.push(p);
      }
    }
    for(let i=0;i<queue.length;i++) {
      const p=queue[i];
      for(const n of neighbors(p.x,p.y)) {
        const k=cell(n.x,n.y);
        if(costs[k]===99&&walkable(s,n.x,n.y)&&dist(n,h)!==0) {
          costs[k]=costs[cell(p.x,p.y)]+1;
          queue.push(n);
        }
      }
    }
    cache.set(key,costs);
    return costs;
  }
  function reinforce(s,friends,enemies,level) {
    const where=spawns(s), funds=s.gold[s.side];
    if(!where.length||funds<100) return null;
    const have=type=>friends.filter(t=>t.type===type).length;
    const needAT=enemies.some(u=>u.type==='tank')&&!have('rocket');
    let order;
    if(level===0) {
      if(s.round<4||friends.length>=3||s.round%2===1) return null;
      order=needAT?['rocket','tank','rifle']:['tank','rifle'];
    } else if(level===1&&!have('rifle')) {
      order=['rifle'];
    } else if(!have('gun')||(level===2&&have('gun')===1&&friends.length>=4)) {
      order=['gun','rocket','tank','rifle'];
      if(friends.length>=3&&funds<160&&funds+income(s)>=160) return null;
    } else if(needAT) {
      order=['rocket','tank','rifle'];
    } else {
      order=['tank','rocket','rifle'];
      if(level===2&&friends.length>=4&&funds<180&&funds+income(s)>=180) return null;
    }
    const type=order.find(k=>funds>=types[k].cost);
    let best=null, score=-Infinity;
    for(const p of where) {
      let weight=s.map[p.y][p.x]==='f'?2:0;
      weight+=dist(p,friends.find(t=>t.type==='hq'))-dist(p,enemies.find(t=>t.type==='hq'));
      for(const v of enemies) if(inRange(v,p)) weight-=3;
      if(weight>score) {best=p;score=weight}
    }
    return {kind:'buy',type,x:best.x,y:best.y};
  }
  // One legal order per call. Evaluate the destination and the subsequent
  // shot together, then re-evaluate after the animation or a save/reload.
  function ai(s,level=s.level) {
    if(s.winner!==null) return null;
    const friends=s.units.filter(u=>u.side===s.side);
    const enemies=s.units.filter(u=>u.side!==s.side);
    const home=friends.find(t=>t.type==='hq');
    const h=enemies.find(t=>t.type==='hq');
    const flags=s.flags.filter(f=>f.side!==s.side);
    let best=0, order=null;
    for(const u of friends) {
      if(!movable(s,u)) continue;
      const t=types[u.type], field=approach(s,h,t);
      const position=p=>{
        let val=-4*field[cell(p.x,p.y)];
        if(flags.length&&s.round<=8) val-=2*Math.min(...flags.map(f=>dist(p,f)));
        let danger=0,nearest=99;
        for(const v of enemies) {
          nearest=Math.min(nearest,Math.max(0,dist(p,v)-t.max));
          if(inRange(v,p)) danger+=damage(s,v,p);
        }
        val-=Math.min(3,nearest)*1.3;
        if(s.map[p.y][p.x]==='f') val+=1.5+level;
        if(s.round<10) val-=Math.min(u.hp,danger)*level*.45;
        return val;
      };
      const start=position(u);
      for(const p of [u,...moves(s,u)]) {
        const here=p===u, unit=here?u:{...u,x:p.x,y:p.y};
        let score=here?0:position(unit)-start-.4;
        if(!here&&flags.some(f=>f.x===p.x&&f.y===p.y)) score+=19+level*2;

        let shot=0, target=null;
        for(const v of enemies) {
          if(!inRange(unit,v)) continue;
          const hit=Math.min(v.hp,damage(s,unit,v)), kill=hit===v.hp;
          let value=12+hit*3+(u.moved?100:0);
          if(v.type==='hq') {
            value+=kill?10000:s.round>=9?34:7+level*2;
          } else {
            if(kill) value+=14+level*5;
            if(dist(v,home)<=types[v.type].max) value+=5+level*3;
            if(v.type==='gun') value+=level*2;
            if(v.hp<types[v.type].hp) value+=level;
          }
          if(value>shot) {shot=value;target=v.id}
        }
        if(score+shot>best) {
          best=score+shot;
          order=here?{kind:'attack',id:u.id,target}:{kind:'move',id:u.id,x:p.x,y:p.y};
        }
      }
    }
    return order||reinforce(s,friends,enemies,level)||{kind:'end'};
  }
  return {create,names,types,roster,limit,at,flagAt,dist,neighbors,moves,inRange,targets,damage,spawns,income,apply,ai};
})();
if(typeof module!=='undefined'&&module.exports) module.exports=T;
