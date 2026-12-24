// Semua gambar dibuat sendiri sebagai SVG. Satu potongan: {t jenis, d arah 0-3, x, y, w, h, c warna, s gaya}. 1 satuan = 1 kotak denah.
function shade(hex,k){const n=parseInt(hex.slice(1),16),t=k<0?0:255,p=Math.abs(k);return '#'+[n>>16,n>>8&255,n&255].map(c=>Math.round(c+(t-c)*p).toString(16).padStart(2,'0')).join('')}
const TINTA='#3a2a2a';
const CAT={m:'#d9513c',o:'#f28b36',y:'#ffc93c',g:'#4ba65c',h:'#a3d163',t:'#22a59c',b:'#3f86d9',n:'#2b4f8c',u:'#8c67cf',p:'#f083ab',c:'#fbe3b8',w:'#fffaf0',k:'#a3683c',a:'#aab6c4',d:'#56627c',l:'#a6dbf5'};
// segi beraturan dihitung dari kotak batasnya
const DASAR={
 P:(w,h)=>[[0,0],[w,0],[w,h],[0,h]],R:(w,h)=>[[0,0],[w,0],[w,h],[0,h]],
 K:(w,h)=>[[w/2,0],[w,h],[0,h]],E:(w,h)=>[[w/2,0],[w,h],[0,h]],S:(w,h)=>[[0,0],[w,h],[0,h]],
 T:(w,h)=>[[w*.2,0],[w*.8,0],[w,h],[0,h]],J:(w,h)=>[[w*.25,0],[w,0],[w*.75,h],[0,h]],
 B:(w,h)=>[[w/2,0],[w,h/2],[w/2,h],[0,h/2]],L:(w,h)=>[[w/2,0],[w,h*.382],[w*.809,h],[w*.191,h],[0,h*.382]],
 M:(w,h)=>[[w*.25,0],[w*.75,0],[w,h/2],[w*.75,h],[w*.25,h],[0,h/2]]};
const SIMETRI={P:1,O:1,R:1,B:1,M:1,J:2};
const arahBaku=(t,d)=>d%(SIMETRI[t]||4);
const f2=n=>+n.toFixed(3);
function titik(p){const g=p.d%2;let w=g?p.h:p.w,h=g?p.w:p.h,a=DASAR[p.t](w,h);for(let i=0;i<p.d;i++){a=a.map(([x,y])=>[h-y,x]);[w,h]=[h,w]}return a.map(([x,y])=>[x+p.x,y+p.y])}
function jalur(p){const {x,y,w,h}=p;if(p.t==='O')return `M${f2(x)} ${f2(y+h/2)}a${f2(w/2)} ${f2(h/2)} 0 1 1 ${f2(w)} 0a${f2(w/2)} ${f2(h/2)} 0 1 1 ${f2(-w)} 0Z`;
 if(p.t==='H'){const X=x+w,Y=y+h;return [`M${x} ${Y}A${w/2} ${h} 0 0 1 ${X} ${Y}Z`,`M${x} ${y}A${w} ${h/2} 0 0 1 ${x} ${Y}Z`,`M${X} ${y}A${w/2} ${h} 0 0 1 ${x} ${y}Z`,`M${X} ${Y}A${w} ${h/2} 0 0 1 ${X} ${y}Z`][p.d]}
 return 'M'+titik(p).map(q=>q.map(f2).join(' ')).join('L')+'Z'}
function putar(p){return {...p,d:arahBaku(p.t,(p.d+1)%4),w:p.h,h:p.w}}
let CID=0;
function potong(p,kelas=''){const c=CAT[p.c]||p.c,D=jalur(p),{x,y,w,h}=p,id='c'+(CID++),g=shade(c,-.16),t=shade(c,.3);let i='';
 const r=(X,Y,W,H,f,o=1)=>`<rect x="${f2(X)}" y="${f2(Y)}" width="${f2(W)}" height="${f2(H)}" fill="${f}" opacity="${o}"/>`;
 if(p.s==='b'){for(let q=0;q<w*h/5;q++){const a=(q*7.3+x*3+1.7)%Math.max(.1,w-.9),b=Math.floor((q*4.7+y)%h/.5)*.5+.12;i+=`<rect x="${f2(x+a)}" y="${f2(y+b)}" width=".72" height=".27" rx=".07" fill="${g}" opacity=".55"/>`}}
 else if(p.s==='a'){for(let Y=y+h-.62;Y>y-.6;Y-=.62)i+=`<path d="M${f2(x-1)} ${f2(Y)}${'q.3 .34 .6 0'.repeat(Math.ceil((w+2)/.6))}" fill="none" stroke="${g}" stroke-width=".11"/>`}
 else if(p.s==='s'){for(let X=x;X<x+w;X+=1.5)i+=r(X+.75,y,.75,h,'#fffaf0')}
 else if(p.s==='w'){for(let Y=y+.6;Y<y+h-.1;Y+=.7)i+=r(x,Y,w,.08,g)}
 else if(p.s==='j')i+=r(x,y,w,h,'#d9f2fd',.0)+`<path d="M${x} ${y+h*.75}L${x+w*.75} ${y}H${x+w*.42}L${x} ${y+h*.42}Z" fill="#fff" opacity=".5"/>`+r(x+w/2-.06,y,.12,h,'#fffaf0')+r(x,y+h/2-.06,w,.12,'#fffaf0');
 else if(p.s==='p')i+=`<rect x="${f2(x+w*.2)}" y="${f2(y+h*.1)}" width="${f2(w*.6)}" height="${f2(h*.32)}" rx=".1" fill="${g}"/><circle cx="${f2(x+w*.8)}" cy="${f2(y+h*.58)}" r=".16" fill="#ffc93c"/>`;
 else if(p.s==='k')i+=`<circle cx="${x+w/2}" cy="${y+h/2}" r="${w*.4}" fill="#fffaf0"/><path d="M${x+w/2} ${y+h/2}V${y+h*.22}M${x+w/2} ${y+h/2}H${x+w*.7}" stroke="${TINTA}" stroke-width="${w*.07}" stroke-linecap="round"/>`;
 else if(p.s==='+')i+=r(x+w*.4,y+h*.18,w*.2,h*.64,'#2f9e5b')+r(x+w*.18,y+h*.4,w*.64,h*.2,'#2f9e5b');
 else i+=`<path d="${D}" transform="translate(${f2(w*.3)} ${f2(Math.min(.4,h*.2))})" fill="${g}" opacity=".28"/>`;
 return `<g class="${kelas}"><clipPath id="${id}"><path d="${D}"/></clipPath><path d="${D}" fill="${c}"/><g clip-path="url(#${id})">${i}</g>${p.s==='j'?`<path d="${D}" fill="none" stroke="#fffaf0" stroke-width=".2"/>`:''}</g>`}
function baca_b(s){return s.split(';').map(q=>{q=q.trim();const hias=q[0]==='-';if(hias)q=q.slice(1);const a=q.split(/\s+/),t=a[0][0];return {t,d:arahBaku(t,+a[0][1]||0),x:+a[1],y:+a[2],w:+a[3],h:+a[4],c:a[5],s:a[6]||'',hias}})}
const KOSONG={sil:'filter="brightness(0)" opacity=".2"'};
// gambar bangunan jadi; o.sil = bayangan, o.cetak = garis cetak biru
function gedung(b,o={}){const isi=o.cetak?b.filter(p=>!p.hias).map(p=>`<path d="${jalur(p)}" fill="rgba(255,255,255,.12)" stroke="#fff" stroke-width=".13" stroke-dasharray=".35 .22" stroke-linejoin="round"/>`).join(''):b.map(p=>potong(p)).join('');
 return `<svg viewBox="-.2 -.2 12.4 12.4" class="gd ${o.k||''}" ${o.at||''} aria-hidden="true">${isi}</svg>`}
function satu(p,o=.3){return `<svg viewBox="${-o} ${-o} ${p.w+2*o} ${p.h+2*o}" aria-hidden="true">${potong({...p,x:0,y:0})}</svg>`}

// ---------- warga bangun datar (stiker) ----------
const BADANW={O:'M100 62a50 50 0 1 1 0 100a50 50 0 1 1 0-100Z',K:'M100 52L160 164H40Z',P:'M52 66H148V162H52Z',R:'M34 82H166V160H34Z',T:'M70 68H130L162 162H38Z',B:'M100 48L160 108L100 168L40 108Z',L:'M100 54L158 98L136 164H64L42 98Z',M:'M70 62H130L162 113L130 164H70L38 113Z'};
const ATAS={O:62,K:62,P:66,R:82,T:68,B:60,L:62,M:62};
const TOPIW={
 helm:c=>`<path d="M66 8C66-26 134-26 134 8Z" fill="${c}"/><path d="M92-18H108V8H92Z" fill="${shade(c,.35)}"/><rect x="56" y="4" width="88" height="10" rx="5" fill="${shade(c,-.18)}"/>`,
 koki:()=>`<path d="M74 10V-8C52-12 62-40 82-34C88-52 114-52 120-34C140-40 148-12 126-8V10Z" fill="#fff"/><path d="M74 0H126V11H74Z" fill="#dfe6ee"/>`,
 bajak:()=>`<path d="M52 10C62-30 138-30 148 10C120 0 80 0 52 10Z" fill="#33384d"/><circle cx="100" cy="-10" r="8" fill="#fff"/><path d="M88-1L112 5M112-1L88 5" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
 sihir:c=>`<path d="M74 8L112-46L126 8Z" fill="${c}"/><ellipse cx="100" cy="9" rx="46" ry="8" fill="${shade(c,-.2)}"/><path d="M103-22l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#ffc93c"/>`,
 mahkota:()=>`<path d="M68 12L62-22L84-6L100-30L116-6L138-22L132 12Z" fill="#ffc93c"/><circle cx="100" cy="1" r="6" fill="#d9513c"/><circle cx="80" cy="3" r="4" fill="#3f86d9"/><circle cx="120" cy="3" r="4" fill="#3f86d9"/>`,
 pesta:c=>`<path d="M74 11L100-42L126 11Z" fill="${c}"/><path d="M83-7L89-20L119-4L125 9Z" fill="#fff" opacity=".75"/><circle cx="100" cy="-42" r="8" fill="#ffc93c"/>`,
 caping:()=>`<path d="M48 12L100-28L152 12Z" fill="#e3b566"/><path d="M66 12L100-28L134 12" fill="none" stroke="#b98a3c" stroke-width="4"/>`,
 kupluk:c=>`<path d="M68 8C68-30 132-30 132 8Z" fill="${c}"/><rect x="62" y="0" width="76" height="14" rx="7" fill="#fff"/><circle cx="100" cy="-25" r="9" fill="#fff"/>`,
 bunga:c=>`${[0,72,144,216,288].map(a=>`<circle cx="100" cy="-20" r="9" fill="${c}" transform="rotate(${a} 100 -7)"/>`).join('')}<circle cx="100" cy="-7" r="8" fill="#ffc93c"/><path d="M100 5V14" stroke="#4ba65c" stroke-width="6"/>`,
 kaca:()=>`<circle cx="100" cy="46" r="0"/>`};
const MATAW=['<circle cx="82" cy="Y" r="11" fill="#fff"/><circle cx="118" cy="Y" r="11" fill="#fff"/><circle cx="84" cy="Y" r="6" fill="#3a2a2a"/><circle cx="116" cy="Y" r="6" fill="#3a2a2a"/>','<circle cx="83" cy="Y" r="7" fill="#3a2a2a"/><circle cx="117" cy="Y" r="7" fill="#3a2a2a"/><circle cx="85.500" cy="Z" r="2.500" fill="#fff"/><circle cx="119.500" cy="Z" r="2.500" fill="#fff"/>','<path d="M74 Yq9-11 18 0M108 Yq9-11 18 0" stroke="#3a2a2a" stroke-width="5" fill="none" stroke-linecap="round"/>'];
function warga(r,o={}){const Y=r.b==='R'?112:r.b==='K'?122:112,c=r.c,a=ATAS[r.b],gl=shade(c,-.28);
 return `<svg viewBox="0 0 200 212" class="wg" ${o.sil?'style="filter:brightness(0);opacity:.16"':''} aria-hidden="true"><g stroke="${gl}" stroke-width="9" stroke-linecap="round" fill="none"><path d="M80 156V196M120 156V196"/><path d="M${r.b==='K'||r.b==='T'?62:52} 126Q28 128 24 ${r.ang?98:150}M${r.b==='K'||r.b==='T'?138:148} 126Q172 124 174 102"/></g><path d="M66 199H86M114 199H134" stroke="${TINTA}" stroke-width="11" stroke-linecap="round"/>
 <path d="${BADANW[r.b]}" fill="${c}" stroke="${c}" stroke-width="10" stroke-linejoin="round"/><path d="M60 158H140" stroke="${gl}" stroke-width="7" stroke-linecap="round" opacity=".35"/>
 <circle cx="70" cy="${Y+15}" r="8" fill="#fff" opacity=".35"/><circle cx="130" cy="${Y+15}" r="8" fill="#fff" opacity=".35"/>${MATAW[r.m].replace(/Y/g,Y).replace(/Z/g,Y-2.5)}<path d="${r.u?`M88 ${Y+15}Q100 ${Y+36} 112 ${Y+15}Z`:`M87 ${Y+16}Q100 ${Y+28} 113 ${Y+16}`}" fill="${r.u?'#7d2a2a':'none'}" stroke="${TINTA}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>
 <g transform="translate(0 ${a-10})">${TOPIW[r.t](r.tc||'#ffc93c')}</g>${r.e&&!o.sil?`<text x="174" y="100" font-size="44" text-anchor="middle">${r.e}</text>`:''}</svg>`}

// ---------- arsitek (tokoh pemain) ----------
const KULIT=['#f6cfa5','#dfa373','#a96c43'],RAMBUT=['pendek','panjang','kerudung','kepang'];
const HELMK={polos:()=>'',garis:()=>'<path d="M88 22H112V62H88Z" fill="#fff" opacity=".85"/>',bintang:()=>'<path d="M100 26l6 12 13 2-10 9 3 13-12-6-12 6 3-13-10-9 13-2Z" fill="#fff"/>',lampu:()=>'<circle cx="100" cy="46" r="13" fill="#fff"/><circle cx="100" cy="46" r="8" fill="#ffe680"/>',telinga:c=>`<path d="M52 44L46 4L80 24ZM148 44L154 4L120 24Z" fill="${c}"/>`,baling:()=>'<path d="M100 22V8" stroke="#3a2a2a" stroke-width="5"/><ellipse cx="76" cy="8" rx="24" ry="6" fill="#3f86d9"/><ellipse cx="124" cy="8" rx="24" ry="6" fill="#d9513c"/>',mahkota:()=>'<path d="M66 28L60-6L82 9L100-14L118 9L140-6L134 28Z" fill="#fff3bf" stroke="#d6950a" stroke-width="4" stroke-linejoin="round"/>'};
function arsitek(o={}){const k=KULIT[o.kulit||0],c=o.c||'#ffc93c',r=RAMBUT[o.rambut||0],b=o.baju||'#3f86d9',h='#3b2620';
 const bl=r==='panjang'?`<path d="M50 74C44 130 46 150 60 156H140C154 150 156 130 150 74Z" fill="${h}"/>`:r==='kepang'?`<path d="M54 90Q34 120 46 150M146 90Q166 120 154 150" stroke="${h}" stroke-width="16" stroke-linecap="round" fill="none"/><circle cx="46" cy="150" r="7" fill="#f083ab"/><circle cx="154" cy="150" r="7" fill="#f083ab"/>`:r==='kerudung'?`<path d="M100 40C52 40 46 84 50 118Q52 160 66 172H134Q148 160 150 118C154 84 148 40 100 40Z" fill="${shade(b,.45)}"/>`:'';
 return `<svg viewBox="20 -16 160 236" class="ars" aria-hidden="true">${bl}<path d="M52 220V186Q54 158 84 156H116Q146 158 148 186V220Z" fill="${b}"/><path d="M66 160L80 220H94L82 156ZM134 160L120 220H106L118 156Z" fill="#ff9d2e"/><path d="M88 142H112V160Q100 170 88 160Z" fill="${r==='kerudung'?shade(b,.45):shade(k,-.12)}"/>
 ${r==='kerudung'?`<ellipse cx="100" cy="104" rx="38" ry="42" fill="${k}"/>`:`<path d="M56 78Q56 148 100 148Q144 148 144 78Z" fill="${k}"/><circle cx="55" cy="102" r="9" fill="${k}"/><circle cx="145" cy="102" r="9" fill="${k}"/><path d="M56 88V66H144V88Q130 74 100 76Q70 74 56 88Z" fill="${h}"/>`}
 <circle cx="84" cy="104" r="6" fill="${TINTA}"/><circle cx="116" cy="104" r="6" fill="${TINTA}"/><circle cx="86" cy="102" r="2" fill="#fff"/><circle cx="118" cy="102" r="2" fill="#fff"/><circle cx="74" cy="118" r="7" fill="#ef8f7a" opacity=".45"/><circle cx="126" cy="118" r="7" fill="#ef8f7a" opacity=".45"/><path d="M88 120Q100 134 112 120" fill="none" stroke="${TINTA}" stroke-width="4.500" stroke-linecap="round"/>
 ${o.h==='telinga'?HELMK.telinga(c):''}<path d="M50 74C50 8 150 8 150 74Z" fill="${c}"/><path d="M118 28C140 38 150 56 150 74H126Q130 46 118 28Z" fill="${shade(c,-.12)}"/>${o.h&&o.h!=='telinga'?HELMK[o.h](c):''}<rect x="38" y="68" width="124" height="13" rx="6.500" fill="${shade(c,-.2)}"/></svg>`}

// ---------- pemandangan ----------
const pohon=(x,y,s=1,k=0)=>`<g transform="translate(${x} ${y}) scale(${s})">${k?'<path d="M-5 0V-18H5V0Z" fill="#8a5a36"/><path d="M0-92L30-44H-30ZM0-66L36-14H-36Z" fill="#2f8b55"/><path d="M0-92L30-44H0ZM0-66L36-14H0Z" fill="#267547"/>':'<path d="M-5 0V-34H5V0Z" fill="#8a5a36"/><circle cx="0" cy="-54" r="29" fill="#4ba65c"/><circle cx="-18" cy="-40" r="19" fill="#4ba65c"/><circle cx="19" cy="-38" r="18" fill="#3d9150"/><circle cx="-8" cy="-62" r="8" fill="#7cc46a"/>'}</g>`;
const awan=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-24 0-24-28 0-27C4-50 40-50 45-29C66-35 74 0 52 0Z" fill="#fff" opacity=".85"/>`;
