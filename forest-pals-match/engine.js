(() => {
  'use strict';
  const N=7, area=N*N;
  const indexOK=i=>Number.isInteger(i)&&i>=0&&i<area;
  const row=i=>Math.floor(i/N), col=i=>i%N;
  const near=(a,b)=>indexOK(a)&&indexOK(b)&&Math.abs(row(a)-row(b))+Math.abs(col(a)-col(b))===1;
  const random=n=>Math.floor(Math.random()*n);
  const exchange=(b,a,d)=>{const temp=b[a]; b[a]=b[d]; b[d]=temp};
  const indices=Array.from({length:area},(_,i)=>i);
  const pairs=indices.flatMap(i=>[i+1,i+N].filter(j=>near(i,j)).map(j=>[i,j]));
  // Moves, first animal and count, second animal and count or a frost pattern.
  const stages=[
    [18,0,12,1,12], [18,2,14,3,15], [19,4,17,1,16],
    [18,3,18,0,17], [19,1,14,'cross'], [20,2,21,4,18],
    [19,0,15,'diamond'], [20,4,18,'square'], [22,5,14,1,15],
    [23,3,15,'x'], [23,0,17,2,17], [23,5,16,'box'],
    [22,1,18,4,18], [22,2,18,'plus'], [22,3,17,'heart'],
    [23,4,20,5,18], [23,1,18,'bars'], [24,0,18,'crystal'],
    [24,5,20,2,21], [24,4,18,'sides'], [25,0,19,'snow'],
    [24,3,21,1,21], [24,5,20,'star'], [24,2,19,'arches'],
    [24,4,22,0,22], [26,5,19,'gate'], [26,3,21,'weave'],
    [26,1,23,4,24], [25,0,22,'garden'], [27,5,24,'crown']
  ];
  function frost(pattern,i) {
    const x=Math.abs(col(i)-3), y=Math.abs(row(i)-3), d=x+y, r=Math.max(x,y);
    switch(pattern) {
      case 'cross': return +(d<2);
      case 'diamond': return +(d===2);
      case 'square': return +(r===1);
      case 'x': return +(x===y&&r<3);
      case 'box': return +(r===2&&d<4);
      case 'plus': return +(x*y===0&&d<3)+(d===0);
      case 'heart': return +['0000000','0010100','0101010','0100010','0010100','0001000','0000000'][row(i)][col(i)];
      case 'bars': return +(x===1&&y<=2)+(x===1&&y===0);
      case 'crystal': return +(d===2||d===0)*2;
      case 'sides': return +(x>=2&&y<=1);
      case 'snow': return +(x===y&&r<3)*2+(x*y===0&&d===2);
      case 'star': return +((x===y||x*y===0)&&r<3)+ +(r===1);
      case 'arches': return +(r===2||x===0&&y<=1);
      case 'gate': return +(x===2||x===0&&y<3)+(x===2&&y<=1);
      case 'weave': return +(d%2===0&&d<=4)+(d===2);
      case 'garden': return +(d>0&&d<=3)+(d===2||d===1);
      case 'crown': return +(r<=2)+(r===2||d===0);
      default: return 0;
    }
  }
  const copyGoals=g=>g.map(v=>({...v}));
  function runs(board) {
    const lines=[];
    for(let mode=0;mode<2;mode++) {
      const step=mode?N:1;
      for(let r=0;r<N;r++) {
        const base=mode?r:r*N;
        for(let a=0,b;a<N;a=b) {
          const t=board[base+a*step].t;
          for(b=a+1;t!==6&&b<N&&board[base+b*step].t===t;b++){}
          if(b-a>=3){
            const cells=[];
            for(let k=a;k<b;k++)cells.push(base+k*step);
            lines.push({cells,axis:mode?'col':'row'});
          }
        }
      }
    }
    return lines;
  }
  // Merge intersecting runs so that a T or L produces exactly one bomb.
  function matches(lines,priority,board) {
    const groups=[];
    for(const line of lines){
      const cells=new Set(line.cells);
      const corners=[];
      let longest=line;
      for(let j=groups.length-1;j>=0;j--){
        const g=groups[j];
        const shared=line.cells.filter(i=>g.cells.has(i));
        if(!shared.length) continue;
        for(const i of g.cells)cells.add(i);
        corners.push(...shared,...g.corners);
        if(g.longest.cells.length>longest.cells.length)longest=g.longest;
        groups.splice(j,1);
      }
      groups.push({cells,corners,longest});
    }
    const hits=new Set(), make=new Map();
    for(const g of groups) {
      for(const i of g.cells)hits.add(i);
      const len=g.longest.cells.length;
      const s=len>=5?'rainbow':g.corners.length?'bomb':len===4?g.longest.axis:'';
      if(!s)continue;
      const pool=[...priority,...g.corners,g.longest.cells[Math.floor(len/2)],...g.cells];
      const dest=pool.find(i=>g.cells.has(i)&&!board[i].s);
      if(dest!==undefined)make.set(dest,s);
    }
    return {hits,make};
  }
  function pairPower(x,y) {
    return x.t===6||y.t===6||!!(x.s&&y.s);
  }
  function lengthAt(b,i,step) {
    const t=b[i].t;
    if(t===6)return 0;
    let count=1;
    for(const sign of [-1,1]){
      for(let k=i+sign*step;indexOK(k)&&(step!==1||row(k)===row(i))&&b[k].t===t;k+=sign*step)count++;
    }
    return count;
  }
  class ForestMatch {
    constructor(level=1,saved){
      this.n=N;
      this.level=Math.min(30,Math.max(1,Math.trunc(level)||1));
      this.colors=this.level>=9?6:5;
      const [m,t,total,u,count]=stages[this.level-1];
      this.moves=this.maxMoves=m;
      this.score=0;
      this.ice=indices.map(i=>frost(u,i));
      this.goals=[{t,left:total,total}];
      const left=count||this.ice.reduce((a,b)=>a+b,0);
      this.goals.push({t:count?u:7,left,total:left});
      this.status='playing';
      this._id=0;
      if(this._resume(saved))return;
      this._deal();
    }
    _resume(s) {
      if(!s||s.level!==this.level||s.v!==1||!Array.isArray(s.board)||s.board.length!==area||
        !Array.isArray(s.ice)||s.ice.length!==area||!Array.isArray(s.goals)||s.goals.length!==2||
        !Number.isInteger(s.moves)||s.moves>this.maxMoves||s.moves<0||
        !Number.isSafeInteger(s.score)||s.score<0)return false;
      if(s.board.some(p=>!p||!Number.isSafeInteger(p.id)||p.id<1||!Number.isInteger(p.t)||
          !(p.t===6?p.s==='rainbow':p.t>=0&&p.t<this.colors&&['','bomb','row','col'].includes(p.s)))||
        new Set(s.board.map(p=>p.id)).size!==area||
        s.ice.some((n,i)=>!Number.isInteger(n)||n<0||n>this.ice[i])||
        s.goals.some((g,i)=>!g||g.t!==this.goals[i].t||g.total!==this.goals[i].total||
          !Number.isInteger(g.left)||g.left<0||g.left>g.total||
          g.t===7&&g.left!==s.ice.reduce((a,b)=>a+b,0))||runs(s.board).length)return false;
      this.board=s.board.map(p=>({...p}));
      if(!this.hint())return false;
      this.ice=s.ice.slice();
      this.goals=copyGoals(s.goals);
      this.moves=s.moves; this.score=s.score;
      this._id=Math.max(...this.board.map(p=>p.id));
      this._result();
      return true;
    }
    save(){
      return {v:1,level:this.level,board:this.board.map(p=>({...p})),ice:this.ice.slice(),goals:copyGoals(this.goals),
        moves:this.moves,score:this.score,status:this.status};
    }
    _deal(old=null) {
      for(let attempt=0;;attempt++){
        const b=this.board=[];
        for(const i of indices){
          const options=[];
          for(let t=0;t<this.colors;t++){
            if(col(i)>=2&&b[i-1].t===t&&b[i-2].t===t) continue;
            if(row(i)>=2&&b[i-N].t===t&&b[i-2*N].t===t) continue;
            options.push(t);
          }
          const s=old?old[i].s:'';
          b.push({id:old?old[i].id:++this._id,t:s==='rainbow'?6:options[random(options.length)],s});
        }
        const opts=this._options();
        if(!opts.length) continue;
        if(this.level===1&&!old&&attempt<32&&(opts.length<7||!opts.some(o=>o.len>=4)))continue;
        return;
      }
    }
    _options(){
      const options=[], b=this.board;
      for(const [a,d] of pairs){
        const x=b[a],y=b[d];
        if(pairPower(x,y)){
          options.push({a,d,len:0,merit:x.s&&y.s?150:70+(this.goals.some(g=>g.left&&(g.t===x.t||g.t===y.t))?50:0)});
          continue;
        }
        if(x.t===y.t)continue;
        exchange(b,a,d);
        let merit=0,len=0;
        for(const i of [a,d]) {
          const h=lengthAt(b,i,1), v=lengthAt(b,i,N);
          const l=Math.max(h,v);
          if(l<3)continue;
          len=Math.max(l,len);
          merit+=l*2+(l>=5?60:h>=3&&v>=3?50:l===4?30:0);
          if(this.goals.some(g=>g.left&&g.t===b[i].t)) merit+=14;
          if(b[i].s)merit+=24;
          if(this.ice[i])merit+=16;
          for(const step of [h>=3?1:0,v>=3?N:0]){
            if(!step) continue;
            for(const sign of [-1,1]) {
              for(let k=i+sign*step;indexOK(k)&&(step!==1||row(k)===row(i))&&b[k].t===b[i].t;k+=sign*step) {
                if(this.ice[k])merit+=16;
                if(b[k].s)merit+=24;
              }
            }
          }
        }
        exchange(b,a,d);
        if(len)options.push({a,d,len,merit});
      }
      return options;
    }
    hint(){
      const opts=this._options();
      let best;
      for(const o of opts)if(!best||o.merit>best.merit)best=o;
      return best?[best.a,best.d]:null;
    }
    stars(){
      if(this.status!=='won')return 0;
      return this.moves>=Math.ceil(this.maxMoves*.32)?3:this.moves>=Math.ceil(this.maxMoves*.12)?2:1;
    }
    _result(){
      this.status=this.goals.every(g=>!g.left)?'won':this.moves?'playing':'lost';
    }
    _frame(kind,extra={}){
      return {kind,board:this.board.slice(),ice:this.ice.slice(),moves:this.moves,
        score:this.score,goals:copyGoals(this.goals),...extra};
    }
    _shuffle(){
      const b=this.board;
      for(let n=0;n<120;n++){
        for(let i=area-1;i>0;i--)exchange(b,i,random(i+1));
        if(!runs(b).length&&this.hint())return;
      }
      this._deal(b);
    }
    shuffle(){
      if(this.status!=='playing')return [];
      this._shuffle();
      return [this._frame('shuffle')];
    }
    swap(a,d){
      if(this.status!=='playing'||!near(a,d))return [];
      const b=this.board;
      exchange(b,a,d);
      const combo=pairPower(b[a],b[d]);
      const lines=combo?[]:runs(b);
      if(!combo&&!lines.length){exchange(b,a,d); return []}
      this.moves--;
      const frames=[this._frame('swap')];
      const plan=combo?{hits:new Set([a,d]),make:new Map(),pair:[a,d]}:matches(lines,[d,a],b);
      return this._resolve(plan,frames);
    }
    hammer(i){
      if(this.status!=='playing'||!indexOK(i))return [];
      return this._resolve({hits:new Set([i]),make:new Map()},[]);
    }
    _clear({hits,make,pair},chain){
      const b=this.board,specials=[],used=new Set();
      function hitBox(i,w,h){
        for(const j of indices)if(Math.abs(col(i)-col(j))<=w&&Math.abs(row(i)-row(j))<=h)hits.add(j);
      }
      function activate(i,s){
        used.add(i); specials.push({i,s});
        if(s==='row')hitBox(i,N,0);
        if(s==='col')hitBox(i,0,N);
        if(s==='bomb')hitBox(i,1,1);
      }
      if(pair){
        const [a,d]=pair,x=b[a],y=b[d];
        if(x.t===6||y.t===6){
          const partner=x.t===6?y:x;
          for(const i of pair)if(b[i].t===6)activate(i,'rainbow');
          for(const i of indices){
            if(partner.t===6||b[i].t===partner.t){
              hits.add(i);
              if(partner.t!==6&&partner.s&&!b[i].s)activate(i,partner.s);
            }
          }
        }else{
          activate(a,x.s); activate(d,y.s);
          if(x.s==='bomb'&&y.s==='bomb')hitBox(d,2,2);
          else if(x.s==='bomb'||y.s==='bomb'){hitBox(d,1,N);hitBox(d,N,1)}
          else {hitBox(d,N,0);hitBox(d,0,N)}
        }
      }
      // JS Set iteration also visits newly hit cells. Each special fires only once.
      for(const i of hits){
        if(!b[i].s||used.has(i))continue;
        activate(i,b[i].s);
        if(b[i].t===6){
          const counts=Array(this.colors).fill(0);
          for(const p of b)if(p.t!==6)counts[p.t]++;
          const t=counts.indexOf(Math.max(...counts));
          for(const j of indices)if(b[j].t===t)hits.add(j);
        }
      }
      let cracked=0;
      for(const i of hits){
        const p=b[i], s=make.get(i), ice=this.ice[i]>0;
        for(const g of this.goals)if(g.left&&(g.t===p.t||g.t===7&&ice))g.left--;
        if(ice){this.ice[i]--; cracked++}
        b[i]=s?{id:++this._id,t:s==='rainbow'?6:p.t,s}:null;
      }
      this.score+=(hits.size*10+specials.length*30+cracked*10+make.size*20)*Math.min(5,chain);
      return this._frame('clear',{hits:[...hits],specials,chain});
    }
    _drop(){
      const b=this.board;
      for(let x=0;x<N;x++){
        let dest=area-N+x;
        for(let i=dest;i>=0;i-=N){
          if(b[i]){b[dest]=b[i];dest-=N}
        }
        for(;dest>=0;dest-=N)b[dest]={id:++this._id,t:random(this.colors),s:''};
      }
    }
    _resolve(plan,frames){
      for(let depth=1;;depth++){
        frames.push(this._clear(plan,depth));
        this._drop();
        frames.push(this._frame('drop'));
        const lines=runs(this.board);
        if(!lines.length)break;
        plan=matches(lines,[],this.board);
      }
      this._result();
      if(!this.hint()){
        this._shuffle();
        frames.push(this._frame('shuffle',{auto:true}));
      }
      return frames;
    }
  }
  globalThis.ForestMatch=ForestMatch;
})();
