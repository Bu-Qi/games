'use strict';
// Run with node test-link.cjs. No network connections or external packages.
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {webcrypto}=require('node:crypto');
const {setTimeout:delay}=require('node:timers/promises');
const app=__dirname;
const source=fs.readFileSync(path.join(app,'link.js'),'utf8');
const Duel=require(path.join(app,'duel.js')),Wire=require(path.join(app,'wire.js'));
const sockets=new Set(),tabs=[];
let frames=0,bytes=0;
class MemorySocket {
  constructor(url) {
    this.url=url;this.readyState=0;this.bufferedAmount=0;
    sockets.add(this);
    setImmediate(()=>{
      if(this.readyState===0){this.readyState=1;this.onopen?.()}
    })
  }
  send(data) {
    assert.equal(this.readyState,1);
    if(!ArrayBuffer.isView(data))throw Error('expected a typed array');
    frames++;bytes+=data.byteLength;
    const copy=Uint8Array.from(data).buffer;
    for(const peer of sockets){
      if(peer===this||peer.url!==this.url||peer.readyState!==1)continue;
      setImmediate(()=>{
        if(peer.readyState===1)peer.onmessage?.({data:copy.slice(0)})
      })
    }
  }
  close(){
    if(this.readyState===3)return;
    sockets.delete(this);this.readyState=3;
    setImmediate(()=>this.onclose?.({code:1000}))
  }
}
function tab(ticket) {
  const Link=vm.runInNewContext(source+'\nCourtLink;',{
    WebSocket:MemorySocket,crypto:webcrypto,TextEncoder,TextDecoder,
    ArrayBuffer,Uint8Array,atob,btoa,performance,setTimeout,clearTimeout
  },{filename:'link.js'});
  const events=[],msgs=[];
  const conn=new Link(ticket,(type,arg)=>{
    events.push(type);
    if(type==='message')msgs.push(structuredClone(arg));
  });
  tabs.push(conn);
  return {conn,events,msgs,count:name=>events.filter(e=>e===name).length}
}
async function wait(label,fn,ms=2000){
  const until=performance.now()+ms;
  while(!fn()){
    assert(performance.now()<until,'timeout: '+label);
    await delay(4)
  }
}
async function start(t){
  await t.conn.start();
  await wait('open',()=>t.conn.open)
}
async function test(){
  const host=tab();
  await start(host);
  assert.equal(host.conn.host,true);
  assert.equal(host.conn.ticket.length,43);
  assert(!host.conn.address.includes(host.conn.ticket));
  const guest=tab(host.conn.ticket);
  await start(guest);
  await wait('pair',()=>host.conn.paired&&guest.conn.paired);
  assert.equal(host.conn.peer,guest.conn.id);assert.equal(guest.conn.peer,host.conn.id);
  assert.equal(host.conn.code,guest.conn.code);
  assert.equal(guest.conn.host,false);
  console.log('pass: create + join + reciprocal admission');

  const duel=new Duel(2,1,()=>{},36,true),view=new Duel(2,1,()=>{},36,true);
  const n=40;
  for(let i=0;i<n;i++){
    duel.tick(1/60,{x:1,y:0,atk:true},{x:-1,y:0,guard:true});
    assert(guest.conn.write(['input',i,{x:-1,y:0,guard:true}]));
    assert(host.conn.write(['state',i,Wire.pack(duel)]));
  }
  await wait('duplex',()=>guest.msgs.length===n&&host.msgs.length===n);
  for(let i=0;i<n;i++){
    assert.deepEqual(host.msgs[i],['input',i,{x:-1,y:0,guard:true}]);
    assert.deepEqual(guest.msgs[i].slice(0,2),['state',i]);
    assert(Wire.apply(view,guest.msgs[i][2]));
  }
  assert.equal(JSON.stringify(Wire.pack(duel)),JSON.stringify(Wire.pack(view)));
  console.log('pass: 40 ordered input + 40 ordered render snapshots');

  const extra=tab(host.conn.ticket);
  await start(extra);
  await wait('room full',()=>extra.count('full')===1);
  assert(!extra.conn.paired);assert.equal(host.conn.peer,guest.conn.id);
  assert(!extra.conn.write(['ready']));
  assert(host.conn.write(['match',3,'赵云']));
  await wait('existing game continued',()=>guest.msgs.length===n+1);
  assert.deepEqual(guest.msgs.at(-1),['match',3,'赵云']);
  await extra.conn.rx;
  assert.deepEqual(extra.msgs,[]);
  console.log('pass: third guest rejected, admitted pair unaffected');

  for(const [a,b] of [[guest,host],[host,guest]]){
    const old=a.conn.socket,received=b.msgs.length;
    old.close();
    await wait('offline',()=>a.count('offline')===1);
    assert.equal(a.conn.open,false);
    assert.equal(a.conn.write(['ping',1]),false);
    await wait('automatic reconnect',()=>a.conn.open&&a.conn.socket!==old);
    assert.equal(a.count('open'),2);
    assert(a.conn.write(['ping',4]));
    await wait('resumed',()=>b.msgs.length===received+1);
    assert.deepEqual(b.msgs.at(-1),['ping',4]);
    assert.equal(a.count('paired'),1);assert(a.conn.paired);
  }
  console.log('pass: guest and host socket loss, automatic reconnect, message resumed');

  host.conn.socket.bufferedAmount=13000;
  assert.equal(host.conn.write(['state',123]),false);
  assert.equal(host.conn.write(['input',123]),false);
  host.conn.socket.bufferedAmount=0;
  guest.conn.close();
  await wait('guest bye',()=>host.msgs.at(-1)?.[0]==='bye');
  assert(guest.conn.closed);assert.equal(guest.conn.write(['bad']),false);
  assert.equal(host.msgs.filter(m=>m[0]==='bye').length,1);
  host.conn.forget();
  extra.conn.announce();
  await wait('vacant room',()=>host.conn.paired&&extra.conn.paired);
  assert.equal(host.conn.peer,extra.conn.id);
  host.conn.close();
  await wait('host bye',()=>extra.msgs.at(-1)?.[0]==='bye');
  extra.conn.close(false);
  await wait('cleanup',()=>sockets.size===0);
  console.log('pass: backpressure, player bye, explicit forget, new guest, host bye, cleanup');

  const bad=tab('invalid');
  await assert.rejects(()=>bad.conn.start());
  assert.equal(sockets.size,0);
  console.log('pass: invalid invite rejected before opening socket');
  console.log({frames,bytes});
}
test().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>tabs.forEach(t=>t.close(false)));
