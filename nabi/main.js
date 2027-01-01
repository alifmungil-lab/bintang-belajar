const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-nabi-v1',N=KISAH.length;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const kocok=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const bibit=s=>{let n=7;for(const c of s)n=(n*31+c.charCodeAt(0))>>>0;return n};
let S={sinar:0,ks:{},hl:{},st:[],hist:{},har:null,kata:{},kem:{},ur:{},oto:false,baru:true};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
let GEN=0,layar=()=>{};
const nanti=(f,ms)=>{const g=GEN;return setTimeout(()=>{if(g===GEN)f()},ms)};
const diam=()=>{if('speechSynthesis' in window)speechSynthesis.cancel()};
function pindah(f){GEN++;tutup();document.querySelectorAll('.conf').forEach(c=>c.remove());diam();layar=f;f()}
let tT;function toast(m,ms=2800){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),ms)}
function confetti(){for(let i=0;i<22;i++){const s=document.createElement('div');s.className='conf';s.textContent=pick(['⭐','✨','🌟','🌙']);s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3300)}}
function modal(h,k=''){$('#modal').innerHTML=`<div class="win ${k}" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false;$('#modal').scrollTop=0}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const bint=(n,k=3)=>'<b>'+'★'.repeat(n)+'</b>'+'★'.repeat(k-n);
const gelar=i=>KISAH[i].akhir?'saw.':'a.s.',nama=i=>'Nabi '+KISAH[i].n;
const pic=i=>ikon(KISAH[i].ik);

// {kata|arti} menjadi kata yang bisa diketuk
const KATA={};KISAH.forEach(k=>k.h.forEach(h=>h[1].replace(/\{([^|}]+)\|([^}]+)\}/g,(_,a,b)=>{KATA[a]=b})));
const olah=s=>s.replace(/\{([^|}]+)\|[^}]+\}/g,(_,k)=>`<span class="kt" role="button" tabindex="0" data-k="${k}">${k}</span>`);
const polos=s=>s.replace(/\{([^|}]+)\|[^}]+\}/g,'$1');
document.addEventListener('click',e=>{const k=e.target.closest('.kt');if(!k)return;e.stopPropagation();const n=k.dataset.k;toast(`${n}: ${KATA[n]}`,4500);sfx('kertas');S.kata[n]=1;catat('kata');save()},true);
// "11:37-38 B3364" menjadi "QS Hud ayat 37–38, HR Bukhari 3364"
const rujuk=r=>r.split(' ').map(x=>{const h=x.match(/^([BMN])(\d+)$/);if(h)return h[1]==='N'?`Nama Nabi Musa disebut ${h[2]} kali di dalam Al-Qur’an`:`${HADIS[h[1]]} ${h[2]}`;const [s,v]=x.split(':');return `QS ${SURAH[s]} (${s}): ${v.replace('-','–')}`}).join(', ');

// ---------- kemajuan ----------
const bt=i=>S.ks[i]||0,selesaiN=()=>Object.keys(S.ks).length,berikut=()=>{const i=KISAH.findIndex((_,i)=>!bt(i));return i<0?N-1:i};
const pangkat=(n=selesaiN())=>[...PANGKAT].reverse().find(p=>n>=p[0])[1];
const stat=()=>S.hist[hari()]=S.hist[hari()]||{kisah:0,hal:0,main:0};
const JENIS={p:'Pilihan ganda',b:'Benar atau salah',u:'Mengurutkan cerita',s:'Sikap sehari-hari',siapa:'Nabi Siapa?',jodoh:'Jodohkan',urut:'Urutan Nabi'};
function nilai(k,ok){const a=S.kem[k]=S.kem[k]||[0,0];a[1]++;if(ok)a[0]++}
function misi(){const d=hari();if(!S.har||S.har.d!==d||S.har.ids.some(x=>!x)){const n=bibit(d);S.har={d,ids:['kisah',['siapa','jodoh','urut','campur'][n%4],['halaman','kata','tiga'][(n>>>4)%3]],p:{},ok:{},peti:false};save()}return S.har}
function catat(id,n=1){const h=misi();if(!h.ids.includes(id))return;const m=MISI.find(x=>x.id===id),old=h.p[id]||0;h.p[id]=Math.min(m.n,old+n);if(old<m.n&&h.p[id]>=m.n)setTimeout(()=>toast('Misi selesai! '+m.t),id==='kata'?4600:300)}
const siapAmbil=()=>{const h=misi();return h.ids.filter(id=>!h.ok[id]&&(h.p[id]||0)>=MISI.find(m=>m.id===id).n).length+(h.ids.every(id=>h.ok[id])&&!h.peti?1:0)};
const bisaStiker=()=>S.sinar>=HARGA&&S.st.length<STIK.length;

// ---------- kepala dan musik ----------
function kepala(judul,back,ortu){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1><span class="pill" aria-label="Cahaya">✨ <span id="kn">${S.sinar}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🎵':'🔇'}</button>${ortu?'<button class="pill" id="ot">Ortu</button>':''}`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=setMusik;if(ortu)$('#ot').onclick=gerbang}
function sinar(n){S.sinar+=n;const k=$('#kn');if(k)k.textContent=S.sinar}
function setMusik(){if(!$('#modal').hidden)return;const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid" style="margin-top:14px"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div>
  <label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label>
  <div class="tabs mid">${[['auto','🔀 Ikut suasana'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><button class="btn g" id="tt">Selesai</button>`);
  on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;MUS.on=true;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=MUS.on?'🎵':'🔇'})};isi()}
// musik berhenti ketika ayat Al-Qur'an ditampilkan
let senyap=null;function hening(ya){if(ya&&senyap===null){senyap=MUS.on;MUS.on=false;musGo()}else if(!ya&&senyap!==null){MUS.on=senyap;senyap=null;musGo()}}

// ---------- peta perjalanan ----------
const TY=i=>[62,42,66,46,58][i%5]+(i%2?-3:3),TX=i=>(i+.62)/N*100*(N/(N+.3));
function hiasPeta(){const r=acak(5),W=Math.round(1000*N*Math.max(172,innerHeight*.24)/Math.max(300,app.clientHeight-92)),m=W/5000;let s='';
  s+=T(210,120,1.1,GB.bulan());for(let i=0;i<70;i++){const x=r()*1900*m;s+=O(x.toFixed(),(r()*330).toFixed(),(1.5+r()*3).toFixed(1),'#fff6d5',`opacity="${(1-x/m/2100).toFixed(2)}"`)}
  s+=T(3080*m,300,1.5,GB.matahari());[[3500,120,1.1],[4050,80,.9],[4550,150,1.2]].forEach(([x,y,z])=>s+=T(x*m,y,z,GB.awan()));
  const id=['gA','gB','gC'],K=[['#33407f','#7a6296','#d59a86','#8fc4b0','#8fd29d'],['#28356f','#6a5789','#c98a6c','#e4c07c','#74bb6c'],['#1f2b60','#584a7c','#b5795e','#d8a95f','#58a45a']];
  s+='<defs>'+id.map((g,i)=>`<linearGradient id="${g}">${K[i].map((k,j)=>`<stop offset="${j/4}" stop-color="${k}"/>`).join('')}</linearGradient>`).join('')+'</defs>';
  const bk=(y,a,p,f)=>{let d=`M0 ${y}`;for(let x=0;x<=W;x+=50)d+=`L${x} ${(y+Math.sin(x/p)*a+Math.sin(x/p*2.3)*a*.4).toFixed()}`;return P(d+`V1000H0Z`,`url(#${f})`)};
  const hi=(L)=>L.map(([n,x,y,z])=>T(x*m,y,z,GB[n]())).join('');
  s+=bk(420,46,210,'gA')+hi([['bukit',620,440,1.1],['bahtera',560,330,.42],['rumahbatu',905,455,.6],['kabah',1500,455,.75],['bukit',1900,450,1],['istana',2600,470,.9],['bukit',3050,460,1.1],['istana',3560,450,1],['perahu',4180,470,.7],['masjidaqsa',4450,440,.8],['masjid',4880,440,.9]]);
  s+=bk(590,40,260,'gB')+hi([['pohon',60,640,.9],['tenda',1330,620,.7],['domba',1440,650,.6],['unta',1790,630,.8],['gandum',2090,650,.7],['kurma',2300,620,1],['timbangan',2510,650,.5],['buluh',2790,640,.9],['kurma',3270,640,1],['domba',3420,660,.7],['pohon',3900,620,1],['semak',4080,640,1],['kurma',4640,630,1.1],['bunga',4790,640,1]]);
  s+=bk(800,34,300,'gC')+hi([['batu',300,850,1],['semak',780,860,.9],['batu',1120,850,.9],['unta',2060,860,.9],['kurma',2920,880,1.2],['bunga',3700,860,1.3],['semut',3620,900,.5],['pohon',4300,880,1.1],['bunga',4560,890,1.2]]);
  return `<svg viewBox="0 0 ${W} 1000" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`}
let geser=null;
function peta(){mood('peta');kepala('Kisah 25 Nabi',null,true);const P=KISAH.map((_,i)=>[TX(i),TY(i)]),nx=berikut(),amb=siapAmbil();
  const garis=P.map((p,i)=>{if(!i)return `M${p}`;const q=P[i-1],m=(p[0]+q[0])/2;return `C${m} ${q[1]} ${m} ${p[1]} ${p}`}).join(''),jl=(c,w,d='')=>`<path d="${garis}" fill="none" stroke="${c}" stroke-width="${w}" ${d} stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
  app.innerHTML=`<div class="jln" id="jln"><div class="dunia" style="--n:${N}">${hiasPeta()}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${jl('#f6e3b4',26)}${jl('#d3ab62',4,'stroke-dasharray="4 14"')}</svg>
   ${BABAK.map((b,i)=>`<span class="bab" style="left:${i*20+.5}%">${i+1}. ${b}</span>`).join('')}
   ${KISAH.map((k,i)=>`<button class="st ${bt(i)?'ok':i===nx?'nx':''}" data-i="${i}" style="--x:${P[i][0]}%;--y:${P[i][1]}%"><span class="cr">${pic(i)}</span><span class="no">${i+1}</span><span class="nm">${k.n}<small>${bint(bt(i))}</small></span></button>`).join('')}</div></div>
  <nav class="dock"><button id="ms" class="${amb?'hot':''}"><i>🎯</i>Misi harian${amb?`<span class="dot">${amb}</span>`:''}</button><button id="g1"><i>🤔</i>Nabi Siapa?</button><button id="g2"><i>🧩</i>Jodohkan</button><button id="g3"><i>🔢</i>Urutan Nabi</button><button id="g4"><i>💡</i>Kuis Campur</button><button id="kl"><i>🗃️</i>Koleksi${bisaStiker()?'<span class="dot">!</span>':''}</button></nav>`;
  const j=$('#jln'),L=j.firstElementChild;j.scrollLeft=geser??Math.max(0,P[nx][0]/100*L.offsetWidth-j.clientWidth*.42);j.onscroll=()=>{geser=j.scrollLeft};
  on('.st',b=>pindah(()=>cerita(+b.dataset.i,0)));on('#ms',()=>pindah(halMisi));on('#g1',()=>pindah(siapa));on('#g2',()=>pindah(jodoh));on('#g3',()=>pindah(urutan));on('#g4',()=>pindah(campur));on('#kl',()=>pindah(()=>koleksi('kartu')));
  if(S.baru){S.baru=false;save();modal(`<div class="pic">${ikon('lentera')}</div><h2>Assalamualaikum!</h2><p>Ada 25 lentera di sepanjang jalan ini. Baca kisah seorang nabi, lalu jawab kuisnya. Lenteranya akan menyala!</p><p>Kamu boleh mulai dari kisah mana saja.</p><div class="row mid"><button class="btn g" id="ok">Mulai perjalanan</button></div>`);on('#ok',tutup)}}

// ---------- membaca cerita ----------
const MOODC=s=>/^(malam|gelap)/.test(s)?'lentera':/gurun|lembah/.test(s)?'padang':'cerita';
function cerita(i,h){const k=KISAH[i],n=k.h.length,akhir=h===n,[s,t,r]=akhir?[k.h[n-1][0],'','']:k.h[h];
  mood(MOODC(s));kepala(`${nama(i)} ${gelar(i)}`,()=>pindah(peta));diam();
  const teks=akhir?`Tahukah kamu? ${k.tk[0]} Teladan ${nama(i)}: ${k.tl}`:(h?'':`Kisah ${nama(i)} ${gelar(i)}, ${k.g}. `)+polos(t);
  app.innerHTML=`<div class="crt"><div class="gb">${adegan(s)}</div><div class="tx"><div class="ubin"></div><div class="prog" aria-label="Halaman ${h+1} dari ${n+1}">${[...Array(n+1)].map((_,x)=>`<i class="${x<=h?'on':''}"></i>`).join('')}</div>
   <div class="isi"><div>${akhir?`<div class="kotak a"><h3>💡 Tahukah kamu?</h3>${k.tk[0]}<div class="ref">📖 ${rujuk(k.tk[1])}</div></div><div class="kotak b"><h3>🌟 Yang bisa kita tiru</h3>${k.tl}</div>`:`${h?'':`<p class="lb">${k.g}</p>`}<p class="is">${olah(t)}</p><p class="ref">📖 ${rujuk(r)}</p>`}</div></div>
   <div class="nav">${h?'<button class="btn w bl" id="mr" aria-label="Halaman sebelumnya">◀</button>':''}<button class="btn w" id="bc">🔊 Bacakan</button><span class="sp"></span>${akhir?'<button class="btn" id="kz">Mulai kuis ▶</button>':'<button class="btn g" id="lj">Lanjut ▶</button>'}</div></div></div>`;
  const ke=x=>{GEN++;layar=()=>cerita(i,x);sfx('kertas');cerita(i,x)},lanjut=()=>{if(!akhir){const id=i+'-'+h;if(!S.hl[id]){S.hl[id]=1;sinar(1)}stat().hal++;catat('halaman');save();ke(h+1)}};
  muat($('.gb .adg'));on('#bc',()=>baca(teks));on('#mr',()=>ke(h-1));on('#lj',lanjut);on('#kz',()=>pindah(()=>kuis(i)));
  document.querySelectorAll('.gb .bd').forEach(b=>b.onclick=()=>{sfx('benda');b.classList.remove('goy');void b.getBoundingClientRect();b.classList.add('goy')});
  let x0=null;const c=$('.crt');c.ontouchstart=e=>{x0=[e.touches[0].clientX,e.touches[0].clientY]};c.ontouchend=e=>{if(!x0)return;const dx=e.changedTouches[0].clientX-x0[0],dy=e.changedTouches[0].clientY-x0[1];x0=null;if(Math.abs(dx)>70&&Math.abs(dy)<60){if(dx<0)lanjut();else if(h)ke(h-1)}};
  if(S.oto)nanti(()=>baca(teks),500)}

// ---------- kuis ----------
const titik=(n,h)=>`<div class="ttk" aria-label="Soal ${Math.min(n,h.length+1)} dari ${n}">${[...Array(n)].map((_,i)=>`<i class="${i<h.length?(h[i]?'on':'sk'):''}"></i>`).join('')}</div>`;
function tanya(q,i,hs,n,lanjut){let coba=0,uk=0;const k=KISAH[i],J=q[0],op=J==='p'||J==='s'?kocok(q[2].map((t,x)=>[t,x])):J==='u'?kocok(q[1].map((t,x)=>[t,x])):[];
  const jd=J==='u'?'Ketuk berurutan, mulai dari yang terjadi paling awal.':q[1],lb={p:nama(i),b:'Benar atau salah?',u:'Urutkan kisah '+nama(i),s:'Apa yang akan kamu lakukan?'}[J];
  app.innerHTML=`<div class="kuis"><div class="ubin"></div><div class="dl">${titik(n,hs)}<div class="soal"><span class="lb">${lb}</span>${jd}</div>
   ${J==='b'?'<div class="dua"><button class="op" data-x="1">✔️ Benar</button><button class="op" data-x="0">✖️ Salah</button></div>':op.map(([t,x])=>`<button class="op" data-x="${x}">${t}</button>`).join('')}<div id="km" role="status"></div><div class="row mid"><button class="btn w s" id="bc">🔊 Bacakan</button><button class="btn g" id="lj" hidden>Lanjut ▶</button></div></div></div>`;
  on('#bc',()=>baca(jd+'. '+op.map(o=>o[0]).join('. ')));
  const usai=t=>{sfx('ok');nilai(J,!coba);document.querySelectorAll('.op').forEach(b=>b.disabled=true);$('#km').innerHTML=`<div class="kmt ya"><div><b>${coba?'Betul!':pick(['Tepat sekali!','Masyaallah, benar!','Hebat, benar!'])}</b>${t}</div></div>`;const l=$('#lj');l.hidden=false;l.onclick=()=>{sfx('tap');diam();hs.push(!coba);save();lanjut()};l.scrollIntoView({block:'nearest',behavior:'smooth'})};
  const keliru=p=>{sfx('no');coba++;const h=p==null?null:k.h[p];$('#km').innerHTML=`<div class="kmt no">${h?adegan(h[0]):''}<div><b>Belum tepat. ${h?'Baca lagi bagian ini:':'Coba lagi, ya!'}</b>${h?polos(h[1]):J==='u'?`Apa yang terjadi ${uk?'setelah itu':'paling awal'}?`:'Pikirkan sikap yang disukai Allah.'}</div></div>`;$('#km').scrollIntoView({block:'nearest',behavior:'smooth'})};
  document.querySelectorAll('.op').forEach(b=>b.onclick=()=>{const x=+b.dataset.x;if(b.classList.contains('tdk')||b.classList.contains('ya'))return;
    if(J==='u'){if(x===uk){sfx('tap');b.classList.add('ya');b.insertAdjacentHTML('afterbegin',`<i>${++uk}</i>`);$('#km').innerHTML='';if(uk===q[1].length)usai('Urutan ceritanya sudah benar.')}else{keliru(null);b.classList.add('gyg');setTimeout(()=>b.classList.remove('gyg'),400)}return}
    if(J==='b'){if(!!x===q[2]){b.classList.add('ya');usai(q[3])}else{b.classList.add('tdk');keliru(q[4])}return}
    if(!x){b.classList.add('ya');usai(J==='s'?q[3]:'')}else{b.classList.add('tdk');keliru(J==='p'?q[3]:null)}})}
function kuis(i){const k=KISAH[i],hs=[];mood('kuis');kepala(`Kuis ${nama(i)}`,()=>{modal('<h2>Berhenti dulu?</h2><p>Kuis ini harus diulang dari awal nanti.</p><div class="row mid"><button class="btn w" id="ya">Kembali ke peta</button><button class="btn g" id="tdk">Lanjut menjawab</button></div>');on('#tdk',tutup);on('#ya',()=>pindah(peta))});
  const maju=()=>hs.length<k.q.length?tanya(k.q[hs.length],i,hs,k.q.length,maju):lulus(i,hs);maju()}
function lulus(i,hs){const n=hs.length,ok=hs.filter(Boolean).length,b=ok===n?3:ok>=n*.6?2:1,lama=bt(i),pl=pangkat(),dp=(lama?4:10)+Math.max(0,b-lama)*4,tb=[];S.ks[i]=Math.max(lama,b);
  if(!lama)tb.push(`🏮 Lentera ${nama(i)} menyala! Kartunya masuk ke Koleksi.`);if(pangkat()!==pl)tb.push(`🎖️ Kamu sekarang menjadi ${pangkat()}!`);if(!lama&&selesaiN()===N)tb.push('🌟 Alhamdulillah, semua 25 lentera sudah menyala!');
  stat().kisah++;catat('kisah');if(b===3)catat('tiga');sinar(dp);save();geser=null;mood('menang');sfx('menang');confetti();
  modal(`<div class="pic">${pic(i)}</div><h2>${b===3?'Masyaallah!':'Alhamdulillah!'}</h2><div class="stars">${bint(b)}</div><p>${ok} dari ${n} soal benar pada percobaan pertama.</p><p><b>+${dp} ✨</b></p>${tb.map(t=>`<p><b>${t}</b></p>`).join('')}<div class="row mid"><button class="btn w" id="kr">Lihat kartu</button><button class="btn w" id="pt">Ke peta</button>${i<N-1?'<button class="btn g" id="nx">Kisah berikutnya ▶</button>':''}</div>`);
  on('#pt',()=>pindah(peta));on('#nx',()=>pindah(()=>cerita(i+1,0)));on('#kr',()=>pindah(()=>{koleksi('kartu');kartu(i)}))}
function tamatMain(id,ok,n,lagi,extra=''){const d=4+Math.round(ok/n*6);stat().main++;catat(id);sinar(d);save();mood('menang');sfx('menang');if(ok>=n*.7)confetti();
  modal(`<div class="pic">${ikon('lentera')}</div><h2>${ok===n?'Sempurna!':'Kerja bagus!'}</h2><p>${ok} dari ${n} benar pada percobaan pertama.</p>${extra}<p><b>+${d} ✨</b></p><div class="row mid"><button class="btn w" id="pt">Ke peta</button><button class="btn g" id="lg">Main lagi</button></div>`);on('#pt',()=>pindah(peta));on('#lg',()=>pindah(lagi))}

// ---------- permainan ----------
// utamakan nabi yang kisahnya sudah dibaca, lalu tambah dari urutan awal
function kolam(min){const a=KISAH.map((_,i)=>i),b=a.filter(bt);for(const i of a)if(b.length<min&&!b.includes(i))b.push(i);return b}
function siapa(){mood('main');kepala('Nabi Siapa?',()=>pindah(peta));const kl=kolam(8),so=kocok(kl).slice(0,6),h=[];let tepat=0;
  const soal=()=>{const i=so[h.length],k=KISAH[i],lain=kocok(kl.filter(x=>x!==i)).slice(0,3),op=kocok([i,...lain]);let pt=1,salah=0;
    const gb=()=>{app.innerHTML=`<div class="kuis"><div class="ubin"></div><div class="dl">${titik(so.length,h)}<div class="soal">Nabi siapakah ini?</div><div class="petunjuk">${k.k.slice(0,pt).map((t,x)=>`<p>${x+1}. ${t}</p>`).join('')}</div><div class="nm4">${op.map(x=>`<button class="op" data-x="${x}">${nama(x)}</button>`).join('')}</div><div id="km" role="status"></div><div class="row mid"><button class="btn w s" id="bc">🔊 Bacakan</button>${pt<3?'<button class="btn y s" id="tb">Petunjuk lagi</button>':''}<button class="btn g" id="lj" hidden>Lanjut ▶</button></div></div></div>`;
      on('#bc',()=>baca('Nabi siapakah ini? '+k.k.slice(0,pt).join(' ')));on('#tb',()=>{pt++;gb()});tdk.forEach(x=>$(`.op[data-x="${x}"]`).classList.add('tdk'));
      document.querySelectorAll('.op').forEach(b=>b.onclick=()=>{const x=+b.dataset.x;if(b.classList.contains('tdk'))return;if(x===i){sfx('ok');b.classList.add('ya');document.querySelectorAll('.op').forEach(o=>o.disabled=true);if($('#tb'))$('#tb').remove();nilai('siapa',!salah);if(pt===1&&!salah)tepat++;$('#km').innerHTML=`<div class="kmt ya"><div><b>Benar, ${nama(i)} ${gelar(i)}!</b>${pt===1&&!salah?'Hebat, hanya dengan satu petunjuk!':k.g+'.'}</div></div>`;const l=$('#lj');l.hidden=false;l.onclick=()=>{sfx('tap');diam();h.push(!salah);save();h.length<so.length?soal():tamatMain('siapa',h.filter(Boolean).length,so.length,siapa,tepat?`<p>Tebakan dengan satu petunjuk: ${tepat}</p>`:'')};l.scrollIntoView({block:'nearest',behavior:'smooth'})}
        else{sfx('no');salah++;tdk.push(x);if(pt<3){pt++;gb();toast('Belum tepat. Ini petunjuk tambahan!')}else b.classList.add('tdk')}})},tdk=[];gb()};soal()}
function jodoh(){mood('main');kepala('Jodohkan',()=>pindah(peta));const kl=kocok(kolam(8)),R=2,U=4;let bb=0,ok=0;
  const ronde=()=>{const a=kl.slice(bb*U,bb*U+U),ka=kocok(a);let pl=null,sisa=U;const slh=new Set();
    app.innerHTML=`<div class="kuis"><div class="ubin"></div><div class="dl"><div class="soal"><span class="lb">Babak ${bb+1} dari ${R}</span>Pasangkan nabi dengan kisahnya!</div><div class="jd2">${a.map((x,j)=>`<button class="na" data-x="${x}">${nama(x)}</button><button class="bn" data-x="${ka[j]}"><span>${pic(ka[j])}</span>${KISAH[ka[j]].mj}</button>`).join('')}</div></div></div>`;
    on('.jd2 button',b=>{if(b.classList.contains('ya'))return;if(!pl||pl.className.split(' ')[0]===b.className.split(' ')[0]){if(pl)pl.classList.remove('pl');pl=b;b.classList.add('pl');return}
      pl.classList.remove('pl');if(pl.dataset.x===b.dataset.x){[pl,b].forEach(e=>e.classList.add('ya'));sfx('ok');const x=+b.dataset.x;nilai('jodoh',!slh.has(x));if(!slh.has(x))ok++;if(!--sisa)nanti(()=>++bb<R?ronde():tamatMain('jodoh',ok,R*U,jodoh),900)}
      else{sfx('no');const x=+(pl.classList.contains('na')?pl:b).dataset.x;slh.add(x);[pl,b].forEach(e=>{e.classList.add('gyg');setTimeout(()=>e.classList.remove('gyg'),400)});toast(`Ingat: ${KISAH[x].k[2]}`,3600)}pl=null})};ronde()}
function urutan(){mood('main');kepala('Urutan Nabi',()=>pindah(peta));
  app.innerHTML=`<div class="page"><h2>Hafalkan urutan 25 nabi</h2><p class="soft">Mulai dari satu bagian. Kalau sudah lancar, coba semuanya!</p><div class="lv">${[...BABAK.map((b,i)=>[`Nabi ${i*5+1} sampai ${i*5+5}`,KISAH.slice(i*5,i*5+5).map(k=>k.n).join(', ')]),['Semua 25 nabi','Dari Nabi Adam sampai Nabi Muhammad']].map(([a,b],i)=>`<button data-i="${i}"><span>${a}<small>${b}</small></span><div class="bt">${bint(S.ur[i]||0)}</div></button>`).join('')}</div></div>`;
  on('.lv button',b=>pindah(()=>susun(+b.dataset.i)))}
function susun(v){mood('main');kepala('Urutan Nabi',()=>pindah(urutan));const semua=v===5,a=KISAH.map((_,i)=>i).slice(semua?0:v*5,semua?N:v*5+5);let p=0,slh=0,sp=0;const isi=kocok(a);
  app.innerHTML=`<div class="kuis"><div class="ubin"></div><div class="dl"><div class="soal"><span class="lb">${semua?'Semua 25 nabi':BABAK[v]}</span>Ketuk nama nabi secara berurutan!</div><div class="rangkai" id="rg"></div><div class="ubn">${isi.map(x=>`<button data-x="${x}">${KISAH[x].n}</button>`).join('')}</div><div class="row mid"><button class="btn w s" id="dg">🔊 Dengarkan urutannya</button></div></div></div>`;
  on('#dg',()=>baca(a.map(nama).join(', ')));
  document.querySelectorAll('.ubn button').forEach(b=>b.onclick=()=>{const x=+b.dataset.x;if(x===a[p]){sfx('koin');b.classList.remove('lht');b.classList.add('ya');b.disabled=true;$('#rg').insertAdjacentHTML('beforeend',`<span>${x+1}. ${KISAH[x].n}</span>`);p++;sp=0;
      if(p===a.length){const n=slh===0?3:slh<=a.length*.3?2:1;S.ur[v]=Math.max(S.ur[v]||0,n);nilai('urut',!slh);nanti(()=>tamatMain('urut',Math.max(1,a.length-slh),a.length,()=>susun(v),`<div class="stars">${bint(n)}</div>`),700)}}
    else{sfx('no');sp++;slh++;b.classList.add('gyg');setTimeout(()=>b.classList.remove('gyg'),400);if(sp>1)document.querySelector(`.ubn [data-x="${a[p]}"]`).classList.add('lht');toast(p?`Siapa nabi setelah ${nama(a[p-1])}?`:'Siapa nabi yang pertama di bagian ini?')}})}
function campur(){const kl=KISAH.map((_,i)=>i).filter(bt);if(kl.length<2){peta();return toast('Baca 2 kisah dulu. Soalnya diambil dari kisah yang sudah kamu baca.',4200)}
  mood('kuis');kepala('Kuis Campur',()=>pindah(peta));const so=kocok(kl.flatMap(i=>KISAH[i].q.filter(q=>q[0]!=='s').map(q=>[i,q]))).slice(0,8),hs=[];
  const maju=()=>hs.length<so.length?tanya(so[hs.length][1],so[hs.length][0],hs,so.length,maju):tamatMain('campur',hs.filter(Boolean).length,so.length,campur);maju()}

// ---------- misi dan koleksi ----------
function halMisi(){mood('peta');kepala('Misi harian',()=>pindah(peta));const h=misi(),sm=h.ids.every(id=>h.ok[id]);
  app.innerHTML=`<div class="page"><h2>Misi hari ini</h2><div class="misi">${h.ids.map(id=>{const m=MISI.find(x=>x.id===id),p=h.p[id]||0,j=p>=m.n;return `<div><span class="ic">${m.ic}</span><div class="t">${m.t}<div class="bar"><i style="width:${p/m.n*100}%"></i></div></div>${h.ok[id]?'<b>✔️ Selesai</b>':j?`<button class="btn y s" data-id="${id}">Ambil 6 ✨</button>`:`<span class="soft">${p}/${m.n}</span>`}</div>`}).join('')}
   <div><span class="ic">🎁</span><div class="t">Hadiah semua misi</div>${h.peti?'<b>✔️ Selesai</b>':sm?'<button class="btn y s" id="pt">Ambil 12 ✨</button>':'<span class="soft">Selesaikan ketiganya</span>'}</div></div><p class="soft" style="margin-top:16px">Misi berganti setiap hari.</p></div>`;
  on('[data-id]',b=>{h.ok[b.dataset.id]=1;sfx('koin');sinar(6);save();halMisi()});on('#pt',()=>{h.peti=true;sfx('kotak');sinar(12);save();confetti();halMisi()})}
const stiker=(s,pu)=>`<${pu?'button':'div'} class="stk ${pu||S.st.includes(s.id)?'':'no'}" data-s="${s.id}"><span style="background:${s.c}">${ikon(s.g)}</span>${pu||S.st.includes(s.id)?s.n:'?'}</${pu?'button':'div'}>`;
function koleksi(tab){mood('peta');kepala('Koleksi',()=>pindah(peta));const nk=Object.keys(S.kata).filter(k=>KATA[k]);
  app.innerHTML=`<div class="page"><div class="tabs">${[['kartu',`Kartu Nabi ${selesaiN()}/${N}`],['stiker',`Stiker ${S.st.length}/${STIK.length}`],['kata',`Kamusku ${nk.length}/${Object.keys(KATA).length}`]].map(([k,t])=>`<button data-t="${k}" class="${tab===k?'on':''}">${t}</button>`).join('')}</div>${
   tab==='kartu'?`<div class="kartu">${KISAH.map((k,i)=>`<button class="${bt(i)?'':'no'}" data-i="${i}"><span>${pic(i)}</span>${i+1}. ${k.n}<small>${bt(i)?k.g:'Belum dibaca'}</small></button>`).join('')}</div>`
   :tab==='stiker'?`<div class="row"><button class="btn y" id="bk2" ${bisaStiker()?'':'disabled'}>Pilih stiker baru (${HARGA} ✨)</button><span class="soft">${S.st.length===STIK.length?'Semua stiker sudah terkumpul!':bisaStiker()?'Cahayamu cukup!':`Kumpulkan ${HARGA-S.sinar} ✨ lagi.`}</span></div>${SSET.map((s,j)=>`<h3>${s.n}</h3><div class="alb">${STIK.filter(x=>x.set===j).map(x=>stiker(x)).join('')}</div>`).join('')}`
   :nk.length?`<div class="kms">${nk.sort().map(k=>`<p><b>${k}</b>${KATA[k]}</p>`).join('')}</div>`:'<p>Ketuk kata berwarna di dalam cerita. Artinya akan tersimpan di sini.</p>'}</div>`;
  on('[data-t]',b=>koleksi(b.dataset.t));on('.kartu button',b=>{const i=+b.dataset.i;bt(i)?kartu(i):pindah(()=>cerita(i,0))});
  on('#bk2',()=>{const a=kocok(STIK.filter(s=>!S.st.includes(s.id))).slice(0,3);modal(`<h2>Pilih satu stiker!</h2><div class="tiga">${a.map(s=>stiker(s,1)).join('')}</div>`);sfx('kotak');on('.tiga .stk',b=>{S.st.push(+b.dataset.s);sinar(-HARGA);save();sfx('koin');confetti();tutup();koleksi('stiker')})})}
function kartu(i){const k=KISAH[i],[ar,id]=AYAT[k.ay],[s,v]=k.ay.split(':');hening(true);
  modal(`<div class="pic">${pic(i)}</div><h2>${nama(i)} ${gelar(i)}</h2><p><b>${k.g}</b></p>${k.ulul?'<p>⭐ Termasuk ulul azmi, yaitu lima rasul yang sangat teguh hatinya.</p>':''}
   <div class="kotak a"><p class="arab" lang="ar" dir="rtl">${ar}</p><p>${id}</p><p class="ref">QS ${SURAH[s]} (${s}): ${v.replace('-','–')}</p></div><div class="kotak b"><h3>🌟 Yang bisa kita tiru</h3>${k.tl}</div>
   <div class="row mid"><button class="btn w" id="ul">Baca lagi</button><button class="btn w" id="kq">Kuis lagi</button><button class="btn g" id="tt">Tutup</button></div>`,'lb2');
  const f=g=>()=>{hening(false);g()};on('#tt',f(tutup));on('#ul',f(()=>pindah(()=>cerita(i,0))));on('#kq',f(()=>pindah(()=>kuis(i))))}

// ---------- halaman orang tua ----------
function gerbang(){sfx('tap');const a=6+Math.floor(Math.random()*4),b=12+Math.floor(Math.random()*7),o=kocok([a*b,a*b+a,a*b-10,a*b+7]);modal(`<h2>Khusus orang tua</h2><p>Berapa ${a} × ${b}?</p><div class="nm4" style="margin-top:8px">${o.map(x=>`<button class="op" style="justify-content:center" data-x="${x}">${x}</button>`).join('')}</div><div class="row mid"><button class="btn w s" id="bt2">Batal</button></div>`);
  on('.win .op',e=>+e.dataset.x===a*b?pindah(ortu):(tutup(),toast('Belum tepat.')));on('#bt2',tutup)}
function ortu(){mood('peta');kepala('Halaman orang tua',()=>pindah(peta));const h7=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return [d,S.hist[hari(d)]||{kisah:0,hal:0,main:0}]}),blm=KISAH.map((_,i)=>i).filter(i=>!bt(i));
  app.innerHTML=`<div class="page ortu"><h2>Perkembangan anak</h2><div class="stat"><div><b>${selesaiN()}/${N}</b>kisah selesai</div><div><b>${h7.reduce((a,x)=>a+x[1].hal,0)}</b>halaman dibaca, 7 hari terakhir</div><div><b>${h7.reduce((a,x)=>a+x[1].main,0)}</b>permainan, 7 hari terakhir</div><div><b>${Object.values(S.ks).reduce((a,b)=>a+b,0)}/${N*3}</b>bintang kuis</div></div>
  <h3>Benar pada percobaan pertama</h3><div class="misi">${Object.entries(JENIS).filter(([k])=>S.kem[k]).map(([k,n])=>{const [a,b]=S.kem[k];return `<div><div class="t">${n}<div class="bar"><i style="width:${a/b*100}%"></i></div></div><span>${a} dari ${b}</span></div>`}).join('')||'<p>Belum ada jawaban.</p>'}</div>
  ${blm.length?`<h3>Belum dibaca</h3><p>${blm.map(nama).join(', ')}</p>`:''}
  <h3>Pengaturan</h3><div class="row" style="margin-top:10px"><button class="btn w s" id="ot2">Bacakan otomatis: ${S.oto?'nyala':'mati'}</button><button class="btn w s" id="rs">Hapus semua kemajuan</button></div>
  <h3>Sumber cerita</h3><ul><li>Setiap halaman cerita mencantumkan ayat atau hadisnya. Terjemahan yang dipakai adalah terjemahan Kementerian Agama RI. Hadis diambil dari Sahih Bukhari dan Sahih Muslim.</li><li>Cerita ditulis ulang dengan bahasa sederhana untuk anak, jadi bukan kutipan ayat. Kutipan ayat yang asli ada di Kartu Nabi.</li><li>Rincian yang sumbernya lemah atau diperselisihkan sengaja tidak dimasukkan. Karena itu, kisah Nabi Idris, Zulkifli, dan Ilyasa sangat singkat.</li><li>Para nabi, malaikat, dan manusia tidak digambar. Gambar hewan, bangunan, dan benda hanya ilustrasi, bukan rupa yang sebenarnya.</li></ul>
  <h3>Kisah yang baik dibaca bersama</h3><ul><li><b>Nabi Ismail:</b> perintah menyembelih adalah ujian khusus yang diganti Allah dengan hewan sembelihan. Jelaskan bahwa kita tidak boleh menirunya.</li><li><b>Nabi Nuh dan Nabi Luth:</b> ada anggota keluarga yang tidak selamat. Anak mungkin bertanya atau merasa sedih.</li><li><b>Nabi Luth:</b> perbuatan kaumnya hanya disebut “sangat buruk”. Penjelasan lebih lanjut diserahkan kepada orang tua.</li></ul></div>`;
  on('#ot2',()=>{S.oto=!S.oto;save();ortu()});on('#rs',()=>{modal('<h2>Hapus semua kemajuan?</h2><p>Lentera, stiker, dan cahaya akan hilang. Ini tidak bisa dibatalkan.</p><div class="row mid"><button class="btn w" id="ya">Hapus</button><button class="btn g" id="tdk">Batal</button></div>');on('#tdk',tutup);on('#ya',()=>{localStorage.removeItem(LS);location.reload()})})}

let tR;addEventListener('resize',()=>{clearTimeout(tR);tR=setTimeout(()=>{const g=$('.gb .adg');if(g)muat(g);else if(layar===peta&&$('#modal').hidden){geser=null;peta()}},250)});
pindah(peta);
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
