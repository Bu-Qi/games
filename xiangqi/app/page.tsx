"use client"
import React,{useEffect,useRef,useState} from 'react'
import {Volume2,VolumeX,BookOpen,X,UserPlus,DoorOpen,Bot,UsersRound,Undo2,Handshake,Flag,ScrollText,RefreshCcw,Copy,Share2,RotateCw,Check,FlipVertical2,LoaderCircle,ChevronLeft,ChevronRight} from 'lucide-react'
import Board from '../game/Board'
import {type Side,inCheck,legal,other} from '../game/rules'
import {type Room,type Match,fresh,play,undo} from '../game/match'
import {get,set,send,uuid,RoomError,enableAudio,knock} from '../game/client'
import {chooseMove} from '../game/ai'

type Mode='home'|'local'|'bot'|'room'
type Modal='join'|'bot'|'help'|'leave'|'resign'|'records'|'restart'|'invite'|'draw'|'result'|'undo'|'offer'|'close'|''
const name=(s:Side)=>s==='r'?'红方':'黑方'
const offerName={undo:'悔棋',draw:'和棋',rematch:'换边再战'}
const grades=['入门','进阶','高手']
const why=(e:unknown)=>e instanceof Error?e.message:'操作失败，请重试'
const urlFor=(code:string)=>location.origin+location.pathname+'?room='+code
const preserve=(code:string,secret:string)=>{
 try{sessionStorage.setItem('xq-'+code,secret)}catch{}
 set('seat-'+code,secret);set('recent',code)
 window.history.replaceState(null,'',urlFor(code))
}

function Brand(){
 return <div className="brand"><h1><span>中国象棋</span><i>弈<br/>江<br/>山</i></h1></div>
}
function Action({children,onClick,kind='',disabled=false}:{children:React.ReactNode,onClick:()=>void,kind?:string,disabled?:boolean}){
 return <button className={'action '+kind} onClick={onClick} disabled={disabled}><span>{children}</span></button>
}
function Sheet({title,children,dismiss}:{title:string,children:React.ReactNode,dismiss:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
   const el=dialog.current!;el.showModal()
   el.querySelector('input')?.focus()
   return ()=>el.close()
 },[])
 return <dialog ref={dialog} aria-label={title} onCancel={e=>{e.preventDefault();dismiss()}} onClick={e=>{if(e.target===dialog.current)dismiss()}}>
  <div className="sheet">
   <button className="dismiss" aria-label="关闭" onClick={dismiss}><X size={22}/></button>
   <h2>{title}</h2>
   {children}
  </div>
 </dialog>
}
export default function Home(){
 const [mode,setMode]=useState<Mode>('home')
 const [modal,setModal]=useState<Modal>('')
 const [match,setMatch]=useState<Match>(fresh)
 const [side,setSide]=useState<Side>('r')
 const [rotated,rotate]=useState(false)
 const [level,levelSet]=useState(2)
 const [selected,select]=useState(-1)
 const [sound,soundSet]=useState(true)
 const [hints,hintsSet]=useState(true)
 const [code,codeSet]=useState('')
 const [recent,recentSet]=useState('')
 const [room,roomSet]=useState<Room|null>(null)
 const [offline,offlineSet]=useState(false)
 const [busy,busySet]=useState(false)
 const [toast,toastSet]=useState('')
 const [issue,issueSet]=useState('')
 const [inviteLink,setInviteLink]=useState('')
 const secret=useRef('')
 const latest=useRef<Room|null>(null)
 const lock=useRef(false)
 const tick=useRef(0)
 const time=useRef<ReturnType<typeof setTimeout>|undefined>(undefined)
 const tone=useRef(true)
 const home=mode==='home',bot=mode==='bot',local=mode==='local'
 const {history,turn,result,board}=match
 const n=history.length, last=history[n-1], waiting=room&&!room.ready,offer=room?.offer
 const myTurn=local||home||turn===side
 const check=inCheck(board,turn)
 const status=result?result.winner==='draw'?'和棋':name(result.winner)+'胜':local?name(turn)+'走棋':!myTurn?bot?'电脑思考中':'等待对方走棋':'轮到你走棋'
 const winner=result?.winner
 const outcome=!result?'':winner==='draw'?'和棋':local?name(winner as Side)+'胜':winner===side?'你赢了':'对方获胜'
 const canUndo=!!n&&!result&&(!room||room.side!==turn)&&(!bot||n>Number(side==='b'))
 function notice(msg:string){
   clearTimeout(time.current)
   toastSet(msg);time.current=setTimeout(()=>toastSet(''),2400)
 }
 function show(m:Modal){issueSet('');toastSet('');setModal(m)}
 function dismiss(){
   if(lock.current)return
   if(modal==='join'&&home)cleanUrl()
   show('')
 }
 function soundToggle(){
   tone.current=!sound;soundSet(!sound);set('sound',sound?'0':'1')
   if(!sound){enableAudio();knock()}
 }
 function localStart(kind:'local'|'bot',color:Side='r'){
   setMode(kind);setMatch(fresh());setSide(color);rotate(false);select(-1);show('');cleanUrl()
 }
 function cleanUrl(){window.history.replaceState(null,'',location.pathname)}
 function goHome(forget=false){
   ++tick.current
   if(forget&&latest.current&&get('recent')===latest.current.code)set('recent','')
   recentSet(get('recent'))
   latest.current=null;roomSet(null);offlineSet(false);secret.current=''
   select(-1);rotate(false);show('');setMode('home');setMatch(fresh());setSide('r');cleanUrl()
 }
 function update(data:Room){
   const prev=latest.current
   if(prev&&data.version<=prev.version)return
   latest.current=data;roomSet(data)
   setMode('room');setMatch(data.match);setSide(data.side)
   const newRound=!prev||prev.round!==data.round
   if(newRound||prev.match.history.length!==data.match.history.length)select(-1)
   if(newRound){rotate(false);show('')}
   if(prev&&!prev.ready&&data.ready){show('');notice('好友已加入，红方先行')}
   if(prev&&newRound)notice('已换边，你执'+name(data.side))
   if(prev&&!newRound&&prev.match.history.length<data.match.history.length&&tone.current)knock(!!data.match.history.at(-1)?.captured)
   if(data.match.result&&(!prev||!prev.match.result))show('result')
   if(data.offer&&data.offer.side!==data.side)show('offer')
   if(!data.offer&&prev?.offer){
     if(prev.offer.side===prev.side&&!newRound&&prev.match.history.length===data.match.history.length&&prev.match.result?.reason===data.match.result?.reason)notice('请求已结束')
     setModal(m=>m==='offer'?'':m)
   }
 }
 async function connect(action:'create'|'join'|'sync',id='',resume=''){
   if(lock.current)return
   if(action!=='create'&&!/^\d{6}$/.test(id)){issueSet('请输入 6 位房间号');return}
   lock.current=true;busySet(true);issueSet('')
   let key=resume||uuid()
   if(action==='join'){
     try{key=sessionStorage.getItem('xq-'+id)||key}catch{}
   }
   try{
     let data:Room
     try{data=await send(action,key,id)}
     catch(e){
       const stored=get('seat-'+id)
       if(action==='join'&&e instanceof RoomError&&e.status===403&&stored&&stored!==key){
         key=stored;data=await send('sync',key,id)
       }else throw e
     }
     secret.current=key;preserve(data.code,key)
     setInviteLink(urlFor(data.code))
     ++tick.current
     update(data);offlineSet(false)
   }catch(e){
     if(e instanceof RoomError&&[403,404].includes(e.status)&&get('recent')===id){set('recent','');recentSet('')}
     if(action==='join')issueSet(why(e))
     else{notice(why(e));if(action==='sync')cleanUrl()}
   }finally{lock.current=false;busySet(false)}
 }
 async function command(action:string,from?:number,to?:number){
   const cur=latest.current
   if(!cur||lock.current)return
   const generation=tick.current
   lock.current=true;busySet(true)
   try{
     const data=await send(action,secret.current,cur.code,cur.version,from,to)
     if(tick.current!==generation)return
     show('');offlineSet(false)
     if(action==='close'){goHome(true);return}
     update(data)
   }catch(e){
     if(tick.current!==generation)return
     show('');notice(why(e))
     if(e instanceof RoomError&&e.status===409){
       try{update(await send('sync',secret.current,cur.code))}catch{offlineSet(true)}
     }
   }finally{lock.current=false;busySet(false)}
 }
 useEffect(()=>{
   const audio=get('sound')!=='0';tone.current=audio;soundSet(audio);hintsSet(get('hints')!=='0')
   recentSet(get('recent'))
   const id=new URLSearchParams(location.search).get('room')
   if(id&&/^\d{6}$/.test(id)){
     let key=''
     try{key=sessionStorage.getItem('xq-'+id)||''}catch{}
     if(key)void connect('sync',id,key)
     else{codeSet(id);show('join')}
   }
   return ()=>clearTimeout(time.current)
 },[])
 useEffect(()=>{
   if(mode!=='room')return
   const generation=tick.current
   let stopped=false,running=false,delay:ReturnType<typeof setTimeout>,fails=0
   async function poll(){
     if(stopped||generation!==tick.current||running)return
     clearTimeout(delay)
     const cur=latest.current
     if(!cur)return
     running=true
     if(!document.hidden&&!lock.current){
       try{
         const data=await send('sync',secret.current,cur.code)
         if(!stopped&&generation===tick.current&&!lock.current){
           fails=0;offlineSet(false);update(data)
         }
       }catch(e){
         if(!stopped&&generation===tick.current&&!lock.current){
           if(e instanceof RoomError&&[403,404].includes(e.status)){goHome(true);notice(why(e));return}
           ++fails;offlineSet(true)
         }
       }
     }
     running=false
     if(!stopped)delay=setTimeout(poll,fails?Math.min(7000,1200*fails):document.hidden?5000:cur.match.result?2000:cur.ready&&cur.match.turn===cur.side?1650:950)
   }
   delay=setTimeout(poll,650)
   document.addEventListener('visibilitychange',poll)
   window.addEventListener('online',poll)
   return ()=>{stopped=true;clearTimeout(delay);document.removeEventListener('visibilitychange',poll);window.removeEventListener('online',poll)}
 },[mode])
 function apply(m:Match){
   setMatch(m);select(-1)
   if(tone.current)knock(!!m.history.at(-1)?.captured)
   if(m.result)show('result')
 }
 useEffect(()=>{
   if(mode!=='bot'||turn===side||result||modal)return
   const timer=setTimeout(()=>{
     const move=chooseMove(board,turn,level)
     if(move)apply(play(match,move[0],move[1]))
   },340)
   return ()=>clearTimeout(timer)
 },[match,mode,modal,level,side])
 function tap(i:number){
   if(busy)return
   if(waiting){show('invite');return}
   if(result){show('result');return}
   if(!myTurn){notice(status);return}
   if(selected===i){select(-1);return}
   if(board[i]?.[0]===turn){
     const squares=legal(board,i)
     select(i)
     if(!squares.length)notice(check?'请先解除将军':'这枚棋子暂时不能走')
     else if(home)notice('落子即开始人机对弈')
     return
   }
   if(selected<0){notice(home?'点选红子可直接与电脑对弈':'请先点选'+name(turn)+'棋子');return}
   if(!legal(board,selected).includes(i)){notice(check?'请先解除将军':'这一步不能走');return}
   if(home){setMode('bot');setSide('r');levelSet(2);toastSet('');cleanUrl()}
   if(room){void command('move',selected,i);return}
   apply(play(match,selected,i))
 }
 function takeBack(){
   if(room){show('undo');return}
   let back=undo(match)
   if(bot&&back.turn!==side)back=undo(back)
   setMatch(back);select(-1);show('')
 }
 async function copy(text:string,done:string){
   try{await navigator.clipboard.writeText(text);notice(done)}catch{
     const box=document.createElement('textarea')
     box.value=text;box.style.cssText='position:fixed;top:0;left:0;opacity:0;'
     ;(document.querySelector('dialog[open]')||document.body).appendChild(box);box.select()
     let ok=false
     try{ok=document.execCommand('copy')}catch{}
     box.remove();notice(ok?done:'请长按复制房间信息')
   }
 }
 async function share(){
   if(!room)return
   if(navigator.share){
     try{await navigator.share({title:'中国象棋',text:'来一局中国象棋！房间号 '+room.code,url:inviteLink});return}
     catch(e){if(e instanceof Error&&e.name==='AbortError')return}
   }
   await copy(inviteLink,'邀请链接已复制')
 }
 function exit(){
   if(waiting)show('close')
   else if(result||(!room&&!n))goHome(!!result)
   else show('leave')
 }
 function resume(){
   const previous=get('seat-'+recent)
   if(previous)void connect('sync',recent,previous)
   else {codeSet(recent);show('join')}
 }
 const invite=<div className="invite">
    <p>房间号</p>
    <button className="digits" onClick={()=>copy(room!.code,'房间号已复制')}>{room?.code}<Copy size={20}/></button>
    <div className="hint">{waiting?'等待好友加入，你执红':'使用原浏览器可回到本局'}</div>
    <Action kind="red" onClick={share}><Share2/>邀请好友</Action>
    <Action kind="cream" onClick={()=>copy(inviteLink,'邀请链接已复制')}><Copy/>复制链接</Action>
    <input className="link-text" readOnly aria-label="邀请链接" value={inviteLink} onFocus={e=>e.target.select()}/>
 </div>
 function confirm(title:string,description:string,label:string,act:()=>void){
   return <Sheet title={title} dismiss={dismiss}><p>{description}</p><div className="twins">
     <Action kind="cream" disabled={busy} onClick={dismiss}>取消</Action>
     <Action kind="red" disabled={busy} onClick={act}>{label}</Action></div></Sheet>
 }
 const historyRows=Array.from({length:Math.ceil(n/2)},(_,i)=><li key={i}><b>{i+1}</b><span>{history[i*2].name}</span><span>{history[i*2+1]?.name}</span></li>)
 const toastView=toast?<div className="toast" role="status">{toast}</div>:null
 return <main className={home?'home':'playing'} onPointerDown={()=>{if(tone.current)enableAudio()}}>
   <div className="land" aria-hidden/>
   <nav aria-label="工具">
     {!home&&<button className="back" aria-label="返回大厅" onClick={exit}><ChevronLeft/></button>}
     <button aria-label={sound?'关闭音效':'开启音效'} onClick={soundToggle}>{sound?<Volume2/>:<VolumeX/>}</button>
     <button aria-label="玩法说明" onClick={()=>show('help')}><BookOpen/></button>
   </nav>
   <div className="stage">
     <Brand/>
     <div className="board-slot">
       <Board match={match} flip={(!home&&side==='b')!==rotated} selected={selected} onSquare={tap} hints={hints}/>
     </div>
     {home?<section className="menu" aria-label="对弈模式">
        <Action kind="red" disabled={busy} onClick={()=>connect('create')}>{busy?<LoaderCircle className="spin"/>:<UserPlus/>}创建房间</Action>
        <Action kind="green" disabled={busy} onClick={()=>{codeSet('');show('join')}}><DoorOpen/>加入房间</Action>
        <div className="twins">
         <Action kind="cream" onClick={()=>{setSide('r');show('bot')}} disabled={busy}><Bot/>人机对弈</Action>
         <Action kind="cream" onClick={()=>localStart('local')} disabled={busy}><UsersRound/>同屏对弈</Action>
        </div>
        {recent&&<button className="resume" onClick={resume} disabled={busy}><RefreshCcw size={16}/>返回房间 {recent}</button>}
     </section>:<section className={'controls '+(waiting?'waiting':'')}>
       {waiting?<>{invite}<button className="sub" onClick={exit}>解散房间</button></>:<>
        <div className="play-status">
          <div className="info">
            {room?<button className="code" onClick={()=>show('invite')}>房间 {room.code} <Copy size={15}/></button>:<span>{local?'同屏对弈':'人机 · '+grades[level-1]}</span>}
            <span>{local?'第 '+(Math.floor(n/2)+1)+' 回合':'你执'+name(side)}</span>
          </div>
          <h2 className={turn}>{offline?'重新连接中':(check&&!result?'将军 · ':'')+status}</h2>
          <div className="last">{last?'上一步　'+last.name:'红方先行'}</div>
        </div>
        {offer?<button className="request" onClick={()=>show('offer')}>{offer.side===side?'等待对方回应':'对方请求'} · {offerName[offer.type]} <ChevronRight size={16}/></button>:null}
        {result?<div className="twins final-actions"><Action kind="red" disabled={busy||!!offer} onClick={()=>room?command('rematch'):localStart(local?'local':'bot',side)}>{room?'换边再战':'再来一局'}</Action><Action kind="cream" onClick={()=>goHome(true)}>返回大厅</Action></div>:null}
        <div className="tools">
         {!result&&<button onClick={takeBack} disabled={!canUndo||busy||!!offer}><Undo2/>悔棋</button>}
         <button onClick={()=>show('records')}><ScrollText/>棋谱</button>
         <button onClick={()=>rotate(!rotated)}><FlipVertical2/>翻转</button>
         {!result&&(room?<button disabled={busy||!!offer} onClick={()=>show('draw')}><Handshake/>求和</button>:<button onClick={()=>show('restart')}><RotateCw/>重开</button>)}
         {!result&&<button disabled={busy} onClick={()=>show('resign')}><Flag/>认输</button>}
        </div>
       </>}
     </section>}
   </div>
   {!modal&&toastView}
   {waiting&&offline&&<div className="reconnect">网络中断，正在重新连接…</div>}
   {modal==='join'&&<Sheet title="加入房间" dismiss={dismiss}>
     <form onSubmit={e=>{e.preventDefault();void connect('join',code)}}>
      <label htmlFor="code">请输入好友分享的 6 位房间号</label>
      <input id="code" type="text" inputMode="numeric" autoComplete="off" maxLength={6} placeholder="000000" value={code} onChange={e=>{codeSet(e.target.value.replace(/\D/g,'').slice(0,6));issueSet('')}}/>
      {issue&&<p className="error" role="alert">{issue}</p>}
      <button className="action green" disabled={busy||code.length!==6}><span>{busy?'正在加入…':'加入房间'}</span></button>
     </form>
   </Sheet>}
   {modal==='bot'&&<Sheet title="人机对弈" dismiss={dismiss}>
     <h3>选择难度</h3><div className="choices">{grades.map((g,i)=><button key={i} aria-pressed={level===i+1} onClick={()=>levelSet(i+1)}>{g}</button>)}</div>
     <h3>选择执子</h3><div className="choices">{(['r','b'] as const).map(c=><button key={c} aria-pressed={side===c} onClick={()=>setSide(c)}>{c==='r'?'执红先手':'执黑后手'}</button>)}</div>
     <Action kind="red" onClick={()=>localStart('bot',side)}>开始对弈</Action>
   </Sheet>}
   {modal==='help'&&<Sheet title="玩法说明" dismiss={dismiss}>
     <div className="help">
      <h3>好友对弈</h3><p>创建房间后，将 6 位房间号或邀请链接发给好友。房主执红先走，好友执黑。再战时双方换边。</p>
      <p>刷新可续局，离开后可用原浏览器重新加入。房间连续 24 小时无对局操作后失效。</p>
      <h3>点选棋子，再点落点</h3><p>圆点表示可走位置，圆环标记可吃的棋子。再次点击选中的棋子可取消。大厅直接走红子可快速开始人机对弈。</p>
      <p>车走直线，马走日，象走田不过河，炮隔一子吃子。士走斜线，将帅走直线，均限九宫内。兵卒过河后可以横走，不能后退。</p>
      <h3>胜负与和棋</h3><p>将帅不能照面。无棋可走的一方判负。同一局面同方走棋出现三次，或连续 60 回合未吃子，本游戏判和。</p>
      <p>联机悔棋须在对方落子前申请，经对方同意后撤回一步。</p>
      <button className="toggle" aria-pressed={hints} onClick={()=>{set('hints',hints?'0':'1');hintsSet(!hints)}}>显示可走位置 <i>{hints&&<Check size={16}/>}</i></button>
     </div>
   </Sheet>}
   {modal==='invite'&&<Sheet title="邀请好友" dismiss={dismiss}>{invite}{toastView}</Sheet>}
   {modal==='records'&&<Sheet title="棋谱" dismiss={dismiss}>{n?<><div className="record-top"><span>回合</span><span>红方</span><span>黑方</span></div><ol className="records" ref={node=>{if(node)node.scrollTop=node.scrollHeight}}>{historyRows}</ol></>:<p>双方还未落子</p>}</Sheet>}
   {modal==='offer'&&offer&&<Sheet title={offerName[offer.type]} dismiss={dismiss}>
     <p>{offer.side===side?'已发出请求，等待对方回应。':'对方请求'+offerName[offer.type]+'，是否同意？'}</p>
     <div className="twins"><Action kind="cream" disabled={busy} onClick={()=>command('decline')}>{offer.side===side?'撤回请求':'拒绝'}</Action>
     {offer.side!==side&&<Action kind="green" disabled={busy} onClick={()=>command('accept')}>同意</Action>}</div>
   </Sheet>}
   {modal==='result'&&result&&<Sheet title={outcome} dismiss={dismiss}>
     <p>{result.reason} · 共 {n} 步</p>
     <div className="twins"><Action kind="cream" onClick={()=>goHome(true)}>返回大厅</Action>
       <Action kind="red" disabled={busy||!!offer} onClick={()=>room?command('rematch'):localStart(local?'local':'bot',side)}>{room?'换边再战':'再来一局'}</Action>
     </div>
     <button className="sub" onClick={()=>show('records')}>查看棋谱</button>
   </Sheet>}
   {modal==='undo'&&confirm('申请悔棋','对方同意后，将撤回你刚走的一步。','申请悔棋',()=>command('undo'))}
   {modal==='draw'&&confirm('求和','向对方发出和棋请求？','确认求和',()=>command('draw'))}
   {modal==='resign'&&confirm('认输',(local?name(turn):'你')+'确认认输并结束本局吗？','确认认输',()=>{
     if(room)void command('resign')
     else{setMatch({...match,result:{winner:other(local?turn:side),reason:name(local?turn:side)+'认输'}});show('result')}
   })}
   {modal==='restart'&&confirm('重新开局','当前棋局将结束，双方重新摆棋。','重新开始',()=>localStart(local?'local':'bot',side))}
   {modal==='close'&&confirm('解散房间','解散后，原房间号和邀请链接将失效。','解散房间',()=>command('close'))}
   {modal==='leave'&&confirm('返回大厅',room?'棋局会保留。可在原浏览器通过房间号继续对弈。':'离开后不会保留当前棋局。','返回大厅',()=>goHome())}
 </main>
}
