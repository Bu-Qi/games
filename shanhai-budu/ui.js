import {river} from './river.js'
import {chapters,endings,lore} from './story.js'
import {stage,move,rotate,ripple,strike,loadHero} from './stage.js'
import * as fight from './combat.js'
import {music,muted,unlock,toggle,sfx} from './audio.js'
const $=q=>document.querySelector(q),host=$('#stage'),play=$('#play'),bar=$('#bar'),sheet=$('#sheet'),art=$('#art'),world=$('#world'),notice=$('#toast')
const motifs={
 atlas:'M2 6l6-3 8 3 6-3v15l-6 3-8-3-6 3zM8 3v15m8-12v15M4 13l1-3 2 3m3 1 2-3 2 3M18 10l1-2 1 2',
 music:'M10 19V6l10-3v13M10 10l10-3M10 19a3.5 2.6 0 1 1-7 0a3.5 2.6 0 0 1 7 0M20 16a3.5 2.6 0 1 1-7 0a3.5 2.6 0 0 1 7 0',
 mute:'M3 10h4l6-6v16l-6-6H3zM17 9l5 6m0-6-5 6',
 book:'M6 4q-3-2-3 1v13q3-2 9 2 6-4 9-2V5q-4-3-9 1Q9 4 6 4M12 6v14M6 9l3 1m6 0 3-1M6 12l3 1m6 0 3-1',
 log:'M4 5h16v12H9l-5 4zM8 9h8M8 13h5',
 scroll:'M5 3h14q3 0 2 3H8Q9 2 5 3Q3 3 3 6v12q0 3 3 3h12q3 0 2-4H7q1 4-2 4M18 6v11M8 10h6M8 13h4',
 menu:'M3 6h11l3-2 3 2-3 2-3-2M4 12h16M21 18H10l-3-2-3 2 3 2 3-2',
 close:'M5 5l14 14M19 5L5 19',
 gallery:'M3 3h18v18H3zM3 16l6-8 7 10M13 14l3-4 5 7M16 7h.1',
 auto:'M5 5l9 7-9 7zM17 6v12',
 pause:'M8 5v14M16 5v14',
 sword:'M7 14L17 3l5-1-1 5L10 17M4 12l8 8M7 17l-5 5M3 18l3 3M11 13l6-6',
 shield:'M12 2l9 4q0 11-9 16Q3 17 3 6zM12 6v12M8 10l4-4 4 4',
 lotus:'M12 20C5 14 7 8 12 3c5 5 7 11 0 17zM8 10L2 7q0 12 10 13Q22 19 22 7l-6 3M3 20h18',
 sun:'M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM6 6l2 2m10-2-2 2M6 18l2-2m10 2-2-2',
 history:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 6v6l4 2',
 home:'M2 11L12 3l10 8M5 10v10h14V10M10 20v-6h4v6',
 pin:'M12 2l9 10-9 10-9-10zM12 8l3 4-3 4-3-4z'
}
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+motifs[k]+'"/></svg>'
const btn=(key,label,k='',cls='')=>'<button type="button" aria-label="'+label+'" class="'+cls+'" data-act="'+key+'">'+(k?icon(k):'')+'<span>'+label+'</span></button>'
const action=(key,label)=>'<div class="action">'+btn(key,label,'','silk')+'</div>'
const vol=()=>btn('sound',muted?'静音':'音律',muted?'mute':'music','sound')
const cns=['一','二','三','四']
const storage='shanhai-budu-1'
let data={game:null,unlocked:[],past:[]},persistent=true
try{const d=JSON.parse(localStorage.getItem(storage));if(d?.game&&chapters[d.game.c])data=d}catch{}
let g=data.game,mode='home',auto=false,autoTimer,walking=false,attacking=false,toastTimer,fast=false,back='',session=0
const chapter=()=>chapters[g?.c||0]
const name=c=>'卷'+cns[c]+' · '+chapters[c].title
const choices=()=>g.a.map((a,i)=>chapters[i].choice.options[a].label)
const isSecret=()=>g.a.slice(0,3).join('')==='101'
function save(){
 data.game=g
 try{localStorage.setItem(storage,JSON.stringify(data))}catch{if(persistent)toast('本机存档不可用，请保持页面开启');persistent=false}
}
function toast(s){
 notice.textContent=s;notice.classList.add('show')
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>notice.classList.remove('show'),2050)
}
function preload(...files){for(let file of files){const img=new Image();img.src=file+'.webp'}}
function land(c){return c<2?'landA':'landB'}
function setScene(s,pos){
 session++;clearTimeout(autoTimer);walking=attacking=false
 if(s!=='dialog')auto=false
 fast=false;mode=s;play.className='layer';play.innerHTML='';art.innerHTML='';bar.innerHTML=''
 play.onclick=null;play.onpointerdown=play.onpointermove=play.onpointerup=null
 sheet.hidden=true;sheet.innerHTML='';stage(s,g?.c||0,pos)
 const c=g?.c||0
 world.style.backgroundImage='url("'+(s==='home'?'cover':land(s==='view'?1:c))+'.webp")'
 world.style.backgroundPosition=s==='home'?'center top':(s==='view'||c%2?'99.9%':'0.1%')+' center'
 music(s==='battle')
}
function fade(){
 $('#veil').animate([{opacity:.56},{opacity:0}],{duration:480,easing:'ease-out'})
}
function title(){
 setScene('home')
 play.innerHTML='<div class="coverUI"><h1 class="sr">山海不渡</h1>'+
  (g?'<div class="resume">'+(g.phase==='end'?'终章 · '+endings[g.a[3]].title:name(g.c))+'</div>':'')+
  action('begin',g?'再续前缘':'踏入山海')+
  '<div class="homeRow">'+btn('view','观剑','sword')+(g?btn('new','新篇','scroll'):btn('preface','缘起','scroll'))+btn('dream','旧梦','history')+vol()+'</div></div>'
 preload('cast','memory',land(g?.c||0))
}
function begin(){
 if(!g)g={c:0,phase:'chapter',i:0,a:[],seen:[],log:[],pos:null}
 go(g.phase,false)
}
function go(p,reset=true){
 g.phase=p
 if(reset)g.i=0
 save()
 if(g.c===3&&p==='choice')preload('end')
 if(p==='chapter')chapterSplash()
 else if(p==='map')map()
 else if(p==='battle')battle()
 else if(p==='choice')choice()
 else if(p==='end')end()
 else dialogue()
}
function menuBar(){
 const c=g.c
 bar.innerHTML='<div class="location"><small>卷'+cns[c]+' · '+chapter().title+'</small><strong>'+chapter().place+'</strong></div><div class="row">'+
  (mode==='dialog'?btn('auto',auto?'暂停':'自动',auto?'pause':'auto'):mode==='battle'?btn('fast',fast?'手动':'代战',fast?'pause':'auto'):btn('atlas','九州','atlas')+btn('notes','山海志','book'))+
  btn('menu','行囊','menu')+'</div>'
}
function chapterSplash(){
 setScene('chapter');fade();loadHero()
 art.innerHTML='<div class="vignette"></div>'
 play.innerHTML='<div class="chapterTitle"><div class="seal">卷'+cns[g.c]+'</div><h2>'+chapter().title+'</h2><div class="flanked">'+chapter().place+'</div></div><div class="lower">'+action('enter','入卷')+'</div>'
 preload('cast','beasts',land(Math.min(3,g.c+1)))
}
function lines(){
 const c=chapter()
 if(g.phase==='spot')return c.spots[g.spot].lines
 if(g.phase==='result')return c.choice.options[g.a[g.c]].lines
 if(g.phase==='finale')return endings[g.a[3]].lines
 return c[g.phase]
}
function sentence(){
 return lines()[g.i].replace(/\{(\d)\}/g,(_,a)=>chapters[a].choice.echo[g.a[a]])
}
function dialogue(){
 const [n,text]=sentence().split('|'),face=['沈砚','阿照','司命'].indexOf(n)
 const same=mode==='dialog'&&art.firstElementChild?.dataset.face===String(face)
 if(!same||/海水落下来|亲眼看着水|以洛京一城作堤|托给我一个襁褓/.test(text)){
  setScene('dialog')
  const flash=g.phase==='finale'?-1:
    /溺死的人|落款|万封家书忽然/.test(text)?0:
    /系好|撩起衣袖|一只歪歪扭扭的燕子/.test(text)?1:
    /海水落下来|亲眼看着水|以洛京一城作堤|托给我一个襁褓/.test(text)?2:
    /祭台背后|黑日合拢|一片金鳞|“临汀”二字/.test(text)?3:-1
  if(flash>=0)art.innerHTML='<div class="flash" style="background-position:'+flash%2*100+'% '+(flash>1?100:0)+'%"></div>'
  else if(face>=0)art.innerHTML='<div data-face="'+face+'" class="face" style="background-position:'+face*50+'% 0"></div>'
  else if(g.phase==='finale')endArt(g.a[3])
 }else clearTimeout(autoTimer)
 menuBar()
 const peek=g.phase==='spot'?chapter().spots[g.spot].name:chapter().place
 play.innerHTML='<button class="speech" data-act="next" aria-label="继续对话"><div class="speakbox"><div class="speaker '+(face<0?'narrator':'')+'">'+(face<0?peek:n)+'</div><p>'+text+'</p><div class="cont">'+(auto?'自动叙说中':'轻触继续')+'<i></i></div></div></button>'
 if(auto)autoTimer=setTimeout(()=>{if(sheet.hidden)advance()},Math.max(2200,1050+text.length*176))
}
function advance(){
 if(mode!=='dialog')return
 g.log.push(sentence());g.i++
 if(g.i<lines().length)return go(g.phase,false)
 switch(g.phase){
  case 'intro':go('map');break
  case 'spot':{
   if(!g.seen.includes(g.spot))g.seen.push(g.spot)
   go('map');toast('收入山海志 · '+chapter().spots[g.spot].clue);break
  }
  case 'before':g.b=fight.start(g.c);go('battle');break
  case 'after':go('choice');break
  case 'result':if(g.c===3)go('finale');else{g.c++;g.seen=[];g.pos=null;go('chapter')}break
  case 'finale':{
   if(!data.unlocked.includes(g.a[3]))data.unlocked.push(g.a[3])
   go('end');break
  }
 }
}
function map(){
 setScene('map',g.pos);menuBar()
 const ready=g.seen.length===3
 play.innerHTML='<div class="goal">'+icon('pin')+(ready?'前往水闸，迎战'+chapter().enemy:chapter().goal+'　'+g.seen.length+' / 3')+'</div>'+
 chapter().spots.map((p,i)=>'<button data-act="spot'+i+'" class="point '+(g.seen.includes(i)?'done':'')+'" style="left:'+p.x*100+'%;top:'+(p.y>.58?.515:p.y)*100+'%"><span>'+p.name+'</span><i></i></button>').join('')+
 '<div class="foot">'+(ready?action('boss','拔剑迎战'):'<span class="flanked">点地面行走，点印记探查</span>')+'</div>'
 play.onclick=e=>{
  if(e.target.closest('button'))return
  const a=play.getBoundingClientRect(),landscape=a.width>a.height
  const u=landscape?1-(e.clientY-a.top)/a.height:(e.clientX-a.left)/a.width,v=landscape?(e.clientX-a.left)/a.width:(e.clientY-a.top)/a.height
  if(v<.5)return
  walking=true;move(Math.max(.12,Math.min(.88,u)),Math.max(.62,Math.min(.91,v)),(x,y)=>{g.pos=[x,y];walking=false;save()})
 }
}
function spot(i){
 if(g.seen.includes(i))return record(i)
 const p=chapter().spots[i];walking=true
 play.querySelectorAll('.point').forEach((el,j)=>el.classList.toggle('target',i===j))
 move(p.x,.765+(p.y-.37)*.47,(x,y)=>{
  g.pos=[x,y];g.spot=i;walking=false;sfx('bell');go('spot')
 })
}
function choice(){
 setScene('choice');menuBar()
 const c=chapter().choice
 play.innerHTML='<div class="decision"><div class="flanked">一念之间</div><h3>'+c.q+'</h3>'+
 c.options.map((v,i)=>i===2&&!isSecret()?'<button class="locked" data-act="hint">古契未全 · 查看因缘</button>':btn('select'+i,v.label,'pin','option')).join('')+'</div>'
}
function select(i){
 if(i===2&&!isSecret())return
 data.past[g.c]=JSON.parse(JSON.stringify(g))
 data.past.length=g.c+1
 g.a[g.c]=i;g.log.push('抉择|'+chapter().choice.options[i].label);sfx('bell');go('result')
}
function endArt(i){art.innerHTML='<div class="endingArt" style="background-position:'+i*50+'% center"></div>'}
function end(){
 setScene('end');endArt(g.a[3]);fade()
 const ent=endings[g.a[3]]
 play.innerHTML='<div class="last"><div class="flanked">山海不渡 · 终</div><h2>'+ent.title+'</h2><p>'+ent.epilogue+'</p>'+action('dream','重溯因缘')+'<div class="twins">'+btn('atlas','潮后九州','atlas')+btn('home','返回卷首','home')+'</div></div>'
}
function view(){
 back=mode;setScene('view');fade()
 play.innerHTML='<div class="viewHead"><span>临汀剑客</span><h2>沈砚</h2></div><div class="foot"><div class="rotateTip">左右滑动转身</div>'+btn('slash','试剑','sword','option')+'</div>'
 bar.innerHTML='<i></i>'+btn('back','返回','close')
 let last=null;const dragX=e=>play.getBoundingClientRect().width>play.getBoundingClientRect().height?-e.clientY:e.clientX
 play.onpointerdown=e=>{if(!e.target.closest('button')){last=dragX(e);play.setPointerCapture(e.pointerId)}}
 play.onpointermove=e=>{if(last!==null){rotate((dragX(e)-last)*.017);last=dragX(e)}}
 play.onpointerup=()=>{last=null}
}
function battle(){
 setScene('battle');fade();menuBar()
 art.innerHTML='<div class="dragon" style="background-position:'+(g.c%2*100)+'% '+(g.c>1?100:0)+'%"></div>'
 paintFight()
}
function meter(now,max){return '<div class="meter"><i style="width:'+now/max*100+'%"></i></div>'}
function paintFight(){
 const b=g.b,t=fight.tell(b,g.c),ai=fight.recommend(b,g.c)
 if(!b.enemy||!b.hp){
  fast=false;bar.innerHTML=''
  play.innerHTML='<div class="win"><div class="flanked">'+chapter().enemy+'</div><h2>'+(!b.enemy?'龙息已平':'剑心未定')+'</h2>'+
  (!b.enemy?action('won','继续前行'):'<p>重击来临时，以照水格挡反击。</p>'+action('retry','再战一回')+btn('aid','请阿照代战'))+'</div>'
  return
 }
 play.innerHTML='<div class="foe"><strong>'+chapter().enemy+'</strong>'+meter(b.enemy,b.max)+'<small>'+b.enemy+' / '+b.max+'</small></div>'+
 '<div class="intent m'+t.id+'">'+(t.id===1?'重击 · 宜照水':t.id===2?'蓄势 · 可追击':t.name+' · 伤害 '+t.dmg)+'</div>'+
 '<div class="readout"><small>回合 '+(b.turn+1)+'</small><strong>沈砚</strong>'+meter(b.hp,100)+'<div>气血　'+b.hp+'</div><div class="qi">剑意　'+[1,2,3].map(n=>'<i class="'+(n<=b.energy?'lit':'')+'"></i>').join('')+'</div></div>'+
 '<div class="deck">'+fight.labels.map((s,i)=>'<button class="skill '+(ai===i?'suggest ':'')+((i===3&&b.energy<3||i===2&&b.cd)?'dim':'')+'" data-act="skill'+i+'"><i>'+icon(['sword','shield','lotus','sun'][i])+'</i><strong>'+s+'</strong><small>'+['斩击蓄气','御敌反击',b.cd?'冷却 '+b.cd:'回血 35',b.energy===3?'释放绝技':'需 3 剑意'][i]+'</small></button>').join('')+'</div>'
}
const delay=ms=>new Promise(ok=>setTimeout(ok,ms))
function floatText(a,where,cls=''){
 const node=document.createElement('span');node.className='num '+cls;node.textContent=a;node.style.top=where+'%';host.append(node)
 setTimeout(()=>node.remove(),830)
}
async function hit(id){
 if(attacking||mode!=='battle'||!sheet.hidden||!g.b.hp||!g.b.enemy)return
 const b=g.b,token=session
 const res=fight.step(b,g.c,id);if(!res)return toast(id===2?'回灯尚需冷却 '+b.cd+' 回合':'剑意不足，用逐浪积攒剑意')
 attacking=true;save()
 const {taken,gain,deal,guard,parry}=res
 if(guard||gain)ripple(.33,.59,null,'shield')
 sfx(guard?'bell':id===3?'ultimate':'slash');strike(id===3?'ultimate':'slash')
 await delay(220);if(session!==token)return
 floatText((parry?'反击  ':'')+'−'+deal,31,'gold')
 $('.dragon').animate([{filter:'brightness(2)',transform:'translateX(-2%)'},{filter:'brightness(1.18)',transform:'translateX(2%)'},{filter:'none'}],{duration:360})
 if(gain)floatText('+'+gain,58,'green')
 await delay(395);if(session!==token)return
 if(taken){
  ripple(.33,.613,null,'harm');floatText('−'+taken,58,'harm');sfx('hit')
  play.animate([{transform:'translateX(5px)'},{transform:'translateX(-4px)'},{transform:'none'}],{duration:230})
 }else if(b.enemy&&guard)floatText('化解',60,'green')
 await delay(340);if(session!==token)return
 attacking=false;paintFight()
 if(fast)setTimeout(()=>{if(fast&&session===token)hit(fight.recommend(b,g.c))},410)
}
function panel(title,body,cls=''){
 clearTimeout(autoTimer);auto=fast=false;if(['dialog','battle'].includes(mode))menuBar()
 sheet.hidden=false
 sheet.innerHTML='<section class="paper '+cls+'"><div class="panelHead"><h2>'+title+'</h2>'+btn('close','关闭','close','close')+'</div><div class="scroll">'+body+'</div></section>'
}
function menu(){
 panel('行囊','<div class="flanked">'+name(g.c)+'</div>'+btn('atlas','九州舆图 · 关河尺素','atlas','option')+'<div class="grid">'+btn('notes','山海志','book')+btn('log','对话回顾','log')+btn('view','观剑','sword')+btn('dream','旧梦','history')+vol()+btn('home','返回卷首','home')+'</div><p class="tip">'+(persistent?'进度自动保存在当前浏览器':'当前浏览器无法保存进度')+'</p>'+action('close','继续旅程'))
}
function record(i){
 const p=chapter().spots[i]
 panel(p.clue,'<p>'+p.record+'</p>'+btn('notes','翻阅山海志','book','option'))
}
function notes(){
 panel('山海志',chapters.slice(0,g.c+1).map((c,i)=>'<article><h3>'+name(i)+'</h3><b>'+lore[i].title+'</b><p>'+lore[i].text+'</p>'+
 c.spots.map((p,j)=>(i===g.c&&!g.seen.includes(j))?'<p class="unknown">'+p.name+' · 尚未探查</p>':'<b>'+p.clue+'</b><p>'+p.record+'</p>').join('')+
 (g.a.length>i?'<p class="picked">曾选 · '+choices()[i]+'</p>':'')+'</article>').reverse().join(''))
}
function log(){
 const last=[...g.log];if(mode==='dialog')last.push(sentence())
 panel('对话回顾',last.map(l=>{let [s,t]=l.split('|');return '<p><b>'+s+'</b>　'+t+'</p>'}).join('')||'<p>故事将从一封家书开始。</p>')
 $('.scroll').scrollTop=$('.scroll').scrollHeight
}
function dream(){
 const n=data.unlocked.length
 const albums=endings.map((e,i)=>data.unlocked.includes(i)?btn('show'+i,e.title,'gallery','option'):('<p class="unknown">未解锁 · 结局'+cns[i]+'</p>')).join('')
 panel('旧梦','<div class="flanked">结局绘卷　'+n+' / 3</div>'+albums+
 (data.past.length?'<h3>回到抉择</h3><p class="tip">重选后将从此处分出新的故事，已收集的结局会保留。</p>'+data.past.map((s,i)=>btn('redo'+i,name(i),'history','option')).join(''):'<p class="tip">每卷的抉择都可从此处重选。</p>')+(n&&!data.unlocked.includes(2)?btn('hint','分潮古契的线索','book','option'):''))
}
function showEnding(i){
 panel(endings[i].title,'<div class="memory" style="background-position:'+i*50+'% 12%"></div><p>'+endings[i].epilogue+'</p>'+btn('dream','回到旧梦','history','option'))
}
function atlas(i=4){
 const after=g.phase==='end',source=river[i]
 let layer='<div class="atlas">'+river.map(([region],j)=>'<button class="place '+(j===i?'chosen':'')+'" data-act="letter'+j+'">'+region+'</button>').join('')+'</div>'
 panel(after?'潮后九州':'九州舆图',layer+'<div class="mail"><h3>'+source[0]+' · '+source[1]+'</h3><p>'+source[2]+'</p>'+(after?'<b>潮后</b><p>'+source[g.a[3]+3]+'</p>':'<p class="tip">轻触各州，可读沿途家书</p>')+'</div>','mapPanel')
}
function decide(k){
 if(k==='atlas'){atlas(g.phase==='end'?7:4);return}
 if(k.startsWith('letter')){atlas(Number(k.at(-1)));return}
 const i=Number(k.slice(-1))
 if(k==='sound'){toggle();document.querySelectorAll('.sound').forEach(el=>el.outerHTML=vol());return}
 if(k==='close'){sheet.hidden=true;return}
 if(k==='home'){title();return}
 if(k==='begin'){begin();return}
 if(k==='new'){panel('重开新篇','<p>当前旅程和抉择将由新篇替代，已收藏的结局绘卷会保留。</p>'+action('restart','从头开始')+btn('close','暂不重开'));return}
 if(k==='restart'){g=null;data.past=[];begin();return}
 if(k==='preface'){panel('缘起','<p>七月半，溺死的人往家里寄信。</p><p>临汀渡有个打剑的青年，名叫沈砚。七年来，他每年都到渡口等一封能告诉他身世的信。</p><p>今夜，河水倒流。渡船上的姑娘隔着满河的灯火，举起一封写着他名字的信。</p>'+action('begin','踏入山海'));return}
 if(k==='view'){view();return}
 if(k==='back'){if(back==='home')title();else go(g.phase,false);return}
 if(k==='slash'){strike('slash');sfx('slash');return}
 if(k==='dream'){dream();return}
 if(k.startsWith('show')){showEnding(i);return}
 if(k.startsWith('redo')){panel('回溯 · '+chapters[i].title,'<p>回到这一卷的抉择，替换此后的旅程。已收藏的结局仍可在旧梦中查看。</p>'+action('rewind'+i,'回到此刻')+btn('dream','暂不回溯'));return}
 if(k.startsWith('rewind')){g=JSON.parse(JSON.stringify(data.past[i]));data.past.length=i+1;go('choice');return}
 if(k==='hint'){panel('分潮古契','<p>留住家书，修好九州钟，请洛京人作证。</p><p class="tip">若要改写前事，请在「旧梦」中回到相应抉择。</p>'+btn('dream','翻阅旧梦','history','option'));return}
 if(k==='menu'){
  if(walking){move(.5,.85);walking=false;document.querySelectorAll('.target').forEach(e=>e.classList.remove('target'))}
  menu();return
 }
 if(k==='notes'){if(walking){go('map',false)}notes();return}
 if(k==='log'){log();return}
 if(k==='enter'){go('intro');return}
 if(k==='auto'){auto=!auto;dialogue();return}
 if(k==='next'){advance();return}
 if(k.startsWith('spot')){if(!walking||!g.seen.includes(i))spot(i);return}
 if(k==='boss'){go('before');return}
 if(k.startsWith('skill')){hit(i);return}
 if(k==='fast'){fast=!fast;menuBar();if(fast)hit(fight.recommend(g.b,g.c));return}
 if(k==='won'){go('after');return}
 if(k==='retry'||k==='aid'){g.b=fight.start(g.c);go('battle');if(k==='aid')decide('fast');return}
 if(k.startsWith('select'))select(i)
}
host.addEventListener('pointerdown',unlock,{passive:true})
host.addEventListener('click',e=>{
 let el=e.target.closest('[data-act]')
 if(!el){if(e.target===sheet)sheet.hidden=true;return}
 if(!sheet.hidden&&!sheet.contains(el))return
 if(!host.contains(el))return
 unlock();const id=el.dataset.act
 if(!id.startsWith('skill')&&id!=='sound')sfx(['enter','begin','boss','won'].includes(id)?'bell':'tick')
 decide(id)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(!sheet.hidden)sheet.hidden=true;else if(mode==='view')decide('back');else if(mode!=='home')decide('menu')}
 if(e.code==='Space'&&sheet.hidden&&mode==='dialog'&&e.target.tagName!=='BUTTON'){e.preventDefault();advance()}
})
title()
