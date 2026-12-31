import {newGame,legal,step,auto,view} from "./engine.mjs"

const LIFE = 86400000
const BOTNAMES = ['竹小青','团团','桃花酥','阿松']
const messages=['大家好！','好牌！','等我一下','打得漂亮','再来一局','轮到你啦']
const indices=[0,1,2,3]
class Bad extends Error { constructor(msg,status=400){super(msg);this.status=status} }
const reject=(msg,status)=>{throw new Bad(msg,status)}
function member(body,now) {
  const name=Array.from(String(body.name||'').replace(/[^\p{L}\p{N}_·-]/gu,'')).slice(0,8).join('')
  return {name:name||'小雀友', avatar:Number.isInteger(body.avatar)&&body.avatar>=0&&body.avatar<8?body.avatar:0, token:body.token,seen:now,score:0,bot:false}
}
function bot(i,score=0){return {name:BOTNAMES[i],avatar:i+2,score,bot:true}}
function openRoom(b,now) {
  if(!['sc','ne','classic'].includes(b.mode)) reject('请先选择玩法')
  let o=b.options||{}
  return {host:0,mode:b.mode,options:{exchange:o.exchange!==false,strict:o.strict!==false,open:o.open!==false,selfOnly:o.selfOnly===true},
    members:[member(b,now),null,null,null],seq:0,round:0,game:null,deadline:0,cue:0,say:null}
}
function resetClock(r,now) {
  r.seq++
  const phase=r.game.phase
  r.cue=now+650
  r.deadline=phase==='end'?0:now+({exchange:40000,lack:25000,turn:30000,claim:15000})[phase]
}
function move(r,i,a,now) {
  const g=r.game,phase=g.phase
  try{step(g,i,a)}catch(e){reject(e.message,409)}
  // Only a new decision window increments seq, so simultaneous exchanges and claims coexist.
  if(phase!==g.phase || phase==='turn') resetClock(r,now)
  if(g.phase==='end') g.players.forEach((p,j)=>r.members[j].score+=p.score)
}
function tick(r,now) {
  let changed=false
  if(!r.game||r.game.phase==='end'||now<r.cue) return false
  const old=r.seq
  for (const i of indices){
    const m=r.members[i]
    if(!m.bot && now<r.deadline && now-m.seen<22000) continue
    if(!legal(r.game,i).length) continue
    const a=auto(r.game,i)
    move(r,i,a,now); changed=true
    if(r.seq!==old) break
  }
  return changed
}
function reveal(r,i,code,rev,now){
  return {code,rev,seq:r.seq,seat:i,host:r.host,round:r.round,mode:r.mode,options:r.options,deadline:r.deadline,
    members:r.members.map(m=>m&&({name:m.name,avatar:m.avatar,bot:m.bot,score:m.score,online:m.bot||now-m.seen<22000})),
    game:r.game?view(r.game,i):null,say:r.say&&now-r.say.at<=4500?r.say:null}
}
function update(r,b,now) {
  const op=b.op
  let i=r.members.findIndex(m=>m&&m.token===b.token)
  let changed=false
  if(i===-1 && op==='join'){
    if(r.game && r.game.phase!=='end') reject('这桌已经开局，请等本局结束后再加入',409)
    i=r.members.findIndex(m=>!m||m.bot)
    if(i<0) reject('房间已坐满',409)
    r.members[i]=member(b,now)
    changed=true
  }
  if(i<0) reject('你已离开这桌，请重新加入',403)
  if(now-r.members[i].seen>=8000||op!=='poll'){ r.members[i].seen=now;changed=true }
  if(now-r.members[r.host].seen>45000 && i!==r.host){r.host=i;changed=true}
  if(op==='leave'){
    r.members[i]=r.game?bot(i,r.members[i].score):null
    if(i===r.host)r.host=r.members.findIndex(m=>m&&!m.bot)
    return {i,changed:true,leave:true}
  }
  if(op==='start'||op==='again'){
    if(i!==r.host) reject('只有房主可以开局',403)
    if(op==='start'?!!r.game:r.game?.phase!=='end') reject('牌局状态已变化',409)
    r.members=r.members.map((m,j)=>m||bot(j))
    r.game=newGame(r.mode,r.options,r.round%4)
    r.round++;resetClock(r,now);r.say=null
  } else if(op==='play'){
    if(!r.game||b.seq!==r.seq||now>r.deadline) reject('本轮已结束，牌桌正在更新',409)
    move(r,i,b.action,now)
  } else if(op==='say'){
    if(!messages.includes(b.text))reject('请选择快捷短语')
    if(r.say?.seat===i&&now-r.say.at<1800)reject('稍等一下再发吧')
    r.say={seat:i,text:b.text,at:now}
  } else if(op!=='poll'&&op!=='join') reject('无效操作')
  changed=tick(r,now)||changed
  return {i,changed}
}
export async function handle(request,db,now=Date.now()){
  const headers={'Cache-Control':'no-store','Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'content-type','Access-Control-Max-Age':'86400'}
  const respond=(body,status=200)=>Response.json({...body,now},{status,headers})
  try{
    if(request.method==='OPTIONS')return new Response(null,{status:204,headers})
    if(request.method==='GET')return respond({ok:true,game:'四方雀馆'})
    if(request.method!=='POST')reject('请求方式错误',405)
    if(+request.headers.get('content-length')>2048)reject('请求过长')
    const raw=await request.text()
    if(raw.length>2048)reject('请求过长')
    let b
    try{b=JSON.parse(raw)}catch{reject('无效请求')}
    if(typeof b?.token!=='string'||!/^[a-f0-9]{64}$/.test(b.token)) reject('无效的座位凭证',403)
    if(b.op==='create'){
      await db.prepare('DELETE FROM rooms WHERE updated < ?').bind(now-LIFE).run()
      const r=openRoom(b,now)
      for(let k=0;k<10;k++) {
        const code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000)
        const result=await db.prepare('INSERT OR IGNORE INTO rooms (code,rev,updated,data) VALUES (?,1,?,?)').bind(code,now,JSON.stringify(r)).run()
        if(result.meta.changes)return respond({room:reveal(r,0,code,1,now)})
      }
      reject('暂时无法开桌，请重试',503)
    }
    const code=String(b.code)
    if(!/^\d{6}$/.test(code))reject('请输入 6 位房间号')
    for(let tries=0;tries<6;tries++){
      const row=await db.prepare('SELECT data,updated,rev FROM rooms WHERE code=?').bind(code).first()
      if(!row||now-row.updated>=LIFE){
        if(row)await db.prepare('DELETE FROM rooms WHERE code=? AND rev=?').bind(code,row.rev).run()
        reject('房间不存在或已过期',404)
      }
      const r=JSON.parse(row.data)
      const {i,changed,leave}=update(r,b,now)
      let rev=row.rev
      if(changed){
        const query=r.host<0?
          db.prepare('DELETE FROM rooms WHERE code=? AND rev=?').bind(code,rev):
          db.prepare('UPDATE rooms SET rev=rev+1,updated=?,data=? WHERE code=? AND rev=?').bind(now,JSON.stringify(r),code,rev)
        if(!(await query.run()).meta.changes)continue
        rev++
      }
      if(leave)return respond({left:true})
      if(b.op==='poll'&&b.rev===rev)return respond({unchanged:true})
      return respond({room:reveal(r,i,code,rev,now)})
    }
    reject('牌桌正在更新，请稍后再试',409)
  } catch(e) {
    if(e instanceof Bad)return respond({error:e.message},e.status)
    console.error('Room request failed',e.message)
    return respond({error:'联机服务暂时不可用，请稍后重试'},503)
  }
}
