// Semua gambar (robot, planet, papan, ikon perintah) dibuat sendiri sebagai SVG.
function shade(hex,k){const n=parseInt(hex.slice(1),16),t=k<0?0:255,p=Math.abs(k);return '#'+[n>>16,n>>8&255,n&255].map(c=>Math.round(c+(t-c)*p).toString(16).padStart(2,'0')).join('')}
const TINTA='#22304f',KIRI='#ff8a1f',KANAN='#8b5cf0';

// ---------- robot dari depan ----------
const KEPALA={
 kotak:'M58 44H142Q156 44 156 58V104Q156 118 142 118H58Q44 118 44 104V58Q44 44 58 44Z',
 bulat:'M100 34C136 34 156 56 156 80C156 106 134 120 100 120C66 120 44 106 44 80C44 56 64 34 100 34Z',
 kubah:'M44 118V88C44 54 68 36 100 36C132 36 156 54 156 88V118Z',
 enam:'M68 38H132L160 78L132 119H68L40 78Z',
 kapsul:'M74 42H126C178 42 178 118 126 118H74C22 118 22 42 74 42Z',
 ember:'M46 42H154L142 118H58Z'};
const BADAN={kotak:'M66 126H134Q142 126 142 134V174Q142 182 134 182H66Q58 182 58 174V134Q58 126 66 126Z',bulat:'M100 122C130 122 146 138 146 154C146 174 128 184 100 184C72 184 54 174 54 154C54 138 70 122 100 122Z',corong:'M74 126H126L148 182H52Z',tong:'M66 126H134C146 144 146 164 134 182H66C54 164 54 144 66 126Z'};
const TOPI={
 antena:c=>`<path d="M100 44V20" stroke="${TINTA}" stroke-width="6"/><circle cx="100" cy="14" r="10" fill="#ff5a5f"/><circle cx="97" cy="11" r="3" fill="#fff"/>`,
 dua:c=>`<path d="M74 46L62 18M126 46L138 18" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/><circle cx="61" cy="15" r="9" fill="#ffd23f"/><circle cx="139" cy="15" r="9" fill="#ffd23f"/>`,
 baling:c=>`<path d="M100 44V20" stroke="${TINTA}" stroke-width="6"/><ellipse cx="72" cy="17" rx="28" ry="8" fill="#3fc4e8"/><ellipse cx="128" cy="17" rx="28" ry="8" fill="#ffd23f"/><circle cx="100" cy="18" r="8" fill="#ff5a5f"/>`,
 lampu:c=>`<path d="M80 44V30Q80 10 100 10Q120 10 120 30V44Z" fill="#ffe27a"/><path d="M88 32Q88 18 100 18" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M74 40H126V48H74Z" fill="${TINTA}"/><path d="M62 18L52 12M60 32H48M138 18L148 12M140 32H152" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/>`,
 kucing:c=>`<path d="M50 62L48 14L88 44Z M150 62L152 14L112 44Z" fill="${c}"/><path d="M58 48L57 28L76 43Z M142 48L143 28L124 43Z" fill="#ffb3c6"/>`,
 bunga:c=>`<path d="M100 46V26" stroke="#2f9e57" stroke-width="6"/>${[0,72,144,216,288].map(a=>`<circle cx="100" cy="6" r="8" fill="#ff7fb0" transform="rotate(${a} 100 17)"/>`).join('')}<circle cx="100" cy="17" r="7" fill="#ffd23f"/><path d="M100 40Q112 26 124 32Q116 44 100 42Z" fill="#46bd6c"/>`,
 mahkota:c=>`<path d="M62 48L56 12L82 30L100 6L118 30L144 12L138 48Z" fill="#ffd23f"/><path d="M100 6L118 30L144 12L138 48H100Z" fill="#f3b01a"/><circle cx="100" cy="37" r="6" fill="#ff5a5f"/><circle cx="77" cy="39" r="4" fill="#3fc4e8"/><circle cx="123" cy="39" r="4" fill="#3fc4e8"/>`,
 pesta:c=>`<path d="M72 48L104 2L128 48Z" fill="#3fc4e8"/><path d="M81 35L92 19L122 37L126 44Z" fill="#ffd23f"/><circle cx="104" cy="5" r="8" fill="#ff5a5f"/>`};
const TOPI_K=Object.keys(TOPI);
const MATA={
 bulat:'<circle cx="78" cy="78" r="13" fill="#fff"/><circle cx="122" cy="78" r="13" fill="#fff"/><circle cx="80" cy="79" r="7" fill="#17203a"/><circle cx="120" cy="79" r="7" fill="#17203a"/><circle cx="77" cy="75" r="3" fill="#fff"/><circle cx="117" cy="75" r="3" fill="#fff"/>',
 senang:'<path d="M66 82Q78 64 90 82M110 82Q122 64 134 82" stroke="#7df5e0" stroke-width="7" fill="none" stroke-linecap="round"/>',
 satu:'<circle cx="100" cy="76" r="20" fill="#fff"/><circle cx="100" cy="77" r="11" fill="#17203a"/><circle cx="95" cy="71" r="4" fill="#fff"/>',
 kotak:'<rect x="66" y="66" width="22" height="24" rx="6" fill="#7df5e0"/><rect x="112" y="66" width="22" height="24" rx="6" fill="#7df5e0"/><rect x="74" y="72" width="9" height="12" rx="3" fill="#17203a"/><rect x="117" y="72" width="9" height="12" rx="3" fill="#17203a"/>',
 kedip:'<circle cx="78" cy="78" r="13" fill="#fff"/><circle cx="80" cy="79" r="7" fill="#17203a"/><circle cx="77" cy="75" r="3" fill="#fff"/><path d="M110 80Q122 68 134 80" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>'};
const MULUT={senyum:'<path d="M86 98Q100 110 114 98" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>',tawa:'<path d="M84 96H116Q114 113 100 113Q86 113 84 96Z" fill="#ff7b8a"/><path d="M87 96H113V101H87Z" fill="#fff"/>',kisi:'<rect x="82" y="97" width="36" height="12" rx="6" fill="#fff"/><path d="M92 97V109M100 97V109M108 97V109" stroke="#17203a" stroke-width="3"/>'};
const KAKI={roda:'<rect x="58" y="188" width="84" height="26" rx="13" fill="#33415f"/><circle cx="73" cy="201" r="7" fill="#c8d2e4"/><circle cx="100" cy="201" r="7" fill="#c8d2e4"/><circle cx="127" cy="201" r="7" fill="#c8d2e4"/>',kaki:'<path d="M80 182V204M120 182V204" stroke="#33415f" stroke-width="11"/><path d="M62 214Q62 200 78 200H90V214Z M138 214Q138 200 122 200H110V214Z" fill="#33415f"/>',satu:'<path d="M100 182V194" stroke="#33415f" stroke-width="12"/><circle cx="100" cy="201" r="14" fill="#33415f"/><circle cx="100" cy="201" r="6" fill="#c8d2e4"/>',jet:'<path d="M70 184H92L88 196H74Z M108 184H130L126 196H112Z" fill="#33415f"/><path d="M75 197H87L81 216Z M113 197H125L119 216Z" fill="#ffb52e"/>'};
function robot({c='#2f9df0',k='kotak',b='kotak',t='antena',m='bulat',u='senyum',f='roda',e='',ang=false,sil=false}={}){
  const g=shade(c,-.22),tr=shade(c,.35);
  const lengan=ang?`<path d="M58 142Q30 136 28 108M142 142Q170 136 172 108" stroke="${g}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="28" cy="102" r="11" fill="${TINTA}"/><circle cx="172" cy="102" r="11" fill="${TINTA}"/>`:`<path d="M58 140Q36 146 34 166M142 140Q164 146 166 166" stroke="${g}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="34" cy="171" r="11" fill="${TINTA}"/><circle cx="166" cy="171" r="11" fill="${TINTA}"/>`;
  const isi=`${TOPI[t](c)}${KAKI[f]}${lengan}<path d="M88 112H112V130H88Z" fill="${TINTA}"/><path d="${BADAN[b]}" fill="${c}"/><path d="M58 170H142V174Q142 182 134 182H66Q58 182 58 174Z" fill="${g}" opacity=".55"/>
   ${k==='kapsul'?'':`<rect x="35" y="68" width="14" height="26" rx="6" fill="${g}"/><rect x="151" y="68" width="14" height="26" rx="6" fill="${g}"/>`}<path d="${KEPALA[k]}" fill="${c}"/><path d="M62 52Q74 46 92 46" stroke="${tr}" stroke-width="6" stroke-linecap="round" fill="none"/>
   <rect x="54" y="58" width="92" height="54" rx="20" fill="#17203a"/>${MATA[m]}${MULUT[u]}${e?`<circle cx="100" cy="154" r="20" fill="#fff"/><text x="100" y="164" font-size="27" text-anchor="middle">${e}</text>`:`<rect x="78" y="138" width="44" height="28" rx="8" fill="#fff"/><path d="M100 160C86 151 89 143 95 143Q99 143 100 147Q101 143 105 143C111 143 114 151 100 160Z" fill="#ff5a5f"/>`}`;
  return `<svg viewBox="0 0 200 220" aria-hidden="true"${sil?' class="sil"':''}>${isi}</svg>`}
// ---------- robot dari atas (menghadap ke atas) ----------
const robotAtas=c=>`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="55" rx="40" ry="38" fill="#0b1630" opacity=".2"/>
 <rect x="8" y="26" width="17" height="54" rx="8" fill="${KIRI}"/><rect x="75" y="26" width="17" height="54" rx="8" fill="${KANAN}"/><path d="M8 40H25M8 53H25M8 66H25M75 40H92M75 53H92M75 66H92" stroke="#0b1630" stroke-width="3" opacity=".28"/>
 <path d="M50 1L62 15H38Z" fill="#ffd23f" stroke="${TINTA}" stroke-width="3" stroke-linejoin="round"/>
 <rect x="19" y="16" width="62" height="70" rx="22" fill="${c}"/><path d="M19 62V64Q19 86 41 86H59Q81 86 81 64V62Q76 74 59 74H41Q24 74 19 62Z" fill="${shade(c,-.25)}"/>
 <rect x="25" y="21" width="50" height="27" rx="13" fill="#17203a"/><circle cx="38" cy="34" r="8.5" fill="#fff"/><circle cx="62" cy="34" r="8.5" fill="#fff"/><circle cx="38" cy="31.5" r="4.6" fill="#17203a"/><circle cx="62" cy="31.5" r="4.6" fill="#17203a"/>
 <circle cx="50" cy="61" r="9" fill="#ff5a5f"/><circle cx="47" cy="58" r="3" fill="#fff"/></svg>`;

// ---------- papan labirin ----------
const TEMA=[
 {tn:'#5db85f',tn2:'#4ba552',ub:'#fbeac0',ub2:'#f3dda6',tp:'#c79f5c',lb:'#6b4a24'},
 {tn:'#2f7f8f',tn2:'#27707f',ub:'#d9f1f4',ub2:'#c6e6ec',tp:'#6fa9b8',lb:'#123e4b'},
 {tn:'#e88f55',tn2:'#dc7f45',ub:'#ffe6b8',ub2:'#ffd99c',tp:'#b9672f',lb:'#7d3a1b'},
 {tn:'#8ec7e6',tn2:'#7ab8da',ub:'#ffffff',ub2:'#eaf5fc',tp:'#5f9fc6',lb:'#2a6a96'},
 {tn:'#5cc7b2',tn2:'#4bb6a1',ub:'#fff6e2',ub2:'#fbeccc',tp:'#2f8f7e',lb:'#1d5a50'},
 {tn:'#56627c',tn2:'#4a566f',ub:'#e4e9f0',ub2:'#d3dbe6',tp:'#8390a8',lb:'#1f2942'}];
const HIAS=[
 [`<path d="M14 82C2 70 14 52 26 54C26 36 48 28 58 40C74 32 90 46 84 60C98 66 94 84 82 84Z" fill="#2f8b45"/><path d="M22 72C16 60 28 54 36 58C40 46 54 44 60 52" stroke="#67c56e" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="66" cy="66" r="5" fill="#ff5a5f"/><circle cx="42" cy="72" r="5" fill="#ff5a5f"/>`,`<path d="M50 86V60" stroke="#2f8b45" stroke-width="6"/>${[0,72,144,216,288].map(a=>`<circle cx="50" cy="32" r="12" fill="#fff" transform="rotate(${a} 50 46)"/>`).join('')}<circle cx="50" cy="46" r="10" fill="#ffd23f"/>`],
 [`<path d="M20 86L28 40L42 22L52 46L50 86Z" fill="#ff8fc0"/><path d="M42 22L52 46L50 86H40Z" fill="#e8649f"/><path d="M50 86L58 54L72 40L82 60L78 86Z" fill="#8ff0e4"/><path d="M72 40L82 60L78 86H68Z" fill="#55c9bd"/>`,`<path d="M30 86L36 58L50 46L62 60L66 86Z" fill="#ffe27a"/><path d="M50 46L62 60L66 86H52Z" fill="#edbd3c"/>`],
 [`<path d="M50 88V26" stroke="#2f8f5b" stroke-width="18" stroke-linecap="round"/><path d="M50 64H26V46M50 56H74V36" stroke="#2f8f5b" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M46 78V32" stroke="#6cc98d" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="17" r="6" fill="#ff5f9e"/>`,`<path d="M12 84L22 56L46 44L74 52L90 84Z" fill="#a8562a"/><path d="M46 44L74 52L90 84H56Z" fill="#8b431e"/>`],
 [`<path d="M50 90V76" stroke="#7a5233" stroke-width="10"/><path d="M50 12L74 44H64L82 76H18L36 44H26Z" fill="#2f8f7e"/><path d="M50 12L66 33Q56 40 50 32Q42 40 34 33Z M36 44H64L70 55Q60 62 50 54Q40 62 30 55Z" fill="#fff"/>`,`<circle cx="50" cy="66" r="23" fill="#fff"/><circle cx="50" cy="34" r="16" fill="#fff"/><path d="M50 34L66 38L50 40Z" fill="#ff8a1f"/><circle cx="44" cy="30" r="3" fill="#22304f"/><circle cx="55" cy="30" r="3" fill="#22304f"/><path d="M34 47H66V54H34Z" fill="#ff5a5f"/>`],
 [`<path d="M14 82A36 36 0 0 1 86 82" fill="none" stroke="#ff5a5f" stroke-width="10"/><path d="M24 82A26 26 0 0 1 76 82" fill="none" stroke="#ffd23f" stroke-width="10"/><path d="M34 82A16 16 0 0 1 66 82" fill="none" stroke="#3f8df0" stroke-width="10"/><path d="M4 88Q4 74 18 76Q28 72 32 88Z M68 88Q70 74 82 76Q96 74 96 88Z" fill="#fff"/>`,`<path d="M42 86Q46 66 42 54H60Q56 66 60 86Z" fill="#fff3da"/><path d="M12 58C12 30 32 18 50 18C70 18 88 30 88 58Z" fill="#ff7a5c"/><circle cx="36" cy="40" r="7" fill="#fff"/><circle cx="62" cy="34" r="6" fill="#fff"/><circle cx="68" cy="50" r="5" fill="#fff"/>`],
 [`<g fill="#ffb52e">${[0,45,90,135].map(a=>`<rect x="42" y="14" width="16" height="72" rx="4" transform="rotate(${a} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="27"/></g><circle cx="50" cy="50" r="11" fill="#56627c"/>`,`<rect x="20" y="30" width="60" height="56" rx="8" fill="#8fa0bd"/><rect x="28" y="38" width="44" height="20" rx="5" fill="#17203a"/><circle cx="38" cy="48" r="5" fill="#5be08a"/><circle cx="52" cy="48" r="5" fill="#ffd23f"/><path d="M28 68H72M28 77H72" stroke="#5f6f8d" stroke-width="5"/>`]];
const KRISTAL='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 14L76 42L50 88L24 42Z" fill="#19c7b8"/><path d="M50 14L76 42H50Z" fill="#7ff5e4"/><path d="M50 14L24 42H50Z" fill="#b8fff4"/><path d="M50 42H76L50 88Z" fill="#0f9d95"/><path d="M50 14L76 42L50 88L24 42Z" fill="none" stroke="#0b6b69" stroke-width="4" stroke-linejoin="round"/></svg>';
const BENDERA='<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="42" cy="84" rx="24" ry="8" fill="#0b1630" opacity=".2"/><path d="M38 84V12" stroke="#22304f" stroke-width="7" stroke-linecap="round"/><path d="M41 15Q58 6 70 15T94 15V49Q82 58 70 49T41 49Z" fill="#ff4d57"/><path d="M62 21L66 29L75 30L68 36L70 45L62 40L54 45L56 36L49 30L58 29Z" fill="#fff"/></svg>';
const acak2=(x,y)=>{const n=Math.sin(x*127.1+y*311.7+4.7)*43758.5453;return n-Math.floor(n)};
function papan(P,tm){const T=TEMA[tm],w=P.w*100,h=P.h*100;let a='',b='';
  for(let y=0;y<P.h;y++)for(let x=0;x<P.w;x++){const c=P.g[y][x],X=x*100,Y=y*100;
    if(c==='#'){const r=acak2(x+tm*9,y);if(r<.66)b+=`<g transform="translate(${X+12} ${Y+8}) scale(.76)">${HIAS[tm][r<.42?0:1]}</g>`;else a+=`<path d="M${X+34} ${Y+56}q8 -10 16 0q8 -10 16 0" stroke="${T.tn2}" stroke-width="6" fill="none" stroke-linecap="round"/>`;continue}
    if(c==='o'){a+=`<ellipse cx="${X+50}" cy="${Y+52}" rx="45" ry="41" fill="${T.tp}"/><ellipse cx="${X+50}" cy="${Y+57}" rx="37" ry="32" fill="${T.lb}"/><path d="M${X+20} ${Y+46}Q${X+50} ${Y+14} ${X+80} ${Y+46}Q${X+50} ${Y+28} ${X+20} ${Y+46}Z" fill="#0b1630" opacity=".3"/>`;continue}
    a+=`<rect x="${X+2}" y="${Y+10}" width="96" height="94" rx="15" fill="${T.tp}"/><rect x="${X+2}" y="${Y+2}" width="96" height="92" rx="15" fill="${(x+y)%2?T.ub:T.ub2}"/>`;
    if(c==='b'||c==='p')a+=`<rect x="${X+9}" y="${Y+8}" width="82" height="79" rx="11" fill="${c==='b'?'#3f9bff':'#ff6fae'}"/>${c==='b'?`<path d="M${X+22} ${Y+22}q7 -8 14 0t14 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`:`<circle cx="${X+26}" cy="${Y+24}" r="6" fill="#fff" opacity=".85"/><circle cx="${X+42}" cy="${Y+20}" r="4" fill="#fff" opacity=".85"/>`}`}
  return `<svg class="ubin" viewBox="0 0 ${w} ${h+6}" aria-hidden="true">${a}${b}</svg>`}

// ---------- ikon perintah ----------
const P_=(d,x='')=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
const IKON={M:P_('M50 84V20M24 45L50 18L76 45'),L:P_('M72 84V56Q72 38 54 38H22M42 16L20 38L42 60'),R:P_('M28 84V56Q28 38 46 38H78M58 16L80 38L58 60'),
 J:P_('M18 72Q28 20 56 24Q78 28 80 62M62 50L80 68L95 46')+'<ellipse cx="48" cy="80" rx="17" ry="8" fill="#fff" opacity=".55"/>',
 F:'<path d="M50 10L61 37L90 39L68 58L75 87L50 71L25 87L32 58L10 39L39 37Z" fill="#fff"/>',
 N:P_('M80 50A30 30 0 1 1 68 26M70 8V29H49'),U:P_('M74 62A28 28 0 1 1 58 27M58 10V29H40')+'<path d="M72 52V8L96 19L72 31Z" fill="#fff"/>',
 b:'<rect x="16" y="16" width="68" height="68" rx="14" fill="#3f9bff" stroke="#fff" stroke-width="8"/>',p:'<rect x="16" y="16" width="68" height="68" rx="14" fill="#ff6fae" stroke="#fff" stroke-width="8"/>',
 w:'<path d="M14 20H86V80H14Z" fill="#fff"/><path d="M14 40H86M14 60H86M50 20V40M32 40V60M68 40V60M50 60V80" stroke="#7a2f4a" stroke-width="6"/>'};
const ikon=k=>`<svg viewBox="0 0 100 100" aria-hidden="true">${IKON[k]}</svg>`;

// ---------- planet dan pemandangan ----------
let UP=0;
function planet(i,kunci){const T=TEMA[i],c=T.tn,id='pl'+(++UP),h=(x,y,s,j)=>`<g transform="translate(${x} ${y}) scale(${s})">${HIAS[i][j]}</g>`;
  return `<svg viewBox="0 0 240 230" aria-hidden="true"${kunci?' class="kunci"':''}><defs><clipPath id="${id}"><circle cx="120" cy="132" r="80"/></clipPath></defs>
  ${i===2||i===5?`<path d="M22 150C-8 176 60 190 130 166C206 142 250 104 214 96" fill="none" stroke="${i===2?'#ffd79a':'#9fb2d2'}" stroke-width="11" stroke-linecap="round"/>`:''}
  <circle cx="120" cy="132" r="80" fill="${c}"/><g clip-path="url(#${id})"><path d="M30 120Q70 96 112 118T214 108V60H30Z" fill="${shade(c,.22)}"/><path d="M36 176Q90 148 130 172T216 160V230H30Z" fill="${shade(c,-.16)}"/><path d="M150 40C190 90 180 180 120 220H220V40Z" fill="#0b1630" opacity=".13"/><circle cx="84" cy="146" r="11" fill="${shade(c,-.16)}"/><circle cx="152" cy="138" r="8" fill="${shade(c,.22)}"/></g>
  ${i===2||i===5?`<path d="M22 150C-8 176 60 190 130 166C180 150 220 126 226 108" fill="none" stroke="${i===2?'#ffe9c4':'#cdd9ec'}" stroke-width="11" stroke-linecap="round"/>`:''}
  ${h(80,2,.76,0)}${h(34,30,.5,1)}${h(148,22,.54,1)}</svg>`}
const LANGIT=['#9fe0f5','#1b4a63','#ffcf9a','#cdeafa','#ffe3ef','#27324f'];
function pemandangan(i){const T=TEMA[i],h=(x,y,s,j)=>`<g transform="translate(${x} ${y}) scale(${s})">${HIAS[i][j]}</g>`,gelap=i===1||i===5;
  return `<svg class="latar" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 0H1000V640H0Z" fill="${LANGIT[i]}"/>${gelap?[...Array(26)].map((_,n)=>`<circle cx="${acak2(n,1)*1000}" cy="${acak2(n,2)*230}" r="${2+acak2(n,3)*3}" fill="#fff" opacity=".8"/>`).join(''):`<circle cx="850" cy="96" r="52" fill="${i===2?'#ff8a5c':'#fff3b8'}"/>`}
  <path d="M0 270Q180 170 380 250T760 220T1000 250V640H0Z" fill="${shade(T.tn,gelap?-.3:.35)}"/>${h(60,160,1.1,0)}${h(420,160,1,1)}${h(690,130,1.05,0)}
  <path d="M0 330Q260 270 520 325T1000 305V640H0Z" fill="${T.tn}"/><path d="M0 500Q300 440 600 500T1000 480V640H0Z" fill="${T.tn2}"/>${h(400,285,.9,1)}${h(215,500,1.1,1)}${h(480,520,1,0)}${h(870,520,1.2,0)}</svg>`}
