const CakeArt = (() => {
  let serial = 0;
  const n = x => +x.toFixed(2);
  const repeat = (count, fn) => Array.from({length:count},(_,i)=>fn(i)).join('');
  const E = (x,y,w,h,c,a=1) => '<ellipse cx="'+n(x)+'" cy="'+n(y)+'" rx="'+w+'" ry="'+h+'" fill="'+c+'" opacity="'+a+'" stroke="none"/>';
  const grad = (id,colors,dir='') => {
    const radial = dir==='r', tag = radial?'radialGradient':'linearGradient';
    return '<'+tag+' id="'+id+'" '+(radial?'cx=".32" cy=".22" r=".79"':dir==='v'?'x2="0" y2="1"':'')+'>'+colors.split(' ').map((color,i,c)=>'<stop offset="'+n(i/(c.length-1))+'" stop-color="#'+color+'"/>').join('')+'</'+tag+'>';
  };
  const swirl = (url,outline='#ab6449') => `
    <g stroke="${outline}" stroke-width="2" stroke-linejoin="round">
    <path fill="${url('shell')}" d="M-23 11Q-26 3-19-2C-18-15-1-10-1-24Q15-21 15-8Q24-6 22 5C30 17 14 22 7 20Q-4 25-13 20Q-21 20-23 11Z"/>
    <path fill="${url('ripple')}" stroke="none" d="M-22 11C-17-4-1 3 1-17C6 0-10 3-12 17Q-12 21-22 11M0 22C-8 6 14 3 8-15C24 3-1 9 9 19Z M22 4Q10 10 15 18Q17 10 22 4"/>
    <path fill="none" stroke="white" stroke-opacity=".8" stroke-linecap="round" stroke-width="3" d="M-15-3Q-13-6-8-7M-6 11Q-5 9-2 7"/>
    </g>`;
  function topping(kind) {
    const id='deco'+(++serial),url=s=>'url(#'+id+s+')', G=(a,b,c)=>grad(id+a,b,c);
    let defs='', art='';
    const leaf = `<g stroke="#527038" stroke-width="1.5"><path fill="#92c657" d="M0 0Q-22 0-23-18C-17-17-5-23 0 0Z"/><path fill="none" d="M-17-13Q-7-9 0 0M-10-8L-10-13M-6-6L-11-5"/></g>`;
    switch (+kind) {
      case 0:
        defs=G('b','ff9189 ff5253 f63046 ca1935','r');
        art=`<path fill="${url('b')}" d="M-20 1C-26-23 18-26 21-7C23 7 7 25 0 25S-17 13-20 1Z"/>
          <path stroke="none" fill="#ff7275" d="M-19 1Q-11 18 1 21Q10 18 18 4Q2 40-15 10Z"/>
          ${[[-13,-4],[-6,-1],[3,-4],[13,-4],[-14,4],[-6,7],[4,4],[13,3],[-9,12],[0,14],[8,11],[2,19]].map(([x,y])=>`<g transform="translate(${x} ${y}) rotate(${x*1.9})">${E(0,0,1.6,2.5,'#bd2030',.55)+E(.2,.6,1.05,1.7,'#ffdd94')}</g>`).join('')}
          <path fill="#8dc54c" stroke="#5e692e" stroke-width="1.6" d="M-5-16Q-10-22-16-20L-11-15Q-17-14-21-8Q-10-8-5-12Q-4-6 1-6Q5-9 5-14Q11-10 17-12Q15-16 10-17L13-22Q3-23 1-18L1-24Q1-27-3-25Z"/>
          <path fill="none" stroke="#ffd9bf" stroke-width="3.2" d="M-15 1Q-17-3-12-5"/>${E(-12,5,1.6,1.6,'#fff',.85)}`; break;
      case 1:
        defs=G('b','b0caff 6166ae 393968 242442','r');
        art=leaf+[[0,-10,32],[11,7,65],[-12,8,-23]].map(([x,y,a])=>`<g transform="translate(${x} ${y})"><circle r="12.6" fill="${url('b')}" stroke="#47304a"/><g transform="rotate(${a})"><path fill="#27213f" stroke="#8b8dc5" stroke-width="1" d="M-6-5L-2-6L0-9L3-6L6-6L4-2L5 1L1 0L-3 2L-3-2Z"/></g><path fill="none" d="M-9-3Q-8-7-5-8" stroke="#d6e8ff" stroke-width="2.4"/></g>`).join(''); break;
      case 2:
        defs=G('ch','cc8661 975030 743520','v');
        art=repeat(3,i=>`<g transform="translate(${[-12,9,-2][i]} ${[-3,-9,12][i]}) rotate(${[-22,24,8][i]})"><rect x="-11" y="-11" width="22" height="23" rx="3" fill="#552717" stroke="#4f291c"/><rect x="-11" y="-13" width="22" height="21" rx="2.5" fill="url(#${id}ch)" stroke="#5a2a1e"/><path fill="#743721" stroke="none" d="M-10 7L-6 3H6V-8L10-12V7Z"/><rect x="-6" y="-8" width="12" height="11" rx="1" fill="#91462b" stroke="#73371f" stroke-width="1.2"/><path d="M-8-6V-10H4" stroke-width="1.7" stroke="#f2b883" fill="none"/></g>`);break;
      case 3:
        defs=G('shell','ffffff fffcf1 ffe6ba','r')+G('ripple','fff2d9 e9af79','v'); art=swirl(url);break;
      case 4:
        defs=G('h','ffb4d3 ff7ba1 f84e7a','v');
        art=`<path d="M0-10C-17-34-43 0-2 23Q0 25 3 23C45-4 14-32 0-10Z" fill="#fab060"/><path stroke="#ca5549" stroke-width="1.7" d="M0-6C-13-27-36-3 0 18C35-3 14-27 0-6Z" fill="${url('h')}"/><path d="M-14-4Q-13-9-8-9" stroke-width="3" stroke="#fff3ef" fill="none"/>${E(9,1,2,1.9,'#ffb8ce')}`;break;
      case 5:
        defs=G('d','fff9b5 ffcb44 f49527','r');
        art=`<g transform="rotate(-23) scale(.92)">${leaf}</g><g transform="scale(-1 1) rotate(-10) scale(.89)">${leaf}</g><g transform="translate(-1 4)">${repeat(7,i=>`<path transform="rotate(${360*i/7})" stroke="#b57447" stroke-width="1.5" d="M-3-4C-20-25 18-24 3-4Z" fill="#fffef3"/>`)}<circle r="7.8" fill="${url('d')}" stroke="#cb712e" stroke-width="1.6"/>${E(-3,-3,2,1.3,'#fff')}</g>`;break;
      case 6:
        defs=G('r','ff8274 ef2741 c20d38 8a1636','r');
        art=`<g transform="translate(5 -20) rotate(114) scale(.67)">${leaf}</g>`+
          [[-12,9],[11,6]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path fill="${url('r')}" d="M0-10C17-17 17 13 1 13C-18 14-15-17 0-10Z"/><path fill="none" d="M-8 0Q-8-5-4-5" stroke="#ffe5d5" stroke-width="3"/>${E(-6,4,1.5,1.6,'white',.8)}</g>`).join('')+
          `<path fill="none" stroke="#636227" stroke-width="2.4" d="M-11 2Q5-8 6-23Q8-10 11-1"/>`;break;
      case 7:
        defs=G('s','fff39a ffd331 ffab2b','v');
        art=`<path fill="#ed8526" d="M-5-18Q1-29 6-17L9-10L19-8Q29-6 20 5L14 10L15 19Q14 27 4 21L0 18L-8 23Q-19 27-15 13L-14 10L-21 4Q-30-7-16-8L-9-9Z"/><path stroke="#d97929" stroke-width="1.2" fill="${url('s')}" transform="translate(0 -2)" d="M-4-16Q0-26 5-15L9-7L19-6Q25-5 18 2L11 9L13 17Q14 23 4 17L0 15L-8 20Q-16 23-13 13L-12 8L-20 2Q-27-6-14-6L-7-7Z"/><path fill="none" stroke="#fff" stroke-width="3" d="M-5-9L-1-16M-15-5L-11-5"/>`;break;
    }
    return `<g stroke="#7e3f29" stroke-width="2.15" stroke-linejoin="round" stroke-linecap="round"><defs>${defs}</defs>${art}</g>`;
  }

  function cake(flavor,stage='iced'){
    const id='bake'+(++serial),url=s=>'url(#'+id+s+')',G=(a,b,c)=>grad(id+a,b,c), iced=stage!=='sponge';
    const [side,top,line,accent]=[
      ['ec7694 ffacb9 ffccd1 ffb3c2 ffa6bb eb7794 cd4b6f','fff2e9 ffd4dc ffa9bf ff97aa','#ae475b','#ffeadd'],
      ['653026 994d35 ba714e 9e5236 7e392a 5e2b25 461c17','d98f65 b16545 87402b 64251f','#4e251c','#eead7c'],
      ['76a14d b2d777 c8e994 bbe08d aed279 8bb254 658942','f3ffcf d7ef9d b6d679 95bf65','#5d7832','#faffcf'],
      ['e09958 fed398 ffe7bd ffe6bc ffddab ffc37a da8a4a','fffff6 fff9e3 ffeabd ffdb9c','#b36938','#fffbee']
    ][+flavor||0];
    const edge=(y)=>`A135 64 0 0 0 335 ${y}`;
    const band=(y,h,c)=>`<path fill="${c}" d="M65 ${y}${edge(y)}v${h}A135 64 0 0 1 65 ${y+h}Z"/>`;
    let rim='';
    for(let i=0;i<240;i++){
      const a=i*Math.PI/120, span=1-.016*Math.cos(26*a);
      rim+=(i?'L':'M')+n(200+183*Math.cos(a)*span)+' '+n(229+81*Math.sin(a)*span);
    }
    function piping(count,frontOnly){
      return repeat(count,i=>{
        const a=frontOnly?Math.PI*i/(count-1):Math.PI*2*i/count;
        const x=n(200+(frontOnly?133:121)*Math.cos(a)), y=n((frontOnly?219:131)+(frontOnly?62:56)*Math.sin(a)), scale=n((frontOnly ? .41 : .49)+.04*Math.sin(a));
        return `<use href="#${id}rose" transform="translate(${x} ${y}) scale(${scale}) rotate(${n(16*Math.cos(a))})"/>`;
      });
    }
    const drips=()=>{
      let path='M65 145';
      for(let i=0;i<11;i++){
        const fn=(k,v)=>{const t=Math.PI*(i+k)/11;return n(200-135*Math.cos(t))+' '+n(145+64*Math.sin(t)+v)};
        const h=[16,31,12,36,21,11,31,14,25,38,16][i];
        path+=`C${fn(.28,0)} ${fn(.13,h)} ${fn(.47,h)}S${fn(.7,0)} ${fn(1,0)}`;
      }
      return path+'V134A135 64 0 0 0 65 134Z';
    };
    const drip=drips();
    return `<g stroke-linejoin="round" stroke-linecap="round" stroke="#88482e" stroke-width="2.5">
    <defs>
      ${G('mint','78b59f b9e2ca e2f9df c1ebd8 89c5b2 63a88e')+G('plate','fffff7 f6fff0 d0f3e2 ace6cc','v')+G('red','ff8c88 f94e59 e03342','v')}
      ${G('shell','ffffff fffbf1 ffe4c0','r')+G('ripple','ffe9cf f1ac71','v')}
      ${G('side',side)+G('top',top,'r')+G('toast','cb6e2e f59941 ffc567 ffac4a f9953c d6772b af5422')+G('crust','ffdd80 ffb94d e18325','r')}
      <g id="${id}rose">${E(2,13,25,12,'#8b3929',.26)}${swirl(url)}</g>
      <path id="${id}rim" d="${rim}Z"/>
      <g id="${id}bow">
      <path d="M-4 2Q-18 10-26 25L-15 23L-11 30L0 4Z" fill="${url('red')}"/>
      <path d="M-3-4Q-34-27-33 0Q-34 22-3 5Z" fill="${url('red')}"/>
      <path d="M-27 5Q-21-2-6 2Q-16 10-27 5" fill="#b02a39" stroke="none"/>
      <path d="M-27-5Q-25-10-19-7" stroke="#ffd2bb" fill="none" stroke-width="3"/>
      </g>
    </defs>
    ${E(200,298,138,32,'#b6603b',.10)}${E(200,304,103,26,'#b6603b',.13)}
    <path fill="${url('mint')}" d="M134 285Q149 297 129 310C104 338 295 338 271 310Q251 299 266 285Z"/>
    <path d="M132 314Q177 331 269 314" fill="none" stroke="#eaffe8" stroke-width="4"/>
    <use href="#${id}rim" transform="translate(0 8)" fill="${url('mint')}"/>
    <use href="#${id}rim" fill="${url('plate')}"/>
    <ellipse cx="200" cy="229" rx="164" ry="71" fill="none" stroke="#85bca2" stroke-width="1.5"/>
    <ellipse cx="200" cy="227" rx="169" ry="74" fill="none" stroke="#fffef2" stroke-width="2.5" stroke-dasharray="5 7"/>
    ${E(206,228,145,65,'#904620',.22)}
    <path fill="${url(iced?'side':'toast')}" d="M65 134A135 64 0 0 1 335 134V221A135 64 0 0 1 65 221Z"/>
    <g stroke="none">${band(212,8,'#81321330')}</g>
    ${iced?
    `<g stroke="${line}" stroke-width="2"><path d="${drip}" transform="translate(0 5)" fill="#893522" opacity=".27" stroke="none"/>
     <path d="${drip}" fill="${url('top')}"/>
     <ellipse cx="200" cy="134" rx="134" ry="64" fill="${url('top')}" stroke="none"/>
     <path fill="none" stroke="${accent}" stroke-opacity=".63" stroke-width="4" d="M74 137A126 57 0 0 1 326 137"/>
     <path fill="none" stroke="${accent}" stroke-width="2" opacity=".55" d="M97 131A104 45 0 0 1 303 131"/>
     <g stroke="none">${repeat(11,i=>{const t=Math.PI*(i+.47)/11;return E(198.5-133*Math.cos(t),141+64*Math.sin(t)+[16,31,12,36,21,11,31,14,25,38,16][i],1.7,2.7,accent,.76)})}</g>
     <g>${piping(27,false)}${piping(21,true)}</g></g>`:
     `<g stroke="none">${repeat(108,i=>{const x=68+(i*113%264), y=137+Math.sqrt(1-((x-200)/135)**2)*64+i*71%80;return E(x,y,1+i%3*.6,1+i%2*.6,i%3?'#a03c0b':'#ffe9ab',.36)})}</g>
     <g stroke-width="1.6" stroke="#b55929">${band(150,13,url('shell'))+band(184,13,url('shell'))}</g>
     <ellipse cx="200" cy="134" rx="135" ry="64" fill="${url('crust')}"/>
     <ellipse cx="200" cy="133" rx="127" ry="58" fill="none" stroke="#ffe6a4" stroke-width="3" opacity=".6"/>
     ${repeat(45,i=>{const t=i*2.4,r=Math.sqrt(i+.9)/7;return E(200+r*118*Math.cos(t),134+r*56*Math.sin(t),1.1+i%3,1+i%2,i%2?'#af4810':'#fff1bd',.42)})}`}
     <g transform="translate(200 306) scale(.95)" stroke="#8f3830"><use href="#${id}bow"/><use href="#${id}bow" transform="scale(-1 1)"/><rect x="-7" y="-7" width="14" height="15" rx="5" fill="${url('red')}"/></g>
     </g>`;
  }
  return {cake,topping};
})();
