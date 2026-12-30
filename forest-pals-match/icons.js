const svgLib = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute;overflow:hidden;pointer-events:none" aria-hidden="true"><defs>
 <linearGradient id="go" x2="0.22" y2="1"><stop stop-color="#fffda1"/><stop offset=".46" stop-color="#ffdf24"/><stop offset=".8" stop-color="#ffa209"/><stop offset="1" stop-color="#ff7e00"/></linearGradient>
 <linearGradient id="leaf" x1=".25" y1="0" x2=".65" y2="1"><stop stop-color="#e4ff53"/><stop offset=".4" stop-color="#a7e628"/><stop offset="1" stop-color="#37a020"/></linearGradient>
 <linearGradient id="amber" x1=".25" y1="0" x2=".7" y2="1"><stop stop-color="#fff4ae"/><stop offset=".45" stop-color="#ffbf31"/><stop offset=".82" stop-color="#ee7718"/><stop offset="1" stop-color="#b3410f"/></linearGradient>
 <linearGradient id="rose" x1=".28" y1=".06" x2=".55" y2="1"><stop stop-color="#ffb696"/><stop offset=".24" stop-color="#ff6250"/><stop offset=".7" stop-color="#ef2731"/><stop offset="1" stop-color="#ae0929"/></linearGradient>
 <linearGradient id="aqua" x1=".2" y1="0" x2=".45" y2="1"><stop stop-color="#fff"/><stop offset=".27" stop-color="#b4ffff"/><stop offset=".8" stop-color="#53d2ff"/><stop offset="1" stop-color="#2996ec"/></linearGradient>
 <radialGradient id="bulb" cx=".37" cy=".2" r=".8"><stop stop-color="#fff"/><stop offset=".4" stop-color="#fff873"/><stop offset=".66" stop-color="#ffe42c"/><stop offset="1" stop-color="#ff9d00"/></radialGradient>
 <g id="leafOne" stroke-linecap="round" stroke-linejoin="round">
  <path fill="url(#leaf)" stroke="#346a18" stroke-width="2.9" d="M0 0Q-16-31 36-40C41-18 28 4 0 0Z"/>
  <path d="M1 0Q16-19 30-29 21-17 18-10L27-12Q16-7 11-1Z" fill="#409c1c"/>
  <path d="M2-13Q5-23 17-27" fill="none" stroke="#edff89" stroke-width="3"/>
 </g>
 <symbol id="sprig" viewBox="-56 -64 116 96">
  <use href="#leafOne" transform="rotate(156) scale(.55 .64)"/>
  <use href="#leafOne" transform="rotate(282) scale(.85 .87)"/>
  <use href="#leafOne" transform="rotate(331) scale(.89 1.23)"/>
  <use href="#leafOne" transform="rotate(28) scale(.98 .84)"/>
  <use href="#leafOne" transform="rotate(69) scale(.57 .73)"/>
 </symbol>
 <symbol id="flower" viewBox="-30 -30 60 60">
 <path fill="#fffbee" stroke="#c67b2b" stroke-width="2" d="M-8-12C-11-34 11-34 9-12C27-25 35-3 15 3C34 14 18 32 5 14C0 35-22 28-12 9C-34 11-31-13-11-6Z"/>
 <circle cy="0" r="10" fill="url(#go)" stroke="#d37312" stroke-width="2"/>
 <ellipse cx="-2" cy="-4" rx="4" ry="2.5" fill="#ffffc4"/>
 </symbol>
 <symbol id="mushroom" viewBox="0 0 92 87">
 <use href="#leafOne" transform="translate(35 81) rotate(-67) scale(.69)"/>
 <use href="#leafOne" transform="translate(56 84) rotate(4) scale(.91)"/>
 <g transform="rotate(13 46 48)" stroke="#833b17" stroke-width="3" stroke-linejoin="round">
 <path fill="#ffe5a4" d="M34 39Q33 49 26 66C20 87 68 88 62 67L55 37Z"/>
 <path fill="#db9440" stroke="none" d="M33 43L30 58Q40 53 58 59L54 41Z"/>
 <path fill="url(#rose)" d="M7 39C9 18 31 3 46 3S83 23 84 40C86 58 5 55 7 39Z"/>
 <g fill="#fff5cb" stroke="none"><ellipse cx="28" cy="23" rx="10" ry="7" transform="rotate(-33 28 23)"/><circle cx="58" cy="19" r="6"/><ellipse cx="67" cy="37" rx="9" ry="7"/><ellipse cx="38" cy="41" rx="6.2" ry="5"/></g></g>
 </symbol>
 <symbol id="star" viewBox="0 0 60 60">
 <path d="M25 7Q30-2 35 7L41 18L53 20Q64 22 55 31L47 39L49 50Q51 61 41 56L30 50L19 56Q8 61 11 50L13 39L5 31Q-3 22 7 20L19 18Z" fill="url(#go)" stroke="#af4d0c" stroke-width="3.4" stroke-linejoin="round"/>
 <path d="M11 25L23 23L29 10" stroke="#fffbc5" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
 <path d="M15 50L19 38L30 32L41 38L44 50L30 43Z" fill="#ff8a05" opacity=".5"/>
 </symbol>
 <symbol id="lamp" viewBox="0 0 100 100">
 <g stroke-linecap="round" stroke-linejoin="round" transform="rotate(14 50 50)">
 <g fill="none" stroke="#fff590" stroke-width="6"><path d="M50 5V0M17 16L12 10M82 16L88 10M91 43H97M9 43H3M83 68L88 73M17 68L11 73"/></g>
 <path d="M39 77L36 67C34 61 20 55 20 39A30 30 0 1 1 80 39C80 55 66 61 64 67L61 77Z" fill="url(#bulb)" stroke="#a4571c" stroke-width="4"/>
 <path d="M30 37Q32 23 45 20" fill="none" stroke="#fff" stroke-width="7"/>
 <path d="M45 69L39 44C28 33 32 60 50 47C68 60 72 33 61 44L55 69" fill="none" stroke="#e97706" stroke-width="4"/>
 <path d="M45 89Q50 100 55 89" stroke="#553356" stroke-width="6"/>
 <path d="M35 69Q50 73 65 69L62 85Q50 93 38 85Z" fill="url(#aqua)" stroke="#454173" stroke-width="4"/>
 <path d="M36 79L63 77" stroke="#635584" stroke-width="4"/></g>
 </symbol>
 <symbol id="mallet" viewBox="0 0 100 100">
 <g transform="rotate(34 48 47)" stroke-linejoin="round" stroke-linecap="round">
 <path d="M41 42L38 89Q48 97 58 89L55 42Z" fill="url(#amber)" stroke="#803f17" stroke-width="4"/>
 <path d="M45 49L44 80" stroke="#ffec88" stroke-width="4"/>
 <path d="M14 12Q48 6 82 12V49Q48 43 14 49Z" fill="url(#rose)" stroke="#76232a" stroke-width="4"/>
 <path d="M22 18L65 16" stroke="#ffbf90" stroke-width="5"/>
 <rect x="8" y="9" width="17" height="43" rx="7" fill="url(#amber)" stroke="#862e1e" stroke-width="4"/>
 <rect x="67" y="9" width="17" height="43" rx="7" fill="url(#amber)" stroke="#862e1e" stroke-width="4"/>
 <use href="#star" x="29" y="12" width="35" height="35"/>
 <path d="M14 18V30M73 18V30" stroke="#fff3a7" stroke-width="4"/></g>
 </symbol>
 <symbol id="mix" viewBox="0 0 100 100">
 <g stroke="#18406f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
 <path fill="url(#aqua)" d="M9 21Q34 14 49 37L61 55Q65 62 72 62V51L95 70L72 90V79Q56 80 45 63L30 42Q24 35 9 38Z"/>
 <path fill="#fff8d9" d="M9 62Q23 64 30 55L44 36Q55 18 72 21V10L95 30L72 50V38Q66 37 60 46L46 66Q35 82 9 79Z"/>
 </g></symbol>
 <symbol id="pause" viewBox="0 0 64 64"><g fill="#fffad9" stroke="#853e16" stroke-width="3.8"><rect x="12" y="9" width="15" height="46" rx="6"/><rect x="37" y="9" width="15" height="46" rx="6"/></g></symbol>
 <symbol id="sound" viewBox="0 0 64 64"><g stroke-linecap="round" stroke-linejoin="round">
 <path d="M6 25H15L30 11Q34 8 34 13V51Q34 56 30 53L15 40H6Z" stroke="#7f3912" stroke-width="4" fill="#fff8d6"/>
 <path d="M43 22Q52 32 43 42M51 14Q66 32 51 50" stroke="#80390e" stroke-width="9" fill="none"/>
 <path d="M43 22Q52 32 43 42M51 14Q66 32 51 50" stroke="#fff8d6" stroke-width="4.5" fill="none"/></g></symbol>
 <symbol id="mute" viewBox="0 0 64 64"><path d="M6 25H15L30 11Q34 8 34 13V51Q34 56 30 53L15 40H6Z" stroke="#7f3912" stroke-width="4" fill="#fff8d6"/>
 <path d="M43 23L58 41M43 41L58 23" stroke="#852b0e" stroke-width="10" stroke-linecap="round"/><path d="M43 23L58 41M43 41L58 23" stroke="#fff5ca" stroke-width="5" stroke-linecap="round"/></symbol>
 <symbol id="map" viewBox="0 0 64 64"><g stroke-width="4" stroke="#674015" stroke-linejoin="round">
 <path d="M6 16L23 9L41 16L58 9V48L41 56L23 49L6 56Z" fill="#fff7c2"/>
 <path d="M23 10V48L41 55V16Z" fill="#f8c062" stroke-width="2"/>
 <path d="M14 40Q33 27 48 42" stroke-dasharray="4 5" fill="none" stroke-linecap="round"/></g></symbol>
 <symbol id="ice" viewBox="0 0 60 60"><rect x="4" y="4" width="52" height="52" rx="11" fill="url(#aqua)" stroke="#3597c5" stroke-width="3"/><path d="M30 11V49M13 20L47 40M13 40L47 20M23 14L30 21L37 14M23 46L30 39L37 46M13 28L22 26L20 17M40 43L38 34L47 32M47 28L38 26L40 17M20 43L22 34L13 32" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none"/></symbol>
 </defs></svg>`;
document.body.insertAdjacentHTML('afterbegin',svgLib);
function icon(name,cls=''){return '<svg class="'+cls+'" viewBox="0 0 100 100" aria-hidden="true"><use href="#'+name+'" width="100" height="100"/></svg>'}
document.querySelectorAll('[data-art]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.art)));
