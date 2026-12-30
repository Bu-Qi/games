/* Pixel lettering for the title and score counters. */
(()=>{
const glyphs={
A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101311110f',H:'1111111f111111',I:'0e04040404040e',J:'0702020212120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191915131311',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'11111115151b11',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',
0:'0e11131519110e',1:'040c140404041f',2:'0e11010204081f',3:'1e01010e01011e',4:'02060a121f0202',5:'1f10101e01011e',6:'0e10101e11110e',7:'1f010102040808',8:'0e11110e11110e',9:'0e11110f01010e','+':'0004041f040400','-':'0000001f000000','!':'04040404040004','.':'00000000000c0c','×':'00110a040a1100','/':'01010204081010','?':'0e110102040004'
}
const calc=(str,fn,k=6)=>{let x=0;for(const ch of str){let rows=glyphs[ch];if(rows)for(let y=0;y<7;y++){let row=parseInt(rows.slice(y*2,y*2+2),16);for(let j=0;j<5;j++)if(row&(16>>j))fn(x+j,y)}x+=ch===' '?k-2:k}return x-1};
window.pixel=(c,str,x,y,scale,color,k=6)=>{c.fillStyle=color;return calc(str,(a,b)=>c.fillRect(x+a*scale,y+b*scale,scale,scale),k)*scale};
window.lettering=(s,k=6)=>{let path='',w=calc(s,(x,y)=>path+='M'+x+' '+y+'h1.15v1.08h-1.15z',k);return '<svg aria-hidden="true" viewBox="0 0 '+(w+.2)+' 7.1" fill="currentColor"><path d="'+path+'"/></svg>'};
const words=[
'M13 0H21V4H32V10H21V13H34V19H25V34H23V36H14V30H18V19H16V26H15V30H13V33H11V35H6V31H8V28H9V19H0V13H13V10H2V4H13Z M2 21H8V25H7V29H5V31H-1V27H1V25H2Z M26 21H32V25H33V27H35V32H30V30H28V27H26Z',
'M6 0H14V3H12V5H19V2H18V0H25V2H27V5H34V9H26V11H33V14H26V16H33V19H26V21H35V25H21V27H35V32H21V36H13V32H0V27H13V25H4V14H-1V9H1V7H3V5H5V2H6Z M11 9V11H19V9Z M11 14V16H19V14Z M11 19V21H19V19Z',
'M13 0H21V3H34V12H28V8H6V12H0V3H13Z M8 9H15V13H13V15H11V17H8V18H1V14H4V13H6V11H8Z M20 9H27V11H29V13H32V14H34V18H27V17H24V15H22V13H20Z M13 16H21V20H24V18H29V20H34V25H23V27H25V28H28V29H31V30H35V36H28V35H24V33H21V31H19V29H16V31H14V33H11V35H7V36H-1V30H3V29H6V28H9V27H11V25H0V20H13Z',
'M13 0H21V5H33V11H21V15H35V21H21V29H26V23H33V36H26V35H8V36H1V23H8V29H13V21H-1V15H13V11H1V5H13Z'
];
const logo=document.querySelector('#logo');
let shapes=words.map((d,i)=>'<path fill-rule="evenodd" transform="translate('+(i*38)+')" d="'+d+'"/>').join('');
let sub='',width=calc('FALCON RUSH',(x,y)=>sub+='M'+x+' '+y+'h1.25v1.02h-1.25Z',7);
logo.innerHTML=`<svg role="img" aria-label="赤隼突击 FALCON RUSH" viewBox="-11 -6 174 65" xmlns="http://www.w3.org/2000/svg">
<defs>
<linearGradient id="paint" x1="0" x2="0" y1="0" y2="1">
<stop stop-color="#fffdeb"/><stop offset=".43" stop-color="#fff7c5"/><stop offset=".44" stop-color="#ffdf55"/><stop offset=".78" stop-color="#ffae1c"/><stop offset="1" stop-color="#ff7a13"/></linearGradient>
<g id="letters">${shapes}</g>
<path id="star" d="M4 0H6V3H10V5H8V7H9V10H7V9H6V8H4V9H3V10H1V7H2V5H0V3H4Z"/>
</defs>
<g transform="translate(6 0) skewX(-10)">
<g fill="#10182c" stroke="#10182c" stroke-linejoin="miter" stroke-width="5">
<use href="#letters" y="5" x="-1"/><use href="#letters"/></g>
<use href="#letters" fill="#c13613" y="3.8" stroke="#c13613" stroke-width=".45"/>
<use href="#letters" fill="#f95819" y="2"/><use href="#letters" fill="url(#paint)" stroke="#fff3ae" stroke-width=".42"/>
<g fill="#fff"><path d="M2 4H13V5H2ZM21 4H32V5H21ZM44 0H52V1H44ZM97 3H110V4H97ZM114 15H127V16H114Z"/></g>
<path d="M-2 43H151L143 49H131L126 55H22L17 49H6Z" fill="#10182c"/>
<path d="M-2 44H21L24 47H2ZM151 44H127L124 47H147ZM8 49H21L24 52H13ZM140 49H127L124 52H135Z" fill="#f44320"/>
<use href="#star" x="23" y="43.2" fill="#ffc033"/><use href="#star" x="115" y="43.2" fill="#ffc033"/>
<path transform="translate(${(148-width)/2},45)" d="${sub}" fill="#fff6d6"/>
</g></svg>`;
})();
