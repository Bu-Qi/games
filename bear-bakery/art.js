'use strict';
const svg=(body,box='0 0 400 340',attrs='')=>'<svg viewBox="'+box+'" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" '+attrs+'>'+body+'</svg>';
const glyphs={
 music:'<path fill="#ff8196" d="M21 31V14q0-3 4-4l23-5q4-1 4 4v32a12 10 -13 1 1-7-9V17l-17 4v25a12 10 -13 1 1-7-9Z"/><path stroke="#ffe9c9" d="m27 14 12-2"/>',
 mute:'<path fill="#e3b293" d="M8 23h9L32 10q4-2 4 2v40q0 4-4 2L17 41H8q-3 0-3-3V26q0-3 3-3Z"/><path stroke-width="5" d="M44 24l14 16m0-16L44 40"/>',
 book:'<path fill="#ffd784" d="M9 9Q11 5 16 5h31q4 0 5 4l5 41q0 5-4 6l-37 3q-8 0-8-8Z"/><path fill="#fff8d9" d="M11 52q-1-5 5-5h37v7l-38 2q-4 0-4-4Z"/><path fill="#ff90a0" d="M9 49V12Q9 5 16 5L49 4q4 0 4 5l3 35-40 2Q11 46 9 49Z"/><path d="M18 8v32m22 9v10l5-3 4 3V49" fill="#83d4b9"/><path d="M36 20q6-9 11-3 5 8-10 17-17-10-11-17 5-5 10 3Z" fill="#fff2d4" stroke-width="2"/>',
 home:'<path fill="#ffda95" d="M13 26v27q0 3 3 3h33q3 0 3-3V26L32 10Z"/><path fill="#fff8e8" d="M24 55V42a8 8 0 0 1 16 0v13Z"/><path fill="#ff8493" d="M5 28 28 7q4-4 8 0l23 21q4 6-3 9l-5-2L32 18 12 36q-8 4-9-4Z"/>',
 close:'<path stroke-width="8" d="M15 15l34 34m0-34L15 49"/>',
 undo:'<path d="M9 25h28a15 15 0 1 1 0 30H22M20 11 7 25l13 13" stroke-width="7"/>',
 check:'<path d="M12 32 26 46 53 17" stroke-width="8"/>',
 star:'<path d="M25 9Q32-4 39 9l5 11 12 2q12 3 3 12l-9 8 2 12q1 11-10 6l-10-6-11 6Q10 65 12 53l2-11-9-8q-9-9 3-12l12-2Z" fill="#ffcf47" stroke="#b5622c"/><path d="M31 11l-7 14-11 2" stroke="#fff5ac" stroke-width="4"/>',
 heart:'<path fill="currentColor" stroke="none" d="M32 18C15-6-7 16 8 35 14 43 24 50 32 56 46 46 63 35 59 20 56 7 40 4 32 18Z"/>',
 shine:'<path fill="#ffcf3a" stroke="#fffdf3" stroke-width="4" d="M32 2Q37 28 56 32 37 35 32 62 27 36 8 32 27 28 32 2Z"/>',
 photo:'<rect x="4" y="15" width="56" height="42" rx="10" fill="#ffd09e"/><path fill="#ff8797" d="M17 15l4-9h22l5 9Z"/><circle cx="32" cy="36" r="14" fill="#fff7db"/><circle cx="32" cy="36" r="8" fill="#77c4bf"/><circle cx="50" cy="24" r="1" fill="#803d2a"/>'
};
const icon=n=>svg(glyphs[n],'0 0 64 64','class="icon" stroke="currentColor" stroke-width="3.8"');
const spatula='<g transform="rotate(34)" stroke="#844529" stroke-width="3"><rect x="-5" y="-94" width="10" height="42" rx="4" fill="#c3b4a0"/><path fill="#ff8996" d="M-12-86q5 5 24 0l4-60c0-29-32-29-32 0Z"/><path d="M-9-126l-1-17q0-10 5-12" stroke="#ffe3e4" stroke-width="4"/><rect x="-13" y="-92" width="26" height="10" rx="4" fill="#ffd777"/><rect x="-21" y="-65" width="42" height="89" rx="18" fill="#bcd7db"/><path d="M-13-49V3q0 11 9 13" stroke="white" stroke-width="6"/></g>';
function shopSign(){
 const letters=[
   "M50 12V80Q50 93 33 86M21 34Q18 52 9 66M79 34Q82 50 91 65",
   "M25 6 12 22 44 20M39 10l9 12M15 66V33H45V63Q45 69 37 66M15 44H44M15 56H44M63 7V28Q63 33 70 33H83Q92 33 92 25M64 20 87 11M63 43V61Q63 67 70 67H83Q92 67 92 58M64 53 87 45M15 80 9 90M36 80l3 10M59 80l5 10M82 80l8 10",
   "M11 11H89L81 24M50 12V39M52 27H71M25 23Q21 34 8 41M24 28Q43 41 92 39M17 53H82V71H17ZM49 43V86M11 89 82 85M75 78 89 92",
   "M22 9V90M7 17l5 12M39 16 33 29M7 41h31M21 42Q19 56 6 72M23 47 36 62M56 9 61 20M83 9 77 20M47 26H90M69 27V62M50 44H87M44 63H93M49 79 44 90M62 79 64 90M75 79 78 90M88 79l5 10",
   "M52 7l5 10M9 87Q18 73 17 24H92M55 33V61M55 45H88M33 62H85V89H33Z"];
 const tr=['translate(38 39) rotate(-9 50 50)','translate(150 22) rotate(-4 50 50)','translate(267 14)','translate(385 22) rotate(4 50 50)','translate(501 38) rotate(9 50 50)'];
 const layer=(width,color,dy)=>'<g stroke-width="'+width+'" transform="translate(0 '+dy+')">'+letters.map((d,i)=>'<path d="'+d+'" transform="'+tr[i]+'" stroke-width="'+(i===1&&width===9.8?8.1:width)+'" stroke="'+(Array.isArray(color)?color[i]:color)+'"/>').join('')+'</g>';
 const grad=(id,a,b)=>'<linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset=".8" stop-color="'+b+'"/></linearGradient>';
 return svg('<defs>'+grad('rose','#ffb5c3','#ff586f')+grad('milk','#ffffed','#ffe6b5')+'</defs>'+
 layer(31,'#a7562c',7)+layer(31,'#a7562c',1)+layer(27,'#fffbde',5)+layer(27,'#fffdeb',0)+
 layer(18,'#833c25',4)+layer(18,'#833c25',0)+layer(11,'#cd6b38',1)+
 layer(9.8,['url(#rose)','url(#rose)','url(#milk)','url(#milk)','url(#milk)'],-.5)+
 '<path stroke="#fff5f3" stroke-width="3.8" d="M81 54l2 10M55 76v4M176 31l-4 6M220 30l-1 6"/>'+
 '<g transform="translate(597 24) rotate(24) scale(.92)">'+CakeArt.topping(0)+'</g><g transform="translate(12 10) rotate(-20 20 20) scale(.66)" color="#ff7085" stroke="#fff" stroke-width="7" paint-order="stroke"><path fill="currentColor" d="M32 18C15-6-7 16 8 35 14 43 24 50 32 56 46 46 63 35 59 20 56 7 40 4 32 18Z"/></g>'+
 '<g transform="translate(9 102) scale(.52)">'+glyphs.shine+'</g><g transform="translate(602 71) scale(.62)">'+glyphs.shine+'</g>',
 '-3 -10 649 172','class="logo"');
}
function ribbon(){
 return svg('<g stroke="#9b4b37" stroke-width="3" fill="#ed617e"><path d="M76 20 9 19l18 24-16 23 76 2-6-33m303-15 67-1-18 24 16 23-76 2 6-33"/><path d="m52 52 35 16-7-29m328 13-35 16 7-29" fill="#b04b42"/><path d="M52 10Q230-7 408 10V52Q230 39 52 52Z" fill="#fd92a0"/></g><path d="M57 15Q230-1 403 15" stroke="#ffd9c6" stroke-width="3"/><text x="230" y="34" fill="#763723" text-anchor="middle" letter-spacing="2.6" font-family="Trebuchet MS,Arial,sans-serif" font-size="25" font-weight="900">BEAR’S BAKERY</text><g transform="translate(75 18) scale(.38)" color="#fff8dc">'+glyphs.heart+'</g><g transform="translate(361 18) scale(.38)" color="#fff8dc">'+glyphs.heart+'</g>','0 -4 460 74','class="ribbon"');
}
