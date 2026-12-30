const paths={
 calendar:'M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM3 10h18M8 3v4m8-4v4M8 14h2m4 0h2M8 17h2',
 play:'M6 4L20 12L6 20Z',pause:'M6 5H9V19H6zM15 5h3v14h-3z',next:'M4 5l10 7L4 19zM19 5v14',
 trophy:'M7 3h10v7a5 5 0 0 1-10 0zM7 5H3v2q0 5 5 5m9-7h4v2q0 5-5 5m-4 3v5m-4 1h8',
 sound:'M11 4 6 8H3v8h3l5 4zM15 9q3 3 0 6m3-9q6 6 0 12',mute:'M11 4 6 8H3v8h3l5 4zM16 9l6 6m-6 0 6-6',
 help:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 2.85q-1 .4-1 2M12 17v.15',
 info:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM12 11v5M12 7.7v.2',
 settings:'M9.5 3.7 10 2h4l.6 2 2 .9 2-.9L21 7l-.9 2 .7 1.6L23 11v3l-2.3.7-.8 1.9.8 1.9-2.7 2.4-2-.9-1.6.6L14 22h-4l-.7-1.8-1.8-.8-2 .7L3 17.5l.9-2.1-.6-1.5L1.5 13v-3l2-.8.7-1.9-.7-1.6 2.8-2.3 1.6.9zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z',
 trend:'M3 18 9 12l4 3L21 6M15 6h6v6',chevron:'M9 5l7 7-7 7',down:'M6 9l6 6 6-6',
 bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',bars:'M4 19v-6m5 6V5m6 14V9m5 10V3',
 sort:'M8 20V4L4 8m12-4v16l4-4',expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',shrink:'M9 4v5H4m11-5v5h5M9 20v-5H4m11 5v-5h5',
 wave:'M2 16 9 8l5 8 8-10M2 9l5 4 5-7 6 8 4-3',
 minus:'M5 12h14',plus:'M5 12h14M12 5v14',x:'M6 6l12 12M6 18 18 6',check:'M4 12l5 5L20 6',
 wallet:'M19 8V4H6a3 3 0 1 0 0 6h15v10H6a3 3 0 0 1-3-3V7m18 6h-6v4h6',
 exchange:'M3 7h17l-4-4m5 14H4l4 4',candles:'M6 3v4m-2 0h4v9H4zM6 16v5m12-18v6m-2 0h4v8h-4zm2 8v4M12 4v3m-2 0h4v5h-4zm2 5v6',
 box:'M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5m-9 5v9M7.5 5.5l9 5',
 list:'M4 6h16M4 12h16M4 18h16',star:'M12 3l3 6 6 .8-4.6 4.6 1.1 6-5.5-2.9-5.5 2.9 1.1-6L3 9.8 9 9Z',
 reset:'M4 4v6h6M4 10a8.5 8.5 0 1 1 .6 6'
};
function icon(n){
 return '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true" fill="'+(['play','pause','bolt'].includes(n)?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(n==='bars'?2.8:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const coinArt={
 BTC:['#f89820','<g transform="rotate(14 16 16)" fill="none" stroke="white"><path stroke-width="2.8" d="M9 9.5h9a3.15 3.15 0 0 1 0 6.3h-6v-6.3m0 6.3h7a3.4 3.4 0 0 1 0 6.8H9m3.2 0v-7"/><path stroke-width="1.7" d="M14 5v4m4-4v4m-4 14v4m4-4v4"/></g>'],
 ETH:['#607eee','<path fill="white" d="M16 3 8.4 16l7.6 4.4 7.6-4.4zM8.4 17.6 16 29l7.6-11.4L16 22z"/><path fill="#b6c8ff" d="M16 3v17.4l7.6-4.4zM16 22v7l7.6-11.4z"/><path fill="#526ac6" opacity=".49" d="m16 12-7.6 4 7.6 4.4 7.6-4.4z"/>'],
 SOL:['#070813','<defs><linearGradient id="sg" x2="0.2" y2="1"><stop stop-color="#05ffb3"/><stop offset=".5" stop-color="#5db7f5"/><stop offset="1" stop-color="#b347fc"/></linearGradient></defs><path fill="url(#sg)" d="M9.4 8H26l-3.4 3.7H6zM6 14h16.6l3.4 3.8H9.4zM9.4 20H26l-3.4 3.8H6z"/>'],
 DOGE:['#cc9f38','<circle cx="16" cy="16" r="13.5" stroke="#f2d279" fill="none"/><path d="M10 7.5h6a8.5 8.5 0 0 1 0 17h-6zm3.5 3V22h2a5.75 5.75 0 0 0 0-11.5z" fill-rule="evenodd" fill="#fff"/><path d="M7 16h10" stroke="white" stroke-width="2"/>'],
 XRP:['#e9eef8','<path fill="none" stroke="#171b27" stroke-width="2.6" d="M6 9l6 5q4 3.4 8 0l6-5M6 23l6-5q4-3.4 8 0l6 5"/>'],
 BNB:['#edb31b','<path fill="white" d="M16 4l7 7-2.6 2.6L16 9.3l-4.4 4.3L9 11zM4 16l2.8-2.8L9.6 16l-2.8 2.8zM16 13l3 3-3 3-3-3zm6.4 3 2.8-2.8L28 16l-2.8 2.8zM16 28l-7-7 2.6-2.6 4.4 4.3 4.4-4.3L23 21z"/>'],
 QKI:['#8159fe','<path stroke="white" stroke-width="3.5" fill="none" d="M24.6 15.4a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM17 17l9.5 9.5"/><path d="M16 11v5h-5" fill="none" stroke="#b9beff" stroke-width="2"/>'],
 PEPE:['#5ba33f','<g stroke="#213719" stroke-width="1.4"><path fill="#96d459" d="M4 18Q1 11 7 9q4-7 9 0 5-6 10 0 5 3 2 9 3 8-10 8Q6 26 4 18Z"/><ellipse cx="11" cy="13" rx="5.5" ry="4" fill="white"/><ellipse cx="22" cy="13" rx="5" ry="4" fill="white"/><path fill="#d47b57" d="M7 19q10 3 19 0 3 4-9 4T7 19Z"/></g><g fill="#14191b"><circle cx="13" cy="13" r="2.6"/><circle cx="24" cy="13" r="2.6"/></g>']
};
function coin(s){const [bg,art]=coinArt[s];return '<svg viewBox="0 0 32 32" class="coin" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="'+bg+'"/>'+art+'</svg>'}
