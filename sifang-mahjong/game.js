import {face} from "./tiles.js"
import {newGame, step, view, auto, legal} from "./engine.js"

const $=id=>document.getElementById(id),app=$('app'),overlay=$('overlay')
const read=(key,d=null)=>{try{return JSON.parse(localStorage.getItem('sf:'+key))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('sf:'+k,JSON.stringify(v))}catch{}}
const service='https://sifang-mahjong.nobleperiwinkle12.chatgpt.site'
const github=location.hostname.endsWith('github.io')
const api=(github?service:'')+'/api/room'
const modes={
  sc:{name:'四川麻将',title:'血战到底',size:108,icon:4,desc:'换三张 · 定缺 · 可一炮多响', rules:['只用万、筒、条。换三张时选三张同花色牌，四家随机按同一方向交换。','选择一门定缺，有缺门牌时必须先打完。不能吃，也不能碰、杠或胡缺门牌。','支持七对，四张相同牌算两对。有人胡后剩余玩家继续，三家胡或摸完牌结束。可一炮多响，过胡需等自己再摸牌。']},
  ne:{name:'东北麻将',title:'哈尔滨简化',size:112,icon:31,desc:'带红中 · 可吃碰 · 开门胡',rules:['万、筒、条加红中。只可吃上家，碰和明杠不限方向。默认胡牌前须吃、碰或明杠开门，暗杠不算。','默认至少两门数牌，带一、九或红中。有顺子，也要有刻子或杠，红中作将可代替刻子。最多亮三组。','只胡四组加一对，不算七对。系统自动提示听牌，不用报听，不摸宝。房主可单独关闭开门和牌型限制。']},
  classic:{name:'经典麻将',title:'推倒胡',size:136,icon:32,desc:'带风牌 · 可吃碰 · 可七对',rules:['万、筒、条和东南西北中发白。仅能吃上家打出的数牌，风牌和箭牌不能组成顺子。','可门清胡，也可七对，四张相同牌算两对。不设花牌、起胡番数或特殊役种。','有人胡即结束。若多人胡同一张，按出牌者的下家起顺序，离得最近者优先。']}
}
const texts=['大家好！','好牌！','等我一下','打得漂亮','再来一局','轮到你啦']
const labels={hu:'胡',pass:'过',chi:'吃',peng:'碰',gang:'明杠',bugang:'补杠',angang:'暗杠'}
const paths={
  volume:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5z" fill="currentColor"/><path d="M15 8q4 4 0 8m3-11q7 7 0 14"/>',
  mute:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5z" fill="currentColor"/><path d="m16 9 6 6m0-6-6 6"/>',
  pen:'<path d="m15 5 4 4M4 20l5-1L21 7a3 3 0 0 0-4-4L5 15z"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14M5 9l4 .5m-4 3 4 .5m6-3.5 4-.5m-4 4 4-.5"/>',
  solo:'<rect x="3" y="6" width="18" height="14" rx="5"/><path d="M12 6V2h3M8 11v2m8-2v2m-6 3h4M1 11v4m22-4v4"/>',
  exit:'<path d="M4 10v11h6v-7h4v7h6V10M2 11l10-9 10 9"/>',
  log:'<path d="M5 7H3V3M3 7a10 10 0 1 1-.5 8M12 7v6l4 2"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M4 16H3V5q0-2 2-2h10v1"/>',
  chat:'<path d="M3 20l1-5A9 8 0 1 1 8 18zM8 11h.2m3.8 0h.2m3.8 0h.2"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  fullscreen:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>'
}
const ic=n=>`<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${paths[n]||''}</svg>`
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`)
const btn=(id,str,cls='',arg='',attr='')=>`<button type="button" class="${cls}" data-do="${id}" data-key="${esc(arg)}" ${attr}>${str}</button>`
const round=(id,icon,title)=>btn(id,ic(icon),'round','',`title="${title}" aria-label="${title}"`)
const avatar=n=>`<i class="avatar" style="background-position:${(n%4)*100/3}% ${Math.floor(n/4)*100}%" aria-hidden="true"></i>`
const tn=t=>t<27?'一二三四五六七八九'[t%9]+'万筒条'[Math.floor(t/9)]:['东风','南风','西风','北风','红中','发财','白板'][t-27]
const faces=Array.from({length:34},(_,i)=>face(i))
const tile=(t,cls='')=>`<i class="tile ${t<0?'back':''} ${cls}" aria-label="${t<0?'暗牌':tn(t)}">${faces[t]||''}</i>`
const tiles=arr=>arr.map(t=>tile(t)).join('')
const winds='东南西北',suit='万筒条',seats=[0,1,2,3]
const plus=n=>n>0?'+'+n:n
const inviteCode=()=>new URL(location.href).searchParams.get('room')||''
const newKey=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('')
const profile=read('profile',{name:'雀友'+(1000+Math.floor(Math.random()*9000)),avatar:0})
const config=read('config',{mode:'sc',options:{exchange:true,strict:true,open:true,selfOnly:false}})
let mode=config.mode, opt=config.options
let room=null, solo=null, panel='', selected=[], edit={}, guide=mode, token='', sound=read('sound',true)
let busy=false, pollId, aiId, toastId, netFail=false, delta=0, callNo=0, animLast='', lastPlay=''
save('profile',profile)
function notify(s,ms=2300){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastId);toastId=setTimeout(()=>$('toast').classList.remove('show'),ms)}
let ctx
function fx(kind='tap'){
  if(!sound)return
  try{
    ctx ||= new (window.AudioContext||window.webkitAudioContext)()
    if(ctx.state==='suspended')ctx.resume()
    const at=ctx.currentTime
    const strike=(f,delay,dur,vol,noise=false)=>{
      const source=noise?ctx.createBufferSource():ctx.createOscillator(),gain=ctx.createGain()
      if(noise){
        const b=ctx.createBuffer(1,Math.round(ctx.sampleRate*dur),ctx.sampleRate),a=b.getChannelData(0)
        for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
        source.buffer=b
        const filter=ctx.createBiquadFilter();filter.type='bandpass';filter.frequency.value=f;filter.Q.value=1.5
        source.connect(filter).connect(gain)
      }else{
        source.type='sine';source.frequency.setValueAtTime(f,at+delay);source.frequency.exponentialRampToValueAtTime(f*.82,at+delay+dur)
        source.connect(gain)
      }
      gain.gain.setValueAtTime(vol,at+delay);gain.gain.exponentialRampToValueAtTime(.0001,at+delay+dur)
      gain.connect(ctx.destination);source.start(at+delay);source.stop(at+delay+dur)
    }
    if(kind==='tile'){strike(2400,0,.07,.48,true);strike(760,0,.054,.14);strike(1200,.055,.06,.24,true)}
    else if(kind==='win'){strike(1240,0,.65,.09);strike(1860,0,.51,.03);strike(2930,0,.36,.05)}
    else if(kind==='turn'){strike(925,0,.26,.11);strike(1800,0,.12,.04)}
    else{strike(490,0,.065,.075);strike(1780,0,.036,.14,true)}
  }catch{}
}
function modal(title,body,type=''){
  overlay.innerHTML=`<div class="veil"><div class="modal ${type}" role="dialog" aria-modal="true" aria-label="${title}">
    <header><h2>${title}</h2>${round('close','close','关闭')}</header><div class="content">${body}</div></div></div>`
}
function close(){panel='';overlay.innerHTML='';if(solo)runAI()}
const soundBtn=()=>round('sound',sound?'volume':'mute',sound?'关闭音效':'开启音效')
function lobby(){
  const resume=read('last')
  app.innerHTML=`<div class="lobby"><picture><source media="(max-aspect-ratio: 1/1)" srcset="./portrait.webp"><img src="./hall.webp" alt="四方雀馆"></picture>
  <div class="glints">${[0,1,2,3,4,5,6].map(i=>`<i style="--i:${i}"></i>`).join('')}</div>
  <header class="lobbybar"><div>${btn('profile',`${avatar(profile.avatar)}<span>${esc(profile.name)}</span>${ic('pen')}`,'profile')}</div>
    <div>${soundBtn()}${document.fullscreenEnabled?round('screen','fullscreen','切换全屏'):''}</div></header>
  <div class="homeactions"><div class="cta">
  ${btn('create',`<span class="gameico">${tile(31)}<b>${ic('plus')}</b></span>创建房间`,'big gold')}
  ${btn('join',`<span class="gameico duo">${tile(32)}${tile(4)}</span>加入房间`,'big jade')}</div>
  <div class="secondary">${btn('solo',ic('solo')+'单人练习')}${btn('guide',ic('book')+'玩法说明')}</div></div>
  ${resume&&resume.time>Date.now()-86400000?btn('resume','回到房间 '+esc(resume.code),'resume',resume.code):''}</div>`
}
function showProfile(){
  panel='profile'
  modal('我的资料',`<div class="avatars">${faces.slice(0,8).map((_,i)=>btn('avatar',avatar(i),edit.avatar===i?'chosen':'',i,`aria-label="头像 ${i+1}"`)).join('')}</div>
  <label class="field">牌桌昵称<input autocomplete="nickname" id="name" maxlength="8" value="${esc(edit.name)}" placeholder="起个昵称，最多 8 个字"></label>
  ${btn('saveprofile','保存','primary gold')}`)
}
const choices=active=>`<div class="modes">${Object.entries(modes).map(([id,m])=>btn('mode',`${tile(m.icon)}<strong>${m.name}</strong><small>${m.title}</small>`,id===active?'chosen':'',id,`aria-pressed="${id===active}"`)).join('')}</div>`
function setting(id,label){return btn('toggle',`${label}<i></i>`,'toggle '+(opt[id]?'on':''),id,`role="switch" aria-checked="${opt[id]}"`)}
function how(m,o){
  return [(m==='sc'?(o.exchange?'换三张 · 定缺':'定缺')+' · 血战到底':m==='classic'?'带风牌 · 可七对':[o.open?'须开门':'可门清',o.strict?'限牌型':'不限牌型'].join(' · ')),o.selfOnly?'仅自摸':'可点炮'].join(' · ')
}
function setup(){
  const training=panel==='solo'
  modal(training?'单人练习':'创建房间',`${choices(mode)}
  <div class="explain">${modes[mode].size} 张　${mode==='sc'?'不吃牌，三家胡或牌摸完为止':mode==='ne'?'万筒条加红中，可吃碰杠':'万筒条加风箭，可吃碰杠'}</div>
  <div class="settings">${mode==='sc'?setting('exchange','开局换三张'):mode==='ne'?setting('open','胡牌须开门')+setting('strict','至少两门、带幺九或中、有刻有顺'):''}${setting('selfOnly','仅限自摸')}</div>
  ${btn('submit',training?'开始练习':'创建好友房','primary gold')}
  <p class="foot">${training?'和三位电脑牌友练习，出牌不限时':'可邀请 1 至 3 位好友，开局时电脑补齐空位'}</p>`,'setupbox')
}
function rules(){
  const m=modes[guide]
  modal('玩法说明',`${!room?choices(guide):`<div class="explain">${m.name} · ${how(room.mode,room.options)}</div>`}
  <article><h3>${m.title} · ${m.size} 张</h3>
  ${m.rules.map(l=>`<p>${l}</p>`).join('')}
  <h3>怎样胡牌</h3><div class="sample">${[[0,1,2],[2,3,4],[10,11,12],[14,14,14],[15,15]].map(arr=>`<span>${tiles(arr)}</span>`).join('')}</div>
  <p>通常为四组顺子、刻子或杠，再加一对将。联机出牌限时 30 秒，吃碰杠胡限时 15 秒。超时由电脑代打。${guide!=='sc'?'同一张牌按胡、碰杠、吃的顺序处理，胡牌按座次截胡。':''}</p>
  <h3>本馆简化积分</h3><p>底分 1 分。对对胡、七对、杠上花、抢杠胡和每个杠各翻倍，清一色乘四，每家每次最多付 16 分。自摸由未胡各家付分，点炮由出牌人付分。流局不另计，下一局轮庄。</p>
  <p>只记录本桌娱乐积分。${guide==='sc'?'不另计查花猪、查大叫和刮风下雨。':''}房间闲置 24 小时后失效。</p></article>`,'rules')
}
function joinPanel(code=''){
  panel='join'
  modal('加入房间',`<label class="field">输入好友的 6 位房间号<input class="digits" type="text" id="code" maxlength="6" inputmode="numeric" placeholder="000000" value="${esc(code)}"></label>
  ${btn('submit','加入房间','primary jade')}
  <p class="foot">使用「${esc(profile.name)}」加入牌局</p>`)
}


const nav=()=>`<header class="bar"><div>${round('back','exit','离开房间')}${solo?'<b>练习桌</b>':btn('copy',room.code+ic('copy'),'code')}<span class="net" id="net">${netFail?'重连中':''}</span></div>
  <div>${room.game?round('log','log','出牌记录'):''}${round('guide','book','玩法说明')}${soundBtn()}</div></header>`
function waiting(){
  const r=room,n=r.members.filter(Boolean).length
  app.innerHTML=`<div class="waiting">${nav()}
  <div class="lounge">
  <h1>${modes[r.mode].name}<small> · ${modes[r.mode].title}</small></h1><p>${how(r.mode,r.options)}</p>
  ${btn('copy',`<span>房间号</span><b>${r.code}</b>${ic('copy')}`,'number')}
  <div class="chairs">${r.members.map((m,i)=>m?
    `<div class="chair">${avatar(m.avatar)}<b>${esc(m.name)}</b><small>${m.online?(i===r.host?'房主':'已入座'):'离线'}${i===r.seat?' · 我':''}</small></div>`:
    btn('copy',`<i>${ic('plus')}</i>邀好友`,'chair vacant')).join('')}</div>
  <div class="barbtn">${btn('copy','邀请好友','primary jade')}${r.host===r.seat?btn('start','开始游戏','primary gold'):''}</div>
  <p class="foot">${n} / 4 人入座　${r.host!==r.seat?'等待房主开局':n===4?'好友已到齐，可以开局了':'开局时空位由电脑补齐'}</p>
  </div></div>`
}
const wind=i=>winds[i]
const gscore=(r,i)=>r.members[i].score+(r.game.phase==='end'?0:r.game.players[i].score)
const playerName=i=>room.members[i].name
function melds(p){return p.melds.map(m=>`<span class="combo">${tiles(m.tiles)}</span>`).join('')}
function who(i,pos) {
  const g=room.game,p=g.players[i],m=room.members[i], current=g.phase==='turn'&&g.turn===i
  const status=!m.online?'离线':p.won?'已胡':(g.phase==='exchange'||g.phase==='lack')&&p.ready?'已选':p.lack!==null?'缺'+suit[p.lack]:''
  return `<div class="player ${pos} ${current?'active':''} ${p.won?'won':''}">
  <div class="person">${avatar(m.avatar)}<div class="name"><span>${esc(m.name)}${m.bot?'<em>电脑</em>':''}</span><b>${wind(i)}${i===g.dealer?'<em class="dealer">庄</em>':''} <u>${plus(gscore(room,i))}</u>${status?`<em class="playerstate">${status}</em>`:''}</b></div></div>
  ${i!==room.seat?`<div class="pack">${melds(p)}<span class="hiddenhand">${Array.from({length:p.count},()=>tile(-1)).join('')}</span></div>`:''}</div>`
}
function river(i,pos){
  const g=room.game, d=g.players[i].discards
  return `<div class="river ${pos} ${d.length>24?'dense':''}">${d.map((t,j)=>tile(t,i===g.last?.seat&&!g.last.rob&&j===d.length-1?'latest':'')).join('')}</div>`
}
function center(){
  const r=room,g=r.game,c=r.seat
  return `<div class="arena"><div class="mandala"></div>
    ${river(c,'south')}${river((c+1)%4,'east')}${river((c+2)%4,'north')}${river((c+3)%4,'west')}
    <div class="dial">${seats.map((v)=>{const i=(c+v)%4;return `<span class="w${v} ${g.phase==='turn'&&g.turn===i?'lit':''}">${wind(i)}</span>`}).join('')}
    <div class="inner"><b>${g.remaining}</b><small>余牌</small></div></div>
    </div>`
}
function handUI(){
  const g=room.game,p=g.players[room.seat],a=g.actions
  const canSelect=a.some(o=>o.type==='discard'),ex=g.phase==='exchange'&&a.length>0
  const forced=canSelect&&p.hand.some(t=>Math.floor(t/9)===p.lack)
  return `<div class="hand ${read('wide',true)?'bigtiles':''} ${p.hand.length<=7?'short':''}">${p.hand.map((t,i)=>{
    const enabled=ex||a.some(o=>o.type==='discard'&&o.tile===t)
    let cls=`handbtn ${selected.includes(i)?'picked':''} ${!enabled&&forced?'blocked':''} ${i===p.hand.length-1&&p.drawn!==null?'drawn':''} ${g.tips[t]?'listening':''}`
    return btn('tile',tile(t),cls,i,`aria-label="${tn(t)}" aria-pressed="${selected.includes(i)}"`)
  }).join('')}</div>`
}
function tipline(){
  const g=room.game,p=g.players[room.seat],n=g.actions.length,t=p.hand[selected[0]]
  if(g.phase==='end')return g.reason
  if(g.phase==='exchange')return n?`换三张 · 选三张同花色牌（${selected.length}/3）`:'等待其他玩家换牌'
  if(g.phase==='lack')return n?'定缺 · 选一门要先打完的花色':'等待其他玩家定缺'
  if(p.won)return '已胡牌，等待本局结束'
  if(g.phase==='claim'&&n)return `${wind(g.last.seat)}家${g.last.rob?'补杠':'打出'} ${tn(g.last.tile)}`
  if(n&&t!==undefined)return `再点一次，打出${tn(t)}`
  if(n&&g.actions.some(a=>a.type==='hu'))return '可以自摸了！'
  if(n&&p.hand.some(t=>Math.floor(t/9)===p.lack))return '请先打完'+suit[p.lack]+"牌"
  if(n)return '轮到你了 · 点两次出牌'
  if(g.phase==='claim')return '等待其他玩家响应'
  return `${wind(g.turn)}家出牌中`
}
function actionsUI(){
  const g=room.game,p=g.players[room.seat],a=g.actions
  let actions=''
  if(a.length){
    if(g.phase==='exchange')actions=btn('suggest','推荐','action plain')+btn('exchange','换三张','action gold','',selected.length===3?'':'disabled')
    else if(g.phase==='lack')actions=a.map((x,i)=>btn('move',`缺${suit[x.suit]} <small>${p.hand.filter(t=>Math.floor(t/9)===x.suit).length}张</small>`,'action gold',i)).join('')
    else {
      actions=a.map((x,i)=>x.type==='discard'?'':btn('move',
        (x.type==='chi'?`<span class="run">${tiles(x.tiles)}</span>`:['angang','bugang'].includes(x.type)?tile(x.tile):'')+
        (x.type==='hu'&&g.phase==='turn'?'自摸':labels[x.type]),
        `action ${x.type==='hu'?'red':x.type==='pass'?'plain':'gold'}`,i)).join('')
      if(selected.length&&g.phase==='turn')actions+=btn('discard','出牌','action gold')
    }
  }
  const waits=selected.length&&g.phase==='turn'?g.tips[p.hand[selected[0]]]:g.waits
  return `<div class="control"><div class="turntip ${a.length?'now':''}">${!solo&&a.length?'<b id="clock"></b>':''}${tipline()}</div>
  ${waits?.length?`<div class="waits">听 ${tiles(waits)}</div>`:''}
  ${actions?`<div class="actions">${actions}</div>`:''}</div>`
}
function table(){
  const r=room,g=r.game,c=r.seat,p=g.players[c]
  const say=r.say&&Date.now()+delta-r.say.at<4500?r.say:null
  const current=g.last&&!p.won&&['turn','claim'].includes(g.phase)?g.last:null
  const last=current?`${current.seat}:${current.tile}:${g.log.at(-1)}:${g.remaining}`:''
  app.innerHTML=`<div class="table">${nav()}<div class="info">${modes[r.mode].title} · 第 ${r.round} 局</div>
    <div class="tablearea">${center()}
    ${who((c+2)%4,'top')}${who((c+1)%4,'right')}${who((c+3)%4,'left')}
    ${current?`<div class="out ${last!==animLast?'fresh':''}">${tile(current.tile)}<b>${wind(current.seat)}家${current.rob?'补杠':''}</b></div>`:''}
    </div>
    <div class="tray"><div class="row">${who(c,'self')}<div class="mymelds">${melds(p)}</div>
    <div class="options">${btn('resize',read('wide',true)?'单排':'双排','arrange')}${solo?'':round('chat','chat','快捷聊天')}</div></div>
    <div id="playzone">${actionsUI()}${handUI()}</div></div>
    ${say?`<div class="speech" id="talk">${esc(playerName(say.seat))}　${say.text}</div>`:''}
    </div>`
  animLast=last
  if(g.phase==='end'&&panel!=='log'&&panel!=='back'&&panel!=='guide')settle()
  if(g.phase!=='end'&&panel==='end')close()
  clock()
}
function settle(){
  panel='end'
  const g=room.game
  modal('第 '+room.round+' 局 · '+(g.wins.length?'本局结算':'流局'),
    `<div class="results">${seats.slice().sort((i,j)=>g.players[j].score-g.players[i].score).map(i=>{
      const p=g.players[i],w=g.wins.find(x=>x.seat===i)
      return `<div class="scoreline"><div>${avatar(room.members[i].avatar)}<b>${esc(playerName(i))}${i===room.seat?'（我）':''}</b>
      <strong class="${p.score>0?'up':''}">${plus(p.score)}</strong><small>累计 ${plus(room.members[i].score)}</small></div>
      ${w?`<p>${w.labels.join(' · ')}　${w.seat===w.from?'':esc(playerName(w.from))+'点炮'}</p>`:''}
      <div class="reveal">${melds(p)}${tiles(p.hand)}${w&&w.from!==i?tile(w.tile,'woncard'):''}</div></div>`}).join('')}</div>
    <div class="barbtn">${btn('back','离开','primary plain')}${room.host===room.seat?btn('again','再来一局','primary gold'):'<b>等待房主继续</b>'}</div>`,'resultsbox')
}
function clock(){
  if($('clock'))$('clock').textContent=Math.max(0,Math.ceil((room.deadline-Date.now()-delta)/1000))+'s'
  if($('talk')&&Date.now()+delta-room.say.at>4500)$('talk').remove()
}
setInterval(clock,250)
function renderRoom(r){
  if(!room||r.seq!==room.seq){selected=[]}
  const g=r.game,lg=g?.log.at(-1)||''
  const old=room?.game
  if(g){
    if(g.wins.length>(old?.wins.length||0)||g.phase==='end'&&old?.phase!=='end')fx('win')
    else if(lg!==lastPlay){fx('tile');if(/碰|杠|吃|胡|自摸|换三张/.test(lg))notify(lg,1500)}
    if(g.actions.length&&(!old?.actions.length||old.phase!==g.phase))setTimeout(()=>fx('turn'),100)
    lastPlay=lg
  }
  room=r
  if(g)table();else waiting()
}
function localStart(){
  const round=(solo?room.round:0)+1
  const members=solo?room.members:[{...profile,score:0,online:true},...['团团','小橘','阿松'].map((name,j)=>({name,avatar:[1,3,5][j],score:0,online:true,bot:true}))]
  solo=newGame(mode,opt,(round-1)%4)
  room={members,host:0,round,mode,options:opt,seat:0,seq:0}
  close();localRender()
}
function localRender(){
  if(solo.phase==='end')solo.players.forEach((p,i)=>room.members[i].score+=p.score)
  const g=view(solo,0)
  renderRoom({...room,game:g,seq:room.seq+1})
  runAI()
}
function runAI(){
  clearTimeout(aiId)
  if(!solo||panel||solo.phase==='end'||legal(solo,0).length)return
  aiId=setTimeout(()=>{
    if(!solo||panel)return
    for(let i=1;i<=3;i++){
      const a=auto(solo,i)
      if(a){
        const prev=solo.phase
        step(solo,i,a)
        if(prev!==solo.phase||prev==='turn')break
      }
    }
    localRender()
  },['exchange','lack'].includes(solo.phase)?480:770)
}
function zone(){
  if(!$('playzone'))return
  $('playzone').innerHTML=actionsUI()+handUI();clock()
}
function doMove(a){
  if(!a||busy)return
  selected=[]
  if(solo){step(solo,0,a);localRender()}
  else transmit('play',{action:a,seq:room.seq})
}
function choose(i){
  const g=room.game,a=g.actions,p=g.players[room.seat],v=p.hand[i]
  if(!a.length)return
  if(g.phase==='exchange'){
    if(selected.includes(i))selected=selected.filter(x=>x!==i)
    else if(selected.length===3)return notify('已选三张，可再点一下取消')
    else if(selected.length&&Math.floor(p.hand[selected[0]]/9)!==Math.floor(v/9))return notify('换出的三张牌要同一花色')
    else if(p.hand.filter(t=>Math.floor(t/9)===Math.floor(v/9)).length<3)return notify('这门牌不足三张')
    else selected.push(i)
  }else if(g.phase==='turn'){
    const out=a.find(o=>o.type==='discard'&&o.tile===v)
    if(!out)return notify('请先出'+suit[p.lack]+"牌")
    if(selected[0]===i)return doMove(out)
    selected=[i]
  }else return
  zone()
}
function suggest(){
  const g=room.game,p=g.players[room.seat]
  const a=auto({players:g.players,phase:g.phase,choices:[null,null,null,null],mode:g.mode,options:g.options},room.seat)
  selected=[]
  for(const t of a.tiles)selected.push(p.hand.findIndex((x,j)=>x===t&&!selected.includes(j)))
  zone()
}


function updateURL(code){
  const u=new URL(location.href)
  if(code)u.searchParams.set('room',code);else u.searchParams.delete('room')
  try{history.replaceState(null,'',u.href)}catch{}
}
function exitRoom(keep=false){
  if(room&&!solo&&!keep){save('seat'+room.code,null);save('last',null)}
  room=null;solo=null;selected=[];netFail=false;lastPlay='';animLast='';token=''
  clearTimeout(pollId);clearTimeout(aiId);callNo++
  close();updateURL();lobby()
}
async function transmit(op,extra={}){
  const passive=op==='poll'
  if(busy)return
  const serial=++callNo, code=extra.code||room?.code
  clearTimeout(pollId)
  if(!passive){busy=true;document.body.classList.add('loading')}
  const start=Date.now()
  try{
    const resp=await fetch(api,{method:'POST',body:JSON.stringify({op,code,token,...profile,...extra}),cache:'no-store',credentials:'omit',signal:AbortSignal.timeout?.(10500)})
    const data=await resp.json()
    if(callNo!==serial)return
    if(!resp.ok){
      if(resp.status===404&&op==='join'&&read('last')?.code===code){
        save('last',null);save('seat'+code,null);updateURL();lobby()
      }
      if((resp.status===403||resp.status===404)&&passive){
        save('last',null);exitRoom();notify(data.error);return
      }
      if(resp.status>=500)throw Error('offline')
      notify(data.error||'操作失败')
      if(op==='play')zone()
      return
    }
    delta=data.now-(start+Date.now())/2
    if(netFail){netFail=false;if($('net'))$('net').textContent=''}
    if(data.left){exitRoom();return}
    if(data.room){
      const r=data.room
      if(!room||op==='join'||op==='create'){
        save('seat'+r.code,token)
        save('last',{code:r.code,time:Date.now()});updateURL(r.code);close()
      }
      if(passive && room && r.rev>=room.rev && JSON.stringify({...r,rev:0})===JSON.stringify({...room,rev:0})){
        room.rev=r.rev
      } else if(!passive||!room||r.rev>=room.rev)renderRoom(r)
    }
  }catch(err){
    if(serial!==callNo)return
    if(room){
      netFail=true
      if($('net'))$('net').textContent='重连中'
      if(op==='leave'){exitRoom(true);notify('已返回大厅，座位暂时保留');return}
      if(!passive)notify('网络不稳定，正在同步牌桌')
    }else{
      if(github){
        panel='network'
        modal('连接不到牌桌',`<p>请切换到联机直连入口，再试一次。</p><a href="${service}/${code?'?room='+encodeURIComponent(code):''}" class="primary gold">打开联机入口</a>`)
      }else notify('未连接到牌桌，请检查网络后重试')
    }
  }finally{
    if(!passive){busy=false;document.body.classList.remove('loading')}
    if(room&&!solo&&serial===callNo){
      const delay=netFail?2300:document.hidden?5500:!room.game||room.game.phase==='end'?1500:room.game.actions.length?1100:700
      pollId=setTimeout(()=>transmit('poll',{rev:room.rev}),delay)
    }
  }
}
function enter(code){
  if(!/^[1-9][0-9]{5}$/.test(code))return notify('请输入正确的 6 位房间号')
  token=read('seat'+code)||newKey()
  transmit('join',{code})
}
function submit(){
  if(panel==='join'){enter($('code').value.trim());return}
  if(panel==='profile'){
    const name=$('name').value.replace(/[^\p{L}\p{N}_·-]/gu,'').slice(0,8)
    if(!name)return notify('请输入中文、字母或数字昵称')
    Object.assign(profile,{name,avatar:edit.avatar})
    save('profile',profile);close();lobby();return
  }
  if(panel!=='create'&&panel!=='solo')return
  save('config',{mode,options:opt})
  if(panel==='solo')localStart()
  else{token=newKey();transmit('create',{mode,options:opt})}
}
function invite(){
  const url=new URL(location.href)
  url.searchParams.set('room',room.code)
  const invitation=`四方雀馆 · ${modes[room.mode].name}\n房间号 ${room.code}\n${url.href}`
  const fallback=()=>{
    panel='copy'
    modal('邀请好友',`<p>长按复制以下内容，发给牌友</p><textarea id="inv" readonly>${esc(invitation)}</textarea>`)
    $('inv').select()
  }
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(invitation).then(()=>notify('已复制房间号和邀请链接')).catch(fallback)
  else fallback()
}
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='visible'&&room&&!solo&&!busy)transmit('poll')
})
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&['join','profile'].includes(panel)&&!e.isComposing&&!busy)submit()
  if(e.key==='Escape'&&panel&&!busy){close();if(room?.game?.phase==='end')settle()}
})
document.addEventListener('input',e=>{if(e.target.id==='code')e.target.value=e.target.value.replace(/\D/g,'').slice(0,6)})
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-do]')
  if(busy)return
  if(!b){
    if(e.target.classList.contains('veil')){close();if(room?.game?.phase==='end')settle()}
    return
  }
  const op=b.dataset.do,k=b.dataset.key,i=Number(k)
  if(op!=='sound')fx()
  switch(op){
    case 'create':case 'solo':panel=op;setup();break
    case 'join':joinPanel();$('code').focus();break
    case 'resume':enter(k);break
    case 'mode':
      if(panel==='guide'){guide=k;rules()}else{mode=k;setup()}
      break
    case 'toggle':opt[k]=!opt[k];setup();break
    case 'profile':edit={...profile};showProfile();break
    case 'avatar':edit={name:$('name').value,avatar:i};showProfile();break
    case 'guide':panel='guide';guide=room?.mode||mode;rules();break
    case 'screen':
      try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}
      catch{notify('当前浏览器不支持全屏')}break
    case 'sound':
      sound=!sound;save('sound',sound);fx()
      b.innerHTML=ic(sound?'volume':'mute');b.setAttribute('aria-label',b.title=sound?'关闭音效':'开启音效')
      notify(sound?'音效已打开':'音效已关闭',1200);break
    case 'close':
      close()
      if(room?.game?.phase==='end')settle()
      break
    case 'submit':case 'saveprofile':submit();break
    case 'back':
      panel='back'
      modal('离开牌桌？',`<p>${solo?'本次练习进度将结束。':room.game&&room.game.phase!=='end'?'电脑将接替你的座位。只想暂时离开时，关闭页面后可在原浏览器重连。':'你将离开这个房间。'}</p>
      <div class="barbtn">${btn('close','留下','primary plain')}${btn('leave','离开','primary gold')}</div>`)
      break
    case 'leave':if(solo)exitRoom();else transmit('leave');break
    case 'copy':invite();break
    case 'start':transmit('start');break
    case 'again':if(solo)localStart();else transmit('again');break
    case 'tile':choose(i);break
    case 'move':doMove(room.game.actions[i]);break
    case 'exchange':doMove({type:'exchange',tiles:selected.map(j=>room.game.players[room.seat].hand[j])});break
    case 'suggest':suggest();break
    case 'discard':if(selected.length)choose(selected[0]);break
    case 'resize':save('wide',!read('wide',true));table();break
    case 'chat':
      panel='chat';modal('快捷聊天',`<div class="chatlist">${texts.map((s,j)=>btn('say',s,'',j)).join('')}</div>`);break
    case 'say':close();transmit('say',{text:texts[i]});break
    case 'log':
      panel='log';modal('本局记录',`<section class="detail">${room.members.map((m,j)=>`<div>${wind(j)} · ${esc(m.name)} <strong>${plus(gscore(room,j))}</strong></div>`).join('')}</section><ol>${room.game.log.slice().reverse().map(s=>`<li>${esc(s)}</li>`).join('')}</ol>`);break
  }
})
lobby()
if(/^\d{6}$/.test(inviteCode())){
  if(read('seat'+inviteCode()))enter(inviteCode())
  else joinPanel(inviteCode())
}

