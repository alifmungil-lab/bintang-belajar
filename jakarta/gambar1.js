// Alat gambar SVG dan rumah adat (dipakai juga di aplikasi Keliling Nusantara). Kanvas 200 x 200.
function shade(hex,k){const n=parseInt(hex.slice(1),16),t=k<0?0:255,p=Math.abs(k);
  return '#'+[n>>16,n>>8&255,n&255].map(c=>Math.round(c+(t-c)*p).toString(16).padStart(2,'0')).join('')}
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const G=(d,s,w=4,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const K=(x,y,w,h,f,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const C=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const E=(x,y,a,b,f,rot=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${rot?`transform="rotate(${rot} ${x} ${y})"`:''}/>`;
const ulang=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');

// ---------- bagian rumah ----------
const TNH=(c='#8fcf6a')=>E(100,180,96,13,c)+E(100,183,84,8,shade(c,-.12));
const tiang=(xs,y,b,f='#6b4226',w=7)=>xs.map(x=>K(x-w/2,y,w,b-y,f,1)).join('');
const papan=(x,y,w,h,f,n=8)=>K(x,y,w,h,f)+G(ulang(n-1,i=>`M${x+(i+1)*w/n} ${y}V${y+h}`),shade(f,-.2),1.6);
const pintu=(x,y,w,h,f='#5a3018')=>K(x,y,w,h,f,2)+K(x+w*.72,y+h*.5,3,3,'#ffd23f',2);
const jendela=(x,y,w=14,h=16,f='#5a3018')=>K(x-2,y-2,w+4,h+4,'#f7d58c',2)+K(x,y,w,h,f)+G(`M${x+w/2} ${y}V${y+h}`,'#f7d58c',2);
const tangga=(x,y,b,w=22,f='#a56a35')=>{const n=Math.max(3,Math.round((b-y)/9));return G(`M${x} ${y}L${x-4} ${b}M${x+w} ${y}L${x+w+4} ${b}`,shade(f,-.3),4)+ulang(n,i=>K(x-3,y+3+i*(b-y)/n,w+6,4,f,2))};
let KLIP=0;
const klip=(d,isi)=>{const id='k'+(++KLIP);return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${isi}</g>`};
const jerami=(d,f,n,x1,x2,y1,y2)=>P(d,f)+klip(d,G(ulang(n,i=>{const t=(i+.5)/n;return `M${x1+(x2-x1)*(.5+(t-.5)*.3)} ${y1}L${x1+(x2-x1)*t} ${y2+14}`}),shade(f,-.16),2.4));
const RUMAH={
 aceh:()=>TNH()+tiang([36,58,80,120,142,164],126,178)+papan(28,88,144,40,'#b87333',14)+K(28,124,144,6,'#7a4522')+K(28,86,144,8,'#e9b949')+G(ulang(12,i=>`M${34+i*12} 90l6 0`),'#c0392b',4)
  +jendela(44,100)+jendela(142,100)+pintu(88,98,24,28)+P('M16 90L38 44H162L184 90Z','#8a5a34')+P('M54 90L70 34H130L146 90Z','#a06a3e')+G('M38 44H162M70 34H130','#5f3a1e',5)+G('M30 72H170M24 82H176','#74481f',2)+tangga(89,130,178),
 sumut:()=>TNH()+tiang([48,66,84,116,134,152],134,178,'#5b3820',8)+K(40,132,120,8,'#7a4522')+P('M46 100H154L160 134H40Z','#8e2f24')+G('M48 110H152M45 122H155','#f4ead6',3)+G(ulang(9,i=>`M${52+i*12} 116q3 -5 6 0q3 5 6 0`),'#1d1d1f',2.4)
  +P('M4 32Q100 92 196 32L166 104H34Z','#7d5230')+P('M4 32Q100 92 196 32L190 46Q100 104 10 46Z','#9b6a3f')+G('M34 62L46 100M62 72L68 102M100 78V103M138 72L132 102M166 62L154 100','#5f3a1e',2.4)+P('M100 80L122 104H78Z','#c0392b')+G('M88 100L100 88L112 100','#fff',3)+pintu(90,108,20,26,'#2c1a10')+tangga(90,136,178,20),
 sumbar:()=>TNH()+tiang([36,56,76,124,144,164],134,178)+papan(28,98,144,38,'#a43b27',16)+G(ulang(11,i=>`M${34+i*12.5} 104l6 5l6 -5`),'#ffcf4d',2.6)+jendela(44,112)+jendela(66,112)+jendela(120,112)+jendela(142,112)
  +P('M8 26Q22 78 52 62Q58 42 56 24Q68 62 100 62Q132 62 144 24Q142 42 148 62Q178 78 192 26Q194 82 174 104H26Q6 82 8 26Z','#4a3527')+P('M14 58Q30 88 56 76Q100 84 144 76Q170 88 186 58Q184 84 174 104H26Q16 84 14 58Z','#5d4534')+G('M8 26V18M56 24V14M144 24V14M192 26V18','#ffcf4d',3)
  +P('M74 112Q80 100 78 88Q88 100 100 100Q112 100 122 88Q120 100 126 112Z','#4a3527')+K(82,112,36,24,'#c65a35')+pintu(91,114,18,22)+tangga(89,136,178),
 jakarta:()=>TNH()+K(20,160,160,14,'#c9a27a',3)+papan(36,104,128,56,'#f1d9a0',12)+pintu(88,116,24,44,'#2f7d57')+jendela(50,120,22,24,'#2f7d57')+jendela(128,120,22,24,'#2f7d57')+tiang([26,70,130,174],96,162,'#2f7d57',7)
  +G(ulang(4,i=>`M${30+i*11} 146V160`)+ulang(4,i=>`M${134+i*11} 146V160`)+'M28 146H68M132 146H172','#2f7d57',4)
  +P('M8 94L52 66L78 36H122L148 66L192 94Z','#b5522f')+P('M52 66L78 36H122L148 66Z','#cf6a3f')+G('M52 66H148','#8a3a1e',3)+K(8,92,184,6,'#f7e7b8')+ulang(18,i=>P(`M${10+i*10} 98h10l-5 10Z`,i%2?'#ffcf4d':'#2f7d57')),
 sulsel:()=>TNH()+tiang([56,74,92,110,128,146],138,178,'#6b4226',8)+P('M48 98H152L148 140H52Z','#8e2f24')+G('M50 108H150M52 128H148','#ffcf4d',3)+G(ulang(8,i=>`M${58+i*11} 118q3 -6 6 0q2 5 5 0`),'#fff3d6',2.4)+K(48,136,104,6,'#2b211b')+pintu(90,108,20,28,'#2b1a12')
  +P('M2 20Q56 78 100 78Q144 78 198 20Q180 78 158 102H42Q20 78 2 20Z','#5c4030')+P('M2 20Q56 78 100 78Q144 78 198 20L193 36Q146 92 100 92Q54 92 7 36Z','#7c573f')+K(96,84,8,94,'#3d2a18')+ulang(6,i=>G(`M${84-i} ${100+i*11}Q90 ${112+i*11} 100 ${110+i*11}Q110 ${112+i*11} ${116+i} ${100+i*11}`,'#f7efd9',4)),
 papua:()=>TNH()+tiang([48,70,92,108,130,152],150,178,'#6b4226',7)+K(36,144,128,8,'#8a5a30',2)+P('M44 116H156L152 146H48Z','#b9854a')+G('M66 116V146M88 116V146M112 116V146M134 116V146','#8a5a30',3)+pintu(91,122,18,24)+P('M28 120L64 82H136L172 120L136 128H64Z','#7d6238')+P('M44 90L74 52H126L156 90L126 97H74Z','#957646')+P('M62 60L100 6L138 60L116 66H84Z','#ab8a55')+G('M100 6L84 66M100 6L116 66M74 52L74 97M126 52V97M64 82V128M136 82V128','#5f4826',2.6)+G('M100 6V-2','#5f4826',4)+tangga(91,152,178,18),
};
