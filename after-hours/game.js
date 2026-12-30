// 16 px sprites. Join horizontal pixel runs of a single colour into one SVG path.
function ico(key, size = 24) {
  if (!ico.sprites) {
    const colors = {
      k:'201936', n:'35345a', p:'615b92', l:'9594c8', s:'ccd2ec', w:'fff9e8',
      b:'803749', t:'bd5437', o:'f78a36', y:'ffbf40', h:'ffed88',
      d:'b72f59', r:'ef4161', c:'ff7280', i:'ffbac2', f:'ffdab1', u:'f49775',
      v:'3056a4', a:'408de3', q:'60d5f3', j:'c3fafc',
      g:'176582', e:'18ad8c', m:'52e4a1', z:'c6fb94'
    };
    const art = {
      case: `
.....kkkkkk.....
....khyyootk....
....kok..ktk....
.kkkkkkkkkkkkkk.
kyyyyyyyyyyyyotk
khwwhhooooooootk
khooooooooooootk
kyootkkkkkktootk
kttttkhhyyktttbk
kbbbbkyyookbbbbk
kytttkkkkkktttbk
kyttttttttttttbk
kottttttttttttbk
.kbbbbbbbbbbbbk.
..kkkkkkkkkkkk..`,
      house: `
.......kk.......
......kcck.kkk..
.....kcwwckksk..
....kicrrrckpk..
...kicrrrrrckk..
..kicrrddrrrck..
.kicrrkwwkdrrck.
kicrrkwhhwkdrrck
kdddkwwwwwwkdddk
.kkwfwwwkkkwfkk.
..kwkkkwkykwwk..
..kwkqkwkhkwwk..
..kwkakwwwwffk..
..kfkbkffffuuk..
.kbbkkkbbbbbbbk.
..kkkkkkkkkkkk..`,
      book: `
...kkkkkkkkkkk..
..kqjjjjjjjjjak.
.kjvkqqqqqqqqak.
.kqvkqwwwwwwqak.
.kqvkqwyyyywqak.
.kqvkqwwwwwqqak.
.kqvkaaaaaaaaak.
.kqvkaaaaaaaaak.
.kavkaaaqqaaaak.
.kavkaaaaaaaavk.
.kvvkkkkkkkkkkk.
.knkswwwwkcckwk.
.knkssssskrrksk.
.kvkkkkkkkrrkkk.
..kkkkkkkkrkdk..
.........kk.kk..`,
      person: `
......kkkkk.....
....kknnnnnkk...
...knpplpnnnnk..
..knppnnnnnpnk..
..knnnknnknnnnk.
..knnkuukuuunnk.
..knkfffffffnk..
..kfffkfffkffk..
..kufukfffkfuk..
...kfuufffuuk...
....kffbbffk....
....kkkuuukk....
..kkwwkuukwwkk..
.kwwswkrrkwsssk.
.kwskswkkwskspk.
.kkkkswnnwsnkkk.`,
      coin: `
......kkkk......
....kkhyyykk....
...khwwwhyyok...
..khwyoooooyok..
.khwotyyyyyootk.
.kwytyyhhyyyotk.
khhytyhwwhyyootk
khhythwwhhhyootk
kyyytyhhhhoyootk
kyyytyyhhooyootk
.kyyotyyoooyotk.
.koyyoyyyyooytk.
..koyyooooyotk..
...ktoyyyootk...
....kktttbkk....
......kkkk......`,
      heart: `
................
..kkkk....kkkk..
.kiccck..kcccrk.
kicwwcckkccrrrdk
kcwwcccrrcrrrrdk
kcwccrrrrrrrrrdk
kicrrrrrrrrrrrdk
kcrrrrrrrrrrrddk
.kcrrrrrrrrrddk.
..kcrrrrrrrddk..
...kcrrrrrddk...
....kcrrrddk....
.....krrddk.....
......kddk......
.......kk.......`,
      bolt: `
......kkkkkkk...
.....khwwhhok...
.....kwhhyyk....
....kwhhyyok....
....khhyyok.....
...khhyyyok.....
...khyyyookkkk..
..khyyyyyyyyok..
..kooooyyyyok...
..kkkkkyyyok....
.....khyyok.....
.....kyyok......
....kyyok.......
....kyok........
...kyok.........
...kkk..........`,
      calendar: `
....kk....kk....
...kswk..kswk...
.kkklwkkkklwkkk.
kiccpsccccpscirk
kccckkrrrrkkrrdk
kcrrrrrrrrrrrrdk
kdddddddddddddbk
kwwwwwwwwwwwwwsk
kwllwllwllwccwsk
kwppwppwppwrrwsk
kwwwwwwwwwwwwwsk
kwllwllwllwllwsk
kwppwppwppwppwsk
kswwwwwwwwwwwssk
.kllllllllllllk.
..kkkkkkkkkkkk..`,
      cat: `
.kk..........kk.
.kykk......kkok.
.khyykkkkkkyyok.
.khicytotytoctk.
.khiuyototyuitk.
.khoyyyoyyyoytk.
kyyyyyyyyyyyyook
kyyyykyyyykyyyok
koyyykyyyykyyytk
ktuuwwwwwwwwuutk
kwwwffwbbwffwwuk
.kwwwwbwwbwwwwk.
..kfwwwwwwwwfk..
...kkuuffuukk...
.....kkkkkk.....`,
      phone: `
....kkkkkkkk....
...ksppppppnk...
...klkkkkkknk...
...kqjnnnnjqk...
...kqjjqqqqak...
...kqjqqqqqak...
...kqqqqaaaak...
...kqqaaaaavk...
...kqaavvvvpk...
...kaavvvpppk...
...kaavpppppk...
...kqjjjjjjqk...
...klkkkkkknk...
...kpnnssnnnk...
...knnnnnnnnk...
....kkkkkkkk....`,
      coffee: `
....l..s..l.....
...sw.lw.lw.....
...ws.ss.ss.....
....l..p..p.....
..kkkkkkkkkk....
.kwwwwwwwwwwk...
kwftttttoooofkk.
kswbbbbbbbbwkswk
kwwwwwwwwwwksswk
kwswwwwwwssk.ksk
kwswwdwdwssk.ksk
.kswwrrrwwskssk.
..kswwrwwsskkk..
.kpkkkkkkkkppk..
kwwsssssssswwwk.
.kkkkkkkkkkkkk..`,
      food: `
.............kk.
...........kkyok
.........kkyokk.
....l..kkyokk.kk
..ls.kkyokkkkyok
.ls.kykkkyyyokk.
..kkyyoyoowwwk..
.kzzoyoyowhyhwk.
kwwwwwwwwwwwwwwk
kcccrrrrrrrrrrdk
.kcwrwwrwwrwwdk.
.kcrrrrrrrrrrdk.
..kwwwwwwwwwsk..
...kksssssskk...
.....krrrrk.....
.....kkkkkk.....`,
      plant: `
........kkk.....
.......kzmk.....
..kkkkkzmek.....
.kzzmmkgmek.....
.kmmmemkekkkkk..
..kggeekekmzzmk.
...kkkgkkemmeek.
.kkkkkgekggggk..
.kzmmegekkkkk...
..kkgegek.......
..kkkkkkkkkkk...
..kyhyyyyyyok...
..ktttttttttk...
...kyooooottk...
...koottttbk....
....kkkkkkk.....`,
      star: `
.......kk.......
......khyk......
......kwyk......
.....kwhyyk.....
....kkhhyykk....
.kkkwhhyyyyykkk.
khwwhhyyyyyyhyok
.kyyhyyyyyyyook.
..khyyyyyyyook..
...khyyyyyyok...
...kyyyyyyyok...
..khyyyoooyook..
..kyyookkoyook..
..kyokk..kkook..
..kkk......kkk..`,
      ring: `
.............h..
....kkkkkk..hwh.
...kwwjqqak..h..
..kjjqqqaaqk....
...kajjjqvk.....
....kaqqvk..w...
....kkavkk.whw..
...khhkkoyk.w...
..khhkkkkoyk....
..kwok..kyok....
..khok..kyok....
..khok..kyok....
..kyykkkkotk....
...koyyyytk.....
....kttttk......
.....kkkk.......`,
      train: `
.....kkkkkk.....
....klpppplk....
...kkkkkkkkkk...
..kqjwwhhwwjqk..
.kqaaaavvaaaavk.
.kqkkkkggkkkkak.
.kakjqakknjqkak.
.kakqankknqvkak.
.kaknnnkknnnkak.
.kskkkkkkkkkksk.
.kwwwhwwwwhwwsk.
.klyylnnnnlyylk.
..kppppppppppk..
...kkknnnnkkk...
..kpk.kkkk.kpk..
.kkk........kkk.`,
      camera: `
................
.....kkkkkk.....
.kk.klsssslkkk..
kllklsssssslcrk.
kwwwkkkkkkwwwwsk
kswknpqqapkwsslk
kpknaqqaaqnknnpk
knkpqjqaavpknnnk
knkpqqannnpknnnk
knkpavnnqapknnnk
knnknpavvpnknnnk
kpnnkkkkkknnnnpk
klspppppppppplpk
.kkkkkkkkkkkkkk.`,
      bag: `
......kkkk......
.....khhhyk.....
....khkkkkok....
....kyk..kok....
....kyk..kok....
..kkkkkkkkkkkk..
..kiciccciccrk..
..kwckccckccrk..
..kiciccciccrk..
.kwcccccccrrrdk.
.kicwwccwwrrrdk.
.kicwwwwwwrrrdk.
.kccrwwwwrrrrdk.
.kccrrwwrrrrrdk.
.kdddddddddddbk.
..kkkkkkkkkkkk..`,
      pin: `
.....kkkkkk.....
....kiccccrk....
...kiwcrrrrdk...
..kiwcrkkrrrdk..
..kcwckwwkrrdk..
..kcckwwwwkrdk..
..kcrkwwsskrdk..
..kcrrksskrddk..
...kcrrkkrrdk...
...kcrrrrrddk...
....kcrrrddk....
.....krrrdk.....
.....kcrddk.....
......krdk......
.......kk.......`,
      gift: `
...kk......kk...
..khhkk..kkhyk..
..kykyokkyokyk..
..koyyhyyhyyok..
...kkkkyykkkk...
.kkkkkkkkkkkkkk.
kicccrhwhyrccrdk
kccrrrhhyyrrrddk
kdddddyyoodddddk
.kkkkkkkkkkkkkk.
.kicrrhhyorrddk.
.kccrrhhyorrddk.
.kcrrrhhyorrddk.
.krrrryyyoorddk.
.kddddoootdddbk.
..kkkkkkkkkkkk..`,
      moon: `
......kkk.......
....kkhwk.......
...khwhok....w..
..khwhok...jhwhj
..kwhyyk.....h..
.khwhyyk......l.
.khwhyyok.......
.khhhyyook..j...
.khyhhyyokkjwj..
.kyyhyyyyyokkkkk
..kyyoyyyyyhhook
..kooyohhhyyook.
...kooyyyyootk..
....kkottttkk...
......kkkkk.....`,
      chat: `
................
...kkkkkkkkkk...
..kzwwwwwwzzmk..
.kzwmmmmmmmmeek.
kzmmmmmmmmmmmeek
kzmmmmmmmmmmmeek
kmggemggemggmeek
kmkkemkkemkkmeek
kmmmmmmmmmmmmeek
.kmmmmmmmmmmeek.
..kmmmmeeeeeek..
...kmmekkkkkk...
...kmek.........
...kek..........
...kk...........`,
      bed: `
................
................
.kk.............
khyk............
kyokkkk.........
kykwwwwkkkkkkkk.
kykwwwskjjqqqqak
kyfssslkqqqqqqak
kykkkkkkaaaaavvk
khhhhhhhhhhhhhok
kooooooooooooook
ktkkkkkkkkkkkktk
kok..........kok
kkk..........kkk`,
      pc: `
.kkkkkkkkkkkkkk.
klsssssssssssspk
kskkkkkkkkkkkklk
kskjjjqqqqqqaklk
klkjjqaaaaaavklk
klkqqaaaaaavvklk
klkqaaaavvvvpklk
klkaavvvvppppklk
kpkkkkkkkkkkkkpk
kpllllllllpmmppk
.kkkkkkkkkkkkkk.
......klpk......
.....ksllpk.....
....kkkkkkkk....
..ksslsslssllk..
..kkkkkkkkkkkk..`,
      trophy: `
...kkkkkkkkkk...
..khwwhhyyyyok..
kkkyyhhhhyyookkk
kykhhyyyyyyookyk
kokhhhywhyyookok
kokyhwwwwhyookok
.kkoyyyhhhyotkk.
..kkoyyyyyotkk..
....kkoyyokk....
......kyok......
.....khhyyk.....
....kkkkkkkk....
...klpnnnnnpk...
...kphyhhhykk...
..kppnnnnnnnnk..
..kkkkkkkkkkkk..`,
      gym: `
................
................
...kk......kk...
..kqak....kqak..
.kkqak....kqakk.
kskjqk....kjqklk
klkqakkkkkkqakpk
klkqakwwwwkqakpk
kpkaakllllkaakpk
knkavkkkkkkavknk
.kkavk....kavkk.
..kvpk....kvpk..
...kk......kk...`
    };
    ico.sprites = Object.create(null);
    for (const [name, grid] of Object.entries(art)) {
      const paths = {};
      grid.trim().split('\n').forEach((row,y) => {
        for(let x=0, end; x<row.length; x=end) {
          const col=row[x];
          end=x+1;
          while(row[end] === col) ++end;
          if (col !== '.') paths[col] = (paths[col] || '') + 'M'+x+' '+y+'h'+(end-x)+'v1h-'+(end-x)+'Z';
        }
      });
      ico.sprites[name] = Object.keys(paths).map(c=>'<path fill="#'+colors[c]+'" d="'+paths[c]+'"/>').join('');
    }
  }
  size = Number(size) || 24;
  return '<svg xmlns="http://www.w3.org/2000/svg" class="ico" width="'+size+'" height="'+size+'" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">'+(ico.sprites[key] || ico.sprites.star)+'</svg>';
}
'use strict';
const jobs=['试用运营','运营专员','运营主管','运营经理','运营总监'];
const salaries=[6000,7800,10500,14600,20000];
const goals=[[2,45,22,15],[4,62,38,32],[7,78,56,48],[10,91,78,65]];
const homes=['合租单间','整租一居','温馨两居','江畔新居'];
const rents=[2100,3300,4600,4800];
const loveNames=['老朋友','恋人','同居伴侣','已婚'];
const labels={money:'现金',energy:'精力',mood:'心情',perf:'绩效',skill:'能力',rep:'人脉',bond:'好感',kin:'亲情'};
const chapters=['初来乍到','灯火人家','春风过桥','晴天来信','工位之外','江风入夏','漫长的午后','夜市星光','万家灯火','假日来客','风吹窗台','一年以后'];
const num=x=>Math.abs(x).toLocaleString('en-US');
const cash=x=>(x<0?'−':'')+'¥'+num(x);
function fresh(){
 return {v:1,m:1,w:1,phase:'play',money:3200,energy:85,mood:72,perf:30,skill:18,rep:15,bond:20,kin:48,
 rank:0,house:0,love:0,flags:{},items:{},used:{},ledger:[],memory:[],crash:0,raise:0,poor:0,best:0,
 side:0,report:null,last:null,ending:null,evenings:0};
}
let s=fresh();
const week=()=>4*(s.m-1)+s.w;
const when=()=>s.m+'月 · 第'+s.w+'周';
const play=()=>s.phase==='play'||s.phase==='after';
const salary=()=>salaries[s.rank]+s.raise;
const bills=()=>[
 [s.house===3?'每月房贷':'住房租金',-rents[s.house]],
 ['吃饭水电',s.items.kitchen?-1000:-1350],
 ['通勤费',s.items.bike?-180:-450],
 ['饭团的口粮',s.flags.cat?-200:0],
 ['林夏分摊家用',s.love>=2?1500:0],
 ['欠款利息',s.money<0?-Math.ceil(-s.money*.02):0]
].filter(v=>v[1]);
const forecast=()=>salary()+bills().reduce((t,a)=>t+a[1],0);
function event(){
 const ev=[city,office,survival,family][s.w-1](s);
 ev.pic ||= ['city','office','city',['room','room','park','room','room','park','food','room','food','room','room','room'][s.m-1]][s.w-1];
 ev.type=['城市故事','职场风云','生存日常','家与牵挂'][s.w-1];
 return ev;
}
function log(name,detail='',d={}){s.memory.unshift({date:when(),name,detail,d});}
function pay(title,value){if(value){s.ledger.unshift({m:s.m,w:s.w,title,value});s.money+=value;}}
function change(d,title){
 const actual={};
 for(const [k,v] of Object.entries(d)){
  const was=s[k];
  if(k==='money')pay(title,v);
  else if(labels[k])s[k]=Math.min(100,Math.max(0,s[k]+v));
  if(s[k]!==was)actual[k]=s[k]-was;
 }
 return actual;
}
function checkDebt(){
 if(s.money<=-5000){finish('debt');return true}
 return false;
}
function choose(i){
 if(s.phase!=='play')return;
 const ev=event(),ch=ev.choices[i];if(!ch)return;
 const d=change(ch.d,ch.label);
 if(ch.flag)s.flags[ch.flag]=true;
 if(ch.flag==='cat')s.used.pet=0;
 log(ev.title+' · '+ch.label,ch.result,d);
 s.last={title:ev.title,label:ch.label,result:ch.result,d,pic:ch.flag==='firstMeal'?'food':ch.flag==='firstOT'?'office':ch.flag==='cat'?'room':ev.pic};
 s.phase='after';checkDebt();
}
const relax=()=>({
 label:'早点休息',icon:'bed',d:{energy:22+(s.items.bed?5:0),mood:6},result:'关上闹钟，睡了个好觉。'
});
function plans(){
 const duo=s.love>=2;
 return [relax(),
 {label:'跑单赚外快',icon:'coin',d:{money:360+s.skill*6+(s.items.bike?200:0),energy:-10,mood:-3},result:'赶在最后一班地铁前收工。'},
 {label:'留下来加班',icon:'case',d:{perf:12,energy:-8,mood:-4,bond:-2},result:'又是最后一个关灯的人。'},
 {label:'自学一门课',icon:'book',d:{skill:s.items.desk?12:8,energy:-5},result:'在笔记本上勾掉了一个章节。'},
 {label:'请同事吃宵夜',icon:'food',d:{money:-168,rep:11,perf:3,mood:4},result:'一盘炒粉拉近了工位间的距离。'},
 {label:duo?'和林夏做晚饭':'约林夏散步',icon:'heart',d:{money:duo?-68:-128,bond:12,energy:4,mood:9},result:'你们都没有把手机放上餐桌。'},
 {label:'给爸妈打电话',icon:'phone',d:{kin:12,mood:7,energy:8},result:'电话那头传来熟悉的电视声。'},
 {label:'去江边跑步',icon:'gym',d:{mood:18,energy:10},result:'迎着风，把烦恼留在身后。'}];
}
const upkeep=()=>({energy:-12+[0,2,4,5][s.house]+(s.items.curtain?2:0),mood:-5+(s.flags.cat?2:0)+(s.items.plant?1:0)});
function evening(i){
 if(s.phase!=='after')return;
 const p=plans()[i];if(!p)return;
 const d=upkeep();
 for(let [k,v] of Object.entries(p.d))d[k]=(d[k]||0)+v;
 if(i===1)s.side+=p.d.money;
 if(i!==0)s.evenings++;
 const delta=change(d,p.label);log('下班后 · '+p.label,p.result+'（含本周消耗）',delta);
 let tip=p.label;
 if(s.energy<=0||s.mood<=0){
  const low=s.energy<=0;
  s.crash++;
  const penalty=change({money:-900,perf:-12,energy:45,mood:30},'紧急休养');
  tip=low?'精力透支，被迫休养':'心情跌到谷底，被迫休养';
  log(tip,'休养支出 900 元，绩效扣 12。累计三次将提前离开临江。',penalty);
  s.incident=tip+'。花费 900 元，绩效 −12。透支 '+s.crash+'/3 次。';
  if(s.crash>=3){finish('burn');return}
 }
 if(checkDebt())return;
 if(s.w===4)return settle();
 s.w++;s.phase='play';
 return {tip,delta};
}
function settle(){
 const gross=salary(),old=s.rank;
 const bonus=s.perf>=90?1800:s.perf>=75?900:s.perf>=60?400:0;
 const lines=[['到手工资',gross],['绩效奖金',bonus],...bills()].filter(a=>a[1]);
 const total=lines.reduce((t,a)=>t+a[1],0);
 for(const [title,value] of lines)pay(title,value);
 let note='本月考核通过，绩效结转时扣 5 点。',badge='发薪日',lost=5;
 const g=goals[s.rank];
 if(s.perf<15){
   s.poor++;
   note='绩效低于 15，收到一次警告。连续两个月不达标会被降职或解约。';badge='绩效预警';lost=0;
   if(s.poor>=2){
    if(s.rank===0){log('试用期解约','连续两个月绩效不达标。');finish('job');return;}
    s.rank--;s.poor=0;s.perf=30;badge='调岗通知';note='连续两月绩效不合格，降为'+jobs[s.rank]+'。重新积累成绩吧。';
   }
 } else {
   s.poor=0;
   if(g&&s.m>=g[0]&&s.perf>=g[1]&&s.skill>=g[2]&&s.rep>=g[3]){
     s.rank++;s.best=Math.max(s.best,s.rank);
     lost=18;badge=old===0?'转正成功':'升职加薪';
     note='晋升为'+jobs[s.rank]+'，新月薪 '+cash(salary())+'。新岗位考核更严，绩效结转时扣 18 点。';
   }else if(g&&s.m>=g[0]){
     const need=['绩效','能力','人脉'].map((n,i)=>[n,g[i+1]-s[['perf','skill','rep'][i]]]).filter(a=>a[1]>0).map(a=>a.join('差')).join('、');
     note='晋升'+jobs[s.rank+1]+'还需努力，'+need+'。月底绩效扣 5 点。';
   }else if(!g)note='你已是部门总监。下月继续接手新项目，绩效扣 5 点。';
 }
 s.perf=Math.max(0,s.perf-lost);
 if(s.love&&s.bond<24){
   s.love--;s.bond=30;
   note+=' 你与林夏渐渐疏远，关系退回「'+loveNames[s.love]+'」。';
 }
 if(s.kin>5)s.kin-=2;
 if(s.bond>2)s.bond-=2;
 const net=s.ledger.filter(a=>a.m===s.m).reduce((n,a)=>n+a.value,0);
 s.report={lines,total,net,badge,note};log(s.m+'月 · '+badge,note,{money:total});
 s.phase='month';checkDebt();
}
function turnPage(){
 if(s.phase!=='month')return;
 if(s.m===12)return finish();
 s.m++;s.w=1;s.phase='play';
}
const endings={
 debt:['退掉这间房','欠款到了 5,000 元。你打包好行李，退了钥匙。回程车上，你开始给下一次出发攒钱。'],
 burn:['给自己放个长假','第三次透支后，你终于按下暂停键。离开临江前，你第一次在工作日睡到了中午。'],
 job:['下一份工作','连续两次考核未达标，试用期到此结束。离开园区前，老何端出一碗加了双蛋的面。'],
 all:['人间烟火，万家灯火','项目庆功宴散场，林夏在楼下等你。爸妈打来视频，你把镜头转向窗里那张新添的饭桌。'],
 home:['两个人的家','玄关多了一双拖鞋。加完班回家时，灯亮着，锅里总留着一碗热汤。你开始期待下班以后的日子。'],
 boss:['顶楼的灯','从第一次进门刷错卡，到接过整个部门的门禁，你已经能决定一群人几点下班。今晚，你先把灯关了。'],
 own:['有一扇窗属于我','签下购房合同的那一页，你画了一张小小的平面图。未来还要还很久的贷款，今晚先把窗帘挑了吧。'],
 roots:['一张全家福','老照相馆熄了灯，爸妈却学会了每天分享照片。跨年那天，你收到了他们俩在车站的自拍。'],
 saving:['第一桶金','手机银行弹出年度结余。你在天桥上站了一会儿，想起第一天兜里那 3,200 元，终于长舒了一口气。'],
 gentle:['在临江扎下根','房租准时交了，工牌挂在门边。你开始认得早餐摊收摊的时间，也有人记得你不吃什么。']
};
function finish(reason){
 const k=reason||(s.rank>=3&&s.love===3&&s.kin>=65?'all':s.love===3?'home':s.house===3?'own':s.rank===4?'boss':s.kin>=80?'roots':s.money>=50000?'saving':'gentle');
 s.phase='end';s.ending=k;
}
const shop=[
 ['plant','窗台绿植','plant',180,'每周少扣 1 点心情'],
 ['kitchen','小家电套装','food',920,'每月伙食费节省 350 元'],
 ['curtain','遮光窗帘','moon',660,'每周少扣 2 点精力'],
 ['bed','舒眠床垫','bed',1680,'每次休息多恢复 5 点精力'],
 ['desk','书桌和显示器','pc',1980,'每次自学额外增加 4 点能力'],
 ['bike','通勤电动车','train',3200,'每月节省 270 元，接单多赚 200 元']
];
const relations=[
 ['说出心意',42,168,0,'林夏看着你手里的花，忍不住笑了。「我还以为要等到你升总监呢。」'],
 ['搬到一起住',65,1500,1,'两只杯子挨在一起。林夏每月分担 1,500 元家用。'],
 ['商量领证办婚礼',85,8800,1,'你们请最亲近的人吃了一顿饭。爸举着相机，手有一点抖。']
];
function offers(){
 const rows=[], add=(group,id,icon,name,desc,price,d,lock,effect,reply,period='month')=>{
   const cost=price||0,used=s.used[id]===s.m;
   const why=!play()?'结算中':lock||(period==='month'&&used?'本月已办':cost>s.money&&cost>0?'余额不足':'');
   rows.push({group,id,icon,name,desc,cost,d:{...d,...(cost?{money:-cost}:{})},why,effect,reply,period});
 };
 const f=s.flags;
 add('job','show','case','做一次专项汇报','每月一次，绩效 +10，精力 −10',0,{perf:10,energy:-10},s.energy<=10?'精力不足':'',null,'陈总把你的案例放进了部门周报。');
 add('job','course','book','报读进阶课程','每月一次，能力 +8，精力 −4',890,{skill:8,energy:-4},s.energy<=4?'精力不足':'',null,'周末的课排满了，笔记也写满了。');
 add('job','raise','coin','谈一次固定加薪','每次月薪 +500，人脉 −15，最多 3 次',0,{rep:-15},s.raise>=1500?'已达上限':s.perf<60?'需绩效 60':s.rep<35?'需人脉 35':'',()=>s.raise+=500,'新的薪资确认单到了，本月起生效。');
 add('job','meet','coffee','请周岚喝杯咖啡','每月一次，人脉 +6，精力 +3',68,{rep:6,energy:3},'',null,f.ocredit?'她收起电脑，答应再聊聊分工。':'你们交换了几条不用加班的小窍门。');
 shop.forEach(([id,name,icon,price,desc])=>add('shop',id,icon,name,desc,price,{},s.items[id]?'已添置':'',()=>s.items[id]=true,'「'+name+'」已经送到家里了。','once'));
 for(let i=0;i<4;i++)if(s.house!==i){
   const price=i===3?58000:i>s.house?[0,2400,3600][i]:800;
   add('move','house'+i,'house',homes[i],(i===3?'首付后月供':'月租')+cash(rents[i])+' · 每周省精力 '+[0,2,4,5][i],price,{mood:i>s.house?10:-4},s.house===3?'已购房':i===0&&s.love>=2?'同居需整租':s.used.move===s.m?'本月已搬家':'',()=>{s.house=i;s.used.move=s.m},'你把最后一箱东西搬进了'+homes[i]+'。');
 }
 if(!f.cat)add('pet','cat','cat','领养饭团','体检及用品，之后每月猫粮 200 元，每周少扣 2 点心情',480,{mood:12},s.m<2?'2 月开放':'',()=>s.flags.cat=true,'饭团在床尾给自己找了个舒服的位置。','once');
 else add('pet','pet','cat','和饭团玩逗猫棒','每月一次，心情 +9',0,{mood:9},'',null,'饭团一头钻进纸箱，尾巴还留在外面。');
 if(s.love<3){
   let [name,goal,price,house,reply]=relations[s.love];
   add('love','love'+s.love,'ring',name,'好感达到 '+goal+(house?'，需要独立住房':'')+' · 每月推进一次',price,{bond:4,mood:10},s.used.love===s.m?'下月再约':s.bond<goal?'需好感 '+goal:s.house<house?'需先整租':'',()=>{s.love++;s.used.love=s.m},reply);
 }
 add('love','gift','gift',s.love>=2?'准备纪念晚餐':'给林夏送份惊喜','每月一次，好感 +7，心情 +4',380,{bond:7,mood:4},'',null,'林夏把今天的照片放进了收藏夹。');
 add('parent','send','heart','给家里寄点心意','每月一次，亲情 +9，心情 +4',520,{kin:9,mood:4},'',null,'妈在家庭群里发了一个超大的拥抱。');
 add('parent','call','phone','和爸妈聊近况','每月一次，亲情 +5，精力 −4',0,{kin:5,energy:-4},s.energy<=4?'精力不足':'',null,'你听爸讲完了他钓到那条鱼的全部细节。');
 return rows;
}
function purchase(id){
 const item=offers().find(r=>r.id===id);
 if(!item||item.why)return;
 const d=change(item.d,item.name);if(item.effect)item.effect();
 s.used[id]=s.m;log(item.name,item.reply,d);return item;
}

const $=id=>document.getElementById(id);
const art=$('art'),stage=$('stage'),overlay=$('overlay'),dialog=$('dialog'),scrollBox=$('scroll'),music=$('music');
const pref='buqi.after-hours.v1.';
let storage=true,currentPic='',toastTimer=0,activePanel='',returnPanel='',unlocked=false,previousFocus=null,replayLock=0;
function read(key,fallback=null){
 try{let v=localStorage.getItem(pref+key);return v===null?fallback:JSON.parse(v)}catch(e){storage=false;return fallback}
}
function save(key,v){try{localStorage.setItem(pref+key,JSON.stringify(v))}catch(e){storage=false}}
const valid=x=>x&&x.v===1&&x.m>=1&&x.m<=12&&x.w>=1&&x.w<=4&&x.flags&&Array.isArray(x.memory)&&['play','after','month','end'].includes(x.phase);
const auto=read('auto');
if(valid(auto))s=auto;
let sound=read('sound',true),collection=read('ends',[]);
function audioIcon(){
  $('sound').innerHTML=`<svg viewBox="0 0 24 24" style="stroke-width:2"><path d="M3 9h4l5-5v16l-5-5H3z" fill="#fff0d3"/>${sound?'<path d="M15 8q4 4 0 8M18 4q8 8 0 16"/>':'<path d="M16 9l6 6m0-6l-6 6"/>'}</svg>`;
  $('sound').setAttribute('aria-label',sound?'关闭音乐':'开启音乐');
}
music.volume=.35;
function audioSync(){
 if(!sound||document.hidden)music.pause();
 else if(unlocked&&music.paused)music.play().catch(()=>{});
}
document.addEventListener('visibilitychange',audioSync);
function toast(html,ms=2000){
 const t=$('toast');clearTimeout(toastTimer);t.innerHTML=html;t.hidden=false;
 toastTimer=setTimeout(()=>t.hidden=true,ms);
}
const signed=v=>(v>=0?'+':'−')+num(v);
const delta=(d={},compact=false)=>`<div class="delta">${Object.entries(d).filter(([,v])=>v).map(([k,v])=>`<span class="${v>0?'good':'bad'}">${k==='money'?(v<0?'−':'+')+'¥'+num(v):labels[k]+' '+signed(v)}</span>`).join('')||(!compact?'状态已满':'')}</div>`;
const seg=(names,ids,cur)=>`<div class="seg">${names.map((n,i)=>`<button class="${ids[i]===cur?'on':''}" data-do="${ids[i]}">${n}</button>`).join('')}</div>`;
const btn=(action,title,icon,style='go')=>`<button class="${style}" data-do="${action}">${icon?ico(icon,23):''}${title}</button>`;
const next=name=>btn(name,'继续',null);
const section=t=>`<div class="section">${t}</div>`;
const detail=(t,html)=>`<div class="entry"><b>${t}</b><p>${html}</p></div>`;
const valueLine=(name,v)=>`<div class="moneyrow"><span>${name}</span><b class="${v>=0?'good':'bad'}">${v>0?'+':''}${cash(v)}</b></div>`;
function setNav(){
 const lov=relations[s.love];
 const mark=lov&&s.bond>=lov[1]&&s.money>=lov[2]&&s.house>=lov[3]&&s.used.love!==s.m;
 $('nav').innerHTML=[['me','person','我的'],['job','case','职场'],['home','house','小家'],['love','heart','关系'],['book','book','手账']].map(([id,key,t])=>
  `<button class="navitem ${play()&&((id==='love'&&mark)||(id==='job'&&s.perf<15))?'mark':''}" data-do="${id}">${ico(key,36)}${t}</button>`).join('');
}
function header(){
 const meter=(k,icon,color)=>`<button class="stat ${s[k]<=22?'low':''}" data-do="me" aria-label="${labels[k]} ${s[k]}">${ico(icon,28)}<div class="metric"><div class="vals">${labels[k]} <strong>${s[k]}</strong></div><div class="gauge"><i style="--color:${color};width:${s[k]}%"></i></div></div></button>`;
 $('hud').innerHTML=`<button class="stat ${s.money<0?'low':''}" data-do="book" aria-label="现金 ${s.money} 元">${ico('coin',30)}<strong class="${s.money>=100000?"big":""}">${cash(s.money)}</strong></button>`+meter('energy','bolt','#62e4c9')+meter('mood','heart','#ff7e95');
 setNav();
}
function fit(){
 const W=stage.clientWidth,H=stage.clientHeight,ratio=1672/941;
 const isCity=currentPic==='city',wide=getComputedStyle(stage).position==='absolute';
 let w=Math.max(W,H*ratio),h=w/ratio;
 const split=wide&&W<1360;
 const fx=isCity?(wide?(split?.56:.43):.383):(wide?.65:.48);
 const left=(W-w)*fx, top=(H-h)*(wide?.46:.5);
 const scene=art.lastElementChild;
 if(!scene)return;
 if(!isCity){
   // Crop each cell using its actual aspect ratio on both portrait and wide screens.
   scene.style.width=w+1+'px';scene.style.height=h+1+'px';
   scene.style.left=left+w/2+'px';scene.style.top=top+h/2+'px';
 }else{
   scene.style.backgroundPosition=(fx*100)+'% '+(wide?46:50)+'%';
   const x=left+w*.439,y=top+h*.525;
   $('meow').style.left=x+'px';$('meow').style.top=y+'px';
   $('meow').hidden=!(s.m===1&&s.w===1&&s.phase==='play'&&x>40&&x<W-40);
 }
}
const locations={city:['临江 · 跨江天桥','18:32'],office:['远舟科技 · 运营部','18:06'],food:['临江 · 江南夜市','20:45'],room:['临江 · 家中','21:15'],park:['临江 · 江滨公园','15:20']};
Object.assign(locations,{one:['临江 · 整租一居','21:15'],two:['临江 · 温馨两居','10:16'],own:['临江 · 江畔新居','18:55'],studio:['老家 · 照相馆','16:30']});
function showPic(pic){
 if(pic==='room')pic=(s.m===12&&s.w===4&&play())?'studio':homePic();
 if(pic!==currentPic){
   currentPic=pic;
   const el=document.createElement('div');
   el.className='scene '+(pic==='city'?'':'sprite ')+pic;
   art.append(el);
   while(art.children.length>2)art.firstElementChild.remove();
   setTimeout(()=>{if(el===art.lastElementChild)while(art.children.length>1)art.firstElementChild.remove()},520);
 }
 let [place,time]=locations[pic];
 if(play()&&s.w===2)time=['21:30','09:58','20:47','14:30','19:06','16:20','17:45','10:05','15:00','17:20','20:35','16:08'][s.m-1];
 if(play()&&s.w===3){
   time=['08:43','01:06','17:25','20:07','23:50','12:20','10:30','18:10','15:20','18:00','20:45','20:00'][s.m-1];
   if(pic==='city')place=s.m===1?'临江 · 地铁站':'临江 · 旧书街';
 }
 if(play()&&s.w===1&&s.m===2)place='临江 · 末班车';
 if(play()&&s.w===1&&s.m===3)place='临江 · 跨江天桥';
 $('place').innerHTML=ico('pin',19)+place+`<time>${time}</time>`;
 $('resident').hidden=!(s.flags.cat&&pic===homePic());
 $('resident').innerHTML=ico('cat',26)+' 饭团';
 $('meow').hidden=true;fit();
}
function eyebrow(t,i){
 return `<div class="eyebrow"><div class="cal">${ico('calendar',22)}${s.m}月 <span class="dot"></span> 第${s.w}周 <span class="dots" aria-hidden="true">${[1,2,3,4].map(v=>`<i class="${v<=s.w?'lit':''}"></i>`).join('')}</span></div><div class="tag t${i}">${t}</div></div>`;
}
function choiceIcon(c){
 if(c.icon)return c.icon;
 const label=c.label;
 for(const [words,k] of [[/烧|吃|厨|饺子|餐|面馆|冰棍|菜谱/,'food'],[/相机|照|直播|录像|修图|摄影|镜头/,'camera'],[/坐车|车票|赶回|拼车|骑|夜班车/,'train'],[/聊天|手机|电话|打个|消息|语音|视频/,'phone'],[/钱|领|还一|谈项目奖金|保底|借一|转账/,'coin'],[/睡|休息|休假|休整|调休/,'bed'],[/家里|房|床|公寓/,'house'],[/买下|订两|订一|买一|送他|租台|换台/,'bag'],[/林夏|家人|爸妈|母亲/,'heart'],[/手记|手账|交报告|报价|评语|记录|签字/,'book'],[/表格|链接|测试|文件|回滚|对账|数据|后台|画面/,'pc']])if(words.test(label))return k;
 const k=Object.keys(c.d).sort((a,b)=>c.d[b]-c.d[a])[0];
 return {skill:'book',perf:'case',energy:'coffee',mood:'star',money:'coin',kin:'gift',bond:'heart',rep:'chat'}[k]||'case';
}
function present(){
 const ev=event();
 const body=eyebrow(ev.type,s.w-1)+`<h1>${ev.title}</h1><p class="prose">${ev.body}</p><div class="choices">`+
 ev.choices.map((c,i)=>`<button class="choice" data-do="pick-${i}">${ico(choiceIcon(c),38)}<span class="chtext"><b>${c.label}</b>${delta(c.d)}</span><i class="arrow"></i></button>`).join('')+'</div>';
 return [ev.pic,body];
}
function net(i){
 const d={...plans()[i].d};
 for(let [k,v] of Object.entries(upkeep()))d[k]=(d[k]||0)+v;
 return d;
}
function alertNight(i){
 const d=net(i);
 return s.money+(d.money||0)<=-5000?'欠款触线':s.energy+d.energy<=0||s.mood+d.mood<=0?'会透支':'';
}
function result(){
 const p=s.last,d=net(0),warn=s.energy<=24||s.mood<=18;
 let body=eyebrow('选择结果',s.w-1)+`<h1>${p.label}</h1><p class="prose">${p.result}</p><div class="moments">${ico('star',22)}${delta(p.d)}</div>`+
 `<p class="small ${warn?'bad':''}">${warn?'状态偏低，建议今晚休息。':'这周还有一个晚上，想怎么过？'}<br>休息后净恢复精力 ${d.energy}、心情 ${d.mood}，上限 100。</p>`+
 btn('night-0','早点休息，'+(s.w===4?'领取工资':'进入下一周'),'moon')+
 btn('plans','安排下班时间 <small>接单 / 学习 / 约会</small>',null,'arrange');
 return [p.pic,body];
}
function month(){
 const r=s.report;
 return ['room',eyebrow('月底结算',0)+`<h1>${s.m} 月 · ${r.badge}</h1>`+
 `<div class="receipt">${r.lines.map(([t,v])=>valueLine(t,v)).join('')}<div class="total">本次到账 <b>${cash(r.total)}</b></div><div class="small">含平时收支，本月共${r.net>=0?'存下':'减少'} ${cash(Math.abs(r.net))}</div></div><p class="prose">${r.note}</p>`+
 btn('month',s.m===12?'查看这一年的结局':`进入 ${s.m+1} 月 · ${chapters[s.m]}`,s.m===12?'trophy':'calendar')];
}
function ending(){
 const [title,body]=endings[s.ending];
 const success=!['debt','burn','job'].includes(s.ending);
 return [s.love===3?'park':'city',eyebrow(success?'年度结局':'提前离场',0)+`<h1>${title}</h1><p class="prose">${body}</p>
 <div class="receipt">
 <div class="moneyrow">度过 ${week()} 周<b class="gold">${cash(s.money)}</b></div>
 <div class="moneyrow">${jobs[s.rank]}<b>${homes[s.house]}</b></div>
 <div class="moneyrow">林夏 · ${loveNames[s.love]}<b>${s.flags.cat?'有猫的日子':'亲情 '+s.kin}</b></div>
 </div>`+btn('new','重新开始这一年','calendar')+btn('ends',`结局图鉴 · ${collection.length} / 10`,'trophy','arrange')];
}
function paint(animate=true){
 if(s.phase==='end'&&!collection.includes(s.ending)){collection.push(s.ending);save('ends',collection)}
 header();
 let [pic,body]=({play:present,after:result,month,end:ending}[s.phase])();
 $('story').innerHTML=animate?`<div class="enter">${body}</div>`:body;
 $('story').scrollTop=0;
 showPic(pic);
 if(s.incident){toast(s.incident,4000);s.incident=null}
 save('auto',s);
}


const bar=(k,max=100)=>`<div class="inline"><span>${labels[k]}</span><div class="bar"><i style="width:${Math.min(100,s[k]/max*100)}%;background:${s[k]>=max?'#69eabd':k==='mood'||k==='bond'||k==='kin'?'#fe8ba7':'#78c9ef'}"></i></div><strong class="${s[k]>=max?'good':''}">${s[k]} / ${max}</strong></div>`;
const wallet=()=>`<div class="small">余额 <b class="gold">${cash(s.money)}</b></div>`;
const offerList=(group)=>offers().filter(r=>r.group===group).map(r=>`<button class="row" data-do="offer-${r.id}" ${r.why?'disabled':''}>
 ${ico(r.icon,32)}<div class="grow"><b>${r.name}</b><small>${r.desc}</small></div><em>${r.why|| (r.cost?cash(r.cost):'安排')}</em></button>`).join('');
const banner=(image,header,sub)=>`<div class="banner"><div class="sprite ${image}"></div><div><b>${header}</b><small>${sub}</small></div></div>`;
const homePic=()=>['room','one','two','own'][s.house];
const userCard=()=>`<div class="summary pair">${ico('person',52)}<div><b class="large">${jobs[s.rank]}</b><div class="small">远舟科技 · 月薪 ${cash(salary())}</div></div></div>`;
function stats(){
 return userCard()+`<div class="inline"><span>临江第 ${week()} 周</span><div class="bar"><i style="width:${week()/48*100}%;background:var(--gold)"></i></div><b>48 周</b></div>`+
 section('生活状态')+['energy','mood','perf','skill','rep','bond','kin'].map(k=>bar(k)).join('')+
 `<p class="hint">透支 ${s.crash} / 3 次　·　${homes[s.house]}　·　${loveNames[s.love]}</p>`+
 section('今年的小目标')+
 [['通过试用期',s.best>0],['升到部门经理',s.best>=3],['和林夏组建家庭',s.love===3],['让爸妈放心',s.kin>=80],['买下江畔新居',s.house===3],['手头攒够五万元',s.money>=50000]].map(([n,ok])=>`<div class="moneyrow">${n}<b class="${ok?'good':''}">${ok?'已达成':'进行中'}</b></div>`).join('')+btn('ends','结局图鉴','trophy','arrange');
}
function job(){
 let g=goals[s.rank],f=s.flags;
 return userCard()+
 (g? section('下一级 · '+jobs[s.rank+1])+`<div class="small">最早 ${g[0]} 月底晋升，目标月薪 ${cash(salaries[s.rank+1]+s.raise)}</div>`+['perf','skill','rep'].map((k,i)=>bar(k,g[i+1])).join(''):
 section('已达最高职级')+['perf','skill','rep'].map(k=>bar(k)).join(''))+
 `<p class="small" style="margin-top:12px">每月底自动考核。达标后下月加薪，绩效扣 18 点，未晋升通常扣 5 点。连续两月绩效低于 15 会被降职，试用期则解约。</p>`+
 section('在公司主动争取')+wallet()+offerList('job')+
 section('项目组 · 末班饭')+
 detail('周岚  /  同事',f.oteam?'年终会那张写齐所有名字的合影，你一直留着。':f.oshop?'一起守住街边小店，让你们有了默契。':f.ocredit?'你拿回了署名，她给文档上了锁。':f.ojoint?'她记得你们一起站上台的那一次。':f.odebt?'周岚帮你争到预算的承诺还在聊天记录里。':f.opair?'你俩分头跑楼，当天就招满了第一批顾客。':'她和你在同一个项目组，也盯着下一次晋升。')+
 detail('陈总  /  直属上司',f.ochain?'他把连锁餐饮的业务交给了你。':f.olead?'你争到了试点的主导权，也接下了翻倍的会议。':f.ocheat?'那四百张餐券，一直是你汇报时最怕被问到的事。':'他看重项目进度，最爱在下班后发消息。')+
 detail('阿哲  /  '+(f.ostay?'正式同事':f.otransfer?'测试组':f.oleave?'前同事':'实习生'),f.ostay?'你为他争取到了正式工牌。':f.otransfer?'他转到了测试组。':f.oleave?'他的工位已经空了。':f.oguard?'你在复盘会上护住了他。':f.oname?'那次复盘过后，他不再和你坐一桌吃饭。':'部门里年纪最小的成员，午休时会翻出一本手写的测试笔记。');
}
function home(which){
 const desc=(s.house===3?'月供 ':'月租 ')+cash(rents[s.house])+'  ·  '+(s.love>=2?'与林夏同住':'自己的小天地')+(s.flags.cat?'  ·  饭团在家':'');
 const top=banner(homePic(),homes[s.house],desc)+seg(['我的小家','添置家具','换房买房'],['home','shop','move'],which)+wallet();
 if(which==='shop')return top+offerList(which)+'<p class="hint">一次购置，搬家时一起带走。</p>';
 if(which==='move')return top+section('本月可选房源')+offerList(which)+`<p class="small">按钮金额是一次性搬家费或首付。每月最多搬一次，当月按新住所结算。购房后本局内无法出售。</p>`;
 return top+section('一起生活')+offerList('pet')+section('家里的物件')+
  (shop.filter(([id])=>s.items[id]).map(([,n,ic,,d])=>`<div class="row">${ico(ic,28)}<div class="grow"><b>${n}</b><small>${d}</small></div></div>`).join('')||
   `<div class="info">搬来的时候只带了一只行李箱。挑件喜欢的东西，给这间屋子添点烟火气吧。</div>`)+
   btn('shop','去挑家具','bag','arrange')+section('每周固定消耗')+delta(upkeep())+'<p class="small">已算入住房、家具和宠物的效果。</p>';
}
function love(){
 const f=s.flags;
 return banner(s.love?'park':'food','林夏 · '+loveNames[s.love],s.love>=2?'共同生活，每月分担 1,500 元家用':'从小一起长大的朋友，如今也在临江。')+
  bar('bond')+section(s.love===3?'两个人的生活':'感情进展')+wallet()+offerList('love')+
 `<p class="small">下班后也可以约林夏。每月底好感和亲情通常各减 2 点，恋爱后好感低于 24 会疏远一级。</p>`+
 section('老家的爸妈')+
 bar('kin')+offerList('parent')+detail('爸妈的照相馆',f.famTogether?'你们赶在打烊前拍了最后一张全家福。':f.famCollage?'拼好的照片里，爸的手正好搭在你肩上。':f.famParents?'柜台上摆着他们的双人照。':f.famTripod?'有了三脚架，爸也可以出现在照片里了。':'爸爸拍了一辈子别人的全家福，今年年底准备关店。');
}
function book(which){
 const paid=s.phase==='month'||(s.phase==='end'&&s.report&&s.ledger.some(t=>t.m===s.m&&t.title==='到手工资'));
 let monthLog=s.ledger.filter(t=>t.m===s.m);
 const net=monthLog.reduce((v,x)=>v+x.value,0);
 const head=`<div class="summary"><div><div class="small">可用现金</div><div class="large gold">${cash(s.money)}</div></div><div><div class="small">${s.m} 月累计收支</div><b>${signed(net)} 元</b></div></div>`+
 seg(['收支预算','交易明细','生活日记'],['book','ledger','memory'],which);
 if(which==='ledger')return head+(s.ledger.map(t=>valueLine(`<small>${t.m} 月第 ${t.w} 周</small>　${t.title}`,t.value)).join('')||'<p class="hint">这个月还没花钱。</p>')+valueLine('初始积蓄',3200);
 if(which==='memory')return head+(s.memory.map(t=>`<div class="entry"><small>${t.date}</small><b>${t.name}</b><p>${t.detail}</p>${delta(t.d,true)}</div>`).join('')||'<p class="hint">做出第一个选择，故事就开始了。</p>');
 return head+section(paid?'本月已结算':'本月底预计收支')+
 (paid?s.report.lines:[['到手工资',salary()],...bills()]).map(([t,v])=>valueLine(t,v)).join('')+
 `<div class="total">${paid?'已到账':'固定收支结余'}<b>${cash(paid?s.report.total:forecast())}</b></div>`+
 `<div class="info">${paid?'含绩效奖金。':'未计入浮动奖金。月末绩效满 60、75、90 时，分别奖励 400、900、1,800 元。'}</div>`+
 section('欠款提醒')+`<p class="info">剧情支出可能让现金变为负数，月底会加收欠款的 2%。欠款达到 5,000 元将提前退场。</p>`+btn('plans','安排下班时间','moon','arrange');
}
function nightPanel(){
 if(s.phase!=='after')return `<p class="info">每周处理完一件事，就能安排一次下班时间。在剧情结果下方选择早点休息，或点「安排下班时间」使用其他选项。</p>`+btn('close','知道了');
 return `<div class="info">选一项就会${s.w===4?'结算本月':'进入下一周'}。下方数值已扣除本周日常消耗，状态上限为 100。</div><div class="summary" style="margin:12px 0 2px"><b>精力 ${s.energy}　心情 ${s.mood}</b>${wallet()}</div>`+
 plans().map((p,i)=>`<button class="row" data-do="night-${i}">${ico(p.icon,32)}<div class="grow"><b>${p.label}</b>${delta(net(i))}</div>${alertNight(i)?`<em class="danger">${alertNight(i)}</em>`:'<span class="gold">›</span>'}</button>`).join('');
}
function album(){
 return `<p class="info">已解锁 ${collection.length} / 10 个结局。每次重新开始，图鉴都会保留。</p>`+
 Object.entries(endings).map(([key,[title,body]],i)=>`<div class="entry"><b>${ico(collection.includes(key)?'trophy':'star',23)}　${collection.includes(key)?title:'未解锁 · '+String(i+1).padStart(2,'0')}</b><p>${collection.includes(key)?body:['留意现金别触及欠款上限','精力与心情需要照顾','试用期也有绩效底线','事业、婚姻与爸妈，照顾好三边','和林夏组建家庭','升上总监','签下购房合同','让亲情达到 80','存下五万元','在城里度过完整一年'][i]}</p></div>`).join('');
}
function menu(){
 const slot=read('slot');
 return `<div class="summary"><div><b>${when()}</b><div class="small">${jobs[s.rank]} · ${cash(s.money)}</div></div><b class="${storage?'good':'bad'}">${storage?'自动存档中':'存档不可用'}</b></div>`+
 btn('help','玩法说明','book','btn')+btn('ends','结局图鉴','trophy','arrange')+section('手动存档')+
 `<p class="info">${valid(slot)?slot.m+' 月第 '+slot.w+' 周 · '+jobs[slot.rank]+' · '+cash(slot.money):'当前没有手动存档。可以留一份进度，回头再试另一个选择。'}</p><div class="flex">`+
 btn('backup',valid(slot)?'覆盖存档':'保存进度',null,'arrange')+(valid(slot)?btn('restore','读取存档',null,'arrange'):'')+'</div>'+
 `<p class="hint">存档只保存在本机的当前浏览器。</p>`+btn('new','重新开始','calendar','arrange');
}
const help=()=>detail('在临江生活一年','每月 4 周，每周处理一件事。走过 48 周，看看自己过上了怎样的生活。')+
 detail('这周还剩一个晚上','剧情选择后可以直接休息，也可以接单、加班、学习或约会。结算时扣除日常消耗。')+
 detail('职场和家庭','从底栏进入「职场」主动争取加薪，去「小家」添置家具、换房养猫，在「关系」里跟林夏表白或陪伴爸妈。这些操作不跳过本周。')+
 detail('别把自己耗空','结算晚间活动时，精力或心情降到 0，需花 900 元休养并扣 12 点绩效。透支 3 次、欠款达到 5,000 元或试用期连续两月考核不合格，将提前结束。')+
 detail('自动保存','每次行动都会保存在当前浏览器，也能从菜单手动备份。清理网页数据可能丢失存档。')+
 btn('close','回到临江','train');
const panels={
 me:['我的档案','person',stats],job:['职场','case',job],home:['小家','house',home],shop:['小家','house',home],move:['小家','house',home],
 love:['关系','heart',love],book:['生活手账','book',book],ledger:['生活手账','book',book],memory:['生活手账','book',book],
 menu:['游戏菜单','calendar',menu],help:['怎么玩','book',help],ends:['结局图鉴','trophy',album],plans:['安排下班时间','moon',nightPanel]
};
function popup(key,title,icon,body,top=0){
 if(overlay.hidden)previousFocus=document.activeElement;
 activePanel=key;$('dlgtitle').innerHTML=ico(icon,28)+title;
 scrollBox.innerHTML=body;overlay.hidden=false;$('game').inert=true;document.body.style.overflow='hidden';
 $('close').focus({preventScroll:true});scrollBox.scrollTop=top;
}
function openPanel(key,top=0){
 const [title,icon,draw]=panels[key];popup(key,title,icon,draw(key),top);
}
function closePanel(){
 activePanel='';overlay.hidden=true;$('game').inert=false;document.body.style.overflow='';
 if(previousFocus&&previousFocus.isConnected)previousFocus.focus({preventScroll:true});
 previousFocus=null;
}
function confirmAction(title,info,action,icon='star',back='close'){
 popup('confirm',title,icon,`<div class="info">${info}</div>`+btn(action,'确定')+btn(back,'再想想',null,'arrange'));
}


let savedScroll=0;
function back(){
 if(activePanel==='confirm'&&returnPanel&&panels[returnPanel])openPanel(returnPanel,savedScroll);
 else closePanel();
}
function act(code){
 clearTimeout(toastTimer);$('toast').hidden=true;
 const [kind,arg]=code.split('-');
 if(kind==='sound'){
  sound=!sound;save('sound',sound);audioIcon();audioSync();return;
 }
 if(kind==='close'){back();return}
 if(panels[code]){openPanel(code);return}
 if(activePanel!=='confirm'){returnPanel=activePanel;savedScroll=scrollBox.scrollTop}
 switch(kind){
 case 'meow':{
   const p=$('meow');
   p.textContent='呼噜~';
   if(!s.flags.petOnce){
    const d=change({mood:2},'摸摸橘猫');s.flags.petOnce=true;log('天桥上的偶遇','你挠了挠橘猫的下巴。',d);
    header();save('auto',s);toast('摸摸橘猫，心情 +2');
   }else toast('它翻了个身，把肚皮露给你。');
   setTimeout(()=>p.textContent='喵~',1900);return}
 case 'pick':case 'accept':{
   if(s.phase!=='play')return;
   const c=event().choices[+arg];
   if(kind!=='accept'&&s.money+(c.d.money||0)<=-5000)
    return confirmAction('将提前离开临江','做出这个选择，欠款将达到 5,000 元或以上，本局会提前结束。','accept-'+arg,'coin');
   choose(+arg);break}
 case 'night':case 'risk':{
   if(s.phase!=='after')return;
   if(kind!=='risk'&&alertNight(+arg))return confirmAction('今晚要硬撑吗？',
   alertNight(+arg)==='欠款触线'?'欠款触及上限，这一年会提前结束。':`这次安排会让你透支，需要花费 900 元并扣 12 点绩效。已透支 ${s.crash} / 3 次。${s.crash===2?'再透支一次就会提前结束。':''}`,'risk-'+arg,'bolt','plans');
   const r=evening(+arg);
   if(r&&!s.incident&&+arg!==0)toast(r.tip+delta(r.delta),1450);
   break}
 case 'month':turnPage();break;
 case 'offer':{
  const item=offers().find(r=>r.id===arg);if(!item||item.why)return;
  let money=item.cost?`<p class="info" style="margin-top:10px">花费 ${cash(item.cost)}，还剩 ${cash(s.money-item.cost)}。</p>`:'';
  if(item.group==='move')money+=`<p class="small">当月起按新住所结算。${arg==='house3'?'买房后本局无法出售。':''}</p>`;
  return confirmAction(item.name,item.desc+money,'buy-'+arg,item.icon,'back');
 }
 case 'back':back();return;
 case 'buy':{
  if(activePanel!=='confirm')return;
  const r=purchase(arg);if(!r)return;
  paint(false);openPanel(r.group==='move'?'home':returnPanel,r.group==='move'?0:savedScroll);toast(r.reply,2350);return;
 }
 case 'backup':
  if(valid(read('slot')))return confirmAction('覆盖手动存档？','旧的手动存档会被本周进度替换。','store','book','menu');
  return act('store');
 case 'store':
  save('slot',s);openPanel('menu');toast(storage?'已保存到手动存档。':'当前浏览器无法保存。');return;
 case 'restore':
  return confirmAction('读取手动存档？','当前自动存档会被这份进度替换。','load','book','menu');
 case 'load':{
  const v=read('slot');if(!valid(v))return toast('这份存档无法读取。');
  s=v;break}
 case 'new':
  return confirmAction('重新开始这一年？','当前自动进度将被替换，手动存档和已解锁的结局会保留。','restart','calendar');
 case 'restart':s=fresh();break;
 default:return;
 }
 closePanel();paint();window.scrollTo(0,0);
}
document.addEventListener('click',e=>{
 const target=e.target.closest('button[data-do]');
 if(!target||target.disabled){if(e.target===overlay)back();return;}
 if(performance.now()<replayLock&&/^(pick|night|month|risk|buy|accept)/.test(target.dataset.do))return;
 if(!unlocked){unlocked=true;if(target.id!=='sound')audioSync()}
 if(/^(pick|night|month|risk|buy|accept)/.test(target.dataset.do))replayLock=performance.now()+190;
 act(target.dataset.do);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(overlay.hidden)openPanel('menu');else back()}
 if(e.repeat||!overlay.hidden||e.ctrlKey||e.altKey||e.metaKey)return;
 if(s.phase==='play'&&/^[123]$/.test(e.key))$('story').querySelectorAll('.choice')[+e.key-1].click();
});

new ResizeObserver(fit).observe(stage);
$('fireflies').innerHTML=Array.from({length:36},(_,i)=>'<i style="left:'+((i*37+34)%99)+'%;top:'+((i*63+19)%74+22)+'%;animation-delay:-'+((i*7)%17)+'.'+i%10+'s;animation-duration:'+(5+i%6)+'s"></i>').join('');
audioIcon();paint(false);
if(!storage)toast('当前浏览器禁止存档，进度仅在本页有效。',5000);
