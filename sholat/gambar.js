// Semua gambar dibuat dengan SVG. Tokoh menghadap kiblat ke arah kanan pada gambar tampak samping.
const KULIT='#e9b98f',KULIT2='#d99f73',TINTA='#1d2b38';
const BAJU={ // w: warna baju, w2: bayangan, s: bawahan
 peci:{w:'#f7f4ea',w2:'#d9d6c8',s:'#1f7a74',s2:'#155b57',t:'#22313f'},
 mukena:{w:'#fbeef1',w2:'#e6c9d1',s:'#fbeef1',s2:'#e6c9d1',t:'#c8788c'}};
const gr=(p,c,w,x='')=>`<polyline points="${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const bul=(x,y,r,c,x2='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
const wajahDepan=(x,y,o={})=>{const d=o.d||0,m=o.tunduk?`<path d="M${x-13+d} ${y+3}q5 4 9 0M${x+4+d} ${y+3}q5 4 9 0" fill="none" stroke="${TINTA}" stroke-width="2.6" stroke-linecap="round"/>`:bul(x-9+d,y+2,3,TINTA)+bul(x+9+d,y+2,3,TINTA);
 return m+`<path d="M${x-6+d} ${y+13}q6 5 12 0" fill="none" stroke="#a8553f" stroke-width="2.6" stroke-linecap="round"/>`+bul(x-15+d,y+10,4,'#e79a80','opacity=".6"')+bul(x+15+d,y+10,4,'#e79a80','opacity=".6"')};
function kepalaDepan(k,x,y,o={}){const b=BAJU[k],f=bul(x,y,27,KULIT);
 if(k==='mukena')return `<path d="M${x} ${y-36}c-26 0-35 20-34 42 1 26-8 34-16 46h100c-8-12-17-20-16-46 1-22-8-42-34-42z" fill="${b.w}"/><ellipse cx="${x+(o.d||0)/2}" cy="${y+2}" rx="23" ry="25" fill="${KULIT}"/><path d="M${x-22} ${y-9}q22-18 44 0" fill="none" stroke="${b.t}" stroke-width="3"/>`+wajahDepan(x,y+1,o);
 return bul(x-27+(o.d||0)/3,y+3,6,KULIT2)+bul(x+27+(o.d||0)/3,y+3,6,KULIT2)+f+(o.basah?rambut(x,y):`<path d="M${x-27} ${y-7}l3-24q24-9 48 0l3 24q-27-9-54 0z" fill="${b.t}"/>`)+wajahDepan(x,y,o)}
const rambut=(x,y)=>`<path d="M${x-28} ${y-2}c-3-32 14-36 28-36s31 4 28 36c-5-8-8-13-12-16-10 5-24 5-32 0-5 3-8 8-12 16z" fill="#3a2a22"/>`;
// kepala tampak samping, menghadap kanan; r = putaran
function kepalaSamping(k,x,y,r=0){const b=BAJU[k];return `<g transform="translate(${x} ${y}) rotate(${r})">${k==='mukena'?
 `<path d="M8-32C-22-36-36-14-32 10c2 14-4 24-10 34l52 2c8-8 6-16 4-22 6-12 8-40-6-56z" fill="${b.w}"/><path d="M8-24c-14 10-16 36-2 48 16 2 22-8 22-20 4-1 4-4 0-8 0-12-8-20-20-20z" fill="${KULIT}"/><path d="M8-26c-16 10-17 38-3 51" fill="none" stroke="${b.t}" stroke-width="3"/>`:
 `${bul(0,0,27,KULIT)}<path d="M24-6q10 8 1 12z" fill="${KULIT}"/><path d="M-27-8l2-22q24-10 48-2l3 20q-26-7-53 4z" fill="${b.t}"/><path d="M-27-8q-2 18 8 27l6-20z" fill="#3a2a22"/>${bul(-5,4,6,KULIT2)}`}
 <path d="M11 1q5 4 9 0" fill="none" stroke="${TINTA}" stroke-width="2.6" stroke-linecap="round"/><path d="M14 14q5 2 8-1" fill="none" stroke="#a8553f" stroke-width="2.6" stroke-linecap="round"/></g>`}
const sajadah=(x,w,y=286)=>`<path d="M${x} ${y}h${w}l10 14h-${w+20}z" fill="#b5483a"/><path d="M${x+6} ${y+4}h${w-12}l5 6h-${w-2}z" fill="none" stroke="#f0c05a" stroke-width="2.4"/>`;
// berdiri tampak depan: lengan [siku, tangan] kiri lalu kanan pada gambar
function berdiri(k,ln,o={}){const b=BAJU[k],muk=k==='mukena';
 const kaki=`<ellipse cx="132" cy="284" rx="15" ry="7" fill="${KULIT2}"/><ellipse cx="168" cy="284" rx="15" ry="7" fill="${KULIT2}"/>`;
 const badan=muk?`<path d="M112 190L100 280h100l-12-90z" fill="${b.s2}"/><path d="M128 96c-22 14-32 60-36 112q58 22 116 0c-4-52-14-98-36-112z" fill="${b.w}"/><path d="M92 208q58 22 116 0" fill="none" stroke="${b.t}" stroke-width="4"/>`:
  `<path d="M116 180l-6 98q40 9 80 0l-6-98z" fill="${b.s}"/><path d="M150 186v93" stroke="${b.s2}" stroke-width="4"/><path d="M121 104q29-12 58 0l10 90q-39 12-78 0z" fill="${b.w}"/><path d="M150 100v44" stroke="${b.w2}" stroke-width="4"/>`;
 const lengan=(ln||[]).map((p,i)=>[p,i]).sort((a,b)=>o.balik?b[1]-a[1]:0).map(([p,i])=>{const [e,t]=p,s=i?[178,112]:[122,112];return gr(`${s} ${e} ${t}`,b.w2,24)+gr(`${s} ${e} ${t}`,b.w,19)+bul(t[0],t[1],9.5,KULIT)}).join('');
 return kaki+badan+(o.depan?'':lengan)+kepalaDepan(k,150,66,{tunduk:1,...o})+(o.depan?lengan:'')}
function duduk(k,m){const b=BAJU[k],muk=k==='mukena',hip=m==='tawarruk'?4:0; // tampak samping
 const kakiKanan=`<path d="M84 262q-16 2-20 22h20q8-8 12-18z" fill="${KULIT2}"/>`; // telapak kanan ditegakkan
 const kakiKiri=m==='tawarruk'?`<path d="M136 288q22 3 36-2 8-6-4-9l-36 1z" fill="${KULIT}"/>`:`<path d="M80 288h40v-9H88q-10 2-8 9z" fill="${KULIT}"/>`;
 const paha=`<path d="M92 ${232+hip}q-20 28-4 46l110 2q26-2 24-22-2-18-26-20l-62-12z" fill="${b.s}"/><path d="M96 276h112" stroke="${b.s2}" stroke-width="5" stroke-linecap="round"/>`;
 const badan=muk?`<path d="M100 120c-20 20-30 80-28 134q50 16 112-4c-6-24-26-34-32-60-3-30-4-52-14-70z" fill="${b.w}"/><path d="M72 254q50 16 112-4" fill="none" stroke="${b.t}" stroke-width="4"/>`:`<path d="M102 128q26-12 42 4l4 104q-34 14-62 2z" fill="${b.w}"/>`;
 const tj=m!=='iftirasy';
 const lengan=gr('126 146 134 198 186 230',b.w2,25)+gr('126 146 134 198 186 230',b.w,20)+(tj?`<path d="M190 222q18-2 20 8-2 9-20 7z" fill="${KULIT}"/>`+gr('206 226 232 219',KULIT,7):`<path d="M190 222l24 5q8 3 4 8l-28 2z" fill="${KULIT}"/>`);
 return kakiKanan+(m==='tawarruk'?'':kakiKiri)+paha+(m==='tawarruk'?kakiKiri:'')+badan+lengan+kepalaSamping(k,128,96,10)}
const POSE={
 berdiri:k=>sajadah(80,140)+berdiri(k,[[[112,152],[114,190]],[[188,152],[186,190]]]),
 takbir:k=>sajadah(80,140)+berdiri(k,[[[88,134],[104,84]],[[212,134],[196,84]]],{depan:1}),
 sedekap:k=>sajadah(80,140)+berdiri(k,[[[104,154],[164,158]],[[196,154],[138,166]]],{balik:1}),
 iktidal:k=>sajadah(80,140)+berdiri(k,[[[112,152],[114,192]],[[188,152],[186,192]]]),
 doa:k=>sajadah(80,140)+berdiri(k,[[[104,156],[132,132]],[[196,156],[168,132]]]),
 rukuk:k=>{const b=BAJU[k],muk=k==='mukena';return sajadah(70,190)+`<path d="M92 284h34q8-8-6-11H92z" fill="${KULIT2}"/>`+
  `<path d="M84 150q-10 60-2 126h44l4-116z" fill="${b.s}"/><path d="M106 180v94" stroke="${b.s2}" stroke-width="4"/>`+
  (muk?`<path d="M82 132q50-14 122-6l14 40q-14 32-44 34-40 2-92-4-14-34 0-64z" fill="${b.w}"/><path d="M82 196q52 8 92 4" fill="none" stroke="${b.t}" stroke-width="4"/>`:`<path d="M80 134q54-14 118-6 14 20 0 42-56 10-114 8-14-22-4-44z" fill="${b.w}"/>`)+
  gr('184 152 164 190 126 212',b.w2,24)+gr('184 152 164 190 126 212',b.w,19)+bul(122,214,10,KULIT)+kepalaSamping(k,226,146,68)},
 sujud:k=>{const b=BAJU[k],muk=k==='mukena';return sajadah(44,226)+`<path d="M58 286q-8-18 4-26l20 14-6 12z" fill="${KULIT2}"/>`+
  `<path d="M66 268l66 14q18 2 18-16l-20-62-34-16q-26 6-20 40l12 26-22-2z" fill="${b.s}"/><path d="M80 268l50 9" stroke="${b.s2}" stroke-width="5" stroke-linecap="round"/>`+
  (muk?`<path d="M88 192q14-20 48-6l80 44q14 16-2 30l-34 4q-60 0-86-14-14-30-6-58z" fill="${b.w}"/><path d="M94 250q26 14 86 14" fill="none" stroke="${b.t}" stroke-width="4"/>`:`<path d="M86 196q16-22 48-8l74 44q10 16-6 26-62-8-108-24-14-18-8-38z" fill="${b.w}"/>`)+
  kepalaSamping(k,228,254,98)+gr('196 236 180 256 206 276',b.w2,23)+gr('196 236 180 256 206 276',b.w,18)+`<path d="M204 270q24 4 32 12 0 4-8 4h-26z" fill="${KULIT}"/>`},
 iftirasy:k=>sajadah(50,190)+duduk(k,'iftirasy'),tasyahud:k=>sajadah(50,190)+duduk(k,'tasyahud'),tawarruk:k=>sajadah(50,190)+duduk(k,'tawarruk'),
 salam:k=>{const f=(x,d)=>{const b=BAJU[k],muk=k==='mukena';return `<g transform="translate(${x} 74) scale(.72)"><path d="M84 252q66-34 132 0 18 22-10 30H94q-28-8-10-30z" fill="${b.s}"/>${muk?`<path d="M128 96c-24 16-40 80-46 148q68 24 136 0c-6-68-22-132-46-148z" fill="${b.w}"/><path d="M82 244q68 24 136 0" fill="none" stroke="${b.t}" stroke-width="4"/>`:`<path d="M121 104q29-12 58 0l12 134q-41 14-82 0z" fill="${b.w}"/>`}${[[122,106],[178,194]].map(([a,h],i)=>gr(`${a} 114 ${i?200:100} 170 ${h} 238`,b.w2,24)+gr(`${a} 114 ${i?200:100} 170 ${h} 238`,b.w,19)+bul(h,240,10,KULIT)).join('')}${kepalaDepan(k,150,66,{d,tunduk:1})}</g>`},
  pn=(x,l,t)=>`<path d="M${x} 62h${l*34}" stroke="#c8553d" stroke-width="6" stroke-linecap="round"/><path d="M${x+l*28} 51l${l*14} 11 ${l*-14} 11" fill="none" stroke="#c8553d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><text x="${x+l*18}" y="38" text-anchor="middle" font-size="19" font-weight="700" fill="${TINTA}">${t}</text>`;
  return sajadah(24,252)+f(-32,-11)+f(116,11)+pn(92,-1,'1. Kanan')+pn(206,1,'2. Kiri')}};
const pose=(g,k='peci',v='0 0 300 306')=>`<svg viewBox="${v}" role="img" aria-label="Gambar gerakan ${g}">${POSE[g](k)}</svg>`;

// ---- wudhu: tokoh berbaju lengan pendek di dekat keran; bagian yang dibasuh berwarna biru air ----
const AIR='#3aa6dd',tetes=(x,y,s=1)=>`<path d="M${x} ${y}c${5*s} ${7*s} ${7*s} ${10*s} ${7*s} ${14*s}a${7*s} ${7*s} 0 0 1-${14*s} 0c0-${4*s} ${2*s}-${7*s} ${7*s}-${14*s}z" fill="${AIR}"/>`;
const keran=`<path d="M300 40v266" stroke="#8fa3ab" stroke-width="18"/><path d="M300 150h-46q-14 0-14 14v12" fill="none" stroke="#8fa3ab" stroke-width="16" stroke-linecap="round"/><path d="M262 134h24" stroke="#c8553d" stroke-width="9" stroke-linecap="round"/>`;
const FOKUS={siap:'20 10 290 310',telapak:'70 100 220 200',kumur:'60 0 210 190',hidung:'60 0 210 190',wajah:'60 0 210 190',tangankanan:'20 70 250 220',tangankiri:'50 70 250 220',kepala:'60 -6 200 180',telinga:'60 0 200 180',kaki:'50 170 220 160',doa:'20 10 290 310'};
function wudhu(z,k='peci'){const muk=k==='mukena',bj=muk?'#d98ba0':'#3f9c8f',bj2=muk?'#b96a80':'#2c7a70',cl='#41556b';
 const biru=(on,c)=>on?'#8fd0f2':c,ta=z==='tangankanan',ti=z==='tangankiri';
 // lengan: bahu, siku, tangan. Kanan anak ada di kiri gambar.
 const P={siap:[[104,176,112,216],[196,176,188,216]],telapak:[[108,178,168,204],[204,178,196,206]],kumur:[[96,160,140,108],[196,176,188,216]],hidung:[[96,160,142,94],[196,176,188,216]],wajah:[[92,150,122,94],[208,150,178,94]],tangankanan:[[92,166,62,200],[176,184,94,178]],tangankiri:[[124,184,206,178],[208,166,238,200]],kepala:[[86,104,128,36],[214,104,172,36]],telinga:[[88,130,116,74],[212,130,184,74]],kaki:[[108,190,124,234],[196,176,188,216]],doa:[[104,176,132,150],[196,176,168,150]]}[z];
 const lg=(p,i)=>{const s=i?178:122,b=biru(i?ti:ta,KULIT),h=biru((i?ti:ta)||z==='telapak',KULIT);return gr(`${s} 126 ${p[0]} ${p[1]}`,KULIT,17)+gr(`${p[0]} ${p[1]} ${p[2]} ${p[3]}`,b,16)+bul(p[0],p[1],8,b)+gr(`${s} 124 ${s+(p[0]-s)*.45} ${124+(p[1]-124)*.45}`,bj,25)+bul(p[2],p[3],11,h)};
 const kk=biru(z==='kaki',KULIT);
 const kaki=[128,172].map(x=>gr(`${x} 210 ${x} 262`,cl,27)+gr(`${x} 262 ${x} 292`,kk,17)+`<ellipse cx="${x+(x<150?-6:6)}" cy="298" rx="19" ry="9" fill="${kk}"/>`).join('');
 const mk=biru(z==='wajah',KULIT),tl=biru(z==='telinga',KULIT2);
 const rb=biru(z==='kepala','#3a2a22');
 const kpl=(muk?`<path d="M116 62c-10 40-8 56-2 68h72c6-12 8-28-2-68z" fill="${rb}"/>`:'')+bul(122,69,7,tl)+bul(178,69,7,tl)+bul(150,66,28,mk)+rambut(150,66).replace('#3a2a22',rb)+wajahDepan(150,66,{tunduk:z==='wajah'||z==='kepala'||z==='doa'})+
  (z==='kumur'?`<ellipse cx="150" cy="80" rx="8" ry="6" fill="#a8553f"/><ellipse cx="150" cy="82" rx="6" ry="3.6" fill="${AIR}"/>`:'')+(z==='hidung'?`<path d="M144 70q6-14 12 0-6 7-12 0z" fill="#8fd0f2" stroke="${AIR}" stroke-width="2"/>`:'');
 const T={telapak:[[176,214],[196,222],[186,238]],kumur:[[136,122],[150,128]],hidung:[[138,110],[152,116]],wajah:[[112,104],[150,104],[186,104]],tangankanan:[[56,212],[76,206],[90,192]],tangankiri:[[244,212],[224,206],[210,192]],kepala:[[108,30],[150,8],[190,30]],telinga:[[106,86],[194,86]],kaki:[[104,262],[150,268],[196,262]],siap:[],doa:[]}[z];
 const alir=['siap','telapak'].includes(z)?`<path d="M240 184v${z==='siap'?140:20}" stroke="${AIR}" stroke-width="9" stroke-linecap="round" opacity=".75"/>`:'';
 const klp=z==='telapak'?`<path d="M240 200q-20 0-44 6" stroke="${AIR}" stroke-width="7" fill="none" opacity=".75" stroke-linecap="round"/>`:'';
 const depan=['wajah','kepala','kumur','hidung','telinga'].includes(z);
 return `<svg viewBox="${FOKUS[z]}" role="img" aria-label="Gambar wudhu"><path d="M-400 306H800v400H-400z" fill="#b9d3d2"/>${keran}${alir}${kaki}<path d="M120 112q30-12 60 0l8 104q-38 12-76 0z" fill="${bj}"/><path d="M112 212q38 12 76 0" stroke="${bj2}" stroke-width="4" fill="none"/>${depan?kpl+lg(P[0],0)+lg(P[1],1):z==='tangankiri'?kpl+lg(P[1],1)+lg(P[0],0):kpl+lg(P[0],0)+lg(P[1],1)}${klp}${T.map(t=>tetes(t[0],t[1],.8)).join('')}</svg>`}

// ---- lentera: n = 0 mati, 1..3 makin terang ----
function lentera(n){const c=['#5a6d7a','#d59a4c','#f3b23e','#ffd25e'][n];
 return `<svg viewBox="0 0 60 92" aria-hidden="true">${n?`<circle cx="30" cy="52" r="${20+n*3}" fill="#ffd25e" opacity="${n*.1}"/>`:''}<path d="M30 0v14" stroke="#c9b27a" stroke-width="2.5"/><path d="M20 24q10-16 20 0z" fill="#8a6a2f"/><path d="M16 26h28l6 12-6 32H16l-6-32z" fill="${c}" stroke="#8a6a2f" stroke-width="3" stroke-linejoin="round"/><path d="M30 26v44M10 38h40M22 27l-4 11 5 32M38 27l4 11-5 32" stroke="#8a6a2f" stroke-width="1.8" fill="none"/>${n?`<path d="M30 42c6 7 7 10 7 13a7 7 0 0 1-14 0c0-3 1-6 7-13z" fill="#fff6d2"/>`:''}<path d="M20 70h20l-3 7H23zM30 77v11" fill="#8a6a2f" stroke="#8a6a2f" stroke-width="2.5"/></svg>`}
// langit mengikuti jam
function langit(j=new Date().getHours()){return j>=4&&j<6?['#28386b','#f0a27c',0,1]:j>=6&&j<15?['#5db4dc','#cdebf0',1,0]:j>=15&&j<17?['#6aaed0','#f6dba6',1,0]:j>=17&&j<19?['#3b3f7d','#f28f5c',0,1]:['#10233f','#2b5876',0,1]}
function masjid(){const [a,b,s,m]=langit(),bin=[[60,60],[150,110],[250,40],[330,90],[660,50],[760,100],[860,46],[950,120],[480,34],[560,100]];
 return `<svg class="lat" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs><linearGradient id="lg" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".62" stop-color="${b}"/></linearGradient></defs><path d="M0 0h1000v620H0z" fill="url(#lg)"/>${m?bin.map(([x,y],i)=>bul(x,y,i%3?2.2:3.4,'#fff6d2')).join('')+`<path d="M842 96a46 46 0 1 0 34 78 38 38 0 1 1-34-78z" fill="#ffe7a3"/>`:''}${s?bul(850,120,42,'#ffe28a'):''}
 <g fill="#2f8f86"><path d="M500 118c4 26 104 62 104 150H396c0-88 100-124 104-150z"/><path d="M250 210c2 14 54 34 54 82H196c0-48 52-68 54-82zM750 210c2 14 54 34 54 82H696c0-48 52-68 54-82z"/></g>
 <path d="M500 84v38" stroke="#f0c05a" stroke-width="6" stroke-linecap="round"/><path d="M508 66a14 14 0 1 0 6 22 11 11 0 1 1-6-22z" fill="#f0c05a"/>
 <g fill="#ecdcbf"><path d="M70 170h40v450H70zM890 170h40v450h-40z"/><path d="M60 236h60v16H60zM880 236h60v16h-60z"/></g><g fill="#2f8f86"><path d="M90 104l24 66H66zM910 104l24 66h-48z"/></g>
 <path d="M150 292h700v328H150z" fill="#ecdcbf"/><path d="M380 266h240v40H380z" fill="#ecdcbf"/><path d="M150 292h700v16H150z" fill="#d3bd94"/></svg>`}
