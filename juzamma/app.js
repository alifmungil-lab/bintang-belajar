// Kerangka: penyimpanan, taman (rumah), halaman surat, misi harian, tamu taman, halaman orang tua.
const $=q=>document.querySelector(q),app=$('#app'),LS='juzamma-v1';
const hari=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const tambahHari=n=>{const d=new Date();d.setDate(d.getDate()+n);return hari(d)};
const BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const tanggal=t=>{if(t===tambahHari(1))return 'besok';const [y,m,d]=t.split('-');return `${+d} ${BLN[m-1]}${+y!==new Date().getFullYear()?' '+y:''}`};
let S={p:{},embun:0,har:null,hist:{},latin:true,arti:true,ulang:2,cepat:1,rekam:false,nada:true,akhir:null,tamu:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
const P=n=>S.p[n]||(S.p[n]={t:{},h:{},m:{},hafal:null,lvl:0,next:null,perlu:[]});
let GEN=0,BERES=null;
function pindah(f){GEN++;const b=BERES;BERES=null;if(b)b();diam();$('#modal').hidden=true;app.scrollTop=0;f();app.scrollTop=0}
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),3200)}
const bint=(n,k=3)=>`<span class="bt" role="img" aria-label="${n} dari ${k} bintang"><b>${'★'.repeat(n)}</b>${'★'.repeat(k-n)}</span>`;
function modal(h){$('#modal').innerHTML=`<div class="win" role="dialog" aria-modal="true">${h}</div>`;$('#modal').hidden=false}
const tutup=()=>{$('#modal').hidden=true};
function kepala(j,balik){$('#head').innerHTML=`${balik?'<button class="pill" id="bk" aria-label="Kembali">‹</button>':''}<h1>${j}</h1><span class="pill" aria-label="${S.embun} tetes embun">💧 <span id="em">${S.embun}</span></span>${balik?'':'<button class="pill" id="ot">Orang tua</button>'}`;if(balik)$('#bk').onclick=()=>{nada('ketuk');balik()};else $('#ot').onclick=()=>pindah(ortu)}

// ---------- kemajuan ----------
function tahap(n){const p=S.p[n];if(!p)return 0;if(p.hafal)return 3;const b=cari(n).bag.length,x=['t','h','m'].map(j=>Object.keys(p[j]).length);return x[0]>=b&&x[1]>=b?2:x[0]+x[1]+x[2]>0?1:0}
const haus=n=>{const p=S.p[n];return !!(p&&p.hafal&&p.next<=hari())};
const daftarHaus=()=>SURAT.filter(s=>haus(s.n)).sort((a,b)=>P(a.n).next<P(b.n).next?-1:1);
const NAMA={t:'Tirukan',h:'Hafalkan',m:'Main'};
const jalankan=(n,b,j)=>pindah(()=>{S.akhir=n;save();({t:tirukan,h:hafalkan,m:permainan})[j](n,b)});
function berikut(n){const s=cari(n),p=S.p[n]||{t:{},h:{},m:{}};if(p.hafal)return null;for(let b=0;b<s.bag.length;b++)for(const j of 'thm')if(!p[j][b])return {b,j};return {setor:true}}
function lanjutan(){let s=S.akhir&&cari(S.akhir);if(!s||P(s.n).hafal)s=SURAT.find(x=>!P(x.n).hafal&&tahap(x.n)>0)||SURAT.find(x=>!P(x.n).hafal);if(!s)return null;return {s,...berikut(s.n)}}
const sebut=k=>k.setor?'Siap setoran':`${NAMA[k.j]}${k.s.bag.length>1?`, bagian ${k.b+1}`:''}`;
const mulaiKe=k=>k.setor?pindah(()=>setoran(k.s.n)):jalankan(k.s.n,k.b,k.j);
function beres(n,b,j,bt){const p=P(n),baru=!p[j][b];p[j][b]=Math.max(p[j][b]||0,bt);S.akhir=n;const e=(baru?3:1)+bt;catat(j==='m'?'main':'latih');if(j==='t')catat('dengar');tambahEmbun(e);nada('mekar');
  pindah(()=>{const s=cari(n),k=berikut(n);kepala(s.nama,()=>pindah(()=>surat(n)));
   app.innerHTML=`<div class="hal sempit tengah"><div class="besar mekar">${tanaman(n,tahap(n),haus(n))}</div><h2>${{t:'Tirukan selesai!',h:'Hafalan bertambah!',m:'Permainan selesai!'}[j]}</h2>${bint(bt)}<p class="soft">${s.nama}, ayat ${s.bag[b][0]} sampai ${s.bag[b][1]}</p><p class="emb">💧 +${e} embun</p>
    <div class="row mid"><button class="btn w" id="sr">Halaman surat</button>${k?`<button class="btn" id="nx">${k.setor?'Setoran':NAMA[k.j]+(s.bag.length>1&&k.b!==b?` bagian ${k.b+1}`:'')} ›</button>`:'<button class="btn" id="tm">Ke taman</button>'}</div></div>`;
   $('#sr').onclick=()=>pindah(()=>surat(n));if(k)$('#nx').onclick=()=>mulaiKe({s,...k});else $('#tm').onclick=()=>pindah(taman);cekTamu()})}

// ---------- misi harian ----------
const MISI={dengar:'Dengarkan atau tirukan ayat',latih:'Selesaikan satu latihan hafalan',main:'Selesaikan satu permainan',ulang:'Siram satu surat yang haus',kuis:'Selesaikan kuis taman'};
function misi(){const d=hari();if(!S.har||S.har.d!==d){S.har={d,ids:['dengar',daftarHaus().length?'ulang':'latih',new Date().getDate()%2?'main':'kuis'],ok:{}};save()}return S.har}
function catat(id){S.hist[hari()]=(S.hist[hari()]||0)+1;const h=misi();if(h.ids.includes(id)&&!h.ok[id]){h.ok[id]=1;S.embun+=5;setTimeout(()=>toast('Misi selesai: '+MISI[id]+'. +5 embun'),500)}save()}
function tambahEmbun(n){S.embun+=n;const e=$('#em');if(e)e.textContent=S.embun;save()}
const beruntun=()=>{let n=0,d=new Date();if(!S.hist[hari(d)])d.setDate(d.getDate()-1);while(S.hist[hari(d)]){n++;d.setDate(d.getDate()-1)}return n};

// ---------- tamu taman (stiker) ----------
const TAMU=[['🦋','Kupu-kupu'],['🐞','Kepik'],['🐝','Lebah'],['🐌','Siput'],['🐦','Burung pipit'],['🐇','Kelinci'],['🐢','Kura-kura'],['🌈','Pelangi'],['🦗','Belalang'],['🐿️','Tupai'],['🕊️','Merpati'],['🐸','Katak'],['🦔','Landak'],['🍄','Jamur'],['🐥','Anak ayam'],['🦎','Kadal'],['🐈','Kucing'],['🦉','Burung hantu'],['🦆','Bebek'],['⛲','Air mancur'],['🦜','Burung nuri'],['🐜','Semut'],['🦢','Angsa'],['🌙','Bulan sabit'],['🦚','Merak'],['🐠','Ikan kolam'],['🦌','Rusa'],['🏮','Lentera'],['🐑','Domba'],['🌻','Bunga matahari'],['🦩','Flamingo'],['🐪','Unta'],['🌴','Pohon kurma'],['🦒','Jerapah'],['🐘','Gajah'],['⭐','Bintang']];
const PERTAMU=15;
function cekTamu(){const k=Math.min(TAMU.length,Math.floor(S.embun/PERTAMU));if(k<=S.tamu)return;const b=TAMU.slice(S.tamu,k);S.tamu=k;save();const g=GEN;setTimeout(()=>{if(g!==GEN)return;modal(`<h2>${b.length>1?'Tamu baru datang!':'Ada tamu baru!'}</h2><div class="tamubaru">${b.map(t=>`<div><i>${t[0]}</i><b>${t[1]}</b></div>`).join('')}</div><p class="soft">Tamanmu makin ramai karena kamu rajin.</p><button class="btn" id="tt">Selamat datang</button>`);$('#tt').onclick=tutup},900)}
function halTamu(){kepala('Tamu taman',()=>pindah(taman));app.innerHTML=`<div class="hal"><p class="soft">${S.tamu} dari ${TAMU.length} tamu sudah datang. ${S.tamu<TAMU.length?`Kumpulkan ${(S.tamu+1)*PERTAMU-S.embun} embun lagi untuk tamu berikutnya.`:'Semua tamu sudah di sini!'}</p><div class="tamus">${TAMU.map((t,i)=>i<S.tamu?`<div class="tm ada"><i>${t[0]}</i><b>${t[1]}</b></div>`:'<div class="tm"><i>?</i><b>Belum datang</b></div>').join('')}</div></div>`}

// ---------- taman ----------
function taman(){kepala('Taman Juz Amma');const k=lanjutan(),h=daftarHaus(),m=misi(),nH=SURAT.filter(s=>P(s.n).hafal).length,r=beruntun();let ti=0;
  app.innerHTML=`<div class="taman"><aside>
    ${k?`<button class="utama" id="lj"><span class="mini">${tanaman(k.s.n,tahap(k.s.n))}</span><span><small>${tahap(k.s.n)?'Lanjutkan':'Mulai dari sini'}</small><b>${k.s.nama}</b><span>${sebut(k)}</span></span></button>`:'<div class="utama"><span><b>Semua surat sudah mekar!</b><span>Jaga dengan muraja\'ah, ya.</span></span></div>'}
    <button class="siram ${h.length?'ada':''}" id="sm"><i>💧</i><span><b>${h.length?`${h.length} surat haus`:"Muraja'ah"}</b><span>${h.length?`Siram ${h[0].nama} dengan membacanya lagi`:nH?'Semua bunga masih segar':'Surat yang sudah hafal akan diulang di sini'}</span></span></button>
    <section class="misi"><h3>Misi hari ini</h3>${m.ids.map(id=>`<p class="${m.ok[id]?'ok':''}"><i>${m.ok[id]?'✓':''}</i>${MISI[id]}</p>`).join('')}</section>
    <div class="dua kcl"><button class="pil" id="kz"><b>Kuis taman</b><span>Tebak dan sambung ayat</span></button><button class="pil" id="tu"><b>Tamu taman</b><span>${S.tamu} dari ${TAMU.length} datang</span></button></div>
   </aside><section class="rak"><div class="papan"><b>${nH} dari ${SURAT.length} surat mekar</b>${r>1?`<span>${r} hari berturut-turut</span>`:'<span>Ketuk pot untuk membuka surat</span>'}</div><div class="pots">${SURAT.map(s=>{const t=tahap(s.n),w=haus(s.n),g=t===3&&ti<S.tamu?TAMU[ti++][0]:'';return `<button class="pot" data-n="${s.n}" aria-label="${s.nama}, ${s.ayat.length} ayat, ${w?'perlu muraja\'ah':['belum mulai','sedang belajar','hampir hafal','sudah hafal'][t]}">${g?`<i class="tamu">${g}</i>`:''}${w?'<i class="tetes">💧</i>':''}${tanaman(s.n,t,w)}<span class="lbl"><b>${s.nama}</b><small>${s.ayat.length} ayat</small></span></button>`}).join('')}</div></section></div>`;
  if(k)$('#lj').onclick=()=>{nada('ketuk');mulaiKe(k)};
  $('#sm').onclick=()=>h.length?pindah(()=>setoran(h[0].n)):toast('Belum ada surat yang perlu disiram hari ini.');
  $('#kz').onclick=()=>pindah(kuis);$('#tu').onclick=()=>pindah(halTamu);
  document.querySelectorAll('.pot').forEach(b=>b.onclick=()=>{nada('ketuk');pindah(()=>surat(+b.dataset.n))})}

// ---------- halaman surat ----------
function surat(n){const s=cari(n),p=P(n),t=tahap(n),k=berikut(n),w=haus(n);let main=0;
  kepala(s.nama,()=>pindah(taman));
  const st=!Object.keys(p.t).length&&!p.hafal?'Benih baru. Yuk mulai menanam!':w?'Haus! Waktunya dibaca lagi.':p.hafal?`Sudah hafal. Muraja'ah berikutnya ${tanggal(p.next)}.`:t===2?'Kuncupnya siap mekar. Ayo setoran!':'Sedang tumbuh.';
  app.innerHTML=`<div class="surat"><aside><div class="kenal"><div class="besar">${tanaman(n,t,w)}</div><div><p class="nmar" lang="ar" dir="rtl">سورة ${s.arab}</p><p class="soft">${s.arti} · ${s.turun} · ${s.ayat.length} ayat</p><p class="st">${st}</p></div></div><p class="ringkas">${ISI[n]}</p>
   <div class="langkah">${s.bag.map(([d,e],b)=>`<div class="bg"><h3>${s.bag.length>1?`Bagian ${b+1}`:'Seluruh surat'}<small>ayat ${d} sampai ${e}</small></h3><div class="tiga">${[...'thm'].map(j=>`<button data-b="${b}" data-j="${j}" class="${k&&k.b===b&&k.j===j?'kini':''} ${p[j][b]?'sdh':''}"><b>${NAMA[j]}</b>${bint(p[j][b]||0)}</button>`).join('')}</div></div>`).join('')}
    ${p.perlu.length?`<button class="pil penuh" id="pr"><b>Latih ayat ${p.perlu.join(', ')}</b><span>Ayat yang tersendat saat setoran</span></button>`:''}
    <button class="btn penuh ${p.hafal||(k&&k.setor)?'':'w'}" id="so">${w?'💧 Siram dengan bacaan':p.hafal?"Muraja'ah sekarang":'Setoran satu surat'}</button></div></aside>
   <section class="baca"><div class="alat"><button class="btn b" id="pl">▶ Dengarkan surat</button><label class="cek"><input type="checkbox" id="ltn" ${S.latin?'checked':''}> Latin</label><label class="cek"><input type="checkbox" id="art" ${S.arti?'checked':''}> Arti</label><label class="cek"><input type="checkbox" id="pln" ${S.cepat<1?'checked':''}> Pelan</label></div>
    <div class="mushaf" id="isi"></div></section></div>`;
  const isi=()=>{$('#isi').innerHTML=`<p class="ar bas" lang="ar" dir="rtl">${BASMALAH[0]}</p>`+s.ayat.map((_,i)=>`<div class="ay" role="button" tabindex="0" data-a="${i+1}">${ayatHtml(s,i+1)}${(n===84&&i===20)||(n===96&&i===18)?'<p class="sjd">Ayat sajdah: disunahkan sujud tilawah setelah membacanya.</p>':''}</div>`).join('');
    document.querySelectorAll('.ay').forEach(b=>{b.onclick=()=>mulai(+b.dataset.a,false);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}}})};
  const tanda=a=>{document.querySelectorAll('#isi .kini').forEach(x=>x.classList.remove('kini'));const x=a===0?$('#isi .bas'):a?$(`.ay[data-a="${a}"]`):null;if(x){x.classList.add('kini');const r=x.getBoundingClientRect(),q=(getComputedStyle($('#isi')).overflowY==='auto'?$('#isi'):app).getBoundingClientRect();if(r.top<q.top+10||r.bottom>q.bottom-10)x.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}};
  const stop=()=>{main++;diam();tanda(null);$('#pl').textContent='▶ Dengarkan surat'};
  async function mulai(a,terus){const m=++main,g=GEN,ya=()=>m===main&&g===GEN;$('#pl').textContent='■ Berhenti';if(terus){tanda(0);if(await basmalah()!==true||!ya()){if(ya())stop();return}}
    for(;a<=s.ayat.length;a++){tanda(a);if(a<s.ayat.length)siapkan(n,a+1,Math.min(a+2,s.ayat.length));if(await baca(n,a)!==true||!ya()){if(ya())stop();return}if(!terus)break}
    if(ya()){stop();if(terus){catat('dengar');tambahEmbun(1)}}}
  isi();siapkan(n,1,Math.min(3,s.ayat.length));
  $('#pl').onclick=()=>$('#pl').textContent.startsWith('■')?stop():mulai(1,true);
  $('#ltn').onchange=e=>{S.latin=e.target.checked;save();isi()};$('#art').onchange=e=>{S.arti=e.target.checked;save();isi()};$('#pln').onchange=e=>{S.cepat=e.target.checked?.8:1;A.playbackRate=S.cepat;save()};
  document.querySelectorAll('.tiga button').forEach(b=>b.onclick=()=>{nada('ketuk');jalankan(n,+b.dataset.b,b.dataset.j)});
  if($('#pr'))$('#pr').onclick=()=>pindah(()=>hafalkan(n,0,p.perlu));$('#so').onclick=()=>pindah(()=>setoran(n))}

// ---------- orang tua ----------
async function jumlahSuara(){try{const c=await caches.open(SUARA_CACHE);return (await c.keys()).length}catch(e){return 0}}
function ortu(){kepala('Untuk Ayah dan Ibu',()=>pindah(taman));const semua=SURAT.flatMap(s=>s.ayat.map((_,i)=>[s.n,i+1])).concat([[1,1]]);
  app.innerHTML=`<div class="hal ortu">
   <section><h2>Cara memakai</h2><p>Satu surat dibagi menjadi bagian kecil. Anak mendengar dan menirukan, menghafal saat kata ditutup sedikit demi sedikit, lalu bermain. Setelah semua bagian selesai, simaklah setorannya. Bunga mekar setelah setoran lancar, lalu "haus" lagi setelah 1, 3, 7, 14, dan 30 hari sebagai pengingat muraja'ah.</p><p>Aplikasi ini tidak bisa menilai tajwid. Tetap perlu guru atau orang tua yang menyimak.</p></section>
   <section><h2>Surat yang sudah hafal</h2><p>Centang surat yang sudah dihafal anak sebelum memakai aplikasi, supaya langsung masuk jadwal muraja'ah. Menghapus centang mengembalikan surat ke tahap belajar.</p><div class="ceks">${SURAT.map(s=>`<label class="cek"><input type="checkbox" data-h="${s.n}" ${P(s.n).hafal?'checked':''}> ${s.nama}</label>`).join('')}</div></section>
   <section><h2>Suara tanpa internet</h2><p id="un">Rekaman yang pernah diputar tersimpan otomatis. Unduh semuanya (sekitar 20 MB) supaya aplikasi bisa dipakai tanpa internet.</p><button class="btn b" id="ud">Unduh semua suara</button></section>
   <section><h2>Pengaturan</h2><label class="cek"><input type="checkbox" id="nd" ${S.nada?'checked':''}> Nada kecil saat menjawab</label><p class="soft">Tidak ada musik latar, supaya bacaan Al-Qur'an terdengar jelas.</p><button class="btn w" id="hp">Hapus semua kemajuan</button></section>
   <section class="sumber"><h2>Sumber</h2><p><b>Teks Arab, Latin, dan terjemahan:</b> Kementerian Agama RI, quran.kemenag.go.id, diambil melalui paket data quran-pack. Teks Arab dicocokkan dengan mushaf Tanzil. Sembilan salah ketik pada teks Latin sumber sudah dibetulkan.</p><p><b>Suara:</b> Syekh Ali Al-Hudhaify, riwayat Hafs, terbitan King Fahd Glorious Qur'an Printing Complex, Madinah (qurancomplex.gov.sa), yang disediakan gratis untuk umum. Hening di awal dan akhir rekaman dipotong.</p><p><b>Ringkasan isi surat</b> ditulis untuk aplikasi ini berdasarkan terjemahan, bukan tafsir resmi.</p><p><b>Huruf:</b> Scheherazade New, Andika, dan Grandstander (SIL Open Font License).</p></section></div>`;
  document.querySelectorAll('[data-h]').forEach(c=>c.onchange=()=>{const p=P(+c.dataset.h);if(c.checked){p.hafal=hari();p.lvl=1;p.next=tambahHari(1+[...document.querySelectorAll('[data-h]:checked')].length%4)}else{p.hafal=null;p.next=null;p.lvl=0}save()});
  $('#nd').onchange=e=>{S.nada=e.target.checked;save()};
  jumlahSuara().then(j=>{if(j>=semua.length&&$('#un')){$('#un').textContent='Semua suara sudah tersimpan di perangkat ini.';$('#ud').hidden=true}});
  $('#ud').onclick=async()=>{const g=GEN,b=$('#ud');if(!window.caches){toast('Peramban ini tidak bisa menyimpan suara.');return}b.disabled=true;let j=0,gagal=0;const a=[...semua],c=await caches.open(SUARA_CACHE);
    await Promise.all([...Array(6)].map(async()=>{while(a.length&&g===GEN){const [s,y]=a.shift(),u=new URL(berkas(s,y),location).pathname;try{if(!await c.match(u)){const r=await fetch(u);if(!r.ok)throw 0;if(!await c.match(u))await c.put(u,r)}}catch(e){gagal++}j++;if(g===GEN)b.textContent=`Mengunduh ${Math.round(j/semua.length*100)}%`}}));
    if(g!==GEN)return;b.disabled=false;if(gagal){b.textContent='Coba lagi';$('#un').textContent=`${gagal} rekaman belum terunduh. Periksa internet, lalu coba lagi.`}else{b.hidden=true;$('#un').textContent='Semua suara sudah tersimpan di perangkat ini.'}};
  $('#hp').onclick=()=>{modal('<h2>Hapus semua kemajuan?</h2><p>Bunga, bintang, embun, dan tamu akan kembali ke awal. Ini tidak bisa dibatalkan.</p><div class="row mid"><button class="btn w" id="bt">Batal</button><button class="btn" id="ya">Hapus</button></div>');$('#bt').onclick=tutup;$('#ya').onclick=()=>{localStorage.removeItem(LS);location.reload()}}}

taman();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
