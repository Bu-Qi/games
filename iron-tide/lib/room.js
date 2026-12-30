import {step,command,newGame} from "./sim.js";
const member=(token,name,now)=>({token,name,seen:now,last:0,notice:''});
const ttl=1000*60*100;
const err=(message,status=400)=>({status,body:{error:message}});
const codeChars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function roomCode(){
 return Array.from(crypto.getRandomValues(new Uint8Array(6)),v=>codeChars[v%32]).join('')
}
function view(r,i,now,notice=''){
 return {status:200,body:{
  code:r.code,me:i,players:r.users.map(p=>({name:p.name,away:now-p.seen>12000})),
  state:r.state,ack:r.users[i]?.last||0,notice
 }}
}
export async function play(db,input,now=Date.now()){
 const {op,token}=input||{};
 if(!['create','join','start','sync','leave'].includes(op)||typeof token!=='string'||!/^[a-f0-9]{32}$/.test(token))return err('无效请求');
 const name=String(input.name||'').trim().replace(/[^\p{L}\p{N}_ .-]/gu,'').slice(0,10)||'指挥官';
 if(op==='create'){
  await db.prepare('DELETE FROM rooms WHERE expires < ?').bind(now).run();
  for(let n=0;n<4;n++){
   const code=roomCode(),r={code,users:[member(token,name,now)],state:null,at:now};
   const created=await db.prepare('INSERT OR IGNORE INTO rooms(code,rev,expires,data) VALUES(?,0,?,?)').bind(code,now+ttl,JSON.stringify(r)).run();
   if(created.meta.changes)return view(r,0,now);
  }
  return err('创建失败，请重试',503);
 }
 const code=String(input.code||'').toUpperCase();
 if(!/^[A-Z2-9]{6}$/.test(code))return err('请输入 6 位房间码');
 for(let n=0;n<7;n++){
  const row=await db.prepare('SELECT rev,data FROM rooms WHERE code=? AND expires>?').bind(code,now).first();
  if(!row)return err('房间已关闭或房间码有误',404);
  const r=JSON.parse(row.data);
  if(!r.state)r.users=r.users.filter(u=>now-u.seen<120000||u.token===token);
  let i=r.users.findIndex(u=>u.token===token);
  if(i<0&&op==='join'){
   if(r.state)return err('战斗已开始，无法中途加入',409);
   if(r.users.length>=4)return err('房间已满',409);
   i=r.users.push(member(token,name,now))-1;
  }
  if(i<0)return err('你已离开房间，请重新加入',403);
  const self=r.users[i],nowSeen=self.seen;
  self.seen=Math.max(self.seen,now);
  let notice='',changed=op!=='sync'||now-nowSeen>=4000;
  if(op==='leave'&&!r.state){
    r.users.splice(i,1);
  }else if(!r.state){
   if(op==='start'){
    if(i!==0)return err('仅房主可以开始',403);
    if(r.users.length<2)return err('请等待好友加入',409);
    if(r.users.some(u=>now-u.seen>12000))return err('有玩家暂时离线，请等待重连',409);
    r.state=newGame(r.users.map(u=>u.name));r.at=now;
   }
  }else if(r.state.winner===-1){
   const s=r.state;
   if(now-r.at>=100){
    const ticks=Math.min(30,Math.floor((now-r.at)/100));
    for(let t=0;t<ticks;t++)step(s);
    r.at=now-((now-r.at)%100);changed=true;
   }
   for(let j=0;j<r.users.length&&s.winner===-1;j++){
    if(!s.players[j].out&&(now-r.users[j].seen>100000||(op==='leave'&&i===j))){
     command(s,j,{op:'surrender'});changed=true;
    }
   }
   if(op==='sync'&&Array.isArray(input.cmds)){
    const errors=[];
    for(const item of input.cmds.slice(0,8)){
     if(!item||!Number.isSafeInteger(item.seq)||item.seq<=self.last)continue;
     if(item.seq!==self.last+1)return err('指令序号异常，请刷新重连',409);
     const reason=command(s,i,item);
     if(reason)errors.push(reason);
     self.last=item.seq;changed=true;
    }
    notice=errors.join(' · ');
   }
  }
  if(changed||!r.state){
   const res=r.users.length===0?
    await db.prepare('DELETE FROM rooms WHERE code=? AND rev=?').bind(code,row.rev).run():
    await db.prepare('UPDATE rooms SET data=?, rev=rev+1, expires=? WHERE code=? AND rev=?')
     .bind(JSON.stringify(r),now+ttl,code,row.rev).run();
   if(!res.meta.changes)continue;
  }
  return op==='leave'?{status:200,body:{left:true}}:view(r,i,now,notice);
 }
 return err('同步繁忙，正在重试',503);
}
