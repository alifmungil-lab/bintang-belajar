/* Semua gambar dibuat sendiri dalam SVG. Tidak ada gambar nabi atau sahabat. */
const c=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,
 r=(x,y,w,h,f,q=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${e}/>`,
 p=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`,
 l=(d,s,w=4,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`,
 el=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const K='#e9b48a',K2='#c98a5e',HT='#2d2a32',KU='#ffb52e',ME='#e8604c',HI='#3f9c6d',BI='#2f8fa8',KR='#fff6e3',CK='#8a5a3b',UN='#7a5ea8';
/* wajah anak: x,y pusat kepala; g: 'pa' berpeci, 'pi' berkerudung; m: senyum, tidur, sedih, kesal, o */
function anak(x,y,s=1,g='pa',m='senyum',w=HI){
 const mata=m=='tidur'?l('M-9 1q3 3 6 0M3 1q3 3 6 0',HT,2):m=='kesal'?l('M-10 -5l6 3M10 -5l-6 3',HT,2.2)+c(-6,1,1.9,HT)+c(6,1,1.9,HT):c(-6,0,2.1,HT)+c(6,0,2.1,HT);
 const mulut={senyum:l('M-5 7q5 5 10 0',HT,2.2),tidur:l('M-3 8q3 2 6 0',HT,2),sedih:l('M-5 10q5 -5 10 0',HT,2.2),kesal:l('M-4 9h8',HT,2.2),o:el(0,9,3,4,'#a33f3a')}[m];
 const badan=p('M-19 40q0-23 19-23t19 23z',w);
 return `<g transform="translate(${x} ${y}) scale(${s})">`+(g=='pi'?p('M-19 2a19 20 0 0 1 38 0q0 20 5 26q-24 10-48 0q5-6 5-26z',w)+el(0,2,13,14,K):badan+c(0,0,16,K)+p('M-17-4q0-15 17-15t17 15q-17-5-34 0z',HT)+r(-15,-21,30,12,HT,4))+mata+mulut+c(-10,6,2.6,'#e88f74','opacity=".55"')+c(10,6,2.6,'#e88f74','opacity=".55"')+'</g>'}
const bg=(f,g)=>r(0,0,100,100,f,22)+(g?p('M0 74H100V78a22 22 0 0 1-22 22H22A22 22 0 0 1 0 78z',g):'');
const hati=(x,y,s,f=ME)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 8C-14-2-8-12 0-5C8-12 14-2 0 8z" fill="${f}"/>`;
const bint=(x,y,s,f=KU)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-10L2.9-3.4 10-2.8 4.6 1.9 6.3 9 0 5.2-6.3 9-4.6 1.9-10-2.8-2.9-3.4z" fill="${f}"/>`;
const tetes=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-9q8 10 0 15q-8-5 0-15z" fill="#4db3d6"/>`;
const buku=(x,y,s,f=HI)=>`<g transform="translate(${x} ${y}) scale(${s})">`+p('M-26-12q14-6 26 2q12-8 26-2v26q-14-5-26 3q-12-8-26-3z',f)+p('M-22-12q12-4 22 2v22q-10-6-22-3zM22-12q-12-4-22 2v22q10-6 22-3z',KR)+l('M-17-5q6-1 12 1M-17 1q6-1 12 1M17-5q-6-1-12 1M17 1q-6-1-12 1','#c9b78f',2)+'</g>';
const GB={
tidur:bg('#27506b')+c(78,22,11,KU)+c(73,19,10,'#27506b')+bint(24,20,.5)+bint(50,14,.35)+r(10,56,80,28,CK,6)+r(18,48,34,18,KR,8)+anak(36,48,.85,'pa','tidur',BI)+p('M14 66q36-14 74 0v16H14z',ME)+l('M30 72v8M50 70v10M70 72v8',KU,3),
bangun:bg('#ffd98a','#e6b566')+c(50,72,24,'#ff9d3c')+[0,1,2,3,4].map(i=>`<g transform="rotate(${-64+i*32} 50 72)">${r(48,34,4,10,'#ff9d3c',2)}</g>`).join('')+r(0,72,100,8,'#e6b566')+p('M20 84q-6-20 8-26q2-10 10-8q6 2 4 10q8 10-2 24z',KR)+p('M32 50q0-8 4-5q2-5 5 0q4-1 1 6z',ME)+c(36,56,1.8,HT)+p('M42 57l7 3-7 2z',KU)+p('M20 72q-10-4-10-16q8 2 12 8z',HI)+anak(68,56,.9,'pi','o',UN),
pagi:bg('#a9dcec')+c(50,48,17,KU)+p('M0 62q25-22 50 0q25-22 50 0v16a22 22 0 0 1-22 22H22A22 22 0 0 1 0 78z',HI)+p('M0 78q50-22 100 0a22 22 0 0 1-22 22H22A22 22 0 0 1 0 78z','#2c7c54')+el(24,24,13,6,'#fff')+el(33,20,9,6,'#fff')+el(78,30,12,5,'#fff')+l('M62 20q4-5 7 0q4-5 7 0',HT,2.5),
pakaian:bg('#f3cdb5')+l('M50 26v-6q6-2 4-7q-4-4-8 0',CK,3)+p('M36 28l14 6 14-6 18 12-8 14-8-4v36H34V50l-8 4-8-14z','#fff')+p('M42 27l8 12 8-12-8 5z',ME)+l('M50 42v40','#d9d2c3',2)+c(50,50,1.7,HT)+c(50,60,1.7,HT)+c(50,70,1.7,HT)+r(56,50,8,9,'#fff',1,'stroke="#d9d2c3" stroke-width="1.5"'),
makan:bg('#ffe0a3','#d99a5b')+el(50,66,36,12,'#fff')+el(50,64,28,8,'#e9e2d2')+p('M28 62q4-24 24-24t22 24z','#fffdf6')+p('M56 60q6-14 18-6q4 6-2 9q-10 2-16-3z',K2)+el(34,60,8,4,HI)+el(42,62,6,3,ME)+l('M36 30q-4-5 0-10M50 28q-4-5 0-10M64 30q-4-5 0-10','#fff',3),
lupa:bg('#cfe6d3','#d99a5b')+anak(44,44,1.15,'pa','o',ME)+el(50,84,26,8,'#fff')+el(50,82,18,5,'#e8c86a')+l('M72 24q0-9 8-9t8 8q0 6-8 9v5',UN,5)+c(80,46,3.4,UN)+l('M66 76l8-12',"#9aa3a8",3.5),
sesudah:bg('#ffd3c2','#d99a5b')+anak(50,42,1.15,'pi','senyum',HI)+el(40,84,24,8,'#fff')+el(40,83,16,4.5,'#e9e2d2')+p('M70 66h16l-2 22h-12z','#bfe6f2')+r(71.5,74,13,12,'#4db3d6',2)+bint(18,26,.6)+bint(82,24,.7),
buka:bg('#e9835a','#7a3f52')+c(50,72,20,KU)+r(0,72,100,8,'#7a3f52')+p('M14 74v-22q0-12 11-18q11 6 11 18v22z','#4d2a45')+l('M25 34v-7','#4d2a45',3)+p('M68 78q-6-12 2-16q8 4 14-2q8 6 0 16q-8 6-16 2z','#6b3a24')+p('M50 88h34l-4 6H54z',KR)+c(60,82,6,'#8d5230')+c(72,83,6,'#7a4326')+p('M46 56h14l-2 22h-10z','#fff3d8')+r(48,64,10,12,ME,2),
masukkm:bg('#bfe3ea','#8fc3cd')+r(26,16,48,68,CK,4)+r(31,21,38,63,'#b87b50',3)+r(38,28,24,18,'#d9f2f7',3)+c(63,56,3,KU)+tetes(50,38,.9),
keluarkm:bg('#d9efd5','#a8cfa2')+r(8,18,32,66,CK,4)+r(13,23,27,61,'#24485a',2)+anak(62,46,1.05,'pa','senyum',BI)+tetes(84,28,.7)+tetes(48,24,.55)+bint(86,52,.5)+l('M82 66l8-3M84 74l8 1',KU,3),
keluarrumah:bg('#a9dcec','#7cc08c')+p('M8 46l32-24 32 24z',ME)+r(14,46,52,36,KR)+r(34,54,18,28,CK,2)+r(20,54,10,10,'#8fd0e0',2)+c(48,69,1.8,KU)+anak(76,58,.8,'pa','senyum',UN)+r(86,62,8,16,KU,3)+p('M44 82h20l10 18H40z','#e8d3a4'),
kendaraan:bg('#ffe3a8','#8f949b')+r(8,28,84,46,HI,9)+r(14,36,18,15,'#d9f2f7',3)+r(36,36,18,15,'#d9f2f7',3)+r(58,36,14,34,'#d9f2f7',3)+r(76,36,16,18,'#d9f2f7',3)+r(8,56,48,5,KU)+c(26,76,9,HT)+c(26,76,4,'#c9ccd1')+c(76,76,9,HT)+c(76,76,4,'#c9ccd1')+c(45,45,5,K)+p('M40 43q5-7 10 0z',HT)+l('M16 90h14M44 90h14M72 90h14','#fff',3),
masuk:bg('#2f6f86','#1f5266')+p('M22 56q0-20 28-32q28 12 28 32z','#58c2a2')+l('M50 24v-9',KU,3)+c(50,13,3.5,KU)+r(18,56,64,30,KR)+p('M40 86V70q0-8 10-13q10 5 10 13v16z','#c98c3c')+p('M24 80V68q0-4 5-7q5 3 5 7v12zM66 80V68q0-4 5-7q5 3 5 7v12z','#8fd0e0')+r(8,34,8,52,KR)+p('M6 34l6-12 6 12z','#58c2a2')+r(84,34,8,52,KR)+p('M82 34l6-12 6 12z','#58c2a2')+l('M50 96v-6M46 93l4-4 4 4',KU,3),
keluar:bg('#f7c58a','#c7915a')+p('M0 72V22q0-22 22-22h22v72z',KR)+p('M10 72V44q0-10 12-17q12 7 12 17v28z','#c98c3c')+p('M16 72V46q0-7 6-11v37z','#7d5423')+anak(66,48,.95,'pa','senyum','#fff')+p('M48 90q6-4 10 0l-1 4h-8zM62 90q6-4 10 0l-1 4h-8z',CK)+l('M80 88h10M86 84l5 4-5 4',ME,3.5),
ilmu:bg('#d7cdec')+buku(50,66,1.25,UN)+c(50,30,13,KU)+r(45,41,10,7,'#9aa3a8',2)+l('M50 10v-4M30 28h-5M75 28h-5M35 15l-3-3M65 15l3-3',KU,4)+l('M46 32l4 4 4-4','#fff',2.5),
dada:bg('#f7d9c4','#c98a5e')+r(8,12,84,36,'#2f6b57',4,`stroke="${CK}" stroke-width="4"`)+l('M18 24h20M18 32h14','#fff',2.5,'opacity=".7"')+anak(50,48,1.1,'pi','o',KU)+p('M66 26h22q4 0 4 4v10q0 4-4 4H76l-6 6v-6h-4q-4 0-4-4V30q0-4 4-4z','#fff')+hati(77,36,.8),
hujan:bg('#7fa9bd','#5a8f73')+el(36,24,18,11,'#eef5f7')+el(56,20,18,13,'#eef5f7')+el(70,27,14,9,'#eef5f7')+[[18,46],[34,42],[80,46],[88,60],[12,64]].map(a=>tetes(...a,.65)).join('')+l('M64 84V52',CK,3)+anak(46,70,.8,'pa','senyum',BI)+c(64,84,4,K)+p('M22 58q4-24 28-24t28 24q-7-5-14 0q-7-5-14 0q-7-5-14 0q-7-5-14 0z',ME)+l('M50 34v-4',CK,3),
usaihujan:bg('#bfe6f2','#6cbd86')+[ME,KU,HI,BI,UN].map((f,i)=>l(`M${12+i*5} 74a${38-i*5} ${38-i*5} 0 0 1 ${76-i*10} 0`,f,5)).join('')+r(0,74,100,6,'#6cbd86')+c(80,20,9,KU)+el(20,72,13,8,'#fff')+el(80,72,13,8,'#fff')+el(48,90,20,4,'#4db3d6')+tetes(28,86,.5),
marah:bg('#f5a58c')+anak(50,50,1.35,'pa','kesal',ME)+l('M20 26q-6-5 0-10q5-4 0-8M80 26q6-5 0-10q-5-4 0-8','#fff',4)+l('M70 34l8-2M76 38l-3-8',ME,3),
musibah:bg('#a9bccb','#7d93a5')+anak(38,50,1.1,'pi','sedih',BI)+tetes(28,62,.45)+el(76,26,12,14,ME)+p('M73 39h6l-3-4z','#b4503f')+l('M76 40q-6 10 1 18q4 6-2 12','#fff',2)+el(72,21,3,4,'#fff','opacity=".5"'),
bersin:bg('#cde8d8')+anak(32,52,1.05,'pa','o',BI)+[[54,54,3],[60,48,2.2],[60,60,2.4],[67,54,2]].map(a=>c(...a,'#fff')).join('')+anak(80,58,.75,'pi','senyum',ME)+p('M56 12h34q5 0 5 5v12q0 5-5 5H82l-4 6-3-6H56q-5 0-5-5V17q0-5 5-5z','#fff')+hati(73,24,1),
sakit:bg('#d6e6f2')+r(8,60,84,24,'#fff',6)+r(8,40,6,48,CK,3)+r(16,50,30,16,'#cfe0ea',7)+anak(32,48,.85,'pa','sedih',BI)+r(22,34,20,7,'#8fd0e0',3)+p('M20 66q36-10 72 0v18H20z',HI)+anak(74,40,.85,'pi','senyum',ME)+c(60,60,5,'#ff9d3c')+c(68,63,5,'#ff9d3c')+l('M60 55l2-3M68 58l2-3',HI,2),
terima:bg('#ffe0a3')+anak(26,50,.9,'pi','senyum',UN)+anak(74,50,.9,'pa','senyum',HI)+r(41,54,18,16,ME,2)+r(48.5,54,3,16,KU)+l('M50 54q-8-9-9-2q0 3 9 2q8-9 9-2q0 3-9 2',KU,2.5)+hati(50,28,1.4),
majelis:bg('#e8d5bd','#b98a5e')+anak(24,44,.72,'pi','senyum',ME)+anak(50,38,.72,'pa','senyum',BI)+anak(76,44,.72,'pi','senyum',HI)+el(50,76,40,13,CK)+el(50,73,40,13,'#b87b50')+buku(50,72,.62,UN)+buku(26,72,.42,ME)+buku(74,72,.42,KU),
niat:bg('#f8cfc4')+anak(50,60,1.15,'pa','senyum',HI)+hati(50,96,1.3)+p('M20 30q0-14 16-14q6-10 20-6q14-4 18 8q12 2 8 12q-2 8-14 6q-10 6-20 2q-14 6-20-2q-8 0-8-6z','#fff')+bint(40,26,.7)+hati(60,26,.9),
jamaah:bg('#2f6f86','#b5483c')+p('M34 64V34q0-14 16-22q16 14 16 22v30z','#58c2a2')+p('M40 64V38q0-10 10-16q10 10 10 16v26z',KR)+[22,50,78].map((x,i)=>c(x,70,9,K2)+p(`M${x-10} 67q0-11 10-11t10 11z`,'#fff')+p(`M${x-14} 98q0-20 14-20t14 20z`,[KU,'#fff',HI][i])).join(''),
quran:bg('#d3ead7')+p('M20 92L62 58M80 92L38 58',"none")+l('M24 90L64 60M76 90L36 60',CK,6)+buku(50,48,1.35,HI)+bint(50,18,.9)+bint(28,20,.45)+bint(72,20,.45),
jalan:bg('#bfe6f2','#6cbd86')+p('M34 100L46 56h8l14 44z','#f0dcae')+r(32,30,36,26,KR)+p('M28 32l22-16 22 16z',ME)+r(45,42,10,14,CK,1)+l('M50 16V6',CK,2)+p('M50 6h11l-3 3 3 3H50z',ME)+anak(24,64,.7,'pi','senyum',KU)+bint(82,22,.6),
bersih:bg('#cfeef5')+p('M30 44q-8 2-8 12v20q0 10 10 12h24q12 0 14-12l4-18q1-5-4-5t-6 5V38q0-5-5-5t-5 5v-6q0-5-5-5t-5 5v2q0-5-5-5t-5 5v14z',K)+l('M54 32v18M44 32v18M34 44v10',K2,2)+[[24,28,8],[76,34,10],[66,18,6],[82,60,6],[18,48,5]].map(a=>c(...a,'#fff','opacity=".85"')+c(a[0]-a[2]*.3,a[1]-a[2]*.3,a[2]*.25,'#a9dcec')).join('')+tetes(80,84,.9),
jangan:bg('#c9e3c4')+anak(50,46,1.25,'pa','tidur',BI)+l('M74 52q8-4 12 0t8-2M74 60q6-3 10 0','#fff',3.5)+p('M12 78q8-14 18-8q-2 14-18 8z',HI)+p('M88 78q-8-14-18-8q2 14 18 8z',HI)+c(50,14,0,KU),
kata:bg('#f3cdb5')+anak(34,56,1.1,'pi','senyum',HI)+p('M54 14h32q6 0 6 6v18q0 6-6 6H68l-9 9v-9h-5q-6 0-6-6V20q0-6 6-6z','#fff')+c(70,29,9,ME)+[0,72,144,216,288].map(a=>`<g transform="rotate(${a} 70 29)">${el(70,20,4,6,'#ff9d8a')}</g>`).join('')+c(70,29,4,KU),
jujur:bg('#d7cdec','#a894cc')+anak(34,48,1,'pa','o',KU)+p('M62 82l4-18h8l-3 8 6-3 3-5h6l4 18z',BI)+p('M60 88l6-4 4 5zM84 90l8-5 1 6z',BI)+l('M70 62q-4-12 2-18',HI,3)+c(72,42,6,ME)+c(72,42,2.4,KU)+l('M22 88l-6-10',K,5),
senyum:bg('#ffe0a3')+c(50,52,33,KU)+c(39,46,4,HT)+c(61,46,4,HT)+p('M32 56q18 22 36 0q-18 6-36 0z','#fff',`stroke="${HT}" stroke-width="3" stroke-linejoin="round"`)+c(29,56,5,'#ff9d5c')+c(71,56,5,'#ff9d5c')+hati(84,20,.9),
sedekah:bg('#f8cfc4')+hati(50,40,3.2)+p('M14 66q12-6 22 2h18q6 0 6 5t-6 5H42h16l20-10q6-2 8 3q0 3-4 5L60 90H30l-16-4z',K)+bint(50,38,.9,'#fff'),
kasih:bg('#bcd3df','#8aab96')+p('M24 60q-4 26 26 26t26-26q0-16-10-20l-3-12-10 7h-8l-10-7-3 12q-8 6-8 20z','#f0a04b')+l('M36 40l3 7M50 36v8M64 40l-3 7','#c9742b',3)+c(41,56,3,HT)+c(59,56,3,HT)+p('M47 62h6l-3 4z',ME)+l('M45 69q5 4 10 0M34 63l-12-2M34 67l-12 2M66 63l12-2M66 67l12 2',HT,1.8)+p('M10 30q6-20 40-20t40 20q-10-5-20 0q-10-5-20 0q-10-5-20 0q-10-5-20 0z',UN)+hati(82,48,.8),
saudara:bg('#d3ead7')+anak(27,46,.95,'pa','senyum',BI)+anak(73,46,.95,'pi','senyum',ME)+p('M30 76h18v12q-9 4-18 0zM52 76h18v12q-9 4-18 0z','#8d5230')+p('M30 76q9-8 18 0zM52 76q9-8 18 0z','#fff')+c(39,71,3,ME)+c(61,71,3,ME)+hati(50,24,1.2),
adabmakan:bg('#ffe0a3','#d99a5b')+el(42,68,30,10,'#fff')+p('M24 66q2-16 18-16t18 16z','#fffdf6')+p('M96 30q-20 4-26 14l-10 6q-4 4 0 6l12-2q8 4 14 0L96 50z',K)+c(60,54,3,'#fffdf6')+l('M20 24h24M20 33h16',HI,4)+c(14,24,2.5,HI)+c(14,33,2.5,HI),
salam:bg('#a9dcec','#7cc08c')+anak(28,54,1,'pa','senyum',HI)+anak(74,54,1,'pi','senyum',UN)+p('M14 10h32q5 0 5 5v10q0 5-5 5H36l-6 6v-6H14q-5 0-5-5V15q0-5 5-5z','#fff')+hati(30,21,.8)+p('M60 12h26q5 0 5 5v8q0 5-5 5h-6v5l-6-5H60q-5 0-5-5v-8q0-5 5-5z','#fff')+bint(73,21,.6)+l('M46 60l5-8M54 60l-3-8',K,4),
lisan:bg('#cde8d8')+p('M50 10q18 10 34 9q0 48-34 70Q16 67 16 19q16 1 34-9z',HI)+p('M50 19q13 7 26 7q-1 37-26 53Q25 63 24 26q13 0 26-7z','#dff2e4')+p('M36 40q14-10 28 0q-6 14-14 14t-14-14z',ME)+l('M38 41q12 4 24 0','#fff',2.5)+l('M42 66l6 6 12-13',HI,5),
ridha:bg('#f7d9c4','#c98a5e')+anak(26,40,1.05,'pi','senyum',UN)+anak(74,40,1.05,'pa','senyum',BI)+anak(50,64,.8,'pa','senyum',KU)+hati(50,20,1.5)
};
const ikon=(id,k='')=>`<svg class="ik ${k}" viewBox="0 0 100 100" aria-hidden="true">${GB[id]||''}</svg>`;

/* tempat di kampung. n: jumlah lampu menyala 0-4 */
const jen=(x,y,on,w=16,h=20)=>r(x,y,w,h,on?'#ffd65c':'#1d3b46',3,on?'class="nyala"':'')+l(`M${x+w/2} ${y+1}v${h-2}M${x+1} ${y+h/2}h${w-2}`,on?'#c9862a':'#2f5561',1.6)+(on?el(x+w/2,y+h/2,w*1.1,h*.95,'#ffd65c','opacity=".18"'):'');
const RUMAH={
kamar:n=>p('M10 62L80 22l70 40z','#c4553f')+p('M10 62L80 22l70 40-10 0L80 30 20 62z','#8f382b')+r(22,62,116,64,'#f1d9b0')+r(22,116,116,10,'#c79a65')+r(70,84,22,42,'#7a4a2f',3)+c(87,106,2,KU)+[28,48,98,118].map((x,i)=>jen(x,78,i<n)).join(''),
makan:n=>p('M14 58h132l-14-26H28z','#d98b2b')+[0,1,2,3,4,5].map(i=>p(`M${14+i*22} 58h22v6a11 9 0 0 1-22 0z`,i%2?'#fff':ME)).join('')+r(22,58,116,68,'#e7c79b')+p('M14 58h132v0z','#000')+[0,1,2,3,4,5].map(i=>p(`M${14+i*22} 58h22v7a11 9 0 0 1-22 0z`,i%2?'#fff3dd':ME)).join('')+r(64,86,32,40,'#5d3a26',3)+r(112,16,12,18,'#8a5a3b')+l('M118 10q-5-5 0-9','#ffffff88',3)+[28,45,100,117].map((x,i)=>jen(x,86,i<n,15,20)).join(''),
pintu:n=>p('M8 60L56 26l48 34z','#2f7f86')+r(16,60,80,66,'#f6e6c6')+r(44,82,24,44,'#a2542f',3)+c(63,105,2,KU)+jen(23,78,n>0)+jen(73,78,n>1)+r(104,86,46,30,'#3f9c6d',7)+jen(109,91,n>2,14,12)+jen(127,91,n>3,14,12)+c(114,118,7,'#20232a')+c(140,118,7,'#20232a'),
masjid:n=>p('M42 66q0-26 38-44q38 18 38 44z','#43b391')+l('M80 22v-10',KU,3)+p('M80 3a5 5 0 1 0 4 8a4 4 0 0 1-4-8z',KU)+r(34,66,92,60,KR)+p('M66 126v-28q0-10 14-18q14 8 14 18v28z','#b47a35')+r(12,42,14,84,KR)+p('M9 42l10-20 10 20z','#43b391')+r(134,42,14,84,KR)+p('M131 42l10-20 10 20z','#43b391')+jen(40,86,n>0,18,24)+jen(102,86,n>1,18,24)+jen(14,54,n>2,10,16)+jen(136,54,n>3,10,16),
langit:n=>p('M0 126q30-62 80-62t80 62z','#2f8a63')+p('M20 126q24-36 60-36t60 36z','#3f9c6d')+el(54,30,24,13,'#9fc0cf')+el(82,24,24,16,'#9fc0cf')+el(108,32,20,11,'#9fc0cf')+[[50,50],[72,54],[94,50],[112,54]].map(a=>tetes(...a,.8)).join('')+[[34,96],[62,80],[96,80],[124,96]].map(([x,y],i)=>l(`M${x} ${y+22}v-12`,'#5d3a26',3)+(i<n?c(x,y,17,'#ffd65c','opacity=".22"'):'')+r(x-7,y-8,14,18,i<n?'#ffd65c':'#1d3b46',4,i<n?'class="nyala"':'')+r(x-9,y-11,18,5,'#7a4a2f',2)).join(''),
teman:n=>p('M12 60q10-30 68-30t68 30z','#7a5ea8')+r(22,60,116,66,'#f7d5c3')+r(68,82,26,44,'#3f7f6b',12)+c(88,106,2,KU)+jen(28,76,n>0)+jen(48,76,n>1)+jen(98,76,n>2)+jen(118,76,n>3)+r(20,114,40,12,HI,6)+r(100,114,40,12,HI,6)+c(30,113,4,ME)+c(48,112,4,KU)+c(112,112,4,KU)+c(130,113,4,ME)};
const DAUN={ilmu:['#2f8fa8','#247488'],diri:['#3f9c6d','#2f7a54'],sayang:['#d9705f','#b4503f'],adab:['#8b6cc0','#6b4f9c']};
const pohon=(id,n)=>{const[a,b]=DAUN[id];return p('M72 128q4-26-2-50h20q-6 24-2 50z','#6b4630')+l('M78 92L52 74M82 88l28-16','#6b4630',6)+c(48,54,28,b)+c(112,54,28,b)+c(80,38,34,b)+c(50,48,25,a)+c(110,48,25,a)+c(80,32,30,a)+
 [[36,62],[64,46],[97,48],[125,62]].map(([x,y],i)=>l(`M${x} ${y}v14`,'#3b2a1e',2)+(i<n?c(x,y+23,17,'#ffd65c','opacity=".28"'):'')+p(`M${x-8} ${y+15}h16l3 9-4 9h-14l-4-9z`,i<n?'#ffd65c':'#1d3b46',i<n?'class="nyala"':'')+r(x-6,y+12,12,4,'#c4553f',1.5)+r(x-6,y+32,12,3,'#c4553f',1.5)).join('')};
const tempatSvg=(t,n)=>`<svg viewBox="0 0 160 130" aria-hidden="true">${t.j=='doa'?RUMAH[t.id](n):pohon(t.id,n)}</svg>`;
/* Kiki si kunang-kunang */
const kiki=(k='')=>`<svg class="kiki ${k}" viewBox="0 0 80 80" aria-hidden="true">${c(40,54,24,'#ffe27a','opacity=".35"')+el(24,28,13,8,'#dff4f7','opacity=".9" transform="rotate(28 24 28)" class="sy"')+el(56,28,13,8,'#dff4f7','opacity=".9" transform="rotate(-28 56 28)" class="sy"')+el(40,54,14,16,KU)+l('M28 52q12 5 24 0M29 60q11 5 22 0','#e08d12',2.5)+c(40,32,14,'#4a3658')+c(35,31,4,'#fff')+c(45,31,4,'#fff')+c(36,32,2,HT)+c(44,32,2,HT)+l('M36 39q4 3 8 0','#fff',2)+l('M34 19q-3-8-9-8M46 19q3-8 9-8','#4a3658',2.5)+c(25,11,2.6,KU)+c(55,11,2.6,KU)}</svg>`;
/* lentera pilihan */
const LENTERA=[['Lentera Kaca',0],['Lentera Bintang',20],['Lentera Bulan',50],['Lentera Ikan',90],['Lentera Masjid',140],['Lentera Kapal',200],['Lentera Burung',270],['Lentera Mahkota',350]];
const lentera=(i,on=1)=>{const f=on?'#ffd65c':'#35606b',g=on?c(50,58,40,'#ffd65c','opacity=".22"'):'';const b=[
 r(32,36,36,44,f,7)+r(28,30,44,8,ME,4)+r(28,78,44,8,ME,4)+l('M44 40v36M56 40v36','#c9862a',2),
 `<g transform="translate(50 58) scale(3.3)">${p('M0-10L2.9-3.4 10-2.8 4.6 1.9 6.3 9 0 5.2-6.3 9-4.6 1.9-10-2.8-2.9-3.4z',f,'stroke="#e8604c" stroke-width="1.2" stroke-linejoin="round"')}</g>`,
 p('M58 28a30 30 0 1 0 16 50a26 26 0 0 1-16-50z',f,`stroke="${UN}" stroke-width="4" stroke-linejoin="round"`)+bint(70,50,.8,ME),
 p('M16 58q24-28 50 0l16-14q4 14 0 28l-16-14q-26 28-50 0z',f,`stroke="${BI}" stroke-width="4" stroke-linejoin="round"`)+c(32,54,3.5,HT)+l('M46 48q6 10 0 20M56 50q5 8 0 16',BI,3),
 p('M28 60q0-16 22-28q22 12 22 28z',f)+r(26,60,48,24,f)+l('M28 60q0-16 22-28q22 12 22 28v24H28z',HI,4)+p('M43 84V74q0-5 7-8q7 3 7 8v10z',HI),
 p('M18 62h64l-12 22H30z',f,`stroke="${ME}" stroke-width="4" stroke-linejoin="round"`)+p('M50 24v34H26zM54 30v28h20z','#fff3cf',`stroke="${ME}" stroke-width="3" stroke-linejoin="round"`),
 p('M22 52q10-16 26-8q6-14 28-18q-4 18-14 24q10 4 14 14q-18-2-24 4q-20 6-30-16l-10-2z',f,`stroke="${HI}" stroke-width="4" stroke-linejoin="round"`)+c(32,50,3,HT),
 p('M22 80l-6-42 18 16 16-26 16 26 18-16-6 42z',f,`stroke="${ME}" stroke-width="4" stroke-linejoin="round"`)+c(50,66,5,ME)+c(34,68,4,BI)+c(66,68,4,HI)][i];
 return `<svg class="lt" viewBox="0 0 100 100" aria-hidden="true">${g+l('M50 6v22','#c98a5e',3)+b}</svg>`};
if(typeof module!=='undefined')module.exports={GB,LENTERA};
