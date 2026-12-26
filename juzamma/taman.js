// Gambar tanaman: tiap surat punya bunga sendiri. tahap 0 benih, 1 tunas, 2 kuncup, 3 mekar.
const WARNA=[['#ff5d8f','#ffd23f'],['#ff7a3d','#7a2e12'],['#ffffff','#ffc21a'],['#b45cff','#ffe27a'],['#ff3b4e','#ffd23f'],['#ffd21f','#8a4a12'],['#ff9ad5','#c2186b'],['#5fd0ff','#fff3b0'],['#ff8f6b','#fff0c2']];
const POT=['#ffcf24','#ff6b45','#17b3a6','#f7f4ea'];
const kelopak=(n,d,f,x='')=>[...Array(n)].map((_,i)=>`<path d="${d}" fill="${f}" ${x} transform="rotate(${i*360/n})"/>`).join('');
const BUNGA=[
 (a,b)=>kelopak(8,'M0-6C-9-14-8-28 0-32C8-28 9-14 0-6Z',a)+`<circle r="9" fill="${b}"/>`,
 (a,b)=>kelopak(14,'M0-6C-5-14-4-30 0-34C4-30 5-14 0-6Z',a)+`<circle r="12" fill="${b}"/><circle r="6" fill="#fff" opacity=".18"/>`,
 (a,b)=>kelopak(5,'M0 0C-20-10-15-33 0-28C15-33 20-10 0 0Z',a)+kelopak(5,'M0-4V-17',b,`stroke="${b}" stroke-width="2.500"`)+`<circle r="5" fill="${b}"/>`,
 (a,b)=>`<g transform="translate(0 6)"><path d="M-22-26Q-24 10 0 12Q24 10 22-26L10-12L0-32L-10-12Z" fill="${a}"/><path d="M-10-12Q-8 6 0 12Q8 6 10-12L0-32Z" fill="#fff" opacity=".22"/></g>`,
 (a,b)=>`<circle r="27" fill="${a}"/>`+kelopak(7,'M0-6C-12-12-12-28 0-29C12-28 12-12 0-6Z','#000','opacity=".09"')+kelopak(5,'M0 0C-10-4-9-16 0-17C9-16 10-4 0 0Z',a)+`<path d="M-6 2A7 7 0 1 1 5 4" fill="none" stroke="${b}" stroke-width="3" stroke-linecap="round"/>`,
 (a,b)=>[[-15,8],[15,8],[0,-16],[-14,-10],[14,-10],[0,6]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.5)">${kelopak(4,'M0 0C-20-10-14-30 0-30C14-30 20-10 0 0Z',a)}<circle r="8" fill="${b}"/></g>`).join(''),
 (a,b)=>kelopak(6,'M0 0C-10-12-9-26 0-36C9-26 10-12 0 0Z',a)+kelopak(6,'M0 0C-6-8-5-16 0-20C5-16 6-8 0 0Z',b,'opacity=".75"')+'<circle r="4" fill="#fff"/>',
 (a,b)=>kelopak(10,'M0-8C-8-10-10-26 0-28C10-26 8-10 0-8Z',a)+kelopak(10,'M0-6L-3-15L3-15Z',b)+`<circle r="7" fill="${b}"/>`];
const daun=(x,y,r,s=1,c='#1f9d5b')=>`<path d="M0 0C6-14 24-18 36-10C28 4 12 8 0 0Z" fill="${c}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`;
const khatam=(x,y,r,c)=>`<path d="${[...Array(16)].map((_,i)=>{const q=i%2?r*.72:r,t=i*Math.PI/8;return (i?'L':'M')+(x+q*Math.cos(t)).toFixed(1)+' '+(y+q*Math.sin(t)).toFixed(1)}).join('')}Z" fill="${c}"/>`;
function tanaman(n,tahap,haus=false){const i=114-n,[a,b]=WARNA[(i*4+Math.floor(i/9))%9],p=POT[i%4],gelap=p==='#f7f4ea'?'#2438c9':p==='#17b3a6'?'#fff':'#1b2a9e',h=[0,24,46,54][tahap],y=104-h;
  let t='';
  if(tahap===0)t='<ellipse cx="60" cy="101" rx="7" ry="5" fill="#c98f4e"/><path d="M57 100q3-3 6-1" stroke="#8a5a28" stroke-width="1.500" fill="none"/>';
  if(tahap===1)t=`<path d="M60 104V${y}" stroke="#1f9d5b" stroke-width="5" stroke-linecap="round"/>${daun(60,y+6,-28,.8,'#36c275')}<g transform="translate(120 0) scale(-1 1)">${daun(60,y+8,-20,.72)}</g>`;
  if(tahap===2)t=`<path d="M60 104V${y}" stroke="#1f9d5b" stroke-width="5"/>${daun(60,94,-22,.9)}<g transform="translate(120 0) scale(-1 1)">${daun(60,84,-24,.85,'#36c275')}</g><path d="M60 ${y-24}C74 ${y-14} 74 ${y+2} 60 ${y+6}C46 ${y+2} 46 ${y-14} 60 ${y-24}Z" fill="${a}"/><path d="M47 ${y-5}Q52 ${y+10} 60 ${y+8}Q68 ${y+10} 73 ${y-5}Q66 ${y-1} 60 ${y-10}Q54 ${y-1} 47 ${y-5}Z" fill="#1f9d5b"/>`;
  if(tahap===3)t=`<path d="M60 104V${y}" stroke="#1f9d5b" stroke-width="6"/>${daun(60,98,-18,1)}<g transform="translate(120 0) scale(-1 1)">${daun(60,90,-26,1,'#36c275')}</g><g transform="translate(60 ${y-8}) scale(1.080)">${BUNGA[(i*3+Math.floor(i/8))%8](a,b)}</g>`;
  const g=haus?`<g transform="rotate(13 60 104)" opacity=".72" style="filter:saturate(.35)">${t}</g>`:t;
  return `<svg class="tnm" viewBox="${tahap<2?'0 56 120 94':'0 0 120 150'}" aria-hidden="true">${g}<path d="M30 104H90L82 146Q81 150 77 150H43Q39 150 38 146Z" fill="${p}"/><rect x="25" y="97" width="70" height="13" rx="4" fill="${p}"/><path d="M27 110H93L92 114H28Z" fill="#000" opacity=".16"/>${khatam(60,130,10,gelap)}<circle cx="60" cy="130" r="3.500" fill="${p}"/>${khatam(42.5,130,4,gelap)}${khatam(77.5,130,4,gelap)}</svg>`}
