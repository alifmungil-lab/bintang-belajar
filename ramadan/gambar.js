// Semua gambar SVG dibuat sendiri.
const ulang=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const K=(x,y,w,h,c,r=0,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${a}/>`;
const E=(x,y,a,b,c,z='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" ${z}/>`;
const P=(d,c,a='')=>`<path d="${d}" fill="${c}" ${a}/>`;
const G=(d,c,w=4,a='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
const T=(x,y,s,t,a='')=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle" ${a}>${t}</text>`;

// Lentera agenda. on = menyala
function lentera(c,on,ic){return `<svg viewBox="0 0 100 126" aria-hidden="true">${on?`<circle cx="50" cy="70" r="49" fill="#ffe28a" opacity=".45"/>`:''}
 ${G('M50 0V14','#e9d9a8',3)}${P('M38 14h24l6 12H32Z','#d9a53a')}${P('M32 26h36l14 20v40L68 106H32L18 86V46Z',on?c:'#4b5390')}
 ${P('M36 34h28l9 14v36l-9 14H36l-9-14V48Z',on?'#fff3c4':'#343b73')}${G('M50 34V98M27 66H73',on?'#ffe08a':'#434b86',2.5)}
 <circle cx="50" cy="66" r="21" fill="${on?'#fff':'#5a63a3'}"/><g opacity="${on?1:.62}">${T(50,76,28,ic)}</g>${P('M32 106h36l-5 9H37Z','#d9a53a')}${G('M50 115V125','#d9a53a',4)}</svg>`}

// Stiker bergerigi
function stiker(i,emas){const [ic,n,c]=STIKER[i],t=Array.from({length:48},(_,k)=>{const r=k%2?56:50,a=k*Math.PI/24;return `${(60+r*Math.cos(a)).toFixed(1)} ${(60+r*Math.sin(a)).toFixed(1)}`}).join('L');
 return `<svg viewBox="0 0 120 120" role="img" aria-label="Stiker ${n}">${P('M'+t+'Z','#fff','stroke="#fff" stroke-width="6" stroke-linejoin="round"')}${P('M'+t+'Z',emas?'#f3b526':c)}<circle cx="60" cy="60" r="44" fill="${emas?c:'#fff'}" opacity="${emas?1:.22}"/>${T(60,79,52,ic)}</svg>`}

const awan=(x,y,s,o=.9)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${o}"><ellipse cx="0" cy="0" rx="46" ry="20"/><ellipse cx="-18" cy="-13" rx="22" ry="18"/><ellipse cx="14" cy="-18" rx="27" ry="23"/></g>`;
const kubah=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-50 0C-62-34-30-52 0-84C30-52 62-34 50 0Z',c)}${G('M0-84V-104','#f0bf3f',5)}${P('M7-124a14 14 0 1 0 6 22a16 16 0 0 1-6-22Z','#f6c945')}</g>`;
const jendela=(x,y,w,h,c)=>P(`M${x} ${y+h}V${y+w/2}Q${x} ${y} ${x+w/2} ${y-6}Q${x+w} ${y} ${x+w} ${y+w/2}V${y+h}Z`,c);
function rumahK(x,y,s,d,at,lamp){return `<g transform="translate(${x} ${y}) scale(${s})">${K(-60,-70,120,70,d)}${P('M-78-66L-44-112H44L78-66Z',at)}${K(-14,-46,28,46,'#7a4a2c',3)}${K(-48,-50,24,24,lamp,4)}${K(24,-50,24,24,lamp,4)}${G('M-36-50V-26M-48-38H-24M36-50V-26M24-38H48','#7a4a2c',2.5)}</g>`}
const pohon=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${K(-6,-40,12,40,'#7a5134',3)}<circle cx="0" cy="-66" r="34" fill="${c}"/><circle cx="-22" cy="-48" r="22" fill="${c}"/><circle cx="22" cy="-48" r="22" fill="${c}"/></g>`;
const ketupat=(x,y,s,c='#58b368',c2='#c8e06a')=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(45)">${K(-20,-20,40,40,c,4)}${ulang(4,i=>ulang(4,j=>(i+j)%2?K(-18+i*9,-18+j*9,9,9,c2):''))}</g>`;

// Kampung pada berbagai waktu. fase: sahur, siang, sore, malam, lebaran
const LANGIT={sahur:['#17204f','#4a4a94','#f19a7b'],siang:['#4fb4e6','#93d5f2','#e2f5ef'],sore:['#5b4a9e','#ec7f79','#ffcf7a'],malam:['#141a47','#2b3478','#5a559f'],lebaran:['#1a1f57','#4b3b93','#c2609a']};
function kampung(fase,n=0){const L=LANGIT[fase],gelap=fase!=='siang',m=fase==='siang'||fase==='sore',r1=gelap?(m?'#7c9a5c':'#2f5f5c'):'#8fcf76',r2=gelap?(m?'#5f8a4f':'#234c4f'):'#69b95f',dn=gelap?(m?'#4c7a47':'#1f5a52'):'#3f9d57',tb=gelap?(m?'#ffe9cf':'#c9cdf0'):'#fff8ea',lp=m&&fase==='siang'?'#bfe6f7':'#ffd970';
 const h=k=>n>k;
 return `<svg class="kpg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L[0]}"/><stop offset=".62" stop-color="${L[1]}"/><stop offset="1" stop-color="${L[2]}"/></linearGradient></defs>${K(0,0,1200,800,'url(#lg)')}
 ${m?'':ulang(46,i=>`<circle class="kl" cx="${(i*257)%1200}" cy="${(i*131)%520}" r="${1.4+i%3}" fill="#fff4cf" style="animation-delay:${(i%7)*.5}s"/>`)+P('M752 208a58 58 0 1 0 40 98a66 66 0 0 1-40-98Z','#ffe7a1')}
 ${fase==='siang'?`<circle cx="762" cy="262" r="50" fill="#ffd84a"/>${awan(560,300,1.1)}${awan(330,110,1.2)}${awan(1090,400,1.1,.7)}${awan(110,420,1,.7)}`:''}${fase==='sore'?`<circle cx="860" cy="590" r="70" fill="#fff0a8"/>${awan(600,270,1.2,.35)}${awan(1080,420,1,.3)}`:''}
 ${h(9)?`<g class="ly">${P('M300 330l34 44l-34 50l-34-50Z','#e8638c')}${P('M300 330v94l34-50Z','#f6b53c')}${G('M300 424q18 40-6 70t12 110',gelap?'#d9d2ee':'#7a6a9a',2)}</g>`:''}
 ${h(11)&&fase!=='siang'?[[300,480,'#ffd45e'],[930,470,'#ff8fae'],[610,300,'#8fe0d0']].map(([x,y,c])=>`<g class="kem">${ulang(12,i=>{const a=i*Math.PI/6;return G(`M${x+18*Math.cos(a)} ${y+18*Math.sin(a)}L${x+52*Math.cos(a)} ${y+52*Math.sin(a)}`,c,5)})}</g>`).join(''):''}
 ${P('M0 660C200 590 380 650 560 620S980 580 1200 650V800H0Z',r1)}
 ${K(748,430,38,220,tb)}${K(740,470,54,10,'#2a9d8f')}${kubah(767,432,.5,'#2a9d8f')}${jendela(757,500,20,34,lp)}${h(8)?`<circle cx="767" cy="500" r="40" fill="#ffe28a" opacity=".4"/>${K(757,488,20,26,'#ffb84d',6)}`:''}
 ${K(490,560,220,110,tb)}${K(478,548,244,16,'#2a9d8f',6)}${kubah(600,552,1.25,'#35b3a2')}${kubah(516,550,.42,'#2a9d8f')}${kubah(684,550,.42,'#2a9d8f')}${jendela(576,592,48,78,'#8a5a34')}${[506,540,638,672].map(x=>jendela(x,600,24,40,lp)).join('')}
 ${rumahK(330,676,1,gelap?(m?'#f6c39a':'#8f93c9'):'#ffd9a8','#cf5c45',lp)}${rumahK(180,690,1.1,gelap?(m?'#f2d38a':'#7f8dc0'):'#ffe9a0','#4a78b8',lp)}${rumahK(890,684,1.05,gelap?(m?'#b9d8b0':'#8a9ac4'):'#cdebc0','#d9803a',lp)}${rumahK(1050,694,1.15,gelap?(m?'#f1b4b4':'#9a8cc6'):'#ffc9c9','#5a9a62',lp)}
 ${pohon(60,700,1.3,dn)}${pohon(425,680,.9,dn)}${pohon(1150,700,1.2,dn)}
 ${h(4)?`<g transform="translate(812 690)">${G('M0 0C6-50-4-90 4-140','#8a5d38',13)}${ulang(7,i=>G(`M4-140q${[-30,-46,-34,0,34,46,30][i]} ${[-44,-14,14,-52,14,-14,-44][i]} ${[-58,-74,-60,2,62,76,58][i]} ${[-22,14,46,-66,46,14,-22][i]}`,'#3aa45c',8))}${E(-6,-126,7,9,'#a35a2a')}${E(8,-122,7,9,'#a35a2a')}</g>`:''}
 ${P('M0 700C240 664 420 700 640 690S1000 660 1200 700V800H0Z',r2)}${P('M560 690C540 730 470 760 430 800H760C720 760 640 730 632 690Z',gelap?(m?'#d9b27a':'#6a6a94'):'#f0d9a4')}
 ${h(0)?`${G('M262 578Q420 640 490 556M722 556Q800 640 838 566','#3b2f55',2.5)}${[[300,593],[350,606],[400,606],[448,590],[752,584],[792,599],[820,588]].map(([x,y],i)=>`<circle class="lpu" cx="${x}" cy="${y+7}" r="8" fill="${['#ffd45e','#ff8fae','#8fe0d0','#ffa94d'][i%4]}" style="animation-delay:${i*.2}s"/>`).join('')}`:''}
 ${h(1)?[[284,712],[312,718],[340,712],[862,716],[892,722],[922,716]].map(([x,y],i)=>`${G(`M${x} ${y}V${y-18}`,'#2f8a4a',4)}${ulang(5,k=>E(x+7*Math.cos(k*1.257),y-22+7*Math.sin(k*1.257),5,5,['#ff8fae','#ffd45e','#ffffff'][i%3]))}<circle cx="${x}" cy="${y-22}" r="4.5" fill="#f08a2c"/>`).join(''):''}
 ${h(2)?`<g transform="translate(690 742)">${E(0,-14,22,14,'#f0963a')}<circle cx="22" cy="-28" r="13" fill="#f0963a"/>${P('M11-34l2-14l9 8ZM24-40l9-8l2 14Z','#f0963a')}${G('M-20-14q-20-4-14-26','#f0963a',7)}<circle cx="18" cy="-29" r="2" fill="#432"/><circle cx="27" cy="-29" r="2" fill="#432"/>${G('M20-23q3 3 6 0','#432',1.6)}</g>`:''}
 ${h(3)?`<g transform="translate(395 742)">${K(-52,-50,104,42,'#e0553f',6)}${K(-60,-58,120,10,'#fff3d0',4)}${ulang(6,i=>P(`M${-60+i*20}-104h20l0 16a10 10 0 0 1-20 0Z`,i%2?'#fff':'#f3b526'))}${G('M-52-88V-56M52-88V-56','#8a5d38',5)}${T(-30,-60,20,'🥥')}${T(0,-60,20,'🍉')}${T(30,-60,20,'🍌')}<circle cx="-32" cy="-4" r="12" fill="#3b2f55"/><circle cx="32" cy="-4" r="12" fill="#3b2f55"/>${`<text x="0" y="-22" font-size="19" font-weight="800" text-anchor="middle" fill="#fff">TAKJIL</text>`}</g>`:''}
 ${h(5)?`<g transform="translate(532 708)">${G('M-22 14V-30M22 14V-30M-28-30H28','#7a4a2c',6)}${E(0,-14,24,20,'#c9682c')}${E(0,-14,17,14,'#fbe6bf')}</g>`:''}
 ${h(6)?`${G('M180 566Q258 604 330 566M890 566Q970 606 1050 566','#3b2f55',2)}${ulang(12,i=>{const g=i<6,k=i%6,x=(g?196:906)+k*23,y=571+Math.sin((k+.7)/6.4*3.14)*16;return P(`M${x} ${y}h18l-9 20Z`,['#e0553f','#fff','#f3b526'][k%3])})}`:''}
 ${h(7)?`<g transform="translate(596 772)">${P('M-86 14L-66-16H66L86 14Z','#d65f8e')}${P('M-74 8L-60-11H60L74 8Z','#f4a9c4')}${T(-36,4,24,'🍚')}${T(0,4,24,'🍗')}${T(36,4,24,'🥤')}</g>`:''}
 ${h(10)?[[470,470],[730,455],[262,540],[960,540]].map(([x,y])=>`${G(`M${x} ${y-46}V${y-24}`,'#c8e06a',3)}${ketupat(x,y,.85)}${G(`M${x} ${y+24}l-6 22M${x} ${y+24}l6 22`,'#c8e06a',3)}`).join(''):''}</svg>`}
