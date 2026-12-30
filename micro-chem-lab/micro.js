/* Particles represent species present at this stage, not concentrations or structural formulae. */
(function(){
'use strict';
const active=new WeakMap();
const cu='Cu²⁺',fe='Fe²⁺',ca='Ca²⁺',sulfate='SO₄²⁻',na='Na⁺',cl='Cl⁻',oh='OH⁻',h='H₃O⁺',water='H₂O';
const ester='CH₃COOC₂H₅',acid='CH₃COOH',etoh='C₂H₅OH',oil='油脂',gly='甘油',soap='RCOONa',tail='RCOO⁻';
const colors={
  [cu]:'#49b6ff',[fe]:'#85eac0',[ca]:'#bca4ff',[sulfate]:'#d1bbff',[na]:'#f8c884',[cl]:'#69f0cb',[oh]:'#70ebff',[h]:'#ff9578',
  [water]:'#92cbe1',[ester]:'#5af2d1',[acid]:'#f5af7b',[etoh]:'#94cbff',[oil]:'#ffce6e',[gly]:'#a9baff',[soap]:'#ffeacf',[tail]:'#75eacf',
  'Cu(OH)₂':'#53bcff','CaCO₃':'#ecf7ff','H₂In':'#dceeff','In²⁻':'#ff65ab','H⁺':'#ff9f73','Cu':'#ff995e','Fe':'#a9c4d5','CO₂':'#cbeaf5'
};
const rgba=(c,a)=>'rgba('+[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)).join(',')+','+a+')';
function model(s,v){
  const [a,b,d]=s.n,items=[];
  let band='',edge=0,note='';
  const put=(label,x,y,style='')=>items.push({label,x,y,style});
  // Particles move inside individual cells. The widest formula fits in a 280 px column.
  const grid=(symbols,ys=[73,210,347],columns=3)=>{
    let k=0;
    for(let row=0;row<ys.length;row++)for(let col=0;col<columns;col++){
      const slot=columns===4?[0,2,1,3,7,5,4,6,9,10,11,8][k]:k;
      const label=symbols[slot%symbols.length];
      if(label){
        const x=(col+.5)*840/columns+(row%2?-21:19);
        put(label.replace(/^\*/u,''),label===ester?Math.min(699,Math.max(141,x)):x,ys[row],label[0]==='*'?'solid':'');
      }
      k++;
    }
  };
  if(s.index<2){
    const copper=s.index===0,ion=copper?cu:ca,other=copper?sulfate:cl,crystal=copper?'Cu(OH)₂':'CaCO₃';
    const x=Math.min(5,Math.max(0,(a-b)/2));
    const gas=!copper&&Math.min(a,b)>0;
    const ions=[other];
    if(x<5)ions.push(ion);
    if(a)ions.push(na);
    if(copper&&b)ions.push(cl);
    if(b>a)ions.push(h);
    if(a-b>10)ions.push(oh);
    if(gas){band='gas';edge=108;[135,430,675].forEach(x=>put('CO₂',x,55,'gas'));}
    const solid='*'+crystal;
    if(x&&v.settle){
      band=gas?'gas-solid':'solid';
      grid(ions,gas?[185]:[73,203],4);
      put(crystal,225,347,'solid');put(crystal,603,347,'solid');
      note='静置后，'+crystal+' 颗粒聚集在底部。'+(x<5?'上清液里仍有 '+ion+'。':ion+' 已基本沉淀完全。');
    }else if(x){
      const rest=Array.from({length:7},(_,i)=>ions[i%ions.length]);
      rest.splice(1,0,solid);rest.splice(5,0,solid);
      grid(rest,gas?[187,337]:undefined);
      note=ion+' 与 '+(copper?'OH⁻':'CO₃²⁻')+' 结合成难溶的 '+crystal+'。细小颗粒悬浮，散射光线，液体因而浑浊。';
    }else{
      grid(ions,gas?[188,337]:undefined,4);
      note=a&&b?(copper?'酸使氢氧化铜溶解，Cu²⁺ 回到水中。蓝色来自水合铜离子。':'钙离子留在水中。'):copper?'硫酸铜在水中解离。水分子围绕 Cu²⁺，溶液呈蓝色。加入碱后，OH⁻ 可以与 Cu²⁺ 结合。':'氯化钙在水中解离。分散的 Ca²⁺ 遇到碳酸根，就能形成白色碳酸钙沉淀。';
    }
    if(gas)note+='上方的 CO₂ 表示已逸出的气体。';
    if(a-b>10)note+='溶液中还有过量的 OH⁻。';
  }else if(s.index===2||s.index===6){
    const ions=[cl];if(v.added)ions.push(na);
    if(v.added<s.eq)ions.push(h);if(v.added>s.eq)ions.push(oh);
    const list=Array.from({length:9},(_,i)=>ions[i%ions.length]);
    list[1]=water;
    if(v.indicator){
      list[4]=v.pink?'In²⁻':'H₂In';
      if(v.pink)list[6]=v.ph<10?'H₂In':'In²⁻';
    }
    grid(list);
    note=!v.indicator?'水中的 H₃O⁺ 与 OH⁻ 中和生成水。没有酚酞时，即使 pH 发生变化，也看不到粉色。':
      v.pink?'溶液偏碱，酚酞中粉色形态 In²⁻ 的比例增加。粉色来自指示剂，Na⁺ 和 Cl⁻ 本身无色。':
        v.added===s.eq?'酸碱恰好中和，水中主要剩下 Na⁺ 和 Cl⁻。此时 pH 约为 7，酚酞以无色形态为主。':'酚酞主要以无色形态存在（简记为 H₂In）。滴入的 OH⁻ 先与 H₃O⁺ 结合生成水。';
  }else if(s.index===3){
    if(!v.metal){
      grid([cu,sulfate],undefined,4);
      note='溶液中有蓝色的水合铜离子。放入铁钉，金属铁就能向铜离子提供电子。';
    }else{
      const left=4+.1*b-s.x>1e-6;
      grid(left?[cu,sulfate,fe,sulfate,fe,cu,sulfate,fe]:[sulfate,fe],[69,193],4);
      band='metal';edge=270;
      const count=Math.max(1,Math.round(v.rust*7));
      for(let i=0;i<7;i++)put([2,5,0,4,1,6,3][i]<count?'Cu':'Fe',60+120*i,321,'metal');
      note=left?'铁表面的 Fe 失去电子，成为溶液里的 Fe²⁺。Cu²⁺ 得到电子，在铁钉表面析出红棕色金属铜。':'溶液中 Cu²⁺ 已基本耗尽，Fe²⁺ 显出浅绿色。下方的红棕色镀层是铜，硫酸根仍在水中。';
    }
  }else if(s.index===4){
    if(v.layer){
      band='ester';edge=150;
      grid([ester,etoh,ester],[75]);
      grid([water,na,acid,cl,water,etoh],[220,350]);
      note='盐水有助于分层。上层富含乙酸乙酯，下层富含水和离子。两相中仍可能有未反应的乙醇、乙酸等杂质。';
    }else{
      const list=[acid];if(a)list.push(etoh);
      if(s.x>0)list.push(ester,water);
      if(d)list.push(na,cl);
      const symbols=Array.from({length:9},(_,i)=>list[i%list.length]);
      if(b&&!d)symbols[7]='H⁺';
      grid(symbols);
      note=d?'催化单元已移除。盐水使乙酸乙酯在水中的溶解度降低，静置后富含酯的液滴会逐渐汇合。':
        s.x?'乙酸和乙醇可逆地生成乙酸乙酯和水。接近平衡时，反应物和产物共存，正逆反应仍在进行。':
        a?'乙酸与乙醇能相互混溶。酸催化位点 H⁺ 可加快酯化与水解，不改变同温下的平衡常数。':'乙酸分子带有羧基（−COOH），能和乙醇的羟基发生酯化反应。';
    }
  }else{
    const liquid=[water];
    if(a)liquid.push(na);
    if(a*2>s.x*30.9+.001)liquid.push(oh);
    if(s.x>.001)liquid.push(gly);
    if(b)liquid.push(cl);
    if(v.precip&&v.settle){
      band='soap';edge=144;
      put(soap,212,73,'solid');put(soap,628,73,'solid');
      grid(liquid,[220,350],4);
      note='盐水让脂肪酸钠（RCOONa）的溶解度下降。皂粒聚集到上方，甘油大多留在水相中。R 代表长烃链。';
    }else if(v.layer){
      band='oil';edge=144;
      grid([oil],[72]);
      if(s.x>.001)liquid.push(tail);
      grid(liquid,[220,350],4);
      note='油脂不易与水混合，密度较小，浮在上层。搅拌能把它分散成小油滴，增大与碱液的接触面积。';
    }else{
      if(s.x>.001)liquid.unshift(tail);
      if(s.x<.95)liquid.push(oil);
      if(v.precip)liquid.push('*'+soap);
      grid(liquid);
      note=v.precip?'加入食盐后，脂肪酸钠开始聚集为皂粒。静置后，皂粒会与水相分开。':
        s.x>.001?'油脂的酯键在碱性条件下水解，生成甘油和脂肪酸根 RCOO⁻。长烃链 R 亲油，带电的羧酸根亲水。':'油脂分散为许多小液滴，混合物呈乳浊状。油滴与水相接触越充分，越有利于皂化。';
    }
  }
  return {items,band,edge,note};
}

function sprite(label,style){
  const c=document.createElement('canvas'); c.width=304;c.height=180;
  const g=c.getContext('2d'),col=colors[label]||'#c0ecff';
  g.translate(152,90);g.textAlign='center';g.textBaseline='middle';
  g.font='600 36px Arial, "Noto Sans CJK SC", sans-serif';
  const tw=g.measureText(label).width;
  const solid=style==='solid', metal=style==='metal',gas=style==='gas';
  const w=metal?100:Math.min(236,Math.max(gas?93:106,tw+34)),h=gas?82:metal?94:102;
  function orb(x,y,rx,ry,opacity=1){
    g.save();g.translate(x,y);g.scale(rx,ry);g.globalAlpha=opacity;
    const grad=g.createRadialGradient(-.37,-.6,.05,-.21,-.19,1.3);
    grad.addColorStop(0,rgba(col,metal?.95:.67));grad.addColorStop(.43,rgba(col,metal?.55:.32));grad.addColorStop(.78,rgba(col,.12));grad.addColorStop(1,rgba(col,.68));
    g.beginPath();g.arc(0,0,1,0,2*Math.PI);g.fillStyle='#071c2b';g.fill();
    g.fillStyle=grad;g.fill();g.lineWidth=.032;g.strokeStyle=rgba(col,.8);g.stroke();
    g.beginPath();g.ellipse(-.3,-.72,.24,.055,-.29,0,2*Math.PI);g.fillStyle='rgba(255,255,255,.53)';g.fill();
    g.restore();
  }
  if(solid){
    for(let j=0;j<16;j++){
      const a=j*2.4,rad=17+(j*13)%14;
      orb(Math.cos(a)*w*.52,Math.sin(a)*38,rad,rad,.92);
    }
  }else if(!metal){
    const halo=g.createRadialGradient(0,0,10,0,0,85);
    halo.addColorStop(0,rgba(col,.26));halo.addColorStop(1,rgba(col,0));
    g.save();g.scale(w/h,1);g.fillStyle=halo;g.fillRect(-90,-90,180,180);g.restore();
  }
  orb(0,0,w/2,h/2);
  g.fillStyle='#f5fcff';g.shadowColor='#02131d';g.shadowBlur=7;g.shadowOffsetY=2;
  g.strokeStyle='rgba(4,20,32,.38)';g.lineWidth=4;g.lineJoin='round';g.strokeText(label,0,3,w-20);g.fillText(label,0,3,w-20);
  return c;
}
window.showMicro=function(canvas,state,view){
  const {items,band,edge,note}=model(state,view);
  const g=canvas.getContext('2d'),cache=new Map();
  for(const obj of items){
    const id=obj.style+obj.label;
    if(!cache.has(id))cache.set(id,sprite(obj.label,obj.style));
    obj.image=cache.get(id);
  }
  const moving=!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const now=performance.now(),key={};active.set(canvas,key);
  let last=-100;
  function draw(t){
    g.clearRect(0,0,840,420);
    g.fillStyle='rgba(142,231,249,.12)';
    for(let i=0;i<95;i++){
      const x=(i*263)%840+Math.sin(t*.47+i)*6,y=(i*i*37+i*41)%420+Math.sin(i*.37+t*.31)*9;
      g.beginPath();g.arc(x,y,1+i%2,0,Math.PI*2);g.fill();
    }
    function line(y,tint,above,amplitude){
      g.beginPath();
      for(let x=0;x<=840;x+=5)g.lineTo(x,y+amplitude*Math.sin(x*.021+t*.63));
      g.strokeStyle=rgba(tint,.48);g.lineWidth=2;g.stroke();
      const end=above?0:420;g.lineTo(840,end);g.lineTo(0,end);g.closePath();
      g.fillStyle=rgba(tint,.105);g.fill();
    }
    if(band==='metal'){
      line(edge,'#9ebaca',false,0);
      const grad=g.createLinearGradient(0,363,0,424);grad.addColorStop(0,'#7495a8');grad.addColorStop(1,'#1f414e');
      g.fillStyle=grad;g.fillRect(0,366,840,54);
      for(let i=0;i<8;i++){
        g.beginPath();g.arc(120*i,428,54,0,2*Math.PI);g.fillStyle='#567282';g.fill();g.strokeStyle='#9ab3bb';g.stroke();
      }
    }else if(edge)line(edge,band==='oil'?'#ffcf62':band==='soap'?'#fff2bc':band==='ester'?'#70ffe4':'#abe3fd',true,4);
    if(band.includes('solid'))line(304,state.index?'#e3f4ff':'#4eb7ff',false,6);
    for(let i=0;i<items.length;i++){
      const {image,x,y,style}=items[i],still=style==='metal'||style==='solid'&&view.settle;
      const dx=still?0:Math.sin(i*2.19+t*(.68+.09*(i%4)))*15, dy=still?0:Math.cos(t*.91+i*2.76)*9;
      g.drawImage(image,x-152+dx,y-90+dy);
    }
  }
  function frame(ts){
    if(!canvas.isConnected||!canvas.closest('dialog')?.open||active.get(canvas)!==key)return;
    if(ts-last>=40){draw((ts-now)/1000);last=ts;}
    requestAnimationFrame(frame);
  }
  draw(0);if(moving)requestAnimationFrame(frame);
  return note;
};
})();
