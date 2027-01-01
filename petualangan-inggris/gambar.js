// Semua gambar dibuat sendiri dengan SVG, bergaya guntingan kertas bertepi putih.
// Titik asal setiap benda dan tokoh: tengah bawah (0,0).
const E=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
const R=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const P=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const G=(d,c,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const T=(t,x,y,s,f='#123f45')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-family="Sour Gummy,sans-serif" font-weight="800">${t}</text>`;
const potong=s=>`<g class="tepi" aria-hidden="true">${s}</g>${s}`;
const svg=(vb,s,x='')=>`<svg viewBox="${vb}" ${x} aria-hidden="true">${s}</svg>`;
const INK='#123f45';

// ---------- tokoh ----------
const JENIS={parrot:['#35b56a','#ffe06b'],penguin:['#31456e','#ffffff'],rabbit:['#f4dfe6','#ffffff'],bear:['#a9683a','#ecc493'],monkey:['#8a5738','#f2cda2'],owl:['#7d5ba6','#eadcf5'],elephant:['#8fa9c4','#c9d8e6'],frog:['#5cc04b','#e4f5ae'],lion:['#f5b33c','#ffe5a8'],turtle:['#79c28b','#f3e3a4'],fox:['#f0772f','#fff1e0'],panda:['#ffffff','#ffffff'],koala:['#9aa6b8','#dfe5ec'],tiger:['#f79a2c','#fff0d6']};
function telinga(j,c,c2){switch(j){
  case'rabbit':return E(-20,-196,13,40,c)+E(20,-196,13,40,c)+E(-20,-194,6,28,'#f5a3b8')+E(20,-194,6,28,'#f5a3b8');
  case'bear':case'panda':{const k=j==='panda'?'#26343c':c;return E(-37,-168,17,17,k)+E(37,-168,17,17,k)+(j==='bear'?E(-37,-167,9,9,c2)+E(37,-167,9,9,c2):'')}
  case'koala':return E(-50,-152,25,24,c)+E(50,-152,25,24,c)+E(-51,-150,14,14,'#f3c8d2')+E(51,-150,14,14,'#f3c8d2');
  case'monkey':return E(-50,-132,17,18,c)+E(50,-132,17,18,c)+E(-51,-132,9,10,c2)+E(51,-132,9,10,c2);
  case'tiger':return E(-36,-168,16,16,c)+E(36,-168,16,16,c)+E(-36,-166,8,8,'#fff0d6')+E(36,-166,8,8,'#fff0d6');
  case'fox':return P('M-48 -146L-45 -198L-10 -170Z',c)+P('M48 -146L45 -198L10 -170Z',c)+P('M-41 -158L-40 -183L-22 -169Z','#4a2a22')+P('M41 -158L40 -183L22 -169Z','#4a2a22');
  case'owl':return P('M-46 -146L-44 -190L-12 -172Z',c)+P('M46 -146L44 -190L12 -172Z',c);
  case'elephant':return E(-60,-130,33,38,c)+E(60,-130,33,38,c)+E(-61,-128,21,26,'#f1b9c6')+E(61,-128,21,26,'#f1b9c6');
  case'frog':return E(-26,-170,19,19,c)+E(26,-170,19,19,c);
  case'lion':{let s='';for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=E(Math.cos(a)*49,-128+Math.sin(a)*49,20,20,'#c56a1e')}return s}
  case'parrot':return P('M-8 -168C-26 -200 -14 -208 -4 -196C-4 -216 12 -216 10 -196C22 -206 28 -192 12 -168Z','#ff6b4a');
  default:return''}}
function ekor(j,c){if(j==='fox')return P('M30 -30C84 -24 92 -76 72 -96C72 -66 52 -62 26 -52Z',c)+P('M76 -62C82 -76 80 -88 72 -96C72 -80 68 -72 62 -67Z','#fff');
  if(j==='tiger'||j==='lion'||j==='monkey')return G('M34 -26C76 -18 78 -56 62 -74',j==='lion'?'#f5b33c':c,11)+(j==='lion'?E(61,-78,11,13,'#c56a1e'):'');
  if(j==='parrot')return P('M-10 -24L-34 14L-14 8L-4 18L8 -20Z','#2b7de9');if(j==='turtle')return E(0,-52,58,50,'#4d8a4c');return''}
function kepalaT(j,c,c2,m){let s='';
  s+=j==='turtle'?E(0,-130,42,40,c):E(0,-128,52,47,c);
  if(j==='panda')s+=E(-20,-130,15,18,'#26343c')+E(20,-130,15,18,'#26343c');
  if(j==='penguin')s+=P('M0 -158C-14 -172 -44 -158 -40 -124C-37 -98 -16 -90 0 -90C16 -90 37 -98 40 -124C44 -158 14 -172 0 -158Z','#fff');
  if(j==='monkey')s+=E(-16,-132,20,20,c2)+E(16,-132,20,20,c2)+E(0,-110,31,21,c2);
  if(j==='owl')s+=E(-20,-132,22,23,'#fff')+E(20,-132,22,23,'#fff');
  if(j==='fox')s+=P('M-50 -122C-30 -124 -12 -116 0 -104C12 -116 30 -124 50 -122C46 -90 20 -81 0 -81C-20 -81 -46 -90 -50 -122Z',c2);
  if(['bear','lion','tiger','rabbit'].includes(j))s+=E(0,-108,23,17,j==='rabbit'?'#fff':c2);
  if(j==='tiger')s+=P('M-5 -175L5 -175L0 -156Z',INK)+P('M-20 -171L-12 -174L-12 -158Z',INK)+P('M20 -171L12 -174L12 -158Z',INK)+P('M-52 -128L-37 -124L-51 -118Z',INK)+P('M52 -128L37 -124L51 -118Z',INK);
  const ey=j==='frog'?-171:-133,ex=j==='frog'?26:j==='turtle'?15:19,put=j==='panda';
  if(j==='frog')s+=E(-26,-171,12,12,'#fff')+E(26,-171,12,12,'#fff');
  if(m==='tawa')s+=G(`M${-ex-8} ${ey+2}Q${-ex} ${ey-9} ${-ex+8} ${ey+2}M${ex-8} ${ey+2}Q${ex} ${ey-9} ${ex+8} ${ey+2}`,put?'#fff':INK,4.5);
  else{const q=put?'#fff':INK,d=put?'#26343c':'#fff';s+=E(-ex,ey,6.5,8,q)+E(ex,ey,6.5,8,q)+E(-ex+2,ey-3,2.4,2.8,d)+E(ex+2,ey-3,2.4,2.8,d);if(m==='sedih')s+=G(`M${-ex-9} ${ey-12}L${-ex+6} ${ey-17}M${ex+9} ${ey-12}L${ex-6} ${ey-17}`,put?'#8796a0':INK,4);if(m==='heran')s+=G(`M${-ex-8} ${ey-17}Q${-ex} ${ey-22} ${-ex+8} ${ey-17}M${ex-8} ${ey-17}Q${ex} ${ey-22} ${ex+8} ${ey-17}`,put?'#8796a0':INK,4)}
  s+=E(-36,-113,8,5.5,'#ff8f86')+E(36,-113,8,5.5,'#ff8f86');
  if(j==='parrot')return s+P('M-15 -124C-10 -138 14 -138 17 -122C18 -106 8 -96 2 -92C2 -102 -14 -108 -15 -124Z','#ffb52e')+G('M-13 -118Q2 -110 16 -118','#c97a10',3);
  if(j==='penguin'||j==='owl')return s+P('M-12 -120L12 -120L0 -102Z','#ffad2e')+(m==='tawa'?G('M-9 -99Q0 -92 9 -99',INK,3.5):'');
  if(j==='elephant')return s+P('M-15 -124C-15 -96 -12 -74 8 -70C24 -68 28 -80 20 -84C12 -82 13 -98 15 -124Z',c)+G('M-10 -108L9 -108M-9 -97L8 -97','#6f8aa8',3);
  const mu={tawa:P('M-13 -103Q0 -99 13 -103Q10 -86 0 -86Q-10 -86 -13 -103Z','#a3313d'),sedih:G('M-9 -95Q0 -103 9 -95',INK,4),heran:E(0,-97,6,7,'#a3313d'),biasa:G('M-10 -101Q0 -92 10 -101',INK,4)}[m]||'';
  if(j==='frog'){const f={sedih:G('M-20 -102Q0 -114 20 -102',INK,4),heran:E(0,-106,9,9,'#a3313d')}[m];return s+(f||G('M-28 -118Q0 -92 28 -118',INK,4))}
  if(j==='koala')return s+R(-10,-132,20,27,10,'#33424d')+mu;
  return s+(j==='turtle'?'':E(0,-114,7.5,5.5,j==='rabbit'?'#ee7f9a':'#3a2622'))+mu}
const AKS={sailor:P('M-34 -168Q0 -184 34 -168L30 -182Q0 -214 -30 -182Z','#fff')+P('M-36 -166Q0 -184 36 -166L34 -174Q0 -192 -34 -174Z','#2b62c9'),
 student:P('M0 -204L56 -184L0 -164L-56 -184Z','#22355f')+P('M-28 -176L-28 -162Q0 -150 28 -162L28 -176L0 -166Z','#22355f')+G('M50 -184L50 -160','#ffcf3f',4)+E(50,-156,5,7,'#ffcf3f'),
 explorer:E(0,-168,56,11,'#b98a4b')+P('M-34 -170Q-30 -206 0 -206Q30 -206 34 -170Z','#d9ab66')+P('M-34 -172Q0 -164 34 -172L33 -181Q0 -173 -33 -181Z','#8a4f2a'),
 chef:E(-22,-196,20,18,'#fff')+E(22,-196,20,18,'#fff')+E(0,-206,24,20,'#fff')+R(-28,-192,56,26,5,'#eef3f4'),
 cleaner:P('M-46 -158Q0 -204 46 -158Q0 -176 -46 -158Z','#ff6b4a')+E(-10,-176,4,4,'#fff')+E(12,-176,4,4,'#fff')+E(30,-168,3.5,3.5,'#fff')+P('M40 -162L66 -174L60 -152Z','#ff6b4a'),
 wizard:P('M-44 -164L2 -232L44 -164Q0 -150 -44 -164Z','#4b3a9c')+P('M0 -204l4 8 9 1-7 6 2 9-8-4-8 4 2-9-7-6 9-1Z','#ffd84d')};
function tokoh(j,m='biasa',o={}){const [c,c2]=JENIS[j],arm=j==='panda'?'#26343c':j==='parrot'?'#1f8f50':c,kaki=['parrot','penguin','owl'].includes(j)?'#ffad2e':j==='panda'?'#26343c':c,naik=m==='tawa';
  let s=ekor(j,c)+E(-20,-7,18,9,kaki)+E(20,-7,18,9,kaki)+(['rabbit','bear','panda','koala','monkey','tiger','fox'].includes(j)?telinga(j,c,c2):'');
  s+=naik?P('M-34 -74C-70 -84 -74 -110 -66 -116C-54 -116 -40 -100 -26 -90Z',arm)+P('M34 -74C70 -84 74 -110 66 -116C54 -116 40 -100 26 -90Z',arm):P('M-34 -84C-62 -72 -66 -40 -56 -34C-46 -34 -34 -52 -28 -62Z',arm)+P('M34 -84C62 -72 66 -40 56 -34C46 -34 34 -52 28 -62Z',arm);
  s+=P('M0 -102C-34 -102 -46 -54 -42 -28C-39 -8 -18 -4 0 -4C18 -4 39 -8 42 -28C46 -54 34 -102 0 -102Z',c)+E(0,-42,28,32,c2);
  if(!['rabbit','bear','panda','koala','monkey','tiger','fox'].includes(j))s+=telinga(j,c,c2);
  s+=kepalaT(j,c,c2,m);
  if(o.syal)s+=P('M-40 -90Q0 -68 40 -90L38 -76Q0 -54 -38 -76Z',o.syal)+P('M12 -72L34 -72L36 -36L18 -38Z',o.syal);
  if(o.aks)s+=`<g transform="translate(0 ${j==='elephant'||j==='lion'?-3:j==='frog'?-14:4})">${AKS[o.aks]}</g>`;
  return potong(s)}

// ---------- benda ----------
const buku=(c,x=0,y=0)=>`<g transform="translate(${x} ${y})">${R(-26,-66,52,66,5,c)+R(-26,-10,52,8,2,'#fff')+R(-26,-66,9,66,4,'rgba(0,0,0,.18)')+R(-10,-54,28,16,3,'#fff6d8')}</g>`;
const gelas=(c,x='')=>P('M-22 -64L22 -64L16 0L-16 0Z','#dff3f6')+P('M-20 -50L20 -50L16 -2L-16 -2Z',c)+x;
const mangkuk=(isi,c)=>isi+P('M-44 -34L44 -34Q38 0 16 0L-16 0Q-38 0 -44 -34Z',c);
const BINT='M0 -70l11 23 25 3-18 18 4 26-22-12-22 12 4-26-18-18 25-3Z';
const AIK={
 ball:()=>E(0,-34,34,34,'#ff5a4a')+P('M-33 -40Q0 -20 33 -40Q34 -28 31 -20Q0 -2 -31 -20Q-34 -28 -33 -40Z','#fff')+E(-12,-52,7,5,'#ffb3aa'),
 redball:()=>AIK.ball(),
 book:()=>buku('#2f7fe0'),redbook:()=>buku('#e2483d'),greenbook:()=>buku('#2fa864'),
 bag:()=>G('M-16 -74Q0 -96 16 -74','#8f2f28',8)+R(-34,-78,68,78,20,'#e2483d')+R(-24,-36,48,28,9,'#f6c445')+G('M-22 -24L22 -24','#b6801a',3),
 bluebag:()=>G('M-16 -74Q0 -96 16 -74','#1d4a94',8)+R(-34,-78,68,78,20,'#2f7fe0')+R(-24,-36,48,28,9,'#9fd0ff')+G('M-22 -24L22 -24','#1d4a94',3),
 hat:()=>E(0,-9,46,9,'#e8a93c')+P('M-27 -10Q-28 -52 0 -52Q28 -52 27 -10Z','#f8c75c')+P('M-27 -12Q0 -4 27 -12L27 -23Q0 -15 -27 -23Z','#d8433a'),
 bluehat:()=>E(0,-9,46,9,'#1d5fb8')+P('M-27 -10Q-28 -52 0 -52Q28 -52 27 -10Z','#3f8fea')+P('M-27 -12Q0 -4 27 -12L27 -23Q0 -15 -27 -23Z','#fff'),
 apple:()=>P('M0 -50C-16 -64 -38 -50 -33 -24C-28 -2 -10 2 0 -3C10 2 28 -2 33 -24C38 -50 16 -64 0 -50Z','#e5352f')+G('M0 -50Q0 -62 6 -70','#6b3f1f',5)+P('M4 -60Q20 -76 30 -66Q22 -54 4 -60Z','#45a84a'),
 banana:()=>P('M-36 -46C-30 -10 8 8 38 -14C40 -18 38 -22 34 -22C10 -12 -14 -26 -24 -52C-28 -58 -38 -54 -36 -46Z','#ffd93b')+P('M-36 -46C-38 -54 -28 -58 -24 -52L-27 -46Z','#7a5527'),
 mango:()=>P('M-30 -26C-30 -54 0 -66 20 -52C40 -36 30 0 -2 -1C-22 -2 -30 -12 -30 -26Z','#ffa62e')+P('M20 -52C40 -36 30 0 -2 -1C26 -14 26 -36 20 -52Z','#ef6a3a')+P('M12 -54Q20 -74 36 -68Q32 -54 12 -54Z','#45a84a'),
 juice:()=>G('M6 -50L16 -86L28 -90','#ff6b4a',5)+gelas('#ffa62e'),milk:()=>gelas('#ffffff',G('M-14 -34Q0 -28 14 -34','#dbe6ea',3)),water:()=>gelas('#7cc8f2'),
 tea:()=>G('M28 -40Q48 -38 40 -20Q34 -12 24 -14','#fff',7)+P('M-30 -50L30 -50Q28 0 0 0Q-28 0 -30 -50Z','#fff')+E(0,-49,26,6,'#b8642a'),
 rice:()=>mangkuk(E(0,-38,38,22,'#fff')+E(-12,-48,4,2.5,'#dfe7ea')+E(8,-52,4,2.5,'#dfe7ea')+E(20,-42,4,2.5,'#dfe7ea'),'#2f9fb0'),
 noodles:()=>mangkuk(E(0,-36,38,16,'#ffd66e')+G('M-28 -38Q-18 -54 -8 -38Q4 -54 12 -38Q22 -52 30 -38','#e09a2b',4)+E(14,-44,8,6,'#e2483d'),'#e2483d'),
 soup:()=>mangkuk(E(0,-35,40,9,'#ff9d4a')+E(-12,-36,6,4,'#58a94c')+E(10,-35,7,4,'#e2483d')+G('M-14 -56Q-22 -66 -14 -76M12 -56Q4 -66 12 -76','#c6d6da',5),'#5b62b5'),
 cake:()=>R(-38,-40,76,40,9,'#f7c9d4')+P('M-38 -34Q-38 -46 -28 -46L28 -46Q38 -46 38 -34Q30 -18 22 -32Q12 -16 2 -32Q-10 -16 -18 -32Q-30 -18 -38 -34Z','#e8557a')+R(-3,-66,6,22,3,'#ffd84d')+P('M0 -82Q9 -70 0 -66Q-9 -70 0 -82Z','#ff8a1c'),
 bread:()=>P('M-38 -42C-44 -62 44 -62 38 -42L34 -4Q34 0 30 0L-30 0Q-34 0 -34 -4Z','#c9813c')+P('M-30 -42C-32 -54 32 -54 30 -42L27 -7L-27 -7Z','#f5d9a4'),
 fish:()=>P('M22 -28L48 -48L48 -8Z','#3f8fea')+E(-4,-28,36,22,'#5cb2f5')+E(-24,-33,4.5,5,INK)+G('M-2 -42Q8 -28 -2 -14','#2f74c9',4),
 key:()=>E(-20,-26,20,20,'#f6b92e')+E(-20,-26,8,8,'#fff6d8')+R(-4,-31,50,11,4,'#f6b92e')+R(26,-24,8,17,2,'#f6b92e')+R(38,-24,8,13,2,'#f6b92e'),
 pencil:()=>`<g transform="rotate(24 0 -34)">${R(-9,-66,18,56,2,'#ffc933')+R(-9,-74,18,12,4,'#ef7d8f')+P('M-9 -10L9 -10L0 8Z','#f3d3a2')+P('M-3.5 1L3.5 1L0 8Z',INK)}</g>`,
 star:()=>P(BINT,'#ffcf3f'),flower:()=>G('M0 0L0 -40','#3f9b4b',6)+P('M0 -16Q20 -32 28 -18Q16 -6 0 -12Z','#58b15a')+[0,72,144,216,288].map(a=>`<g transform="translate(0 -54) rotate(${a})">${E(0,-14,10,13,'#ff8fb4')}</g>`).join('')+E(0,-54,9,9,'#ffd84d'),
 broom:()=>R(-4,-130,8,86,3,'#a86b35')+P('M-12 -48L12 -48L26 0L-26 0Z','#f0b84a')+G('M-10 -30L-14 -4M0 -30L0 -4M10 -30L14 -4','#b97c1f',3)+R(-14,-52,28,10,4,'#d8433a'),
 clock:()=>E(0,-40,40,40,'#ff6b4a')+E(0,-40,31,31,'#fff')+G('M0 -40L0 -60M0 -40L14 -34',INK,5),
 map:()=>P('M-46 -56L-16 -64L14 -56L46 -64L46 -8L14 0L-16 -8L-46 0Z','#ffe9a8')+G('M-34 -20Q-20 -46 -4 -30Q10 -14 28 -42','#e2483d',5)+G('M22 -50L36 -36M36 -50L22 -36','#e2483d',5),
 kite:()=>G('M0 -20Q-16 0 4 6Q16 12 4 22','#123f45',3)+P('M0 -110L38 -66L0 -18L-38 -66Z','#ff6b4a')+P('M0 -110L38 -66L0 -66Z','#ffd84d')+P('M-38 -66L0 -66L0 -18Z','#45b6c9'),
 yellowkite:()=>G('M0 -20Q-16 0 4 6Q16 12 4 22','#123f45',3)+P('M0 -110L38 -66L0 -18L-38 -66Z','#ffd42e')+P('M0 -110L38 -66L0 -66Z','#ffe98a'),
 bluekite:()=>G('M0 -20Q-16 0 4 6Q16 12 4 22','#123f45',3)+P('M0 -110L38 -66L0 -18L-38 -66Z','#2f7fe0')+P('M0 -110L38 -66L0 -66Z','#8cc2ff'),
 drum:()=>P('M-38 -46L38 -46L38 -8Q0 8 -38 -8Z','#e2483d')+G('M-38 -42L-20 -4L0 -42L20 -4L38 -42','#ffd84d',4)+E(0,-46,38,12,'#fff3d8')+G('M-6 -52L-34 -78M10 -52L38 -78','#a86b35',6),
 guitar:()=>R(-5,-122,10,64,3,'#7b4a26')+R(-9,-134,18,16,4,'#4d2c18')+E(0,-58,20,18,'#e8913a')+E(0,-26,29,26,'#e8913a')+E(0,-42,9,9,'#4d2c18')+G('M0 -118L0 -14','#fff3d8',2),
 gift:()=>R(-34,-52,68,52,6,'#3fb0c6')+R(-7,-52,14,52,0,'#ffd84d')+R(-39,-62,78,17,5,'#2c93a8')+P('M0 -62C-30 -92 -40 -62 0 -62C40 -62 30 -92 0 -62Z','#ffd84d'),
 glasses:()=>G('M-46 -34L-38 -26M46 -34L38 -26M-10 -22Q0 -30 10 -22',INK,6)+E(-25,-20,19,18,INK)+E(25,-20,19,18,INK)+E(-25,-20,12,11,'#bfe8f2')+E(25,-20,12,11,'#bfe8f2'),
 sponge:()=>R(-38,-40,76,40,10,'#ffd84d')+R(-38,-16,76,16,7,'#49b06b')+E(-18,-28,4,4,'#e0b02a')+E(6,-31,5,4,'#e0b02a')+E(22,-25,3.5,3,'#e0b02a'),
 globe:()=>G('M-30 -58Q-44 -20 0 -12','#a86b35',6)+R(-22,-8,44,8,4,'#a86b35')+E(4,-46,32,32,'#4aa9e8')+P('M-14 -64Q4 -78 14 -62Q2 -50 -14 -64Z','#5cbf5b')+P('M8 -42Q28 -50 30 -34Q20 -20 8 -30Z','#5cbf5b'),
 page:()=>P('M-30 -76L16 -76L32 -60L32 0L-30 0Z','#fffdf2')+P('M16 -76L32 -60L16 -60Z','#ffd84d')+G('M-18 -46L18 -46M-18 -32L18 -32M-18 -18L6 -18','#8fb3b8',5),
 luna:()=>G('M26 -12Q52 -14 46 -44','#8b94a8',9)+P('M-26 0Q-30 -46 0 -46Q30 -46 28 0Z','#a3acbf')+P('M-28 -70L-26 -96L-8 -84Z','#a3acbf')+P('M28 -70L26 -96L8 -84Z','#a3acbf')+E(0,-64,31,26,'#a3acbf')+E(0,-14,13,14,'#eef1f6')+E(-12,-66,4.5,5.5,INK)+E(12,-66,4.5,5.5,INK)+P('M-4 -57L4 -57L0 -52Z','#ee7f9a')+G('M-8 -48Q-3 -45 0 -51Q3 -45 8 -48',INK,3)+R(-16,-42,32,8,4,'#ff6b4a')+E(0,-33,5,5,'#ffd84d'),
 boat:()=>R(-4,-128,8,90,2,'#7b4a26')+P('M6 -126L64 -50L6 -50Z','#fff')+P('M-8 -112L-50 -50L-8 -50Z','#ffd84d')+P('M-76 -42L80 -42Q66 0 40 0L-40 0Q-66 0 -76 -42Z','#ff6b4a')+R(-70,-36,142,8,3,'#fff'),
 // perabot
 table:()=>R(-92,-104,13,104,4,'#a8622c')+R(79,-104,13,104,4,'#a8622c')+R(-106,-118,212,18,7,'#d58a45')+P('M-76 -118L76 -118L76 -84Q57 -72 38 -84Q19 -72 0 -84Q-19 -72 -38 -84Q-57 -72 -76 -84Z','#45b6c9'),
 chair:()=>R(-40,-150,11,150,4,'#2c93a8')+R(29,-150,11,150,4,'#2c93a8')+R(-40,-146,80,24,8,'#3fb0c6')+R(-40,-114,80,14,6,'#3fb0c6')+R(-48,-76,96,16,7,'#2c93a8')+R(-47,-64,10,64,4,'#237b8d')+R(37,-64,10,64,4,'#237b8d'),
 smallchair:()=>`<g transform="scale(.55)">${AIK.chair()}</g>`,bigchair:()=>`<g transform="scale(1.3)">${AIK.chair()}</g>`,
 box:()=>P('M-66 -84L66 -84L60 -58L-60 -58Z','#8d5a2a'),
 box_f:()=>R(-62,-72,124,72,5,'#d79a55')+R(-12,-72,24,26,0,'#f2cf95')+P('M-62 -72L-84 -52L-74 -46L-56 -64Z','#e5b071')+P('M62 -72L84 -52L74 -46L56 -64Z','#e5b071'),
 bin:()=>E(0,-88,42,10,'#1d5e50'),bin_f:()=>P('M-42 -88Q0 -72 42 -88L34 0L-34 0Z','#2f9d83')+G('M-20 -62L-16 -14M0 -58L0 -14M20 -62L16 -14','#23796a',6),
 bed:()=>R(-140,-130,14,130,5,'#a8622c')+R(126,-100,14,100,5,'#a8622c')+R(-130,-62,260,18,4,'#a8622c')+R(-128,-88,256,30,12,'#fff')+R(-118,-108,66,30,13,'#ffe9a8')+P('M-40 -94L122 -94Q130 -94 130 -84L130 -50L-40 -50Z','#ff6b4a')+R(-40,-94,20,44,4,'#ffc2b4'),
 shelf:()=>R(-92,-262,184,262,8,'#a8622c')+R(-80,-250,160,70,3,'#7c431b')+R(-80,-170,160,78,3,'#7c431b')+R(-80,-82,160,70,3,'#7c431b')+['#2f7fe0','#e2483d','#ffcf3f','#2fa864','#7d5ba6'].map((c,i)=>R(-74+i*17,-238+i%2*6,14,58-i%2*6,2,c)).join('')+['#ffcf3f','#7d5ba6','#e2483d','#3fb0c6'].map((c,i)=>R(4+i*18,-70+i%2*7,15,58-i%2*7,2,c)).join(''),
 tree:()=>R(-20,-150,40,150,8,'#9a5f30')+E(-54,-196,62,56,'#2fa864')+E(54,-196,62,56,'#2fa864')+E(0,-244,72,62,'#43bd72')+E(0,-186,66,48,'#36b267')+E(-34,-226,10,7,'#7fdc9b')+E(40,-212,10,7,'#7fdc9b'),
 lamp:()=>E(0,-6,30,8,'#66757b')+R(-4,-100,8,96,3,'#66757b')+P('M-26 -140L26 -140L42 -92L-42 -92Z','#8d9aa0'),
 lampon:()=>`<circle cx="0" cy="-104" r="104" fill="#fff3a8" opacity=".45"/>`+E(0,-6,30,8,'#66757b')+R(-4,-100,8,96,3,'#66757b')+P('M-26 -140L26 -140L42 -92L-42 -92Z','#ffd02e'),
 window:()=>jendela('#a9e0f7',''),dirtywindow:()=>jendela('#b6b293',E(-34,-250,22,16,'#857a4e')+E(28,-210,26,18,'#857a4e')+E(-22,-196,14,11,'#857a4e')+E(36,-262,12,9,'#857a4e')),
 darkwindow:()=>jendela('#2b3d63',R(-70,-300,66,140,4,'#8f3d58')+R(4,-300,66,140,4,'#8f3d58')),
 board:()=>papan(''),dirtyboard:()=>papan(G('M-90 -226Q-60 -270 -36 -226Q-10 -184 16 -236Q40 -270 62 -214M-70 -190L-30 -176M36 -184L90 -198M70 -256L96 -240','#dff0e2',7)),
 mess:()=>`<g transform="rotate(-20 -40 0)">${buku('#e2483d',-46,-4)}</g><g transform="rotate(70 20 -10)">${buku('#ffb52e',20,-4)}</g>`+P('M-88 -14L-62 -30L-54 -8L-76 0Z','#fff')+P('M60 -6L72 -28L96 -20L88 0Z','#eef3f4'),
 tidybooks:()=>[['#e2483d',74],['#ffb52e',80],['#2f7fe0',68]].map(([c,w],i)=>R(-w/2,-20-i*20,w,20,4,c)+R(w/2-14,-16-i*20,12,12,2,'#fff')).join(''),
};
function jendela(k,x){return R(-88,-318,176,176,10,'#fff')+R(-74,-304,148,148,4,k)+x+R(-4,-304,8,148,0,'#fff')+R(-74,-234,148,8,0,'#fff')+R(-98,-148,196,16,6,'#e3eef0')}
function papan(x){return R(-136,-300,272,166,10,'#c27a3b')+R(-124,-288,248,142,4,'#2a6f5c')+x+R(-112,-142,70,9,4,'#8d5424')}
// bangunan dan ruangan: room:nama
const ikonR={canteen:G('M-24 -18L-24 -7Q-24 0 -15 0Q-6 0 -6 -7L-6 -18M-15 -18L-15 18','#fff',4.5)+E(15,-9,8.5,11,'#fff')+G('M15 0L15 18','#fff',5),library:P('M0 -10Q-14 -20 -28 -14L-28 12Q-14 6 0 16Q14 6 28 12L28 -14Q14 -20 0 -10Z','#fff')+G('M0 -8L0 14','#3a69c0',3),office:R(-24,-10,48,24,4,'#fff')+G('M-9 -12L-9 -18L9 -18L9 -12','#fff',5)+R(-4,-2,8,8,1,'#8a5a2c'),music:E(-12,11,9,7,'#fff')+E(14,6,9,7,'#fff')+G('M-5 10L-5 -16L21 -20L21 6','#fff',5),toilet:E(-14,-13,6,6,'#fff')+R(-21,-5,14,21,5,'#fff')+E(14,-13,6,6,'#fff')+P('M14 -6L25 11L3 11Z','#fff')+R(9,10,10,7,1,'#fff'),classroom:T('ABC',0,9,26,'#fff'),shop:P('M-20 -8L20 -8L16 16L-16 16Z','#fff')+G('M-9 -8Q0 -28 9 -8','#fff',5)};
const WR={canteen:['#f2894b','#c75a22'],library:['#6f9df0','#3a69c0'],office:['#d9a86a','#8a5a2c'],music:['#ef7fa6','#bb3f6d'],toilet:['#6fc7cf','#2b8791'],classroom:['#8ecb6c','#4d8e33'],shop:['#f6c445','#b9800f']};
function ruang(n,buta){const [c,d]=WR[n];return R(-86,-204,172,204,6,c)+P('M-104 -196L0 -262L104 -196Z',d)+R(-36,-98,72,98,8,d)+R(-29,-90,58,90,5,'#fff3d8')+E(18,-44,5,5,d)+R(-44,-186,88,62,12,d)+`<g transform="translate(0 -155)">${buta?T('?',0,18,50,'#fff'):ikonR[n]}</g>`}
function rumah(c,d){return R(-80,-150,160,150,5,c)+P('M-102 -142L0 -222L102 -142Z',d)+R(-20,-78,40,78,6,d)+R(-66,-120,36,36,4,'#d6f1fb')+R(30,-120,36,36,4,'#d6f1fb')+E(11,-38,4,4,'#fff')}
AIK.redhouse=()=>rumah('#ffd0c4','#e2483d');AIK.bluehouse=()=>rumah('#cfe4ff','#2f7fe0');AIK.greenhouse=()=>rumah('#d3f0c6','#2fa864');
// kumpulan benda untuk menghitung: n:jenis:jumlah, sepuluh per baris
const KECIL={book:i=>R(-11,-36,22,36,3,['#2f7fe0','#e2483d','#2fa864','#f6b92e','#7d5ba6'][i%5])+R(-7,-29,14,7,1,'#fff6d8'),pencil:i=>R(-5,-30,10,26,1,['#ffc933','#ff8a5c','#5cb2f5'][i%3])+P('M-5 -30L5 -30L0 -40Z','#f3d3a2')+R(-5,-7,10,7,2,'#ef7d8f'),star:()=>`<g transform="scale(.52)">${P(BINT,'#ffd84d')}</g>`,chair:()=>`<g transform="scale(.25)">${AIK.chair()}</g>`,apple:()=>`<g transform="scale(.46)">${AIK.apple()}</g>`,flag:i=>G('M-9 0L-9 -38','#8a5a2c',4)+P('M-7 -38L14 -30L-7 -20Z',['#ff6b4a','#ffd84d','#45b6c9'][i%3])};
function kumpul(k,n){const b=Math.ceil(n/10),H=52,malam=k==='star';let s=R(-204,-b*H-22,408,b*H+22,12,malam?'#2a3f7d':'#a8622c');for(let y=0;y<b;y++){const Y=-(b-1-y)*H-12;s+=malam?'':R(-194,Y-H+10,388,H-10,3,'#fbe3bd');for(let x=0;x<Math.min(10,n-y*10);x++)s+=`<g transform="translate(${-174+x*38.5} ${Y-(malam?4:0)})">${KECIL[k](y*10+x)}</g>`}return s}
function benda(a){if(a.startsWith('n:')){const [,k,n]=a.split(':');return potong(kumpul(k,+n))}if(a.startsWith('room:'))return potong(ruang(a.slice(5)));if(a.startsWith('tutup:'))return potong(ruang(a.slice(6),1));if(a.startsWith('t:')){const [,w,m]=a.split(':');return tokoh(ORG[w][1],m||'biasa',{aks:ORG[w][3]})}return potong(AIK[a]())}
const ikon=(a,k='')=>{const b=a.startsWith('t:')?'-90 -236 180 246':/^(room|tutup):|house$/.test(a)?'-116 -272 232 284':a.startsWith('n:')?'-214 -290 428 300':KOTAK[a]||'-62 -104 124 114';return svg(b,benda(a)+(AIK[a+'_f']?potong(AIK[a+'_f']()):''),`class="ik ${k}"`)};
const KOTAK={table:'-120 -140 240 150',chair:'-90 -165 180 175',bed:'-155 -145 310 155',shelf:'-150 -275 300 285',tree:'-160 -315 320 325',guitar:'-75 -142 150 152',broom:'-75 -140 150 150',kite:'-75 -120 150 150',bluekite:'-75 -120 150 150',yellowkite:'-75 -120 150 150',boat:'-95 -140 190 150',lamp:'-80 -150 160 160',lampon:'-110 -210 220 220',window:'-110 -330 220 210',dirtywindow:'-110 -330 220 210',darkwindow:'-110 -330 220 210',board:'-150 -312 300 190',dirtyboard:'-150 -312 300 190',bigchair:'-110 -210 220 220',smallchair:'-90 -165 180 175',box:'-95 -100 190 110',bin:'-70 -110 140 120',mess:'-115 -100 230 110',tidybooks:'-70 -90 140 100'};

// ---------- latar tempat (lebih lebar dari layar supaya tidak terpotong) ----------
const awan=(x,y,s=1,f='#fff')=>`<g transform="translate(${x} ${y}) scale(${s})">${E(-44,0,36,24,f)+E(0,-14,46,36,f)+E(46,0,38,25,f)+R(-78,0,160,24,12,f)}</g>`;
const penuh=(y,h,f)=>R(-900,y,2800,h,0,f);
const bukit=(y,a,f)=>{let d=`M-900 1400L-900 ${y}`;for(let x=-900;x<1900;x+=400)d+=`Q${x+100} ${y-a} ${x+200} ${y}T${x+400} ${y}`;return P(d+'L1900 1400Z',f)};
const umbul=(y,c)=>G(`M-900 ${y}`+[...Array(14)].map((_,i)=>`Q${-800+i*200} ${y+54} ${-700+i*200} ${y}`).join(''),'#fff',5)+[...Array(28)].map((_,i)=>{const x=-880+i*100,t=((x+900)%200)/200,Y=y+108*t*(1-t);return P(`M${x-22} ${Y+1}L${x+22} ${Y+1}L${x} ${Y+46}Z`,c[i%c.length])}).join('');
const LATAR={
 harbour:()=>penuh(-900,2300,'#9be3ee')+E(790,90,52,52,'#ffe06b')+awan(150,90)+awan(520,50,.7)+awan(-300,120,1.2)+awan(1250,130,1.2)+bukit(300,60,'#7fcf9a')+penuh(318,1100,'#2f9fc4')+[...Array(20)].map((_,i)=>G(`M${-860+i*140} ${350+i%3*22}q18 -12 36 0t36 0`,'#8fd8ea',6)).join('')+penuh(430,1000,'#e0a660')+[...Array(20)].map((_,i)=>R(-900+i*140,430,7,1000,0,'#b97f3e')).join('')+penuh(426,14,'#f4cb90'),
 garden:()=>penuh(-900,2300,'#a8e4f2')+awan(210,80,.9)+awan(700,110,1.1)+awan(-320,90)+awan(1300,80)+bukit(270,70,'#9fdc9b')+bukit(340,46,'#78c97f')+penuh(420,1000,'#58b368')+[...Array(34)].map((_,i)=>G(`M${-880+i*83} ${446+i*37%90}l-5 -14m5 14l5 -14`,'#3f9950',4)).join(''),
 school:()=>penuh(-900,2300,'#ffd9b8')+awan(160,70,.8,'#fff4e6')+awan(840,100,1,'#fff4e6')+[-560,-160,500,1160].map((x,i)=>R(x,90+i%2*40,120,330,0,'#f0b08a')+P(`M${x-16} ${90+i%2*40}L${x+60} ${-10+i%2*40}L${x+136} ${90+i%2*40}Z`,'#e27d5c')+R(x+46,150+i%2*40,28,44,14,'#ffe9a8')).join('')+[...Array(24)].map((_,i)=>R(-900+i*120,236,76,40,0,'#f5bf9c')).join('')+penuh(270,300,'#f5bf9c')+penuh(420,1000,'#8ecb6c')+penuh(452,70,'#f3dca6'),
 canteen:()=>penuh(-900,2300,'#ffe08f')+[...Array(18)].map((_,i)=>R(-900+i*160,-900,80,1320,0,'#ffd877')).join('')+umbul(24,['#ff6b4a','#fff','#45b6c9'])+penuh(300,120,'#45b6c9')+penuh(300,12,'#2c93a8')+penuh(420,1000,'#f4a46c')+[...Array(20)].map((_,i)=>G(`M${-1100+i*160} 1400L${-500+i*105} 420`,'#e48d52',5)).join(''),
 classroom:()=>penuh(-900,2300,'#c8ecd9')+penuh(330,90,'#9ad8bb')+penuh(326,10,'#fff')+umbul(10,['#ffd84d','#ff6b4a','#7d9df0'])+penuh(420,1000,'#e9b981')+[...Array(12)].map((_,i)=>penuh(452+i*50,5,'#d39f63')).join(''),
 bedroom:()=>penuh(-900,2300,'#cdd9fb')+[...Array(60)].map((_,i)=>E(-880+(i%15)*190+(Math.floor(i/15)%2)*95,-60+Math.floor(i/15)*110,9,9,'#e4ebff')).join('')+penuh(408,12,'#fff')+penuh(420,1000,'#c79a72')+E(500,500,420,62,'#ffc2b4')+E(500,500,350,46,'#ffd9cf'),
 library:()=>penuh(-900,2300,'#3c3f86')+[...Array(9)].map((_,i)=>R(-880+i*320,20,270,390,8,'#5a4b9b')+[0,1,2].map(r=>R(-864+i*320,40+r*124,238,104,3,'#352f6b')+[...Array(9)].map((_,k)=>R(-856+i*320+k*25,58+r*124+(k*7+r*5)%16,19,86-(k*7+r*5)%16,2,['#ff8a6b','#ffd84d','#58c4c0','#9fb5ff','#f29ac0'][(k+r+i)%5])).join('')).join('')).join('')+penuh(408,12,'#ffcf7a')+penuh(420,1000,'#7a5aa8')+E(500,500,440,62,'#9576c4'),
 night:()=>penuh(-900,2300,'#1f2f6b')+[...Array(46)].map((_,i)=>E(-880+i*61,(i*83)%290-90,3+i%3,3+i%3,'#ffe99a')).join('')+E(820,80,46,46,'#fff3c0')+E(838,70,40,40,'#1f2f6b')+bukit(320,60,'#2b4a86')+penuh(420,1000,'#2f6b6b')+bukit(440,10,'#39807a')};
LATAR.dark=()=>LATAR.classroom()+penuh(-900,2300,'rgba(18,26,66,.72)');
// pulau-pulau di peta
const PULAU=[()=>AIK.boat(),()=>`<g transform="translate(-34 0) scale(.72)">${ruang('canteen')}</g><g transform="translate(66 0) scale(.5)">${ruang('library')}</g>`,()=>`<g transform="translate(-50 0) scale(.62)">${AIK.redhouse()}</g><g transform="translate(52 0) scale(.52)">${AIK.tree()}</g>`,()=>`<g transform="scale(.8)">${AIK.table()}</g><g transform="translate(-36 -94) scale(.8)">${AIK.juice()}</g><g transform="translate(34 -94) scale(.8)">${AIK.noodles()}</g>`,()=>`<g transform="translate(-26 100) scale(.66)">${AIK.board()}</g><g transform="translate(78 0) scale(.95)">${AIK.broom()}</g>`,()=>`<g transform="translate(-30 0) scale(.66)">${AIK.shelf()}</g><g transform="translate(68 -40) scale(1.1)">${AIK.star()}</g>`];
const pulau=i=>svg('-150 -200 300 300',E(0,26,136,30,'#2c9d86')+P('M-136 26Q-120 62 -70 70Q-50 100 0 98Q56 98 70 68Q124 62 136 26Q0 60 -136 26Z','#c98a4c')+P('M-112 46Q-60 66 -40 70Q-20 92 4 98Q-50 100 -70 70Q-104 66 -112 46Z','#a96d35')+E(0,20,132,27,['#ffe3a6','#a7dc8a','#7fd08b','#ffd877','#a5e3c6','#b9a5ec'][i])+`<g transform="translate(0 24)">${potong(PULAU[i]())}</g>`);
const balon=(isi)=>svg('-90 -250 180 260',potong(P('M0 -240C-64 -240 -84 -188 -74 -152C-66 -124 -34 -104 -26 -86L26 -86C34 -104 66 -124 74 -152C84 -188 64 -240 0 -240Z','#ff6b4a')+P('M0 -240C-34 -240 -42 -188 -36 -152C-30 -124 -14 -104 -11 -86L11 -86C14 -104 30 -124 36 -152C42 -188 34 -240 0 -240Z','#ffd84d')+P('M0 -240C-10 -240 -12 -188 -11 -152L-4 -86L4 -86L11 -152C12 -188 10 -240 0 -240Z','#fff'))+G('M-24 -86L-30 -32M24 -86L30 -32','#8a5a2c',4)+`<g transform="translate(0 -14) scale(.42)">${isi}</g>`+potong(P('M-36 -36L36 -36L29 4L-29 4Z','#c98a4c'))+G('M-34 -22L34 -22M-32 -9L32 -9','#96602b',4));
