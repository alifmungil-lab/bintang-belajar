// Penyimpanan, kerangka layar, jendela, bintang, dan koleksi karya.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const acak=n=>Math.floor(Math.random()*n),pilih=a=>a[acak(a.length)],kocok=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=acak(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KUNCI='bintang-seni-v1';
const S={tetes:0,lv:{},warna:{},tamu:[0],cap:[],misi:null,kar:0,apr:0,buka:false,kenal:false};
try{Object.assign(S,JSON.parse(localStorage.getItem(KUNCI)||'{}'))}catch(e){}
const simpan=()=>{try{localStorage.setItem(KUNCI,JSON.stringify(S))}catch(e){}};
const hariIni=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const benih=t=>{let h=7;for(const c of t)h=(h*31+c.charCodeAt(0))>>>0;return h};

// karya disimpan di IndexedDB karena gambarnya besar
let KARYA=[],DB=null,DRAF=null;
const dbSiap=new Promise(ok=>{try{const r=indexedDB.open('bintang-seni',1);r.onupgradeneeded=()=>{r.result.createObjectStore('karya',{keyPath:'id'});r.result.createObjectStore('lain')};
  r.onsuccess=()=>{DB=r.result;const t=DB.transaction(['karya','lain']),a=t.objectStore('karya').getAll(),b=t.objectStore('lain').get('draf');t.oncomplete=()=>{KARYA=a.result.sort((x,y)=>x.id-y.id);DRAF=b.result||null;ok()};t.onerror=()=>ok()};r.onerror=()=>ok()}catch(e){ok()}setTimeout(ok,2500)});
function dbTulis(st,f){return new Promise(ok=>{if(!DB)return ok(false);try{const t=DB.transaction(st,'readwrite');f(t.objectStore(st));t.oncomplete=()=>ok(true);t.onerror=t.onabort=()=>ok(false)}catch(e){ok(false)}})}
function simpanDraf(d){DRAF=d;return dbTulis('lain',o=>d?o.put(d,'draf'):o.delete('draf'))}
async function pajang(img,jenis,judul){let id=Date.now();while(KARYA.some(k=>k.id===id))id++;const k={id,img,jenis,judul,tgl:new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),b:acak(BINGKAI.length)};KARYA.push(k);S.kar++;simpan();
  const ok=await dbTulis('karya',o=>o.put(k));catat('karya');sfx('koin');toast(ok?'Karyamu sudah tergantung di Museumku!':'Karya tampil sekarang, tetapi perangkat ini tidak bisa menyimpannya.');return k}
const BINGKAI=['#f4b942','#8a5a33','#e5322d','#1f5fd0','#2fa24a','#25324a'];
// svg → gambar
function svgImg(s,w,h){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace('<svg ',`<svg width="${w}" height="${h}" `))})}
async function svgJpg(s,w,h,bg='#fff'){const i=await svgImg(s,w,h),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,w,h);g.drawImage(i,0,0,w,h);return c.toDataURL('image/jpeg',.9)}

// kerangka
let bersih=null,balik=null,bacaan='';
function layar(judul,ke,html,m,kelas=''){if(bersih){const b=bersih;bersih=null;b()}if(window.speechSynthesis)speechSynthesis.cancel();tutup();balik=ke;
  $('#head').innerHTML=`${ke?'<button class="pill" data-a="balik" aria-label="Kembali">◀</button>':''}<h1>${judul}</h1><span class="pill" id="tts"></span><button class="pill" data-a="musik" aria-label="Musik dan suara">🎵</button>`;
  $('#app').className=kelas;$('#app').innerHTML=html;tetes();if(m)mood(m)}
const tetes=()=>{const t=$('#tts');if(t)t.innerHTML=`<i class="tt"></i>${S.tetes}`};
function tambah(n){S.tetes+=n;simpan();tetes()}
let tT;function toast(t){const e=$('#toast');e.textContent=t;e.className='on';clearTimeout(tT);tT=setTimeout(()=>e.className='',2600)}
function jendela(h,kelas=''){const m=$('#modal');m.hidden=false;m.innerHTML=`<div class="win ${kelas}">${h}</div>`;m.scrollTop=0}
const tutup=()=>{$('#modal').hidden=true;$('#modal').innerHTML=''};
// satu pintu untuk semua tombol: data-a = nama aksi, data-v = nilai
const AKSI={balik:()=>{sfx('tap');balik&&balik()},tutup:()=>{sfx('tap');tutup()},baca:()=>baca(bacaan)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=AKSI[b.dataset.a];if(f)f(b.dataset.v,b,e)});
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('dblclick',e=>e.preventDefault());
function konfeti(){for(let i=0;i<26;i++){const d=document.createElement('i');d.className='conf';d.style.cssText=`left:${acak(100)}vw;background:${pilih(['#e5322d','#ffd21f','#1f5fd0','#2fa24a','#f5841f','#7b3fa8'])};animation-delay:${Math.random()*.8}s;width:${10+acak(14)}px;height:${10+acak(14)}px`;document.body.append(d);setTimeout(()=>d.remove(),3400)}}

// papan permainan: kiri = tempat bermain, kanan = petunjuk dan alat
const papan=(kiri,kanan,k='')=>`<div class="main ${k}"><section class="kiri">${kiri}</section><section class="krj">${kanan}</section></div>`;
const tanya=t=>{bacaan=t;return `<div class="tny"><p id="ty">${t}</p><button class="spk" data-a="baca" aria-label="Bacakan">🔊</button></div>`};
const setTanya=t=>{bacaan=t;const e=$('#ty');if(e)e.innerHTML=t};
const pesan=(t,k='')=>{const e=$('#ps');if(!e)return;e.className='psn '+k;e.innerHTML=t;e.hidden=!t};
const PSN='<div id="ps" class="psn" role="status" hidden></div>';
const babak=(i,n)=>`<div class="bbk" aria-label="Babak ${i+1} dari ${n}">${Array.from({length:n},(_,k)=>`<i class="${k<i?'ok':k===i?'on':''}"></i>`).join('')}</div>`;

// tingkat
const jml=r=>r==='gambar'?GMB.length:({warna:LV_W,cetak:LV_C,ruang:LV_R,bentuk:LV_B})[r].length;
const lvs=r=>S.lv[r]||(S.lv[r]={});
const beres=r=>Object.keys(lvs(r)).length;
const terbuka=(r,i)=>S.buka||i<=beres(r)+1||lvs(r)[i];
const totalBintang=()=>Object.keys(RUANG).reduce((a,r)=>a+Object.values(lvs(r)).reduce((x,y)=>x+y,0),0);
const bintang=n=>`<span class="stars" aria-label="${n} bintang">${[1,2,3].map(i=>i<=n?'<b>★</b>':'★').join('')}</span>`;
let HASIL=null;
function selesai(r,i,salah,o){const b=salah<=1?3:salah<=4?2:1,lama=lvs(r)[i]||0,dulu=beres(r),hadiah=2+Math.max(0,b-lama)*2;if(b>lama)S.lv[r][i]=b;S.tetes+=hadiah;simpan();tetes();
  catat('r:'+r);catat('bintang',b);sfx('menang');mood('menang');konfeti();HASIL={r,i,...o};
  const pulih=!dulu?`Warna mulai kembali ke ${RUANG[r].n}!`:beres(r)===jml(r)&&dulu<jml(r)?`${RUANG[r].n} sudah berwarna sepenuhnya!`:'';
  jendela(`<div class="hsl">${o.html}</div><h2>${o.judul}</h2>${bintang(b)}<p class="soft"><i class="tt"></i> +${hadiah} tetes cat${pulih?`<br><b>${pulih}</b>`:''}</p><div class="row mid">${o.img?'<button class="btn y" data-a="pajangHasil">🖼️ Pajang di Museumku</button>':''}<button class="btn b" data-a="lanjutHasil">${i+1<jml(r)?'Tantangan berikutnya':'Kembali ke '+RUANG[r].n}</button><button class="btn w" data-a="keRuang" data-v="${r}">Daftar</button></div>`)}
AKSI.pajangHasil=async(v,b)=>{b.disabled=true;const d=typeof HASIL.img==='function'?await HASIL.img():HASIL.img;await pajang(d,HASIL.jenis,HASIL.nama||HASIL.judul);b.textContent='✓ Sudah dipajang'};
AKSI.lanjutHasil=()=>{const {r,i}=HASIL;sfx('tap');i+1<jml(r)?mulai(r,i+1):keRuang(r)};
AKSI.keRuang=v=>{sfx('tap');keRuang(v)};
AKSI.main=v=>{const [r,i]=v.split(':');if(!terbuka(r,+i)){sfx('no');return toast('Selesaikan tantangan sebelumnya dulu, ya.')}sfx('tap');mulai(r,+i)};
AKSI.bebas=v=>{sfx('tap');BEBAS[v]()};
const MAIN={},BEBAS={},KARTU={};
const mulai=(r,i)=>MAIN[r](i);
const INFO_B={warna:['Campur Bebas','Temukan 24 warna rahasia'],cetak:['Kain Buatanku','Rancang cap dan kainmu sendiri'],ruang:['Diorama Bebas','Susun pemandangan sendiri'],bentuk:['Patung Bebas','Bangun apa saja dari kubus'],gambar:['Kanvas Bebas','Gambar sesukamu']};
function keRuang(r){const R=RUANG[r];layar(R.n,rumah,`<div class="page"><div class="rgk"><button class="bbs" style="--w:${R.w}" data-a="bebas" data-v="${r}"><span>${BGN[r]()}</span><b>${INFO_B[r][0]}</b><small>${INFO_B[r][1]}</small></button>
 <div class="lvl">${Array.from({length:jml(r)},(_,i)=>{const b=lvs(r)[i],t=terbuka(r,i);return `<button class="lv ${t?'':'no'} ${!b&&t&&i===beres(r)?'nx':''}" style="--w:${R.w}" data-a="main" data-v="${r}:${i}"><span class="gb">${t?KARTU[r](i,b):'<em>🔒</em>'}</span><b>${i+1}. ${NAMA_L(r,i)}</b>${b?bintang(b):'<span class="stars">★★★</span>'}</button>`}).join('')}</div></div></div>`,r)}
const JUDUL_T={pola:'Lengkapi pola',ukir:'Ukir cap',sim:'Simetri',jauh:'Jauh atau dekat?',ukur:'Ukuran yang pas',tata:'Depan dan belakang',salin:'Tiru patung',tampak:'Dari tiga arah',hitung:'Hitung kubus'};
function NAMA_L(r,i){if(r==='warna')return LKS[i][0];if(r==='gambar')return GMB[i][0];const L=({cetak:LV_C,ruang:LV_R,bentuk:LV_B})[r][i];return L.t==='salin'?PTG[L.p][0]:L.t==='sim'?SIM[L.k].n:JUDUL_T[L.t]}

// misi harian
function misi(){const h=hariIni();if(!S.misi||S.misi.h!==h){let b=benih(h);const a=[...MISI.keys()],p=[];while(p.length<3){b=(b*1103515245+12345)>>>0;p.push(a.splice((b>>>8)%a.length,1)[0])}S.misi={h,p,n:[0,0,0],u:0};simpan()}return S.misi}
function catat(k,n=1){const m=misi();m.p.forEach((q,i)=>{const M=MISI[q];if(M[0]!==k||m.n[i]>=M[1])return;m.n[i]=Math.min(M[1],m.n[i]+n);if(m.n[i]>=M[1]){S.tetes+=5;setTimeout(()=>{sfx('koin');toast('Misi selesai! '+M[3])},900)}});
  if(!m.u&&m.p.every((q,i)=>m.n[i]>=MISI[q][1])){m.u=1;S.tetes+=10;setTimeout(()=>toast('Semua misi hari ini selesai! +10 tetes cat'),3600)}simpan();tetes()}
