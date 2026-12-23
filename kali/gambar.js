// Semua gambar (monster, pahlawan, pulau, latar) dibuat sendiri sebagai SVG.
let UID=0;
function shade(hex,k){const n=parseInt(hex.slice(1),16),t=k<0?0:255,p=Math.abs(k);
  return '#'+[n>>16,n>>8&255,n&255].map(c=>Math.round(c+(t-c)*p).toString(16).padStart(2,'0')).join('')}

// ---------- monster ----------
const BODY={
  gumpal:'M100 42C146 42 168 84 171 126C174 166 148 178 100 178C52 178 26 166 29 126C32 84 54 42 100 42Z',
  telur:'M100 30C140 30 162 88 162 124C162 160 136 178 100 178C64 178 38 160 38 124C38 88 60 30 100 30Z',
  kotak:'M58 48H142C160 48 168 58 168 76V150C168 170 158 178 142 178H58C42 178 32 170 32 150V76C32 58 40 48 58 48Z',
  hantu:'M100 36C142 36 164 70 164 112V168C164 180 150 180 143 170C136 160 126 160 121 170C115 181 86 181 79 170C74 160 64 160 57 170C50 180 36 180 36 168V112C36 70 58 36 100 36Z',
  tetes:'M100 22C108 48 166 86 166 130C166 162 138 178 100 178C62 178 34 162 34 130C34 86 92 48 100 22Z',
  awan:'M58 172C32 172 18 154 22 134C10 112 28 88 50 90C54 58 88 42 112 56C140 44 164 66 160 92C184 98 190 126 174 142C176 162 160 174 142 172Z',
  duri:'M100 30L118 54L146 42L148 72L176 82L162 108L180 134L154 146L150 174L122 166L100 182L78 166L50 174L46 146L20 134L38 108L24 82L52 72L54 42L82 54Z'
};
const TOP={
  tanduk:c=>`<path d="M58 66C40 52 38 30 46 18C52 36 66 42 78 48Z M142 66C160 52 162 30 154 18C148 36 134 42 122 48Z" fill="#fff3d6"/><path d="M46 18C52 36 66 42 78 48L70 54C54 48 44 36 46 18Z" fill="#e2c994"/>`,
  telinga:c=>`<path d="M44 80C28 44 36 18 50 16C68 22 80 40 82 58Z M156 80C172 44 164 18 150 16C132 22 120 40 118 58Z" fill="${c}"/><path d="M50 66C42 44 46 32 52 30C62 36 68 46 70 56Z M150 66C158 44 154 32 148 30C138 36 132 46 130 56Z" fill="${shade(c,.55)}"/>`,
  antena:c=>`<path d="M78 56C74 36 66 26 56 20M122 56C126 36 134 26 144 20" stroke="${shade(c,-.35)}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="55" cy="18" r="10" fill="#ffd23f"/><circle cx="145" cy="18" r="10" fill="#ffd23f"/>`,
  daun:c=>`<path d="M100 50C98 34 98 26 100 18" stroke="#3c7a2c" stroke-width="6" stroke-linecap="round"/><path d="M100 24C76 26 62 14 58 2C80 -2 98 6 100 24Z" fill="#7ed348"/><path d="M100 24C124 28 140 18 146 6C122 0 104 8 100 24Z" fill="#54ab35"/>`,
  api:c=>`<path d="M100 2C108 18 132 26 128 58H72C68 40 82 36 80 18C90 22 94 14 100 2Z" fill="#ff7a1a"/><path d="M101 24C106 36 118 40 114 60H86C84 48 96 42 101 24Z" fill="#ffd23f"/>`,
  sirip:c=>`<path d="M66 60C70 26 100 14 128 16C116 28 126 44 134 60Z" fill="${shade(c,-.22)}"/><path d="M88 54C92 38 102 30 112 26M108 54C108 44 114 38 118 34" stroke="${shade(c,.3)}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  rambut:c=>`<path d="M52 70C40 40 62 34 68 46C66 18 94 14 96 38C104 10 134 18 130 44C146 32 162 46 148 70Z" fill="${shade(c,-.4)}"/>`,
  kristal:c=>`<path d="M70 62L58 26L74 10L88 32L86 58Z" fill="#9ff3ff"/><path d="M88 58L92 16L106 0L118 18L114 58Z" fill="#d8fbff"/><path d="M114 60L122 30L138 20L146 40L132 66Z" fill="#76d9f2"/>`,
  permen:c=>`<path d="M100 60V34" stroke="#fff" stroke-width="7"/><circle cx="100" cy="22" r="21" fill="#ff5f9e"/><path d="M100 22m-13 0a13 13 0 1 1 13 13a8 8 0 1 1 8-8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  bintang:c=>`<path d="M100 -2L108 17L129 19L113 33L118 54L100 43L82 54L87 33L71 19L92 17Z" fill="#ffd23f"/><path d="M100 -2L108 17L129 19L113 33L118 54L100 43Z" fill="#f5b21c"/>`,
  mahkota:c=>`<path d="M58 58L50 14L78 34L100 4L122 34L150 14L142 58Z" fill="#ffd23f"/><path d="M100 4L122 34L150 14L142 58H100Z" fill="#f3b01a"/><circle cx="100" cy="42" r="8" fill="#ff4f6d"/><circle cx="74" cy="46" r="5" fill="#3fb8ff"/><circle cx="126" cy="46" r="5" fill="#3fb8ff"/>`
};
function eyes(k,happy){
  if(happy){const e=x=>`<path d="M${x-13} 104Q${x} 86 ${x+13} 104" stroke="#25203b" stroke-width="7" fill="none" stroke-linecap="round"/>`;return k===1?e(100):k===3?e(66)+e(100)+e(134):e(74)+e(126)}
  const e=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x-r*.18}" cy="${y+r*.12}" r="${r*.56}" fill="#25203b"/><circle cx="${x-r*.38}" cy="${y-r*.16}" r="${r*.2}" fill="#fff"/>`;
  if(k===1)return e(100,96,29);
  if(k===3)return e(62,102,15)+e(100,88,18)+e(138,102,15);
  if(k===4)return e(74,98,20)+e(126,98,20)+`<path d="M52 80L92 90M148 80L108 90" stroke="#25203b" stroke-width="8" stroke-linecap="round"/>`;
  return e(74,98,20)+e(126,98,20)}
const MOUTH={
  senyum:'<path d="M76 130Q100 152 124 130" stroke="#25203b" stroke-width="6" fill="none" stroke-linecap="round"/>',
  tawa:'<path d="M70 128H130C130 158 70 158 70 128Z" fill="#5b1734"/><path d="M84 147C92 138 108 138 116 147C108 153 92 153 84 147Z" fill="#ff6f8d"/><path d="M80 128H120V135H80Z" fill="#fff"/>',
  taring:'<path d="M72 130H128C124 150 76 150 72 130Z" fill="#5b1734"/><path d="M80 130L86 143L92 130Z M108 130L114 143L120 130Z" fill="#fff"/>',
  oh:'<ellipse cx="100" cy="137" rx="12" ry="14" fill="#5b1734"/><ellipse cx="100" cy="144" rx="7" ry="5" fill="#ff6f8d"/>',
  lidah:'<path d="M76 130Q100 150 124 130" stroke="#25203b" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M100 140C100 164 122 160 118 136Z" fill="#ff6f8d"/>'
};
function monster(m,{happy=false,sil=false}={}){
  const [,body,c,top,eye,mouth,pat]=m,id='m'+(++UID),d=BODY[body],dk=shade(c,-.24);
  if(sil)return `<svg viewBox="0 -8 200 208" aria-hidden="true"><g fill="#2b2f4a" opacity=".8"><path d="${d}"/><g style="filter:brightness(0)">${TOP[top](c)}</g></g></svg>`;
  const P={titik:`<g fill="${shade(c,.32)}"><circle cx="52" cy="78" r="9"/><circle cx="148" cy="72" r="7"/><circle cx="154" cy="140" r="10"/><circle cx="46" cy="148" r="8"/><circle cx="100" cy="60" r="6"/></g>`,
    garis:`<g stroke="${dk}" stroke-width="9" stroke-linecap="round" opacity=".6"><path d="M20 92L44 96M18 122L40 122M180 92L156 96M182 122L160 122M88 40V54M112 40V54"/></g>`,
    perut:`<ellipse cx="100" cy="164" rx="48" ry="42" fill="${shade(c,.45)}"/>`,polos:''}[pat];
  return `<svg viewBox="0 -8 200 208" aria-hidden="true"><clipPath id="${id}"><path d="${d}"/></clipPath>
  <ellipse cx="72" cy="184" rx="22" ry="11" fill="${dk}"/><ellipse cx="128" cy="184" rx="22" ry="11" fill="${dk}"/>
  <path d="M36 126C14 ${happy?100:140} 12 ${happy?82:154} 16 ${happy?74:160}M164 126C186 ${happy?100:140} 188 ${happy?82:154} 184 ${happy?74:160}" stroke="${dk}" stroke-width="15" stroke-linecap="round" fill="none"/>
  ${TOP[top](c)}<path d="${d}" fill="${c}"/>
  <g clip-path="url(#${id})"><path d="M200 0V200H20C120 190 156 120 140 20Z" fill="${dk}" opacity=".42"/>${P}<ellipse cx="62" cy="64" rx="20" ry="11" transform="rotate(-38 62 64)" fill="#fff" opacity=".4"/></g>
  <circle cx="50" cy="126" r="9" fill="#ff6f8d" opacity=".45"/><circle cx="150" cy="126" r="9" fill="#ff6f8d" opacity=".45"/>
  ${eyes(eye,happy)}${happy?MOUTH.tawa:MOUTH[mouth]}</svg>`}

// ---------- pahlawan ----------
const HEROES=[['Poni','poni'],['Kuncir','kuncir'],['Hijab','hijab'],['Topi','topi']];
const CAPES=['#e8383d','#2b6fe0','#8a3fd1','#0f9d74','#f0861a','#e64a96'];
function hero(kind,cape){
  const hair='#3a2418',dk=shade(cape,-.28);
  const back={kuncir:`<path d="M44 58C14 52 8 84 22 100C30 92 34 80 48 76Z M116 58C146 52 152 84 138 100C130 92 126 80 112 76Z" fill="${hair}"/>`,hijab:`<path d="M80 14C38 14 32 62 36 104C52 124 108 124 124 104C128 62 122 14 80 14Z" fill="${dk}"/>`}[kind]||'';
  const front={poni:`<path d="M40 66C34 24 62 12 84 14C112 12 126 34 120 66C112 54 108 46 104 40C92 52 60 52 50 46C46 52 44 58 40 66Z" fill="${hair}"/>`,
    kuncir:`<path d="M40 66C34 24 58 14 80 14C102 14 126 24 120 66C112 48 98 42 80 28C64 44 48 48 40 66Z" fill="${hair}"/><circle cx="42" cy="60" r="7" fill="${cape}"/><circle cx="118" cy="60" r="7" fill="${cape}"/>`,
    hijab:`<path fill-rule="evenodd" d="M80 14C44 14 36 50 38 78C40 104 58 118 80 118C102 118 120 104 122 78C124 50 116 14 80 14ZM80 36C102 36 110 52 110 70C110 92 98 104 80 104C62 104 50 92 50 70C50 52 58 36 80 36Z" fill="${cape}"/>`,
    topi:`<path d="M40 60C38 50 42 44 46 42H114C118 44 122 50 120 60C108 52 52 52 40 60Z" fill="${hair}"/><path d="M42 46C40 16 62 6 80 6C100 6 120 16 118 46Z" fill="${cape}"/><path d="M34 46C60 34 112 34 134 50C130 58 60 48 34 46Z" fill="${dk}"/>`}[kind];
  return `<svg viewBox="0 0 200 220" aria-hidden="true">
  <path d="M58 112C30 140 18 176 14 204C44 214 100 212 124 200L104 112Z" fill="${cape}"/><path d="M58 112C46 146 44 180 48 210C30 210 20 206 14 204C18 176 30 140 58 112Z" fill="${dk}"/>
  <path d="M62 184H78V208H56C54 200 58 198 62 196Z M84 184H100V196C106 198 108 202 106 208H84Z" fill="#5a3a22"/>
  <path d="M56 118C64 110 98 110 106 118L112 188H50Z" fill="#fff4dc"/><path d="M50 164H112L113 176H49Z" fill="#7a4a24"/><rect x="74" y="162" width="15" height="16" rx="3" fill="#ffd23f"/>
  ${back}<path d="M80 26C108 26 118 48 118 72C118 98 102 110 80 110C58 110 42 98 42 72C42 48 52 26 80 26Z" fill="#f2bd8e"/>${front}
  <ellipse cx="66" cy="74" rx="6" ry="8" fill="#2b1d1a"/><ellipse cx="98" cy="74" rx="6" ry="8" fill="#2b1d1a"/><circle cx="68" cy="71" r="2.2" fill="#fff"/><circle cx="100" cy="71" r="2.2" fill="#fff"/>
  <circle cx="57" cy="87" r="6" fill="#ff7d6b" opacity=".45"/><circle cx="106" cy="87" r="6" fill="#ff7d6b" opacity=".45"/><path d="M72 88Q82 99 93 88" stroke="#8a2f2a" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M104 126C120 134 130 134 142 124" stroke="#fff4dc" stroke-width="15" stroke-linecap="round" fill="none"/><path d="M142 146L160 84" stroke="#7a4a24" stroke-width="7" stroke-linecap="round"/><circle cx="146" cy="124" r="9" fill="#f2bd8e"/>
  <path d="M163 48L170 65L188 67L174 79L179 97L163 87L147 97L152 79L138 67L156 65Z" fill="#ffd23f"/><path d="M163 48L170 65L188 67L174 79L179 97L163 87Z" fill="#f5b21c"/></svg>`}

// ---------- latar tiap pulau ----------
const tree=(x,y,s,c='#2f9a4c')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0L-6 -70H6L9 0Z" fill="#7a4a24"/><circle cx="0" cy="-104" r="48" fill="${c}"/><circle cx="-32" cy="-80" r="30" fill="${c}"/><circle cx="32" cy="-80" r="30" fill="${shade(c,-.18)}"/><path d="M8 -150A48 48 0 0 1 8 -58C36 -70 36 -130 8 -150Z" fill="${shade(c,-.18)}"/></g>`;
const palm=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-8 0C-4 -50 4 -90 22 -128L32 -124C18 -86 12 -48 12 0Z" fill="#a8713c"/><g fill="#2fa65a"><path d="M28 -126C0 -160 -40 -150 -56 -120C-30 -132 0 -130 28 -126Z"/><path d="M28 -126C60 -162 96 -146 108 -114C84 -130 54 -130 28 -126Z"/></g><g fill="#1f8246"><path d="M28 -126C-4 -128 -30 -104 -32 -78C-14 -100 8 -114 28 -126Z"/><path d="M28 -126C58 -124 80 -104 80 -74C64 -100 46 -114 28 -126Z"/></g><circle cx="22" cy="-118" r="8" fill="#7a4a24"/><circle cx="36" cy="-116" r="8" fill="#623a1b"/></g>`;
const gem=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 0L-36 -70L-16 -100L0 -66L0 0Z" fill="${shade(c,.2)}"/><path d="M-8 0L-6 -120L14 -156L34 -118L30 0Z" fill="${c}"/><path d="M14 -156L34 -118L30 0H12Z" fill="${shade(c,-.25)}"/><path d="M26 0L38 -60L56 -80L64 -54L52 0Z" fill="${shade(c,.35)}"/></g>`;
const cloud=(x,y,s,c='#fff',o=1)=>`<path transform="translate(${x} ${y}) scale(${s})" opacity="${o}" d="M-80 20C-104 20 -108 -12 -80 -16C-78 -48 -34 -56 -20 -32C0 -56 46 -44 44 -14C76 -20 92 18 62 20Z" fill="${c}"/>`;
const lolly=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-100" stroke="#fff" stroke-width="10"/><circle cx="0" cy="-126" r="42" fill="${c}"/><path d="M0 -126m-27 0a27 27 0 1 1 27 27a18 18 0 1 1 18 -18a9 9 0 1 1 -9 -9" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`;
const castle=(x,y,s,c,r)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0V-90H70V0Z" fill="${c}"/><path d="M0 -90H70V0H0Z" fill="${shade(c,-.14)}"/><path d="M-92 0V-130H-50V0Z M50 0V-130H92V0Z" fill="${shade(c,.12)}"/><path d="M-22 -90V-170H22V-90Z" fill="${shade(c,.12)}"/><path d="M-100 -130L-71 -186L-42 -130Z M42 -130L71 -186L100 -130Z M-32 -170L0 -236L32 -170Z" fill="${r}"/><path d="M-18 0V-34A18 18 0 0 1 18 -34V0Z" fill="${shade(c,-.5)}"/><g fill="#ffe27a"><rect x="-78" y="-104" width="14" height="22" rx="7"/><rect x="64" y="-104" width="14" height="22" rx="7"/><rect x="-7" y="-146" width="14" height="22" rx="7"/></g></g>`;
const volc=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-190 0C-110 -40 -70 -150 -46 -210H46C70 -150 110 -40 190 0Z" fill="#7d3342"/><path d="M10 -210H46C70 -150 110 -40 190 0H70C50 -60 20 -120 10 -210Z" fill="#5c2338"/><path d="M-46 -210H46C40 -190 34 -176 36 -150C22 -160 18 -140 14 -110C4 -130 -2 -166 -12 -170C-22 -168 -24 -140 -34 -136C-34 -160 -42 -190 -46 -210Z" fill="#ff8a1f"/><ellipse cx="0" cy="-210" rx="46" ry="9" fill="#ffd23f"/></g>`;
const SKY=[['#8fdcf7','#e2f8d8'],['#4fc3f2','#d6f6fb'],['#2b1b5c','#7440a8'],['#5a1f4a','#ff8a4a'],['#6bb0ff','#ffe1ee'],['#ff9ac6','#ffe9c9'],['#141a52','#5b3fa8']];
const GROUND=[['#5dbb46','#48a23a'],['#fbe0a0','#efc874'],['#5a3a94','#472c7c'],['#8a3a3a','#6d2a33'],['#ffffff','#dfeaff'],['#ff86b7','#f0669f'],['#7a63d6','#5f49b8']];
function motif(i,n){ // n: 0 jauh, 1 dekat
  if(i===0)return n?tree(60,520,1.5,'#2f9a4c')+tree(945,520,1.6,'#2a8f55')+tree(500,440,.8,'#3fae58'):`<path d="M0 400C120 300 240 300 360 380C480 280 660 280 760 370C860 310 940 320 1000 360V600H0Z" fill="#9ad98a"/>`+[90,210,330,640,770,880].map((x,j)=>tree(x,430,.55+.1*(j%3),'#6cc26a')).join('');
  if(i===1)return n?palm(70,520,1.5)+palm(900,515,1.35):`<path d="M0 330H1000V600H0Z" fill="#25a5d8"/><path d="M0 330H1000V352H0Z" fill="#8be0f3"/><path d="M620 334L650 250L700 228L760 262L800 334Z" fill="#5cb58a"/><path d="M700 228L760 262L800 334H720Z" fill="#3f9674"/><path d="M80 380h90M260 410h130M520 384h80M780 400h110" stroke="#c8f3fb" stroke-width="6" stroke-linecap="round"/>`+cloud(230,130,1)+cloud(800,90,.8);
  if(i===2)return n?gem(80,520,1.5,'#38c8e8')+gem(900,520,1.6,'#e35fd0')+gem(520,440,.6,'#7ce0a8'):`<path d="M0 0H1000V90L950 170L900 80L830 210L770 70L690 130L610 50L520 160L450 60L360 120L290 50L210 200L150 80L70 160L0 90Z" fill="#1e1246"/><path d="M0 440C140 330 260 390 380 400C520 320 640 400 760 380C860 330 940 380 1000 350V600H0Z" fill="#452a80"/>`+gem(270,430,.7,'#5b6fe0')+gem(730,410,.8,'#8f4fd6');
  if(i===3)return n?`<path d="M0 520L40 420L90 440L130 520Z M1000 520L950 400L900 430L850 520Z" fill="#4d1e30"/><path d="M160 600C200 560 320 575 330 545C350 530 420 535 440 552C420 580 360 580 380 600Z" fill="#ff8a1f"/>`:volc(560,470,1.35)+`<path d="M0 470C160 390 300 420 420 450C600 420 800 410 1000 440V600H0Z" fill="#6b2a3c"/>`+cloud(560,120,1.2,'#8b4458',.8)+cloud(660,70,1,'#a35a60',.6);
  if(i===4)return n?cloud(80,520,1.6,'#fff')+cloud(920,520,1.7,'#fff'):cloud(200,150,1.2,'#fff',.8)+cloud(820,120,1,'#fff',.8)+castle(500,430,1.1,'#ffd9b0','#ff7f8f')+cloud(400,430,1.8,'#eef4ff')+cloud(620,440,1.7,'#e2ecff');
  if(i===5)return n?lolly(80,520,1.5,'#8a5cf0')+lolly(925,520,1.6,'#22b8a8'):`<path d="M0 420C120 300 240 320 340 400C480 270 640 290 760 390C860 320 950 330 1000 370V600H0Z" fill="#ffc2dc"/>`+lolly(250,400,.7,'#ff6f61')+lolly(720,390,.75,'#ffb21f')+cloud(500,120,1.2,'#fff',.85)+cloud(150,90,.8,'#fff',.7);
  return n?gem(60,520,1.2,'#ffd23f')+gem(930,520,1.3,'#ff7fc0'):[...Array(44)].map((_,j)=>`<circle cx="${(j*397)%1000}" cy="${(j*151)%340}" r="${1.5+j%3}" fill="#fff" opacity="${.5+j%3*.2}"/>`).join('')+`<circle cx="830" cy="120" r="58" fill="#ffe9a8"/><circle cx="856" cy="106" r="50" fill="#252766"/>`+castle(500,440,1.35,'#b9a4ff','#ffb21f')+`<path d="M0 450C200 390 380 430 520 430C700 400 860 420 1000 400V600H0Z" fill="#493a9c"/>`}
function scene(i){const id='s'+(++UID),[a,b]=SKY[i],[g,h]=GROUND[i];
  return `<svg class="scene" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><rect width="1000" height="600" fill="url(#${id})"/>${motif(i,0)}<path d="M0 480C200 440 340 462 520 456C720 444 860 470 1000 452V600H0Z" fill="${g}"/>${motif(i,1)}<path d="M0 560C240 536 500 566 720 548C860 540 940 552 1000 546V600H0Z" fill="${h}"/></svg>`}
function island(i){const [g,h]=GROUND[i];
  const m=[tree(70,96,.42)+tree(152,100,.46,'#2a8f55')+tree(110,88,.56),palm(66,98,.5)+palm(146,98,.42),gem(70,98,.45,'#38c8e8')+gem(116,96,.6,'#e35fd0'),volc(110,100,.38),castle(110,98,.4,'#ffd9b0','#ff7f8f')+cloud(56,96,.4)+cloud(168,98,.42),lolly(66,98,.46,'#8a5cf0')+lolly(112,94,.6,'#ff5f9e')+lolly(158,100,.42,'#22b8a8'),castle(110,98,.44,'#b9a4ff','#ffb21f')][i];
  const top=i===4?'#fff':g;
  return `<svg viewBox="0 -12 220 170" aria-hidden="true"><ellipse cx="110" cy="126" rx="108" ry="27" fill="#8fe6f5" opacity=".55"/><path d="M14 108C16 138 60 146 110 146C160 146 204 138 206 108Z" fill="${i===4?'#c9dcff':shade(h,-.25)}"/><path d="M110 146C160 146 204 138 206 108H130Z" fill="#000" opacity=".12"/><ellipse cx="110" cy="106" rx="97" ry="25" fill="${top}"/><path d="M110 131C164 131 207 120 207 106C207 98 190 90 170 86C186 104 160 122 110 131Z" fill="${h}"/>${m}</svg>`}
