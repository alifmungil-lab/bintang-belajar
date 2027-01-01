const $=s=>document.querySelector(s),app=$('#app'),LS='bintang-detektif-v1';
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const kocok=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const bibit=s=>{let n=7;for(const c of s)n=(n*31+c.charCodeAt(0))>>>0;return n};
let S={poin:0,ks:{},st:[],hist:{},har:null,cap:0,wj:0,mt:0,tc:0,buka:false,baru:true,kata:{},kem:{},akhir:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
let GEN=0,layar=()=>{},peta1=false;
const nanti=(f,ms)=>{const g=GEN;return setTimeout(()=>{if(g===GEN)f()},ms)};
const diam=()=>{if('speechSynthesis' in window)speechSynthesis.cancel()};
function pindah(f){GEN++;peta1=false;tutup();diam();layar=f;f()}
let tT;function toast(m,ms=2800){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),ms)}
function confetti(){const e=['⭐','🎉','🔎','🐾','🎊'];for(let i=0;i<22;i++){const s=document.createElement('div');s.className='conf';s.textContent=pick(e);s.style.left=Math.random()*100+'vw';s.style.animationDelay=Math.random()*.6+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),3300)}}
function modal(h,k=''){$('#modal').innerHTML=`<div class="win ${k}" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false;$('#modal').scrollTop=0}
function tutup(){$('#modal').hidden=true;$('#modal').innerHTML=''}
const on=(s,f)=>document.querySelectorAll(s).forEach(b=>b.onclick=e=>{sfx('tap');f(b,e)});
const aku_=(m='biasa')=>orang(`${WAJAH[S.wj]} b:${MANTEL[S.mt]} detektif dt:${TOPIW[S.tc][0]}`,m);
const bint=(n,k=3)=>'<b>'+'★'.repeat(n)+'</b>'+'★'.repeat(k-n);
// {kata|arti} menjadi kata yang bisa diketuk
const KATA={};
const olah=s=>s.replace(/\{([^|}]+)\|([^}]+)\}/g,(_,k,a)=>`<span class="kt" role="button" tabindex="0" data-k="${k}">${k}</span>`);
const polos=s=>s.replace(/\{([^|}]+)\|[^}]+\}/g,'$1').replace(/^\//,'').replace(/ \| /g,', ');
KASUS.flat().forEach(k=>k.kz.forEach(z=>z.i.forEach(s=>s.replace(/\{([^|}]+)\|([^}]+)\}/g,(_,a,b)=>{KATA[a]=b}))));
document.addEventListener('click',e=>{const k=e.target.closest('.kt');if(!k)return;e.stopPropagation();const n=k.dataset.k;toast(`${n}: ${KATA[n]}`,4500);sfx('kertas');if(!S.kata[n]){S.kata[n]=1}catat('kata');save()},true);

// ---------- kemajuan ----------
const NK=4,bt=(i,j)=>S.ks[i+'-'+j]||0,banyak=i=>KASUS[i].filter((_,j)=>bt(i,j)).length;
const tempatBuka=i=>S.buka||i===0||banyak(i-1)>=2;
const kasusBuka=(i,j)=>tempatBuka(i)&&(S.buka||j===0||bt(i,j-1)>0);
const tamat=i=>banyak(i)===NK,tot=()=>Object.keys(S.ks).length,totB=()=>Object.values(S.ks).reduce((a,b)=>a+b,0);
const pangkat=(n=tot())=>[...PANGKAT].reverse().find(p=>n>=p[0])[1];
const stat=()=>S.hist[hari()]=S.hist[hari()]||{kasus:0,baca:0,main:0};
function nilai(k,ok){const a=S.kem[k]=S.kem[k]||[0,0];a[1]++;if(ok)a[0]++}
function misi(){const d=hari();if(!S.har||S.har.d!==d||S.har.ids.some(x=>!x)){const n=bibit(d);S.har={d,ids:['kasus',['siapa','sandi','pilah'][n%3],['petunjuk','tiga','kata'][(n>>>4)%3]],p:{},ok:{},peti:false};save()}return S.har}
function catat(id,n=1){const h=misi(),m=MISI.find(x=>x.id===id);if(!h.ids.includes(id))return;const old=h.p[id]||0;h.p[id]=Math.min(m.n,old+n);if(old<m.n&&h.p[id]>=m.n)setTimeout(()=>toast('Misi selesai! '+m.t),id==='kata'?4600:300)}
const siapAmbil=()=>{const h=misi();return h.ids.filter(id=>!h.ok[id]&&(h.p[id]||0)>=MISI.find(m=>m.id===id).n).length+(h.ids.every(id=>h.ok[id])&&!h.peti?1:0)};

// ---------- kepala dan musik ----------
function kepala(judul,back){$('#head').innerHTML=`${back?'<button class="pill" id="bk" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1><span class="pill" aria-label="Jejak">🐾 <span id="kn">${S.poin}</span></span><button class="pill" id="mus" aria-label="Pengaturan musik">${MUS.on?'🎵':'🔇'}</button>`;
  if(back)$('#bk').onclick=()=>{sfx('tap');back()};$('#mus').onclick=setMusik}
function poin(n){S.poin+=n;const k=$('#kn');if(k)k.textContent=S.poin}
function setMusik(){if(!$('#modal').hidden)return;const isi=()=>{modal(`<h2>Musik</h2><div class="tabs mid" style="margin-top:14px"><button data-on="1" class="${MUS.on?'on':''}">Nyala</button><button data-on="0" class="${MUS.on?'':'on'}">Mati</button></div>
  <label class="lbl">Volume<input id="vol" type="range" min=".1" max="1" step=".05" value="${MUS.vol}"></label>
  <div class="tabs mid">${[['auto','🔀 Ikut suasana'],...Object.entries(LAGU).map(([k,l])=>[k,l.n])].map(([k,n])=>`<button data-l="${k}" class="${MUS.pil===k?'on':''}">${n}</button>`).join('')}</div><button class="btn g" id="tt">Selesai</button>`);
  on('[data-on]',b=>{MUS.on=b.dataset.on==='1';musSave();musGo();isi()});on('[data-l]',b=>{MUS.pil=b.dataset.l;MUS.on=true;musSave();musGo();isi()});$('#vol').oninput=e=>{MUS.vol=+e.target.value;musSave()};on('#tt',()=>{tutup();$('#mus').textContent=MUS.on?'🎵':'🔇'})};isi()}

// ---------- peta kampung ----------
const tegak=()=>innerHeight>innerWidth||innerWidth<700;
const garis=a=>a.map((p,i)=>{if(!i)return `M${p}`;const q=a[i-1],m=(p[0]+q[0])/2;return `C${m} ${q[1]} ${m} ${p[1]} ${p}`}).join('');
const jalan=(a,c,w,d='')=>`<path d="${garis(a)}" fill="none" stroke="${c}" stroke-width="${w}" ${d} stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
function peta(){peta1=true;mood('peta');kepala('Detektif Cilik');const P=TEMPAT.map(t=>t[tegak()?'p':'x']),amb=siapAmbil(),akhir=tempatBuka(S.akhir)?S.akhir:0;
  app.innerHTML=`<div class="map">${svg('0 0 1000 700',PETA,'preserveAspectRatio="xMidYMid slice"')}<svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${jalan(P,'#f3dfae',30)}${jalan(P,'#cfae72',4,'stroke-dasharray="12 16"')}</svg>
   ${TEMPAT.map((p,i)=>{const b=tempatBuka(i);return `<button class="plt" data-i="${i}" style="--x:${P[i][0]}%;--y:${P[i][1]}%">${b?bangunan(i):`<span class="kunci" style="display:block">${bangunan(i)}</span>`}${i===akhir?`<span class="here">${aku_()}</span>`:''}<span class="nm">${b?'':'🔒 '}${p.n}<small>${b?`${banyak(i)} dari ${NK} kasus`:'Belum terbuka'}</small></span></button>`}).join('')}</div>
  <nav class="dock"><button id="ms" class="${amb?'hot':''}"><i>🎯</i>Misi harian${amb?`<span class="dot">${amb}</span>`:''}</button><button id="sd"><i>🧐</i>Siapa Dia?</button><button id="sn"><i>🔐</i>Sandi Rahasia</button><button id="pl"><i>🗂️</i>Pilah Kartu</button><button id="kl"><i>📔</i>Koleksi${S.poin>=20&&S.st.length<48?'<span class="dot">!</span>':''}</button><button id="ak"><i>🕵️</i>Kantorku</button></nav>`;
  on('.plt',b=>{const i=+b.dataset.i;if(!tempatBuka(i))return toast(`Pecahkan 2 kasus di ${TEMPAT[i-1].n} dulu, ya!`);S.akhir=i;save();pindah(()=>daftarKasus(i))});
  on('#ms',()=>pindah(halMisi));on('#sd',()=>pindah(siapaDia));on('#sn',()=>pindah(sandi));on('#pl',()=>pindah(pilah));on('#kl',()=>pindah(()=>koleksi('stiker')));on('#ak',()=>pindah(aku))}
function daftarKasus(i){mood(TEMPAT[i].mood);kepala(TEMPAT[i].n,()=>pindah(peta));const nx=KASUS[i].findIndex((_,j)=>!bt(i,j));
  app.innerHTML=`<div class="gabus"><div class="berkas">${KASUS[i].map((k,j)=>{const b=kasusBuka(i,j),s=bt(i,j);return `<button class="map1 ${b?'':'lock'} ${b&&j===nx?'baru':''}" data-j="${j}"><span class="fo">${muka(k.kl[1],s?'tawa':'sedih')}</span><span><b>${k.t}</b><small>${b?`${j===3?'🔦 Kasus malam':'Kasus '+(j+1)}, dari ${k.kl[0]}`:'🔒 Pecahkan kasus sebelumnya'}</small>${b?`<span class="bt">${bint(s)}</span>`:''}</span></button>`}).join('')}</div></div>`;
  on('.map1',b=>{const j=+b.dataset.j;if(!kasusBuka(i,j))return toast(`Pecahkan “${KASUS[i][j-1].t}” dulu, ya!`);mulaiKasus(i,j)})}

// ---------- satu kasus: laporan, cari petunjuk, papan kasus, pengakuan ----------
let C=null;
const keluar=()=>{const i=C.i;modal('<h2>Tinggalkan kasus ini?</h2><p>Petunjuk yang sudah kamu temukan harus dicari lagi nanti.</p><div class="row mid"><button class="btn w" id="ya">Tinggalkan</button><button class="btn g" id="tdk">Lanjut menyelidiki</button></div>');on('#tdk',tutup);on('#ya',()=>pindah(()=>daftarKasus(i)))};
function mulaiKasus(i,j){C={i,j,k:KASUS[i][j],salah:0,temu:[],malam:j===3,sp:kocok(KASUS[i][j].sp),lk:0,out:[],bantu:{}};pindah(laporan)}
const latar=i=>{const A=ADEGAN[i]();return `<svg class="lt" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${A.b}${A.d}</svg>`};
function laporan(){const k=C.k;mood(C.malam?'malam':TEMPAT[C.i].mood);kepala(k.t,()=>{const i=C.i;pindah(()=>daftarKasus(i))});
  app.innerHTML=`<div class="lpr">${latar(C.i)}<div class="dlg"><div class="tk">${muka(k.kl[1],'sedih')}</div><div class="blk"><span class="sp">${k.kl[0]}</span><p class="is">${k.lap}</p><p class="ty">🔎 ${k.tanya}</p><div class="row"><button class="btn w" id="bc">🔊 Bacakan</button><button class="btn g" id="go">Cari petunjuk!</button></div></div></div></div>`;
  on('#bc',()=>baca(k.lap+' '+k.tanya));on('#go',()=>pindah(adegan))}
function adegan(){const {k,i,j}=C,A=ADEGAN[i](),P=SPOT[j].map(n=>A.s[n]);kepala(k.t,keluar);
  app.innerHTML=`<div class="adg" style="background:${A.w[1]}"><div class="pgg"><svg viewBox="0 0 1200 700" preserveAspectRatio="${tegak()?'xMidYMid meet':'xMidYMid slice'}">${A.b}${k.kz.map((z,n)=>`<g class="pt ${C.temu.includes(n)?'ada':''}" data-p="${n}" transform="translate(${P[n][0]} ${P[n][1]}) rotate(${P[n][2]}) scale(${P[n][3]*1.12})">${IKON[z.j]()}</g>`).join('')}${A.d}<g id="bnt"></g>${k.kz.map((z,n)=>C.temu.includes(n)?'':`<circle class="hit" data-z="${n}" cx="${P[n][0]}" cy="${P[n][1]}" r="58" role="button" aria-label="Petunjuk"/>`).join('')}</svg>${C.malam?'<div class="glp" id="glp"></div>':''}<div class="gel" id="gel" role="status">${C.temu.length?`${3-C.temu.length?`Bagus! Cari ${3-C.temu.length} petunjuk lagi.`:'Semua petunjuk lengkap!'}`:C.malam?'🔦 Geser senter, lalu ketuk 3 petunjuk!':'Ketuk 3 petunjuk yang tersembunyi di sini!'}</div></div>
   <div class="ctt">${k.kz.map((z,n)=>{const m=C.temu.includes(n);return `<button class="slt ${m?'ok':''}" data-s="${n}" ${m?'':'disabled'}>${m?ikonP(z.j)+`<span>${z.n}</span>`:`<span>Petunjuk ${n+1}<br>belum ditemukan</span>`}</button>`}).join('')}${C.temu.length===3?'<button class="btn g denyut" id="pp">Papan kasus ▶</button>':'<button class="btn y s" id="bt">💡 Bantuan</button>'}</div></div>`;
  const pg=$('.pgg');if(C.malam){const g=$('#glp'),gs=e=>{const r=pg.getBoundingClientRect();g.style.setProperty('--mx',e.clientX-r.left+'px');g.style.setProperty('--my',e.clientY-r.top+'px')};if(C.temu.length===3)g.remove();else{pg.onpointerdown=gs;pg.onpointermove=gs}}
  const tj=n=>{const b=$('#bnt');b.innerHTML=`<circle class="cnt" cx="${P[n][0]}" cy="${P[n][1]}" r="56"/>`;if(C.malam&&$('#glp')){const r=pg.getBoundingClientRect(),c=b.firstChild.getBoundingClientRect();$('#glp').style.setProperty('--mx',c.left+c.width/2-r.left+'px');$('#glp').style.setProperty('--my',c.top+c.height/2-r.top+'px')}};
  document.querySelectorAll('.hit').forEach(h=>h.onclick=()=>{sfx('temu');const n=+h.dataset.z;tj(n);nanti(()=>dokumen(n),350)});
  document.querySelectorAll('.pr').forEach(g=>g.onclick=()=>{sfx('benda');g.classList.remove('goy');void g.getBoundingClientRect();g.classList.add('goy');$('#gel').textContent=g.dataset.m});
  on('#bt',()=>{const n=[0,1,2].find(x=>!C.temu.includes(x));if(n!=null)tj(n)});on('[data-s]',b=>dokumen(+b.dataset.s,true));on('#pp',()=>pindah(papanKasus))}
const BARIS=['jadwal','struk','daftar','tiket','kartu','wawancara','pesan','aturan','pengumuman','resep','poster','laporan'];
function kalimat(z){return z.i.map((s,n)=>{const br=s[0]==='/'?'<span class="baru_"></span>':'';s=s.replace(/^\//,'');let k='',h;
  if(s.includes(' | ')){const a=s.split(' | ');k='tb';h=`<span>${olah(a.slice(0,-1).join(', '))}</span><span>${olah(a[a.length-1])}</span>`}
  else if((z.j==='wawancara'||z.j==='pesan')&&/^[^:]{2,22}: /.test(s)){const p=s.indexOf(': '),na=s.slice(0,p),kn=z.j==='wawancara'?na==='Detektif':na!==z.i[0].split(':')[0];k='bic'+(kn?' kn':'');h=`<b>${na}</b>${olah(s.slice(p+2))}`}
  else h=olah(s);return `${br}<span class="kal ${k}" data-n="${n}">${h}</span>`}).join(' ')}
function dokumen(n,ulang){const z=C.k.kz[n],br=BARIS.includes(z.j);let salah=0,uk=0;sfx('kertas');
  const kr=k=>`<div class="krt j-${z.j} ${br?'brs':''} ${k}"><div class="jd">${ikonP(z.j)}<div><small>${JENIS[z.j][1]}</small><b>${z.t}</b></div></div><div>${kalimat(z)}</div></div>`;
  if(ulang){modal(`${kr('')}<div class="tny"><h3>Catatanmu</h3><div class="kmt ya">${z.n}</div><div class="row"><button class="btn w s" id="bc">🔊 Bacakan</button><button class="btn g" id="tt">Tutup</button></div></div>`,'dok');on('#bc',()=>baca(z.t+'. '+z.i.map(polos).join(' ')));return on('#tt',()=>{diam();tutup()})}
  const op=z.o?kocok(z.o.map((t,x)=>[t,x])):z.u?kocok(z.u.map((t,x)=>[t,x])):[];
  modal(`${kr(z.b!=null?'pilihk':'')}<div class="tny"><button class="btn w s" id="bc" style="align-self:flex-start">🔊 Bacakan</button><h3>${z.q}</h3>${op.map(([t,x])=>`<button class="op" data-x="${x}">${t}</button>`).join('')}<div class="kmt" id="km" role="status">${z.b!=null?'👈 Ketuk satu kalimat di dalam bacaan.':z.u?'Ketuk berurutan dari yang pertama.':'Baca dulu, lalu pilih jawabannya.'}</div><button class="btn g" id="ok" hidden>Catat petunjuk ini ▶</button></div>`,'dok');
  on('#bc',()=>baca(z.t+'. '+z.i.map(polos).join(' ')));
  const km=(t,k)=>{$('#km').innerHTML=t;$('#km').className='kmt '+k},kal=x=>$(`.krt [data-n="${x}"]`);
  const benar=()=>{sfx('ok');nilai(z.b!=null?'info':z.u?'urut':'isi',!salah);km(`<b>Tepat!</b> Catatan: ${z.n}`,'ya');$('#ok').hidden=false;$('.krt').classList.remove('pilihk');document.querySelectorAll('.op').forEach(b=>b.disabled=true);$('#ok').scrollIntoView({block:'nearest',behavior:'smooth'})};
  const keliru=()=>{sfx('no');salah++;C.salah++};
  if(z.b!=null)document.querySelectorAll('.krt .kal').forEach(s=>s.onclick=()=>{if(!$('.pilihk')||s.classList.contains('tdk'))return;if(+s.dataset.n===z.b){s.classList.remove('lht');s.classList.add('ya');benar()}else{keliru();s.classList.add('tdk');if(salah>1){kal(z.b).classList.add('lht');km('Baca kalimat yang berwarna kuning. Apakah itu jawabannya?','no')}else km('Belum tepat. Baca pertanyaannya sekali lagi, ya.','no')}});
  else on('.op',b=>{const x=+b.dataset.x;if(b.classList.contains('tdk')||b.classList.contains('ya'))return;
    if(z.u){if(x===uk){b.classList.add('ya');b.innerHTML=`<i>${++uk}</i>${b.textContent}`;if(uk===z.u.length)benar()}else{keliru();km(`Belum. Cari di bacaan: apa yang terjadi ${uk?'setelah itu':'paling awal'}?`,'no')}return}
    if(x===0){b.classList.add('ya');if(z.h!=null)kal(z.h).classList.add('ya');benar()}else{keliru();b.classList.add('tdk');kal(z.h).classList.add('lht');km('Belum tepat. Baca lagi bagian yang berwarna kuning.','no')}});
  on('#ok',()=>{diam();C.temu.push(n);stat().baca++;catat('petunjuk');save();tutup();adegan()})}

function papanKasus(){const k=C.k;mood(C.malam?'malam':TEMPAT[C.i].mood);kepala(k.t,keluar);
  app.innerHTML=`<div class="gabus"><div class="ppn"><div class="nts">${k.kz.map((z,n)=>`<button class="nt" data-s="${n}">${n+1}. ${z.n}</button>`).join('')}</div><div class="krds">${C.sp.map((s,x)=>`<button class="krd" data-x="${x}"><span class="ft">${muka(s[1])}</span><b>${s[0]}</b><span>${s[2]}</span></button>`).join('')}</div><div class="prt" id="prt" role="status"></div></div></div>`;
  on('.nt',b=>dokumen(+b.dataset.s,true));let kunci=false;
  const kata=(h,c='',btn='')=>{$('#prt').className='prt '+c;$('#prt').innerHTML=`${LUP}<div>${h}</div>${btn}`;const r=$('#prt');r.scrollIntoView({block:'nearest'})};
  const babak=()=>{kunci=false;document.querySelectorAll('.nt').forEach((b,n)=>{b.classList.toggle('skr',n===C.lk);b.classList.toggle('sdh',n<C.lk)});
    if(C.lk<3)kata(`Petunjuk ${C.lk+1}: <b>${k.kz[C.lk].n}</b><br>Baca semua keterangan. Ketuk satu yang <b>tidak cocok</b> dengan petunjuk ini.`);
    else{kunci=true;const x=C.sp.findIndex(s=>s[3]<0),b=$(`.krd[data-x="${x}"]`);b.classList.add('pas');sfx('temu');b.scrollIntoView({block:'nearest'});kata(`Hanya <b>${C.sp[x][0]}</b> yang cocok dengan ketiga petunjuk!`,'ya','<button class="btn g" id="lj">Temui ▶</button>');on('#lj',()=>pindah(pengakuan))}};
  let coba=0;
  document.querySelectorAll('.krd').forEach(b=>b.onclick=()=>{if(kunci)return;const s=C.sp[+b.dataset.x];
    if(s[3]===C.lk){kunci=true;sfx('cap');nilai('cocok',!coba);coba=0;b.classList.add('out');b.disabled=true;b.insertAdjacentHTML('beforeend','<span class="cp">Tidak cocok</span>');kata(`<b>Benar!</b> ${s[4]}`,'ya','<button class="btn g" id="lj">Lanjut ▶</button>');on('#lj',()=>{C.lk++;babak()})}
    else{sfx('no');coba++;C.salah++;b.classList.remove('gyg');void b.offsetWidth;b.classList.add('gyg');kata(`${s[0]} <b>cocok</b> dengan petunjuk “${k.kz[C.lk].n}” Coba periksa keterangan yang lain.`,'no')}});
  babak()}
function pengakuan(){const k=C.k,s=k.sp.find(x=>x[3]<0),p=k.pg,nar=!/^k\d/.test(s[1]);let coba=0;mood('menang');kepala(k.t,keluar);
  app.innerHTML=`<div class="lpr">${latar(C.i)}<div class="dlg"><div class="tk">${muka(s[1],'tawa')}</div><div class="blk"><span class="sp">${nar?'Akhir penyelidikan':s[0]}</span><p class="is">${p.t}</p><p class="ty">${p.q}</p><div class="tny" style="margin-top:12px">${kocok(p.o.map((t,x)=>[t,x])).map(([t,x])=>`<button class="op" data-x="${x}">${t}</button>`).join('')}</div><div class="row"><button class="btn w s" id="bc">🔊 Bacakan</button></div></div></div></div>`;
  on('#bc',()=>baca(p.t));on('.op',b=>{if(b.classList.contains('tdk'))return;if(b.dataset.x==='0'){b.classList.add('ya');document.querySelectorAll('.op').forEach(o=>o.disabled=true);sfx('ok');nilai('alasan',!coba);nanti(selesai,700)}else{coba++;C.salah++;sfx('no');b.classList.add('tdk');toast('Belum tepat. Baca lagi ceritanya, ya.')}})}
function selesai(){const {i,j,k}=C,b=C.salah<=1?3:C.salah<=4?2:1,lama=bt(i,j),pl=pangkat(),bd=i<5&&tempatBuka(i+1),td=tamat(i);S.ks[i+'-'+j]=Math.max(lama,b);const dapat=(lama?4:10)+Math.max(0,b-lama)*4,teks=[];
  if(i<5&&!bd&&tempatBuka(i+1))teks.push(`🗺️ ${TEMPAT[i+1].n} sekarang terbuka!`);if(!td&&tamat(i))teks.push(`🎁 Semua kasus di ${TEMPAT[i].n} selesai! Topi baru: ${TOPIW[i+1][1]}.`);if(pangkat()!==pl)teks.push(`🎖️ Pangkatmu naik menjadi ${pangkat()}!`);
  stat().kasus++;catat('kasus');if(b===3)catat('tiga');poin(dapat);save();sfx('menang');confetti();
  modal(`<div class="tk2">${aku_('tawa')}</div><h2>Kasus terpecahkan!</h2><div class="stars">${bint(b)}</div><p>${k.ak}</p><p><b>+${dapat} 🐾</b></p>${teks.map(t=>`<p><b>${t}</b></p>`).join('')}<div class="row mid"><button class="btn w" id="df">Daftar kasus</button>${j<3?'<button class="btn g" id="nx">Kasus berikutnya ▶</button>':'<button class="btn g" id="pt">Kembali ke peta</button>'}</div>${b<3?'<p class="soft" style="margin-top:12px">Main lagi dengan lebih teliti untuk mendapat 3 bintang.</p>':''}`);
  on('#df',()=>pindah(()=>daftarKasus(i)));on('#nx',()=>mulaiKasus(i,j+1));on('#pt',()=>pindah(peta))}

// ---------- permainan kecil ----------
const titik=(n,h)=>`<div class="ttk" aria-label="Soal ${h.length+1} dari ${n}">${[...Array(n)].map((_,i)=>`<i class="${i<h.length?(h[i]?'on':'sk'):''}"></i>`).join('')}</div>`;
function tamatMain(id,benar,n,lagi){const d=4+benar;stat().main++;catat(id);poin(d);save();sfx('menang');if(benar>=n*.7)confetti();modal(`<div class="tk2">${aku_('tawa')}</div><h2>${benar===n?'Sempurna!':'Kerja bagus!'}</h2><p>${benar} dari ${n} benar pada percobaan pertama.</p><p><b>+${d} 🐾</b></p><div class="row mid"><button class="btn w" id="pt">Kembali ke peta</button><button class="btn g" id="lg">Main lagi</button></div>`);on('#pt',()=>pindah(peta));on('#lg',()=>pindah(lagi))}
const RB={pendek:'Rambutnya pendek dan lurus',ikal:'Rambutnya keriting',kuncir:'Rambutnya dikucir dua',kepang:'Rambutnya dikepang dua',panjang:'Rambutnya panjang terurai',botak:'Kepalanya botak'};
const WS=['merah','kuning','hijau','biru','ungu','putih'];
const orAcak=()=>{const h=Math.random()<.28;return {r:h?'h:'+pick(['merah','kuning','hijau','biru','ungu']):pick(Object.keys(RB)),b:pick(WS),k:Math.random()<.5,t:h?null:Math.random()<.5?pick(['merah','kuning','hijau','biru']):null}};
const kunciO=o=>[o.r,o.b,o.k,o.t].join();
function buatSiapa(){const T=orAcak(),L=[T],ada=new Set([kunciO(T)]);let g=0;while(L.length<8&&g++<500){const o={...T},a=orAcak(),n=L.length<5?1:2,f=kocok(['r','b','k','t']).slice(0,n);for(const x of f)o[x]=x==='k'?!T.k:a[x];if(o.r.startsWith('h:'))o.t=null;if(ada.has(kunciO(o)))continue;ada.add(kunciO(o));L.push(o)}
  const kl=[T.r.startsWith('h:')?`Ia memakai kerudung ${T.r.slice(2)}`:RB[T.r],`Bajunya berwarna ${T.b}`,T.k?'Ia memakai kacamata':'Ia tidak memakai kacamata',T.t?`Topinya berwarna ${T.t}`:'Ia tidak memakai topi'];return {T,L:kocok(L),kl:kocok(kl)}}
const BRG=['tas','payung','buku','sepeda','botol minum','jaket','kunci','bola'];
function siapaDia(){mood('jejak');kepala('Siapa Dia?',()=>pindah(peta));const N=5,h=[];
  const soal=()=>{const q=buatSiapa(),br=pick(BRG);let coba=0,kulit=ri(1,4);app.innerHTML=`<div class="page"><div class="mn">${titik(N,h)}<div class="crt"><b>Dicari: pemilik ${br} ini!</b><br>${q.kl.join('. ')}.</div><div class="wjh">${q.L.map((o,x)=>`<button data-x="${x}" aria-label="Orang ${x+1}">${orang(`k${(kulit+x*3)%4+1} ${o.r} b:${o.b} ${o.k?'kacamata':''} ${o.t?'topi:'+o.t:''}`)}</button>`).join('')}</div><div class="row mid"><button class="btn w s" id="bc">🔊 Bacakan</button></div></div></div>`;
    on('#bc',()=>baca(`Dicari, pemilik ${br} ini. ${q.kl.join('. ')}.`));let usai=false;
    on('.wjh button',b=>{if(usai||b.classList.contains('tdk'))return;const o=q.L[+b.dataset.x];if(o===q.T){usai=true;sfx('ok');b.classList.add('ya');b.innerHTML=b.innerHTML.replace(/M89 120Q100 130 111 120/,'M86 118Q100 136 114 118');h.push(!coba);nilai('info',!coba);nanti(()=>h.length<N?soal():tamatMain('siapa',h.filter(Boolean).length,N,siapaDia),900)}
      else{coba++;sfx('no');b.classList.add('tdk');const T=q.T;toast(o.r!==T.r?'Lihat lagi bagian kepalanya.':o.b!==T.b?`Warna bajunya ${o.b}, bukan ${T.b}.`:o.k!==T.k?'Periksa kacamatanya.':'Periksa topinya.')}})};soal()}
function sandi(){mood('buku');kepala('Sandi Rahasia',()=>pindah(peta));const N=3,h=[],kt=kocok(SANDI).slice(0,N);
  const soal=()=>{const [w,...ar]=kt[h.length],hr=[...new Set(w)],lain=kocok([...'ABDEGIKLMNOPRSTU'].filter(c=>!hr.includes(c))).slice(0,Math.max(2,12-hr.length)),sem=kocok([...hr,...lain]).slice(0,12);hr.forEach(c=>{if(!sem.includes(c))sem[sem.findIndex(x=>!hr.includes(x))]=c});const sb=kocok(SIMBOL),mp=Object.fromEntries(sem.map((c,i)=>[c,sb[i]]));let p=0,coba=0;
    app.innerHTML=`<div class="page"><div class="mn">${titik(N,h)}<h2 class="mid" style="text-align:center">Pecahkan sandinya!</h2><div class="snd">${[...w].map((c,i)=>`<div class="${i?'':'sk'}">${mp[c]}<b></b></div>`).join('')}</div><h3>🔑 Kunci sandi</h3><div class="knc">${kocok(sem).map(c=>`<div>${mp[c]} = ${c}</div>`).join('')}</div><div class="hrf">${[...sem].sort().map(c=>`<button data-c="${c}">${c}</button>`).join('')}</div></div></div>`;
    on('[data-c]',b=>{if(p>=w.length)return;const D=document.querySelectorAll('.snd div');if(b.dataset.c===w[p]){D[p].querySelector('b').textContent=w[p];D[p].className='ok';p++;if(p<w.length)D[p].className='sk';else{sfx('temu');nanti(arti,700)}}else{coba++;sfx('no');toast(`Cari gambar ${mp[w[p]]} di kunci sandi.`)}});
    const arti=()=>{modal(`<h2>${w}</h2><p>Apa arti kata ini?</p><div class="tny" style="margin-top:14px">${kocok(ar.map((t,x)=>[t,x])).map(([t,x])=>`<button class="op" data-x="${x}">${t}</button>`).join('')}</div>`);on('.op',b=>{if(b.classList.contains('tdk'))return;if(b.dataset.x==='0'){b.classList.add('ya');document.querySelectorAll('.op').forEach(o=>o.disabled=true);sfx('ok');h.push(!coba);nanti(()=>{tutup();h.length<N?soal():tamatMain('sandi',h.filter(Boolean).length,N,sandi)},800)}else{coba++;sfx('no');b.classList.add('tdk')}})}};soal()}
function pilah(){mood('pasar');kepala('Pilah Kartu',()=>pindah(peta));app.innerHTML=`<div class="page"><h2 style="margin-bottom:16px">Pilih satu tumpukan kartu</h2><div class="pkt">${PAKET.map((p,i)=>`<button data-i="${i}"><i>${p.ic}</i><span><b>${p.n}</b>${p.k}</span></button>`).join('')}</div></div>`;on('[data-i]',b=>pindah(()=>mainPilah(+b.dataset.i)))}
function mainPilah(i){const P=PAKET[i],N=8,q=kocok(P.it).slice(0,N),h=[];kepala(P.n,()=>pindah(pilah));
  const soal=()=>{const [t,a]=q[h.length];let usai=false;app.innerHTML=`<div class="page"><div class="mn">${titik(N,h)}<div class="plh">${t}</div><div class="plb ${P.o.length>2?'e':''}">${P.o.map((o,x)=>`<button class="btn ${P.o.length>2?'b':x?'':'g'}" data-x="${x}">${o}</button>`).join('')}</div><div class="kmt" id="km" role="status">${P.k}</div></div></div>`;
    const lj=()=>h.length<N?soal():tamatMain('pilah',h.filter(Boolean).length,N,()=>mainPilah(i));
    on('.plb .btn',b=>{if(usai)return;usai=true;const ok=+b.dataset.x===a;h.push(ok);sfx(ok?'ok':'no');document.querySelectorAll('.plb .btn').forEach((o,x)=>{if(x!==a)o.disabled=true});$('#km').className='kmt '+(ok?'ya':'no');$('#km').innerHTML=(ok?'<b>Tepat!</b> ':`Jawabannya “${P.o[a]}”. `)+P.w[a];if(ok)nanti(lj,1100);else{$('#km').insertAdjacentHTML('afterend','<div class="row mid"><button class="btn g" id="lj">Lanjut ▶</button></div>');on('#lj',lj)}})};soal()}

// ---------- misi, kotak, koleksi ----------
function halMisi(){mood('peta');const h=misi(),semua=h.ids.every(id=>h.ok[id]),c=S.cap%5,isi=S.cap&&!c&&h.peti?5:c;kepala('Misi Harian',()=>pindah(peta));
  app.innerHTML=`<div class="page"><h2>Tiga misi untuk hari ini</h2><p class="soft">Selesaikan ketiganya untuk membuka satu koper stiker gratis.</p><div class="misi" style="margin-top:14px">${h.ids.map(id=>{const m=MISI.find(x=>x.id===id),p=h.p[id]||0;return `<div><span class="ic">${m.ic}</span><div class="tx">${m.t}<div class="bar"><i style="width:${100*p/m.n}%"></i></div></div>${h.ok[id]?'<b>✅ Diambil</b>':p>=m.n?`<button class="btn y s" data-a="${id}">Ambil 🐾 10</button>`:`<b>${p}/${m.n}</b>`}</div>`}).join('')}</div>
  <div class="row mid" style="margin:18px 0"><button class="btn y" id="pk" ${semua&&!h.peti?'':'disabled'}>${h.peti?'Koper hari ini sudah dibuka':'🎁 Buka koper misi'}</button></div>
  <h3>Cap detektif</h3><p class="soft">Setiap 5 hari misi selesai, kamu mendapat satu piala. Capmu tidak hilang walau ada hari yang terlewat.</p><div class="caps">${[0,1,2,3,4].map(i=>`<span class="${i<isi?'on':''}">${i<isi?'🔎':''}</span>`).join('')}<span class="${isi===5?'on':''}">${PIALA[Math.min(5,isi===5?S.cap/5-1:Math.floor(S.cap/5))]}</span></div></div>`;
  on('[data-a]',b=>{h.ok[b.dataset.a]=true;poin(10);sfx('koin');save();halMisi()});
  on('#pk',()=>{h.peti=true;S.cap++;const md=S.cap%5===0&&S.cap<=30;save();koper(true,()=>{halMisi();if(md){confetti();modal(`<div style="font-size:110px;line-height:1.2">${PIALA[S.cap/5-1]}</div><h2>Piala baru!</h2><p>Kamu sudah menyelesaikan misi di ${S.cap} hari berbeda.</p><div class="row mid"><button class="btn g" id="x">Hore!</button></div>`);on('#x',tutup)}})})}
const KOPER=b=>svg('0 0 200 180',`${b?'<path d="M24 78L10 14H190L176 78Z" fill="#a5663a"/><path d="M36 74L26 26H174L164 74Z" fill="#f8c23a"/>':'<path d="M76 40V24Q76 14 86 14H114Q124 14 124 24V40" fill="none" stroke="#4a2a1f" stroke-width="11"/><rect x="16" y="38" width="168" height="60" rx="12" fill="#b9753f"/>'}<rect x="16" y="78" width="168" height="90" rx="12" fill="#a5663a"/><path d="M46 ${b?78:38}V168M154 ${b?78:38}V168" stroke="#6b3c20" stroke-width="13"/><circle cx="100" cy="88" r="17" fill="#f8c23a" stroke="#c98c12" stroke-width="5"/><path d="M100 82V95" stroke="#4a2a1f" stroke-width="6" stroke-linecap="round"/>`);
function koper(gratis,sesudah){const sisa=STIK.filter(s=>!S.st.includes(s.id));if(!sisa.length){if(gratis){poin(20);save();toast('Semua stiker sudah lengkap! Kamu mendapat 20 jejak.')}return sesudah()}
  if(!gratis){if(S.poin<20)return toast(`Kumpulkan ${20-S.poin} jejak lagi untuk membuka koper.`);poin(-20)}
  const s=pick(sisa);S.st.push(s.id);const penuh=SSET[s.set].it.every((_,j)=>S.st.includes(s.set*8+j));if(penuh)poin(30);save();
  modal(`<h2>Ketuk kopernya!</h2><button id="bp" class="pic" aria-label="Buka koper">${KOPER(false)}</button>`);
  $('#bp').onclick=()=>{sfx('kotak');$('#bp').disabled=true;$('#bp').innerHTML=KOPER(true);setTimeout(()=>{confetti();modal(`<div class="pic">${s.g()}</div><h2>${s.n}</h2><p class="soft">Stiker baru untuk halaman ${SSET[s.set].n}</p>${penuh?'<p><b>Satu halaman lengkap! +30 🐾</b></p>':''}<div class="row mid"><button class="btn g" id="x">Tempel di album</button></div>`);on('#x',()=>{tutup();sesudah()})},500)}}
function koleksi(tab){mood('peta');kepala('Koleksi',()=>pindah(peta));const kt=Object.keys(KATA).sort(),pn=kt.filter(k=>S.kata[k]);
  const isi={stiker:()=>`<div class="row" style="margin-bottom:12px"><button class="btn y" id="bl" ${S.poin<20||S.st.length>=48?'disabled':''}>🎁 Buka koper (20 jejak)</button><span class="soft">Isinya selalu stiker yang belum kamu punya.</span></div>${SSET.map((s,i)=>`<h3>${s.n} (${s.it.filter((_,j)=>S.st.includes(i*8+j)).length} dari 8)</h3><div class="alb s8">${s.it.map((n,j)=>{const q=STIK[i*8+j];return S.st.includes(q.id)?`<div style="background:${s.c}">${q.g()}${n}</div>`:`<div class="no"><div class="sil">${q.g()}</div>Belum ada</div>`}).join('')}</div>`).join('')}`,
   kamus:()=>`<p class="soft">Ketuk kata bergaris titik-titik saat membaca petunjuk. Artinya akan tersimpan di sini.</p><div class="kms">${pn.map(k=>`<div><b>${k}</b>${KATA[k]}</div>`).join('')||'<p>Belum ada kata. Ayo pecahkan satu kasus!</p>'}</div>`,
   piala:()=>`<p class="soft">Satu piala untuk setiap 5 hari misi yang selesai. Kamu sudah menyelesaikan ${S.cap} hari.</p><div class="alb">${PIALA.map((e,i)=>S.cap>=(i+1)*5?`<div><div class="em">${e}</div>${(i+1)*5} hari misi</div>`:`<div class="no"><div class="em">?</div>${(i+1)*5} hari misi</div>`).join('')}</div>`}[tab]();
  app.innerHTML=`<div class="page"><div class="tabs">${[['stiker',`Stiker ${S.st.length}/48`],['kamus',`Kamus ${pn.length}/${kt.length}`],['piala',`Piala ${Math.min(6,Math.floor(S.cap/5))}/6`]].map(([k,n])=>`<button data-t="${k}" class="${k===tab?'on':''}">${n}</button>`).join('')}</div>${isi}</div>`;
  on('.tabs [data-t]',b=>koleksi(b.dataset.t));on('#bl',()=>koper(false,()=>koleksi('stiker')))}

// ---------- kantorku dan orang tua ----------
const pilihWajah=()=>`<div class="pilih">${WAJAH.map((w,i)=>`<button data-w="${i}" class="${i===S.wj?'on':''}" aria-label="Wajah ${i+1}">${orang(`${w} b:${MANTEL[S.mt]} detektif dt:${TOPIW[S.tc][0]}`)}</button>`).join('')}</div>`;
function aku(){mood('peta');kepala('Kantorku',()=>pindah(peta));const nx=PANGKAT.find(p=>p[0]>tot());
  app.innerHTML=`<div class="page"><div class="rias"><div><div class="cermin">${aku_('tawa')}</div><h2 style="margin-top:14px">${pangkat()}</h2><p class="soft">${tot()} dari 24 kasus terpecahkan.${nx?` Pecahkan ${nx[0]-tot()} kasus lagi untuk menjadi ${nx[1]}.`:''}</p></div><div><h3>Wajah</h3>${pilihWajah()}<h3>Warna mantel</h3><div class="warna">${MANTEL.map((c,i)=>`<button data-m="${i}" class="${i===S.mt?'on':''}" style="background:${WR[c]}" aria-label="${c}"></button>`).join('')}</div>
  <h3>Topi detektif</h3><p class="soft">Pecahkan semua kasus di satu tempat untuk mendapat topi baru.</p><div class="pilih">${TOPIW.map(([c,n,p],i)=>{const b=p<0||tamat(p);return `<button data-h="${i}" class="${i===S.tc?'on':''} ${b?'':'no'}"><span class="${b?'':'sil'}">${svg('28 0 144 74',TOPI.detektif(c))}</span>${b?n:TEMPAT[p].n}</button>`}).join('')}</div></div></div><div class="row mid" style="margin-top:26px"><button class="btn b" id="ot">Halaman orang tua</button></div></div>`;
  const lagi=()=>{save();const y=$('.page').scrollTop;aku();$('.page').scrollTop=y};
  on('[data-w]',b=>{S.wj=+b.dataset.w;lagi()});on('[data-m]',b=>{S.mt=+b.dataset.m;lagi()});on('[data-h]',b=>{const i=+b.dataset.h,p=TOPIW[i][2];if(p>=0&&!tamat(p))return toast(`Pecahkan 4 kasus di ${TEMPAT[p].n} dulu, ya!`);S.tc=i;lagi()});on('#ot',()=>pindah(ortu))}
function awal(){modal(`<h2>Halo, Detektif Cilik!</h2><p>Kampung ini penuh teka-teki. Cari petunjuk, baca dengan teliti, lalu temukan jawabannya. Pilih dulu wajahmu:</p>${pilihWajah()}<div class="row mid"><button class="btn g" id="go">Mulai kasus pertama!</button></div>`);on('[data-w]',b=>{S.wj=+b.dataset.w;save();awal()});on('#go',()=>{S.baru=false;save();mulaiKasus(0,0)})}
function ortu(){kepala('Halaman Orang Tua',()=>pindah(aku));const h=stat();
  app.innerHTML=`<div class="page"><h2>Perkembangan belajar</h2><div class="stat"><div><b>${h.kasus}</b>kasus selesai hari ini</div><div><b>${h.baca}</b>bacaan dibaca hari ini</div><div><b>${tot()}/24</b>kasus terpecahkan</div><div><b>${totB()}/72</b>bintang</div></div>
  <h3>Kemampuan membaca</h3><p class="soft">Angka menunjukkan jawaban yang benar pada percobaan pertama.</p><div class="misi" style="margin-top:8px">${Object.entries(KEM).map(([k,[n,d]])=>{const [a,b]=S.kem[k]||[0,0];return `<div><div class="tx">${n}<br><span class="soft">${d}</span><div class="bar"><i style="width:${b?100*a/b:0}%"></i></div></div><b>${b?`${a} dari ${b}`:'Belum dicoba'}</b></div>`}).join('')}</div>
  <h3>Cara mendampingi</h3><p>Biarkan anak membaca sendiri dulu, lalu gunakan tombol Bacakan kalau ia lelah. Saat jawabannya keliru, tanyakan “Kalimat mana yang membuatmu berpikir begitu?” supaya ia terbiasa mencari bukti di dalam bacaan.</p>
  <h3>Materi</h3><p>Bacaan mengikuti Bahasa Indonesia kelas 3 semester 2: poster promosi, resep, pengumuman, kartu nama, kalimat anjuran dan larangan, laporan wawancara, surat, perkenalan, dan informasi pribadi di internet.</p>
  <h3>Hari bermain terakhir</h3><div class="misi" style="margin-top:8px">${Object.entries(S.hist).filter(([,x])=>x.kasus+x.baca+x.main).sort((a,b)=>a[0]<b[0]?1:-1).slice(0,7).map(([d,x])=>`<div><div class="tx">${new Date(d+'T12:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}</div><b>${x.kasus} kasus, ${x.baca} bacaan</b></div>`).join('')||'<p class="soft">Belum ada permainan.</p>'}</div>
  <h3>Pengaturan</h3><div class="row" style="margin-top:10px"><button class="btn b s" id="bk2">${S.buka?'Kunci kembali sesuai urutan':'Buka semua tempat dan kasus'}</button><button class="btn w s" id="rs">Mulai dari awal</button></div><p class="soft" style="margin-top:12px">Kemajuan hanya tersimpan di perangkat dan browser ini, jadi buka selalu dari ikon yang sama.</p></div>`;
  on('#bk2',()=>{S.buka=!S.buka;save();ortu();toast(S.buka?'Semua kasus terbuka.':'Kasus mengikuti urutan lagi.')});
  on('#rs',()=>{modal('<h2>Hapus semua kemajuan?</h2><p>Bintang, jejak, stiker, dan kamus di game ini akan hilang selamanya.</p><div class="row mid"><button class="btn" id="ya">Hapus semua</button><button class="btn g" id="tdk">Batal</button></div>');on('#tdk',tutup);on('#ya',()=>{try{localStorage.removeItem(LS)}catch(e){}location.reload()})})}

let rz,arah=tegak();addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(tegak()!==arah){arah=tegak();if($('#modal').hidden&&(peta1||$('.adg')))layar()}},150)});
document.addEventListener('contextmenu',e=>e.preventDefault());
layar=peta;peta();if(S.baru)awal();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
