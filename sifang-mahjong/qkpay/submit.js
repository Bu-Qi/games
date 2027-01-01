'use strict';
(()=>{
const ORIGIN='https://qk-api.qkiscan.io', BASE=ORIGIN+'/api/mini-app-developer', APP='sifang-mahjong', NAME='四方雀馆', WALLET_HASH='c96ba8a36f73e662e3575afd8dd8d9ea62a8531ec3e569da5990a2322949045d', ZIP_HASH='b514797bf5ea4b35839aa7b3bcb9fec920e690d0d97e294038498cb58008f503';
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
 if(resp.status===404&&Number(j.code)===404)return null;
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
async function use(p){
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
function validate(row){
 if(typeof row.manifest!=='string')throw new SafeError('服务端未提供原始签名清单。');
 let m;try{m=JSON.parse(row.manifest)}catch{throw new SafeError('清单格式错误。')}
 if(m.app_id!==APP||Number(m.version)!==Number(row.version)||String(m.author).toLowerCase()!==wallet||m.name!==NAME||typeof m.cid!=='string'||!m.cid.trim()||!m.permissions||typeof m.permissions!=='object'||Array.isArray(m.permissions)||Object.keys(m.permissions).length>0)throw new SafeError('服务端清单的应用、作者、版本、CID、名称或权限与本次提交不符。');
 return m;
}
function clearTarget(){target=null;$('manifestBox').hidden=true;$('manifest').textContent='';$('confirm').checked=false}
async function setTarget(row,reused){
 clearTarget();
 const m=validate(row);
 if(row.state!=='draft'||!Number.isFinite(Number(row.current_version))||Number(row.version)<=Number(row.current_version))throw new SafeError('草稿版本已过时或状态不允许提审。');
 target=row;existing=reused;
 $('manifest').textContent=JSON.stringify(m,null,2);
 $('manifestBox').hidden=false;
 $('manifestNote').textContent=reused?'发现已存在的草稿。请确认它确实是四方雀馆的预期游戏包（无法从列表核对 ZIP 哈希），不会重复上传。':'已上传并核对服务器生成的清单，请确认作者、版本、CID、权限与域名。';
 status('草稿 v'+row.version+' · 待签名','确认清单后点击签名并提审。');
}
async function refresh(){
 status('正在查询版本','核查公开详情和开发者记录。');clearTarget();uploadAllowed=false;
 const r=await getRows();const pub=await publicDetail();
 rows=r;publicApp=pub;uncertain=false;$('versions').replaceChildren();$('versions').hidden=false;
 const label={draft:'草稿',pending:'待审核',rejected:'已驳回',published:'已发布'};
 if(!r.length){const d=document.createElement('p');d.textContent='没有本钱包的版本记录。';$('versions').append(d);}
 for(const row of r){const d=document.createElement('div');d.className='row';d.textContent='v'+row.version+' · '+(label[row.state]||String(row.state))+(row.offline?' · 已下架':'')+(row.review_note?' · '+String(row.review_note).slice(0,300):'');$('versions').append(d)}
 if(!r.length&&!pub){uploadAllowed=true;status('已登录 · 等待上传','编号尚未公开。确认后将公开游戏 ZIP 并创建草稿。');return}
 if(!r.length&&pub){status('应用编号已占用','当前钱包没有对应记录，停止创建。',true);return}
 const row=r[0], m=validate(row);
 if(pub){
  let pm;try{pm=typeof pub.manifest==='string'?JSON.parse(pub.manifest):pub.manifest}catch{}
  if(!pm||String(pm.author).toLowerCase()!==wallet){status('公开应用作者不一致','停止写入。',true);return}
  if(row.state==='published'&&!row.offline&&Number(pub.version)===Number(row.version)&&Number(row.current_version)===Number(row.version)&&pm.cid===m.cid){status('已上线 · v'+row.version,'已核对 QkPay 公开版本、作者和 CID。');return}
 }
 if(row.state==='draft'&&Number(row.version)>Number(row.current_version)){await setTarget(row,true);return}
 if(row.state==='pending'){status('已提交 · v'+row.version+' 待审核','请等待 QkPay 平台审核。');return}
 status('已有版本 · '+(label[row.state]||row.state),'本页只用于首次提交。需要修订、更新或重新提交时请先核对已有版本。');
}
async function upload(){
 if(!uploadAllowed||uncertain||!token||blocked)throw new SafeError('请先核对版本。');
 if((await getRows()).length||await publicDetail())throw new SafeError('发现已有版本或编号占用，请重新查询。');
 status('正在校验游戏包','将向 QkPay 官方接口上传 ZIP。');
 const resp=await fetch(new URL('sifang-mahjong.zip',location.href),{cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(30000)});if(!resp.ok)throw new SafeError('无法下载游戏包。');
 const zip=await resp.arrayBuffer();if(zip.byteLength!==969860||await sha(zip)!==ZIP_HASH)throw new SafeError('游戏包 SHA-256 不匹配，已停止。');
 const form=new FormData();form.append('app_id',APP);form.append('package',new Blob([zip],{type:'application/zip'}),'sifang-mahjong.zip');
 uncertain=true;uploadAllowed=false;status('正在上传草稿','请勿重复点击。若中断，先查询版本。');
 const d=await api(BASE+'/drafts',{method:'POST',headers:{...auth(),'X-Developer-Wallet':wallet},body:form},180000);
 if(d?.app_id!==APP||!Number.isSafeInteger(Number(d.version))||Number(d.version)<1)throw new SafeError('上传响应不完整。请查询版本确认是否已创建。');
 const row=(await getRows(Number(d.version)))[0];
 await setTarget(row,false);uncertain=false;
}
async function submit(){
 if(!target||!$('confirm').checked||uncertain||blocked)throw new SafeError('请确认清单。');
 const before=target;const row=(await getRows(Number(before.version)))[0];validate(row);
 if(row.state!=='draft'||Number(row.version)<=Number(row.current_version)||row.manifest!==before.manifest)throw new SafeError('服务端草稿已改变。请重新查询、核对清单。');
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
function loadWC(){return new Promise((resolve,reject)=>{if(window.QkSignClient?.init)return resolve();const s=document.createElement('script');s.src='../../qkpay-upload/wc/wc-lib.js';s.integrity='sha384-dN5mM4EIB0xeEsXS34qa9WXHsmevHESrr7uD5GIaJuANfvmwsykrYw0k9cBQICta';s.crossOrigin='anonymous';s.onload=resolve;s.onerror=()=>reject(new SafeError('WalletConnect SDK 加载失败。'));document.head.append(s)})}
function storage(){let m=new Map();return {async getKeys(){return [...m.keys()]},async getEntries(){return [...m.entries()]},async getItem(k){return m.get(k)},async setItem(k,v){m.set(k,v)},async removeItem(k){m.delete(k)}}}
const CHAIN='eip155:1';
async function wc(){
 if(wcClient)throw new SafeError('已发起过连接，请先取消钱包内请求，再刷新页面重新连接。');
 const projectId=$('project').value.trim();if(!/^[0-9a-f]{32}$/i.test(projectId))throw new SafeError('请输入 Reown 项目 ID，不要输入钱包私密信息。');
 status('初始化 WalletConnect','正在连接中继。');
 await timeout(loadWC(),20000,'WalletConnect SDK 加载超时。');
 const logger={level:'silent',trace(){},debug(){},info(){},warn(){},error(){},fatal(){},child(){return this}};
 wcClient=await timeout(window.QkSignClient.init({projectId,logger,telemetryEnabled:false,storage:storage(),customStoragePrefix:'qk-sifang-'+crypto.getRandomValues(new Uint32Array(2)).join('-'),metadata:{name:'四方雀馆提审',description:'仅 QkPay 登录及作者消息签名',url:location.origin,icons:[]}}),30000,'WalletConnect 初始化超时。');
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
