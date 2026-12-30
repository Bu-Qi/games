// All layout coordinates use half-tile units. A card is covered only where faces overlap.
const Cove = (() => {
  const titles = ['浅滩拾贝','珊瑚花园','海星沙洲','水母湾','海龟小径','蓝鲸海峡','珍珠泻湖','潮汐迷宫','深海宝藏'];
  const types = [6,8,9,9,10,10,11,12,12];
  const levels = titles.length;
  const cases = [
    [[4,6,6,6,6,4],[3,5,5,5,3],[2,2]],
    [[3,5,7,7,7,5,3],[4,6,6,6,6,4],[3,3,3]],
    [[3,5,7,7,7,5,3],[2,4,6,6,4,2],[1,3,5,3,1],[2,2]],
    [[5,7,7,7,7,7,5],[4,6,6,6,6,4],[3,5,5,5,3],[2,2]],
    [[2,6,6,6,6,2],[5,7,7,7,7,7,5],[4,6,6,6,6,4],[1,3,5,3,1]],
    [[5,7,7,7,7,7,5],[6,6,6,6,6,6],[3,5,5,5,3],[4,4,4,4],[1,3,1]],
    [[3,5,7,7,7,5,3],[4,6,6,6,6,4],[5,5,7,7,7,5,5],[4,6,6,4],[3,3,3]],
    [[5,7,7,7,7,7,5],[4,6,6,6,6,4],[3,5,7,7,7,5,3],[2,4,6,6,4,2],[3,5,5,5,3],[2,2]],
    [[5,7,7,7,7,7,5],[6,6,6,6,6,6],[5,7,7,7,7,7,5],[4,6,6,6,6,4],[3,5,5,5,3],[2,4,4,2],[1,1,1]]
  ];
  function layout(level) {
    const result = [];
    cases[level].forEach((rows,z)=>rows.forEach((n,i)=>{
      for(let j=0;j<n;j++) {
        let x=j*2-n+1, y=i*2-rows.length+1;
        if(level===1&&z===2) {x*=2;y*=2;}
        if(level===2&&z===3) x*=3;
        if(level===3&&z===3) {x*=3;y*=3;}
        if(level===4&&z===3) {if(Math.abs(y)===2)x*=2; if(!y&&!x)continue;}
        if(level===5&&z===3&&Math.abs(x)===1&&Math.abs(y)===1)continue;
        if(level===6&&z===4){x*=2;y*=2;}
        if(level===7&&z===5)y*=3;
        if(level===8&&z===6)y*=2;
        result.push({x,y,z});
      }
    }));
    // Take any excess from beneath the center, keeping each silhouette intact.
    while(result.length%3){
      const center=result.filter(p=>p.z===0).sort((a,b)=>(a.x*a.x+a.y*a.y)-(b.x*b.x+b.y*b.y))[0];
      result.splice(result.indexOf(center),1);
    }
    result.forEach((p,id)=>{
      p.id=id;
      p.over=result.flatMap((q,j)=>q.z>p.z&&Math.abs(q.x-p.x)<2&&Math.abs(q.y-p.y)<2?[j]:[]);
    });
    return result;
  }
  const available=(board,p)=>board[p.id]!=null&&!p.over.some(i=>board[i]!=null);
  function mix(a,rand){
    for(let i=a.length-1;i>0;i--){
      const j=Math.floor(rand()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  function route(shape,ids,rand,level){
    const left=new Set(ids),order=[];
    let justOpened=[];
    let open=shape.filter(p=>left.has(p.id)&&!p.over.some(i=>left.has(i))).map(p=>p.id);
    while(open.length){
      const candidates=justOpened.length&&rand()<Math.min(.32+level*.075,.84)?justOpened:open;
      const id=candidates[Math.floor(rand()*candidates.length)];
      order.push(id); left.delete(id);open.splice(open.indexOf(id),1);
      justOpened=shape.filter(p=>p.over.includes(id)&&left.has(p.id)&&!p.over.some(i=>left.has(i))).map(p=>p.id);
      open.push(...justOpened);
    }
    return order;
  }
  // Lay down a legal play sequence in advance. Weave triples while reserving
  // space for the next match. An empty tray after each group limits the peak.
  function deal(shape,ids,triples,level,rand=Math.random) {
    const order=route(shape,ids,rand,level);
    let stream=[];
    const pool=mix(triples.slice(),rand);
    while(pool.length) {
      const count=Math.min(pool.length,level===0?2:level<=2?3:level<=5?4:5);
      const unique=[...new Set(pool)].slice(0,count);
      unique.forEach(k=>pool.splice(pool.indexOf(k),1));
      if(unique.length<=3) stream.push(...mix(unique.flatMap(k=>[k,k,k]),rand));
      else {
        const [a,b,c,d,e]=unique;
        stream.push(...mix([a,a,b,c,d,e??b],rand),a);
        if(e!=null)stream.push(b,b);
        else stream.push(b);
        stream.push(...mix(unique.slice(2).flatMap(k=>[k,k]),rand));
      }
    }
    const board=Array(shape.length).fill(null);
    order.forEach((i,j)=>board[i]=stream[j]);
    return {board,order};
  }
  function generate(level,rand=Math.random) {
    const shape=layout(level),ids=shape.map(p=>p.id);
    const triples=Array.from({length:ids.length/3},(_,i)=>i%types[level]);
    return deal(shape,ids,triples,level,rand);
  }
  function start(level,rand=Math.random) {
    const {board}=generate(level,rand);
    return {level,board,tray:[],undo:[],uses:[3,2,1],initial:board.slice()};
  }
  function retry(s) {
    return {level:s.level,board:s.initial.slice(),tray:[],undo:[],uses:[3,2,1],initial:s.initial.slice()};
  }
  function play(s,shape,id){
    if(s.tray.length>=7||!shape[id]||!available(s.board,shape[id]))return null;
    const k=s.board[id];
    s.undo.push({id,k,tray:s.tray.slice()});
    if(s.undo.length>3)s.undo.shift();
    s.board[id]=null;
    let at=s.tray.map(t=>t.k).lastIndexOf(k);
    at=at===-1?s.tray.length:at+1;
    s.tray.splice(at,0,{id,k});
    const matched=s.tray.filter(t=>t.k===k).length===3;
    const interim=s.tray.slice();
    if(matched)s.tray=s.tray.filter(t=>t.k!==k);
    return {matched,at,interim,k};
  }
  function undo(s){
    if(s.uses[0]&&s.undo.length){
      let u=s.undo.pop();s.uses[0]--;s.tray=u.tray;s.board[u.id]=u.k;
      return u;
    }
  }
  function shuffle(s,shape,rand=Math.random) {
    if(!s.uses[1])return;
    const ids=[],counts={};
    for(let t of s.tray)s.board[t.id]=t.k;
    s.board.forEach((k,id)=>{if(k!=null){ids.push(id);counts[k]=(counts[k]||0)+1;}});
    const triples=Object.keys(counts).flatMap(k=>Array(counts[k]/3).fill(+k));
    const result=deal(shape,ids,triples,s.level,rand);
    s.board=result.board;s.tray=[];s.undo=[];s.uses[1]--;
    return result.order;
  }
  function magnet(s,shape) {
    if(!s.uses[2]||!s.tray.length)return;
    let k=s.tray.find((t,i)=>i&&t.k===s.tray[i-1].k)?.k??s.tray[0].k;
    const need=3-s.tray.filter(t=>t.k===k).length;
    const picked=shape.filter(p=>s.board[p.id]===k).sort((a,b)=>b.z-a.z).slice(0,need);
    picked.forEach(p=>s.board[p.id]=null);
    s.tray=s.tray.filter(t=>t.k!==k);
    s.uses[2]--;s.undo=[];
    return {k,picked};
  }
  function status(s) {
    if(s.tray.length===7)return 'lost';
    if(!s.tray.length&&s.board.every(k=>k==null))return 'won';
    return 'playing';
  }
  function progress(s) {
    return (s.board.filter(k=>k==null).length-s.tray.length)/3;
  }
  return {layout,available,generate,start,retry,play,undo,shuffle,magnet,status,progress,levels,titles,types};
})();
if(typeof module!=='undefined')module.exports=Cove;
