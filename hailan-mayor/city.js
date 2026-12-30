/*!
The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.


ISC License

Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

*/
(()=>{var $h=Object.defineProperty;var Kh=(i,e,t)=>e in i?$h(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var As=(i,e,t)=>Kh(i,typeof e!="symbol"?e+"":e,t);var pu=(i,e,t=[])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t.length&&t.forEach(r=>{let s=pu(...r);n.appendChild(s)}),n},Gl=([i,e,t])=>pu(i,e,t);var Te={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Wl=["svg",Te,[["path",{d:"m18 9-6-6-6 6"}],["path",{d:"M12 3v14"}],["path",{d:"M5 21h14"}]]];var Xl=["svg",Te,[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M6 12h.01M18 12h.01"}]]];var ql=["svg",Te,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var Yl=["svg",Te,[["path",{d:"M12 12h.01"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]]];var Zl=["svg",Te,[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"}],["path",{d:"M10 6h4"}],["path",{d:"M10 10h4"}],["path",{d:"M10 14h4"}],["path",{d:"M10 18h4"}]]];var Jl=["svg",Te,[["path",{d:"M8 6v6"}],["path",{d:"M15 6v6"}],["path",{d:"M2 12h19.6"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"}],["circle",{cx:"7",cy:"18",r:"2"}],["path",{d:"M9 18h5"}],["circle",{cx:"16",cy:"18",r:"2"}]]];var $l=["svg",Te,[["path",{d:"M12 16v5"}],["path",{d:"M16 14v7"}],["path",{d:"M20 10v11"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"}],["path",{d:"M4 18v3"}],["path",{d:"M8 14v7"}]]];var Kl=["svg",Te,[["path",{d:"M20 6 9 17l-5-5"}]]];var jl=["svg",Te,[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"m9 14 2 2 4-4"}]]];var Ql=["svg",Te,[["circle",{cx:"8",cy:"8",r:"6"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18"}],["path",{d:"M7 6h1v4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82"}]]];var ec=["svg",Te,[["path",{d:"M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"}],["path",{d:"M17 18h1"}],["path",{d:"M12 18h1"}],["path",{d:"M7 18h1"}]]];var tc=["svg",Te,[["path",{d:"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"}],["line",{x1:"4",x2:"4",y1:"22",y2:"15"}]]];var nc=["svg",Te,[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"}],["path",{d:"M22 10v6"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5"}]]];var ic=["svg",Te,[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}],["path",{d:"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"}]]];var Ea=["svg",Te,[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]]];var rc=["svg",Te,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]]];var sc=["svg",Te,[["line",{x1:"3",x2:"21",y1:"22",y2:"22"}],["line",{x1:"6",x2:"6",y1:"18",y2:"11"}],["line",{x1:"10",x2:"10",y1:"18",y2:"11"}],["line",{x1:"14",x2:"14",y1:"18",y2:"11"}],["line",{x1:"18",x2:"18",y1:"18",y2:"11"}],["polygon",{points:"12 2 20 7 4 7"}]]];var Ca=["svg",Te,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var ac=["svg",Te,[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"}],["path",{d:"M9 18h6"}],["path",{d:"M10 22h4"}]]];var oc=["svg",Te,[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}]]];var lc=["svg",Te,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var cc=["svg",Te,[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]]];var fc=["svg",Te,[["path",{d:"M5 12h14"}]]];var uc=["svg",Te,[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"}]]];var dc=["svg",Te,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];var hc=["svg",Te,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];var pc=["svg",Te,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var mc=["svg",Te,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var gc=["svg",Te,[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]]];var xc=["svg",Te,[["circle",{cx:"6",cy:"19",r:"3"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"}],["circle",{cx:"18",cy:"5",r:"3"}]]];var _c=["svg",Te,[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]]];var vc=["svg",Te,[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var yc=["svg",Te,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]]];var Mc=["svg",Te,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]]];var Sc=["svg",Te,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var bc=["svg",Te,[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"}],["path",{d:"M12 22v-3"}]]];var wc=["svg",Te,[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18"}],["path",{d:"M4 22h16"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z"}]]];var Tc=["svg",Te,[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]]];var Ra=["svg",Te,[["path",{d:"M18 21a8 8 0 0 0-16 0"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"}]]];var Ac=["svg",Te,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]];var Ec=["svg",Te,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]]];var Cc=["svg",Te,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var Ro="171";var Hu=0,cf=1,Gu=2;var sa=1,Wu=2,Qn=3,mi=0,tn=1,ei=2,vi=0,pr=1,aa=2,ff=3,uf=4,Xu=5,zi=100,qu=101,Yu=102,Zu=103,Ju=104,$u=200,Ku=201,ju=202,Qu=203,no=204,io=205,ed=206,td=207,nd=208,id=209,rd=210,sd=211,ad=212,od=213,ld=214,Po=0,Io=1,Lo=2,mr=3,Do=4,Uo=5,Fo=6,No=7,Bo=0,cd=1,fd=2,yi=0,ud=1,dd=2,hd=3,pd=4,md=5,gd=6,xd=7;var df=300,yr=301,Mr=302,Oo=303,ko=304,oa=306,Vi=1e3,ki=1001,ro=1002,dn=1003,_d=1004;var la=1005;var Kt=1006,zo=1007;var Bn=1008;var ti=1009,hf=1010,pf=1011,as=1012,Vo=1013,Xi=1014,Wn=1015,os=1016,Ho=1017,Go=1018,Sr=1020,mf=35902,gf=1021,xf=1022,pn=1023,_f=1024,vf=1025,hr=1026,gr=1027,Wo=1028,Xo=1029,yf=1030,qo=1031;var Yo=1033,ca=33776,fa=33777,ua=33778,da=33779,Zo=35840,Jo=35841,$o=35842,Ko=35843,jo=36196,Qo=37492,el=37496,tl=37808,nl=37809,il=37810,rl=37811,sl=37812,al=37813,ol=37814,ll=37815,cl=37816,fl=37817,ul=37818,dl=37819,hl=37820,pl=37821,ha=36492,ml=36494,gl=36495,Mf=36283,xl=36284,_l=36285,vl=36286;var Fs=2300,so=2301,eo=2302,Qc=2400,ef=2401,tf=2402;var vd=3200,yd=3201;var Sf=0,Md=1,Mi="",yn="srgb",xr="srgb-linear",Ns="linear",pt="srgb";var dr=7680;var nf=519,Sd=512,bd=513,wd=514,bf=515,Td=516,Ad=517,Ed=518,Cd=519,rf=35044,wf=35048;var Tf="300 es",Kn=2e3,Bs=2001,gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var to=Math.PI/180,ao=180/Math.PI;function pa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function jh(i,e){return(i%e+e)%e}function Rc(i,e,t){return(1-t)*i+t*e}function Es(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var st=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],_=r[0],m=r[3],f=r[6],M=r[1],b=r[4],y=r[7],R=r[2],T=r[5],C=r[8];return s[0]=a*_+o*M+l*R,s[3]=a*m+o*b+l*T,s[6]=a*f+o*y+l*C,s[1]=c*_+u*M+d*R,s[4]=c*m+u*b+d*T,s[7]=c*f+u*y+d*C,s[2]=h*_+p*M+g*R,s[5]=h*m+p*b+g*T,s[8]=h*f+p*y+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,p=c*s-a*l,g=t*d+n*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(r*c-u*n)*_,e[2]=(o*n-r*a)*_,e[3]=h*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new je;function Af(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){let i=Os("canvas");return i.style.display="block",i}var mu={};function br(i){i in mu||(mu[i]=!0,console.warn(i))}function Pd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Id(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ld(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var gu=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qh(){let i={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===pt&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pt&&(r.r=es(r.r),r.g=es(r.g),r.b=es(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mi?Ns:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xr]:{primaries:e,whitePoint:n,transfer:Ns,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}var ut=Qh();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vr,oo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vr===void 0&&(Vr=Os("canvas")),Vr.width=e.width,Vr.height=e.height;let n=Vr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=pi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ep=0,ks=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=pa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ic(r[a].image)):s.push(Ic(r[a]))}else s=Ic(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tp=0,hn=class i extends gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ki,r=ki,s=Kt,a=Bn,o=pn,l=ti,c=i.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=pa(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=df;hn.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(p+1)/2,R=(f+1)/2,T=(u+h)/4,C=(d+_)/4,P=(g+m)/4;return b>y&&b>R?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=T/n,s=C/n):y>R?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=T/r,s=P/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=C/s,r=P/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends gi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new hn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ks(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends lo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zs=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dn,this.minFilter=dn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],h=s[a+0],p=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==h||c!==p||u!==g){let m=1-o,f=l*h+c*p+u*g+d*_,M=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let R=Math.sqrt(b),T=Math.atan2(R,f*M);m=Math.sin(m*T)/R,o=Math.sin(o*T)/R}let y=o*M;if(l=l*m+h*y,c=c*m+p*y,u=u*m+g*y,d=d*m+_*y,m===1-o){let R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*p-c*h,e[t+1]=l*g+u*h+c*d-o*p,e[t+2]=c*g+u*p+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),d=o(s/2),h=l(n/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_u.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_u.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new K,_u=new Gn,jn=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(s,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),Ia.subVectors(this.max,Cs),Hr.subVectors(e.a,Cs),Gr.subVectors(e.b,Cs),Wr.subVectors(e.c,Cs),Di.subVectors(Gr,Hr),Ui.subVectors(Wr,Gr),lr.subVectors(Hr,Wr);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-lr.z,lr.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,lr.z,0,-lr.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-lr.y,lr.x,0];return!Dc(t,Hr,Gr,Wr,Ia)||(t=[1,0,0,0,1,0,0,0,1],!Dc(t,Hr,Gr,Wr,Ia))?!1:(La.crossVectors(Di,Ui),t=[La.x,La.y,La.z],Dc(t,Hr,Gr,Wr,Ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},li=[new K,new K,new K,new K,new K,new K,new K,new K],zn=new K,Pa=new jn,Hr=new K,Gr=new K,Wr=new K,Di=new K,Ui=new K,lr=new K,Cs=new K,Ia=new K,La=new K,cr=new K;function Dc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){cr.fromArray(i,s);let o=r.x*Math.abs(cr.x)+r.y*Math.abs(cr.y)+r.z*Math.abs(cr.z),l=e.dot(cr),c=t.dot(cr),u=n.dot(cr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var np=new jn,Rs=new K,Uc=new K,xi=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):np.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Rs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(Uc)),this.expandByPoint(Rs.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new K,Fc=new K,Da=new K,Fi=new K,Nc=new K,Ua=new K,Bc=new K,ts=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Fc.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(Fc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Da),o=Fi.dot(this.direction),l=-Fi.dot(Da),c=Fi.lengthSq(),u=Math.abs(1-a*a),d,h,p,g;if(u>0)if(d=a*l-o,h=a*o-l,g=s*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Fc).addScaledVector(Da,h),p}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),r=ci.dot(ci)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,r,s){Nc.subVectors(t,e),Ua.subVectors(n,e),Bc.crossVectors(Nc,Ua);let a=this.direction.dot(Bc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fi.subVectors(this.origin,e);let l=o*this.direction.dot(Ua.crossVectors(Fi,Ua));if(l<0)return null;let c=o*this.direction.dot(Nc.cross(Fi));if(c<0||l+c>a)return null;let u=-o*Fi.dot(Bc);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,r,s,a,o,l,c,u,d,h,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,d,h,p,g,_,m)}set(e,t,n,r,s,a,o,l,c,u,d,h,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Xr.setFromMatrixColumn(e,0).length(),s=1/Xr.setFromMatrixColumn(e,1).length(),a=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,p=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,p=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,rp)}lookAt(e,t,n){let r=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ni.crossVectors(n,_n),Ni.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ni.crossVectors(n,_n)),Ni.normalize(),Fa.crossVectors(_n,Ni),r[0]=Ni.x,r[4]=Fa.x,r[8]=_n.x,r[1]=Ni.y,r[5]=Fa.y,r[9]=_n.y,r[2]=Ni.z,r[6]=Fa.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],M=n[3],b=n[7],y=n[11],R=n[15],T=r[0],C=r[4],P=r[8],w=r[12],S=r[1],N=r[5],O=r[9],Y=r[13],$=r[2],ae=r[6],Z=r[10],pe=r[14],ie=r[3],ue=r[7],ce=r[11],be=r[15];return s[0]=a*T+o*S+l*$+c*ie,s[4]=a*C+o*N+l*ae+c*ue,s[8]=a*P+o*O+l*Z+c*ce,s[12]=a*w+o*Y+l*pe+c*be,s[1]=u*T+d*S+h*$+p*ie,s[5]=u*C+d*N+h*ae+p*ue,s[9]=u*P+d*O+h*Z+p*ce,s[13]=u*w+d*Y+h*pe+p*be,s[2]=g*T+_*S+m*$+f*ie,s[6]=g*C+_*N+m*ae+f*ue,s[10]=g*P+_*O+m*Z+f*ce,s[14]=g*w+_*Y+m*pe+f*be,s[3]=M*T+b*S+y*$+R*ie,s[7]=M*C+b*N+y*ae+R*ue,s[11]=M*P+b*O+y*Z+R*ce,s[15]=M*w+b*Y+y*pe+R*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+s*l*d-r*c*d-s*o*h+n*c*h+r*o*p-n*l*p)+_*(+t*l*p-t*c*h+s*a*h-r*a*p+r*c*u-s*l*u)+m*(+t*c*d-t*o*p-s*a*d+n*a*p+s*o*u-n*c*u)+f*(-r*o*u-t*l*d+t*o*h+r*a*d-n*a*h+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],M=d*m*c-_*h*c+_*l*p-o*m*p-d*l*f+o*h*f,b=g*h*c-u*m*c-g*l*p+a*m*p+u*l*f-a*h*f,y=u*_*c-g*d*c+g*o*p-a*_*p-u*o*f+a*d*f,R=g*d*l-u*_*l-g*o*h+a*_*h+u*o*m-a*d*m,T=t*M+n*b+r*y+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=M*C,e[1]=(_*h*s-d*m*s-_*r*p+n*m*p+d*r*f-n*h*f)*C,e[2]=(o*m*s-_*l*s+_*r*c-n*m*c-o*r*f+n*l*f)*C,e[3]=(d*l*s-o*h*s-d*r*c+n*h*c+o*r*p-n*l*p)*C,e[4]=b*C,e[5]=(u*m*s-g*h*s+g*r*p-t*m*p-u*r*f+t*h*f)*C,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*f-t*l*f)*C,e[7]=(a*h*s-u*l*s+u*r*c-t*h*c-a*r*p+t*l*p)*C,e[8]=y*C,e[9]=(g*d*s-u*_*s-g*n*p+t*_*p+u*n*f-t*d*f)*C,e[10]=(a*_*s-g*o*s+g*n*c-t*_*c-a*n*f+t*o*f)*C,e[11]=(u*o*s-a*d*s-u*n*c+t*d*c+a*n*p-t*o*p)*C,e[12]=R*C,e[13]=(u*_*r-g*d*r+g*n*h-t*_*h-u*n*m+t*d*m)*C,e[14]=(g*o*r-a*_*r-g*n*l+t*_*l+a*n*m-t*o*m)*C,e[15]=(a*d*r-u*o*r+u*n*l-t*d*l-a*n*h+t*o*h)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,p=s*u,g=s*d,_=a*u,m=a*d,f=o*d,M=l*c,b=l*u,y=l*d,R=n.x,T=n.y,C=n.z;return r[0]=(1-(_+f))*R,r[1]=(p+y)*R,r[2]=(g-b)*R,r[3]=0,r[4]=(p-y)*T,r[5]=(1-(h+f))*T,r[6]=(m+M)*T,r[7]=0,r[8]=(g+b)*C,r[9]=(m-M)*C,r[10]=(1-(h+_))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Xr.set(r[0],r[1],r[2]).length(),a=Xr.set(r[4],r[5],r[6]).length(),o=Xr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Vn.copy(this);let c=1/s,u=1/a,d=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=u,Vn.elements[5]*=u,Vn.elements[6]*=u,Vn.elements[8]*=d,Vn.elements[9]*=d,Vn.elements[10]*=d,t.setFromRotationMatrix(Vn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Kn){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r),p,g;if(o===Kn)p=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Bs)p=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Kn){let l=this.elements,c=1/(t-e),u=1/(n-r),d=1/(a-s),h=(t+e)*c,p=(n+r)*u,g,_;if(o===Kn)g=(a+s)*d,_=-2*d;else if(o===Bs)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xr=new K,Vn=new at,ip=new K(0,0,0),rp=new K(1,1,1),Ni=new K,Fa=new K,_n=new K,vu=new at,yu=new Gn,Mn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yu.setFromEuler(this),this.setFromQuaternion(yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sp=0,Mu=new K,qr=new Gn,fi=new at,Na=new K,Ps=new K,ap=new K,op=new Gn,Su=new K(1,0,0),bu=new K(0,1,0),wu=new K(0,0,1),Tu={type:"added"},lp={type:"removed"},Yr={type:"childadded",child:null},Oc={type:"childremoved",child:null},Mt=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new K,t=new Mn,n=new Gn,r=new K(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new at},normalMatrix:{value:new je}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(Su,e)}rotateY(e){return this.rotateOnAxis(bu,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return Mu.copy(e).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Su,e)}translateY(e){return this.translateOnAxis(bu,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Na.copy(e):Na.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Ps,Na,this.up):fi.lookAt(Na,Ps,this.up),this.quaternion.setFromRotationMatrix(fi),r&&(fi.extractRotation(r.matrixWorld),qr.setFromRotationMatrix(fi),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tu),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tu),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Mt.DEFAULT_UP=new K(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new K,ui=new K,kc=new K,di=new K,Zr=new K,Jr=new K,Au=new K,zc=new K,Vc=new K,Hc=new K,Gc=new At,Wc=new At,Xc=new At,hi=class i{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hn.subVectors(e,t),r.cross(Hn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Hn.subVectors(r,t),ui.subVectors(n,t),kc.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(ui),l=Hn.dot(kc),c=ui.dot(ui),u=ui.dot(kc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,g=(a*u-o*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Gc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Gc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gc,s.x),a.addScaledVector(Wc,s.y),a.addScaledVector(Xc,s.z),a}static isFrontFacing(e,t,n,r){return Hn.subVectors(n,t),ui.subVectors(e,t),Hn.cross(ui).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Hn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Zr.subVectors(r,n),Jr.subVectors(s,n),zc.subVectors(e,n);let l=Zr.dot(zc),c=Jr.dot(zc);if(l<=0&&c<=0)return t.copy(n);Vc.subVectors(e,r);let u=Zr.dot(Vc),d=Jr.dot(Vc);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Zr,a);Hc.subVectors(e,s);let p=Zr.dot(Hc),g=Jr.dot(Hc);if(g>=0&&p<=g)return t.copy(s);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Jr,o);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Au.subVectors(s,r),o=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(Au,o);let f=1/(m+_+h);return a=_*f,o=h*f,t.copy(n).addScaledVector(Zr,a).addScaledVector(Jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ut.workingColorSpace){if(e=jh(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=qc(a,s,e+1/3),this.g=qc(a,s,e),this.b=qc(a,s,e-1/3)}return ut.toWorkingColorSpace(this,r),this}setStyle(e,t=yn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){let n=Dd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return ut.fromWorkingColorSpace(Zt.copy(this),e),Math.round(rt(Zt.r*255,0,255))*65536+Math.round(rt(Zt.g*255,0,255))*256+Math.round(rt(Zt.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(Zt.copy(this),t);let n=Zt.r,r=Zt.g,s=Zt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=yn){ut.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,r=Zt.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Ba);let n=Rc(Bi.h,Ba.h,t),r=Rc(Bi.s,Ba.s,t),s=Rc(Bi.l,Ba.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Je;Je.NAMES=Dd;var cp=0,_i=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=pa(),this.name="",this.type="Material",this.blending=pr,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=io,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dr,this.stencilZFail=dr,this.stencilZPass=dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==no&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==dr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==dr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==dr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vt=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new K,Oa=new st,un=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rf,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Es(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=fn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Es(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Es(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Es(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Es(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),n=fn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),n=fn(n,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),n=fn(n,this.array),r=fn(r,this.array),s=fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rf&&(e.usage=this.usage),e}};var Vs=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hs=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},fp=0,In=new at,Yc=new Mt,$r=new K,vn=new jn,Is=new jn,kt=new K,Ut=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Af(e)?Hs:Vs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(vn.min,Is.min),vn.expandByPoint(kt),kt.addVectors(vn.max,Is.max),vn.expandByPoint(kt)):(vn.expandByPoint(Is.min),vn.expandByPoint(Is.max))}vn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)kt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(kt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)kt.fromBufferAttribute(o,c),l&&($r.fromBufferAttribute(e,c),kt.add($r)),r=Math.max(r,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new K,l[P]=new K;let c=new K,u=new K,d=new K,h=new st,p=new st,g=new st,_=new K,m=new K;function f(P,w,S){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),h.fromBufferAttribute(s,P),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,S),u.sub(c),d.sub(c),p.sub(h),g.sub(h);let N=1/(p.x*g.y-g.x*p.y);isFinite(N)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(N),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(N),o[P].add(_),o[w].add(_),o[S].add(_),l[P].add(m),l[w].add(m),l[S].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,w=M.length;P<w;++P){let S=M[P],N=S.start,O=S.count;for(let Y=N,$=N+O;Y<$;Y+=3)f(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let b=new K,y=new K,R=new K,T=new K;function C(P){R.fromBufferAttribute(r,P),T.copy(R);let w=o[P];b.copy(w),b.sub(R.multiplyScalar(R.dot(w))).normalize(),y.crossVectors(T,w);let N=y.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,N)}for(let P=0,w=M.length;P<w;++P){let S=M[P],N=S.start,O=S.count;for(let Y=N,$=N+O;Y<$;Y+=3)C(e.getX(Y+0)),C(e.getX(Y+1)),C(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let r=new K,s=new K,a=new K,o=new K,l=new K,c=new K,u=new K,d=new K;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let f=0;f<u;f++)h[g++]=c[p++]}return new un(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new at,fr=new ts,ka=new xi,Cu=new K,za=new K,Va=new K,Ha=new K,Zc=new K,Ga=new K,Ru=new K,Wa=new K,vt=class extends Mt{constructor(e=new Ut,t=new Vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ga.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(Zc.fromBufferAttribute(d,e),a?Ga.addScaledVector(Zc,u):Ga.addScaledVector(Zc.sub(t),u))}t.add(Ga)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),fr.copy(e.ray).recast(e.near),!(ka.containsPoint(fr.origin)===!1&&(fr.intersectSphere(ka,Cu)===null||fr.origin.distanceToSquared(Cu)>(e.far-e.near)**2))&&(Eu.copy(s).invert(),fr.copy(e.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,R=b;y<R;y+=3){let T=o.getX(y),C=o.getX(y+1),P=o.getX(y+2);r=Xa(this,f,e,n,c,u,d,T,C,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let M=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);r=Xa(this,a,e,n,c,u,d,M,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,R=b;y<R;y+=3){let T=y,C=y+1,P=y+2;r=Xa(this,f,e,n,c,u,d,T,C,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let M=m,b=m+1,y=m+2;r=Xa(this,a,e,n,c,u,d,M,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function up(i,e,t,n,r,s,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===mi,o),l===null)return null;Wa.copy(o),Wa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wa);return c<t.near||c>t.far?null:{distance:c,point:Wa.clone(),object:i}}function Xa(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,za),i.getVertexPosition(l,Va),i.getVertexPosition(c,Ha);let u=up(i,e,t,n,za,Va,Ha,Ru);if(u){let d=new K;hi.getBarycoord(Ru,za,Va,Ha,d),r&&(u.uv=hi.getInterpolatedAttribute(r,o,l,c,d,new st)),s&&(u.uv1=hi.getInterpolatedAttribute(s,o,l,c,d,new st)),a&&(u.normal=hi.getInterpolatedAttribute(a,o,l,c,d,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new K,materialIndex:0};hi.getNormal(za,Va,Ha,h.normal),u.face=h,u.barycoord=d}return u}var jt=class i extends Ut{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function g(_,m,f,M,b,y,R,T,C,P,w){let S=y/C,N=R/P,O=y/2,Y=R/2,$=T/2,ae=C+1,Z=P+1,pe=0,ie=0,ue=new K;for(let ce=0;ce<Z;ce++){let be=ce*N-Y;for(let fe=0;fe<ae;fe++){let Oe=fe*S-O;ue[_]=Oe*M,ue[m]=be*b,ue[f]=$,c.push(ue.x,ue.y,ue.z),ue[_]=0,ue[m]=0,ue[f]=T>0?1:-1,u.push(ue.x,ue.y,ue.z),d.push(fe/C),d.push(1-ce/P),pe+=1}}for(let ce=0;ce<P;ce++)for(let be=0;be<C;be++){let fe=h+be+ae*ce,Oe=h+be+ae*(ce+1),se=h+(be+1)+ae*(ce+1),de=h+(be+1)+ae*ce;l.push(fe,Oe,de),l.push(Oe,se,de),ie+=6}o.addGroup(p,ie,w),p+=ie,h+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=wr(i[t]);for(let r in n)e[r]=n[r]}return e}function dp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ef(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Ud={clone:wr,merge:Jt},hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gs=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new K,Pu=new st,Iu=new st,zt=class extends Gs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Iu),t.subVectors(Iu,Pu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(to*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Kr=-90,jr=1,fo=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zt(Kr,jr,e,t);r.layers=this.layers,this.add(r);let s=new zt(Kr,jr,e,t);s.layers=this.layers,this.add(s);let a=new zt(Kr,jr,e,t);a.layers=this.layers,this.add(a);let o=new zt(Kr,jr,e,t);o.layers=this.layers,this.add(o);let l=new zt(Kr,jr,e,t);l.layers=this.layers,this.add(l);let c=new zt(Kr,jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ws=class extends hn{constructor(e,t,n,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:yr,super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uo=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ws(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new jt(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:vi});s.uniforms.tEquirect.value=t;let a=new vt(r,s),o=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Kt),new fo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Xs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qs=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Hi=class extends hn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=dn,u=dn,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ys=class extends un{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new at,Lu=new at,qa=[],Du=new jn,mp=new at,Ls=new vt,Ds=new xi,Un=class extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,mp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Du.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(Du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Ds.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(n),e.ray.intersectsSphere(Ds)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Qr),Lu.multiplyMatrices(n,Qr),Ls.matrixWorld=Lu,Ls.raycast(e,qa);for(let a=0,o=qa.length;a<o;a++){let l=qa[a];l.instanceId=s,l.object=this,t.push(l)}qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hi(new Float32Array(r*this.count),r,this.count,Wo,Wn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Jc=new K,gp=new K,xp=new je,Ln=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Jc.subVectors(n,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Jc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xp.getNormalMatrix(e),r=this.coplanarPoint(Jc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new xi,Ya=new K,is=class{constructor(e=new Ln,t=new Ln,n=new Ln,r=new Ln,s=new Ln,a=new Ln){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],h=r[7],p=r[8],g=r[9],_=r[10],m=r[11],f=r[12],M=r[13],b=r[14],y=r[15];if(n[0].setComponents(l-s,h-c,m-p,y-f).normalize(),n[1].setComponents(l+s,h+c,m+p,y+f).normalize(),n[2].setComponents(l+a,h+u,m+g,y+M).normalize(),n[3].setComponents(l-a,h-u,m-g,y-M).normalize(),n[4].setComponents(l-o,h-d,m-_,y-b).normalize(),t===Kn)n[5].setComponents(l+o,h+d,m+_,y+b).normalize();else if(t===Bs)n[5].setComponents(o,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){return ur.center.set(0,0,0),ur.radius=.7071067811865476,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ya.x=r.normal.x>0?e.max.x:e.min.x,Ya.y=r.normal.y>0?e.max.y:e.min.y,Ya.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rs=class extends _i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ho=new K,po=new K,Uu=new at,Us=new ts,Za=new xi,$c=new K,Fu=new K,mo=class extends Mt{constructor(e=new Ut,t=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ho.fromBufferAttribute(t,r-1),po.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ho.distanceTo(po);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Za.radius+=s,e.ray.intersectsSphere(Za)===!1)return;Uu.copy(r).invert(),Us.copy(e.ray).applyMatrix4(Uu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){let f=u.getX(_),M=u.getX(_+1),b=Ja(this,e,Us,l,f,M);b&&t.push(b)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(p),f=Ja(this,e,Us,l,_,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){let f=Ja(this,e,Us,l,_,_+1);f&&t.push(f)}if(this.isLineLoop){let _=Ja(this,e,Us,l,g-1,p);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ja(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(ho.fromBufferAttribute(a,r),po.fromBufferAttribute(a,s),t.distanceSqToSegment(ho,po,$c,Fu)>n)return;$c.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo($c);if(!(l<e.near||l>e.far))return{distance:l,point:Fu.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Nu=new K,Bu=new K,Zs=class extends mo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Nu.fromBufferAttribute(t,r),Bu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Nu.distanceTo(Bu);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var en=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Js=class extends hn{constructor(e,t,n,r,s,a,o,l,c,u=hr){if(u!==hr&&u!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===hr&&(n=Xi),n===void 0&&u===gr&&(n=Sr),super(null,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var ss=class i extends Ut{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],p=[],g=0,_=[],m=n/2,f=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(p,2));function M(){let y=new K,R=new K,T=0,C=(t-e)/n;for(let P=0;P<=s;P++){let w=[],S=P/s,N=S*(t-e)+e;for(let O=0;O<=r;O++){let Y=O/r,$=Y*l+o,ae=Math.sin($),Z=Math.cos($);R.x=N*ae,R.y=-S*n+m,R.z=N*Z,d.push(R.x,R.y,R.z),y.set(ae,C,Z).normalize(),h.push(y.x,y.y,y.z),p.push(Y,1-S),w.push(g++)}_.push(w)}for(let P=0;P<r;P++)for(let w=0;w<s;w++){let S=_[w][P],N=_[w+1][P],O=_[w+1][P+1],Y=_[w][P+1];(e>0||w!==0)&&(u.push(S,N,Y),T+=3),(t>0||w!==s-1)&&(u.push(N,O,Y),T+=3)}c.addGroup(f,T,0),f+=T}function b(y){let R=g,T=new st,C=new K,P=0,w=y===!0?e:t,S=y===!0?1:-1;for(let O=1;O<=r;O++)d.push(0,m*S,0),h.push(0,S,0),p.push(.5,.5),g++;let N=g;for(let O=0;O<=r;O++){let $=O/r*l+o,ae=Math.cos($),Z=Math.sin($);C.x=w*Z,C.y=m*S,C.z=w*ae,d.push(C.x,C.y,C.z),h.push(0,S,0),T.x=ae*.5+.5,T.y=Z*.5*S+.5,p.push(T.x,T.y),g++}for(let O=0;O<r;O++){let Y=R+O,$=N+O;y===!0?u.push($,$+1,Y):u.push($+1,$,Y),P+=3}c.addGroup(f,P,y===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},$s=class i extends ss{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},go=class i extends Ut{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(s.slice(),3)),this.setAttribute("uv",new ot(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new K,y=new K,R=new K;for(let T=0;T<t.length;T+=3)p(t[T+0],b),p(t[T+1],y),p(t[T+2],R),l(b,y,R,M)}function l(M,b,y,R){let T=R+1,C=[];for(let P=0;P<=T;P++){C[P]=[];let w=M.clone().lerp(y,P/T),S=b.clone().lerp(y,P/T),N=T-P;for(let O=0;O<=N;O++)O===0&&P===T?C[P][O]=w:C[P][O]=w.clone().lerp(S,O/N)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){let S=Math.floor(w/2);w%2===0?(h(C[P][S+1]),h(C[P+1][S]),h(C[P][S])):(h(C[P][S+1]),h(C[P+1][S+1]),h(C[P+1][S]))}}function c(M){let b=new K;for(let y=0;y<s.length;y+=3)b.x=s[y+0],b.y=s[y+1],b.z=s[y+2],b.normalize().multiplyScalar(M),s[y+0]=b.x,s[y+1]=b.y,s[y+2]=b.z}function u(){let M=new K;for(let b=0;b<s.length;b+=3){M.x=s[b+0],M.y=s[b+1],M.z=s[b+2];let y=m(M)/2/Math.PI+.5,R=f(M)/Math.PI+.5;a.push(y,1-R)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){let b=a[M+0],y=a[M+2],R=a[M+4],T=Math.max(b,y,R),C=Math.min(b,y,R);T>.9&&C<.1&&(b<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function h(M){s.push(M.x,M.y,M.z)}function p(M,b){let y=M*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function g(){let M=new K,b=new K,y=new K,R=new K,T=new st,C=new st,P=new st;for(let w=0,S=0;w<s.length;w+=9,S+=6){M.set(s[w+0],s[w+1],s[w+2]),b.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),T.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),P.set(a[S+4],a[S+5]),R.copy(M).add(b).add(y).divideScalar(3);let N=m(R);_(T,S+0,M,N),_(C,S+2,b,N),_(P,S+4,y,N)}}function _(M,b,y,R){R<0&&M.x===1&&(a[b]=M.x-1),y.x===0&&y.z===0&&(a[b]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var $a=new K,Ka=new K,Kc=new K,ja=new hi,Ks=class extends Ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(to*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:m,c:f}=ja;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),ja.getNormal(Kc),d[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let b=(M+1)%3,y=d[M],R=d[b],T=ja[u[M]],C=ja[u[b]],P=`${y}_${R}`,w=`${R}_${y}`;w in h&&h[w]?(Kc.dot(h[w].normal)<=s&&(p.push(T.x,T.y,T.z),p.push(C.x,C.y,C.z)),h[w]=null):P in h||(h[P]={index0:c[M],index1:c[b],normal:Kc.clone()})}}for(let g in h)if(h[g]){let{index0:_,index1:m}=h[g];$a.fromBufferAttribute(o,_),Ka.fromBufferAttribute(o,m),p.push($a.x,$a.y,$a.z),p.push(Ka.x,Ka.y,Ka.z)}this.setAttribute("position",new ot(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var _r=class i extends go{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Sn=class i extends Ut{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<u;f++){let M=f*h-a;for(let b=0;b<c;b++){let y=b*d-s;g.push(y,-M,0),_.push(0,0,1),m.push(b/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let b=M+c*f,y=M+c*(f+1),R=M+1+c*(f+1),T=M+1+c*f;p.push(b,y,T),p.push(y,R,T)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var js=class i extends Ut{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new K,h=new K,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let M=[],b=f/n,y=0;f===0&&a===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let T=R/t;d.x=-e*Math.cos(r+T*s)*Math.sin(a+b*o),d.y=e*Math.cos(a+b*o),d.z=e*Math.sin(r+T*s)*Math.sin(a+b*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(T+y,1-b),M.push(c++)}u.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){let b=u[f][M+1],y=u[f][M],R=u[f+1][M],T=u[f+1][M+1];(f!==0||a>0)&&p.push(b,y,T),(f!==n-1||l<Math.PI)&&p.push(y,R,T)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fn=class extends _i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sf,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xo=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vo=class extends vr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ef:s=e,o=2*t-n;break;case tf:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ef:a=e,l=2*n-t;break;case tf:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),_=g*g,m=_*g,f=-h*m+2*h*_-h*g,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,b=(-1-p)*m+(1.5+p)*_+.5*g,y=p*m-p*_;for(let R=0;R!==o;++R)s[R]=f*a[u+R]+M*a[c+R]+b*a[l+R]+y*a[d+R];return s}},yo=class extends vr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}},Mo=class extends vr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qa(t,this.TimeBufferType),this.values=Qa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qa(e.times,Array),values:Qa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case so:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&_p(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===eo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*n,h=d-n,p=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=so;var Gi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Fs;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Nn{};So.prototype.ValueTypeName="color";var bo=class extends Nn{};bo.prototype.ValueTypeName="number";var wo=class extends vr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Gn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Qs=class extends Nn{InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Fs;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Nn{};To.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Fd=new Ao,Eo=class{constructor(e){this.manager=e!==void 0?e:Fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ta=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jc=new at,Ou=new K,ku=new K,sf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ou),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var na=class extends Gs{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},af=class extends sf{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new af}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Co=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}};var Cf="\\[\\]\\.:\\/",vp=new RegExp("["+Cf+"]","g"),Rf="[^"+Cf+"]",yp="[^"+Cf.replace("\\.","")+"]",Mp=/((?:WC+[\/:])*)/.source.replace("WC",Rf),Sp=/(WCOD+)?/.source.replace("WCOD",yp),bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rf),wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rf),Tp=new RegExp("^"+Mp+Sp+bp+wp+"$"),Ap=["material","materials","bones","map"],of=class{constructor(e,t,n){let r=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(e){let t=Tp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Ap.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=of;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ty=new Float32Array(1);var zu=new at,ra=class{constructor(e,t,n=0,r=1/0){this.ray=new ts(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zu),this}intersectObject(e,t=!0,n=[]){return lf(e,this,n,t),n.sort(Vu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)lf(e[r],this,n,t);return n.sort(Vu),n}};function Vu(i,e){return i.distance-e.distance}function lf(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)lf(s[a],e,t,!0)}}function Pf(i,e,t,n){let r=Ep(n);switch(t){case gf:return i*e;case _f:return i*e;case vf:return i*e*2;case Wo:return i*e/r.components*r.byteLength;case Xo:return i*e/r.components*r.byteLength;case yf:return i*e*2/r.components*r.byteLength;case qo:return i*e*2/r.components*r.byteLength;case xf:return i*e*3/r.components*r.byteLength;case pn:return i*e*4/r.components*r.byteLength;case Yo:return i*e*4/r.components*r.byteLength;case ca:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:case Ko:return Math.max(i,16)*Math.max(e,8)/4;case Zo:case $o:return Math.max(i,8)*Math.max(e,8)/2;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ha:case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mf:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _l:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ep(i){switch(i){case ti:case hf:return{byteLength:1,components:1};case as:case pf:case os:return{byteLength:2,components:1};case Ho:case Go:return{byteLength:2,components:4};case Xi:case Vo:case Wn:return{byteLength:4,components:1};case mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ro}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ro);function sh(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Cp(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let _=d[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,jp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Qp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,em=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,om=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,um=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ym=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Mm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Am=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Em=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Im=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Om=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Km=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,h0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,F0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,N0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,B0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,H0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,G0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Y0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,J0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Q0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ig=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ag=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,og=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:Rp,alphahash_pars_fragment:Pp,alphamap_fragment:Ip,alphamap_pars_fragment:Lp,alphatest_fragment:Dp,alphatest_pars_fragment:Up,aomap_fragment:Fp,aomap_pars_fragment:Np,batching_pars_vertex:Bp,batching_vertex:Op,begin_vertex:kp,beginnormal_vertex:zp,bsdfs:Vp,iridescence_fragment:Hp,bumpmap_pars_fragment:Gp,clipping_planes_fragment:Wp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:qp,clipping_planes_vertex:Yp,color_fragment:Zp,color_pars_fragment:Jp,color_pars_vertex:$p,color_vertex:Kp,common:jp,cube_uv_reflection_fragment:Qp,defaultnormal_vertex:em,displacementmap_pars_vertex:tm,displacementmap_vertex:nm,emissivemap_fragment:im,emissivemap_pars_fragment:rm,colorspace_fragment:sm,colorspace_pars_fragment:am,envmap_fragment:om,envmap_common_pars_fragment:lm,envmap_pars_fragment:cm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Mm,envmap_vertex:um,fog_vertex:dm,fog_pars_vertex:hm,fog_fragment:pm,fog_pars_fragment:mm,gradientmap_pars_fragment:gm,lightmap_pars_fragment:xm,lights_lambert_fragment:_m,lights_lambert_pars_fragment:vm,lights_pars_begin:ym,lights_toon_fragment:Sm,lights_toon_pars_fragment:bm,lights_phong_fragment:wm,lights_phong_pars_fragment:Tm,lights_physical_fragment:Am,lights_physical_pars_fragment:Em,lights_fragment_begin:Cm,lights_fragment_maps:Rm,lights_fragment_end:Pm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:Lm,logdepthbuf_pars_vertex:Dm,logdepthbuf_vertex:Um,map_fragment:Fm,map_pars_fragment:Nm,map_particle_fragment:Bm,map_particle_pars_fragment:Om,metalnessmap_fragment:km,metalnessmap_pars_fragment:zm,morphinstance_vertex:Vm,morphcolor_vertex:Hm,morphnormal_vertex:Gm,morphtarget_pars_vertex:Wm,morphtarget_vertex:Xm,normal_fragment_begin:qm,normal_fragment_maps:Ym,normal_pars_fragment:Zm,normal_pars_vertex:Jm,normal_vertex:$m,normalmap_pars_fragment:Km,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:Qm,clearcoat_pars_fragment:e0,iridescence_pars_fragment:t0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:r0,project_vertex:s0,dithering_fragment:a0,dithering_pars_fragment:o0,roughnessmap_fragment:l0,roughnessmap_pars_fragment:c0,shadowmap_pars_fragment:f0,shadowmap_pars_vertex:u0,shadowmap_vertex:d0,shadowmask_pars_fragment:h0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:x0,specularmap_fragment:_0,specularmap_pars_fragment:v0,tonemapping_fragment:y0,tonemapping_pars_fragment:M0,transmission_fragment:S0,transmission_pars_fragment:b0,uv_pars_fragment:w0,uv_pars_vertex:T0,uv_vertex:A0,worldpos_vertex:E0,background_vert:C0,background_frag:R0,backgroundCube_vert:P0,backgroundCube_frag:I0,cube_vert:L0,cube_frag:D0,depth_vert:U0,depth_frag:F0,distanceRGBA_vert:N0,distanceRGBA_frag:B0,equirect_vert:O0,equirect_frag:k0,linedashed_vert:z0,linedashed_frag:V0,meshbasic_vert:H0,meshbasic_frag:G0,meshlambert_vert:W0,meshlambert_frag:X0,meshmatcap_vert:q0,meshmatcap_frag:Y0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:$0,meshphong_frag:K0,meshphysical_vert:j0,meshphysical_frag:Q0,meshtoon_vert:eg,meshtoon_frag:tg,points_vert:ng,points_frag:ig,shadow_vert:rg,shadow_frag:sg,sprite_vert:ag,sprite_frag:og},Re={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},ni={basic:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Je(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Jt([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Jt([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Jt([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Je(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Jt([Re.points,Re.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Jt([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Jt([Re.common,Re.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Jt([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Jt([Re.sprite,Re.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Jt([Re.common,Re.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Jt([Re.lights,Re.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ni.physical={uniforms:Jt([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var yl={r:0,b:0,g:0},Tr=new Mn,lg=new at;function cg(i,e,t,n,r,s,a){let o=new Je(0),l=s===!0?0:1,c,u,d=null,h=0,p=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1,R=g(b);R===null?f(o,l):R&&R.isColor&&(f(R,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){let R=g(y);R&&(R.isCubeTexture||R.mapping===oa)?(u===void 0&&(u=new vt(new jt(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:wr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Tr.copy(y.backgroundRotation),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(Tr)),u.material.toneMapped=ut.getTransfer(R.colorSpace)!==pt,(d!==R||h!==R.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=R,h=R.version,p=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new vt(new Sn(2,2),new Qt({name:"BackgroundMaterial",uniforms:wr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ut.getTransfer(R.colorSpace)!==pt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||h!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=R,h=R.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,y){b.getRGB(yl,Ef(i)),n.buffers.color.setClear(yl.r,yl.g,yl.b,y,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),l=y,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:_,addToRenderList:m,dispose:M}}function fg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,a=!1;function o(S,N,O,Y,$){let ae=!1,Z=d(Y,O,N);s!==Z&&(s=Z,c(s.object)),ae=p(S,Y,O,$),ae&&g(S,Y,O,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(ae||a)&&(a=!1,y(S,N,O,Y),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function d(S,N,O){let Y=O.wireframe===!0,$=n[S.id];$===void 0&&($={},n[S.id]=$);let ae=$[N.id];ae===void 0&&(ae={},$[N.id]=ae);let Z=ae[Y];return Z===void 0&&(Z=h(l()),ae[Y]=Z),Z}function h(S){let N=[],O=[],Y=[];for(let $=0;$<t;$++)N[$]=0,O[$]=0,Y[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:Y,object:S,attributes:{},index:null}}function p(S,N,O,Y){let $=s.attributes,ae=N.attributes,Z=0,pe=O.getAttributes();for(let ie in pe)if(pe[ie].location>=0){let ce=$[ie],be=ae[ie];if(be===void 0&&(ie==="instanceMatrix"&&S.instanceMatrix&&(be=S.instanceMatrix),ie==="instanceColor"&&S.instanceColor&&(be=S.instanceColor)),ce===void 0||ce.attribute!==be||be&&ce.data!==be.data)return!0;Z++}return s.attributesNum!==Z||s.index!==Y}function g(S,N,O,Y){let $={},ae=N.attributes,Z=0,pe=O.getAttributes();for(let ie in pe)if(pe[ie].location>=0){let ce=ae[ie];ce===void 0&&(ie==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),ie==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor));let be={};be.attribute=ce,ce&&ce.data&&(be.data=ce.data),$[ie]=be,Z++}s.attributes=$,s.attributesNum=Z,s.index=Y}function _(){let S=s.newAttributes;for(let N=0,O=S.length;N<O;N++)S[N]=0}function m(S){f(S,0)}function f(S,N){let O=s.newAttributes,Y=s.enabledAttributes,$=s.attributeDivisors;O[S]=1,Y[S]===0&&(i.enableVertexAttribArray(S),Y[S]=1),$[S]!==N&&(i.vertexAttribDivisor(S,N),$[S]=N)}function M(){let S=s.newAttributes,N=s.enabledAttributes;for(let O=0,Y=N.length;O<Y;O++)N[O]!==S[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function b(S,N,O,Y,$,ae,Z){Z===!0?i.vertexAttribIPointer(S,N,O,$,ae):i.vertexAttribPointer(S,N,O,Y,$,ae)}function y(S,N,O,Y){_();let $=Y.attributes,ae=O.getAttributes(),Z=N.defaultAttributeValues;for(let pe in ae){let ie=ae[pe];if(ie.location>=0){let ue=$[pe];if(ue===void 0&&(pe==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),pe==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),ue!==void 0){let ce=ue.normalized,be=ue.itemSize,fe=e.get(ue);if(fe===void 0)continue;let Oe=fe.buffer,se=fe.type,de=fe.bytesPerElement,Ce=se===i.INT||se===i.UNSIGNED_INT||ue.gpuType===Vo;if(ue.isInterleavedBufferAttribute){let xe=ue.data,Ae=xe.stride,ke=ue.offset;if(xe.isInstancedInterleavedBuffer){for(let ze=0;ze<ie.locationSize;ze++)f(ie.location+ze,xe.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let ze=0;ze<ie.locationSize;ze++)m(ie.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let ze=0;ze<ie.locationSize;ze++)b(ie.location+ze,be/ie.locationSize,se,ce,Ae*de,(ke+be/ie.locationSize*ze)*de,Ce)}else{if(ue.isInstancedBufferAttribute){for(let xe=0;xe<ie.locationSize;xe++)f(ie.location+xe,ue.meshPerAttribute);S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let xe=0;xe<ie.locationSize;xe++)m(ie.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Oe);for(let xe=0;xe<ie.locationSize;xe++)b(ie.location+xe,be/ie.locationSize,se,ce,be*de,be/ie.locationSize*xe*de,Ce)}}else if(Z!==void 0){let ce=Z[pe];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(ie.location,ce);break;case 3:i.vertexAttrib3fv(ie.location,ce);break;case 4:i.vertexAttrib4fv(ie.location,ce);break;default:i.vertexAttrib1fv(ie.location,ce)}}}}M()}function R(){P();for(let S in n){let N=n[S];for(let O in N){let Y=N[O];for(let $ in Y)u(Y[$].object),delete Y[$];delete N[O]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let N=n[S.id];for(let O in N){let Y=N[O];for(let $ in Y)u(Y[$].object),delete Y[$];delete N[O]}delete n[S.id]}function C(S){for(let N in n){let O=n[N];if(O[S.id]===void 0)continue;let Y=O[S.id];for(let $ in Y)u(Y[$].object),delete Y[$];delete O[S.id]}}function P(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function ug(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function l(c,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*h[_];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let P=C===os&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==ti&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!P)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:R,maxSamples:T}}function hg(i){let e=this,t=null,n=0,r=!1,s=!1,a=new Ln,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||r;return r=h,n=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let M=s?0:n,b=M*4,y=f.clippingState||null;l.value=y,y=u(g,h,b,p);for(let R=0;R!==b;++R)y[R]=t[R];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,y=p;b!==_;++b,y+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function pg(i){let e=new WeakMap;function t(a,o){return o===Oo?a.mapping=yr:o===ko&&(a.mapping=Mr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Oo||o===ko)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new uo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var cs=4,Nd=[.125,.215,.35,.446,.526,.582],Cr=20,If=new na,Bd=new Je,Lf=null,Df=0,Uf=0,Ff=!1,Er=(1+Math.sqrt(5))/2,ls=1/Er,Od=[new K(-Er,ls,0),new K(Er,ls,0),new K(-ls,0,Er),new K(ls,0,Er),new K(0,Er,-ls),new K(0,Er,ls),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],bl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Lf=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lf,Df,Uf),this._renderer.xr.enabled=Ff,e.scissorTest=!1,Ml(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===yr||e.mapping===Mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lf=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:os,format:pn,colorSpace:xr,depthBuffer:!1},r=kd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mg(s)),this._blurMaterial=gg(s,e,t)}return r}_compileMaterial(e){let t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,If)}_sceneToCubeUV(e,t,n,r){let o=new zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(Bd),u.toneMapping=yi,u.autoClear=!1;let p=new Vt({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new vt(new jt,p),_=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(Bd),_=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let b=this._cubeSize;Ml(r,M*b,f>2?b:0,b,b),u.setRenderTarget(r),_&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===yr||e.mapping===Mr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new vt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Ml(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,If)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Od[(r-s-1)%Od.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new vt(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Cr-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):Cr;m>Cr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Cr}`);let f=[],M=0;for(let C=0;C<Cr;++C){let P=C/_,w=Math.exp(-P*P/2);f.push(w),C===0?M+=w:C<m&&(M+=2*w)}for(let C=0;C<f.length;C++)f[C]=f[C]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-n;let y=this._sizeLods[r],R=3*y*(r>b-cs?r-b+cs:0),T=4*(this._cubeSize-y);Ml(t,R,T,3*y,2*y),l.setRenderTarget(t),l.render(d,If)}};function mg(i){let e=[],t=[],n=[],r=i,s=i-cs+1+Nd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-cs?l=Nd[a-i+cs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,_=3,m=2,f=1,M=new Float32Array(_*g*p),b=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,P=T>2?0:-1,w=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];M.set(w,_*g*T),b.set(h,m*g*T);let S=[T,T,T,T,T,T];y.set(S,f*g*T)}let R=new Ut;R.setAttribute("position",new un(M,_)),R.setAttribute("uv",new un(b,m)),R.setAttribute("faceIndex",new un(y,f)),e.push(R),r>cs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function kd(i,e,t){let n=new Dn(i,e,t);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ml(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function gg(i,e,t){let n=new Float32Array(Cr),r=new K(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function zd(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Vd(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Xf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function xg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Oo||l===ko,u=l===yr||l===Mr;if(c||u){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new bl(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new bl(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _g(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&br("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function vg(i,e,t,n){let r={},s=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(d){let h=[],p=d.index,g=d.attributes.position,_=0;if(p!==null){let M=p.array;_=p.version;for(let b=0,y=M.length;b<y;b+=3){let R=M[b+0],T=M[b+1],C=M[b+2];h.push(R,T,T,C,C,R)}}else if(g!==void 0){let M=g.array;_=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let R=b+0,T=b+1,C=b+2;h.push(R,T,T,C,C,R)}}else return;let m=new(Af(h)?Hs:Vs)(h,1);m.version=_;let f=s.get(d);f&&e.remove(f),s.set(d,m)}function u(d){let h=s.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function yg(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,p){i.drawElements(n,p,s,h*a),t.update(p,n,1)}function c(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,h*a,g),t.update(p,n,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(h,p,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,_,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*_[M];t.update(f,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Mg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Sg(i,e,t){let n=new WeakMap,r=new At;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*R*4*d),C=new zs(T,y,R,d);C.type=Wn,C.needsUpdate=!0;let P=b*4;for(let S=0;S<d;S++){let N=m[S],O=f[S],Y=M[S],$=y*R*4*S;for(let ae=0;ae<N.count;ae++){let Z=ae*P;p===!0&&(r.fromBufferAttribute(N,ae),T[$+Z+0]=r.x,T[$+Z+1]=r.y,T[$+Z+2]=r.z,T[$+Z+3]=0),g===!0&&(r.fromBufferAttribute(O,ae),T[$+Z+4]=r.x,T[$+Z+5]=r.y,T[$+Z+6]=r.z,T[$+Z+7]=0),_===!0&&(r.fromBufferAttribute(Y,ae),T[$+Z+8]=r.x,T[$+Z+9]=r.y,T[$+Z+10]=r.z,T[$+Z+11]=Y.itemSize===4?r.w:1)}}h={count:d,texture:C,size:new st(y,R)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function bg(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return d}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var ah=new hn,Hd=new Js(1,1),oh=new zs,lh=new co,ch=new Ws,Gd=[],Wd=[],Xd=new Float32Array(16),qd=new Float32Array(9),Yd=new Float32Array(4);function us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Gd[r];if(s===void 0&&(s=new Float32Array(r),Gd[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tl(i,e){let t=Wd[e];t===void 0&&(t=new Int32Array(e),Wd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function Cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Yd.set(n),i.uniformMatrix2fv(this.addr,!1,Yd),Nt(t,n)}}function Rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;qd.set(n),i.uniformMatrix3fv(this.addr,!1,qd),Nt(t,n)}}function Pg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ft(t,n))return;Xd.set(n),i.uniformMatrix4fv(this.addr,!1,Xd),Nt(t,n)}}function Ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function kg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Hd.compareFunction=bf,s=Hd):s=ah,t.setTexture2D(e||s,r)}function zg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||lh,r)}function Vg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ch,r)}function Hg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||oh,r)}function Gg(i){switch(i){case 5126:return wg;case 35664:return Tg;case 35665:return Ag;case 35666:return Eg;case 35674:return Cg;case 35675:return Rg;case 35676:return Pg;case 5124:case 35670:return Ig;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Fg;case 36294:return Ng;case 36295:return Bg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Wg(i,e){i.uniform1fv(this.addr,e)}function Xg(i,e){let t=us(e,this.size,2);i.uniform2fv(this.addr,t)}function qg(i,e){let t=us(e,this.size,3);i.uniform3fv(this.addr,t)}function Yg(i,e){let t=us(e,this.size,4);i.uniform4fv(this.addr,t)}function Zg(i,e){let t=us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jg(i,e){let t=us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $g(i,e){let t=us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kg(i,e){i.uniform1iv(this.addr,e)}function jg(i,e){i.uniform2iv(this.addr,e)}function Qg(i,e){i.uniform3iv(this.addr,e)}function ex(i,e){i.uniform4iv(this.addr,e)}function tx(i,e){i.uniform1uiv(this.addr,e)}function nx(i,e){i.uniform2uiv(this.addr,e)}function ix(i,e){i.uniform3uiv(this.addr,e)}function rx(i,e){i.uniform4uiv(this.addr,e)}function sx(i,e,t){let n=this.cache,r=e.length,s=Tl(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ah,s[a])}function ax(i,e,t){let n=this.cache,r=e.length,s=Tl(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||lh,s[a])}function ox(i,e,t){let n=this.cache,r=e.length,s=Tl(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ch,s[a])}function lx(i,e,t){let n=this.cache,r=e.length,s=Tl(t,r);Ft(n,s)||(i.uniform1iv(this.addr,s),Nt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||oh,s[a])}function cx(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return Jg;case 35676:return $g;case 5124:case 35670:return Kg;case 35667:case 35671:return jg;case 35668:case 35672:return Qg;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}var Bf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gg(t.type)}},Of=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cx(t.type)}},kf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Nf=/(\w+)(\])?(\[|\.)?/g;function Zd(i,e){i.seq.push(e),i.map[e.id]=e}function fx(i,e,t){let n=i.name,r=n.length;for(Nf.lastIndex=0;;){let s=Nf.exec(n),a=Nf.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Zd(t,c===void 0?new Bf(o,i,e):new Of(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new kf(o),Zd(t,d)),t=d}}}var fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);fx(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Jd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ux=37297,dx=0;function hx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var $d=new je;function px(i){ut._getMatrix($d,ut.workingColorSpace,i);let e=`mat3( ${$d.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Ns:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+hx(i.getShaderSource(e),a)}else return r}function mx(i,e){let t=px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function gx(i,e){let t;switch(e){case ud:t="Linear";break;case dd:t="Reinhard";break;case hd:t="Cineon";break;case pd:t="ACESFilmic";break;case gd:t="AgX";break;case xd:t="Neutral";break;case md:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new K;function xx(){ut.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function vx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ma(i){return i!==""}function jd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zf(i){return i.replace(Mx,bx)}var Sx=new Map;function bx(i,e){let t=et[e];if(t===void 0){let n=Sx.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zf(t)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(wx,Tx)}function Tx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function th(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ax(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ex(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yr:case Mr:e="ENVMAP_TYPE_CUBE";break;case oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Mr:e="ENVMAP_MODE_REFRACTION";break}return e}function Rx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bo:e="ENVMAP_BLENDING_MULTIPLY";break;case cd:e="ENVMAP_BLENDING_MIX";break;case fd:e="ENVMAP_BLENDING_ADD";break}return e}function Px(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Ix(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ax(t),c=Ex(t),u=Cx(t),d=Rx(t),h=Px(t),p=_x(t),g=vx(s),_=r.createProgram(),m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ma).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ma).join(`
`),f.length>0&&(f+=`
`)):(m=[th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),f=[th(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?et.tonemapping_pars_fragment:"",t.toneMapping!==yi?gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,mx("linearToOutputTexel",t.outputColorSpace),xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),a=zf(a),a=jd(a,t),a=Qd(a,t),o=zf(o),o=jd(o,t),o=Qd(o,t),a=eh(a),o=eh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Tf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=M+m+a,y=M+f+o,R=Jd(r,r.VERTEX_SHADER,b),T=Jd(r,r.FRAGMENT_SHADER,y);r.attachShader(_,R),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(N){if(i.debug.checkShaderErrors){let O=r.getProgramInfoLog(_).trim(),Y=r.getShaderInfoLog(R).trim(),$=r.getShaderInfoLog(T).trim(),ae=!0,Z=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(ae=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,R,T);else{let pe=Kd(r,R,"vertex"),ie=Kd(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+pe+`
`+ie)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(Y===""||$==="")&&(Z=!1);Z&&(N.diagnostics={runnable:ae,programLog:O,vertexShader:{log:Y,prefix:m},fragmentShader:{log:$,prefix:f}})}r.deleteShader(R),r.deleteShader(T),P=new fs(r,_),w=yx(r,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,ux)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var Lx=0,Vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hf(e),t.set(e,n)),n}},Hf=class{constructor(e){this.id=Lx++,this.code=e,this.usedTimes=0}};function Dx(i,e,t,n,r,s,a){let o=new ns,l=new Vf,c=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,S,N,O,Y){let $=O.fog,ae=Y.geometry,Z=w.isMeshStandardMaterial?O.environment:null,pe=(w.isMeshStandardMaterial?t:e).get(w.envMap||Z),ie=pe&&pe.mapping===oa?pe.image.height:null,ue=g[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ce=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,be=ce!==void 0?ce.length:0,fe=0;ae.morphAttributes.position!==void 0&&(fe=1),ae.morphAttributes.normal!==void 0&&(fe=2),ae.morphAttributes.color!==void 0&&(fe=3);let Oe,se,de,Ce;if(ue){let Le=ni[ue];Oe=Le.vertexShader,se=Le.fragmentShader}else Oe=w.vertexShader,se=w.fragmentShader,l.update(w),de=l.getVertexShaderID(w),Ce=l.getFragmentShaderID(w);let xe=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),ke=Y.isInstancedMesh===!0,ze=Y.isBatchedMesh===!0,B=!!w.map,k=!!w.matcap,W=!!pe,v=!!w.aoMap,re=!!w.lightMap,oe=!!w.bumpMap,me=!!w.normalMap,te=!!w.displacementMap,X=!!w.emissiveMap,Q=!!w.metalnessMap,A=!!w.roughnessMap,x=w.anisotropy>0,L=w.clearcoat>0,G=w.dispersion>0,j=w.iridescence>0,J=w.sheen>0,he=w.transmission>0,ge=x&&!!w.anisotropyMap,Me=L&&!!w.clearcoatMap,Ge=L&&!!w.clearcoatNormalMap,ve=L&&!!w.clearcoatRoughnessMap,we=j&&!!w.iridescenceMap,Be=j&&!!w.iridescenceThicknessMap,He=J&&!!w.sheenColorMap,Pe=J&&!!w.sheenRoughnessMap,Ze=!!w.specularMap,qe=!!w.specularColorMap,dt=!!w.specularIntensityMap,V=he&&!!w.transmissionMap,F=he&&!!w.thicknessMap,I=!!w.gradientMap,U=!!w.alphaMap,D=w.alphaTest>0,z=!!w.alphaHash,le=!!w.extensions,Se=yi;w.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Se=i.toneMapping);let Ee={shaderID:ue,shaderType:w.type,shaderName:w.name,vertexShader:Oe,fragmentShader:se,defines:w.defines,customVertexShaderID:de,customFragmentShaderID:Ce,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:ze,batchingColor:ze&&Y._colorsTexture!==null,instancing:ke,instancingColor:ke&&Y.instanceColor!==null,instancingMorph:ke&&Y.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:xr,alphaToCoverage:!!w.alphaToCoverage,map:B,matcap:k,envMap:W,envMapMode:W&&pe.mapping,envMapCubeUVHeight:ie,aoMap:v,lightMap:re,bumpMap:oe,normalMap:me,displacementMap:h&&te,emissiveMap:X,normalMapObjectSpace:me&&w.normalMapType===Md,normalMapTangentSpace:me&&w.normalMapType===Sf,metalnessMap:Q,roughnessMap:A,anisotropy:x,anisotropyMap:ge,clearcoat:L,clearcoatMap:Me,clearcoatNormalMap:Ge,clearcoatRoughnessMap:ve,dispersion:G,iridescence:j,iridescenceMap:we,iridescenceThicknessMap:Be,sheen:J,sheenColorMap:He,sheenRoughnessMap:Pe,specularMap:Ze,specularColorMap:qe,specularIntensityMap:dt,transmission:he,transmissionMap:V,thicknessMap:F,gradientMap:I,opaque:w.transparent===!1&&w.blending===pr&&w.alphaToCoverage===!1,alphaMap:U,alphaTest:D,alphaHash:z,combine:w.combine,mapUv:B&&_(w.map.channel),aoMapUv:v&&_(w.aoMap.channel),lightMapUv:re&&_(w.lightMap.channel),bumpMapUv:oe&&_(w.bumpMap.channel),normalMapUv:me&&_(w.normalMap.channel),displacementMapUv:te&&_(w.displacementMap.channel),emissiveMapUv:X&&_(w.emissiveMap.channel),metalnessMapUv:Q&&_(w.metalnessMap.channel),roughnessMapUv:A&&_(w.roughnessMap.channel),anisotropyMapUv:ge&&_(w.anisotropyMap.channel),clearcoatMapUv:Me&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:He&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(w.sheenRoughnessMap.channel),specularMapUv:Ze&&_(w.specularMap.channel),specularColorMapUv:qe&&_(w.specularColorMap.channel),specularIntensityMapUv:dt&&_(w.specularIntensityMap.channel),transmissionMapUv:V&&_(w.transmissionMap.channel),thicknessMapUv:F&&_(w.thicknessMap.channel),alphaMapUv:U&&_(w.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(me||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ae.attributes.uv&&(B||U),fog:!!$,useFog:w.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ae,skinning:Y.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:fe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:B&&w.map.isVideoTexture===!0&&ut.getTransfer(w.map.colorSpace)===pt,decodeVideoTextureEmissive:X&&w.emissiveMap.isVideoTexture===!0&&ut.getTransfer(w.emissiveMap.colorSpace)===pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ei,flipSided:w.side===tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:le&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(le&&w.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function f(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let N in w.defines)S.push(N),S.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(M(S,w),b(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function M(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function b(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let S=g[w.type],N;if(S){let O=ni[S];N=Ud.clone(O.uniforms)}else N=w.uniforms;return N}function R(w,S){let N;for(let O=0,Y=u.length;O<Y;O++){let $=u[O];if($.cacheKey===S){N=$,++N.usedTimes;break}}return N===void 0&&(N=new Ix(i,S,w,s),u.push(N)),N}function T(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function C(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:P}}function Ux(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Fx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ih(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d,h,p,g,_,m){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),e++,f}function o(d,h,p,g,_,m){let f=a(d,h,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(d,h,p,g,_,m){let f=a(d,h,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(d,h){t.length>1&&t.sort(d||Fx),n.length>1&&n.sort(h||nh),r.length>1&&r.sort(h||nh)}function u(){for(let d=e,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Nx(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new ih,i.set(n,[a])):r>=s.length?(a=new ih,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new K,color:new Je};break;case"SpotLight":t={position:new K,direction:new K,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function Ox(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kx=0;function zx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vx(i){let e=new Bx,t=Ox(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let r=new K,s=new at,a=new at;function o(c){let u=0,d=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,M=0,b=0,y=0,R=0,T=0,C=0;c.sort(zx);for(let w=0,S=c.length;w<S;w++){let N=c[w],O=N.color,Y=N.intensity,$=N.distance,ae=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=O.r*Y,d+=O.g*Y,h+=O.b*Y;else if(N.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(N.sh.coefficients[Z],Y);C++}else if(N.isDirectionalLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let pe=N.shadow,ie=t.get(N);ie.shadowIntensity=pe.intensity,ie.shadowBias=pe.bias,ie.shadowNormalBias=pe.normalBias,ie.shadowRadius=pe.radius,ie.shadowMapSize=pe.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=ae,n.directionalShadowMatrix[p]=N.shadow.matrix,M++}n.directional[p]=Z,p++}else if(N.isSpotLight){let Z=e.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(O).multiplyScalar(Y),Z.distance=$,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,n.spot[_]=Z;let pe=N.shadow;if(N.map&&(n.spotLightMap[R]=N.map,R++,pe.updateMatrices(N),N.castShadow&&T++),n.spotLightMatrix[_]=pe.matrix,N.castShadow){let ie=t.get(N);ie.shadowIntensity=pe.intensity,ie.shadowBias=pe.bias,ie.shadowNormalBias=pe.normalBias,ie.shadowRadius=pe.radius,ie.shadowMapSize=pe.mapSize,n.spotShadow[_]=ie,n.spotShadowMap[_]=ae,y++}_++}else if(N.isRectAreaLight){let Z=e.get(N);Z.color.copy(O).multiplyScalar(Y),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=Z,m++}else if(N.isPointLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){let pe=N.shadow,ie=t.get(N);ie.shadowIntensity=pe.intensity,ie.shadowBias=pe.bias,ie.shadowNormalBias=pe.normalBias,ie.shadowRadius=pe.radius,ie.shadowMapSize=pe.mapSize,ie.shadowCameraNear=pe.camera.near,ie.shadowCameraFar=pe.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=ae,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=Z,g++}else if(N.isHemisphereLight){let Z=e.get(N);Z.skyColor.copy(N.color).multiplyScalar(Y),Z.groundColor.copy(N.groundColor).multiplyScalar(Y),n.hemi[f]=Z,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==M||P.numPointShadows!==b||P.numSpotShadows!==y||P.numSpotMaps!==R||P.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=M,P.numPointShadows=b,P.numSpotShadows=y,P.numSpotMaps=R,P.numLightProbes=C,n.version=kx++)}function l(c,u){let d=0,h=0,p=0,g=0,_=0,m=u.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){let b=c[f];if(b.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(b.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function rh(i){let e=new Vx(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Hx(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new rh(i),e.set(r,[o])):s>=a.length?(o=new rh(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Xx(i,e,t){let n=new is,r=new st,s=new st,a=new At,o=new xo({depthPacking:yd}),l=new _o,c={},u=t.maxTextureSize,d={[mi]:tn,[tn]:mi,[ei]:ei},h=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Gx,fragmentShader:Wx}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ut;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new vt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let f=this.type;this.render=function(T,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(vi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let Y=f!==Qn&&this.type===Qn,$=f===Qn&&this.type!==Qn;for(let ae=0,Z=T.length;ae<Z;ae++){let pe=T[ae],ie=pe.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",pe,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;r.copy(ie.mapSize);let ue=ie.getFrameExtents();if(r.multiply(ue),s.copy(ie.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ue.x),r.x=s.x*ue.x,ie.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ue.y),r.y=s.y*ue.y,ie.mapSize.y=s.y)),ie.map===null||Y===!0||$===!0){let be=this.type!==Qn?{minFilter:dn,magFilter:dn}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Dn(r.x,r.y,be),ie.map.texture.name=pe.name+".shadowMap",ie.camera.updateProjectionMatrix()}i.setRenderTarget(ie.map),i.clear();let ce=ie.getViewportCount();for(let be=0;be<ce;be++){let fe=ie.getViewport(be);a.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),O.viewport(a),ie.updateMatrices(pe,be),n=ie.getFrustum(),y(C,P,ie.camera,pe,this.type)}ie.isPointLightShadow!==!0&&this.type===Qn&&M(ie,P),ie.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,S,N)};function M(T,C){let P=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Dn(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,P,h,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,P,p,_,null)}function b(T,C,P,w){let S=null,N=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)S=N;else if(S=P.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let O=S.uuid,Y=C.uuid,$=c[O];$===void 0&&($={},c[O]=$);let ae=$[Y];ae===void 0&&(ae=S.clone(),$[Y]=ae,C.addEventListener("dispose",R)),S=ae}if(S.visible=C.visible,S.wireframe=C.wireframe,w===Qn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:d[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let O=i.properties.get(S);O.light=P}return S}function y(T,C,P,w,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Qn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let Y=e.update(T),$=T.material;if(Array.isArray($)){let ae=Y.groups;for(let Z=0,pe=ae.length;Z<pe;Z++){let ie=ae[Z],ue=$[ie.materialIndex];if(ue&&ue.visible){let ce=b(T,ue,w,S);T.onBeforeShadow(i,T,C,P,Y,ce,ie),i.renderBufferDirect(P,null,Y,ce,T,ie),T.onAfterShadow(i,T,C,P,Y,ce,ie)}}}else if($.visible){let ae=b(T,$,w,S);T.onBeforeShadow(i,T,C,P,Y,ae,null),i.renderBufferDirect(P,null,Y,ae,T,null),T.onAfterShadow(i,T,C,P,Y,ae,null)}}let O=T.children;for(let Y=0,$=O.length;Y<$;Y++)y(O[Y],C,P,w,S)}function R(T){T.target.removeEventListener("dispose",R);for(let P in c){let w=c[P],S=T.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var qx={[Po]:Io,[Lo]:Fo,[Do]:No,[mr]:Uo,[Io]:Po,[Fo]:Lo,[No]:Do,[Uo]:mr};function Yx(i,e){function t(){let V=!1,F=new At,I=null,U=new At(0,0,0,0);return{setMask:function(D){I!==D&&!V&&(i.colorMask(D,D,D,D),I=D)},setLocked:function(D){V=D},setClear:function(D,z,le,Se,Ee){Ee===!0&&(D*=Se,z*=Se,le*=Se),F.set(D,z,le,Se),U.equals(F)===!1&&(i.clearColor(D,z,le,Se),U.copy(F))},reset:function(){V=!1,I=null,U.set(-1,0,0,0)}}}function n(){let V=!1,F=!1,I=null,U=null,D=null;return{setReversed:function(z){if(F!==z){let le=e.get("EXT_clip_control");F?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT);let Se=D;D=null,this.setClear(Se)}F=z},getReversed:function(){return F},setTest:function(z){z?xe(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(z){I!==z&&!V&&(i.depthMask(z),I=z)},setFunc:function(z){if(F&&(z=qx[z]),U!==z){switch(z){case Po:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}U=z}},setLocked:function(z){V=z},setClear:function(z){D!==z&&(F&&(z=1-z),i.clearDepth(z),D=z)},reset:function(){V=!1,I=null,U=null,D=null,F=!1}}}function r(){let V=!1,F=null,I=null,U=null,D=null,z=null,le=null,Se=null,Ee=null;return{setTest:function(Le){V||(Le?xe(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(Le){F!==Le&&!V&&(i.stencilMask(Le),F=Le)},setFunc:function(Le,$e,De){(I!==Le||U!==$e||D!==De)&&(i.stencilFunc(Le,$e,De),I=Le,U=$e,D=De)},setOp:function(Le,$e,De){(z!==Le||le!==$e||Se!==De)&&(i.stencilOp(Le,$e,De),z=Le,le=$e,Se=De)},setLocked:function(Le){V=Le},setClear:function(Le){Ee!==Le&&(i.clearStencil(Le),Ee=Le)},reset:function(){V=!1,F=null,I=null,U=null,D=null,z=null,le=null,Se=null,Ee=null}}}let s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,b=null,y=null,R=null,T=null,C=new Je(0,0,0),P=0,w=!1,S=null,N=null,O=null,Y=null,$=null,ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,pe=0,ie=i.getParameter(i.VERSION);ie.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(ie)[1]),Z=pe>=1):ie.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),Z=pe>=2);let ue=null,ce={},be=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Oe=new At().fromArray(be),se=new At().fromArray(fe);function de(V,F,I,U){let D=new Uint8Array(4),z=i.createTexture();i.bindTexture(V,z),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let le=0;le<I;le++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(F,0,i.RGBA,1,1,U,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(F+le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return z}let Ce={};Ce[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(mr),oe(!1),me(cf),xe(i.CULL_FACE),v(vi);function xe(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function Ae(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function ke(V,F){return d[V]!==F?(i.bindFramebuffer(V,F),d[V]=F,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=F),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=F),!0):!1}function ze(V,F){let I=p,U=!1;if(V){I=h.get(F),I===void 0&&(I=[],h.set(F,I));let D=V.textures;if(I.length!==D.length||I[0]!==i.COLOR_ATTACHMENT0){for(let z=0,le=D.length;z<le;z++)I[z]=i.COLOR_ATTACHMENT0+z;I.length=D.length,U=!0}}else I[0]!==i.BACK&&(I[0]=i.BACK,U=!0);U&&i.drawBuffers(I)}function B(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let k={[zi]:i.FUNC_ADD,[qu]:i.FUNC_SUBTRACT,[Yu]:i.FUNC_REVERSE_SUBTRACT};k[Zu]=i.MIN,k[Ju]=i.MAX;let W={[$u]:i.ZERO,[Ku]:i.ONE,[ju]:i.SRC_COLOR,[no]:i.SRC_ALPHA,[rd]:i.SRC_ALPHA_SATURATE,[nd]:i.DST_COLOR,[ed]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[id]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[ad]:i.ONE_MINUS_CONSTANT_COLOR,[od]:i.CONSTANT_ALPHA,[ld]:i.ONE_MINUS_CONSTANT_ALPHA};function v(V,F,I,U,D,z,le,Se,Ee,Le){if(V===vi){_===!0&&(Ae(i.BLEND),_=!1);return}if(_===!1&&(xe(i.BLEND),_=!0),V!==Xu){if(V!==m||Le!==w){if((f!==zi||y!==zi)&&(i.blendEquation(i.FUNC_ADD),f=zi,y=zi),Le)switch(V){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case aa:i.blendFunc(i.ONE,i.ONE);break;case ff:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case aa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ff:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,b=null,R=null,T=null,C.set(0,0,0),P=0,m=V,w=Le}return}D=D||F,z=z||I,le=le||U,(F!==f||D!==y)&&(i.blendEquationSeparate(k[F],k[D]),f=F,y=D),(I!==M||U!==b||z!==R||le!==T)&&(i.blendFuncSeparate(W[I],W[U],W[z],W[le]),M=I,b=U,R=z,T=le),(Se.equals(C)===!1||Ee!==P)&&(i.blendColor(Se.r,Se.g,Se.b,Ee),C.copy(Se),P=Ee),m=V,w=!1}function re(V,F){V.side===ei?Ae(i.CULL_FACE):xe(i.CULL_FACE);let I=V.side===tn;F&&(I=!I),oe(I),V.blending===pr&&V.transparent===!1?v(vi):v(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);let U=V.stencilWrite;o.setTest(U),U&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),X(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function oe(V){S!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),S=V)}function me(V){V!==Hu?(xe(i.CULL_FACE),V!==N&&(V===cf?i.cullFace(i.BACK):V===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),N=V}function te(V){V!==O&&(Z&&i.lineWidth(V),O=V)}function X(V,F,I){V?(xe(i.POLYGON_OFFSET_FILL),(Y!==F||$!==I)&&(i.polygonOffset(F,I),Y=F,$=I)):Ae(i.POLYGON_OFFSET_FILL)}function Q(V){V?xe(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function A(V){V===void 0&&(V=i.TEXTURE0+ae-1),ue!==V&&(i.activeTexture(V),ue=V)}function x(V,F,I){I===void 0&&(ue===null?I=i.TEXTURE0+ae-1:I=ue);let U=ce[I];U===void 0&&(U={type:void 0,texture:void 0},ce[I]=U),(U.type!==V||U.texture!==F)&&(ue!==I&&(i.activeTexture(I),ue=I),i.bindTexture(V,F||Ce[V]),U.type=V,U.texture=F)}function L(){let V=ce[ue];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function G(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ge(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function He(V){Oe.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Oe.copy(V))}function Pe(V){se.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),se.copy(V))}function Ze(V,F){let I=c.get(F);I===void 0&&(I=new WeakMap,c.set(F,I));let U=I.get(V);U===void 0&&(U=i.getUniformBlockIndex(F,V.name),I.set(V,U))}function qe(V,F){let U=c.get(F).get(V);l.get(F)!==U&&(i.uniformBlockBinding(F,U,V.__bindingPointIndex),l.set(F,U))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ue=null,ce={},d={},h=new WeakMap,p=[],g=null,_=!1,m=null,f=null,M=null,b=null,y=null,R=null,T=null,C=new Je(0,0,0),P=0,w=!1,S=null,N=null,O=null,Y=null,$=null,Oe.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:xe,disable:Ae,bindFramebuffer:ke,drawBuffers:ze,useProgram:B,setBlending:v,setMaterial:re,setFlipSided:oe,setCullFace:me,setLineWidth:te,setPolygonOffset:X,setScissorTest:Q,activeTexture:A,bindTexture:x,unbindTexture:L,compressedTexImage2D:G,compressedTexImage3D:j,texImage2D:we,texImage3D:Be,updateUBOMapping:Ze,uniformBlockBinding:qe,texStorage2D:Ge,texStorage3D:ve,texSubImage2D:J,texSubImage3D:he,compressedTexSubImage2D:ge,compressedTexSubImage3D:Me,scissor:He,viewport:Pe,reset:dt}}function Zx(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return p?new OffscreenCanvas(A,x):Os("canvas")}function _(A,x,L){let G=1,j=Q(A);if((j.width>L||j.height>L)&&(G=L/Math.max(j.width,j.height)),G<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let J=Math.floor(G*j.width),he=Math.floor(G*j.height);d===void 0&&(d=g(J,he));let ge=x?g(J,he):d;return ge.width=J,ge.height=he,ge.getContext("2d").drawImage(A,0,0,J,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+J+"x"+he+")."),ge}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,x,L,G,j=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=x;if(x===i.RED&&(L===i.FLOAT&&(J=i.R32F),L===i.HALF_FLOAT&&(J=i.R16F),L===i.UNSIGNED_BYTE&&(J=i.R8)),x===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(J=i.R8UI),L===i.UNSIGNED_SHORT&&(J=i.R16UI),L===i.UNSIGNED_INT&&(J=i.R32UI),L===i.BYTE&&(J=i.R8I),L===i.SHORT&&(J=i.R16I),L===i.INT&&(J=i.R32I)),x===i.RG&&(L===i.FLOAT&&(J=i.RG32F),L===i.HALF_FLOAT&&(J=i.RG16F),L===i.UNSIGNED_BYTE&&(J=i.RG8)),x===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(J=i.RG8UI),L===i.UNSIGNED_SHORT&&(J=i.RG16UI),L===i.UNSIGNED_INT&&(J=i.RG32UI),L===i.BYTE&&(J=i.RG8I),L===i.SHORT&&(J=i.RG16I),L===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(J=i.RGB8UI),L===i.UNSIGNED_SHORT&&(J=i.RGB16UI),L===i.UNSIGNED_INT&&(J=i.RGB32UI),L===i.BYTE&&(J=i.RGB8I),L===i.SHORT&&(J=i.RGB16I),L===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),L===i.UNSIGNED_INT&&(J=i.RGBA32UI),L===i.BYTE&&(J=i.RGBA8I),L===i.SHORT&&(J=i.RGBA16I),L===i.INT&&(J=i.RGBA32I)),x===i.RGB&&L===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),x===i.RGBA){let he=j?Ns:ut.getTransfer(G);L===i.FLOAT&&(J=i.RGBA32F),L===i.HALF_FLOAT&&(J=i.RGBA16F),L===i.UNSIGNED_BYTE&&(J=he===pt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(A,x){let L;return A?x===null||x===Xi||x===Sr?L=i.DEPTH24_STENCIL8:x===Wn?L=i.DEPTH32F_STENCIL8:x===as&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Xi||x===Sr?L=i.DEPTH_COMPONENT24:x===Wn?L=i.DEPTH_COMPONENT32F:x===as&&(L=i.DEPTH_COMPONENT16),L}function R(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==dn&&A.minFilter!==Kt?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function T(A){let x=A.target;x.removeEventListener("dispose",T),P(x),x.isVideoTexture&&u.delete(x)}function C(A){let x=A.target;x.removeEventListener("dispose",C),S(x)}function P(A){let x=n.get(A);if(x.__webglInit===void 0)return;let L=A.source,G=h.get(L);if(G){let j=G[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(A),Object.keys(G).length===0&&h.delete(L)}n.remove(A)}function w(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let L=A.source,G=h.get(L);delete G[x.__cacheKey],a.memory.textures--}function S(A){let x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(x.__webglFramebuffer[G]))for(let j=0;j<x.__webglFramebuffer[G].length;j++)i.deleteFramebuffer(x.__webglFramebuffer[G][j]);else i.deleteFramebuffer(x.__webglFramebuffer[G]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[G])}else{if(Array.isArray(x.__webglFramebuffer))for(let G=0;G<x.__webglFramebuffer.length;G++)i.deleteFramebuffer(x.__webglFramebuffer[G]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let G=0;G<x.__webglColorRenderbuffer.length;G++)x.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[G]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let L=A.textures;for(let G=0,j=L.length;G<j;G++){let J=n.get(L[G]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(L[G])}n.remove(A)}let N=0;function O(){N=0}function Y(){let A=N;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),N+=1,A}function $(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function ae(A,x){let L=n.get(A);if(A.isVideoTexture&&te(A),A.isRenderTargetTexture===!1&&A.version>0&&L.__version!==A.version){let G=A.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(L,A,x);return}}t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+x)}function Z(A,x){let L=n.get(A);if(A.version>0&&L.__version!==A.version){se(L,A,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+x)}function pe(A,x){let L=n.get(A);if(A.version>0&&L.__version!==A.version){se(L,A,x);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+x)}function ie(A,x){let L=n.get(A);if(A.version>0&&L.__version!==A.version){de(L,A,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+x)}let ue={[Vi]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},ce={[dn]:i.NEAREST,[_d]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},be={[Sd]:i.NEVER,[Cd]:i.ALWAYS,[bd]:i.LESS,[bf]:i.LEQUAL,[wd]:i.EQUAL,[Ed]:i.GEQUAL,[Td]:i.GREATER,[Ad]:i.NOTEQUAL};function fe(A,x){if(x.type===Wn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Kt||x.magFilter===zo||x.magFilter===la||x.magFilter===Bn||x.minFilter===Kt||x.minFilter===zo||x.minFilter===la||x.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ue[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ue[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ue[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ce[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ce[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,be[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===dn||x.minFilter!==la&&x.minFilter!==Bn||x.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Oe(A,x){let L=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",T));let G=x.source,j=h.get(G);j===void 0&&(j={},h.set(G,j));let J=$(x);if(J!==A.__cacheKey){j[J]===void 0&&(j[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),j[J].usedTimes++;let he=j[A.__cacheKey];he!==void 0&&(j[A.__cacheKey].usedTimes--,he.usedTimes===0&&w(x)),A.__cacheKey=J,A.__webglTexture=j[J].texture}return L}function se(A,x,L){let G=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=i.TEXTURE_3D);let j=Oe(A,x),J=x.source;t.bindTexture(G,A.__webglTexture,i.TEXTURE0+L);let he=n.get(J);if(J.version!==he.__version||j===!0){t.activeTexture(i.TEXTURE0+L);let ge=ut.getPrimaries(ut.workingColorSpace),Me=x.colorSpace===Mi?null:ut.getPrimaries(x.colorSpace),Ge=x.colorSpace===Mi||ge===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let ve=_(x.image,!1,r.maxTextureSize);ve=X(x,ve);let we=s.convert(x.format,x.colorSpace),Be=s.convert(x.type),He=b(x.internalFormat,we,Be,x.colorSpace,x.isVideoTexture);fe(G,x);let Pe,Ze=x.mipmaps,qe=x.isVideoTexture!==!0,dt=he.__version===void 0||j===!0,V=J.dataReady,F=R(x,ve);if(x.isDepthTexture)He=y(x.format===gr,x.type),dt&&(qe?t.texStorage2D(i.TEXTURE_2D,1,He,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,He,ve.width,ve.height,0,we,Be,null));else if(x.isDataTexture)if(Ze.length>0){qe&&dt&&t.texStorage2D(i.TEXTURE_2D,F,He,Ze[0].width,Ze[0].height);for(let I=0,U=Ze.length;I<U;I++)Pe=Ze[I],qe?V&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,Pe.width,Pe.height,we,Be,Pe.data):t.texImage2D(i.TEXTURE_2D,I,He,Pe.width,Pe.height,0,we,Be,Pe.data);x.generateMipmaps=!1}else qe?(dt&&t.texStorage2D(i.TEXTURE_2D,F,He,ve.width,ve.height),V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve.width,ve.height,we,Be,ve.data)):t.texImage2D(i.TEXTURE_2D,0,He,ve.width,ve.height,0,we,Be,ve.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){qe&&dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,F,He,Ze[0].width,Ze[0].height,ve.depth);for(let I=0,U=Ze.length;I<U;I++)if(Pe=Ze[I],x.format!==pn)if(we!==null)if(qe){if(V)if(x.layerUpdates.size>0){let D=Pf(Pe.width,Pe.height,x.format,x.type);for(let z of x.layerUpdates){let le=Pe.data.subarray(z*D/Pe.data.BYTES_PER_ELEMENT,(z+1)*D/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,z,Pe.width,Pe.height,1,we,le)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,Pe.width,Pe.height,ve.depth,we,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,I,He,Pe.width,Pe.height,ve.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?V&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,I,0,0,0,Pe.width,Pe.height,ve.depth,we,Be,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,I,He,Pe.width,Pe.height,ve.depth,0,we,Be,Pe.data)}else{qe&&dt&&t.texStorage2D(i.TEXTURE_2D,F,He,Ze[0].width,Ze[0].height);for(let I=0,U=Ze.length;I<U;I++)Pe=Ze[I],x.format!==pn?we!==null?qe?V&&t.compressedTexSubImage2D(i.TEXTURE_2D,I,0,0,Pe.width,Pe.height,we,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,I,He,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?V&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,Pe.width,Pe.height,we,Be,Pe.data):t.texImage2D(i.TEXTURE_2D,I,He,Pe.width,Pe.height,0,we,Be,Pe.data)}else if(x.isDataArrayTexture)if(qe){if(dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,F,He,ve.width,ve.height,ve.depth),V)if(x.layerUpdates.size>0){let I=Pf(ve.width,ve.height,x.format,x.type);for(let U of x.layerUpdates){let D=ve.data.subarray(U*I/ve.data.BYTES_PER_ELEMENT,(U+1)*I/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,U,ve.width,ve.height,1,we,Be,D)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,we,Be,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,ve.width,ve.height,ve.depth,0,we,Be,ve.data);else if(x.isData3DTexture)qe?(dt&&t.texStorage3D(i.TEXTURE_3D,F,He,ve.width,ve.height,ve.depth),V&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,we,Be,ve.data)):t.texImage3D(i.TEXTURE_3D,0,He,ve.width,ve.height,ve.depth,0,we,Be,ve.data);else if(x.isFramebufferTexture){if(dt)if(qe)t.texStorage2D(i.TEXTURE_2D,F,He,ve.width,ve.height);else{let I=ve.width,U=ve.height;for(let D=0;D<F;D++)t.texImage2D(i.TEXTURE_2D,D,He,I,U,0,we,Be,null),I>>=1,U>>=1}}else if(Ze.length>0){if(qe&&dt){let I=Q(Ze[0]);t.texStorage2D(i.TEXTURE_2D,F,He,I.width,I.height)}for(let I=0,U=Ze.length;I<U;I++)Pe=Ze[I],qe?V&&t.texSubImage2D(i.TEXTURE_2D,I,0,0,we,Be,Pe):t.texImage2D(i.TEXTURE_2D,I,He,we,Be,Pe);x.generateMipmaps=!1}else if(qe){if(dt){let I=Q(ve);t.texStorage2D(i.TEXTURE_2D,F,He,I.width,I.height)}V&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Be,ve)}else t.texImage2D(i.TEXTURE_2D,0,He,we,Be,ve);m(x)&&f(G),he.__version=J.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function de(A,x,L){if(x.image.length!==6)return;let G=Oe(A,x),j=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+L);let J=n.get(j);if(j.version!==J.__version||G===!0){t.activeTexture(i.TEXTURE0+L);let he=ut.getPrimaries(ut.workingColorSpace),ge=x.colorSpace===Mi?null:ut.getPrimaries(x.colorSpace),Me=x.colorSpace===Mi||he===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ge=x.isCompressedTexture||x.image[0].isCompressedTexture,ve=x.image[0]&&x.image[0].isDataTexture,we=[];for(let U=0;U<6;U++)!Ge&&!ve?we[U]=_(x.image[U],!0,r.maxCubemapSize):we[U]=ve?x.image[U].image:x.image[U],we[U]=X(x,we[U]);let Be=we[0],He=s.convert(x.format,x.colorSpace),Pe=s.convert(x.type),Ze=b(x.internalFormat,He,Pe,x.colorSpace),qe=x.isVideoTexture!==!0,dt=J.__version===void 0||G===!0,V=j.dataReady,F=R(x,Be);fe(i.TEXTURE_CUBE_MAP,x);let I;if(Ge){qe&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,F,Ze,Be.width,Be.height);for(let U=0;U<6;U++){I=we[U].mipmaps;for(let D=0;D<I.length;D++){let z=I[D];x.format!==pn?He!==null?qe?V&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,D,0,0,z.width,z.height,He,z.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,D,Ze,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,D,0,0,z.width,z.height,He,Pe,z.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,D,Ze,z.width,z.height,0,He,Pe,z.data)}}}else{if(I=x.mipmaps,qe&&dt){I.length>0&&F++;let U=Q(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,F,Ze,U.width,U.height)}for(let U=0;U<6;U++)if(ve){qe?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,we[U].width,we[U].height,He,Pe,we[U].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Ze,we[U].width,we[U].height,0,He,Pe,we[U].data);for(let D=0;D<I.length;D++){let le=I[D].image[U].image;qe?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,D+1,0,0,le.width,le.height,He,Pe,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,D+1,Ze,le.width,le.height,0,He,Pe,le.data)}}else{qe?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,He,Pe,we[U]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Ze,He,Pe,we[U]);for(let D=0;D<I.length;D++){let z=I[D];qe?V&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,D+1,0,0,He,Pe,z.image[U]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+U,D+1,Ze,He,Pe,z.image[U])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),J.__version=j.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Ce(A,x,L,G,j,J){let he=s.convert(L.format,L.colorSpace),ge=s.convert(L.type),Me=b(L.internalFormat,he,ge,L.colorSpace),Ge=n.get(x),ve=n.get(L);if(ve.__renderTarget=x,!Ge.__hasExternalTextures){let we=Math.max(1,x.width>>J),Be=Math.max(1,x.height>>J);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,J,Me,we,Be,x.depth,0,he,ge,null):t.texImage2D(j,J,Me,we,Be,0,he,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,j,ve.__webglTexture,0,oe(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,j,ve.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(A,x,L){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let G=x.depthTexture,j=G&&G.isDepthTexture?G.type:null,J=y(x.stencilBuffer,j),he=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=oe(x);me(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,J,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,A)}else{let G=x.textures;for(let j=0;j<G.length;j++){let J=G[j],he=s.convert(J.format,J.colorSpace),ge=s.convert(J.type),Me=b(J.internalFormat,he,ge,J.colorSpace),Ge=oe(x);L&&me(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Me,x.width,x.height):me(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge,Me,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Me,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(x.depthTexture);G.__renderTarget=x,(!G.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),ae(x.depthTexture,0);let j=G.__webglTexture,J=oe(x);if(x.depthTexture.format===hr)me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(x.depthTexture.format===gr)me(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function ke(A){let x=n.get(A),L=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let G=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",j)};G.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=G}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");Ae(x.__webglFramebuffer,A)}else if(L){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=i.createRenderbuffer(),xe(x.__webglDepthbuffer[G],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),xe(x.__webglDepthbuffer,A,!1);else{let G=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(A,x,L){let G=n.get(A);x!==void 0&&Ce(G.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&ke(A)}function B(A){let x=A.texture,L=n.get(A),G=n.get(x);A.addEventListener("dispose",C);let j=A.textures,J=A.isWebGLCubeRenderTarget===!0,he=j.length>1;if(he||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=x.version,a.memory.textures++),J){L.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(x.mipmaps&&x.mipmaps.length>0){L.__webglFramebuffer[ge]=[];for(let Me=0;Me<x.mipmaps.length;Me++)L.__webglFramebuffer[ge][Me]=i.createFramebuffer()}else L.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){L.__webglFramebuffer=[];for(let ge=0;ge<x.mipmaps.length;ge++)L.__webglFramebuffer[ge]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(he)for(let ge=0,Me=j.length;ge<Me;ge++){let Ge=n.get(j[ge]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&me(A)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let ge=0;ge<j.length;ge++){let Me=j[ge];L.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[ge]);let Ge=s.convert(Me.format,Me.colorSpace),ve=s.convert(Me.type),we=b(Me.internalFormat,Ge,ve,Me.colorSpace,A.isXRRenderTarget===!0),Be=oe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,we,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,L.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(L.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),fe(i.TEXTURE_CUBE_MAP,x);for(let ge=0;ge<6;ge++)if(x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)Ce(L.__webglFramebuffer[ge][Me],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Me);else Ce(L.__webglFramebuffer[ge],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let ge=0,Me=j.length;ge<Me;ge++){let Ge=j[ge],ve=n.get(Ge);t.bindTexture(i.TEXTURE_2D,ve.__webglTexture),fe(i.TEXTURE_2D,Ge),Ce(L.__webglFramebuffer,A,Ge,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),m(Ge)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ge=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,G.__webglTexture),fe(ge,x),x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)Ce(L.__webglFramebuffer[Me],A,x,i.COLOR_ATTACHMENT0,ge,Me);else Ce(L.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,ge,0);m(x)&&f(ge),t.unbindTexture()}A.depthBuffer&&ke(A)}function k(A){let x=A.textures;for(let L=0,G=x.length;L<G;L++){let j=x[L];if(m(j)){let J=M(A),he=n.get(j).__webglTexture;t.bindTexture(J,he),f(J),t.unbindTexture()}}}let W=[],v=[];function re(A){if(A.samples>0){if(me(A)===!1){let x=A.textures,L=A.width,G=A.height,j=i.COLOR_BUFFER_BIT,J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(A),ge=x.length>1;if(ge)for(let Me=0;Me<x.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Me=0;Me<x.length;Me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[Me]);let Ge=n.get(x[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,L,G,0,0,L,G,j,i.NEAREST),l===!0&&(W.length=0,v.length=0,W.push(i.COLOR_ATTACHMENT0+Me),A.depthBuffer&&A.resolveDepthBuffer===!1&&(W.push(J),v.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,v)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Me=0;Me<x.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,he.__webglColorRenderbuffer[Me]);let Ge=n.get(x[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function oe(A){return Math.min(r.maxSamples,A.samples)}function me(A){let x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function te(A){let x=a.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function X(A,x){let L=A.colorSpace,G=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||L!==xr&&L!==Mi&&(ut.getTransfer(L)===pt?(G!==pn||j!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),x}function Q(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=O,this.setTexture2D=ae,this.setTexture2DArray=Z,this.setTexture3D=pe,this.setTextureCube=ie,this.rebindTextures=ze,this.setupRenderTarget=B,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=me}function Jx(i,e){function t(n,r=Mi){let s,a=ut.getTransfer(r);if(n===ti)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hf)return i.BYTE;if(n===pf)return i.SHORT;if(n===as)return i.UNSIGNED_SHORT;if(n===Vo)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===gf)return i.ALPHA;if(n===xf)return i.RGB;if(n===pn)return i.RGBA;if(n===_f)return i.LUMINANCE;if(n===vf)return i.LUMINANCE_ALPHA;if(n===hr)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===yf)return i.RG;if(n===qo)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===ca||n===fa||n===ua||n===da)if(a===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ca)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ca)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===Jo||n===$o||n===Ko)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Zo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Qo||n===el)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===jo||n===Qo)return a===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===el)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl||n===fl||n===ul||n===dl||n===hl||n===pl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===tl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===ml||n===gl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ha)return a===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mf||n===xl||n===_l||n===vl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ha)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $x={type:"move"},ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($x)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new hn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:Kx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wf=class extends gi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null,_=new Gf,m=t.getContextAttributes(),f=null,M=null,b=[],y=[],R=new st,T=null,C=new zt;C.viewport=new At;let P=new zt;P.viewport=new At;let w=[C,P],S=new Co,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let de=b[se];return de===void 0&&(de=new ga,b[se]=de),de.getTargetRaySpace()},this.getControllerGrip=function(se){let de=b[se];return de===void 0&&(de=new ga,b[se]=de),de.getGripSpace()},this.getHand=function(se){let de=b[se];return de===void 0&&(de=new ga,b[se]=de),de.getHandSpace()};function Y(se){let de=y.indexOf(se.inputSource);if(de===-1)return;let Ce=b[de];Ce!==void 0&&(Ce.update(se.inputSource,se.frame,c||a),Ce.dispatchEvent({type:se.type,data:se.inputSource}))}function $(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",ae);for(let se=0;se<b.length;se++){let de=y[se];de!==null&&(y[se]=null,b[se].disconnect(de))}N=null,O=null,_.reset(),e.setRenderTarget(f),p=null,h=null,d=null,r=null,M=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){s=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(se){if(r=se,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",$),r.addEventListener("inputsourceschange",ae),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0){let de={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Dn(p.framebufferWidth,p.framebufferHeight,{format:pn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let de=null,Ce=null,xe=null;m.depth&&(xe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?gr:hr,Ce=m.stencil?Sr:Xi);let Ae={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};d=new XRWebGLBinding(r,t),h=d.createProjectionLayer(Ae),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Dn(h.textureWidth,h.textureHeight,{format:pn,type:ti,depthTexture:new Js(h.textureWidth,h.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Oe.setContext(r),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(se){for(let de=0;de<se.removed.length;de++){let Ce=se.removed[de],xe=y.indexOf(Ce);xe>=0&&(y[xe]=null,b[xe].disconnect(Ce))}for(let de=0;de<se.added.length;de++){let Ce=se.added[de],xe=y.indexOf(Ce);if(xe===-1){for(let ke=0;ke<b.length;ke++)if(ke>=y.length){y.push(Ce),xe=ke;break}else if(y[ke]===null){y[ke]=Ce,xe=ke;break}if(xe===-1)break}let Ae=b[xe];Ae&&Ae.connect(Ce)}}let Z=new K,pe=new K;function ie(se,de,Ce){Z.setFromMatrixPosition(de.matrixWorld),pe.setFromMatrixPosition(Ce.matrixWorld);let xe=Z.distanceTo(pe),Ae=de.projectionMatrix.elements,ke=Ce.projectionMatrix.elements,ze=Ae[14]/(Ae[10]-1),B=Ae[14]/(Ae[10]+1),k=(Ae[9]+1)/Ae[5],W=(Ae[9]-1)/Ae[5],v=(Ae[8]-1)/Ae[0],re=(ke[8]+1)/ke[0],oe=ze*v,me=ze*re,te=xe/(-v+re),X=te*-v;if(de.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(X),se.translateZ(te),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Ae[10]===-1)se.projectionMatrix.copy(de.projectionMatrix),se.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let Q=ze+te,A=B+te,x=oe-X,L=me+(xe-X),G=k*B/A*Q,j=W*B/A*Q;se.projectionMatrix.makePerspective(x,L,G,j,Q,A),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function ue(se,de){de===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(de.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(r===null)return;let de=se.near,Ce=se.far;_.texture!==null&&(_.depthNear>0&&(de=_.depthNear),_.depthFar>0&&(Ce=_.depthFar)),S.near=P.near=C.near=de,S.far=P.far=C.far=Ce,(N!==S.near||O!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),N=S.near,O=S.far),C.layers.mask=se.layers.mask|2,P.layers.mask=se.layers.mask|4,S.layers.mask=C.layers.mask|P.layers.mask;let xe=se.parent,Ae=S.cameras;ue(S,xe);for(let ke=0;ke<Ae.length;ke++)ue(Ae[ke],xe);Ae.length===2?ie(S,C,P):S.projectionMatrix.copy(C.projectionMatrix),ce(se,S,xe)};function ce(se,de,Ce){Ce===null?se.matrix.copy(de.matrixWorld):(se.matrix.copy(Ce.matrixWorld),se.matrix.invert(),se.matrix.multiply(de.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(de.projectionMatrix),se.projectionMatrixInverse.copy(de.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=ao*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(se){l=se,h!==null&&(h.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let be=null;function fe(se,de){if(u=de.getViewerPose(c||a),g=de,u!==null){let Ce=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let xe=!1;Ce.length!==S.cameras.length&&(S.cameras.length=0,xe=!0);for(let ke=0;ke<Ce.length;ke++){let ze=Ce[ke],B=null;if(p!==null)B=p.getViewport(ze);else{let W=d.getViewSubImage(h,ze);B=W.viewport,ke===0&&(e.setRenderTargetTextures(M,W.colorTexture,h.ignoreDepthValues?void 0:W.depthStencilTexture),e.setRenderTarget(M))}let k=w[ke];k===void 0&&(k=new zt,k.layers.enable(ke),k.viewport=new At,w[ke]=k),k.matrix.fromArray(ze.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(ze.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(B.x,B.y,B.width,B.height),ke===0&&(S.matrix.copy(k.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),xe===!0&&S.cameras.push(k)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let ke=d.getDepthInformation(Ce[0]);ke&&ke.isValid&&ke.texture&&_.init(e,ke,r.renderState)}}for(let Ce=0;Ce<b.length;Ce++){let xe=y[Ce],Ae=b[Ce];xe!==null&&Ae!==void 0&&Ae.update(xe,de,c||a)}be&&be(se,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}let Oe=new sh;Oe.setAnimationLoop(fe),this.setAnimationLoop=function(se){be=se},this.dispose=function(){}}},Ar=new Mn,Qx=new at;function e1(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Ef(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,M,b,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),_(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===tn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===tn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=e.get(f),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,Ar.copy(y),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),m.envMapRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(Ar)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function t1(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let y=b.program;n.uniformBlockBinding(M,y)}function c(M,b){let y=r[M.id];y===void 0&&(g(M),y=u(M),r[M.id]=y,M.addEventListener("dispose",m));let R=b.program;n.updateUBOMapping(M,R);let T=e.render.frame;s[M.id]!==T&&(h(M),s[M.id]=T)}function u(M){let b=d();M.__bindingPointIndex=b;let y=i.createBuffer(),R=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let b=r[M.id],y=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,C=y.length;T<C;T++){let P=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,S=P.length;w<S;w++){let N=P[w];if(p(N,T,w,R)===!0){let O=N.__offset,Y=Array.isArray(N.value)?N.value:[N.value],$=0;for(let ae=0;ae<Y.length;ae++){let Z=Y[ae],pe=_(Z);typeof Z=="number"||typeof Z=="boolean"?(N.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,O+$,N.__data)):Z.isMatrix3?(N.__data[0]=Z.elements[0],N.__data[1]=Z.elements[1],N.__data[2]=Z.elements[2],N.__data[3]=0,N.__data[4]=Z.elements[3],N.__data[5]=Z.elements[4],N.__data[6]=Z.elements[5],N.__data[7]=0,N.__data[8]=Z.elements[6],N.__data[9]=Z.elements[7],N.__data[10]=Z.elements[8],N.__data[11]=0):(Z.toArray(N.__data,$),$+=pe.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,b,y,R){let T=M.value,C=b+"_"+y;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{let P=R[C];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return R[C]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(M){let b=M.uniforms,y=0,R=16;for(let C=0,P=b.length;C<P;C++){let w=Array.isArray(b[C])?b[C]:[b[C]];for(let S=0,N=w.length;S<N;S++){let O=w[S],Y=Array.isArray(O.value)?O.value:[O.value];for(let $=0,ae=Y.length;$<ae;$++){let Z=Y[$],pe=_(Z),ie=y%R,ue=ie%pe.boundary,ce=ie+ue;y+=ue,ce!==0&&R-ce<pe.storage&&(y+=R-ce),O.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=pe.storage}}}let T=y%R;return T>0&&(y+=R-T),M.__size=y,M.__cache={},this}function _(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function f(){for(let M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}var wl=class{constructor(e={}){let{canvas:t=Rd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yn,this.toneMapping=yi,this.toneMappingExposure=1;let y=this,R=!1,T=0,C=0,P=null,w=-1,S=null,N=new At,O=new At,Y=null,$=new Je(0),ae=0,Z=t.width,pe=t.height,ie=1,ue=null,ce=null,be=new At(0,0,Z,pe),fe=new At(0,0,Z,pe),Oe=!1,se=new is,de=!1,Ce=!1,xe=new at,Ae=new at,ke=new K,ze=new At,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},k=!1;function W(){return P===null?ie:1}let v=n;function re(E,H){return t.getContext(E,H)}try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ro}`),t.addEventListener("webglcontextlost",U,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",z,!1),v===null){let H="webgl2";if(v=re(H,E),v===null)throw re(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let oe,me,te,X,Q,A,x,L,G,j,J,he,ge,Me,Ge,ve,we,Be,He,Pe,Ze,qe,dt,V;function F(){oe=new _g(v),oe.init(),qe=new Jx(v,oe),me=new dg(v,oe,e,qe),te=new Yx(v,oe),me.reverseDepthBuffer&&h&&te.buffers.depth.setReversed(!0),X=new Mg(v),Q=new Ux,A=new Zx(v,oe,te,Q,me,qe,X),x=new pg(y),L=new xg(y),G=new Cp(v),dt=new fg(v,G),j=new vg(v,G,X,dt),J=new bg(v,j,G,X),He=new Sg(v,me,A),ve=new hg(Q),he=new Dx(y,x,L,oe,me,dt,ve),ge=new e1(y,Q),Me=new Nx,Ge=new Hx(oe),Be=new cg(y,x,L,te,J,p,l),we=new Xx(y,J,me),V=new t1(v,X,me,te),Pe=new ug(v,oe,X),Ze=new yg(v,oe,X),X.programs=he.programs,y.capabilities=me,y.extensions=oe,y.properties=Q,y.renderLists=Me,y.shadowMap=we,y.state=te,y.info=X}F();let I=new Wf(y,v);this.xr=I,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let E=oe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=oe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(E){E!==void 0&&(ie=E,this.setSize(Z,pe,!1))},this.getSize=function(E){return E.set(Z,pe)},this.setSize=function(E,H,ee=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=E,pe=H,t.width=Math.floor(E*ie),t.height=Math.floor(H*ie),ee===!0&&(t.style.width=E+"px",t.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(Z*ie,pe*ie).floor()},this.setDrawingBufferSize=function(E,H,ee){Z=E,pe=H,ie=ee,t.width=Math.floor(E*ee),t.height=Math.floor(H*ee),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(be)},this.setViewport=function(E,H,ee,ne){E.isVector4?be.set(E.x,E.y,E.z,E.w):be.set(E,H,ee,ne),te.viewport(N.copy(be).multiplyScalar(ie).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,H,ee,ne){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,H,ee,ne),te.scissor(O.copy(fe).multiplyScalar(ie).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(E){te.setScissorTest(Oe=E)},this.setOpaqueSort=function(E){ue=E},this.setTransparentSort=function(E){ce=E},this.getClearColor=function(E){return E.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(E=!0,H=!0,ee=!0){let ne=0;if(E){let q=!1;if(P!==null){let ye=P.texture.format;q=ye===Yo||ye===qo||ye===Xo}if(q){let ye=P.texture.type,Ie=ye===ti||ye===Xi||ye===as||ye===Sr||ye===Ho||ye===Go,Ue=Be.getClearColor(),Ne=Be.getClearAlpha(),Ye=Ue.r,We=Ue.g,Ve=Ue.b;Ie?(g[0]=Ye,g[1]=We,g[2]=Ve,g[3]=Ne,v.clearBufferuiv(v.COLOR,0,g)):(_[0]=Ye,_[1]=We,_[2]=Ve,_[3]=Ne,v.clearBufferiv(v.COLOR,0,_))}else ne|=v.COLOR_BUFFER_BIT}H&&(ne|=v.DEPTH_BUFFER_BIT),ee&&(ne|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",U,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",z,!1),Be.dispose(),Me.dispose(),Ge.dispose(),Q.dispose(),x.dispose(),L.dispose(),J.dispose(),dt.dispose(),V.dispose(),he.dispose(),I.dispose(),I.removeEventListener("sessionstart",Ke),I.removeEventListener("sessionend",ct),Rt.stop()};function U(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=X.autoReset,H=we.enabled,ee=we.autoUpdate,ne=we.needsUpdate,q=we.type;F(),X.autoReset=E,we.enabled=H,we.autoUpdate=ee,we.needsUpdate=ne,we.type=q}function z(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function le(E){let H=E.target;H.removeEventListener("dispose",le),Se(H)}function Se(E){Ee(E),Q.remove(E)}function Ee(E){let H=Q.get(E).programs;H!==void 0&&(H.forEach(function(ee){he.releaseProgram(ee)}),E.isShaderMaterial&&he.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,ee,ne,q,ye){H===null&&(H=B);let Ie=q.isMesh&&q.matrixWorld.determinant()<0,Ue=Cn(E,H,ee,ne,q);te.setMaterial(ne,Ie);let Ne=ee.index,Ye=1;if(ne.wireframe===!0){if(Ne=j.getWireframeAttribute(ee),Ne===void 0)return;Ye=2}let We=ee.drawRange,Ve=ee.attributes.position,Qe=We.start*Ye,lt=(We.start+We.count)*Ye;ye!==null&&(Qe=Math.max(Qe,ye.start*Ye),lt=Math.min(lt,(ye.start+ye.count)*Ye)),Ne!==null?(Qe=Math.max(Qe,0),lt=Math.min(lt,Ne.count)):Ve!=null&&(Qe=Math.max(Qe,0),lt=Math.min(lt,Ve.count));let wt=lt-Qe;if(wt<0||wt===1/0)return;dt.setup(q,ne,Ue,ee,Ne);let xt,it=Pe;if(Ne!==null&&(xt=G.get(Ne),it=Ze,it.setIndex(xt)),q.isMesh)ne.wireframe===!0?(te.setLineWidth(ne.wireframeLinewidth*W()),it.setMode(v.LINES)):it.setMode(v.TRIANGLES);else if(q.isLine){let Xe=ne.linewidth;Xe===void 0&&(Xe=1),te.setLineWidth(Xe*W()),q.isLineSegments?it.setMode(v.LINES):q.isLineLoop?it.setMode(v.LINE_LOOP):it.setMode(v.LINE_STRIP)}else q.isPoints?it.setMode(v.POINTS):q.isSprite&&it.setMode(v.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)it.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))it.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Xe=q._multiDrawStarts,Tt=q._multiDrawCounts,ft=q._multiDrawCount,ln=Ne?G.get(Ne).bytesPerElement:1,zr=Q.get(ne).currentProgram.getUniforms();for(let xn=0;xn<ft;xn++)zr.setValue(v,"_gl_DrawID",xn),it.render(Xe[xn]/ln,Tt[xn])}else if(q.isInstancedMesh)it.renderInstances(Qe,wt,q.count);else if(ee.isInstancedBufferGeometry){let Xe=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Tt=Math.min(ee.instanceCount,Xe);it.renderInstances(Qe,wt,Tt)}else it.render(Qe,wt)};function Le(E,H,ee){E.transparent===!0&&E.side===ei&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,on(E,H,ee),E.side=mi,E.needsUpdate=!0,on(E,H,ee),E.side=ei):on(E,H,ee)}this.compile=function(E,H,ee=null){ee===null&&(ee=E),f=Ge.get(ee),f.init(H),b.push(f),ee.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),E!==ee&&E.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights();let ne=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ye=q.material;if(ye)if(Array.isArray(ye))for(let Ie=0;Ie<ye.length;Ie++){let Ue=ye[Ie];Le(Ue,ee,q),ne.add(Ue)}else Le(ye,ee,q),ne.add(ye)}),b.pop(),f=null,ne},this.compileAsync=function(E,H,ee=null){let ne=this.compile(E,H,ee);return new Promise(q=>{function ye(){if(ne.forEach(function(Ie){Q.get(Ie).currentProgram.isReady()&&ne.delete(Ie)}),ne.size===0){q(E);return}setTimeout(ye,10)}oe.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let $e=null;function De(E){$e&&$e(E)}function Ke(){Rt.stop()}function ct(){Rt.start()}let Rt=new sh;Rt.setAnimationLoop(De),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(E){$e=E,I.setAnimationLoop(E),E===null?Rt.stop():Rt.start()},I.addEventListener("sessionstart",Ke),I.addEventListener("sessionend",ct),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(I.cameraAutoUpdate===!0&&I.updateCamera(H),H=I.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,H,P),f=Ge.get(E,b.length),f.init(H),b.push(f),Ae.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),se.setFromProjectionMatrix(Ae),Ce=this.localClippingEnabled,de=ve.init(this.clippingPlanes,Ce),m=Me.get(E,M.length),m.init(),M.push(m),I.enabled===!0&&I.isPresenting===!0){let ye=y.xr.getDepthSensingMesh();ye!==null&&En(ye,H,-1/0,y.sortObjects)}En(E,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ue,ce),k=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,k&&Be.addToRenderList(m,E),this.info.render.frame++,de===!0&&ve.beginShadows();let ee=f.state.shadowsArray;we.render(ee,E,H),de===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,q=m.transmissive;if(f.setupLights(),H.isArrayCamera){let ye=H.cameras;if(q.length>0)for(let Ie=0,Ue=ye.length;Ie<Ue;Ie++){let Ne=ye[Ie];gn(ne,q,E,Ne)}k&&Be.render(E);for(let Ie=0,Ue=ye.length;Ie<Ue;Ie++){let Ne=ye[Ie];an(m,E,Ne,Ne.viewport)}}else q.length>0&&gn(ne,q,E,H),k&&Be.render(E),an(m,E,H);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,H),dt.resetDefaultState(),w=-1,S=null,b.pop(),b.length>0?(f=b[b.length-1],de===!0&&ve.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function En(E,H,ee,ne){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)ee=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||se.intersectsSprite(E)){ne&&ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ae);let Ie=J.update(E),Ue=E.material;Ue.visible&&m.push(E,Ie,Ue,ee,ze.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||se.intersectsObject(E))){let Ie=J.update(E),Ue=E.material;if(ne&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ze.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ze.copy(Ie.boundingSphere.center)),ze.applyMatrix4(E.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ue)){let Ne=Ie.groups;for(let Ye=0,We=Ne.length;Ye<We;Ye++){let Ve=Ne[Ye],Qe=Ue[Ve.materialIndex];Qe&&Qe.visible&&m.push(E,Ie,Qe,ee,ze.z,Ve)}}else Ue.visible&&m.push(E,Ie,Ue,ee,ze.z,null)}}let ye=E.children;for(let Ie=0,Ue=ye.length;Ie<Ue;Ie++)En(ye[Ie],H,ee,ne)}function an(E,H,ee,ne){let q=E.opaque,ye=E.transmissive,Ie=E.transparent;f.setupLightsView(ee),de===!0&&ve.setGlobalState(y.clippingPlanes,ee),ne&&te.viewport(N.copy(ne)),q.length>0&&oi(q,H,ee),ye.length>0&&oi(ye,H,ee),Ie.length>0&&oi(Ie,H,ee),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function gn(E,H,ee,ne){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ne.id]===void 0&&(f.state.transmissionRenderTarget[ne.id]=new Dn(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?os:ti,minFilter:Bn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let ye=f.state.transmissionRenderTarget[ne.id],Ie=ne.viewport||N;ye.setSize(Ie.z,Ie.w);let Ue=y.getRenderTarget();y.setRenderTarget(ye),y.getClearColor($),ae=y.getClearAlpha(),ae<1&&y.setClearColor(16777215,.5),y.clear(),k&&Be.render(ee);let Ne=y.toneMapping;y.toneMapping=yi;let Ye=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),f.setupLightsView(ne),de===!0&&ve.setGlobalState(y.clippingPlanes,ne),oi(E,ee,ne),A.updateMultisampleRenderTarget(ye),A.updateRenderTargetMipmap(ye),oe.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Ve=0,Qe=H.length;Ve<Qe;Ve++){let lt=H[Ve],wt=lt.object,xt=lt.geometry,it=lt.material,Xe=lt.group;if(it.side===ei&&wt.layers.test(ne.layers)){let Tt=it.side;it.side=tn,it.needsUpdate=!0,$n(wt,ee,ne,xt,it,Xe),it.side=Tt,it.needsUpdate=!0,We=!0}}We===!0&&(A.updateMultisampleRenderTarget(ye),A.updateRenderTargetMipmap(ye))}y.setRenderTarget(Ue),y.setClearColor($,ae),Ye!==void 0&&(ne.viewport=Ye),y.toneMapping=Ne}function oi(E,H,ee){let ne=H.isScene===!0?H.overrideMaterial:null;for(let q=0,ye=E.length;q<ye;q++){let Ie=E[q],Ue=Ie.object,Ne=Ie.geometry,Ye=ne===null?Ie.material:ne,We=Ie.group;Ue.layers.test(ee.layers)&&$n(Ue,H,ee,Ne,Ye,We)}}function $n(E,H,ee,ne,q,ye){E.onBeforeRender(y,H,ee,ne,q,ye),E.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(y,H,ee,ne,E,ye),q.transparent===!0&&q.side===ei&&q.forceSinglePass===!1?(q.side=tn,q.needsUpdate=!0,y.renderBufferDirect(ee,H,ne,q,E,ye),q.side=mi,q.needsUpdate=!0,y.renderBufferDirect(ee,H,ne,q,E,ye),q.side=ei):y.renderBufferDirect(ee,H,ne,q,E,ye),E.onAfterRender(y,H,ee,ne,q,ye)}function on(E,H,ee){H.isScene!==!0&&(H=B);let ne=Q.get(E),q=f.state.lights,ye=f.state.shadowsArray,Ie=q.state.version,Ue=he.getParameters(E,q.state,ye,H,ee),Ne=he.getProgramCacheKey(Ue),Ye=ne.programs;ne.environment=E.isMeshStandardMaterial?H.environment:null,ne.fog=H.fog,ne.envMap=(E.isMeshStandardMaterial?L:x).get(E.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Ye===void 0&&(E.addEventListener("dispose",le),Ye=new Map,ne.programs=Ye);let We=Ye.get(Ne);if(We!==void 0){if(ne.currentProgram===We&&ne.lightsStateVersion===Ie)return Wt(E,Ue),We}else Ue.uniforms=he.getUniforms(E),E.onBeforeCompile(Ue,y),We=he.acquireProgram(Ue,Ne),Ye.set(Ne,We),ne.uniforms=Ue.uniforms;let Ve=ne.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ve.uniform),Wt(E,Ue),ne.needsLights=Vl(E),ne.lightsStateVersion=Ie,ne.needsLights&&(Ve.ambientLightColor.value=q.state.ambient,Ve.lightProbe.value=q.state.probe,Ve.directionalLights.value=q.state.directional,Ve.directionalLightShadows.value=q.state.directionalShadow,Ve.spotLights.value=q.state.spot,Ve.spotLightShadows.value=q.state.spotShadow,Ve.rectAreaLights.value=q.state.rectArea,Ve.ltc_1.value=q.state.rectAreaLTC1,Ve.ltc_2.value=q.state.rectAreaLTC2,Ve.pointLights.value=q.state.point,Ve.pointLightShadows.value=q.state.pointShadow,Ve.hemisphereLights.value=q.state.hemi,Ve.directionalShadowMap.value=q.state.directionalShadowMap,Ve.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ve.spotShadowMap.value=q.state.spotShadowMap,Ve.spotLightMatrix.value=q.state.spotLightMatrix,Ve.spotLightMap.value=q.state.spotLightMap,Ve.pointShadowMap.value=q.state.pointShadowMap,Ve.pointShadowMatrix.value=q.state.pointShadowMatrix),ne.currentProgram=We,ne.uniformsList=null,We}function Pt(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=fs.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Wt(E,H){let ee=Q.get(E);ee.outputColorSpace=H.outputColorSpace,ee.batching=H.batching,ee.batchingColor=H.batchingColor,ee.instancing=H.instancing,ee.instancingColor=H.instancingColor,ee.instancingMorph=H.instancingMorph,ee.skinning=H.skinning,ee.morphTargets=H.morphTargets,ee.morphNormals=H.morphNormals,ee.morphColors=H.morphColors,ee.morphTargetsCount=H.morphTargetsCount,ee.numClippingPlanes=H.numClippingPlanes,ee.numIntersection=H.numClipIntersection,ee.vertexAlphas=H.vertexAlphas,ee.vertexTangents=H.vertexTangents,ee.toneMapping=H.toneMapping}function Cn(E,H,ee,ne,q){H.isScene!==!0&&(H=B),A.resetTextureUnits();let ye=H.fog,Ie=ne.isMeshStandardMaterial?H.environment:null,Ue=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xr,Ne=(ne.isMeshStandardMaterial?L:x).get(ne.envMap||Ie),Ye=ne.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,We=!!ee.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ve=!!ee.morphAttributes.position,Qe=!!ee.morphAttributes.normal,lt=!!ee.morphAttributes.color,wt=yi;ne.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(wt=y.toneMapping);let xt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,it=xt!==void 0?xt.length:0,Xe=Q.get(ne),Tt=f.state.lights;if(de===!0&&(Ce===!0||E!==S)){let $t=E===S&&ne.id===w;ve.setState(ne,E,$t)}let ft=!1;ne.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Tt.state.version||Xe.outputColorSpace!==Ue||q.isBatchedMesh&&Xe.batching===!1||!q.isBatchedMesh&&Xe.batching===!0||q.isBatchedMesh&&Xe.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Xe.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Xe.instancing===!1||!q.isInstancedMesh&&Xe.instancing===!0||q.isSkinnedMesh&&Xe.skinning===!1||!q.isSkinnedMesh&&Xe.skinning===!0||q.isInstancedMesh&&Xe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Xe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Xe.instancingMorph===!1&&q.morphTexture!==null||Xe.envMap!==Ne||ne.fog===!0&&Xe.fog!==ye||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ve.numPlanes||Xe.numIntersection!==ve.numIntersection)||Xe.vertexAlphas!==Ye||Xe.vertexTangents!==We||Xe.morphTargets!==Ve||Xe.morphNormals!==Qe||Xe.morphColors!==lt||Xe.toneMapping!==wt||Xe.morphTargetsCount!==it)&&(ft=!0):(ft=!0,Xe.__version=ne.version);let ln=Xe.currentProgram;ft===!0&&(ln=on(ne,H,q));let zr=!1,xn=!1,Ts=!1,yt=ln.getUniforms(),Rn=Xe.uniforms;if(te.useProgram(ln.program)&&(zr=!0,xn=!0,Ts=!0),ne.id!==w&&(w=ne.id,xn=!0),zr||S!==E){te.buffers.depth.getReversed()?(xe.copy(E.projectionMatrix),Id(xe),Ld(xe),yt.setValue(v,"projectionMatrix",xe)):yt.setValue(v,"projectionMatrix",E.projectionMatrix),yt.setValue(v,"viewMatrix",E.matrixWorldInverse);let cn=yt.map.cameraPosition;cn!==void 0&&cn.setValue(v,ke.setFromMatrixPosition(E.matrixWorld)),me.logarithmicDepthBuffer&&yt.setValue(v,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&yt.setValue(v,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,xn=!0,Ts=!0)}if(q.isSkinnedMesh){yt.setOptional(v,q,"bindMatrix"),yt.setOptional(v,q,"bindMatrixInverse");let $t=q.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),yt.setValue(v,"boneTexture",$t.boneTexture,A))}q.isBatchedMesh&&(yt.setOptional(v,q,"batchingTexture"),yt.setValue(v,"batchingTexture",q._matricesTexture,A),yt.setOptional(v,q,"batchingIdTexture"),yt.setValue(v,"batchingIdTexture",q._indirectTexture,A),yt.setOptional(v,q,"batchingColorTexture"),q._colorsTexture!==null&&yt.setValue(v,"batchingColorTexture",q._colorsTexture,A));let Pn=ee.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&He.update(q,ee,ln),(xn||Xe.receiveShadow!==q.receiveShadow)&&(Xe.receiveShadow=q.receiveShadow,yt.setValue(v,"receiveShadow",q.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Rn.envMap.value=Ne,Rn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&H.environment!==null&&(Rn.envMapIntensity.value=H.environmentIntensity),xn&&(yt.setValue(v,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&ar(Rn,Ts),ye&&ne.fog===!0&&ge.refreshFogUniforms(Rn,ye),ge.refreshMaterialUniforms(Rn,ne,ie,pe,f.state.transmissionRenderTarget[E.id]),fs.upload(v,Pt(Xe),Rn,A)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(fs.upload(v,Pt(Xe),Rn,A),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&yt.setValue(v,"center",q.center),yt.setValue(v,"modelViewMatrix",q.modelViewMatrix),yt.setValue(v,"normalMatrix",q.normalMatrix),yt.setValue(v,"modelMatrix",q.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let $t=ne.uniformsGroups;for(let cn=0,Hl=$t.length;cn<Hl;cn++){let or=$t[cn];V.update(or,ln),V.bind(or,ln)}}return ln}function ar(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Vl(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,H,ee){Q.get(E.texture).__webglTexture=H,Q.get(E.depthTexture).__webglTexture=ee;let ne=Q.get(E);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=ee===void 0,ne.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,H){let ee=Q.get(E);ee.__webglFramebuffer=H,ee.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,ee=0){P=E,T=H,C=ee;let ne=!0,q=null,ye=!1,Ie=!1;if(E){let Ne=Q.get(E);if(Ne.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(v.FRAMEBUFFER,null),ne=!1;else if(Ne.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Ne.__hasExternalTextures)A.rebindTextures(E,Q.get(E.texture).__webglTexture,Q.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ve=E.depthTexture;if(Ne.__boundDepthTexture!==Ve){if(Ve!==null&&Q.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let Ye=E.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ie=!0);let We=Q.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[H])?q=We[H][ee]:q=We[H],ye=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?q=Q.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?q=We[ee]:q=We,N.copy(E.viewport),O.copy(E.scissor),Y=E.scissorTest}else N.copy(be).multiplyScalar(ie).floor(),O.copy(fe).multiplyScalar(ie).floor(),Y=Oe;if(te.bindFramebuffer(v.FRAMEBUFFER,q)&&ne&&te.drawBuffers(E,q),te.viewport(N),te.scissor(O),te.setScissorTest(Y),ye){let Ne=Q.get(E.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ne.__webglTexture,ee)}else if(Ie){let Ne=Q.get(E.texture),Ye=H||0;v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,Ne.__webglTexture,ee||0,Ye)}w=-1},this.readRenderTargetPixels=function(E,H,ee,ne,q,ye,Ie){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue){te.bindFramebuffer(v.FRAMEBUFFER,Ue);try{let Ne=E.texture,Ye=Ne.format,We=Ne.type;if(!me.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-ne&&ee>=0&&ee<=E.height-q&&v.readPixels(H,ee,ne,q,qe.convert(Ye),qe.convert(We),ye)}finally{let Ne=P!==null?Q.get(P).__webglFramebuffer:null;te.bindFramebuffer(v.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,H,ee,ne,q,ye,Ie){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue){let Ne=E.texture,Ye=Ne.format,We=Ne.type;if(!me.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=E.width-ne&&ee>=0&&ee<=E.height-q){te.bindFramebuffer(v.FRAMEBUFFER,Ue);let Ve=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Ve),v.bufferData(v.PIXEL_PACK_BUFFER,ye.byteLength,v.STREAM_READ),v.readPixels(H,ee,ne,q,qe.convert(Ye),qe.convert(We),0);let Qe=P!==null?Q.get(P).__webglFramebuffer:null;te.bindFramebuffer(v.FRAMEBUFFER,Qe);let lt=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Pd(v,lt,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Ve),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,ye),v.deleteBuffer(Ve),v.deleteSync(lt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,ee=0){E.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1]);let ne=Math.pow(2,-ee),q=Math.floor(E.image.width*ne),ye=Math.floor(E.image.height*ne),Ie=H!==null?H.x:0,Ue=H!==null?H.y:0;A.setTexture2D(E,0),v.copyTexSubImage2D(v.TEXTURE_2D,ee,0,0,Ie,Ue,q,ye),te.unbindTexture()};let kr=v.createFramebuffer(),Aa=v.createFramebuffer();this.copyTextureToTexture=function(E,H,ee=null,ne=null,q=0,ye=null){E.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,E=arguments[1],H=arguments[2],ye=arguments[3]||0,ee=null),ye===null&&(q!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=q,q=0):ye=0);let Ie,Ue,Ne,Ye,We,Ve,Qe,lt,wt,xt=E.isCompressedTexture?E.mipmaps[ye]:E.image;if(ee!==null)Ie=ee.max.x-ee.min.x,Ue=ee.max.y-ee.min.y,Ne=ee.isBox3?ee.max.z-ee.min.z:1,Ye=ee.min.x,We=ee.min.y,Ve=ee.isBox3?ee.min.z:0;else{let Pn=Math.pow(2,-q);Ie=Math.floor(xt.width*Pn),Ue=Math.floor(xt.height*Pn),E.isDataArrayTexture?Ne=xt.depth:E.isData3DTexture?Ne=Math.floor(xt.depth*Pn):Ne=1,Ye=0,We=0,Ve=0}ne!==null?(Qe=ne.x,lt=ne.y,wt=ne.z):(Qe=0,lt=0,wt=0);let it=qe.convert(H.format),Xe=qe.convert(H.type),Tt;H.isData3DTexture?(A.setTexture3D(H,0),Tt=v.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(A.setTexture2DArray(H,0),Tt=v.TEXTURE_2D_ARRAY):(A.setTexture2D(H,0),Tt=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,H.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,H.unpackAlignment);let ft=v.getParameter(v.UNPACK_ROW_LENGTH),ln=v.getParameter(v.UNPACK_IMAGE_HEIGHT),zr=v.getParameter(v.UNPACK_SKIP_PIXELS),xn=v.getParameter(v.UNPACK_SKIP_ROWS),Ts=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,xt.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,xt.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Ye),v.pixelStorei(v.UNPACK_SKIP_ROWS,We),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Ve);let yt=E.isDataArrayTexture||E.isData3DTexture,Rn=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let Pn=Q.get(E),$t=Q.get(H),cn=Q.get(Pn.__renderTarget),Hl=Q.get($t.__renderTarget);te.bindFramebuffer(v.READ_FRAMEBUFFER,cn.__webglFramebuffer),te.bindFramebuffer(v.DRAW_FRAMEBUFFER,Hl.__webglFramebuffer);for(let or=0;or<Ne;or++)yt&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Q.get(E).__webglTexture,q,Ve+or),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Q.get(H).__webglTexture,ye,wt+or)),v.blitFramebuffer(Ye,We,Ie,Ue,Qe,lt,Ie,Ue,v.DEPTH_BUFFER_BIT,v.NEAREST);te.bindFramebuffer(v.READ_FRAMEBUFFER,null),te.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Q.has(E)){let Pn=Q.get(E),$t=Q.get(H);te.bindFramebuffer(v.READ_FRAMEBUFFER,kr),te.bindFramebuffer(v.DRAW_FRAMEBUFFER,Aa);for(let cn=0;cn<Ne;cn++)yt?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,Pn.__webglTexture,q,Ve+cn):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Pn.__webglTexture,q),Rn?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,$t.__webglTexture,ye,wt+cn):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,$t.__webglTexture,ye),q!==0?v.blitFramebuffer(Ye,We,Ie,Ue,Qe,lt,Ie,Ue,v.COLOR_BUFFER_BIT,v.NEAREST):Rn?v.copyTexSubImage3D(Tt,ye,Qe,lt,wt+cn,Ye,We,Ie,Ue):v.copyTexSubImage2D(Tt,ye,Qe,lt,Ye,We,Ie,Ue);te.bindFramebuffer(v.READ_FRAMEBUFFER,null),te.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else Rn?E.isDataTexture||E.isData3DTexture?v.texSubImage3D(Tt,ye,Qe,lt,wt,Ie,Ue,Ne,it,Xe,xt.data):H.isCompressedArrayTexture?v.compressedTexSubImage3D(Tt,ye,Qe,lt,wt,Ie,Ue,Ne,it,xt.data):v.texSubImage3D(Tt,ye,Qe,lt,wt,Ie,Ue,Ne,it,Xe,xt):E.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,ye,Qe,lt,Ie,Ue,it,Xe,xt.data):E.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,ye,Qe,lt,xt.width,xt.height,it,xt.data):v.texSubImage2D(v.TEXTURE_2D,ye,Qe,lt,Ie,Ue,it,Xe,xt);v.pixelStorei(v.UNPACK_ROW_LENGTH,ft),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ln),v.pixelStorei(v.UNPACK_SKIP_PIXELS,zr),v.pixelStorei(v.UNPACK_SKIP_ROWS,xn),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Ts),ye===0&&H.generateMipmaps&&v.generateMipmap(Tt),te.unbindTexture()},this.copyTextureToTexture3D=function(E,H,ee=null,ne=null,q=0){return E.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,ne=arguments[1]||null,E=arguments[2],H=arguments[3],q=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,ee,ne,q)},this.initRenderTarget=function(E){Q.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),te.unbindTexture()},this.resetState=function(){T=0,C=0,P=null,te.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};function ds(i){if(i>=9&&i<=21)return 20.78;let e=Math.abs(i-15)-6;return 20.78+e*.27+(Math.sin(e*.55)*.85+Math.sin(e*1.95)*.2)*Math.min(e,1)}function hs(i){if(i>=12)return 20.78;let e=12-i;return 20.78+e*.79+(Math.sin(e*.48)*1.2+Math.sin(2*e)*.2)*Math.min(e,1)}function ii(i,e){return i>=0&&e>=0&&i<32&&e<32&&i+.48<hs(e+.48)&&e+.48<ds(i+.48)}function qf(i=!1){let e=[],t=(r,s,a,o=1)=>{if(!ii(r,s)||e.some(l=>l.x===r&&l.z===s))throw Error("Invalid parcel "+r+","+s);e.push({x:r,z:s,type:a,level:o})};if(i){for(let r=11;r<=17;r++)t(r,18,"road");for(let r=15;r<18;r++)t(14,r,"road");return t(15,17,"hall"),t(11,17,"water"),t(12,17,"power"),t(13,17,"shop"),t(14,19,"home"),t(15,19,"home"),t(16,19,"park"),t(13,15,"factory"),e}for(let r of[12,15,18])for(let s=r==12?6:9;s<=(r==12?19:20);s++)t(s,r,"road",r==15?2:1);for(let r of[10,13,16,19])for(let s=r==19?12:10;s<=(r==10||r==19?20:19);s++)s%3&&t(r,s,"road",r==16?2:1);for(let r=11;r<=18;r++)t(r,20,"road");for(let r=7;r<=9;r++)t(r,11,"factory",r==8?2:1);t(6,11,"power"),t(6,13,"power"),t(7,13,"factory"),t(8,13,"factory"),t(19,11,"water"),t(18,11,"water");let n=[[11,10,"home",1],[11,11,"home",2],[12,11,"school"],[14,11,"home",2],[15,11,"home",1],[17,11,"home",1],[9,14,"park"],[11,13,"home",1],[11,14,"home",2],[12,13,"home",2],[12,14,"home",3],[14,13,"home",2],[14,14,"shop",2],[15,13,"hospital"],[15,14,"shop",3],[17,13,"school"],[18,13,"home",1],[17,14,"park"],[18,14,"home",2],[9,16,"home",1],[9,17,"home",1],[11,16,"home",2],[12,16,"home",3],[11,17,"park"],[12,17,"shop",2],[14,16,"shop",3],[15,16,"tower"],[14,17,"shop",2],[15,17,"shop",3],[17,16,"shop",3],[18,16,"shop",2],[17,17,"hall"],[18,17,"park"],[11,19,"home",1],[12,19,"home",2],[14,19,"park"],[15,19,"shop",1],[17,19,"bus"],[18,19,"shop",1],[20,16,"park"]];for(let r of n)t(...r);return e}var bn=(i,e,t,n,r)=>({name:i,cost:e,upkeep:t,desc:n,max:r.length,levels:r}),nn={road:bn("\u57CE\u5E02\u9053\u8DEF",45,1,"\u8FDE\u63A5\u5E02\u653F\u5385\u7684\u9053\u8DEF\u624D\u80FD\u5E26\u52A8\u6CBF\u8857\u5F00\u53D1\u3002\u62D3\u5BBD\u53EF\u7F13\u89E3\u62E5\u5835\u3002",[[0,0,0,0,1],[0,0,0,0,3]]),home:bn("\u4F4F\u5B85\u533A",290,2,"\u53EF\u5165\u4F4F 360 \u4EBA\u3002\u4E34\u8FD1\u516C\u56ED\u3001\u8FDC\u79BB\u5DE5\u5382\u7684\u793E\u533A\u66F4\u53D7\u6B22\u8FCE\u3002",[[360,0,8,7,2],[760,0,16,14,4],[1420,0,29,26,7]]),shop:bn("\u5546\u4E1A\u533A",400,4,"\u63D0\u4F9B 160 \u4E2A\u5C97\u4F4D\u3002\u5C45\u6C11\u8D8A\u591A\uFF0C\u80FD\u62DB\u6EE1\u4EBA\u7684\u5546\u94FA\u8D8A\u591A\u3002",[[0,160,11,6,4],[0,310,21,10,7],[0,670,37,18,12]]),factory:bn("\u5DE5\u4E1A\u533A",560,6,"\u63D0\u4F9B 300 \u4E2A\u5C97\u4F4D\u548C\u5DE5\u4E1A\u7A0E\u6536\u3002\u6CE8\u610F\u4E0E\u4F4F\u5B85\u533A\u4FDD\u6301\u8DDD\u79BB\u3002",[[0,300,20,17,6],[0,560,31,30,10],[0,920,55,49,16]]),power:bn("\u53D1\u7535\u7AD9",1100,29,"\u5168\u57CE\u65B0\u589E 420 \u5355\u4F4D\u4F9B\u7535\u3002\u9002\u5408\u5E03\u5C40\u5728\u5DE5\u4E1A\u533A\u4E00\u4FA7\u3002",[[0,60,0,10,29]]),water:bn("\u81EA\u6765\u6C34\u5382",850,18,"\u5168\u57CE\u65B0\u589E 350 \u5355\u4F4D\u4F9B\u6C34\u3002\u4FDD\u969C\u4EBA\u53E3\u589E\u957F\u548C\u5DE5\u5382\u751F\u4EA7\u3002",[[0,40,8,0,18]]),park:bn("\u8857\u5FC3\u516C\u56ED",200,7,"\u6539\u5584\u5468\u56F4 5 \u683C\u5185\u7684\u5C45\u4F4F\u73AF\u5883\uFF0C\u51CF\u8F7B\u5C40\u90E8\u6C61\u67D3\u3002",[[0,6,1,3,7]]),school:bn("\u5B66\u6821",850,18,"\u670D\u52A1\u5468\u56F4 7 \u683C\u5185\u7684\u5BB6\u5EAD\uFF0C\u6BCF\u6240\u6700\u591A\u8986\u76D6 6,800 \u540D\u5C45\u6C11\u3002",[[0,60,6,7,18]]),hospital:bn("\u533B\u9662",1160,35,"\u670D\u52A1\u5468\u56F4 9 \u683C\u5185\u7684\u5BB6\u5EAD\uFF0C\u6BCF\u6240\u6700\u591A\u8986\u76D6 13,000 \u540D\u5C45\u6C11\u3002",[[0,135,13,10,35]]),bus:bn("\u516C\u4EA4\u67A2\u7EBD",670,16,"\u589E\u52A0\u516C\u4EA4\u8FD0\u529B\uFF0C\u65B9\u4FBF\u5468\u56F4 6 \u683C\u5185\u7684\u5C45\u6C11\u901A\u52E4\u3002",[[0,38,6,4,16]]),hall:bn("\u5E02\u653F\u5385",0,24,"\u57CE\u5E02\u8DEF\u7F51\u7684\u8D77\u70B9\u3002\u53EF\u4ECE\u5E02\u653F\u9762\u677F\u8C03\u6574\u7A0E\u7387\uFF0C\u67E5\u770B\u6536\u652F\u3002",[[0,90,5,6,24]]),tower:bn("\u89C2\u666F\u5854",3e3,26,"\u5438\u5F15\u6E38\u5BA2\uFF0C\u5E26\u52A8\u65C5\u6E38\u6536\u5165\u3002\u5355\u57CE\u6700\u591A\u4EAB\u53D7 2 \u5EA7\u5854\u7684\u52A0\u6210\u3002",[[0,180,20,10,26]]),stadium:bn("\u4F53\u80B2\u4E2D\u5FC3",2350,50,"\u627F\u529E\u4F53\u80B2\u8D5B\u4E8B\uFF0C\u63D0\u5347\u5E02\u6C11\u6EE1\u610F\u5EA6\uFF0C\u589E\u52A0\u6587\u65C5\u6536\u5165\u3002",[[0,155,31,25,50]])},Rr=(i,e=0,t=100)=>Math.min(t,Math.max(e,i)),kn=Math.round,qi=i=>Rr(kn(i*100)),Si=(i,e)=>i+","+e,Yf=(i,e)=>[Si(i-1,e),Si(i+1,e),Si(i,e-1),Si(i,e+1)],n1=i=>nn[i.type].levels[i.level-1],Zf=new WeakMap;function Jf(i){let e=Zf.get(i);if(e&&e.map.size===i.length)return e;let t=new Map(i.map(l=>[Si(l.x,l.z),l])),n=new Set,r=i.filter(l=>l.type==="hall");for(let l=0;l<r.length;l++){let c=r[l];for(let u of Yf(c.x,c.z)){let d=t.get(u);d?.type==="road"&&!n.has(u)&&(n.add(u),r.push(d))}}let s=(l,c)=>Yf(l,c).some(u=>n.has(u)),o={map:t,roads:n,reaches:s,online:l=>l.type==="hall"||(l.type==="road"?n.has(Si(l.x,l.z)):s(l.x,l.z))};return Zf.set(i,o),o}function uh(i){let e=Jf(i);if(e.survey)return e.survey;let t=Object.fromEntries(Object.keys(nn).map(R=>[R,0])),n=[],r={},s=[],a=0,o=0,l=0,c=0,u=0,d=0,h=0,p=0;for(let R of i){let[T,C,P,w,S]=n1(R);d+=S;let N=Si(R.x,R.z),O=e.online(R),Y=r[N]={online:O,score:O?100:0,tip:O?"\u5DF2\u63A5\u5165\u5E02\u653F\u8DEF\u7F51":"\u9053\u8DEF\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u5E02\u653F\u5385",capacity:T,jobs:C,powerNeed:P,waterNeed:w,upkeep:S};if(!O){h++;continue}t[R.type]++,a+=T,o+=C,c+=P,u+=w,R.type==="road"&&R.level>1&&p++,R.type==="factory"&&(l+=C),R.type==="home"&&n.push({t:R,place:Y,homes:T}),["park","bus","hospital","school","factory","power"].includes(R.type)&&s.push(R)}let g=0,_=0,m=0,f=0,M=0;for(let{t:R,place:T,homes:C}of n){let P=0,w=0,S=0,N=0,O=0;for(let ce of s){let be=Math.hypot(R.x-ce.x,R.z-ce.z);if(be>9)continue;let fe=Oe=>Rr((Oe-be)/(.6*Oe),0,1);switch(ce.type){case"park":P+=fe(5);break;case"school":w+=fe(7);break;case"hospital":S+=fe(9);break;case"bus":N+=fe(6);break;case"factory":O+=(.56+.16*ce.level)*fe(5.5);break;case"power":O+=.35*fe(4.5);break}}let Y=qi(P),$=qi(w),ae=qi(S),Z=qi(N),pe=qi(O-.24*Math.min(1,P));g+=Y*C,_+=$*C,m+=ae*C,f+=Z*C,M+=pe*C;let ie=Rr(kn(54+.18*Y+.1*$+.11*ae+.07*Z-.48*pe)),ue=pe>=45?"\u9644\u8FD1\u6709\u6C61\u67D3\u6E90\uFF0C\u589E\u5EFA\u516C\u56ED\u6216\u8FC1\u8D70\u5DE5\u5382":Y<45?"\u9644\u8FD1\u7F3A\u516C\u56ED\uFF0C\u5C45\u6C11\u76FC\u7740\u6709\u7247\u7EFF\u5730":$<40?"\u8FD9\u91CC\u7684\u5B69\u5B50\u4E0A\u5B66\u4E0D\u592A\u65B9\u4FBF":ae<40?"\u9644\u8FD1\u7F3A\u5C11\u533B\u7597\u670D\u52A1":Z<35?"\u589E\u8BBE\u516C\u4EA4\u67A2\u7EBD\u53EF\u6539\u5584\u901A\u52E4":"\u73AF\u5883\u8212\u9002\uFF0C\u516C\u5171\u670D\u52A1\u4FBF\u5229";Object.assign(T,{score:ie,tip:ue,green:Y,education:$,health:ae,transit:Z,pollution:pe})}let b=R=>kn(R/Math.max(1,a)),y={active:t,capacity:a,jobs:o,powerNeed:c,waterNeed:u,maintenance:d,offline:h,avenues:p,local:r,industry:l,green:b(g),education:b(_),health:b(m),transit:b(f),pollution:b(M)};return e.survey=y,y}function Pr(i){let e=uh(i.tiles),{active:t,capacity:n,jobs:r,powerNeed:s,waterNeed:a,maintenance:o,offline:l,industry:c,green:u,transit:d,avenues:h}=e,p=i.pop,g=i.buff||{},_=t.power*420,m=t.water*350,f=Math.min(1,_/Math.max(1,s),m/Math.max(1,a)),M=kn(p*.53),b=Math.min(M,r),y=qi((M-b)/Math.max(1,M)),R=b/Math.max(r,1),T=Math.min(e.education,qi(t.school*6800/Math.max(1,p))),C=Math.min(e.health,qi(t.hospital*13e3/Math.max(1,p))),P=Rr(e.pollution+(g.pollution||0)),w=M*.9+r*.24+c*.48,S=Math.max(1,t.road*80+h*135+t.bus*(1750+17*d)),N=Rr(kn(100*(w/S)**1.12-29+(g.traffic||0))),O=(i.tax-10)*(i.tax>10?4.6:2.3),Y=Math.min(6,t.stadium*4)+Math.min(2,t.tower),$=Rr(kn(54+.17*u+.125*T+.125*C+.08*d+Y-.17*N-.38*P-.42*y-O-78*(1-f)+(g.happy||0))),ae=Rr(.96+($-73)*.013,.1,1),pe=kn(Math.min(n*ae,r/.53*1.06,n*f))-p,ie=Math.sign(pe)*Math.ceil(Math.min(Math.abs(pe)*.33,Math.max(55,pe>0?n*.035:p*.05))),ue=kn(p*.046*i.tax/10),ce=(.87+.0017*T)*(1-.0022*N)*f,be=kn((b*.094+c*.044*R)*ce*i.tax/10),fe=kn((Math.min(2,t.tower)*54+Math.min(3,t.stadium)*78)*Math.min(1,p/8e3)*f),Oe=80,se=i.loans.length*100,de=ue+be+fe+Oe+(g.income||0),Ce=o+se,xe=de-Ce,Ae="\u5E02\u6C11\u5BF9\u751F\u6D3B\u6EE1\u610F\uFF0C\u53EF\u4EE5\u89C4\u5212\u4E0B\u4E00\u7247\u8857\u533A\u3002";return l?Ae=l+" \u5904\u8BBE\u65BD\u4E0E\u5E02\u653F\u5385\u65AD\u8DEF\uFF0C\u8BF7\u4FEE\u590D\u8DEF\u7F51\u3002":_<s?Ae="\u4F9B\u7535\u4E0D\u8DB3\uFF0C\u589E\u5EFA\u53D1\u7535\u7AD9\u53EF\u6062\u590D\u751F\u4EA7\u3002":m<a?Ae="\u4F9B\u6C34\u5403\u7D27\uFF0C\u8BF7\u5C3D\u5FEB\u589E\u5EFA\u81EA\u6765\u6C34\u5382\u3002":n?y>8||M>=r*.98?Ae="\u5C31\u4E1A\u5C97\u4F4D\u7D27\u5F20\uFF0C\u65B0\u589E\u5546\u4E1A\u533A\u6216\u5DE5\u4E1A\u533A\u3002":i.tax>=14?Ae="\u7A0E\u8D1F\u504F\u9AD8\uFF0C\u9002\u5F53\u8C03\u4F4E\u7A0E\u7387\u6709\u52A9\u7559\u4F4F\u5C45\u6C11\u3002":xe<0?Ae="\u8D22\u653F\u8D64\u5B57\uFF0C\u68C0\u67E5\u95F2\u7F6E\u8BBE\u65BD\u6216\u9002\u5F53\u589E\u52A0\u7A0E\u6536\u3002":N>=65?Ae="\u9AD8\u5CF0\u671F\u62E5\u5835\uFF0C\u62D3\u5BBD\u9053\u8DEF\u6216\u589E\u5EFA\u516C\u4EA4\u67A2\u7EBD\u3002":P>35?Ae="\u4F4F\u5B85\u533A\u6C61\u67D3\u504F\u9AD8\uFF0C\u53EF\u89C4\u5212\u516C\u56ED\u9694\u79BB\u5DE5\u4E1A\u533A\u3002":T<50?Ae="\u5B66\u6821\u8986\u76D6\u504F\u4F4E\uFF0C\u5728\u4F4F\u5B85\u9644\u8FD1\u589E\u5EFA\u5B66\u6821\u3002":C<50?Ae="\u533B\u7597\u8986\u76D6\u504F\u4F4E\uFF0C\u5728\u4F4F\u5B85\u9644\u8FD1\u589E\u5EFA\u533B\u9662\u3002":u<50?Ae="\u90E8\u5206\u8857\u533A\u7F3A\u5C11\u7EFF\u5730\uFF0C\u589E\u5EFA\u8857\u5FC3\u516C\u56ED\u3002":p>.91*n||R<.65?Ae="\u4F4F\u623F\u9700\u6C42\u65FA\u76DB\uFF0C\u6269\u5EFA\u4F4F\u5B85\u533A\u53EF\u5438\u5F15\u65B0\u5C45\u6C11\u3002":(s>_*.9||a>m*.9)&&(Ae="\u516C\u7528\u8BBE\u65BD\u63A5\u8FD1\u6EE1\u8D1F\u8377\uFF0C\u6269\u5F20\u524D\u9884\u7559\u6C34\u7535\u3002"):Ae="\u5148\u5728\u9053\u8DEF\u65C1\u5EFA\u4F4F\u5B85\uFF0C\u5438\u5F15\u5C45\u6C11\u5165\u4F4F\u3002",{...e,pop:p,workers:M,employed:b,unemployment:y,happy:$,traffic:N,education:T,health:C,pollution:P,power:_,water:m,residentialTax:ue,businessTax:be,tourism:fe,grant:Oe,loan:se,income:de,expense:Ce,net:xe,growth:ie,tip:Ae,buff:g.label?g.label+" \xB7 \u5269\u4F59 "+g.left+" \u4E2A\u6708":""}}var dh=(i,e)=>i==="road"?105:kn(nn[i].cost*(e===1?1.35:2.1));function i1(i){let e=nn[i.type].cost;for(let t=1;t<i.level;t++)e+=dh(i.type,t);return Math.floor(e*.2)}var Et=(i,e,t=0)=>({ok:i,msg:e,cost:t});function rn(i,e,t,n){let r=Jf(i.tiles),s=r.map.get(Si(e,t)),a,o;if(!Number.isInteger(e)||!Number.isInteger(t))return Et(!1,"\u8BF7\u5728\u89C4\u5212\u7528\u5730\u5185\u9009\u5740");if(n==="upgrade"||n==="remove"){if(!s)return Et(!1,"\u8FD9\u91CC\u8FD8\u6CA1\u6709\u5EFA\u7B51");let l=nn[s.type];if(n==="remove"){if(s.type==="hall")return Et(!1,"\u5E02\u653F\u5385\u662F\u57CE\u5E02\u4E2D\u5FC3\uFF0C\u65E0\u6CD5\u62C6\u9664");a=-i1(s),o="\u62C6\u9664"+l.name+"\uFF0C\u56DE\u6536 "+-a+" \u4E07"}else{if(s.level>=l.max)return Et(!1,l.max===1?"\u6B64\u8BBE\u65BD\u65E0\u9700\u5347\u7EA7":"\u5DF2\u8FBE\u5230\u6700\u9AD8\u7B49\u7EA7");if(!r.online(s))return Et(!1,"\u8BF7\u5148\u6062\u590D\u4E0E\u5E02\u653F\u5385\u7684\u9053\u8DEF\u8FDE\u63A5");a=dh(s.type,s.level),o=l.name+"\u5347\u81F3 "+(s.level+1)+" \u7EA7"}}else{let l=nn[n];if(!l||n==="hall")return Et(!1,"\u4E0D\u53EF\u5EFA\u9020");if(s)return Et(!1,"\u5730\u5757\u5DF2\u88AB\u5360\u7528");if(!(n==="road"&&Yf(e,t).some(u=>r.map.get(u)?.type==="hall"))&&!r.reaches(e,t))return Et(!1,n==="road"?"\u8BF7\u4ECE\u73B0\u6709\u9053\u8DEF\u6216\u5E02\u653F\u5385\u65C1\u63A5\u51FA":"\u8BF7\u7D27\u90BB\u5DF2\u8FDE\u901A\u7684\u9053\u8DEF\u5EFA\u8BBE",l.cost);a=l.cost,o="\u5EFA\u6210"+l.name}return a>0&&i.money<a?Et(!1,"\u8D44\u91D1\u4E0D\u8DB3\uFF0C\u8FD8\u9700 "+(a-i.money)+" \u4E07",a):Et(!0,o,a)}function hh(i,e,t,n){let r=rn(i,e,t,n);if(!r.ok)return r;let s=Jf(i.tiles),a=s.map.get(Si(e,t));return n==="remove"?i.tiles.splice(i.tiles.indexOf(a),1):n==="upgrade"?a.level++:i.tiles.push({x:e,z:t,type:n,level:1}),i.money-=r.cost,Zf.delete(i.tiles),r}function $f(i){let e=i.map(a=>({...a,level:a.level||1})),{active:t,capacity:n,avenues:r}=uh(e),s={home:t.home,park:t.park,bus:t.bus,avenues:r,capacity:n};return{tiles:e,money:8600,pop:kn(n*(n<2e3?.6:.73)),tax:10,month:0,goal:0,start:s,loans:[],event:null,buff:null,nextEvent:5,eventIndex:0}}function El(i){let e=Pr(i),t=i.start,n=t.capacity<2e3,r=(s,a,o,l,c)=>({title:s,desc:a,value:o,target:l,reward:c,done:o>=l});switch(i.goal){case 0:return r("\u5B89\u5C45\u8BA1\u5212","\u5728\u5DF2\u901A\u8F66\u7684\u9053\u8DEF\u65C1\u589E\u5EFA 2 \u7247\u4F4F\u5B85\u533A\u3002",e.active.home,t.home+2,550);case 1:return r("\u7EFF\u836B\u8857\u533A","\u589E\u5EFA 1 \u5EA7\u8857\u5FC3\u516C\u56ED\uFF0C\u4F18\u5148\u7167\u987E\u7F3A\u5C11\u7EFF\u5730\u7684\u793E\u533A\u3002",e.active.park,t.park+1,320);case 2:return r("\u5927\u9053\u901A\u8F66","\u9009\u4E2D\u4E00\u6BB5\u666E\u901A\u9053\u8DEF\u5E76\u5347\u7EA7\uFF0C\u589E\u52A0\u901A\u884C\u80FD\u529B\u3002",e.avenues,t.avenues+1,260);case 3:return r("\u7EFF\u8272\u51FA\u884C","\u5728\u4F4F\u5B85\u96C6\u4E2D\u7684\u8857\u533A\u9644\u8FD1\u589E\u8BBE 1 \u5EA7\u516C\u4EA4\u67A2\u7EBD\u3002",e.active.bus,t.bus+1,600);case 4:return r("\u4EBA\u624D\u65B0\u57CE","\u589E\u52A0\u4F4F\u623F\u548C\u5C31\u4E1A\u673A\u4F1A\uFF0C\u5438\u5F15\u66F4\u591A\u5E38\u4F4F\u4EBA\u53E3\u3002",e.pop,n?1500:12e3,1250);case 5:return r("\u4E66\u9999\u6EE1\u57CE","\u8BA9\u81F3\u5C11 85% \u7684\u4F4F\u5B85\u83B7\u5F97\u6559\u80B2\u670D\u52A1\u3002",e.education,85,850);case 6:return r("\u793E\u533A\u533B\u7597","\u8BA9\u81F3\u5C11 90% \u7684\u4F4F\u5B85\u83B7\u5F97\u533B\u7597\u670D\u52A1\u3002",e.health,90,1100);case 7:return r("\u4F53\u80B2\u4E4B\u57CE","\u5EFA\u8BBE\u4F53\u80B2\u4E2D\u5FC3\uFF0C\u5438\u5F15\u89C2\u8D5B\u6E38\u5BA2\u3002",e.active.stadium,1,1500);case 8:return r("\u5E78\u798F\u8857\u574A","\u7528\u7EFF\u5730\u3001\u4EA4\u901A\u548C\u5408\u7406\u7A0E\u8D1F\u63D0\u9AD8\u6EE1\u610F\u5EA6\u3002",e.happy,82,1100);case 9:return r("\u4EA7\u4E1A\u5174\u57CE","\u5438\u5F15\u4F01\u4E1A\u843D\u6237\uFF0C\u6269\u5927\u5C31\u4E1A\u89C4\u6A21\u3002",e.jobs,n?3500:9e3,1550);case 10:return r("\u5B9C\u5C45\u90FD\u5E02","\u62D3\u5C55\u57CE\u533A\u3001\u5347\u7EA7\u4F4F\u5B85\uFF0C\u7559\u610F\u6C34\u7535\u4F59\u91CF\u3002",e.pop,n?6500:16500,1800);case 11:return r("\u8D22\u653F\u5178\u8303","\u786E\u4FDD\u6C34\u7535\u4F9B\u5E94\uFF0C\u589E\u52A0\u5C31\u4E1A\u4E0E\u65C5\u6E38\u6536\u5165\uFF0C\u63D0\u5347\u6708\u7ED3\u4F59\u3002",e.net,n?600:1200,2e3);case 12:return r("\u6D77\u6E7E\u90FD\u4F1A","\u8BA9\u66F4\u591A\u4EBA\u9009\u62E9\u5728\u6B64\u5B9A\u5C45\uFF0C\u5B8C\u6210\u6700\u540E\u4E00\u9879\u5E02\u957F\u6311\u6218\u3002",e.pop,n?12e3:25e3,3500);default:return null}}function ph(i){let e=El(i);return e?e.done?(i.goal++,i.money+=e.reward,Et(!0,e.title+"\u8FBE\u6210\uFF0C\u5956\u52B1 "+e.reward+" \u4E07")):Et(!1,"\u5C1A\u672A\u8FBE\u6210\u5E02\u957F\u76EE\u6807"):Et(!1,"\u5168\u90E8\u6311\u6218\u5DF2\u5B8C\u6210\uFF0C\u53EF\u7EE7\u7EED\u81EA\u7531\u5EFA\u8BBE")}function On(i,e,t,n){return{label:i,desc:e,cost:t,effects:n}}var fh=[{title:"\u6EE8\u6D77\u706F\u5149\u8282",text:"\u5546\u6237\u5E0C\u671B\u5728\u6D77\u6E7E\u4E3E\u529E\u706F\u5149\u8282\u3002\u5927\u578B\u5C55\u6F14\u80FD\u5438\u5F15\u6E38\u5BA2\uFF0C\u4E5F\u4F1A\u589E\u52A0\u665A\u9AD8\u5CF0\u5BA2\u6D41\u3002",options:[On("\u5168\u57CE\u5C55\u6F14","6 \u4E2A\u6708\u5185\u6BCF\u6708\u589E\u6536 135 \u4E07\uFF0C\u62E5\u5835 +12",460,{income:135,traffic:12}),On("\u793E\u533A\u591C\u5E02","6 \u4E2A\u6708\u5185\u6EE1\u610F\u5EA6 +5",0,{happy:5})]},{title:"\u8001\u8857\u6811\u836B",text:"\u5E02\u6C11\u63D0\u8BAE\u7ED9\u8001\u8857\u589E\u690D\u884C\u9053\u6811\uFF0C\u5546\u5BB6\u613F\u610F\u8D44\u52A9\u90E8\u5206\u5DE5\u7A0B\uFF0C\u6362\u53D6\u4E34\u8857\u644A\u4F4D\u3002",options:[On("\u5EFA\u8BBE\u6797\u836B\u5E26","6 \u4E2A\u6708\u5185\u6C61\u67D3 \u221218\uFF0C\u6EE1\u610F\u5EA6 +4",390,{pollution:-18,happy:4}),On("\u5F00\u653E\u5E02\u96C6","6 \u4E2A\u6708\u5185\u6BCF\u6708\u589E\u6536 60 \u4E07\uFF0C\u62E5\u5835 +9",0,{income:60,traffic:9})]},{title:"\u6E05\u6668\u901A\u52E4",text:"\u4F01\u4E1A\u56ED\u533A\u7533\u8BF7\u5F00\u901A\u901A\u52E4\u4E13\u7EBF\u3002\u4EA4\u901A\u5C40\u4E5F\u63D0\u51FA\u4E86\u6210\u672C\u66F4\u4F4E\u7684\u9519\u5CF0\u65B9\u6848\u3002",options:[On("\u589E\u5F00\u5FEB\u7EBF","6 \u4E2A\u6708\u5185\u62E5\u5835 \u221224\uFF0C\u6EE1\u610F\u5EA6 +4",310,{traffic:-24,happy:4}),On("\u5F39\u6027\u4E0A\u73ED","6 \u4E2A\u6708\u5185\u62E5\u5835 \u22128",0,{traffic:-8})]},{title:"\u6E2F\u53E3\u65B0\u8BA2\u5355",text:"\u5916\u5730\u8239\u5546\u9001\u6765\u4E00\u7B14\u5927\u8BA2\u5355\u3002\u662F\u5426\u4E3A\u7269\u6D41\u8F66\u961F\u5F00\u653E\u591C\u95F4\u901A\u9053\uFF1F",options:[On("\u542F\u7528\u9759\u97F3\u8F66\u961F","6 \u4E2A\u6708\u5185\u6BCF\u6708\u589E\u6536 125 \u4E07",300,{income:125}),On("\u591C\u95F4\u653E\u884C","6 \u4E2A\u6708\u5185\u6BCF\u6708\u589E\u6536 130 \u4E07\uFF0C\u6EE1\u610F\u5EA6 \u22127",0,{income:130,happy:-7})]},{title:"\u6D77\u6E7E\u9A6C\u62C9\u677E",text:"\u4ECA\u5E74\u7684\u73AF\u6E7E\u957F\u8DD1\u6B63\u5728\u5F81\u96C6\u4E3B\u529E\u57CE\u5E02\u3002\u5C45\u6C11\u4E5F\u5E0C\u671B\u6709\u4E00\u573A\u5BB6\u95E8\u53E3\u7684\u8FD0\u52A8\u4F1A\u3002",options:[On("\u4E3B\u529E\u57CE\u5E02\u8D5B","6 \u4E2A\u6708\u5185\u6BCF\u6708\u589E\u6536 110 \u4E07\uFF0C\u6EE1\u610F\u5EA6 +6",510,{income:110,happy:6}),On("\u793E\u533A\u8FD0\u52A8\u4F1A","6 \u4E2A\u6708\u5185\u6EE1\u610F\u5EA6 +4",0,{happy:4})]},{title:"\u5C4B\u9876\u82B1\u56ED",text:"\u5C45\u6C11\u534F\u4F1A\u548C\u9152\u5E97\u96C6\u56E2\u540C\u65F6\u7533\u8BF7\u4E86\u5E02\u653F\u697C\u5B87\u7684\u5C4B\u9876\u4F7F\u7528\u6743\u3002",options:[On("\u5C45\u6C11\u5171\u4EAB","6 \u4E2A\u6708\u5185\u6C61\u67D3 \u221210\uFF0C\u6EE1\u610F\u5EA6 +6",180,{pollution:-10,happy:6}),On("\u89C2\u666F\u9910\u5385","6 \u4E2A\u6708\u5185\u6BCF\u6708\u589E\u6536 55 \u4E07",0,{income:55})]}];function mh(i,e){let t=i.event?.options[e];return t?t.cost>0&&i.money<t.cost?Et(!1,"\u8D44\u91D1\u4E0D\u8DB3\uFF0C\u8BF7\u9009\u62E9\u5176\u4ED6\u65B9\u6848"):(i.money-=t.cost,i.buff={...t.effects,label:t.label,left:6},i.event=null,i.nextEvent=i.month+8,Et(!0,t.label+"\u65B9\u6848\u751F\u6548")):Et(!1,"\u6682\u65E0\u5F85\u5904\u7406\u7684\u8BAE\u6848")}function gh(i){return i.money>=1e3?Et(!1,"\u8D44\u91D1\u4F4E\u4E8E 1,000 \u4E07\u65F6\u53EF\u7533\u8BF7\u5468\u8F6C\u91D1"):i.loans.length>=2?i.money>-1e3?Et(!1,"\u5DF2\u6709\u4E24\u7B14\u5468\u8F6C\u91D1\uFF0C\u8BF7\u5148\u63A7\u5236\u652F\u51FA"):i.month<(i.reliefUntil||0)?Et(!1,"\u6551\u52A9\u671F\u5185\u8BF7\u4F18\u5148\u524A\u51CF\u8D64\u5B57"):(i.money=1500,i.loans=[27,27],i.reliefUntil=i.month+18,Et(!0,"\u8D22\u653F\u91CD\u6574\uFF0C\u8D44\u91D1\u6062\u590D\u5230 1,500 \u4E07\u3002\u8BF7\u524A\u51CF\u8D64\u5B57\u3002")):(i.money+=2500,i.loans.push(27),Et(!0,"\u5230\u8D26 2,500 \u4E07\uFF0C\u672A\u6765 27 \u4E2A\u6708\u6BCF\u6708\u8FD8\u6B3E 100 \u4E07"))}function xh(i){let e=Pr(i);return i.month++,i.money+=e.net,i.pop+=e.growth,i.loans=i.loans.map(t=>t-1).filter(t=>t>0),i.buff&&--i.buff.left<=0&&(i.buff=null),i.month>=i.nextEvent&&!i.event?(i.event=fh[i.eventIndex++%fh.length],Et(!0,"\u65B0\u8BAE\u6848 \xB7 "+i.event.title)):Et(!0,"")}var Kf=153;function Ht(){return Kf=Math.imul(Kf,1664525)+1013904223>>>0,Kf/4294967296}var{max:va,min:Yi,abs:ya,sin:jf,cos:mb,exp:gb,hypot:xa,floor:eu}=Math,Qf=(i,e,t)=>i+(e-i)*t,_h=i=>va(0,Yi(1,i)),ps=i=>_h(i)**2*(3-2*_h(i)),vh=(...i)=>new K(...i),Xn=i=>new Je(i),r1=Array.from({length:65536},Ht);function bi(i,e){let t=eu(i),n=eu(e),r=ps(i-t),s=ps(e-n),a=(o,l)=>r1[(o&255)+((l&255)<<8)];return Qf(Qf(a(t,n),a(t+1,n),r),Qf(a(t,n+1),a(t+1,n+1),r),s)}function tu(i,e){let t=Yi(ds(i)-e,hs(e)-i),n=xa(i-14,e-15),r=bi(i*.1,e*.1)*.58+bi(i*.28,e*.28)*.24+bi(i*.75,e*.75)*.11+bi(i*1.6,e*1.6)*.07,s=0,a=va(0,-.5-i,-.5-e,i-31.5,e-31.5);if(t<0?s=-Yi(1,-t*(i>9&&e>12?.77:.19+.17*r)):s=Yi(1,t*.25)*ps(a*.16)*(r**2*12+.12)*Yi(1.65,n*.033),i>23||e>25){let o=Yi(xa((i-43)*.68,e-16)-7.3,xa(i-31,(e-39)*.7)-6,xa(i+2,e-37)-4.2,xa((i-44)*.7,e+6)-8.8);s=va(s,Yi(1,va(-1,(-o+(r-.5)*6)*.34))*(.31+6*r*r))}return s}function s1(){let e=new Uint8Array(1048576);for(let n=0;n<512*512;n++){let r=n%512,s=eu(n/512),a=jf(r*Math.PI/256),o=jf(s*Math.PI/256),l=Ht()*36+jf(r*.025)*9+bi(a*8+20,o*6)*30+bi(r*.08,s*.08)*24+155;e.set([l,l+2,l+1,255],n*4)}let t=new Hi(e,512,512,pn);return t.generateMipmaps=!0,t.wrapS=t.wrapT=Vi,t.magFilter=Kt,t.minFilter=Bn,t.anisotropy=4,t.needsUpdate=!0,t}function a1(i){let e=new Sn(106,106,216,216);e.rotateX(-Math.PI/2);let t=e.attributes.position,n=e.attributes.uv,r=[],s=Xn(0);for(let o=0;o<t.count;o++){let l=t.getX(o)+14,c=t.getZ(o)+14,u=tu(l,c);l>=-.51&&l<31.51&&c>=-.51&&c<31.51&&ii(Math.round(l),Math.round(c))&&(u=0),t.setXYZ(o,l,u-.0025,c),n.setXY(o,l*.12,c*.12);let d=.6*bi(l*.33,c*.33)+.3*bi(l,c)+.1*Ht();s.set("#64944a").lerp(Xn("#c4cd72"),d).lerp(Xn("#256846"),ps(u*1.4)*.91).lerp(Xn("#879083"),ps((u-2)*.55)*.75),u<-.003&&s.lerp(Xn("#efdcab"),ps(-u*13)),s.multiplyScalar(.86+.18*Ht()+u*.01),r.push(s.r,s.g,s.b)}e.setAttribute("color",new ot(r,3)),e.computeVertexNormals();let a=new vt(e,new Fn({vertexColors:!0,map:s1()}));a.receiveShadow=!0,i.add(a)}function o1(i){let e=new Dn(448,256,{depthBuffer:!0}),t={seaTime:{value:0},night:{value:0},reflection:{value:e.texture},viewProj:{value:new at},hasMirror:{value:0}},n=new Qt({uniforms:t,vertexShader:`
 varying vec3 wp;
 void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`
 varying vec3 wp;
 uniform float seaTime,night,hasMirror;
 uniform sampler2D reflection;
 uniform mat4 viewProj;
 float hash(vec2 p){vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 p=wp.xz;
 vec3 eye=normalize(cameraPosition-wp);
 float t=seaTime*.32;
 float a=noise(p*vec2(5.,18.)+vec2(.2,t)-t*.25);
 float b=noise(p*vec2(12.,33.)-vec2(.8,t*1.35));
 float w=a*.62+b*.38;
 float d=max(p.x,p.y)-20.95;
 vec3 base=mix(vec3(.009,.354,.405),vec3(.004,.139,.275),smoothstep(.0,5.,d+noise(p*.6)));
 base*=.86+noise(p*1.5+t*.15)*.17+w*.16;
 base*=1.-night*.9;
 vec4 pr=viewProj*vec4(wp,1.);
 vec2 uv=pr.xy/pr.w*.5+.5;
 vec3 mir=texture2D(reflection,clamp(uv+vec2(a-.5,b-.5)*vec2(.016,.045),.003,.997)).rgb;
 float fres=pow(1.-abs(eye.y),3.);
 vec3 col=mix(base,mir,hasMirror*(.15+.59*fres));
 col+=mix(vec3(.09,.155,.17),vec3(.018,.021,.05),night)*fres;
 col+=vec3(.05,.105,.106)*(w-.47)*(1.-night*.78);
 float glitter=smoothstep(.76,.97,w)*(.19+smoothstep(.6,1.,dot(eye.xz,normalize(vec2(.9,-.5))))*1.8);
 col+=vec3(.93,.99,1.)*glitter*(1.-.89*night);
 col=mix(col,mix(vec3(.68,.83,.94),vec3(.018,.036,.10),night),smoothstep(25.,65.,length(cameraPosition-wp))*.82);
 gl_FragColor=vec4(max(vec3(.0),col),1.);
 #include <colorspace_fragment>
 }`}),r=new vt(new Sn(200,200).rotateX(-Math.PI/2),n);r.position.y=-.088,i.add(r);let s=new zt;return{uniforms:t,mirror(a,o,l){s.copy(o),s.position.y=2*r.position.y-o.position.y,s.up.set(0,-1,0),s.lookAt(l.x,2*r.position.y-l.y,l.z),s.updateMatrixWorld(),t.viewProj.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),r.visible=!1,a.setRenderTarget(e),a.render(i,s),a.setRenderTarget(null),r.visible=!0,t.hasMirror.value=1}}}function _a(i){let e={},t=new Mt;function n(s,a,o,l,c=[0,0,0]){(e[s]??(e[s]=[])).push([a,o,l,c])}function r(){let s=[];for(let[a,o]of Object.entries(e)){let l=a=="box"?new jt:a=="pine"?new $s(.55,1,6):a=="bush"?new _r(.55,0):new ss(.5,.5,1,8),c=new Un(l,new Fn({flatShading:a=="bush"}),o.length);o.forEach(([[u,d,h],[p,g,_],m,f],M)=>{t.position.set(u,d,h),t.scale.set(p,g,_),t.rotation.set(...f),t.updateMatrix(),c.setMatrixAt(M,t.matrix),c.setColorAt(M,Xn(m))}),c.receiveShadow=!0,c.castShadow=!0,i.add(c),s.push(c)}return s}return{add:n,flush:r}}function l1(i){let e=[];for(let n=0;n<6800;n++){let r=Ht()*52-12,s=Ht()*51-13,a=tu(r,s);if(a<-.006||a>3.7||r>19&&ya(s-18)<.5||r>9&&ya(s-20.8)<.28||r>20.35&&s>12&&s<21||a<.04&&bi(r*.46,s*.46)<.49&&Ht()<.88)continue;let o=(.115+Ht()*.28)*(a>.05?1.35:1);e.push({x:r,y:a,z:s,h:o,clr:Xn("#1d5937").lerp(Xn("#85ae3b"),Ht()*.88).getHex(),pin:Ht()<.54})}let t=[];return function(r){let s=new Set(r.map(o=>o.x+","+o.z));for(let o of t)i.remove(o),o.dispose(),o.geometry.dispose(),o.material.dispose();let a=_a(i);for(let{x:o,y:l,z:c,h:u,clr:d,pin:h}of e){if(s.has(Math.round(o)+","+Math.round(c)))continue;let p=u*(h?.48:.68);a.add(h?"pine":"bush",[o,l+u*.39,c],[p,u,p],d)}t=a.flush()}}function c1(i){let e=_a(i),t=(p,g,_,m,f,M,b,y)=>e.add("box",[p,g,_],[m,f,M],b,y);for(let p of[0,1]){let g=(b,y,R,T,C,P,w)=>p?t(R,y,b,P,C,T,w):t(b,y,R,T,C,P,w),_=p?12:9,m=20.94,f=m-_,M=(_+m)/2;g(M,-.109,20.72,f,.23,.44,12168343),g(M,.011,20.72,f,.02,.44,14735551),g(M,.024,20.918,f,.026,.037,16445912);for(let b=_;b<m-.2;b+=.28)g(b,.033,20.549,.18,.04,.075,5211192),g(b,.048,20.9,.012,.066,.012,5661039),!(p&&ya(b-18)<.4)&&(g(b,.086,20.574,.023,.144,.023,9852729),p?e.add("bush",[20.574,.194,b],[.155,.178,.155],5738053):e.add("bush",[b,.194,20.574],[.155,.178,.155],5738053));g(M,.074,20.9,f,.009,.01,9015961)}for(let p=0;p<3;p++){let g=11.2+p*1.45;t(g,-.05,21.97,.122,.112,2.22,11368531);for(let _=0;_<7;_++){let m=21.44+_*.24;t(g,-.034,m,.75,.058,.034,13671015);for(let f of[-1,1]){if(Ht()>.77)continue;let M=g+f*.25;t(M,-.06,m+.12,.256,.058,.094,16645087),t(M,-.024,m+.12,.156,.032,.073,2643584),t(M,-.001,m+.12,.134,.02,.071,16777215),Ht()>.42&&t(M,.095,m+.12,.008,.2,.008,11713478)}}}e.flush(),e=_a(i);let n=p=>Yi(.53,va(.012,(p-20.5)*.135));for(let p=0;p<36;p++){let g=20.5+.5*p,_=n(g+.25),m=[0,0,Math.atan((n(g+.5)-n(g))*2)];t(g+.25,_-.043,18,.509,.092,.56,11845313,m),t(g+.25,_+.003,18,.507,.013,.52,5464180,m);for(let f of[-1,1]){t(g+.25,_+.023,18+f*.254,.51,.045,.018,14741225,m),t(g+.25,_+.012,18+f*.015,.51,.004,.009,16764789,m);for(let M=0;M<3;M++)t(g+.08+M*.167,n(g+.08+M*.167)+.011,18+f*.135,.087,.003,.008,16777215,m)}p%3===1&&ya(g-28)>3.5&&t(g+.25,(_-.22)/2,18,.14,_+.17,.32,9673631)}for(let p of[25.1,31.2]){for(let g of[-1,1]){let _=[g*.085,0,0];t(p,1.76,18-g*.204,.109,4.05,.106,15657183,_),t(p,1.77,18-g*.26,.046,4,.013,16028504,_),t(p,.019,18-g*.29,.214,.405,.211,13555413);for(let m of[-1,1])for(let f=1;f<=13;f++){let M=m*f*.217,b=1.28+f*.137,y=n(p+M),R=b+.52-y,T=(b*.085-.045)*g,C=vh(M,-R,-T),P=new Mn().setFromQuaternion(new Gn().setFromUnitVectors(vh(0,1,0),C.clone().normalize()));t(p+M*.5,y+R/2,18-g*.258+T*.5,.012,C.length(),.012,16776175,[P.x,P.y,P.z])}}t(p,1.1,18,.09,.112,.556,13754341),t(p,3.525,18,.12,.15,.24,15593968)}let r=e.flush();e=_a(i);for(let p=0;p<130;p++){let g=35+Ht()*11,_=Ht()*16+8,m=tu(g,_);if(m<.02||m>.99||ya(_-18)<.7)continue;let f=Ht()**2*2+.42;t(g,m+f*.5-.2,_,.34,f+.4,.44,[8824247,16116177,13161689][p%3])}e.flush();let s=[];function a(p,g,_,m,f){let M=new en;i.add(M),M.scale.setScalar(_),M.rotation.y=m>0?0:Math.PI,M.position.set(p,-.073,g);let b=_a(M),y=(C,P,w,S,N,O)=>b.add("box",[C,P,0],[w,S,N],O);y(0,.01,.72,.123,.205,1455449),y(.01,.084,.729,.058,.211,16447726),y(-.06,.15,.51,.074,.18,3232362),y(-.06,.194,.56,.024,.202,16777215),y(-.037,.222,.334,.051,.16,11192270),y(-.037,.254,.358,.017,.16,16775137),y(-.12,.31,.015,.11,.015,16777215),y(-.16,.296,.06,.077,.118,15237707),b.flush();let R=new Sn(1.53,.042).rotateX(-Math.PI/2),T=new Vt({color:13565951,transparent:!0,opacity:.47,depthWrite:!1});for(let C of[1,-1]){let P=new vt(R,T);P.rotation.y=.18*C,P.position.set(-.51,.012,C*.211),M.add(P)}s.push({g:M,rate:f,dir:m})}a(17,23.25,.81,1,.29),a(23,24.7,1.22,-1,.33),a(12,26.52,.67,1,.47);let o=[];for(let p=0;p<32;p++){let g=p%2?-1:1;o.push({x:20.6+Ht()*15,dir:g,rate:.48+Ht()*.2,z:18+g*(Ht()>.5?.08:.185)})}let l=new Un(new jt(.138,.061,.062),new Fn,o.length);i.add(l);let c=new Mt;o.forEach((p,g)=>l.setColorAt(g,Xn([16711156,16711156,12932149,3629444,16762704,2569277][g%6])));let u=new Un(new js(.022,5,4),new Vt({color:16768909}),158);i.add(u);let d=0,h=!0;for(let p of[-1,1])for(let g=20.62;g<38.25;g+=.28)u.setMatrixAt(d++,new at().makeTranslation(g,n(g)+.06,18+p*.267));for(let p=9.1;p<=20.6;p+=.48)u.setMatrixAt(d++,new at().makeTranslation(p,.081,20.875));return u.count=d,{rebuild(p){h=p.some(g=>g.x===20&&g.z===18&&g.type==="road");for(let g of r)g.visible=h;l.visible=h},light(p){u.visible=p>.47,u.count=h?d:0},update(p){for(let{g,rate:_,dir:m}of s)g.position.x+=m*p*_,g.position.x>30&&(g.position.x=6),g.position.x<6&&(g.position.x=30);o.forEach((g,_)=>{g.x=20.51+(g.x+g.dir*g.rate*p-20.51+16)%16,c.position.set(g.x,n(g.x)+.044,g.z),c.rotation.z=g.x<24.35?.134:0,c.updateMatrix(),l.setMatrixAt(_,c.matrix)}),l.instanceMatrix.needsUpdate=!0}}}function yh(i){a1(i);let e=new Xs(12771823,.022);i.fog=e,i.background=e.color;let t=o1(i),n=c1(i),r=l1(i);return{rebuild(s){r(s),n.rebuild(s),n.light(t.uniforms.night.value)},reflect:t.mirror,update(s){t.uniforms.seaTime.value+=s,n.update(s)},setNight(s){n.light(s),t.uniforms.night.value=s,e.color.copy(Xn("#bddded")).lerp(Xn("#122545"),s)}}}var f1=`
uniform float dusk;
varying vec4 facade;
varying vec3 sitePos;
float hash3(vec3 p) {
  p=fract(p*vec3(.1031,.11369,.13787));
  p+=dot(p,p.yzx+19.19);
  return fract((p.x+p.y)*p.z);
}
float rectMask(vec2 p,vec2 b,vec2 aa) {
  vec2 m = 1.-smoothstep(b-aa,b+aa,abs(p-.5));
  return m.x*m.y;
}
`,u1=`
int kind=int(facade.z+.5);
vec2 uvB=facade.xy;
vec2 fwB=max(vec2(.001),fwidth(uvB));
vec2 aaB=min(vec2(.24),fwB*.48);
vec2 localB=fract(uvB);
float detailB=1.-smoothstep(.55,1.55,max(fwB.x,fwB.y));
if(kind>0 && kind<=4){
  float a = hash3(vec3(floor(uvB),facade.w));
  float b = hash3(vec3(floor(uvB*vec2(.333333,1.)),facade.w+28.));
  float c = hash3(vec3(floor(uvB*vec2(0.,1.)),facade.w+63.));
  vec3 ns=normalize(vViewPosition);
  vec3 refw=inverseTransformDirection(reflect(-ns,normal),viewMatrix);
  float fresnel=pow(1.-clamp(dot(ns,normal),0.,1.),3.);
  float skyline=sin(refw.x*16.+refw.z*7.+sitePos.x*6.)*.14+sitePos.y*.37+.16;
  float skyTint=smoothstep(.0,1.,skyline)*.7+.3;
  vec3 sky=vec3(.24,.55,.86)*skyTint;
  sky+=vec3(.5,.48,.42)*(.19+.54*fresnel)*smoothstep(.5,.96,sin(4.*refw.x+6.*refw.z+sitePos.y*3.));
  bool curtain = kind==1;
  vec3 glass = curtain?diffuseColor.rgb:vec3(.045,.096,.138);
  vec2 halfPane=curtain?vec2(.468,.407):(kind==2?vec2(.322,.307):kind==3?vec2(.458,.437):vec2(.451,.306));
  float frame=rectMask(localB,halfPane,aaB);
  float pane=mix(4.*halfPane.x*halfPane.y,frame,detailB);
  float reveal=mix(0.,rectMask(localB+vec2(0.,-.025),halfPane+.04,aaB)-frame,detailB);
  float variation=mix(.53,.36*a+.35*b+.29*c,detailB);
  glass*=.35+.92*variation;
  vec3 wall=curtain?mix(glass*.56,vec3(.59,.66,.69),step(.445,abs(localB.x-.5))*detailB*.32):diffuseColor.rgb;
  diffuseColor.rgb=mix(wall*(1.-reveal*.55),glass,pane);
  float roomOn=smoothstep(.46,.58,.53*a+.38*b+.09*c);
  float light=mix(.43,roomOn*(.63+.58*c),detailB);
  vec3 lamp=mix(vec3(1.63,1.02,.39),vec3(.61,1.04,1.42),smoothstep(.52,.67,b));
  float glint=pow(max(dot(refw,normalize(vec3(-.6,-.55,.7))),0.),55.);
  vec3 spec=sky*(.18+.44*fresnel+.14*variation)+vec3(1.,.81,.56)*glint*.43;
  totalEmissiveRadiance+=pane*(mix(spec*(curtain?1.:.5),light*lamp*(curtain?.78:.94)+.09*sky,dusk));
} else if(kind==5){
  totalEmissiveRadiance+=diffuseColor.rgb*(.16+2.4*dusk);
} else if(kind==6){
  float seam=rectMask(localB,vec2(.465,.438),aaB);
  diffuseColor.rgb*=mix(1.,.56+.52*seam,detailB);
} else if(kind==7){
  float band=smoothstep(.32-aaB.y,.32+aaB.y,localB.y);
  diffuseColor.rgb*=mix(1.,.62+.54*band,detailB);
} else if(kind==8){
  float bars=rectMask(localB,vec2(.455,.435),aaB);
  diffuseColor.rgb=mix(vec3(.65,.68,.74),diffuseColor.rgb,mix(.83,bars,detailB));
}
diffuseColor.rgb*=.86+.14*smoothstep(0.,.38,sitePos.y);
`;function d1(i){let e=new Fn({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.dusk=i,t.vertexShader=`attribute vec4 bay; varying vec4 facade; varying vec3 sitePos;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 facade=bay; sitePos=position;`),t.fragmentShader=t.fragmentShader.replace("void main() {",f1+`
void main() {`).replace("#include <emissivemap_fragment>",u1)},e}var{sin:Ir,cos:Lr,PI:Ji,max:h1,round:Dr}=Math,Mh=2*Ji,nu=new Map;function Sh(i){return nu.has(i)||nu.set(i,new Je(i)),nu.get(i)}var Bt=14146520,Lt=16117211,qn=13813687,Cl=14726518,wn=4476760,wi=7504266,Ma=2306109,Tn=9609901,ms=5015716,Rl=4894392,gs=16770978,Zi=14569016,iu=7840841,_e=.018,bh=[14801092,16772825,15264223,16242606,16774363,14997445],p1=[10654847,10377535,9270884,6849168,7694179,7369595],m1=[3369095,4097430,3233646,5997720,3694473,5862276,6655642,2647160],g1=[15574854,14542829,16248550,4279896,12279878,5668003,15987957],x1=[5735234,7575361,4681275,7708237,6853719,9612367,4617548],Yn=(i,e,t,n,r=0)=>{let s=i-t/2,a=i+t/2,o=e-n/2,l=e+n/2;return r?[[a,l-r],[a,o+r],[a-r,o],[s+r,o],[s,o+r],[s,l-r],[s+r,l],[a-r,l]]:[[a,l],[a,o],[s,o],[s,l]]};function sn(i,e,t,n,r=12,s=0){return Array.from({length:r},(a,o)=>[i+Lr(s-o*Mh/r)*t*.5,e+Ir(s-o*Mh/r)*n*.5])}function _1(i){let e=[],t=[],n=[],r=[],s,a,o,l,c,u,d=()=>((c=Math.imul(1664525,c)+1013904223|0)>>>0)/4294967296,h=B=>B[Math.floor(d()*B.length)],p=()=>d()<.5;function g(B,k,W,v,re,oe=0,me=0,te=0){e.push(s+o*B-l*k,W,a+l*B+o*k),t.push(v.r*re,v.g*re,v.b*re),n.push(oe,me,te,u)}function _(B,k,W,v=0,re=1,oe=1){let me=e.length/3,te=Sh(W);for(let X=0;X<B.length;X++)g(B[X][0],B[X][1],k,te,1,B[X][0]*re,B[X][1]*oe,v),X>=2&&r.push(me,me+X-1,me+X)}function m(B,k,W,v,re,oe=0,me=1,te=.065,X=.81){let Q=Sh(re);for(let A=0;A<B.length;A++){let x=(A+1)%B.length,L=B[A],G=B[x],j=k[A],J=k[x],he=e.length/3,ge=oe?h1(1,Dr(Math.hypot(G[0]-L[0],G[1]-L[1])/te)):1;u=(u+31.9)%1250,g(L[0],L[1],W,Q,X,0,0,oe),g(G[0],G[1],W,Q,X,ge,0,oe),g(J[0],J[1],W+v,Q,1,ge,me,oe),g(j[0],j[1],W+v,Q,1,0,me,oe),r.push(he,he+1,he+2,he,he+2,he+3)}}function f(B,k,W,v,re,oe,me,te=0,X=1,Q=.075,A=0,x=me){let L=Yn(B,k,v,re,A);m(L,L,W,oe,me,te,X,Q),_(L,W+oe,x)}function M(B,k,W,v,re,oe,me,te=12,X=1,Q=0,A=1){let x=sn(B,k,v,re,te),L=X===1?x:sn(B,k,v*X,re*X,te);m(x,L,W,oe,me,Q,A,.047),_(L,W+oe,me)}function b(B,k,W,v,re,oe,me=16){_(sn(B,k,v,re,me),W,oe)}function y(B,k,W,v,re,oe,me=0,te=1,X=1){_(Yn(B,k,v,re),W,oe,me,te,X)}function R(B,k,W=!1,v=h(g1)){f(B,k,_e,W?.099:.044,W?.044:.099,.021,v),f(B,k,_e+.021,W?.057:.04,W?.04:.057,.014,Ma,0,1,.06,0,v)}function T(B,k,W=1){let v=.169*W*(.78+d()*.39),re=v*(.6+d()*.21),oe=h(x1);b(B,k,_e+.004,re*.95,re*.94,5666105,7),M(B,k,_e,.018*W,.017*W,v*.51,7824717,4,.7);let me=sn(B,k,re*.71,re*.73,6),te=sn(B,k,re,re,6,.14),X=sn(B+.009,k-.009,re*.6,re*.66,6),Q=sn(B+.005,k-.006,.005,.005,6);m(me,te,_e+v*.32,v*.27,oe,0,1,.07,.39),m(te,X,_e+v*.59,v*.31,oe,0,1,.07,.82),m(X,Q,_e+v*.9,v*.12,oe,0,1,.07,.95)}function C(B=3){for(let k=0;k<B;k++)T(-.39,.36-k*.31,.77+d()*.4);T(.41,-.32,.94),T(.41,.32,.87)}function P(B=!1){f(0,0,9e-4,.999,.999,_e-9e-4,11711140,0,1,.03,0,h([13881283,12106157,12697006])),B||y(0,0,_e+.001,.93,.93,h([iu,9481569,8693336,8759394]))}function w(B,k,W,v){y(B,k,_e+.002,W,v,12237229)}function S(B,k,W,v=1){f(B,k,W,.144*v,.103*v,.061*v,wi,0,1,.04,0,Bt),f(B+.014*v,k,W+.061*v,.067*v,.072*v,.007*v,wn,7,6),b(B+.014*v,k,W+.069*v,.041*v,.043*v,7897482,8)}function N(B,k,W,v){b(B,k,W,v,v,Lt,24),b(B,k,W+.002,v*.9,v*.9,5731438,24);for(let re of[-1,1])y(B+re*v*.155,k,W+.003,v*.087,v*.49,16174705);y(B,k,W+.003,v*.31,v*.086,16174705)}function O(B,k,W,v,re,oe=wi){f(B,k,W,v+.018,re+.018,.023,Bt),y(B,k,W+.024,v-.033,re-.033,oe,6,8,8),S(B+.045,k-.035,W+.025,Math.min(1,v*2.2))}function Y(){let B=h(bh),k=h([9393723,12021072,4610154,7826273,5727344]);for(let W of[-1,1]){let v=W*.221,re=d()*.16-.134,oe=p()?.148:.218;w(v,re+.27,.198,.56-re*.5-.18),f(v,re,_e,.357,.393,oe,B,2,Dr(oe/.074),.093);let me=Yn(v,re,.398,.43),te=Yn(v,re,.2,.012);m(me,te,_e+oe,.099,k,6,6,.046),_(te,_e+oe+.099,k),f(v+W*.063,re+.196,_e,.165,.143,.074,qn,0,1,.055,0,k),f(v+W*.063,re+.266,_e,.128,.012,.056,wn,7,6),f(v-W*.073,re+.195,_e,.051,.015,.067,Ma),f(v-W*.073,re+.22,_e+.067,.107,.078,.013,Bt),p()&&R(v+W*.052,re+.34),T(v-W*.135,.358,.89),T(v,-.34,1.16)}f(0,.157,_e,.026,.614,.043,5404223)}function $(B){if(P(),B===1)return Y();let k=h(bh),W=h(p1),v=B>=3,re=v?18+Math.floor(d()*12):5+Math.floor(d()*6),oe=v?p():d()<.74,me=d(),te=d()<.66,X=oe?v?.345:.313:.586,Q=oe?.466:.526;w(0,.345,.821,.172),w(0,.415,.217,.169);for(let A of oe?[-1,1]:[0]){let x=A*.213,L=-.063+A*.051,G=re-(A===1?Math.floor(d()*re*.38):0),j=G*.072,J=_e+.094;if(f(x,L,_e,X+.026,Q+.031,.095,W,3,1,.079),f(x,L,J,X,Q,j,k,2,G,.066),f(x,L-Q*.413,J,X*.41,Q*.245,j+.065,W,4,G,.068),f(x-X*.28,L,J,.044,Q+.007,j,W),te){for(let ge=1;ge<=G;ge+=v?2:1)f(x+X*.142,L+Q*.5,J+ge*.072-.013,X*.48,.024*2,.013,Bt);f(x+X*.369,L+Q*.519,J,.014,.024*1.49,j,k)}if(me>.35)for(let he of[-1,1])f(x+he*X*.489,L,J,.021,Q+.014,j+.018,me>.77?W:Lt,2,G,.076);O(x,L,J+j,X,Q,11116172),f(x-.052,L-Q*.36,J+j+.022,X*.32,.121,.048,qn)}for(let A of[-1,1])T(A*.399,.375,.9),T(A*.328,-.386,.83),p()&&R(A*.209,.351,!0)}function ae(){let B=h([Zi,359299,4490689,12477769,16296500]);f(0,-.134,_e,.787,.454,.155,14863788,3,2,.052),f(0,.094,.139,.852,.089,.043,B,0),f(0,.142,.157,.36,.006,.012,gs,5),O(0,-.134,_e+.155,.79,.455),y(0,.293,_e+.001,.739,.23,8554888,8,14,5);for(let k=-4;k<=4;k++)d()>.38&&R(k*.072,.302);T(-.421,.35),T(.421,.35),f(-.411,.22,_e,.017,.018,.157,wn),f(-.411,.22,.15,.085,.032,.069,B,5)}function Z(B){if(P(!0),B===1)return ae();let k=B>2,W=((Math.floor(d()*5)+2*s+a+2)%5+5)%5,v=h(m1),re=h([Bt,Tn,Lt,wn,10060138]),oe=h([15185e3,8838900,14481663,7458493]),me=.206,te=_e+me;f(0,0,_e,.803,.745,.186,wn,3,2,.053,.067,qn),f(0,0,te-.02,.832,.765,.021,re,0,1,.075,.067),f(0,.364,.103,.393,.132,.014,Bt),f(0,.433,.105,.389,.009,.009,gs,5);for(let G=-1;G<=1;G++)T(G*.33,-.416,.77);T(.417,.316,.76),T(-.416,.297,.88);let Q=(k?21+Math.floor(d()*17):8+Math.floor(d()*10))*.078,A=.459+d()*.138,x=.393+d()*.141,L=(G,j,J,he,ge,Me,Ge)=>{let ve=Dr(Me/.078),we=(Ze,qe)=>Ge===1?sn(G,j,he+Ze,ge+qe,16):Yn(G,j,he+Ze,ge+qe,Ge===2?.078:0),Be=we(0,0);m(Be,Be,J,Me,v,1,ve,.044,.46);let He=we(.022,.022);m(He,He,J+Me,.023,re),_(He,J+Me+.023,wi);let Pe=we(.026,.026);if(m(Pe,Pe,J+Me-.012,.012,oe,5),Ge===0||Ge===2)for(let Ze of[-1,1])for(let qe of[-1,1])f(G+Ze*(he*.5-(Ge===2?.079:0)),j+qe*ge*.5,J,.022,.023,Me+.026,re);if(Ge===3||Ge===1)for(let Ze=4;Ze<ve;Ze+=Ge===3?4:6)m(He,He,J+Ze*.078,.015,re);S(G,j,J+Me+.024,.97),k&&Ge!==4&&(f(G-.047,j-.038,J+Me+.025,he*.414,ge*.413,.082,wn,7,8,.056,0,Tn),p()&&(M(G-.07,j-.04,J+Me+.105,.018,.018,.181,Bt,6,.3),M(G-.07,j-.04,J+Me+.28,.013,.013,.012,Zi,5,1,5)))};if(W===4)L(-.12,-.049,te,A*.64,x,Q,0),L(.134,.057,te+.002,A*.53,x*.74,Q*.72,4);else if(L(0,0,te,A,x,Q,W),W===3)for(let G=-2;G<=2;G++)for(let j of[-1,1])f(G*A*.23,j*x*.5,te,.013,.031,Q+.061,re)}function pe(){P(!0),M(0,0,_e,.856,.856,.17,ms,24,.94,3,2),M(0,0,.188,.845,.845,.032,Bt,24);let B=.22;for(let k=0;k<8;k++){let W=.645-.048*k,v=k*.175,re=sn(0,0,W,W*.872,12,v),oe=sn(0,0,W-.014,(W-.014)*.872,12,v+.168);m(re,oe,B,.396,1530233,1,5,.043,.5);for(let me=0;me<12;me+=3){let te=re[me],X=oe[me],Q=.017;m(Yn(...te,Q,Q),Yn(...X,Q,Q),B,.402,13562099)}m(oe,oe,B+.396,.019,Bt),m(oe,oe,B+.415,.007,8644607,5),_(oe,B+.422,Tn),B+=.422}M(0,0,B-.167,.302,.302,.061,Tn,20,1.52),M(0,0,B-.106,.463,.463,.126,2189441,20,.93,1,2),M(0,0,B+.02,.448,.448,.022,10809087,20,.99,5),M(0,0,B+.042,.442,.442,.093,Tn,20,.411),M(0,0,B+.135,.18,.18,.089,ms,16,.38,1,1),M(0,0,B+.224,.035,.035,.31,Bt,9,.314),M(0,0,B+.534,.018,.018,.022,Zi,6,1,5);for(let k of[-1,1])for(let W of[-1,1])T(k*.373,W*.374,1.02)}function ie(B,k,W,v){M(B,k,W,.079,.079,v*.68,9144195,9,.799);for(let re=0;re<4;re++)M(B,k,W+v*(.68+.08*re),.063,.063,v*.08,re%2?Zi:Bt,9);b(B,k,W+v+.001,.047,.047,Ma,9),M(B+.031,k,W+v,.009,.009,.009,Zi,5,1,5)}function ue(B){P(!0);let k=h([5400961,5931155,10061946,12238529]),W=.124+.047*B;f(-.07,-.081,_e,.669,.539,W,11709089,4,B+1,.072);let v=W+_e;for(let re=0;re<4;re++){let oe=-.321+re*.167;m(Yn(oe,-.081,.167,.555),Yn(oe+.06,-.081,.046,.566),v,.059,k,6,2,.052),f(oe+.061,-.081,v,.044,.546,.06,8162199,4,1,.072,0,Bt),f(oe,.189,_e,.091,.015,.086,wn,7,7)}for(let re=0;re<B;re++){let oe=-.333+re*.186;ie(.348,oe,_e,.4+.071*B)}B>=2&&(f(-.267,.237,_e,.248,.186,.121+.059*B,Lt,4,3),S(-.267,.237,_e+.121+.059*B));for(let re=0;re<4;re++){let oe=.356-re*.085;f(oe,.331,_e,.073,.161,.065,h([11355963,9798231,4613770,13219991]),6,1,.014)}B===3&&(f(-.41,-.147,_e,.092,.273,.439,Tn,7,9),f(-.411,-.147,_e+.407,.115,.315,.026,16032311)),T(-.418,.398,.724)}function ce(){P(!0),f(-.112,-.259,_e,.648,.331,.266,wi,4,3,.086),f(-.112,-.259,.284,.663,.346,.017,Tn),y(-.112,-.259,.302,.595,.26,3360352,8,16,24);for(let B of[-1,1]){let k=B*.194-.067,W=.163,v=[[.364,_e],[.348,.087],[.26,.18],[.191,.346],[.188,.412],[.224,.539]];for(let re=1;re<v.length;re++){let[oe,me]=v[re-1],[te,X]=v[re];m(sn(k,W,oe,oe,16),sn(k,W,te,te,16),me,X-me,re===1?wn:13092026,re===1?6:0,1,.02)}M(k,W,.539,.239,.239,.018,qn,16),b(k,W,.558,.207,.207,Ma,16)}ie(.351,-.318,_e,.78),ie(.351,-.133,_e,.78);for(let B=0;B<3;B++)f(.361,.083+.106*B,_e,.149,.089,.098,wn,7,7,.02,0,Tn)}function be(){P(),w(0,-.051,.856,.776),w(.031,.396,.203,.198);for(let W=0;W<2;W++)for(let v=0;v<2;v++){let re=.19-W*.391,oe=.168-v*.359;M(re,oe,_e,.333,.333,.088,Tn,18),b(re,oe,.107,.302,.302,W===v?4758948:3967126,18),f(re,oe,.108,.316,.018,.011,Bt),M(re,oe,.107,.046,.046,.031,wi,10)}f(.26,.347,_e,.308,.137,.151,Lt,4,2,.073,0,ms);let B=-.257,k=.337;M(B,k,_e,.093,.093,.302,Lt,8,.627),M(B,k,.32,.076,.076,.087,Tn,12,2.94),M(B,k,.407,.226,.226,.109,ms,12),M(B,k,.516,.241,.241,.054,Bt,12,.345),T(-.412,.367,.95),T(.416,-.385,.865)}function fe(){P(),y(0,0,_e+.002,.079,.998,qn),y(0,0,_e+.0025,.998,.073,qn),b(0,0,_e+.003,.606,.606,14799799,24),b(0,0,_e+.004,.512,.512,iu,24);for(let k=0;k<4;k++)for(let W=0;W<2;W++){let v=(k+.32+W*.36)*Ji*.5,re=Lr(v)*.402,oe=Ir(v)*.402;T(re,oe,1.11+d()*.31),T(re*.749,oe*.72,.78),W||T(Lr(v+.31)*.475,Ir(v+.31)*.475,1.32)}if(d()>.3)M(0,0,_e+.005,.405,.405,.024,Lt,24),b(0,0,_e+.03,.371,.371,5485763,24),M(0,0,_e+.03,.087,.087,.087,qn,12,.58),M(0,0,_e+.117,.048,.048,.033,Lt,12,3),b(0,0,_e+.151,.111,.111,Rl,12),M(0,0,_e+.151,.02,.02,.059,10412009,8,.38,5);else{M(0,0,_e+.005,.373,.373,.029,qn,8);for(let k=0;k<8;k++)M(Lr(k*Ji/4)*.128,Ir(k*Ji/4)*.128,_e+.034,.025,.025,.127,9912107,5);M(0,0,_e+.161,.444,.444,.054,wn,8,.58),M(0,0,_e+.215,.319,.319,.077,5464682,8,.1),M(0,0,_e+.292,.026,.026,.037,Cl,6,.14)}for(let k of[-1,1]){f(k*.183,.206,_e+.003,.093,.026,.022,9991252),f(k*.208,-.184,_e+.003,.026,.093,.022,9991252);for(let W of[-1,1])M(k*.066,W*.316,_e,.01,.01,.083,wn,5),M(k*.066,W*.316,_e+.083,.022,.022,.019,gs,6,1,5)}}function Oe(B,k,W,v,re){y(B,k,W,v,re,3773022);for(let oe=-2;oe<=2;oe++)y(B+v*oe*.2,k,W+.001,v*.1,re,5152869);for(let oe of[-1,1]){y(B+oe*v*.46,k,W+.002,.005,re*.85,Lt),y(B,k+oe*re*.416,W+.002,v*.923,.005,Lt),y(B+oe*v*.369,k,W+.002,.005,re*.39,Lt);for(let me of[-1,1])y(B+oe*v*.417,k+me*re*.188,W+.002,v*.092,.005,Lt)}b(B,k,W+.002,re*.32,re*.32,Lt,16),b(B,k,W+.003,re*.281,re*.281,iu,16),y(B,k,W+.004,.005,re*.84,Lt)}function se(){P();let B=h([12874572,14199933,12483938]),k=.291;f(0,-.214,_e,.834,.24,k,B,4,4,.077),O(0,-.214,_e+k,.831,.238,11577759),f(-.246,-.211,_e,.115,.299,k+.082,Lt,4,4),f(-.246,-.211,_e+k+.082,.128,.306,.024,wi),f(-.328,.057,_e,.172,.323,.216,B,4,3,.057,0,Bt),w(-.321,.354,.151,.292),b(.091,.189,_e+.003,.706,.488,12805195,28),b(.091,.189,_e+.004,.666,.448,Lt,28),b(.091,.189,_e+.005,.657,.439,13265241,28),Oe(.091,.189,_e+.006,.465,.286),T(-.391,.375),T(.386,.347,.989)}function de(){P(),w(0,.195,.86,.534),f(0,-.137,_e,.73,.419,.422,15988463,4,6,.055),O(0,-.137,_e+.422,.736,.425),f(-.107,-.131,_e,.412,.348,.796,Lt,4,11,.05),O(-.107,-.131,_e+.796,.412,.348),N(-.107,-.131,_e+.891,.255),f(-.107,-.131,_e+.82,.292,.29,.071,wi),f(.245,.036,_e,.157,.123,.527,Rl,1,7,.045),f(-.107,.048,_e,.174,.095,.819,Rl,1,10,.052),f(-.107,.097,.741,.118,.008,.044,Zi,5),f(-.107,.099,.741,.044,.009,.119,Zi,5),f(-.094,.166,_e,.482,.223,.118,Bt,3,1,.061),f(-.094,.168,_e+.118,.51,.253,.015,Rl),f(-.094,.297,.109,.193,.027,.023,Zi,5);for(let B=0;B<3;B++)R(.182+B*.069,.327,!1,Bt);C(3)}function Ce(){P(!0),y(0,.047,_e+.001,.878,.664,wi),f(0,-.309,_e,.741,.167,.158,ms,3,2,.051,0,Bt),f(0,-.317,.175,.769,.196,.016,Tn),y(0,-.317,.192,.676,.151,4152178,8,16,23);for(let B=-2;B<=2;B++){let k=.155*B;y(k-.05,.047,_e+.002,.009,.447,gs);for(let W of[-.119,.157])f(k+.042,W,_e,.013,.016,.101,Tn);f(k+.034,.018,.119,.086,.375,.014,8038069),B!==0&&(f(k-.019,.084,_e,.058,.249,.066,B%2?2730144:2656689,0,1,.06,0,Lt),f(k-.019,.084,_e+.032,.06,.252,.025,Ma),f(k-.019,.081,_e+.066,.048,.086,.009,Tn))}for(let B of[-1,1])T(.387*B,.36)}function xe(){P();let B=15983819,k=5081482;w(0,.224,.641,.549);for(let me=0;me<4;me++)f(0,-.031,_e+me*.011,.876-.033*me,.72-.048*me,.011,qn);let W=_e+.044;f(0,-.103,W,.719,.407,.319,B,2,4,.073),f(0,.099,W,.448,.126,.311,wn,3,3,.075),f(0,-.103,W+.313,.759,.447,.032,Lt),f(0,-.103,W+.345,.724,.418,.039,k,0,1,.076,0,wi);for(let me=-3;me<=3;me++)if(me!==0){let te=me*.069;M(te,.207,W,.06,.06,.036,qn,7),M(te,.207,W+.036,.044,.044,.217,B,7,.87),M(te,.207,W+.253,.057,.057,.031,gs,7)}f(0,.163,W+.284,.52,.183,.047,B),m(Yn(0,.163,.548,.19),Yn(0,.163,.018,.187),W+.331,.089,Cl);let v=-.101;M(0,v,W+.384,.324,.324,.092,B,20,.998,2,1),M(0,v,W+.476,.364,.364,.022,qn,20);let re=.181,oe=W+.498;for(let me=1;me<=5;me++){let te=.181*Lr(me*.281),X=.171*Ir(me*.281)+W+.498;m(sn(0,v,re*2,re*2,20),sn(0,v,te*2,te*2,20),oe,X-oe,k),re=te,oe=X}M(0,v,oe,.063,.063,.056,Cl,12,.66),M(0,v,oe+.056,.022,.022,.089,Cl,8,.089,5);for(let me of[-1,1]){for(let te=0;te<3;te++)T(me*.399,.368-te*.203,.772);f(me*.232,.398,_e,.102,.127,.037,5798461),f(me*.232,.398,_e+.037,.082,.101,.013,13071430)}}function Ae(){P(!0);let B=(oe,me)=>sn(0,0,oe,me,36),k=B(.789,.587),W=B(.965,.819),v=B(.696,.502),re=B(.634,.417);m(k,W,_e,.226,Bt,1,3,.039),m(W,W,_e+.206,.021,9553897,5),m(re.slice().reverse(),v.slice().reverse(),_e,.155,ms,7,11),m(v.slice().reverse(),W.slice().reverse(),_e+.155,.071,Lt),b(0,0,_e+.003,.743,.527,11822417,32),Oe(0,0,_e+.004,.423,.285);for(let oe of[-1,1])for(let me of[-1,1])M(.34*oe,.291*me,_e,.019,.019,.317,wn,6,.571),f(.34*oe,.291*me,_e+.317,.104,.031,.044,gs,5)}let ke={home:$,shop:Z,tower:pe,factory:ue,power:ce,water:be,park:fe,school:se,hospital:de,bus:Ce,hall:xe,stadium:Ae};for(let[B,k,W,v,re]of i)s=B,a=k,o=Dr(Lr(re*Ji/2)),l=Dr(Ir(re*Ji/2)),c=(Math.imul(B+17,73856093)^Math.imul(k+31,19349663))>>>0,u=d()*100,ke[W](v);let ze=new Ut;return ze.setAttribute("position",new ot(e,3)),ze.setAttribute("color",new ot(t,3)),ze.setAttribute("bay",new ot(n,4)),ze.setIndex(r),ze.computeVertexNormals(),ze.computeBoundingBox(),ze.computeBoundingSphere(),ze}function v1(i,e){let t={value:0},n=new Qt({uniforms:{elapsed:t,dusk:e},transparent:!0,depthWrite:!1,vertexShader:`
      uniform float elapsed;
      attribute vec2 phase;
      varying vec2 coord;
      varying float age;
      varying float beacon;
      void main(){
        coord=uv;
        beacon=phase.y;
        age=fract(phase.x+elapsed*.27);
        vec3 p=position;
        float size=.077;
        if(beacon<.5){
          p+=vec3(-.375*age*age,age*.522,.11*age);
          p.x+=sin(phase.x*80.+elapsed*1.17)*.054*age;
          p.z+=cos(phase.x*58.+elapsed*.97)*.079*age;
          size=.031+.143*age;
        }
        vec4 center=modelViewMatrix*vec4(p,1.);
        center.xy+=coord*size;
        gl_Position=projectionMatrix*center;
      }
    `,fragmentShader:`
      uniform float elapsed,dusk;
      varying float age;
      varying float beacon;
      varying vec2 coord;
      void main(){
        float r=length(coord);
        float falloff=1.-smoothstep(.06,1.,r);
        float opacity=smoothstep(.0,.11,age)*(1.-smoothstep(.17,.98,age))*.255;
        vec3 smoke=mix(vec3(.87,.91,.95),vec3(.09,.12,.21),dusk);
        gl_FragColor=vec4(smoke,opacity*falloff);
        if(beacon>.5){
          float pulse=smoothstep(.4,.99,cos(elapsed*3.7));
          gl_FragColor=vec4(2.2,.046,.018,pulse*falloff*falloff*(.44+.56*dusk));
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),r=new vt(new Ut,n);r.frustumCulled=!1,r.raycast=()=>{},r.visible=!1,i.add(r);function s(a){let o=[],l=[],c=[],u=[];function d(p,g,_,m,f){let M=o.length/3;for(let b=0;b<4;b++)o.push(p,g,_),l.push(m,f);c.push(-1,-1,1,-1,1,1,-1,1),u.push(M,M+1,M+2,M,M+2,M+3)}for(let p of a.values())for(let[g,_,m,f,M]of p){if(m==="tower"&&d(g,4.151,_,0,1),m!=="power"&&m!=="factory")continue;let b=Dr(Lr(M*Ji/2)),y=Dr(Ir(M*Ji/2)),R=m==="power",T=R?.351:.348,C=R?-.318:-.333,P=_e+(R?.78:.4+.071*f);for(let w=0;w<11;w++)d(g+b*T-y*C,P,_+y*T+b*C,w/11+(g*.33+_*.35)%1,0)}let h=new Ut;h.setAttribute("position",new ot(o,3)),h.setAttribute("phase",new ot(l,2)),h.setAttribute("uv",new ot(c,2)),h.setIndex(u),r.geometry.dispose(),r.geometry=h,r.visible=u.length>0}return{rebuild:s,update(a){t.value+=a}}}var y1=new Set(["home","shop","tower","factory","power","water","park","school","hospital","bus","hall","stadium"]);function wh(i){let e=new en,t=new Map,n={value:0},r=d1(n),s=v1(i,n);e.name="Architecture",i.add(e);function a(l){let c=new Set,u=new Map;for(let d of l)d.type==="road"&&c.add(d.x+","+d.z);for(let{x:d,z:h,type:p,level:g=1}of l){if(!y1.has(p))continue;let _=c.has(d+","+(h+1))?0:c.has(d+1+","+h)?-1:c.has(d-1+","+h)?1:c.has(d+","+(h-1))?2:0,m=Math.floor(d/10)+","+Math.floor(h/10);u.has(m)||u.set(m,[]),u.get(m).push([d,h,p,g,_])}s.rebuild(u);for(let[d,h]of t)u.has(d)||(e.remove(h.mesh),h.mesh.geometry.dispose(),t.delete(d));for(let[d,h]of u){let p=JSON.stringify(h),g=t.get(d);if(g?.token===p)continue;g&&(e.remove(g.mesh),g.mesh.geometry.dispose());let _=new vt(_1(h),r);_.castShadow=_.receiveShadow=!0,_.name="District "+d,e.add(_),t.set(d,{token:p,mesh:_})}}function o(l){n.value=l}return{rebuild:a,setNight:o,group:e,update:s.update}}var $i=[1,0,-1,0],Ki=[0,1,0,-1],Pl=.007;function Il(i){let e=i|0;return()=>((e=Math.imul(e,1664525)+1013904223|0)>>>0)/4294967296}function Th(i=!1){let e=Il(757),t=i?64:128,n=new Uint8Array(t*t*4);for(let s=0;s<t;s++)for(let a=0;a<t;a++){let o=(s*t+a)*4;n[o]=n[o+1]=n[o+2]=i?255:205+Math.floor((e()+e())*25),n[o+3]=i?255*Math.pow(Math.max(0,1-Math.hypot(a-31.5,s-31.5)/32),2):255}let r=new Hi(n,t,t);return i||(r.wrapS=r.wrapT=Vi),r.magFilter=Kt,r.minFilter=Bn,r.generateMipmaps=!0,r.needsUpdate=!0,r}var xs=new Je,ru=class{constructor(){As(this,"pos",[]);As(this,"rgb",[]);As(this,"uv",[]);As(this,"index",[])}frame(e,t,n=0){this.x=e,this.z=t,this.a=$i[n],this.b=Ki[n]}ribbon(e,t,n,r,s,a,o=n,l=r){let c=this.pos.length/3;xs.set(s);for(let u=0;u<4;u++){let d=u<2?e:t,h=u===0?n:u===1?r:u===2?o:l,p=this.x+this.a*d-this.b*h,g=this.z+this.b*d+this.a*h;this.pos.push(p,a,g),this.rgb.push(xs.r,xs.g,xs.b),this.uv.push(p*2,g*2)}this.index.push(c,c+1,c+2,c+2,c+1,c+3)}geometry(){let e=new Ut;return e.setAttribute("position",new ot(this.pos,3)),e.setAttribute("color",new ot(this.rgb,3)),e.setAttribute("uv",new ot(this.uv,2)),e.setIndex(this.index),e.computeVertexNormals(),e}};function Ll(i){return i>=.28?3:2}function Ah(i,e){let t=Ll(i);return .008+(Math.min(e,t-1)+.5)*(i-.023)/t}function M1(i,e,t,n){let r=e*12+t*3+n;if(i.paths[r])return i.paths[r];let s=Ah(i.width[e],n),a=Ah(i.width[t],n),o=i.x+.5*$i[e]+s*Ki[e],l=i.z+.5*Ki[e]-s*$i[e],c=i.x+.5*$i[t]-a*Ki[t],u=i.z+.5*Ki[t]+a*$i[t],d=(t-e+4)%4,h=d===0?.735:d===2?.35:d===3?.355:.552285*(.5+(s+a)*.5),p=o-h*$i[e],g=l-h*Ki[e],_=c-h*$i[t],m=u-h*Ki[t],f=[],M=0;for(let b=0;b<=24;b++){let y=b/24,R=1-y,T=R*R*R,C=3*R*R*y,P=3*R*y*y,w=y*y*y,S=o*T+p*C+_*P+c*w,N=l*T+g*C+m*P+u*w;b&&(M+=Math.hypot(S-f[b-1].x,N-f[b-1].z)),f.push({x:S,z:N,dist:M})}return i.paths[r]={node:i,entry:e,exit:t,length:M,samples:f,turn:d}}function Eh(i,e,t,n){let r=(e+2)%4,s=e;if(i.edges.length>1)if(i.links[r]&&n()<.65)s=r;else do s=i.edges[Math.floor(n()*i.edges.length)];while(s===e);return M1(i,e,s,t)}function Ch(i){let e=i.route.samples,t=0,n=24;for(;n-t>1;){let l=t+n>>1;e[l].dist<i.dist?t=l:n=l}let r=e[t],s=e[n],a=1/(s.dist-r.dist),o=(i.dist-r.dist)*a;i.x=r.x+(s.x-r.x)*o,i.z=r.z+(s.z-r.z)*o,i.dx=(s.x-r.x)*a,i.dz=(s.z-r.z)*a}function Rh(i){let e=new en;e.name="Boulevards",i.add(e);let t=new Fn,n=new Fn({vertexColors:!0,map:Th()}),r=Th(!0),s=new Vt({map:r,transparent:!0,depthWrite:!1,blending:aa}),a=new Vt,o=new Vt({map:r,transparent:!0,depthWrite:!1,opacity:.8,color:1053473}),l=[new Vt,new Vt],c=new jt,u=new _r(1,0),d=new Sn().rotateX(-Math.PI/2),h=new Mt,p=new at,g=[],_=0,m=0,f=Il(971),M,b,y,R,T;function C($,ae,Z,pe=!1,ie=!0,ue=!1){let ce=new Un($,ae,Z);return ce.castShadow=pe,ce.receiveShadow=ie,ue&&(ce.instanceMatrix.setUsage(wf),ce.frustumCulled=!1),ae===s&&(ce.renderOrder=3),e.add(ce),ce}function P(){for(let $ of e.children)$.isInstancedMesh&&$.dispose();e.clear(),M?.dispose(),M=null,g=[],b=y=R=T=null}function w($){P(),f=Il(971);let ae=$.filter(B=>B.type==="road").map(({x:B,z:k,level:W})=>({x:B,z:k,r:W>=2?.301:.243,paths:[],edges:[],links:[],width:[]}));if(!ae.length)return;let Z=(B,k)=>B+","+k,pe=new Map(ae.map(B=>[Z(B.x,B.z),B]));for(let B of ae){for(let k=0;k<4;k++){let W=pe.get(Z(B.x+$i[k],B.z+Ki[k]));W&&(B.links[k]=W,B.edges.push(k),B.width[k]=Math.min(B.r,W.r))}B.cross=B.edges.length>=3,B.straight=B.edges.length===2&&B.edges[1]-B.edges[0]===2}let ie=[],ue=new ru;function ce(B,k,W=!1){let v=[];return ie.push({geo:B,material:k,cast:W,entries:v}),function(re,oe,me,te,X,Q,A,x=0){h.position.set(ue.x+ue.a*re-ue.b*me,oe,ue.z+ue.b*re+ue.a*me),h.rotation.set(0,x-Math.atan2(ue.b,ue.a),0),h.scale.set(te,X,Q),h.updateMatrix(),v.push([h.matrix.clone(),A])}}let be=ce(c,t,!0),fe=ce(u,t,!0),Oe=ce(c,a),se=ce(d,s),de=ce(d,o),Ce=l.map(B=>ce(c,B)),xe=ue.ribbon.bind(ue);for(let B of ae){let Q=function(x,L,G=!1){let j=(.82+re()*.33)*(G?.73:1),J=[5276739,6725703,8301125,4096592,6590011,3636293][Math.floor(re()*6)];de(x,.0103,L,j*.225,1,j*.19,15658734),be(x,.061*j,L,.014,j*.116,.014,6836797),fe(x,.151*j,L,.078*j,.094*j,.079*j,J,re()*3),fe(x+.032,.136*j,L-.021,.055*j,.054*j,.051*j,J,re()*3),fe(x-.033,.156*j,L+.024,.051*j,.064*j,.046*j,J,re()*3)},A=function(x,L,G,j=!1){be(x,.025,L,.018,.034,.018,5464166),be(x,.104,L,.007,.195,.007,7700872),be(x,.201,L-.03,.006,.005,.071,6911873),be(x,.201,L-.069,.018,.008,.035,6714747),Oe(x,.196,L-.069,.015,.005,.03,16772036),se(x,.0102,L-.099,.49,1,.36,16764800),j&&(be(x,.129,L-.022,.018,.049,.024,1582119),Ce[G%2](x+.01,.13,L-.022,.006,.019,.016,16777215))},{x:k,z:W,r:v}=B,re=Il(Math.imul(k+309,73856093)^Math.imul(W+123,19349663)),oe=9349986,me=4739162,te=13157817,X=15592157;ue.frame(k,W),xe(-.5,.5,-.5,.5,te,.005),B.straight||xe(-v,v,-v,v,me,Pl);for(let x=0;x<4;x++){if(ue.frame(k,W,x),!B.links[x]){if(k===20&&W===18&&x===0){xe(v,.5,-v,v,me,Pl,-.26,.26),xe(v,.5,-.005,.005,15842638,.0083);continue}B.straight||(xe(v,v+.013,-v,v,X,.008),xe(v+.036,.461,-v+.02,v-.02,oe,.0083),Q((v+.46)/2,.095),Q((v+.46)/2,-.099,!0));continue}let L=B.width[x],G=B.straight?0:v,j=Ll(v),J=.00825;xe(G,.5,-v,v,me,Pl,-L,L);for(let he of[-1,1]){let ge=he*v,Me=he*L,Ge=(we,Be,He,Pe)=>xe(G,.5,ge+we,ge+Be,He,Pe,Me+we,Me+Be);Ge(Math.min(0,he*.012),Math.max(0,he*.012),X,.0083),Ge(Math.min(0,-he*.011),Math.max(0,-he*.011),3160644,.0076),Ge(-he*.016-.0027,-he*.016+.0027,X,J);for(let we=1;we<j;we++){let Be=he*(.008+we*(v-.023)/j),He=he*(.008+we*(L-.023)/Ll(L)),Pe=B.cross?1:B.straight?4:2;if(!(we>=Ll(L)))for(let Ze=0;Ze<Pe;Ze++){let qe=(Ze+.08)/Pe,dt=(Ze+.53)/Pe,V=Be+(He-Be)*qe,F=Be+(He-Be)*dt,I=G+qe*(.5-G),U=G+dt*(.5-G);B.cross&&(I=.444,U=.492),xe(I,U,V-.0034,V+.0034,15263965,J,F-.0034,F+.0034)}}let ve=he*.0066;if(xe(B.cross?v+.085:G,.5,ve-.003,ve+.003,15842638,J),B.straight){xe(.022,.478,Math.min(he*(v+.067),he*.452),Math.max(he*(v+.067),he*.452),oe,.0086,Math.min(he*(L+.067),he*.452),Math.max(he*(L+.067),he*.452));for(let Be=0;Be<4;Be++){let He=(Be+.5)*.125;xe(He,He+.006,Math.min(he*(v+.017),he*.498),Math.max(he*(v+.017),he*.498),11645349,.0063)}Q(.116,he*(v+.458)/2+he*.026),Q(.381,he*((L+.458)/2+.026),re()<.33);let we=re()<.5?6851389:8166994;be(.255,.026,he*(v+.112),.113,.036,.051,we),he===1&&A(.244,he*(v+.035),x)}}if(B.cross){let he=j===3?16:12;for(let ge=0;ge<he;ge++){let Me=-v+.019+(2*v-.038)*ge/he;xe(v+.014,v+.066,Me,Me+.021,16315881,J+8e-5)}xe(v+.088,v+.099,-v+.017,-.013,16447470,J+1e-4)}}if(!B.straight)for(let x=0;x<4;x++)ue.frame(k,W,x),xe(v+.05,.464,v+.052,.462,oe,.0085),B.links[x]&&B.cross?(A(v+.045,v+.044,x,!0),Q(.408,.407,!0)):(Q((v+.49)/2,(v+.49)/2),B.links[x]&&A(v+.036,v+.029,x))}M=ue.geometry();let Ae=new vt(M,n);Ae.receiveShadow=!0,e.add(Ae);for(let{geo:B,material:k,cast:W,entries:v}of ie){if(!v.length)continue;let re=C(B,k,v.length,W,k===t);v.forEach(([oe,me],te)=>{re.setMatrixAt(te,oe),re.setColorAt(te,xs.set(me))})}let ke=[15527399,16382451,15199725,2239030,2375265,3235481,9021359,10988462,14959924,1619355,16166701],ze=0;for(let B of ae){if(!B.edges.length||g.length>=132)continue;let k=B.cross?1:f()<(B.r>.28?.73:.39)?2:1;for(let W=0;W<k;W++){let v=B.edges[Math.floor(f()*B.edges.length)],re=Math.floor(f()*3),oe=Eh(B,v,re,f),me=f(),te=me<.08,X=!te&&me<.17,Q=te?f()>.5?308927:15155499:ke[Math.floor(f()*ke.length)],A={id:g.length,route:oe,rank:re,speed:0,max:(.285+f()*.137)*(te||X?.86:1),dist:oe.length*(W?.76:.14+f()*.29),parts:[],length:te?.208:X?.146:.105};if(Ch(A),g.some(j=>Math.hypot(A.x-j.x,A.z-j.z)<(A.length+j.length)*.55))continue;let x=(j,J,he,ge,Me,Ge,ve)=>A.parts.push({x:j,y:J,z:he,l:ge,h:Me,w:Ge,c:ve}),L=A.length,G=te||X?.058:.048;for(let j of[-1,1])x(j*L*.306,.009,0,.018,.017,G+.002,1448736);if(x(0,.021,0,L,.023,G,Q),te){x(0,.045,0,L*.99,.027,G*.99,1852245),x(0,.06,0,L,.008,G,16053738),x(-.017,.066,0,.081,.006,.042,12175301);for(let j of[-1,0,1])x(j*.053,.045,0,.004,.028,G,Q)}else X?(x(.05,.04,0,.043,.022,G*.95,2243655),x(.05,.054,0,.045,.008,G,Q),x(-.024,.046,0,.098,.053,G,14804447)):(x(-.004,.036,0,.067,.017,G*.915,1651522),x(-.005,.046,0,.049,.006,G*.87,Q),Q===16166701&&x(0,.051,0,.012,.006,.028,16775910));ze+=A.parts.length,g.push(A)}}g.length&&(b=C(c,t,ze,!1,!0,!0),y=C(c,a,g.length*4,!1,!1,!0),R=C(d,s,g.length,!1,!1,!0),T=C(d,o,g.length,!1,!1,!0),S(!0),N(_))}function S($=!1){let ae=0,Z=0;for(let pe=0;pe<g.length;pe++){let ie=g[pe],{x:ue,z:ce,dx:be,dz:fe,length:Oe}=ie,se=(de,Ce,xe,Ae,ke,ze,B,k,W)=>{p.set(be*ze,0,-fe*k,ue+be*xe-fe*ke,0,B,0,Pl+.003+Ae,fe*ze,0,be*k,ce+fe*xe+be*ke,0,0,0,1),de.setMatrixAt(Ce,p),$&&de.setColorAt(Ce,xs.set(W))};for(let de of ie.parts)se(b,ae++,de.x,de.y,de.z,de.l,de.h,de.w,de.c);for(let de=-1;de<=1;de+=2)se(y,Z++,Oe*.5,.024,de*.016,.006,.009,.013,16774619),se(y,Z++,-Oe*.5,.024,de*.016,.006,.008,.012,16721953);se(R,pe,Oe*.5+.065,.002,0,.24,1,.114,15201791),se(T,pe,-.006,.001,.006,Oe*2,1,.118,16777215)}b.instanceMatrix.needsUpdate=y.instanceMatrix.needsUpdate=R.instanceMatrix.needsUpdate=T.instanceMatrix.needsUpdate=!0}function N($){_=$,s.opacity=$*1.35,s.visible=$>.02,a.color.setScalar(.8+$*2.5)}function O($){m+=$;let ae=Math.floor(m/6)%2;l[ae].color.setHex(1507192),l[1-ae].color.setHex(16724e3);for(let Z of g){let{node:pe,entry:ie,exit:ue,length:ce,turn:be}=Z.route,fe=Z.max*(be===2?1:be===0?.54:.82);if(pe.cross&&ae!==ie%2){let Oe=Math.max(.02,.5-pe.r-.097-Z.length/2);Z.dist<=Oe+.005&&(fe=Math.min(fe,Math.max(0,(Oe-Z.dist)*6)))}for(let Oe of g){if(Oe===Z)continue;let se=Oe.x-Z.x,de=Oe.z-Z.z;if(se*se+de*de>.17)continue;let Ce=se*Z.dx+de*Z.dz;Ce<=0||Math.abs(de*Z.dx-se*Z.dz)>.047||Oe.dx*Z.dx+Oe.dz*Z.dz<.3||se*Oe.dx+de*Oe.dz<0&&Oe.id>Z.id||(fe=Math.min(fe,Math.max(0,(Ce-(Z.length+Oe.length)*.5-.023)*4)))}Z.speed=Math.min(fe,Z.speed+$*.37),Z.dist+=Z.speed*$,Z.dist>=ce&&(Z.dist-=ce,Z.route=Eh(pe.links[ue],(ue+2)%4,Z.rank,f)),Ch(Z)}}function Y($){if(!g.length||$<=0)return;let ae=Math.min(.6,$);for(;ae>0;){let Z=Math.min(ae,.06);O(Z),ae-=Z}S()}return N(0),O(0),{rebuild:w,setNight:N,update:Y}}var{PI:su,sin:ri,cos:_s,max:Uh,min:ou,abs:au,hypot:Ph,round:Ih,atan2:Lh,exp:Dh}=Math,vs=(i,e,t)=>Uh(e,ou(t,i)),Ur=i=>new Je(i),Dl=(...i)=>new K(...i);function Fh(i,e,t,n=!0){let r={antialias:!0,alpha:!1,powerPreference:"high-performance"},s=i.getContext("webgl2",r);if(!s)throw new Error("WebGL 2 unsupported");let a=new wl({canvas:i,context:s,...r});a.shadowMap.enabled=!0,a.shadowMap.type=sa,a.shadowMap.autoUpdate=!1;let o=new qs,l=new zt(39,1,.06,126),c=new ia("#fff0d6",2.25),u=new ta("#eff9ff","#cad7ef",1.8);o.add(c,u,c.target),c.target.position.set(14,0,15),c.position.set(-2,18,20),c.castShadow=!0;let d=c.shadow;d.mapSize.setScalar(2048),d.bias=-22e-5,d.normalBias=.009,d.radius=1.45,Object.assign(d.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:58}),d.camera.updateProjectionMatrix();let h=yh(o),p=wh(o),g=Rh(o),_=-1,m=0,f=!0,M=0,b=n,y=!1;function R(X){_=X,f=!0,c.color.copy(Ur("#fff2dc")).lerp(Ur("#86aeff"),X),c.intensity=2.6-2.26*X,u.color.copy(Ur("#dbecff")).lerp(Ur("#6088e3"),X),u.groundColor.copy(Ur("#cbd6e9")).lerp(Ur("#394777"),X),u.intensity=1.53-X*.94;for(let Q of[h,g,p])Q.setNight(X)}R(0);function T(X,Q=!0){p.rebuild(X.tiles),h.rebuild(X.tiles),Q&&g.rebuild(X.tiles),a.shadowMap.needsUpdate=!0,f=!0}let C=Dl(),P=new ra,w=new Ln(Dl(0,1,0),0),S=()=>({x:15.12,z:16.76,dist:innerWidth<innerHeight*.86?17.1:14.6,yaw:.645,pitch:.651}),N=S(),O={...N},Y=N.pitch,$=!1,ae=!1;function Z(){let X=i.clientWidth||innerWidth,Q=i.clientHeight||innerHeight;l.aspect=X/Q,l.fov=l.aspect<.9?44:39,l.updateProjectionMatrix(),a.setPixelRatio(ou(devicePixelRatio||1,b?2:1,Math.sqrt((b?215e4:89e4)/(X*Q)))),a.setSize(X,Q,!1),f=!0}function pe(X=ae){ae=X,O=S(),ae&&(O.x=14,O.z=17.4,O.dist*=.77),Y=O.pitch,$&&(O.pitch=1.19)}function ie(){C.set(N.x,.12,N.z);let X=N.dist*_s(N.pitch);l.position.set(N.x+ri(N.yaw)*X,.12+N.dist*ri(N.pitch),N.z+_s(N.yaw)*X),l.lookAt(C),l.updateMatrixWorld(),t(N.yaw),f=!0}Z(),ie(),addEventListener("resize",Z);function ue(X,Q,A=0){let x=Dl(X,A,Q).project(l);return{x:(x.x+1)*i.clientWidth*.5,y:(1-x.y)*i.clientHeight*.5}}function ce(X,Q,A=!1){if(P.setFromCamera({x:2*X/i.clientWidth-1,y:1-2*Q/i.clientHeight},l),A){let x=P.intersectObject(p.group,!0)[0];if(x)return x.point}return P.ray.intersectPlane(w,Dl())}function be(X){O.dist=vs(O.dist*X,4.4,36)}let fe=new Map,Oe=null,se=!1;function de(){let[X,Q]=[...fe.values()];return{d:Uh(3,Ph(X.x-Q.x,X.y-Q.y)),ang:Lh(Q.y-X.y,Q.x-X.x),x:(X.x+Q.x)/2,y:(X.y+Q.y)/2}}function Ce(X){O.pitch=vs(O.pitch+X,.29,1.54),$||(Y=O.pitch)}function xe(X,Q){let A=N.dist*2*Math.tan(l.fov*su/360)/i.clientHeight;X*=A,Q*=A/ri(N.pitch),O.x=vs(O.x-X*_s(N.yaw)-Q*ri(N.yaw),0,30),O.z=vs(O.z+X*ri(N.yaw)-Q*_s(N.yaw),0,23)}i.addEventListener("pointerdown",X=>{i.setPointerCapture(X.pointerId),fe.set(X.pointerId,{x:X.clientX,y:X.clientY}),fe.size==1?(Oe={x:X.clientX,y:X.clientY,rotate:X.button===2||X.shiftKey},se=!1):se=!0}),i.addEventListener("pointermove",X=>{let Q=fe.get(X.pointerId);if(!Q)return;let A=X.clientX,x=X.clientY;if(fe.size===2){let L=de();fe.set(X.pointerId,{x:A,y:x});let G=de();be(L.d/G.d),O.yaw+=Lh(ri(G.ang-L.ang),_s(G.ang-L.ang)),Ce((G.y-L.y)*.005)}else if(fe.size===1){if(!se&&Ph(Oe.x-A,Oe.y-x)<6)return;se=!0,Oe.rotate?(O.yaw-=(A-Q.x)*.008,Ce((x-Q.y)*.006)):xe(A-Q.x,x-Q.y),fe.set(X.pointerId,{x:A,y:x})}}),i.addEventListener("pointerup",X=>{if(fe.has(X.pointerId)&&(fe.delete(X.pointerId),!se&&!Oe.rotate)){let Q=ce(X.clientX,X.clientY,!$);Q&&e(Ih(Q.x),Ih(Q.z))}}),i.onpointercancel=i.onlostpointercapture=X=>{fe.delete(X.pointerId)&&(se=!0)},i.oncontextmenu=X=>X.preventDefault(),i.addEventListener("wheel",X=>{X.preventDefault(),be(Dh(vs(X.deltaY,-150,150)*.002))},{passive:!1});let Ae=new en;o.add(Ae);let ke=new vt(new jt(1.015,.048,1.015),new Vt({color:1635261,transparent:!0,opacity:.36,depthWrite:!1,depthTest:!1})),ze=new Zs(new Ks(new jt(1,.052,1)),new rs({color:"#eaffff",transparent:!0,opacity:.98,depthTest:!1}));ke.renderOrder=18,ze.renderOrder=19,o.add(ke,ze),ke.visible=ze.visible=!1;function B(X,Q,A=!1){ze.visible=ke.visible=X!=null,X!=null&&(ze.position.set(X,.062,Q),ke.position.copy(ze.position),ke.material.color.set(A?"#ff613f":"#06f6bd"))}let k=new Sn(.938,.938).rotateX(-Math.PI/2);function W(X,Q,A,x){for(;Ae.children.length;){let J=Ae.children[0];J.material.dispose(),J.dispose(),Ae.remove(J)}let L=!!Q||!!A;if(L!==$&&(O.pitch=L?1.21:Y,$=L),!$)return;let G=[],j=[];for(let J=0;J<32;J++)for(let he=0;he<32;he++){if(!ii(J,he))continue;let ge=x.local[J+","+he],Me;if(A){if(!ge)continue;if(A==="network")Me=ge.online?"#1deaba":"#ff422d";else{if(ge.green===void 0)continue;let ve=A==="pollution"?100-ge.pollution:ge[A];Me=ve<36?"#ff4927":ve<70?"#ffbc18":"#00f5a4"}}else if(Q==="remove"){if(!ge||!rn(X,J,he,Q).ok)continue;Me="#fd6047"}else{if(ge)continue;Me=rn(X,J,he,Q).ok?Q==="road"?"#4ad5ff":"#35ffba":"#f9ffff"}(Me==="#f9ffff"?G:j).push([J,he,Me])}for(let[J,he]of[[G,.135],[j,A?.54:Q==="remove"?.26:.59]]){if(!J.length)continue;let ge=new Un(k,new Vt({transparent:!0,opacity:he,depthWrite:!1,depthTest:!1}),J.length);ge.renderOrder=12,J.forEach(([Me,Ge,ve],we)=>{ge.setMatrixAt(we,new at().makeTranslation(Me,.035,Ge)),ge.setColorAt(we,Ur(ve))}),Ae.add(ge)}}let v=new Un(new jt(.054,.054,.054),new Vt({color:16773038,transparent:!0}),28);v.visible=!1,v.frustumCulled=!1,o.add(v);let re=1,oe=null;function me(X,Q){oe={x:X,z:Q},re=0,v.visible=!0}function te(X,Q){y&&(O.yaw+=X*.088),au(_-m)>.001&&R(_+vs(m-_,-X*1.25,X*1.25));let A=!1;for(let x in N){let L=O[x]-N[x];au(L)>1e-4&&(N[x]+=L*(1-Dh(-X*(fe.size?32:11))),A=!0)}if(A&&ie(),v.visible)if(re+=X*1.36,re>=1)v.visible=!1;else{let x=new Mt;for(let L=0;L<28;L++){let G=.5+re*(.22+ri(L)*.16);x.position.set(oe.x+ri(L*1.86)*G,(.15+1.5*au(ri(L*3.7)))*ri(su*re),oe.z+_s(L*1.86)*G),x.rotation.set(L,re*7,L*re),x.updateMatrix(),v.setMatrixAt(L,x.matrix)}v.instanceMatrix.needsUpdate=!0,v.material.opacity=1-re}if(g.update(Q),h.update(Q),p.update(Q),M+=X,f&&(!A||M>.16)&&!fe.size){Ae.visible=!1;let x=ke.visible;ze.visible=ke.visible=!1,h.reflect(a,l,C),ze.visible=ke.visible=x,Ae.visible=!0,f=!1,M=0}a.render(o,l)}return{update:te,home:pe,rebuild:T,project:ue,select:B,overlay:W,zoom:be,celebrate:me,tour(X){y=X,X?(O.pitch=.39,O.dist=innerHeight>innerWidth?16.2:12.8,O.x=ae?14:15,O.z=ae?17.6:16):pe()},rotate(X){O.yaw+=X*su/4},view(){O.pitch=O.pitch>.88?.43:1.29,$||(Y=O.pitch)},night(X){m=X?1:0},high(X){b=X,Z()},locate(X,Q){O.x=X,O.z=Q,O.dist=ou(O.dist,12.5)},pan:xe}}var{PI:ji,sin:Qi,cos:Fr,atan2:Nh,hypot:lu,max:An,min:Ul,abs:Bh,round:Ti,floor:kh,exp:Oh}=Math,Nr=(i,e,t)=>An(e,Ul(i,t)),Ct=(i,e=0)=>{let t=Qi(i*661.17+e*173.83)*5838.14;return t-kh(t)},Sa=[[1,0],[0,1],[-1,0],[0,-1]];function zh(i,e,t,n=!0){let r=i.getContext("2d",{alpha:!1}),s=document.createElement("canvas"),a=document.createElement("canvas"),o=s.getContext("2d",{alpha:!1}),l=a.getContext("2d"),c=r,u=1,d=1,h=1,p=1,g=1,_=1,m=1,f=0,M=0,b=n,y=!0,R=!1,T=!1,C=!1,P=null,w=0,S=null,N=[],O=[],Y=new Map,$=[],ae=[],Z=[],pe=[],ie=()=>({x:15.1,z:16.72,dist:u<d*.86?17.1:14.6,yaw:.645,pitch:.651}),ue=ie(),ce={...ue},be=ue.pitch;function fe(F,I,U=0){let D=F-ue.x,z=I-ue.z;return{x:u*.5+p*(D*f-z*M),y:d*.5+g*(D*M+z*f)-_*(U-.12)}}function Oe(F,I){let U=(F-u*.5)/p,D=(I-d*.5-_*.12)/g;return{x:ue.x+U*f+D*M,z:ue.z-U*M+D*f}}function se(){f=Fr(ue.yaw),M=Qi(ue.yaw),p=d/ue.dist/(u<d*.86?.806:.71),g=p*Qi(ue.pitch),_=p*Fr(ue.pitch),m=An(.45,p/84),t(ue.yaw),y=!0}function de(){u=i.clientWidth||innerWidth,d=i.clientHeight||innerHeight,h=Ul(devicePixelRatio||1,b?2:1,Math.sqrt((b?175e4:835e3)/(u*d)));for(let F of[i,s,a])F.width=Ti(u*h),F.height=Ti(d*h);for(let F of[r,o,l])F.setTransform(h,0,0,h,0,0);se()}de(),ue=ie(),ce={...ue},se(),addEventListener("resize",de);function Ce(F=C){C=F,ce=ie(),C&&(ce.x=14,ce.z=17.4,ce.dist*=.77),be=ce.pitch,T&&(ce.pitch=1.21)}let xe=F=>ce.dist=Nr(ce.dist*F,4.4,36);function Ae(F){ce.pitch=Nr(ce.pitch+F,.32,1.54),T||(be=ce.pitch)}function ke(F,I){ce.x=Nr(ce.x-f*F/p-M*I/g,0,30),ce.z=Nr(ce.z+M*F/p-f*I/g,0,23)}function ze(F,I,U){let D=!1;for(let z=0,le=F.length-1;z<F.length;le=z++){let Se=F[z],Ee=F[le];Se.y>U!=Ee.y>U&&I<(Ee.x-Se.x)*(U-Se.y)/(Ee.y-Se.y)+Se.x&&(D=!D)}return D}let B=new Map,k,W;function v(){let[F,I]=[...B.values()];return{d:An(3,lu(I.x-F.x,I.y-F.y)),ang:Nh(I.y-F.y,I.x-F.x),y:(F.y+I.y)*.5}}i.addEventListener("pointerdown",F=>{i.setPointerCapture(F.pointerId),B.set(F.pointerId,{x:F.clientX,y:F.clientY}),B.size===1?(k={x:F.clientX,y:F.clientY,rot:F.button===2||F.shiftKey},W=!1):W=!0}),i.addEventListener("pointermove",F=>{let I=B.get(F.pointerId);if(!I)return;let U=F.clientX,D=F.clientY;if(B.size===2){let z=v();B.set(F.pointerId,{x:U,y:D});let le=v();xe(z.d/le.d),ce.yaw+=Nh(Qi(le.ang-z.ang),Fr(le.ang-z.ang)),Ae((le.y-z.y)*.005)}else if(B.size===1){if(!W&&lu(U-k.x,D-k.y)<6)return;W=!0,k.rot?(ce.yaw-=(U-I.x)*.008,Ae((D-I.y)*.006)):ke(U-I.x,D-I.y),B.set(F.pointerId,{x:U,y:D})}}),i.addEventListener("pointerup",F=>{if(!B.delete(F.pointerId)||W||k.rot)return;let I=F.clientX,U=F.clientY;if(!T)for(let z=ae.length-1;z>=0;z--){let[le,Se]=ae[z];if(ze(le,I,U)){e(Se.x,Se.z);return}}let D=Oe(I,U);e(Ti(D.x),Ti(D.z))}),i.onlostpointercapture=i.onpointercancel=F=>{B.delete(F.pointerId)&&(W=!0)},i.oncontextmenu=F=>F.preventDefault(),i.addEventListener("wheel",F=>{F.preventDefault(),xe(Oh(Nr(F.deltaY,-150,150)*.002))},{passive:!1});function re(F){Y=new Map(F.tiles.map(U=>[U.x+","+U.z,U])),N=F.tiles.filter(U=>U.type!=="road"),O=F.tiles.filter(U=>U.type==="road");let I=(U,D)=>Y.get(U+","+D)?.type==="road";Z=[];for(let{x:U,z:D}of O)for(let[z,le]of Sa.slice(0,2)){if(I(U-z,D-le)||!I(U+z,D+le))continue;let Se=1;for(;I(U+(Se+1)*z,D+(Se+1)*le);)Se++;Z.push({x:U,z:D,dx:z,dz:le,n:Se})}pe=[];for(let U=0;U<2800;U++){let D=Ct(U,14)*43-9,z=Ct(U,82)*39-8;z>ds(D)-.31||D>hs(z)-.32||Y.has(Ti(D)+","+Ti(z))||Qi(D*1.33+Fr(z))+Fr(z*.94+D*.63)<.56&&Ct(U,35)<.89||pe.push({x:D,z,size:.075+.15*Ct(U)})}y=!0}function oe(F,I,U=!1){P=F==null?null:{x:F,z:I,bad:U},qe=.05}function me(F,I,U,D){let z=!!(I||U);if(z!==T&&(T=z,ce.pitch=T?1.21:be),$=[],y=!0,!!z)for(let le=0;le<32;le++)for(let Se=0;Se<32;Se++){if(!ii(le,Se))continue;let Ee=D.local[le+","+Se],Le;if(U){if(!Ee)continue;if(U==="network")Le=Ee.online?"#1deabab0":"#ff422db0";else{if(Ee.green===void 0)continue;let $e=U==="pollution"?100-Ee.pollution:Ee[U];Le=$e<36?"#ff4927a6":$e<70?"#ffbc18a6":"#00f5a4a6"}}else if(I==="remove"){if(!Ee||!rn(F,le,Se,I).ok)continue;Le="#ff60478f"}else{if(Ee)continue;Le=rn(F,le,Se,I).ok?I==="road"?"#4ad5ffba":"#35ffbaba":"#f9ffff29"}$.push({x:le,z:Se,color:Le})}}let te=(F,I)=>R?I:F;function X(F,I=!0){c.beginPath(),c.moveTo(F[0].x,F[0].y);for(let U=1;U<F.length;U++)c.lineTo(F[U].x,F[U].y);I&&c.closePath()}function Q(F,I,U,D=1){X(F),c.fillStyle=I,c.fill(),U&&(c.strokeStyle=U,c.lineWidth=D,c.stroke())}function A(F,I,U,D=1){c.strokeStyle=U,c.lineWidth=D,c.beginPath(),c.moveTo(F.x,F.y),c.lineTo(I.x,I.y),c.stroke()}function x(F,I,U,D,z){return[fe(F-D/2,I-z/2,U),fe(F+D/2,I-z/2,U),fe(F+D/2,I+z/2,U),fe(F-D/2,I+z/2,U)]}function L(F,I,U,D,z,le=0){Q(x(F,I,le,U,D),z)}function G(F,I,U,D,z,le=1){let Se=fe(F,I,U);c.fillStyle=z,c.beginPath(),c.ellipse(Se.x,Se.y,D*p,D*g*le,0,0,ji*2),c.fill()}function j(F,I,U=1,D=.3){let z=fe(F,I);return z.x>-p*U&&z.x<u+p*U&&z.y>-p*U&&z.y<d+p*U+_*D}function J(F,I,U){let D=fe(F,I,U*.53),z=U*p*.397;G(F+.027,I,0,U*.45,"#18362540"),c.fillStyle=te("#285d42","#16383c"),c.beginPath(),c.ellipse(D.x,D.y,z,z*1.15,0,0,ji*2),c.fill(),c.fillStyle=te(Ct(F,I)<.52?"#679846":"#4a8244","#255151"),c.beginPath(),c.arc(D.x-z*.14,D.y-z*.24,z*.833,0,ji*2),c.fill(),z>4&&(c.fillStyle=te("#98b951","#366353"),c.beginPath(),c.arc(D.x-z*.29,D.y-z*.44,z*.46,0,ji*2),c.fill())}function he(){let F=c.createLinearGradient(0,0,u*.3,d);F.addColorStop(0,te("#5088a4","#102339")),F.addColorStop(.52,te("#42acb5","#164865")),F.addColorStop(1,te("#207dac","#102d54")),c.fillStyle=F,c.fillRect(0,0,u,d);for(let D=0;D<460;D++)c.fillStyle=D%2?"#d9f9ea2b":"#d9f9ea44",c.fillRect(u*Ct(D,11),d*Ct(D,17),m*(1+11*Ct(D,73)),An(.5,m*.58));let I=[fe(-90,-90),fe(87,-90)];for(let D=-42;D<12;D+=.32)I.push(fe(hs(D),D));I.push(fe(20.78,12),fe(20.78,20.78));for(let D=9;D>=-38;D-=.28)I.push(fe(D,ds(D)));I.push(fe(-90,63)),X(I),c.lineJoin="round";for(let[D,z]of[["#baf9ef47",.52],["#c5fff491",.22],[te("#e3c79c","#385261"),.123]])c.strokeStyle=D,c.lineWidth=z*p,c.stroke();let U=c.createLinearGradient(0,0,u*.37,d);U.addColorStop(0,te("#779851","#193849")),U.addColorStop(.67,te("#a6bd66","#294b4f")),U.addColorStop(1,te("#c2c984","#315555")),c.fillStyle=U,c.fill(),c.save(),c.clip();for(let D=0;D<620;D++){let z=Ct(D,5)*u,le=Ct(D,6)*d;c.fillStyle=D%2?te("#fcfaaf09","#fcfaaf03"):"#3765340e",c.beginPath(),c.ellipse(z,le,p*Ct(D,7)*.95,g*.261,0,0,ji*2),c.fill()}c.restore();for(let D=0;D<2;D++){let z=te("#d2cfb2","#4b5965");D?L(20.66,16.36,.294,8.72,z):L(14.89,20.66,11.78,.294,z);for(let le=0;le<30;le++){let Se=D?12+le*.286:9+le*.377;J(D?20.607:Se,D?Se:20.607,.165)}}for(let D=0;D<3;D++){let z=11.28+1.29*D;L(z,21.71,.106,1.95,te("#936947","#475362"));for(let le=0;le<6;le++){let Se=21.09+le*.291;L(z,Se,.714,.034,te("#d1b89a","#72727a"));for(let Ee of[-1,1]){if(Ct(le+D,Ee)>.8)continue;let Le=z+Ee*.192,$e=Se+.141;Q([fe(Le-.112*Ee,$e-.044),fe(Le+.069*Ee,$e-.044),fe(Le+.131*Ee,$e),fe(Le+.069*Ee,$e+.044),fe(Le-.112*Ee,$e+.044)],te("#f9f8df","#9db6c8")),L(Le,$e,.132,.057,te("#567f94","#31618a"),.015),L(Le-Ee*.018,$e,.072,.047,te("#fffde5","#d2dde3"),.037)}}}}function ge(){if(Y.get("20,18")?.type!=="road")return;let F=D=>Nr((D-20.5)*.135,0,.53),I=te("#e4dfce","#648198"),U=te("#f9f4ea","#71c2db");L(29.5,18.085,18,.645,"#092f5042");for(let D=22;D<39;D+=2)A(fe(D,18),fe(D,18,F(D)),te("#9aa8af","#3f5363"),p*.119);for(let[D,z]of[[20.5,24.42],[24.42,38.5]]){let le=fe(D,18,F(D)),Se=fe(z,18,F(z));Q([fe(D,17.71,F(D)),fe(D,18.29,F(D)),fe(z,18.29,F(z)),fe(z,17.71,F(z))],te("#596573","#1b2b42")),A(le,Se,"#efc46e",m);for(let Ee of[-1,1])A(fe(D,18+Ee*.287,F(D)),fe(z,18+Ee*.287,F(z)),I,1.94*m)}for(let D of[25.1,31.2]){for(let z of[-1,1]){let le=18+z*.258;A(fe(D,le),fe(D,18+z*.06,3.65),I,p*.094);for(let Se=1;Se<=11;Se++)for(let Ee of[-1,1]){let Le=D+Ee*Se*.248;A(fe(Le,le,F(Le)),fe(D,18+z*.079,1.464+Se*.189),U,An(.4,.764*m))}}R&&G(D,18,3.687,.042,"#f1574d")}}function Me({x:F,z:I,level:U}){let D=U===2?.68:.502,z=te("#505c65","#172738");L(F,I,1.01,1.01,te("#c5c6b4","#46606a")),L(F,I,D+.001,D+.001,z),F===20&&I===18&&(L(20.25,18,.51,.55,z),L(20.286,18,.43,.014,"#edcd82"));for(let[le,Se]of Sa)Y.get(F+le+","+(I+Se))?.type==="road"&&L(F+le*.25,I+Se*.25,le?.51:D,Se?.51:D,z)}function Ge({x:F,z:I,level:U}){let D=U===2?.68:.502,[z,le,Se,Ee]=Sa.map(([$e,De])=>Y.get(F+$e+","+(I+De))?.type==="road"),Le=(z||Se)&&(le||Ee);Le||(z&&Se&&L(F,I,.638,.014,"#edcd82"),Ee&&le&&L(F,I,.014,.638,"#edcd82"));for(let[$e,De]of Sa){if(Y.get(F+$e+","+(I+De))?.type!=="road")continue;let Ke=(ct,Rt,En,an,gn)=>L(F+$e*ct+De*Rt,I+De*ct+$e*Rt,$e?En:an,De?En:an,gn);Ke(.392,0,.206,.013,"#e7c576");for(let ct of[-1,1])Ke(.382,ct*D*.457,.235,.01,"#d4d9ce");if(U===2)for(let ct of[-1,1])Ke(.403,ct*D*.264,.117,.012,"#e0e5db");if(Le&&p>40)for(let ct=-3;ct<=3;ct++)Ke(.31,ct*D*.104,.058,.023,"#d9dedb")}for(let $e of[-1,1])J(F+$e*.382,I+.388,.14),R&&G(F+$e*.366,I-.363,.052,.026,"#ffd77f")}function ve(){for(let F=0;F<3;F++){let I=F===1?-1:1,U=5+((F*7.1+w*.24*I+4)%22+22)%22,D=23.49+F*1.42;if(j(U,D)){for(let z of[-1,1])A(fe(U,D),fe(U-I*.971,D+.18*z),"#d8ffff69",1.87*m);L(U,D,.565,.165,te("#f9f8ed","#aac7d8"),.032),L(U,D,.402,.119,te("#3a6e91","#22496b"),.083),L(U-I*.012,D,.322,.124,te("#fffde8","#c2e1eb"),.127)}}for(let{x:F,z:I,dx:U,dz:D,n:z}of Z)for(let le=0;le<=z*.83;le++){let Se=le%2?1:-1,Ee=(w*(.354+Ct(le,F)*.163)+Ct(le,F+I)*z)%z,Le=Se>0?Ee:z-Ee,$e=F+U*Le+D*Se*.105,De=I+D*Le-U*Se*.105;if(!j($e,De,.2))continue;let Ke=["#f48557","#ecedeb","#ffca62","#9bbaca","#dcdedc"][le%5];L($e,De,U?.137:.067,D?.137:.067,R?"#92a3b7":Ke,.016),L($e,De,U?.066:.052,D?.066:.052,"#384f64",.034),R&&G($e+U*.073*Se,De+D*.073*Se,.027,.024,"#fff2b1")}}function we(F){let I=F.level||1;return F.type==="shop"?[0,.282,1.07,2.31][I]*(.92+Ct(F.x,F.z)*.41):F.type==="home"?[0,.244,.694,1.64][I]*(.86+Ct(F.z,F.x)*.36):{tower:4.12,park:.28,hall:.85,school:.39,hospital:.83,power:.81,water:.46,factory:.47+.113*I,bus:.211,stadium:.41}[F.type]||.34}function Be(F){let I=we(F)*.534,U=F.x,D=F.z,z=[[-.291,-.31],[.325,-.31],[.325,.31],[-.296,.31],[-.291,-.31]];Q([z[3],z[0],...z.slice(0,3).map(([le,Se])=>[le+I,Se-I*.447]),z[2]].map(([le,Se])=>fe(U+le,D+Se)),te("#1e354337","#020a2088"))}let He={glass:["#5498ad","#276280","#83c3ce","#8fabb4","#bdd8d9"],cream:["#f0e5ce","#b3a68c","#516e7a","#dbd7c8","#efece5"],brick:["#cb785d","#955340","#544e50","#a6634c","#ddaf84"],white:["#e1e7e6","#9aa7ae","#476c7e","#c3ced0","#f9f9ee"],metal:["#8198a4","#536c7b","#b5d3dd","#758a95","#adc6cb"],blue:["#45899b","#345a76","#7fbabf","#529dba","#92cccf"],gold:["#ddb56a","#a66e37","#ffeaa8","#f4b65b","#edcd8b"],red:["#eb604d","#be4737","#f77b65","#f85a44","#ff9982"]};function Pe(F){let{x:I,z:U,type:D,level:z}=F,le=we(F),Se=Ct(I,U),Ee=(De,Ke,ct,Rt,En,an,gn="cream",oi=0,$n=1)=>{let on=x(I+De,U+Ke,ct,Rt,En),Pt=x(I+De,U+Ke,ct+an,Rt*$n,En*$n),Wt=He[gn],Cn=gn==="blue"||gn==="glass",ar=[f>0?2:0,M>0?1:3];for(let kr of ar){let Aa=(kr+1)%4,E=on[kr],H=on[Aa],ee=Pt[kr],ne=Pt[Aa],q=[E,H,ne,ee],ye=kr%2,Ie=R?gn==="red"?"#e04639":ye?"#25374c":"#37506a":Wt[ye],Ue=c.createLinearGradient(E.x,E.y,ee.x,ee.y);if(Ue.addColorStop(0,te(Cn?"#34596d":Wt[1],"#122237")),Ue.addColorStop(.91,Ie),Ue.addColorStop(1,R?"#456583":Wt[ye]),Q(q,Ue),ae.push([q,F]),oi&&Bh(ee.x-ne.x)>2){let Ne=An(1,Ul(oi,kh(_*an/2.6))),Ye=Nr(Ti(lu(ee.x-ne.x,ee.y-ne.y)/An(3,p*.072)),2,10);for(let We=0;We<Ne;We++){let Ve=(We+.59)/Ne,Qe={x:E.x+(ee.x-E.x)*Ve,y:E.y+(ee.y-E.y)*Ve},lt={x:H.x+(ne.x-H.x)*Ve,y:H.y+(ne.y-H.y)*Ve},wt=lt.x-Qe.x,xt=lt.y-Qe.y,it=Ct(We+De,I+U+Ke),Xe=R?it>.47?"#ffd795":"#7aa8bd":Cn?it>.49?Wt[2]:"#9cc9d7":Wt[2];if(R||!Cn&&_*an/Ne>3.3)for(let Tt=0;Tt<Ye;Tt++){if(R&&Ct(Tt+We*17+I,U)>.52)continue;let ft=(Tt+.18)/Ye,ln=(Tt+.81)/Ye;A({x:Qe.x+wt*ft,y:Qe.y+xt*ft},{x:Qe.x+wt*ln,y:Qe.y+xt*ln},Xe,An(.7,_*an/Ne*.42))}else A(Qe,lt,Xe,An(.47,_*an/Ne*(Cn?.19:.42)))}if(Cn)for(let We=1;We<Ye;We++){let Ve=We/Ye;A({x:E.x+(H.x-E.x)*Ve,y:E.y+(H.y-E.y)*Ve},{x:ee.x+(ne.x-ee.x)*Ve,y:ee.y+(ne.y-ee.y)*Ve},te("#f1ffff85","#b9f2f84b"),An(.5,m*.68))}}an>.18&&A(E,ee,te("#f5efdfb0","#a1e2f683"),An(.6,m*.83))}let Vl=R?gn==="red"?"#ff504c":gn==="gold"?"#f8bb68":"#4b6578":Wt[3];Q(Pt,Vl,R?"#95c4cd8c":Wt[4],An(.41,m*.71)),ae.push([Pt,F])},Le=(De,Ke,ct,Rt,En,an,gn,oi,$n=1)=>{let on=fe(I+De,U+Ke,ct),Pt=fe(I+De,U+Ke,ct+En),Wt=p*Rt,Cn=Wt*$n,ar=c.createLinearGradient(Pt.x-Wt,Pt.y,Pt.x+Wt,Pt.y);ar.addColorStop(0,R?"#395777":an),ar.addColorStop(1,R?"#15293d":gn),c.beginPath(),c.ellipse(on.x,on.y,Wt,g*Rt,0,0,ji),c.lineTo(Pt.x-Cn,Pt.y),c.lineTo(Pt.x+Cn,Pt.y),c.closePath(),c.fillStyle=ar,c.fill(),G(I+De,U+Ke,ct+En,Rt*$n,R?"#688194":oi),ae.push([[{x:on.x-Wt,y:on.y+g*Rt},{x:on.x+Wt,y:on.y+g*Rt},{x:Pt.x+Cn,y:Pt.y-g*Rt*$n},{x:Pt.x-Cn,y:Pt.y-g*Rt*$n}],F])},$e=(De,Ke,ct)=>Ee(De,Ke,ct,.139,.115,.058,"metal");switch(D){case"home":if(z===1)for(let De of M>0?[-1,1]:[1,-1]){let Ke=De===1?le:le*.84;Ee(.213*De,0,0,.344,.49,Ke*.74,"cream",2),Ee(.213*De,0,Ke*.74,.394,.54,Ke*.34,Se>.45?"brick":"metal",0,.39),J(I+De*.251,U+.349,.185)}else{Ee(0,0,0,.773,.704,.111,"metal",1),Ee(0,0,.111,.613,.481,le-.111,Se>.45?"white":"cream",Ti(le*12)),Ee(0,0,le,.637,.501,.037,"white"),$e(-.064,.053,le+.037);for(let De of[-1,1])J(I+De*.369,U+.372,.154)}break;case"shop":{if(Ee(0,0,0,.796,.749,.194,"metal",2),z===1){Ee(0,0,.19,.823,.764,.051,Se<.5?"red":"gold"),$e(0,0,.241);break}let De=.412+Se*.217,Ke=.417+Ct(U,I)*.133;Ee(0,0,.19,De,Ke,le-.19,Se<.5?"glass":"blue",Ti(le*12),Se>.65?.83:1);let ct=Se>.65?.85:1;Ee(0,0,le,De*ct+.018,Ke*ct+.018,.035,"white"),Ee(0,0,le+.035,.225,.199,.089,"metal",1),Se>.63&&A(fe(I,U,le+.12),fe(I,U,le+.305),te("#fffdd8","#c3e5ed"),m);break}case"tower":Le(0,0,0,.419,.17,"#9aa4aa","#354555","#e2ddd2");for(let De=0;De<7;De++){let Ke=.579-.045*De,ct=.17+De*.458;Ee(0,0,ct,Ke,Ke,.442,"glass",5,.91),Ee(0,0,ct+.442,Ke*.96,Ke*.96,.016,"white")}Le(0,0,3.376,.206,.152,"#7bb1c7","#346788","#dde4ee"),Le(0,0,3.528,.178,.167,"#a4cddd","#5c8499","#f2ffff",.24),A(fe(I,U,3.695),fe(I,U,4.12),"#e0edf1",An(1,p*.016)),G(I,U,4.12,.019,"#ff6964");break;case"park":L(I,U,.94,.085,"#d7bd91"),L(I,U,.085,.94,"#e6ceac"),G(I,U,0,.241,te("#eee1c5","#657a88")),G(I,U,.006,.201,te("#51b9c3","#39889d"));for(let De=0;De<9;De++){let Ke=De*2.4;J(I+.377*Fr(Ke),U+.372*Qi(Ke),.189+Ct(I,De)*.12)}Le(0,0,0,.048,.121,"#d6d6cf","#899aa2","#e4f4ff",1.5);break;case"hall":Ee(0,0,0,.799,.646,.111,"cream"),Ee(0,0,.111,.694,.51,.237,"cream",3);for(let[De,Ke]of Sa)for(let ct=-2;ct<=2;ct++)Ee(De*.348+Ke*ct*.115,Ke*.266+De*ct*.115,.111,.051,.051,.237,"white");Ee(0,0,.348,.802,.651,.056,"gold"),Le(0,0,.404,.193,.141,"#ecdfb8","#8c957f","#efe8d8"),Le(0,0,.545,.204,.129,"#5b9d99","#356467","#85b4a0",.72),Le(0,0,.674,.147,.07,"#74b5a9","#396f70","#a3c0aa",.21),A(fe(I,U,.744),fe(I,U,.856),"#eeb950",1.6*m);break;case"school":G(I,U+.17,0,.365,te("#b86249","#6d5566"),.612),L(I,U+.17,.424,.245,te("#6faf5d","#446a62")),Ee(0,-.155,0,.766,.322,.347,"brick",4),Ee(-.206,-.148,0,.165,.357,.417,"white",5);break;case"hospital":Ee(0,0,0,.794,.592,.276,"white",3),Ee(-.043,0,.276,.439,.453,.563,"white",7),L(I-.043,U,.224,.059,"#f04d4b",.841),L(I-.043,U,.059,.224,"#f04d4b",.841);break;case"bus":for(let De=-2;De<=2;De++)Ee(De*.154,.102,0,.084,.351,.068,De%2?"white":"blue",1);Ee(0,-.258,0,.813,.228,.18,"blue",2);for(let De of[-1,1])J(I+De*.418,U+.374,.174);break;case"factory":Ee(-.036,0,0,.648,.646,.155+.05*z,"metal",z+1);for(let De=0;De<z;De++){let Ke=-.279+De*.219;Le(.276,Ke,0,.057,le*.762,"#d5c6b3","#96877b","#f3efe0",.63),Le(.276,Ke,le*.762,.036,le*.238,"#d96745","#ac4a3d","#414a50")}break;case"power":Ee(0,-.231,0,.789,.267,.317,"metal",4);for(let De of M>0?[-1,1]:[1,-1])Le(De*.202,.127,0,.189,.397,"#dbdad0","#898e96","#f4eee9",.54),Le(De*.202,.127,.397,.102,.127,"#dbdad0","#898e96","#535d63",1.21);break;case"water":for(let De of[-1,1])for(let Ke of[-1,1])Le(De*.204,Ke*.197,0,.168,.081,"#e3e3d9","#8799a1","#61bbbb");Le(0,0,0,.052,.319,"#d6dcdf","#7d9399","#bdc5cc"),Le(0,0,.32,.126,.106,"#599fbd","#4480a1","#bddeea");break;case"stadium":Le(0,0,0,.428,.264,"#e2e4e4","#658191","#dbddd0",1.12),G(I,U,.275,.391,te("#617b93","#324f73")),G(I,U,.279,.327,te("#c2644f","#82495a")),L(I,U,.385,.272,"#5b9d52",.282),L(I,U,.009,.269,"#efecd8",.283);break}}function Ze(){y=!1,c=o,he(),ge(),ae=[];let F=O.filter(D=>j(D.x,D.z)),I=N.filter(D=>j(D.x,D.z,1,we(D)));for(let{x:D,z,type:le}of I)L(D,z,1.013,1.013,te("#d2cfc0","#475766")),L(D,z,.923,.923,le==="park"||le==="home"?te("#93b562","#325554"):te("#b8bbb2","#3b4d5b"));for(let D of F)Me(D);for(let D of F)Ge(D);for(let D of I)Be(D);c=l,c.clearRect(0,0,u,d);let U=I.concat(pe.filter(D=>j(D.x,D.z,.4)));U.sort((D,z)=>(D.x-z.x)*M+(D.z-z.z)*f);for(let D of U)D.size?J(D.x,D.z,D.size):Pe(D);for(let{x:D,z,color:le}of $)j(D,z)&&L(D,z,.931,.931,le,.014)}let qe=0,dt=!1;function V(F,I=F){w+=I,qe+=F,dt&&(ce.yaw+=F*.088);let U=!1;for(let D in ue){let z=ce[D]-ue[D];Bh(z)<1e-4||(ue[D]+=z*(1-Oh(-F*(B.size?32:11))),U=!0)}if(U&&se(),!(!y&&!S&&qe<.043)){if(qe=0,y&&Ze(),c=r,c.drawImage(s,0,0,u,d),ve(),c.drawImage(a,0,0,u,d),P){let{x:D,z,bad:le}=P;Q(x(D,z,.016,1,1),le?"#fe573d82":"#0af4bf79","#f4ffff",2.1)}if(S)if(S.t+=F*1.36,S.t>=1)S=null;else{let{x:D,z,t:le}=S;c.globalAlpha=1-le;for(let Se=0;Se<25;Se++){let Ee=Se*2.399,Le=.49+.247*le,$e=fe(D+Fr(Ee)*Le,z+Qi(Ee)*Le,(.27+1.4*Ct(Se))*Qi(ji*le));c.fillStyle=Se%3?"#fff9da":"#ffe690",c.fillRect($e.x,$e.y,3.1*m,3.1*m)}c.globalAlpha=1}}}return{update:V,home:Ce,project:fe,rebuild:re,select:oe,overlay:me,zoom:xe,pan:ke,celebrate(F,I){S={x:F,z:I,t:0}},tour(F){dt=F,F?(ce.pitch=.42,ce.dist=u<d?16.4:12.8,ce.x=C?14:15,ce.z=C?17.6:16):Ce()},rotate(F){ce.yaw+=ji*F/4},view(){ce.pitch=ce.pitch>.88?.43:1.29,T||(be=ce.pitch)},night(F){R=!!F,y=!0},high(F){b=F,de()},locate(F,I){ce.x=F,ce.z=I,ce.dist=Ul(ce.dist,12.5)}}}var S1=0;function ba(i){let e="",t="",n=0,r="wharfIcon"+ ++S1+"_";function s(T,C,P=!1){let w=r+ ++n,S=P?"radialGradient":"linearGradient";return e+="<"+S+' id="'+w+'" '+(P?'cx="32%" cy="21%" r="81%"':'x2=".25" y2="1"')+'><stop stop-color="'+T+'"/><stop offset="1" stop-color="'+C+'"/></'+S+">","url(#"+w+")"}let a=(T,C,P,w,S)=>t+='<ellipse cx="'+T+'" cy="'+C+'" rx="'+P+'" ry="'+w+'" fill="'+S+'"'+(S===m?' opacity=".16"':"")+"/>",o=(T,C,P="none",w=1)=>t+='<path d="M'+T+'" fill="'+C+'" stroke="'+P+'" stroke-width="'+w+'"/>',l=(T,C,P=1)=>o(T,"none",C,P),c="#fff4d5",u="#fff",d="#233757",h="#174a70",p="#758ea6",g="#ed393e",_="#bcec57",m="#0e3040",f=()=>s("#c9f96d","#75c337"),M=()=>s("#60dafa","#1264da"),b=()=>s("#ffe254","#f38b13"),y=(T=43,C=f(),P="#54a438",w="#278157")=>{a(33,T+7,29,11,m),o("2 "+T+"v5l30 13v-5z",P),o("62 "+T+"v5L32 "+(T+18)+"v-5z",w),o("2 "+T+"l30 -13 30 13 -30 13z",C)};function R(T,C,P){a(T+P*.2,C,P,P*.35,m),l(T+" "+C+"v-"+P,"#7a4d30",Math.min(3,P*.35)),a(T,C-P*1.5,P,P*1.2,s("#bded53","#238948",!0))}if(i==="road")y(35,s("#d5e2eb","#a8c5cc"),p,"#405577"),o("2 35V29L32 15 62 29V35L32 49Z","#425975"),o("2 29L32 15 62 29 32 43Z","#f7f8ff"),o("7 31L37 17 57 27 27 41Z",s("#637888","#27394f")),l("10 32L39 18M25 40L54 26","#f8b537",1.6),l("20 34.6L25 32.3M29 30.4L35 27.6M39 25.7L44 23.4",u,2.4),o("2 29V35L32 49V43Z",p),o("7 31V37L27 47V41Z","#344059"),o("2 35v5l30 13v-4z","#708777"),R(12,27,5.4),R(52,32,5);else if(i==="home")y(),o("9 24L21 15 35 31V52L9 41Z",s("#fffef5","#ffdc96")),o("35 30l19-9v22l-19 9Z",s("#ecbb78","#e9914e")),o("17 45V31L25 34V48Z","#954927"),o("19 45V34L24 36V47Z",h),o("12 26L16 28V34L12 32Z M27 33L32 35V41L27 39Z M40 34L49 30V38L40 42Z",h,c,1.2),o("14 25L21 19 26 29Z",c),a(21,25,2,2,h),o("13 46l8-3 7 4-8 3z","#fff2cf"),o("4 27L20 10 39 37 36 39 20 19 7 30Z","#226447"),o("20 11L40 3 59 28 39 37Z",s("#85e559","#169e65")),o("39 37L59 28V32L39 41Z","#126749"),l("5 27L20 12 39 37","#c3fa80",3.5),o("38 13V6L44 8V19Z","#cb6051"),o("44 8L48 6V17L44 19Z","#963e36"),o("36 6L42 4 49 6 44 9Z",c),R(54,46,6.7);else if(i==="shop"){y(45,"#a6d5ed",p,"#4f7097");let T=(C,P,w,S,N)=>{let O=w*.61,Y=w*.39;o(C+" "+P+"v-"+S+"l"+O+" 6v"+S+"z",N),o(C+O+" "+(P+6)+"v-"+S+"l"+Y+" -5v"+S+"z",s("#2068cd","#133888"));for(let $=5;$<S-2;$+=6)l(C+" "+(P-$)+"l"+O+" 6 "+Y+" -5","#b8eaff",1.4);l(C+4+" "+(P-S+2)+"v"+(S-2),"#ebfdff",1.6),o(C+" "+(P-S)+"l"+Y+" -5 "+O+" 6 -"+Y+" 5z","#def6ff"),o(C+5+" "+(P-S)+"l"+(Y-4)+" -3 "+(O-6)+" 4 -"+(Y-4)+" 3z","#5285bb")};T(7,42,30,34,M()),T(29,47,27,25,s("#77f0ff","#1295ed")),R(12,49,4),R(56,46,4)}else if(i==="factory"){y(44,"#d6d7bc","#ba955d","#996449");for(let[T,C]of[[27,13],[45,6]])a(T+5,C-3,6,2.8,"#c3d3da"),o(T-4+" "+C+"l-2 31h12l-2-31Z",s("#ff9447","#c52e28")),o(T-4.4+" "+(C+5)+"l.2-3 8.5 0 .2 3z m-.5 7v-3h9.5v3z",c),a(T,C,4.4,1.7,"#84423a");o("17 20L37 12V20L48 17V25L28 37 17 28Z",s("#ee8625","#bc451f")),o("6 42V23L17 20V28L28 25V33L38 30V55Z",b()),o("38 55V30L58 22V46Z","#bb5426"),o("6 23L26 15 37 12 17 20Z M17 28L37 20 48 17 28 25Z M28 33L48 25 58 22 38 30Z",p),o("6 23L17 20V23L6 26Z M17 28L28 25V28L17 31Z M28 33L38 30V33L28 36Z","#ffe9ac"),o("10 31l6 2.5v7l-6-2.5z M20 35l6 2.5v7l-6-2.5z M30 39l5 2v7l-5-2z M42 41l12-5v12l-12 5z",d),l("43 44l10-4M43 47l10-4",p,1.5)}else if(i==="park")y(44),o("6 46Q15 38 30 43T52 39L57 43Q43 52 30 48T13 49Z","#f9d586"),o("17 43L6 42 12 34H8L18 13 27 34H24L29 43Z",s("#6cd263","#177253")),R(42,45,14),R(24,51,10),R(54,48,6),o("31 51l10-4 6 2-10 4z M31 48v-3l10-4v3z","#bb6330"),l("33 51v3M44 48v3",d,1.5);else if(i==="service"||i==="hall"){a(32,54,29,6,m),o("4 52L32 43 60 52V57H4Z",p),o("5 51H59V54H5Z M9 47H55V51H9Z",c),o("11 29H53V47H11Z",s("#4b6183","#8399a8"));for(let T of[11,21,37,47])o(T+" 27h6v21h-6z",s(u,"#d9c698")),o(T-1+" 29h8v3h-8z m0 16h8v3h-8z",c);l("32 4V15","#bd7538",2),a(32,5,2.4,2.4,"#f8ab28"),o("18 23A14 14 0 0 1 46 23Z",s("#72d2ff","#215eb5",!0)),o("4 27L32 14 60 27V31H4Z",s("#2f8bdc","#154890")),o("8 27L32 17 56 27Z",c),a(32,23,3,3,"#ffac25"),l("5 30H59",c,2.4)}else if(i==="power")a(31,58,11,3,m),o("30 6H51L39 26H53L22 61 17 58 24 39H10L8 35Z","#d97811"),o("27 4H49L35 24H51L17 58 25 35H8Z",s("#ffed5b","#ffa313"),"#ea8e0d",1.5),o("28 7H42L30 25 35 25 16 32Z","#fff694");else if(i==="remove"){a(33,52,29,7,m),o("9 30V11H34L39 28 49 29V42H6V30Z",b()),o("13 15H21V28H13Z M24 15H31L34 28H24Z",s("#639abb","#153053")),l("9 11H34",d,4),l("42 28V18H44",d,3),o("10 37H36A9 9 0 0 1 36 55H10A9 9 0 0 1 10 37",d);for(let T of[11,23,35])a(T,46,5,5,"#859ab1"),a(T,46,2.5,2.5,d);l("30 33L53 46","#ad5718",6),l("30 32L53 45","#ffce28",4),o("45 32L55 28Q51 40 62 51L50 56Q41 45 45 32Z",b(),"#df850a"),o("45 32Q41 45 50 56L42 53Q38 42 40 35Z","#b86113"),l("50 56L62 51",d,2.5)}else if(i==="water")a(32,57,21,4,m),o("32 3C28 14 10 27 10 39A22 21 0 0 0 54 39C54 27 36 14 32 3Z",s("#7aebff","#006ae4",!0),"#238ad7",1.4),o("16 38Q15 31 29 19Q22 28 21 39Q19 45 16 38Z","#e4f9ff"),l("30 55Q46 55 49 41","#64dcff",2.5);else if(i==="hospital"){y(44,"#9addcb","#74ae91","#438581"),o("6 44V20L29 28V54Z",s("#fff","#e4eef7")),o("29 28L57 17V43L29 54Z","#9bbacf"),o("6 20L34 9 57 17 29 28Z","#c0d7e8");for(let T=0;T<3;T++)o("33 "+(31+T*7)+"l21 -8v4l-21 8z",h);o("10 27l15 5v5l-15-5z M13 47V36L23 40V51Z","#186c9c"),o("18 7H26V14H33V22H26V29H18V22H11V14H18Z",g,u,2.4),R(54,49,5)}else if(i==="school")y(44),o("6 44V27L29 34 57 24V44L30 55Z",b()),o("30 35L57 24V44L30 55Z","#d77936"),o("3 26L19 13 49 11 60 25 29 37Z",s("#ff9566","#d7302f")),o("13 47V24L22 15 32 30V55Z",c),l("11 24L22 13 34 31","#d84531",4),a(22,30,5.5,6,u),l("22 27V31L25 32",d,1.8),o("18 49V38L27 41V53Z M36 38l6-2v8l-6 2z M46 34l6-2v8l-6 2z",h),l("35 17V3",d,1.4),o("36 3L50 6 36 10Z",g),R(54,49,5.5);else if(i==="bus"){a(32,50,27,8,m),o("4 38V15L36 25V54Z",s("#51dedb","#008083")),o("36 25L60 16V45L36 54Z","#057272"),o("4 15L28 7 60 16 36 25Z","#c5ebee"),o("7 19L33 27V40L7 31Z M39 28L57 21V34L39 41Z",s("#436989","#1c3448")),l("15 21V34M24 24V37","#cffafe",1.5),o("40 45l5-2v3l-5 2z M52 40l5-2v3l-5 2z",c);for(let[T,C]of[[12,40],[29,46]])a(T,C,4.5,6,d),a(T,C,2,3,"#aec5cb")}else if(i==="tower"){y(45,"#9bdad4",p,h),l("32 3V12",h,2),a(32,4,1.7,1.7,g),o("24 11Q26 31 15 47Q32 56 49 47Q38 31 40 11Z",s("#71ebff","#174ac3",!0));for(let T=0;T<6;T++){let C=8+T*T*.33;l(32-C+" "+(12+T*7)+"q"+C+" 5 "+2*C+" 0","#c3f4ff",1.8)}a(32,11,8,2.5,"#c4e8fc"),R(12,48,5),R(53,47,5)}else if(i==="stadium"){a(32,50,27,8,m),o("3 28L10 49Q32 64 54 49L61 28Z",s("#75d1ff","#2057c5"));for(let T=-2;T<=2;T++)l(32+T*11+" 31l"+-T*2+" 20","#c2dcfd",2.2);for(let T of[9,55])l(T+" 23V10",p,2.6),l(T-5+" 11h10",d,7),l(T-4+" 11h8",c,3);a(32,29,29,15,s(u,"#b4d3f9")),a(32,29,23,10,h),a(32,31,20,8,"#ef7f46"),a(32,31.5,16,6,f()),l("32 26V37",u,1.3)}return'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round"><defs>'+e+"</defs>"+t+"</svg>"}var ht=i=>document.getElementById(i),ir=document,Ri=(i,e)=>{ht(i).innerHTML=e},rr=(i,e=!0)=>{ht(i).hidden=!e},b1={UsersRound:Ra,Smile:yc,Settings:vc,Plus:pc,Minus:fc,RotateCcw:mc,RotateCw:gc,Box:ql,Layers:Ca,ChartNoAxesCombined:$l,Landmark:sc,Pause:dc,Play:hc,Volume2:Ac,VolumeX:Ec,Moon:uc,Sun:Mc,Flag:tc,Trophy:wc,Mail:oc,X:Cc,Building2:Zl,Banknote:Xl,ClipboardCheck:jl,Trash2:Sc,Check:Kl,ArrowUpFromLine:Wl,MapPin:lc,Coins:Ql,Info:rc,Undo2:Tc,House:Ea,TreePine:bc,Factory:ec,Bus:Jl,GraduationCap:nc,HeartPulse:ic,Route:xc,Lightbulb:ac,Map:cc,BriefcaseBusiness:Yl,Save:_c},qt=i=>Gl(b1[i]).outerHTML,mt=i=>Math.round(i).toLocaleString("en-US"),bs=i=>(i>=0?"+":"\u2212")+mt(Math.abs(i)),Vh=i=>i>=0?"good":"bad",w1=i=>Math.abs(i)<1e4?mt(i)+" \u4E07":(i/1e4).toFixed(2)+" \u4EBF",cu={road:"\u9053\u8DEF",home:"\u4F4F\u5B85",shop:"\u5546\u4E1A",factory:"\u5DE5\u4E1A",park:"\u516C\u56ED",service:"\u516C\u5171",power:"\u6C34\u7535",remove:"\u62C6\u9664"},Bl={network:"\u8DEF\u7F51\u8FDE\u901A",score:"\u4F4F\u5B85\u5B9C\u5C45\u5EA6",green:"\u7EFF\u5730\u8986\u76D6",education:"\u6559\u80B2\u8986\u76D6",health:"\u533B\u7597\u8986\u76D6",transit:"\u516C\u4EA4\u901A\u8FBE",pollution:"\u4F4F\u5B85\u6C61\u67D3"};var ws={service:["school","hospital","bus","stadium","tower"],power:["power","water"]},qh="hailan.mayor.1",ai=[null,null],Dt=0,Li=!0,Pi=!0,Ta=!0;try{let i=JSON.parse(localStorage.getItem(qh));if(i?.saves?.length===2){Dt=i.slot===1?1:0,Li=i.musicOn!==!1,Pi=i.high!==!1;for(let e=0;e<2;e++)i.saves[e]?.tiles?.length&&(ai[e]=i.saves[e])}}catch{Ta=!1}var Fe=ai[Dt]??$f(qf(!!Dt)),Xt,Ii,Ol=["\u6D77\u5C9A\u5E02","\u9752\u6E2F\u9547"],Br=1,Or=!1,bt="",Ot="",gt=null,sr="",er=!1,Jn=null,Fl=0,Hh,du=!1,Yh=!1,tt=null,Ei=!1,Ss=new Audio("./bay.mp3");Ss.preload="none";Ss.loop=!0;Ss.volume=.34;function hu(){if(!Li||ir.hidden){Ss.pause();return}du&&Ss.paused&&Ss.play().catch(()=>{})}function T1(){du=!0,hu()}ir.addEventListener("pointerdown",T1,{once:!0});function tr(){ai[Dt]=Fe;try{localStorage.setItem(qh,JSON.stringify({saves:ai,slot:Dt,musicOn:Li,high:Pi})),Ta=!0}catch{Ta=!1}}function Gt(i){i&&(ht("toast").textContent=i,rr("toast"),clearTimeout(Hh),Hh=setTimeout(()=>rr("toast",!1),2350))}function nt(i,e,t="action",n=""){return'<button class="'+t+'" data-do="'+i+'" '+n+">"+e+"</button>"}var St=(i,e,t="")=>'<div class="pair"><span>'+i+'</span><b class="'+t+'">'+e+"</b></div>",si=(i,e,t,n,r="",s=!1)=>nt(i,e+"<span>"+t+(n?"<small>"+n+"</small>":"")+"</span><b>"+r+"</b>","choice"+(s?" sel":"")),wa=(i,e,t)=>'<div class="hero"><div><small>'+i+"</small><strong>"+e+"</strong></div>"+qt(t)+"</div>",ys=i=>'<div class="note">'+i+"</div>",fu=(i,e=!1)=>'<div class="bar"><i style="width:'+Math.min(100,Math.max(0,i))+"%;background:"+((e?i>85:i<30)?"#f57553":(e?i>70:i<58)?"#efab2e":"#13b78b")+'"></i></div>',A1=(i,e,t)=>nt(i,e,t?"sel":""),E1=nt("close",qt("X"),"close",'aria-label="\u5173\u95ED"');function Ci(){sr="",rr("veil",!1)}function mn(i,e,t){sr=i,Ri("dialog","<header><h2>"+e+"</h2>"+E1+"</header>"+t),rr("veil"),ht("dialog").scrollTop=0}function C1(){for(let i of ir.querySelectorAll("[data-icon]"))i.innerHTML=qt(i.dataset.icon);for(let i of ir.querySelectorAll("button[title]"))i.setAttribute("aria-label",i.title);Ri("dock",Object.keys(cu).map(i=>nt("tool-"+i,ba(i)+"<span>"+cu[i]+"</span>","dockItem",'id="tool-'+i+'"')).join(""))}function Ms(){Ri("play",qt(Or?"Play":"Pause")),ht("speed").textContent=Br+"\xD7",Ri("sound",qt(Li?"Volume2":"VolumeX")),Ri("night",qt(er?"Moon":"Sun")),ht("night").classList.toggle("on",er);for(let[i,e]of[["night",er?"\u5207\u6362\u767D\u5929":"\u5207\u6362\u591C\u666F"],["sound",Li?"\u5173\u95ED\u97F3\u4E50":"\u5F00\u542F\u97F3\u4E50"],["play",Or?"\u7EE7\u7EED":"\u6682\u505C"]])ht(i).title=e,ht(i).setAttribute("aria-label",e)}function nr(){Xt=Pr(Fe),Ii=El(Fe);let i=Xt,e=Ii;ht("cityName").textContent=Ol[Dt],ht("date").textContent=2027+Math.floor(Fe.month/12)+"\u5E74"+(Fe.month%12+1)+"\u6708",ht("cash").textContent=w1(Fe.money),ht("cash").className=Fe.money<0?"bad":"",ht("net").textContent=bs(i.net)+" \u4E07/\u6708",ht("net").className=Vh(i.net),ht("pop").textContent=mt(i.pop),ht("growth").textContent=i.growth?bs(i.growth)+" \u4EBA/\u6708":"\u4EBA\u53E3\u7A33\u5B9A",ht("growth").className=Vh(i.growth),ht("happy").textContent=i.happy+"%",ht("happy").className=i.happy<48?"bad":"";let t=Ii?.desc.split(/[，。]/)[0];Fe.goal===0&&(t="\u6CBF\u8DEF\u589E\u5EFA\u4F4F\u5B85\u533A"),Fe.goal===2&&(t="\u62D3\u5BBD\u4E00\u6BB5\u666E\u901A\u9053\u8DEF"),Fe.goal===3&&(t="\u589E\u5EFA\u516C\u4EA4\u67A2\u7EBD");let n=[Fe.start.home,Fe.start.park,Fe.start.avenues,Fe.start.bus][Fe.goal]||0,r=e?e.done?"\u9886\u53D6\u5956\u52B1":mt(Math.max(0,e.value-n))+" / "+mt(e.target-n):"13 / 13";Ri("task",'<span class="seal">'+qt(e&&!e.done?"Flag":"Trophy")+"</span><span><b>"+(e?.title||"\u6D77\u6E7E\u90FD\u4F1A")+"<em>"+r+"</em></b><small>"+(e?e.done?"\u5E02\u653F\u5956\u52B1 "+mt(e.reward)+" \u4E07":t:"\u5E02\u957F\u6311\u6218\u5DF2\u5168\u90E8\u5B8C\u6210")+"</small></span>"),ht("task").classList.toggle("ready",!!e?.done),rr("petition",!!Fe.event),Fe.event&&Ri("petition",'<span class="seal">'+qt("Mail")+"</span>\u5E02\u6C11\u8BAE\u6848 \xB7 "+Fe.event.title),ht("layers").classList.toggle("on",!!Ot);let s=Object.keys(ws).find(a=>ws[a].includes(bt))||bt;for(let a in cu){let o=ht("tool-"+a);o.classList.toggle("on",a===s),o.setAttribute("aria-pressed",a===s?"true":"false")}Zh(),tr()}function zl(i,e){return Fe.tiles.find(t=>t.x===i&&t.z===e)}function Zh(){let i=!!(gt||bt||Ot);if(ht("hud").classList.toggle("busy",i),rr("strip",i),!i)return;let e="",t="",n="",r="",s=gt&&zl(gt.x,gt.z);if(Ot){if(e=Bl[Ot],t=Ot==="network"?"\u7EFF\u8272\u5DF2\u8FDE\u901A\uFF0C\u7EA2\u8272\u8868\u793A\u65AD\u8DEF":Ot==="pollution"?"\u7EFF\u8272\u6C61\u67D3\u4F4E\uFF0C\u9EC4\u8272\u4E2D\u7B49\uFF0C\u7EA2\u8272\u6C61\u67D3\u9AD8":"\u7EFF\u8272\u826F\u597D\uFF0C\u9EC4\u8272\u4E00\u822C\uFF0C\u7EA2\u8272\u4E9F\u5F85\u6539\u5584",s){let a=Xt.local[s.x+","+s.z];e=nn[s.type].name+" \xB7 "+Bl[Ot],t=Ot==="network"?a.online?"\u5DF2\u8FDE\u901A":"\u9053\u8DEF\u4E2D\u65AD":a[Ot]!==void 0?a[Ot]+"% \xB7 "+a.tip:"\u8BF7\u70B9\u9009\u4F4F\u5B85\u533A\u67E5\u770B\u8BE6\u60C5"}r=nt("layers","\u56FE\u5C42","soft")}else if(bt){let a=nn[bt];n=bt,e=a?a.name+" \xB7 "+a.cost+" \u4E07":"\u62C6\u9664\u5DE5\u5177",t=bt==="road"?"\u70B9\u84DD\u8272\u5730\u5757\u5EF6\u4F38\u9053\u8DEF\uFF0C\u53EF\u8FDE\u7EED\u4FEE\u5EFA":bt==="remove"?"\u9009\u62E9\u8981\u62C6\u9664\u7684\u5730\u5757\uFF0C\u786E\u8BA4\u540E\u56DE\u6536\u90E8\u5206\u8D39\u7528":"\u70B9\u7EFF\u8272\u5730\u5757\u5EFA\u8BBE\uFF0C\u53EF\u8FDE\u7EED\u9009\u5740",Jn&&(r=nt("undo",qt("Undo2")+"\u64A4\u9500","soft")),!Jn&&Fe.money<(a?.cost||0)&&(t="\u53EF\u7528\u8D44\u91D1\u4E0D\u8DB3\uFF0C\u67E5\u770B\u57CE\u5E02\u8D22\u653F",r=nt("budget","\u8D22\u653F","soft"))}else if(s){n=s.type;let a=nn[s.type],o=Xt.local[s.x+","+s.z],l=rn(Fe,s.x,s.z,"upgrade");e=a.name+(a.max>1?" \xB7 "+s.level+" \u7EA7":""),t=o.online?o.capacity?"\u53EF\u4F4F "+mt(o.capacity)+" \u4EBA \xB7 \u5B9C\u5C45 "+o.score+"%":o.jobs?"\u5C97\u4F4D "+mt(o.jobs)+" \xB7 \u7EF4\u62A4 "+o.upkeep+" \u4E07/\u6708":"\u5DF2\u63A5\u5165\u5E02\u653F\u8DEF\u7F51":o.tip,r=nt("detail","\u8BE6\u60C5","soft"),s.type==="hall"?r+=nt("budget","\u8D22\u653F"):s.level<a.max&&(r+=nt("upgrade","\u5347\u7EA7 "+l.cost+" \u4E07","action",!l.ok&&!l.cost?"disabled":""))}else gt&&(e="\u5F85\u5F00\u53D1\u7528\u5730",t=rn(Fe,gt.x,gt.z,"home").ok?"\u7D27\u90BB\u9053\u8DEF\uFF0C\u53EF\u76F4\u63A5\u5F00\u53D1":"\u4ECE\u9644\u8FD1\u7684\u9053\u8DEF\u63A5\u51FA\u65B0\u8DEF",r=nt("plan","\u9009\u5EFA\u7B51"));Ri("strip",(n?'<span class="thumb">'+ba(n)+"</span>":"")+'<div class="info"><b>'+e+"</b><small>"+t+'</small></div><div class="buttons">'+r+"</div>"+nt("clear",qt("X"),"close",'aria-label="\u9000\u51FA\u89C4\u5212"'))}function R1(){if(!bt||bt==="remove")return;let i=innerWidth,e=innerHeight,t=[],n=0,r=1e6,s;for(let a=0;a<32;a++)for(let o=0;o<32;o++){if(!ii(a,o)||!rn(Fe,a,o,bt).ok)continue;let l=tt.project(a,o);l.x>43&&l.x<i-75&&l.y>e*.26&&l.y<e*.68&&n++;let c=Math.hypot(l.x-i*.44,l.y-e*.5);t.push({x:a,z:o,rank:c})}if(!(n>=2||t.length===0)){for(let a of t){let o=t.filter(c=>c!==a&&Math.hypot(c.x-a.x,c.z-a.z)<2.15).length,l=a.rank-Math.min(3,o)*i*.065;l<r&&(s=a,r=l)}s&&tt.locate(s.x,s.z)}}function Zn(i="",e=""){Ci(),bt=i,Ot=e,gt=null,Jn=null,tt.select(null),tt.overlay(Fe,bt,Ot,Pr(Fe)),R1(),nr()}function Nl(i,e,t){let n=zl(i,e),r=n?.type==="road",s=rn(Fe,i,e,t);if(!s.ok){tt.select(i,e,!0),Gt(s.msg);return}let a=El(Fe)?.done,o=bt&&t!=="remove"&&t!=="upgrade"?{tiles:Fe.tiles.slice(),amount:s.cost,road:t==="road",x:i,z:e}:null,l=hh(Fe,i,e,t);if(!l.ok){Gt(l.msg);return}Ci(),Jn=o,tt.rebuild(Fe,r||t==="road"),gt=t==="upgrade"?{x:i,z:e}:null,tt.select(t==="remove"?null:i,e),t!=="remove"&&tt.celebrate(i,e),nr(),tt.overlay(Fe,bt,Ot,Xt),Gt(!a&&Ii?.done?"\u5DF2\u8FBE\u6210\u300C"+Ii.title+"\u300D\uFF0C\u53EF\u9886\u53D6\u5956\u52B1":l.msg+(l.cost>0?"  \u2212"+mt(l.cost)+" \u4E07":""))}function Gh(i,e){if(sr||Ei)return;if(!ii(i,e)){Gt("\u8FD9\u91CC\u5728\u6D77\u6E7E\u6216\u89C4\u5212\u8303\u56F4\u5916\uFF0C\u8BF7\u9009\u62E9\u9646\u5730");return}let t=zl(i,e);if(bt==="remove"){if(!t){Gt("\u70B9\u9009\u9700\u8981\u62C6\u9664\u7684\u8BBE\u65BD");return}gt={x:i,z:e},tt.select(i,e,!0),Ai("remove");return}if(bt){if(t){Gt("\u6B64\u5904\u5DF2\u6709"+nn[t.type].name+"\uFF0C\u8BF7\u9009\u62E9\u4EAE\u8D77\u7684\u7A7A\u5730");return}Nl(i,e,bt);return}if(gt?.x===i&&gt?.z===e&&!Ot&&t){Ai("detail");return}gt={x:i,z:e},tt.select(i,e),Zh()}function Wh(){let i=Pr(Fe);return wa("\u9884\u8BA1\u6708\u7ED3\u4F59 \xB7 \u73B0\u6709\u8D44\u91D1 "+mt(Fe.money)+" \u4E07",bs(i.net)+" \u4E07\u5143","ChartNoAxesCombined")+St("\u5C45\u6C11\u7A0E\u6536",mt(i.residentialTax)+" \u4E07")+St("\u4F01\u4E1A\u7A0E\u6536",mt(i.businessTax)+" \u4E07")+St("\u65C5\u6E38\u4E0E\u57CE\u5E02\u6D3B\u52A8",mt(i.tourism+(Fe.buff?.income||0))+" \u4E07")+St("\u8D22\u653F\u8865\u52A9",i.grant+" \u4E07")+St("\u5E02\u653F\u8BBE\u65BD\u7EF4\u62A4","\u2212"+i.maintenance+" \u4E07","bad")+(i.loan?St("\u5206\u671F\u8FD8\u6B3E","\u2212"+i.loan+" \u4E07","bad"):"")+St("\u5E02\u6C11\u6EE1\u610F\u5EA6 \xB7 \u9884\u8BA1\u4EBA\u53E3\u53D8\u5316",i.happy+"% \xB7 "+bs(i.growth)+" \u4EBA")}function P1(){let i=Xt;return wa("\u5E38\u4F4F\u4EBA\u53E3 \xB7 \u4F4F\u623F\u5BB9\u91CF "+mt(i.capacity)+" \u4EBA",mt(i.pop)+" \u4EBA","UsersRound")+'<div class="buttons">'+nt("layers","\u670D\u52A1\u56FE\u5C42","soft")+nt("budget","\u8D22\u653F\u9884\u7B97","soft")+"</div>"+ys(i.tip)+(i.buff?ys("\u5F53\u524D\u653F\u7B56 \xB7 "+i.buff):"")+St("\u7528\u7535 / \u4F9B\u7535",i.powerNeed+" / "+i.power)+fu(100*i.powerNeed/Math.max(1,i.power),!0)+St("\u7528\u6C34 / \u4F9B\u6C34",i.waterNeed+" / "+i.water)+fu(100*i.waterNeed/Math.max(1,i.water),!0)+St("\u52B3\u52A8\u4EBA\u53E3 / \u5DE5\u4F5C\u5C97\u4F4D",mt(i.workers)+" / "+mt(i.jobs))+St("\u6EE1\u610F\u5EA6 / \u5931\u4E1A\u7387",i.happy+"% / "+i.unemployment+"%")+St("\u62E5\u5835\u6307\u6570 / \u4F4F\u5B85\u6C61\u67D3",i.traffic+"% / "+i.pollution+"%")+St("\u6559\u80B2 / \u533B\u7597\u8986\u76D6",i.education+"% / "+i.health+"%")+St("\u7EFF\u5316 / \u516C\u4EA4\u8986\u76D6",i.green+"% / "+i.transit+"%")+St("\u672A\u8FDE\u901A\u5730\u5757",i.offline+" \u5904",i.offline?"bad":"good")+(Fe.event?nt("petition","\u5904\u7406\u5E02\u6C11\u8BAE\u6848"):"")}function Ai(i){let e=Xt,t=Ii,n=gt&&zl(gt.x,gt.z),r="";if(i==="budget"){let s=Fe.loans.length;mn(i,"\u8D22\u653F\u9884\u7B97",'<div id="balance">'+Wh()+'</div><h3>\u7EFC\u5408\u7A0E\u7387\u3000<span id="taxVal">'+Fe.tax+'%</span></h3><input type="range" aria-label="\u7EFC\u5408\u7A0E\u7387" min="6" max="18" value="'+Fe.tax+'" id="tax"><div class="meta">\u7A0E\u7387\u8D8A\u9AD8\uFF0C\u5F53\u6708\u6536\u5165\u8D8A\u591A\u3002\u957F\u671F\u9AD8\u7A0E\u8D1F\u4F1A\u964D\u4F4E\u6EE1\u610F\u5EA6\uFF0C\u5C45\u6C11\u53EF\u80FD\u642C\u79BB\u3002</div>'+(s?ys("\u5468\u8F6C\u91D1\u8FD8\u6B3E\u5269\u4F59 "+Fe.loans.join("\u3001")+" \u4E2A\u6708\uFF0C\u6BCF\u7B14\u6BCF\u6708\u507F\u8FD8 100 \u4E07\u3002"):"")+(Fe.money<1e3?s<2?nt("loan","\u7533\u8BF7\u5468\u8F6C\u91D1 2,500 \u4E07 \xB7 \u5206 27 \u4E2A\u6708\u507F\u8FD8","soft"):Fe.money<=-1e3?nt("loan","\u7533\u8BF7\u8D22\u653F\u91CD\u6574","soft"):"":"")+nt("close","\u5B8C\u6210")),ht("tax").oninput=a=>{Fe.tax=+a.target.value,ht("taxVal").textContent=Fe.tax+"%",Ri("balance",Wh()),nr()}}else if(i==="overview")mn(i,"\u5E02\u653F\u6982\u89C8",P1());else if(i==="layers"){for(let s in Bl)r+=A1("map-"+s,Bl[s],s===Ot);mn(i,"\u57CE\u5E02\u56FE\u5C42",'<div class="tabs">'+r+"</div>"+ys("\u9009\u62E9\u4E00\u9879\u6307\u6807\uFF0C\u67E5\u770B\u5404\u4E2A\u4F4F\u5B85\u8857\u533A\u7684\u670D\u52A1\u6C34\u5E73\u3002\u8DEF\u7F51\u56FE\u5C42\u8FD8\u4F1A\u6807\u51FA\u65AD\u8DEF\u7684\u8BBE\u65BD\u3002")+nt("clear","\u6062\u590D\u57CE\u5E02\u666F\u89C2","soft"))}else if(i==="task")if(t){let s=["home","park","road","bus","home","school","hospital","stadium","park","shop","home","budget","home"][Fe.goal],a=Fe.goal===2?"\u67E5\u770B\u9053\u8DEF":s==="budget"?"\u67E5\u770B\u8D22\u653F":"\u89C4\u5212"+nn[s].name;mn(i,"\u5E02\u957F\u4EFB\u52A1 \xB7 "+(Fe.goal+1)+" / 13",wa("\u5B8C\u6210\u5956\u52B1 "+mt(t.reward)+" \u4E07",t.title,"Trophy")+"<p>"+t.desc+"</p>"+St("\u5F53\u524D\u8FDB\u5EA6",mt(t.value)+" / "+mt(t.target))+fu(t.value/t.target*100)+(t.done?nt("claim","\u9886\u53D6 "+mt(t.reward)+" \u4E07\u5956\u52B1"):nt("goal-"+s,a))+nt("overview","\u67E5\u770B\u57CE\u5E02\u72B6\u51B5","soft"))}else mn(i,"\u5E02\u957F\u4EFB\u52A1",wa("13 \u9879\u6311\u6218\u5168\u90E8\u8FBE\u6210","\u6D77\u6E7E\u90FD\u4F1A","Trophy")+"<p>\u6D77\u6E7E\u7684\u65B0\u5730\u6807\u5DF2\u7ECF\u767B\u4E0A\u4E86\u65C5\u884C\u6742\u5FD7\u3002\u4F60\u53EF\u4EE5\u7EE7\u7EED\u6269\u5EFA\uFF0C\u4E5F\u53EF\u4EE5\u5728\u57CE\u5E02\u83DC\u5355\u4E2D\u5F00\u542F\u53E6\u4E00\u4E2A\u5B58\u6863\u3002</p>"+nt("city","\u7BA1\u7406\u57CE\u5E02"));else if(i==="petition"&&Fe.event){let s=Fe.event;mn(i,"\u5E02\u6C11\u8BAE\u6848",wa("\u8BF7\u5E02\u957F\u51B3\u5B9A",s.title,"Mail")+"<p>"+s.text+"</p>"+s.options.map((a,o)=>si("decide-"+o,"",a.label,a.desc,a.cost?a.cost+" \u4E07":"\u514D\u8D39")).join(""))}else if(i==="plan"||i in ws){let s=i==="plan"?["road","home","shop","factory","park","school","hospital","bus","water","power","tower","stadium"]:ws[i];for(let a of s){let o=nn[a],l=i==="plan"&&rn(Fe,gt.x,gt.z,a);r+=si((i==="plan"?"here-":"build-")+a,ba(a),o.name,l&&!l.ok?l.msg:o.desc,o.cost+" \u4E07",bt===a)}mn(i,i==="plan"?"\u9009\u62E9\u5EFA\u7B51":i==="service"?"\u516C\u5171\u670D\u52A1\u4E0E\u5730\u6807":"\u6C34\u7535\u8BBE\u65BD",r)}else if(i==="detail"&&n){let s=e.local[n.x+","+n.z],a=nn[n.type],o=rn(Fe,n.x,n.z,"upgrade"),l=s.capacity?"\u4F4F\u5B85\u5BB9\u91CF "+mt(s.capacity)+" \u4EBA":s.jobs?"\u5DE5\u4F5C\u5C97\u4F4D "+mt(s.jobs)+" \u4E2A":n.level===2?"\u57CE\u5E02\u4E3B\u5E72\u9053":"\u666E\u901A\u9053\u8DEF",c=a.levels[n.level],u=c?n.type==="road"?"\u63D0\u5347\u901A\u884C\u80FD\u529B":n.type==="home"?"\u5BB9\u91CF\u5347\u81F3 "+mt(c[0])+" \u4EBA":"\u5C97\u4F4D\u5347\u81F3 "+mt(c[1])+" \u4E2A":"";mn(i,a.name,si("locate",ba(n.type),l,"\u5B9A\u4F4D\u5230\u8BE5\u5730\u5757",a.max>1?n.level+" \u7EA7":"")+ys(s.tip)+(s.capacity?St("\u672C\u5730\u5B9C\u5C45\u5EA6",s.score+"%")+St("\u6559\u80B2 / \u533B\u7597",s.education+"% / "+s.health+"%")+St("\u516C\u56ED / \u516C\u4EA4",s.green+"% / "+s.transit+"%")+St("\u4F4F\u5B85\u6C61\u67D3",s.pollution+"%"):"")+St("\u7535\u529B / \u7528\u6C34\u9700\u6C42",s.powerNeed+" / "+s.waterNeed)+St("\u6708\u7EF4\u62A4\u8D39",s.upkeep+" \u4E07")+(c?nt("upgrade",u+" \xB7 "+o.cost+" \u4E07",o.ok?"action":"soft"):"")+(n.type==="hall"?nt("overview","\u5E02\u653F\u6982\u89C8"):nt("remove","\u62C6\u9664"+a.name,"danger")))}else if(i==="remove"&&n){let s=rn(Fe,n.x,n.z,"remove");if(!s.ok){Gt(s.msg);return}let a={...Fe,tiles:Fe.tiles.filter(c=>c!==n)},o=Pr(a),l=o.offline-e.offline;mn(i,"\u786E\u8BA4\u62C6\u9664"+nn[n.type].name+"\uFF1F","<p>\u62C6\u9664\u540E\u53EF\u56DE\u6536 "+mt(-s.cost)+" \u4E07\u5143\u3002"+(l>0?"\u8FD9\u5C06\u5BFC\u81F4 "+l+" \u5904\u8BBE\u65BD\u5931\u53BB\u9053\u8DEF\u8FDE\u63A5\u3002":"")+"</p>"+St("\u53EF\u5BB9\u7EB3\u5C45\u6C11",mt(e.capacity)+" \u2192 "+mt(o.capacity))+St("\u6708\u7ED3\u4F59",bs(e.net)+" \u2192 "+bs(o.net)+" \u4E07")+'<div class="buttons">'+nt("close","\u4FDD\u7559","soft")+nt("bulldoze","\u786E\u8BA4\u62C6\u9664","danger")+"</div>")}else i==="settings"?mn(i,"\u6E38\u620F\u8BBE\u7F6E",si("tour",qt("Building2"),"\u73AF\u57CE\u822A\u62CD","\u6536\u8D77\u754C\u9762\uFF0C\u73AF\u7ED5\u57CE\u5E02\u6B23\u8D4F\u5929\u9645\u7EBF")+si("sound",qt(Li?"Volume2":"VolumeX"),"\u80CC\u666F\u97F3\u4E50","\u6D77\u6E7E\u6668\u66F2",Li?"\u5F00\u542F":"\u5173\u95ED")+si("night",qt(er?"Moon":"Sun"),"\u57CE\u5E02\u5149\u7167","\u5728\u65E5\u95F4\u4E0E\u591C\u666F\u4E4B\u95F4\u5207\u6362",er?"\u591C\u666F":"\u767D\u5929")+si("quality",qt("Box"),"\u753B\u9762\u7CBE\u5EA6",Yh?"\u517C\u5BB9\u89C6\u56FE \xB7 \u63D0\u9AD8\u7CBE\u5EA6\u8BA9\u753B\u9762\u66F4\u6E05\u6670":"\u82E5\u624B\u673A\u53D1\u70ED\u6216\u753B\u9762\u5361\u987F\uFF0C\u53EF\u5207\u6362\u5230\u6D41\u7545\u6A21\u5F0F",Pi?"\u9AD8\u6E05":"\u6D41\u7545")+si("help",qt("Info"),"\u5E02\u957F\u624B\u518C","\u67E5\u770B\u64CD\u4F5C\u548C\u89C4\u5212\u6280\u5DE7")+si("city",qt("Map"),"\u57CE\u5E02\u5B58\u6863","\u4E24\u79CD\u5F00\u5C40\uFF0C\u8FDB\u5EA6\u5206\u522B\u4FDD\u5B58")+'<p class="meta">'+(Ta?"\u8FDB\u5EA6\u5DF2\u81EA\u52A8\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002\u6E05\u9664\u7F51\u7AD9\u6570\u636E\u4F1A\u5220\u9664\u5B58\u6863\u3002":"\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u672C\u5730\u5B58\u6863\uFF0C\u8BF7\u52FF\u5173\u95ED\u9875\u9762\u3002")+"</p>"):i==="city"?mn(i,"\u6211\u7684\u57CE\u5E02",Ol.map((s,a)=>si("switch-"+a,qt(a?"TreePine":"Building2"),s+" \xB7 "+(a?"\u4ECE\u5C0F\u9547\u8D77\u6B65":"\u63A5\u624B\u6CBF\u6D77\u90FD\u5E02"),ai[a]?mt(ai[a].pop)+" \u4EBA \xB7 \u4EFB\u804C "+ai[a].month+" \u4E2A\u6708":a?"432 \u540D\u5C45\u6C11\uFF0C\u4ECE\u6E2F\u53E3\u5F00\u59CB\u89C4\u5212":"8,614 \u540D\u5C45\u6C11\uFF0C\u5B8C\u5584\u8001\u57CE\u670D\u52A1",a===Dt?"\u5F53\u524D":ai[a]?"\u7EE7\u7EED":"\u65B0\u5EFA",Dt===a)).join("")+ys("\u4E24\u5EA7\u57CE\u5E02\u5404\u81EA\u4FDD\u5B58\u3002\u79BB\u5F00\u9875\u9762\u65F6\uFF0C\u57CE\u5E02\u65F6\u95F4\u4F1A\u6682\u505C\u3002")+nt("save","\u4FDD\u5B58\u5F53\u524D\u8FDB\u5EA6","soft")+nt("reset","\u91CD\u65B0\u5F00\u59CB\u5F53\u524D\u57CE\u5E02","danger")):i==="reset"?mn(i,"\u91CD\u65B0\u5F00\u59CB"+Ol[Dt]+"\uFF1F",'<p>\u5C06\u6E05\u9664\u8FD9\u5EA7\u57CE\u5E02\u7684\u8FDB\u5EA6\uFF0C\u53E6\u4E00\u5EA7\u57CE\u5E02\u4F1A\u4FDD\u7559\u3002\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002</p><div class="buttons">'+nt("city","\u53D6\u6D88","soft")+nt("restart","\u786E\u8BA4\u91CD\u5F00","danger")+"</div>"):i==="help"&&mn(i,"\u5E02\u957F\u624B\u518C","<h3>\u89C4\u5212\u7B2C\u4E00\u6761\u8857</h3><p>\u9009\u4E0B\u65B9\u7684\u4F4F\u5B85\uFF0C\u70B9\u6CBF\u8DEF\u4EAE\u8D77\u7684\u7EFF\u5730\u5C31\u80FD\u5EFA\u623F\u3002\u6309 \xD7 \u9000\u51FA\u89C4\u5212\u3002\u9009\u62E9\u9053\u8DEF\u53EF\u4ECE\u5DF2\u6709\u8DEF\u53E3\u9010\u683C\u5411\u5916\u94FA\u8DEF\u3002\u65B0\u5EFA\u540E\u53EF\u5728\u672C\u6708\u5185\u64A4\u9500\u6700\u8FD1\u4E00\u7B14\u3002</p><h3>\u8C03\u6574\u89C6\u89D2</h3><p>\u5355\u6307\u62D6\u52A8\u5730\u56FE\uFF0C\u53CC\u6307\u7F29\u653E\u3001\u65CB\u8F6C\u6216\u4E0A\u4E0B\u6ED1\u52A8\u3002\u7535\u8111\u53EF\u6EDA\u8F6E\u7F29\u653E\u3001\u6309\u4F4F\u53F3\u952E\u8F6C\u52A8\u3002\u70B9\u6307\u5317\u9488\u56DE\u5E02\u4E2D\u5FC3\uFF0C\u70B9\u65B9\u5757\u5207\u6362\u4FEF\u89C6\u89D2\u5EA6\u3002</p><h3>\u7ECF\u8425\u4E0E\u5347\u7EA7</h3><p>\u70B9\u5EFA\u7B51\u6216\u9053\u8DEF\u67E5\u770B\u8BE6\u60C5\u4E0E\u5347\u7EA7\u8D39\u7528\u3002\u4F4F\u5B85\u9760\u8FD1\u5B66\u6821\u3001\u516C\u56ED\u3001\u533B\u9662\u66F4\u53D7\u6B22\u8FCE\u3002\u7528\u5DE5\u4E1A\u4E0E\u5546\u4E1A\u63D0\u4F9B\u5C97\u4F4D\uFF0C\u7559\u610F\u6C34\u7535\u4F59\u91CF\u548C\u8DEF\u7F51\u8FDE\u901A\u3002</p><h3>\u65F6\u95F4\u4E0E\u8D22\u653F</h3><p>\u6BCF 12 \u79D2\u7ED3\u7B97\u4E00\u4E2A\u6708\uFF0C\u53EF\u6682\u505C\u6216\u52A0\u901F\u3002\u70B9\u8D44\u91D1\u8C03\u6574\u7A0E\u7387\uFF0C\u8D44\u91D1\u4F4E\u4E8E 1,000 \u4E07\u53EF\u7533\u8BF7\u5468\u8F6C\u91D1\u3002\u8BAE\u6848\u4F1A\u5F71\u54CD\u63A5\u4E0B\u6765 6 \u4E2A\u6708\u7684\u7ECF\u8425\u3002</p>"+nt("task","\u67E5\u770B\u5F53\u524D\u4EFB\u52A1"))}function Xh(i,e=!1){e||tr(),Dt=i,Fe=e||!ai[Dt]?$f(qf(!!Dt)):ai[Dt],Fl=0,Br=1,Or=!1,Ms(),Zn(),tt.rebuild(Fe),tt.home(!!Dt),Gt("\u6B22\u8FCE\u56DE\u5230"+Ol[Dt])}function uu(i){let[e,t]=i.split("-");if(i==="tour"){Ei=!Ei,Ei&&Zn(),ht("hud").classList.toggle("tour",Ei),tt.tour(Ei);return}if(e==="tool"){bt===t&&!ws[t]?Zn():ws[t]?Ai(t):Zn(t);return}if(e==="map"){Zn("",t);return}if(e==="switch"){+t===Dt?Ci():Xh(+t);return}if(e==="decide"){let n=mh(Fe,+t);n.ok&&(Jn=null,Ci(),nr()),Gt(n.msg);return}if(e==="build"){Zn(t);return}if(e==="here"){Nl(gt.x,gt.z,t);return}if(e==="goal"){t==="budget"?Ai("budget"):Fe.goal===2?(Zn(),Gt("\u70B9\u9009\u666E\u901A\u9053\u8DEF\u540E\u9009\u62E9\u5347\u7EA7")):Zn(t);return}switch(i){case"clear":Zn();break;case"close":Ci();break;case"save":tr(),Ci(),Gt(Ta?"\u8FDB\u5EA6\u5DF2\u4FDD\u5B58\u5728\u672C\u673A":"\u65E0\u6CD5\u5B58\u6863\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u8BBE\u7F6E");break;case"restart":Xh(Dt,!0);break;case"undo":Jn&&(Fe.tiles=Jn.tiles,Fe.money+=Jn.amount,tt.rebuild(Fe,Jn.road),tt.select(null),Jn=null,nr(),tt.overlay(Fe,bt,Ot,Xt),Gt("\u5DF2\u64A4\u9500\u5EFA\u9020\uFF0C\u8D39\u7528\u5DF2\u8FD4\u8FD8"));break;case"bulldoze":Nl(gt.x,gt.z,"remove");break;case"upgrade":Nl(gt.x,gt.z,"upgrade");break;case"claim":{let n=ph(Fe);Gt(n.msg),n.ok&&Zn();break}case"loan":{mn("loan","\u786E\u8BA4\u8D22\u653F\u5B89\u6392",Fe.loans.length<2?"<p>\u5230\u8D26 2,500 \u4E07\uFF0C\u672A\u6765 27 \u4E2A\u6708\u6BCF\u6708\u8FD8\u6B3E 100 \u4E07\uFF0C\u5408\u8BA1\u507F\u8FD8 2,700 \u4E07\u3002</p>"+nt("borrow","\u786E\u8BA4\u7533\u8BF7")+nt("budget","\u8FD4\u56DE\u9884\u7B97","soft"):"<p>\u53EF\u7528\u8D44\u91D1\u6062\u590D\u81F3 1,500 \u4E07\u3002\u4E24\u7B14\u8D37\u6B3E\u91CD\u65B0\u8BA1\u65F6\uFF0C\u5171 27 \u4E2A\u6708\uFF0C\u6BCF\u6708\u8FD8\u6B3E 200 \u4E07\u3002</p>"+nt("borrow","\u786E\u8BA4\u91CD\u6574")+nt("budget","\u8FD4\u56DE\u9884\u7B97","soft"));break}case"borrow":{let n=gh(Fe);Gt(n.msg),nr(),tt.overlay(Fe,bt,Ot,Xt),Ai("budget");break}case"locate":tt.locate(gt.x,gt.z),Ci();break;case"in":tt.zoom(.79);break;case"out":tt.zoom(1.26);break;case"left":tt.rotate(-1);break;case"right":tt.rotate(1);break;case"view":tt.view();break;case"home":tt.home(!!Dt);break;case"night":er=!er,tt.night(er),Ms(),sr&&Ai("settings");break;case"quality":Pi=!Pi,tt.high(Pi),tr(),Ai("settings");break;case"sound":Li=!Li,du=!0,hu(),Ms(),tr(),sr&&Ai("settings");break;case"pause":Or=!Or,Ms();break;case"speed":Br=Br===1?2:Br===2?4:1,Or=!1,Ms();break;default:Ai(i)}}ht("hud").addEventListener("click",i=>{let e=i.target.closest("button");i.target===ht("veil")&&Ci(),!(!e||!e.dataset.do)&&uu(e.dataset.do)});ir.addEventListener("keydown",i=>{if(i.key==="Escape"){Ei?uu("tour"):sr?Ci():Zn();return}if(Ei||sr||i.target.tagName==="INPUT"||i.target.tagName==="BUTTON"&&i.key===" ")return;let e={" ":"pause","+":"in","=":"in","-":"out",q:"left",e:"right",v:"view",h:"home",n:"night"}[i.key.toLowerCase()];e?(i.preventDefault(),uu(e)):i.key.startsWith("Arrow")&&tt.pan(i.key==="ArrowRight"?-60:i.key==="ArrowLeft"?60:0,i.key==="ArrowUp"?60:i.key==="ArrowDown"?-60:0)});var kl=0;function Jh(i){if(requestAnimationFrame(Jh),ir.hidden)return;let e=i-kl;if(e<1e3/(Pi?60:32)-1)return;kl=i;let t=Math.min(.15,e/1e3),n=!sr&&!Or;if(n&&!Ei&&(Fl+=Math.min(.7,e*.001)*Br,Fl>=12)){Fl-=12;let r=Ii?.done;Jn=null;let s=xh(Fe);nr(),(bt||Ot)&&tt.overlay(Fe,bt,Ot,Xt),!r&&Ii?.done?Gt(Ii.title+"\u8FBE\u6210\uFF0C\u70B9\u51FB\u4EFB\u52A1\u9886\u53D6\u5E02\u653F\u5956\u52B1"):s.msg?Gt(s.msg):(Xt.net<0||Xt.offline||Xt.powerNeed>Xt.power||Xt.waterNeed>Xt.water)&&Fe.month%4===0&&Gt(Xt.tip)}tt.update(t,n?t*Math.sqrt(Br):0)}ir.addEventListener("visibilitychange",()=>{kl=performance.now(),ir.hidden&&tr(),hu()});window.addEventListener("pagehide",tr);function I1(){C1();let i=t=>{ht("compass").firstElementChild.style.transform="rotate("+t+"rad)"},e=ht("world");try{if(!window.WebGL2RenderingContext)throw new Error("WebGL 2 unavailable");tt=Fh(e,Gh,i,Pi),tt.rebuild(Fe),tt.home(!!Dt),tt.update(.016,0),e.addEventListener("webglcontextlost",t=>{t.preventDefault(),tr(),Gt("\u753B\u9762\u6682\u65F6\u4E2D\u65AD\uFF0C\u8FDB\u5EA6\u5DF2\u4FDD\u5B58\u3002\u8BF7\u5237\u65B0\u9875\u9762\u6062\u590D\u3002")})}catch(t){t.message!=="WebGL 2 unsupported"&&console.info("\u4F7F\u7528\u517C\u5BB9\u89C6\u56FE",t.message);let n=e.cloneNode(!1);e.replaceWith(n),Yh=!0,tt=zh(n,Gh,i,Pi),tt.rebuild(Fe),tt.home(!!Dt),tt.update(.016,0)}nr(),Ms(),rr("hud"),rr("load",!1),kl=performance.now(),requestAnimationFrame(Jh)}I1();})();
