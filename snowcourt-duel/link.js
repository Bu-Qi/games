'use strict';
// Only an independent routing name is visible to the WebSocket service.
// The invitation stays in the fragment. The two admitted browsers derive
// a separate, ephemeral Web Crypto key for the match and any rematches.
const CourtLink=(()=>{
 const enc=new TextEncoder(),dec=new TextDecoder();
 const bytes=n=>crypto.getRandomValues(new Uint8Array(n));
 const toURL=arr=>btoa(String.fromCharCode(...arr)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 const fromURL=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const valid=s=>typeof s==='string'&&/^[\w-]{16}$/.test(s);
 const ec={name:'ECDH',namedCurve:'P-256'};
 class Link {
   constructor(ticket,notify){
     this.host=!ticket;this.ticket=ticket||toURL(bytes(32));this.id=toURL(bytes(12));
     this.notify=notify;this.open=false;this.closed=false;this.paired=false;this.seq=0;
     this.rx=Promise.resolve();this.tx=Promise.resolve();this.pending=0;this.queued=0;
     this.address=null;this.socket=null;this.attempts=0;this.peer=null;
   }
   async start(){
     const raw=fromURL(this.ticket);
     if(raw.length!==32||toURL(raw)!==this.ticket)throw Error('invite');
     const route=toURL(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)));
     this.address='wss://router.metapage.io/sc-duel-v1-'+route;
     this.code=route.replace(/[-_]/g,'').slice(0,5).toUpperCase();
     this.lobby=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
     this.keys=await crypto.subtle.generateKey(ec,false,['deriveKey']);
     this.pub=toURL(new Uint8Array(await crypto.subtle.exportKey('raw',this.keys.publicKey)));
     this.connect()
   }
   connect(){
     if(this.closed||this.socket)return;
     clearTimeout(this.retry);
     const ws=this.socket=new WebSocket(this.address);ws.binaryType='arraybuffer';
     const deadline=setTimeout(()=>{if(!this.open)ws.close()},8500);
     ws.onopen=()=>{
       clearTimeout(deadline);
       if(this.closed||ws!==this.socket)return ws.close();
       this.open=true;this.attempts=0;this.notify('open');this.announce()
     };
     ws.onclose=()=>{
       clearTimeout(deadline);
       if(this.closed||ws!==this.socket)return;
       this.open=false;this.socket=null;this.notify('offline');
       this.retry=setTimeout(()=>this.connect(),Math.min(6000,600*2**this.attempts++))
     };
     ws.onerror=()=>ws.close();
     ws.onmessage=e=>{
       const packet=e.data;
       if(!(packet instanceof ArrayBuffer)||packet.byteLength<30||packet.byteLength>8192||this.pending>=48)return;
       this.pending++;
       this.rx=this.rx.then(()=>this.receive(packet)).catch(()=>{}).finally(()=>this.pending--)
     }
   }
   announce(){
     if(!this.host&&!this.paired)this.write(['join',this.pub],'',true)
   }
   async pair(id,pub){
     if(typeof pub!=='string'||!(/^[\w-]{87}$/).test(pub))return false;
     const publicKey=await crypto.subtle.importKey('raw',fromURL(pub),ec,false,[]);
     const key=await crypto.subtle.deriveKey({name:'ECDH',public:publicKey},this.keys.privateKey,
       {name:'AES-GCM',length:256},false,['encrypt','decrypt']);
     if(this.closed)return false;
     this.peer=id;this.pairKey=key;this.peerPub=pub;this.lastSeq=0;this.lastSeen=performance.now();
     return true
   }
   forget(){
     this.paired=false;this.peer=null;this.peerPub=null;this.pairKey=null;this.lastSeq=0
   }
   async receive(packet){
     if(this.closed)return;
     const data=new Uint8Array(packet),lobby=data[0]===0,key=lobby?this.lobby:this.pairKey;
     if(!key)return;
     const clear=await crypto.subtle.decrypt({name:'AES-GCM',iv:data.subarray(1,13)},key,data.subarray(13));
     if(this.closed||!lobby&&key!==this.pairKey)return;
     const [src,to,n,msg]=JSON.parse(dec.decode(clear));
     if(!valid(src)||src===this.id||!Array.isArray(msg)||!Number.isSafeInteger(n)||n<1)return;
     const [type,v]=msg;
     if(lobby){
       if(this.host&&type==='join'&&to===''){
         if(this.peer&&(src!==this.peer||v!==this.peerPub)){this.write(['full'],src,true);return}
         if(!this.peer&&!await this.pair(src,v))return;
         this.write(['accept',this.pub],src,true)
       }else if(!this.host&&to===this.id&&!this.paired){
         if(type==='full'&&!this.peer)this.notify('full');
         if(type==='accept'&&(!this.peer||this.peer===src)){
           if(!this.peer&&!await this.pair(src,v))return;
           this.write(['confirm'])
         }
       }
       return
     }
     if(to!==this.id||src!==this.peer||n<=this.lastSeq)return;
     this.lastSeq=n;this.lastSeen=performance.now();
     if(type==='confirm'&&this.host){
       this.write(['admitted']);
       if(!this.paired){this.paired=true;this.notify('paired')}
       return
     }
     if(type==='admitted'&&!this.host){
       if(!this.paired){this.paired=true;this.notify('paired')}
       return
     }
     if(this.paired)this.notify('message',msg)
   }
   write(message,to=this.peer,lobby=false){
     const key=lobby?this.lobby:this.pairKey,ws=this.socket;
     if(!this.open||!key||this.closed||this.queued>48||ws.readyState!==1)return false;
     if(ws.bufferedAmount>12000&&['state','input'].includes(message[0]))return false;
     const plain=enc.encode(JSON.stringify([this.id,to,++this.seq,message]));
     this.queued++;
     this.tx=this.tx.then(async()=>{
       const iv=bytes(12),box=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,plain);
       const frame=new Uint8Array(13+box.byteLength);frame[0]=lobby?0:1;frame.set(iv,1);frame.set(new Uint8Array(box),13);
       if(ws.readyState===1)ws.send(frame)
     }).catch(()=>{}).finally(()=>this.queued--);
     return true
   }
   close(sayBye=true){
     if(this.closed)return;
     if(sayBye&&this.paired)this.write(['bye']);
     this.closed=true;this.open=false;clearTimeout(this.retry);
     const ws=this.socket;this.tx.finally(()=>ws?.close())
   }
 }
 return Link
})();
