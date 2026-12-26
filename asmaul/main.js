const $=s=>document.querySelector(s),app=$('#app'),modal=$('#modal');
const acak=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const hari=(d=0)=>{const t=new Date();t.setDate(t.getDate()+d);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* simpanan */
const KUNCI='bintang-asmaul-v1',AWAL=()=>({b:{},j:{},u:{},bt:0,dapat:0,stk:[],salah:{},buka:false,misi:null,hari:[]});
let S=AWAL();try{S=Object.assign(S,JSON.parse(localStorage.getItem(KUNCI)||'{}'))}catch(e){}
const simpan=()=>{try{localStorage.setItem(KUNCI,JSON.stringify(S))}catch(e){}};
const N=n=>NAMA[n-1],kenal=n=>!!S.b[n],hafal=n=>S.b[n]&&S.b[n].s>=4,adaSuara=n=>!!REKAM[n];
const dikenal=()=>NAMA.filter(x=>kenal(x.n)).map(x=>x.n);
const JEDA=[0,1,2,4,8,16];
function nilai(n,benar){if(!kenal(n)){if(benar)misi('benar');return} // nama pengecoh belum dipelajari, jadi lenteranya belum menyala
  const h=hari(),b=S.b[n];
  if(benar){if(b.s<2||b.u!==h){b.s=Math.min(5,b.s+1);b.u=h}b.d=hari(JEDA[b.s]);misi('benar')}
  else{b.s=Math.max(1,b.s-1);b.d=h;S.salah[n]=(S.salah[n]||0)+1}simpan()}
const MISI=[['baru','Kenali 3 nama baru',3,'🏮'],['benar','Jawab 15 soal dengan benar',15,'✅'],['main','Selesaikan 1 permainan',1,'🎮']];
function misiHari(){if(!S.misi||S.misi.h!==hari())S.misi={h:hari(),v:{},k:{}};return S.misi}
function misi(k,j=1){const m=misiHari(),x=MISI.find(a=>a[0]===k);m.v[k]=(m.v[k]||0)+j;if(!m.k[k]&&m.v[k]>=x[2]){m.k[k]=1;tambah(5);setTimeout(()=>toast(x[3]+' Misi selesai! +5 bintang'),500);if(!S.hari.includes(m.h))S.hari.push(m.h)}simpan()}
function tambah(n){S.bt+=n;S.dapat+=n;simpan();kepala()}
const HARGA=12;

/* bagian layar */
const LENTERA='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="len" viewBox="0 0 40 60"><path d="M20 0v7" stroke="#e9c46a" stroke-width="2"/><circle cx="20" cy="9" r="3" fill="none" stroke="#e9c46a" stroke-width="2"/><path d="M10 20q10-13 20 0z" fill="#d79a2b"/><rect x="8" y="19" width="24" height="4" rx="2" fill="#f2c14e"/><path class="kaca" d="M10 23h20l4 12-5 13H11L6 35z"/><path d="M20 23v25M10 23l3 25M30 23l-3 25" stroke="#d79a2b" stroke-width="1.4" fill="none"/><path class="api" d="M20 29q6 7 0 13q-6-6 0-13z"/><rect x="9" y="47" width="22" height="4" rx="2" fill="#f2c14e"/><path d="M14 51h12l-2 4h-8z" fill="#d79a2b"/></symbol></svg>';
document.body.insertAdjacentHTML('afterbegin',LENTERA);
const len=(n,w)=>`<svg class="len ${hafal(n)?'emas':kenal(n)?'nyala':''}" style="--w:${w}" viewBox="0 0 40 60" aria-hidden="true"><use href="#len"/></svg>`;
const arab=(a,k='')=>`<span class="ar ${k}" lang="ar" dir="rtl">${a}</span>`;
const bintang=n=>'<span class="bt" aria-label="'+n+' bintang">'+'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i></span>';
let layar='beranda',judul='99 Lentera',balik=null;
function kepala(){$('#head').innerHTML=(layar==='beranda'?'':'<button class="ikon" data-a="balik" aria-label="Kembali">←</button>')+`<h1>${esc(judul)}</h1><span class="pil" aria-label="Bintang">⭐ ${S.bt}</span><button class="ikon terang" data-a="musik" aria-label="Musik ${MUS.on?'menyala':'mati'}">${MUS.on?'🎵':'🔇'}</button>`}
function tampil(l,j,h,b,m){layar=l;judul=j;balik=b||beranda;hentiBaca();kepala();app.innerHTML=h;app.scrollTop=0;lagu(m||'taman')}
let tt;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2400)}
function buka(h,k=''){modal.innerHTML=`<div class="win ${k}" role="dialog" aria-modal="true">${h}</div>`;modal.hidden=false;modal.scrollTop=0}
function tutup(){modal.hidden=true;modal.innerHTML='';hentiBaca()}

/* beranda */
const jalurOk=(t,j)=>S.j[t+'-'+j]>0,tamanOk=t=>[0,1,2].every(j=>jalurOk(t,j)),terbuka=t=>S.buka||t===0||tamanOk(t-1);
const isi=t=>NAMA.slice(t*9,t*9+9).map(x=>x.n);
function lanjut(){for(let t=0;t<11;t++){for(let j=0;j<3;j++)if(!jalurOk(t,j))return{t,j};if(!S.u[t])return{t,j:3}}return null}
function beranda(){const L=lanjut(),k=dikenal().length,tempo=perluUlang().length;
  tampil('beranda','99 Lentera',`<div class="rumah"><svg class="langit" viewBox="0 0 1000 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e98f6f"/><stop offset="1" stop-color="#f9d59a"/></linearGradient></defs>
    <path d="M0 300q160-60 330-20t330-10 340-10v160H0z" fill="#31507f"/><g fill="#20386a"><path d="M400 330v-60q0-6 6-6h188q6 0 6 6v60z"/><path d="M430 264q0-66 70-88 70 22 70 88z"/><path d="M497 176v-16h6v16z"/><path d="M340 330V196h26v134zM336 196q17-42 34 0zM634 330V196h26v134zM630 196q17-42 34 0z"/></g><path d="M500 140a13 13 0 1 0 11 19 10 10 0 1 1-11-19z" fill="#ffe08a"/><g fill="#ffd36b"><path d="M484 330v-34q16-24 32 0v34zM428 312v-18q8-13 16 0v18zM556 312v-18q8-13 16 0v18zM347 240v-14q6-9 12 0v14zM641 240v-14q6-9 12 0v14z"/></g>
    <g stroke="#16305a" stroke-width="9" stroke-linecap="round" fill="none"><path d="M150 345q8-60-4-112M860 345q-8-70 6-124"/><path d="M146 233q-40-22-62 6M146 233q-20-40-54-34M146 233q18-40 54-30M146 233q44-18 60 14M146 233q30 4 36 40M146 233q-30 6-36 40M866 221q-40-22-62 6M866 221q-20-40-54-34M866 221q18-40 54-30M866 221q44-18 60 14M866 221q30 4 36 40M866 221q-30 6-36 40"/></g>
    <path d="M0 330q250-30 500-6t500-4v100H0z" fill="#173a45"/><path d="M0 364q240-24 520-6t480-6v70H0z" fill="#1f5250"/>
    <g fill="#f4f1e6"><path d="M700 372q-4-30 18-32 4-14 8 0 8-3 14 0 4-14 8 0 10 8 2 20 6 6 5 14z"/></g><path d="M748 368q22 2 20-20" stroke="#f4f1e6" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#173a45"><circle cx="727" cy="349" r="2"/><circle cx="738" cy="349" r="2"/></g></svg>
   <div class="tirai">${TAMAN.map((g,t)=>`<button class="untai ${terbuka(t)?'':'kunci'} ${L&&L.t===t?'kini':''}" style="--i:${t};--c:${g[2]}" data-a="taman:${t}" aria-label="Taman ${g[0]}, ${isi(t).filter(kenal).length} dari 9 lentera menyala">${isi(t).map(n=>len(n)).join('')}<b>${terbuka(t)?g[1]:'🔒'}</b></button>`).join('')}</div>
   <div class="ajak"><p>${k?`<b>${k}</b> dari 99 lentera menyala`:'Kenali 1 nama, nyalakan 1 lentera'}</p><button class="btn besar" data-a="${L?(L.j===3?'ujian:'+L.t:'jalur:'+L.t+'-'+L.j):'ulang'}">${L?(k?'Lanjut belajar':'Mulai belajar'):'Ulangan harian'}</button></div></div>
   <nav class="dok">${[['ulang','📝','Ulangan',tempo],['main','🎮','Permainan'],['sekolah','📘','Buku Kelas 3'],['daftar','📜','Daftar 99'],['misi','🎯','Misi'],['stiker','🎁','Stiker',S.bt>=HARGA&&S.stk.length<STIKER.length?'!':0],['ortu','👪','Orang tua']].map(([a,i,t,d])=>`<button data-a="${a}"><i>${i}</i>${t}${d?`<em>${d}</em>`:''}</button>`).join('')}</nav>`,null,'malam')}

/* taman */
function taman(t){t=+t;if(!terbuka(t))return toast(`Selesaikan 3 jalur di Taman ${TAMAN[t-1][0]} dulu, ya.`);const g=TAMAN[t];
  tampil('taman','Taman '+g[0],`<div class="hal"><div class="lampu9">${isi(t).map(n=>`<button data-a="kartu:${n}" aria-label="${N(n).l}">${len(n)}<small>${n}</small></button>`).join('')}</div>
   <div class="jalur">${[0,1,2].map(j=>{const a=isi(t).slice(j*3,j*3+3),s=S.j[t+'-'+j]||0;return`<button data-a="jalur:${t}-${j}" class="${s?'sudah':''}"><span class="no">${j+1}</span><span class="tx">${a.map(n=>`<span class="tiga">${arab(N(n).a)}<small>${N(n).l}</small></span>`).join('')}</span>${bintang(s)}</button>`}).join('')}
   <button data-a="ujian:${t}" class="uji ${tamanOk(t)||S.buka?'':'kunci'}"><span class="no">🌙</span><span class="tx"><b>Malam Cahaya</b><small>Ujian 9 nama di taman ini</small></span>${bintang(S.u[t]||0)}</button></div></div>`)}

/* kartu nama */
function isiKartu(n){const x=N(n),r=REKAM[n],p=PASANGAN.find(p=>p.includes(n)),q=p&&p.find(m=>m!==n);
  return`<div class="kartu"><span class="urut">${n}</span>${arab(x.a,'raya')}<h2>${x.l}</h2><p class="arti">${x.m}</p>
   ${r?`<button class="btn suara" data-a="putar:${n}">🔊 Dengar</button><p class="asal">${arab(r[1])} dari ${r[0]}</p>`:'<p class="asal kosong">Nama ini belum punya rekaman. Minta Ayah atau Ibu membacakannya, ya.</p>'}
   <div class="dua"><p><b>Maksudnya</b>${x.k}</p><p><b>Yuk, tiru</b>${x.t}</p></div>${q?`<p class="psg">Biasanya disebut berpasangan dengan <b>${N(q).l}</b> (${N(q).m}).</p>`:''}
   <button class="lirih" data-a="bacakan:${n}">🗣️ Bacakan artinya</button></div>`}
function kartu(n){n=+n;buka(isiKartu(n)+`<div class="aksi"><button class="btn putih" data-a="kartu:${n===1?99:n-1}" aria-label="Nama sebelumnya">←</button><button class="btn" data-a="tutup">Tutup</button><button class="btn putih" data-a="kartu:${n===99?1:n+1}" aria-label="Nama berikutnya">→</button></div>`,'lebar')}

/* belajar satu jalur */
let P=null;
function kenalan(ids,o){let i=0;const maju=()=>{const n=ids[i],baru=!kenal(n);
    tampil('kenalan',o.judul,`<div class="hal kenal">${titik(ids.length,i)}${isiKartu(n)}<div class="aksi">${i?'<button class="btn putih" data-a="mundur">←</button>':''}<button class="btn besar" data-a="maju">${i<ids.length-1?'Nama berikutnya':'Main kuis'}</button></div></div>`,o.balik);
    if(baru){S.b[n]={s:1,d:hari(),u:''};misi('baru');simpan();efek('nyala')}
    if(adaSuara(n)&&siap)setTimeout(()=>{if(P&&P.i===i&&layar==='kenalan')putar(n)},baru?650:250);
    P={i,maju(){if(i<ids.length-1){i++;maju()}else o.lanjut()},mundur(){i--;maju()}}};maju()}
const titik=(n,i)=>`<div class="titik" aria-label="${i+1} dari ${n}">${Array.from({length:n},(_,k)=>`<i class="${k<i?'d':k===i?'k':''}"></i>`).join('')}</div>`;
function jalur(k){const[t,j]=k.split('-').map(Number);if(!terbuka(t))return taman(t);const a=isi(t).slice(j*3,j*3+3),bk=()=>taman(t);
  kenalan(a,{judul:'Taman '+TAMAN[t][0],balik:bk,lanjut(){
    const q=acak([...a.map(n=>soal('arti',n)),...a.map(n=>soal('nama',n)),...a.map(n=>soal(acak(['cocok',adaSuara(n)?'dengar':'cocok'])[0],n))]);
    kuis([...q,{t:'pasang',ids:gabung(a,4)}],{judul:'Kuis Taman '+TAMAN[t][0],balik:bk,selesai(s){S.j[k]=Math.max(S.j[k]||0,s);simpan();const L=tamanOk(t)&&!S.u[t]?'ujian:'+t:j<2?`jalur:${t}-${j+1}`:'taman:'+Math.min(10,t+1);return[L,L.startsWith('ujian')?'Malam Cahaya':L.startsWith('jalur')?'Jalur berikutnya':'Taman berikutnya']}})}})}
function ujian(t){t=+t;if(!(tamanOk(t)||S.buka))return toast('Selesaikan 3 jalur dulu, ya.');const a=isi(t),c=acak(a);
  a.forEach(n=>{if(!kenal(n))S.b[n]={s:1,d:hari(),u:''}});
  kuis([{t:'pasang',ids:pisah(c,5)},...c.slice(0,3).map(n=>soal('nama',n)),...c.slice(3,6).map(n=>soal('arti',n)),{t:'urut',ids:a.slice(0,5)},...c.slice(6).map(n=>soal('cocok',n)),{t:'urut',ids:a.slice(4,9)}],{judul:'Malam Cahaya '+TAMAN[t][0],balik:()=>taman(t),musik:'malam',selesai(s){S.u[t]=Math.max(S.u[t]||0,s);simpan();return t<10?['taman:'+(t+1),'Taman berikutnya']:['beranda','Ke beranda']}})}
function sekolah(){tampil('sekolah','Buku Kelas 3',`<div class="hal"><p class="besarp">Dua nama ini dibahas di buku PAI dan Budi Pekerti Kelas III, bab <b>Ayo Mengenal Tuhan Kita</b>.</p><div class="kisi dua2">${SEKOLAH.map(kotak).join('')}</div><div class="aksi"><button class="btn besar" data-a="mulaiSekolah">Belajar dan kuis</button></div></div>`)}
function mulaiSekolah(){const a=SEKOLAH;kenalan(a,{judul:'Buku Kelas 3',balik:sekolah,lanjut(){kuis([...acak([...a.map(n=>soal('arti',n)),...a.map(n=>soal('cocok',n)),...a.map(n=>soal('dengar',n)),...a.map(n=>soal('nama',n))])],{judul:'Buku Kelas 3',balik:sekolah,selesai:()=>['beranda','Ke beranda']})}})}

/* pembuat soal */
const mirip=(a,b)=>N(a).m===N(b).m||MIRIP.some(g=>g.includes(a)&&g.includes(b));
function pilih(n,j,lebih=()=>true){const dk=acak(dikenal()),t=Math.floor((n-1)/9),k=[...dk.filter(m=>Math.floor((m-1)/9)===t),...dk,...acak(isi(t)),...acak(NAMA.map(x=>x.n))],o=[];
  for(const m of k){if(o.length>=j)break;if(m!==n&&!o.includes(m)&&!mirip(m,n)&&lebih(m))o.push(m)}return o}
function gabung(a,j){const o=[];for(const n of [...a,...acak(dikenal()),...acak(NAMA.map(x=>x.n))]){if(o.length>=j)break;if(!o.includes(n)&&!o.some(m=>mirip(m,n)))o.push(n)}return o}
const pisah=(a,j)=>gabung(a,j);
function soal(t,n){if(t==='dengar'&&!adaSuara(n))t='nama';if(t==='lanjut'&&n===99)t='arti';
  if(t==='lanjut'){const b=n+1,o=[b,...acak([n-1,n+2,n+3,n-2,n+4,n-3].filter(m=>m>0&&m<100&&m!==b)).slice(0,3)];return{t,n,b,o:acak(o)}}
  return{t,n,b:n,o:acak([n,...pilih(n,3,t==='dengar'?m=>N(m).l.slice(0,6)!==N(n).l.slice(0,6):undefined)])}}
const TANYA={arti:'Apa arti nama ini?',nama:'Nama mana yang artinya ini?',dengar:'Dengarkan. Nama mana yang dibaca?',cocok:'Nama mana yang cocok?',lanjut:'Nama apa yang disebut setelah ini?'};

/* kuis */
let K=null;
function kuis(q,o){K={q:[...q],o,i:0,betul:0,jml:0,awal:q.length};soalKini()}
function soalKini(){const s=K.q[K.i],kep=`<div class="hal kuis">${titik(K.q.length,K.i)}`;K.salah=0;K.kunci=false;
  if(s.t==='pasang'){K.sisa=s.ids.length;K.pil=null;K.keliru=new Set();const a=acak(s.ids),b=acak(s.ids);
    return tampil('kuis',K.o.judul,kep+`<h2 class="tanya">Pasangkan nama dengan artinya</h2><div class="pasang"><div>${a.map(n=>`<button data-a="psg:a-${n}">${arab(N(n).a)}<small>${N(n).l}</small></button>`).join('')}</div><div>${b.map(n=>`<button data-a="psg:b-${n}">${N(n).m}</button>`).join('')}</div></div></div>`,K.o.balik,K.o.musik||'main')}
  if(s.t==='urut'){K.ke=0;K.keliru=new Set();return tampil('kuis',K.o.judul,kep+`<h2 class="tanya">Ketuk nama sesuai urutan</h2><p class="mid">Mulai dari nama nomor ${s.ids[0]}</p><ol class="slot">${s.ids.map(n=>`<li>${n}</li>`).join('')}</ol><div class="opsi nm">${acak(s.ids).map(n=>`<button data-a="urut:${n}">${arab(N(n).a)}<small>${N(n).l}</small></button>`).join('')}</div></div>`,K.o.balik,K.o.musik||'main')}
  const x=N(s.n),atas={arti:`<div class="soal">${arab(x.a,'raya')}<b>${x.l}</b></div>`,nama:`<div class="soal"><b class="gede">${x.m}</b></div>`,dengar:`<div class="soal"><button class="btn suara besar" data-a="putar:${s.n}">🔊 Dengar lagi</button></div>`,cocok:`<div class="soal"><b class="kal">${x.k}</b></div>`,lanjut:`<div class="soal"><span class="urut">${s.n}</span>${arab(x.a,'raya')}<b>${x.l}</b></div>`}[s.t];
  tampil('kuis',K.o.judul,kep+`<h2 class="tanya">${TANYA[s.t]}</h2>${atas}<div class="opsi ${s.t==='arti'?'':'nm'}">${s.o.map(n=>`<button data-a="jawab:${n}">${s.t==='arti'?N(n).m:arab(N(n).a)+`<small>${N(n).l}</small>`}</button>`).join('')}</div><div id="bantu"></div></div>`,K.o.balik,K.o.musik||'main');
  if(s.t==='dengar')setTimeout(()=>{if(K&&K.q[K.i]===s&&layar==='kuis')putar(s.n)},350)}
function maju(ms=900){const k=K,i=K.i;K.kunci=true;setTimeout(()=>{if(K!==k||K.i!==i||layar!=='kuis')return;lompat()},ms)}
function lompat(){K.i++;K.i<K.q.length?soalKini():usai()}
function jawab(n,el){n=+n;const s=K.q[K.i];if(K.kunci||el.classList.contains('bad'))return;
  if(n===s.b){el.classList.add('ok');efek('ok');if(!K.salah){K.betul++;nilai(s.n,true)}K.jml++;
    if(K.salah){K.kunci=true;$('#bantu').innerHTML=`<div class="bantu"><p><b>${N(s.b).l}</b> artinya <b>${N(s.b).m}</b>.</p><button class="btn" data-a="lompat">Lanjut</button></div>`;$('#bantu').scrollIntoView({block:'nearest'})}
    else{if(s.t!=='dengar'&&adaSuara(s.b))setTimeout(()=>layar==='kuis'&&putar(s.b),260);maju(1500)}}
  else{el.classList.add('bad');efek('no');if(!K.salah){nilai(s.n,false);if(!s.lagi)K.q.push({...soal(s.t,s.n),lagi:1})}K.salah++;
    const b=N(s.b);$('#bantu').innerHTML=`<div class="bantu"><p>${K.salah===1?({arti:'Petunjuk: '+b.k,nama:'Petunjuk: '+b.k,cocok:'Petunjuk: artinya '+b.m+'.',dengar:'Petunjuk: artinya '+b.m+'. Dengarkan sekali lagi.',lanjut:'Petunjuk: artinya '+b.m+'.'})[s.t]:`Jawabannya <b>${s.t==='arti'?b.m:b.l}</b>. Ketuk jawaban itu, ya.`}</p></div>`;
    $('#bantu').scrollIntoView({block:'nearest'});if(s.t==='dengar')putar(s.n);if(K.salah>1)app.querySelectorAll('.opsi button').forEach(e=>{if(e.dataset.a==='jawab:'+s.b)e.classList.add('tunjuk')})}}
function psg(v,el){const[k,n0]=v.split('-'),n=+n0;if(K.kunci||el.classList.contains('ok'))return;
  if(!K.pil||K.pil.k===k){if(K.pil)K.pil.el.classList.remove('pil');K.pil={k,n,el};el.classList.add('pil');efek('tap');return}
  const p=K.pil;K.pil=null;p.el.classList.remove('pil');
  if(p.n===n){[p.el,el].forEach(e=>e.classList.add('ok'));efek('ok');if(!K.keliru.has(n)){K.betul++;nilai(n,true)}K.jml++;if(adaSuara(n))putar(n);if(!--K.sisa)maju(1500)}
  else{const nm=k==='a'?n:p.n;if(!K.keliru.has(nm)){K.keliru.add(nm);nilai(nm,false)}efek('no');[p.el,el].forEach(e=>{e.classList.add('goyang');setTimeout(()=>e.classList.remove('goyang'),450)})}}
function urut(n,el){n=+n;const s=K.q[K.i],b=s.ids[K.ke];if(K.kunci||el.classList.contains('ok'))return;
  if(n===b){el.classList.add('ok');app.querySelectorAll('.slot li')[K.ke].innerHTML=arab(N(n).a);if(!K.keliru.has(n)){K.betul++;nilai(n,true)}K.jml++;efek('ok');if(++K.ke===s.ids.length)maju(1300)}
  else{K.keliru.add(b);efek('no');el.classList.add('goyang');setTimeout(()=>el.classList.remove('goyang'),450);toast(`Nomor ${b} artinya ${N(b).m}`)}}
function usai(){const r=K.jml?K.betul/K.jml:1,s=r>=.9?3:r>=.65?2:1,o=K.o,d=s*2+(K.betul>=12?2:0);const l=o.selesai?o.selesai(s):['beranda','Ke beranda'];if(o.main)misi('main');K=null;tambah(d);hasil(s,d,l,o)}
function hasil(s,d,l,o){efek('menang');tampil('hasil',o.judul,`<div class="hal akhir"><div class="tiga-len">${[1,2,3].map(i=>`<svg class="len ${i<=s?'emas':''}" viewBox="0 0 40 60"><use href="#len"/></svg>`).join('')}</div><h2>${['','Alhamdulillah, selesai!','Bagus sekali!','Masyaallah, hebat!'][s]}</h2><p class="besarp">Kamu mendapat ${d} bintang. Lentera yang menyala: ${dikenal().length} dari 99.</p><div class="aksi"><button class="btn besar" data-a="${l[0]}">${l[1]}</button><button class="btn putih" data-a="balik">Kembali</button></div></div>`,o.balik)}

/* ulangan dan permainan */
const perluUlang=()=>{const h=hari();return dikenal().filter(n=>S.b[n].d<=h).sort((a,b)=>S.b[a].s-S.b[b].s)};
function ulang(){const k=dikenal();if(k.length<3)return toast('Kenali 3 nama dulu di Taman Melati, ya.');const u=perluUlang(),a=[...u.slice(0,10)];
  if(!a.length)a.push(...acak(k).slice(0,8));kuis(acak(a).map(n=>soal(acak(['arti','nama','cocok','dengar'])[0],n)),{judul:'Ulangan Harian',balik:beranda,main:1})}
const MAIN=[['pasangkan','🔗','Pasangkan','Hubungkan nama dan artinya'],['memori','🧩','Kartu Memori','Cari dua kartu yang sepasang'],['dengar','👂','Dengar dan Pilih','Tebak nama yang dibaca'],['sambung','🧵','Sambung Nama','Lanjutkan urutan nama'],['cerita','💡','Cocokkan Cerita','Temukan nama dari maksudnya']];
function main(){tampil('main','Permainan',`<div class="hal"><p class="besarp">Nama yang muncul adalah nama yang sudah kamu kenal${dikenal().length<8?', ditambah nama dari Taman Melati':''}.</p><div class="kisi mainan">${MAIN.map(m=>`<button data-a="${m[0]}"><i>${m[1]}</i><b>${m[2]}</b><small>${m[3]}</small></button>`).join('')}</div></div>`)}
const kolam=()=>{const k=dikenal();return k.length>=8?k:[...new Set([...k,...isi(0)])]};
const opsi=j=>({judul:j,balik:main,main:1,selesai:()=>['main','Main lagi']});
function pasangkan(){const a=acak(kolam());kuis([0,1,2].map(i=>({t:'pasang',ids:gabung(acak(a),5)})),opsi('Pasangkan'))}
function dengar(){const a=acak(kolam().filter(adaSuara)).slice(0,8);kuis(a.map(n=>soal('dengar',n)),opsi('Dengar dan Pilih'))}
function cerita(){kuis(acak(kolam()).slice(0,8).map(n=>soal('cocok',n)),opsi('Cocokkan Cerita'))}
function sambung(){const k=kolam(),mulai=acak(k.filter(n=>n<=95&&[1,2,3,4].every(i=>k.includes(n+i)))).slice(0,1);
  kuis([...acak(k.filter(n=>n<99&&k.includes(n+1))).slice(0,6).map(n=>soal('lanjut',n)),...mulai.map(n=>({t:'urut',ids:[0,1,2,3,4].map(i=>n+i)}))],opsi('Sambung Nama'))}
let M=null;
function memori(){const a=gabung(acak(kolam()),6);M={buka:[],sisa:6,coba:0};
  tampil('memori','Kartu Memori',`<div class="hal kuis"><p class="besarp mid">Buka dua kartu. Cari nama dan artinya.</p><div class="memo">${acak(a.flatMap(n=>[['a',n],['b',n]])).map(([k,n])=>`<button data-a="balikKartu:${k}-${n}" aria-label="Kartu tertutup"><span class="blk"></span><span class="dpn">${k==='a'?arab(N(n).a)+`<small>${N(n).l}</small>`:N(n).m}</span></button>`).join('')}</div></div>`,main,'main')}
function balikKartu(v,el){const m=M;if(m.buka.length===2||el.classList.contains('up'))return;const n=+v.split('-')[1];el.classList.add('up');el.setAttribute('aria-label',v[0]==='a'?N(n).l:N(n).m);efek('tap');m.buka.push([n,el]);
  if(m.buka.length<2)return;m.coba++;const[[p,e1],[q,e2]]=m.buka;
  if(p===q){m.buka=[];[e1,e2].forEach(e=>e.classList.add('ok'));efek('ok');nilai(p,true);if(adaSuara(p))putar(p);if(!--m.sisa)setTimeout(()=>{if(M!==m||layar!=='memori')return;const s=m.coba<=10?3:m.coba<=15?2:1;misi('main');tambah(s*2);hasil(s,s*2,['memori','Main lagi'],{judul:'Kartu Memori',balik:main})},1300)}
  else setTimeout(()=>{[e1,e2].forEach(e=>{e.classList.remove('up');e.setAttribute('aria-label','Kartu tertutup')});m.buka=[]},1300)}

/* daftar, misi, stiker, orang tua */
const kotak=n=>`<button data-a="kartu:${n}" class="nk ${hafal(n)?'hf':kenal(n)?'kn':''}"><em>${n}</em>${arab(N(n).a)}<b>${N(n).l}</b><small>${N(n).m}</small></button>`;
let sar='semua';
function daftar(f){sar=f||sar;const F={semua:['Semua',()=>1],hafal:['Hafal',hafal],kenal:['Sedang dihafal',n=>kenal(n)&&!hafal(n)],baru:['Belum dikenal',n=>!kenal(n)],suara:['Ada suaranya',adaSuara]},a=NAMA.map(x=>x.n).filter(F[sar][1]);
  tampil('daftar','Daftar 99 Nama',`<div class="hal"><div class="tab">${Object.keys(F).map(k=>`<button class="${k===sar?'on':''}" data-a="daftar:${k}">${F[k][0]}</button>`).join('')}</div>${a.length?`<div class="kisi">${a.map(kotak).join('')}</div>`:'<p class="besarp mid">Belum ada nama di sini. Ayo belajar dulu!</p>'}</div>`)}
function halMisi(){const m=misiHari();tampil('misi','Misi Hari Ini',`<div class="hal"><div class="misi">${MISI.map(([k,t,j,i])=>`<div class="${m.k[k]?'ok':''}"><i>${i}</i><span><b>${t}</b><span class="bar"><u style="width:${Math.min(100,(m.v[k]||0)/j*100)}%"></u></span></span><em>${m.k[k]?'Selesai':Math.min(j,m.v[k]||0)+'/'+j}</em></div>`).join('')}</div><p class="besarp mid">Tiap misi memberi 5 bintang. Kamu sudah menyelesaikan misi pada ${S.hari.length} hari.</p></div>`)}
function stiker(){const sisa=STIKER.length-S.stk.length;tampil('stiker','Buku Stiker',`<div class="hal"><div class="aksi atas"><button class="btn besar" data-a="kado" ${S.bt<HARGA||!sisa?'disabled':''}>🎁 Buka kado (${HARGA} ⭐)</button></div><p class="mid">${sisa?(S.bt<HARGA?`Kumpulkan ${HARGA-S.bt} bintang lagi untuk membuka kado.`:'Bintangmu cukup. Buka kadonya!'):'Semua stiker sudah terkumpul!'}</p><div class="kisi stk">${STIKER.map((s,i)=>S.stk.includes(i)?`<div class="ada"><i>${s[0]}</i>${s[1]}</div>`:'<div><i>?</i></div>').join('')}</div></div>`)}
function kado(){const a=STIKER.map((_,i)=>i).filter(i=>!S.stk.includes(i));if(S.bt<HARGA||!a.length)return;const i=acak(a)[0];S.bt-=HARGA;S.stk.push(i);simpan();stiker();efek('menang');buka(`<div class="dapat">${STIKER[i][0]}</div><h2>${STIKER[i][1]}</h2><p>Stiker baru untuk bukumu!</p><div class="aksi"><button class="btn" data-a="tutup">Simpan</button></div>`)}
let yakin=0;
function ortu(){const k=dikenal(),h=k.filter(hafal),sl=Object.entries(S.salah).filter(([n])=>!hafal(+n)).sort((a,b)=>b[1]-a[1]).slice(0,6);yakin=0;
  tampil('ortu','Untuk Orang Tua',`<div class="hal ortu"><div class="stat"><div><b>${k.length}</b>nama dikenal</div><div><b>${h.length}</b>nama hafal</div><div><b>${S.dapat}</b>bintang didapat</div><div><b>${S.hari.length}</b>hari dengan misi</div></div>
   <p>Sebuah nama dihitung hafal setelah dijawab benar pada beberapa hari yang berbeda.</p>
   <h3>Perlu dilatih lagi</h3>${sl.length?`<div class="kisi">${sl.map(([n])=>kotak(+n)).join('')}</div>`:'<p>Belum ada nama yang sering salah.</p>'}
   <h3>Pengaturan</h3><label><input type="checkbox" data-s="buka" ${S.buka?'checked':''}> Buka semua taman</label><label><input type="checkbox" data-s="musik" ${MUS.on?'checked':''}> Musik latar</label><label><input type="checkbox" data-s="sfx" ${MUS.sfx?'checked':''}> Efek suara</label><label>Volume musik <input type="range" min="0.1" max="1" step="0.05" value="${MUS.vol}" data-s="vol"></label>
   <h3>Tentang isi aplikasi</h3><ul><li>Urutan dan arti mengikuti daftar yang lazim di Indonesia (tabel NU Online) dan dibandingkan dengan daftar lain. Urutan di beberapa buku bisa sedikit berbeda.</li><li>Rekaman tersedia untuk 69 nama. Suaranya adalah bacaan per kata dari Al-Qur'an, jadi bunyi akhirnya mengikuti ayat, misalnya Ar-Rahmaanu. Untuk 30 nama lain, mohon anak didampingi saat membaca.</li><li>Penulisan Latin memakai huruf ganda untuk bacaan panjang, misalnya <b>aa</b> dibaca dua ketukan.</li><li>Nama seperti Adh-Dhaarr dan An-Naafi' sebaiknya dijelaskan berpasangan: manfaat dan kesusahan sama-sama terjadi dengan izin Allah.</li><li>Kalimat maksud dan teladan ditulis khusus untuk aplikasi ini. Bila berbeda dengan penjelasan guru mengaji, ikuti guru.</li></ul>
   <p class="kredit">Rekaman: QuranHive, <i>Quran word by word audio</i>, <a href="https://huggingface.co/datasets/quranhive/quran_word_by_word_audio" target="_blank" rel="noopener">lisensi CC BY 4.0</a>, dipotong dan disamakan volumenya. Huruf Arab: Amiri (SIL OFL).</p>
   <button class="btn putih" data-a="hapus">Hapus semua kemajuan</button></div>`)}
function hapus(_,el){if(!yakin){yakin=1;el.textContent='Yakin? Ketuk sekali lagi untuk menghapus';return}S=AWAL();simpan();toast('Kemajuan dihapus.');beranda()}

const AKSI={beranda,taman,jalur,ujian,kartu,putar:n=>putar(+n),bacakan:n=>{const x=N(+n);bacakan(x.m+'. '+x.k+' '+x.t)},tutup,balik:()=>balik(),maju:()=>P.maju(),mundur:()=>P.mundur(),jawab,psg,urut,lompat,ulang,main,pasangkan,memori,dengar,sambung,cerita,balikKartu,daftar,misi:halMisi,stiker,kado,ortu,hapus,sekolah,mulaiSekolah,musik(){MUS.on=!MUS.on;musSave();musGo();kepala()}};
const SENDIRI=['putar','jawab','psg','urut','balikKartu','bacakan','kado'];
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el){if(e.target===modal)tutup();return}
  const i=el.dataset.a.indexOf(':'),k=i<0?el.dataset.a:el.dataset.a.slice(0,i),v=i<0?undefined:el.dataset.a.slice(i+1);if(!SENDIRI.includes(k))efek('tap');AKSI[k](v,el)});
document.addEventListener('input',e=>{const k=e.target.dataset.s;if(!k)return;if(k==='buka'){S.buka=e.target.checked;simpan()}else{if(k==='vol')MUS.vol=+e.target.value;else MUS[k==='musik'?'on':'sfx']=e.target.checked;musSave();musGo();if(k==='musik')kepala()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.hidden)tutup()});
beranda();
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
