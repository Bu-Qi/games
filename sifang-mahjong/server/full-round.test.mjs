import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
const endpoint=process.env.SF_TEST_HTTP||'http://127.0.0.1:19671/api/room'
async function fullRound(mode) {
  const people=Array.from({length:4},(_,i)=>({token:randomBytes(32).toString('hex'),name:'联网验收'+i,avatar:i}))
  let code
  async function send(i,op,fields={}) {
    const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...people[i],op,code,...fields})})
    assert.match(r.headers.get('content-type'),/application\/json/)
    const text=await r.text(),data=JSON.parse(text)
    assert.ok(r.ok,op+' '+r.status+' '+JSON.stringify(data))
    for(const person of people) assert.ok(!text.includes(person.token))
    return data.room
  }
  try {
    const first=await send(0,'create',{mode,options:{}})
    code=first.code
    await Promise.all([1,2,3].map(i=>send(i,'join')))
    await send(0,'start')
    let turns=0
    for(;turns<1500;turns++) {
      const rooms=await Promise.all(people.map((_,i)=>send(i,'poll')))
      assert.ok(rooms.every(r=>r.members.every(p=>p&&!p.bot)))
      assert.ok(rooms.every(r=>r.seq===rooms[0].seq&&r.game.phase===rooms[0].game.phase))
      if(rooms[0].game.phase==='end') {
        const scores=rooms[0].members.map(x=>x.score)
        assert.ok(rooms.every(r=>JSON.stringify(r.members.map(x=>x.score))===JSON.stringify(scores)))
        assert.ok(scores.every(Number.isFinite))
        const next=await send(0,'again')
        assert.equal(next.round,2)
        assert.deepEqual(next.members.map(x=>x.score),scores)
        console.log('PASS',mode,'complete round:',turns,'actions; scores persisted and agreed',scores)
        return
      }
      for(const r of rooms)for(let i=0;i<4;i++)if(i!==r.seat)assert.deepEqual(r.game.players[i].hand,[])
      const room=rooms.find(r=>r.game.actions.length)
      assert.ok(room,'no legal action '+rooms[0].game.phase)
      const actions=room.game.actions
      const action=actions.find(x=>x.type==='hu')||actions.find(x=>x.type==='discard')||actions.find(x=>x.type==='pass')||actions[0]
      await send(people.findIndex((_,i)=>rooms[i].seat===room.seat),'play',{seq:room.seq,action})
    }
    throw Error('round did not finish')
  }finally{if(code) for(let i=3;i>=0;i--)await send(i,'leave').catch(()=>{})}
}
for(const mode of ['sc','ne','classic'])await fullRound(mode)
