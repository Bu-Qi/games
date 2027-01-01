'use strict';
(()=>{
const ORIGIN='https://qk-api.qkiscan.io', BASE=ORIGIN+'/api/mini-app-developer', APP='sifang-mahjong', NAME='四方雀馆', WALLET_HASH='c96ba8a36f73e662e3575afd8dd8d9ea62a8531ec3e569da5990a2322949045d', ZIP_HASH='d445e2b750427a0a1ed5076bba9f654fef9f8156c48dc9f4851b942c2bcc6807';
const BASE_VERSION=3,API_HOST="mahjong.zhigangblog.xyz",API_PURPOSE="连接四方雀馆牌桌服务器，创建与加入好友房间、同步牌局和积分。",DESCRIPTION="好友四人麻将，支持四川血战到底、东北哈尔滨简化和经典推倒胡。使用 QkPay 授权的原生 HTTPS 连接独立牌桌服务，支持房间号、电脑补位、同步牌局和娱乐积分。无投注、充值、提现或钱包交易。",MIN_VERSION='6.12.30';
const $=id=>document.getElementById(id), sigRe=/^0x[0-9a-fA-F]{130}$/, addrRe=/^0x[0-9a-f]{40}$/;
const enc=new TextEncoder(), toHex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
const sha=async b=>toHex(new Uint8Array(await crypto.subtle.digest('SHA-256',b)));
let provider=null,wallet='',token='',rows=null,publicApp=undefined,target=null,busy=false,uncertain=false,uploadAllowed=false,existing=false,blocked=false,providers=[],wcClient=null,wcSession=null;
class SafeError extends Error{}
function status(s,d='',err=false){$('status').textContent=s;$('status').classList.toggle('error',err);$('detail').textContent=d}
function buttons(){
 $('connect').disabled=busy||!!provider;
 $('wc').disabled=busy||!!provider;
 $('login').disabled=busy||!provider||!!token||blocked;
 $('refresh').disabled=busy||!token;
 $('upload').disabled=busy||!token||!uploadAllowed||uncertain||blocked;
 $('submit').disabled=busy||!token||!target||!$('confirm').checked||uncertain||blocked;
}
async function run(fn){if(busy)return;busy=true;buttons();try{await fn()}catch(e){status('操作未完成',e instanceof SafeError?e.message:'连接或钱包操作失败。请检查网络、钱包权限，再回到此页查询状态。',true)}finally{busy=false;buttons()}}
function timeout(p,ms,msg){let timer;return Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(new SafeError(msg)),ms)})]).finally(()=>clearTimeout(timer))}
async function api(url,opts={},ms=22000){
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),ms);
 try{
  const resp=await fetch(url,{...opts,signal:ctl.signal,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
  let j;try{j=await resp.json()}catch{throw new SafeError('服务器返回非 JSON 响应（HTTP '+resp.status+'）。')}
  if(resp.status===401){token='';target=null;uploadAllowed=false;throw new SafeError('登录会话失效，请重新签名登录。')}
  if(!resp.ok||j.code!==0)throw new SafeError('QkPay 接口拒绝请求（HTTP '+resp.status+'，代码 '+(Number.isFinite(j.code)?j.code:'未知')+'）。请核对钱包授权和版本。');
  return j.data;
 }catch(e){if(e instanceof SafeError)throw e;throw new SafeError('网络请求失败或超时。若正在上传或提审，请先查询状态，不要重复上传。')}finally{clearTimeout(timer)}
}
function auth(){if(!token)throw new SafeError('请先登录');return {Authorization:'Bearer '+token}}
const json=(body,headers={})=>({method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)});
async function publicDetail(){
 let resp,j;try{resp=await fetch(ORIGIN+'/api/mini-apps/'+APP,{cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(20000)});j=await resp.json()}catch{throw new SafeError('无法核对公开应用编号。请检查网络。')}
 if(resp.status===404&&Number(j.code)===404)throw new SafeError('原游戏的公开版本不存在，停止更新。');
 if(resp.status===410)throw new SafeError('此应用编号曾被下架，不能新建。');
 if(!resp.ok||j.code!==0||j.data?.app_id!==APP)throw new SafeError('公开应用编号查询失败，已停止写入。');
 return j.data;
}
function findProvider(){
 const q=providers.find(x=>/qkpay/i.test((x.info?.name||'')+' '+(x.info?.rdns||'')));
 return q?.provider||window.ethereum?.providers?.find(p=>p.isQkPay||p.isQkpay)||window.ethereum;
}
window.addEventListener('eip6963:announceProvider',e=>{if(e.detail?.provider&&!providers.some(x=>x.provider===e.detail.provider))providers.push(e.detail)});
window.dispatchEvent(new Event('eip6963:requestProvider'));

async function verifyBackend(){
 status('正在检查麻将专用服务器','在签名前自动检测此设备能否访问新域名。');
 try{
  const r=await fetch('https://'+API_HOST+'/api/room',{headers:{Accept:'application/json'},cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(18000)});
  const d=await r.json();
  if(!r.ok||d?.ok!==true||d.game!==NAME)throw new Error('health');
 }catch(e){throw new SafeError('当前设备尚未连通新牌桌服务器。已停止签名流程，请不要上传或签名。')}
}
async function use(p){
 await verifyBackend();
 if(!p?.request)throw new SafeError('未检测到钱包。请复制本页链接，在 QkPay 钱包的 DApp 浏览器打开，或使用下方 WalletConnect。');
 const list=await timeout(p.request({method:'eth_requestAccounts'}),90000,'钱包连接超时。请先结束钱包中待处理的连接，再刷新本页。');
 const a=String(list?.[0]||'').toLowerCase();
 if(!addrRe.test(a)||await sha(enc.encode(a))!==WALLET_HASH)throw new SafeError('连接的钱包与已授权开发者钱包（尾号 2aa4）不一致。请切换后刷新。');
 provider=p;wallet=a;$('address').textContent=a;
 p.on?.('accountsChanged',()=>{blocked=true;token='';target=null;uploadAllowed=false;status('钱包账户已改变','请刷新页面并连接正确的账户。',true);buttons()});
 status('钱包已连接','请点击签名登录。');
}
async function sign(message){
 if(blocked||!provider)throw new SafeError('请重新连接钱包。');
 const accounts=await timeout(provider.request({method:'eth_accounts'}),15000,'账户核对超时。');
 if(String(accounts?.[0]||'').toLowerCase()!==wallet)throw new SafeError('钱包账户发生变化，已停止。');
 let s;
 try{s=await timeout(provider.request({method:'personal_sign',params:['0x'+toHex(enc.encode(message)),wallet]}),120000,'钱包签名等待超时。请取消钱包内仍待确认的请求，再重新登录或查询版本。')}
 catch(e){if(e instanceof SafeError)throw e;throw new SafeError('钱包拒绝或未返回签名。请在钱包中确认消息签名后再试。')}
 if(!sigRe.test(s))throw new SafeError('钱包返回的签名格式不符合 QkPay 要求。');
 return s;
}
async function login(){
 status('正在获取登录挑战','稍后请确认钱包内的 QkPay Mini App Login v1 消息。');
 const c=await api(ORIGIN+'/api/mini-apps/qkpay-developer');
 if(c?.app_id!=='qkpay-developer'||!Number.isSafeInteger(Number(c.version))||Number(c.version)<1)throw new SafeError('开发者中心状态异常。');
 const {nonce}=await api(BASE+'/challenge');
 if(!/^[A-Za-z0-9_-]{16,128}$/.test(nonce))throw new SafeError('挑战随机数无效。');
 const now=Math.floor(Date.now()/1000);
 const message=['QkPay Mini App Login v1','App: qkpay-developer','Version: '+c.version,'Origin: '+ORIGIN,'Address: '+wallet,'Nonce: '+nonce,'Issued At: '+now,'Expires At: '+(now+300)].join('\n');
 let signature=await sign(message);
 const s=await api(BASE+'/session',json({address:wallet,nonce,message,signature}));
 signature='';
 if(typeof s?.token!=='string'||!s.token)throw new SafeError('登录未取得会话。');
 token=s.token;
 await refresh();
}
async function getRows(version){
 const r=await api(BASE+'/versions?app_id='+APP+(version?'&version='+version:''),{headers:auth()});
 if(!Array.isArray(r)||r.some(x=>x?.app_id!==APP||!Number.isSafeInteger(Number(x.version))||Number(x.version)<1))throw new SafeError('版本列表格式异常。');
 if(version&&(r.length!==1||Number(r[0].version)!==Number(version)))throw new SafeError('未能精确查询版本。');
 return r;
}
function identity(row){
 if(typeof row.manifest!=='string')throw new SafeError('服务端未提供原始签名清单。');
 let m;try{m=JSON.parse(row.manifest)}catch{throw new SafeError('清单格式错误。')}
 if(m.app_id!==APP||Number(m.version)!==Number(row.version)||String(m.author).toLowerCase()!==wallet||m.name!==NAME||typeof m.cid!=='string'||!m.cid.trim())throw new SafeError('应用编号、作者、版本、CID 或名称与本次更新不符。');
 return m;
}
function validate(row){
 const m=identity(row);
 if(Number(row.version)<=BASE_VERSION||Number(m.protocol_version)!==4||Number(m.manifest_version)!==1||m.api_host!==API_HOST||m.min_qkpay_version!==MIN_VERSION||m.description!==DESCRIPTION||m.icon!=='icon.png'||!m.permissions||typeof m.permissions!=='object'||Array.isArray(m.permissions)||Object.keys(m.permissions).length!==1||m.permissions.api!==API_PURPOSE)throw new SafeError('新版清单未明确启用协议 4 和预期联机 API 域名或出现其他权限，已停止提审。请核对平台权限配置。');
 for(const [k,v] of Object.entries(m))if(/host|domain|origin|allow_?list|white_?list/i.test(k)&&k!=='api_host'&&!(v==null||v===''||Array.isArray(v)&&v.length===0||typeof v==='object'&&Object.keys(v).length===0))throw new SafeError('清单含额外网络域名，已停止。');
 return m;
}
function publicIdentity(pub){
 if(!pub||pub.app_id!==APP)throw new SafeError('原公开应用不存在。');
 return identity(pub);
}
function canUpdate(list,pub){
 const pm=publicIdentity(pub);
 if(Number(pub.version)!==BASE_VERSION||!list.length)return false;
 const old=list[0],om=identity(old);
 return old.state==='published'&&!old.offline&&Number(old.version)===BASE_VERSION&&Number(old.current_version)===BASE_VERSION&&om.cid===pm.cid;
}
function clearTarget(){target=null;$('manifestBox').hidden=true;$('manifest').textContent='';$('confirm').checked=false}
async function setTarget(row,reused){
 clearTarget();
 const m=validate(row);
 if(row.state!=='draft'||Number(row.current_version)!==BASE_VERSION||Number(row.version)<=Number(row.current_version))throw new SafeError('草稿版本已过时或状态不允许提审。');
 target=row;existing=reused;
 $('manifest').textContent=JSON.stringify(m,null,2);
 $('manifestBox').hidden=false;
 $('manifestNote').textContent=reused?'发现已存在的草稿。请确认它确实是四方雀馆的预期游戏包（无法从列表核对 ZIP 哈希），不会重复上传。':'已上传并核对服务器生成的清单，请确认作者、版本、CID、权限与域名。';
 status('草稿 v'+row.version+' · 待签名','确认清单后点击签名并提审。');
}
async function refresh(){
 status('正在查询版本','核查已上线原版本与开发者记录。');clearTarget();uploadAllowed=false;
 const r=await getRows(),pub=await publicDetail();
 rows=r;publicApp=pub;uncertain=false;$('versions').replaceChildren();$('versions').hidden=false;
 const label={draft:'草稿',pending:'待审核',rejected:'已驳回',published:'已发布'};
 if(!r.length)throw new SafeError('未查到本钱包的应用记录，停止。');
 const pm=publicIdentity(pub);
 for(const row of r){const d=document.createElement('div');d.className='row';d.textContent='v'+row.version+' · '+(label[row.state]||String(row.state))+(row.offline?' · 已下架':'')+(row.review_note?' · '+String(row.review_note).slice(0,300):'');$('versions').append(d)}
 const row=r[0],m=identity(row);
 if(Number(pub.version)>BASE_VERSION){
  validate(pub);
  if(row.state==='published'&&!row.offline&&Number(pub.version)===Number(row.version)&&Number(row.current_version)===Number(row.version)&&pm.cid===m.cid){status('联机新版已上线 · v'+row.version,'清单已核对 API 域名；请更新小程序并在QkPay 小程序内创建房间，邀请另外三位好友，验证实际四人联机。');return}
  status('已有更高的公开版本','本页只用于从 v3 更新，停止写入。',true);return;
 }
 if(canUpdate(r,pub)){uploadAllowed=true;status('已登录 · v3 正常在线','确认上传独立后端联机包。审核通过前，原版本不会被下架。');return}
 if(Number(row.version)<=BASE_VERSION)throw new SafeError('原版本状态不符合更新条件。');
 if(row.state==='draft'&&Number(row.current_version)===BASE_VERSION){await setTarget(row,true);return}
 if(row.state==='pending'){validate(row);status('联机新版已提交 · v'+row.version+' 待审核','请等待 QkPay 审核。');return}
 status('已有新版本 · '+(label[row.state]||row.state),'请先核对已有记录及审核意见，本页不重复上传。',true);
}
async function upload(){
 if(!uploadAllowed||uncertain||!token||blocked)throw new SafeError('请先核对版本。');
 await verifyBackend();
 if(!canUpdate(await getRows(),await publicDetail()))throw new SafeError('原版本状态或作者已改变，或发现新草稿。请重新查询。');
 status('正在校验游戏包','将向 QkPay 官方接口上传 ZIP。');
 const resp=await fetch(new URL('sifang-mahjong-ali.zip',location.href),{cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(30000)});if(!resp.ok)throw new SafeError('无法下载游戏包。');
 const zip=await resp.arrayBuffer();if(zip.byteLength!==970945||await sha(zip)!==ZIP_HASH)throw new SafeError('游戏包 SHA-256 不匹配，已停止。');
 const form=new FormData();form.append('app_id',APP);form.append('package',new Blob([zip],{type:'application/zip'}),'sifang-mahjong-ali.zip');
 uncertain=true;uploadAllowed=false;status('正在上传草稿','请勿重复点击。若中断，先查询版本。');
 const d=await api(BASE+'/drafts',{method:'POST',headers:{...auth(),'X-Developer-Wallet':wallet},body:form},180000);
 if(d?.app_id!==APP||!Number.isSafeInteger(Number(d.version))||Number(d.version)<1)throw new SafeError('上传响应不完整。请查询版本确认是否已创建。');
 const row=(await getRows(Number(d.version)))[0];
 await setTarget(row,false);uncertain=false;
}
async function submit(){
 if(!target||!$('confirm').checked||uncertain||blocked)throw new SafeError('请确认清单。');
 const before=target;const row=(await getRows(Number(before.version)))[0];validate(row);
 if(row.state!=='draft'||Number(row.current_version)!==BASE_VERSION||Number(row.version)<=Number(row.current_version)||row.manifest!==before.manifest)throw new SafeError('服务端草稿已改变。请重新查询、核对清单。');
 status('等待提审签名','请确认钱包显示 QkPay Mini App Author v1 和本应用清单。');
 let signature=await sign('QkPay Mini App Author v1\n'+row.manifest);
 uncertain=true;clearTarget();
 status('正在提交审核','请勿重复提交。');
 await api(BASE+'/versions/'+APP+'/'+row.version+'/submit',json({signature},auth()),60000);signature='';
 await refresh();
}
$('connect').onclick=()=>run(()=>use(findProvider()));
$('login').onclick=()=>run(login);
$('refresh').onclick=()=>run(refresh);
$('upload').onclick=()=>run(upload);
$('submit').onclick=()=>run(submit);
$('confirm').onchange=buttons;
function loadWC(){return new Promise((resolve,reject)=>{if(window.QkSignClient?.init)return resolve();const s=document.createElement('script');s.src='../../../qkpay-upload/wc/wc-lib.js';s.integrity='sha384-dN5mM4EIB0xeEsXS34qa9WXHsmevHESrr7uD5GIaJuANfvmwsykrYw0k9cBQICta';s.crossOrigin='anonymous';s.onload=resolve;s.onerror=()=>reject(new SafeError('WalletConnect SDK 加载失败。'));document.head.append(s)})}
function storage(){let m=new Map();return {async getKeys(){return [...m.keys()]},async getEntries(){return [...m.entries()]},async getItem(k){return m.get(k)},async setItem(k,v){m.set(k,v)},async removeItem(k){m.delete(k)}}}
const CHAIN='eip155:1';
async function wc(){
 if(wcClient)throw new SafeError('已发起过连接，请先取消钱包内请求，再刷新页面重新连接。');
 const projectId=$('project').value.trim();if(!/^[0-9a-f]{32}$/i.test(projectId))throw new SafeError('请输入 Reown 项目 ID，不要输入钱包私密信息。');
 status('初始化 WalletConnect','正在连接中继。');
 await timeout(loadWC(),20000,'WalletConnect SDK 加载超时。');
 const logger={level:'silent',trace(){},debug(){},info(){},warn(){},error(){},fatal(){},child(){return this}};
 wcClient=await timeout(window.QkSignClient.init({projectId,logger,telemetryEnabled:false,storage:storage(),customStoragePrefix:'qk-sifang-'+crypto.getRandomValues(new Uint32Array(2)).join('-'),metadata:{name:'四方雀馆提审',description:'四方雀馆联机更新，仅 QkPay 登录及作者消息签名',url:location.origin,icons:[]}}),30000,'WalletConnect 初始化超时。');
 const p=await timeout(wcClient.connect({requiredNamespaces:{eip155:{chains:[CHAIN],methods:['personal_sign'],events:['accountsChanged','chainChanged']}}}),30000,'生成连接码超时。');
 if(typeof p.uri!=='string'||!/^wc:[a-f0-9]{64}@2\?/i.test(p.uri))throw new SafeError('未取得有效连接码。');
 $('uri').value=p.uri;$('pairing').hidden=false;
 status('等待钱包连接','复制连接码到 QkPay，确认连接后回到本页。');
 let expired=false;const approval=p.approval();approval.then(s=>{if(expired)wcClient.disconnect({topic:s.topic,reason:{code:6000,message:'Connection expired'}}).catch(()=>{})}).catch(()=>{});
 try{wcSession=await timeout(approval,180000,'连接码已失效，请刷新后重新连接。')}catch(e){expired=true;throw e}finally{$('uri').value='';$('pairing').hidden=true}
 function accounts(){const current=wcClient.session.get(wcSession.topic);const ns=current.namespaces?.eip155||current.namespaces?.[CHAIN];if(!ns?.methods?.includes('personal_sign'))throw new SafeError('钱包未许可消息签名。');const a=[...new Set((ns.accounts||[]).filter(x=>x.startsWith(CHAIN+':')).map(x=>x.slice(CHAIN.length+1).toLowerCase()))];if(a.length!==1)throw new SafeError('请只连接目标钱包账户。');return a}
 await use({request:async({method,params})=>{if(method==='eth_requestAccounts'||method==='eth_accounts')return accounts();if(method!=='personal_sign'||params[1]!==accounts()[0])throw new SafeError('签名请求不符合限定范围。');return wcClient.request({topic:wcSession.topic,chainId:CHAIN,request:{method:'personal_sign',params}})},on:(_event,fn)=>{wcClient.on('session_event',e=>{if(e.params?.event?.name==='accountsChanged')fn()});wcClient.on('session_delete',fn)}});
}
$('wc').onclick=()=>run(wc);
$('copyUri').onclick=async()=>{try{await navigator.clipboard.writeText($('uri').value);$('copyUri').textContent='已复制，请前往 QkPay'}catch{$('uri').select()}};
buttons();
})();
