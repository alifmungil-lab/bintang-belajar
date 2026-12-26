// Semua gambar SVG: layang-layang (6 bentuk x 6 motif), gambar mulut, ikon, dan langit.
const BENTUK=[['Wajik','M50 4 90 46 50 106 10 46Z'],['Delta','M50 6 97 80 62 72 50 96 38 72 3 80Z'],['Segi enam','M29 10H71L95 52 71 94H29L5 52Z'],['Bintang','M50 3 63 36 97 39 71 61 79 96 50 77 21 96 29 61 3 39 37 36Z'],['Busur','M5 46Q50-24 95 46L50 106Z'],['Ganda','M50 3 80 34 66 50 93 76 50 108 7 76 34 50 20 34Z']];
const MOTIF=['Belah','Garis','Titik','Kawung','Silang','Matahari'];
const WARNA=[['#e4342b','#ffd23f','#1c4fa1'],['#0f9d8a','#fff3d6','#f0642f'],['#7a3fb5','#ffb3d1','#ffd23f'],['#1c74d8','#ffffff','#e4342b'],['#f28c1b','#7b1e3a','#fff3d6'],['#2e8b3d','#ffe07a','#d6336c']];
let gid=0;
function layang(n,ekor=true){const b=n%6,m=Math.floor(n/6),[a,c,d]=WARNA[(b+m*5)%6],id='ly'+(++gid);
  const isi=[`<path fill="${c}" d="M50 0H100V110H50Z"/><path fill="${d}" d="M0 48H50V110H0Z"/>`,
   [14,38,62,86].map((y,i)=>`<rect y="${y}" width="100" height="12" fill="${i%2?d:c}"/>`).join(''),
   [20,42,64,86].map((y,r)=>[14,38,62,86].map((x,i)=>`<circle cx="${x+(r%2?-12:0)}" cy="${y}" r="6.5" fill="${(i+r)%2?d:c}"/>`).join('')).join(''),
   `<g fill="${c}">${[45,135,225,315].map(r=>`<ellipse cx="50" cy="30" rx="9.5" ry="20" transform="rotate(${r} 50 52)"/>`).join('')}</g><g fill="${d}">${[0,90,180,270].map(r=>`<circle cx="50" cy="20" r="6" transform="rotate(${r} 50 52)"/>`).join('')}<circle cx="50" cy="52" r="6"/></g>`,
   `<path stroke="${c}" stroke-width="17" d="M0 2 100 102M100 2 0 102"/><circle cx="50" cy="52" r="15" fill="${d}"/>`,
   `<g stroke="${c}" stroke-width="8">${[0,30,60,90,120,150].map(r=>`<path d="M50-6V110" transform="rotate(${r} 50 52)"/>`).join('')}</g><circle cx="50" cy="52" r="19" fill="${d}"/><circle cx="50" cy="52" r="10" fill="${c}"/>`][m];
  const e=ekor?`<path d="M50 100q14 14 0 28t0 26" fill="none" stroke="${a}" stroke-width="2.5"/>${[[53,116],[46,134],[52,150]].map(([x,y],i)=>`<path d="M${x} ${y}l-10-6v12zM${x} ${y}l10-6v12z" fill="${[c,d,a][i]}" stroke="rgba(0,0,0,.15)"/>`).join('')}`:'';
  return `<svg class="layang" viewBox="0 0 100 ${ekor?160:110}" aria-hidden="true"><defs><clipPath id="${id}"><path d="${BENTUK[b][1]}"/></clipPath></defs>${e}<g clip-path="url(#${id})"><rect width="100" height="110" fill="${a}"/>${isi}</g><path d="${BENTUK[b][1]}" fill="none" stroke="rgba(20,30,60,.55)" stroke-width="2" stroke-linejoin="round"/><path d="M50 5V100" stroke="rgba(20,30,60,.35)" stroke-width="1.6"/></svg>`}
const namaLayang=n=>BENTUK[n%6][0]+' '+MOTIF[Math.floor(n/6)].toLowerCase();

// Penampang mulut dari samping, menghadap ke kiri. Titik menunjukkan tempat huruf keluar.
const AREA={bibir:[[32,86],[34,106]],bibirgigi:[[44,88],[34,106]],gigi:[[49,92]],ujung:[[59,82]],tengahlidah:[[98,68]],sisi:[[84,84]],pangkallidah:[[133,78]],ujungteng:[[150,102]],tengah:[[152,128]],pangkal:[[152,156]]};
const NAREA={bibir:'dua bibir',bibirgigi:'bibir bawah dan gigi',gigi:'ujung lidah dan gigi',ujung:'ujung lidah',tengahlidah:'tengah lidah',sisi:'sisi lidah',pangkallidah:'pangkal lidah',ujungteng:'ujung tenggorokan',tengah:'tengah tenggorokan',pangkal:'pangkal tenggorokan'};
const mulut=a=>`<svg viewBox="0 0 200 190" class="mulut" role="img" aria-label="Tempat keluar huruf: ${NAREA[a]}">
<path d="M70 4C40 10 36 34 34 46L16 66Q14 72 24 74L30 78Q22 86 32 92L30 97Q22 106 32 114Q30 124 38 132Q52 140 84 134Q104 136 108 156V190H190V40Q180 2 130 2Z" fill="#f6c79b"/>
<path d="M34 94Q46 88 50 80Q60 62 96 56Q132 56 146 78Q162 94 162 130V190H140V136Q134 124 112 122L58 122Q46 116 34 102Z" fill="#7d2438"/>
<path d="M58 118Q54 98 66 92Q92 72 122 82Q142 92 141 128Q136 122 112 122Z" fill="#ee7f86"/>
<path d="M46 80l8-3-2 15q-5 1-6-3zM46 119l1-14q5 0 7 3l2 12z" fill="#fff"/>
<path d="M30 78Q22 86 34 93Q42 90 44 82ZM31 98Q22 107 33 113Q42 114 45 106Z" fill="#d8525f"/>
${AREA[a].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#ffd23f" opacity=".45" class="denyut"/><circle cx="${x}" cy="${y}" r="7" fill="#ffd23f" stroke="#1d2a55" stroke-width="2.5"/>`).join('')}</svg>`;

const IK={suara:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
rumah:'<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z" fill="currentColor"/>',kiri:'<path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',kanan:'<path d="m9 4 8 8-8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
bintang:'<path d="m12 2 3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8l-6.3 3.6 1.5-7.1L1.8 9.4 9 8.6z" fill="currentColor"/>',buku:'<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1zm0 0v14" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
pena:'<path d="m4 20 1-5L16 4l4 4L9 19z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>',cari:'<circle cx="10" cy="10" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="m15 15 6 6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
ortu:'<circle cx="8" cy="7" r="4" fill="currentColor"/><circle cx="17" cy="10" r="3" fill="currentColor"/><path d="M1 21q0-9 7-9 6 0 7 9zM15 21q0-4-1-6 7-2 9 6z" fill="currentColor"/>',mik:'<rect x="9" y="2" width="6" height="12" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
ulang:'<path d="M5 12a7 7 0 1 0 3-5.7M8 2v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',cek:'<path d="m4 13 5 5L20 6" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',kisi:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" fill="currentColor"/>',kilat:'<path d="M13 1 4 14h6l-1 9 10-14h-6z" fill="currentColor"/>'};
const ik=n=>`<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">${IK[n]}</svg>`;
const bintang3=n=>`<span class="b3" aria-label="${n} dari 3 bintang">${[0,1,2].map(i=>`<i class="${i<n?'ada':''}">${ik('bintang')}</i>`).join('')}</span>`;
