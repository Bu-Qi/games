import React, {memo,useMemo} from 'react'
import {inCheck,legal,pieceName} from './rules'
import type {Match} from './match'

const range=(length:number)=>Array.from({length},(_,i)=>i)
const loc=(n:number)=>[68+n%9*100,68+Math.floor(n/9)*100]
const lattice=range(10).map(y=>'M68 '+(68+y*100)+'h800').join(' ')+range(9).map(x=>'M'+(68+x*100)+' 68v400m0 100v400').join(' ')+'M68 468v100M868 468v100 M368 68l200 200m0 -200l-200 200M368 768l200 200m0 -200l-200 200'
const marks=[19,25,27,29,31,33,35,54,56,58,60,62,64,70].map(n=>{
 const [x,y]=loc(n)
 return [-1,1].map(a=>(a===-1&&x===68)||(a===1&&x===868)?'':[-1,1].map(b=>'M'+(x+7*a)+' '+(y+24*b)+'v'+(-17*b)+'h'+(17*a)).join(' ')).join(' ')
}).join(' ')
const Grid=memo(function Grid(){
 return <svg className="grid" viewBox="0 0 936 1036" aria-hidden>
  <g fill="none" stroke="#653415">
   <rect x="57" y="57" width="822" height="922" strokeWidth="6"/>
   <path d={lattice} strokeWidth="3.4" />
   <path d={marks} strokeWidth="3.8"/>
  </g>
  <g stroke="#f7cd84" strokeWidth="2" fill="none">
    <path d="M91 11H845M91 1025H845M11 91V945M925 91V945"/>
    {[0,1,2,3].map(i=><path key={i} transform={'translate('+(i%2?936:0)+' '+(i>=2?1036:0)+') scale('+(i%2?-1:1)+' '+(i>=2?-1:1)+')'} d="M94 11H74v6H51V7H24v10H8v-9h9v16H7v27h10v23h-6v20M27 12h18v5H27zM12 27v18h5V27zM56 6h13v6H56zM6 56v13h6V56z"/>)}
  </g>
  <g fontFamily="Brush,serif" fontSize="77" textAnchor="middle" fill="#6c3519">
    <text x="250" y="545">楚　河</text><text x="686" y="545">汉　界</text>
  </g>
 </svg>
})
export default function Board({match,flip,selected,onSquare,hints}:{match:Match,flip:boolean,selected:number,onSquare:(i:number)=>void,hints:boolean}){
 const {board,turn,history}=match
 const last=history[history.length-1]
 const targets=useMemo(()=>selected<0?[]:legal(board,selected),[board,selected])
 const check=inCheck(board,turn)
 return <div className="chessboard" aria-label="象棋棋盘">
   <div className="wood"/><Grid/>
   {range(90).map(j=>{
      const i=flip?89-j:j,p=board[i],isLast=i===last?.to
      const [x,y]=loc(j),[prevX,prevY]=isLast?loc(flip?89-last.from:last.from):[x,y]
      const target=hints&&targets.includes(i)
      return <button key={j} type="button" className={['cell',i===selected?'selected':'',target?'can':'',isLast?'recent':'',i===last?.from?'origin':'',check&&p===turn+'K'?'danger':''].join(' ')}
        style={{left:(x/936*100)+'%',top:(y/1036*100)+'%','--dx':(prevX-x)/9.36+'cqw','--dy':(prevY-y)/9.36+'cqw'} as React.CSSProperties}
        aria-label={(p?(p[0]==='r'?'红':'黑')+pieceName(p):'空位')+' 第'+(Math.floor(j/9)+1)+'行第'+(j%9+1)+'列'} aria-pressed={i===selected} onClick={()=>onSquare(i)}>
        {p&&<span key={isLast?history.length:0} className={'stone '+p[0]}><span>{pieceName(p)}</span></span>}
        {target&&<span className={p?'capture':'target'}/>}
      </button>
   })}
 </div>
}
